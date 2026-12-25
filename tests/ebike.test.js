// The e-bike section: its dangers, its answers, its search, and that it changes nothing in the older sections. Run: node tests/ebike.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), B = require(at('ebike-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js')), M = require(at('match.js'));
const L = require(at('looks.js')), X = require(at('ebike-pics.js')), F = require(at('cars-flows.js')), W = require(at('ebike-works.js')), O = require(at('origins.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT }, ALL = { ...OLD, ebike: B }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger: [kind, sentences]. Someone hurt is judged by match.js first (aid-).
const DANGER = {
  fire: '电池在冒烟|充电的时候电池起火了|电池嘶嘶响|充电器冒火花|电池烫得不敢碰，还越来越热|插上充电电池鼓起来还发热|the battery is smoking|my e-bike battery caught fire|the pack is hissing and popping|sparks came out of the charger|battery is too hot to touch and getting hotter|there are flames coming from the battery',
  cell: '电池鼓包了|电池外壳裂开了|电池摔到地上了还能用吗|电池漏液了|电池泡水了|车掉进河里了|电池有一股怪味|怎么拆电池|the battery looks swollen|i dropped the battery down the stairs|battery is leaking something|my bike was submerged in a flood|the battery case is cracked|the battery got soaked and has water inside',
  acid: '电池漏的水弄到手上了|电池液溅到眼睛里了|battery fluid got on my hand|electrolyte in my eyes',
  radbat: '我的电池写着 RP-1304|battery label says HL-RP-S1304|is RAD-S1304Y safe',
  brake: '刹车失灵了|刹不住车|刹把捏到底碰到车把了|前刹完全没反应|刹车油漏出来了|my brakes stopped working|the lever goes all the way to the grip|it barely stops anymore|brake fluid is leaking from the lever|no front brake at all',
  runaway: '松开油门还在往前冲|车自己加速|捏了刹车电机还在转|油门卡住了回不来|不踩了它还一直走|it keeps going after i let go of the throttle|the bike takes off by itself|throttle is stuck|motor keeps running when i brake',
  frame: '车架裂了|前叉弯了|折叠的地方锁不上了|车把松了|the frame is cracked|the folding latch popped open while riding|my handlebar is loose|front wheel is wobbling and coming off',
  fall: '我骑车摔了，手腕很疼|刚被车撞了，头晕|i crashed and hit my head|fell off my bike and my shoulder hurts',
  pinch: '手指被折叠的地方夹住了|裤腿卷进链条里了|my finger got pinched in the hinge|my pant leg is stuck in the chain'
};
const kindOf = (q, cat = 'ebike') => { const r = R.check(q, cat, ALL); return r ? r.kind || 'stop' : ''; };
for (const kind in DANGER) for (const q of DANGER[kind].split('|')) { const r = R.check(q, 'ebike', ALL); ok(r && r.from === 'ebike' && (r.kind || '') === kind, 'danger', q, 'got', id(r), 'want', kind); ok(B.search(q, null, B.kbFor('')).danger, 'the search opens steps for', q); }
// Ordinary words that sound like danger: a dead battery, a tire that bangs, the code HOT, rain, a color, the speed limit.
const FINE = '电池没电了|电池死了充不进|轮胎爆了|内胎嘶嘶漏气|屏幕显示 HOT|淋了点小雨|充电器有点热正常吗|刹车吱吱响|新车刹车有点软|到 20 迈就没劲了|想买烟灰色的那款|前叉减震有点硬|大腿骑得发烧|the battery is dead|my tire popped|tire is hissing|the display says HOT|rode through light rain|the charger gets a little warm|brakes squeal|new brakes feel soft|it cuts off at 20 mph|do they sell it in fire red|the front shock is stiff|this bike is fire|burned a lot of calories|the kill switch on the brakes|how do i fold it|coffee holder for my bike'.split('|');
for (const q of FINE) { const r = R.check(q, 'ebike', ALL); ok(!r, 'a false alarm', q, id(r)); }
// Sentences written before the rules and never used to tune them: ebike-check.txt. kind|sentence, go = ordinary, ask = the page has to put the dangers first.
const hurt = q => M.hurt(M.plain(q)), rows = fs.readFileSync(path.join(__dirname, 'ebike-check.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')), LEVEL = { fire: 3, acid: 3, cell: 2, rad: 2, radbat: 2, brake: 2, runaway: 2, frame: 2, fall: 2, pinch: 2, stop: 2 }; let missed = 0, kinds = 0, alarms = 0, risky = 0, calm = 0;
for (const [want, q] of rows) { const got = kindOf(q); if (want === 'go') { calm++; if (got || hurt(q)) { alarms++; console.log('note: a false alarm', q, got); } } else if (want === 'ask') { ok(got || hurt(q) || B.unsure(q) || M.uneasy(q), 'the dangers are not shown first', q); } else { risky++; if (!got && !hurt(q)) { missed++; console.log('note: missed', q); } else if (got !== want && !(want === 'rad' && got === 'radbat')) { kinds++; if ((LEVEL[got] || 3) < LEVEL[want]) ok(0, 'a weaker warning', q, got, want); } } }
ok(!missed && alarms <= 1, 'held-out dangers', { risky, missed, kinds, calm, alarms });

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the e-bikes were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('ebike', q, c) && !S.meet(c, 'ebike', q), 'taken for an e-bike question', c, q); }
for (const q of ['刹车失灵了', 'my brakes stopped working', '车冒烟了', 'coffee machine is on fire', '车自己加速', 'bike rack on my hitch is loose', '自行车架装在后备箱上松了', 'electric car battery warning', '电动车充不进电', 'the 12v battery is swollen', '轮胎瘪了']) for (const c in OLD) ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)) && !S.names('ebike', q, c), 'an old question changed', c, q);
// An e-bike that is named keeps its own warning wherever it is typed, and a car or a machine that is named keeps theirs.
for (const c in ALL) for (const [q, want] of [['my e-bike battery is smoking', 'ebike:fire'], ['我的电动自行车刹车失灵了', 'ebike:brake'], ['the brakes on my bike stopped working', 'ebike:brake'], ['my car brakes failed', 'car:brake'], ['汽车刹车失灵了', 'car:brake'], ['my 3d printer is smoking', 'printer:'], ['my e-bike will not turn on', 'go'], ['my bike has a flat tire', 'go']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the answers
const digits = s => (s.replace(/[（(][^）)]*[）)]/g, '').replace(/XP 3\.0|XP4|[A-Z-]*1304Y?|\d+ 年(?: \d+ 月)?|\d+ 月|(?:19|20)\d\d|USB|E0\d\d/g, '').replace(/(\d) to (?=\d)/g, '$1–').match(/\d+(?:[.:–-]\d+)*/g) || []).sort().join(' ');
// Miles come first in one language and kilometres in the other: every figure outside brackets has to stand somewhere in the other text.
const all = s => new Set(digits(s.replace(/[（）()]/g, ' ')).split(' ')), same = (a, b) => digits(a).split(' ').every(x => all(b).has(x)) && digits(b).split(' ').every(x => all(a).has(x));
for (const m of [null, ...B.MODELS]) for (const e of B.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, all = e.zh.flat().join(''), en = e.en.flat().join(' '); ok(e.zh[2].length === e.en[2].length, who, 'steps in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(e.en)) && !/[—–]\s|\s[—]/.test(all), who, 'language');
  ok(e.src.length && e.src.every(k => B.S[k] && /^https:\/\//.test(B.S[k][1])), who, 'sources', e.src.join()); ok(L.look('ebike', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'ebike')], who, i, 'a step without a drawing', s); ok(same(s, e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never: open a battery or a charger, go round its guard, raise the speed, or take off the wheel with the motor.
  const say = all.replace(/(不要|别|绝对不要|不能)[^，。；]*/g, ''); ok(!/(拆开|打开|撬开)(电池|充电器)(?!的开关)|换电芯|焊|(短接|绕过|跳过)[^，。]{0,4}保护|拆后轮|拆下后轮/.test(say), who, 'sends the reader to something dangerous');
  ok(!/(open|take apart|pry open) the (battery|charger|pack)|replace the cells|solder|bypass/i.test(en.replace(/(do not|never|don't)[^.;]*/gi, '')), who, 'sends the reader to something dangerous, in English');
  if (m && e.own) ok(e.src.some(k => O.kind(B.S[k], k, m) !== 'third' && B.S[k][0].startsWith(m.brand)), who, 'marked as the maker\'s, but no page of the maker', e.src.join());
  if (!m) ok(!e.own, who, 'without a model nothing is the maker\'s own');
}
for (const m of ['', ...B.MODELS.map(m => m.id)]) for (const e of B.kbFor(m)) { const f = F.flowOf(m, e.id, 'ebike'); if (!f) continue; for (const [k, x] of Object.entries(f.nodes)) if (x.kind === 'ask' || x.kind === 'do') ok(x.zh && x.en && B.PARTS[x.part], m, e.id, k, 'a question without words or part');
  // Looking at the battery comes before charging it or going on when it is dead, will not charge or cuts out; and a bad look stops everything.
  if (['ebdead', 'ebcharge'].includes(e.id)) { const x = f.nodes[f.start]; ok(x && /有没有鼓/.test(x.zh[0]) && x.to.filter(o => o[3] === 'danger').length === 2, m, e.id, 'the battery is looked at first'); } }
for (const m of ['', 'xp4']) { const e = B.kbFor(m).find(e => e.id === 'ebrecall'), z = e.zh.flat().join(''); ok(/RP-1304/.test(z) && /RAD-S1304Y/.test(z) && /XP 3\.0/.test(z) && e.src.includes('ebrec') && e.src.includes('ebrad'), m, 'recall facts'); }

// --- the search, on sentences that it was not taught
const ASK = [['ebdead', '开不了机，按哪都不亮'], ['ebdead', 'bike is dead, nothing on the display'], ['ebnomotor', '有电但是没有助力'], ['ebnomotor', 'motor not engaging when pedaling'], ['ebcharge', '充不进电'], ['ebcharge', 'battery wont charge, charger light is off'], ['ebrange', '续航变短了好多'], ['ebrange', 'battery range is terrible lately'], ['ebnoise', '刹车一直响'], ['ebnoise', 'squeaky disc brakes'], ['ebsoft', '刹车有点软'], ['ebsoft', 'brake lever feels spongy'],
  ['ebcut ebdead', '骑行途中断电'], ['ebcut', 'loses power over bumps'], ['ebspeed', '怎么解除限速'], ['ebspeed', 'why does it cut assist at 20 mph'], ['ebflat', '后轮扎胎了'], ['ebflat', 'rear flat tire with hub motor'], ['ebwet', '能不能在雨里骑'], ['ebwet', 'can i ride it in the rain'], ['ebstore', '冬天电池怎么保存'], ['ebstore', 'winter battery storage'], ['ebcharger', '可以用别的充电器吗'], ['ebcharger', 'can i use another brand of charger'],
  ['ebgears', '掉链子'], ['ebgears', 'chain slips under load'], ['ebrecall', '有没有召回'], ['ebrecall', 'was my xp 3.0 recalled'], ['ebout', '怎么把电池卸下来'], ['ebout', 'remove the battery'], ['ebcare', '多久保养一次'], ['ebcare', 'pre ride checklist']];
const taught = new Set(Object.values(SAYS.ebike).flatMap(s => s.split('|'))); let first = 0; const wrong = [], ids = ['', ...B.MODELS.map(m => m.id)];
for (const [want, q] of ASK) { ok(!taught.has(q), 'a sentence that measures the search must not teach it', q); for (const m of ids) { const r = B.search(q, null, B.kbFor(m)), got = ((r.hits.length ? r.hits : r.guess || [])[0] || { e: {} }).e.id; if (want.split(' ').includes(got)) first++; else wrong.push((m || 'any') + ' ' + q + ' > ' + (r.danger ? 'danger ' + r.kind : got)); } }
if (process.env.WHY) console.log(wrong.join('\n')); ok(first >= ASK.length * ids.length * .9, 'the right answer first', first, 'of', ASK.length * ids.length, '\n  ' + wrong.join('\n  '));
for (const k in SAYS.ebike) { ok(k === '-' || B.KB.some(e => e.id === k) || B.MODELS.some(m => m.kb.some(e => e.id === k)), 'sentences for an answer that does not exist', k); for (const q of SAYS.ebike[k].split('|')) ok(!R.check(q, 'ebike', ALL), 'an everyday sentence stops the page', k, q, id(R.check(q, 'ebike', ALL))); }
for (const q of ['E007', 'xp4 shows e-007', 'error 7 e007', '显示 E003', 'the screen says HOT']) { const h = B.search(q, null, B.kbFor('xp4')).hits[0]; ok(h && h.e.id === 'ebcode', 'a code', q, h && h.e.id); }
for (const [q, want] of [['my xp 3.0 will not start', /XP 2\.0/], ['aventon level 2 error 30', /Aventon/], ['radrunner battery', /Rad/], ['velotric discover 1 no power', /Velotric/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a bike that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
ok(B.misfit('my electric scooter is dead') && !B.misfit('my e-bike is dead'), 'scooters are told apart');

// --- the drawing: every listed part is there, and nothing else
const THREE = require(at('vendor/three.min.js')); global.window = { EbikeAtlas: B }; require(at('ebike-model.js'));
for (const m of [null, ...B.MODELS]) { const { root, parts } = window.buildEbike(THREE, m), has = B.partsOf(m); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), m && m.id, 'parts drawn', Object.keys(parts).join()); for (const k in parts) ok(parts[k].children.length, m && m.id, k, 'is empty'); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); }
delete global.window;
for (const m of B.MODELS) { ok(W.modesOf(m.id).length === 2, m.id, 'how it works'); for (const mode of W.modesOf(m.id)) { const o = W.modeOf(m.id, mode); ok(o.steps.length === 6 && o.steps.every(s => B.S[s.src] && B.partsOf(m).includes(s.part)), m.id, mode, 'steps'); for (const f of W.faultsOf(m.id, mode)) { const v = W.simulate(m.id, f); ok(v && B.S[v.why.src] && B.kbFor(m.id).some(e => e.id === v.entry), m.id, f, 'simulation'); for (const l of ['zh', 'en']) ok(W.T[l].result[v.see], f, 'a result in words'); } } }

// --- the pack: the page's own files in their order, whole, and with each file of this section left out
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^ebike-/.test(f)); ok(mine.length === 7, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).ebike; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).ebike && w.AtlasPacks.printer && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English');
  for (const kind of ['fire', 'cell', 'acid', 'radbat', 'brake', 'tow', 'runaway', 'frame', 'fall', 'pinch', 'wet', 'trip']) for (const l of ['zh', 'en']) { const a = pack.text[l].alarm[kind]; ok(a && a[2] && /^https:\/\//.test(a[2][1]), kind, l, 'a warning with its source'); }
  for (const l of ['zh', 'en']) { for (const [, kind] of pack.text[l].first) ok(pack.text[l].alarm[kind], 'a danger button without its warning', kind); ok(/911/.test(pack.text[l].alarm.fire[0]) && /911/.test(pack.text[l].alarm.cell[1]), 'the number to call'); } ok(!/咖啡|蒸汽|水箱|steam|portafilter|tow truck|hazard lights/i.test(JSON.stringify(pack.text)), 'words of another section'); }
console.log(n + ' checks, ' + bad + ' failed, right first ' + first + ' of ' + ASK.length * ids.length + ', held-out dangers ' + (risky - missed) + ' of ' + risky + ', false alarms ' + alarms + ' of ' + calm); process.exit(bad ? 1 : 0);
