// "How do I wash this?" (app/care.js, care-data.js, care-pics.js): every way through the questions, for every kind of clothes and every washer. Run: node tests/care.test.js
const path = require('path'), C = require('../app/care.js'), P = require('../app/care-pics.js'), D = C.D, W = require('../app/wash-models.js'), R = require('../app/risk.js');
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; if (bad < 40) console.log('FAIL', ...m); } };
const HOT = ['xhot', 'hot', 'warm', 'cold', 'tap'], FAST = ['xhigh', 'high', 'medium', 'low', 'none'], CJK = /[一-鿿]/, src = (x, m) => { const [a] = x.split(':'); return a === 'own' ? m && m.src : D.SRC[a]; };

// --- the words: both languages, a source that exists, no odds, no long dashes
const line = (a, who, m) => { ok(Array.isArray(a) && CJK.test(a[0]) && a[1] && !CJK.test(a[1]) && !/[—–]/.test(a[0] + a[1].replace(/\d–\d/g, '')), who, 'a line in both languages', a); a.slice(2).forEach(x => ok(src(x, m), who, 'a source that is not there', x)); };
for (const k in D.SRC) ok(D.SRC[k][0] && /^https:\/\/[\w.-]+\.(com|org|gov|edu|us)\//.test(D.SRC[k][1]), 'a source', k);
for (const k of D.KINDS) {
  const who = k.id; for (const a of [k.name, k.hint]) ok(a.length === 2 && CJK.test(a[0]) && !CJK.test(a[1]), who, 'its name'); ok(k.name[1].length <= 18 && k.name[0].length <= 6, who, 'the name fits its tile'); ok(k.harm && k.harm.length > 2, who, 'says what ruins it'); ok(k.in.split(' ').every(g => D.GROUPS.some(x => x[0] === g)), who, 'its group'); if (k.only) { ok(k.clean.length > 1, who, 'says what to do instead'); ok(P.IDS.includes(k.id), who, 'a drawing'); continue; }
  for (const a of [...k.prep, k.load, k.soap, ...(k.bans || []), ...Object.values(k.why), k.note, k.warn, k.tip, k.rinse, k.soak, k.harm, ...(k.clean || [])]) if (a) line(a, who, D.OWN[0]);
  for (const a of ['cycle', 'temp', 'dry']) ok(k.why[a] && (k.why[a].length > 2 || /我们的建议/.test(k.why[a][0]) && /our own advice/.test(k.why[a][1])), who, 'says why and by whom:', a); ok(!k.spin || k.why.spin, who, 'says why the spin'); ok(k.none !== 'clean' || k.clean || k.id === 'wool', who, 'says what to do without a label'); ok(P.IDS.includes(k.id), who, 'a drawing');
}
for (const k in D.S) line(D.S[k], 'S.' + k, D.OWN[0]);
ok(new Set(D.KINDS.map(k => k.id)).size === D.KINDS.length, 'every id once'); for (const g of D.GROUPS) { const m = D.KINDS.filter(k => k.in.split(' ').includes(g[0])).length; ok(m > 0 && m <= 15, g[2], 'at most three by five tiles', m); }
for (const x of D.STAINS) { ok(x.name.length === 2 && (x.id === 'oil' || P.SPOTS.includes(x.id)), x.id, 'a stain'); [...x.do, ...x.soft].forEach(a => line(a, 'stain ' + x.id)); ok(!x.soft.some(a => /含酶|漂白|去渍剂|去色剂|刷/.test(a[0])), x.id, 'the gentle way names no enzymes, no bleach, no stain remover and no brush'); ok(!(x.hot && x.cold), x.id, 'hot or cold'); } for (const x of D.SIGNS) ok(P.SYMBOLS.includes(x[0]) && CJK.test(x[1]) && !CJK.test(x[2]), 'a symbol', x[0]);

// --- every way through
const DIRT = C.SOIL.flatMap(x => x === 'stain' ? D.STAINS.map(y => ['stain', y.id]) : [[x, null]]);
for (const k of D.KINDS) for (const label of C.LABEL) for (const [soil, stain] of DIRT) for (const w of [...C.washers().map(x => x.id), 'any']) {
  const who = [k.id, label, stain || soil, w].join('/'), s = C.fresh(), give = { kind: k.id, label, soil, stain, washer: w }; let asked = 0; for (let q; (q = C.asks(s)) && asked < 9; asked++) { ok(C.left(s) >= 1, who, 'questions left'); s[q] = give[q]; } ok(asked <= (stain ? 5 : 4), who, 'at most four questions, five with a stain', asked);
  const p = C.plan(s), m = C.washerOf(s.washer); ok(p, who, 'an answer'); if (!p) continue;
  if (k.only) ok(p.stop === 'only' && asked === 1, who, 'never washed at home'); else if (label === 'no' || label === 'none' && k.none === 'clean') { ok(p.stop && p.way === 'clean' && asked === 2, who, 'nothing gets wet'); }
  else if (soil === 'fuel') ok(p.stop === 'fuel' && asked === 3 && !p.steps, who, 'gasoline never goes in the washer');
  if (p.stop) { ok(p.lines.length >= 1, who, 'says what to do'); p.lines.forEach(a => line(a, who, m)); continue; }
  ok(p.steps.length >= 5 && p.steps[p.steps.length - 1].id === 'dry' && p.steps.length <= 6, who, 'steps, ending with drying', p.steps.length); for (const x of p.steps) { if (x.q) line(x.q.slice(0, 2), who); ok(x.items.length, who, x.id, 'has something to do'); [...x.items, ...(x.bans || [])].forEach(a => line(a, who, m)); }
  // One page never says two opposite things about one stain. What is forbidden (bans) may name it, what is asked for may not.
  const todo = p.steps.flatMap(x => x.items), says = re => todo.some(a => a !== D.S.nodye && a !== D.S.noalcohol && a !== D.S.shellspot && re.test(a[0]));
  if (k.mild || p.way === 'hand' && !k.scrub) { ok(!says(/含酶|去渍剂|去色剂|漂白剂/), who, 'delicate: no enzymes, stain remover or bleach'); ok(!says(/搓洗|揉进|刷掉|用肥皂擦/), who, 'delicate: nothing is rubbed'); } if (k.nobleach) ok(!says(/漂白剂泡|去色剂/), who, 'its page rules out bleach'); if (k.id === 'acetate') ok(!says(/用酒精|蘸外用酒精/), who, 'no alcohol'); if (k.scrub && p.way === 'hand') ok(!p.steps.some(x => (x.bans || []).includes(D.S.rub)), who, 'a brush and "do not rub" are not on one page'); if (k.mild) ok(!todo.includes(D.S.level), who, 'delicate: no higher soil level');
  // Oil and heat never meet, and nothing is tumbled that is usually not.
  if (stain) ok(p.steps[0].id === 'stain', who, 'the stain comes first'); if (stain === 'oil') ok(!['low', 'medium'].includes(p.dry) && p.steps[0].id === 'stain', who, 'oil is washed out by hand first and never tumbled', p.dry); if (['hang', 'flat'].includes(k.dry)) ok(p.dry === k.dry, who, 'stays out of the dryer', p.dry);
  if (label === 'none' || p.way === 'hand') ok(['hang', 'flat'].includes(p.dry), who, 'no dryer without a word from the label');
  if (label === 'hand') ok(p.way === 'hand' && !p.set, who, 'a hand wash label means by hand');
  if (p.way !== 'machine') continue; const g = p.set, dirt = D.STAINS.find(x => x.id === stain) || {}, want = label === 'none' || dirt.cold ? 'cold' : (soil === 'heavy' || dirt.hot || dirt.id === 'oil') && k.heavy && k.heavy.temp || (k.temp === 'label' ? 'cold' : k.temp);
  ok(g.name && HOT.indexOf(g.temp) >= HOT.indexOf(want), who, 'never hotter than meant', g.temp, want); if (label === 'none' || stain === 'blood') ok(HOT.indexOf(g.temp) >= 3, who, 'cold without a label, and with blood on it'); if (k.spin) ok(FAST.indexOf(g.spin) >= FAST.indexOf(k.spin), who, 'never faster than meant');
  if (label !== 'none') ok(g.tempwhy && (!dirt.cold || g.tempwhy === D.S.blood) && ((dirt.cold ? 'cold' : want) === (k.temp === 'label' ? 'cold' : k.temp) || g.tempwhy !== k.why.temp), who, 'the reason fits the temperature');
  if (m) { const c = Object.values(m.cycles.list).find(x => x.name === g.name); ok(c && c.temps.includes(g.temp) && c.spins.includes(g.spin), who, 'a setting this washer has', g.name, g.temp, g.spin); ok(!(m.cycles.never || {})[k.id], who, 'its manual allows it'); }
  ok(p.steps.find(x => x.id === 'soap').bans.some(a => a === D.S.mix), who, 'bleach is never mixed'); if (k.warn && stain !== 'oil') ok(p.warn, who, 'its warning is on the plan');
}
{ const g = (kind, o) => C.plan({ ...C.fresh(), kind, label: 'machine', soil: 'normal', washer: 'wm4370', ...o }), at = p => [p.set.name, p.set.temp, p.set.spin, p.dry].join(' ');
  for (const [kind, want] of [['wool', 'Hand Wash/Wool cold low flat'], ['denim', 'Delicates cold medium hang'], ['towels', 'Towels warm xhigh low'], ['shirts', 'Perm. Press warm low medium'], ['quilt', 'Bulky/Large cold medium low'], ['daily', 'Cotton/Normal cold high low']]) if (C.washerOf('wm4370')) ok(at(g(kind)) === want, kind, 'on the LG WM4370H', at(g(kind)));
  if (C.washerOf('wm4370')) { ok(g('shell').stop === 'washer', 'the LG manual rules out waterproof clothes'); ok(g('down').warn[0] === D.S.downwet[0], 'and says so for a down jacket'); ok(at(g('daily', { soil: 'heavy' })) === 'Cotton/Normal warm high low', 'very dirty: warmer'); } ok(!g('shell', { washer: 'any' }).stop && g('shell', { washer: 'any' }).warn, 'another washer: look in its manual first'); }

// --- the panels of single washers: only settings on the scale, and defaults that are among them
for (const m of C.washers()) { ok(m.src && /^https:/.test(m.src[1]), m.id, 'its manual'); for (const [key, c] of Object.entries(m.cycles.list)) ok(c.name && c.temps.every(t => HOT.includes(t)) && c.spins.every(t => FAST.includes(t)) && (!c.temp || c.temps.includes(c.temp)) && (!c.spin || c.spins.includes(c.spin)), m.id, key, 'its panel'); }

// --- what readers type, and the address
for (const [q, want] of [['羊毛衫怎么洗', 'wool'], ['羽绒服能机洗吗', 'down'], ['how do i wash a down jacket', 'down'], ['what cycle for jeans', 'denim'], ['冲锋衣怎么洗', 'shell'], ['内裤怎么洗', 'under'], ['how to wash bras', 'bras'], ['被套怎么洗', 'sheets'], ['how do i wash a duvet cover', 'sheets'], ['衣服怎么洗', 'any'], ['how do i wash a shirt', 'daily'], ['how should i wash dress shirts', 'shirts'], ['can i wash a wool blanket', 'quilt'], ['亚麻裤子怎么洗', 'linen'], ['how do i wash a swimsuit', 'swim'], ['皮衣能机洗吗', 'leather'], ['how to wash viscose', 'rayon'], ['枕头怎么洗', 'pillow'], ['how do i wash my sneakers', 'shoes'], ['莫代尔怎么洗', 'rayon'], ['纯棉怎么洗', 'cotton'],
  ['脱水时晃动大', null], ['it shakes when i wash towels', null], ['洗衣机洗毛巾时跳', null], ['衣服洗不干净', null], ['how do i clean the drum', null], ['the washer will not drain', null]]) ok(C.hear(q) === want, 'understands', q, C.hear(q), want);
for (const q of ['羊毛衫怎么洗', '衣服沾了食用油怎么洗', 'how do i wash a shirt with gasoline on it', '衣服沾了汽油怎么洗']) ok(!R.check(q, 'wash', { wash: W }), 'a question about clothes is no alarm', q);
ok(C.read('#laundry') === 'any' && C.read('#laundry/wool') === 'wool' && C.read('#laundry/hat') === 'any' && C.read('#washers') === null && C.read('#washers/lgfront/washake') === null && C.make('wool') === '#laundry/wool' && C.make(null) === '#laundry', 'the address');

// --- the drawings: every one can be made, and none holds a hole
const all = [...P.IDS.map(P.clothes), ...C.LABEL.map(P.sign)]; for (const k of P.SCENES) for (const kind of P.IDS) all.push(P.scene(k, { kind, label: 'hand', soil: 'oil', step: 'soak', dry: 'low', bag: true, he: true, nosoft: true, alone: true, name: 'Normal', t: { temp: 'Temp', spin: 'Spin' }, temps: ['Cold'], temp: 'Cold', spins: ['Low'], spin: 'Low' }));
for (const s of all) ok(/^<svg /.test(s) && !/undefined|NaN|null/.test(s) && (s.match(/<g[ >]/g) || []).length === (s.match(/<\/g>/g) || []).length, 'a drawing', s.slice(0, 80));
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
