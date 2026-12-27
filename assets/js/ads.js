// One Google ad on the home page, and only there. Chat, profile and support pages never load this.
// In Europe, Google requires its own consent message first, so no ad is requested there for now.
import { boot } from './api.js';
const box = document.querySelector('.ad');
// Google's script is heavy, so it waits until the page is ready and has been quiet for a moment.
const ready = new Promise(ok => document.readyState === 'complete' ? ok() : addEventListener('load', ok, { once: true })).then(() => new Promise(ok => setTimeout(ok, 2500)));
let asked; const google = () => { if (asked) return; asked = true; const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + box.dataset.client; document.head.append(s); };
let europe = true; try { europe = /^(Europe|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { /* unknown: no ad */ }
if (box && !europe) ready.then(google);
// Staff switch it on and give the ad unit's number in the admin console, under Ads.
const set = box && !europe ? (await boot().catch(() => null))?.settings : null, slot = String(set?.adsense_slot ?? '').trim();
if (set?.adsense_home && /^\d{8,12}$/.test(slot)) {
  const load = () => {
    const ins = document.createElement('ins'); ins.className = 'adsbygoogle'; Object.assign(ins.dataset, { adClient: box.dataset.client, adSlot: slot, adFormat: 'auto', fullWidthResponsive: 'true' });
    google(); box.hidden = false; box.append(ins);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
    setTimeout(() => { if (!window.adsbygoogle.loaded) box.hidden = true; }, 4000); // an ad blocker: leave no empty frame
  };
  // Not before the visitor comes near it, so the page itself stays fast.
  box.hidden = false; const io = new IntersectionObserver(l => { if (l.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '600px' }); io.observe(box);
}
