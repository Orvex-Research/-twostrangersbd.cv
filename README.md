# Two Strangers BD

https://twostrangersbd.cv is the [DualStrangers](https://github.com/Orvex-Research/DualStrangers) website under its own name. It uses the same Supabase project, so users, settings and staff accounts are shared. Database files, setup guide and tests are in the DualStrangers repository. Do not run its SQL again for this site.

## Going live

1. **Settings → Secrets and variables → Actions:** add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` with the same values as in DualStrangers. Never a secret key.
2. **Settings → Pages:** Source **GitHub Actions**, custom domain `twostrangersbd.cv`.
3. **DNS:** A records for `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a CNAME `www` to `orvex-research.github.io`.
4. **Actions → Publish website → Run workflow.**

Texts are in `scripts/pages/`. After a change, run `python3 scripts/pages/pages.py` and commit.
