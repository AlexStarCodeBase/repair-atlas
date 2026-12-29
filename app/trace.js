// Where every statement in the app comes from, for one model: which part, which check, which question, which source and page. It reads the
// data the page already uses (relations.js, flows.js and the model lists) and keeps every id as it is. The page shows part() under a chosen
// part; tests and tools/coverage.js use the rest to look for broken links and to say how far each model is covered.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./cars-flows.js') : root.AtlasFlows, R = typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks;
  const ENDS = ['solved', 'hand', 'stop', 'trip', 'tow', 'gas', 'fire', 'danger', 'radbat'];
  const flowsOf = model => Object.keys(F.FLOWS).filter(k => k.startsWith(model + '/')).map(k => k.slice(model.length + 1)).filter(id => F.flowOf(model, id));
  // What the sources say about one part of one model: the links, the checks that look at it and the problems that show there.
  function part(model, id) {
    const links = new Map(), checks = [], shows = [];
    for (const e of flowsOf(model)) {
      const f = F.flowOf(model, e); if (f.seen[0] === id) shows.push(e); if (Object.values(f.nodes).some(n => n.part === id)) checks.push(e);
      for (const k in f.nodes) for (const w of F.whyOf(f, k)) if (w && (w.from === id || w.to === id)) links.set(w.id + w.src, w);
    }
    return { links: [...links.values()], checks, shows };
  }
  // One guided check written out: every question with where to look, why, the source, and where each answer leads.
  function check(model, entry) {
    const f = F.flowOf(model, entry); if (!f) return null;
    return { model, entry, observed: f.seen[0], start: f.start, steps: Object.entries(f.nodes).map(([id, n]) => ({ id, kind: n.kind, part: n.part, picture: n.pic, ask: { zh: n.zh[0], en: n.en[0] },
      why: F.whyOf(f, id).map(w => w && ({ link: w.id, type: w.type, from: w.from, to: w.to, source: w.src, page: w.page, general: !!w.general })), answers: n.to.map(o => ({ id: o[0], zh: o[1], en: o[2], to: o[3], suggests: o[4] ? { zh: o[4][0], en: o[4][1] } : null })) })) };
  }
  // Everything wrong with one guided check of one model, as [code, where]. An empty list = nothing found.
  function faults(api, model, entry, f = F.FLOWS[model + '/' + entry], links = R.LINKS) {
    const out = [], bad = (code, at) => out.push([code, model + '/' + entry + (at ? '/' + at : '')]), m = api.modelOf(model), parts = m ? api.partsOf(m) : [], text = v => Array.isArray(v) && v.length === 2 && v.every(s => typeof s === 'string' && s.trim());
    if (!m) bad('model'); if (!api.kbFor(model).some(e => e.id === entry)) bad('entry');
    if (!parts.includes(f.seen[0])) bad('observed-part'); if (!f.nodes[f.start]) { bad('start'); return out; }
    for (const [id, n] of Object.entries(f.nodes)) {
      if (!parts.includes(n.part)) bad('part', id); if (!text(n.zh) || !text(n.en) || /[\u4e00-\u9fff]/.test((n.en || []).join(' '))) bad('translation', id);
      for (const w of n.why) { const l = R.link4(w, f.manual, links); if (!l) { bad('source', id); continue; } if (!api.S[l.src] || !/^https?:\/\//.test(api.S[l.src][1])) bad('source', id); if (!parts.includes(l.from) || !parts.includes(l.to)) bad('link-part', id); }
      if (!n.why.length) bad('source', id);
      for (const o of n.to) { if (!o[1] || !o[2]) bad('translation', id); if (!f.nodes[o[3]] && !ENDS.includes(o[3]) && !(o[3].startsWith('goto:') && api.kbFor(model).some(e => e.id === o[3].slice(5)))) bad('target', id + '/' + o[0]); }
      if (n.kind === 'ask' && !n.to.some(o => o[0] === 'unsure')) bad('no-unsure', id);
    }
    const seen = new Set(), walk = (id, path) => { if (!f.nodes[id]) return; if (path.includes(id)) return bad('loop', id); if (seen.has(id)) return; seen.add(id); f.nodes[id].to.forEach(o => walk(o[3], [...path, id])); };
    walk(f.start, []); for (const id in f.nodes) if (!seen.has(id)) bad('unreachable', id);
    return out;
  }
  // "Fitted to" links must not run in a circle. A part next to itself, such as a screen in its own group, is fine, and so are other kinds of link.
  function circles(links = R.LINKS) {
    const up = {}; for (const r of Object.values(links)) if (r.type === 'part_of' && r.from !== r.to) (up[r.from] = up[r.from] || new Set()).add(r.to);
    const out = []; for (const a in up) { const seen = new Set(), go = x => { for (const y of up[x] || []) { if (y === a) out.push(a); else if (!seen.has(y)) { seen.add(y); go(y); } } }; go(a); } return [...new Set(out)];
  }
  // How far one check can be relied on: 'model' = every reason is from the maker of this model, 'mixed' = some are general advice,
  // 'general' = none is from the maker, 'off' = a source was withdrawn and the check is not offered.
  function basis(model, entry) {
    const f = F.flowOf(model, entry); if (!f) return F.FLOWS[model + '/' + entry] ? 'off' : 'none';
    const w = Object.keys(f.nodes).flatMap(k => F.whyOf(f, k)); return w.every(x => !x.general) ? 'model' : w.every(x => x.general) ? 'general' : 'mixed';
  }
  const api = { flowsOf, part, check, faults, circles, basis };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasTrace = api;
})(typeof self !== 'undefined' ? self : this);
