// Everyday wording finds the right answer. Run: node tests/says.test.js
const fs = require('fs'), path = require('path'), assert = require('assert'), at = f => path.join(__dirname, '..', f);
const API = { coffee: require(at('app/models.js')), car: require(at('app/cars-models.js')), printer: require(at('app/printer-models.js')), ebike: require(at('app/ebike-models.js')) }, SAYS = require(at('app/says.js')), M = require(at('app/match.js')), POD = require(at('app/pod-models.js'));
const ids = new Set([...API.car.KB, ...API.coffee.KB, ...API.car.MODELS.flatMap(m => API.car.kbFor(m.id)), ...POD.MODELS.flatMap(m => POD.kbFor(m.id)), ...API.printer.MODELS.flatMap(m => API.printer.kbFor(m.id)), ...API.ebike.KB, ...API.ebike.MODELS.flatMap(m => API.ebike.kbFor(m.id))].map(e => e.id));
// Every line belongs to an answer that exists, and "=id" borrows from one that has lines.
for (const c in SAYS) for (const id in SAYS[c]) { assert(id === '-' || ids.has(id), 'no such answer: ' + id); for (const l of SAYS[c][id].split('|')) { assert(l.trim(), 'an empty sentence in ' + id); if (l[0] === '=') assert(SAYS[c][l.slice(1)], id + ' borrows from ' + l); } }
const rows = fs.readFileSync(at('tests/says-check.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')), lines = new Set(Object.values(SAYS).flatMap(c => Object.values(c)).flatMap(s => s.split('|')));
let first = 0, three = 0; const wrong = [];
for (const [c, id, q] of rows) {
  assert(!lines.has(q), 'a question that measures the search must not teach it: ' + q);
  const r = API[c].search(q, null, API[c].kbFor('')), got = [...(r.hits || []), ...(r.guess || [])].map(h => h.e.id); if (got[0] === id) first++; else wrong.push(q + ' > ' + (got[0] || (r.danger ? 'danger' : 'nothing'))); if (got.slice(0, 3).includes(id)) three++;
}
// First measured at 68 of 76 with the right answer first.
assert(first >= rows.length * .86, `first ${first}/${rows.length}\n` + wrong.join('\n')); assert(three >= rows.length * .92, `first three ${three}/${rows.length}`);
// Roundabout questions. Many are hard, so the bar is lower, but an answer that opens by itself must be the right one.
{ const hard = fs.readFileSync(at('tests/says-hard.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')); let one = 0, top = 0; const opened = [];
  for (const [c, ids, q] of hard) { const id = ids.split('/'), hit = x => id.includes(x); assert(!lines.has(q), 'a question that measures the search must not teach it: ' + q); const r = API[c].search(q, null, API[c].kbFor('')), got = (r.hits.length ? r.hits : r.guess || []).map(h => h.e.id); if (hit(got[0])) one++; if (got.slice(0, 3).some(hit)) top++; if (r.hits.length && !r.ask && !hit(got[0])) opened.push(q + ' > ' + got[0]); }
  assert(one >= hard.length * .74 && top >= hard.length * .85, `roundabout: first ${one}, first three ${top} of ${hard.length}`); assert(opened.length <= hard.length * .015, 'wrong answers opened:\n' + opened.join('\n')); console.log(`roundabout: first ${one}/${hard.length}, first three ${top}/${hard.length}, wrong ones opened ${opened.length}`); }
// Prices, brakes and tailpipe smoke are questions, not emergencies; the same words with a real sign of danger still stop.
const risk = require(at('app/risk.js')), stop = (c, q) => !!risk.check(q, c, API);
for (const q of ['shop quoted me 1200 for brakes is that fair', '刹车报价合不合理', '排气管冒白烟', 'white smoke from exhaust', 'black smoke from tailpipe when accelerating', '手套箱卡住了', 'brake pedal cover fell off']) assert(!stop('car', q), 'stops: ' + q);
for (const q of ['刹车失灵修一下报价多少', 'is 1200 fair my brakes failed', '排气管冒火', '排气管冒白烟而且水温很高', 'exhaust smoke coming into the cabin', 'smoke from under the hood', '冒白烟', 'white smoke coming from my car', 'exhaust smoke and burning smell']) assert(stop('car', q), 'does not stop: ' + q);
// Everyday sentences from the outside review: the right answer always comes first, whatever new answers are added.
for (const [c, id, q] of [['car', 'headlight', '昨晚两只前灯全黑了'], ['car', 'headlight', "my headlights won't light up at dusk"], ['car', 'wipers', '雨刷来回扫还是一条条水痕'], ['car', 'acwarm', 'the car AC blows warm air only'], ['car', 'tpms', '胎压那个黄灯今天一直亮着'], ['car', 'wiperdead', "my windsheild wipers won't move"], ['car', 'brakenoise', '每次踩制动都吱吱响'], ['car', 'phone', "radio screen won't wake up"], ['car', 'belt', '安全带边缘总蹭我脖子'], ['car', 'nostart', '我按了启动键车就是打不着'], ['coffee', 'gasketleak', '萃取时把手边沿往外冒水'], ['coffee', 'gasketleak', 'water leaks around my portafilter rim'], ['coffee', 'slow', '杯子接了半天咖啡只滴几滴'], ['coffee', 'fast', 'espresso gushes out in seconds'], ['coffee', 'froth', '奶泡刚打完就塌了'], ['coffee', 'steam', 'no steam from the wand today'], ['coffee', 'under', '咖啡机底下每天有一滩清水'], ['coffee', 'nopower', "my cofee machine won't power on"], ['coffee', 'lukewarm', '冲出来的浓缩一点都不热'], ['coffee', 'sensor', 'water tank is full but refill light stays on'],
  ['car', 'heater', '不是空调不冷，是暖风不热'], ['coffee', 'noflow', "it's not leaking, no water comes out"], ['coffee', 'wanddrip', '不是底部，是蒸汽棒在滴水']]) { const r = API[c].search(q, null, API[c].kbFor('')), h = (r.hits.length ? r.hits : r.guess || [])[0]; assert(h && h.e.id === id, `${q}: ${h && h.e.id}, not ${id}`); }
// The two sections do not claim each other's questions, and learning the sentences is quick.
assert(API.car.search('grinding noise when reversing', null, API.car.kbFor('')).hits.some(h => h.e.id === 'revgrind'));
console.log(`says ok: first ${first}/${rows.length}, first three ${three}/${rows.length}`);
// An answer that never mentions what was asked does not open by itself: the reader picks. One that does still opens.
{ const K = require('../app/kb.js'), P = { car: require('../app/cars-kb.js').PARTS, coffee: K.PARTS }, L = { car: require('../app/cars-models.js').kbFor(''), coffee: require('../app/models.js').kbFor('') }, opens = (c, q) => { const r = K.search(q, null, L[c], P[c]); return r.hits.length && !r.ask ? r.hits[0].e.id : null; };
  for (const [c, q] of [['coffee', 'drip tray is rusting'], ['car', '行李架怎么拆'], ['car', '想把座椅换成真皮的要多少钱'], ['car', 'is a small rock chip in the hood worth fixing'], ['car', '油箱盖那边的漆掉了']]) require('assert').strictEqual(opens(c, q), null, q);
  for (const [c, q, id] of [['coffee', '水加满了还说缺水', 'sensor'], ['car', '喇叭按了不响', 'fuse'], ['car', '轮胎侧面扎了个钉子能补吗', 'patch']]) require('assert').strictEqual(opens(c, q), id, q); }
