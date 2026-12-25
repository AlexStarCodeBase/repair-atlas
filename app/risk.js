// The one check that runs before any search result, part shortcut or web lookup. Each section's risk() decides what is dangerous;
// this only asks every section and picks whose warning to show, so a coffee machine shock never gets the advice for a moving car.
(function (root) {
  const NAMES = {
    coffee: /咖啡|意式|蒸汽(棒|管)|奶泡|手柄|冲煮|磨豆|水箱盖?漏|\bespresso\b|\bcoffee\b|\bportafilter\b|\bsteam wand\b|\bgroup ?head\b|\bbrew/i,
    car: /车|发动机|引擎|油门|方向盘|轮胎|变速箱|汽油|排气管|\b(car|truck|suv|van|vehicle|engine|hood|bonnet|t[iy]res?|dashboard|brakes?|steering|gasoline)\b/i
  };
  // cat = the open section, apis = { section: its data and risk() }. Returns null or { from: section whose warning fits, kind }.
  // live = the model chosen is electric or a hybrid. Water it was driven through is then never only the story behind another question.
  function check(question, cat, apis, live) {
    if (live && apis[cat].waded && apis[cat].waded(question)) return { from: cat, kind: 'flood' };
    const named = Object.keys(apis).filter(c => NAMES[c].test(question)), covers = c => apis[c].covers || [];
    const own = apis[cat].risk(question);
    // A fire is handled one way at an outlet and another way in a car, and both sections see it.
    if (own && own.kind === 'fire') return { from: named.length === 1 ? named[0] : cat, kind: 'fire' };
    if (own && own.kind) return { from: cat, kind: own.kind };
    const others = Object.keys(apis).filter(c => c !== cat).map(c => ({ c, r: apis[c].risk(question) })).filter(o => o.r && !((o.r.kind === 'wet' || o.r.vague) && !NAMES[o.c].test(question)));   // a wet cord typed among the cars is about the car, and "it won't stop" typed among the coffee machines is not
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
