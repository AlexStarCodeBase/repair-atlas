// The dishwasher section: its dangers, its one check, its search, and that it changes nothing in the older sections. Run: node tests/dish.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), VAC = require(at('vacuum-models.js')), D = require(at('dish-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('dish-pics.js')), F = require(at('cars-flows.js')), O = require(at('origins.js')), T = require(at('trace.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE, vacuum: VAC }, ALL = { ...OLD, dish: D }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page; everyday words that only sound like it do not
for (const q of '洗碗机在冒烟|有股烧焦的塑料味|碰到门手会发麻|按键那里冒火花|the dishwasher is smoking|there is a burning smell when it runs|i get a tingle when i touch the door|sparks came out of the panel'.split('|')) { ok(R.check(q, 'dish', ALL), 'a danger is missed', q); ok(D.search(q, null, D.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '烧焦的锅洗不干净|里面有个杯子碎了|开门有蒸汽冒出来|水是烫的|burnt-on food does not come off|a glass broke inside and now it will not drain|steam comes out when i open the door|the water at the bottom is hot|broken glass in the filter'.split('|')) ok(!R.check(q, 'dish', ALL), 'a false alarm', q, id(R.check(q, 'dish', ALL)));
for (const c in ALL) for (const [q, want] of [['my dishwasher is on fire', 'dish:fire'], ['我的洗碗机在冒烟', 'dish:'], ['my dishwasher does not drain', 'go'], ['my car brakes failed', 'car:brake'], ['my e-bike battery is smoking', 'ebike:fire']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the dishwashers were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['can the portafilter go in the dishwasher', '手柄能放洗碗机吗', 'is the drip tray dishwasher safe', 'water at the bottom of the tank', '底部漏水']) old.push(['coffee', q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('dish', q, c) && !S.meet(c, 'dish', q), 'taken for a dishwasher question', c, q); }
for (const q of ['my dishwasher has water in the bottom', 'standing water in the dishwasher', '洗碗机洗完底部有水', '洗碗机不排水']) ok(S.names('dish', q, 'coffee') && S.meet('coffee', 'dish', q), 'not taken for a dishwasher question', q);

// --- the answers, with and without a model
const digits = s => (s.match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(media3\.bosch-home\.com|media3\.bsh-group\.com|(www\.)?bosch-home\.com\/us|www\.bosch-home\.co\.uk|products\.geappliances\.com|producthelp\.(whirlpool|kitchenaid)\.com|www\.whirlpool\.com\/content|www\.samsung\.com\/us\/support|www\.lg\.com\/(us|ca_en)\/support)\//, MAKER = { wh: 'Whirlpool', ka: 'KitchenAid', ge: 'GE Appliances', sa: 'Samsung', lg: 'LG' };
for (const m of [null, ...D.MODELS]) for (const e of D.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'dish');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => D.S[k] && SITE.test(D.S[k][1])), who, 'only the makers\' own pages', e.src.join()); ok(L.look('dish', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'dish')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]) || i < 1, who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never a step: the bottom panel, the wiring, drain cleaner. No odds.
  ok(!/(?<!不要)拆底部|电路板|接线|\b(circuit board|wiring|solder)\b/i.test(zh + en) && !/(?<!不要往洗碗机里)倒管道疏通剂|(?<!do not )pour drain cleaner/i.test(zh + en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'what is not for a reader, or odds');
  ok(!e.own === !(m && e.id !== 'dwother' && !(e.id === 'dwnormal' && m.brand === 'Bosch')), who, 'only what rests on the pages of this maker is marked as its own');
  // Steps for one maker rest on that maker's pages. Only the dark display of an LG borrows one, and says so.
  if (m && MAKER[m.fam]) ok(e.src.every(k => D.S[k][0].startsWith(MAKER[m.fam]) || m.fam === 'lg' && k === 'dwgpower' && /LG 的页面没有写/.test(zh)), who, 'a page of another maker', e.src.join());
  if (e.id === 'dwother') { ok(!f && /只适用于/.test(zh) && !/逆时针|撬开/.test(zh), who, 'takes nothing apart'); continue; } if (e.id === 'dwnormal') { ok(!f && /正常/.test(zh), who, 'repairs nothing'); continue; }
  if (e.id !== 'dwwater') { ok(!f && /联系/.test(e.zh[2][e.zh[2].length - 1]) && /contact/.test(e.en[2][e.en[2].length - 1]), who, 'a list ends with who to turn to'); if (e.id === 'dwleak') ok(e.zh[2].slice(0, 2).some(s => /断路器.*进水阀/.test(s)), who, 'power and water off first'); continue; }
  // The way through: which dishwasher, how much water, one drain by itself, then filter, pump and hose, each with the shortest cycle again.
  const go = (k, o) => f.nodes[k].to.find(x => x[0] === o)[3], doing = Object.entries(f.nodes).filter(([, x]) => x.kind === 'do');
  const steps = doing.every(([k, x]) => x.to.length === 3 && x.to[0][3] === 'solved' && x.to[1][3] === x.to[2][3] && (k === 'reset' || /再跑一次最短的程序/.test(x.zh[0]) && /run the shortest cycle again/.test(x.en[0]))), plug = Object.values(f.nodes).map(x => x.zh.join('') + x.en.join(' ')).join('');
  ok(steps, who, 'the shortest cycle again, and three outcomes'); ok(/塞子/.test(plug) && /plug/.test(plug), who, 'the plug of a new disposal');
  if (m && m.brand !== 'Bosch') { ok(f.nodes.strainer && f.nodes.hose && !f.nodes.pump && !/撬开/.test(zh), who, 'the filter and the hose, and nothing under the filter taken out'); const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); continue; }
  if (m && m.id !== 'bosch300') { ok(f.start === 'much' && go('much', 'lots') === 'reset' && go('reset', 'no') === 'strainer' && go('strainer', 'no') === 'pump' && go('pump', 'no') === 'hose' && go('hose', 'no') === 'hand' && !/33|43/.test(f.nodes.hose.zh[1]) === (m.id !== 'bosch100'), who, 'the order'); const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); continue; }
  ok(f.start === 'kind' && go('kind', 'yes') === 'much' && go('kind', 'no') === 'goto:dwother' && go('kind', 'unsure') === 'goto:dwother' && go('much', 'lots') === 'reset' && go('much', 'little') === 'goto:dwnormal' && go('much', 'code') === 'hose2' && go('reset', 'no') === 'strainer' && go('strainer', 'no') === 'pump' && go('pump', 'no') === 'hose' && go('hose', 'no') === 'hand' && go('hose2', 'no') === 'strainer2' && go('strainer2', 'no') === 'pump2' && go('pump2', 'no') === 'hand', who, 'the order');
  ok(doing.length === 7, who, 'seven steps');
  // A hand goes near the impeller only with the power off, and the glass that may lie there is named.
  for (const k of ['pump', 'pump2']) { const x = f.nodes[k]; ok(/^先断电，关掉它的断路器/.test(x.zh[0]) && /^Switch off its circuit breaker first/.test(x.en[0]) && /碎玻璃.*手套/.test(x.zh[1]) && /broken glass.*gloves/.test(x.en[1]), who, k, 'power off first, and gloves'); }
  ok(/开门要慢/.test(f.nodes.reset.zh[1]) && /^等它凉了/.test(f.nodes.strainer.zh[0]) && /^Let it cool/.test(f.nodes.strainer.en[0]), who, 'hot water and steam');
  // Every way to the end leaves a record that names no cause unless the water went away or the display named it.
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : k.startsWith('goto:') || [0, 1].forEach(l => { const x = F.facts(f, trail, l), told = trail.some(([a, b]) => a === 'much' && b === 'code'); ok(k === 'solved' || told || !x.maybe, who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
ok(O.kind(D.S.dwman, 'dwman', D.modelOf('bosch300')) === 'own' && O.kind(D.S.dwge, 'dwge', D.modelOf('bosch300')) !== 'own', 'its manual is its own, another maker\'s page is not');

for (const [id, k] of [['whirldw', 'dwwhirl'], ['kadw', 'dwkclean'], ['gedw', 'dwgcodes'], ['samsungdw', 'dwscodes'], ['lgdw', 'dwldry'], ['bosch800', 'dw8man']]) ok(O.kind(D.S[k], k, D.modelOf(id)) === 'own' && O.kind(D.S.dwuk, 'dwuk', D.modelOf(id)) !== 'own', id, 'its own pages are its own');

// --- names: a number or a brand opens the right one, other dishwashers are said to be missing
for (const q of ['my SHE53B75UC does not drain', 'bosch SHE53C85N/01', 'sgx53b55uc', 'Bosch 300 series dishwasher', '博世300系列洗碗机']) ok(N.find(q).map(x => x.id).join() === 'bosch300' && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, id] of [['SHX78CM5N standing water', 'bosch800'], ['bosch 800 series dishwasher', 'bosch800'], ['SHP65CM5N', 'bosch500'], ['SHX5AEM5N leaks', 'bosch100'], ['whirlpool dishwasher not draining', 'whirldw'], ['WDT750SAKZ will not start', 'whirldw'], ['KDTM404KPS', 'kadw'], ['my GE dishwasher has water in it', 'gedw'], ['ge profile dishwasher', 'gedw'], ['GDT665SSNSS', 'gedw'], ['samsung dishwasher', 'samsungdw'], ['DW80R5060US says 5C', 'samsungdw'], ['三星洗碗机漏水', 'samsungdw'], ['LDFN4542S', 'lgdw'], ['lg dishwasher OE', 'lgdw'], ['惠而浦洗碗机', 'whirldw']]) ok(N.find(q).map(x => x.id).join() === id && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, want] of [['SHEM63W55N will not drain', /Bosch/], ['maytag dishwasher not draining', /Maytag/], ['美的洗碗机不排水', /洗碗机/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a dishwasher that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
for (const q of ['my bes870 leaks', 'camry 2024', 'chrysler 300 battery', 'bosch battery for my car', 'kitchenaid espresso machine', 'my samsung tv', 'sgs 300']) ok(!/Bosch|Samsung|GE$|KitchenAid/.test(N.missing(q) || '') && !N.find(q).some(x => x.cat === 'dish'), 'another thing taken for a dishwasher', q, N.missing(q));

// --- the search, on sentences that it was not taught, and on questions it has no answer for
const taught = new Set(Object.values(SAYS.dish).flatMap(s => s.split('|'))), first = q => { const r = D.search(q, null, D.kbFor('bosch300')); return ((r.hits || [])[0] || { e: {} }).e.id; };
for (const q of ['洗完底部有水', '洗碗机不排水', '底下积水', '水排不出去', 'water left at the bottom', 'dishwasher not draining', 'my dishwasher won\'t drain', 'standing water after the cycle', 'E:61-03', 'the tub is full of water']) { ok(!taught.has(q), 'taught', q); ok(first(q) === 'dwwater', 'found', q, first(q)); }
for (const [q, want] of [['底部有一点点水正常吗', 'dwnormal'], ['is it normal to have a little water in the bottom', 'dwnormal'], ['drain cleaner in the dishwasher', 'dwother']]) ok(first(q) === want, 'found', q, first(q));
for (const [q, want] of [['碗洗不干净', 'dwclean'], ['glasses come out cloudy', 'dwclean'], ['碗烘不干', 'dwdry'], ['dishes are not drying', 'dwdry'], ['洗碗机漏水', 'dwleak'], ['water on the floor under the dishwasher', 'dwleak'], ['it will not start', 'dwstart'], ['洗碗机不启动', 'dwstart'], ['屏幕上有错误代码', 'dwcode'], ['what does this error code mean', 'dwcode']]) { ok(!taught.has(q), 'taught', q); ok(first(q) === want, 'found', q, first(q)); }
for (const q of ['how do i install it', '买哪一台好']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.dish) for (const q of SAYS.dish[k].split('|')) ok(!R.check(q, 'dish', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'dish', ALL)));
ok(D.misfit('my washing machine shakes') && !D.misfit('my dishwasher does not drain'), 'a washing machine is something else');

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { DishAtlas: D }; require(at('dish-model.js'));
{ const { root, parts } = window.buildDish(THREE), has = D.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^dish-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).dish; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).dish && w.AtlasPacks.vacuum && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|水箱|portafilter|\bcar\b|\bbike\b|roomba|扫地/i.test(JSON.stringify(pack.text)), 'words of another section'); }
// A number or code opens its answer, and the line above it says what it means on this model. What is no fault is not called one.
const says = (T, m, q, zh) => { const h = T.search(q, null, T.kbFor(m)).hits[0], x = h && T.asked(h.e.id, q, zh, [], m); return [h && h.e.id, x ? x.text : '']; };
for (const [m, q, id, zh, en] of [['lgdw', 'Cd', 'dwcode', /不是故障/, /not a (fault|problem)|no fault|not an error/i], ['lgdw', 'CL', 'dwcode', /不是坏了|不是故障/, /not (broken|a fault)/i], ['bosch300', 'E24', 'dwwater', /./, /./], ['bosch300', '61-03', 'dwwater', /./, /./]]) { const a = says(D, m, q, true), b = says(D, m, q, false); ok(a[0] === id && zh.test(a[1]) && en.test(b[1]), 'a code', m, q, a.join(' '), b[1]); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
