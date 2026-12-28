# Calls that stay on "connecting"

Checked on the live site on 28 December 2026 with two test guests on one network: matching, the live channel and WebRTC all work, and the call connects. What is missing is a relay. The site offers only STUN, so two people whose networks both refuse direct connections (common with mobile data, offices and universities) never connect. A TURN relay carries those calls. The video stays encrypted.

`supabase/functions/turn-credentials` hands out short-lived relay logins, only to someone who is in a call.

1. **Cloudflare dashboard → Realtime → TURN Server:** create a TURN key. Copy its key ID and its secret. The secret is shown once. Never put it in this repository or in a chat.
2. **Supabase dashboard → Edge Functions → Secrets:** add `TURN_KEY_ID` and `TURN_KEY_API_TOKEN` (the secret).
3. **Supabase dashboard → Edge Functions → Deploy a new function → Via Editor:** name it exactly `turn-credentials`, paste `supabase/functions/turn-credentials/index.ts`, deploy. In its settings switch **Verify JWT** off: the function checks the login itself, through `may_use_turn()`.
4. **Site admin → Settings → Video connections:** switch on **Short-lived TURN credentials**. Leave **Relay-only calls** off.
5. Call between two phones on mobile data from different operators.

Cost: the first 1,000 GB a month are free, then US$0.05 per GB ([Cloudflare](https://developers.cloudflare.com/realtime/turn/faq/)). Only calls that cannot connect directly use it. A relayed call at best quality uses up to about 60 MB a minute.
