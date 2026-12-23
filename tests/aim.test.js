// node tests/aim.test.js — the drawing points at what the step is about: never at a sealed part, never at a place nobody has read, and with a picture for every answer the eyes give.
require('../app/auto-pics.js'); require('../app/pod-pics.js');
const F = require('../app/cars-flows.js'), COFFEE = require('../app/pod-models.js'), CAR = require('../app/cars-models.js'), X = require('../app/pics.js');
const P = require('../app/places.js'), Aim = require('../app/aim.js'), Pairs = require('../app/pairs.js'), O = require('../app/origins.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const flows = [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])];

// Nobody can look at or touch these without opening the machine. A step may name one only when it is done by ear.
const SEALED = ['pump', 'boiler', 'solenoid', 'valve', 'board', 'heater', 'thermoblock'], EAR = /听|声|响|嗡|噪|hum|sound|noise/i;
for (const [key, f] of flows) for (const [k, x] of Object.entries(f.nodes)) if (SEALED.includes(x.part)) ok(EAR.test(x.zh.join('')), key, k, 'points at a sealed part:', x.part);

// Every answer to a question for the eyes has its own drawing, and no two different answers share one.
let pictured = 0;
for (const [key, f] of flows) for (const [k, x] of Object.entries(f.nodes)) {
  const s = Pairs.of(x, key.split('/')[1]); if (!s) continue; pictured++;
  ok(x.to.every(a => X.D[s[a[0]]]), key, k, 'an answer without a drawing', JSON.stringify(s));
  ok(x.shots || new Set(x.to.map(a => s[a[0]])).size === x.to.length, key, k, 'two answers with the same drawing');
}
ok(pictured > 500, 'questions with drawings', pictured);
for (const [pic, m] of Object.entries(Pairs.MAP)) { ok(X.D[pic], pic, 'no such question picture'); for (const v of Object.values(m)) ok(Pairs.N[v], pic, v, 'no such answer drawing'); }

// Steps about something that is not on the machine.
ok(Aim.off('fast', 'finer', { pic: 'finer', kind: 'do', part: 'handle' }) === Aim.THING.mill && Aim.off('fast', 'finer', { pic: 'finer', kind: 'do', part: 'grinder' }) === null, 'own grinder or built in');
ok(Object.values(Aim.THING).every(t => t.length === 2 && t[0] && t[1]), 'names in both languages');

// Places on a car: only known words, a page in a source we list, and "rough" wherever nothing was read.
for (const [id, parts] of Object.entries(P.P)) {
  const m = CAR.modelOf(id); ok(m, id, 'no such car');
  for (const [part, p] of Object.entries(parts)) {
    ok(P.KINDS.includes(part) && P.WORDS[part][p[0]], id, part, 'unknown place', p[0]); ok(CAR.partsOf(m).includes(part), id, part, 'this car has no such part');
    const o = P.of(m, part), s = P.say(m, part, 0), e = P.say(m, part, 1);
    ok(CAR.S[o.src] && (o.page > 0 || !/\.pdf($|\?)/i.test(CAR.S[o.src][1])), id, part, 'no source or page', o.src, o.page); ok(s.text && e.text && !/[一-鿿]/.test(e.text) && !/undefined/.test(s.text + e.text), id, part, 'words');
  }
}
for (const m of CAR.MODELS) for (const part of P.KINDS) if (CAR.partsOf(m).includes(part)) for (const li of [0, 1]) { const s = P.say(m, part, li); ok(s && s.text && (s.sure ? s.src : true), m.id, part); ok(P.P[m.id] && P.P[m.id][part] || !s.sure, m.id, part, 'claims a place nobody read'); }
// A battery out of reach is not where the clamps go.
for (const m of CAR.MODELS) if (['cargo', 'cargoR', 'spare', 'seat'].includes(P.of(m, 'battery').at)) ok(P.jump(m, 'battery') && CAR.partsOf(m).includes(P.jump(m, 'battery')[0]), m.id, 'jump start would point at a battery out of reach');

// Kinds of sources: this model's maker, the maker in general, a copy, a government body, anybody else.
const kind = (A, k, id) => O.kind(A.S[k], k, A.modelOf(id));
ok(kind(CAR, 'camry', 'camry') === 'own' && kind(CAR, 'camry', 'civic') === 'maker' && kind(CAR, 'camry', 'camryh') === 'maker', 'a manual counts as this model\'s only on its own car');
ok(kind(CAR, 'silvom', 'ram1500') === 'maker' && kind(CAR, 'ram', 'ram1500') === 'own', 'two trucks called 1500'); ok(kind(CAR, 'x3ac', 'x3') === 'copy' && kind(CAR, 'aaa', 'camry') === 'third' && kind(CAR, 'fegcare', 'camry') === 'public' && kind(CAR, 'q5cell', 'q5') === 'third', 'copy, third party, government, dealer');
ok(kind(COFFEE, 'BES450', 'bes450') === 'own' && kind(COFFEE, 'BES450', 'bes500') === 'maker' && kind(COFFEE, 'ec685man', 'ec685') === 'copy' && kind(COFFEE, 'flow', 'bes450') === 'third', 'coffee sources');
for (const A of [CAR, COFFEE]) for (const k of Object.keys(A.S)) ok(O.KIND[O.kind(A.S[k], k, null)] && O.kind(A.S[k], k, null) !== 'own', k, 'without a model nothing is "this model"');
for (const A of [CAR, COFFEE]) for (const m of A.MODELS) { const all = [...new Set([...A.kbFor(m.id).flatMap(e => e.src), ...(m.specs || []), m.man])].filter(k => A.S[k]); ok(all.some(k => ['own', 'copy'].includes(O.kind(A.S[k], k, m))), m.id, 'no source of its own'); ok(O.sorted(all, A.S, m).flatMap(g => g[1]).length === all.length, m.id, 'a source is lost in sorting'); }

// Every question either shows a drawing for each answer or has its reason in NONE, and no reason is left over.
{
  require('../app/auto-flows.js'); require('../app/pod-flows.js'); const PR = require('../app/pairs.js'), FL = require('../app/cars-flows.js'), one = new Set(Object.keys(PR.ONE)), why = new Map(Object.values(PR.NONE).flatMap(v => v[1].split(' ').map(k => [k, 0])));
  for (const [k, f] of [...Object.entries(FL.FLOWS), ...Object.entries(FL.COMMON).map(([i, f]) => ['/' + i, f])]) for (const [at, x] of Object.entries(f.nodes)) {
    const id = k.split('/')[1], key = id + '/' + x.pic; one.delete(key); if (x.kind !== 'ask' || PR.of(x, id)) continue;
    ok(why.has(key), k, at, 'no drawing for each answer and no reason'); why.set(key, 1);
  }
  ok(!one.size, 'a drawing that no question uses', [...one].join());
  ok([...why.values()].every(Boolean), 'a reason that no question needs', [...why].filter(x => !x[1]).map(x => x[0]).join());
}
console.log(bad ? bad + ' of ' + n + ' failed' : 'ok: ' + n + ' checks, ' + pictured + ' questions with a drawing for every answer'); process.exit(bad ? 1 : 0);
