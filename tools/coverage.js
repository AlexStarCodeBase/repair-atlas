// What each model is covered for, how far each check can be relied on, and what changed since the last count.
// node tools/coverage.js           compare with tests/coverage.json and list what was added, removed or changed
// node tools/coverage.js --write   accept the present state as the new count. The sums over all models are left out of the file,
// because every new model changes them and two branches that add models would always conflict there
const fs = require('fs'), path = require('path'), FILE = path.join(__dirname, '../tests/coverage.json');
const T = require('../app/trace.js'), W = require('../app/works.js'), CW = require('../app/cars-works.js'), D = require('../app/cases.js');
// The bean-to-cup and the pod machines join the same list on the page, but have their own problems, so they are counted apart.
const A = require('../app/pod-models.js'), AW = require('../app/auto-works.js'), PW = require('../app/pod-works.js'), PR = require('../app/printer-models.js'), PRW = require('../app/printer-works.js'), EB = require('../app/ebike-models.js'), EBW = require('../app/ebike-works.js'), RV = require('../app/vacuum-models.js'), DW = require('../app/dish-models.js'), WM = require('../app/wash-models.js'), DY = require('../app/dryer-models.js'), FG = require('../app/fridge-models.js'), RG = require('../app/range-models.js'); require('../app/pod-pics.js'); require('../app/printer-pics.js'); require('../app/ebike-pics.js'); require('../app/vacuum-pics.js'); require('../app/dish-pics.js'); require('../app/wash-pics.js'); require('../app/dryer-pics.js'); require('../app/fridge-pics.js'); require('../app/range-pics.js');
const SECTIONS = { coffee: [Object.assign({}, A, { MODELS: A.SEMI }), W], auto: [Object.assign({}, A, { MODELS: A.MODELS.filter(m => m.bean) }), AW], pod: [Object.assign({}, A, { MODELS: A.MODELS.filter(m => m.pod) }), PW], car: [require('../app/cars-models.js'), CW], printer: [PR, PRW], ebike: [EB, EBW], vacuum: [RV, null], dish: [DW, null], wash: [WM, null], dryer: [DY, null], fridge: [FG, null], range: [RG, null] };
// combos: "model/problem" -> how it is answered. "model", "mixed" and "general" are guided checks (see basis() in app/trace.js); "steps" is
// a plain list of steps written for this model and "common" one that is the same for every model; "none" = this model does not have that part.
function count() {
  const combos = {}, sources = {}, demos = {}, noPicture = [], faults = [], models = {};
  for (const [cat, [api, works]] of Object.entries(SECTIONS)) {
    const all = [...new Set(api.MODELS.flatMap(m => api.kbFor(m.id).map(e => e.id)))]; models[cat] = api.MODELS.map(m => m.id);
    for (const m of api.MODELS) {
      const kb = api.kbFor(m.id), guided = T.flowsOf(m.id);
      for (const id of all) { const e = kb.find(x => x.id === id); combos[m.id + '/' + id] = !e ? 'none' : guided.includes(id) ? T.basis(m.id, id) : e.own ? 'steps' : 'common'; }
      for (const id of guided) { const c = T.check(m.id, id), w = c.steps.flatMap(s => s.why); sources[m.id + '/' + id] = { questions: c.steps.length, reasons: w.length, general: w.filter(x => x.general).length, withPage: w.filter(x => x.page).length }; faults.push(...T.faults(api, m.id, id)); c.steps.forEach(s => { if (!s.picture) noPicture.push(m.id + '/' + id + '/' + s.id); }); }
      demos[m.id] = works ? Object.fromEntries(works.modesOf(m.id).map(k => [k, works.faultsOf(m.id, k).length])) : {};
    }
  }
  const total = o => ['fixed', 'later', 'gave', 'unknown'].reduce((n, k) => n + o[k], 0), tally = {}; for (const v of Object.values(combos)) tally[v] = (tally[v] || 0) + 1;
  return { totals: { coffee: models.coffee.length, auto: models.auto.length, pod: models.pod.length, car: models.car.length, printer: models.printer.length, ebike: models.ebike.length, vacuum: models.vacuum.length, dish: models.dish.length, wash: models.wash.length, dryer: models.dryer.length, fridge: models.fridge.length, range: models.range.length, guided: Object.keys(sources).length, combos: tally, records: total(D.read), examples: D.cases.length }, combos, guided: sources, demos, noPicture, faults, circles: T.circles() };
}
function compare(old, now) {
  const a = old.combos, b = now.combos; return { added: Object.keys(b).filter(k => !(k in a) || a[k] === 'none' && b[k] !== 'none'), removed: Object.keys(a).filter(k => !(k in b) || b[k] === 'none' && a[k] !== 'none'), changed: Object.keys(b).filter(k => k in a && a[k] !== b[k] && a[k] !== 'none' && b[k] !== 'none').map(k => `${k}: ${a[k]} -> ${b[k]}`), demos: Object.keys({ ...old.demos, ...now.demos }).filter(k => JSON.stringify(old.demos[k]) !== JSON.stringify(now.demos[k])), examples: now.totals.examples - old.totals.examples, records: now.totals.records - old.totals.records };
}
module.exports = { count, compare, FILE };
if (require.main === module) {
  const now = count(), had = fs.existsSync(FILE); console.log(JSON.stringify(now.totals)); console.log('faults: ' + now.faults.length + ', parts fitted in a circle: ' + now.circles.length + ', questions without a picture: ' + now.noPicture.length);
  if (had) for (const [k, v] of Object.entries(compare(JSON.parse(fs.readFileSync(FILE)), now))) if (Array.isArray(v) ? v.length : v) console.log(k + ': ' + (Array.isArray(v) ? v.length + '\n  ' + v.join('\n  ') : v));
  if (process.argv.includes('--write')) { const { records, examples } = now.totals; fs.writeFileSync(FILE, JSON.stringify({ ...now, totals: { records, examples } }, null, 1) + '\n'); console.log('written'); }
}
