// Finds nudity in the visitor's OWN camera or photo, on their own device. No picture is sent anywhere.
// The model is wrong now and then (tested on 916 ordinary pictures: mostly women's faces came close), so
// one look is never enough: it takes three in a row at a high mark.
const LIMIT = .93, IN_A_ROW = 3, EVERY = 3000;
let worker, waiting = null;
function look(source) {
  if (waiting) return Promise.resolve(null);
  return new Promise(async done => {
    const end = v => { clearTimeout(t); waiting = null; done(v); }, t = setTimeout(() => end(null), 20000); waiting = end;
    try {
      worker ??= new Worker('/assets/vendor/skin/skin-worker.js'); worker.onmessage = e => waiting?.(e.data.error ? null : e.data); worker.onerror = () => waiting?.(null);
      const still = await createImageBitmap(source, { resizeWidth: 224, resizeHeight: 224 }).catch(() => createImageBitmap(source)); worker.postMessage(still, [still]);
    } catch { end(null); }
  });
}
// Watches a playing video element until stop() is called. onfound() runs once per finding.
export function watchCamera(video, isOn, onfound) {
  let row = 0, stopped = false, t;
  const next = ms => { if (!stopped) t = setTimeout(turn, ms); };
  const turn = async () => {
    if (!isOn() || !video.videoWidth || document.visibilityState !== 'visible') { row = 0; return next(EVERY); }
    const r = await look(video); if (stopped) return; if (!r) return next(EVERY * 4);
    row = r.bare >= LIMIT ? row + 1 : 0; if (row >= IN_A_ROW) { row = 0; onfound(); return next(EVERY); }
    next(row ? 400 : Math.max(EVERY, r.ms * 8)); // a slow phone is asked less often
  };
  next(4000); return () => { stopped = true; clearTimeout(t); };
}
// A photo waits for its turn if the camera is being looked at. Without an answer it may go.
export async function looksBare(picture) { for (let i = 0; waiting && i < 40; i++) await new Promise(r => setTimeout(r, 150)); return ((await look(picture))?.bare ?? 0) >= LIMIT; }
