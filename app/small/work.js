// The small model at work, away from the page so that nothing on it waits. It gets a question and gives back how well each answer fits it.
// It only points at answers that are already written: it never writes or changes a word of them. The question stays in this browser.
import * as ort from './onnxruntime.js';
const KEEP = 'atlas-small'; let run = null, cut = null, ids = null;
// Files come packed (gzip) and are kept, so they are fetched once. Their names hold a hash: a new model has a new name.
async function get(name, all) {
  const url = new URL(name, import.meta.url).href; let box = null, r = null;
  try { box = await caches.open(KEEP); for (const k of await box.keys()) if (!all.some(n => k.url.endsWith('/' + n))) await box.delete(k); r = await box.match(url); } catch (e) { /* no store in this browser: fetched again next time */ }
  if (!r) { r = await fetch(url); if (!r.ok) throw new Error(name + ' ' + r.status); if (box) try { await box.put(url, r.clone()); } catch (e) { /* full */ } }
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
async function open(files) {
  const all = Object.values(files), [wasm, model, list] = await Promise.all([files.engine, files.model, files.words].map(n => get(n, all)));
  const d = JSON.parse(new TextDecoder().decode(list)), { words } = await import('./words.js' + new URL(import.meta.url).search); cut = words(d.words); ids = d.ids;
  Object.assign(ort.env.wasm, { wasmBinary: wasm, numThreads: 1, proxy: false });
  run = await ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'] }); await ask('warm up');
}
async function ask(q) {
  const t = cut(q), n = t.length, big = BigInt64Array.from(t, BigInt), z = (await run.run({ ids: new ort.Tensor('int64', big, [1, n]), mask: new ort.Tensor('int64', new BigInt64Array(n).fill(1n), [1, n]) })).out.data;
  const out = {}; let at = 0; for (const c in ids) out[c] = z.slice(at, at += ids[c].length); return out;
}
onmessage = async e => {
  const { files, q, no } = e.data;
  try { if (files) { await open(files); postMessage({ ready: true, ids }); } else postMessage({ no, z: await ask(q) }); } catch (x) { postMessage(files ? { failed: String(x) } : { no }); }
};
