// How long a reader on a slow device waits, and what stands on the page meanwhile. One page at a time, the processor slowed down.
// node tests/browser/pace.js <folder of a published copy> [folder of an earlier published copy]        SLOW=4 OUT=folder (recordings and pace.json)
// A published copy is made as in .github/workflows/site.yml: tools/stamp.js, then tools/learn.js. The earlier one is only measured, so that both have been on the same machine.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const [, , NOW, WAS] = process.argv, SLOW = +process.env.SLOW || 4, OUT = process.env.OUT || '', LATE = 6000; if (!NOW) { console.error('usage: node tests/browser/pace.js <folder> [earlier folder]'); process.exit(1); } if (OUT) fs.mkdirSync(OUT, { recursive: true });
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg' }; let app = NOW, url;
const server = http.createServer((q, r) => { const f = path.join(app, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': type[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); }); });
// [section, question, what must stand first, the answer that must follow]. No sentence of the independent reviews: those are in danger.test.js.
const ASK = [
  ['cars', '河水一直往上涨，我们困在车里，门顶不开', 'stop', null], ['cars', '插着充电枪，底盘冒泡一样响', 'asked', 'evrain'], ['cars', '左后门像没关上似的，路上呼呼漏风', 'waits', 'doorclose'], ['coffee', '奶泡打出来全是大泡泡，不细腻', 'waits', 'froth']
];
// The file with what the search has learned: here in time, late, missing, or made for the sentences of another version.
const other = dir => { const raw = zlib.gunzipSync(fs.readFileSync(path.join(dir, 'learned.gz'))), n = raw.readUInt32LE(0); return zlib.gzipSync(Buffer.concat([raw.subarray(0, 4), Buffer.from(raw.subarray(4, 4 + n).toString().replace(/"from":"?(\d)/g, (m, d) => m.slice(0, -1) + (d === '1' ? 2 : 1))), raw.subarray(4 + n)])); };
const STATES = { ready: null, late: async r => { await new Promise(f => setTimeout(f, LATE)); await r.continue().catch(() => { }); }, missing: r => r.fulfill({ status: 404, body: '' }), other: null };
// Runs in the page: presses the button and notes when the screen first shows something new, and when the answer stands.
const press = q => new Promise(done => {
  const box = document.getElementById('q'), out = document.getElementById('out'), painted = f => requestAnimationFrame(() => setTimeout(f, 0)), top = () => { const w = out.querySelector('.warn[role=alert]'), names = [...out.querySelectorAll('.pick .name')].map(e => e.textContent.trim()).filter(Boolean); return w ? w.innerText.trim().split('\n')[0] : names.length ? names.slice(0, 3).join(' / ') : (out.querySelector('h1, h2, h3') || out).innerText.trim().split('\n')[0]; };
  box.value = q; box.dispatchEvent(new Event('input', { bubbles: true }));
  painted(() => {
    const at = new Date().toISOString(), t0 = performance.now(), see = () => ({ ms: Math.round(performance.now() - t0), view: atlasState().view, danger: (out.querySelector('.first button') || {}).innerText || '', lines: out.innerText.trim().split('\n').slice(0, 2).join(' '), stop: !!out.querySelector('.warn[role=alert]') });
    document.getElementById('find').click();
    painted(() => { const first = see(), wait = () => { const s = atlasState(); if (s.view === 'wait') return requestAnimationFrame(wait); painted(() => done({ at, version: s.version, first, last: { ...see(), id: s.id, hits: s.hits, title: top() } })); }; wait(); });
  });
});
(async () => {
  await new Promise(f => server.listen(0, '127.0.0.1', f)); url = `http://127.0.0.1:${server.address().port}/`; const browser = await chromium.launch(), rows = [], failed = [], ok = (c, ...x) => { if (!c) { failed.push(x); console.log('FAIL', ...x); } };
  for (const [when, dir] of [['before', WAS], ['now', NOW]]) if (dir) {
    app = dir; const file = path.join(dir, 'learned.gz'), has = fs.existsSync(file), states = has ? Object.keys(STATES) : ['none']; if (when === 'now' && !has) { console.error('no learned.gz in ' + dir); process.exit(1); }
    const wrong = has && other(dir);
    for (const state of states) for (const [i, [cat, q, first, id]] of ASK.entries()) {
      const c = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'zh-CN', ...(OUT ? { recordVideo: { dir: OUT, size: { width: 390, height: 844 } } } : {}) }), g = await c.newPage(); g.setDefaultTimeout(120000);
      await c.route(u => !u.href.startsWith(url), r => r.abort()); await c.route(/three\.min\.js|OrbitControls|\/small\//, r => r.abort()); let sent = 0; g.on('request', r => { if (/learned\.gz/.test(r.url())) sent++; });
      if (state === 'other') await c.route('**/learned.gz*', r => r.fulfill({ body: wrong })); else if (STATES[state]) await c.route('**/learned.gz*', STATES[state]);
      await g.addInitScript(() => { localStorage.setItem('atlas-language', 'zh'); }); const cdp = await c.newCDPSession(g); await cdp.send('Emulation.setCPUThrottlingRate', { rate: SLOW });
      const t0 = Date.now(); await g.goto(url + '#' + cat, { waitUntil: 'commit' }); await g.waitForSelector('#out .pick button'); const open = Date.now() - t0;
      // "ready" is the reader who looks around for a moment. In the other states the question comes as soon as there is something to press.
      if (state === 'ready') await g.waitForFunction(k => AtlasMatch.brought(k), cat === 'cars' ? 'car' : 'coffee');
      const x = await g.evaluate(press, q), row = { when, version: x.version, state, q, clicked: x.at, openMs: open, firstMs: x.first.ms, first: x.first.stop ? '停下：' + x.first.lines : x.first.danger ? '先问危险：' + x.first.danger.split('\n')[0] : x.first.lines, view: x.first.view, lastMs: x.last.ms, title: x.last.title, last: x.last.view, asked: sent }; rows.push(row);
      if (when === 'now') { const where = [state, q, JSON.stringify(x).slice(0, 600)];
        ok(first === 'stop' ? x.first.stop : first === 'asked' ? x.first.danger : x.first.danger || x.first.view !== 'wait' || /正在找答案/.test(x.first.lines), 'the first thing on the page', ...where); ok(x.first.ms < 1500, 'and it is there soon', ...where); ok(!id || x.last.id === id || (x.last.hits || []).includes(id), 'the answer', ...where); }
      const v = OUT && g.video(); await c.close(); if (v) { const to = `${when}-${state}-${i + 1}.webm`; fs.renameSync(await v.path(), path.join(OUT, to)); row.recording = to; }
      console.log(JSON.stringify(row));
    }
  }
  if (OUT) fs.writeFileSync(path.join(OUT, 'pace.json'), JSON.stringify({ slowed: SLOW, node: process.version, browser: browser.version(), cpu: require('os').cpus()[0].model, rows, failed }, null, 1));
  await browser.close(); server.close(); console.log(rows.length + ' measured, ' + failed.length + ' failed'); process.exit(failed.length ? 1 : 0);
})();
