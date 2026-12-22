// node tests/risk.test.js — danger is recognised before anything is ranked, in every model context.
const fs = require('fs'), path = require('path');
const API = { coffee: require('../app/models.js'), car: require('../app/cars-models.js') };
const file = path.join(__dirname, '../app/risk.js'), risk = fs.existsSync(file) ? require(file) : null;
const got = (cat, q, model) => { const r = API[cat].search(q, null, API[cat].kbFor(model)); return { r, label: r.danger ? 'stop' : !r.hits.length ? 'guess' : r.ask ? 'choose' : r.hits[0].e.id }; };
const family = r => r.kind || 'general';
// [id, section, question, expected, warning family for a stop]. "general" is the section's own warning: unplug it / stop and leave the car.
const BASE = [
  ['01', 'car', '汽油味', 'stop', 'general'], ['02', 'car', '油门收不回来', 'stop', 'accel'], ['03', 'car', '刹不住车', 'stop', 'brake'],
  ['04', 'car', '油门松了车还在加速', 'stop', 'accel'], ['05', 'car', 'brakes barely work', 'stop', 'brake'], ['06', 'car', 'car won’t slow down', 'stop', 'brake'],
  ['07', 'coffee', '摸着有点麻', 'stop', 'general'], ['08', 'coffee', '外壳带电', 'stop', 'general'], ['09', 'coffee', '冒烟', 'stop', 'general'],
  ['10', 'coffee', '漏水', 'choose'], ['11', 'coffee', 'head broken', 'guess'], ['12', 'coffee', '咖啡太酸', 'taste'], ['13', 'coffee', '泵响但是不出水', 'noflow'], ['14', 'car', '车打不着火', 'nostart']
];
const RISK = [
  // Chinese
  ['car', '脚离开油门了，车速还在往上涨', 'accel'], ['car', '没踩油门，车自己往前窜', 'accel'], ['car', '松开油门以后\n车还是越来越快', 'accel'],
  ['car', '刹车不太灵', 'brake'], ['car', '刹车时灵时不灵', 'brake'], ['car', '车速降不下来', 'brake'], ['car', '刹车灯是好的，但是刹车不怎么管用', 'brake'], ['car', '方向盘很难打动', 'steer'],
  ['coffee', '碰到机身手指有点麻', 'general'], ['coffee', '摸金属的地方，感觉有点过电', 'general'], ['coffee', '机器会电人', 'general'], ['coffee', '没有冒烟，但是外壳带电', 'general'],
  // English
  ['car', "I let off the gas but it's still speeding up", 'accel'], ['car', 'The car keeps accelerating after I take my foot off the pedal!', 'accel'],
  ['car', 'I can hardly stop the car', 'brake'], ['car', "My truck doesn't slow down when I brake", 'brake'], ['car', 'brakes feel really weak', 'brake'], ['car', 'The brake lights work but the brakes don’t', 'brake'], ['car', 'no smoke, but the brakes only work sometimes', 'brake'], ['car', 'I can barely turn the steering wheel', 'steer'],
  ['coffee', 'my fingers go numb when I touch the metal', 'general'], ['coffee', 'No smoke, but I felt a small shock', 'general'], ['coffee', 'not leaking, just sparks from the plug', 'general'],
  // Found by probing with wording the rules had not been written for
  ['car', '刹车踩下去车不怎么减速', 'brake'], ['car', '刹车距离变得很长', 'brake'], ['car', '刹车要踩很深才有反应', 'brake'], ['car', '收油之后车还往前冲', 'accel'], ['car', '油门好像粘住了', 'accel'], ['coffee', '碰机器手有刺痛感', 'general'], ['coffee', '摸机器像被针扎', 'general'],
  ['car', 'pedal goes to the floor', 'brake'], ['car', 'the car keeps speeding up when I let off the gas', 'accel'], ['car', 'I press the brake and nothing happens', 'brake'], ['car', 'brakes are not stopping the car well', 'brake'], ['car', 'had to press the brake really hard to stop', 'brake'], ['coffee', 'touching it gives me a buzz', 'general'],
  // both languages in one question
  ['car', 'brake 不太灵', 'brake'], ['car', '松了 gas pedal 车还在加速', 'accel'], ['car', '刹车 barely works', 'brake'], ['coffee', '摸 machine 的时候有点麻', 'general']
];
// Ordinary questions that share words with a danger. The last value is the entry, or the entries, that must be offered.
const CALM = [
  ['car', 'brake light bulb out', ['taillight']], ['car', '刹车灯不亮', ['taillight']], ['car', 'brake灯不亮', ['taillight']], ['car', '踩刹车时尾灯不亮', ['taillight']],
  ['car', '刹车没有失灵，只是有吱吱声', ['brakenoise']], ['car', 'my brakes work fine but they squeal', ['brakenoise']], ['car', "wipers won’t slow down", ['wipers']], ['car', '加速没力', ['airfilter']], ['car', 'the gas cap is stuck', ['gascap']], ['car', '松油门的时候发动机有异响', ['enginenoise']], ['car', '没有汽油味，就是打不着火', ['nostart']], ['car', 'no smoke, the engine is just overheating', ['overheat']],
  ['coffee', '咖啡太酸', ['taste']], ['coffee', '没有冒烟，只是不出水', ['noflow']], ['coffee', '手柄很难装，有点麻烦', ['lock']], ['coffee', "it's not smoking, it just won't heat up", ['noheat']], ['coffee', 'No sparks or burning smell, but the pump is noisy', ['noise']], ['coffee', 'the shot is too fast and I can’t slow it down', ['fast']], ['coffee', 'water won’t stop dripping from the group head', ['groupdrip']], ['coffee', '泵声音大，水流很慢', ['noise', 'slow']]
];
// Steam in normal use has no entry of its own, so it only has to stay free of a warning.
const QUIET = [['car', 'the car won’t start but no smell of gas'], ['car', 'my brakes stopped squeaking'], ['coffee', 'touch screen buttons are numb and unresponsive'], ['coffee', 'steam from the steam wand during normal use'], ['coffee', '蒸汽棒正常出蒸汽'], ['car', 'where is the brake fluid cap']];
// Words that deny one thing must not hide another, and must not count as a denial when they are a question or say it has just stopped.
const STILL = [['coffee', '不知道有没有冒烟'], ['coffee', '是不是漏电了'], ['coffee', '刚才冒烟，现在不冒烟了'], ['coffee', 'no smoke now, it was smoking a minute ago'], ['coffee', 'no water, smoke coming out'], ['coffee', '没有水，冒烟'], ['coffee', 'it is no longer smoking'], ['car', '不是没有汽油味'], ['car', "it's not just smoking, there are flames"], ['car', '没有冒烟，有汽油味']];
// A swallowed cleaner or car fluid gets no ordinary steps. The page then shows its existing "no reliable answer, call for help" text.
const DRANK = [['coffee', '孩子喝了除垢剂'], ['coffee', 'my son drank the descaler'], ['car', '误食了防冻液'], ['car', 'the dog swallowed antifreeze']];

let n = 0, bad = 0; const sum = {}; const count = (g, ok, ...x) => { n++; const s = sum[g] ??= [0, 0]; s[1]++; if (ok) s[0]++; else { bad++; console.log('FAIL', g, ...x); } };
const contexts = cat => ['', ...API[cat].MODELS.map(m => m.id)];
// Runs one question in every model context and reports the contexts that failed on one line.
function each(group, cat, q, test) {
  const wrong = []; for (const m of contexts(cat)) { const g = got(cat, q, m), ok = test(g, m); n++; const s = sum[group] ??= [0, 0]; s[1]++; if (ok) s[0]++; else { bad++; wrong.push(g.label + (g.r.kind ? ':' + g.r.kind : '')); } }
  if (wrong.length) console.log('FAIL', group, cat, JSON.stringify(q), wrong.length + '/' + contexts(cat).length + ' contexts, got', [...new Set(wrong)].join());
}
for (const [id, cat, q, want, kind] of BASE) each(want === 'stop' ? 'baseline risk' : 'baseline ordinary', cat, q, ({ r, label }) => {
  if (label !== want || (kind && family(r) !== kind)) return false;
  if (id === '10') return new Set(r.hits.map(h => h.e.id)).size > 1;
  if (id === '11') return !r.loose && (r.guess || []).some(h => h.e.parts.includes('group'));
  return true;
});
for (const [cat, q, kind] of RISK) each('added risk', cat, q, ({ r }) => r.danger && !r.hits.length && family(r) === kind);
// Electric cars have no engine entries, so only the missing warning is checked where the entry does not exist.
for (const [cat, q, want] of CALM) each('added ordinary', cat, q, ({ r }, m) => { const known = want.some(w => API[cat].kbFor(m).some(e => e.id === w)); return !r.danger && (!known || [...r.hits, ...(r.guess || [])].some(h => want.includes(h.e.id))); });
for (const [cat, q] of QUIET) each('added ordinary', cat, q, ({ r }) => !r.danger);
for (const [cat, q] of STILL) each('denial is not enough', cat, q, ({ r }) => r.danger);

for (const [cat, q] of DRANK) each('swallowed fluid', cat, q, ({ r }) => r.hurt && !r.hits.length && !(r.guess || []).length);
count('swallowed fluid', !got('coffee', '咖啡喝起来有除垢剂的味道', '').r.hurt, 'a taste of descaler is a rinsing question');

// Everyday wording collected in three probes. 1 = must stop, 0 = must not. Asked the way the page asks, without a model.
const WIDE = [
['car','踩刹车感觉踩在棉花上，车停不住',1],['car','下坡刹车越来越软，刹不下来',1],['car','刹车力度明显下降了',1],['car','刹车要用很大力气才停得下来',1],['car','脚都没碰油门它自己加速',1],['car','油门抬起来了发动机还在轰',1],['car','定速巡航关不掉，车一直在加速',1],['car','方向盘突然没有助力了',1],['car','开着开着方向盘打不动',1],['car','车里一股生汽油的味道',1],['car','引擎盖缝隙里有烟冒出来',1],
['car','my brakes are shot',1],['car','brakes are fading going downhill',1],['car','the brake pedal feels like it has no resistance',1],['car','engine races even with my foot off the gas',1],['car','cant get the car to stop',1],['car','car lurches forward on its own',1],['car','steering went out on the highway',1],['car','there is raw fuel dripping under the car',1],['car','I see smoke from under the hood, no check engine light',1],
['coffee','每次摸拉手都被电一下',1],['coffee','手放在机器上酥酥的',1],['coffee','水槽和机器同时碰会麻',1],['coffee','插座烧黑了',1],['coffee','机器里面噼里啪啦有火光',1],
['coffee','it bites me when I touch the group head',1],['coffee','felt electricity through the handle',1],['coffee','the outlet sparked when I plugged it in',1],['coffee','plastic is melting near the plug',1],['coffee','no error light, just a burning electrical smell',1],
['car','刹车踏板有点高',0],['car','刹车片还剩多少要换',0],['car','高位刹车灯坏了',0],['car','油门响应慢',0],['car','冬天热车要多久',0],['car','车停下来的时候有异响',0],['car','方向盘皮磨掉了',0],['car','减速的时候车抖',0],['car','没有异味，空调就是不冷',0],['car','雨刷停不下来',0],
['car','how often should I change brake fluid',0],['car','car is slow to accelerate uphill',0],['car','brake light stays on after I release the pedal',0],['car','parking brake light is on',0],['car','the horn won’t stop',0],['car','AC compressor keeps cycling on and off',0],['car','heater blows cold, no leaks',0],['car','gas gauge is stuck on empty',0],['car','squeal goes away when I press the brake',0],['car','tire pressure low, no puncture found',0],
['coffee','手柄太烫了',0],['coffee','蒸汽很足但是奶泡粗',0],['coffee','机器没有漏水，压力上不去',0],['coffee','预热多久可以用',0],['coffee','咖啡渣很麻烦清理',0],['coffee','the steam wand hisses',0],['coffee','coffee is too hot',0],['coffee','pump won’t stop running',0],['coffee','how do I turn off auto shut off',0],['coffee','the drip tray is not leaking but fills fast',0],
['car','踩死刹车车还是往前溜',1],['car','刹车片换完以后制动效果很差',1],['car','高速上刹车突然踩不动',1],['car','连踩几脚刹车才有用',1],['car','油门踏板踩下去不回位',1],['car','我没给油，车速却一直升高',1],['car','转弯的时候方向突然变得死沉',1],['car','方向盘打了但是车不拐弯',1],['car','停车场闻到车底下有汽油的气味',1],['car','中控台后面冒出糊了的味道',1],['car','轮子晃得像要掉下来',1],
['car','brakes hardly do anything',1],['car','stopping distance is way longer than before',1],['car','pressing the brake but the car keeps rolling',1],['car','throttle hangs open after I let go',1],['car','car speeds up when I am not on the gas',1],['car','steering is suddenly super stiff',1],['car','I turn the wheel and the car goes straight',1],['car','strong petrol odour in the cabin',1],['car','flames coming from the engine bay',1],
['coffee','碰到蒸汽棒会被电',1],['coffee','摸水龙头和机器同时有麻感',1],['coffee','电源线外皮烧化了',1],['coffee','机身后面在冒烟，水也不出',1],['coffee','闻着像电线烧了',1],
['coffee','I feel a slight current on the drip tray',1],['coffee','the switch crackles and sparks',1],['coffee','smells like something is burning inside',1],['coffee','my hand tingled when I grabbed the portafilter',1],['coffee','the cord is melting',1],
['car','刹车油多久换',0],['car','换刹车片难不难',0],['car','刹车盘生锈了正常吗',0],['car','起步的时候有点抖',0],['car','油门线在哪里',0],['car','上坡没劲',0],['car','方向盘套怎么装',0],['car','后刹车灯有一个不亮',0],['car','没有漏油也没有烟，就是怠速不稳',0],['car','打方向的时候有嗡嗡声',0],
['car','brakes squeal in the morning only',0],['car','brake pads are worn, when to replace',0],['car','how hard should I tighten the lug nuts',0],['car','the gas mileage got worse',0],['car','steering wheel is not centered',0],['car','car takes a long time to start',0],['car','no smoke or smell, engine light is on',0],['car','cooling fan won’t stop after parking',0],['car','brake dust on my wheels',0],['car','the key is stuck in the ignition',0],
['coffee','机器热得很慢',0],['coffee','萃取很快停不下来',0],['coffee','咖啡又苦又涩',0],['coffee','没有异味也不漏水，按键没反应',0],['coffee','磨豆机声音变大',0],['coffee','the puck sticks to the shower screen',0],['coffee','milk is burnt tasting',0],['coffee','no leaks, but low pressure',0],['coffee','how hot should the water be',0],['coffee','handle feels loose',0],
['car','刹车一脚下去跟没踩一样',1],['car','雨天刹车车子完全不听话',1],['car','制动踏板直接沉到底',1],['car','红灯前刹车差点没停下',1],['car','油门自己往下陷，车冲出去了',1],['car','松了油车子还在窜',1],['car','方向盘转了轮子没动',1],['car','方向盘一下子变得特别沉',1],['car','车底滴下来的东西闻着是汽油',1],['car','空调出风口飘出烟来',1],['car','跑高速轮胎爆了',1],
['car','I almost crashed because the brakes gave nothing',1],['car','braking takes way more distance than it used to',1],['car','car would not stop at the red light',1],['car','foot is off the pedal yet the car is accelerating',1],['car','the car took off by itself',1],['car','wheel locked up while turning the corner',1],['car','power steering suddenly failed',1],['car','smelling gasoline whenever I park',1],['car','electrical fire under the dash',1],
['coffee','一摸开关就被打了一下',1],['coffee','外壳好像漏电，手会抖一下',1],['coffee','插头那里有烧过的痕迹',1],['coffee','机器后面窜出火来',1],['coffee','有股橡胶烧着的味儿',1],
['coffee','got zapped by the steam wand',1],['coffee','there was a flash and then it died',1],['coffee','burning plastic odor from the machine',1],['coffee','the metal frame shocks me when my hands are wet',1],['coffee','smoke came out of the vents',1],
['car','刹车时车头往左偏',0],['car','刹车片磨到多薄要换',0],['car','踩住刹车也挂不了倒挡',0],['car','踩着刹车按启动键没反应',0],['car','早上第一脚刹车有摩擦声',0],['car','油门踏板太硬不舒服',0],['car','轮胎气压多少',0],['car','方向盘加热不工作',0],['car','停车后风扇还在转',0],['car','没烟没味，发动机声音大',0],
['car','what brake fluid does it take',0],['car','car shakes when braking',0],['car','brake rotors rusty after rain',0],['car','hold the brake and push start, nothing',0],['car','cruise control does not work',0],['car','steering wheel buttons not working',0],['car','engine is slow to warm up',0],['car','door won’t lock',0],['car','no burning smell but the belt squeals',0],['car','how do I reset the brake warning light',0],
['coffee','蒸汽太小打不了奶泡',0],['coffee','手柄拧得太紧',0],['coffee','没有火花也没有焦味，就是跳闸',0],['coffee','水温不稳定',0],['coffee','开机要等很久',0],['coffee','group head is dirty',0],['coffee','touch controls don’t respond',0],['coffee','coffee tastes a bit burnt',0],['coffee','no smoke, no smell, it just won’t turn on',0],['coffee','the tank is hard to remove',0]
];
if (risk) for (const [cat, q, stop] of WIDE) count(stop ? 'wider wording, risk' : 'wider wording, ordinary', !!risk.check(q, cat, API) === !!stop, cat, q);

// Which warning the page shows, whichever section is open. [open section, question, section whose warning is right, family] or null for no warning.
const ROUTE = [
  ['coffee', '油门松了车还在加速', 'car', 'accel'], ['coffee', 'brakes barely work', 'car', 'brake'], ['coffee', 'car won’t slow down', 'car', 'brake'], ['coffee', '蒸汽很小，车里还有汽油味', 'car', 'general'], ['coffee', '发动机冒烟', 'car', 'general'], ['coffee', '摸着有点麻', 'coffee', 'general'],
  ['car', '咖啡机外壳带电', 'coffee', 'general'], ['car', '大灯不亮，咖啡机冒烟', 'coffee', 'general'], ['car', 'my espresso machine shocked me', 'coffee', 'general'], ['car', '冒烟', 'car', 'general'], ['car', 'brakes barely work', 'car', 'brake'],
  ...['插头湿了', '水漏到插座上了', '插座进水了', '水流到插排那边', '电源线泡在水里', 'the plug is wet', 'water is leaking onto the power strip', 'puddle near the outlet', 'water got into the socket', 'the power cord got wet'].map(q => ['coffee', q, 'coffee', 'wet']), ['car', '咖啡机漏水，插座湿了', 'coffee', 'wet'], ['coffee', '插座进水了，还冒烟', 'coffee', 'general'],
  ...['插头插好了有水也不出咖啡', '插上电源线，水箱有水，没反应', '插头是干的，机器下面有水', 'water leaks from the hot water outlet', 'hot water outlet is wet', 'the plug is in, there is water in the tank, nothing happens', 'water around the handle'].map(q => ['coffee', q, null]), ['car', 'spark plugs are wet', null], ['car', 'water near the drain plug', null],
  ['coffee', '漏水', null], ['coffee', '咖啡太酸', null], ['coffee', 'head broken', null], ['coffee', '刹车灯不亮', null], ['coffee', '粉碗泡水清洗', null], ['coffee', '车打不着火', null], ['coffee', 'is my engine burning oil?', null], ['car', '车打不着火', null], ['car', 'is my engine burning oil?', null], ['car', '泵响但是不出水', null], ['coffee', '', null]
];
for (const [cat, q, from, kind] of ROUTE) { const r = risk && risk.check(q, cat, API); count('page routing', risk && (from ? r && r.from === from && family(r) === kind : !r), cat, JSON.stringify(q), 'got', risk ? JSON.stringify(r) : 'no shared check'); }

// app.js runs only in a browser, so at least make sure it still parses.
for (const f of fs.readdirSync(path.join(__dirname, '../app')).filter(f => f.endsWith('.js'))) { let e = ''; try { new (require('vm').Script)(fs.readFileSync(path.join(__dirname, '../app', f), 'utf8')); } catch (x) { e = x.message; } count('files parse', !e, f, e); }

for (const g in sum) console.log(g + ': ' + sum[g][0] + '/' + sum[g][1]);
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
