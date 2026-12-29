// node tests/aim.test.js — the drawing points at what the step is about: never at a sealed part, never at a place nobody has read, and with a picture for every answer the eyes give.
require('../app/auto-pics.js'); require('../app/pod-pics.js'); require('../app/printer-pics.js'); require('../app/ebike-pics.js'); require('../app/vacuum-pics.js'); require('../app/dish-pics.js'); require('../app/wash-pics.js'); require('../app/dryer-pics.js'); require('../app/fridge-pics.js'); require('../app/range-pics.js');
const F = require('../app/cars-flows.js'), COFFEE = require('../app/pod-models.js'), CAR = require('../app/cars-models.js'), PRINT = require('../app/printer-models.js'), BIKE = require('../app/ebike-models.js'), VAC = require('../app/vacuum-models.js'), DISH = require('../app/dish-models.js'), WASH = require('../app/wash-models.js'), DRYER = require('../app/dryer-models.js'), FRIDGE = require('../app/fridge-models.js'), RANGE = require('../app/range-models.js'), X = require('../app/pics.js');
const P = require('../app/places.js'), Aim = require('../app/aim.js'), Pairs = require('../app/pairs.js'), O = require('../app/origins.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const flows = [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])];

// Nobody can look at or touch these without opening the machine. A step may name one only when it is done by ear.
const SEALED = ['pump', 'boiler', 'solenoid', 'valve', 'board', 'heater', 'thermoblock'], EAR = /听|声|响|嗡|噪|hum|sound|noise/i;
for (const [key, f] of flows) for (const [k, x] of Object.entries(f.nodes)) if (SEALED.includes(x.part)) ok(EAR.test(x.zh.join('')), key, k, 'points at a sealed part:', x.part);

// The part a step marks is the one its drawing works on (WHERE in aim.js), in every check and in every plain list, on every model.
const S = require('../app/steps.js'), FU = require('../app/cars-fuses.js').FUSES; let marked = 0;
for (const [cat, A] of [['coffee', COFFEE], ['car', CAR], ['printer', PRINT], ['ebike', BIKE], ['vacuum', VAC], ['dish', DISH], ['wash', WASH], ['dryer', DRYER], ['fridge', FRIDGE], ['range', RANGE]]) {
  for (const [p, w] of Object.entries(Aim.WHERE[cat] || {})) { ok(X.D[p], cat, p, 'a rule for a drawing that does not exist'); if (typeof w !== 'function') ok([].concat(w).every(id => !id || A.PARTS[id]), cat, p, 'a rule for a part that does not exist'); }
  for (const m of [null, ...A.MODELS]) { const has = A.partsOf(m), id = m ? m.id : '';
    for (const e of A.kbFor(id)) { const f = F.flowOf(id, e.id, cat), at = id + '/' + e.id;
      if (f) for (const [k, x] of Object.entries(f.nodes)) { const w = Aim.part(cat, x.pic, x.zh[0], has); if (!w || Aim.off(e.id, k, x) || x.placed) continue; marked++; ok(x.part === w, at, k, 'the drawing', x.pic, 'is about', w, 'but the step marks', x.part, x.zh[0]); }
      if (!e.info) e.zh[2].forEach((s, i) => {
        const pic = X.pick(s, e.id, cat) || 'look', w = Aim.step(cat, e, i, pic, m, has, S.part, cat === 'car' ? P.jump : null); marked++;
        ok(w === null || has.includes(w), at, i, 'marks a part this model does not have', w);
        // The clamp that must not touch the battery, the menu that is not at the oil cap, the plug that comes first.
        if (/黑线/.test(s) && e.id === 'jump' && !/正极端子旁/.test(s) && !['modely', 'model3'].includes(id)) ok(w !== 'battery', at, i, 'the black clamp is marked on the battery', s);
        if (/归零/.test(s) && pic === 'oilreset') ok(w === 'dash', at, i, w, s); if (cat === 'coffee' && pic === 'off' && /拔/.test(s)) ok(['power', null].includes(w), at, i, 'unplug first, but it marks', w, s);
      });
    } }
}
ok(marked > 20000, 'steps with a marked part', marked);
// Where a step names one small place inside a part (SPOT in aim.js), this model's drawing has that place, and the step goes to it.
const CP = require('../app/coffee-places.js'), THREE = require('../app/vendor/three.min.js'), was = global.window, spots = {}; let exact = 0;
global.window = { CoffeePlaces: CP, CarPlaces: P, PrinterAtlas: PRINT, EbikeAtlas: BIKE, VacuumAtlas: VAC, DishAtlas: DISH, WashAtlas: WASH, DryerAtlas: DRYER, FridgeAtlas: FRIDGE, RangeAtlas: RANGE, Atlas: COFFEE, CarAtlas: CAR, AtlasCars: CAR }; for (const f of ['model', 'auto-model', 'pod-model', 'cars-model', 'printer-model', 'ebike-model', 'vacuum-model', 'dish-model', 'wash-model', 'dryer-model', 'fridge-model', 'range-model']) require('../app/' + f + '.js');
for (const [cat, A] of [['coffee', COFFEE], ['car', CAR], ['printer', PRINT], ['ebike', BIKE], ['vacuum', VAC], ['dish', DISH], ['wash', WASH], ['dryer', DRYER], ['fridge', FRIDGE], ['range', RANGE]]) for (const m of [null, ...A.MODELS]) {
  const { root } = cat === 'range' ? window.buildRange(THREE, m) : cat === 'fridge' ? window.buildFridge(THREE, m) : cat === 'dryer' ? window.buildDryer(THREE, m) : cat === 'wash' ? window.buildWash(THREE, m) : cat === 'dish' ? window.buildDish(THREE, m) : cat === 'vacuum' ? window.buildVacuum(THREE, m) : cat === 'ebike' ? window.buildEbike(THREE, m) : cat === 'printer' ? window.buildPrinter(THREE, m) : cat === 'car' ? window.buildCar(THREE, m) : window.buildMachine(THREE, m), drawn = new Set(), has = A.partsOf(m), id = m ? m.id : ''; root.traverse(o => { if (o.userData.spot) drawn.add(o.userData.spot); });
  const check = (pic, zh, part, at) => { const s = Aim.spot(cat, pic, zh, part, m, p => CP.at(m, p)); if (!s) return; exact++; (spots[s] ||= new Set()).add(id); ok(Aim.SPOT[s] && drawn.has(s), at, 'marks', s, 'which is not drawn on this model', zh); };
  for (const e of A.kbFor(id)) { const f = F.flowOf(id, e.id, cat), at = id + '/' + e.id;
    if (f) for (const [k, x] of Object.entries(f.nodes)) if (!Aim.off(e.id, k, x)) check(x.pic, x.zh.join(''), x.part, at + '#' + k);
    if (!e.info && e.id !== 'jump') e.zh[2].forEach((s, i) => { const pic = X.pick(s, e.id, cat) || 'look'; check(pic, s, Aim.step(cat, e, i, pic, m, has, S.part, cat === 'car' ? P.jump : null), at + ' ' + i); }); }
}
global.window = was; for (const s in Aim.SPOT) ok(spots[s], s, 'is named but no step goes to it'); ok(exact > 1500, 'steps with an exact place', exact);
// Something hot, under pressure or live is marked "do not touch" or "do not open yet", never "check now".
for (const [k, x] of [...flows].flatMap(([key, f]) => Object.entries(f.nodes).map(([k, x]) => [key + '#' + k, x]))) if (['hotcap', 'standback', 'wetplug', 'plugfine'].includes(x.pic)) ok(Aim.care(x.pic, x.zh.join('')) || !/不要(?!用插线板)|只看/.test(x.zh.join('')), k, 'is marked as something to work on', x.zh.join(''));
// A fuse is looked for in the box its step names.
for (const m of CAR.MODELS) for (const e of CAR.kbFor(m.id)) { const f = F.flowOf(m.id, e.id, 'car'); if (f) for (const [k, x] of Object.entries(f.nodes)) if (x.placed) { const s = x.zh[1].replace(/^保险丝：[^。]*。/, ''), inside = /^在(车内|车里|仪表台|手套箱|副驾|驾驶座|中控)/.test(s); ok(inside ? x.part === 'dash' : x.part !== 'dash', m.id, e.id, k, 'names one box and marks another', x.part, x.zh[1]); } }

// Every answer to a question for the eyes has its own drawing, and no two different answers share one.
let pictured = 0;
for (const [key, f] of flows) for (const [k, x] of Object.entries(f.nodes)) {
  const s = Pairs.of(x, key.split('/')[1]); if (!s) continue; pictured++;
  ok(x.to.every(a => X.D[s[a[0]]]), key, k, 'an answer without a drawing', JSON.stringify(s));
  ok(x.shots || new Set(x.to.map(a => s[a[0]])).size === x.to.length, key, k, 'two answers with the same drawing');
}
ok(pictured > 500, 'questions with drawings', pictured);
for (const [pic, m] of Object.entries(Pairs.MAP)) { ok(X.D[pic], pic, 'no such question picture'); for (const v of Object.values(m)) ok(Pairs.N[v], pic, v, 'no such answer drawing'); }

// A step that turns, pulls, pushes or lifts something shows which way (data-way in pics.js). Where its drawing does not, the reason is here.
const TOLD = {
  unknown: ['no source says which way it turns, so no arrow is drawn', 'knob autodial autosteam nozzle soak'],
  look: ['the drawing shows what to look at once it is off, out or plugged in', 'chargelamp portblue portlook chargelook askwalls worn automark battlamp warnlamp lamps tankleak pressure'],
  order: ['the drawing shows what goes where, in which order, or how the arrow on the part must point', 'jumpred nosepower up descale container askflush autotankdry podon podreset podneedle podenter testlamp offlights hotplugs flush'],
  clean: ['the drawing shows the cleaning, which is what the step is about', 'soapwash brush groupwipe rimwipe dryoff askdry burr askbugs keyblow'],
  leave: ['a warning, or a job for somebody else', 'autostone call roadside nolock tow fuelpump plugpatch wiperban fusebox basket podalt bulb'],
};
const why = Object.fromEntries(Object.entries(TOLD).flatMap(([k, [, list]]) => list.split(' ').map(p => [p, k]))), told = new Set();
const HAND = /拧|拔|推(?=[到回进上离])|拉(?=[出开住起])|撬|掀|拆下|取下|取出|抽出|抬起|抬离|压到底|插到底|插进|插紧|装回|装上|装到位|装到底|转到|转下|转紧/;
const act = s => (s.split(/(?<=[。？])/).find(x => !/^(先|绝对)?(不要|别)/.test(x)) || '').replace(/(不要|不用|不能|别)[^，。；]*/g, '');
let moves = 0, shown = 0; const seen = new Set();
const hand = (pic, s, m, at) => { const key = pic + '|' + s + '|' + (/knob/.test(pic) ? m.id : ''); if (seen.has(key) || !HAND.test(act(s))) return; seen.add(key); moves++; if (/data-way/.test(X.draw(pic, s, m))) { shown++; return; } told.add(pic); ok(why[pic], at, 'moves something, but the drawing does not show which way:', pic, s); };
for (const [cat, A] of [['coffee', COFFEE], ['car', CAR], ['printer', PRINT], ['ebike', BIKE], ['vacuum', VAC], ['dish', DISH], ['wash', WASH], ['dryer', DRYER], ['fridge', FRIDGE], ['range', RANGE]]) for (const m of [{ id: '' }, ...A.MODELS]) for (const e of A.kbFor(m.id)) {
  e.zh[2].forEach(s => hand(X.pick(s, e.id, cat) || 'look', s, m, m.id + '/' + e.id));
  const f = F.flowOf(m.id, e.id, cat); if (f) for (const [k, x] of Object.entries(f.nodes)) if (x.zh) hand(x.pic, x.zh[0], m, m.id + '/' + e.id + '#' + k);
}
for (const p of Object.keys(why)) ok(told.has(p), p, 'has a reason but no step needs it');
ok(shown > moves * .75, 'steps with a direction', shown, 'of', moves);
// A knob gets a turning arrow only on the machines whose manual names the direction.
ok(/data-way/.test(X.draw('knob', '', COFFEE.modelOf('e24'))) && !/data-way/.test(X.draw('knob', '', COFFEE.modelOf('silvia'))) && X.draw('knob', '转到热水', COFFEE.modelOf('bes870')) !== X.draw('knob', '转到蒸汽', COFFEE.modelOf('bes870')), 'knobs');
const both = (p, a, b) => ok(X.draw(p, a) !== X.draw(p, b), p, 'taking out and putting back look the same'); both('glovefilter', '拉出滤芯。', '换空调滤芯。'); both('gasket', '取下', '装回分水网。'); both('charge', '拔下来', '插上附近的充电桩'); both('flush', '慢慢取下手柄', '放水'); both('stalk', '往上推', '压到最低');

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
// The fuse box under the hood is seldom the only one. Where the car's fuse list names another, the page has to name it too.
for (const m of CAR.MODELS) if (CAR.partsOf(m).includes('fuse')) { const f = require('../app/cars-fuses.js').FUSES[P.BOOK[m.id] || m.man]; if (f && (f.box.i || f.box.r)) ok(P.of(m, 'fuse').note, m.id, 'names only one of its fuse boxes'); }
// Steps that clamp to jump points must not send the reader to the battery.
for (const m of CAR.MODELS) { const e = CAR.kbFor(m.id).find(e => e.id === 'jump'); if (e && e.zh[2].some(s => /跨接(正极|负极|端子|点)|正极跨接/.test(s)) && !['pacifica'].includes(m.id)) ok(P.jump(m, 'battery') && P.jump(m, 'battery')[0] !== 'battery', m.id, 'the steps use jump points, the page points at the battery'); }
// A battery out of reach is not where the clamps go.
for (const m of CAR.MODELS) if (['cargo', 'cargoR', 'spare', 'seat'].includes(P.of(m, 'battery').at)) ok(P.jump(m, 'battery') && CAR.partsOf(m).includes(P.jump(m, 'battery')[0]), m.id, 'jump start would point at a battery out of reach');

// Washer fluid and coolant tanks on the same side: both lines warn about the other one. An unknown place never does.
for (const m of CAR.MODELS) { const w = P.of(m, 'washer').at, c = P.of(m, 'coolant').at; if (w && w === c) ok(/冷却液壶/.test(P.say(m, 'washer', 0).text) && /玻璃水壶/.test(P.say(m, 'coolant', 0).text), m.id, 'two tanks side by side'); if (c && c !== w) ok(!/玻璃水壶/.test(P.say(m, 'coolant', 0).text), m.id, 'a warning that does not fit'); }
// A car that shows its oil level on a screen never sends the reader to a dipstick, in words or in a drawing, and one that needs the engine running for it never asks for a look at a knocking engine.
{ const X = require('../app/pics.js'), F = require('../app/cars-flows.js');
  for (const m of CAR.MODELS.filter(m => ['run', 'off'].includes(m.gauge))) {
    ok(X.draw('dip', '', m) === X.draw('oilscreen', '', m), m.id, 'draws a dipstick'); ok(!/尺/.test(m.names.oil[0]), m.id, 'names a dipstick');
    for (const e of CAR.kbFor(m.id)) for (const s of [...e.zh.slice(0, 2), ...e.zh[2]]) ok(!/油尺/.test(s) || /没有(机)?油尺/.test(s), m.id, e.id, s);
    const noise = F.flowOf(m.id, 'enginenoise'); if (noise) ok(!!noise.nodes.oil === (m.gauge === 'off'), m.id, 'a knocking engine');
  } }
// The parking brake is drawn and worded the way this car works it: on some cars pulling lets go, on others every press switches it over.
{ const X = require('../app/pics.js'), F = require('../app/cars-flows.js');
  for (const m of CAR.MODELS) {
    const press = F.flowOf(m.id, 'parkbrake').nodes.press, stop = F.flowOf(m.id, 'brakelight').nodes.park;
    ok(!/undefined/.test(X.draw('handbrake', '拉紧驻车制动', m) + X.draw('brakeoff', '', m)) && X.draw('handbrake', '拉紧驻车制动', m) && X.draw('brakeoff', '', m), m.id, 'parking brake drawing');
    if (m.park && m.park !== 'auto') ok(press.pic === m.park, m.id, 'two drawings of one brake'); if (m.park && m.park !== 'pbdown') ok(!/按下 P 开关/.test(stop.zh[1]), m.id, 'tells the reader to press the switch');
    if (/往上拉是拉紧/.test(press.zh.join())) ok(m.park !== 'pbtoggle', m.id, 'pull to set on a switch that is pressed both ways');
  } }
// Steps that take the glove box down belong only to cars whose filter is behind it.
for (const m of CAR.MODELS) { const e = CAR.kbFor(m.id).find(e => e.id === 'cabinfilter'), at = P.of(m, 'cabin').at; if (e && e.own && e.zh[2].some(s => /手套箱/.test(s))) ok(at === 'glove', m.id, 'glove box steps, but the filter is at', at); if (e && !e.own) ok(!at || at === 'glove', m.id, 'general steps for a filter that is elsewhere'); }

// Coffee machines: every model has its places, in both languages, with a page of a source we list, or says that the position is rough.
for (const m of COFFEE.MODELS) {
  ok(CP.P[m.id], m.id, 'no places'); const parts = COFFEE.partsOf(m);
  for (const part of ['tank', 'power', 'knob', 'wand', 'milk', 'gauge']) if (parts.includes(part)) for (const li of [0, 1]) {
    const w = CP.say(m, part, li); ok(w && w.text && !/undefined/.test(w.text) && (li ? !/[一-鿿]/.test(w.text) : true), m.id, part, 'words'); if (!w) continue;
    ok(w.sure ? COFFEE.S[w.src] && w.page > 0 : !w.page, m.id, part, 'no source or page', w.src, w.page);
  }
  for (const part of Object.keys(CP.P[m.id] || {})) if (part === 'pad') ok(CP.keysOf(m).length > 2, m.id, 'keys on the panel'); else if (part !== 'on') ok(parts.includes(part) && (CP.P[m.id][part] === null || CP.WORDS[part][CP.at(m, part)]), m.id, part, 'unknown place or part');
  // A step that names a key on a machine whose keys are drawn lights up that key: the reviewer found the whole panel marked instead of the 1 CUP button.
  if (m.id === 'bes450') { const n = F.flowOf(m.id, 'nopower', 'coffee').nodes.on; ok(n.part === 'panel' && CP.named(m, n.zh[0]).join() === 'one', m.id, 'switching it on is done with the 1 CUP button'); }
  if (m.id === 'bes870') ok(!CP.named(m, '按一下任意键唤醒它，电源键（POWER）除外。').length, m.id, 'every key but the power key');
  // A switch on the side is not looked for among the buttons.
  const f = F.flowOf(m.id, 'nopower', 'coffee'), side = ['baseR', 'sideR', 'sideL', 'rearL'].includes(CP.at(m, 'power')); if (f && f.nodes.on) ok((f.nodes.on.part === 'power') === side, m.id, 'the step points at the wrong side for the switch');
}

// When a machine is ready: some lamps go off at that moment, others give way to a number. And a machine with a gauge is never told that it has none.
{
  const text = (id, e, li) => (x => x ? (li ? x.en : x.zh)[2].join(' ') : '')(COFFEE.kbFor(id).find(x => x.id === e));
  for (const id of ['silvia', 'go']) ok(/加热灯灭/.test(text(id, 'steam', 0)) && /light goes off/.test(text(id, 'steam', 1)), id, 'steam is ready when the heating light goes off');
  for (const e of ['warm', 'first', 'pull']) ok(/加热灯灭/.test(text('silvia', e, 0)) && !/steady ready light|stays on/.test(text('silvia', e, 1)), 'silvia', e, 'the light is on while it heats');
  for (const m of COFFEE.MODELS) for (const e of ['screen', 'noflow', 'cupgrounds']) if (m.nobrush) ok(!/软刷|刷[^，。]*分水网/.test(text(m.id, e, 0)) && !/soft brush|brush the gasket and shower/.test(text(m.id, e, 1)), m.id, e, 'its manual says not to brush the screen');
  for (const m of COFFEE.MODELS) if (COFFEE.partsOf(m).includes('gauge')) { ok(!/no gauge/.test(text(m.id, 'gauge', 1)), m.id, 'has a gauge'); ok(require('../app/steps.js').part(COFFEE.kbFor(m.id).find(x => x.id === 'gauge').zh[2][0], 'coffee', COFFEE.partsOf(m), ['gauge']) === 'gauge', m.id, 'reading the gauge points at something else'); }
}

// Kinds of sources: this model's maker, the maker in general, a copy, a government body, anybody else.
const kind = (A, k, id) => O.kind(A.S[k], k, A.modelOf(id));
ok(kind(CAR, 'camry', 'camry') === 'own' && kind(CAR, 'camry', 'civic') === 'maker' && kind(CAR, 'camry', 'camryh') === 'maker', 'a manual counts as this model\'s only on its own car');
ok(kind(CAR, 'silvom', 'ram1500') === 'maker' && kind(CAR, 'ram', 'ram1500') === 'own', 'two trucks called 1500'); ok(kind(CAR, 'x3ac', 'x3') === 'copy' && kind(CAR, 'aaa', 'camry') === 'third' && kind(CAR, 'fegcare', 'camry') === 'public' && kind(CAR, 'q5cell', 'q5') === 'third', 'copy, third party, government, dealer');
ok(kind(COFFEE, 'BES450', 'bes450') === 'own' && kind(COFFEE, 'BES450', 'bes500') === 'maker' && kind(COFFEE, 'ec685man', 'ec685') === 'copy' && kind(COFFEE, 'flow', 'bes450') === 'third', 'coffee sources');
for (const A of [CAR, COFFEE, PRINT, BIKE, VAC, DISH, WASH, DRYER, FRIDGE, RANGE]) for (const k of Object.keys(A.S)) ok(O.KIND[O.kind(A.S[k], k, null)] && O.kind(A.S[k], k, null) !== 'own', k, 'without a model nothing is "this model"');
for (const A of [CAR, COFFEE, PRINT, BIKE, VAC, DISH, WASH, DRYER, FRIDGE, RANGE]) for (const m of A.MODELS) { const all = [...new Set([...A.kbFor(m.id).flatMap(e => e.src), ...(m.specs || []), m.man])].filter(k => A.S[k]); ok(all.some(k => ['own', 'copy'].includes(O.kind(A.S[k], k, m))), m.id, 'no source of its own'); ok(O.sorted(all, A.S, m).flatMap(g => g[1]).length === all.length, m.id, 'a source is lost in sorting'); }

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
console.log(bad ? bad + ' of ' + n + ' failed' : 'ok: ' + n + ' checks, ' + pictured + ' questions with a drawing for every answer, ' + shown + ' of ' + moves + ' hand movements with a direction'); process.exit(bad ? 1 : 0);
