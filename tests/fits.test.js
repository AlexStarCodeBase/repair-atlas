// What a machine or car does not have must not be asked for, and each light must mean what the manual of that model says.
const A = require('../app/pod-models.js'), C = require('../app/cars-models.js'), F = require('../app/cars-flows.js'), L = require('../app/looks.js');
['auto-flows', 'pod-flows', 'brew-flows', 'cars-fuses', 'cars-steps', 'cars-own', 'narrow', 'sorts-more', 'sorts'].forEach(f => require('../app/' + f + '.js'));
let n = 0, bad = 0; const ok = (x, ...m) => { n++; if (!x) { bad++; console.log('FAILED', ...m); } };
const entry = (K, id, e) => K.kbFor(id).find(x => x.id === e), words = e => [e.zh, e.en].map(x => [x[0], x[1], ...x[2]].join('\n'));
// Every rewording still finds the words it replaces, on every car it is for.
for (const f of C.FITS) for (const m of C.MODELS.filter(f.when)) for (const [id, , , now, , nowEn] of f.swap) { const e = entry(C, m.id, id); if (e && !e.own && !C.WHOLE.some(w => w.id === id && w.when(m))) { const [zh, en] = words(e); ok(zh.includes(now) && en.includes(nowEn), m.id, id, now); } }
for (const f of [...C.FITS.flatMap(f => Object.values(f.good || {})), ...C.WHOLE.map(w => w.good).filter(Boolean)]) ok(L.right('car', f, 0) && L.right('car', f, 1) && L.look('car', f, true), f, 'no picture of how it should look');
// Parts a car does not have.
const said = (m, zh, en, skip = []) => { for (const e of C.kbFor(m.id)) if (!skip.includes(e.id)) { const w = words(e); ok(!zh.test(w[0]) && !en.test(w[1]), m.id, e.id, (w[0].match(zh) || w[1].match(en) || [])[0]); } };
for (const m of C.MODELS) {
  if (C.nospare(m)) said(m, /换备胎或|备胎也量|备胎旁边/, /[Ff]it the spare|beside the spare|the spare, the jack/);
  if (C.NOCAP.includes(m.id)) said(m, /拧紧油箱盖|油箱盖拧|取下油箱盖/, /[Tt]ighten the (gas|fuel) cap|turn the gas cap|Take the cap off/);
  if (m.ev) said(m, /废气会让人中毒/, /exhaust can poison/, ['smell']);
}
// The yellow brake light has its own answer, and it never ends as the red one's all-clear.
for (const m of C.MODELS) { const f = F.flowOf(m.id, 'brakelight', 'car'); if (!f) continue; const a = Object.values(f.nodes).flatMap(x => x.to).find(o => o[0] === 'amber'); if (a) ok(a[3] === 'hand', m.id, 'yellow brake light goes to', a[3]); }
ok(Object.values(F.flowOf('camry', 'brakelight', 'car').nodes).flatMap(x => x.to).some(o => o[0] === 'amber'), 'camry: no answer for a yellow brake light');
// Coffee machines without a descale light are not told to follow one.
for (const m of A.MODELS) if (m.nolime) for (const e of A.kbFor(m.id)) { const w = words(e); ok(!/除垢提示灯就|除垢提示不会|除垢灯亮/.test(w[0]) && !/Follow the descale light|descale reminder/.test(w[1]), m.id, e.id, 'names a descale light'); }
// A portafilter machine says how this model shows that it is ready.
for (const m of A.SEMI) for (const id of ['warm', 'first', 'pull']) { const w = words(entry(A, m.id, id)); ok(!/就绪灯不再闪|等就绪灯亮稳/.test(w[0]) && !/ready light stops blinking|steady ready light/.test(w[1]), m.id, id, 'general words for the ready light'); }
const says = (id, e, re) => { const x = entry(A, id, e); ok(x && re.test(words(x)[1]), id, e, re); };
says('mini', 'buttons', /3 seconds on, 1 second off: also hot and ready/); says('mini', 'buttons', /1 second on, 1 second off: warming up/);
says('silvia', 'buttons', /Orange: the boiler is heating/); says('ec260', 'buttons', /neither blinks/); says('e24', 'buttons', /Coffee temperature light on: ready to brew/); says('bianca', 'buttons', /"Ok" with a full bar: ready/);
says('appartamento', 'buttons', /half a second on and half a second off, or TCA flashing magenta: the tank is empty/); says('bes450', 'reset', /standby first/); says('vertuonext', 'plights', /Long on, short off: the tank is empty/);
ok(!/bean light/i.test(words(entry(A, 'ecam29043', 'alights'))[1]), 'ecam29043 has no bean light');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
