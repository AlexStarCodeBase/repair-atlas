// node tests/flows.test.js — guided checks: every path ends, nothing stale survives a changed answer, and each check has a source.
require('../app/pairs.js'); const F = require('../app/cars-flows.js'), COFFEE = require('../app/pod-models.js'), CAR = require('../app/cars-models.js'), X = require('../app/pics.js'), R = require('../app/relations.js');
let n = 0, bad = 0, paths = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
// '/noflow' = the general check used when no model is chosen.
for (const [key, f] of [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])]) {
  const [model, id] = key.split('/'), A = model ? CAR.modelOf(model) ? CAR : COFFEE : CAR.KB.some(e => e.id === id) ? CAR : COFFEE, m = A.modelOf(model), kb = A.kbFor(model), parts = A.partsOf(m), used = new Set();
  ok((m || !model) && kb.find(e => e.id === id), key, 'no such model or entry');
  ok(parts.includes(f.seen[0]) && f.seen[1] && f.seen[2], key, 'place where the symptom shows');
  for (const [k, x] of Object.entries(f.nodes)) {
    ok(!['solved', 'hand', 'stop', 'trip', 'tow', 'gas', 'fire', 'danger', 'radbat'].includes(k), key, k, 'a check has the name of an ending, so the page would stop there');
    ok(parts.includes(x.part), k, 'part not on machine'); ok(X.D[x.pic], k, 'no drawing'); ok(!x.from && x.why.length && F.whyOf(f, k).every(w => w && A.S[w.src] && parts.includes(w.from) && parts.includes(w.to)), key, k, 'no checked link for this manual'); ok(!x.list || kb.find(e => e.id === x.list), k, 'list');
    ok(x.zh.length === 2 && x.en.length === 2, k, 'text'); ok(new Set(x.to.map(o => o[0])).size === x.to.length && x.to.length <= (x.shots ? 5 : !model ? 4 : 3) && (!x.shots || x.to.every(o => X.D[x.shots[o[0]]])), k, 'answers');
    ok(x.to.every(o => o[1] && o[2] && (f.nodes[o[3]] || ['solved', 'hand', 'stop', 'trip', 'tow', 'gas', 'fire', 'danger', 'radbat'].includes(o[3]) || o[3].startsWith('goto:') && kb.some(e => 'goto:' + e.id === o[3]))), k, 'answer leads nowhere');
    ok(x.to.every(o => !o[4] || o[4].length === 2 || o[4].length === 3 && ['all', 'until'].includes(o[4][2])), k, 'note text');
    // Every question can be answered "not sure", and only something that was tried can be the fix.
    if (x.kind === 'ask') ok(x.to.some(o => o[0] === 'unsure') && x.to.every(o => o[3] !== 'solved'), k, 'question needs "not sure" and cannot end as fixed');
    ok(!/拆下分水网|打开机器|电磁阀|solenoid/.test(JSON.stringify([x.zh, x.en])), k, 'asks for something the manual does not give owners');
  }
  const go = (at, trail) => {
    if (!f.nodes[at]) { paths++; const w = F.walk(f, trail); ok(w.at === at && w.trail.length === trail.length, 'walk', trail); for (const L of [0, 1]) { const x = F.facts(f, trail, L); ok(x.seen.length + x.unsure.length + x.tried.length + x.skipped.length === trail.length && x.skipped.length === trail.filter(t => t[1] === 'cannot').length && !/undefined/.test(JSON.stringify(x)), 'facts', trail); ok(at !== 'solved' || x.tried.length, 'fixed with nothing tried', trail); } return; }
    used.add(at); if (trail.some(t => t[0] === at)) return ok(false, 'loop', at, trail);
    for (const o of f.nodes[at].to) go(o[3], [...trail, [at, o[0]]]);
  };
  go(f.start, []); ok(used.size === Object.keys(f.nodes).length, key, 'unreachable check');
}
// Without a model, what the reader sees decides the next step, and nothing but something tried can end as fixed.
const g0 = F.flowOf('', 'noflow'), s0 = F.flowOf('', 'nostart'); ok(g0.nodes[g0.start].to.length === 4 && F.walk(g0, [['where', 'group']]).at === 'bare' && F.walk(g0, [['where', 'wand']]).at === 'goto:steam' && F.walk(g0, [['where', 'both']]).at === 'tank', 'where the water is missing');
ok(F.walk(s0, [['start', 'dim']]).at === 'jump' && F.walk(s0, [['start', 'no']]).at === 'key' && F.walk(s0, [['start', 'turns']]).at === 'fuel', 'dim lights lead to the battery');
// What was not done is never listed as tried, and a step with its own words for that does not get a second button for it.
const nj = F.facts(s0, [['start', 'dim'], ['jump', 'cannot']], 0); ok(nj.tried.length === 1 && /启动键/.test(nj.tried[0][0]) && nj.skipped.length === 1 && /搭电/.test(nj.skipped[0]) && /电瓶/.test(nj.maybe) && !F.canSkip(s0.nodes.jump) && F.canSkip(s0.nodes.start), 'a jump-start that was not done', nj);
for (const [k, f] of [...Object.entries(F.FLOWS), ['/nostart', s0]]) for (const n of Object.values(f.nodes)) for (const o of n.to) ok(o[0] !== 'cannot' || n.kind === 'do' && !/充不进|换了/.test(o[1]), k, '"cannot" is only for a step that was not done', o);
// Leaving a step out is no evidence: what the answers point to is the same before and after it, on every step of every check. All it may add is how to stay safe.
for (const [k, f] of [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])]) {
  const seen = new Set(), at = [[f.start, []]];
  for (const n of Object.values(f.nodes)) for (const o of n.to) ok(o[0] === 'cannot' ? o.length === 4 || o[4][2] === 'until' : !o[4] || o[4][2] !== 'until', k, 'a note on a step that was not done', o);
  while (at.length) {
    const [id, trail] = at.pop(), n = f.nodes[id]; if (!n) continue; const was = F.facts(f, trail, 0).maybe; if (seen.has(id + was)) continue; seen.add(id + was);
    for (const a of [...n.to.map(o => o[0]), ...(F.canSkip(n) ? ['skip'] : [])]) { const next = [...trail, [id, a]]; if (n.kind === 'do' && (a === 'skip' || a === 'cannot')) ok(F.facts(f, next, 0).maybe === was, k, id, 'a skipped step changed the possible cause'); at.push([F.walk(f, next).at, next]); }
  }
}
// The same for the jump-start, answer by answer: only lights that were seen to go dim point to the 12 V battery, and a jump that did not help takes that back.
for (const m of ['', ...CAR.MODELS.map(m => m.id)]) {
  const f = F.flowOf(m, 'nostart'); if (!f || f.start === 'wake') continue;
  const at = f.start, dim = f.nodes[at].to.find(o => /^(dim|click)$/.test(o[0]))[0], to = t => { const w = F.walk(f, t); ok(w.trail.length === t.length, m, 'path', t); return F.facts(f, t, 0).maybe; };
  ok(/电瓶/.test(to([[at, dim], ['jump', 'cannot']])), m, 'dim lights, no jump-start'); ok([['no', 'no'], ['skip', 'no'], ['no', 'skip']].every(([a, b]) => to([[at, a], ['key', b], ['jump', 'cannot']]) === null), m, 'nothing seen, no jump-start');
  ok(!/电瓶/.test(to([[at, dim], ['jump', 'no']]) || ''), m, 'a jump-start that did not help');
}
// Nor does it lead on as if something had been seen: a step with a plain "no" goes on there, and an engine that nobody has seen cool down is neither looked into nor driven.
for (const [k, f] of [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])]) for (const [id, n] of Object.entries(f.nodes)) if (F.canSkip(n)) {
  const to = F.walk({ start: id, nodes: f.nodes }, [[id, 'skip']]).at, no = n.to.find(o => o[0] === 'no' && o[3] !== 'solved'); ok(to !== 'solved' && (f.nodes[to] || /^(hand|tow|stop|trip|gas|danger|goto:.+)$/.test(to)) && (!no || to === no[3]), k, id, 'where a skipped step leads', to);
  if (/overheat$/.test(k) && ['steamoff', 'restart'].includes(id)) ok(to === 'hand', k, id, 'a hot engine', to); if (/nostart$/.test(k) && ['start', 'press'].includes(id)) ok(to === 'key', k, id, 'starting was not tried', to);
}
// Waiting for the pressure to drop is said before taking the portafilter off, never after it.
for (const [k, f] of [...Object.entries(F.FLOWS), ['/noflow', g0]]) for (const n of Object.values(f.nodes)) { const at = n.zh.join('').search(/取下手柄/), w = n.zh.join('').search(/等 1–2 分钟/); ok(at < 0 || w < 0 || w < at, k, 'waiting comes after the action', n.zh); const e = n.en.join(' '), a = e.search(/(take|ease) the portafilter off/i), b = e.search(/wait 1–2 minutes/i); ok(a < 0 || b < 0 || b < a, k, 'waiting comes after the action', n.en); }
// A changed answer drops what depended on it.
const f = F.flowOf('bes450', 'noflow'), long = [['tank', 'yes'], ['blink', 'yes'], ['reseat', 'flash']];
ok(F.walk(f, long).at === 'hand' && /没检测到/.test(F.facts(f, long, 0).maybe), 'no water detected');
const cut = F.walk(f, [['tank', 'yes'], ['blink', 'no'], ['reseat', 'flash']]); ok(cut.at === 'bare' && cut.trail.length === 2 && F.facts(f, cut.trail, 0).maybe === null, 'stale answer kept');
ok(F.flowOf('nosuch', 'noflow') === null && F.flowOf('silvia', 'nosuch') === null, 'flow used for an unknown machine');
// "Everything else was ruled out" is not said when a step before it was skipped, and is said again once the step was done.
{ const g = F.flowOf('bes450', 'fast'), done = [], left = []; for (let at = g.start; g.nodes[at];) { const n = g.nodes[at], o = n.kind === 'ask' ? n.to[0] : n.to.find(x => x[3] !== 'solved'); done.push([at, o[0]]); left.push([at, n.kind === 'do' && F.canSkip(n) && !left.some(x => x[1] === 'skip') ? 'skip' : o[0]]); at = o[3]; }
  ok(/都试过了/.test(F.facts(g, done, 0).maybe) && !F.facts(g, left, 0).maybe && F.facts(g, left, 1).skipped.length === 1 && F.facts(g, left, 1).open, 'a conclusion that rests on skipped steps', JSON.stringify([done, left])); }
// The answer behind a conclusion is named, a try that did not help leaves the cause of a skipped step standing, and doing that step later keeps the answers after it.
{ const g = F.flowOf('camry', 'nostart'), dim = g.nodes[g.start].to.find(o => o[0] === 'dim'), rest = [['hold', 'no']], left = F.facts(g, [[g.start, 'dim'], ['jump', 'cannot'], ...rest], 0);
  ok(left.maybe === dim[4][0] && left.by[1] === dim[1] && !left.open, 'cause and reason', JSON.stringify(left)); const back = F.regain(g, [[g.start, 'dim'], ['jump', 'no']], rest); ok(F.walk(g, back).at === 'hand' && back.length === 3 && F.facts(g, back, 0).open, 'answers kept', JSON.stringify(back)); }
// Problems every car or every machine with a portafilter has (sorts.js): danger comes first, "not sure" is never waved past it, and each answer leads on by itself.
{ const end = (m, p, t) => { const f = F.flowOf(m, p); return f && F.walk(f, t).at; }, both = (m, p, k, to, before = []) => ['yes', 'unsure'].every(a => end(m, p, [...before, [k, a]]) === to);
  for (const { id: m, ev, hev } of [...CAR.MODELS, { id: '' }]) {
    ok(both(m, 'weak', 'bad', 'tow') !== !!ev && both(m, 'gearbox', 'bad', 'tow') !== !!ev, m, 'weak or shifting badly with a red light');
    if (!ev) ok(end(m, 'smell', [['bad', 'gas']]) === 'gas' && end(m, 'smell', [['bad', 'fire']]) === 'danger' && end(m, 'smell', [['bad', 'unsure']]) === 'gas' && both(m, 'smell', 'smoke', 'danger', [['bad', 'no'], ['kind', 'unsure']]), m, 'smell');
    ok(both(m, 'alllights', 'left', 'tow') && both(m, 'bump', 'under', 'tow', [['tire', 'no']]) && end(m, 'bump', [['tire', 'unsure']]) === 'tow' && end(m, 'bump', [['tire', 'yes']]) === 'goto:flat', m, 'lights or a hard bump');
    ok(end(m, 'steering', [['when', 'drive'], ['restart', 'no']]) === 'tow' && end(m, 'steering', [['when', 'spot'], ['rest', 'no']]) === 'restart' && end(m, 'parkbrake', [['press', 'no'], ['dim', 'yes']]) === 'goto:jump' && end(m, 'parkbrake', [['press', 'no'], ['dim', 'no']]) === 'tow', m, 'steering or parking brake');
    if (!ev) { ok(end(m, 'enginenoise', [['when', 'idle'], ['still', 'knock'], ['oil', 'no']]) === 'tow' || hev, m, 'an engine that knocks'); ok(!/undefined/.test(JSON.stringify(F.flowOf(m, 'enginenoise') || '')), m, 'waiting time'); }
    ok(ev || ['cannot', 'no'].every(a => /不要上路/.test(F.facts(F.flowOf(m, 'taillight'), [['which', 'brake'], ['stops', a]], 0).maybe)), m, 'driving without brake lights');
    if (ev) for (const p of ['steering', 'heater', 'alllights', 'wiperdead', 'beep']) ok(!/发动机|熄火|怠速|\bengine\b|\bidling\b/.test(JSON.stringify(F.flowOf(m, p).nodes)), m, p, 'engine advice on an electric car');
  }
  for (const { id: m } of [...COFFEE.MODELS, { id: '' }]) ok(both(m, 'trip', 'when', 'trip') && end(m, 'trip', [['when', 'no'], ['share', 'no']]) === 'trip', m, 'a breaker that trips');
  for (const { id: m } of COFFEE.SEMI) { const g = F.flowOf(m, 'groupdrip'); ok(both(m, 'groupdrip', 'burst', 'hand') && /停/.test(F.facts(g, [['burst', 'yes']], 0).maybe) && !g.nodes.lime === !(COFFEE.modelOf(m).home && m !== 'anna'), m, 'pressure left in the group, or descaling'); }
}
// A car is never explained with a drawing of a coffee machine.
for (const [k, f] of [...Object.entries(F.FLOWS), ...Object.entries(F.COMMON).map(([id, f]) => ['/' + id, f])]) { const [m, id] = k.split('/'); if (m ? CAR.modelOf(m) : CAR.KB.some(e => e.id === id)) for (const [n, x] of Object.entries(f.nodes)) for (const pic of [x.pic, ...Object.values(x.shots || {})]) ok(!/^(off|lock|switch|reset|tank.*|basket|gasket|group.*|seat|knob|knoboff|purge|strip|cold|descale)$/.test(pic), k, n, 'coffee drawing on a car', pic); }
// Links: known kinds, both languages, a source for each manual named, and nothing unchecked gets out.
ok(!COFFEE.SEMI.some(m => CAR.modelOf(m.id)), 'a coffee machine and a car share an id');
for (const [id, r] of Object.entries(R.LINKS)) {
  const A = CAR.PARTS[r.from] && CAR.PARTS[r.to] ? CAR : COFFEE;
  ok(R.TYPES.includes(r.type) && A.PARTS[r.from] && A.PARTS[r.to] && r.zh && r.en && !r.tech, id, 'link'); ok(Object.keys(r.at).length || A.S[r.general], id, 'no source'); ok(Object.entries(r.at).every(([k, p]) => Array.isArray(p) ? p.length === 1 && A.S[p[0]] : A.S[k] && (p > 0 || /^(\d+[-–]\d+|§\d+|web)$/.test(p))), id, 'source or page');
  ok(Object.values(F.FLOWS).some(f => Object.values(f.nodes).some(n => n.why.includes(id))), id, 'link not used by any check');
}
ok(R.link4('steam.tank', 'BES920') === null && R.link4('noflow.flash', 'BES500') === null, 'link shown for a manual that does not say it');
ok(R.link4('x', 'BES450', { x: { ...R.LINKS['noflow.tank'], checked: null } }) === null, 'unchecked link shown');
// Steam: strong steam with poor foam is not sent to the tank, and only machines with a listed cause are sent to descale.
const s = F.flowOf('bes450', 'steam'); ok(F.walk(s, [['look', 'strong'], ['milk', 'no']]).at === 'purge' && F.walk(s, [['look', 'weak'], ['tank', 'yes']]).at === 'ready', 'steam order');
ok(!F.flowOf('bes920', 'steam').nodes.scale && !F.flowOf('bes920', 'noflow').nodes.clean && !F.flowOf('e24', 'steam').nodes.scale, 'descale sent where the manual does not list it');
ok(COFFEE.SEMI.every(m => F.flowOf(m.id, 'steam')), 'a coffee machine has no steam check');
const mx = F.flowOf('marax', 'steam'); ok(F.walk(mx, [['gauge', 'yes']]).at === 'tip' && F.walk(mx, [['gauge', 'no'], ['restart', 'no']]).at === 'hand', 'MaraX gauge');
ok(F.whyOf(F.flowOf('ec685', 'steam'), 'open')[0].src === 'dlfroth' && R.link4('steam.open', ['arte', 'dlfroth']).page === null && R.link4('steam.open', 'arte') === null, 'second source');
// No water: a high gauge on the Anna points to the coffee, not the tank; the Silvia manual gives too little to go on.
const a = F.flowOf('anna', 'noflow'); ok(F.walk(a, [['gauge', 'high']]).at === 'coffee' && F.walk(a, [['gauge', 'unsure']]).at === 'tank' && /service centre/.test(F.facts(a, [['gauge', 'high'], ['coffee', 'no']], 1).maybe), 'Anna gauge');
ok(COFFEE.SEMI.every(m => ['noflow', 'steam', 'gasketleak', 'under', 'nopower', 'noheat'].every(p => F.flowOf(m.id, p))), 'a coffee machine is missing one of the checks');
// Advice that is not from the model's own maker is marked, and what comes from its manual is not.
const why = (m, p, k) => F.whyOf(F.flowOf(m, p), k); ok(why('marax', 'under', 'anytank').map(w => w.general).join() === 'true,false' && why('kes6403', 'under', 'anytank').every(w => w.general) && why('marax', 'gasketleak', 'padlock').every(w => !w.general && w.page) && why('silvia', 'under', 'hoses').map(w => w.general).join() === 'false,true', 'general advice not marked');
ok(!/分水网刷|刷净分水网/.test(JSON.stringify(F.flowOf('silvia', 'noflow').nodes)) && F.flowOf('silvia', 'noflow').nodes.clean.list === 'clean', 'the Silvia manual says not to brush the screen');
// '?id' = a link that only some manuals support: it is left out for the others and never stays in the check.
ok(!F.flowOf('ec685', 'nopower').nodes.safe.why.includes('power.odd') && F.flowOf('bes450', 'nopower').nodes.safe.why.includes('power.odd') && Object.values(F.FLOWS).every(f => Object.values(f.nodes).every(n => n.why.length && n.why.every(w => w[0] !== '?'))), 'optional links');
// Machines that must be descaled by a technician are never told to do it in a check.
ok(['marax', 'bianca', 'mini', 'appartamento', 'silvia', 'go'].every(m => ['noflow', 'steam', 'noheat'].every(p => !Object.values(F.flowOf(m, p).nodes).some(n => n.list === 'descale'))), 'owner sent to descale');
// Leaks. Water near the plug stops the check before anything is touched.
const has = id => COFFEE.SEMI.filter(m => F.flowOf(m.id, id)).map(m => m.id);
for (const m of has('under')) {
  const u = F.flowOf(m, 'under'); ok(u.start === 'wet' && ['yes', 'unsure'].every(a => F.walk(u, [['wet', a]]).at === 'stop') && F.walk(u, [['wet', 'no']]).at === 'where', m, 'a wet plug must stop the check first');
  ok(/拔电/.test(u.nodes.where.zh[0]) && /不要再插电/.test(F.facts(u, [['wet', 'no'], ['where', 'base'], ...Object.keys(u.nodes).filter(k => u.nodes[k].kind === 'do' && ['tank', 'own', 'full', 'hook', 'anytank', 'valve', 'anytray', 'often', 'over', 'hoses'].includes(k)).map(k => [k, 'no']), ['paper', 'no']], 0).maybe), m, 'inside leak must end with the machine unplugged');
}
ok(F.walk(F.flowOf('bes450', 'under'), [['wet', 'no'], ['where', 'wand']]).at === 'purge' && F.walk(F.flowOf('bes500', 'under'), [['wet', 'no'], ['where', 'wand']]).at === 'goto:wanddrip', 'wand branch');
ok(has('gasketleak').filter(m => F.flowOf(m, 'gasketleak').nodes.renew).join() === 'bes870,bes880,mini', 'gasket change offered where the maker does not show it');
// Will not turn on, or stays cold. Danger is ruled out before anything is touched, and nothing asks for a cover off, a meter or a reset.
for (const { id: m } of COFFEE.SEMI) for (const p of ['nopower', 'noheat']) {
  const f = F.flowOf(m, p), text = JSON.stringify(f.nodes); ok(f.start === 'safe' && [['burn', 'danger'], ['trip', 'trip'], ['unsure', 'stop']].every(([a, to]) => F.walk(f, [['safe', a]]).at === to), m, p, 'danger must stop the check first');
  ok(!/万用表|电压|保险丝|合闸|复位|拆开外壳|multimeter|voltage|fuse|reset|remove the cover/i.test(text), m, p, 'asks for electrical work'); ok(p === 'nopower' || F.walk(f, [['safe', 'fine'], ['lamp', 'no']]).at === 'goto:nopower', m, 'no lights is another problem');
}
const cold = F.flowOf('bes450', 'noheat'); ok(F.walk(cold, [['safe', 'fine'], ['lamp', 'yes'], ['wait', 'no'], ['water', 'yes']]).at === 'goto:lukewarm' && F.walk(cold, [['safe', 'fine'], ['lamp', 'yes'], ['wait', 'no'], ['water', 'no'], ['rest', 'no'], ['scale', 'no']]).at === 'hand', 'BES450 heat order');
ok(F.walk(F.flowOf('ec685', 'noheat'), [['safe', 'fine'], ['lamp', 'yes'], ['blink', 'yes']]).at === 'hand', 'the EC685 manual says to stop when all lights flash');
// The coffee itself: too fast, too slow, tastes wrong. All 19 machines. A poor flow without coffee is the "no water" check, and a bitter cup that ran fast needs a finer grind.
for (const { id: m } of COFFEE.SEMI) {
  const [q, s, t] = ['fast', 'slow', 'taste'].map(p => F.flowOf(m, p)); ok(q && s && t, m, 'no check for the coffee itself'); if (!q || !s || !t) continue;
  ok(F.walk(q, [['time', 'short']]).at === 'finer' && F.walk(q, [['time', 'right']]).at === 'fresh', m, 'fast order');
  ok(s.start === 'bare' && /1–2 分钟.*取下手柄/.test(s.nodes.bare.zh[0]) && ['no', 'unsure'].every(a => F.walk(s, [['bare', a]]).at === 'goto:noflow') && F.walk(s, [['bare', 'yes']]).at === 'coarser', m, 'slow must wait before the portafilter comes off');
  ok(F.walk(t, [['taste', 'unsure'], ['time', 'short']]).at === 'finer' && F.walk(t, [['taste', 'unsure'], ['time', 'long']]).at === 'coarser' && F.walk(t, [['taste', 'odd']]).at === 'wash', m, 'taste order');
}
const own = (m, p, k) => F.flowOf(m, p).nodes[k]; ok(own('bes870', 'fast', 'wall') && !own('bes450', 'fast', 'wall') && own('marax', 'fast', 'test') && !own('silvia', 'fast', 'test') && !own('silvia', 'taste', 'hotter') && !own('mini', 'taste', 'hotter') && own('ec260', 'taste', 'rinse') && !own('ec685', 'taste', 'rinse'), 'a step another machine gives');
ok(why('silvia', 'fast', 'more')[0].general && !why('bes870', 'fast', 'more')[0].general && why('bes870', 'fast', 'more')[0].page === 29, 'general advice about the coffee not marked');
// Cars: brakes, shaking, pulling. All 40. Danger comes first, "not sure" is never waved through, and nobody is sent out to test the brakes.
for (const { id: m } of CAR.MODELS) {
  const [b, v, p] = ['brakenoise', 'vibration', 'pull'].map(x => F.flowOf(m, x)); ok(b && v && p, m, 'no check for brakes, shaking or pulling'); if (!b || !v || !p) continue;
  ok(['yes', 'unsure'].every(a => F.walk(b, [['pedal', a]]).at === 'goto:brakelight') && F.walk(b, [['pedal', 'no'], ['sound', 'grind']]).at === 'tow' && /不要再开/.test(F.facts(b, [['pedal', 'no'], ['sound', 'grind']], 0).maybe) && F.walk(b, [['pedal', 'no'], ['sound', 'unsure']]).at === 'hand', m, 'brake noise');
  ok(Object.entries(b.nodes).every(([k, n]) => k === 'dry' || n.to.every(o => o[3] !== 'solved')), m, 'brake noise called fixed');
  for (const f of [v, p]) ok(f.start === 'bad' && ['yes', 'unsure'].every(a => F.walk(f, [['bad', a]]).at === 'tow' && /不要再开/.test(F.facts(f, [['bad', a]], 0).maybe)) && F.walk(f, [['bad', 'no'], ['when', 'unsure'], ['look', 'yes']]).at === 'goto:flat' && F.walk(f, [['bad', 'no'], ['when', 'unsure'], ['look', 'unsure']]).at === 'hand', m, 'danger must stop the check first');
  ok(!/拆下|千斤顶|制动液|卡钳螺栓|undefined/.test(JSON.stringify([b.nodes, v.nodes, p.nodes])), m, 'asks for work on the brakes');
}
ok(['modely', 'model3', 'r1s'].every(m => !/发动机|故障灯|engine/.test(JSON.stringify(F.flowOf(m, 'vibration').nodes))), 'engine advice on an electric car');
ok(own('silverado', 'brakenoise', 'life') && !own('f150', 'brakenoise', 'life') && own('ram1500', 'vibration', 'rust') && !own('camry', 'pull', 'dry') && own('elantra', 'pull', 'dry'), 'a step another car gives');
// Cars: glass that smears in the rain. Every car, and no polishing compound where the maker rules out abrasives on glass.
for (const { id: m } of CAR.MODELS) {
  const f = F.flowOf(m, 'glare'); ok(f, m, 'glass check'); if (!f) continue; const end = a => F.walk(f, a).at, wet = ['inner', 'no'], gentle = F.whyOf(f, 'film').some(w => w.id === 'glare.gentle');
  ok(end([['inner', 'yes']]) === 'solved' && end([wet, ['water', 'beads']]) === 'film' && end([wet, ['water', 'sheet']]) === 'blades' && end([wet, ['water', 'sheet'], ['blades', 'yes']]) === 'goto:wipers' && end([wet, ['water', 'beads'], ['film', 'no']]) === 'hand', m, 'order of the glass check');
  ok(/compound made for/.test(f.nodes.film.en[0]) === !gentle && /check that your manual allows it/.test(f.nodes.film.en[1]) === !gentle, m, 'compound on glass');
}
const noRub = CAR.MODELS.filter(m => F.whyOf(F.flowOf(m.id, 'glare'), 'film').some(w => w.id === 'glare.gentle')).map(m => m.id); ok(noRub.length === 22 && ['silverado', 'f150', 'ram1500', 'modely', 'prius'].every(m => noRub.includes(m)), 'cars whose maker rules out abrasives on glass', noRub.join());
// Cars: uses more fuel. Every car with an engine, no electric one. A leak ends in the warning at once, a stuck brake in a tow, and "not sure" is never waved past either.
for (const { id: m, ev, hev } of CAR.MODELS) {
  const f = F.flowOf(m, 'thirsty'), kb = CAR.kbFor(m); ok(!!f === !ev && kb.some(e => e.id === 'thirsty') === !ev, m, 'fuel use check'); if (!f) continue;
  const dry = [['leak', 'no'], ['lamp', 'no'], ['change', 'unsure'], ['tires', 'low']], end = a => F.walk(f, a).at;
  ok(f.start === 'leak' && ['yes', 'unsure'].every(a => end([['leak', a]]) === 'gas' && end([['leak', 'no'], ['lamp', a]]) === 'goto:mil'), m, 'leak and light come first');
  ok(['trips', 'load', 'easy'].every(a => end([['leak', 'no'], ['lamp', 'no'], ['change', a], [a, 'no']]) === 'tires') && end(dry) === 'drag', m, 'order of the fuel use check');
  ok(end([...dry, ['drag', 'yes']]) === 'tow' && /不要再开/.test(F.facts(f, [...dry, ['drag', 'yes']], 0).maybe) && end([...dry, ['drag', 'unsure']]) === 'hand' && end([...dry, ['drag', 'no'], ['measure', 'no']]) === 'hand', m, 'a stuck brake');
  ok(/混动车/.test(JSON.stringify(f.nodes)) === !!hev && !/拆下火花塞|自己换|制动液|油管|undefined/.test(JSON.stringify(f.nodes)), m, 'fuel use wording');
}
// Nobody is asked more than they have to be. These two are what people reach for at the roadside, so their longest way through is held down: a try that tells the causes apart comes first.
{ const longest = f => { const go = at => f.nodes[at] ? 1 + Math.max(...f.nodes[at].to.map(o => go(o[3]))) : 0; return go(f.start); };
  for (const m of ['', ...CAR.MODELS.map(m => m.id)]) { const s = F.flowOf(m, 'nostart'), h = F.flowOf(m, 'overheat'); ok(longest(s) <= (s.start === 'wake' ? 6 : 4), m, 'the starting check is too long', longest(s)); ok(!h || longest(h) <= 7, m, 'the overheating check is too long', h && longest(h)); } }
// Cars: starting trouble. Every branch ends within the manual's own steps, electric cars have their own.
const MODELSHEV = CAR.MODELS.filter(m => m.hev).map(m => m.id), NOSTART = CAR.MODELS.filter(m => F.flowOf(m.id, 'nostart')).map(m => m.id);
ok(NOSTART.length === CAR.MODELS.length, 'which cars have the starting check', NOSTART.length);
const c = F.flowOf('camry', 'nostart'); ok(F.walk(c, [['start', 'turns'], ['fuel', 'yes']]).at === 'flood' && F.walk(c, [['start', 'dim']]).at === 'jump', 'Camry order');
ok(!F.facts(c, [['start', 'dim'], ['jump', 'no']], 0).maybe, 'a flat battery is still suspected after a jump start did not help');
ok(!F.flowOf('elantra', 'nostart').nodes.flood && !F.flowOf('crv', 'nostart').nodes.hold && !F.flowOf('f150', 'nostart').nodes.hold, 'a step the manual does not give');
for (const m of NOSTART) { const s = JSON.stringify(F.flowOf(m, 'nostart').nodes).replace(/橙色线缆绝对不要碰/g, ''); ok(!/制动液|气囊|橙色|油管|喷油|化油器清洁|推车启动|undefined/.test(s), m, 'asks for something owners should not do'); ok(/"list":"jump"/.test(s), m, 'jump steps'); }
// Cars with a start button and no engine noise: the ready light decides, the key comes before a jump start, fuel or charge is read off the same dash, and only the manual's own extra steps are given.
for (const { id: m, ev, hev } of CAR.MODELS.filter(x => x.hev || x.ev && !['modely', 'model3', 'r1s'].includes(x.id))) {
  const f = F.flowOf(m, 'nostart'), s = JSON.stringify(f.nodes), low = f.nodes.press.to.find(o => o[0] === 'low'), own = k => !!R.LINKS['ready.' + k].at[m];
  ok(!/启动机|starter/.test(s) && (hev || !/发动机|汽油|加油|engine|gasoline/.test(s)) && /没有声音是正常的/.test(f.nodes.press.zh[1]), m, 'starter or engine advice');
  ok((low ? low[3] : '') === (hev ? 'refuel' : own('empty') ? 'charge' : '') && F.walk(f, [['press', 'key'], ['key', 'no']]).at === 'jump' && F.walk(f, [['press', 'dim']]).at === 'jump' && F.walk(f, [['press', 'yes'], ['gear', 'no']]).at === (ev ? 'hand' : 'goto:shift'), m, 'ready order');
  ok(!!f.nodes.hold === own('hold') && /橙色线缆绝对不要碰/.test(f.nodes.jump.zh[1]) && f.nodes.jump.to[2][3] === 'hand', m, 'a step the manual does not give, or no warning about orange cables');
}
for (const m of MODELSHEV) for (const p of ['mil', 'overheat', 'acwarm', 'vibration', 'brakenoise', 'thirsty']) { const s = JSON.stringify(F.flowOf(m, p).nodes).replace(/"idle"/g, ''); ok(!/熄火|怠速|启动发动机|\bidl(e|ing)\b|start the engine|engine off/i.test(s), m, p, 'engine words that do not fit a hybrid'); }
// Cars: tire pressure light. Every car, electric ones too, each with what its own manual says clears the light.
const TPMS = CAR.MODELS.filter(m => F.flowOf(m.id, 'tpms')).map(m => m.id); ok(TPMS.length === CAR.MODELS.length, 'which cars have the tire light check', TPMS.length);
ok(!/启动键|start button/.test(JSON.stringify(F.flowOf('cayenne', 'nostart').nodes)) && /启动旋钮/.test(JSON.stringify(F.flowOf('cayenne', 'nostart').nodes)), 'the Cayenne has a switch to turn, not a button');
ok(!/启动键|start button/.test(JSON.stringify(F.flowOf('xc60', 'nostart').nodes)) && !/拧到 2|to 2 /.test(JSON.stringify(F.flowOf('xc60', 'nostart').nodes)), 'the XC60 has a knob, not a button and not the Cayenne positions');
for (const m of ['modely', 'model3', 'r1s']) { const f = F.flowOf(m, 'nostart'), s = JSON.stringify(f.nodes); ok(!/发动机|启动机|汽油|加油|engine|starter|gasoline/.test(s), m, 'engine advice on an electric car'); ok(F.walk(f, [['wake', 'yes'], ['gear', 'no'], ['key', 'no']]).at === 'soft' && F.walk(f, [['wake', 'no']]).at === (m === 'r1s' ? 'jump' : 'touch'), m, 'order'); }
ok(F.flowOf('r1s', 'nostart').nodes.charge && !F.flowOf('modely', 'nostart').nodes.charge && !F.flowOf('defender', 'nostart').nodes.flood && !F.flowOf('x3', 'nostart').nodes.flood, 'a step another model gives');
const w = F.flowOf('camry', 'tpms'); ok(F.walk(w, [['light', 'flash'], ['wheels', 'no']]).at === 'hand' && F.walk(w, [['light', 'steady'], ['look', 'yes']]).at === 'flat' && F.walk(w, [['light', 'steady'], ['look', 'no'], ['gauge', 'no'], ['drive', 'no']]).at === 'reset', 'Camry tire order');
ok(F.walk(F.flowOf('crv', 'tpms'), [['light', 'steady'], ['look', 'no'], ['gauge', 'yes'], ['fill', 'done']]).at === 'reset' && !F.flowOf('crv', 'tpms').nodes.drive, 'CR-V stores the pressures first');
ok(['camry', 'rav4', 'corolla', 'tacoma', 'rx350', 'crv', 'hrv', 'civic', 'accord', 'nautilus', 'glc', 'countryman', 'x3', 'x5', 'x1', 'bmw3', 'tiguan', 'xc60', 'q5', 'camryh', 'prius', 'bz4x', 'accordh', 'crvh', 'corollacross', 'fourrunner', 'grandhighlander', 'tundra', 'sienna', 'nx350', 'rav4h', 'es350', 'tx350', 'gle', 'cclass', 'xc90', 'atlas', 'jetta'].sort().join() === TPMS.filter(m => F.flowOf(m, 'tpms').nodes.reset).sort().join(), 'reset only where the manual gives one');
for (const m of TPMS) { const f = F.flowOf(m, 'tpms'), s = JSON.stringify(f.nodes); ok(!/制动液|气囊|橙色|油管|undefined|放气到/.test(s), m, 'asks for something owners should not do'); ok(f.nodes.flat.list === 'flat' && f.nodes.flat.to.every(o => o[3] === 'hand'), m, 'a flat tire ends as fixed'); }
// Cars: check engine light, or for electric cars, which have no such light, "does not charge".
const MIL = CAR.MODELS.filter(m => F.flowOf(m.id, 'mil')).map(m => m.id), PLUG = CAR.MODELS.filter(m => F.flowOf(m.id, 'charging')).map(m => m.id);
ok(MIL.length === 80 && PLUG.join() === CAR.MODELS.filter(m => m.ev).map(m => m.id).join() && CAR.MODELS.every(m => MIL.includes(m.id) !== PLUG.includes(m.id)), 'which cars have the third check', MIL.length, PLUG);
for (const m of MIL) {
  const f = F.flowOf(m, 'mil'), s = JSON.stringify(f.nodes), to = (k, a) => f.nodes[k].to.find(x => x[0] === a)[3];
  ok(to('light', 'flash') === 'slow' && f.nodes.slow.to.every(a => a[3] === 'hand') && to('other', 'shake') === 'slow', m, 'a flashing light must end with a technician');
  ok(to('red', 'heat') === 'goto:overheat' && to('red', 'oil') === 'goto:oillight' && to('red', 'unsure') === 'hand' && /绝对不要打开水箱盖/.test(f.nodes.red.zh[1]), m, 'red lights come first');
  ok(!/制动液|气囊|橙色|油管|火花塞|喷油|清除故障码|clear the code|spark plug|undefined/.test(s), m, 'asks for something owners should not do');
}
const having = k => MIL.filter(m => F.flowOf(m, 'mil').nodes[k]).sort().join(), list = s => s.split(' ').sort().join();
ok(MIL.every(m => { const f = F.flowOf(m, 'mil'); return !(f.nodes.door || f.nodes.adapter) || !f.nodes.cap; }) && having('door') === list('f150 explorer nautilus') && having('adapter') === list('silverado sierra xt5 encoregx equinox trax traverse tahoe'), 'cap advice on a car without a cap');
ok(['crv', 'civic', 'accord', 'mdx', 'rogue', 'qx60', 'outlander', 'xc60', 'ram1500', 'grandcherokee', 'durango', 'pacifica'].every(m => !F.flowOf(m, 'mil').nodes.cap), 'cap advice on a capless car');
ok(MIL.filter(m => !F.flowOf(m, 'mil').nodes.code).sort().join() === list('ram1500 grandcherokee wrangler durango pacifica silverado sierra xt5 encoregx equinox trax f150 explorer maverick nautilus outlander cx5 outback glc gle cclass countryman x3 x5 x1 bmw3 cx50 traverse bronco broncosport tahoe'), 'code reader where the maker does not want one');
// The plain list of steps says the same as the guided check about the fuel cap and the code reader.
for (const m of MIL) { const s = CAR.kbFor(m).find(e => e.id === 'mil').zh[2].join(), f = F.flowOf(m, 'mil').nodes; ok(/用 OBD2 读码器读出/.test(s) === !!f.code && /不要自己插读码器/.test(s) === !f.code, m, 'the step list and the check disagree about the code reader'); ok(/油箱盖/.test(s) === !!f.cap, m, 'the step list and the check disagree about the fuel cap'); }
const e = F.flowOf('camry', 'mil'); ok(F.walk(e, [['light', 'steady'], ['other', 'none'], ['cap', 'tight'], ['level', 'no']]).at === 'code' && F.walk(e, [['light', 'steady'], ['other', 'none'], ['cap', 'loose'], ['trips', 'on']]).at === 'code', 'Camry engine light order');
for (const m of PLUG) { const f = F.flowOf(m, 'charging'), s = JSON.stringify(f.nodes); ok(!/发动机|汽油|机油|engine|gasoline/.test(s), m, 'engine advice on an electric car'); ok(f.start === 'heat' && ['yes', 'unsure'].every(a => F.walk(f, [['heat', a]]).at === 'leave') && f.nodes.leave.to.every(a => a[3] === 'hand') && (f.nodes.port ? F.walk(f, [['heat', 'no'], ['port', 'yes']]).at === 'hand' : !R.LINKS['charge.debris'].at[m]), m, 'heat and dirt stop the check'); }
// Cars: engine overheating, or for electric cars, range that drops fast.
const HEAT = CAR.MODELS.filter(m => F.flowOf(m.id, 'overheat')).map(m => m.id), RANGE = CAR.MODELS.filter(m => F.flowOf(m.id, 'range')).map(m => m.id);
ok(HEAT.length === 80 && RANGE.join() === PLUG.join() && CAR.MODELS.every(m => HEAT.includes(m.id) !== RANGE.includes(m.id)), 'which cars have the fourth check', HEAT.length, RANGE);
for (const m of HEAT) {
  const f = F.flowOf(m, 'overheat'), s = JSON.stringify(f.nodes), to = (k, a) => f.nodes[k].to.find(x => x[0] === a)[3];
  ok(f.start === 'steam' && to('steam', 'yes') === 'steamoff' && to('steam', 'unsure') === 'steamoff' && to('steamoff', 'leak') === 'hand', m, 'steam means switch off first');
  ok(/绝对不要打开水箱盖/.test(f.nodes.off.zh[1]) && to('off', 'cannot') === 'hand' && (f.nodes.leak ? to('leak', 'yes') : to('level', 'leak')) === 'hand' && (!f.nodes.level || to('level', 'empty') === 'hand' && to('level', 'unsure') === 'hand'), m, 'hot cap, leak or an empty tank');
  const fan = f.nodes.watch && f.nodes.watch.to.find(x => x[0] === 'fan'); ok(!fan || fan[3] === 'hand' && /已经(熄火|关闭电源)/.test(fan[1]) && /风扇不转/.test(f.nodes.watch.zh[1]), m, 'a dead fan means switch off');
  ok(!R.LINKS['heat.fan'].at[m] || fan || f.nodes.restart && f.nodes.restart.to.some(x => /不转/.test(x[1])), m, 'the fan is looked at where the manual says so');
  // The three stops that keep people from being hurt are never merged away: steam first, then a full cool-down before looking, then a try while parked before driving.
  ok(f.start === 'steam' && Object.entries(f.nodes).every(([id, n]) => n.to.every(o => !['leak', 'level', 'front', 'fill'].includes(o[3]) || ['steamoff', 'off', 'front', 'leak', 'level'].includes(id))) && Object.entries(f.nodes).every(([id, n]) => id === 'restart' || n.to.every(o => o[3] !== 'drive')), m, 'cooling down and trying it parked stay steps of their own');
  ok(!/加清水|浇水|节温器|水泵|undefined|thermostat|water pump/.test(s) && (!f.nodes.fill || f.nodes.fill.list === 'coolantlow'), m, 'asks for something owners should not do');
}
const hot = k => HEAT.filter(m => F.flowOf(m, 'overheat').nodes[k]).sort().join(), without = k => HEAT.filter(m => !F.flowOf(m, 'overheat').nodes[k]).sort().join();
ok(without('watch') === list('camry rav4 corolla tacoma rx350 glc countryman x3 x5 x1 bmw3 tiguan cayenne defender camryh prius corollacross fourrunner grandhighlander tundra sienna nx350 rav4h es350 tx350 gle cclass atlas jetta'), 'idling to cool where the manual says switch off', without('watch'));
ok(without('fill') === list('ram1500 grandcherokee wrangler durango pacifica glc') && hot('front') === list('cayenne glc gle cclass') && without('drive') === list('ram1500 grandcherokee wrangler durango pacifica glc defender'), 'coolant or driving on where the manual says service', without('drive'));
const o = F.flowOf('camry', 'overheat'); ok(F.walk(o, [['steam', 'no'], ['off', 'cold'], ['level', 'low'], ['fill', 'done'], ['restart', 'yes'], ['drive', 'ok']]).at === 'solved' && F.walk(o, [['steam', 'no'], ['off', 'cold'], ['level', 'ok'], ['restart', 'no']]).at === 'hand', 'Camry overheating order');
ok(F.walk(F.flowOf('crv', 'overheat'), [['steam', 'no'], ['watch', 'fan']]).at === 'hand' && F.walk(F.flowOf('crv', 'overheat'), [['steam', 'no']]).at === 'watch' && F.walk(F.flowOf('f150', 'overheat'), [['steam', 'no']]).at === 'watch', 'keep it running first');
for (const m of RANGE) { const f = F.flowOf(m, 'range'), s = JSON.stringify(f.nodes); ok(!/发动机|汽油|机油|engine|gasoline/.test(s), m, 'engine advice on an electric car'); const ok1 = f.nodes.warn ? [['warn', 'no']] : [], own = k => !!R.LINKS['range.' + k].at[m === 'r1s' ? 'rivian' : m]; ok((!f.nodes.warn || F.walk(f, [['warn', 'yes']]).at === 'hand') && F.walk(f, [...ok1, ['when', 'park']]).at === (f.nodes.parked ? 'parked' : 'night') && F.walk(f, [...ok1, ['when', 'drive']]).at === (f.nodes.tires ? 'tires' : 'habits') && !!f.nodes.warn === own('fault') && !!f.nodes.parked === own('parked'), m, 'range order'); }
// Cars: the AC does not get cold.
for (const { id: m } of CAR.MODELS) {
  const f = F.flowOf(m, 'acwarm'), ev = PLUG.includes(m), s = f && JSON.stringify(f.nodes); if (!f) { ok(false, m, 'no AC check'); continue; }
  ok(F.walk(f, [['air', 'strong'], ['set', 'yes']]).at === 'solved' && F.walk(f, [['air', 'weak']]).at === 'filter' && F.walk(f, [['air', 'none']]).at === 'hand', m, 'AC order');
  ok(ev ? !f.nodes.gauge && !/发动机|engine/i.test(s) : f.nodes.gauge.to[0][3] === 'goto:overheat' && /通风的地方/.test(f.nodes.set.zh[1]) && /等发动机放凉/.test(f.nodes.front.zh[0]), m, 'hot engine first, or engine advice on an electric car');
  ok(f.nodes.front.why.includes('cool.service') && f.nodes.front.to[1][3] === 'hand' && !/加注|补充制冷剂|recharge|undefined/i.test(s), m, 'refrigerant is for a technician');
}
ok(CAR.MODELS.filter(m => /0°C/.test(F.flowOf(m.id, 'acwarm').nodes.set.zh[1])).map(m => m.id).sort().join() === list('cx5 outback forester crosstrek tiguan jetta x3 x5 bmw3'), 'near freezing only where the manual says so');
// Cars: the key fob does nothing.
const PRO = [];
for (const { id: m } of CAR.MODELS) {
  const f = F.flowOf(m, 'key'), b = f && f.nodes.battery, e = CAR.kbFor(m).find(x => x.id === 'key'); if (!f) { ok(false, m, 'no key check'); continue; }
  ok(e.coin && !/undefined/.test(JSON.stringify(f.nodes)), m, 'coin battery warning'); if (!b.list) PRO.push(m);
  ok(!b.list || b.steps.every(i => e.zh[2][i] && e.en[2][i]) && /电池/.test(e.zh[2][b.steps[0]]) && b.steps.some(i => /误吞/.test(e.zh[2][i])), m, 'the steps shown change the battery and warn about children');
  if (['modely', 'model3', 'r1s'].includes(m)) ok(F.walk(f, [['card', 'no']].map(() => ['card', 'yes'])).at === 'which' && f.nodes.card.to[1][3] === 'goto:nostart', m, 'electric: card first');
  else ok(F.walk(f, [['near', 'no'], ['spare', 'no']]).at === 'door' && f.nodes.door.to[1][3] === 'goto:nostart' && F.walk(f, [['near', 'no'], ['spare', 'yes'], ['battery', 'cannot']]).at === 'start' && f.nodes.start.zh[0] === F.flowOf(m, 'nostart').nodes.key.zh[0], m, 'key order');
}
ok(PRO.sort().join() === list('ram1500 tiguan atlas jetta'), 'who leaves the key battery to a professional', PRO);
// Brake light: a red light that stays on, a soft pedal or both lights together always end in "do not drive"; nobody is told to add brake fluid or that a normal pedal is enough.
const ends = (id, p, t) => F.walk(F.flowOf(id, p), t).at, ids = CAR.MODELS.map(m => m.id);
ok(ids.every(m => ['yes', 'unsure'].every(a => ends(m, 'brakelight', [['pedal', a]]) === 'tow') && ends(m, 'brakelight', [['pedal', 'no'], ['which', 'both']]) === 'tow' && ['red', 'unsure'].every(a => ends(m, 'brakelight', [['pedal', 'no'], ['which', a], ['park', 'no']]) === 'tow') && ends(m, 'brakelight', [['pedal', 'no'], ['which', 'abs'], ['restart', 'red']]) === 'tow'), 'a brake fault does not end in "do not drive"');
ok(ids.every(m => !/补制动液|加制动液|add brake fluid|top up the brake/i.test(JSON.stringify(F.flowOf(m, 'brakelight').nodes))), 'brake fluid is not topped up in a check');
// Oil light: engine off first, never warmed up to read the level, and started again only where the manual has the owner do that.
const gasCars = CAR.MODELS.filter(m => !m.ev), again = gasCars.filter(m => F.flowOf(m.id, 'oillight').nodes.try).map(m => m.id);
ok(ids.every(m => !!F.flowOf(m, 'oillight') === gasCars.some(g => g.id === m)) && gasCars.every(m => { const x = F.flowOf(m.id, 'oillight'), l = x.nodes.level, kb = CAR.kbFor(m.id).find(e => e.id === 'oilcheck').zh[2]; return x.start === 'off' && (!l || [...l.steps, ...x.nodes.add.steps].every(i => kb[i] && !/热车|发动机热了以后停在平地/.test(kb[i])) && l.to.find(o => o[0] === 'ok')[3] === 'hand'); }), 'oil light: the engine must stay off');
ok(again.length === 25 && again.every(m => F.whyOf(F.flowOf(m, 'oillight'), 'try').some(w => !w.general)) && ['camry', 'f150', 'rogue', 'glc', 'x3', 'tiguan'].every(m => !again.includes(m)), 'restart after an oil warning without the maker saying so', again.join());
// Fluid under the car: gasoline, a hit to the battery and brake fluid come before anything else, and electric cars are never asked about gasoline or engine oil.
for (const m of CAR.MODELS) { const x = F.flowOf(m.id, 'leaks'), [first, end] = m.ev ? ['hit', 'danger'] : ['smell', 'gas']; ok(x.start === first && ['yes', 'unsure'].every(a => ends(m.id, 'leaks', [[first, a]]) === end && ends(m.id, 'leaks', [[first, 'no'], ['wheel', a]]) === 'tow') && (!m.ev || !/汽油|机油|发动机|gasoline|engine/i.test(JSON.stringify(x.nodes))), m.id, 'leaks: danger first'); }
// Coffee not hot, and a loud machine: all 19, a cold machine goes to "not heating", a knock is never looked into, and only machines their owner may descale are sent there.
for (const { id } of COFFEE.SEMI.filter(m => F.flowOf(m.id, 'noheat'))) { const x = F.flowOf(id, 'lukewarm'), y = F.flowOf(id, 'noise'), own = !!F.flowOf(id, 'noheat').nodes.scale;
  ok(x && y && ends(id, 'lukewarm', [['which', 'shot'], ['water', 'cold']]) === 'goto:noheat' && ['hand', 'mill'].includes(ends(id, 'noise', [['when', 'harsh']])) && !!x.nodes.descale === own && !!y.nodes.descale === own, id, 'not hot / loud'); }

// One check leading into another: what was answered already is not asked again, a step left out is, and nothing ends or changes check by itself.
{ const of = m => id => F.flowOf(m, id, CAR.modelOf(m) ? 'car' : 'coffee'); let same = 0;
  for (const [k, f] of Object.entries(F.FLOWS)) { const [m, id] = k.split('/'), get = of(m); if (!get(id)) continue;
    const go = (at, trail) => { const x = f.nodes[at]; if (!x) return; for (const o of x.to) { const t = [...trail, [at, o[0]]]; if (!o[3].startsWith('goto:')) { go(o[3], t); continue; }
      const to = o[3].slice(5), g = get(to); if (!g) continue; const said = new Map(t.map(([q, a]) => [f.nodes[q].zh[0], a])); let now = F.fill(get, to, [], [{ id, trail: t }]), w = F.walk(g, now); ok(w.trail.length === now.length && g.nodes[w.at] && now.every(a => a[2]), k, 'filled in as far as a question', now); same += now.length;
      const q = g.nodes[w.at], old = said.get(q.zh[0]); ok(!old || old === 'cannot' || !g.nodes[(q.to.find(o => o[0] === old) || [])[3]], k, to, 'asked twice', q.zh[0]); const x2 = F.facts(g, now, 0); ok(!x2.seen.length && !x2.tried.length, k, 'listed twice'); } };
    if (Object.values(f.nodes).some(x => x.to.some(o => o[3].startsWith('goto:')))) go(f.start, []); }
  ok(same >= 19, 'answers carried over', same); const g = of('bes870'), past = [{ id: 'noheat', trail: [['safe', 'fine'], ['lamp', 'no']] }];
  ok(JSON.stringify(F.fill(g, 'nopower', [], past)) === '[["safe","fine",true]]' && !F.fill(g, 'nopower', [], []).length, 'the plug is looked at once', F.fill(g, 'nopower', [], past));
  const c = of('camry'), key = a => F.fill(c, 'nostart', [['start', 'no']], [{ id: 'key', trail: [['near', 'no'], ['spare', 'no'], ['door', 'unsure'], ['battery', 'no'], ['start', a]] }]); ok(key('no').some(x => x[0] === 'key' && x[2]) && !key('skip').some(x => x[0] === 'key'), 'left out before: asked again'); }
// "Still not fixed" after the end is only ever the answer that says just that. Where there are several, or none that goes on, the step is asked again.
for (const [k, f] of Object.entries(F.FLOWS)) for (const x of Object.values(f.nodes)) if (x.to.some(o => o[3] === 'solved')) { const o = F.unsolved(f, x), rest = x.to.filter(o => o[3] !== 'solved' && o[0] !== 'cannot' && !(x.kind === 'do' && F.LOOKED.includes(o[0]))); ok(!o || rest.length === 1 && (f.nodes[o[3]] || o[3] === 'hand'), k, 'an answer nobody gave', o); }
// What was only looked at is not written down as done: "not blocked" is one answer and "cleared it, still not cold" another, and only the second stands under what was tried.
for (const [k, f] of Object.entries(F.FLOWS)) for (const [id, x] of Object.entries(f.nodes)) if (x.kind === 'do') for (const o of x.to) {
  ok(!/^(保险丝|进气口|机油|镜子|轮胎)?(没有?断|没有?堵|没堵|没有结冰|滤芯干净|油够|气(都)?够|四个都够|没找到|没有冰)[^，]*，或|或(没有(外接设备|冰|别的)|找不到|想接着查|接着查|不想)/.test(o[1]) && !/^(Not blown|Not blocked|It was clean|The (fuse|openings|engine oil|filter|tires)[^,]*|Tires fine|Oil is fine), or/.test(o[2]), k, id, 'one answer for looking and for doing', o);
  if (F.LOOKED.includes(o[0])) ok(o[3] !== 'solved', k, id, 'fixed by looking', o);
}
for (const [m, id, node, seen, did] of [['camry', 'acwarm', 'front', 'asis', 'no'], ['modely', 'acwarm', 'front', 'asis', 'no'], ['f150', 'headlight', 'blown', 'asis', 'no'], ['crv', 'mirror', 'ice', 'asis', 'no'], ['camry', 'weak', 'air', 'asis', 'no'], ['camry', 'mil', 'cap', 'tight', 'loose']]) {
  const g = F.flowOf(m, id), one = { ...g, start: node }, a = F.facts(one, [[node, seen]], 0), b = F.facts(one, [[node, did]], 0), c = F.facts(one, [[node, 'cannot']], 0);
  ok(a.seen[0][0] === '' && b.tried[0][0] === g.nodes[node].zh[0] && !/树叶|换同样|拧到/.test(JSON.stringify([a.seen, a.by])), m, id, 'the step nobody did is not in the record', JSON.stringify(a));
  ok(a.seen.length === 1 && !a.tried.length && !b.seen.length && b.tried.length === 1 && c.skipped.length === 1 && !c.tried.length && !c.seen.length, m, id, 'looked, done or left out', JSON.stringify([a, b, c]));
}
// A steering warning lets nobody drive on before red, a message to stop and "cannot tell" are ruled out (review of December 24), and each car names its own manual.
for (const m of ['f150', 'explorer', 'nautilus', 'mache', 'civic', 'accord', 'accordh', 'crv', 'crvh', 'mdx', 'elantra', 'tucson', 'gv70', 'outback']) { const n = F.flowOf(m, 'steering').nodes.restart, o = k => n.to.find(x => x[0] === k);
  ok(/红色/.test(o('stop')[1]) && /\bred\b/i.test(o('stop')[2]) && o('stop')[3] === 'tow' && /不是红色/.test(o('lit')[1]) && /not red/.test(o('lit')[2]) && o('unsure') && o('unsure')[3] === 'tow', m, 'steering: red or unclear means tow');
  ok(n.why.length && n.why.every(w => w !== 'steer.lamp' && (w.id || w) !== 'steer.lamp'), m, 'steering: the restart step has its own page', JSON.stringify(n.why)); }
// Left out, but still not safe to use: the page and the record keep saying so.
for (const [id, node, re] of [['headlight', 'blown', /夜里/], ['taillight', 'stops', /不要上路/], ['leaks', 'amount', /不要开/]]) { const g = F.flowOf('camry', id), x = F.facts({ ...g, start: node }, [[node, 'skip']], 0); ok(re.test(x.until), id, 'what to be careful with after leaving it out', x.until); }
// "Not sure" is not something that was seen.
{ const x = F.facts(F.flowOf('camry', 'headlight'), [['turn', 'one'], ['type', 'unsure']], 0); ok(!x.seen.length && x.unsure.length === 1 && x.tried.length === 1, 'not sure is kept apart', x); }

// The record gives findings, not orders: from the independent review of December 24 (version eaf65f2). Every question of every guided check has a name in the record,
// in both languages, without the steps that led to it.
{ const N = require('../app/noted.js'), ORDER = /。|^(先|把|装上|拔|再插|停到|请人|踩一下|取出)|^(按|踩住|打开|用|看(?!到))[^，：]*(?<![时后])(，|：)/, order = /[.] |^(?:turn|look|press|switch|stop|unplug|park|hold|open|take|try|wash|dab|let|fit|leave|touch|read|run|start|raise|lock|wipe|measure)\b|^(?:have someone|heat (?!of)|check (?!engine)|plug (?!and))/i; let named = 0;
  const all = { coffee: COFFEE, car: CAR, printer: require('../app/printer-models.js') };
  for (const c in all) for (const m of ['', ...all[c].MODELS.map(m => m.id)]) for (const e of all[c].kbFor(m)) { let g; try { g = F.flowOf(m, e.id, c); } catch (x) { g = null; } if (g) for (const n of Object.values(g.nodes)) if (n.kind === 'ask') { named++; const z = N.name(n.zh[0], n.en[0], 0), x = N.name(n.zh[0], n.en[0], 1); ok(z.length > 2 && z.length < 40 && !ORDER.test(z) && !/？/.test(z), 'names a finding', m, e.id, z); ok(x.length < 130 && !order.test(x), 'names a finding', m, e.id, x); } }
  ok(named > 5000, 'questions of every model', named);
  const ac = F.facts(F.flowOf('camry', 'acwarm'), [['air', 'strong'], ['set', 'no'], ['gauge', 'no']], 0), said = ac.seen.map(l => N.line(...l)); ok(said.includes('风量最大时，出风口的风：风很大') && said.includes('仪表上水温偏高或过热提示：没有'), 'what was seen', said); ok(N.line('水箱里有水：', '不是') === '水箱里有水：否' && N.line('Fuel left, by the gauge:', 'No') === 'Fuel left, by the gauge: No', 'a line of the record'); }

// What the question already says is taken over as an answer that shows and can be changed; anything less than plain is asked. Never more than the first question.
{ const mil = F.flowOf('camry', 'mil'), all = MIL.concat('').map(m => F.flowOf(m, 'mil', 'car')), hear = q => (F.heard(mil, 'mil', q)[0] || [])[1] || null;
  for (const [q, want] of [['My check engine light is on solid. Can I drive 20 miles to work?', 'steady'], ['engine light stays on', 'steady'], ['check engine light is steady', 'steady'], ["check engine light on, it isn't flashing", 'steady'], ['the light isn’t blinking', 'steady'], ['故障灯一直亮着', 'steady'], ['故障灯亮着，不闪', 'steady'], ['故障灯常亮', 'steady'], ['check engine light is flashing', 'flash'], ['my engine light keeps blinking', 'flash'], ['故障灯在闪', 'flash'],
    ['check engine light', null], ['故障灯亮了', null], ['is it steady or flashing that is bad', null], ['it was flashing and now it is solid', null], ['what if it starts flashing', null], ['light is solid, sometimes flashing', null], ['故障灯刚才闪了几下，现在一直亮', null], ['如果闪了怎么办', null], ['', null]]) ok(hear(q) === want, 'heard', q, hear(q));
  ok(all.length === MIL.length + 1 && all.every(f => f && F.walk(f, F.heard(f, 'mil', 'the light is solid')).at === 'other' && F.walk(f, F.heard(f, 'mil', 'it is flashing')).at === 'slow'), 'the next question about danger is still asked, on every car and with none chosen');
  ok(!F.heard(F.flowOf('camry', 'tpms'), 'tpms', 'it is solid').length && !F.heard(null, 'mil', 'solid').length, 'only where the words can mean one thing');
  const where = F.COMMON.noflow.nodes.where, ask = q => F.asSaid(where, q).en[0].split(',')[0];
  for (const [q, want] of [['My Breville hums but nothing comes out. Steam still works.', 'Steam works'], ['no water from the group head but the steam wand works fine', 'Steam works'], ['i still get steam but no coffee', 'Steam works'], ['steam is fine, no water', 'Steam works'], ['嗡嗡响但不出水，蒸汽正常', 'Steam works'], ['不出水，但还有蒸汽', 'Steam works'], ['hot water comes out but no coffee', 'Hot water works'], ['热水口能出水，冲煮头不出', 'Hot water works'],
    ['no water comes out', 'Where is there no water?'], ['no water and the steam does not work either', 'Where is there no water?'], ["steam isn't working and no water", 'Where is there no water?'], ['no steam comes out, no water', 'Where is there no water?'], ['不出水，蒸汽也不正常', 'Where is there no water?'], ['蒸汽没有了，也不出水', 'Where is there no water?'], ['the steam used to work, now no water', 'Where is there no water?']]) ok(ask(q) === want, 'asked as', q, ask(q));
  for (const x of where.said) { const v = { ...where, zh: x.zh, en: x.en }, to = F.asSaid(where, x.en[0].startsWith('Hot') ? 'hot water works' : 'steam works').to; ok(to.map(o => [o[0], o[3]]).join() === where.to.map(o => [o[0], o[3]]).join() && !/pump|水泵/.test(v.zh.join() + v.en.join() + to.map(o => o.slice(1, 3)).join()), 'other words, same answers, and no word about the pump'); } }

console.log(paths + ' paths, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
