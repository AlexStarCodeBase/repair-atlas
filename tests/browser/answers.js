// The group `answers`: no answer may lead to an empty page. Every answer of every check is clicked in the real page, along with leaving a step out, going back,
// changing an earlier answer, "still not fixed", and the step lists and information pages that have no questions. It runs before every publish.
// Checks that branch the same way are clicked through once; every other model's copy is still opened and answered once.
const path = require('path');

const SECTION = { cars: 'car', coffee: 'coffee', printers: 'printer', ebikes: 'ebike', vacuums: 'vacuum', dishwashers: 'dish', washers: 'wash', dryers: 'dryer', refrigerators: 'fridge', ranges: 'range' };

// What there is to click: { full: [distinct checks], rest: [the other models' copies], plain: [entries without questions] }, each as #address.
function work(APP) {
  const F = require(path.join(APP, 'cars-flows.js')); for (const f of ['auto-flows.js', 'pod-flows.js', 'sorts.js', 'printer-flows.js', 'ebike-flows.js', 'vacuum-flows.js', 'dish-flows.js', 'wash-flows.js', 'dryer-flows.js', 'fridge-flows.js', 'range-flows.js']) require(path.join(APP, f));
  const CAR = require(path.join(APP, 'cars-models.js')), COFFEE = require(path.join(APP, 'pod-models.js')), PRINTERS = require(path.join(APP, 'printer-models.js')), BIKES = require(path.join(APP, 'ebike-models.js')), VACS = require(path.join(APP, 'vacuum-models.js')), DISHES = require(path.join(APP, 'dish-models.js')), WASHERS = require(path.join(APP, 'wash-models.js')), DRYERS = require(path.join(APP, 'dryer-models.js')), REFRIGERATORS = require(path.join(APP, 'fridge-models.js')), RANGES = require(path.join(APP, 'range-models.js')), full = [], rest = [], plain = [], shapes = new Set(), lists = new Set();
  for (const [cat, A] of [['cars', CAR], ['coffee', COFFEE], ['printers', PRINTERS], ['ebikes', BIKES], ['vacuums', VACS], ['dishwashers', DISHES], ['washers', WASHERS], ['dryers', DRYERS], ['refrigerators', REFRIGERATORS], ['ranges', RANGES]]) for (const m of ['', ...A.MODELS.map(m => m.id)]) for (const e of A.kbFor(m || undefined)) {
    const f = F.flowOf(m, e.id, SECTION[cat]), at = `${cat}/${m || 'any'}/${e.id}`;
    if (!f) { const k = cat + e.id + JSON.stringify(e.zh); if (!lists.has(k)) { lists.add(k); plain.push(at); } continue; }
    const k = cat + e.id + !m + JSON.stringify([f.start, Object.entries(f.nodes).map(([id, n]) => [id, n.kind, n.left, n.to.map(o => [o[0], o[3]])])]);
    (shapes.has(k) ? rest : full).push(at); shapes.add(k);
  }
  return { full, rest, plain };
}

// Runs in the page. how = full | rest | plain. Gives back { n: answers clicked, bad: [what went wrong] }.
function probe({ at, how }) {
  const F = window.AtlasFlows, $ = s => document.querySelector(s), st = () => atlasState(), [sec, model, id] = at.split('/'), cat = { cars: 'car', printers: 'printer', ebikes: 'ebike', vacuums: 'vacuum', dishwashers: 'dish', washers: 'wash', dryers: 'dryer', refrigerators: 'fridge', ranges: 'range' }[sec] || sec, bad = []; let n = 0;
  const go = h => { history.replaceState(null, '', '#' + h); dispatchEvent(new PopStateEvent('popstate')); }, start = () => { go(sec); go(at); };
  const labelled = re => [...document.querySelectorAll('#out .chips button')].find(b => re.test(b.textContent)), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Whatever is on screen must say something and offer a way on, or be a clear end.
  const alive = () => { const s = st(), out = $('#out'), words = out ? out.innerText.trim().length : 0;
    if (window.pageErrors.length) return 'page error: ' + window.pageErrors[0]; if (words < 40) return 'empty page';
    // Words must stand on their own: no frame around nothing, and nothing the page failed to fill in.
    if (out && /(^|\s)(undefined|null|NaN|false)(\s|$)/.test(out.innerText)) return 'shows an empty value'; if ([...out.querySelectorAll('.pic, .shot')].some(e => !e.querySelector('svg'))) return 'an empty picture frame';
    if ($('.step-card.shots, .pickone') && [...document.querySelectorAll('.pickone button')].some(b => !b.innerText.trim())) return 'an answer without words';
    if (s.view === 'entry') return $('#out .pickone button, #out .act button, #out .step-card') || $('#back') && words > 80 ? '' : 'nothing to press'; if (s.view === 'solved') return $('[data-end=still]') ? '' : 'no "still not fixed"';
    if (s.view === 'hand') return $('.rec .ans') ? '' : 'no record at the end'; return s.view === 'danger' ? $('#out .warn') ? '' : 'no warning' : 'left the check: ' + s.view; };
  const tell = (where, what) => { if (what) bad.push(where + ': ' + what); return !what; };
  const nodeNow = () => { const s = st(), f = F.flowOf(s.model, s.id, s.cat); return f && s.view === 'entry' ? f.nodes[F.walk(f, s.trail).at] : null; };
  const click = a => { const now = nodeNow(), b = !now ? null : a === 'skip' ? $('.skip') : document.querySelectorAll('.pickone button')[now.to.findIndex(o => o[0] === a)]; if (b) b.click(); return !!b; };
  window.pageErrors.length = 0;

  if (how === 'plain') {
    for (const by of ['.next', '.skip']) { start(); if (!tell('opens', alive())) return { n, bad }; if (!$('#out ' + by)) break; // an information page has nothing to step through
      for (let i = 0; st().view === 'entry' && i < 25; i++) { const b = $('#out ' + by); n++; if (!b) { bad.push(by + ' is missing at step ' + (i + 1)); break; } b.click(); if (!tell(by + ' ' + (i + 1), alive())) break; } if (st().view !== 'hand') bad.push(by + ' never ends'); }
    start(); for (let i = 0; i < 25 && $('#out .next.go'); i++) $('#out .next.go').click();   // A list of steps to do in order can be "fixed" only at its last step.
    const fixed = $('#out .next') && $('#out .act button'); if (fixed) { n++; fixed.click(); tell('fixed', st().view === 'solved' ? alive() : 'does not end as fixed'); const still = $('[data-end=still]'); if (still) { still.click(); tell('still not fixed', alive()); } }
    return { n, bad };
  }
  const f = F.flowOf(model === 'any' ? '' : model, id, cat); if (!f) return { n, bad: ['no check here'] };
  if (how === 'rest') { go(at); if (!tell('opens', alive())) return { n, bad }; const a = f.nodes[f.start].to[f.nodes[f.start].to.length - 1][0]; n++; tell(f.start + '=' + a, click(a) ? alive() : 'no button'); return { n, bad }; }

  const way = { [f.start]: [] }; for (const q = [f.start]; q.length;) { const k = q.shift(); for (const o of f.nodes[k].to) if (f.nodes[o[3]] && !way[o[3]]) { way[o[3]] = [...way[k], [k, o[0]]]; q.push(o[3]); } }
  start(); for (const k of Object.keys(f.nodes)) {
    if (!way[k]) { bad.push(k + ': no answer leads here'); continue; }
    const there = () => { const s = st(); return s.view === 'entry' && s.id === id && (s.model || 'any') === model && !s.past.length && same(s.trail, way[k]); };
    const walk = () => { if (there()) return true; start(); way[k].forEach(([, a]) => click(a)); return there(); };
    for (const a of [...f.nodes[k].to.map(o => o[0]), ...(F.canSkip(f.nodes[k]) ? ['skip'] : [])]) {
      n++; window.pageErrors.length = 0; const where = k + '=' + a, to = F.answer(f.nodes[k], a)[3]; if (!tell(where, walk() ? '' : 'cannot be reached: ' + JSON.stringify(st().trail))) continue;
      if (!tell(where, click(a) ? alive() : 'no button')) continue; let s = st();
      tell(where, (f.nodes[to] ? s.view === 'entry' && s.id === id && s.trail.length > way[k].length : to === 'solved' || to === 'hand' ? s.view === to : to.startsWith('goto:') ? s.view === 'entry' && s.id === to.slice(5) : s.view === 'danger') ? '' : `should go to ${to}, went to ${s.view} ${s.id}`);
      if (s.view === 'solved') { $('[data-end=still]').click(); tell(where + ', still not fixed', st().view === 'solved' ? 'stays on "fixed"' : alive()); walk(); click(a); s = st(); }
      if (s.view !== 'danger') { const b = labelled(/返回上一项|上一步|^Go back one|^Previous step/); if (tell(where, b ? '' : 'no way back')) { b.click(); s = st(); tell(where + ', back', alive() || (s.view === 'entry' && s.id === id && same(s.trail, way[k]) ? '' : 'lands somewhere else: ' + s.id + JSON.stringify(s.trail))); } }
      // Another check opens: leave out or do not know everything in it, and still come to an end.
      if (to.startsWith('goto:')) { click(a); for (let i = 0; st().view === 'entry' && i < 25; i++) { const x = nodeNow(), next = $('#out .act .next'); if (!x) { if (!next) break; next.click(); continue; } const o = F.canSkip(x) ? ['skip'] : x.to.find(o => o[0] === 'unsure') || x.to.find(o => !o[3].startsWith('goto:') && o[3] !== 'solved') || x.to[0]; if (!click(o[0]) || !tell(where + ', on to ' + o[0], alive())) break; } if (st().view === 'entry' && nodeNow()) bad.push(where + ': the next check never ends'); }
    }
    // Changing the first answer asks it again and drops what came after.
    if (way[k].length) { window.pageErrors.length = 0; walk(); const b = $('.given li button'); if (tell(k + ', change an answer', b ? '' : 'no button')) { b.click(); const s = st(); tell(k + ', change an answer', alive() || (s.id === id && !s.trail.length ? '' : JSON.stringify(s.trail))); } }
  }
  return { n, bad };
}

module.exports = async function (t, { APP, open }) {
  const W = work(APP), jobs = ['full', 'rest', 'plain'].flatMap(how => W[how].map(at => ({ at, how }))), count = { full: 0, rest: 0, plain: 0 }, failed = [], total = jobs.length;
  const watch = lang => open({ flat: true, lang, init: () => { window.pageErrors = []; addEventListener('error', e => { if (!/THREE|Script error/.test(e.message)) window.pageErrors.push(e.message); }); } });
  // Four pages side by side, half in English and half in Chinese.
  await Promise.all(['en', 'zh', 'en', 'zh'].map(async lang => {
    const g = await watch(lang);
    for (let j; (j = jobs.shift());) { const r = await g.evaluate(probe, j).catch(e => ({ n: 0, bad: [e.message.split('\n')[0]] })); count[j.how] += r.n; t.ok(!r.bad.length, j.at + ' (' + lang + ')', r.bad.slice(0, 5)); if (r.bad.length) failed.push(j.at); }
    await g.context().close();
  }));
  // Without the drawings: each one missing or broken. Every fifth check and list still works, and says all it has to in words.
  const some = [...W.full.filter((_, i) => i % 5 === 0).map(at => ({ at, how: 'full' })), ...W.plain.filter((_, i) => i % 5 === 0).map(at => ({ at, how: 'plain' }))]; let blank = 0;
  await Promise.all(['en', 'zh'].map(async lang => {
    const g = await watch(lang); blank += await g.evaluate(() => { const D = AtlasPics.D, all = Object.keys(D); all.forEach((k, i) => { if (i % 2) delete D[k]; else D[k] = () => { throw new Error('no drawing'); }; }); return all.length; });
    for (let j; (j = some.shift());) { const r = await g.evaluate(probe, j).catch(e => ({ bad: [e.message.split('\n')[0]] })); t.ok(!r.bad.length, 'no drawings: ' + j.at + ' (' + lang + ')', r.bad.slice(0, 5)); }
    t.ok(!await g.locator('.pickone .shot svg').count(), 'the drawings were really gone'); await g.context().close();
  })); t.ok(blank > 800, 'all drawings were taken away', blank);
  t.ok(W.full.length > 300 && count.full > 5000, 'enough was clicked', count); t.note('answers', { ...count, pages: total, failed: failed.length }); console.log('answers clicked', JSON.stringify(count), 'on', total, 'pages');
};
