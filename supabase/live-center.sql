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

notify pgrst, 'reload schema';
select 'OK: the Live Center tools are ready' as result;
