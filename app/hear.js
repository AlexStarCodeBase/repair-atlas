// The small model that helps the search understand a question put in a roundabout way (small/work.js). It runs in this browser: the question goes nowhere.
// It only helps to choose among answers that are already written. The danger rules read the question first and never ask it.
// It is fetched once, after the page is ready, and only where that is fair to the reader. Until it is here, or if it never comes, the search works without it.
(function () {
  const FILES = { engine: 'engine-88c54205b3.gz', model: 'model-062dc734c5.gz', words: 'words-94652ded39.gz' }, /* written by tools/small.js */ MOST = 40;
  const M = window.AtlasMatch, seen = new Map(), asked = new Map(); let work = null, ids = null, no = 0, state = 'off';
  const key = q => M.unnamed(M.plain(M.meant(q.trim())));
  const net = navigator.connection || {}, dear = () => net.saveData || net.type === 'cellular' || /2g|3g/.test(net.effectiveType || '');
  function stop(why) { state = why; if (work) work.terminate(); work = null; for (const a of asked.values()) a.done(); asked.clear(); }
  function start() {
    if (state !== 'off' || !FILES.model) return;
    if (!/^https?:$/.test(location.protocol) || !window.Worker || !window.DecompressionStream || !window.WebAssembly || !window.BigInt64Array) { state = 'cannot'; return; }
    if (dear()) { state = 'dear'; return; }
    try { work = new Worker(new URL('small/work.js?v=' + document.querySelector('meta[name=version]').content, document.baseURI), { type: 'module' }); } catch (e) { stop('failed'); return; }
    state = 'coming'; work.onerror = () => stop('failed');
    work.onmessage = e => {
      const d = e.data; if (d.failed) return stop('failed'); if (d.ready) { ids = d.ids; state = 'ready'; return; }
      for (const [k, a] of asked) if (a.no === d.no) { asked.delete(k); if (d.z) { seen.set(k, { ids, z: d.z }); if (seen.size > MOST) seen.delete(seen.keys().next().value); } a.done(); }
    };
    work.postMessage({ files: FILES });
  }
  // of = what it made of this question, if it has read it. wait = a promise to wait for, at most this long, or null when there is nothing to wait for.
  const of = q => seen.get(key(q || '')) || null;
  function wait(q, most) {
    const k = key(q || ''); if (state !== 'ready' || !k || seen.has(k)) return null;
    if (!asked.has(k)) { const a = { no: ++no }; a.end = new Promise(r => { a.done = r; }); asked.set(k, a); work.postMessage({ no, q: k }); }
    return Promise.race([asked.get(k).end, new Promise(r => setTimeout(r, most))]);
  }
  window.AtlasHear = { start, of, wait, get state() { return state; } };
  // The drawing and the page's own learning go first.
  addEventListener('load', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(start), 2500));
})();
