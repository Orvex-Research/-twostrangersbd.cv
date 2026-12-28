# Calls that stay on "connecting"

Checked on the live site on 28 December 2026 with two test guests on one network: matching, the live channel and WebRTC all work, and the call connects. What is missing is a relay. The site offers only STUN, so two people whose networks both refuse direct connections (common with mobile data, offices and universities) never connect. A TURN relay carries those calls. The video stays encrypted.

ExpressTURN, entered in the admin console, has been the active relay since 28 December 2026. More relays can be added:

## A. Our own relay

One small server with a fixed price. `server/install-turn.sh` sets it up.

1. Rent a VPS: **Ubuntu 24.04**, 1 CPU, 1 GB memory, a public IPv4 address, as much traffic as possible, near Bangladesh (Singapore or India).
2. In the provider's firewall open **3478 TCP and UDP** and **49152-65535 UDP**. With a domain also **80 and 443 TCP**.
3. Recommended: in Cloudflare DNS add an **A** record `turn` with the server's IP, **DNS only** (grey cloud). It lets calls through networks that only allow port 443.
4. On the server: `nano install-turn.sh`, paste the script, save, then `sudo bash install-turn.sh turn.twostrangersbd.cv` (or without the domain).
5. Paste the line it prints under **Admin → Settings → Video connections → ICE servers**. Leave the two switches there off.
6. Call between two phones on mobile data from different operators.

The password reaches the browsers of people in a call. If someone misuses it: `sudo bash install-turn.sh turn.twostrangersbd.cv --new-password`, then paste the new line.

Tested on Ubuntu 24.04 with relay-only video and text calls through the site's own code. The TLS part (with a domain) needs a real server and was not tested.

## B. Cloudflare TURN

Simplest: put the key into `supabase/cloudflare-relay.sql` and run it once in the SQL Editor. The database then renews the 48-hour login every 6 hours and keeps the other ICE servers. Leave **Short-lived TURN credentials** off. The Edge Function below is the other way to do the same.

`supabase/functions/turn-credentials` hands out short-lived relay logins, only to someone who is in a call.

1. **Cloudflare dashboard → Realtime → TURN Server:** create a TURN key. Copy its key ID and its secret. The secret is shown once. Never put it in this repository or in a chat.
2. **Supabase dashboard → Edge Functions → Secrets:** add `TURN_KEY_ID` and `TURN_KEY_API_TOKEN` (the secret).
3. **Supabase dashboard → Edge Functions → Deploy a new function → Via Editor:** name it exactly `turn-credentials`, paste `supabase/functions/turn-credentials/index.ts`, deploy. In its settings switch **Verify JWT** off: the function checks the login itself, through `may_use_turn()`.
4. **Site admin → Settings → Video connections:** switch on **Short-lived TURN credentials**. Leave **Relay-only calls** off.
5. Call between two phones on mobile data from different operators.

Cost: the first 1,000 GB a month are free, then US$0.05 per GB ([Cloudflare](https://developers.cloudflare.com/realtime/turn/faq/)). Only calls that cannot connect directly use it. A relayed call at best quality uses up to about 60 MB a minute.
