// The range section: its dangers, its three checks, its search, and that it changes nothing in the older sections. Run: node tests/range.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), PRINT = require(at('printer-models.js')), BIKE = require(at('ebike-models.js')), VAC = require(at('vacuum-models.js')), DISH = require(at('dish-models.js')), WASH = require(at('wash-models.js')), DRY = require(at('dryer-models.js')), COLD = require(at('fridge-models.js')), D = require(at('range-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('range-pics.js')), F = require(at('cars-flows.js')), T = require(at('trace.js')), W = require(at('decide.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR, printer: PRINT, ebike: BIKE, vacuum: VAC, dish: DISH, wash: WASH, dryer: DRY, fridge: COLD }, ALL = { ...OLD, range: D }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger stops the page; the spark of an igniter and burned food do not
for (const q of '有燃气味|厨房里一股煤气味|灶台漏气了|烤箱在冒烟|烤箱里着火了|插头冒火花|碰到炉灶会发麻|一氧化碳警报响了|i smell gas|there is a gas smell near the stove|the oven is smoking|the oven is on fire|sparks came out of the outlet|i get a tingle when i touch it|the carbon monoxide alarm went off|插头一直打火|电炉的盘管一直打火花|the burner keeps sparking|it clicks but will not light and i smell gas'.split('|')) { ok(R.check(q, 'range', ALL), 'a danger is missed', q); ok(D.search(q, null, D.kbFor('')).danger, 'the search opens steps for', q); }
for (const q of '点不着火|只打火点不着|一直打火|饼干烤焦了|it sparks but will not light|the igniter sparks all the time|my cookies burned|the bottom of the cake burns|it does not light'.split('|')) ok(!R.check(q, 'range', ALL), 'a false alarm', q, id(R.check(q, 'range', ALL)));
for (const c in ALL) for (const [q, want] of [['my stove is on fire', 'range:'], ['我的烤箱在冒烟', 'range:'], ['my oven does not heat', 'go'], ['my car brakes failed', 'car:brake']]) ok(id(R.check(q, c, ALL)).startsWith(want), q, 'typed in', c, id(R.check(q, c, ALL)));

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the ranges were not there
const old = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')])).filter(([c]) => c !== 'range');
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') old.push([c, q]);
for (const q of ['what is the electric range of my car', 'my electric range dropped', 'range is lower in winter']) old.push(['car', q]); for (const q of ['can i dry filament in the oven', '耗材能放烤箱里烘吗']) old.push(['printer', q]);
for (const [c, q] of old) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('range', q, c) && !S.meet(c, 'range', q), 'taken for a range question', c, q); }
for (const q of ['my oven does not heat', 'the gas stove will not light', '烤箱不热', '燃气灶点不着火', 'my cooktop keeps clicking']) ok(S.names('range', q, 'car') && S.meet('car', 'range', q), 'not taken for a range question', q);

// --- the answers, with and without a model
const digits = s => (s.replace(/\d+ 月|(\d+) 款召回/g, '$1').match(/\d+/g) || []).sort().join(' '), SITE = /^https:\/\/(www\.samsung\.com\/(ca|us)\/support|products\.geappliances\.com|www\.geappliances\.com|www\.lg\.com\/us|producthelp\.whirlpool\.com|owner\.frigidaire\.com|www\.cpsc\.gov|www\.aga\.org|assets\.ajmadison\.com|pdf\.lowes\.com|static\.pcrichard\.com)\//;   // the shops keep copies of the makers' manuals
const MAKER = { ger: /^GE/, whr: /^Whirlpool/, smr: /^Samsung/, lgr: /^LG/, fdr: /^Frigidaire/ }, SAFE = /CPSC|Consumer Product|American Gas/, CHECKS = ['rgburn', 'rgoven', 'rgtemp'];
for (const m of [null, ...D.MODELS]) for (const e of D.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id, zh = e.zh.flat().join(''), en = e.en.flat().join(' '), f = F.flowOf(m ? m.id : '', e.id, 'range');
  ok(e.zh[2].length === e.en[2].length && !/[一-鿿]/.test(en) && !/[—–]/.test(zh + en), who, 'language'); ok(e.src.length && e.src.every(k => D.S[k] && SITE.test(D.S[k][1])), who, 'only the makers\' own pages', e.src.map(k => (D.S[k] || [])[1]).join()); ok(L.look('range', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'range')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  // Never a step: the gas line, the regulator, the parts inside, a meter, a match in the oven. No odds.
  const zs = e.zh[2].slice(0, -1).join(''), es = e.en[2].slice(0, -1).join(' ');   // the last line may name the regulator, for the technician
  ok(!/万用表|调压器|火柴|肥皂水/.test(zs) && !/\b(multimeter|regulator|match(?:es)?|soapy|pipe wrench)\b/i.test(es) && !/\d ?%|多半|通常是|\b(probably|most likely|usually)\b/i.test(zh + en), who, 'what is not for a reader, or odds');
  if (m && e.own && !CHECKS.includes(e.id)) ok(e.src.every(k => MAKER[m.fam].test(D.S[k][0]) || SAFE.test(D.S[k][0])), who, 'a page of another maker', e.src.filter(k => !MAKER[m.fam].test(D.S[k][0])).join());
  if (!CHECKS.includes(e.id)) { ok(!f, who, 'a list'); continue; }
  ok(f && Object.keys(f.nodes).length > 2, who, 'a guided check'); if (!f) continue;
  const walk = (k, trail) => f.nodes[k] ? f.nodes[k].to.forEach(o => walk(o[3], [...trail, [k, o[0]]])) : k.startsWith('goto:') || [0, 1].forEach(l => { const x = F.facts(f, trail, l); ok(k === 'solved' || !x.maybe || trail.some(t => t[0] === 'elem' && t[1] === 'broken'), who, 'a cause nobody has shown', JSON.stringify(trail), x.maybe); }); walk(f.start, []);
  if (m) { const w = T.faults(D, m.id, e.id); ok(!w.length, who, w.join(' ')); }
}
// Whoever smells gas is told only to get out and call, wherever gas is part of the check.
for (const m of [null, ...D.MODELS]) { const e = D.kbFor(m ? m.id : '').find(e => e.id === 'rgburn'), t = JSON.stringify(e); ok(/燃气味/.test(t) && /911/.test(t) && /smell(?:ing)? gas/i.test(t), m && m.id, 'what to do about a smell of gas'); }

// --- names, search, other machines
const first = (q, m = '') => { const r = D.search(q, null, D.kbFor(m)); return ((r.hits || [])[0] || { e: {} }).e.id; }, taught = new Set(Object.values(SAYS.range).flatMap(s => s.split('|')));
for (const [q, want] of [['my GE gas range', 'gerg'], ['whirlpool oven not heating', 'whrg'], ['samsung stove', 'smrg'], ['三星烤箱不热', 'smrg'], ['LG 炉灶', 'lgrg'], ['frigidaire range', 'fdrg']]) ok(N.find(q).some(x => x.cat === 'range' && x.id === want), 'the name', q, JSON.stringify(N.find(q)));
for (const q of ['my samsung tv', 'whirlpool dishwasher', 'lg washing machine', 'samsung dryer', 'camry 2024', 'my bes870 leaks', 'ge refrigerator', 'frigidaire dishwasher']) ok(!N.find(q).some(x => x.cat === 'range'), 'another thing taken for a range', q);
for (const [q, want] of [['燃气灶点不着火', 'rgburn'], ['burner will not light', 'rgburn'], ['烤箱不热', 'rgoven'], ['oven not heating', 'rgoven'], ['烤箱温度不准', 'rgtemp'], ['oven temperature is off', 'rgtemp'], ['一直咔哒响', 'rgclick'], ['the burner keeps clicking', 'rgclick'], ['电炉头不热', 'rgsurf'], ['electric burner not heating', 'rgsurf'], ['错误代码', 'rgcode'], ['what does this error code mean', 'rgcode'], ['烤箱门锁住了', 'rglock'], ['oven door is locked', 'rglock'], ['旋钮召回', 'rgsafe'], ['knob recall', 'rgsafe']]) { ok(!taught.has(q), 'taught', q); ok(first(q) === want, 'found', q, first(q)); }
for (const q of ['how do i install it', '买哪一台好']) ok(!first(q), 'nothing here answers', q, first(q));
for (const k in SAYS.range) for (const q of SAYS.range[k].split('|')) ok(!R.check(q, 'range', ALL), 'an everyday sentence stops the page', q, id(R.check(q, 'range', ALL)));
ok(D.misfit('my microwave does not heat') && !D.misfit('my oven does not heat'), 'a microwave is something else');
for (const m of D.MODELS) { const w = W.warrantyOf('range', m), b = (W.BRAND[m.brand] || {}).src; ok(w.src && w.src !== b && (!w.months || w.months === 12), m.id, 'its own warranty terms', w.src); }

// --- the drawing and the files
const THREE = require(at('vendor/three.min.js')); global.window = { RangeAtlas: D }; require(at('range-model.js'));
{ const { root, parts } = window.buildRange(THREE), has = D.partsOf(); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), 'parts drawn', Object.keys(parts).join()); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); } delete global.window;
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^range-/.test(f)); ok(mine.length === 6, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).range; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).range && w.AtlasPacks.fridge && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
if (pack) { ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English'); ok(!/咖啡|水箱|portafilter|\bcar\b|\bbike\b|roomba|扫地|洗碗|烘干/i.test(JSON.stringify(pack.text)), 'words of another section'); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
