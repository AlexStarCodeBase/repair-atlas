// A model of a known kind needs data only: one model of each kind (gasoline car, electric car, machine with a portafilter, fully automatic, pods) is taken out of a copy of the site and put back, file by file. See tools/replay.js.
const assert = require('assert'), { replay } = require('../tools/replay.js');
for (const id of ['sentra', 'ioniq5', 'bes500', 'magentaplus', 'kslim']) {
  const r = replay(id); assert(r.gone && r.same, id + ' does not come back exactly as it was'); assert.deepStrictEqual([r.changed, r.known], [[], []], 'another model changed, or page logic knows ' + id);
  assert(r.steps[0][1].length > 1 && !r.steps[r.steps.length - 1][1].length && r.steps.every(([, g]) => !g.some(l => /Error/.test(l))), id + ': tools/model.js must name what is still missing at every step, and nothing at the end');
}
console.log('replay ok');
