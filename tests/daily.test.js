// The first line people read must not say more than the page and its sources do: when a fluid is due, whether a tire can be mended, how a machine shows it is hot, and what its own manual asks for before it is put away.
const C = require('../app/cars-models.js'), K = require('../app/models.js');
let n = 0, bad = 0; const ok = (v, ...a) => { n++; if (!v) { bad++; console.log('FAIL', ...a); } };
const car = (m, id) => C.kbFor(m).find(e => e.id === id), pot = (m, id) => K.kbFor(m).find(e => e.id === id);
// Hondas and the Acura count for themselves, but their tables also say when the code comes too late.
for (const [m, zh, en] of [['crv', '每 25,000 英里', 'every 25,000 miles'], ['civic', '每 25,000 英里', 'every 25,000 miles'], ['accord', '每 25,000 英里', 'every 25,000 miles'], ['crvh', '每 47,500 英里（约 7.6 万公里）或 3 年', 'every 47,500 miles or 3 years'], ['accordh', '每 47,500 英里（约 7.6 万公里）或 3 年', 'every 47,500 miles or 3 years'], ['mdx', '先在 7,500 英里', 'at 7,500 miles, then every 15,000']]) {
  const e = car(m, 'due'), z = e.zh[2].find(s => /变速箱油/.test(s)), x = e.en[2].find(s => /fluid (is|are) normally due|fluid is normally/i.test(s));
  ok(z && /通常/.test(z) && z.includes(zh) && /山区/.test(z), m, 'due zh', z); ok(x && x.includes(en) && /mountains/.test(x), m, 'due en', x); ok(!/才需要换|only when a 3/.test(JSON.stringify([e.zh, e.en])), m, 'says only when');
}
ok(!/变速箱油[^。]*[。]例外/.test(car('mdx', 'due').zh[2].join('')), 'mdx: the exception is for its rear differential');
// Nobody can promise a repair before the tire is off.
for (const m of [null, ...C.MODELS.map(m => m.id)]) { const e = car(m, 'patch'); if (e) { ok(/拆下来看过里面/.test(e.zh[1]) && !/就能补/.test(e.zh[1]), m, 'patch zh', e.zh[1]); ok(/look inside/.test(e.en[1]) && !/^It can be repaired/.test(e.en[1]), m, 'patch en', e.en[1]); } }
// The Bambino manual names the 1 CUP light only for the first rinse.
for (const e of K.kbFor('bes450')) ok(!/(等|直到)“1 杯”键的灯(亮|亮着)|1 CUP button (lights up|is lit)/.test(e.id === 'first' ? '' : JSON.stringify([e.zh, e.en])), 'bes450', e.id, 'waits for a light the manual does not name');
ok(/第一次插电冲洗/.test(pot('bes450', 'warm').zh[2][0]), 'bes450 warm');
// Putting it away: in the order in which it is done. The rinse needs a machine that is on, so it comes before the plug is pulled, and is marked as ours.
for (const [m, src, beans] of [['bes450', 'BES450'], ['bes500', 'BES500'], ['bes870', 'BES870', 1], ['bes878', 'BES878', 1], ['bes880', 'BES880', 1]]) {
  const e = pot(m, 'store'), z = e.zh[2], x = e.en[2]; ok(e.src[0] === src, m, 'store source', e.src); ok(/还开着/.test(z[0]) && /跳过/.test(z[0]) && /still on/.test(x[0]) && /^关机，拔掉插头/.test(z[1]) && /水箱和接水盘/.test(z[2]) && /直立/.test(z[3]) && /不要压/.test(z[3]) && !z.slice(2).some(s => /关机前/.test(s)), m, 'store order', z);
  for (const i of [0, 4]) ok(/通用做法/.test(z[i]) && /general practice/.test(x[i]), m, 'store: a step of ours not marked', z[i]); ok(/豆仓/.test(z[2]) === !!beans && /hopper/.test(x[2]) === !!beans, m, 'store: beans', z[2]);
}
ok(pot('e24', 'store').src.every(s => !/BES/.test(s)), 'e24 store');
{ // With the manual withdrawn the page falls back to the general version, on a fresh load as after an edit of held.js.
  for (const k of Object.keys(require.cache)) if (/[\\/]app[\\/]/.test(k)) delete require.cache[k];
  require('../app/held.js').WITHDRAWN.add('BES450'); const e = require('../app/models.js').kbFor('bes450').find(e => e.id === 'store'); ok(!e.src.includes('BES450') && !/你的手册没有要求/.test(e.zh[2].join('')), 'store: withdrawn manual still named', e.src); }
// A belt that rubs is a question with an answer, not an emergency. Belts round a neck are in risk.test.js.
for (const q of ['安全带只是蹭脖子，有点磨皮', '安全带太高，老磨脖子', 'My seat belt rubs my neck', 'seat belt is chafing my neck a bit']) for (const m of ['camry', 'modely', 'ioniq5']) { const r = C.search(q, null, C.kbFor(m)), h = r.hits[0]; ok(!r.danger && h && h.e.id === 'beltneck', m, q, r.danger, h && h.e.id); }
console.log(`${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
