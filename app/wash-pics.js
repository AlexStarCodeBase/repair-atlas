// Drawings for washing machines: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./wash-models.js') : root.WashAtlas;
  if (!X || !X.H || !L || !P || !A || !A.WASH) return;
  const { p, c, r, t, g, arrow, turn, plug, yes, bad } = X.H, D = X.D;

  // --- pieces ---
  const cloth = (x, y, k = 'act') => p(`M${x} ${y}q5-9 13-6t12 3q6 6 0 12t-13 4-12-3q-6-4 0-10z`, k);
  // The washer from the front, 72 by 92 with its feet. load = where the laundry lies: 'side' in one heap, 'even' spread out.
  const front = (x, y, load = '', z = 1, a = 0) => g(x, y, g(0, 0, r(0, 0, 72, 84, 5) + p('M0 16h72', 'th') + c(12, 8, 4, 'dark') + r(44, 4, 20, 8, 2, 'glass') + c(36, 48, 26, 'dark') + c(36, 48, 20) + (load === 'side' ? cloth(36, 50) + cloth(38, 40, 'red') + cloth(30, 56, 'mid') : load === 'even' ? cloth(20, 54) + cloth(38, 54, 'red') + cloth(28, 46, 'mid') : '') + r(6, 84, 10, 7, 2, 'dark') + r(56, 84, 10, 7, 2, 'dark'), 1, a), z);
  const shaking = (x, y) => p(`M${x - 7} ${y + 14}q-6 8 0 16t0 16M${x - 15} ${y + 18}q-5 6 0 12t0 12M${x + 79} ${y + 14}q6 8 0 16t0 16M${x + 87} ${y + 18}q5 6 0 12t0 12`, 'redl'), floor = (x, y, w) => p(`M${x} ${y}h${w}`, 'th');
  const back = (x, y, bolts = 1, z = 1) => g(x, y, r(0, 0, 72, 84, 5, 'mid') + [[18, 26], [54, 26], [18, 60], [54, 60]].map(([a, b]) => bolts ? c(a, b, 7, 'lit') + p(`M${a - 3} ${b}h6`, 'th') : c(a, b, 6)).join('') + r(6, 84, 10, 7, 2, 'dark') + r(56, 84, 10, 7, 2, 'dark'), z);
  const top = (x, y, load = '', z = 1) => g(x, y, r(0, 0, 72, 84, 5) + r(12, 6, 48, 18, 4, 'dark') + c(36, 54, 18, 'mid') + r(6, 84, 10, 7, 2, 'dark') + r(56, 84, 10, 7, 2, 'dark'), z);
  const foot = (x, y, nut = 1) => p(`M${x} ${y - 26}v22`, 'thick') + (nut ? r(x - 10, y - 24, 20, 8, 2, 'lit') : '') + r(x - 13, y - 5, 26, 7, 3, 'dark'), wrench = (x, y, a) => g(x, y, p('M0 0V34', 'thick') + p('M-7-10L-5 0H5L7-10', 'thick'), 1, a), level = (x, y) => r(x, y, 60, 14, 4, 'lit') + r(x + 20, y + 3, 20, 8, 3) + c(x + 30, y + 7, 2.5, 'ok');
  // Water in the drum, seen through the door; the washer from behind with its hose in the wall pipe: kink = pinched, deep = pushed in too far; the filter at the bottom front.
  const pool = (x, y, z = 1) => g(x, y, front(0, 0) + p('M17 52q5-4 10 0t10 0 10 0 9 0A20 20 0 0 1 17 52z', 'water'), z), drip = (x, y) => p(`M${x} ${y - 7}C${x + 4} ${y - 1} ${x + 5} ${y + 1} ${x + 5} ${y + 3}A5 5 0 0 1 ${x - 5} ${y + 3}C${x - 5} ${y + 1} ${x - 4} ${y - 1} ${x} ${y - 7}z`, 'water');
  const pipe = (x, y, how = '') => g(x, y, r(0, 0, 62, 84, 5, 'mid') + r(92, 34, 16, 56, 2) + p(how === 'kink' ? 'M54 72H70L62 60L80 52V22Q80 12 90 12T100 22V44' : how === 'deep' ? 'M54 72H70Q80 72 80 62V22Q80 12 90 12T100 22V80' : 'M54 72H70Q80 72 80 62V22Q80 12 90 12T100 22V50', how ? 'red' : 'thick').replace('class="pc-red"', 'class="pc-redl"'));
  const hatch = (x, y, z = 1) => g(x, y, r(0, 0, 58, 44, 4) + r(10, 10, 38, 26, 3, 'dark') + c(36, 23, 9, 'act') + r(30, 21, 12, 4, 1) + p('M16 28v10h-8', 'thick'), z), pan = (x, y) => r(x, y, 56, 9, 3, 'mid') + p(`M${x + 5} ${y + 2}h46`, 'water'), brush = (x, y) => r(x, y, 34, 7, 3, 'dark') + p(`M${x + 3} ${y + 7}v7M${x + 9} ${y + 7}v7M${x + 15} ${y + 7}v7M${x + 21} ${y + 7}v7`);
  const foam = (x, y) => [[0, 0, 7], [11, -4, 8], [22, 1, 7], [6, 9, 6], [17, 9, 7]].map(([a, b, q]) => c(x + a, y + b, q)).join(''), smell = (x, y, k = 'go') => p(`M${x} ${y}q-6-7 0-14t0-14M${x + 12} ${y}q-6-7 0-14t0-14M${x + 24} ${y}q-6-7 0-14t0-14`, k);
  const again = (x, y = 14) => arrow(x - 20, y + 38, x - 4, y + 38) + front(x, y, 'even', .6) + yes(x + 44, y + 2);

  Object.assign(D, {
    waface: () => front(14, 8, 'even') + yes(92, 16) + p('M112 8v92', 'th') + top(128, 8, '', .8) + bad(190, 14) + g(200, 4, r(0, 0, 32, 46, 3) + c(16, 24, 10, 'dark') + r(0, 48, 32, 46, 3) + c(16, 72, 10, 'dark'), .95) + bad(216, 50),
    wawhen: () => front(30, 8, 'side', 1, 4) + shaking(28, 10) + t(150, 74, '?', 44, 'v'),
    waload: () => front(8, 10, 'side', .95) + arrow(79, 56, 95, 56) + front(98, 10, 'even', .95) + again(185, 24),
    walevel: () => front(14, 14, '', .9, 0) + level(17, 0) + floor(4, 98, 90) + arrow(96, 24, 80, 30) + foot(124, 92) + wrench(142, 72, 90) + turn(124, 40, 13, 1) + again(185, 24),
    wadrum: () => front(16, 8) + arrow(110, 40, 74, 50) + arrow(74, 62, 110, 72) + back(138, 8, 1, .95) + t(214, 60, '?', 24, 'v'),
    wabolts: () => g(32, 8, plug(0, 0), .7) + bad(72, 14) + back(52, 32, 1, .72) + wrench(112, 75, 90) + turn(126, 42, 12, -1) + arrow(128, 74, 146, 74) + back(154, 32, 0, .72) + yes(216, 38),
    waspread: () => front(20, 8, 'side') + arrow(100, 54, 124, 54) + front(132, 8, 'even') + yes(212, 16),
    waask: () => back(24, 8) + t(108, 74, '?', 36, 'v') + r(146, 16, 78, 74, 5) + p('M158 34h54M158 50h54M158 66h36', 'th'),
    wastand: () => foot(38, 92) + foot(78, 92) + floor(16, 96, 86) + yes(58, 40) + p('M116 8v92', 'th') + g(140, 6, r(0, 0, 44, 44, 4) + c(22, 24, 13, 'dark') + r(0, 46, 44, 44, 4) + c(22, 70, 13, 'dark'), 1) + bad(200, 30),
    // Water that stays in, and wet laundry.
    waseen: () => pool(18, 8) + t(112, 72, '?', 40, 'v') + g(146, 14, front(0, 0, 'even', .9)) + drip(168, 66) + drip(180, 70),
    waspeed: () => r(20, 18, 124, 74, 6, 'dark') + t(34, 40, 'SPIN', 13, 'inv') + ['No Spin', 'Low', 'High'].map((w, i) => c(40, 54 + i * 14, 4, i === 2 ? 'lit' : 'mid') + t(52, 58 + i * 14, w, 11, 'inv')).join('') + arrow(116, 78, 116, 46) + arrow(152, 54, 172, 54) + front(180, 24, 'even', .7),
    wasuds: () => front(20, 8) + foam(44, 52) + arrow(102, 54, 124, 54) + front(134, 8, 'even') + yes(214, 16),
    wahose: () => pipe(4, 8, 'kink') + bad(96, 90) + arrow(116, 50, 128, 50) + pipe(130, 8) + yes(222, 90),
    wafilter: () => g(14, 6, plug(0, 0), .7) + bad(50, 12) + hatch(12, 30) + pan(8, 82) + turn(48, 44, 11, -1) + arrow(76, 54, 96, 54) + c(120, 54, 15, 'act') + r(112, 50, 16, 7, 2) + brush(102, 26) + p('M108 82q12 6 24 0', 'water') + arrow(142, 54, 158, 54) + hatch(164, 30) + yes(212, 90),
    wapour: () => r(112, 34, 22, 62, 3) + p('M58 20h34l-6 26h-22z', 'act') + p('M90 26Q116 18 122 40', 'water') + arrow(123, 48, 123, 84) + t(164, 74, '?', 44, 'v'),
    wacalib: () => r(18, 26, 116, 56, 6, 'dark') + r(30, 36, 40, 18, 3) + t(76, 72, 'Temp. + Delay End', 10, 'inv').replace('x="76"', 'x="26"') + t(38, 50, 'Cb', 14) + c(110, 46, 9, 'lit') + t(140, 24, '3 s', 13, 'v') + front(160, 10) + turn(196, 58, 13, 1),
    // Smells.
    wasmellq: () => front(40, 12) + smell(62, 66) + t(150, 74, '?', 44, 'v'),
    waseal: () => c(62, 54, 44, 'dark') + c(62, 54, 34) + p('M34 74q28 22 56 0', 'redl') + cloth(48, 78) + arrow(92, 90, 118, 82) + arrow(126, 54, 146, 54) + front(154, 8, '', .95) + yes(226, 18),
    wadrawer: () => r(14, 20, 86, 30, 4, 'dark') + r(22, 40, 70, 34, 4) + p('M34 50h16M56 50h26', 'th') + arrow(57, 78, 57, 98) + brush(112, 34) + p('M112 62q17 8 34 0', 'water') + arrow(154, 52, 170, 52) + r(176, 34, 54, 26, 4) + yes(222, 26),
    watub: () => front(16, 8) + r(100, 20, 34, 40, 4, 'act') + r(108, 12, 18, 9, 2, 'dark') + arrow(98, 50, 78, 54) + turn(52, 56, 12, 1) + arrow(140, 54, 156, 54) + front(162, 12, '', .85) + yes(222, 88),
    waring: () => top(24, 8) + c(60, 62, 21, 'th') + p('M42 58q6-4 12 0t12 0 12 0', 'water') + yes(116, 16) + t(140, 60, '= OK', 20, 'v'),
    waplumb: () => r(30, 30, 22, 64, 3) + p('M33 34q8-5 16 0v12h-16z', 'water') + drip(28, 26) + drip(56, 28) + bad(74, 40) + p('M100 8v92', 'th') + g(120, 14, r(0, 0, 90, 74, 5) + p('M14 20h62M14 38h62M14 56h40', 'th')) + wrench(200, 64, 40),
    wacall: () => front(16, 8, 'even', .95, 0) + shaking(18, 6) + r(120, 18, 84, 72, 5) + yes(134, 34) + yes(134, 54) + yes(134, 74) + p('M150 34h44M150 54h44M150 74h30', 'th')
  });
  // --- a drawing for every answer of the three questions (pairs.js) ---
  const N = { waFront: () => front(84, 8, 'even'), waOther: () => top(58, 8, '', .95) + g(154, 6, r(0, 0, 40, 46, 3) + c(20, 24, 13, 'dark') + r(0, 48, 40, 46, 3) + c(20, 72, 13, 'dark')), waNew: () => front(64, 8) + p('M150 30l24-12 24 12v34l-24 12-24-12zM150 30l24 12 24-12M174 42v34', 'l'), waOnce: () => front(84, 8, 'side', 1, 3) + shaking(82, 8), waAlways: () => [22, 96, 170].map(x => front(x, 26, 'even', .62, 4) + g(x, 22, shaking(0, 0), .62)).join(''), waMoves: () => front(50, 8) + arrow(146, 44, 116, 44) + arrow(146, 62, 176, 62) + yes(196, 53), waStuck: () => front(50, 8) + arrow(176, 53, 138, 53) + bad(196, 53),
    waWater: () => pool(84, 8), waDamp: () => front(84, 8, 'even') + drip(108, 70) + drip(122, 74) + drip(136, 70), waRing: () => top(84, 8) + p('M174 30q8 10 0 20M184 24q12 16 0 32', 'go'), waRuns: () => r(110, 30, 22, 62, 3) + p('M88 14Q116 10 121 36', 'water') + arrow(121, 44, 121, 82) + yes(158, 60), waBacks: () => r(110, 30, 22, 62, 3) + p('M113 34q8-5 16 0v20h-16z', 'water') + arrow(121, 28, 121, 8) + drip(98, 30) + drip(144, 30) + bad(166, 60),
    waMusty: () => front(84, 8) + [[106, 40], [134, 44], [112, 70], [130, 68]].map(([a, b]) => c(a, b, 4, 'dark')).join(''), waSewer: () => pipe(66, 8, 'deep') + smell(182, 40), waBurnt: () => front(84, 8) + p('M112 4q-6-4 0-8M126 4q-6-4 0-8', 'th') + p('M120 36l-10 18h8l-4 16 14-20h-8l4-14z', 'lit') };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['washake/waface'] = { yes: 'waFront', no: 'waOther' }; P.ONE['washake/wawhen'] = { new: 'waNew', once: 'waOnce', always: 'waAlways' }; P.ONE['wadrain/waseen'] = { water: 'waWater', damp: 'waDamp', ring: 'waRing' }; P.ONE['wadrain/wapour'] = { down: 'waRuns', back: 'waBacks' }; P.ONE['wasmell/wasmellq'] = { must: 'waMusty', sewer: 'waSewer', burnt: 'waBurnt' };
  P.ONE['washake/wadrum'] = { moves: 'waMoves', stuck: 'waStuck' };

  const RULES = [[/^(?:是|看它是不是) ?LG 的滚筒/, 'waface'], [/什么时候开始晃/, 'wawhen'], [/^按暂停，等滚筒停稳、水排掉/, 'waload'], [/顶板的对角/, 'walevel'], [/推一推滚筒/, 'wadrum'], [/^先拔掉插头。/, 'wabolts'], [/^按暂停，等滚筒停稳，把衣服/, 'waspread'], [/^刚装好的滚筒/, 'waask'], [/^看四只脚/, 'wastand'], [/^还是晃|^还是不行：先不要再用|^还是有味道/, 'wacall'],
    [/筒里有没有积水/, 'waseen'], [/脱水转速（Spin）|^看洗的是哪个程序/, 'waspeed'], [/^按暂停，等它停稳/, 'waload'], [/很多泡沫/, 'wasuds'], [/的排水管/, 'wahose'], [/^先拔掉插头，等水放凉/, 'wafilter'], [/往排水口慢慢倒/, 'wapour'], [/Delay End/, 'wacalib'], [/^闻一闻空筒/, 'wasmellq'], [/橡胶圈/, 'waseal'], [/洗衣液盒拉出来/, 'wadrawer'], [/^把筒清空/, 'watub'],
    [/平衡环|^刚搬过机器/, 'waring'], [/^筒里看得到水/, 'waseen'], [/^先不要再洗衣服|^请水管工/, 'waplumb'], [/^通好以后/, 'wahose']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'wash' ? (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.wash = {
    wadrain: [pool(24, 6), front(24, 6, 'even') + yes(108, 16), '筒里没有积水，衣服只有点潮，不滴水', 'No water in the drum, and the laundry is damp but does not drip'],
    wasmell: [front(24, 6) + smell(48, 60, 'redl'), front(24, 6) + yes(108, 16), '空筒闻不出霉味或臭味', 'The empty drum has no musty or bad smell'],
    waring: [top(24, 6) + p('M104 30q8 10 0 20M114 24q12 16 0 32', 'go'), top(24, 6) + yes(108, 16), '筒里看不到水，只有一点晃水声', 'No water to see in the drum, only a little sloshing'],
    wapipe: [g(28, 0, D['pair-waBacks']().replace(/^/, ''), .7, 0), front(24, 6, 'even') + yes(108, 16), '水倒进排水口，很快流下去', 'Water poured into the drain runs down quickly'],
    washake: [front(24, 6, 'side', 1, 4) + shaking(22, 6), front(24, 6, 'even') + yes(108, 16), '脱水时只有一点抖，机器不走动', 'Only a little shaking in the spin, and it stays in its place'],
    waother: [top(24, 6) + bad(108, 16), front(24, 6, 'even') + yes(108, 16), '门在正面的 LG 洗衣机，才照这里的步骤做', 'The steps here fit only an LG washer with the door in front']
  };
  L.PART.wash = {
    wdrum: ['装衣服的筒，脱水时转得最快。', 'The drum that holds the laundry. It turns fastest in the spin.'], laundry: ['缠在一边，重量就偏了。大约三分之二满最好。', 'Tangled on one side, it puts the weight there. About two thirds full is best.'], wfeet: ['底下四只能调高低的脚，上面有锁紧螺母。', 'The four feet underneath that can be set higher or lower. Each has a lock nut.'],
    gasket: ['门口一圈软橡胶，挡住水。头发和线头爱藏在褶里。', 'The soft ring at the door that keeps the water in. Hair and lint hide in its folds.'], drawer: ['放洗衣液的地方，要常拿出来冲一冲。', 'Where the detergent goes. Rinse it out from time to time.'], pumpfilter: ['正面底部小盖板后面，拦住硬币和线头。放掉水再拧开。', 'Behind the small cover at the bottom front. It catches coins and lint. Let the water out before you open it.'],
    draintube: ['背后的软管，把脏水送进墙上的排水管。', 'The hose at the back that takes the dirty water to the drain pipe in the wall.'], wlid: ['停稳以后才能打开。脱水时会锁住。', 'Open it only once the drum stands still. It locks during the spin.'],
    shipbolts: ['运输时固定滚筒的长螺栓，在背后。装好后必须拆掉。', 'Long bolts at the back that hold the drum in transport. They have to come out once the washer is in place.'], foamblock: ['运输时垫在滚筒底下的泡沫，也要拿走。', 'The foam under the drum in transport. It has to come out too.'], wkeys: ['选程序和脱水转速的地方。出故障时，这里会显示代码。', 'Where you choose the cycle and the spin speed. It shows a code when something is wrong.'],
    wdoor: ['滚筒停稳以后才能开。', 'Open it only once the drum stands still.'], wbody: ['机身。不要自己拆开。', 'The cabinet. Do not open it yourself.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['wash', /运输螺栓/, /\bshipping bolts?\b/i, '运输螺栓', 'Shipping bolt', '出厂时在背后固定滚筒的长螺栓，装好后要拆掉。', 'A long bolt that holds the drum from the back until the washer is in place.', () => small(r(6, 12, 34, 7, 3, 'mid') + r(2, 8, 10, 15, 2, 'lit'))],
    ['wash', /锁紧螺母/, /\block nuts?\b/i, '锁紧螺母', 'Lock nut', '机脚上的螺母，拧紧后脚就不会自己转动。', 'The nut on a foot. Once tight, it keeps the foot from turning by itself.', () => small(foot(24, 36))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
