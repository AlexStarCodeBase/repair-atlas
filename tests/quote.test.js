// A quote for front brakes, read from the reader's own words, and the model year that keeps another year's figures away. Run: node tests/quote.test.js
const Q = require('../app/quote.js'), N = require('../app/named.js'), C = require('../app/cars-models.js'), R = require('../app/risk.js'), API = { coffee: require('../app/models.js'), car: C, printer: require('../app/printer-models.js'), ebike: require('../app/ebike-models.js'), vacuum: require('../app/vacuum-models.js') };
let n = 0, bad = 0; const is = (a, b, m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('FAIL', m, 'got', JSON.stringify(a), 'want', JSON.stringify(b)); } };
const SAY = 'The shop wants $950 for front pads and rotors on a 2015 Honda CR-V. Is that fair?', ZH = '修理店说我的 2015 本田 CR-V 前刹车片和刹车盘要 950 美元，贵吗？', car = { year: 2015, name: 'Honda CR-V' };

// The year of the car, and what only looks like one.
for (const q of [SAY, ZH, '2015 款 CR-V', 'CR-V 2015', 'crv, 2015', 'my car is a 2015, when to change the oil', "'15 CR-V front pads", '15款思域', '2015年的本田CRV', '2015 Honda Fit']) is(N.year(q), 2015, 'year: ' + q);
for (const q of ['$2015 for brakes on my crv', '2015 dollars for my crv brakes', '2,015 miles on my crv', '2015 miles since the last service, crv', 'crv revs to 2000 rpm', 'my crv code P2015', 'in 2019 my CR-V needed pads', 'replaced the battery in 2021 on my crv', '我的车 2015 年买的', 'my 2021 battery died', '报价 2015 美元，CR-V', 'front pads $950']) is(N.year(q), null, 'no year: ' + q);
is([N.covers(C.modelOf('crv'), 2024), N.covers(C.modelOf('crv'), 2015), N.covers(C.modelOf('crv'), 2023), N.covers(C.modelOf('modely'), 2023)], [true, false, false, false], 'only the year of the manual counts');
for (const m of C.MODELS) is(N.yearsOf(m).length === 1 || ['tacoma', 'modely'].includes(m.id), true, m.id + ' says which year its figures are from');

// The amounts: as given, never added up, never zero for unknown, and no other number taken for one.
const sums = q => Q.amounts(q).map(a => (a.cur || '?') + a.n);
for (const [q, want] of [[SAY, ['$950']], [ZH, ['$950']], ['front pads and rotors on my 2015 crv, the shop says I need them', []], ['$300 for pads and $650 for rotors, total $950', ['$300', '$650', '$950']], ['$1,250.50 for front pads', ['$1250.5']], ['they want $1.2k', ['$1200']], ['$900-1,100 for front pads', ['$900', '$1100']], ['quoted 950 for front pads, 2015 crv', ['?950']], ['报价 950 块', ['?950']], ['C$950', ['C$950']], ['400 美元，还有 50 美元检测费', ['$400', '$50']],
  ['2015 CR-V, 60,000 miles, pads at 2 mm, quoted $950', ['$950']], ['店里报价 2 毫米，2015 款，$950', ['$950']], ['quote for 2015 CR-V front pads', []], ['换前刹车片，6 万英里，2015 年的车', []]]) is(sums(q), want, 'amounts: ' + q);

// Which questions get the card.
const job = q => { const r = Q.read(q); return r && [r.front, r.parts]; };
for (const [q, want] of [[SAY, [true, 'both']], [ZH, [true, 'both']], ['Shop quoted $400 for front brake pads', [true, 'pads']], ['店里说要换前刹车盘，650 美元', [true, 'rotors']], ['Shop quoted 950 for front brakes', [true, 'brakes']], ['brake pads and rotors quoted $700', [null, 'both']], ['rear pads $400 quote', [false, 'pads']], ['front and rear pads and rotors $1800', [false, 'both']],
  ['how much does it cost to replace front pads and rotors', null], ['how do I change front pads and rotors myself, parts were $120', null], ['I paid $950 for front pads and rotors last week and they squeal', null], ['my front brakes squeak', null], ['They quoted $1,450 to replace the AC compressor', null]]) is(job(q), want, 'job: ' + q);

// What the shop already gave is not asked for again, and what it refused is not taken as given.
const told = q => Q.told(q);
is(told('The shop gave me the pad thickness but didn\'t explain why the rotors need replacing'), { thick: '', why: false, items: null }, 'second round, English'); is(told('店里给了前刹车片厚度和明细，没给刹车盘检测结果'), { thick: '', why: false, items: '' }, 'second round, Chinese');
is([told('front pads are at 2 mm').thick, told('店里说前刹车片剩 2 毫米').thick, told('they did not give me the pad thickness').thick, told(SAY).thick], ['2 mm', '2 毫米', false, null], 'thickness as the shop said it');

// The words to send: the same car and amount in every language, and only what is missing.
const r = Q.read(SAY), d = (o = {}) => ({ ...Q.start(r), ...o }), all = x => ['en', 'es', 'zh'].map(l => Q.message(l, r, x, car));
for (const m of all(d({ proof: 'no' }))) is([/\$950\b/.test(m), /Honda CR-V/.test(m), /2015/.test(m), (m.match(/\d+/g) || []).length], [true, true, true, 2], 'same facts: ' + m);
is(all(d({ proof: 'no' })), ['About the $950 quote for front brake pads and rotors on my 2015 Honda CR-V: Could you share the front brake pad thickness, explain why both front rotors need replacing, and send an itemized estimate?', 'Sobre el presupuesto de $950 para las pastillas y los discos delanteros de mi Honda CR-V 2015: ¿Me puede indicar el grosor de las pastillas delanteras, explicar por qué hay que cambiar ambos discos delanteros y enviarme un presupuesto desglosado?', '关于我的 2015 Honda CR-V 更换前刹车片和刹车盘、报价 $950：能否提供前刹车片剩余厚度，说明为什么左右前刹车盘都要换，并列出零件和人工明细？'], 'nothing given yet');
const some = d({ proof: 'yes', has: { thick: true, why: false, items: true }, note: { thick: '2 mm', why: '' } }); is(Q.missing(some), ['why'], 'one thing left'); for (const m of all(some)) is(/thickness|grosor|厚度|itemized|desglosado|明细/.test(m), false, 'not asked again: ' + m);
is(Q.missing({ ...some, proof: 'no' }), ['thick', 'why', 'items'], 'answer changed: everything is asked for again'); is(Q.missing({ ...some, proof: 'unsure' }).length, 3, 'not sure asks for everything');
for (const m of all(d({ n: '', proof: 'no' }))) is(/\$|\b0\b/.test(m), false, 'an unknown amount is left out: ' + m); for (const m of all(d({ n: '1200', proof: 'no' }))) is(/\$1,200\b/.test(m), true, 'a changed amount goes along: ' + m);
const two = Q.read('$300 for front pads and $650 for front rotors, the shop says'), t2 = Q.start(two); is([t2.n, Q.money(t2, two), Q.money({ ...t2, split: true }, two)], ['', '', '$300 + $650'], 'two amounts: none is picked and none is added up');
for (const l of ['en', 'es', 'zh']) for (const parts of ['both', 'pads', 'rotors', 'brakes']) for (let k = 0; k < 8; k++) { const x = d({ proof: 'yes', has: { thick: !!(k & 1), why: !!(k & 2), items: !!(k & 4) } }), m = Q.message(l, { ...r, parts }, x, k % 2 ? car : {}); is(/undefined|null|  |[^？?]$/.test(m) || l !== 'zh' && /[\u4e00-\u9fff]/.test(m), false, 'reads whole: ' + m); }
is(Q.message('en', Q.read('call me at 415-555-0100, VIN 1HGCM82633A004352, shop wants $950 for front pads'), d({ proof: 'no' }), car).match(/415|1HG/), null, 'nothing private goes along');
is(Q.lines('en', r, some), ["The shop's quote: $950 (front brake pads and rotors)", 'Thickness, as the shop said: 2 mm', 'The shop listed parts and labor', 'Not given by the shop yet: Reason to replace the rotors'], 'lines for the record');

// The words of a work order count as much as whole sentences. A figure belongs to the part and the wheel it stands next to; limits and new parts are not what was measured.
const gave = q => { const r = Q.read(q), d = Q.start(r); return [r.told.thick, Q.missing(d).join(), d.n || (d.split ? 'split' : '')]; };
for (const [q, want] of [['2015 Honda CR-V front pads and rotors quote $950. Front pads 4 mm.', ['4 mm', 'why,items', '950']], ['2015 Honda CR-V front brake pads and rotors quoted at $950. Both front pads are 3 mm. Labor $300 and parts $650.', ['3 mm', 'why', '950']],
  ['前刹车片和刹车盘报价$950，人工300，零件650', [null, 'thick,why', '950']], ['前刹车片和刹车盘总共950美元：人工费300美元，零件费650美元，前片还剩不到3毫米', ['不到3毫米', 'why', '950']], ['front pads and rotors, $650 parts + $300 labor', [null, 'thick,why', 'split']], ['front pads and rotors $950, rear pads 6 mm', [null, 'thick,why,items', '950']],
  ['前刹车片和盘报价950美元，前片3毫米，后片6毫米', ['3毫米', 'why,items', '950']], ['quote $950 front pads and rotors. F pads 4/32, R pads 7/32', ['4/32', 'why,items', '950']], ['front pads and rotors $950. Rotor thickness 22 mm, minimum 23 mm', [null, 'thick,why,items', '950']], ['front pads and rotors $950, tire tread 4 mm', [null, 'thick,why,items', '950']], ['New pads are 12 mm. Shop wants $400 for front pads', [null, 'thick,why,items', '400']],
  ['the front pads are not 3 mm but 5 mm, quote $400', ['5 mm', 'why,items', '400']], ['front pads left 3 mm, right 4 mm, quoted $950', ['left 3 mm, right 4 mm', 'why,items', '950']], ['front rotors quoted $500, rotors measured 22 mm', ['22 mm', 'why,items', '500']], ['front pads 3 mm, rotors warped, $950 quote', ['3 mm', 'items', '950']], ['shop wants $950 for parts and labor, front pads and rotors', [null, 'thick,why,items', '950']], ['front pads and rotors quote, parts $650, labor 2 hours', [null, 'thick,why,items', '']]]) is(gave(q), want, 'given: ' + q);
is(Q.message('zh', Q.read('前刹车片和刹车盘报价$950，人工300，零件650，前片3mm'), Q.start(Q.read('前刹车片和刹车盘报价$950，人工300，零件650，前片3mm')), car), '关于我的 2015 Honda CR-V 更换前刹车片和刹车盘、报价 $950：左右两个前刹车盘分别查到了什么，为什么必须换？', 'only the reason is left to ask for');

// The second round: what is only added keeps the car, the amount, the parts and the answers. "换盘" is about the rotors.
const on = (more, d0 = {}) => { if (!Q.adds(more, r)) return null; const q = Q.join(SAY, more), x = Q.read(q); return Q.message('en', x, Q.carry(d({ n: '875.50', ...d0 }), x, Q.told(more, x.parts)), car); };
for (const more of ['店里已提供刹车片厚度，但没解释为什么换盘。', 'The shop gave me the pad thickness but no reason for the rotors']) is(on(more), 'About the $875.50 quote for front brake pads and rotors on my 2015 Honda CR-V: Could you explain why both front rotors need replacing and send an itemized estimate?', 'second round keeps all: ' + more);
is(on('rotors are warped', { proof: 'yes', has: { thick: true, why: false, items: true }, note: { thick: '3 mm', why: '' } }).includes('keep the old parts'), true, 'and adds up'); is(on('They said labor is $300 and parts are $650').match(/\$[\d.]+|itemized/g), ['$875.50'], 'labor and parts are no new price');
for (const more of ['2024 Honda Civic will not start', 'rear pads are 3 mm', 'another shop wants $700', '$700 for front pads', 'why does my car not start', "The shop doesn't know why my car won't start", 'tire tread is 4 mm', '电瓶亮灯，不知道为什么']) is(on(more), null, 'a question of its own: ' + more);
is([Q.read('店里已提供刹车片厚度，但没解释为什么换盘').parts, Q.read('店里说前刹车要换盘，500美元').parts, Q.read('店里说前刹车要换片，300美元').parts], ['both', 'rotors', 'pads'], '换盘 is never read as 换片');

// Danger first: by the rules every section shares, or by the signs read here. A sign that is denied is none.
const stop = q => !!R.check(q, 'car', API) || Q.unsafe(q);
for (const s of ["but the car won't stop when I brake", 'The car barely stops when I brake.', 'it takes forever to stop', 'the brake pedal goes to the floor', 'the brakes are grinding metal on metal', 'the pedal feels soft', 'it takes longer to stop than before', 'the red brake light is on', 'pads are worn to the metal', 'the brakes went out']) is(stop(SAY + ' And ' + s), true, 'stops: ' + s);
for (const s of ['但是现在刹不住', '踏板踩下去发软', '刹车有金属摩擦声', '刹车红灯亮了', '刹车距离变长了', '已经磨到铁了']) is(stop(ZH + s), true, 'stops: ' + s);
for (const q of [SAY, ZH, 'brakes work fine, no grinding, shop wants $950 for front pads and rotors', '没有金属声，踏板正常，店里前刹车片刹车盘报价 $950', 'shop will grind the rotors and do front pads for $300', 'front pads are 2 mm, shop wants $950', 'the dealer wants $600 for front brakes', 'shop asks $600 for front brakes on my 2015 CR-V']) is(stop(q), false, 'goes on: ' + q);

// A failure told in any words keeps the price away, and a failure that is denied does not. The same order as the page: rules, the small model, then the doubt that is asked about.
const S = require('../app/sense.js'), M = require('../app/match.js'), bare = q => { const p = M.plain(q), t = M.awake(M.tasted(M.tailpipe(C.settle(p)))); return t === p ? q : t; };
const halt = q => !!R.check(q, 'car', API) || !!M.hurt(M.plain(q)) || Q.unsafe(q) || !!S.kind(bare(q), 'car'), asks = q => Q.drift(C.sound(M.plain(q))) || !(S.score(bare(q), 'car') < .3) || M.uneasy(q) || C.unsure(q);
const list = require('fs').readFileSync(require('path').join(__dirname, 'quote-check.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => [l[0], l.slice(2)]); let extra = 0;
for (const [k, q] of list) if (k === 'N') { is(halt(q), false, 'no warning: ' + q); if (asks(q)) extra++; } else is(halt(q) || asks(q), true, 'no price beside it: ' + q);
is(extra <= 1, true, 'ordinary quotes that are asked about danger first: ' + extra); for (const [k, q] of list) if (k !== 'N') is(!!Q.read(q), true, 'is known to be about a quote, so that the page asks: ' + q);
for (const q of ['刹车不能正常停住了', 'the brakes no longer stop normally', '有没有刹不住的问题？', '以前没有刹不住的问题，现在有了', "I can't say there is no brake failure", 'No brake failure yesterday. It does now']) is(C.sound(M.plain(q)), M.plain(q), 'not taken for "all is well": ' + q);

for (const q of ['the shop wants $600 for brakes but the brakes are gone', 'they charged me $600 for brakes and now nothing happens when I brake', 'dealer wants $600 for brakes, the car does not stop', 'no brakes']) is(!!R.check(q, 'car', API), true, 'money does not hide a danger: ' + q);
const shape = v => typeof v === 'function' ? 'f' : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v; is(shape(Q.T.en), shape(Q.T.zh), 'same wording keys');
is(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|mailto:|sms:/.test(require('fs').readFileSync(require('path').join(__dirname, '../app/quote.js'), 'utf8')), false, 'nothing is sent');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
