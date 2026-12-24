// Key figures: each one is in the register with its source, page and date, and one that is held back or loses its source leaves no trace on the page.
const assert = require('assert'), path = require('path'), APP = path.join(__dirname, '../app'); let n = 0; const ok = (v, m) => { n++; assert(v, m); };
// Loads the lists again with something held back, the way the page would after an edit of held.js.
function load(sources = [], figures = []) {
  for (const k of Object.keys(require.cache)) if (k.startsWith(APP) || k.includes('/tools/')) delete require.cache[k];
  const H = require('../app/held.js'); sources.forEach(s => H.WITHDRAWN.add(s)); figures.forEach(f => { H.HELD[f] = 'test'; });
  const C = require('../app/cars-models.js'), A = require('../app/pod-models.js'), F = require('../app/cars-flows.js'); require('../app/auto-flows.js'); require('../app/pod-flows.js');
  for (const f of ['works', 'auto-works', 'pod-works', 'cars-works', 'looks', 'steps', 'decide', 'named', 'risk', 'sense', 'cases']) require('../app/' + f + '.js');
  return { H, C, A, F, T: require('../app/trace.js') };
}
const all = (x, api, id) => JSON.stringify([api.kbFor(id).map(e => [e.zh, e.en]), Object.keys(x.F.FLOWS).filter(k => k.startsWith(id + '/')).map(k => x.F.flowOf(id, k.slice(id.length + 1))).filter(Boolean).map(f => f.nodes)]);

// The register holds every figure with a number, exactly as shown, from the source the page names.
let x = load(); const REGS = require('../tools/figures.json'), REG = REGS.cars, NAMES = x.C.MODELS.map(m => m.id); ok(!x.H.WITHDRAWN.size || Object.keys(x.H.HELD).every(k => x.H.HELD[k]), 'a held figure needs a reason');
assert.deepStrictEqual(Object.keys(REG).filter(id => !NAMES.includes(id)), [], 'a model that is gone');
const figs = NAMES.flatMap(id => x.C.FIGURES.map(k => [id, k, x.C.figure(id, k)])).filter(f => f[2]);
for (const [id, k, g] of figs) { const r = REG[id] && REG[id][k], at = id + '/' + k; if (!r && k === 'lugnote' && !/\d/.test(g.value[1])) continue; ok(r, at + ' is not in tools/figures.json (cars/check-figures.js --write)');
  ok(r.value === g.value[1] && r.src === g.src, at + ' was changed after its last check'); ok(x.C.S[r.src] && /^https:/.test(x.C.S[r.src][1]) && /^\d{4}-\d\d-\d\d$/.test(r.checked) && (r.how === 'original' ? r.page : r.how === 'online' && r.page === null), at + ' source, page or date'); }
const own = x.A.MODELS.flatMap(m => x.A.FIGURES.map(k => [m.id, k, x.A.figure(m.id, k)])).filter(f => f[2]); assert.deepStrictEqual(Object.keys(REGS.coffee).filter(id => !x.A.modelOf(id)), [], 'a machine that is gone');
for (const [id, k, g] of own) { const r = (REGS.coffee[id] || {})[k], at = id + '/' + k; ok(r && r.value === g.value[1] && r.src === g.src && x.A.S[r.src] && (r.how === 'original' ? r.page : r.how === 'online' && r.page === null) && /^\d{4}-\d\d-\d\d$/.test(r.checked), at + ' is not in tools/figures.json as shown (coffee/check-figures.js --write)'); }
const S = require('../tools/source.js'); ok(S.figures('bes450').length === 2 && S.hit('kmini').figures.includes('kmini/off') && S.hit('kmini/off').answers.includes('kmini/ppower'), 'what depends on the source of a machine'); ok(S.figures('camry').every(f => f.shown) && S.hit('camry').figures.includes('camry/lug') && S.hit('camry/lug').answers.includes('camry/flat') && S.hit('nosuch') === null, 'what depends on a source');

// Every figure held at once: none of the values is left in any answer or check, and the reader is sent to the manual instead.
const cars = figs.filter(f => f[1] !== 'oil').map(([id, k, g]) => [id, k, g.value]), machines = own.map(([id, k, g]) => [id, k, g.value]);
x = load([], [...figs.map(f => f[0] + '/' + f[1]), ...machines.map(m => m[0] + '/' + m[1])]);
// A waiting time counts only where the sentence is about oil: five minutes are also how long a helping car runs.
const about = (k, text) => k !== 'wait' ? text : (text.match(/"[^"]*"/g) || []).filter(t => /机油|\boil\b/i.test(t)).join();
const left = []; for (const id of NAMES) { const text = all(x, x.C, id); ok(!/undefined|null,null/.test(text) && !x.C.FIGURES.some(k => x.C.modelOf(id)[k]), id); for (const [i, k, v] of cars) if (i === id && v.some(s => /\d/.test(s) && about(k, text).includes(s))) left.push(id + '/' + k); }
assert.deepStrictEqual(left, [], 'a figure that is written into the words of an answer stays when it is held back');
// Two hours are also how long a machine that has been in the cold has to stand in the room.
for (const [id, k, v] of machines) { const m = x.A.modelOf(id); ok(m[k] === null && !(m.about || []).join().includes(v[1]), id + ' ' + k); if (k === 'off') for (const e of x.A.kbFor(id).filter(e => /^p(power|lights|noclock)$/.test(e.id))) ok(!v.some(s => JSON.stringify([e.zh, e.en, x.F.flowOf(id, e.id)]).replace(/2 小时以上|at least 2 hours/g, '').includes(s)), id + ' off in ' + e.id); }
ok(/手册规定的扭矩/.test(all(x, x.C, 'camry')), 'the manual is named instead');

// A source is withdrawn: its figures, reasons and answers go, what rests on others stays, and no check leads to an answer that is gone without the page noticing.
const [part, of] = (process.argv[2] || '').split('/').map(Number), every = [...new Set([...Object.keys(x.C.S), ...Object.keys(x.A.S)])];   // node tests/held.test.js 1/4 = a quarter of all sources
for (const src of of ? every.filter((_, i) => i % of === part - 1) : ['camry', 'tlug', 'silvom', 'BES450', 'trip', 'ph3200', 'kmini', 'ioniq5']) {
  x = load([src]);
  for (const api of [x.C, x.A]) for (const id of ['', ...api.MODELS.map(m => m.id)]) { const kb = api.kbFor(id); ok(kb.length && kb.every(e => e.src.length && !e.src.includes(src)), src + ' ' + id + ' still names the source'); if (id) for (const e of kb) { const f = x.F.flowOf(id, e.id); if (f && x.F.sourcesOf(f).includes(src)) ok(false, src + ' ' + id + '/' + e.id); } }
  for (const [id, k, g] of own) if (g.src === src) ok(x.A.modelOf(id)[k] === null, src + ' ' + id + '/' + k);
  for (const [id, k, g] of figs) if (g.src === src) ok(x.C.modelOf(id)[k] === null, src + ' ' + id + '/' + k);
}
// Nor does the page go on naming it: not as the source of the figures, not as the basis, not as the page a place was read on.
for (const src of ['camry', 'ioniq5', 'BES450', 'silvom']) { x = load([src]); const PL = { C: require('../app/places.js'), A: require('../app/coffee-places.js') };
  for (const k of ['C', 'A']) for (const m of x[k].MODELS) { ok(!m.specs.includes(src), src + ' ' + m.id + ' is still a source of its figures'); for (const p of x[k].partsOf(m)) { const s = PL[k].say(m, p, 0); ok(!s || s.src !== src, src + ' ' + m.id + ' ' + p + ' still names it for the place'); } }
  if (src === 'camry') ok(/已停用/.test(x.C.modelOf('camry').basis[0]) && !/用户手册（/.test(x.C.modelOf('camry').basis[0]), 'the withdrawn manual is no basis'); }
x = load(['camry']); ok(x.C.modelOf('camry').lug === null && x.C.modelOf('rav4').lug && !/103 N·m/.test(all(x, x.C, 'camry')), 'only the Camry loses its torque');
load(); console.log(n + ' checks, ' + (figs.length + own.length) + ' figures, 0 failed');
