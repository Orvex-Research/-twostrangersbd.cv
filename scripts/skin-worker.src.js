// Source of assets/vendor/skin/skin-worker.js. Bundle: npx esbuild skin-worker.src.js --bundle --minify --format=iife --target=es2020
// Looks at small stills of the visitor's own camera, on their own device. No picture leaves it.
// Made from TensorFlow.js (Apache-2.0) and the NSFWJS MobileNet model (MIT), see LICENSE.txt.
import { setBackend, ready, browser, tidy, cast, div, scalar, expandDims, getBackend } from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-cpu';
import { loadLayersModel } from '@tensorflow/tfjs-layers';
let model; const base = self.location.href.replace(/[^/]*$/, '');
const start = (async () => {
  let ok = false; try { ok = typeof OffscreenCanvas !== 'undefined' && await setBackend('webgl'); } catch { /* no graphics chip here */ }
  if (!ok) await setBackend('cpu'); await ready(); model = await loadLayersModel(base + 'skin.json');
})();
onmessage = async ({ data }) => {
  try {
    await start; const t = performance.now(), px = new OffscreenCanvas(224, 224).getContext('2d'); px.drawImage(data, 0, 0, 224, 224); data.close();
    const img = px.getImageData(0, 0, 224, 224), out = tidy(() => model.predict(expandDims(div(cast(browser.fromPixels(img), 'float32'), scalar(255)), 0))), p = await out.data(); out.dispose();
    postMessage({ bare: p[1] + p[3], all: [...p], ms: performance.now() - t, on: getBackend() });
  } catch (e) { postMessage({ error: String(e) }); }
};
