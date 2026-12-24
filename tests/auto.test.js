// The bean-to-cup machines: every problem has a check with a source, a drawing and both languages, danger comes first, nothing talks about a portafilter,
// a question that belongs to the other kind of machine is sent there, and the machines with a portafilter are left as they were.
const A = require('../app/auto-models.js'), F = require('../app/flows.js'); require('../app/auto-flows.js');
const X = require('../app/auto-pics.js'), L = require('../app/looks.js'), W = require('../app/auto-works.js'), T = require('../app/trace.js'), D = require('../app/decide.js'), G = require('../app/steps.js');
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, han = s => /[\u4e00-\u9fff]/.test(s);
const M = A.MODELS.filter(m => m.bean), HANDLE = /手柄|粉碗|压粉|冲煮头|分水网|portafilter|\btamp|group head|shower screen|basket/i;
ok(M.length === 6 && A.SEMI.length === 19 && A.MODELS.filter(m => !m.pod).length === 25, 'which machines there are');
ok(new Set(A.MODELS.map(m => m.id)).size === A.MODELS.length && !A.SEMI.some(m => m.bean), 'an id is used twice');
const JOBS = ['agclean', 'atemp', 'atimer', 'avolume', 'atankmix', 'ablackout', 'akids', 'acrema', 'aplace', 'alights', 'abrewer', 'adescale', 'aclean', 'astore', 'arinse', 'abeans', 'aidle', 'aused', 'afirst', 'adrinks', 'awash', 'akind', 'agrit', 'aspill', 'avolts', 'abugs', 'areset', 'amove', 'asupport', 'asink', 'acaff', 'ashine', 'apart', 'atall', 'ahard', 'amilkpick', 'afeed', 'apair', 'awatt', 'adryrun', 'aodor'], MUST = ['anocoffee', 'aweak', 'acold', 'amilk', 'aleak', 'apower', 'awater', 'anoise', 'ataste', 'apucks', 'alights', 'adescale', 'aclean', 'trip'];
for (const m of M) {
  const kb = A.kbFor(m.id), parts = A.partsOf(m), has = id => kb.some(e => e.id === id);
  ok(m.specs.every(k => A.S[k]) && m.about.length === 2 && !han(m.about[1]) && (m.tank || m.missing), m.id, 'facts and sources');
  ok(MUST.every(has) && has('astuck') === (m.id !== 'e8') && has('abrewer') === (m.id !== 'e8'), m.id, 'which problems it covers', kb.map(e => e.id).join());
  ok(!['porta', 'group', 'gasket', 'knob', 'gauge'].some(p => parts.includes(p)), m.id, 'lists a part it does not have');
  const sys = A.systemsOf(m).flatMap(s => s.parts); ok(sys.length === parts.length && parts.every(p => sys.includes(p)), m.id, 'systems and parts differ', sys.join(), parts.join());
  for (const e of kb) {
    const at = m.id + '/' + e.id, all = e.zh.flat(3).join(' ') + e.en.flat(3).join(' '), f = F.flowOf(m.id, e.id);
    ok(e.zh[2].length === e.en[2].length && !han(e.en.flat(3).join('')) && e.src.every(k => A.S[k]) && e.parts.every(p => parts.includes(p)), at, 'text, sources or parts');
    if (e.id !== 'trip') ok(!HANDLE.test(all), at, 'talks about a portafilter', HANDLE.exec(all)); ok(!/undefined|null/.test(all) && (m.id === 'magentaplus' || !/喷嘴/.test(all)), at, 'odd word');
    ok(L.look('coffee', e.id) && L.look('coffee', e.id, true), at, 'no picture of the problem');
    for (const s of e.zh[2]) { ok(X.D[X.pick(s, e.id, 'coffee')], at, 'no drawing for', s); const p = G.part(s, 'coffee', parts, e.parts); ok(!p || parts.includes(p), at, 'lights up a missing part', p); }
    ok(!!f === !JOBS.includes(e.id), at, 'guided check'); if (!f) continue;
    T.faults(A, m.id, e.id).forEach(x => ok(false, ...x));
    const ends = new Set(); for (const [id, q] of Object.entries(f.nodes)) { q.to.forEach(o => ends.add(o[3])); ok(X.D[q.pic], at, id, 'no drawing', q.pic); ok(!HANDLE.test([q.zh, q.en].flat().join(' ')), at, id, 'portafilter'); ok(F.whyOf(f, id).every(w => w && w.src && (A.S[w.src] || w.from)), at, id, 'a reason without a source'); }
    ok(ends.has('solved') && ends.has(e.id === 'trip' ? 'trip' : 'hand'), at, 'has no way out', [...ends].join());
  }
  // Water near electricity, a damaged cord or a burning smell is ruled out before anything is touched.
  const first = id => { const f = F.flowOf(m.id, id); return f.nodes[f.start]; };
  ok(first('aleak').to.some(o => o[3] === 'stop'), m.id, 'the leak check does not start with the wet plug'); ok(first('apower').to.some(o => ['danger', 'stop'].includes(o[3])), m.id, 'the no-power check does not start with danger');
  const modes = W.modesOf(m.id); ok(modes.join() === 'coffee,milk', m.id, 'how it works', modes.join());
  for (const k of modes) { const w = W.modeOf(m.id, k); ok(w.steps.length >= 4 && w.steps.every(s => A.S[s.src || s.source] || s.src), m.id, k, 'steps'); ok(W.faultsOf(m.id, k).length, m.id, k, 'no simulation'); for (const x of W.faultsOf(m.id, k)) { ok(has(W.FAULTS[x].entry), m.id, x, 'opens a missing answer'); ok(W.simulate(m.id, x), m.id, x, 'simulation'); } }
  const w = D.warrantyOf('coffee', m); ok(w.months >= 12 && D.S[w.src] && (!w.moreSrc || D.S[w.moreSrc]), m.id, 'warranty');
  const ask = (q, id) => { const r = A.search(q, null, kb); ok(!r.danger && [...r.hits, ...(r.guess || [])].some(h => h.e.id === id), m.id, q, 'does not find', id); };
  for (const [q, id] of [['咖啡渣很湿', 'awetpucks'], ['coffee grounds are wet', 'awetpucks'], ['I put ground coffee in the bean hopper', 'ahopper'], ['beans are oily', 'ahopper'], ['咖啡机不出咖啡', 'anocoffee'], ['no coffee comes out', 'anocoffee'], ['only a few drops come out', 'anocoffee'], ['咖啡很淡', 'aweak'], ['coffee is watery', 'aweak'], ['咖啡不热', 'acold'], ['no milk foam', 'amilk'], ['奶泡打不出来', 'amilk'], ['渣盒灯一直亮', 'apucks'], ['empty grounds light stays on', 'apucks'], ['机器漏水', 'aleak'], ["won't turn on", 'apower'], ['磨豆声音很大', 'anoise'], ['coffee tastes sour', 'ataste'], ['warning light flashing', 'alights'], ['怎么除垢', 'adescale'], ['no hot water', 'awater'], ['跳闸', 'trip']]) ask(q, id);
  for (const q of ['冒烟', '摸着有点麻', 'sparks from the outlet', 'plug smells burnt', '插座烧黑了']) ok(A.search(q, null, kb).danger, m.id, q, 'is not stopped');
  ok(A.misfit('手柄很难锁上', m.id) && A.misfit('portafilter leaks', m.id) && !A.misfit('no coffee', m.id), m.id, 'a portafilter question');
}
for (const m of A.SEMI) { ok(!A.partsOf(m).some(p => ['brewer', 'pucks', 'spout', 'milk', 'chute'].includes(p)) && !A.kbFor(m.id).some(e => /^a(nocoffee|weak|cold|lights)$/.test(e.id)), m.id, 'was given something from the bean-to-cup machines'); const x = A.misfit('brew group is stuck in my super automatic', m.id); ok(x && x[5] === true, m.id, 'a bean-to-cup question'); }
ok(A.kbFor('').every(e => e.id[0] !== 'a' || e.id === 'airlock'), 'the list without a model has changed');
console.log(M.length + ' models, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
