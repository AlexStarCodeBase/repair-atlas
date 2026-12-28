// The robot vacuum section: its dangers, its one check, its search, and that it changes nothing in the older sections. Run: node tests/vacuum.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), V = require(at('vacuum-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('vacuum-pics.js')), F = require(at('cars-flows.js')), O = require(at('origins.js')), T = require(at('trace.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE }, ALL = { ...OLD, vacuum: V }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page; everyday words that only sound like it do not
for (const q of '电池鼓起来了|充电座烫手|机器在冒烟|有股烧焦的味道|充电的时候冒火花|the battery is swollen|the dock is too hot to touch|my roomba is smoking|there is a burning smell when it runs|sparks came out of the base'.split('|')) { ok(R.check(q, 'vacuum', ALL), 'a danger is missed', q); ok(V.search(q, null, V.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '电池没电了|电池死了|地上有烟灰扫不走|烟头吸不起来|the battery is dead|cigarette ash is left on the floor|i want my floors sparkling clean|it will not fire up|it leaves fireplace ash behind'.split('|')) ok(!R.check(q, 'vacuum', ALL), 'a false alarm', q, id(R.check(q, 'vacuum', ALL)));
for (const c in ALL) for (const [q, want] of [['my roomba is on fire', 'vacuum:fire'], ['扫地机器人的电池鼓起来了', 'vacuum:'], ['my roomba leaves crumbs', 'go'], ['my car brakes failed', 'car:brake'], ['my e-bike battery is smoking', 'ebike:fire']]) ok(id(R.check(q, c, ALL)) === want, q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the robot vacuums were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['there is a vacuum leak', 'can i vacuum the coffee grounds out', '用吸尘器吸咖啡渣', 'vacuum hose came off', '电池鼓了']) for (const c in OLD) old.push([c, q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('vacuum', q, c) && !S.meet(c, 'vacuum', q), 'taken for a robot vacuum question', c, q); }

// --- the answer, with and without a model
const digits = s => (s.match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(homesupport\.irobot\.com\/articles\/en_US|support\.roborock\.com|images\.thdstatic\.com\/catalog|pdf\.lowes\.com|(service|support\.(nz|au))\.eufy\.com|cdn\.shopify\.com\/s\/files\/1\/1353\/9755|d2211byn0pk9fi\.cloudfront\.net)\//;
for (const m of [null, ...V.MODELS]) for (const e of V.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'vacuum');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => V.S[k] && SITE.test(V.S[k][1]) && (!m || V.S[k][0].startsWith(m.brand + ':'))), who, 'only pages and manuals of the maker of this robot', e.src.join()); ok(L.look('vacuum', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'vacuum')], who, i, 'a step without a drawing', s); ok(digits(s).replace(/\b(6 )?600\b/g, '') === digits(e.en[2][i]).replace(/\b(6 )?600\b/g, '') || i < 2, who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  if (e.id === 'rvother') { ok(!f && /615/.test(zh) && /不适用/.test(zh) && !/倒空|磕掉|SPOT/.test(zh), who, 'cleans nothing'); continue; }
  ok(!/电芯|电路板|充电板|(?<!不要)打开底盖|\b(circuit board|battery cell|solder)\b/i.test(zh + en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'inner parts or odds'); ok(!e.own === !m, who, 'only a chosen model has steps of its own');
  // The lists end with who to turn to, and nobody wipes the contacts of a base that is still plugged in.
  if (e.id !== 'rvdebris') { const s = e.zh[2]; ok(!f && /联系/.test(s[s.length - 1]) && /contact/.test(e.en[2][s.length - 1]), who, 'ends with who to turn to'); if (/^rv(charge|dock)$/.test(e.id)) ok(s.filter(x => /触点/.test(x) && /擦/.test(x)).every(x => /^先从墙上拔掉充电座/.test(x) || /机器底下的传感器/.test(x)), who, 'the base is unplugged first'); continue; }
  // The other robots: one try, then bin, brush and filter one at a time, each on the same patch. What gets wet is what this maker allows, and it dries for a day.
  if (m && m.id !== 'roomba600') {
    const go = (k, o) => f.nodes[k].to.find(x => x[0] === o)[3], wet = /用清水(反复)?冲|用清水把/.test(f.nodes.filter.zh[0]) || /清水冲/.test(f.nodes.filter.zh[0]), doing = Object.values(f.nodes).filter(x => x.kind === 'do');
    ok(f.start === 'spot' && go('spot', 'left') === 'bin' && go('spot', 'clean') === 'solved' && go('spot', 'error') === 'jam' && go('jam', 'turns') === 'bin2' && go('bin2', 'no') === 'filter2' && go('filter2', 'no') === 'hand' && ['brush', 'filter'].every(k => go(k, 'no') === 'hand' || f.nodes[go(k, 'no')]), who, 'the order');
    ok(doing.length === 6 && doing.every(x => /^让它停下/.test(x.zh[0]) && /在同一处扫一次/.test(x.zh[0]) && /^Stop it/.test(x.en[0]) && /same patch again/.test(x.en[0]) && x.to.length === 3 && x.to[0][3] === 'solved'), who, 'stop first, then the same patch');
    ok(wet ? /24 小时/.test(f.nodes.filter.zh[0]) && /24 hours/.test(f.nodes.filter.en[0]) : /不要(水洗|让机器里的滤网沾水)/.test(f.nodes.filter.zh[1]) && /Do not/.test(f.nodes.filter.en[1]), who, 'a filter is dried for a day or kept dry'); ok(wet === ['rk5', 'rk7', 'rk8', 'sha', 'eu5'].includes(m.fam), who, 'which filters may be rinsed');
    const w = T.faults(V, m.id, e.id); ok(!w.length, who, w.join(' ')); continue;
  }
  // Said by iRobot: bin and filter stay dry, and it never runs without the bearings. Never a step: battery, base, bottom cover. No odds.
  ok(/不要水洗尘盒/.test(zh) && /不要水洗滤网/.test(zh) && /Do not wash the bin/.test(en) && /Do not wash the filter/.test(en) && /不要在少了轴套时开机/.test(zh) && /Do not run it without the bearings/.test(en), who, 'what the maker forbids');
  ok(!/电芯|电路板|充电板|(?<!不要)打开底盖|\b(circuit board|battery cell|solder)\b/i.test(zh + en) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'inner parts or odds');
  ok(!e.own === !m, who, 'only a chosen model has steps of its own');
  // The way through: which robot, a first try on the patch, then bin, filter and brushes one at a time, each with the same patch again.
  const go = (k, o) => f.nodes[k].to.find(x => x[0] === o)[3], doing = Object.entries(f.nodes).filter(([, x]) => x.kind === 'do'); ok(f.start === 'kind' && go('kind', 'yes') === 'spot' && go('kind', 'no') === 'goto:rvother' && go('spot', 'left') === 'bin' && go('spot', 'clean') === 'solved' && go('spot', 'error') === 'jam' && go('jam', 'turns') === 'bin2' && go('bin2', 'no') === 'filter2' && go('filter2', 'no') === 'hand' && go('jam', 'no') === 'hand' && go('bin', 'no') === 'filter' && go('filter', 'no') === 'brush' && go('brush', 'no') === 'hand', who, 'the order');
  ok(doing.length === 6 && doing.every(([, x]) => /停/.test(x.zh[0].split('，')[0]) && /同一处按 SPOT/.test(x.zh[0]) && /stop/i.test(x.en[0].split('.')[0]) && /SPOT on the same patch/.test(x.en[0]) && x.to.length === 3 && x.to[0][3] === 'solved'), who, 'stop first, then the same patch, and three outcomes');
  // Every way to the end leaves a record that names no cause unless the patch came out clean or the reader saw the brushes stand still.
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : [0, 1].forEach(l => { const x = F.facts(f, trail, l), clean = k === 'solved', told = trail.some(([a, b]) => a === 'spot' && b === 'error'); ok(clean || told || !x.maybe, who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(V, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
ok(O.kind(V.S.rvbin, 'rvbin', V.modelOf('roomba600')) === 'own' && O.kind(V.S.rvbrush, 'rvbrush', V.modelOf('roomba600')) === 'own', 'its pages are its own'); ok(V.MODELS.length === 11 && O.kind(V.S.rkq5, 'rkq5', V.modelOf('roborockq5')) === 'own' && O.kind(V.S.shiq, 'shiq', V.modelOf('sharkiq')) === 'copy' && !V.modelOf('eufy11s').kb.some(e => e.id === 'rvwifi'), 'whose pages they are, and no Wi-Fi steps for a robot without it');

// --- names: the ordinary 600 numbers open it, others are said to be missing
for (const q of ['my roomba 690 leaves crumbs', 'Roomba 675 not picking up', 'irobot roomba 614', 'Roomba 600 series', 'Roomba® 650']) ok(N.find(q).map(x => x.id).join() === 'roomba600' && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const [q, want] of [['roomba plus 615 leaves crumbs', /Plus/], ['Roomba Plus 675 Combo', /Plus/], ['roomba s9+ leaves debris', /Roomba/], ['roomba combo j7', /Roomba/], ['roomba 960', /Roomba/], ['roborock s7 maxv leaves dirt', /Roborock/], ['roborock q revo', /Roborock/], ['shark matrix robot', /Shark/], ['shark av2501ae', /Shark/], ['eufy 11s max', /eufy/], ['robovac g30', /eufy/], ['科沃斯扫不干净', /Ecovacs/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a robot that is not covered', q, N.missing(q), JSON.stringify(N.find(q)));
for (const [q, want] of [['roomba j7+ leaves debris', 'roombaj'], ['Roomba i3 EVO', 'roombai'], ['roborock q5+ will not charge', 'roborockq5'], ['my roborock s7', 'roborocks7'], ['roborock s8 lost', 'roborocks8'], ['shark rv1001ae', 'sharkiq'], ['Shark AI robot vacuum', 'sharkai'], ['eufy 11s', 'eufy11s'], ['robovac 30c', 'eufy30c'], ['eufy RoboVac 15C MAX', 'eufy15cmax'], ['audi q5 noise', 'q5']]) ok(N.find(q).map(x => x.id).join() === want && !N.missing(q), 'the name', q, JSON.stringify(N.find(q)), N.missing(q));
for (const q of ['my bes870 leaks', 'camry 2024', 'f-150 max tow']) ok(!N.missing(q) || !/Roomba/.test(N.missing(q)), 'another thing taken for a robot', q);

// --- the search, on sentences that it was not taught, and on questions it has no answer for
const taught = new Set(Object.values(SAYS.vacuum).flatMap(s => s.split('|'))), first = q => { const r = V.search(q, null, V.kbFor('roomba600')); return ((r.hits || [])[0] || { e: {} }).e.id; };
for (const q of ['扫完仍有碎屑', '扫地机扫完还是很脏', '吸不起来东西', 'debris left after cleaning', 'my roomba is not picking up dirt', 'it leaves crumbs behind', 'poor suction']) { ok(!taught.has(q), 'taught', q); ok(first(q) === 'rvdebris', 'found', q, first(q)); }
for (const [q, id] of [['error 2', 'rvjam'], ['Error 18', 'rvdock'], ['it will not charge', 'rvcharge'], ['充不进去电', 'rvcharge'], ['连不上无线网', 'rvwifi'], ['cannot find the dock', 'rvdock'], ['它找不到充电座了', 'rvdock'], ['the side brush is stuck', 'rvjam'], ['轮子卡住了', 'rvjam'], ['a red light and an error number', 'rvcode']]) { ok(!taught.has(q), 'taught', q); ok(first(q) === id, 'found', q, first(q)); }
for (const q of ['which one should i buy', '哪个牌子安静']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.vacuum) for (const q of SAYS.vacuum[k].split('|')) ok(!R.check(q, 'vacuum', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'vacuum', ALL)));

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { VacuumAtlas: V }; require(at('vacuum-model.js'));
{ const { root, parts } = window.buildVacuum(THREE), has = V.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^vacuum-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).vacuum; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).vacuum && w.AtlasPacks.ebike && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|蒸汽|水箱|steam|portafilter|\bcar\b|\bbike\b/i.test(JSON.stringify(pack.text)), 'words of another section'); }
// The number alone is enough once the model is chosen, and each opens the check for what the maker says it means.
for (const [m, q, id] of [['roomba600', 'Error 18', 'rvdock'], ['roomba600', '错误 18', 'rvdock'], ['roomba600', '18', 'rvdock'], ['roborockq5', '13', 'rvcharge'], ['roborocks7', 'error 22', 'rvdock'], ['roborocks7', 'Error 1', 'rvcode'], ['roborocks7', 'Error 2', 'rvjam']]) { const h = V.search(q, null, V.kbFor(m)).hits[0]; ok(h && h.e.id === id && (V.asked(h.e.id, q, false, [], m) || {}).text, 'a code', m, q, h && h.e.id); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
