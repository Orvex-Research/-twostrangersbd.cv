-- Keeps a fresh Cloudflare TURN login in the site's ICE servers, without any more work.
-- Supabase → SQL Editor → New query: put your key in the two marked places, paste all, Run.
-- Never save the filled-in file in this repository. Safe to run again, for example with a new key.
create extension if not exists http with schema extensions;
create extension if not exists pg_cron;

-- Only the database itself can read this table.
create table if not exists private.relay_key (only_row boolean primary key default true check (only_row), key_id text not null, token text not null, refreshed_at timestamptz, last_error text);
alter table private.relay_key enable row level security;
revoke all on private.relay_key from public, anon, authenticated;
insert into private.relay_key (key_id, token) values ('PUT_TURN_TOKEN_ID_HERE', 'PUT_API_TOKEN_HERE')
  on conflict (only_row) do update set key_id = excluded.key_id, token = excluded.token, last_error = null;

-- Asks Cloudflare for a login that lasts 48 hours, the longest it gives. Runs every 6 hours, so
-- several attempts may fail before a login ends. Other servers, such as ExpressTURN, stay.
create or replace function private.refresh_relay() returns text
language plpgsql security definer set search_path = '' as $$
declare k private.relay_key; r extensions.http_response; v_new jsonb; v_keep jsonb;
begin
  select * into k from private.relay_key; if not found then return 'No key saved'; end if;
  begin
    perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '15000');
    r := extensions.http(('POST', 'https://rtc.live.cloudflare.com/v1/turn/keys/' || k.key_id || '/credentials/generate-ice-servers',
      array[extensions.http_header('Authorization', 'Bearer ' || k.token)], 'application/json', '{"ttl": 172800}')::extensions.http_request);
    if r.status not in (200, 201) then raise exception 'Cloudflare answered %', r.status; end if;
    select jsonb_build_object('username', s -> 'username', 'credential', s -> 'credential', 'urls', jsonb_build_array('turn:turn.cloudflare.com:3478?transport=udp', 'turns:turn.cloudflare.com:443?transport=tcp'))
      into v_new from jsonb_array_elements(r.content::jsonb -> 'iceServers') s where s ? 'username' and s ? 'credential' limit 1;
    if v_new is null then raise exception 'Cloudflare sent no login'; end if;
  exception when others then
    update private.relay_key set last_error = now()::text || ': ' || left(sqlerrm, 200);
    return 'Not refreshed: ' || left(sqlerrm, 200);
  end;
  select coalesce(jsonb_agg(s order by n), '[]') into v_keep from public.platform_settings p, jsonb_array_elements(p.value) with ordinality x (s, n)
    where p.key = 'ice_servers' and (s -> 'urls')::text not like '%turn.cloudflare.com%';
  update public.platform_settings set value = v_keep || jsonb_build_array(v_new), updated_at = now() where key = 'ice_servers';
  update private.relay_key set refreshed_at = now(), last_error = null;
  return 'OK: Cloudflare and the other servers are active';
end $$;
revoke all on function private.refresh_relay() from public, anon, authenticated;

select cron.schedule('twostrangersbd-relay', '23 */6 * * *', 'select private.refresh_relay()');
select private.refresh_relay() as result;
