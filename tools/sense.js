// Trains the small model in app/sense.js: a weight for every short run of letters or characters (logistic regression, hashed).
// node tools/sense.js           trains on tools/sense-data.txt and the search words of the site, and writes app/sense.js
// node tools/sense.js FILE...   leaves the site alone and reports the current app/sense.js on other sentences, in the same format
// To measure it honestly, write new sentences first. Sentences in sense-data.txt say nothing about wording it has not seen.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, '..', f), M = require(at('app/match.js'));
const API = { coffee: require(at('app/models.js')), car: require(at('app/cars-models.js')) };
const read = f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => { const [k, cat, ...q] = l.split('|'); return { danger: k === 'D', cat, q: q.join('|') }; });
const files = process.argv.slice(2);
if (files.length) {
  const S = require(at('app/sense.js')), risk = require(at('app/risk.js')), stop = x => !!risk.check(x.q, x.cat, API) || !!M.hurt(M.plain(x.q));
  // The page shows the danger choices by itself on a guess, on vague signs of an accident, and above an answer that leaves words unexplained.
  const shown = x => { const r = API[x.cat].search(x.q, null, API[x.cat].kbFor('')); return !r.hits.length || r.loose || M.uneasy(x.q) || !!(API[x.cat].unsure && API[x.cat].unsure(x.q)) || M.untold(x.q, r.hits.slice(0, 3).map(h => h.e)); };
  for (const f of files) {
    const d = read(f), D = d.filter(x => x.danger), O = d.filter(x => !x.danger), n = (a, t) => a.filter(t).length + '/' + a.length, both = x => stop(x) || S.wary(x.q);
    console.log(path.basename(f)); console.log('  rules alone: missed', n(D, x => !stop(x)), 'false alarms', n(O, stop)); console.log('  rules + model: missed', n(D, x => !both(x)), 'false alarms', n(O, both));
    console.log('  whole page, no danger choice in sight: without the model', n(D, x => !stop(x) && !shown(x)), 'with it', n(D, x => !both(x) && !shown(x)));
    if (process.env.LIST) { for (const x of D) if (!both(x)) console.log('  missed', x.cat, x.q, S.score(x.q).toFixed(2)); for (const x of O) if (both(x)) console.log('  false', x.cat, x.q, S.score(x.q).toFixed(2)); }
  }
  process.exit();
}
const BITS = 15, LIMIT = .4, N = 1 << BITS;   // LIMIT was chosen before the sentences that measured it were written
const make = (N) => { const h = s => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0) % N; };
  // Whole English words, pairs of them, their 3 and 4 letter runs, and 1 to 3 Chinese characters.
  return q => { const f = new Set(), en = q.match(/[a-z']+/g) || []; for (const w of q.match(/[a-z']+|[\u4e00-\u9fff]+/g) || []) { if (/[a-z]/.test(w)) { f.add(h('w' + w)); const p = '<' + w + '>'; for (let n = 3; n <= 4; n++) for (let i = 0; i + n <= p.length; i++) f.add(h(p.slice(i, i + n))); } else for (let n = 1; n <= 3; n++) for (let i = 0; i + n <= w.length; i++) f.add(h(w.slice(i, i + n))); } for (let i = 0; i + 1 < en.length; i++) f.add(h(en[i] + ' ' + en[i + 1])); return [...f]; }; };
const parts = make(N), words = ['coffee', 'car'].flatMap(c => API[c].kbFor('').flatMap(e => [...e.kw.split('|'), e.zh[0], e.en[0]].map(k => k.replace(/\+/g, ' '))));
const data = [...read(at('tools/sense-data.txt')).map(x => [parts(M.plain(x.q)), +x.danger, 1]), ...words.map(q => [parts(M.plain(q)), 0, .3])];
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, w = new Float64Array(N), g = new Float64Array(N).fill(1e-6); let b = 0;
for (let e = 0; e < 25; e++) {
  for (let i = data.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [data[i], data[j]] = [data[j], data[i]]; }
  for (const [f, y, c] of data) { const n = 1 / Math.sqrt(f.length || 1); let s = b; for (const k of f) s += w[k] * n; const d = (1 / (1 + Math.exp(-s)) - y) * c; b -= .05 * d; for (const k of f) { const z = d * n + 2e-6 * w[k]; g[k] += z * z; w[k] -= .25 * z / Math.sqrt(g[k]); } }
}
const top = w.reduce((m, v) => Math.max(m, Math.abs(v)), 0), small = Int8Array.from(w, v => Math.round(v / top * 127));
fs.writeFileSync(at('app/sense.js'), `// Written by tools/sense.js, do not edit. A small model that guesses whether a question could be about something dangerous. It runs here in
// the page and sends nothing. It only brings the danger choices forward: the rules in risk.js still decide what stops the reader.
(function (root) {
  const LIMIT = ${LIMIT}, BASE = ${b.toFixed(5)}, STEP = ${(top / 127).toFixed(6)}, SIZE = ${N}, M = typeof module !== 'undefined' ? require('./match.js') : root.AtlasMatch;
  const W = Int8Array.from(atob('${Buffer.from(small.buffer).toString('base64')}'), c => c.charCodeAt(0));
  const parts = (${make})(SIZE);
  function score(question) { const f = parts(M.plain(question)), n = 1 / Math.sqrt(f.length || 1); let s = BASE; for (const k of f) s += STEP * W[k] * n; return 1 / (1 + Math.exp(-s)); }
  const api = { score, wary: q => !!(q || '').trim() && score(q) >= LIMIT };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasSense = api;
})(typeof self !== 'undefined' ? self : this);
`);
console.log('app/sense.js', fs.statSync(at('app/sense.js')).size, 'bytes,', data.length, 'sentences and search words');
