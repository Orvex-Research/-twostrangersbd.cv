-- Lets staff put two waiting people straight into a text chat, also when one of them waits for video.
-- Only text: nobody's camera or microphone is ever opened by staff. Wishes and blocks still count.
-- Supabase → SQL Editor → New query → paste → Run. Safe to run again.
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
notify pgrst, 'reload schema';
