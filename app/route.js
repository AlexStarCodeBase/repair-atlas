// The address of what is on screen: #section, #section/model or #section/model/problem, such as #cars/camry/nostart ("any" = no model chosen).
// It never holds what the reader typed. Unknown names are dropped, so an old or mistyped link still opens the closest page there is.
(function (root) {
  const NAME = Object.fromEntries((typeof module !== 'undefined' ? require('./sections.js') : root.AtlasSections).LIST.map(s => [s.id, s.at]));
  const make = (cat, model, id) => '#' + [NAME[cat], ...(id ? [model || 'any', id] : model ? [model] : [])].join('/');
  // packs = { section: api }. null = the address names no section.
  function read(hash, packs) {
    const [name, model, id] = String(hash || '').replace(/^#\/?/, '').split('/'), cat = Object.keys(NAME).find(c => NAME[c] === name); if (!cat || !packs[cat]) return null;
    const api = packs[cat], m = api.modelOf(model) ? model : ''; return { cat, model: m, id: id && (m || model === 'any') && api.kbFor(m).some(e => e.id === id) ? id : null };
  }
  const api = { make, read };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasRoute = api;
})(typeof self !== 'undefined' ? self : this);
