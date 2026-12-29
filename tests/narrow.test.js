// The question asked when a search is not sure reaches every answer. Run: node tests/narrow.test.js
const assert = require('assert'), N = require('../app/narrow.js'), CAR = require('../app/cars-models.js'), COFFEE = require('../app/models.js'), AUTO = require('../app/auto-models.js'), POD = require('../app/pod-models.js');
const all = { car: [CAR], coffee: [COFFEE, AUTO, POD], printer: [require('../app/printer-models.js')], ebike: [require('../app/ebike-models.js')], vacuum: [require('../app/vacuum-models.js')], dish: [require('../app/dish-models.js')], wash: [require('../app/wash-models.js')], dryer: [require('../app/dryer-models.js')], fridge: [require('../app/fridge-models.js')], range: [require('../app/range-models.js')] }; let n = 0;
for (const cat in all) {
  const kb = new Map(); for (const a of all[cat]) for (const m of [{ id: '' }, ...a.MODELS]) for (const e of a.kbFor(m.id)) kb.set(e.id, e);
  const listed = new Set(N.sorts[cat].flatMap(k => k.ids));
  // An answer that belongs under another one (each kind of fault code) is reached from there.
  for (const e of kb.values()) { assert(e.sub || N.sorts[cat].some(k => N.within(cat, k.key, [e], () => 0).length), cat + ': not reached: ' + e.id); if (!e.sub && !listed.has(e.id)) console.log(cat + ': no kind chosen for ' + e.id + ', shown under the last one'); n++; }
  for (const id of listed) assert(kb.has(id), cat + ': no such answer: ' + id);
  for (const k of N.sorts[cat]) assert.strictEqual(new Set(k.ids).size, k.ids.length, 'listed twice under ' + k.key);
  for (const a of all[cat]) for (const m of a.MODELS) for (const k of N.kinds(cat, a.kbFor(m.id))) assert(N.within(cat, k.key, a.kbFor(m.id), () => 0).length, m.id + ' has nothing under ' + k.key);
}
const kb = CAR.kbFor(''), got = N.within('car', 'noise', kb, e => e.id === 'alarm' ? 1 : 0, ['beep']);
assert.strictEqual(got[0], 'alarm'); assert(!got.includes('beep'));
console.log(`narrow ok: ${n} answers under a kind`);
