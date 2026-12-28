-- Adds one switch to Admin → Settings → Platform: show the number of people online during a chat.
-- Supabase → SQL Editor → New query → paste → Run. It starts switched off.
insert into public.platform_settings (key, value, kind, is_public, section, label, help, sort_order)
values ('online_in_chat', 'false', 'bool', true, 'platform', 'Online count during a chat', 'Also show the number of people online inside a video call or text chat. Needs "Show online count".', 55)
on conflict (key) do nothing;
