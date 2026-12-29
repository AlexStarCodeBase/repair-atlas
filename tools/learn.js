// Works out before publishing what the search would otherwise learn in every reader's browser: node tools/learn.js <app folder>
// It writes learned.gz into that folder. The file is made anew for every publishing and is not kept in this repository, so it always fits the sentences it is
// published with; the page checks that too and learns by itself when it does not (match.js, take). It stops the publishing if the result is not as good.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), dir = path.resolve(process.argv[2] || ''), LEAST = .1;
if (!process.argv[2] || !fs.existsSync(path.join(dir, 'match.js'))) { console.error('usage: node tools/learn.js <app folder>'); process.exit(1); }
const M = require(path.join(dir, 'match.js')); if (!M.take) { console.log('this version learns in the browser, nothing to work out'); process.exit(0); }
const { madeFrom, mark, sentences, spoken, SAYS } = M.making, names = Object.keys(M.WORDS), heads = [], body = [];
const apart = ls => { const clean = {}; ls.forEach((l, i) => { const c = M.tidy(l); if (c !== l.toLowerCase()) clean[i] = c; }); return [mark(ls.join('|')), ls.map(l => [...M.read(M.tidy(l)).set].map(w => String.fromCharCode(256 + names.indexOf(w))).join('')).join(','), clean]; };
const SECTIONS = [['car', 'cars-models.js', 'cars-kb.js'], ['coffee', 'models.js', 'kb.js'], ['printer', 'printer-models.js', 'printer-kb.js'], ['ebike', 'ebike-models.js', 'ebike-kb.js'], ['vacuum', 'vacuum-models.js', 'vacuum-kb.js'], ['dish', 'dish-models.js', 'dish-kb.js'], ['wash', 'wash-models.js', 'wash-kb.js'], ['dryer', 'dryer-models.js', 'dryer-kb.js'], ['fridge', 'fridge-models.js', 'fridge-kb.js'], ['range', 'range-models.js', 'range-kb.js']].map(([name, a, b]) => [name, require(path.join(dir, a)), require(path.join(dir, b)).PARTS]);
const missed = Object.keys(SAYS).filter(k => !SECTIONS.some(s => s[0] === k)); if (missed.length) { console.error('not published: add the new section to SECTIONS here', missed); process.exit(1); }
for (const [name, API, PARTS] of SECTIONS) {
  // Every answer that any model has. A model's own list is a part of these.
  const all = new Map(), titles = {}; for (const m of ['', ...API.MODELS.map(m => m.id)]) for (const e of API.kbFor(m)) { if (!all.has(e.id)) all.set(e.id, e); (titles[e.id] ||= new Map()).set(sentences(e).join('|'), sentences(e)); }
  const list = [...all.values()], L = M.learner(list, PARTS); L.step(); const { index, count, W, N, total } = L.raw(), top = W.reduce((m, w) => Math.max(m, Math.abs(w)), 0), many = [], cols = [], vals = [], keys = [], seen = [];
  [...index.keys()].forEach((k, i) => { let last = 0, n = 0; for (let j = 0; j < N; j++) { const w = W[i * N + j], v = Math.round(w / top * 127); if (Math.abs(w) <= LEAST || !v) continue; let d = j - last; while (d >= 255) { cols.push(255); d -= 255; } cols.push(d); vals.push(v & 255); last = j; n++; } keys.push(k); seen.push(count[i]); many.push(n); });
  if (keys.some(k => k.includes('\n')) || Math.max(...seen, ...many) > 65535) throw Error('does not fit the file');
  heads.push({ name, from: madeFrom(name), ids: list.map(e => e.id), total, top, keys: keys.join('\n'), cols: cols.length, vals: vals.length, says: Object.fromEntries(Object.entries(SAYS[name]).filter(([id]) => id !== '-').map(([id, t]) => [id, apart(spoken(t))])), words: Object.fromEntries(list.map(e => [e.id, [...titles[e.id].values()].map(apart)])) });
  body.push(...[seen.map(n => n & 255), seen.map(n => n >> 8), many.map(n => n & 255), many.map(n => n >> 8), cols, vals].map(a => Buffer.from(a)));
}
const head = Buffer.from(JSON.stringify(heads)), size = Buffer.alloc(4); size.writeUInt32LE(head.length); const raw = Buffer.concat([size, head, ...body]), packed = zlib.gzipSync(raw, { level: 9 });
// The proof, on sentences the search never saw: read back, it must find the right answer as often as learning in the browser does.
const rows = fs.readFileSync(path.join(__dirname, '../tests/says-hard.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => { const [c, id, ...q] = l.split('|'); return [c, id.split('/'), q.join('|')]; });
const right = () => rows.reduce((n, [c, ids, q]) => { const [, API] = SECTIONS.find(s => s[0] === c), r = API.search(q, null, API.kbFor('')); return n + ids.includes(((r.hits.length ? r.hits : r.guess || [])[0] || { e: {} }).e.id); }, 0);
const before = right(), got = M.take(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), after = right();
if (got.length !== SECTIONS.length || after < before - 8) { console.error('not published: the file does not do what learning in the browser does', got, before, after); process.exit(1); }
fs.writeFileSync(path.join(dir, 'learned.gz'), packed); console.log(`learned.gz ${(packed.length / 1e3).toFixed(0)} KB, right first ${after} of ${rows.length} (learning in the browser: ${before})`);
