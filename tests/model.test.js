// Every model on the site is finished, as tools/model.js counts it, and every model and problem has an address that leads back to it.
const { ALL, MEANT, check, open } = require('../tools/model.js'), R = require('../app/route.js'), assert = require('assert');
const APIS = { coffee: require('../app/pod-models.js'), car: require('../app/cars-models.js'), printer: require('../app/printer-models.js'), ebike: require('../app/ebike-models.js'), vacuum: require('../app/vacuum-models.js'), dish: require('../app/dish-models.js'), wash: require('../app/wash-models.js'), dryer: require('../app/dryer-models.js'), fridge: require('../app/fridge-models.js'), range: require('../app/range-models.js') };
for (const m of ALL) assert.deepStrictEqual(open(m).map(x => x.what + ': ' + x.missing.join(', ')), [], m.id + ' is not finished (node tools/model.js ' + m.id + ')');
for (const k in MEANT) assert(ALL.some(m => m.id === k.split('/')[0]), k);
assert(check({ ...ALL[0], id: 'new', full: 'Nobody Machine', specs: [] }).filter(x => x.missing.length && !x.soft).length >= 4, 'an empty model passes');
let n = 0; for (const [cat, api] of Object.entries(APIS)) for (const model of ['', ...api.MODELS.map(m => m.id)]) for (const id of [null, ...api.kbFor(model).map(e => e.id)]) { n++; assert.deepStrictEqual(R.read(R.make(cat, model, id), APIS), { cat, model, id }); }
for (const [h, want] of [['', null], ['#', null], ['#boats/x', null], ['#cars', { cat: 'car', model: '', id: null }], ['#cars/nope/nostart', { cat: 'car', model: '', id: null }], ['#coffee/bes450/nope', { cat: 'coffee', model: 'bes450', id: null }]]) assert.deepStrictEqual(R.read(h, APIS), want, h);
console.log(ALL.length + ' models finished, ' + n + ' addresses ok');
