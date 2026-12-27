# Two Strangers BD

Random video and text chat between adults, in Bangla and English: https://twostrangersbd.cv

Static files on GitHub Pages. The database, the matching and the admin console are those of its sister site [DualStrangers](https://github.com/Orvex-Research/DualStrangers): people from both sites meet in one pool, and staff look after both in one console at https://dualstrangers.cv/admin/. There is no SQL to run for this site.

## Going live

1. **Settings → Secrets and variables → Actions → New repository secret.** Add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, with the same values as in the DualStrangers repository. Never use a secret or service-role key.
2. **Settings → Pages → Source:** GitHub Actions.
3. **Settings → Pages → Custom domain:** `twostrangersbd.cv`. In the domain's DNS, point it to GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a CNAME `www` → `orvex-research.github.io`.
4. **Actions → Publish website → Run workflow.** When the certificate is ready, tick Enforce HTTPS.

## Changing things

| What | Where |
|---|---|
| Texts of the pages | `scripts/home.py`, `scripts/pages.py` and `scripts/guides.py`, then `python3 scripts/pages.py` |
| Bangla words on the chat screens | `assets/js/i18n.js` |
| Calls, matching, safety tools | Change them in DualStrangers, then `python3 scripts/engine.py /path/to/DualStrangers` |

The design is that of DualStrangers. Colours and all other settings from the admin console, such as maintenance, banned words, photos and the ad between chats, apply to both sites. An uploaded logo does not, because it carries the other name.
