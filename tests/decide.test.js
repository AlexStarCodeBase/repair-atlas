// Repair or replace: danger first, then warranty, then the free checks, then money. Run: node tests/decide.test.js
const D = require('../app/decide.js'), A = require('../app/pod-models.js'), C = require('../app/cars-models.js'), P = require('../app/printer-models.js'), E = require('../app/ebike-models.js'), V = require('../app/vacuum-models.js'), W = require('../app/dish-models.js'), L = require('../app/wash-models.js'), Y = require('../app/dryer-models.js'), G = require('../app/fridge-models.js'), RG = require('../app/range-models.js');
let n = 0, bad = 0; const is = (a, b, m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('FAIL', m, 'got', JSON.stringify(a), 'want', JSON.stringify(b)); } };
const d = o => ({ ...D.blank(), ...o }), f = { pro: false, done: true, entry: true }, key = (o, g = f) => D.advise(d(o), g).key;
const cost = (fix, ship, price) => ({ self: {}, send: { fix, ship }, fresh: { price } }), out = { danger: 'no', cover: 'no' };

// Amounts: empty and nonsense are unknown, zero is an amount.
for (const [s, v] of [['', null], [undefined, null], ['  ', null], ['0', 0], ['120', 120], ['1,200', 1200], ['1,200.50', 1200.5], ['12,5', 12.5], ['-5', null], ['abc', null], ['12abc', null], ['1.234', null]]) is(D.amount(s), v, 'amount ' + s);
is(D.total(cost('100', '', ''), 'send'), { sum: 100, missing: ['ship'] }, 'an unknown part is named, not added as zero');
is(D.total(cost('', '', ''), 'fresh'), { sum: null, missing: ['price'] }, 'unknown total');

// Order of the rules, with the cheapest repair in the world filled in.
const cheap = { cost: cost('1', '0', '900') };
is(key(cheap), 'start', 'nothing answered'); is(key({ ...cheap, danger: 'no' }), 'start2', 'warranty not answered');
for (const g of [f, { ...f, done: false }, { ...f, pro: true }]) { is(key({ ...cheap, ...out, danger: 'yes' }, g), 'stop', 'danger wins over price'); is(key({ ...cheap, danger: 'yes', cover: 'yes' }, g), 'stopcover', 'danger under warranty'); is(key({ ...cheap, danger: 'no', cover: 'yes' }, g), 'cover', 'warranty wins over price'); is(key({ ...cheap, danger: 'no', cover: 'unsure' }, g), 'find', 'unsure is not "ended"'); }
is(key({ ...cheap, ...out }, { ...f, done: false }), 'steps', 'free checks before paying'); is(key({ ...cheap, ...out }, { pro: false, done: false, entry: false }), 'pick', 'no problem picked'); is(key({ ...cheap, ...out }, { ...f, done: false, pro: true }), 'repair', 'a professional job skips the owner checks');
is(key({ ...out }), 'quote', 'no numbers'); is(key({ ...out, cost: cost('100', '', '') }), 'price', 'new price unknown'); is(key({ ...out, cost: cost('100', '', '300') }), 'ship', 'unknown shipping never reads as cheaper');
is(key({ ...out, cost: cost('300', '', '300') }), 'replace', 'already as dear as new'); is(key({ ...out, cost: cost('', '20', '10') }), 'quote', 'shipping alone decides nothing');
is(D.advise(d({ ...out, cost: cost('100', '20.10', '300') }), f), { key: 'repair', gap: 179.9, firm: false }, 'repair, from guesses'); is(D.advise(d({ ...out, cost: cost('100', '0', '300'), quote: { send: true, fresh: true } }), f).firm, true, 'both are quotes');
is([D.shut(d({ danger: 'yes' }), { ...f, done: false }), D.shut(d({}), { pro: true }), D.shut(d({}), f), D.shut(d({}), { pro: false, done: false })], ['danger', 'pro', 'done', null], 'when "fix it yourself" is closed');

// Warranty dates.
const w = { months: 12 }, x = (b, now, y = w) => (D.covered(y, b, now) || {}).cover;
is([x('2026-01', '2026-12'), x('2026-01', '2027-01'), x('2026-01', '2027-02'), x('2026-12', '2026-12')], ['yes', 'unsure', 'no', 'yes'], 'month edges'); is(D.covered({ months: null }, '2026-01', '2026-02'), null, 'no length, no claim'); is(D.covered(w, '', '2026-02'), null, 'no date');
is([x('2025-01', '2026-06', { months: 12, more: [12] }), x('2025-01', '2027-02', { months: 12, more: [12] })], ['unsure', 'no'], 'extra year for some');
for (const [cat, api] of [['coffee', A], ['car', C], ['printer', P], ['ebike', E], ['vacuum', V], ['dish', W], ['wash', L], ['dryer', Y], ['fridge', G], ['range', RG]]) for (const m of [null, ...api.MODELS]) { const v = D.warrantyOf(cat, m), who = cat + ' ' + (m ? m.id : 'any'); is(v.call.length, 2, who + ' says who to ask'); is(!v.src || !!D.S[v.src], true, who + ' source exists'); is(!v.months || !!v.src, true, who + ' a length needs a source'); }
for (const b in D.BRAND) is([...A.MODELS, ...P.MODELS, ...E.MODELS, ...V.MODELS, ...W.MODELS, ...L.MODELS, ...Y.MODELS, ...G.MODELS, ...RG.MODELS].some(m => m.brand === b), true, b + ' is a brand we have'); for (const id in D.MODEL) is([...A.MODELS, ...E.MODELS, ...V.MODELS, ...W.MODELS, ...L.MODELS, ...Y.MODELS, ...G.MODELS, ...RG.MODELS].some(m => m.id === id), true, id + ' is a model we have');
for (const k in D.S) is(/^https:\/\//.test(D.S[k][1]), true, k);

// Private details are pointed out; ordinary text is not.
for (const s of ['call 415-555-0100', 'me@example.com', '+1 (415) 555 0100', 'serial 1FTFW1E50NFA00001', '电话13800138000', 'SN: BR2024-0099812', 'serial: AB123456', 'Serial number AB123456', '序列号 AB123456', 'S/N 12345678', 'license plate 7ABC123', '车牌 粤B12345']) is(D.personal(s).length, 1, 'private: ' + s);
for (const s of ['123 Main St', '45 N. Oak Hill Road', '南京路 100 号', '幸福小区3栋201室']) is(D.personal(s).length, 1, 'address: ' + s);
for (const s of ['BES450 leaks after 30 seconds', '5 miles down the road', 'turned it 3 times all the way', '第 3 步', '2024 Toyota Camry', 'KES6551', '2026-12-21', 'about 1-1.2 bar at 93°C', 'cost 1200, bought 2024', '第 3 步，共 5 步', 'comfortable temperature', 'PL41TEM', 'refrigerator', 'serial number is on the base', '序列号在底部', 'plate 5 cm', 'fits BES450 and 2 cups']) is(D.personal(s).length, 0, 'ordinary: ' + s);
is(D.clean('call 415-555-0100 now', '[x]'), 'call [x] now', 'taking it out');
for (const m of ['SHE53B75UC', 'SGE53C55UC', 'she53b75uc', 'WKEX200HWA', 'WM4000HWA', 'WF45T6000AW', 'GTW465ASNWW']) { is(D.clean('my ' + m + ' has water left', '[x]'), 'my ' + m + ' has water left', 'a model number stays: ' + m); is(D.clean('serial ' + m, '[x]'), '[x]', 'unless it is called a serial number: ' + m); }

// Both languages say the same set of things.
global.self = { AtlasPics: require('../app/pics.js') }; require('../app/decide-view.js'); const T = self.AtlasDecideView.T;
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v; is(shape(T.en), shape(T.zh), 'same wording keys'); is(/[\u4e00-\u9fff]/.test(JSON.stringify(T.en)), false, 'no Chinese in English');
const src = require('fs').readFileSync(require('path').join(__dirname, '../app/decide.js'), 'utf8') + require('fs').readFileSync(require('path').join(__dirname, '../app/decide-view.js'), 'utf8'); is(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(src), false, 'nothing is sent anywhere');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
