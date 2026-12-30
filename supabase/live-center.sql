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

notify pgrst, 'reload schema';
select 'OK: the Live Center tools are ready' as result;
