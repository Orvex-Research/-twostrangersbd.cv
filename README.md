# Two Strangers BD

https://twostrangersbd.cv, random video and text chat. The same software as [DualStrangers](https://github.com/Orvex-Research/DualStrangers), with its own Supabase project: its own users, staff and settings.

## Database, once

1. Create a new project at https://supabase.com/dashboard.
2. **SQL Editor → New query:** paste all of [`supabase/setup.sql`](supabase/setup.sql) and Run.
3. **Authentication → Sign In / Providers:** switch on **Allow anonymous sign-ins** and save.
4. **Authentication → Users → Add user:** your own email and a strong password, with **Auto Confirm User** ticked.
5. In the SQL Editor: `select private.create_first_owner('you@example.com', 'Your name');` People see this name when staff write to them.

Never run SQL files of the DualStrangers repository here, or this one there.

## Website

1. **Settings → Secrets and variables → Actions:** `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` of the new project. Never a secret key.
2. **Settings → Pages:** Source **GitHub Actions**, custom domain `twostrangersbd.cv`.
3. **DNS:** A records for `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a CNAME `www` to `orvex-research.github.io`.
4. **Actions → Publish website → Run workflow.**

SEO audit, keyword map and Search Console steps: [`docs/SEO.md`](docs/SEO.md).

The admin console is at https://twostrangersbd.cv/admin/. Texts are in `scripts/pages/`. After a change, run `python3 scripts/pages/pages.py` and commit.
