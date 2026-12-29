// The dryer section: its dangers, its two checks, its search, and that it changes nothing in the older sections. Run: node tests/dryer.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), VAC = require(at('vacuum-models.js')), DISH = require(at('dish-models.js')), WASH = require(at('wash-models.js')), D = require(at('dryer-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('dryer-pics.js')), F = require(at('cars-flows.js')), O = require(at('origins.js')), T = require(at('trace.js')), W = require(at('decide.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE, vacuum: VAC, dish: DISH, wash: WASH }, ALL = { ...OLD, dryer: D }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page, the smell of gas too; everyday words that only sound like it do not
for (const q of '烘干机在冒烟|有股烧焦的味道|碰到外壳会发麻|插头那里冒火花|闻到燃气味|the dryer is smoking|there is a burning smell when it runs|i get a tingle when i touch the dryer|sparks came out of the outlet|i smell gas near the dryer'.split('|')) { ok(R.check(q, 'dryer', ALL), 'a danger is missed', q); ok(D.search(q, null, D.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '衣服拿出来很烫|衣服上全是静电|烘出来有霉味|the clothes come out hot|lots of static on my shirts|steam comes out of the vent outside|my gas dryer does not heat'.split('|')) ok(!R.check(q, 'dryer', ALL), 'a false alarm', q, id(R.check(q, 'dryer', ALL)));
for (const c in ALL) for (const [q, want] of [['my clothes dryer is on fire', 'dryer:fire'], ['我的烘干机在冒烟', 'dryer:'], ['my clothes dryer does not heat', 'go'], ['my car brakes failed', 'car:brake'], ['我的洗碗机在冒烟', 'dish:']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the dryers were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['can i use a hair dryer to defog the lamp', 'can i dry the floor mats in the dryer']) old.push(['car', q]); for (const q of ['滤布能放烘干机吗', 'can the cleaning cloth go in the dryer']) old.push(['coffee', q]); for (const q of ['can i use a filament dryer']) old.push(['printer', q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); if (!/filament|烘干机叠|dryer sits/.test(q)) ok(!S.names('dryer', q, c) && !S.meet(c, 'dryer', q), 'taken for a dryer question', c, q); }
for (const q of ['my dryer does not heat', 'the clothes dryer takes forever', '烘干机不热', '我的烘干机烘不干']) ok(S.names('dryer', q, 'car') && S.meet('car', 'dryer', q), 'not taken for a dryer question', q);

// --- the answers, with and without a model
const digits = s => (s.match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(www\.lg\.com\/(us|ca_en)\/support|producthelp\.(whirlpool|maytag|amana)\.com|www\.whirlpool\.com\/content|www\.samsung\.com\/us\/support|products\.geappliances\.com|owner\.(electrolux|frigidaire)\.com|docs\.alliancelaundry\.com|static\.pcrichard\.com|www\.canadianappliance\.ca\/pdf|assets\.ajmadison\.com|cdn\.shopify\.com\/s\/files\/1\/2660|pdf\.lowes\.com|www\.cpsc\.gov\/Recalls)\//;   // the last shops keep copies of the makers' manuals
const MAKER = { wh: 'Whirlpool', mt: 'Maytag', am: 'Amana', lg3: 'LG', lg: 'LG', sa45: 'Samsung', sa47: 'Samsung', sa: 'Samsung', ge65: 'GE Appliances', gef: 'GE Appliances', ge: 'GE Appliances', el: 'Electrolux', fr: 'Frigidaire', sq: 'Speed Queen' }, CHECKS = ['drheat', 'drslow'];
for (const m of [null, ...D.MODELS]) for (const e of D.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'dryer');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => D.S[k] && SITE.test(D.S[k][1])), who, 'only the makers\' own pages', e.src.join()); ok(L.look('dryer', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'dryer')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never a step: the panels, the parts inside, the burner, a meter. No odds.
  ok(!/(?<!不要)拆机器|(?<!不要)拆开|热敏|万用表|加热丝|\b(thermal fuse|thermostat|multimeter|igniter|element|solenoid)\b/i.test(zh + en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'what is not for a reader, or odds');
  ok(!e.own === !(m && !(m.id === 'eldr' && e.id === 'drsmell')), who, 'only what rests on the pages of this maker is marked as its own');
  if (m && e.own && !CHECKS.includes(e.id)) ok(e.src.every(k => D.S[k][0].startsWith(MAKER[m.fam])), who, 'a page of another maker', e.src.join());
  if (!CHECKS.includes(e.id)) { ok(!f && /联系/.test(e.zh[2][e.zh[2].length - 1]) && /contact/.test(e.en[2][e.en[2].length - 1]), who, 'a list ends with who to turn to'); if (e.id === 'drsmell') ok(/燃气/.test(e.zh[2][0]) && /outside/.test(e.en[2][0]), who, 'gas comes first'); continue; }
  const go = (k, o) => (f.nodes[k].to.find(x => x[0] === o) || [])[3], doing = Object.entries(f.nodes).filter(([, x]) => x.kind === 'do');
  if (e.id === 'drheat') {
    // Electric and gas part ways, and neither gets the other's step.
    ok(f.start === 'cycle' && go('cycle', 'warm') === 'solved' && go('cycle', 'damp') === 'goto:drslow' && go('cycle', 'cold') === 'fuel' && go('fuel', 'elec') === 'breaker' && go('fuel', 'gas') === 'valve' && go('breaker', 'no') === 'flow' && go('valve', 'no') === 'flow' && go('flow', 'no') === 'hand', who, 'the order');
    ok(/^用电的/.test(f.nodes.breaker.zh[0]) && /^Electric/.test(f.nodes.breaker.en[0]) && /^用燃气的/.test(f.nodes.valve.zh[0]) && /^Gas/.test(f.nodes.valve.en[0]) && /不要拆任何燃气零件/.test(f.nodes.valve.zh[1]) && /outside/.test(f.nodes.valve.en[1]), who, 'says for which kind, and what never to touch'); ok(doing.every(([, x]) => x.to.length === 2), who, 'warm or cold');
  } else {
    const last = f.nodes.sensor ? 'sensor' : 'hand'; ok(f.start === 'warm' && go('warm', 'cold') === 'goto:drheat' && go('warm', 'warm') === 'lint' && go('lint', 'no') === 'load' && go('load', 'no') === 'hood' && go('hood', 'strong') === last && go('hood', 'weak') === 'duct' && go('duct', 'no') === last, who, 'the order');
    ok(doing.every(([, x]) => x.to.length === 3 && x.to[1][3] === x.to[2][3] && /再烘一篮/.test(x.zh[0]) && /dry another load/.test(x.en[0])), who, 'another load, and three outcomes'); ok(/^拔掉插头/.test(f.nodes.duct.zh[0]) && /用燃气的，别自己拖动/.test(f.nodes.duct.zh[1]) && /gas dryer yourself/.test(f.nodes.duct.en[1]), who, 'the plug first, and a gas dryer stays put');
  }
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : k.startsWith('goto:') || [0, 1].forEach(l => { const x = F.facts(f, trail, l); ok(k === 'solved' || !x.maybe, who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
// The same letters mean different things: each maker's code opens the check it belongs to there.
const first = (q, m = 'lgdr') => { const r = D.search(q, null, D.kbFor(m)); return ((r.hits || [])[0] || { e: {} }).e.id; };
for (const [m, q, want] of [['lgdr', 'code d80', 'drslow'], ['lgdr', 'nP', 'drheat'], ['lgdr', 'dryer shows tE1', 'drcode'], ['lgdr', 'HS error', 'drshort'], ['samdr', '9C1', 'drheat'], ['samdr', 'tS error', 'drcode'], ['samdr', 'dF', 'drstart'], ['whdr', 'AF code', 'drslow'], ['whdr', 'L2', 'drheat'], ['mtdr', 'F1 E1', 'drcode'], ['eldr', 'EF1', 'drslow'], ['eldr', 'E4 error', 'drshort'], ['gedr', 'check vent light', 'drslow']]) ok(first(q, m) === want, m, 'the code', q, first(q, m));

// What a code means on this make stands above the answer it opens. Letters that are ordinary words count only beside "shows" or "code".
const says = (m, q, zh) => { const h = (D.search(q, null, D.kbFor(m)).hits || [])[0], x = h && D.asked(h.e.id, q, zh, [], m); return x ? x.kind + ' ' + x.text : ''; };
for (const [m, q, zh, en] of [['lgdr', 'd80', /排不出去/, /^code .*cannot get out/], ['lgdr', 'CL', /^go .*童锁/, /^go .*child lock/], ['samdr', 'HE code', /太热/, /too hot/], ['samdr', '3C', /电机/, /motor/], ['whdr', 'dryer shows AF', /排不出去/, /cannot get out/], ['eldr', 'E42', /门没关好/, /door is not shut/], ['sqdr', 'er code', /电机太热/, /motor got too hot/], ['samdr', 'the display shows it takes too long to dry', /^$/, /^$/], ['gedr', 'it says 2 hours left', /^$/, /^$/]]) ok(zh.test(says(m, q, true)) && en.test(says(m, q, false)), m, 'what the code means', q, says(m, q, false));

// --- names: a number or a brand opens the right one, other dryers are said to be missing
for (const [q, want] of [['DLE3400W does not heat', 'lg3400dr'], ['my LG dryer', 'lgdr'], ['DLEX4000W d80', 'lgdr'], ['DVE45T6000W', 'sam45dr'], ['DVG47CG3500W', 'sam47dr'], ['samsung dryer HE', 'samdr'], ['GTD65EBSJWS', 'ge65dr'], ['GFD55ESSNWW', 'gefdr'], ['my ge dryer', 'gedr'], ['WED4815EW', 'whdr'], ['whirlpool gas dryer', 'whdr'], ['MED6230RHW', 'mtdr'], ['maytag dryer', 'mtdr'], ['NED4655EW', 'amdr'], ['ELFE7437AW', 'eldr'], ['frigidaire dryer', 'frdr'], ['speed queen dryer', 'sqdr'], ['speed queen DR5', 'sqdr'], ['惠而浦烘干机', 'whdr'], ['三星烘干机不热', 'samdr']]) ok(N.find(q).map(x => x.id).join() === want && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, want] of [['kenmore dryer not heating', /Kenmore/], ['my miele dryer', /Miele/], ['美的烘干机不热', /烘干机/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a dryer that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
for (const q of ['my samsung tv', 'whirlpool dishwasher', 'lg washing machine', 'dyson hair dryer', 'camry 2024', 'my bes870 leaks']) ok(!N.find(q).some(x => x.cat === 'dryer'), 'another thing taken for a dryer', q);

// --- the search, on sentences that it was not taught, and on questions it has no answer for
const taught = new Set(Object.values(SAYS.dryer).flatMap(s => s.split('|')));
for (const [q, want] of [['转但是不热', 'drheat'], ['烘干机不热', 'drheat'], ['dryer not heating', 'drheat'], ['it spins but there is no heat', 'drheat'], ['烘不干', 'drslow'], ['takes too long to dry', 'drslow'], ['clothes are still damp', 'drslow'], ['it will not start', 'drstart'], ['烘干机不启动', 'drstart'], ['it stops before the clothes are dry', 'drshort'], ['it makes a loud thumping noise', 'drnoise'], ['烘的时候咚咚响', 'drnoise'], ['my clothes smell musty', 'drsmell'], ['what does this error code mean', 'drcode'], ['怎么清排气管', 'drvent'], ['how do i clean the vent duct', 'drvent']]) { ok(!taught.has(q), 'taught', q); ok(first(q) === want, 'found', q, first(q)); }
for (const q of ['how do i install it', '买哪一台好']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.dryer) for (const q of SAYS.dryer[k].split('|')) ok(!R.check(q, 'dryer', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'dryer', ALL)));
ok(D.misfit('my washing machine shakes') && D.misfit('洗碗机不排水') && !D.misfit('my dryer does not heat'), 'a washing machine is something else'); ok(/Dryers/.test((WASH.misfit('my dryer is loud') || [])[3] || ''), 'the washers send a dryer here');

// --- the warranty of a dryer is never the one of the washer by the same maker
for (const m of D.MODELS) { const w = W.warrantyOf('dryer', m), b = (W.BRAND[m.brand] || {}).src; ok(w.src && w.src !== b && (!w.months || w.months === 12), m.id, 'its own terms', w.src); }

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { DryerAtlas: D }; require(at('dryer-model.js'));
{ const { root, parts } = window.buildDryer(THREE), has = D.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^dryer-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).dryer; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).dryer && w.AtlasPacks.wash && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|水箱|portafilter|\bcar\b|\bbike\b|roomba|扫地|洗碗/i.test(JSON.stringify(pack.text)), 'words of another section'); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
