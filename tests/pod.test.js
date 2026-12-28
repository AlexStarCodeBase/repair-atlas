// The capsule and pod machines: every problem has a check with a source, a drawing and both languages, danger comes first, nothing talks about beans or a
// portafilter, a question that belongs to another kind of machine is sent there, and the other coffee machines are left as they were.
const A = require('../app/pod-models.js'), F = require('../app/pod-flows.js'), R = require('../app/relations.js');
const X = require('../app/pod-pics.js'), L = require('../app/looks.js'), W = require('../app/pod-works.js'), T = require('../app/trace.js'), D = require('../app/decide.js'), G = require('../app/steps.js');
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } }, han = s => /[\u4e00-\u9fff]/.test(s);
const M = A.MODELS.filter(m => m.pod), OTHER = /手柄|粉碗|压粉|冲煮头|分水网|磨豆|咖啡豆|冲泡组件|渣盒|portafilter|\btamp|group head|shower screen|basket|grinder|coffee beans|brew group/i;
ok(M.length === 17 && A.SEMI.length === 19 && A.MODELS.filter(m => m.bean).length === 6 && A.MODELS.length === 42, 'which machines there are');
ok(new Set(A.MODELS.map(m => m.id)).size === 42 && !A.SEMI.some(m => m.pod || m.bean), 'an id is used twice');
const JOBS = ['ptemp', 'ptimer', 'pvolume', 'ptankmix', 'pblackout', 'pkids', 'precycle', 'pplace', 'plights', 'pneedle', 'pdescale', 'pclock', 'pnoclock', 'pstore', 'pclean', 'pfit', 'phot', 'pidle', 'pused', 'pfirst', 'piced', 'pwash', 'pkind', 'pspill', 'pvolts', 'pbugs', 'preset', 'pmove', 'psupport', 'pcaff', 'pshine', 'ppart', 'ptall', 'phard', 'pdryrun', 'podor'], MUST = ['pnocoffee', 'ppartial', 'pcold', 'pweak', 'pstuck', 'pleak', 'ppower', 'ptaste', 'plights', 'pdescale', 'pclean', 'trip'];
for (const m of M) {
  const kb = A.kbFor(m.id), parts = A.partsOf(m), has = id => kb.some(e => e.id === id), keurig = m.brand === 'Keurig';
  ok(m.specs.every(k => A.S[k]) && m.about.length === 2 && !han(m.about[1]) && (m.tank || m.missing), m.id, 'facts and sources');
  ok(MUST.every(has) && has('pneedle') === keurig && has('pgrounds') === (m.kind !== 'o') && has('pwater') === (!['kmini', 'kminiplus'].includes(m.id) && m.kind !== 'o') && has('pcarafe') === (m.id === 'kduo') && has('pfroth') === (m.id === 'kcafe'), m.id, 'which problems it covers', kb.map(e => e.id).join());
  ok(!['porta', 'group', 'gasket', 'knob', 'grinder', 'brewer', 'milk'].some(p => parts.includes(p)) && parts.includes('needle') === keurig && parts.includes('used') === !keurig, m.id, 'lists a part it does not have');
  const sys = A.systemsOf(m).flatMap(s => s.parts); ok(sys.length === parts.length && parts.every(p => sys.includes(p)), m.id, 'systems and parts differ', sys.join(), parts.join());
  for (const e of kb) {
    const at = m.id + '/' + e.id, all = e.zh.flat(3).join(' ') + e.en.flat(3).join(' '), f = F.flowOf(m.id, e.id);
    ok(e.zh[2].length === e.en[2].length && !han(e.en.flat(3).join('')) && e.src.every(k => A.S[k]) && e.parts.length && e.parts.every(p => parts.includes(p)), at, 'text, sources or parts');
    if (e.id !== 'trip') ok(!OTHER.test(all), at, 'talks about another kind of machine', OTHER.exec(all)); ok(!/undefined|null/.test(all), at, 'odd word');
    if (!keurig && !['trip', 'pfit'].includes(e.id)) ok(!/刺针|K-Cup|Keurig/.test(all), at, 'talks about a Keurig'); if (keurig && e.id !== 'pfit') ok(!/Nespresso|Vertuo|Lungo|废胶囊盒/.test(all), at, 'talks about a Nespresso');
    ok(L.look('coffee', e.id) && L.look('coffee', e.id, true), at, 'no picture of the problem');
    for (const s of e.zh[2]) { ok(X.D[X.pick(s, e.id, 'coffee')], at, 'no drawing for', s); const p = G.part(s, 'coffee', parts, e.parts); ok(!p || parts.includes(p), at, 'lights up a missing part', p); }
    ok(!!f === !JOBS.includes(e.id), at, 'guided check'); if (!f) continue;
    T.faults(A, m.id, e.id).forEach(x => ok(false, ...x)); ok(parts.includes(f.seen[0]), at, 'marks a missing part');
    const ends = new Set(); for (const [id, q] of Object.entries(f.nodes)) { q.to.forEach(o => { ends.add(o[3]); if (/^goto:/.test(o[3])) ok(has(o[3].slice(5)), at, id, 'opens a missing answer', o[3]); }); if (q.list) ok(has(q.list), at, id, 'missing list', q.list); ok(parts.includes(q.part), at, id, 'missing part', q.part); ok(X.D[q.pic], at, id, 'no drawing', q.pic); ok(!OTHER.test([q.zh, q.en].flat().join(' ')), at, id, 'another machine'); const why = F.whyOf(f, id); ok(why.length && why.every(w => w && w.src && A.S[w.src]), at, id, 'a reason without a source'); }
    ok(ends.has('solved') && ends.has(e.id === 'trip' ? 'trip' : 'hand'), at, 'has no way out', [...ends].join());
  }
  // Water near electricity, a damaged cord or a burning smell is ruled out before anything is touched. The sharp and hot places are named.
  const first = id => { const f = F.flowOf(m.id, id); return f.nodes[f.start]; }, words = id => kb.find(e => e.id === id).zh.flat(3).join('');
  ok(first('pleak').to.some(o => o[3] === 'stop'), m.id, 'the leak check does not start with the wet plug'); ok(first('ppower').to.some(o => ['danger', 'stop'].includes(o[3])), m.id, 'the no-power check does not start with danger');
  if (keurig) for (const id of ['pneedle', 'pgrounds']) ok(/拔掉插头/.test(words(id)) && /手指/.test(words(id)), m.id, id, 'does not warn about the needles'); ok(/手指/.test(words('pstuck')), m.id, 'a stuck capsule without a warning');
  const modes = W.modesOf(m.id); ok(modes.join() === 'coffee,descale', m.id, 'how it works', modes.join());
  for (const k of modes) { const w = W.modeOf(m.id, k); ok(w.steps.length >= 4 && w.steps.every(s => A.S[s.src]), m.id, k, 'steps'); ok(W.faultsOf(m.id, k).length, m.id, k, 'no simulation'); for (const x of W.faultsOf(m.id, k)) { ok(has(W.FAULTS[x].entry), m.id, x, 'opens a missing answer'); ok(W.simulate(m.id, x), m.id, x, 'simulation'); } }
  ok(has('pclock') !== has('pnoclock'), m.id, 'the clock question has no answer, or two');
  for (const q of ['怎么调时钟', 'how do I set the clock']) ok(A.search(q, null, kb).hits[0]?.e.id === (['kelite', 'kduo'].includes(m.id) ? 'pclock' : 'pnoclock'), m.id, q, 'does not open the clock answer');
  const w = D.warrantyOf('coffee', m); ok(w.months === 12 && D.S[w.src] && w.phone, m.id, 'warranty');
  const ask = (q, id) => { const r = A.search(q, null, kb); ok(!r.danger && [...r.hits, ...(r.guess || [])].some(h => h.e.id === id), m.id, q, 'does not find', id, r.hits.map(h => h.e.id).join()); };
  for (const [q, id] of [['声音很大', 'pnoise'], ['makes a loud noise', 'pnoise'], ['杯子溢出来了', 'poverflow'], ['cup overflows', 'poverflow'], ['不出咖啡', 'pnocoffee'], ['no coffee comes out', 'pnocoffee'], ["it won't brew", 'pnocoffee'], ['only half a cup', 'ppartial'], ['咖啡只有半杯', 'ppartial'], ['咖啡很淡', 'pweak'], ['coffee is watery', 'pweak'], ['咖啡不热', 'pcold'], ['lukewarm coffee', 'pcold'], ['capsule is stuck', 'pstuck'], ['胶囊卡住了', 'pstuck'], ['pod stuck in the machine', 'pstuck'], ["lid won't close", 'pstuck'], ['机器漏水', 'pleak'], ['leaking water from the bottom', 'pleak'], ["won't turn on", 'ppower'], ['keeps turning off', 'ppower'], ['coffee tastes odd', 'ptaste'], ['coffee tastes like plastic', 'podor'], ['blinking light', 'plights'], ['灯一直闪', 'plights'], ['how do I descale it', 'pdescale'], ['怎么除垢', 'pdescale'], ['how to clean it', 'pclean'], ['跳闸', 'trip']]) ask(q, id);
  if (has('pwater')) for (const q of ['add water light stays on', '水箱有水还是提示加水']) ask(q, 'pwater'); if (has('pgrounds')) for (const q of ['coffee grounds in my cup', '杯子里有咖啡渣']) ask(q, 'pgrounds'); if (keurig) for (const q of ['how to clean the needle', '刺针堵了']) ask(q, 'pneedle');
  for (const q of ['冒烟', '摸着有点麻', 'sparks from the outlet', 'plug smells burnt', '插座烧黑了']) ok(A.search(q, null, kb).danger, m.id, q, 'is not stopped');
  ok(A.misfit('portafilter leaks', m.id) && !!A.misfit('奶泡打不出来', m.id) === (m.id !== 'kcafe') && !A.misfit('no coffee', m.id) && !A.misfit('pod is stuck', m.id), m.id, 'a question about another machine');
}
for (const m of A.MODELS.filter(m => !m.pod)) { ok(!A.partsOf(m).some(p => ['pod', 'needle', 'lever', 'used'].includes(p)) && !A.kbFor(m.id).some(e => /^p(nocoffee|weak|cold|lights|needle)$/.test(e.id)), m.id, 'was given something from the pod machines'); const x = A.misfit('my keurig is leaking', m.id); ok(x && x[5] === true, m.id, 'a pod machine question'); }
ok(!A.kbFor('').some(e => /^p(nocoffee|weak|cold|lights)$/.test(e.id)) && A.misfit('nespresso capsule stuck', '')[5], 'the list without a model has changed');
for (const [id, l] of Object.entries(R.LINKS)) if (id.startsWith('pod.')) ok(Object.keys(l.at).every(k => A.S[k]) && (!l.general || A.S[l.general]) && !han(l.en), id, 'source or language');
console.log(M.length + ' models, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
