// The quote card for home appliances: what is read from the words, what is not, and the questions for the shop. Run: node tests/home-quote.test.js
const H = require('../app/home-quote.js'), KB = { wash: require('../app/wash-models.js'), dryer: require('../app/dryer-models.js'), fridge: require('../app/fridge-models.js'), dish: require('../app/dish-models.js') };
let n = 0, bad = 0; const is = (a, b, ...m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('FAIL', ...m, 'got', JSON.stringify(a), 'want', JSON.stringify(b)); } };

// --- [section open, words, machine, jobs, total, visit fee]
for (const [open, q, cat, jobs, sum, fee] of [
  ['coffee', 'The technician wants $450 to replace the control board on my LG washer', 'wash', 'board', 450, null], ['wash', 'Repairman quoted $280 for a drain pump', 'wash', 'pump', 280, null],
  ['coffee', '师傅说冰箱压缩机坏了，要 $900，上门费 $90', 'fridge', 'comp', 900, 90], ['fridge', 'Tech says the compressor is bad, $900 to replace it', 'fridge', 'comp', 900, null],
  ['car', 'They charged $120 service call fee and want $300 for a new control board in my dryer', 'dryer', 'board', 300, 120], ['wash', 'quoted $600 for board and drain pump on my washing machine', 'wash', 'board,pump', 600, null],
  ['wash', 'parts $200, labor $180 for a new control board', 'wash', 'board', null, null], ['wash', 'parts $200, labor $180, total $380 for a new control board', 'wash', 'board', 380, null], ['dish', '洗碗机排水泵报价 280 美元', 'dish', 'pump', 280, null],
  ['coffee', 'El técnico quiere $450 por cambiar la tarjeta de control de mi lavadora', 'wash', 'board', 450, null], ['coffee', 'me cobran 300 dólares por la bomba de desagüe del lavavajillas', 'dish', 'pump', 300, null], ['coffee', 'dicen que el compresor del refrigerador no sirve, $900', 'fridge', 'comp', 900, null]
  , ['dryer', 'They quoted $300 for a heating element', 'dryer', 'heat', 300, null], ['coffee', 'dryer thermal fuse replacement quote $180', 'dryer', 'fuse', 180, null], ['dryer', '烘干机点火器报价 $250', 'dryer', 'ign', 250, null],
  ['coffee', 'Samsung refrigerator ice maker replacement, they want $400', 'fridge', 'ice', 400, null], ['wash', '师傅说轴承坏了，要 $600', 'wash', 'bear', 600, null], ['coffee', 'quieren $250 por la resistencia de la secadora', 'dryer', 'heat', 250, null], ['coffee', 'me piden $700 por el rodamiento de la lavadora', 'wash', 'bear', 700, null]
]) { const r = H.read(q, open) || {}; is([r.cat, r.jobs && r.jobs.join(), r.sum ? r.sum.n : null, r.fee ? r.fee.n : null], [cat, jobs, sum, fee], q); }
// --- not a quote this card knows
for (const [open, q] of [['car', 'Tech says the compressor is bad, $900 to replace it'], ['fridge', 'AC compressor in my car, $900 quote'], ['car', 'windshield washer pump $150 quote on my Camry'], ['car', 'washer pump quote $150'], ['wash', 'how to replace the drain pump, part is $40'], ['fridge', 'I replaced the compressor last month for $900 and it is warm again'],
  ['wash', 'the pump is noisy'], ['dish', 'circulation pump quote $350'], ['car', 'wheel bearing quote $400'], ['car', 'quote $300 for the igniter'], ['dish', 'quote $300 for a heating element'], ['fridge', 'the ice maker is fine, they want $300 for a fan'], ['coffee', 'Breville pump replacement quote $200'], ['fridge', '自己换压缩机要 $300 吗'], ['fridge', 'the compressor is fine, they want $200 for a fan'], ['wash', ''], ['wash', 'my washer does not drain']]) is(H.read(q, open), null, q);

// --- what the shop said is not asked again, what it refused is
const ask = (q, open = 'wash') => { const r = H.read(q, open); return H.missing(r, H.start(r)); };
is(ask('$450 for a control board'), ['why', 'part', 'items', 'fee', 'warr'], 'nothing said'); is(ask('$450 for a control board. They tested it and gave me an itemized estimate'), ['part', 'fee', 'warr'], 'tested, itemized');
is(ask('$450 for a control board. They did not test anything'), ['why', 'part', 'items', 'fee', 'warr'], 'not tested'); is(ask('$450 for a control board, the $90 service call fee is waived'), ['why', 'part', 'items', 'warr'], 'fee waived'); is(ask('$900 compressor quote', 'fridge').at(-1), 'cert', 'refrigerant');
is([H.read('mi secadora huele a gas, $200 por la tarjeta', 'coffee').alarm, H.read('$200 por la tarjeta de mi secadora', 'coffee').alarm], [true, false], 'danger in Spanish');

// --- the message: the facts in every language, never the reader's own sentence; every note has its text and its source
const digits = s => (s.replace(/EPA|608/g, '').match(/\d+/g) || []).sort().join();
for (const [q, open] of [['$450 for a control board, my name is Pat, call 555-0100', 'wash'], ['drain pump quote $280', 'dish'], ['compressor quote $900 and $90 visit fee', 'fridge'], ['board and compressor quote $900', 'fridge'], ['control board quote', 'dryer'], ['heating element quote $300', 'dryer'], ['thermal fuse quote $180', 'dryer'], ['igniter quote $250', 'dryer'], ['ice maker quote $400', 'fridge'], ['drum bearing quote $600', 'wash']]) {
  const r = H.read(q, open), all = ['en', 'es', 'zh'].map(l => H.message(l, r, H.start(r), 'Model X')); is(new Set(all.map(digits)).size, 1, 'the same figures', q); for (const s of all) is([/Pat|555/.test(s), /Model X/.test(s), /undefined|null/.test(s)], [false, true, false], s);
  const d = H.start(r); for (const k in d.has) d.has[k] = true; is(H.missing(r, d), [], 'all answered'); is(/\?/.test(H.message('en', r, d, '')), r.jobs.includes('comp') || r.jobs.length > 1, 'nothing left but the warranty');
  is(KB[r.cat].kbFor('').some(e => e.id === H.check(r)) && !!KB[r.cat].PARTS[H.part(r)], true, 'check and part exist', H.check(r), H.part(r));
  for (const k of H.notes(r)) { is(/^https:\/\//.test(H.S[k][1]), true, k); for (const l of ['en', 'es', 'zh']) is(typeof H.T[l].note[k], 'string', l, k); is(digits(H.T.en.note[k]).replace(/^5,6,10$/, '10,5,6'), digits(H.T.zh.note[k]).replace(/^5,6,10$/, '10,5,6'), 'the same figures in the note', k); }
}
for (const l of ['en', 'es', 'zh']) { is(Object.keys(H.T[l]).filter(k => k !== 'alarm' && k !== 'safe').sort(), Object.keys(H.T.en).filter(k => k !== 'safe').sort(), 'the same words in ' + l); is(/[—–]/.test(JSON.stringify(H.T[l]) + JSON.stringify(H.Q[l])), false, 'no dashes'); }
console.log(`home-quote: ${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
