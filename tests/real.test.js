// Real repair records: the counts add up, failures are kept, nothing personal or percentage-like is shown, and the licence is stated.
const assert = require('assert'), fs = require('fs'), path = require('path'), read = f => fs.readFileSync(path.join(__dirname, '../app', f), 'utf8');
const D = require('../app/cases.js'), { T, GROUP } = require('../app/real.js'), A = require('../app/auto-models.js'), KB = [...A.KB, ...A.MODELS.flatMap(m => A.kbFor(m.id))];
const R = ['fixed', 'later', 'gave', 'unknown'], total = c => R.reduce((n, k) => n + c[k], 0), sum = o => Object.values(o).reduce((a, b) => a + b, 0);
for (const k of R) assert.strictEqual(Object.values(D.groups).reduce((n, g) => n + g[k], 0), D.read[k], k + ' does not add up');
assert(total(D.read) <= total(D.all)); assert(sum(D.all.why) <= D.all.gave);
for (const [id, g] of Object.entries(GROUP)) { assert(KB.some(e => e.id === id), 'no such answer: ' + id); assert(D.groups[g], 'no such group: ' + g); assert(D.cases.some(x => x.g === g && x.r === 'fixed') && D.cases.some(x => x.g === g && x.r !== 'fixed'), g + ' needs a repaired and an unrepaired example'); }
for (const [n, g] of Object.entries(D.groups)) { assert(sum(g.did) <= g.fixed, n); assert(sum(g.stuck) <= g.later + g.gave, n); for (const l of ['en', 'zh']) { assert(T[l].groups[n], n); for (const k of [...Object.keys(g.did), ...Object.keys(g.stuck)]) assert(T[l].d[k], k); } }
assert.strictEqual(new Set(D.cases.map(x => x.id)).size, D.cases.length); assert(D.cases.length >= 30);
for (const x of D.cases) {
  assert(D.groups[x.g] && R.includes(x.r) && /^[a-z]+_\d+$/.test(x.id) && x.y > 2010, x.id);
  assert(/[一-龥]/.test(x.zh) && !/[一-龥]/.test(x.en) && x.en.length < 220, x.id);
  assert(!/@|https?:|\d{5}/.test(x.en + x.zh), 'contact details? ' + x.id);
  for (const l of ['en', 'zh']) if (x.why) assert(T[l].w[x.why], x.why);
  assert.deepStrictEqual(Object.keys(x), ['id', 'g', 'r', 'why', 'brand', 'age', 'at', 'y', 'en', 'zh'], x.id);
}
const keys = o => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' ? keys(v).map(x => k + '.' + x) : [k]);
assert.deepStrictEqual(keys(T.en), keys(T.zh));
assert.strictEqual(D.source.licence, 'CC BY-SA 4.0'); assert(/CC BY-SA 4\.0/.test(read('cases.js').slice(0, 900))); assert(/CC BY-SA 4\.0/.test(fs.readFileSync(path.join(__dirname, '../README.md'), 'utf8')));
console.log('real ok');
