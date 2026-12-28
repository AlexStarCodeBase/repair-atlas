// The guided line: every answer leads to a complete screen in both languages, nothing can be tried before every act is confirmed, and what is sent to a shop says only what was answered.
const D = require('../app/line-data.js'), L = require('../app/line.js'), F = require('../app/flows.js'), M = require('../app/models.js'), P = require('../app/coffee-places.js');
let n = 0, bad = 0; const ok = (v, what) => { n++; if (!v) { bad++; console.log('FAIL', what); } };
const pair = (a, what, len = 2) => { ok(Array.isArray(a) && a.length >= len && a.slice(0, len).every(s => typeof s === 'string' && s.trim()), what + ': words in every language'); if (Array.isArray(a)) ok(!a.some(s => /[—–](?!\d)/.test(s) && !/\d–\d/.test(s)), what + ': no dash'); };
const flat = (x, f) => { if (typeof x === 'string') f(x); else if (x && typeof x === 'object') Object.values(x).forEach(y => flat(y, f)); };

for (const [key, d] of Object.entries(D.LINES)) {
  const [cat, model, id] = key.split('/'), f = F.flowOf(model, id, cat), m = M.modelOf(model), parts = M.partsOf(m), keys = P.keysOf(m); ok(f && m, key + ': the check and the model exist'); ok(L.whole(d, f), key + ': every question and job of the check has its words'); if (!f || !m) continue;
  for (const k of [...Object.keys(d.asks), ...Object.keys(d.jobs)]) ok(f.nodes[k], key + ' ' + k + ': still part of the check');
  const src = (s, what) => ok(s && M.S[s[0]], what + ': has a source'), view = (v, what) => { ok(v && v.cam, what + ': a picture'); for (const x of [...(v.lit || []), ...(v.off || []), ...(v.lift || [])]) ok(parts.includes(x), what + ': part ' + x); for (const x of v.keys || []) ok(keys.includes(x), what + ': button ' + x); for (const x of v.pins || []) ok(parts.includes(x) || keys.includes(x) || x === 'goal', what + ': name ' + x); };
  const NAMES = { one: '单杯', two: '双杯', water: '热水', steam: '蒸汽' };
  // The answers of every question stand in the same two places: yes on the left, no on the right, and at most two more under them.
  for (const [k, a] of Object.entries(d.asks)) { const at = key + ' ' + k, to = f.nodes[k].to.map(o => o[0]).filter(o => o !== 'unsure'); ok(to[0] === 'yes' && to[1] === 'no' && to.length <= 3, at + ': yes, no, and no more than one other'); view(a.view, at); for (const p of a.prep || []) { pair(p.q, at); pair(p.tip, at); pair(p.ok, at); src(p.src, at); view(p.view, at); } if (a.q) pair(a.q, at); if (a.tip) pair(a.tip, at); for (const o of Object.keys(a.chip || {})) { ok(F.answer(f.nodes[k], o), at + ': answer ' + o); pair(a.chip[o].slice(1), at); } for (const o of Object.keys(a.say || {})) { ok(F.answer(f.nodes[k], o), at + ': answer ' + o); pair(a.say[o], at + ' say', 3); } }
  for (const [k, j] of Object.entries(d.jobs)) {
    const at = key + ' ' + k; pair(j.name, at); pair(j.test.q, at); pair(j.test.tip, at); if (j.plan) { pair(j.plan.q, at); src(j.plan.src, at); j.plan.why.forEach(w => pair(w.slice(1), at)); j.plan.need.forEach(w => pair(w, at)); ok(M.S[j.plan.src[0]] && (j.plan.src[0] === f.manual || j.plan.general), at + ': general advice is marked as such'); }
    j.steps.forEach((s, i) => { const w = at + ' ' + (i + 1); pair(s.s, w, 4); pair(s.q, w); pair(s.tip, w); pair(s.ok, w); src(s.src, w); view(s.view, w); if (s.no) { pair(s.no[0], w); pair(s.no[1], w); if (s.no[2] && s.no[2].b) pair(s.no[2].b, w); if (s.no[2] && s.no[2].out) pair(s.no[2].out, w, 3); }
      // A button named in the words is the one that is coloured, and the other way round.
      for (const x of s.view.keys || []) ok(s.q[0].includes('“' + NAMES[x] + '”'), w + ': coloured but not named: ' + x); for (const x in NAMES) if (s.q[0].includes('“' + NAMES[x] + '”')) ok((s.view.keys || []).includes(x), w + ': named but not coloured: ' + x); });
    ok(f.nodes[k].to.length <= 3 && f.nodes[k].to.filter(o => o[3] === 'solved').length === 1, at + ': fixed, not fixed, and no more than one other'); for (const o of f.nodes[k].to) if (o[3] !== 'solved') { ok(j.say && j.say[o[0]], at + ': what to tell a shop after ' + o[0]); ok(j.chip && j.chip[o[0]], at + ': a short note after ' + o[0]); }
  }
  flat(d, s => ok(!/undefined|null/.test(s), key + ': ' + s));

  // Every way through, screen by screen, as a reader would press it.
  const ends = new Set(); let ways = 0;
  const go = trail => {
    const to = F.walk(f, trail).at, st = { cat, model, id, view: f.nodes[to] ? 'entry' : to, trail, past: [] }, x = L.screen(st);
    if (!x.k) { ways++; ends.add(x.kind); if (x.kind === 'send') for (const l of [0, 1, 2]) { const s = L.message(x, l); ok(s.length > 60 && !/undefined|null/.test(s), key + ': message ' + JSON.stringify(trail)); } return; }
    if (x.n.kind === 'ask') { const p = (x.ask.prep || []).length; ok(x.kind === (p ? 'prep' : 'ask'), key + ' ' + x.k + ' opens'); for (let i = 0; i < p; i++) L.act.prepOk(L.screen(st)); ok(L.screen(st).kind === 'ask', key + ' ' + x.k + ' asks after getting ready'); ok(L.most(f, x.k) >= 1, 'count'); }
    else {
      ok(x.kind === (x.job.plan ? 'plan' : 'step'), key + ' ' + x.k + ' opens'); if (x.job.plan) { ok(L.reasons(x).length, key + ' ' + x.k + ': a reason for ' + JSON.stringify(trail)); L.act.begin(x); }
      for (let i = 0; i < x.job.steps.length; i++) { const y = L.screen(st); ok(y.kind === 'step' && y.s.i === i, key + ' ' + x.k + ': step ' + (i + 1)); y.s.phase = 'test'; ok(L.screen(st).kind === 'step', key + ' ' + x.k + ': no try before step ' + (i + 1) + ' is done'); L.act.stepOk(L.screen(st)); }
      ok(L.screen(st).kind === 'test', key + ' ' + x.k + ': the try comes last');
    }
    for (const o of [...x.n.to, ...(F.canSkip(x.n) ? [F.SKIP] : [])]) go([...trail, [x.k, o[0]]]);
  };
  go([]); ok(ends.has('ok') && ends.has('send'), key + ': ends fixed or with a message'); console.log(key, ways, 'ways through');
}
{ // One reader: list and single steps share what is done, going back undoes it, a changed answer forgets it, and leaving early says so.
  const st = { cat: 'coffee', model: 'bes450', id: 'noflow', view: 'entry', past: [], trail: [['tank', 'yes'], ['blink', 'no'], ['bare', 'no'], ['hot', 'no'], ['prime', 'no']] }; let x = L.screen(st); ok(x.k === 'clean' && x.kind === 'plan' && L.again(x), 'the next plan after the first did not help'); ok(/反复/.test(L.reasons(x)[0][1]), 'and it says why now');
  L.act.list(x); for (const i of [0, 1, 4, 5, 6, 7]) L.act.tick(L.screen(st), i); L.act.test(L.screen(st)); ok(L.screen(st).kind === 'all', 'the list cannot be tried with two steps open'); L.act.begin(L.screen(st)); x = L.screen(st); ok(x.kind === 'step' && x.s.i === 2, 'one at a time goes on at the first open step');
  L.act.stepOk(x); L.act.stepOk(L.screen(st)); ok(L.screen(st).kind === 'test', 'then the try'); L.act.back(L.screen(st)); ok(L.screen(st).kind === 'step' && L.left(L.screen(st)) === 1, 'back opens the last step again');
  { const y = { ...st, line: null, trail: [...st.trail] }; let z = L.screen(y); L.act.list(z); L.act.tick(z, 0); L.act.stuck(L.screen(y)); z = L.screen(y); ok(z.kind === 'step' && z.s.i === 1 && !z.s.help, 'a step without help opens as it is'); for (const i of [1, 2, 3]) L.act.tick(z, i); L.act.stuck(L.screen(y)); z = L.screen(y); ok(z.s.i === 4 && z.s.help, 'stuck: the first open step with its help');
    const end = z.job.steps[4].no[2]; z.line.note = end.out; y.trail.push(['clean', 'skip']); y.view = 'hand'; const s = L.message(L.screen(y), 0); ok(/not completed/.test(s) && /no liquid came out/.test(s) && !/ran through/.test(s), 'no liquid: the message never says it was descaled'); y.trail.pop(); y.view = 'entry'; ok(!L.screen(y).line.note, 'and going back forgets it'); }
  st.trail = st.trail.slice(0, 3); ok(L.screen(st).k === 'hot' && !st.line.in.clean, 'an answer taken back forgets the steps that rested on it');
  st.trail.push(['hot', 'yes']); x = L.screen(st); L.act.out(x); x = L.screen(st); const s = L.message(x, 0); ok(x.kind === 'send' && /repaired/.test(s) && /does come out/.test(s) && !/wiped|descale/.test(s), 'sent early: only what was seen, nothing that was not done'); L.act.back(x); ok(L.screen(st).kind === 'plan', 'and back to the plan');
  ok(!L.has({ ...st, view: 'danger' }) && !L.has({ ...st, view: 'decide' }) && !L.has({ ...st, model: 'bes500' }) && !L.has({ ...st, model: '' }), 'only where it is ready');
}
console.log(`${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
