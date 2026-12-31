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

notify pgrst, 'reload schema';
select 'OK: the Live Center tools are ready' as result;
