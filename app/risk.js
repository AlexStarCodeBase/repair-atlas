// The one check that runs before any search result, part shortcut or web lookup. Each section's risk() decides what is dangerous;
// this only asks every section and picks whose warning to show, so a coffee machine shock never gets the advice for a moving car.
(function (root) {
  const SECTIONS = typeof module !== 'undefined' ? require('./sections.js') : root.AtlasSections;
  // cat = the open section, apis = { section: its data and risk() }. Returns null or { from: section whose warning fits, kind }.
  // live = the model chosen is electric or a hybrid. Water it was driven through is then never only the story behind another question.
  function check(question, cat, apis, live) {
    if (live && apis[cat].waded && apis[cat].waded(question)) return { from: cat, kind: 'flood' };
    const named = Object.keys(apis).filter(c => SECTIONS.names(c, question, cat)), covers = c => apis[c].covers || [];
    // A section added later (own in sections.js) reads the lists of the older ones too (covers) and knows its own harmless phrases, so its word is final when it
    // is the only one the question names. And while it is open, an older section speaks up only when it is named.
    const mine = c => SECTIONS.get(c).own;
    if (named.length === 1 && mine(named[0]) && named[0] !== cat) { const r = apis[named[0]].risk(question); return r ? { from: named[0], ...(r.kind && { kind: r.kind }) } : null; }
    const own = apis[cat].risk(question);
    // A fire is handled one way at an outlet and another way in a car, and both sections see it.
    if (own && own.kind === 'fire') return { from: named.length === 1 ? named[0] : cat, kind: 'fire' };
    // Brakes that fail are read by the e-bikes and the cars alike: the one that is named gives its own advice, also while the other is open.
    if (own && own.kind && mine(cat) && named.length === 1 && named[0] !== cat && (apis[named[0]].risk(question) || {}).kind === own.kind) return { from: named[0], kind: own.kind };
    if (own && own.kind) return { from: cat, kind: own.kind };
    const others = Object.keys(apis).filter(c => c !== cat && !(mine(cat) && covers(cat).includes(c) && !named.includes(c))).map(c => ({ c, r: apis[c].risk(question) })).filter(o => o.r && !((o.r.kind === 'wet' || o.r.vague) && !SECTIONS.names(o.c, question, cat)));   // a wet cord typed among the cars is about the car, and "it won't stop" typed among the coffee machines is not
    // A named emergency, such as failed brakes, comes first wherever it was typed.
    const urgent = others.find(o => o.r.kind); if (urgent) return { from: urgent.c, kind: urgent.r.kind };
    // A section that also reads another one's list knows its own harmless phrases ("burning oil"), so its word is final when it is the
    // one open or the only one named.
    const judge = covers(cat).length ? cat : named.length === 1 && covers(named[0]).includes(cat) ? named[0] : null;
    if (judge && !apis[judge].risk(question)) return null;
    if (!own && !others.length) return null;
    // A general danger belongs to the machine the question names, or else to the section that is open.
    const from = named.length === 1 ? named[0] : cat;
    if (from === cat && own) return { from };
    return { from: others.some(o => o.c === from) ? from : own ? cat : others[0].c };
  }
  const api = { check };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasRisk = api;
})(typeof self !== 'undefined' ? self : this);
