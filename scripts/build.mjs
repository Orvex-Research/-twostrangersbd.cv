// Prepares the folder that GitHub Pages publishes. Needs only Node, no packages.
//   node scripts/build.mjs [output folder]
// 1. copies the website   2. writes /config.js from environment variables
// 3. narrows the Content-Security-Policy to this Supabase project
// 4. adds ?v=… to scripts and styles, so browsers never mix an old and a new version
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The browser needs the URL and the publishable key: they are public by design.
// A secret key is refused, because publishing it would open the whole database.
export function makeConfig(env) {
  const url = (env.SUPABASE_URL ?? '').trim().replace(/\/+$/, ''), key = (env.SUPABASE_PUBLISHABLE_KEY ?? '').trim();
  if (isSecret(key)) throw new Error('SUPABASE_PUBLISHABLE_KEY holds a SECRET key. Nothing was published. Use the publishable key, and revoke the secret one in Supabase.');
  if (!url || !key) return { url: 'https://not-configured.invalid', key: 'none', problem: 'SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are not set. See README.md.' };
  if (!/^https?:\/\/[^/\s]+$/.test(url)) throw new Error('SUPABASE_URL must look like https://your-project.supabase.co');
  return { url, key, turnstileSiteKey: (env.TURNSTILE_SITE_KEY ?? '').trim() };
}
function isSecret(key) {
  if (key.startsWith('sb_secret_')) return true;
  try { return JSON.parse(Buffer.from(key.split('.')[1], 'base64url')).role === 'service_role'; } catch { return false; }
}

// The rest of the repository (docs, SQL, tests) is not part of the website.
const NOT_SITE = new Set(['.git', '.github', '.gitignore', 'README.md', 'scripts', 'tests', 'config.js', 'dist', 'node_modules']);

export async function build(env, out) {
  const root = fileURLToPath(new URL('..', import.meta.url)), config = makeConfig(env);
  await rm(out, { recursive: true, force: true }); await mkdir(out, { recursive: true });
  for (const f of await readdir(root)) if (!NOT_SITE.has(f) && !f.startsWith('.env')) await cp(join(root, f), join(out, f), { recursive: true });
  await writeFile(join(out, 'config.js'), `export default ${JSON.stringify(config)};\n`);
  if (!config.problem) for (const f of await readdir(out, { recursive: true })) if (f.endsWith('.html')) {
    const p = join(out, f); await writeFile(p, (await readFile(p, 'utf8')).replaceAll('https://*.supabase.co', config.url).replaceAll('wss://*.supabase.co', config.url.replace(/^http/, 'ws')));
  }
  // The version changes whenever any script, style or setting changes.
  const files = (await readdir(out, { recursive: true })).filter(f => /\.(html|js|css)$/.test(f)).sort(), hash = createHash('sha256');
  for (const f of files) hash.update(f).update(await readFile(join(out, f)));
  const v = '?v=' + hash.digest('hex').slice(0, 10);
  for (const f of files) {
    const p = join(out, f), text = await readFile(p, 'utf8');
    if (f.endsWith('.html')) await writeFile(p, text.replace(/((?:src|href)="\/assets\/[^"?]+\.(?:js|css))"/g, `$1${v}"`));
    else if (f.endsWith('.js') && !f.includes('vendor')) await writeFile(p, text.replace(/(from '[^'?]+\.js)'/g, `$1${v}'`));
  }
  return config;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { problem } = await build(process.env, process.argv[2] ?? 'dist');
  console.log(problem ? `::warning::${problem} The pages were published, but nobody can chat yet.` : 'Site prepared.');
}
