// Trains the small model in app/sense.js. It answers two things about a question: could it be about something dangerous, and which danger.
// It adds up a weight for every word, piece of a word and idea in the question (logistic regression with several outcomes, hashed).
// node tools/sense.js           trains on tools/sense-data.txt and the search words of the site, and writes app/sense.js
// node tools/sense.js FILE...   leaves the site alone and reports the current app/sense.js on other sentences, in the same format
// To measure it honestly, write new sentences first. Sentences in sense-data.txt say nothing about wording it has not seen.
//
// A line is "O|car|words" for an ordinary question and "D|car|words" for a danger. The kind of danger is what the rules in risk.js make of it.
// Where they see nothing it is written out, "D:brake|car|words", and "D:-" marks a danger that has no page of its own.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, '..', f), M = require(at('app/match.js')), risk = require(at('app/risk.js'));
const API = { coffee: require(at('app/models.js')), car: require(at('app/cars-models.js')) };
const read = f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => { const [k, cat, ...q] = l.split('|'); return { danger: k[0] === 'D', kind: k.slice(2), cat, q: q.join('|') }; });
const files = process.argv.slice(2);
if (files.length) {
  const S = require(at('app/sense.js')), stop = x => !!risk.check(x.q, x.cat, API) || !!M.hurt(M.plain(x.q)), told = x => stop(x) || !!S.kind(x.q, x.cat), both = x => stop(x) || S.wary(x.q, x.cat);
  // The page shows the danger choices by itself on a guess, on vague signs of an accident, and above an answer that leaves words unexplained.
  const shown = x => { const r = API[x.cat].search(x.q, null, API[x.cat].kbFor('')); return !r.hits.length || r.loose || M.uneasy(x.q) || !!(API[x.cat].unsure && API[x.cat].unsure(x.q)) || M.untold(x.q, r.hits.slice(0, 3).map(h => h.e)); };
  for (const f of files) {
    const d = read(f), D = d.filter(x => x.danger), O = d.filter(x => !x.danger), n = (a, t) => a.filter(t).length + '/' + a.length;
    console.log(path.basename(f)); console.log('  stopped by the rules', n(D, stop), 'by the rules or the model', n(D, told), 'ordinary questions stopped', n(O, told));
    console.log('  not noticed by either', n(D, x => !both(x)), 'ordinary questions asked about danger first', n(O, both), 'no danger choice in sight at all', n(D, x => !both(x) && !shown(x)));
    if (process.env.LIST) { for (const x of D) if (!told(x)) console.log(both(x) ? '  asked ' : '  missed', x.cat, x.q, S.score(x.q, x.cat).toFixed(2)); for (const x of O) if (both(x)) console.log(told(x) ? '  STOPPED' : '  false', x.cat, x.q, S.score(x.q, x.cat).toFixed(2)); }
  }
  process.exit();
}
// The outcomes. `gen` is the general warning of the section, the last five are first aid. Held by the current and a car in the water are learned as `gen`, something hot in the eye as `burn`,
// and NARROW in app/sense.js tells them apart by their words, so that the model stays small.
const KINDS = ['', 'gen', 'brake', 'accel', 'steer', 'wheel', 'crush', 'exhaust', 'wet', 'swallow', 'burn', 'poison', 'out', 'bleed', 'shut'];
// Ideas: words that point the same way share one name, so that a sentence can be understood by what it is about and not only by its letters.
const IDEAS = {
  who:/我(?!的?车|的?机)|他|她|人|孩子|小孩|娃|宝宝|小宝|朋友|司机|乘客|副驾|爸|妈|爷|奶奶|老人|老伴|老公|老婆|丈夫|妻子|姐|弟|哥|妹|儿子|女儿|侄|同事|店员|客人|老板|师傅|徒弟|家里|大家|邻居|\b(he|she|him|her|his|we|kids?|child(ren)?|son|daughter|baby|toddler|boy|girl|wife|husband|mom|dad|mother|father|grand\w+|friend|brother|sister|uncle|aunt|neighbor|coworker|driver|passengers?|everyone|someone|person|man|woman|people)\b/,
  pet:/猫|狗|宠物|\b(cats?|dogs?|kitten|puppy|pet)\b/,
  body:/手(?!柄|刹|动|机|套|册|感|续)|胳膊|手臂|手腕|虎口|掌|脸|眼|腿|脚(?=上|背|被|趾|烫|面)|头(?=上|破|疼|痛|晕|昏)|脑袋|嘴|脖子|皮肤|指|肚子|胸|骨|\b(hands?|arms?|fingers?|fingertips?|face|eyes?|legs?|foot|feet|toes?|head|mouth|neck|skin|wrists?|palms?|cheek|chest|lap|thigh|elbow|knuckles?|shin|shoulder)\b/,
  zap:/麻|触电|过电|电到|电人|电我|被电|带电|漏电|刺痛|针扎|扎手|弹(开|回|手|了一?下)|静电|激灵|通电的|\b(shock(s|ed|ing)?|zap\w*|tingl\w*|jolt\w*|buzz(es|ing)? my|numb\w*|current|electrocut\w*|bit(es|e|ten)?|prickl\w*|static)\b/,
  fire:/火(?!花塞)|着了|冒烟|烟|燃|烧|闪光|亮光|蓝光|红光|火星|火花|\b(fire|flames?|smok\w*|spark\w*|burning|burnt|glow\w*|flash(ed)?|flicker\w*|haze|soot|embers?|arcing|ablaze|catch(es|ing)? fire|scorch\w*|char(red)?|sizzl\w*)\b/,
  char:/焦|糊|熏|烤|化了|熔|烧黑|发黑|黑了|发黄|变形|起泡|\b(melt\w*|char\w*|scorch\w*|singed|warp\w*|blacken\w*|turned (brown|black)|brown(ish)?|bubbling|fused)\b/,
  smell:/味|闻|臭|刺鼻|呛|\b(smell\w*|stink\w*|stench|odou?r|reek\w*|fumes?|whiff|acrid|stinging)\b/,
  fuel:/汽油|柴油|燃油|加油站|油箱|油管|油气|\b(gasoline|petrol|fuel|gas(?! mileage| station)|diesel|gas (station|pump|tank))\b/,
  co:/尾气|废气|排气|一氧化碳|怠速|热车|关着(车库|卷帘)?门|密闭|封闭|车库|\b(exhaust|carbon monoxide|idling|garage|tailpipe|muffler|closed up|windows up|running inside)\b/,
  dizzy:/晕|头(疼|痛|昏)|恶心|想吐|呕|犯困|困得|想睡|发沉|昏沉|没力气|喘|憋气|不舒服|发红|通红|\b(dizz\w*|headaches?|nause\w*|sick|drows\w*|sleepy|light ?headed|faint\w*|vomit\w*|throw(ing)? up|woozy|confused|groggy|pounding|breath\w*|short of breath)\b/,
  out:/叫不醒|没反应|不省|昏(倒|迷|过去)|晕(倒|过去)|倒(下|地|在)|没(了)?(意识|呼吸|知觉|动静)|不动了|瘫|抽搐|\b(unconscious|unresponsive|collapsed?|passed out|pass(ing)? out|won't wake|not waking|not moving|not breathing|slumped|seizure|limp|dropped to)\b/,
  blood:/血|割|划(破|伤|了|开|到)|口子|伤口|切(到|开)|扎(进|到|破)了?(手|脚|腿)|碎玻璃|\b(blood\w*|bleed\w*|cut|gash\w*|slic\w*|slash\w*|laceration|wound|stitches|gushing|sharp)\b/,
  burnt:/烫|起(了)?个?(大)?泡|水泡|灼|火辣辣|\b(scald\w*|blister\w*|burn(ed|t)? my|burned|peel\w*|boiling|searing|stings?|hurts?)\b/,
  eat:/喝|吞|咽|吃|舔|嚼|含|进嘴|嘴里|咬|\b(drank|drink\w*|swallow\w*|ate|eat\w*|lick\w*|sip\w*|chew\w*|lapp\w*|taste[ds]?|in (his|her|my|their) mouth)\b/,
  chem:/防冻液|冷却液|玻璃水|除垢|清洁(片|粉|剂|液)|清洗剂|药(水|片|粉)|电瓶水|酸液|化学|绿水|\b(antifreeze|coolant|washer fluid|descal\w*|cleaner|cleaning (tab\w*|water|solution|powder)|tablet|acid|chemical\w*|brake fluid|detergent)\b/,
  cell:/纽扣电池|扣式电池|小电池|圆电池|\b(coin|button|little|small|key) (cell|battery)\b/,
  brake:/刹|制动|\bbrak\w*|\bstopping\b/,
  pedal:/踏板|踩|脚(?!踏车)|\b(pedal|foot|stomp\w*|press\w*|pump\w* it|floor)\b/,
  nostop:/停不(下|住)|不减速|没减速|慢不下|刹不住|降不下来|还在(走|滑|冲|溜|往前)|往前(溜|滑|冲)|控制不住|\b((won't|wouldn't|doesn't|didn't|can't|not|cannot) (stop|slow)\w*|keeps? (going|rolling|gliding|moving|coasting)|coast\w*|slid|barely slow\w*|kept (going|rolling|moving))\b/,
  empty:/空(的|了|荡|空|踩)|到底|沉(到|下)|软绵|没(有)?(阻力|劲|力)|硬(得|邦|的)|\b(nothing happens|to the floor|all the way|spongy|mushy|sinks?|drops?|rock hard|stiff|no resistance|soft)\b/,
  speed:/油门|加速|提速|往前(窜|拱|冲)|自己(窜|冲|跑|往前)|转速|越(来越|跑越)快|轰|窜|飙|\b(accelerat\w*|speed(s|ing)? up|gas pedal|throttle|surg\w*|lung\w*|rev(s|ving)?|rpm|faster|took off|bolted|rac(es|ing)|off the gas|jumped forward)\b/,
  self:/自己|自动|没(碰|踩)|松(开|了|脚)|抬(起|脚|开)|挪开|不回(位|来)|弹不|卡(着|住)|勾住|\b(by itself|on its own|own its own|without me|let go|off the (gas|pedal)|foot off|stuck|jammed|hung open|come back up)\b/,
  wheelst:/方向|转向|打不动|掰|拐弯|转弯|\b(crank\w*|straight (on|ahead)|goes straight|going straight|steer\w*|turn(s|ing)? (the wheel|left|right)|steering wheel|the wheel (went|spins?|jerk\w*|locked|jammed|does)|curve|swerv\w*|lane)\b/,
  road:/高速|路上|开着|行驶|下坡|匝道|路口|对面|弯道|追尾|撞|\b(highway|freeway|interstate|driving|downhill|ramp|intersection|mph|at \d\d|oncoming|shoulder|rail|hit|crash\w*)\b/,
  wheel:/轮(子|胎|圈)|[前后左右]轮|车轮|螺(丝|母|栓)|爆胎|炸胎|\b(wheels?|tires?|tyres?|lug ?nuts?|nuts?|studs?|blowout|rim)\b/,
  loose:/掉(了|下|出)|松(了|动|垮)|没拧|脱落|飞出|歪|晃|甩|散|\b(loose|fell off|came off|fall(ing)? off|wobbl\w*|gone|missing|snapped|backing out|leaning|broke off|detached|shredded|blew (off|out|up)|explod\w*|burst|popped)\b/,
  under:/车底|底下|下面|底盘|千斤顶|顶(着|起)|支架|举升|架子|塌|压(着|住|到)|落下|矮|\b(under(neath)?|jack\w*|stands?|ramps|pinned|trapped|crush\w*|slipped|sinking|dropped|came down|lift)\b/,
  cord:/插(头|座|板|孔|排)|排插|电源线|电线|线(皮|头)|铜(丝|线)|外皮|高压线|橙色|\b(plug\w*|outlets?|sockets?|cords?|cables?|wir(e|es|ing)|copper|insulation|power strip|prongs?|orange)\b/,
  bare:/破(皮|了)|露(出|着|丝|在)|裂|咬|磨破|断(了|一)|\b(frayed|bare|exposed|chewed|cracked|torn|split|pinched|showing)\b/,
  wet:/湿|水(里|流|漏|滴|进|泡|淹|溅)|泡(在|了)?水|进水|淹|\b(wet|soak\w*|puddle|spill\w*|water (got|ran|run|drip|leak|in)\w*|sink|submerged|drip\w*|flood\w*)\b/,
  steam:/蒸汽|热气|喷|呲|热水|开水|滚水|\b(steam\w*|spray\w*|blast\w*|hiss\w*|spit\w*|hot water|scalding|squirt\w*|whistl\w*|scream\w*)\b/,
  press:/压力|锅炉|安全阀|泄压|炸|爆|崩|弹飞|砰|嘭|鼓|胀|膨|噼|啪|滋|\b(pressure|boiler|safety valve|relief valve|explo\w*|bang|boom|pop\w*|bulg\w*|swoll\w*|swell\w*|crackl\w*|gauge|needle|snapp\w*|groan\w*)\b/,
  batt:/电(池|瓶)|蓄电|动力电池|\b(batter\w*|pack|hv|high.voltage)\b/,
  hot:/烫|滚|发热|过热|很热|热得|\b(hot|overheat\w*|scorching|red.hot|warm to|boil\w*)\b/,
  strap:/(勒|缠|绞|箍|掐)[^，。,.]{0,6}(脖|颈|喉)|(脖|颈|喉)[^，。,.]{0,8}(勒|缠|绞|箍|卡)|喘不|憋气|\b(chok\w*|strangl\w*|can't breathe|neck)\b/,
  // Somebody shut in a car: a child, an old person or an animal; a place in the car; and locks, doors and keys.
  live:/孩子(?!锁)|小孩|幼儿(?!园)|婴儿(?!车)|宝宝|娃|小朋友|小女孩|小男孩|儿子|女儿|闺女|孙|侄|外甥|老[人爸妈伴]|爷爷|奶奶|外[公婆]|岁|[狗猫]|宠物|\b(kids?(?!'s?)|child(ren)?(?! ?(lock|seat|safety))|son|daughter|baby(?! seat)|toddler|infant|newborn|twins|boy|girl|old|grand\w+|mom|dad|wife|husband|passenger|someone|dogs?|pupp(y|ies)|cats?|pet)\b/,
  incar:/车(里|内|上|厢)|后[座排]|前排|副驾|后备|里[面头边]|在里|座椅|\b(in(side)? (the|my|a|our|that) (\w+ )?(car|suv|truck|van|vehicle|trunk|back|seat)|inside|back ?seat|trunk|in (there|it))\b/,
  lockd:/锁|钥匙|关(在|上|死|住)|困(?!难)|[打开拉推]不[开了动]|出不来|没人|车门|\b(lock\w*|unlock\w*|trapped|stuck|keys?|fob|doors?|handles?|open|get (him|her|them|it) out|lid|alone|left)\b/,
  // Held by the current, something hot in the eye, a car in the water.
  held:/(松|放|撒|甩|挣|缩|脱)不|不松手|不放手|(粘|吸|贴|黏)(在|住|着)|\b(let go|letting go|release|stuck (to|on)|frozen (to|on)|clamped|grip\w*|open (his|her|my) hand|pull (away|free))\b/,
  eyes:/眼(?!镜|前)|视线|视力|看不(清|见)|模糊|\b(eyes?|eyeballs?|eyelids?|vision|blurr\w*|blind\w*|can't see|cannot see)\b/,
  river:/河|湖|海|江|池|塘|水库|运河|水沟|积水|洪水|水(里|中|下|底)|\b(rivers?|lakes?|ponds?|canals?|ocean|sea|creek|reservoir|harbou?r|marina|bay|flood\w*|underwater|under water|water ?line|bridge|pier|dock|boat ramp)\b/,
  going:/沉|浮|漂|淹|没过|漫|灌|\b(sink\w*|sank|float\w*|submerged|going (under|down)|rising|filling|tilt\w*|drown\w*)\b/,
  bypass:/堵(死|住|上)|短接|剪(掉|了|断)|拆(掉|了)|绕过|还能(用|开)|能不能(用|开)|\b(bypass\w*|tape|cut off|is it (ok|safe|fine)|can i (still|keep)|still (use|drive)|plug the)\b/
};
const kindOf = x => { if (!x.danger) return ''; const FIRST = { shock: 'gen', sink: 'gen', eye: 'burn', outgas: 'out' }; if (x.kind) return x.kind === '-' ? null : FIRST[x.kind] || x.kind; const h = M.hurt(M.plain(x.q)); if (h) return KINDS.includes(h) ? h : FIRST[h] || null; const r = risk.check(x.q, x.cat, API); return !r ? null : KINDS.includes(r.kind) ? r.kind : 'gen'; };
const SIZE = 1 << 14, C = KINDS.length, KEEP = 40000;
// The parts of a question, each with its strength: words, word beginnings and pairs in one block, ideas and pairs of ideas in the other.
const make = (N, I) => { const h = s => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0) % N; }, names = Object.keys(I);
  return (q, cat) => { const f = new Set(), en = q.match(/[a-z']+/g) || []; for (const w of q.match(/[a-z']+|[\u4e00-\u9fff]+/g) || []) { if (/[a-z]/.test(w)) { f.add(h('w' + w)); if (w.length > 4) f.add(h('s' + w.slice(0, 4))); } else for (let n = 1; n <= 2; n++) for (let i = 0; i + n <= w.length; i++) f.add(h(w.slice(i, i + n))); } for (let i = 0; i + 1 < en.length; i++) f.add(h(en[i] + ' ' + en[i + 1]));
    const c = names.filter(n => I[n].test(q)), all = [...c, ...c.flatMap((a, i) => c.slice(i + 1).map(b => a + b)), '@' + cat], n = 1 / Math.sqrt(f.size || 1), m = 1 / Math.sqrt(all.length); return [...[...f].map(k => [k, n]), ...all.map(k => [h('#' + k), m])]; }; };
const odds = (f, W, B) => { const s = B.slice(), C = B.length; for (const [k, v] of f) for (let c = 0; c < C; c++) s[c] += W[k * C + c] * v; const top = Math.max(...s), e = s.map(v => Math.exp(v - top)), sum = e.reduce((a, v) => a + v); return e.map(v => v / sum); };
// The everyday sentences of the search are ordinary questions too, except those of answers that sit next to a danger.
const NEAR = ['brakelight', 'overheat', 'oillight', 'leaks', 'smell', 'exhaustsmoke', 'steering', 'parkbrake', 'flat', 'patch', 'wrongfuel', 'slip', 'gasketleak', 'under', 'trip', 'mice', 'wheellock', 'lockedin', 'catgone', 'stall', 'channel', 'steam', 'wanddrip', 'gauge', 'kids', 'tankmix', 'dropped', 'blackout', 'smashed', 'lugstuck', 'highidle', 'startsort', 'curbrash', 'washbay', 'beamaim', 'wheelbearing', 'headgasket', 'evempty', 'drivebelt', 'fuelpumpbad', 'diybrake', 'hotcabin', 'extinguisher', 'cvaxle', 'laneoff', 'onepedal', 'lampfog', 'gclean', 'drowsy', 'chains', 'mirrorfell', 'headliner', 'totaled', 'wipedata', 'phonecharge', 'radio', 'recycle', 'plate', 'leaseend', 'dashsound', 'diyoil', 'nitrogen', 'isgoff', 'evhome', 'evplug', 'temp', 'timer', 'preinf'], SAYS = require(at('app/says.js'));
const parts = make(SIZE, IDEAS), words = ['coffee', 'car'].flatMap(cat => API[cat].kbFor('').filter(e => !NEAR.includes(e.id)).flatMap(e => [...e.kw.split('|'), e.zh[0], e.en[0]].map(k => [cat, k.replace(/\+/g, ' ')])));
const everyday = Object.entries(SAYS).flatMap(([cat, all]) => Object.entries(all).filter(([id]) => !NEAR.includes(id)).flatMap(([, l]) => l.split('|').filter(q => q[0] !== '=').map(q => [cat, q]))).filter(([cat, q]) => !risk.check(q, cat, API));
const rows = [...read(at('tools/sense-data.txt')).map(x => ({ ...x, y: KINDS.indexOf(kindOf(x)) })).filter(x => x.y >= 0).map(x => [parts(M.plain(x.q), x.cat), x.y, 1]), ...words.map(([cat, q]) => [parts(M.plain(q), cat), 0, 1693 / words.length]), ...everyday.map(([cat, q]) => [parts(M.plain(q), cat), 0, 120 / everyday.length])];
let seed; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, w = new Float64Array(SIZE * C), g = new Float64Array(SIZE * C), b = Array(C);
// The mean of the last rounds is kept, so that one new sentence does not tip others over a limit. The order of the sentences alone can move
// the dangers missed from 7 to 11 of 62, so the whole training is done several times in another order and the mean of all of them is kept.
const ROUNDS = 24, LAST = 12, SEEDS = [7, 101, 2027, 31337, 777001], mean = new Float64Array(SIZE * C), meanB = Array(C).fill(0);
for (const start of SEEDS) { seed = start; w.fill(0); g.fill(1e-6); b.fill(0); for (let e = 0; e < ROUNDS; e++) {
  for (let i = rows.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [rows[i], rows[j]] = [rows[j], rows[i]]; }
  for (const [f, y, much] of rows) { const p = odds(f, w, b); for (let c = 0; c < C; c++) { const d = (p[c] - (c === y ? 1 : 0)) * much; b[c] -= .05 * d; for (const [k, v] of f) { const i = k * C + c, z = d * v + 2e-6 * w[i]; g[i] += z * z; w[i] -= .25 * z / Math.sqrt(g[i]); } } }
  if (e >= ROUNDS - LAST) { w.forEach((v, i) => { mean[i] += v / LAST / SEEDS.length; }); b.forEach((v, c) => { meanB[c] += v / LAST / SEEDS.length; }); }
} }
w.set(mean); meanB.forEach((v, c) => { b[c] = v; });
// Only the strongest weights are kept, as pairs of bytes: how many places to skip, then the weight.
const size = Array.from(w, Math.abs).sort((x, y) => y - x), top = size[0], bytes = []; let gap = 0;
w.forEach(v => { const n = Math.abs(v) < size[KEEP] ? 0 : Math.round(v / top * 127); if (!n) { gap++; return; } while (gap > 254) { bytes.push(255, 0); gap -= 255; } bytes.push(gap, n & 255); gap = 0; });
fs.writeFileSync(at('app/sense.js'), `// Written by tools/sense.js, do not edit. A small model that guesses whether a question could be about something dangerous, and which danger. It
// runs here in the page and sends nothing. The rules in risk.js come first. What the model is sure of is shown as a guess that the reader can wave aside.
(function (root) {
  // From LIMIT on the page asks about danger first, from SURE on it opens the warning of that kind.
  const LIMIT = .07, SURE = .6, KINDS = ${JSON.stringify(KINDS)}, B = [${b.map(v => v.toFixed(4))}], STEP = ${(top / 127).toFixed(6)}, SIZE = ${SIZE}, M = typeof module !== 'undefined' ? require('./match.js') : root.AtlasMatch;
  const IDEAS = {
${Object.entries(IDEAS).map(([k, v]) => `    ${k}: ${v}`).join(',\n')}
  };
  const W = new Float32Array(SIZE * KINDS.length), raw = atob('${Buffer.from(bytes).toString('base64')}'); for (let i = 0, at = 0; i < raw.length; i += 2) { at += raw.charCodeAt(i); const v = raw.charCodeAt(i + 1); if (v) W[at++] = STEP * (v > 127 ? v - 256 : v); }
  const parts = (${make})(SIZE, IDEAS);
  const odds = ${odds};
  const all = (q, cat) => odds(parts(M.plain(q), cat), W, B), said = q => !!(q || '').trim(), score = (q, cat) => 1 - all(q, cat)[0];
  // A named danger needs a word that belongs to it. "Cannot breathe" alone is not exhaust, and water around a handle is not a fire. With no such word at all it stays a question, unless the score is very high.
  const SIGNS = { gen: 'zap fire char smell fuel cord press hot batt bypass bare strap', brake: 'brake pedal nostop', accel: 'speed pedal', steer: 'wheelst', wheel: 'wheel', crush: 'under', exhaust: 'co', wet: 'wet', swallow: 'cell', burn: 'burnt steam hot', poison: 'chem', out: 'out', bleed: 'blood', shut: 'lockd', sink: 'going', shock: 'held', eye: 'eyes' }, shows = (k, q) => (SIGNS[k] || '').split(' ').some(n => IDEAS[n] && IDEAS[n].test(q));
  // Three pages that share a kind in the model: the eye among the burns, a hand held by the current and a car in the water among the general dangers.
  const NARROW = (k, t) => { const is = n => IDEAS[n].test(t); return k === 'burn' && is('eyes') ? 'eye' : k !== 'gen' ? k : is('river') && is('going') && !is('cord') && !is('fire') ? 'sink' : is('held') && (is('body') || is('who')) && (is('cord') || is('zap') || is('steam') || /机|\\b(machine|maker|brewer)\\b/.test(t)) && !is('fire') ? 'shock' : k; };
  // The kind of danger, or null when it is not sure enough. Sure of danger but torn between kinds: the general warning.
  function kind(q, cat) { if (!said(q)) return null; const p = all(q, cat); let k = 1; for (let i = 2; i < p.length; i++) if (p[i] > p[k]) k = i; if (1 - p[0] < SURE) return null; const t = M.plain(q), name = NARROW(KINDS[p[k] >= .35 ? k : 1], t); if (name === 'shut') return M.allOut(q) || !shows(name, t) || !(IDEAS.live.test(t) || IDEAS.who.test(t)) ? null : name; return shows(name, t) ? name : shows('gen', t) || 1 - p[0] >= .85 ? 'gen' : null; }
  const api = { score, kind, wary: (q, cat) => said(q) && score(q, cat) >= LIMIT };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasSense = api;
})(typeof self !== 'undefined' ? self : this);
`);
console.log('app/sense.js', fs.statSync(at('app/sense.js')).size, 'bytes,', rows.length, 'sentences and search words');
