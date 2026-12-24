// node tests/own.test.js — steps that give a car's own manual (cars-own.js, cars-fuses.js): the words, the page and the way out fit together.
const F = require('../app/cars-flows.js'), C = require('../app/cars-models.js'), { FUSES, WHAT, STEP } = require('../app/cars-fuses.js'); require('../app/sorts.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const mans = new Set(C.MODELS.map(m => (F.FLOWS[m.id + '/tpms'] || { manual: m.man }).manual));
for (const [man, f] of Object.entries(FUSES)) {
  ok(mans.has(man), man, 'no car has this manual');
  for (const [k, b] of Object.entries(f.box)) ok(b.length === 3 && /[一-龥]/.test(b[0]) && !/[一-龥]/.test(b[1]) && b[2], man, k, 'box');
  for (const [k, v] of Object.entries(f)) if (!['box', 'shop', 'off', 'print'].includes(k)) ok(WHAT[k] && f.box[v[0]] && v[1].split(';').every(x => /^\s*(|L|R|LH|RH|D|P|F|B|BL|BR)\|[^|]+\|(\d+(\.\d+)?)?$/.test(x)), man, k, 'circuit', v);
  ok((f.shop || []).every(c => f[c]), man, 'a circuit left to a dealer is not listed');
}
const used = new Set();
for (const m of C.MODELS) for (const [step, c] of Object.entries(STEP)) {
  const [id, k] = step.split('/'), f = F.flowOf(m.id, id), x = f && f.nodes[k], own = f && FUSES[f.manual]; if (!own) { ok(!x || /保险丝/.test(x.zh[0]), m.id, step); continue; }
  if (!x) { ok(C.kbFor(m.id).every(e => e.id !== id || e.own), m.id, step, 'the fuse step is missing'); continue; }
  used.add(step); const w = F.whyOf(f, k), shop = c && own[c] && (own.shop || []).includes(c);
  ok(w.length && w.every(x => !x.general && x.src), m.id, step, 'the reason is not from this car\'s manual'); ok(!c || !own[c] || own[c][1].split(';').every(s => x.zh.join('').includes(s.split('|')[1]) && x.en.join('').includes(s.split('|')[1])), m.id, step, 'the fuse is not named'); ok(x.en[0].length <= 150 && x.zh[0].length <= 60, m.id, step, 'the action is too long to take in at once', x.en[0].length, x.zh[0].length);
  // A fuse the manual leaves to a dealer is only looked at: nothing there can end as fixed.
  ok(x.to.some(o => o[3] === 'solved') === !shop && (!shop || /维修店更换/.test(x.zh[1])), m.id, step, 'who changes it');
  // Next to a high-voltage battery the orange cables are named every time.
  ok(!(m.ev || m.hev) || /橙色/.test(x.zh[1]) && /orange/.test(x.en[1]), m.id, step, 'high voltage'); ok(!own.off || !/引擎盖|后备箱/.test(x.zh[1]) || /断开电瓶/.test(x.zh[1]), m.id, step, 'battery first');
}
// Steps taken from a manual: both languages, a page, and a freed shift lever never counts as repaired.
const PICS = require('../app/pics.js').D; require('../app/cars-more.js'); require('../app/cars-daily.js');
const { STEPS, EPAS } = require('../app/cars-steps.js');
for (const [s, by] of Object.entries(STEPS)) for (const [man, w] of Object.entries(by)) ok(mans.has(man) && w[0] && (w.length === 1 || (w.length === 5 || w[5] === undefined && (!w[6] || w[6].length === 3) || PICS[w[5]]) && [1, 2].every(i => /[一-龥]/.test(w[i])) && [3, 4].every(i => w[i] && !/[一-龥]/.test(w[i]))), s, man);
for (const m of C.MODELS) { const f = F.flowOf(m.id, 'shift'), x = f && f.nodes.free; if (x) ok(x.to.every(o => o[3] === 'hand') && /驻车制动/.test(x.zh[1]) && /踩住刹车/.test(x.zh[1]), m.id, 'freeing the shift lever'); }
// Every step taken from a manual is in the check of each car with that manual, and its reason names that manual. An engine is never started in a closed garage.
const taken = new Set();
for (const m of C.MODELS) for (const [s, by] of Object.entries(STEPS)) { const [id, k] = s.split('/'), f = F.flowOf(m.id, id), x = f && f.nodes[k]; if (!x || !by[f.manual]) continue; const w = by[f.manual]; taken.add(s + '.' + f.manual);
  ok(F.whyOf(f, k).every(y => !y.general && y.src), m.id, s, 'the reason is not from this car\'s manual'); ok(w.length === 1 || x.zh[0] === w[1] && x.en[1] === w[4], m.id, s, 'the words');
  if (s === 'remotestart/order') ok(m.ev || /关着门的车库/.test(x.zh[1]) && /closed garage/.test(x.en[1]), m.id, 'exhaust warning'); }
for (const [s, by] of Object.entries(STEPS)) for (const man of Object.keys(by)) ok(taken.has(s + '.' + man), s, man, 'no car uses this step');
ok(Object.keys(STEP).every(s => used.has(s)), 'a step in the list that no car has', Object.keys(STEP).filter(s => !used.has(s)).join());
// A release that takes an electronic gearbox out of Park: the parking brake first, the warning that the car can roll, and it never ends as repaired.
for (const m of C.MODELS) { const f = F.flowOf(m.id, 'shift'), x = f && f.nodes.park; if (x) ok(x.to.every(o => o[3] === 'hand') && x.zh[1].indexOf('拉紧驻车制动') < x.zh[1].search(/撬开|打开/) && /拉紧驻车制动/.test(x.zh[1]) && /踩住刹车/.test(x.zh[1]) && /溜走/.test(x.zh[1]) && /roll away/.test(x.en[1]) && /不能就这样开走/.test(x.to[0][4][0]), m.id, 'the park release'); }
// A gearbox reset clears a passing fault, so the car still goes to a shop. A burning smell never leads to trying again.
for (const m of C.MODELS) { const f = F.flowOf(m.id, 'gearbox'), x = f && f.nodes.reset; if (x) ok(x.to.every(o => o[3] !== 'solved') && /焦味/.test(x.zh[1]) && /burning smell/.test(x.en[1]) && x.to.some(o => o[3] === 'tow') && F.walk(f, [['bad', 'yes']]).at === 'tow' && F.walk(f, [['bad', 'no'], ['moves', 'yes']]).at === 'reset', m.id, 'the gearbox reset'); }
// Heavy steering is never driven, whatever the manual allows with only the light on. A car with electric steering is not sent looking for fluid.
for (const m of C.MODELS) { const f = F.flowOf(m.id, 'steering'); if (!f) continue; ok(f.nodes.restart.to.some(o => o[0] === 'no' && o[3] === 'tow'), m.id, 'heavy steering'); ok(!EPAS[f.manual] || !f.nodes.fluid && F.whyOf(f, 'tires').some(w => !w.general && w.src), m.id, 'electric steering'); }
// The steps of the espresso machines: each is used, has both languages and names this machine's manual. A handle that slips never comes off before the water has stopped.
const A = require('../app/models.js'), CUPS = require('../app/coffee-steps.js').STEPS, poured = new Set();
for (const m of A.SEMI) for (const [s, by] of Object.entries(CUPS)) { const [id, k] = s.split('/'), f = F.flowOf(m.id, id), x = f && f.nodes[k], w = x && by[f.manual]; if (!w) continue; poured.add(s + '.' + f.manual);
  ok(F.whyOf(f, k).every(y => !y.general && y.src), m.id, s, 'the reason is not from this machine\'s manual'); ok(w.length === 1 || x.zh[0] === w[1] && x.en[1] === w[4] && [1, 2].every(i => /[一-龥]/.test(w[i])) && [3, 4].every(i => !/[一-龥]/.test(w[i])) && (!w[5] || PICS[w[5]]), m.id, s, 'the words');
  ok(s !== 'slip/off' || /1–2 分钟/.test(x.zh[0]) && /1–2 minutes/.test(x.en[0]), m.id, 'pressure before the handle'); }
for (const [s, by] of Object.entries(CUPS)) for (const man of Object.keys(by)) ok(poured.has(s + '.' + man), s, man, 'no machine uses this step');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
