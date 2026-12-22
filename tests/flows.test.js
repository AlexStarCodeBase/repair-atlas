// node tests/flows.test.js — guided checks: every path ends, nothing stale survives a changed answer, and each check has a source.
const F = require('../app/flows.js'), A = require('../app/models.js'), X = require('../app/pics.js'), R = require('../app/relations.js');
let n = 0, bad = 0, paths = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
for (const [key, f] of Object.entries(F.FLOWS)) {
  const [model, id] = key.split('/'), m = A.modelOf(model), kb = A.kbFor(model), parts = A.partsOf(m), used = new Set();
  ok(m && kb.find(e => e.id === id), key, 'no such model or entry');
  ok(parts.includes(f.seen[0]) && f.seen[1] && f.seen[2], key, 'place where the symptom shows');
  for (const [k, x] of Object.entries(f.nodes)) {
    ok(parts.includes(x.part), k, 'part not on machine'); ok(X.D[x.pic], k, 'no drawing'); ok(!x.from && x.why.length && F.whyOf(f, k).every(w => w && A.S[w.src] && parts.includes(w.from) && parts.includes(w.to)), key, k, 'no checked link for this manual'); ok(!x.list || kb.find(e => e.id === x.list), k, 'list');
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
ok(F.flowOf('ec685', 'noflow') === null && F.flowOf('', 'noflow') === null, 'flow used for a machine whose manual does not cover it');
// Links: known kinds, both languages, a source for each manual named, and nothing unchecked gets out.
for (const [id, r] of Object.entries(R.LINKS)) {
  ok(R.TYPES.includes(r.type) && A.PARTS[r.from] && A.PARTS[r.to] && r.zh && r.en && !r.tech, id, 'link'); ok(Object.keys(r.at).length || A.S[r.general], id, 'no source'); ok(Object.entries(r.at).every(([k, p]) => A.S[k] && (p > 0 || /^(\d+–\d+|§\d+|web)$/.test(p))), id, 'source or page');
  ok(Object.values(F.FLOWS).some(f => Object.values(f.nodes).some(n => n.why.includes(id))), id, 'link not used by any check');
}
ok(R.link4('steam.tank', 'BES920') === null && R.link4('noflow.flash', 'BES500') === null, 'link shown for a manual that does not say it');
ok(R.link4('x', 'BES450', { x: { ...R.LINKS['noflow.tank'], checked: null } }) === null, 'unchecked link shown');
// Steam: strong steam with poor foam is not sent to the tank, and only machines with a listed cause are sent to descale.
const s = F.flowOf('bes450', 'steam'); ok(F.walk(s, [['look', 'strong'], ['milk', 'no']]).at === 'purge' && F.walk(s, [['look', 'weak'], ['tank', 'yes']]).at === 'ready', 'steam order');
ok(!F.flowOf('bes920', 'steam').nodes.scale && !F.flowOf('bes920', 'noflow').nodes.clean && !F.flowOf('e24', 'steam').nodes.scale, 'descale sent where the manual does not list it');
ok(A.MODELS.every(m => F.flowOf(m.id, 'steam')), 'a coffee machine has no steam check');
const mx = F.flowOf('marax', 'steam'); ok(F.walk(mx, [['gauge', 'yes']]).at === 'tip' && F.walk(mx, [['gauge', 'no'], ['restart', 'no']]).at === 'hand', 'MaraX gauge');
ok(F.whyOf(F.flowOf('ec685', 'steam'), 'open')[0].src === 'dlfroth' && R.link4('steam.open', ['arte', 'dlfroth']).page === null && R.link4('steam.open', 'arte') === null, 'second source');
// No water: a high gauge on the Anna points to the coffee, not the tank; the Silvia manual gives too little to go on.
const a = F.flowOf('anna', 'noflow'); ok(F.walk(a, [['gauge', 'high']]).at === 'coffee' && F.walk(a, [['gauge', 'unsure']]).at === 'tank' && /service centre/.test(F.facts(a, [['gauge', 'high'], ['coffee', 'no']], 1).maybe), 'Anna gauge');
ok(['silvia', 'appartamento', 'ec685'].every(m => !F.flowOf(m, 'noflow')), 'no-water check without a manual that covers it');
// Machines that must be descaled by a technician are never told to do it in a check.
ok(['marax', 'bianca', 'mini'].every(m => ['noflow', 'steam'].every(p => !Object.values(F.flowOf(m, p).nodes).some(n => n.list === 'descale'))), 'owner sent to descale');
console.log(paths + ' paths, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
