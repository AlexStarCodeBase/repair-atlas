// "How do I wash this?" (app/care.js, care-data.js, care-pics.js): every way through the questions, for every kind of clothes and every washer. Run: node tests/care.test.js
const path = require('path'), C = require('../app/care.js'), P = require('../app/care-pics.js'), D = C.D, W = require('../app/wash-models.js'), R = require('../app/risk.js');
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; if (bad < 40) console.log('FAIL', ...m); } };
const HOT = ['xhot', 'hot', 'warm', 'cold', 'tap'], FAST = ['xhigh', 'high', 'medium', 'low', 'none'], CJK = /[一-鿿]/, src = (x, m) => { const [a] = x.split(':'); return a === 'own' ? m && m.src : D.SRC[a]; };

// --- the words: both languages, a source that exists, no odds, no long dashes
const line = (a, who, m) => { ok(Array.isArray(a) && CJK.test(a[0]) && a[1] && !CJK.test(a[1]) && !/[—–]/.test(a[0] + a[1].replace(/\d–\d/g, '')), who, 'a line in both languages', a); a.slice(2).forEach(x => ok(src(x, m), who, 'a source that is not there', x)); };
for (const k in D.SRC) ok(D.SRC[k][0] && /^https:\/\/[\w.-]+\.(com|org|gov)\//.test(D.SRC[k][1]), 'a source', k);
for (const k of D.KINDS) {
  const who = k.id; for (const a of [k.name, k.hint]) ok(a.length === 2 && CJK.test(a[0]) && !CJK.test(a[1]), who, 'its name'); ok(k.name[1].length <= 18 && k.name[0].length <= 6, who, 'the name fits its tile');
  for (const a of [...k.prep, k.load, k.soap, ...(k.bans || []), ...Object.values(k.why), k.note, k.warn, k.tip, k.rinse, k.soak, ...(k.clean || [])]) if (a) line(a, who, D.OWN[0]);
  for (const a of ['cycle', 'temp', 'dry']) ok(k.why[a] && k.why[a].length > 2, who, 'says why and by whom:', a); ok(!k.spin || k.why.spin, who, 'says why the spin'); ok(k.none !== 'clean' || k.clean || k.id === 'wool', who, 'says what to do without a label'); ok(P.IDS.includes(k.id), who, 'a drawing');
}
for (const k in D.S) line(D.S[k], 'S.' + k, D.OWN[0]);
ok(D.KINDS.length === 15 && new Set(D.KINDS.map(k => k.id)).size === 15, 'fifteen tiles, three by five');

// --- every way through
for (const k of D.KINDS) for (const label of C.LABEL) for (const soil of C.SOIL) for (const w of [...C.washers().map(x => x.id), 'any']) {
  const who = [k.id, label, soil, w].join('/'), s = C.fresh(), give = { kind: k.id, label, soil, washer: w }; let asked = 0; for (let q; (q = C.asks(s)) && asked < 9; asked++) { ok(C.left(s) >= 1, who, 'questions left'); s[q] = give[q]; } ok(asked <= 4, who, 'at most four questions', asked);
  const p = C.plan(s), m = C.washerOf(s.washer); ok(p, who, 'an answer'); if (!p) continue;
  if (label === 'no' || label === 'none' && k.none === 'clean') { ok(p.stop && p.way === 'clean' && asked === 2, who, 'nothing gets wet'); }
  else if (soil === 'fuel') ok(p.stop === 'fuel' && asked === 3 && !p.steps, who, 'gasoline never goes in the washer');
  if (p.stop) { ok(p.lines.length >= 1, who, 'says what to do'); p.lines.forEach(a => line(a, who, m)); continue; }
  ok(p.steps.length >= 5 && p.steps[p.steps.length - 1].id === 'dry' && p.steps.length <= 6, who, 'steps, ending with drying', p.steps.length); for (const x of p.steps) { if (x.q) line(x.q.slice(0, 2), who); ok(x.items.length, who, x.id, 'has something to do'); [...x.items, ...(x.bans || [])].forEach(a => line(a, who, m)); }
  // Oil and heat never meet, and nothing is tumbled that is usually not.
  if (soil === 'oil') ok(!['low', 'medium'].includes(p.dry) && p.steps[0].id === 'stain', who, 'oil is washed out by hand first and never tumbled', p.dry); if (['hang', 'flat'].includes(k.dry)) ok(p.dry === k.dry, who, 'stays out of the dryer', p.dry);
  if (label === 'none' || p.way === 'hand') ok(['hang', 'flat'].includes(p.dry), who, 'no dryer without a word from the label');
  if (label === 'hand') ok(p.way === 'hand' && !p.set, who, 'a hand wash label means by hand');
  if (p.way !== 'machine') continue; const g = p.set, want = label === 'none' ? 'cold' : soil === 'heavy' && k.heavy && k.heavy.temp || (k.temp === 'label' ? 'cold' : k.temp);
  ok(g.name && HOT.indexOf(g.temp) >= HOT.indexOf(want), who, 'never hotter than meant', g.temp, want); if (label === 'none') ok(HOT.indexOf(g.temp) >= 3, who, 'cold without a label'); if (k.spin) ok(FAST.indexOf(g.spin) >= FAST.indexOf(k.spin), who, 'never faster than meant');
  if (m) { const c = Object.values(m.cycles.list).find(x => x.name === g.name); ok(c && c.temps.includes(g.temp) && c.spins.includes(g.spin), who, 'a setting this washer has', g.name, g.temp, g.spin); ok(!(m.cycles.never || {})[k.id], who, 'its manual allows it'); }
  ok(p.steps.find(x => x.id === 'soap').bans.some(a => a === D.S.mix), who, 'bleach is never mixed'); if (k.warn && soil !== 'oil') ok(p.warn, who, 'its warning is on the plan');
}
{ const g = (kind, o) => C.plan({ ...C.fresh(), kind, label: 'machine', soil: 'normal', washer: 'wm4370', ...o }), at = p => [p.set.name, p.set.temp, p.set.spin, p.dry].join(' ');
  for (const [kind, want] of [['wool', 'Hand Wash/Wool cold low flat'], ['denim', 'Delicates cold medium hang'], ['towels', 'Towels warm xhigh low'], ['shirts', 'Perm. Press warm low medium'], ['quilt', 'Bulky/Large cold medium low'], ['daily', 'Cotton/Normal cold high low']]) if (C.washerOf('wm4370')) ok(at(g(kind)) === want, kind, 'on the LG WM4370H', at(g(kind)));
  if (C.washerOf('wm4370')) { ok(g('shell').stop === 'washer', 'the LG manual rules out waterproof clothes'); ok(g('down').warn === D.S.downwet, 'and says so for a down jacket'); ok(at(g('daily', { soil: 'heavy' })) === 'Cotton/Normal warm high low', 'very dirty: warmer'); } ok(!g('shell', { washer: 'any' }).stop && g('shell', { washer: 'any' }).warn, 'another washer: look in its manual first'); }

// --- the panels of single washers: only settings on the scale, and defaults that are among them
for (const m of C.washers()) { ok(m.src && /^https:/.test(m.src[1]), m.id, 'its manual'); for (const [key, c] of Object.entries(m.cycles.list)) ok(c.name && c.temps.every(t => HOT.includes(t)) && c.spins.every(t => FAST.includes(t)) && (!c.temp || c.temps.includes(c.temp)) && (!c.spin || c.spins.includes(c.spin)), m.id, key, 'its panel'); }

// --- what readers type, and the address
for (const [q, want] of [['羊毛衫怎么洗', 'wool'], ['羽绒服能机洗吗', 'down'], ['how do i wash a down jacket', 'down'], ['what cycle for jeans', 'denim'], ['冲锋衣怎么洗', 'shell'], ['内裤怎么洗', 'under'], ['how to wash bras', 'bras'], ['被套怎么洗', 'sheets'], ['how do i wash a duvet cover', 'sheets'], ['衣服怎么洗', 'any'], ['how do i wash a shirt', 'daily'], ['how should i wash dress shirts', 'shirts'], ['can i wash a wool blanket', 'quilt'],
  ['脱水时晃动大', null], ['it shakes when i wash towels', null], ['洗衣机洗毛巾时跳', null], ['衣服洗不干净', null], ['how do i clean the drum', null], ['the washer will not drain', null]]) ok(C.hear(q) === want, 'understands', q, C.hear(q), want);
for (const q of ['羊毛衫怎么洗', '衣服沾了食用油怎么洗', 'how do i wash a shirt with gasoline on it', '衣服沾了汽油怎么洗']) ok(!R.check(q, 'wash', { wash: W }), 'a question about clothes is no alarm', q);
ok(C.read('#washers/care') === 'any' && C.read('#washers/care/wool') === 'wool' && C.read('#washers/care/hat') === 'any' && C.read('#washers') === null && C.read('#washers/lgfront/washake') === null && C.make('wool') === '#washers/care/wool' && C.make(null) === '#washers/care', 'the address');

// --- the drawings: every one can be made, and none holds a hole
const all = [...P.IDS.map(P.clothes), ...C.LABEL.map(P.sign)]; for (const k of P.SCENES) for (const kind of P.IDS) all.push(P.scene(k, { kind, label: 'hand', soil: 'oil', step: 'soak', dry: 'low', bag: true, he: true, nosoft: true, alone: true, name: 'Normal', t: { temp: 'Temp', spin: 'Spin' }, temps: ['Cold'], temp: 'Cold', spins: ['Low'], spin: 'Low' }));
for (const s of all) ok(/^<svg /.test(s) && !/undefined|NaN|null/.test(s) && (s.match(/<g[ >]/g) || []).length === (s.match(/<\/g>/g) || []).length, 'a drawing', s.slice(0, 80));
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
