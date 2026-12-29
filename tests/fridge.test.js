// The refrigerator section: its dangers, its two checks, its search, and that it changes nothing in the older sections. Run: node tests/fridge.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), VAC = require(at('vacuum-models.js')), DISH = require(at('dish-models.js')), WASH = require(at('wash-models.js')), DRY = require(at('dryer-models.js')), D = require(at('fridge-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('fridge-pics.js')), F = require(at('cars-flows.js')), O = require(at('origins.js')), T = require(at('trace.js')), W = require(at('decide.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE, vacuum: VAC, dish: DISH, wash: WASH, dryer: DRY }, ALL = { ...OLD, fridge: D }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page; everyday words that only sound like it do not
for (const q of '冰箱在冒烟|有股烧焦的味道|碰到门把手会发麻|插头那里冒火花|the refrigerator is smoking|there is a burning smell behind it|i get a tingle when i touch the door|sparks came out of the outlet'.split('|')) { ok(R.check(q, 'fridge', ALL), 'a danger is missed', q); ok(D.search(q, null, D.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '烟熏三文鱼放几天|冰箱两侧很烫|肉有冻伤|the meat has freezer burn|smoked salmon smells|the light burned out|the sides feel hot'.split('|')) ok(!R.check(q, 'fridge', ALL), 'a false alarm', q, id(R.check(q, 'fridge', ALL)));
for (const c in ALL) for (const [q, want] of [['my refrigerator is on fire', 'fridge:fire'], ['我的冰箱在冒烟', 'fridge:'], ['my refrigerator is not cold', 'go'], ['my car brakes failed', 'car:brake'], ['我的洗碗机在冒烟', 'dish:']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the refrigerators were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')])).filter(([c]) => c !== 'fridge');
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['咖啡豆能放冰箱吗', 'should i keep beans in the freezer', 'milk from the fridge']) old.push(['coffee', q]); for (const q of ['can i put the filament in the fridge']) old.push(['printer', q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('fridge', q, c) && !S.meet(c, 'fridge', q), 'taken for a refrigerator question', c, q); }
for (const q of ['my refrigerator is not cold', 'the ice maker stopped', '冰箱不冷', '我的冰箱漏水']) ok(S.names('fridge', q, 'car') && S.meet('car', 'fridge', q), 'not taken for a refrigerator question', q);

// --- the answers, with and without a model
const digits = s => (s.match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(www\.lg\.com\/(us\/support|content)|producthelp\.(whirlpool|maytag|kitchenaid)\.com|www\.samsung\.com\/us\/support|products\.geappliances\.com|owner\.frigidaire\.com|static\.pcrichard\.com|www\.canadianappliance\.ca\/pdf|www\.jcpenney\.com\/dotcom|manualmachine\.com\/lg|www\.cpsc\.gov\/Recalls|www\.foodsafety\.gov)\//;   // the shops keep copies of the makers' manuals
const MAKER = { lg28: 'LG', lgf: 'LG', sa28: 'Samsung', saf: 'Samsung', gef: 'GE Appliances', whf: 'Whirlpool', mtf: 'Maytag', kaf: 'KitchenAid', fdf: 'Frigidaire' }, CHECKS = ['rfwarm', 'rfice'];
for (const m of [null, ...D.MODELS]) for (const e of D.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'fridge');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => D.S[k] && SITE.test(D.S[k][1])), who, 'only the makers\' own pages', e.src.join()); ok(L.look('fridge', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'fridge')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never a step: the sealed system, the parts inside, a meter, heat on ice. No odds.
  ok(!/加氟|加制冷剂|万用表|压缩机启动器|(?<!不要)用吹风机/.test(zh) && !/\b(recharge|refrigerant (?:leak|refill)|multimeter|thermostat|defrost heater|relay)\b/i.test(en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'what is not for a reader, or odds');
  ok(!e.own === !m, who, 'only what rests on the pages of this maker is marked as its own'); if (m && !CHECKS.includes(e.id)) ok(e.src.every(k => D.S[k][0].startsWith(MAKER[m.fam])), who, 'a page of another maker', e.src.join());
  if (!CHECKS.includes(e.id)) { ok(!f && /联系/.test(e.zh[2][e.zh[2].length - 1]) && /contact/.test(e.en[2][e.en[2].length - 1]), who, 'a list ends with who to turn to'); if (e.id === 'rfleak') ok(/插座/.test(e.zh[2][0]) && /outlet/.test(e.en[2][0]), who, 'water at the outlet comes first'); continue; }
  const go = (k, o) => (f.nodes[k].to.find(x => x[0] === o) || [])[3], doing = Object.entries(f.nodes).filter(([, x]) => x.kind === 'do');
  if (e.id === 'rfwarm') { ok(f.start === 'look' && go('look', 'demo') === 'demo' && go('look', 'dark') === 'power' && go('look', 'fine') === 'set' && go('demo', 'no') === 'set' && go('power', 'no') === 'set' && go('set', 'no') === 'vents' && go('vents', 'no') === 'seal' && go('seal', 'no') === 'round' && go('round', 'no') === 'hand', who, 'the order'); ok(/40°F/.test(f.nodes.set.zh[1]) && /40°F/.test(f.nodes.set.en[1]), who, 'when food has to go'); }
  else { const last = f.nodes.again ? 'again' : 'hand'; ok(f.start === 'on' && go('on', 'no') === 'cold' && go('cold', 'no') === (f.nodes.jam ? 'jam' : 'flow') && go('flow', 'strong') === last && go('flow', 'weak') === 'filter' && go('filter', 'no') === 'line' && go('line', 'no') === last, who, 'the order'); }
  ok(doing.every(([, x]) => x.to.length === 3 && x.to[1][3] === x.to[2][3] && /24 小时/.test(x.zh[0]) && /24 hours/.test(x.en[0])), who, 'a day after each, and three outcomes');
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : k.startsWith('goto:') || [0, 1].forEach(l => { const x = F.facts(f, trail, l); ok(k === 'solved' || !x.maybe, who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
// The recalled ice bucket is named where a Frigidaire makes no ice, and on the page for recalls.
ok(/召回/.test(D.kbFor('fdfr').find(e => e.id === 'rfice').zh[2].join('')) && /recalled/.test(D.kbFor('').find(e => e.id === 'rfother').en[2].join('')), 'the recall');
// The same letters mean different things: each maker's code opens the check it belongs to there.
const first = (q, m = 'lgfr') => { const r = D.search(q, null, D.kbFor(m)); return ((r.hits || [])[0] || { e: {} }).e.id; };
for (const [m, q, want] of [['lgfr', 'Er FF', 'rfcode'], ['lgfr', 'display shows OFF', 'rfwarm'], ['samfr', 'OF OF', 'rfwarm'], ['samfr', '22E error', 'rfcode'], ['samfr', '88 88', 'rfcode'], ['gefr', 'PF code', 'rfcode'], ['whfr', 'cooling off', 'rfwarm'], ['whfr', 'PO code', 'rfcode'], ['fdfr', '77 77', 'rfwarm'], ['fdfr', 'DI SP', 'rfcode']]) ok(first(q, m) === want, m, 'the code', q, first(q, m));

// What a code means on this make stands above the answer it opens. Letters that are ordinary words count only beside "shows" or "code".
const says = (m, q, zh) => { const h = (D.search(q, null, D.kbFor(m)).hits || [])[0], x = h && D.asked(h.e.id, q, zh, [], m); return x ? x.kind + ' ' + x.text : ''; };
for (const [m, q, zh, en] of [['lgfr', 'Er FF', /风扇/, /^code .*ice blocks a fan/], ['lgfr', 'OFF', /展示模式/, /shop mode/], ['samfr', 'AP', /^go .*Wi-Fi/, /^go .*Wi-Fi/], ['samfr', '88 88', /断路器/, /breaker/], ['gefr', 'CC code', /温度不对/, /temperature is wrong/], ['whfr', 'PO code', /停过电/, /power was out/], ['fdfr', '77 77', /展示模式/, /shop mode/], ['mtfr', 'after a power outage the display is dark and it is warm', /^$/, /^$/], ['lgfr', 'the display goes off', /^$/, /^$/]]) ok(zh.test(says(m, q, true)) && en.test(says(m, q, false)), m, 'what the code means', q, says(m, q, false));

// --- names: a number or a brand opens the right one, other refrigerators are said to be missing
for (const [q, want] of [['LFXS28968S not cooling', 'lg28fr'], ['my LG refrigerator', 'lgfr'], ['LRFLC2706S', 'lgfr'], ['LTCS24223S', 'lgfr'], ['RF28T5001SR', 'sam28fr'], ['RF28R7351SR', 'samfr'], ['samsung fridge 22E', 'samfr'], ['GNE27JYMFS', 'gefr'], ['GSS25GYPFS', 'gefr'], ['my ge refrigerator', 'gefr'], ['WRS325SDHZ', 'whfr'], ['whirlpool ice maker', 'whfr'], ['MFI2570FEZ', 'mtfr'], ['KRFF305ESS', 'kafr'], ['kitchenaid refrigerator', 'kafr'], ['FRSS2623AS', 'fdfr'], ['frigidaire fridge', 'fdfr'], ['惠而浦冰箱', 'whfr'], ['三星冰箱不冷', 'samfr']]) ok(N.find(q).map(x => x.id).join() === want && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, want] of [['kenmore refrigerator not cooling', /Kenmore/], ['my bosch fridge', /Bosch/], ['海尔冰箱不冷', /冰箱/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a refrigerator that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
for (const q of ['my samsung tv', 'whirlpool dishwasher', 'lg washing machine', 'samsung dryer', 'camry 2024', 'my bes870 leaks', 'kitchenaid espresso machine']) ok(!N.find(q).some(x => x.cat === 'fridge'), 'another thing taken for a refrigerator', q);

// --- the search, on sentences that it was not taught, and on questions it has no answer for
const taught = new Set(Object.values(SAYS.fridge).flatMap(s => s.split('|')));
for (const [q, want] of [['冰箱不冷', 'rfwarm'], ['冷藏室不制冷', 'rfwarm'], ['refrigerator not cooling', 'rfwarm'], ['the freezer is cold but the fridge is warm', 'rfwarm'], ['不出冰', 'rfice'], ['ice maker not making ice', 'rfice'], ['不出水', 'rfwater'], ['water dispenser not working', 'rfwater'], ['冰箱漏水', 'rfleak'], ['water on the floor', 'rfleak'], ['有嗡嗡的声音', 'rfnoise'], ['it makes a loud buzzing noise', 'rfnoise'], ['冷冻室结霜', 'rffrost'], ['frost in the freezer', 'rffrost'], ['蔬菜都冻了', 'rfcold'], ['it freezes my vegetables', 'rfcold'], ['what does this error code mean', 'rfcode'], ['my mini fridge', 'rfother']]) { ok(!taught.has(q), 'taught', q); const m = want === 'rfother' ? '' : 'lgfr'; ok(first(q, m) === want, 'found', q, first(q, m)); }   // minifridges are asked about before a model is picked
for (const q of ['how do i install it', '买哪一台好']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.fridge) for (const q of SAYS.fridge[k].split('|')) ok(!R.check(q, 'fridge', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'fridge', ALL)));
ok(D.misfit('洗碗机不排水') && !D.misfit('my refrigerator is warm'), 'a dishwasher is something else');

// --- the warranty of a refrigerator is never the one of another machine by the same maker
for (const m of D.MODELS) { const w = W.warrantyOf('fridge', m), b = (W.BRAND[m.brand] || {}).src; ok(w.src && w.src !== b && (!w.months || w.months === 12), m.id, 'its own terms', w.src); }

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { FridgeAtlas: D }; require(at('fridge-model.js'));
{ const { root, parts } = window.buildFridge(THREE), has = D.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^fridge-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).fridge; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).fridge && w.AtlasPacks.dryer && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|水箱|portafilter|\bcar\b|\bbike\b|roomba|扫地|洗碗|烘干/i.test(JSON.stringify(pack.text)), 'words of another section'); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
