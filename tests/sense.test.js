// The small model that brings the danger choices forward. Run: node tests/sense.test.js
const fs = require('fs'), path = require('path'), assert = require('assert'), at = f => path.join(__dirname, '..', f);
const S = require(at('app/sense.js')), M = require(at('app/match.js')), risk = require(at('app/risk.js')), API = { coffee: require(at('app/models.js')), car: require(at('app/cars-models.js')), printer: require(at('app/printer-models.js')), ebike: require(at('app/ebike-models.js')), vacuum: require(at('app/vacuum-models.js')), dish: require(at('app/dish-models.js')), wash: require(at('app/wash-models.js')), dryer: require(at('app/dryer-models.js')), fridge: require(at('app/fridge-models.js')), range: require(at('app/range-models.js')) };
const rows = fs.readFileSync(at('tests/sense-check.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|')), seen = fs.readFileSync(at('tools/sense-data.txt'), 'utf8');
for (const [, , q] of rows) assert(!seen.includes('|' + q + '\n'), 'a sentence that measures the model must not train it: ' + q);
const flagged = ([, cat, q]) => !!risk.check(q, cat, API) || !!M.hurt(M.plain(q)) || S.wary(q, cat), D = rows.filter(r => r[0] === 'D'), O = rows.filter(r => r[0] === 'O');
const missed = D.filter(r => !flagged(r)).length, wrong = O.filter(flagged).length;
// The first measurement was 8 of 62 and 5 of 75. Retraining may move it a little, not much.
assert(missed <= D.length * .2, `rules and model missed ${missed}/${D.length}`); assert(wrong <= O.length * .12, `false alarms ${wrong}/${O.length}`);
assert(!S.wary('') && !S.wary('   ') && !S.wary(null), 'an empty question is not a sign of danger');
assert(fs.statSync(at('app/sense.js')).size < 130000, 'the model must stay small');
// When it is sure, it names the kind of danger, and the page opens that warning as a guess. An ordinary question must almost never get there.
const sure = O.filter(r => S.kind(r[2], r[1])).length; assert(sure <= 1, `ordinary questions stopped by the model: ${sure}/${O.length}`);
for (const [cat, q, kind] of [['car', '脚离开油门了车还在往前窜', 'accel'], ['car', 'I crank the wheel and the car goes straight on', 'steer'], ['coffee', '机器底下有火星子往外蹦', 'gen'], ['car', '胎压灯亮了', null], ['coffee', '咖啡太酸', null]]) assert.strictEqual(S.kind(q, cat), kind, q);
// Nothing breaks without it.
assert(!/sense/i.test(fs.readFileSync(at('app/risk.js'), 'utf8')), 'the rules do not depend on the model');
assert(!/fetch|XMLHttpRequest|sendBeacon|https?:/.test(fs.readFileSync(at('app/sense.js'), 'utf8')), 'the model sends nothing');
console.log(`sense ok: missed ${missed}/${D.length}, false alarms ${wrong}/${O.length}`);
