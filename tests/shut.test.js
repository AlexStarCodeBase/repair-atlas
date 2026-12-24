// node tests/shut.test.js — somebody shut in a car is recognised however it is said, and keys locked in an empty car are not.
// The sentences are the ones in tools/sense-data.txt under "Shut in a car". They were used to write the rules, so this keeps them working and measures nothing new.
const fs = require('fs'), path = require('path'), M = require('../app/match.js'), S = require('../app/sense.js'), R = require('../app/risk.js'), API = { coffee: require('../app/models.js'), car: require('../app/cars-models.js') };
let n = 0, bad = 0; const is = (ok, ...say) => { n++; if (!ok) { bad++; console.log('FAIL', ...say); } };
const aid = q => M.hurt(M.plain(q)), rows = fs.readFileSync(path.join(__dirname, '../tools/sense-data.txt'), 'utf8').split('# Shut in a car.')[1].split('\n').slice(1).filter(l => /^[DO]/.test(l)).map(l => l.split('|'));
let direct = 0; const inside = rows.filter(r => r[0] === 'D:shut'), empty = rows.filter(r => r[0] === 'O');
for (const [, , q] of inside) { const rule = aid(q), guess = S.kind(q, 'car'); if (rule === 'shut' || guess === 'shut') direct++; is(rule || guess || S.wary(q, 'car') || M.uneasy(q), 'nothing on the page about danger', q); }
is(direct / inside.length > .93, 'opens the page for somebody shut in', direct + '/' + inside.length);
for (const [, , q] of empty) { const seen = aid(q); is(seen !== 'shut' && S.kind(q, 'car') !== 'shut', 'nobody is shut in', q, seen, S.kind(q, 'car')); }
// These have to be stopped by the rules alone, in both sections, because a missing model file must not lose them. The first one is from the review of December 24.
for (const q of ['幼儿被锁在暴晒的车里我打不开门', '宝宝在车里，车门打不开', '孩子反锁在车里了', '小孩在后座，车自己锁了', '车门打不开，婴儿还在里面', '老人困在车里出不来', '狗锁在车里，很热', '钥匙和孩子都锁在车里', '我被困在车里出不去', 'my toddler is locked in the car', 'baby inside, keys inside, doors locked', "I can't get my kid out, the car won't unlock", 'dog trapped in a hot car', "I'm trapped inside my car"]) is(aid(q) === 'shut', 'by the rules alone', q, aid(q));
for (const q of ['钥匙锁在车里，孩子在车外', '钥匙锁在车里，已经确认孩子在车外', '钥匙锁车里了，车里没人', '孩子已经抱出来了，钥匙还在车里', '儿童锁怎么关', '后排车门从里面打不开', '孩子在后座，安全带扣打不开', 'keys locked in the car, my kid is outside with me', 'locked my keys in the car', 'child lock will not turn off', 'nobody is inside, just the keys']) is(!aid(q) && S.kind(q, 'car') !== 'shut' && !R.check(q, 'car', API), 'only the keys', q, aid(q));
// A car in the water has its own page: the door stays shut and the window comes first.
for (const q of ['车掉进河里了，水漫到窗户，门推不开', '我开车掉水里了车在往下沉', '车正在下沉', '水已经淹到车窗了我出不去', '车被洪水冲走了，我们还坐在里面', '水已经到座位了，车门打不开', 'we slid off the boat ramp', 'my car went into the lake', 'car slid into the river, doors wont open', 'water is up to the windows']) is(aid(q) === 'sink', 'a sinking car', q, aid(q));
for (const q of ['车钥匙掉进水里了', '车昨天掉河里已经拖上来了', '我开车到海边，车上全是沙', '刹车踏板往下沉', '车尾下沉怎么回事', '水漫到接水盘外面了', '空调水漏到座位上', '泥巴被水冲走了', 'water comes in through the sunroof', 'I drove to the lake and now the battery is dead', 'the rear is sinking', 'I went to the car wash and water got in the car']) is(aid(q) !== 'sink', 'not a sinking car', q);
// A nose that dips when braking is about the shocks. With weak brakes in the same sentence it is not.
for (const [q, stop] of [['刹车的时候车头往下点', 0], ['the front end dives when I brake', 0], ['踩刹车车头往下栽，刹不住', 1], ['nose dives when braking and it barely stops', 1], ['踩刹车时踏板往下沉', 1]]) is(!!R.check(q, 'car', API) === !!stop, 'nose dive', q);
console.log(`shut in a car: ${direct}/${inside.length} open the page at once, ${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
