// node tests/flows.test.js — guided checks: every path ends, nothing stale survives a changed answer, and each check has a source.
const F = require('../app/flows.js'), A = require('../app/models.js'), X = require('../app/pics.js');
let n = 0, bad = 0, paths = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
for (const [key, f] of Object.entries(F.FLOWS)) {
  const [model, id] = key.split('/'), m = A.modelOf(model), kb = A.kbFor(model), parts = A.partsOf(m), used = new Set();
  ok(m && kb.find(e => e.id === id), key, 'no such model or entry');
  ok(parts.includes(f.seen[0]) && f.seen[1] && f.seen[2], key, 'place where the symptom shows');
  for (const [k, x] of Object.entries(f.nodes)) {
    ok(parts.includes(x.part), k, 'part not on machine'); ok(X.D[x.pic], k, 'no drawing'); ok(A.S[x.from], k, 'no source'); ok(!x.list || kb.find(e => e.id === x.list), k, 'list');
    ok(x.zh.length === 2 && x.en.length === 2, k, 'text'); ok(new Set(x.to.map(o => o[0])).size === x.to.length && x.to.length <= 3, k, 'answers');
    ok(x.to.every(o => o[1] && o[2] && (f.nodes[o[3]] || ['solved', 'hand'].includes(o[3]))), k, 'answer leads nowhere');
    ok(x.to.every(o => !o[4] || o[4].length === 2), k, 'note text');
    // Every question can be answered "not sure", and only something that was tried can be the fix.
    if (x.kind === 'ask') ok(x.to.some(o => o[0] === 'unsure') && x.to.every(o => o[3] !== 'solved'), k, 'question needs "not sure" and cannot end as fixed');
    ok(!/拆下分水网|打开机器|电磁阀|solenoid/.test(JSON.stringify([x.zh, x.en])), k, 'asks for something the manual does not give owners');
  }
  const go = (at, trail) => {
    if (!f.nodes[at]) { paths++; const w = F.walk(f, trail); ok(w.at === at && w.trail.length === trail.length, 'walk', trail); for (const L of [0, 1]) { const x = F.facts(f, trail, L); ok(x.seen.length + x.tried.length === trail.length && !/undefined/.test(JSON.stringify(x)), 'facts', trail); ok(at !== 'solved' || x.tried.length, 'fixed with nothing tried', trail); } return; }
    used.add(at); if (trail.some(t => t[0] === at)) return ok(false, 'loop', at, trail);
    for (const o of f.nodes[at].to) go(o[3], [...trail, [at, o[0]]]);
  };
  go(f.start, []); ok(used.size === Object.keys(f.nodes).length, key, 'unreachable check');
}
// A changed answer drops what depended on it.
const f = F.flowOf('bes450', 'noflow'), long = [['tank', 'yes'], ['blink', 'yes'], ['reseat', 'flash']];
ok(F.walk(f, long).at === 'hand' && /没检测到/.test(F.facts(f, long, 0).maybe), 'no water detected');
const cut = F.walk(f, [['tank', 'yes'], ['blink', 'no'], ['reseat', 'flash']]); ok(cut.at === 'bare' && cut.trail.length === 2 && F.facts(f, cut.trail, 0).maybe === null, 'stale answer kept');
ok(F.flowOf('bes500', 'noflow') === null && F.flowOf('', 'noflow') === null, 'flow used for another machine');
console.log(paths + ' paths, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
