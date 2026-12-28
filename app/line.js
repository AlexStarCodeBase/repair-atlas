// The guided line, rules only: which screen comes next. It walks the same check as the ordinary page (flows.js) and adds the plan, one act per screen, and the try at the end.
// Nothing here draws or knows a machine: the words come from line-data.js. st is the page's own state; st.line keeps, for every question or job, how far the reader is in it.
(function (root) {
  const node = typeof module !== 'undefined', D = node ? require('./line-data.js') : root.AtlasLineData, F = node ? require('./flows.js') : root.AtlasFlows;
  const VIEWS = ['entry', 'solved', 'hand'];
  const of = st => D.of(st.cat, st.model, st.id), flowOf = st => F.flowOf(st.model, st.id, st.cat);
  // A check gets the line only when every question and every job in it has what it needs. Otherwise the ordinary page stays.
  const whole = (d, f) => !!d && !!f && Object.entries(f.nodes).every(([k, n]) => n.kind === 'ask' ? !!d.asks[k] : !!d.jobs[k]) && !Object.values(f.nodes).some(n => n.to.some(a => a[3] !== 'solved' && a[3] !== 'hand' && !f.nodes[a[3]]));
  const has = st => VIEWS.includes(st.view) && !(st.past || []).length && whole(of(st), flowOf(st));

  // How far the reader is in one question or job: phase = prep, ask / plan, step, all, test; i = which act; done = the acts that were confirmed.
  const start = (d, f, k) => { const job = d.jobs[k]; return f.nodes[k].kind === 'ask' ? { phase: (d.asks[k].prep || []).length ? 'prep' : 'ask', i: 0 } : { phase: job.plan ? 'plan' : 'step', i: 0, done: job.steps.map(() => false) }; };
  // The place in the line now. What belongs to an answer that was taken back is dropped, so nothing counts as done that rests on it.
  function at(st) {
    const d = of(st), f = flowOf(st), w = F.walk(f, st.trail), on = new Set([w.at, ...w.trail.map(x => x[0])]), line = st.line = st.line || { in: {}, out: false };
    for (const k of Object.keys(line.in)) if (!on.has(k)) delete line.in[k];
    const k = f.nodes[w.at] ? w.at : null, s = k ? line.in[k] = line.in[k] || start(d, f, k) : null;
    return { d, f, k, n: k && f.nodes[k], s, line, trail: w.trail, job: k && d.jobs[k], ask: k && d.asks[k] };
  }
  const left = job => s => job.steps.length - s.done.filter(Boolean).length;
  // What is on screen: say / check / plan / do / try, and at the end ok or send.
  function screen(st) {
    const x = at(st); if (st.view !== 'hand' && !x.line.out) x.line.note = null; if (st.view === 'solved') return { ...x, kind: 'ok' }; if (st.view === 'hand' || x.line.out) return { ...x, kind: 'send' };
    if (x.n.kind === 'ask') return { ...x, kind: x.s.phase === 'prep' ? 'prep' : 'ask', step: x.s.phase === 'prep' ? x.ask.prep[x.s.i] : null };
    // Trying it comes only after every act was confirmed, whatever the state says.
    if (x.s.phase === 'test' && left(x.job)(x.s)) Object.assign(x.s, { phase: 'step', i: x.s.done.indexOf(false) });
    return { ...x, kind: x.s.phase, step: x.s.phase === 'step' ? x.job.steps[x.s.i] : null };
  }
  const STAGE = { prep: 1, ask: 1, plan: 2, step: 3, all: 3, test: 4, ok: 4, send: 4 }, stage = s => s.kind === 'send' && s.line.out ? 2 : STAGE[s.kind];

  // --- moves inside one question or job. They change st.line only; the answers themselves go through the page. ---
  const act = {
    prepOk(x, skip) { if (skip || x.s.i + 1 >= x.ask.prep.length) x.s.phase = 'ask'; else x.s.i++; x.s.help = false; },
    begin(x) { const i = x.s.done.indexOf(false); Object.assign(x.s, { phase: i < 0 ? 'test' : 'step', i: Math.max(0, i), help: false }); },
    stepOk(x) { x.s.done[x.s.i] = true; const i = x.s.done.indexOf(false); Object.assign(x.s, i < 0 ? { phase: 'test' } : { i }, { help: false }); },
    // From the list to the first step that is still open, with its help: for a step that will not work.
    stuck(x) { act.begin(x); x.s.help = x.s.phase === 'step' && !!x.job.steps[x.s.i].no; },
    list(x) { Object.assign(x.s, { phase: 'all', help: false }); },
    tick(x, i) { x.s.done[i] = !x.s.done[i]; },
    test(x) { if (!left(x.job)(x.s)) x.s.phase = 'test'; },
    help(x) { x.s.help = true; }, out(x, note) { x.line.out = true; x.line.note = note || null; },
    // One screen back inside the same question or job. False = the screen before belongs to an earlier answer.
    back(x) {
      if (x.line.out) { x.line.out = false; x.line.note = null; return true; } const s = x.s; if (!s) return false; s.help = false;
      if (s.phase === 'ask' && (x.ask.prep || []).length) { Object.assign(s, { phase: 'prep', i: x.ask.prep.length - 1 }); return true; } if (s.phase === 'prep' && s.i) { s.i--; return true; }
      if (s.phase === 'test') { s.phase = 'step'; s.i = x.job.steps.length - 1; s.done[s.i] = false; return true; }
      if (s.phase === 'all') { act.begin(x); if (s.phase === 'test') Object.assign(s, { phase: 'step', i: x.job.steps.length - 1 }); return true; }
      if (s.phase === 'step') { if (s.i) { s.i--; s.done[s.i] = false; return true; } if (x.job.plan) { s.phase = 'plan'; return true; } }
      return false;
    }
  };
  // Questions still to come at most, this one included, until there is something to do.
  function most(f, k) { const n = f.nodes[k]; return !n || n.kind !== 'ask' ? 0 : 1 + Math.max(0, ...n.to.map(a => most(f, a[3]))); }
  // The second job after a first one did not help.
  const again = x => x.trail.some(([k]) => x.d.jobs[k] && x.d.jobs[k].plan);
  const said = (x, k, a) => x.trail.some(t => t[0] === k && t[1] === a), reasons = x => x.job.plan.why.filter(w => !w[0] || said(x, ...w[0]));
  // What is known so far, in a few words each: ['y' or 'n', 中文, English].
  const chips = x => x.trail.map(([k, a]) => ((x.d.asks[k] || x.d.jobs[k]).chip || {})[a]).filter(Boolean);
  // The message for the maker or a shop, from the reader's own answers only. lang = 0 English, 1 Español, 2 中文. What was not answered or not done is not mentioned.
  function message(x, lang) {
    const lines = x.trail.map(([k, a]) => ((x.d.asks[k] || x.d.jobs[k]).say || {})[a]).filter(Boolean).map(s => s[lang]);
    return [x.d.send.open[lang], ...lines, ...(x.line.note ? [x.line.note[lang]] : []), x.d.send[x.line.out && !x.line.note ? 'early' : 'end'][lang]].join(lang === 2 ? '' : ' ');
  }
  const skipped = x => x.trail.some(([k, a]) => F.undone(x.f.nodes[k], a));
  const api = { has, whole, at, screen, stage, act, most, again, reasons, chips, message, skipped, left: x => left(x.job)(x.s) };
  if (node) module.exports = api; else root.AtlasLine = api;
})(typeof self !== 'undefined' ? self : this);
