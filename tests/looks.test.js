// Drawings of each problem, plain words for each part, and links between answers. Run: node tests/looks.test.js
const L = require('../app/looks.js'), K = { coffee: require('../app/kb.js'), car: require('../app/cars-kb.js'), printer: require('../app/printer-models.js'), ebike: require('../app/ebike-models.js'), vacuum: require('../app/vacuum-models.js'), dish: require('../app/dish-models.js'), wash: require('../app/wash-models.js'), dryer: require('../app/dryer-models.js'), fridge: require('../app/fridge-models.js'), range: require('../app/range-models.js') }; require('../app/pod-pics.js'); require('../app/printer-pics.js'); require('../app/ebike-pics.js'); require('../app/vacuum-pics.js'); require('../app/dish-pics.js'); require('../app/wash-pics.js'); require('../app/dryer-pics.js'); require('../app/fridge-pics.js'); require('../app/range-pics.js'); require('../app/cars-models.js');
let n = 0, bad = 0; const ok = (x, ...m) => { n++; if (!x) { bad++; console.log('FAIL', ...m); } };
for (const c in K) {
  for (const id in L.LOOKS[c]) {
    const a = L.look(c, id), b = L.look(c, id, true); ok(/<(path|circle|rect)/.test(a) && /<(path|circle|rect)/.test(b) && !/undefined|NaN/.test(a + b), c, id, 'drawing'); ok(a !== b, c, id, 'both drawings are the same');
    ok(/[\u4e00-\u9fff]/.test(L.right(c, id, 0)) && L.right(c, id, 1) && !/[\u4e00-\u9fff]/.test(L.right(c, id, 1)), c, id, 'both languages');
  }
  for (const e of K[c].KB) ok(L.look(c, e.id), c, e.id, 'needs a drawing in looks.js');
  for (const p in K[c].PARTS) ok(L.about(c, p, 0) && L.about(c, p, 1), c, p, 'needs a plain sentence in looks.js');
  const used = new Set(), titles = new Set();
  for (const m of [null, ...K[c].MODELS]) for (const e of K[c].kbFor(m && m.id)) {
    titles.add(e.zh[0]);
    e.zh[2].forEach((s, i) => { const more = k => i ? '' : ' ' + (k ? e.en : e.zh)[1]; for (const [k, x] of [[0, s + more(0)], [1, e.en[2][i] + more(1)]]) for (const w of L.words(c, x, k)) { used.add(L.WORD.find(q => q[3 + k] === w.name)[3]); ok(w.text && !/undefined|NaN/.test(w.pic), c, w.name); }
      const kb = K[c].kbFor(m && m.id), to = L.next(c, s, e.id, id => kb.some(x => x.id === id)); if (/照“怎么除垢”做/.test(s)) ok(/^[ap]descale$/.test(to), e.id, 'descaling has no button'); if (to) ok(kb.some(x => x.id === to) && to !== e.id, c, e.id, 'opens a missing answer', to); });
  }
  for (const w of L.WORD) if (w[0] === c) ok(used.has(w[3]), c, w[3], 'never appears in a step');
}
for (const id of L.LAMPS) ok(K.car.KB.some(e => e.id === id), id, 'lamp without an answer');
// A step that names another answer must offer it.
ok(L.next('coffee', K.coffee.KB.find(e => e.id === 'slow').zh[2][4], 'slow') === 'noflow', 'slow to noflow'); ok(L.next('car', K.car.KB.find(e => e.id === 'nostart').zh[2][1], 'nostart') === 'jump', 'nostart to jump');
ok(L.next('car', K.car.KB.find(e => e.id === 'tpms').zh[2][0], 'tpms') === 'flat', 'tpms to flat');
// How people say it without knowing any part names.
const SAY = { coffee: { noflow: ['the thing where coffee comes out is dry'], steam: ['no foam', 'milk doesnt get foamy', '打不出泡', '奶没有泡'], slow: ['coffee comes out slowly', '咖啡只滴几滴'], under: ['puddle under machine', '桌子上都是水'], lock: ['the round metal thing wont go in'], descale: ['there is white crust inside', '里面有白色的东西'], nopower: ['wont start'] },
  car: { mil: ['yellow light looks like an engine', '黄灯像发动机'], tpms: ['light shaped like horseshoe'], acwarm: ['空调不凉'], flat: ['tire looks flat'], nostart: ['wont start', '没法启动', 'nothing happens when i turn the key'] } };
for (const c in SAY) for (const id in SAY[c]) for (const q of SAY[c][id]) { const r = K[c].search(q, null, K[c].KB); ok(r.hits[0] && r.hits[0].e.id === id, c, q, 'got', r.hits.map(h => h.e.id)); }
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
