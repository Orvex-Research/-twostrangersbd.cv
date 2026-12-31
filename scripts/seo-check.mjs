// Checks the live site the way a search engine sees it. Runs after every publish and once a
// day. A problem makes the workflow fail, and GitHub then emails the repository owner.
const base = process.argv[2] ?? 'https://twostrangersbd.cv', problems = [], get = u => fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
const text = async u => (await get(u)).text(), site = 'https://twostrangersbd.cv';
const urls = [...(await text(base + '/sitemap.xml')).matchAll(/<loc>(.*?)</g)].map(m => m[1]), titles = new Map(), descs = new Map(), langs = new Map();
if (urls.length < 10) problems.push(`The sitemap lists only ${urls.length} pages`);
for (const url of urls) {
  const at = url.replace(site, base), r = await get(at).catch(e => ({ status: e.message })), bad = m => problems.push(`${url}: ${m}`);
  if (r.status !== 200) { bad(`answered ${r.status}`); continue; }
  const t = await r.text(), one = re => t.match(re)?.[1], title = one(/<title>(.*?)</), desc = one(/name="description" content="(.*?)"/) ?? '';
  if (!title) bad('has no title'); else if (titles.has(title)) bad(`has the same title as ${titles.get(title)}`); titles.set(title, url);
  if (desc.length < 50 || desc.length > 175) bad(`description is ${desc.length} characters`);
  if (descs.has(desc)) bad(`has the same description as ${descs.get(desc)}`); descs.set(desc, url);
  const h1 = t.match(/<h1[\s>]/g)?.length ?? 0; if (h1 !== 1) bad(`has ${h1} main headings (h1) instead of one`);
  if (one(/rel="canonical" href="(.*?)"/) !== url) bad('canonical address is wrong'); if (/<meta name="robots" content="[^"]*noindex/.test(t)) bad('asks not to be indexed');
  for (const [, j] of t.matchAll(/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(j); } catch { bad('structured data is broken'); }
  langs.set(url, [...t.matchAll(/hreflang="[\w-]+" href="(https.*?)"/g)].map(m => m[1]));
}
for (const [url, list] of langs) for (const other of list) if (!langs.get(other)?.includes(url)) problems.push(`${url}: language link to ${other} is not returned`);
// Cloudflare can add its own rules that shut out AI assistants, so look at what is really served.
const robots = await text(base + '/robots.txt');
if (/^Disallow: \/\s*$/m.test(robots)) problems.push('robots.txt shuts out a search engine or AI assistant. In Cloudflare, look under Security → Settings for AI crawler rules');
for (const bot of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot']) {
  const r = await fetch(base + '/about/', { headers: { 'user-agent': `Mozilla/5.0 (compatible; ${bot}/1.0)` }, signal: AbortSignal.timeout(20000) }).catch(e => ({ status: e.message, text: () => '' }));
  if (r.status !== 200 || !(await r.text()).includes('introduces two adults at random')) problems.push(`${bot} cannot read the site (answer ${r.status})`);
}
for (const f of ['/brand/icon.png', '/brand/share.png', '/favicon.ico']) if ((await get(base + f)).status !== 200) problems.push(f + ' is missing');
if (/problem/.test(await text(base + '/config.js'))) problems.push('The Supabase settings are missing, so nobody can chat');
// These two are set in Cloudflare or GitHub, not in this repository, so they only warn.
if (base === site) for (const at of ['http://twostrangersbd.cv/', 'http://www.twostrangersbd.cv/']) { const r = await get(at).catch(() => null); if (r && !r.headers.get('location')?.startsWith('https://')) console.log(`::warning::${at} does not lead to HTTPS (answer ${r.status}). Switch on "Always Use HTTPS" in Cloudflare, under SSL/TLS → Edge Certificates`); }
// Staff and personal pages must say noindex, and robots.txt must let search engines see that.
for (const p of ['/admin/', '/admin/login/', '/owner/', '/owner/login/', '/profile/']) if (!/<meta name="robots" content="noindex/.test(await text(base + p))) problems.push(p + ' may appear in search results: noindex is missing');
for (const p of problems) console.log('::error::' + p); console.log(problems.length ? `${problems.length} problems` : `All good: ${urls.length} pages checked`);
process.exitCode = problems.length ? 1 : 0;
