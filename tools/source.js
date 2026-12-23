// Where the figures of a model come from, and what depends on a source. For the people who keep the data; the page does not show this.
// node tools/source.js camry                 every key figure of one model: value, source, page, how it was checked and when
// node tools/source.js --hit camry           everything that rests on one source: figures, answers, guided checks
// node tools/source.js --hit camry/lug       every answer that shows one figure
// To take a wrong source or figure off the page, add it to WITHDRAWN or HELD in app/held.js. tests/held.test.js proves that nothing of it stays.
// tools/figures.json is written by cars/check-figures.js and coffee/check-figures.js in the private repository, which find each value in the stored original.
const C = require('../app/cars-models.js'), A = require('../app/pod-models.js'), F = require('../app/cars-flows.js'), REG = require('./figures.json'); require('../app/auto-flows.js'); require('../app/pod-flows.js');
const apis = [C, A], named = k => { const a = apis.find(x => x.S[k]); return a ? a.S[k] : null; };
function figures(id) {
  const api = apis.find(a => a.modelOf(id)); if (!api) return null; const m = api.modelOf(id);
  return api.FIGURES.map(k => { const g = api.figure(id, k), r = ((api === C ? REG.cars : REG.coffee)[id] || {})[k]; return g && { figure: k, value: g.value[1], src: g.src, shown: !!m[k], page: r ? r.page : null, how: r ? r.how : 'no number', checked: r ? r.checked : null }; }).filter(Boolean);
}
// Answers count for a model only when it has them; the ones every model shares are listed once, under "any".
function hit(what) {
  const [id, k] = what.split('/'), out = { figures: [], answers: [], checks: [] };
  if (k) { const api = apis.find(a => a.modelOf(id)), g = api && api.figure(id, k); if (!g) return null; for (const e of api.kbFor(id)) if (g.value.some((v, L) => JSON.stringify(e[L ? 'en' : 'zh']).includes(v))) out.answers.push(id + '/' + e.id); out.figures.push(what); return out; }
  if (!named(what)) return null;
  for (const m of C.MODELS) for (const f of C.FIGURES.concat('oilgrade')) { const g = C.figure(m.id, f); if (g && g.src === what) out.figures.push(m.id + '/' + f); }
  for (const m of A.MODELS) for (const f of A.FIGURES) { const g = A.figure(m.id, f); if (g && g.src === what) out.figures.push(m.id + '/' + f); }
  for (const api of apis) { const common = new Set(api.kbFor('').filter(e => e.src.includes(what)).map(e => e.id)); common.forEach(e => out.answers.push('any/' + e)); for (const m of api.MODELS) for (const e of api.kbFor(m.id)) if (e.src.includes(what) && (e.own || !common.has(e.id))) out.answers.push(m.id + '/' + e.id); }
  for (const key of Object.keys(F.FLOWS)) { const i = key.indexOf('/'), f = F.flowOf(key.slice(0, i), key.slice(i + 1)); if (f && F.sourcesOf(f).includes(what)) out.checks.push(key); }
  return out;
}
module.exports = { figures, hit };
if (require.main === module) {
  const [a, b] = process.argv.slice(2), stop = s => { console.log(s); process.exit(1); };
  if (a === '--hit') { const h = b && hit(b); if (!h) stop('Give a source key or model/figure.'); const s = named(b); if (s) console.log(s[0] + '\n' + s[1]); for (const k in h) console.log(k + ' ' + h[k].length + (h[k].length ? ': ' + h[k].join(' ') : '')); }
  else { const l = a && figures(a); if (!l) stop('Give the id of a model, or --hit and a source key.'); const m = C.modelOf(a) || A.modelOf(a); console.log(m.full + (m.basis ? ', ' + m.basis[1] : '')); for (const x of l) console.log([(x.shown ? '' : 'HELD ') + x.figure, x.value, named(x.src)[0], x.page ? (/^PDF/.test(x.page) ? '' : 'p. ') + x.page : 'no page', x.how, x.checked || ''].join(' | ')); }
}
