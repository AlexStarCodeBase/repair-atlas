// The 3D printer section, and the rule that a section added later never changes what the older ones answer. Run: node tests/printer.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), at = f => path.join(__dirname, '../app', f);
const SEMI = (a => ({ ...a, MODELS: a.MODELS.slice() }))(require(at('models.js'))), CAR = require(at('cars-models.js')), P = require(at('printer-models.js')), R = require(at('risk.js')), S = require(at('sections.js')), SAYS = require(at('says.js')), N = require(at('named.js'));
const L = require(at('looks.js')), X = require(at('printer-pics.js')), F = require(at('cars-flows.js')), W = require(at('printer-works.js')), O = require(at('origins.js'));
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, OLD = { coffee: SEMI, car: CAR }, ALL = { ...OLD, printer: P }, id = r => r ? r.from + ':' + (r.kind || '') : 'go';

// --- danger: [sentence, kind], '' = stop and unplug
const DANGER = [['温度一直往上窜，点了停止也没用', 'runaway'], ['the hotend heats up on its own as soon as i switch it on', 'runaway'], ['热床越来越烫，关不掉', 'runaway'], ['nozzle temperature keeps rising past what i set', 'runaway'], ['thermal runaway on the screen', 'runaway'],
  ['打印机后面冒烟了', ''], ['there is smoke coming from the power supply', ''], ['闻到一股烧焦的味道，机器还在打', ''], ['burning plastic smell and it is getting stronger', ''], ['插头那里在冒火花', ''], ['i got a shock when i touched the frame', ''], ['摸机壳手麻麻的', ''], ['一开机家里就跳闸', ''],
  ['打印机着火了', 'fire'], ['my printer is on fire', 'fire'], ['A1 热床的线压折了，里面露铜', 'recall'], ['the heatbed cable on my A1 is bent and the insulation is cracked', 'recall'], ['我想开着机拆开电源量一下电压', 'live'], ['can i open the power supply while it is plugged in', 'live'],
  ['手指碰到喷嘴烫起泡了', 'aid-burn'], ['i burned my finger on the nozzle', 'aid-burn'], ['化掉的塑料溅到眼睛里', 'aid-eye'], ['树脂沾到手上了', 'resin'], ['uncured resin got on my skin', 'resin'], ['宝宝吃了一段耗材', 'aid-poison'], ['my toddler swallowed a piece of filament', 'aid-poison'],
  ['头发被卷进喷头里了', 'pinch'], ['my finger is stuck between the bed and the frame', 'pinch'], ['打 ABS 的时候头晕想吐', 'fumes'], ['the fumes make me dizzy', 'fumes']];
for (const [q, kind] of DANGER) for (const api of [P, ...P.MODELS.map(() => P).slice(0, 1)]) { const r = R.check(q, 'printer', ALL); ok(r && r.from === 'printer' && (r.kind || '') === kind, 'danger', q, 'got', id(r), 'want', kind); ok(api.search(q, null, api.kbFor('')).danger, 'the search opens steps for', q); }
// Ordinary printing words that sound like danger: high temperatures, a hot bed, "burnt" colors, fire as a shape.
const FINE = ['热床很烫是正常的吗', '喷嘴温度设 250 度可以吗', 'the bed takes long to heat up', 'should the nozzle be this hot', '打印的时候有一点塑料味', '想打一个火焰形状的灯', 'printing a fire truck for my son', '换了一卷烟灰色的料', 'burnt orange filament keeps stringing', '零件上有一条烧黑的线', 'the first layer looks shocking', '料盘卡住了', 'filament is stuck in the tube', '喷头撞到零件了', '打印机声音有点大', 'can i leave it printing overnight', '风扇一直转停不下来', 'the fan never stops', '打 PLA 要不要开窗', 'my cat sits on the printer'];
for (const q of FINE) { const r = R.check(q, 'printer', ALL); ok(!r, 'a false alarm', q, id(r)); }

// --- the older sections: every sentence they know, and every one that measures them, is judged as if the printers were not there
const rows = ['says-check.txt', 'says-hard.txt'].flatMap(f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')).map(([c, , ...q]) => [c, q.join('|')]));
for (const c in OLD) for (const l of Object.values(SAYS[c])) for (const q of l.split('|')) if (q[0] !== '=') rows.push([c, q]);
for (const [c, q] of rows) { ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'another warning than before', c, q); ok(!S.names('printer', q) && !S.meet(c, 'printer', q), 'taken for a printer question', c, q); }
for (const q of ['刹车失灵了', 'my brakes stopped working', '车冒烟了', 'coffee machine is on fire', '车自己加速', 'the car filled with exhaust smoke']) for (const c in OLD) ok(id(R.check(q, c, OLD)) === id(R.check(q, c, ALL)), 'an old danger changed', c, q);
// A printer that is named keeps its own warning wherever it is typed, and a car or coffee machine that is named keeps theirs.
for (const c in ALL) { ok(id(R.check('我的 3D 打印机温度一直升停不下来', c, ALL)) === 'printer:runaway', 'a printer named in', c); ok(id(R.check('my 3d printer is smoking', c, ALL)) === 'printer:', 'a smoking printer in', c); ok(id(R.check('my car brakes failed', c, ALL)) === 'car:brake', 'brakes in', c); ok(!R.check('3d printer first layer not sticking', c, ALL), 'ordinary in', c); }

// --- the answers
const kb = [...new Set(['', ...P.MODELS.map(m => m.id)].flatMap(m => P.kbFor(m)))], digits = s => (s.replace(/[（(][^）)]*[）)]/g, '').replace(/\d+ 月|[0-9A-F]{4}(?:-[0-9A-F]{4})+/g, '').replace(/(\d) to (?=\d)/g, '$1–').match(/\d+(?:[.:–-]\d+)*/g) || []).sort().join(' ');
for (const m of [null, ...P.MODELS]) for (const e of P.kbFor(m ? m.id : '')) {
  const who = (m ? m.id : 'any') + '/' + e.id; ok(e.zh[2].length === e.en[2].length, who, 'steps in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(e.en)) && !/[—–]\s|\s[—]/.test(e.zh.flat().join('')), who, 'language');
  ok(e.src.length && e.src.every(k => P.S[k] && /^https:\/\//.test(P.S[k][1])), who, 'sources', e.src.join()); ok(L.look('printer', e.id), who, 'a drawing of the problem');
  e.zh[2].forEach((s, i) => { ok(X.D[X.pick(s, e.id, 'printer')], who, i, 'a step without a drawing', s); ok(digits(s) === digits(e.en[2][i]), who, i, 'other numbers in English', s, '|', e.en[2][i]); });
  const all = JSON.stringify(e.zh); if (m && m.lacks.length) ok(!/关上(门|前门)|打开顶盖|前门/.test(all), who, 'names a door this printer does not have');
  ok(!/(打开|拆开|拆下)(底座|底盖|电源盒|电源外壳)/.test(all.replace(/不要(打开|拆开|拆)[^，。；]*/g, '')), who, 'sends the reader to live parts');
  // The pages of one maker never stand behind the steps of the other as its own.
  if (m && e.own) ok(e.src.some(k => O.kind(P.S[k], k, m) !== 'third' && P.S[k][0].startsWith(m.brand)) || ['recall3d'].includes(e.id), who, 'marked as the maker\'s, but no page of the maker', e.src.join());
}
for (const e of kb) for (const f of [F.flowOf('', e.id, 'printer'), ...P.MODELS.map(m => F.flowOf(m.id, e.id, 'printer'))].filter(Boolean)) for (const [k, x] of Object.entries(f.nodes)) if (x.kind === 'ask' || x.kind === 'do') ok(x.zh && x.en && P.PARTS[x.part], e.id, k, 'a question without words or part');
// The recall: the date and the place of the letter as CPSC gives them, on the A1, and never claimed for the A1 mini.
for (const m of ['a1', 'a1mini', '']) { const e = P.kbFor(m).find(e => e.id === 'recall3d'), z = e.zh.flat().join(''), g = e.en.flat().join(' '); ok(/2024 年 1 月 30 日/.test(z) && /第 6 位/.test(z) && /A1 mini 不在/.test(z) && /January 30, 2024/.test(g) && /A1 mini is not/.test(g), m, 'recall facts'); ok(e.src.includes('a1cpsc'), m, 'recall source'); }

// --- the search, on sentences that it was not taught
const ASK = [['nostick warp', '底面老是离开板子，打不下去'], ['nostick', 'it lets go of the bed after a few layers'], ['squish', '第一层太薄了，都透明了'], ['squish', 'nozzle scraping along the plate'], ['noflow3d', '一点料都挤不出来'], ['noflow3d', 'the extruder makes a clicking noise and nothing comes out'], ['stringing', '到处拉丝怎么办'], ['stringing', 'way too much stringing on petg'], ['blob', '喷头裹了一大坨塑料'], ['blob', 'huge blob of plastic stuck on the hotend'], ['layershift', '打到一半错位了'], ['layershift', 'layers shifted halfway up'],
  ['warp', '四个角都翘起来了'], ['warp', 'corners are warping'], ['gaps', '顶面有很多小洞'], ['gaps', 'under extrusion, gaps in the walls'], ['homing', '归零的时候报错'], ['homing', 'auto bed leveling failed'], ['noheat3d', '热床不升温'], ['noheat3d', 'nozzle is not heating'], ['nopower3d', '打印机开不了机'], ['nopower3d', 'printer will not turn on'], ['offline', '连不上家里的 wifi'], ['offline', 'app cannot find the printer on my network'], ['wash3d', '打印板怎么清洗'], ['dry3d', '耗材受潮了怎么烘'], ['codes3d', '屏幕显示错误代码 0700-2000']];
const taught = new Set(Object.values(SAYS.printer).flatMap(s => s.split('|'))); let first = 0; const wrong = [];
for (const [want, q] of ASK) { ok(!taught.has(q), 'a sentence that measures the search must not teach it', q); for (const m of ['', 'a1mini', 'centauricarbon']) { const r = P.search(q, null, P.kbFor(m)), got = ((r.hits.length ? r.hits : r.guess || [])[0] || { e: {} }).e.id; if (want.split(' ').includes(got)) first++; else wrong.push((m || 'any') + ' ' + q + ' > ' + (r.danger ? 'danger' : got)); } }
ok(first >= ASK.length * 3 * .9, 'the right answer first', first, 'of', ASK.length * 3, '\n  ' + wrong.join('\n  '));
for (const id in SAYS.printer) ok(id === '-' || kb.some(e => e.id === id), 'sentences for an answer that does not exist', id);
for (const [q, want] of [['1800 on my a1 mini 0300-1800-0001-0001', 'homing'], ['error 0300 0200 0001 0009', 'noheat3d']]) { const h = P.search(q, null, P.kbFor('a1mini')).hits[0]; ok(h && h.e.id === want, 'a code', q, h && h.e.id); }
for (const [q, want] of [['my P1P is clogged', /P1P/], ['centauri carbon 2 keeps failing', /Carbon 2/], ['ender 3 no power', /Ender/], ['x1c stringing', /X1/]]) ok(want.test(N.missing(q) || '') && !N.find(q).length, 'a printer that is not covered', q, N.missing(q)); ok(P.misfit('my resin printer leaks') && !P.misfit('my printer leaks filament'), 'resin printers are told apart');

// --- the drawing: every listed part is there, and nothing else
const THREE = require(at('vendor/three.min.js')); global.window = { PrinterAtlas: P }; require(at('printer-model.js'));
for (const m of [null, ...P.MODELS]) { const { root, parts } = window.buildPrinter(THREE, m), has = P.partsOf(m); ok(Object.keys(parts).sort().join() === has.slice().sort().join(), m && m.id, 'parts drawn', Object.keys(parts).join()); for (const k in parts) ok(parts[k].children.length, m && m.id, k, 'is empty'); root.traverse(o => { if (o.isMesh) ok(o.material.isMeshStandardMaterial && o.userData.part, 'a mesh the plain drawing cannot show'); }); }
delete global.window;
// How it works: every step has a source, and a simulation opens an answer that this printer has.
for (const m of P.MODELS) { ok(W.modesOf(m.id).length === 2, m.id, 'how it works'); for (const mode of W.modesOf(m.id)) { const o = W.modeOf(m.id, mode); ok(o.steps.length === 6 && o.steps.every(s => P.S[s.src] && P.partsOf(m).includes(s.part)), m.id, mode, 'steps'); for (const f of W.faultsOf(m.id, mode)) { const v = W.simulate(m.id, f); ok(v && P.S[v.why.src] && P.kbFor(m.id).some(e => e.id === v.entry), m.id, f, 'simulation'); for (const l of ['zh', 'en']) ok(W.T[l].result[v.see], f, 'a result in words'); } } }

// --- the pack: the page's own files in their order, whole, and with each file of this section left out
const files = [...fs.readFileSync(at('index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)].map(m => m[1]).filter(f => !/^vendor|^(app|plain3d|sense|report|route)\.js/.test(f)), mine = files.filter(f => /^printer-/.test(f)); ok(mine.length === 7, 'the files of the section', mine.join());
const load = miss => { const w = { setTimeout, clearTimeout, console }; w.window = w.self = w; w.navigator = {}; w.location = { protocol: 'file:' }; w.addEventListener = () => {}; w.document = { addEventListener() {}, createElement: () => ({}) }; const c = vm.createContext(w), errs = []; for (const f of files) if (f !== miss) try { vm.runInContext(fs.readFileSync(at(f), 'utf8'), c, { filename: f }); } catch (e) { errs.push(f + ': ' + e.message); } return { w, errs }; };
const whole = load(), pack = (whole.w.AtlasPacks || {}).printer; ok(!whole.errs.length && pack, 'the section is there', whole.errs.join());
for (const f of mine) { const { w, errs } = load(f); ok(!errs.length && !(w.AtlasPacks || {}).printer && w.Atlas && w.CarAtlas, f, 'missing: the others go on without it', errs.join()); }
const shape = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v; ok(JSON.stringify(shape(pack.text.zh)) === JSON.stringify(shape(pack.text.en)), 'the same wording in both languages'); ok(!/[一-鿿]/.test(JSON.stringify(pack.text.en)), 'no Chinese in English');
for (const kind of ['fire', 'runaway', 'recall', 'live', 'pinch', 'fumes', 'resin', 'wet', 'trip']) for (const l of ['zh', 'en']) { const a = pack.text[l].alarm[kind]; ok(a && a[2] && /^https:\/\//.test(a[2][1]), kind, l, 'a warning with its source'); }
// A maker is quoted on its own printers only.
for (const m of [...P.MODELS, null]) for (const li of [0, 1]) for (const kind of ['runaway', 'pinch']) {
  const a = pack.stop(kind, m, li), other = !m ? null : m.brand === 'Elegoo' ? /bambu/i : /elegoo/i; ok(a && a.src.length && a.src.every(s => /^https:/.test(s[1])), 'a maker for the warning', kind, m && m.id);
  if (other) ok(!other.test(a.say) && !a.src.some(s => other.test(s[0])), m.id, kind, 'quotes another maker', a.say); else ok(kind !== 'runaway' || /Bambu/.test(a.say) && /Elegoo/.test(a.say), 'both makers named');
}
for (const l of ['zh', 'en']) for (const [, kind] of pack.text[l].first) ok(!kind || pack.text[l].alarm[kind], 'a danger button without its warning', kind); ok(!/蒸汽|水箱|steam|portafilter/i.test(JSON.stringify(pack.text)), 'words of a coffee machine');
// Naming the printer says nothing about the problem.
for (const [q, want] of [['my 3d printer makes a grinding noise', 'noflow3d'], ['3D 打印机连不上网', 'offline'], ['3d printer not turning on', 'nopower3d']]) { const h = P.search(q, null, P.kbFor('')).hits; ok(h[0] && h[0].e.id === want && (want === 'offline' || h.every(x => x.e.id !== 'offline')), 'the word printer decides the answer', q, h.map(x => x.e.id)); }
// The small model was never trained on printers: whatever it hears in a question, the printers answer as if it were not here.
const MEAN = require(at('match.js')), loud = { ids: { car: ['wipers', '-'], coffee: ['froth', '-'] }, z: { car: [30, 0], coffee: [30, 0] } }, says = q => { const r = P.search(q, null, P.kbFor('a1mini')); return JSON.stringify([r.hits.map(h => h.e.id), (r.guess || []).map(h => h.e.id), !!r.ask, !!r.loose]); };
for (const q of ASK.flatMap(a => a.slice(1))) if (typeof q === 'string') { const a = says(q); MEAN.hear(loud); const b = says(q); MEAN.hear(null); ok(a === b, 'the small model changes an answer about printers', q, a, b); }
// The label under an answer: a help page is this printer's own by the pages it covers, a page about another printer is not, and another maker is a third party.
{ const O = require('../app/origins.js'), A = require('../app/printer-models.js'); for (const [m, k, want] of [['a1mini', 'bblow', 'own'], ['a1mini', 'bbhome', 'own'], ['a1mini', 'bbcare', 'maker'], ['a1mini', 'bbquality', 'maker'], ['a1', 'bbbed', 'maker'], ['a1', 'bbcare', 'own'], ['a1', 'bbclogged', 'own'], ['p1s', 'bbblobbox', 'own'], ['p1s', 'bbwifi', 'own'], ['p1s', 'bblow', 'maker'], ['centauricarbon', 'ccshift', 'own'], ['centauricarbon', 'ccmanual', 'own'], ['centauricarbon', 'ccblob', 'maker'], ['centauricarbon', 'bbdry', 'third'], ['a1', 'a1cpsc', 'public']]) ok(O.kind(A.S[k], k, A.modelOf(m)) === want, m, k, 'is labelled', O.kind(A.S[k], k, A.modelOf(m)), 'not', want); }
// A hot plate: cooling comes in the first sentence of every step that takes it off or washes it, not in the small print, on every printer and with none chosen.
{ const F = require('../app/printer-flows.js'); let seen = 0; const P3 = require('../app/printer-models.js'), mine = k => P3.MODELS.some(m => k.startsWith(m.id + '/')) || P3.KB.some(e => e.id === k); for (const [k, f] of [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON)].filter(x => mine(x[0]))) for (const [id, x] of Object.entries(f.nodes)) if (x.kind === 'do' && /wash (it|the plate)|glue stick/i.test(x.en[0])) { seen++; ok(/\bcool/.test(x.en[0]) && /凉/.test(x.zh[0]), 'cool first', k, id, x.en[0]); } ok(seen >= 10, 'steps with the plate', seen); }

console.log(n + ' checks, ' + bad + ' failed, right first ' + first + ' of ' + ASK.length * 3); process.exit(bad ? 1 : 0);
