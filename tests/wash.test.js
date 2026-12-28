// The washing machine section: its dangers, its one check, its search, and that it changes nothing in the older sections. Run: node tests/wash.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), VAC = require(at('vacuum-models.js')), DISH = require(at('dish-models.js')), D = require(at('wash-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('wash-pics.js')), F = require(at('cars-flows.js')), O = require(at('origins.js')), T = require(at('trace.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE, vacuum: VAC, dish: DISH }, ALL = { ...OLD, wash: D }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page; everyday words that only sound like it do not
for (const q of '洗衣机在冒烟|有股烧焦的橡胶味|碰到外壳会发麻|插头那里冒火花|the washing machine is smoking|there is a burning smell in the spin|i get a tingle when i touch the washer|sparks came out of the outlet'.split('|')) { ok(R.check(q, 'wash', ALL), 'a danger is missed', q); ok(D.search(q, null, D.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '晃得像要爆炸一样|衣服上有烟味|减震器是不是坏了|the clothes smell like smoke from the bbq|static cling after the spin|are the shock absorbers worn out|it bangs in the spin|it shakes like crazy'.split('|')) ok(!R.check(q, 'wash', ALL), 'a false alarm', q, id(R.check(q, 'wash', ALL)));
for (const c in ALL) for (const [q, want] of [['my washing machine is on fire', 'wash:fire'], ['my washing machine shakes in the spin', 'go'], ['我的洗碗机在冒烟', 'dish:'], ['my car brakes failed', 'car:brake'], ['my e-bike battery is smoking', 'ebike:fire']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the washing machines were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['the windshield washer does not spray', 'washer fluid leaks when the car shakes', 'the car shakes at highway speed', 'drain plug washer', 'which crush washer do i need']) old.push(['car', q]); for (const q of ['can i put the cleaning cloth in the washing machine', '滤布能放洗衣机洗吗']) old.push(['coffee', q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('wash', q, c) && !S.meet(c, 'wash', q), 'taken for a washing machine question', c, q); }
for (const q of ['my washing machine shakes', 'the washer shakes in the spin cycle', 'my front loader walks across the floor', '洗衣机脱水时晃动大', '我的洗衣机一甩干就响']) ok(S.names('wash', q, 'car') && S.meet('car', 'wash', q), 'not taken for a washing machine question', q);

// --- the answers, with and without a model
const digits = s => (s.replace(/三分之二/g, '').match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(www\.lg\.com\/us\/support|producthelp\.whirlpool\.com|www\.samsung\.com\/us\/support)\//;
for (const m of [null, ...D.MODELS]) for (const e of D.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'wash');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => D.S[k] && SITE.test(D.S[k][1])), who, 'only the makers\' own US pages', e.src.join()); ok(L.look('wash', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'wash')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never a step: the cabinet, the springs, the dampers, the motor. No odds.
  ok(!/(?<!不要)拆开机身|弹簧|减震|电机|电路板|\b(springs?|dampers?|shock absorbers?|motor|circuit board)\b/i.test(zh + en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually the)\b/i.test(zh + en), who, 'what is not for a reader, or odds');
  ok(!e.own === !(m && e.id === 'washake'), who, 'only the check of a chosen model is marked as its own');
  if (e.id === 'waother') { ok(!f && /只适用于/.test(zh) && !/扳手|逆时针/.test(zh) && /不要自己挪/.test(zh), who, 'takes nothing apart and moves no tower'); continue; }
  // The way through: which washer, since when, then laundry, feet and bolts, each with another spin. One that was just installed starts with the bolts.
  const go = (k, o) => f.nodes[k].to.find(x => x[0] === o)[3], doing = Object.entries(f.nodes).filter(([, x]) => x.kind === 'do');
  ok(f.start === 'kind' && go('kind', 'yes') === 'when' && go('kind', 'no') === 'goto:waother' && go('kind', 'unsure') === 'goto:waother' && go('when', 'new') === 'drum2' && go('when', 'once') === 'load' && go('when', 'always') === 'load' && go('load', 'no') === 'level' && go('level', 'no') === 'drum' && go('drum', 'moves') === 'hand' && go('drum', 'stuck') === 'bolts' && go('bolts', 'no') === 'hand' && go('drum2', 'stuck') === 'bolts2' && go('drum2', 'moves') === 'level2' && go('bolts2', 'no') === 'level2' && go('level2', 'no') === 'load2' && go('load2', 'no') === 'hand', who, 'the order');
  ok(doing.length === 6 && doing.every(([, x]) => x.to.length === 3 && x.to[0][3] === 'solved' && x.to[1][3] === x.to[2][3] && /再脱水一次/.test(x.zh[0]) && /let it spin again/.test(x.en[0])), who, 'another spin, and three outcomes');
  // Nobody reaches into a drum that turns, works at the back with the plug in, or tilts it alone.
  for (const k of ['load', 'load2', 'drum', 'drum2']) ok(/停稳.*打开门/.test(f.nodes[k].zh[0]) && /stands still.*[Oo]pen the door/.test(f.nodes[k].en[0]), who, k, 'the drum stands still first');
  for (const k of ['bolts', 'bolts2']) ok(/^先拔掉插头/.test(f.nodes[k].zh[0]) && /^Pull the plug first/.test(f.nodes[k].en[0]) && /要两个人/.test(f.nodes[k].zh[1]) && /two people/.test(f.nodes[k].en[1]), who, k, 'plug out, and two people to tilt it');
  // Every way to the end leaves a record that names no cause unless the next spin was calm or the drum did not move.
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : k.startsWith('goto:') || [0, 1].forEach(l => { const x = F.facts(f, trail, l), told = trail.some(([, b]) => b === 'stuck'); ok(k === 'solved' || told || !x.maybe, who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
ok(O.kind(D.S.lwshake, 'lwshake', D.modelOf('lgfront')) === 'own' && O.kind(D.S.lwsam, 'lwsam', D.modelOf('lgfront')) !== 'own', 'LG\'s pages are its own, another maker\'s are not');

// --- names: WM numbers open it, other washers are said to be missing
for (const q of ['my LG WM4000HWA shakes', 'wm3400cw walks', 'LG front load washer', 'lg front loader', 'LG滚筒洗衣机', 'WM3600HWA']) ok(N.find(q).map(x => x.id).join() === 'lgfront' && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, want] of [['lg washtower shakes', /WashTower/], ['WKEX200HBA', /WashTower/], ['WT7900HBA vibrates', /top load/], ['samsung washer walks', /Samsung/], ['my maytag front load washer', /Maytag/], ['海尔洗衣机脱水晃', /洗衣机/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a washer that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
for (const q of ['my bes870 leaks', 'camry 2024', 'bosch 800 series dishwasher', 'samsung tv', 'lg monitor']) ok(!/WashTower|top load|洗衣机/.test(N.missing(q) || '') && !N.find(q).some(x => x.cat === 'wash'), 'another thing taken for a washer', q, N.missing(q));

// --- the search, on sentences that it was not taught, and on questions it has no answer for
const taught = new Set(Object.values(SAYS.wash).flatMap(s => s.split('|'))), first = q => { const r = D.search(q, null, D.kbFor('lgfront')); return ((r.hits || [])[0] || { e: {} }).e.id; };
for (const q of ['脱水时晃动大', '洗衣机甩干抖得厉害', '脱水的时候机器会走', '显示 UE', 'shakes in the spin cycle', 'my washer is vibrating a lot', 'it walks across the floor', 'loud banging during spin', 'off balance', 'UE error']) { ok(!taught.has(q), 'taught', q); ok(first(q) === 'washake', 'found', q, first(q)); }
for (const q of ['it will not drain', '衣服洗不干净', 'the door will not open', '有霉味']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.wash) for (const q of SAYS.wash[k].split('|')) ok(!R.check(q, 'wash', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'wash', ALL)));
ok(D.misfit('my dishwasher shakes') && D.misfit('my dryer is loud') && !D.misfit('the washer shakes'), 'a dishwasher or a dryer is something else');

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { WashAtlas: D }; require(at('wash-model.js'));
{ const { root, parts } = window.buildWash(THREE), has = D.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^wash-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).wash; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).wash && w.AtlasPacks.dish && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|水箱|洗碗|dishwasher|portafilter|\bcar\b|\bbike\b|roomba|扫地/i.test(JSON.stringify(pack.text)), 'words of another section'); }
{ // What must not be done is marked red in both languages: as many such sentences in Chinese as in English.
  const G = require('../app/steps.js'), bans = t => t.flatMap(x => G.cut(x)).filter(c => c.kind === 'ban').length, e = D.modelOf('lgfront').kb.find(e => e.id === 'waother'); ok(bans(e.zh[2]) === 1 && bans(e.en[2]) === 1, 'another washer', 'the sentence about not moving it alone is red in both languages', [bans(e.zh[2]), bans(e.en[2])].join()); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
