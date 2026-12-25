// node tests/cars-works.test.js — how a car starts, drives off and watches its tires: every sentence has a source, and a simulation never claims more than that.
const K = require('../app/cars-works.js'), A = require('../app/cars-models.js'), R = require('../app/relations.js'), F = require('../app/cars-flows.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const books = new Set(Object.values(K.MANUAL));
for (const [id, f] of Object.entries(K.FACTS)) {
  ok(f.checked && f.zh && f.en && !R.LINKS[id], id, 'text, or a name relations.js already uses'); ok(f.general ? A.S[f.general] : Object.keys(f.at).length, id, 'no source');
  ok(Object.entries(f.at).every(([k, p]) => books.has(k) && (Array.isArray(p) ? A.S[p[0]] : p && A.S[k])), id, 'source or page');
  ok(f.type === 'causes' || Object.values(K.MODES).some(m => m.steps.flat().includes(id)), id, 'not used');
  ok(!/[\u4e00-\u9fff]/.test(f.en + f.head[1]) && !/[A-Za-z]{4,} [a-z]{3,} [a-z]{3,}/.test(f.zh + f.head[0]), id, 'language mix');
}
for (const lang of ['zh', 'en']) for (const [k, m] of Object.entries(K.MODES)) { ok(K.T[lang].modes[k] && K.T[lang].note(k).indexOf('undefined') < 0, lang, k); m.order.forEach(b => ok(K.T[lang].box[b] && K.SCENES[k].box[b] && K.SHOW[b], lang, k, b, 'no name or place')); }
for (const [k, m] of Object.entries(K.MODES)) for (const [f, ends] of Object.entries(m.flows)) ok(K.SCENES[k].flow[f] && ends.every(b => m.order.includes(b)) && m.lit.some(l => l.includes(f)), k, f, 'arrow not drawn or never used');
for (const m of A.MODELS) {
  ok(K.modesOf(m.id).join() === (m.ev ? 'drive,tires' : m.hev ? 'own,tires' : K.HYBRID[m.id] ? 'start,hybrid,tires' : 'start,tires'), m.id, 'which demonstrations', K.modesOf(m.id));
  for (const mode of K.modesOf(m.id)) {
    const w = K.modeOf(m.id, mode), parts = A.partsOf(m); ok(w.steps.length >= 6 && w.boxes.includes(w.end), m.id, mode, 'too few steps');
    for (const s of w.steps) { ok((mode === 'hybrid' ? A.PARTS[s.part] : parts.includes(s.part) && parts.includes(K.SHOW[s.box])) && w.boxes.includes(s.box) && A.S[s.src] && (s.general || s.src === K.MANUAL[m.id] || !s.page), m.id, mode, s.id); if (m.ev) ok(!/发动机转|启动机|汽油|starter|gasoline/.test(s.text.join()), m.id, s.id, 'engine words on an electric car'); }
    const list = K.faultsOf(m.id, mode); ok(list.length, m.id, mode, 'nothing to simulate');
    for (const id of list) {
      const v = K.simulate(m.id, id), kinds = Object.values(v.state).map(s => s.kind); ok(v.why && v.why.type === 'causes' && A.S[v.why.src], m.id, id, 'no sourced cause');
      ok(kinds.filter(k => k === 'assumed').length === 1 && w.boxes.includes(v.box) && Object.keys(v.state).length === w.boxes.length && Object.keys(K.FAULTS[id].then).every(b => w.boxes.includes(b)), m.id, id, 'one assumed box');
      ok(Object.entries(v.state).every(([b, s]) => s.kind === 'unknown' ? !s.text : s.kind === 'assumed' || K.FAULTS[id].then[b]), m.id, id, 'says more than the source');
      ok(K.T.zh.result[v.see] && K.T.en.result[v.see] && (!v.entry ? ['noready', 'early'].includes(v.see) : F.flowOf(m.id, v.entry)), m.id, id, 'no result text, or no check to open for a real problem'); ok(v.same.every(x => list.includes(x)), m.id, id, 'compares with a fault not shown');
    }
  }
}
// What one car's manual says is not lent to another, and the page can tell when a sentence is a general one.
const step = (m, mode, id) => K.modeOf(m, mode).steps.find(s => s.id === id);
ok(step('crv', 'tires', 'air.speed') && !step('crv', 'tires', 'air.sensor') && step('camry', 'tires', 'air.sensor') && step('x3', 'tires', 'air.watch'), 'how the pressure is watched');
ok(step('defender', 'start', 'go.starter').general && !step('camry', 'start', 'go.crank').general && step('modely', 'drive', 'ev.drive').general, 'general sources are marked');
ok(!K.simulate('elantra', 'nostart.flood') && !K.simulate('modely', 'evstart.hv') && !K.simulate('x3', 'tpms.leak') && !K.simulate('r1s', 'nostart.jump'), 'borrowed cause');
ok(Object.keys(K.HYBRID).length === 26 && Object.keys(K.HYBRID).every(id => A.modelOf(id) && !A.modelOf(id).ev && !A.modelOf(id).hev) && !!step('rav4', 'hybrid', 'hy.plug') && !step('camry', 'hybrid', 'hy.plug') && step('camry', 'hybrid', 'hy.ready').general && step('f150', 'hybrid', 'hy.ready').page === 247, 'hybrid versions');
ok(['camryh', 'prius', 'accordh', 'crvh'].every(m => K.modeOf(m, 'own').steps.every(s => !s.general) && !step(m, 'own', 'hy.plug') && K.simulate(m, 'if.flat').entry === 'nostart') && ['ioniq5', 'bz4x', 'mache', 'prologue'].every(m => step(m, 'drive', 'ev.button') && !step(m, 'drive', 'ev.low')) && !step('modely', 'drive', 'ev.button') && !K.simulate('mache', 'ready.empty'), 'hybrids and electric cars with a start button');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
