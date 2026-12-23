// Which model a question names: every model is found by its own name, everyday questions name none, and a close relative that is not covered is not
// taken for the one that is. Also the wording that must not cross between kinds of machine.
const N = require('../app/named.js'), A = require('../app/pod-models.js'), C = require('../app/cars-models.js'), L = require('../app/looks.js');
require('../app/auto-pics.js'); require('../app/pod-pics.js');
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, ids = q => N.find(q).map(x => x.id).join(' ');
for (const [cat, api] of [['coffee', A], ['car', C]]) for (const m of api.MODELS) { const r = N.find('my ' + m.full + ' has a problem'); ok(r.some(x => x.id === m.id && x.cat === cat) && r.length <= 2, m.id, 'is not found by its own name', JSON.stringify(r)); }
for (const [, list] of N.NAMES) for (const id of list) ok(A.modelOf(id) || C.modelOf(id), id, 'is not a model');
for (const [q, want] of [['my Prius won\'t start', 'prius'], ['普锐斯打不着火', 'prius'], ['Camry AC not cold', 'camry camryh'], ['Camry Hybrid AC not cold', 'camryh'], ['f150 no crank', 'f150'], ['K-Mini Plus leaks', 'kminiplus'], ['kmini leaks', 'kmini'], ['bambino plus steam', 'bes500'], ['Jura E8 no foam', 'e8'], ['Ioniq 5 won\'t charge', 'ioniq5'], ['mach-e range', 'mache'], ['飞利浦3200不出咖啡', 'ep3241'],
  // not covered, or an ordinary word
  ['Prius Prime won\'t charge', ''], ['Ioniq 5 N brakes', ''], ['Dinamica Plus no coffee', ''], ['F-150 Lightning won\'t charge', ''], ['Corolla Cross noise', ''], ['error E8 on the screen', ''], ['ready to go but no water', ''], ['it stops of its own accord', ''], ['make a mini cup', ''], ['ram the tamper down', ''], ['tried it x3', '']]) ok(ids(q) === want, JSON.stringify(q), 'names', JSON.stringify(ids(q)), 'not', JSON.stringify(want));
for (const q of require('./search.test.js').cases || []) ok(!N.find(q[0]).length, 'an everyday question names a model', q[0]);
// The page offers the machines of that kind as buttons.
for (const [api, q, id, want] of [[A, 'my keurig is stuck', '', 'kmini'], [A, 'my nespresso is stuck', 'bes450', 'vertuoplus'], [A, 'jura needs descaling', '', 'e8'], [A, 'brew group stuck', 'bes450', 'ep3241'], [C, '电动车充不进电', '', 'ioniq5'], [C, 'EV range dropped', '', 'ioniq5']]) { const m = api.misfit(q, id); ok(m && m[5] && m[6].some(x => x.id === want) && m[6].every(x => api.modelOf(x.id)), q, 'offers no machine to switch to', JSON.stringify(m)); }
ok(!C.misfit('car won\'t start', '') && !C.misfit('phone won\'t charge in the car', '') && !C.misfit('range hood', 'camry'), 'an ordinary car question is taken for an electric car');
for (const m of A.MODELS.filter(m => m.pod || m.bean)) ok(A.misfit('portafilter is leaking', m.id)[5], m.id, 'answers a portafilter question with something else');
// "Screen" is a display on these machines, and a "tip" is advice.
for (const kind of ['pod', 'bean']) ok(!L.words('coffee', 'Read the message on the screen.', 1, kind).length, kind, 'explains a shower screen'); ok(!L.words('coffee', 'A tip: use fresh pods.', 1, 'pod').length && L.words('coffee', 'Clean the shower screen.', 1, 'semi').length === 1, 'the steam tip or the shower screen');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
