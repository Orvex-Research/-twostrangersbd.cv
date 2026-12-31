-- New tools for the Live Center. Supabase → SQL Editor → New query → paste all → Run. Safe to run again.

-- 1. Staff connect two waiting people at once, also outside the gender each asked for.
-- Both waiting for video: a video call that starts blurred until both agree. Otherwise a text chat, because
-- someone who waits for text has opened no camera or microphone. A block always counts.
alter table public.video_sessions add column if not exists by_staff boolean not null default false;
create or replace function private.session_payload(p_session uuid, p_user uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', s.id, 'mode', s.mode, 'conversation_id', s.conversation_id,
    'caller', s.user_a = p_user, 'by_staff', s.by_staff,
    'peer', private.public_profile(case when s.user_a = p_user then s.user_b else s.user_a end),
    'ice', private.ice_config())
  from public.video_sessions s where s.id = p_session $$;
create or replace function public.admin_introduce(p_a uuid, p_b uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare a public.video_queue; b public.video_queue; v uuid; v_mode text;
begin
  perform private.require_perm('users.moderate');
  perform pg_advisory_xact_lock(735501);
  select * into a from public.video_queue where user_id = p_a and last_ping_at > now() - interval '30 seconds';
  select * into b from public.video_queue where user_id = p_b and last_ping_at > now() - interval '30 seconds';
  if a.user_id is null or b.user_id is null or p_a = p_b then perform private.fail('NOT_WAITING'); end if;
  if exists (select 1 from public.blocks x where (x.blocker_id = p_a and x.blocked_id = p_b) or (x.blocker_id = p_b and x.blocked_id = p_a)) then perform private.fail('BLOCKED_PAIR'); end if;
  v_mode := case when a.mode = 'video' and b.mode = 'video' then 'video' else 'text' end;
  if not private.flag(v_mode || '_enabled') then perform private.fail('MODE_DISABLED'); end if;
  a.mode := v_mode; b.mode := v_mode;
  v := private.make_pair(a, b);
  update public.video_sessions set by_staff = true where id = v;
  perform private.push(a.user_id, 'matched', jsonb_build_object('client_id', a.client_id));
  perform private.push(b.user_id, 'matched', jsonb_build_object('client_id', b.client_id));
  perform private.audit('match.manual', 'session', v::text, jsonb_build_object('a', p_a, 'b', p_b, 'as', v_mode));
  return v_mode;
end $$;
revoke all on function public.admin_introduce(uuid, uuid) from public, anon;
grant execute on function public.admin_introduce(uuid, uuid) to authenticated;
revoke all on function private.session_payload(uuid, uuid) from public, anon, authenticated;
drop function if exists public.admin_connect_text(uuid, uuid);
drop function if exists public.admin_offer_anyone(uuid);

-- 2. A switch under Admin → Settings → Platform: the number of people online during a chat. Off at first.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
values ('online_in_chat', 'false', 'bool', true, 'platform', 'Online count during a chat', 'Also show the number of people online inside a video call or text chat. Needs "Show online count".', 55)
on conflict (key) do nothing;

-- 3. A switch in the same place: video calls start blurred until both press "Show video". Off at first.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
values ('blur_start', 'false', 'bool', true, 'platform', 'Start video calls blurred', 'Both pictures stay blurred until both people press "Show video". Applies to pages opened after the change.', 56)
on conflict (key) do nothing;

-- 4. Beside the battery level: whether the phone is charging. Only with "Collect battery level" switched on.
alter table public.user_presence add column if not exists charging boolean;
drop function if exists public.set_battery(int);
create or replace function public.set_battery(p_level int, p_charging boolean default null) returns void
language sql security definer set search_path = '' as $$
  update public.user_presence set battery = p_level, charging = p_charging where user_id = auth.uid() and p_level between 0 and 100 and private.flag('collect_battery') $$;
revoke all on function public.set_battery(int, boolean) from public, anon;
grant execute on function public.set_battery(int, boolean) to authenticated;
create or replace function private.device(s public.user_presence) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('country', coalesce(s.country, 'XX'), 'battery', s.battery, 'charging', case when s.battery is not null then s.charging end)
    || case when private.has_perm('users.moderate') then jsonb_build_object('ip', host(s.ip), 'user_agent', s.user_agent) else '{}' end $$;
revoke all on function private.device(public.user_presence) from public, anon, authenticated;
-- Forgotten together with the battery level, 30 days after the last visit.
create or replace function private.forget_charging() returns trigger language plpgsql set search_path = '' as $$ begin new.charging := null; return new; end $$;
drop trigger if exists forget_charging on public.user_presence;
create trigger forget_charging before update on public.user_presence for each row when (new.battery is null and new.charging is not null) execute function private.forget_charging();

-- 5. From a text chat to a video call, only after both people have said yes. The database keeps count.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order) values
  ('chat_in_video', 'true', 'bool', true, 'platform', 'Chat inside video calls', 'Off: a video call has no text chat, photos or voice messages. Applies to pages opened after the change.', 31),
  ('call_from_text', 'true', 'bool', true, 'platform', 'Video call from a text chat', 'Shows a camera button in text chats. The call starts only when both people agree.', 32)
on conflict (key) do nothing;
alter table public.video_sessions add column if not exists video_yes uuid[] not null default '{}';
alter table public.video_sessions add column if not exists video_asked_at timestamptz;
create or replace function public.session_want_video(p_session uuid, p_yes boolean) returns text
language plpgsql security definer set search_path = '' as $$
declare me public.profiles; s public.video_sessions; v_peer uuid;
begin
  me := private.require_user();
  perform private.rate_limit('want_video', 30, 300);
  select * into s from public.video_sessions where id = p_session and status <> 'ended' for update;
  if not found or not exists (select 1 from public.active_session_members where session_id = p_session and user_id = me.id) then perform private.fail('NOT_FOUND'); end if;
  if s.mode = 'video' then return 'video'; end if;
  v_peer := case when s.user_a = me.id then s.user_b else s.user_a end;
  if not p_yes then
    update public.video_sessions set video_yes = '{}', video_asked_at = null where id = p_session;
    if s.video_yes <> '{}' then perform private.push(v_peer, 'video_no', jsonb_build_object('session_id', p_session)); end if;
    return 'no';
  end if;
  if not private.flag('video_enabled') or not private.flag('call_from_text') then perform private.fail('MODE_DISABLED'); end if;
  -- A yes counts for one minute.
  if v_peer = any (s.video_yes) and s.video_asked_at > now() - interval '60 seconds' then
    update public.video_sessions set mode = 'video', video_yes = array[me.id, v_peer] where id = p_session;
    perform private.push(me.id, 'to_video', jsonb_build_object('session_id', p_session));
    perform private.push(v_peer, 'to_video', jsonb_build_object('session_id', p_session));
    return 'video';
  end if;
  update public.video_sessions set video_yes = array[me.id], video_asked_at = now() where id = p_session;
  perform private.push(v_peer, 'video_ask', jsonb_build_object('session_id', p_session));
  return 'asked';
end $$;
revoke all on function public.session_want_video(uuid, boolean) from public, anon;
grant execute on function public.session_want_video(uuid, boolean) to authenticated;

-- 6. Photos and voice messages: separate switches for text chats and for video calls.
update public.platform_settings set label = 'Photos in text chats', help = 'People can send photos to each other. They travel between the two devices and never reach Supabase.' where key = 'photo_sharing_enabled';
update public.platform_settings set label = 'Voice messages in text chats' where key = 'voice_notes_enabled';
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
  select n.key, coalesce((select value from public.platform_settings where key = n.old), 'true'), 'bool', true, 'sharing', n.label, 'Applies to pages opened after the change.', n.pos
  from (values ('photo_in_video', 'photo_sharing_enabled', 'Photos in video calls', 30), ('voice_in_video', 'voice_notes_enabled', 'Voice messages in video calls', 40)) n (key, old, label, pos)
on conflict (key) do nothing;

-- 7. Nudity on camera. The visitor's own device looks at its own camera and reports only that it found something.
insert into public.platform_settings (key, value, kind, min_value, max_value, is_public, section, label, help, sort_order) values
  ('nudity_guard', 'true', 'bool', null, null, true, 'safety', 'Stop nudity on camera', 'Checks each person''s own camera on their own device. Nudity switches the camera off, then pauses the account. It can be wrong, so look at appeals in the Support inbox. Off: no check.', 40),
  ('nudity_warn_first', 'true', 'bool', null, null, false, 'safety', 'Nudity: warn the first time', 'On: the first time only the camera goes off, with a warning. Off: the ban or pause comes at once. The check is sometimes wrong, most often about women, so On is safer.', 41),
  ('nudity_ban_life', 'true', 'bool', null, null, false, 'safety', 'Nudity: ban for life', 'On: the account is banned for good. You can lift it under Users. Off: the account is only paused, for the hours below.', 42),
  ('nudity_hours', '24', 'int', 1, 8760, false, 'safety', 'Nudity: length of the pause (hours)', 'Only used while “ban for life” is off.', 43)
on conflict (key) do nothing;
delete from public.platform_settings where key = 'nudity_warnings'; -- replaced by the two switches
update public.platform_settings set sort_order = 43, help = 'Only used while “ban for life” is off.' where key = 'nudity_hours';
update public.platform_settings set help = 'Checks each person''s own camera on their own device. Nudity switches the camera off. What happens next is set below. It can be wrong, so look at appeals in the Support inbox. Off: no check.' where key = 'nudity_guard';
create table if not exists private.nudity_strikes (user_id uuid primary key references auth.users (id) on delete cascade, hits int not null default 1, last_at timestamptz not null default now());
alter table private.nudity_strikes enable row level security;
revoke all on private.nudity_strikes from public, anon, authenticated;
create or replace function public.nudity_hit() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_hits int; v_life boolean := private.flag('nudity_ban_life'); v_hours int := private.num('nudity_hours');
begin
  if not private.flag('nudity_guard') or not exists (select 1 from public.profiles p where p.id = auth.uid() and private.is_active(p)) then return jsonb_build_object('blocked', false); end if;
  delete from private.nudity_strikes where last_at < now() - interval '30 days';
  insert into private.nudity_strikes as s (user_id) values (auth.uid()) on conflict (user_id) do update set hits = s.hits + 1, last_at = now() returning hits into v_hits;
  if v_hits = 1 and private.flag('nudity_warn_first') then return jsonb_build_object('blocked', false, 'life', v_life); end if;
  delete from private.nudity_strikes where user_id = auth.uid(); -- a lifted ban starts with a clean sheet
  perform private.apply_status(auth.uid(), case when v_life then 'banned' else 'suspended' end, 'Nudity on camera is not allowed. If this was a mistake, write to us on the Support page.', case when v_life then null else now() + make_interval(hours => v_hours) end);
  perform private.audit('auto.nudity', 'user', auth.uid()::text, jsonb_build_object('ban_for_life', v_life, 'hours', case when v_life then null else v_hours end));
  return jsonb_build_object('blocked', true);
end $$;
revoke all on function public.nudity_hit() from public, anon;
grant execute on function public.nudity_hit() to authenticated;

-- 8. Staff change a profile. The person is told, and names that look like staff stay forbidden.
create or replace function public.admin_edit_user(p_user uuid, p_name text, p_gender text, p_age int, p_bio text, p_remove_photo boolean default false) returns text
language plpgsql security definer set search_path = '' as $$
declare u public.profiles; v_name text := private.clean_text(p_name); v_bio text := private.clean_text(coalesce(p_bio, ''));
begin
  perform private.require_perm('users.moderate');
  select * into u from public.profiles where id = p_user for update; if not found then perform private.fail('NOT_FOUND'); end if;
  if char_length(v_name) not between 2 and 24 or v_name ~ '[\n\r\t]' then perform private.fail('INVALID_NAME'); end if;
  if v_name ~* '(admin|moderat|official|support|staff|two\s*strangers|dual\s*strangers)' then perform private.fail('RESERVED_NAME'); end if;
  if char_length(v_bio) > 160 then perform private.fail('INVALID_BIO'); end if;
  if p_age is not null and p_age not between 18 and 99 then perform private.fail('INVALID_AGE'); end if;
  if p_gender is not null and not exists (select 1 from public.gender_options where code = p_gender) then perform private.fail('INVALID_GENDER'); end if;
  update public.profiles set display_name = v_name, bio = v_bio, age = coalesce(p_age, age), gender = coalesce(p_gender, gender), avatar_path = case when p_remove_photo then null else avatar_path end,
    gender_changed_at = case when p_gender is distinct from u.gender and p_gender is not null then now() else gender_changed_at end, updated_at = now() where id = p_user;
  -- The queue and a running chat still carry the old gender.
  if p_gender is not null and p_gender is distinct from u.gender then perform private.end_my_session(p_user, 'moderation', null); end if;
  perform private.notify(p_user, 'account', 'Our team changed your profile', 'Your name is now ' || v_name || '. Write to support if this is wrong.', '/profile/');
  perform private.audit('user.edit', 'user', p_user::text, jsonb_build_object('name_before', u.display_name, 'name', v_name, 'gender_before', u.gender, 'gender', coalesce(p_gender, u.gender), 'age_before', u.age, 'age', coalesce(p_age, u.age), 'photo_removed', p_remove_photo and u.avatar_path is not null));
  return case when p_remove_photo then u.avatar_path end;
end $$;
revoke all on function public.admin_edit_user(uuid, text, text, int, text, boolean) from public, anon;
grant execute on function public.admin_edit_user(uuid, text, text, int, text, boolean) to authenticated;

-- 9. Who blocked whom, and lifting a block. The person who made the block is always told.
create or replace function public.admin_blocks(p_a uuid default null, p_b uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.require_perm('users.moderate');
  return (select coalesce(jsonb_agg(x), '[]') from (
    select b.blocker_id, p.display_name as blocker, b.blocked_id, q.display_name as blocked, b.created_at,
      (select count(*) from public.reports r where r.reporter_id = b.blocker_id and r.reported_id = b.blocked_id and r.status <> 'dismissed') as reports
    from public.blocks b join public.profiles p on p.id = b.blocker_id join public.profiles q on q.id = b.blocked_id
    where p_a is null or (p_b is null and p_a in (b.blocker_id, b.blocked_id)) or (b.blocker_id = p_a and b.blocked_id = p_b) or (b.blocker_id = p_b and b.blocked_id = p_a)
    order by b.created_at desc limit 300) x);
end $$;
create or replace function public.admin_unblock(p_blocker uuid, p_blocked uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_name text;
begin
  perform private.require_perm('users.moderate');
  delete from public.blocks where blocker_id = p_blocker and blocked_id = p_blocked; if not found then perform private.fail('NOT_FOUND'); end if;
  select display_name into v_name from public.profiles where id = p_blocked;
  perform private.notify(p_blocker, 'account', 'Our team lifted one of your blocks', 'You may meet ' || coalesce(v_name, 'that person') || ' again. You can block them again in a chat at any time, and write to support if this is wrong.', '/support/');
  perform private.audit('user.unblock', 'user', p_blocker::text, jsonb_build_object('blocked', p_blocked, 'blocked_name', v_name));
end $$;
revoke all on function public.admin_blocks(uuid, uuid), public.admin_unblock(uuid, uuid) from public, anon;
grant execute on function public.admin_blocks(uuid, uuid), public.admin_unblock(uuid, uuid) to authenticated;

-- 10. The control room (/owner/): what one person may use in chats, and how their device is doing.
create table if not exists private.user_controls (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  chat boolean not null default true, photo boolean not null default true, voice boolean not null default true,
  mic boolean not null default true, cam boolean not null default true, updated_at timestamptz not null default now()
);
create table if not exists private.user_live (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  model text, state jsonb not null default '{}', at timestamptz not null default now()
);
revoke all on private.user_controls, private.user_live from public, anon, authenticated;
create or replace function private.controls_of(p_user uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('chat', coalesce(c.chat, true), 'photo', coalesce(c.photo, true), 'voice', coalesce(c.voice, true), 'mic', coalesce(c.mic, true), 'cam', coalesce(c.cam, true))
  from (select 1) one left join private.user_controls c on c.user_id = p_user $$;
-- The page tells which phone it runs on and whether microphone, camera and sound are on. It gets back what is allowed.
create or replace function public.my_state(p_model text default null, p_state jsonb default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_state jsonb := case when jsonb_typeof(p_state) = 'object' then jsonb_strip_nulls(jsonb_build_object(
    'mic', case when jsonb_typeof(p_state -> 'mic') = 'boolean' then p_state -> 'mic' end, 'cam', case when jsonb_typeof(p_state -> 'cam') = 'boolean' then p_state -> 'cam' end,
    'volume', case when p_state ->> 'volume' ~ '^[0-9]{1,3}$' then least((p_state ->> 'volume')::int, 100) end)) end;
begin
  if not exists (select 1 from public.profiles where id = auth.uid()) then perform private.fail('NO_PROFILE'); end if;
  delete from private.user_live where at < now() - interval '30 days';
  insert into private.user_live as l (user_id, model, state) values (auth.uid(), nullif(left(private.clean_text(coalesce(p_model, '')), 60), ''), coalesce(v_state, '{}'))
    on conflict (user_id) do update set model = coalesce(excluded.model, l.model), state = case when v_state is null then l.state else v_state end, at = now();
  return private.controls_of(auth.uid());
end $$;
create or replace function public.admin_people() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.require_perm('users.moderate');
  return (select coalesce(jsonb_object_agg(s.user_id, private.controls_of(s.user_id) || jsonb_build_object('model', l.model, 'state', coalesce(l.state, '{}'))), '{}')
    from public.user_presence s left join private.user_live l on l.user_id = s.user_id where s.last_seen_at > now() - interval '75 seconds');
end $$;
-- Switches one thing off or on for one person. It reaches their page at once, and the page tells them.
create or replace function public.admin_control(p_user uuid, p_key text, p_on boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v jsonb;
begin
  perform private.require_perm('users.moderate');
  if p_key is null or p_key not in ('chat', 'photo', 'voice', 'mic', 'cam') or p_on is null then perform private.fail('INVALID_REQUEST'); end if;
  if not exists (select 1 from public.profiles where id = p_user) then perform private.fail('NOT_FOUND'); end if;
  insert into private.user_controls (user_id) values (p_user) on conflict (user_id) do nothing;
  execute format('update private.user_controls set %I = $1, updated_at = now() where user_id = $2', p_key) using p_on, p_user;
  v := private.controls_of(p_user);
  perform private.push(p_user, 'controls', jsonb_build_object('controls', v, 'key', p_key, 'on', p_on));
  perform private.audit('user.control', 'user', p_user::text, jsonb_build_object('what', p_key, 'on', p_on));
  return v;
end $$;
-- Sets how loud their page plays the other person. They can change it again.
create or replace function public.admin_speaker(p_user uuid, p_volume int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.require_perm('users.moderate');
  if p_volume is null or p_volume not between 0 and 100 then perform private.fail('INVALID_REQUEST'); end if;
  perform private.push(p_user, 'speaker', jsonb_build_object('volume', p_volume));
  perform private.audit('user.speaker', 'user', p_user::text, jsonb_build_object('volume', p_volume));
end $$;
-- A microphone or camera is never opened from afar: the person is asked and presses the button.
create or replace function public.admin_ask_device(p_user uuid, p_kind text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.require_perm('users.moderate');
  perform private.rate_limit('ask_device', 30, 600);
  if p_kind is null or p_kind not in ('mic', 'cam') then perform private.fail('INVALID_REQUEST'); end if;
  perform private.push(p_user, 'device_ask', jsonb_build_object('kind', p_kind, 'name', private.staff_name()));
  perform private.audit('user.ask_device', 'user', p_user::text, jsonb_build_object('what', p_kind));
end $$;

-- 11. Staff accounts are opened in the console, with a password the Owner chooses.
create extension if not exists pgcrypto with schema extensions;
create or replace function public.admin_create_staff(p_email text, p_password text, p_role text, p_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := gen_random_uuid(); v_email text := lower(btrim(p_email));
begin
  if private.staff_role() is distinct from 'owner' then perform private.fail('FORBIDDEN'); end if;
  perform private.rate_limit('create_staff', 10, 3600);
  if v_email is null or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_email) > 200 then perform private.fail('INVALID_EMAIL'); end if;
  if p_password is null or char_length(p_password) < 10 or octet_length(p_password) > 72 then perform private.fail('WEAK_PASSWORD'); end if;
  if exists (select 1 from auth.users where lower(email) = v_email) then perform private.fail('EMAIL_USED'); end if;
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, is_anonymous, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
    values ('00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email, extensions.crypt(p_password, extensions.gen_salt('bf', 10)), now(),
      '{"provider":"email","providers":["email"]}', '{}', false, now(), now(), '', '', '', '');
  insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (v_id::text, v_id, jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true, 'phone_verified', false), 'email', null, now(), now());
  -- Checks who may appoint whom, and undoes everything above if it says no.
  perform public.admin_assign_role(v_email, p_role, p_name);
end $$;
create or replace function public.admin_staff_password(p_user uuid, p_password text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.staff_role() is distinct from 'owner' then perform private.fail('FORBIDDEN'); end if;
  if not exists (select 1 from public.admin_roles where user_id = p_user) then perform private.fail('NOT_FOUND'); end if;
  if p_password is null or char_length(p_password) < 10 or octet_length(p_password) > 72 then perform private.fail('WEAK_PASSWORD'); end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf', 10)), updated_at = now() where id = p_user;
  if p_user <> auth.uid() then delete from auth.sessions where user_id = p_user; end if; -- signed out everywhere
  perform private.audit('staff.password', 'staff', p_user::text);
end $$;
-- A blocked staff account keeps its name and history but may do nothing: every check goes through staff_role().
alter table public.admin_roles add column if not exists blocked_at timestamptz;
create or replace function private.staff_role() returns text
language sql stable security definer set search_path = '' as $$
  select r.role from public.admin_roles r
  where r.user_id = auth.uid() and r.blocked_at is null and not coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) $$;
create or replace function private.staff_out(p_user uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v uuid;
begin
  for v in select session_id from public.staff_joins where admin_id = p_user and status in ('pending', 'accepted') loop perform private.end_joins(v); end loop;
  delete from auth.sessions where user_id = p_user;
end $$;
create or replace function public.admin_staff_accounts() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if private.staff_role() is distinct from 'owner' then perform private.fail('FORBIDDEN'); end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', r.user_id, 'role', r.role, 'display_name', r.display_name, 'email', u.email, 'created_at', r.created_at, 'last_sign_in_at', u.last_sign_in_at, 'blocked_at', r.blocked_at,
      'actions', (select count(*) from public.admin_audit_logs l where l.actor_id = r.user_id and l.created_at > now() - interval '7 days'),
      'recent', (select coalesce(jsonb_agg(jsonb_build_object('action', x.action, 'at', x.created_at) order by x.id desc), '[]') from (select l.id, l.action, l.created_at from public.admin_audit_logs l where l.actor_id = r.user_id order by l.id desc limit 15) x)) order by r.created_at), '[]')
    from public.admin_roles r join auth.users u on u.id = r.user_id);
end $$;
create or replace function public.admin_staff_block(p_user uuid, p_blocked boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare v_role text;
begin
  if private.staff_role() is distinct from 'owner' then perform private.fail('FORBIDDEN'); end if;
  select role into v_role from public.admin_roles where user_id = p_user for update; if not found then perform private.fail('NOT_FOUND'); end if;
  if v_role = 'owner' or p_user = auth.uid() or p_blocked is null then perform private.fail('FORBIDDEN'); end if;
  update public.admin_roles set blocked_at = case when p_blocked then now() end where user_id = p_user;
  if p_blocked then perform private.staff_out(p_user); end if;
  perform private.audit(case when p_blocked then 'staff.block' else 'staff.unblock' end, 'staff', p_user::text);
end $$;
-- Removes the login for good. What they did stays in the activity log under their name.
create or replace function public.admin_staff_delete(p_user uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare r public.admin_roles;
begin
  if private.staff_role() is distinct from 'owner' then perform private.fail('FORBIDDEN'); end if;
  select * into r from public.admin_roles where user_id = p_user for update; if not found then perform private.fail('NOT_FOUND'); end if;
  if r.role = 'owner' or p_user = auth.uid() then perform private.fail('FORBIDDEN'); end if;
  perform private.staff_out(p_user);
  perform private.audit('staff.delete', 'staff', p_user::text, jsonb_build_object('name', r.display_name, 'was', r.role));
  delete from auth.users where id = p_user;
end $$;
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig, n.nspname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where (n.nspname = 'private' and p.proname in ('controls_of', 'staff_out')) or (n.nspname = 'public' and p.proname in ('my_state', 'admin_people', 'admin_control', 'admin_speaker', 'admin_ask_device', 'admin_create_staff', 'admin_staff_password', 'admin_staff_accounts', 'admin_staff_block', 'admin_staff_delete')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'public' then execute format('grant execute on function %s to authenticated', f.sig); end if;
  end loop;
end $$;

-- 12. Staff talk with anyone who is online. It opens an official conversation, never a stranger chat: the person sees
-- who it is and can end it. Writing starts at once; a microphone or camera opens only when they accept the call.
alter table public.support_conversations add column if not exists call_kind text not null default 'video' check (call_kind in ('video', 'audio'));
create table if not exists private.staff_waiting (admin_id uuid primary key references auth.users (id) on delete cascade, since timestamptz not null default now(), at timestamptz not null default now(), got uuid);
revoke all on private.staff_waiting from public, anon, authenticated;
create or replace function private.staff_open(p_user uuid, p_admin uuid, p_call text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare r public.support_requests; v uuid; v_name text; v_role text;
begin
  select display_name, role into v_name, v_role from public.admin_roles where user_id = p_admin and blocked_at is null; if not found then return null; end if;
  update public.support_requests set status = 'cancelled', responded_at = now() where user_id = p_user and origin = 'admin' and status = 'pending';
  insert into public.support_requests (user_id, origin, subject, message, admin_id, kind, status, responded_at)
    values (p_user, 'admin', 'Chat with our team', 'Hi, I am ' || v_name || ' from the Two Strangers BD team. How are you?', p_admin, 'text', 'accepted', now()) returning * into r;
  delete from public.video_queue where user_id = p_user;
  v := private.support_open(r, p_admin);
  if p_call is not null then update public.support_conversations set video_status = 'invited', call_kind = p_call where id = v; end if;
  perform private.push(p_user, 'staff_match', jsonb_build_object('conversation_id', v, 'name', v_name));
  insert into public.admin_audit_logs (actor_id, actor_name, actor_role, action, target_type, target_id, details) values (p_admin, v_name, v_role, 'support.match', 'user', p_user::text, jsonb_build_object('call', p_call));
  return v;
end $$;
-- Someone pressed Start while staff are looking: they meet staff. Called inside start_search, under its lock.
create or replace function private.staff_take(p_user uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare w private.staff_waiting; v uuid;
begin
  if exists (select 1 from public.support_conversations c where c.user_id = p_user and (c.status = 'active' or c.created_at > now() - interval '1 minute')) then return null; end if;
  select * into w from private.staff_waiting where got is null and at > now() - interval '7 seconds' order by since limit 1 for update; if not found then return null; end if;
  v := private.staff_open(p_user, w.admin_id, (select case when mode = 'video' then 'video' end from public.video_queue where user_id = p_user));
  update private.staff_waiting set got = v where admin_id = w.admin_id;
  return v;
end $$;
drop function if exists public.admin_match_user(uuid);
-- With a person: talk with them now. Without: the one who waits longest, or keep looking (the page asks every 2 seconds).
create or replace function public.admin_match_user(p_user uuid default null, p_call text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v uuid; v_user uuid; v_mode text; c public.support_conversations;
begin
  perform private.require_perm('support.handle');
  if p_call is not null and p_call not in ('audio', 'video') then perform private.fail('INVALID_REQUEST'); end if;
  perform pg_advisory_xact_lock(735501);
  if p_user is not null then
    if not exists (select 1 from public.profiles p join public.user_presence s on s.user_id = p.id where p.id = p_user and private.is_active(p) and s.last_seen_at > now() - interval '75 seconds') then perform private.fail('LEFT'); end if;
    select * into c from public.support_conversations where user_id = p_user and status = 'active' limit 1;
    if c.id is not null then
      if c.admin_id is distinct from auth.uid() then perform public.admin_support_join(c.id); end if;
      if p_call is not null then perform public.admin_call(c.id, p_call); end if;
      return jsonb_build_object('conversation_id', c.id, 'user_id', p_user, 'call', p_call);
    end if;
    if exists (select 1 from public.active_session_members where user_id = p_user) then perform private.fail('IN_CHAT'); end if;
    perform private.rate_limit('staff_match', 60, 600);
    return jsonb_build_object('conversation_id', private.staff_open(p_user, auth.uid(), p_call), 'user_id', p_user, 'call', p_call);
  end if;
  delete from private.staff_waiting where admin_id = auth.uid() and got is not null returning got into v;
  if v is not null then
    select * into c from public.support_conversations where id = v and status = 'active';
    if c.id is not null then return jsonb_build_object('conversation_id', c.id, 'user_id', c.user_id, 'call', case when c.video_status <> 'none' then c.call_kind end); end if;
  end if;
  select w.user_id, w.mode into v_user, v_mode from public.video_queue w join public.profiles p on p.id = w.user_id
    where w.last_ping_at > now() - interval '30 seconds' and private.is_active(p)
      and not exists (select 1 from public.support_conversations x where x.user_id = w.user_id and (x.status = 'active' or x.created_at > now() - interval '1 minute'))
    order by w.joined_at limit 1;
  if v_user is null then
    insert into private.staff_waiting (admin_id) values (auth.uid()) on conflict (admin_id) do update set at = now(), since = case when staff_waiting.at < now() - interval '10 seconds' then now() else staff_waiting.since end;
    return null;
  end if;
  delete from private.staff_waiting where admin_id = auth.uid();
  v_mode := case when v_mode = 'video' then 'video' end;
  return jsonb_build_object('conversation_id', private.staff_open(v_user, auth.uid(), v_mode), 'user_id', v_user, 'call', v_mode);
end $$;
create or replace function public.admin_match_stop() returns void
language sql security definer set search_path = '' as $$ delete from private.staff_waiting where admin_id = auth.uid() and got is null $$;
create or replace function public.admin_call(p_conv uuid, p_kind text) returns void
language plpgsql security definer set search_path = '' as $$
declare c public.support_conversations;
begin
  perform private.require_perm('support.handle');
  if p_kind is null or p_kind not in ('audio', 'video') then perform private.fail('INVALID_REQUEST'); end if;
  select * into c from public.support_conversations where id = p_conv for update;
  if c.status is distinct from 'active' then perform private.fail('CHAT_CLOSED'); end if;
  if c.admin_id is distinct from auth.uid() then perform private.fail('JOIN_FIRST'); end if;
  if c.video_status = 'accepted' then return; end if;
  perform private.rate_limit('support_video', 30, 600);
  update public.support_conversations set video_status = 'invited', call_kind = p_kind where id = p_conv;
  perform private.support_say(p_conv, 'system', 'Two Strangers BD', c.admin_name || case p_kind when 'audio' then ' is calling you. Your microphone opens only if you accept.' else ' is calling you with video. Your camera opens only if you accept.' end);
  perform private.audit('support.call', 'support', p_conv::text, jsonb_build_object('user', c.user_id, 'kind', p_kind));
end $$;
create or replace function public.start_search(p_mode text, p_seeking text, p_client uuid, p_country text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me public.profiles; v_staff uuid;
begin
  me := private.require_user();
  perform private.rate_limit('search', 40, 60);
  if p_client is null or p_mode is null or p_mode not in ('video', 'text') then perform private.fail('INVALID_REQUEST'); end if;
  if not private.flag(p_mode || '_enabled') then perform private.fail('MODE_DISABLED'); end if;
  if not exists (select 1 from public.gender_options where code = me.gender and enabled and queue_enabled) then perform private.fail('GENDER_PAUSED'); end if;
  if p_seeking = 'any' then
    if not private.flag('any_matching_enabled') then perform private.fail('SEEK_DISABLED'); end if;
  elsif p_seeking is null or not exists (select 1 from public.gender_options where code = p_seeking and enabled and seek_enabled) then
    perform private.fail('SEEK_DISABLED');
  end if;
  if p_country is not null and (p_country !~ '^[A-Z]{2}$' or not private.flag('country_matching_enabled')) then p_country := null; end if;
  insert into public.user_preferences (user_id, seeking) values (me.id, p_seeking)
    on conflict (user_id) do update set seeking = excluded.seeking, updated_at = now();
  perform private.touch(me.id);
  perform pg_advisory_xact_lock(735501);
  perform private.sweep();
  perform private.end_my_session(me.id, 'end', me.id);
  insert into public.video_queue (user_id, mode, gender, seeking, client_id, country, seek_country)
    values (me.id, p_mode, me.gender, p_seeking, p_client, left(private.request_country(), 2), p_country);
  -- A staff member who is looking for someone comes first.
  v_staff := private.staff_take(me.id); if v_staff is not null then return jsonb_build_object('state', 'staff', 'conversation_id', v_staff); end if;
  return private.try_match(me.id);
end $$;
create or replace function private.badges(p_user uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'support', (select count(*) from public.support_conversations c join public.support_messages m on m.conversation_id = c.id
                where c.user_id = p_user and m.sender_kind <> 'user' and m.created_at > c.user_last_read_at),
    'notifications', (select count(*) from public.notifications where user_id = p_user and read_at is null),
    'invite', (select jsonb_build_object('id', id, 'subject', subject, 'message', message, 'kind', kind) from public.support_requests
               where user_id = p_user and origin = 'admin' and status = 'pending'),
    'support_video', (select id from public.support_conversations where user_id = p_user and status = 'active' and video_status = 'invited' limit 1),
    -- opened by staff a moment ago and not seen yet
    'staff_chat', (select c.id from public.support_conversations c join public.support_requests r on r.id = c.request_id where c.user_id = p_user and c.status = 'active' and r.origin = 'admin'
                   and c.created_at > now() - interval '3 minutes' and c.user_last_read_at <= c.created_at order by c.created_at desc limit 1)) $$;
create or replace function public.admin_support_inbox() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform private.require_perm('support.handle');
  return jsonb_build_object(
    'requests', (select coalesce(jsonb_agg(x), '[]') from (select r.id, r.origin, r.subject, r.message, r.status, r.created_at, r.user_id, r.admin_id = auth.uid() as mine,
        p.display_name, p.gender, p.status as user_status, private.is_active(p) as user_active from public.support_requests r join public.profiles p on p.id = r.user_id where r.status = 'pending' order by r.created_at) x),
    'conversations', (select coalesce(jsonb_agg(x), '[]') from (select c.id, c.user_id, c.admin_id, c.admin_name, c.status, c.video_status, c.call_kind, c.created_at, c.last_message_at, c.closed_at,
        r.subject, r.origin, p.display_name, p.gender, coalesce(s.last_seen_at > now() - interval '75 seconds', false) as online,
        (select count(*) from public.support_messages m where m.conversation_id = c.id and m.sender_kind = 'user' and m.created_at > c.admin_last_read_at) as unread
      from public.support_conversations c join public.support_requests r on r.id = c.request_id join public.profiles p on p.id = c.user_id
      left join public.user_presence s on s.user_id = c.user_id
      order by (c.status = 'active') desc, c.last_message_at desc limit 200) x));
end $$;
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig, n.nspname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where (n.nspname = 'private' and p.proname in ('staff_open', 'staff_take', 'badges')) or (n.nspname = 'public' and p.proname in ('admin_match_user', 'admin_match_stop', 'admin_call', 'start_search', 'admin_support_inbox')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.nspname = 'public' then execute format('grant execute on function %s to authenticated', f.sig); end if;
  end loop;
end $$;

notify pgrst, 'reload schema';
select 'OK: the Live Center tools are ready' as result;
