// A model of a known kind needs data only: one model of each kind (gasoline car, electric car, machine with a portafilter, fully automatic, pods) is taken out of a copy of the site and put back, file by file. See tools/replay.js.
const assert = require('assert'), { replay, knows, DATA } = require('../tools/replay.js');
for (const id of ['sentra', 'ioniq5', 'bes500', 'magentaplus', 'kslim']) {
  const r = replay(id); assert(r.gone && r.same, id + ' does not come back exactly as it was'); assert.deepStrictEqual([r.changed, r.known], [[], []], 'another model changed, or page logic knows ' + id);
  assert(r.steps[0][1].length > 1 && !r.steps[r.steps.length - 1][1].length && r.steps.every(([, g]) => !g.some(l => /Error/.test(l))), id + ': tools/model.js must name what is still missing at every step, and nothing at the end');
}
// One name, one source: cars and coffee share the links between parts and the list of withdrawn sources, so a key used by both would hit both.
const A = require('../app/pod-models.js'), C = require('../app/cars-models.js'); assert.deepStrictEqual(Object.keys(A.S).filter(k => k in C.S), [], 'the same source key for cars and coffee');
const D = require('../app/decide.js').S; for (const k in D) { const o = A.S[k] || C.S[k]; assert(!o || o[1] === D[k][1], k + ' stands for two sources'); }
// A source that the page itself names has to exist, or the page does not open at all.
for (const m of require('fs').readFileSync(require('path').join(__dirname, '../app/app.js'), 'utf8').matchAll(/\.S\.(\w+)/g)) assert(A.S[m[1]] || C.S[m[1]], 'app.js names a source that is gone: ' + m[1]);
for (const m of require('fs').readFileSync(require('path').join(__dirname, '../app/decide-view.js'), 'utf8').matchAll(/\[t\.\w+, '(\w+)'\]|cite\('(\w+)'\)|K\.S\[[^\]]*\? '(\w+)' : '(\w+)'\]/g)) for (const k of m.slice(1).filter(Boolean)) assert(D[k], 'decide-view.js names a source that is gone: ' + k);
const ids = [...A.MODELS, ...C.MODELS].map(m => m.id); assert.equal(new Set(ids).size, ids.length, 'the same model id twice');
// The ones that used to pull others along: their manuals are also quoted by general answers, or their name was used twice. All models: node tools/replay.js --all
for (const id of ['camry', 'tucson', 'accordh', 'countryman', 'mini', 'e8', 'glc', 'modely', 'rogue']) { const r = replay(id, undefined, true); assert(r.gone, id); assert.deepStrictEqual([r.changed, r.known], [[], []], id + ': another model changed, or page logic knows it'); }
// Quick look at every model: files of page logic must not name one. A source list with a model's manual is written cite('... camry').
for (const m of [...A.MODELS, ...C.MODELS]) { const own = DATA[m.body ? 'car' : m.bean ? 'bean' : m.pod ? 'pod' : 'semi'], dir = require('path').join(__dirname, '../app');
  for (const f of require('fs').readdirSync(dir)) if (f.endsWith('.js') && !own.includes(f) && !/-kb\.js$/.test(f)) assert(!knows(require('fs').readFileSync(require('path').join(dir, f), 'utf8'), m.id), f + " names the model '" + m.id + "'"); }
console.log('replay ok');
