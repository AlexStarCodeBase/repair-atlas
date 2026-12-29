// Is a model finished? Lists what every model must have before it goes on the site, and what this one still lacks. See docs/STRUCTURE.md.
// node tools/model.js            one line for each model
// node tools/model.js camry      one model in full, with the file where each missing piece belongs
const T = require('../app/trace.js'), N = require('../app/named.js'), L = require('../app/looks.js'), D = require('../app/decide.js');
const A = require('../app/pod-models.js'), C = require('../app/cars-models.js'), P = require('../app/printer-models.js'), E = require('../app/ebike-models.js'), R = require('../app/vacuum-models.js'), DW = require('../app/dish-models.js'), WM = require('../app/wash-models.js'), DY = require('../app/dryer-models.js'), FG = require('../app/fridge-models.js'), RG = require('../app/range-models.js'); require('../app/auto-pics.js'); require('../app/pod-pics.js'); require('../app/printer-pics.js'); require('../app/ebike-pics.js'); require('../app/vacuum-pics.js'); require('../app/dish-pics.js'); require('../app/wash-pics.js'); require('../app/dryer-pics.js'); require('../app/fridge-pics.js'); require('../app/range-pics.js');
const W = { semi: require('../app/works.js'), bean: require('../app/auto-works.js'), pod: require('../app/pod-works.js'), car: require('../app/cars-works.js'), printer: require('../app/printer-works.js'), ebike: require('../app/ebike-works.js'), vacuum: { modesOf: () => [], faultsOf: () => [] }, dish: { modesOf: () => [], faultsOf: () => [] }, wash: { modesOf: () => [], faultsOf: () => [] }, dryer: { modesOf: () => [], faultsOf: () => [] }, fridge: { modesOf: () => [], faultsOf: () => [] }, range: { modesOf: () => [], faultsOf: () => [] } };
const REG = require('./figures.json');
const LATER = { printer: P, ebike: E, vacuum: R, dish: DW, wash: WM, dryer: DY, fridge: FG, range: RG }, later = m => Object.keys(LATER).find(k => m[k]);   // the sections that were added later
const KIND = m => later(m) || (m.body ? m.ev ? 'ev' : m.hev ? 'hev' : 'gas' : m.pod ? 'pod' : m.bean ? 'bean' : 'semi'), isCar = m => !!m.body, api = m => later(m) ? LATER[later(m)] : isCar(m) ? C : A;
const ALL = [...A.MODELS, ...C.MODELS, ...P.MODELS, ...E.MODELS, ...R.MODELS, ...DW.MODELS, ...WM.MODELS, ...DY.MODELS, ...FG.MODELS, ...RG.MODELS], two = v => Array.isArray(v) && v.length === 2 && v.every(s => typeof s === 'string' && s.trim());
// The guided checks that every other model of the same kind has: a new one is held to the same list.
const FLOWS = new Map(), flows = id => { if (!FLOWS.has(id)) FLOWS.set(id, T.flowsOf(id)); return FLOWS.get(id); };   // read once for each model, not once for each pair of models
const same = m => { const like = ALL.filter(x => x !== m && KIND(x) === KIND(m)); return like.length ? flows(like[0].id).filter(id => like.every(x => flows(x.id).includes(id))) : []; };
// Gaps that are right for that machine, each with its reason. A gap without a reason here holds the model back.
const MEANT = {
  'marax/wanddrip': 'its own manual gives other steps, so its plain list is kept',
  'bianca/sensor': 'the same', 'kes6551/airlock': 'the same', 'bes870/traywater': 'the same', 'e24/channel': 'the same',
  'e8/astuck': 'its brewer cannot be taken out by the owner', 'essenzamini/pgrounds': 'its manual says nothing about grounds in the cup', 'citiz/pgrounds': 'the same', 'pixie/pgrounds': 'the same',
  'ec9155/steam': 'its manual names no cause of weak steam that could be shown',
  'silvia/warranty': 'the maker publishes no terms for home machines, so the page sends the reader to the seller', 'go/warranty': 'the same',
  'roomba600/works': 'the pages we could read do not say how its parts work together',
  'roombai/works': 'the same', 'roombaj/works': 'the same', 'roborockq5/works': 'the same', 'roborocks7/works': 'the same', 'roborocks8/works': 'the same', 'sharkiq/works': 'the same', 'sharkai/works': 'the same', 'eufy11s/works': 'the same', 'eufy30c/works': 'the same', 'eufy15cmax/works': 'the same',
  'bosch300/works': 'its manual says what to clean, not how the parts work together',
  'bosch100/works': 'the same', 'bosch500/works': 'the same', 'bosch800/works': 'the same', 'whirldw/works': 'the same', 'kadw/works': 'the same', 'gedw/works': 'the same', 'samsungdw/works': 'the same', 'lgdw/works': 'the same', 'wdt750/works': 'the same', 'kdtm404/works': 'the same', 'gdt645/works': 'the same', 'dw80cg54/works': 'the same', 'ldfn454/works': 'the same', 'dw80b70/works': 'the same', 'ldth555/works': 'the same', 'mieledw/works': 'the same', 'mieleg7/works': 'the same', 'mieleg5/works': 'the same', 'mdb4949/works': 'the same', 'fdpc4221/works': 'the same', 'fdpc4314/works': 'the same', 'fdsp4401/works': 'the same', 'gdsh4715/works': 'the same', 'maytagdw/works': 'the same', 'frigdw/works': 'the same',
  'lgfront/works': 'the pages say what to put right, not how the parts work together',
  'lg4370/works': 'the same', 'lgtop/works': 'the same', 'samfront/works': 'the same', 'samtop/works': 'the same', 'gefront/works': 'the same', 'getop/works': 'the same', 'whfront/works': 'the same', 'whtop/works': 'the same', 'mtfront/works': 'the same', 'mttop/works': 'the same', 'amtop/works': 'the same', 'lg3600/works': 'the same', 'sam55/works': 'the same', 'sam52/works': 'the same', 'lgtower/works': 'the same', 'mielew1/works': 'the same', 'sam64/works': 'the same', 'sam90/works': 'the same', 'bosch24/works': 'the same', 'sam73/works': 'the same', 'lg7150/works': 'the same', 'gtw465/works': 'the same', 'lg5500/works': 'the same', 'lg8900/works': 'the same', 'wfw56/works': 'the same', 'sam63/works': 'the same', 'gtw585/works': 'the same', 'mhw6630/works': 'the same', 'sqtop/works': 'the same', 'elfront/works': 'the same',
  'lg3400dr/works': 'the pages say what to put right, not how the parts work together',
  'lgdr/works': 'the same', 'sam45dr/works': 'the same', 'sam47dr/works': 'the same', 'samdr/works': 'the same', 'ge65dr/works': 'the same', 'gefdr/works': 'the same', 'gedr/works': 'the same', 'whdr/works': 'the same', 'mtdr/works': 'the same', 'amdr/works': 'the same', 'eldr/works': 'the same', 'frdr/works': 'the same', 'sqdr/works': 'the same',
  'lg28fr/works': 'the pages say what to put right, not how the parts work together',
  'ge27fr/works': 'the same', 'ge28fr/works': 'the same', 'ge25fr/works': 'the same', 'getpfr/works': 'the same', 'ge42dr/works': 'the same', 'wh49dr/works': 'the same', 'wh56dr/works': 'the same', 'el76dr/works': 'the same', 'rf27fr/works': 'the same', 'rfdbfr/works': 'the same', 'boclfr/works': 'the same', 'rf55fr/works': 'the same', 'lrssfr/works': 'the same', 'ffht14fr/works': 'the same', 'sam86dr/works': 'the same', 'sam41dr/works': 'the same', 'ge70dr/works': 'the same', 'lg4000dr/works': 'the same', 'sam63dr/works': 'the same', 'wrf555fr/works': 'the same', 'wrs588fr/works': 'the same', 'grsc23fr/works': 'the same', 'lrf25fr/works': 'the same', 'lrf27fr/works': 'the same', 'frfc23fr/works': 'the same', 'krfc30fr/works': 'the same', 'krmf706fr/works': 'the same', 'mfi257fr/works': 'the same', 'mt66dr/works': 'the same', 'mt62dr/works': 'the same', 'ge58dr/works': 'the same', 'wrs325fr/works': 'the same', 'wrf535fr/works': 'the same', 'grsn26fr/works': 'the same', 'lg7200dr/works': 'the same', 'sam28hfr/works': 'the same', 'sam27fr/works': 'the same', 'sam50dr/works': 'the same',
  'gerg/works': 'the pages say what to put right, not how the parts work together', 'whrg/works': 'the same', 'smrg/works': 'the same', 'lgrg/works': 'the same', 'fdrg/works': 'the same',
  'lgfr/works': 'the same', 'sam28fr/works': 'the same', 'samfr/works': 'the same', 'gefr/works': 'the same', 'whfr/works': 'the same', 'mtfr/works': 'the same', 'kafr/works': 'the same', 'fdfr/works': 'the same', 'kndr/works': 'the same', 'bodr/works': 'the same', 'bvdr/works': 'the same', 'b87dr/works': 'the same', 'ge14dr/works': 'the same', 'lg3900dr/works': 'the same', 'lghpdr/works': 'the same', 'whhpdr/works': 'the same', 'midr/works': 'the same', 'bofr/works': 'the same', 'knfr/works': 'the same', 'amfr/works': 'the same', 'elfr/works': 'the same', 'cafr/works': 'the same', 'hifr/works': 'the same'
};
// Figures the page shows as "not in the sources". They may stay empty, but never by accident.
const FIGURES = { car: ['oil', 'lug', 'cool', 'brake', 'key'], semi: ['heat', 'pf', 'tank', 'valve'], bean: ['tank'], pod: ['tank'], printer: [], ebike: [], vacuum: [], dish: [], wash: [], dryer: [], fridge: [], range: [] };
// [what, the file it belongs in, what is missing (empty = fine)]. `soft` = worth knowing, but does not hold a model back.
function check(m) {
  const a = api(m), k = KIND(m), kb = a.kbFor(m.id), parts = a.partsOf(m), cat = later(m) || (isCar(m) ? 'car' : 'coffee'), guided = T.flowsOf(m.id), list = (file, x) => file + (isCar(m) ? 'cars-' : later(m) ? later(m) + '-' : k === 'semi' ? '' : k === 'bean' ? 'auto-' : 'pod-') + x;
  const sys = a.systemsOf(m) || [], placed = sys.flatMap(s => s.parts);
  return [
    { what: 'name and sources', file: list('app/', 'models.js'), missing: [...['brand', 'name', 'full'].filter(x => !m[x]), ...(m.specs && m.specs.length ? m.specs.filter(s => !a.S[s] || !/^https:\/\//.test(a.S[s][1])) : ['specs'])] },
    { what: 'found by its name in a question', file: 'app/named.js', missing: N.find('my ' + m.full + ' has a problem').some(x => x.id === m.id) ? [] : [m.full] },
    { what: 'parts and systems for the drawing', file: list('app/', 'models.js'), missing: [...(parts.length ? [] : ['parts']), ...parts.filter(p => !two(a.PARTS[p]) || !placed.includes(p))] },
    { what: 'answers in both languages, with steps and sources', file: list('app/', isCar(m) ? 'kb.js' : 'models.js'), missing: kb.filter(e => !['zh', 'en'].every(l => e[l] && e[l][0] && e[l][1] && e[l][2].length) || e.zh[2].length !== e.en[2].length || !e.src.length || e.src.some(s => !a.S[s]) || !e.parts.length || e.parts.some(p => !a.PARTS[p])).map(e => e.id) },
    { what: 'guided checks the others of its kind have', file: list('app/', 'flows.js'), missing: same(m).filter(id => !guided.includes(id) && !MEANT[m.id + '/' + id]) },
    { what: 'guided checks without a fault', file: list('app/', 'flows.js'), missing: guided.flatMap(id => T.faults(a, m.id, id)).map(x => x.join(' ')) },
    { what: 'how it works, and what if', file: list('app/', 'works.js'), missing: (w => w.length ? w.filter(x => !W[k in W ? k : 'car'].faultsOf(m.id, x).length && !MEANT[m.id + '/' + x]) : MEANT[m.id + '/works'] ? [] : ['none'])(W[k in W ? k : 'car'].modesOf(m.id)) },
    { what: 'warranty for "Repair or replace?"', file: 'app/decide.js', missing: isCar(m) || D.BRAND[m.brand] || (D.MODEL[m.id] || {}).src || MEANT[m.id + '/warranty'] ? [] : [m.brand] },
    { what: 'key figures found in their source, with page and date', file: 'tools/figures.json', missing: isCar(m) ? C.FIGURES.filter(f => m[f] && !(REG.cars[m.id] || {})[f] && /\d+ (miles|qt|lb)|minute|CR\d|DOT|cool/.test(m[f][1])) : a.FIGURES.filter(f => m[f] && !((REG[cat] || {})[m.id] || {})[f]) },
    { what: 'a picture for every problem', file: 'app/looks.js', soft: 1, missing: kb.filter(e => !L.look(cat, e.id)).map(e => e.id) },
    { what: 'figures the sources give', file: list('app/', 'models.js'), soft: 1, missing: FIGURES[k in FIGURES ? k : 'car'].filter(x => m[x] == null && !(m.ev && ['oil', 'cool'].includes(x))) }
  ];
}
const open = m => check(m).filter(x => x.missing.length && !x.soft);
module.exports = { ALL, MEANT, KIND, check, open };
if (require.main === module) {
  const id = process.argv[2], m = id && ALL.find(x => x.id === id);
  if (id && !m) { console.log('No model "' + id + '". It is added first in the models file of its kind; see docs/STRUCTURE.md.'); process.exit(1); }
  if (m) { console.log(m.full + ' (' + KIND(m) + ')'); for (const x of check(m)) console.log((x.missing.length ? x.soft ? 'note ' : 'TODO ' : 'ok   ') + x.what + (x.missing.length ? ': ' + x.missing.join(', ') + '  -> ' + x.file : '')); }
  else for (const x of ALL) { const o = check(x).filter(y => y.missing.length); console.log((o.some(y => !y.soft) ? 'TODO ' : 'ok   ') + x.id.padEnd(16) + KIND(x).padEnd(6) + o.map(y => y.what + ': ' + y.missing.join(', ')).join(' | ')); }
  process.exit((m ? [m] : ALL).some(x => open(x).length) ? 1 : 0);
}
