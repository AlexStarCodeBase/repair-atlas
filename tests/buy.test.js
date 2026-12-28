// "What to buy" (app/buy.js, buy-data.js): every entry has what the card needs, and the laundry guide asks for the right supply. Run: node tests/buy.test.js
const B = require('../app/buy.js'), D = require('../app/buy-data.js'), C = require('../app/care.js'), CJK = /[一-鿿]/;
let n = 0, bad = 0; const ok = (v, ...m) => { n++; if (!v) { bad++; console.log('FAIL', ...m); } };
const seen = new Set(); for (const p of B.packs()) for (const [id, x] of Object.entries(p.items)) {
  ok(!seen.has(id), id, 'is used once'); seen.add(id);
  for (const k of ['name', 'say', 'not', 'mind']) if (x[k] || ['name', 'say'].includes(k)) ok(x[k] && x[k].length === 2 && CJK.test(x[k][0]) && x[k][1] && !CJK.test(x[k][1]) && !/[—–]/.test(x[k].join('')), id, k, 'in both languages');
  ok(x.say[1].split(/\s+/).length <= 30 && x.name[1].length <= 20 && x.name[0].length <= 9, id, 'is short enough'); ok(x.find && !CJK.test(x.find), id, 'has English words to search for'); ok((x.src || []).every(k => p.S[k] && /^https:/.test(p.S[k][1])), id, 'names sources that exist');
}
ok(/^https:\/\/www\.google\.com\/search\?q=wool/.test(B.link(B.find('wool'))) && B.text(B.find('wool'), 1) === B.find('wool').say[1], 'what is copied and searched');
ok(B.text({ say: ['刷子。', 'A brush.'], fit: true }, 1, 'LG WM4370H') === 'A brush. To fit: LG WM4370H.' && /q=brush%20LG%20WM4370H$/.test(B.link({ find: 'brush', fit: true }, 'LG WM4370H')), 'the model is added to what has to fit');

// Every plan of the laundry guide
for (const k of C.D.KINDS) for (const label of C.LABEL) for (const [soil, stain] of C.SOIL.flatMap(x => x === 'stain' ? C.D.STAINS.map(y => ['stain', y.id]) : [[x, null]])) {
  const s = { ...C.fresh(), kind: k.id, label, soil, stain, washer: 'any' }, p = C.plan(s), ids = B.laundry(s, p, k), who = [k.id, label, stain || soil].join('/'); ok(ids.every(B.find), who, 'supplies that exist', ids); if (p.stop) { ok(!ids.length || k.id === 'leather', who, 'nothing to buy where nothing is washed'); continue; }
  ok(ids.length, who, 'has a detergent'); ok(p.steps.every(x => B.laundry(s, p, k, x).every(y => ids.includes(y))), who, 'the plan lists what its steps need');
  if (k.id === 'wool' || k.id === 'silk') ok(ids[0] === k.id && !ids.some(y => ['enzyme', 'oxy', 'remover', 'he'].includes(y)), who, 'no enzymes and no bleach on wool or silk', ids); if (k.id === 'acetate') ok(!ids.includes('alcohol'), who, 'no alcohol on acetate'); if (k.id === 'shell') ok(!ids.includes('stain'), who, 'GORE-TEX rules out stain removers');
}
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
