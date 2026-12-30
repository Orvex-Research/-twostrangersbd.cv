-- New tools for the Live Center. Supabase → SQL Editor → New query → paste all → Run. Safe to run again.

-- 1. Lets staff put two waiting people straight into a text chat, also when one of them waits for video.
-- Only text: nobody's camera or microphone is ever opened by staff. Wishes and blocks still count.
create or replace function public.admin_connect_text(p_a uuid, p_b uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare a public.video_queue; b public.video_queue; v uuid;
begin
  perform private.require_perm('users.moderate');
  if not private.flag('text_enabled') then perform private.fail('MODE_DISABLED'); end if;
  perform pg_advisory_xact_lock(735501);
  select * into a from public.video_queue where user_id = p_a and last_ping_at > now() - interval '30 seconds';
  select * into b from public.video_queue where user_id = p_b and last_ping_at > now() - interval '30 seconds';
  if a.user_id is null or b.user_id is null then perform private.fail('NOT_WAITING'); end if;
  a.mode := 'text'; b.mode := 'text';
  if private.compatible(a, b) is not true then perform private.fail('NOT_COMPATIBLE'); end if;
  v := private.make_pair(a, b);
  perform private.push(a.user_id, 'matched', jsonb_build_object('client_id', a.client_id));
  perform private.push(b.user_id, 'matched', jsonb_build_object('client_id', b.client_id));
  perform private.audit('match.manual', 'session', v::text, jsonb_build_object('a', p_a, 'b', p_b, 'as', 'text'));
end $$;
revoke all on function public.admin_connect_text(uuid, uuid) from public, anon;
grant execute on function public.admin_connect_text(uuid, uuid) to authenticated;

-- 2. Asks a waiting person, on their own screen, whether they would like to meet anyone.
-- With a yes they are matched at once. Their choice is never changed for them.
create or replace function public.admin_offer_anyone(p_user uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.require_perm('users.moderate');
  perform private.rate_limit('offer_anyone', 120, 3600);
  if not private.flag('any_matching_enabled') then perform private.fail('SEEK_DISABLED'); end if;
  if not exists (select 1 from public.video_queue where user_id = p_user and seeking <> 'any' and last_ping_at > now() - interval '30 seconds') then perform private.fail('NOT_WAITING'); end if;
  perform private.push(p_user, 'offer_anyone', '{}');
  perform private.audit('user.offer_anyone', 'user', p_user::text, '{}');
end $$;
revoke all on function public.admin_offer_anyone(uuid) from public, anon;
grant execute on function public.admin_offer_anyone(uuid) to authenticated;

-- 3. A switch under Admin → Settings → Platform: the number of people online during a chat. Off at first.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
values ('online_in_chat', 'false', 'bool', true, 'platform', 'Online count during a chat', 'Also show the number of people online inside a video call or text chat. Needs "Show online count".', 55)
on conflict (key) do nothing;

-- 4. A switch in the same place: video calls start blurred until both press "Show video". Off at first.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
values ('blur_start', 'false', 'bool', true, 'platform', 'Start video calls blurred', 'Both pictures stay blurred until both people press "Show video". Applies to pages opened after the change.', 56)
on conflict (key) do nothing;

notify pgrst, 'reload schema';
select 'OK: the Live Center tools are ready' as result;
