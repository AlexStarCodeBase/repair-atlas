// node tests/works.test.js — how a machine works, and "what if": every sentence has a page, and a simulation never claims more than the manual.
const K = require('../app/works.js'), A = require('../app/models.js'), R = require('../app/relations.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
for (const [id, f] of Object.entries(K.FACTS)) {
  ok(f.checked && f.zh && f.en && !R.LINKS[id], id, 'text, or a name relations.js already uses'); ok(Object.keys(f.at).length && Object.entries(f.at).every(([k, p]) => A.S[k] && (p > 0 || /^\d+[-–]\d+$/.test(p)) && Object.values(K.MANUAL).flat().includes(k)), id, 'source or page');
  ok(f.type === 'causes' || /^sign\./.test(id) || Object.values(K.MODES).some(m => m.steps.flat().includes(id)), id, 'not used');
}
for (const m of A.MODELS) {
  if (!K.MANUAL[m.id]) { ok(!K.modesOf(m.id).length && !K.faultsOf(m.id, 'brew').length && !K.simulate(m.id, 'noflow.tank'), m.id, 'shown without a manual'); continue; }
  for (const mode of ['brew', 'steam']) {
    const w = K.modeOf(m.id, mode), parts = A.partsOf(m); ok(w && w.steps.length >= 4 && w.boxes.includes(w.end), m.id, mode, 'too few steps');
    for (const s of w.steps) { ok(parts.includes(s.part) && w.boxes.includes(s.box) && s.head[0] && s.head[1] && s.page && [].concat(K.MANUAL[m.id]).includes(s.src), m.id, mode, s.id); ok(!s.lit.includes('in') || w.boxes.includes('tank'), m.id, s.id, 'water from a tank that is not drawn'); }
    ok(w.steps.some(s => s.lit.includes('end')) && !w.steps[w.steps.length - 1].lit.length, m.id, mode, 'does not finish');
    for (const id of K.faultsOf(m.id, mode)) {
      const v = K.simulate(m.id, id), kinds = Object.values(v.state).map(s => s.kind); ok(v.why && v.why.page && v.why.type === 'causes' && [].concat(K.MANUAL[m.id]).includes(v.why.src), m.id, id, 'no sourced cause');
      ok(kinds.filter(k => k === 'assumed').length === 1 && w.boxes.includes(v.box) && Object.keys(v.state).length === w.boxes.length, m.id, id, 'one assumed box');
      ok(Object.entries(v.state).every(([b, s]) => s.kind === 'unknown' ? !s.text : s.kind === 'assumed' || K.FAULTS[id].then[b]), m.id, id, 'says more than the manual'); ok(v.signs.every(s => s.page), m.id, id, 'sign without a page');
      ok(A.kbFor(m.id).some(e => e.id === v.entry), m.id, id, 'no answer to open for a real problem'); ok(v.same.every(x => K.faultsOf(m.id, mode).includes(x)), m.id, id, 'compares with a fault not shown');
    }
  }
}
// A cause one manual leaves out is not borrowed from another machine.
ok(K.simulate('bianca', 'noflow.paddle') && !K.simulate('marax', 'noflow.paddle') && !K.simulate('mini', 'steam.off') && !K.simulate('bes920', 'noflow.scale') && !K.simulate('bes500', 'noflow.heat'), 'borrowed cause');
// Every machine has both walk-throughs and at least one simulation, and general advice never gets into them.
ok(A.MODELS.every(m => K.modesOf(m.id).length === 2 && K.faultsOf(m.id, 'brew').length), 'a machine without the working drawing or a simulation'); ok(!K.simulate('silvia', 'noflow.airlock') && !K.faultsOf('silvia', 'brew').some(id => K.simulate('silvia', id).why.general), 'general advice in a simulation');
ok(K.simulate('ec260', 'steam.dirty').see === 'foam' && K.simulate('bes450', 'steam.tip').see === 'steam', 'what a dirty frother looks like');
ok(K.simulate('bes450', 'noflow.tank').state.boiler.kind === 'unknown' && K.simulate('bes450', 'noflow.tank').signs.length === 2, 'BES450 empty tank');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
