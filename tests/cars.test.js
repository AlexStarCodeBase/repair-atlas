// node tests/cars.test.js — car section: search, stop words, data integrity, and per-model answers.
const A = require('../app/cars-models.js');
let bad = 0, n = 0; const SEEN = m => A.systemsOf(m).flatMap(s => s.parts); const no = (...x) => { bad++; console.log('FAIL', ...x); };
const T = [ // [question, part, expected entry | null = must not answer | 'DANGER']
  ['早上打不着火', 'battery', 'nostart'], ["My car won't start", null, 'nostart'], ['It just clicks when I start it', null, 'nostart'], ['车没电了', 'battery', 'nostart'], ['怎么搭电', 'battery', 'jump'], ['How do I jump start it?', 'battery', 'jump'],
  ['开着开着电瓶灯亮了', 'dash', 'battlight'], ['battery light came on while driving', 'dash', 'battlight'], ['发动机故障灯亮了', 'dash', 'mil'], ['The check engine light is flashing', 'engine', 'mil'],
  ['机油灯亮了', 'dash', 'oillight'], ['oil pressure warning', 'dash', 'oillight'], ['用什么机油', 'oil', 'oilcheck'], ['Which oil does it take?', 'oil', 'oilcheck'], ['车好像烧机油', 'oil', 'oilcheck'], ['is my engine burning oil?', 'engine', 'oilcheck'],
  ['水温过高', 'coolant', 'overheat'], ['The engine is overheating', 'engine', 'overheat'], ['steam is coming from the hood', 'engine', 'overheat'], ['防冻液少了', 'coolant', 'coolantlow'], ['Coolant is low', 'coolant', 'coolantlow'],
  ['胎压灯亮了', 'dash', 'tpms'], ['tire pressure light is on', 'tire', 'tpms'], ['轮胎被扎钉了', 'tire', 'flat'], ['I have a flat tire', 'tire', 'flat'], ['What is the lug nut torque?', 'tire', 'flat'], ['轮胎螺母扭矩是多少', 'tire', 'flat'],
  ['轮胎磨平了要换吗', 'tire', 'tread'], ['When should I rotate my tires?', 'tire', 'tread'], ['高速上方向盘抖', 'tire', 'vibration'], ['steering wheel shakes at 60', 'tire', 'vibration'], ['车老往右偏', 'tire', 'pull'], ['The car pulls to the left', 'tire', 'pull'],
  ['刹车有吱吱声', 'brake', 'brakenoise'], ['My brakes squeal', 'brake', 'brakenoise'], ['刹车踏板软', 'brake', 'brakelight'], ['red brake warning light', 'dash', 'brakelight'], ['气囊灯亮', 'dash', 'srs'], ['airbag light is on', 'dash', 'srs'],
  ['雨刮刮不干净', 'wiper', 'wipers'], ['wipers leave streaks', 'wiper', 'wipers'], ['玻璃水喷不出来', 'washer', 'washer'], ["washer fluid won't spray", 'washer', 'washer'], ['左边大灯不亮', 'headlight', 'headlight'], ['one headlight is out', 'headlight', 'headlight'],
  ['转向灯闪得很快', 'taillight', 'taillight'], ['turn signal blinks fast', 'taillight', 'taillight'], ['点烟器没电', 'fuse', 'fuse'], ['The 12v outlet is dead', 'fuse', 'fuse'], ['钥匙没反应', 'key', 'key'], ['key fob stopped working', 'key', 'key'],
  ['挂不出P挡', 'dash', 'shift'], ['It is stuck in park', 'dash', 'shift'], ['空调不冷', 'dash', 'acwarm'], ['AC blows hot air', 'dash', 'acwarm'], ['空调有霉味', 'cabin', 'cabinfilter'], ['How do I change the cabin air filter?', 'cabin', 'cabinfilter'],
  ['挡风玻璃起雾', 'dash', 'foggy'], ['windows keep fogging up', 'dash', 'foggy'], ['车底下滴水', 'body', 'leaks'], ['There is a puddle under my car', null, 'leaks'], ['发动机有敲击声异响', 'engine', 'enginenoise'], ['belt squeal in the morning', 'engine', 'enginenoise'],
  ['怎么换空气滤芯', 'airfilter', 'airfilter'], ['replace engine air filter', 'airfilter', 'airfilter'], ['油箱盖坏了', 'fuel', 'gascap'], ['gas cap is cracked', 'fuel', 'gascap'], ['引擎盖打不开', 'hood', 'hoodopen'], ['How do I open the hood?', 'hood', 'hoodopen'],
  ['这车多少钱', null, null], ['How much is it worth?', null, null], ['保险怎么买', null, null], ['What colors does it come in?', 'body', null], ['怎么连蓝牙听歌', 'dash', null], ['Which car should I buy?', null, null], ['后备箱多大', 'body', null], ['How fast can it go?', 'engine', null], ['今天天气怎么样', null, null], ['how do I install a roof rack', 'body', null], ['火花塞多少钱', 'engine', null],
  ...['引擎盖冒烟了', '车着火了', '车里有汽油味', '闻到一股很浓的汽油味', '刹车失灵', '踩刹车没反应', '刹不住车', '有烧焦味', '电瓶鼓包了', '车被水淹了', '方向盘突然锁死', '橙色的线露出来了', 'smoke from the engine', 'my car is smoking', 'I smell gas in the car', 'gas leak under the car', 'the brakes failed', 'brake pedal goes to the floor', 'burning smell from the vents', 'engine caught fire', 'the 12v battery is swollen', 'the car was flooded', 'high-voltage battery is damaged', 'steering locked while driving',
    // Fuel smells count however short the question is. A bare "oil smell" (油味) is often fuel too.
    '汽油味', '燃油味', '煤气味', '柴油味', '油味', '车里有油味', '汽油味很重', '闻到汽油', '闻到燃油', '漏燃油', '汽油在漏', '汽油泄漏', '油箱漏了', 'gas smell', 'gas odor', 'gas fumes', 'fuel smell', 'diesel smell', 'smells like petrol', 'gas is leaking'].map(q => [q, null, 'DANGER'])];
// Emergencies with their own first action: [kind, questions].
const K = { brake: ['刹车失灵', '踩刹车没反应', '刹不住车', '刹车踩下去是空的', '刹车没了', '刹车突然不管用', 'the brakes failed', 'my brakes went out', 'my brakes stopped responding', 'brake pedal goes to floor', 'brake pedal goes to the floor', "brakes don't work", "I can't stop the car", 'I lost my brakes', 'brakes dont work', 'i cant stop the car'],
  steer: ['方向盘转不动', '方向盘突然锁死', '开车时方向盘失灵', "steering wheel won't turn", 'steering locked while driving', "I can't steer", 'steering wheel wont turn', '行驶中方向盘突然很重', 'steering suddenly got heavy', 'i cant steer'], accel: ['油门卡住了', '车自己加速', '油门松开了还是不回来', 'the gas pedal is stuck', 'accelerator stuck', 'my car speeds up on its own', 'the throttle got stuck'],
  wheel: ['车轮掉了', 'wheel fell off', 'the front wheel came off'], crush: ['车从千斤顶上掉下来', '有人被压在车下', '千斤顶滑了', 'someone is trapped under the car', 'the car fell off the jack', 'the jack slipped', 'my leg is stuck under the car'],
  exhaust: ['尾气进车里头晕', '车里有一氧化碳', '开车头晕，好像有废气', 'dizzy from exhaust fumes', 'exhaust smell inside the cabin', '尾气味', '闻到废气', 'exhaust smell', 'exhaust fumes', 'smells like exhaust', 'carbon monoxide alarm went off'], swallow: ['吞了纽扣电池', '孩子把钥匙电池吞下去了', 'child swallowed battery', 'my son swallowed the key fob battery', 'the battery was swallowed'] };
// Everyday questions that must not be mistaken for those emergencies.
const CALM = [['刹车灯不亮', 'taillight'], ['brake lights stopped working', 'taillight'], ['brake light is on', 'brakelight'], ['刹车有吱吱声', 'brakenoise'], ['方向盘抖', 'vibration'], ['steering wheel shakes', 'vibration'], ['方向盘不正', 'pull'], ['steering wheel is crooked', 'pull'], ['千斤顶放哪里', 'flat'], ['where do I put the jack', 'flat'], ['转弯有咔哒声', 'enginenoise'], ['钥匙电池怎么换', 'key'], ['how do I replace the key battery', 'key'], ['加速无力', 'airfilter'], ['排气声很大', 'enginenoise'], ['the shocks are worn', null], ['轮胎掉气', 'tpms'], ['轮胎掉了气', 'tpms'], ['change the coin battery', 'key'], ['exhaust is loud', 'enginenoise'], ['漏油', 'leaks'], ['oil leak', 'leaks'], ['油箱盖坏了', 'gascap'], ['加油口打不开', 'gascap'], ['gas cap leaking', 'gascap'], ['空调有味', 'cabinfilter'], ['gas mileage is bad', 'airfilter'], ['my car wont start', 'nostart'], ['headlight doesnt work', 'headlight'], ['my car stops and won\'t start', 'nostart']];
const EVQ = { nostart: 1, jump: 1, tpms: 1, flat: 1, tread: 1, vibration: 1, pull: 1, brakenoise: 1, brakelight: 1, srs: 1, wipers: 1, washer: 1, headlight: 1, taillight: 1, key: 1, acwarm: 1, cabinfilter: 1, foggy: 1 };
const Q = [['modely', '充不进电', 'charge', 'charging', '橙色'], ['modely', "It won't charge at home", 'charge', 'charging', 'Amber'], ['modely', '屏幕黑屏', 'dash', 'screen', '滚轮'], ['modely', 'touchscreen is frozen', 'dash', 'screen', 'scroll'], ['modely', '续航变短', 'hv', 'hvinfo', '低温'], ['modely', '扎钉了', 'tire', 'flat', '175'], ['modely', '怎么搭电', 'battery', 'jump', '不能用来给别的车'],
  ['f150', '轮胎螺母扭矩', 'tire', 'flat', '204'], ['silverado', '用什么机油', 'oil', 'oilcheck', '5W-30（2.7L）'], ['sierra', 'flat tire', 'tire', 'flat', '140 lb·ft'], ['crv', 'overheating', 'coolant', 'overheat', 'leave the engine on'], ['rogue', '水温高', 'coolant', 'overheat', '不要熄火'], ['ram1500', 'jump start', 'battery', 'jump', 'fuses'], ['ram1500', 'flat tire', 'tire', 'flat', '130 lb·ft'],
  ['camry', '钥匙没电', 'key', 'key', 'CR2032'], ['tacoma', '钥匙没电', 'key', 'key', 'CR2450'], ['tacoma', 'flat tire', 'tire', 'flat', '154 lb·ft'], ['rav4', '换空调滤芯', 'cabin', 'cabinfilter', '阻尼杆'], ['camry', 'which oil', 'oil', 'oilcheck', '0W-16'], ['rogue', 'flat tire', 'tire', 'flat', '600 miles'],
  ['corolla', '用什么机油', 'oil', 'oilcheck', '0W-8'], ['civic', 'jump start', 'battery', 'jump', 'ground bolt'], ['accord', 'overheating', 'coolant', 'overheat', 'leave the engine on'], ['sentra', 'flat tire', 'tire', 'flat', '83 lb·ft'], ['explorer', '怎么搭电', 'battery', 'jump', '横梁支撑'], ['nautilus', 'which oil', 'oil', 'oilcheck', '5W-30'],
  ['grandcherokee', '换空调滤芯', 'cabin', 'cabinfilter', '箭头朝下'], ['durango', 'jump start', 'battery', 'jump', 'passenger seat'], ['pacifica', 'flat tire', 'tire', 'flat', '100 lb·ft'], ['xt5', '水温高', 'coolant', 'overheat', '3 分钟'], ['encoregx', 'flat tire', 'tire', 'flat', '100 lb·ft'],
  ['tucson', '雨刮刮不干净', 'wiper', 'wipers', 'MIST'], ['elantra', '钥匙没电', 'key', 'key', 'CR2450'], ['sportage', 'overheating', 'coolant', 'overheat', 'halfway'], ['gv70', '换空调滤芯', 'cabin', 'cabinfilter', '左侧'], ['rx350', 'flat tire', 'tire', 'flat', '103 lb·ft'], ['mdx', '怎么搭电', 'battery', 'jump', 'Type S'], ['qx60', 'flat tire', 'tire', 'flat', '620 miles'],
  ['outlander', 'which oil', 'oil', 'oilcheck', '0W-20'], ['cx5', '用什么机油', 'oil', 'oilcheck', '涡轮用 5W-30'], ['outback', 'jump start', 'battery', 'jump', 'strut'], ['glc', '防冻液少了', 'coolant', 'coolantlow', '不要自己加'], ['glc', 'Which oil does it take?', 'oil', 'oilcheck', 'no dipstick'], ['x3', '怎么搭电', 'battery', 'jump', '车身搭铁点'], ['countryman', 'wipers leave streaks', 'wiper', 'wipers', 'upright'],
  ['tiguan', '钥匙没反应', 'key', 'key', '专业'], ['xc60', '水温过高', 'coolant', 'overheat', '怠速几分钟'], ['defender', 'jump start', 'battery', 'jump', 'never the battery terminals'], ['r1s', '充不进电', 'charge', 'charging', '白色闪烁'], ['r1s', 'flat tire', 'tire', 'flat', '140 lb·ft'], ['r1s', '怎么搭电', 'battery', 'jump', '拖车钩'], ['r1s', 'screen is frozen', 'dash', 'screen', '15 seconds']];
for (const [m, q, p, id, txt] of Q) { n++; const h = A.search(q, p, A.kbFor(m)).hits[0]; if (!h || h.e.id !== id) no(m, q, 'got', h && h.e.id); else if (!JSON.stringify([h.e.zh, h.e.en]).includes(txt)) no(m, q, 'missing', txt); }
{ // Every emergency kind has wording in both languages.
  const src = require('fs').readFileSync(require('path').join(__dirname, '../app/app.js'), 'utf8');
  for (const [k] of A.KINDS) { n++; if (!K[k]) no('untested kind', k); if ((src.match(new RegExp('\\n +' + k + ": \\['", 'g')) || []).length !== 2) no('missing wording', k); }
}
const used = new Set();
for (const m of [null, ...A.MODELS]) {
  const id = m && m.id, kb = A.kbFor(id), parts = A.partsOf(m);
  for (const [q, p, w] of T) {
    if (m && m.ev && w && w !== 'DANGER' && !EVQ[w]) continue; n++;
    const r = A.search(q, parts.includes(p) ? p : null, kb), got = r.danger ? 'DANGER' : r.hits[0] ? r.hits[0].e.id : null;
    if (got !== w) no(id || 'generic', q, 'want', w, 'got', got);
  }
  for (const k in K) for (const q of K[k]) { n++; const r = A.search(q, null, kb); if (!r.danger || r.kind !== k) no(id || 'generic', q, 'want', k, 'got', r.kind || (r.hits[0] && r.hits[0].e.id)); }
  for (const [q, w] of CALM) { if (m && m.ev && !EVQ[w]) continue; n++; const r = A.search(q, null, kb), g = r.danger ? 'DANGER ' + r.kind : r.hits[0] ? r.hits[0].e.id : null; if (g !== w) no(id || 'generic', q, 'want', w, 'got', g); }
  for (const e of kb) {
    n++; const all = JSON.stringify([e.zh, e.en]);
    if (e.zh[2].length !== e.en[2].length || e.zh[2].length < 3) no(id, e.id, 'step count');
    if (!e.src.length || e.src.some(k => !A.S[k])) no(id, e.id, 'source'); e.src.forEach(k => used.add(k));
    if (e.parts.some(p => !parts.includes(p))) no(id, e.id, 'part'); if (/undefined|null|\{|\}/.test(all.replace(/^\[|\]$/g, ''))) no(id, e.id, 'bad text');
    if (/[\u4e00-\u9fff]/.test(JSON.stringify(e.en)) || /[A-Za-z]{4,} [a-z]{3,} [a-z]{3,}/.test(JSON.stringify(e.zh))) no(id, e.id, 'language mix');
    if (m && m.ev && /机油|油尺|散热风扇|dipstick|motor oil|gas pedal/i.test(all)) no(id, e.id, 'engine advice on an electric car');
  }
  for (const p of parts) { n++; if (!kb.some(e => e.parts.includes(p))) no(id, p, 'part with no entry'); }
  if (m) { m.specs.forEach(k => A.S[k] || no(id, 'spec source', k)); if (!A.S[m.man]) no(id, 'manual'); if (!m.ev && !(m.oil && m.oil[0] && m.oil[1])) no(id, 'the spec table needs oil text'); m.specs.forEach(k => used.add(k)); m.kb.forEach(o => { if (!kb.find(e => e.id === o.id && e.own)) no(id, o.id, 'own entry lost'); }); }
}
{ const F = require('../app/cars-flows.js'); for (const m of A.MODELS) for (const id of ['nostart', 'tpms']) { const f = F.flowOf(m.id, id); if (f) F.sourcesOf(f).forEach(k => used.add(k)); } }
for (const k in A.S) if (!used.has(k)) console.log('unused source', k);
// Systems for the zoomed-out drawing: every part of the car in exactly one group, both names there, nothing the car does not have.
for (const m of [null, ...A.MODELS]) { n++; const a = SEEN(m), b = A.partsOf(m); if (a.length !== b.length || new Set(a).size !== a.length || b.some(p => !a.includes(p)) || A.systemsOf(m).some(s => !s.zh || !s.en)) no(m && m.id, 'systems', a); }
console.log(A.MODELS.length + ' models, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
