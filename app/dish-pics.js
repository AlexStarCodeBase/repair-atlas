// Drawings for dishwashers: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./dish-models.js') : root.DishAtlas;
  if (!X || !X.H || !L || !P || !A || !A.DISH) return;
  const { p, c, r, t, g, arrow, turn, clock, yes, bad, drop, steam, bottle, cloth, wall, plug } = X.H, D = X.D;

  // --- pieces ---
  const water = (x, y, w, h) => p(`M${x} ${y}q${w / 4}-5 ${w / 2} 0t${w / 2} 0v${h}h${-w}z`, 'water');
  // The machine from the front with the door off, 76 by 90. n = how high the water stands.
  const box = (x, y, n = 0, z = 1) => g(x, y, r(0, 0, 76, 90, 5) + r(7, 8, 62, 68, 3, 'mid') + (n ? water(8, 76 - n, 60, n) : '') + p('M12 28h52M12 28v-8M64 28v-8M20 28v-7M30 28v-7M40 28v-7M50 28v-7M12 50h52M12 50v-8M64 50v-8M20 50v-7M30 50v-7M40 50v-7M50 50v-7', 'th') + r(30, 72, 16, 8, 2, 'act'), z);
  const cup = (x, y, z = 1) => g(x, y, p('M0 0h24l-3 28h-18z') + p('M2.2 10h19.600l-2 18h-15.600z', 'water') + p('M23 6q9 0 7 8t-9 6'), z);
  // The filter: a cylinder that stands in a flat round sieve.
  const sieve = (x, y, dirt = 0, z = 1) => g(x, y, p('M0 40h64l-8 12h-48z', 'mid') + r(20, 6, 24, 42, 4, 'act') + p('M25 12v30M32 12v30M39 12v30', 'w') + r(22, 0, 20, 7, 3, 'dark') + (dirt ? c(18, 42, 3, 'red') + c(47, 40, 3.5, 'red') + c(52, 45, 2.5, 'red') + c(12, 45, 2.5, 'red') : ''), z);
  const cover = (x, y, a = 0, z = 1) => g(x, y, g(0, 0, r(-14, -8, 28, 16, 4, 'lit') + r(-3, -17, 6, 12, 2, 'lit'), 1, a), z), wheel = (x, y) => c(x, y, 13, 'dark') + p(`M${x} ${y - 9}v18M${x - 9} ${y}h18M${x - 6.4} ${y - 6.4}l12.800 12.800M${x + 6.4} ${y - 6.4}l-12.800 12.800`, 'w');
  const spoon = (x, y, a) => g(x, y, p('M0 0V34', 'thick') + c(0, -5, 7, 'mid'), 1, a), again = (x, y = 26) => arrow(x - 22, y + 26, x - 5, y + 26) + box(x, y, 0, .62) + yes(x + 40, y + 6);
  const sink = (x, y) => p(`M${x} ${y}h70M${x + 8} ${y}v16q0 6 6 6h42q6 0 6-6v-16`) + r(x + 23, y + 26, 24, 30, 5, 'dark') + p(`M${x + 35} ${y + 22}v4`, 'thick'), hose = (x, y, d) => g(x, y, p(d, 'cable'));
  const plate = (x, y, s, z = 1) => g(x, y, r(0, 0, 96, 46, 4, 'mid') + t(8, 18, 'E-Nr.', 12) + t(8, 37, s, 14, 'v'), z);

  const arm = (x, y) => r(x, y, 92, 14, 6, 'mid') + c(x + 46, y + 7, 9, 'dark') + [12, 28, 64, 80].map(i => c(x + i, y + 7, 2.6, 'glass')).join('');
  // The code a step is about, as the display writes it: the first one named in the step.
  const shown = z => (/^((?:E:)?[A-Za-z]{1,3}\d{0,2}[A-Z]?\d?(?:-\d\d)?|\d[A-Z])(?=[ 、：，])/.exec(z.replace(/^屏幕上有 /, '')) || [0, 'E ?'])[1];

  Object.assign(D, {
    dwplate: () => box(6, 10, 0, .95) + p('M84 96L112 104H190L204 96z', 'b') + arrow(100, 76, 118, 60) + plate(124, 24, 'SHE53…'),
    dwmuch: () => box(20, 10, 22) + arrow(110, 60, 98, 68) + t(120, 40, '?', 30, 'v') + cup(150, 50, 1.1) + cup(192, 50, 1.1),
    dwreset: z => r(10, 24, 104, 30, 5, 'dark') + c(28, 39, 9, 'lit') + r(48, 32, 34, 14, 2, 'glass') + p('M28 92V56', 'thick') + arrow(28, 72, 28, 52) + clock(140, 34, (/(\d) 秒/.exec(z) || [0, '4'])[1] + ' s') + arrow(162, 54, 176, 54) + box(180, 14, 8, .7) + arrow(207, 80, 207, 100),
    dwfilter: () => sieve(10, 40, 1) + arrow(42, 36, 42, 12) + turn(78, 28, 13, -1) + arrow(82, 62, 98, 62) + p('M112 8h22v10', 'thick') + drop(134, 28) + drop(130, 42, .8) + drop(139, 44, .8) + sieve(104, 48, 0, .9) + again(186),
    // A small cup in the middle of the lower spray arm, pulled out by its handle and emptied.
    dwtrap: () => r(8, 74, 100, 12, 6, 'mid') + r(46, 40, 24, 36, 4, 'act') + p('M50 40q8-18 16 0', 'thick') + c(54, 66, 2.5, 'red') + c(62, 69, 3, 'red') + arrow(88, 62, 100, 30) + arrow(116, 56, 134, 56) + g(150, 64, r(-12, -18, 24, 36, 4, 'act') + p('M-8-18q8-18 16 0', 'thick'), 1, 115) + c(158, 92, 2.5, 'red') + c(150, 98, 3, 'red') + c(166, 98, 2, 'red') + again(196),
    dwpump: () => wheel(34, 74) + cover(44, 40, 14) + spoon(74, 30, 62) + arrow(82, 34, 82, 10) + c(20, 58, 3, 'red') + c(48, 84, 3, 'red') + p('M12 86l8-5 2 9z', 'red') + arrow(104, 54, 118, 54) + wheel(142, 74) + cover(142, 48) + arrow(142, 8, 142, 26) + again(186),
    dwhose: () => sink(8, 14) + hose(0, 0, 'M52 60H78Q92 60 88 46T100 30Q112 26 114 44V100') + bad(96, 62) + arrow(120, 54, 134, 54) + hose(0, 0, 'M134 60Q146 60 146 30Q148 14 156 16Q164 18 164 34V100') + again(190),
    dwflush: () => sink(8, 14) + hose(0, 0, 'M52 60H72') + arrow(74, 60, 96, 60) + hose(0, 0, 'M100 60H124Q134 60 134 76V100') + p('M176 12h22v12', 'thick') + drop(198, 36) + drop(198, 50, .8) + hose(0, 0, 'M198 62V100') + yes(222, 40),
    dwgap: () => p('M20 78h200', 'thick') + p('M60 78V40q0-18 18-18t18 18', 'thick') + r(134, 46, 24, 32, 6, 'mid') + g(146, 26, r(-13, -8, 26, 14, 5, 'lit')) + arrow(176, 44, 176, 14) + c(141, 62, 2.5, 'red') + c(150, 56, 2.5, 'red') + hose(0, 0, 'M146 80V104'),
    dwarm: () => arm(20, 40) + c(34, 47, 2.6, 'red') + c(98, 47, 2.6, 'red') + p('M140 14l-34 28', 'thick') + arrow(150, 30, 168, 22) + arm(130, 66) + turn(180, 56, 20) + yes(222, 40),
    dwload: () => box(14, 10, 0, 1.05) + arrow(108, 40, 126, 40) + p('M138 88h88', 'thick') + [0, 1, 2, 3].map(i => p(`M${146 + i * 20} 86q-8-24 6-46`, 'l')).join('') + arrow(196, 28, 214, 28) + yes(222, 14),
    dwpod: () => r(22, 26, 78, 62, 6, 'mid') + r(34, 38, 40, 36, 4, 'dark') + r(44, 46, 20, 18, 4, 'act') + arrow(54, 8, 54, 34) + g(146, 24, r(6, 0, 16, 10, 2, 'dark') + p('M0 22q0-10 8-12h12q8 2 8 12v44h-28z', 'red')) + bad(196, 40),
    dwsuds: () => box(24, 8) + [[38, 74], [52, 66], [66, 74], [80, 66], [92, 76], [104, 84], [46, 84]].map(([a, b]) => c(a, b, 7, 'glass')).join('') + arrow(112, 80, 136, 90) + bad(176, 40),
    dwrinse: () => r(20, 22, 84, 66, 6, 'mid') + c(62, 55, 17, 'dark') + c(62, 55, 10, 'water') + arrow(124, 30, 92, 44) + bottle(140, 22) + drop(126, 46) + yes(208, 50),
    dwhot: () => p('M34 18h40q14 0 14 14v8', 'thick') + steam(76, 60) + drop(88, 56) + arrow(112, 56, 140, 56) + t(150, 52, '120 °F', 17, 'v') + t(150, 74, '49 °C', 14, 'v'),
    dwajar: () => p('M46 10h70v86h-70z', 'mid') + p('M46 96L20 22', 'thick') + arrow(38, 30, 14, 34) + steam(22, 14) + clock(172, 44, ''),
    dwoption: () => r(14, 34, 120, 40, 6, 'dark') + [0, 1, 2, 3].map(i => c(32 + i * 26, 54, 8, i === 2 ? 'lit' : 'mid')).join('') + p('M84 104V70', 'thick') + arrow(84, 100, 84, 68) + steam(168, 60) + yes(214, 44),
    dwoff: () => r(18, 14, 66, 80, 5) + r(38, 28, 26, 50, 3) + r(44, 54, 14, 20, 2, 'red') + arrow(74, 34, 74, 70) + p('M128 60h84', 'cable') + c(170, 60, 14, 'mid') + p('M170 46V26M156 26h28', 'thick') + turn(170, 26, 18),
    dwseal: () => p('M30 98V20q0-10 10-10h70q10 0 10 10v78', 'thick') + p('M40 98V24q0-6 6-6h58q6 0 6 6v74', 'act') + cloth(126, 40) + arrow(150, 80, 122, 80) + yes(204, 40),
    dwlevel: () => box(24, 8) + p('M10 100h104', 'thick') + r(138, 40, 88, 22, 5, 'mid') + r(166, 45, 32, 12, 5, 'glass') + c(182, 51, 4, 'ok') + arrow(152, 84, 152, 68) + arrow(212, 84, 212, 68),
    dwfloat: () => p('M20 84h100', 'thick') + p('M54 84V56q0-14 16-14t16 14v28z', 'lit') + arrow(110, 80, 110, 46) + arrow(130, 46, 130, 80) + yes(180, 60),
    dwinlet: () => p('M14 30h40', 'thick') + c(66, 30, 12, 'mid') + p('M66 18V6M54 6h24', 'thick') + turn(66, 8, 14) + hose(0, 0, 'M78 30H120Q140 30 140 50V70H176') + r(176, 54, 44, 34, 4) + drop(140, 90),
    dwwhere: () => box(76, 8) + drop(70, 100) + arrow(48, 74, 64, 92) + drop(114, 104) + arrow(114, 84, 114, 98) + drop(160, 100) + arrow(182, 74, 166, 92) + t(26, 60, '?', 26, 'v'),
    dwshut: () => p('M40 10h80v88h-80z', 'mid') + p('M40 98L16 34', 'thick') + arrow(10, 50, 34, 44) + yes(170, 30) + p('M150 60h60', 'th') + p('M150 74h40', 'th'),
    dwpower: () => r(14, 14, 50, 80, 5) + r(28, 28, 22, 50, 3) + r(32, 32, 14, 20, 2, 'dark') + arrow(56, 74, 56, 38) + wall(92, 30) + plug(150, 44) + arrow(196, 66, 148, 66),
    dwlock: () => r(14, 40, 104, 34, 6, 'dark') + r(28, 50, 18, 14, 3, 'lit') + p('M32 50v-5q0-5 5-5t5 5v5', 'litl') + c(92, 57, 9, 'mid') + p('M92 102V72', 'thick') + arrow(92, 98, 92, 70) + clock(168, 44, '3 s'),
    dwdelay: () => r(14, 34, 104, 40, 6, 'dark') + r(26, 42, 80, 24, 3, 'glass') + t(46, 60, '2H', 17, 'v') + arrow(128, 54, 150, 54) + clock(184, 46, ''),
    dwscreen: z => r(30, 20, 180, 60, 6, 'dark') + r(44, 32, 152, 36, 3, 'glass') + t(120 - Math.min(10, shown(z).length) * 6, 57, shown(z), 20, 'v') + arrow(120, 106, 120, 86),
    dwtap: () => p('M40 18h40q14 0 14 14v10', 'thick') + drop(94, 56) + drop(94, 72, .8) + r(60, 82, 70, 14, 3, 'mid') + clock(178, 44, '30 s') + arrow(130, 60, 152, 52),
    dwnot: () => sieve(16, 30) + cover(116, 66) + bad(48, 20) + bad(142, 34) + p('M160 12v88', 'th') + r(174, 16, 56, 76, 4) + p('M184 32h36M184 46h36M184 60h36M184 74h24', 'th'),
    dwsink: () => sink(20, 14) + hose(0, 0, 'M66 60H106Q124 60 120 40T138 22Q152 18 154 42V100') + bad(130, 58) + r(40, 60, 8, 8, 1, 'red') + t(168, 60, '?', 30, 'v'),
    dwpour: () => box(20, 14, 18, .95) + g(120, 12, r(12, 0, 16, 12, 2, 'dark') + p('M4 26q0-10 8-14h16q8 4 8 14v46h-32z', 'red'), 1, 0) + bad(180, 40),
    dwsmall: () => box(20, 10, 5) + arrow(112, 60, 98, 76) + cup(136, 46, 1.2) + yes(192, 58),
    dwdrops: () => box(20, 10) + [[34, 26], [46, 34], [72, 24], [82, 40], [38, 58], [78, 60]].map(([a, b]) => drop(a, b, .6)).join('') + yes(130, 54),
    dwlook: () => box(14, 10) + arrow(96, 78, 116, 66) + sieve(130, 34, 1, 1.1),
    dwcall: () => box(12, 10, 18) + r(112, 18, 88, 72, 5) + yes(126, 34) + yes(126, 54) + yes(126, 74) + p('M142 34h48M142 54h48M142 74h34', 'th') + p('M206 100L234 72', 'thick')
  });
  // --- a drawing for every answer of the two questions (pairs.js) ---
  const N = { dwIs53: () => plate(72, 32, 'SHE53…') + yes(182, 54), dwNot53: () => plate(72, 32, '……') + bad(182, 54), dwNoPlate: () => r(72, 32, 96, 46, 4) + t(112, 66, '?', 30, 'v'), dwLots: () => box(82, 8, 24), dwLittle: () => box(50, 8, 4) + cup(146, 40), dwCode: () => r(60, 30, 120, 50, 6, 'dark') + r(72, 40, 96, 30, 3, 'glass') + t(84, 61, 'E:61-03', 17, 'v') };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['dwwater/dwplate'] = { yes: 'dwIs53', no: 'dwNot53', unsure: 'dwNoPlate' }; P.ONE['dwwater/dwmuch'] = { lots: 'dwLots', little: 'dwLittle', code: 'dwCode' };

  const RULES = [[/^打开门，看门里面/, 'dwplate'], [/glass trap），抓住/, 'dwtrap'], [/程序走完后/, 'dwmuch'], [/^关好门|^按住 START\/CANCEL 键|^开着门，按一下 CANCEL|按一下 Cancel 键|按住 Cancel\/Drain 键|^按 Cancel 键|^按住 Start 键/, 'dwreset'], [/撬开排水泵盖|推排水泵盖|把排水泵盖的卡扣/, 'dwpump'], [/^等它凉了|取出下碗篮，把(上|里面的)?滤网(的把手)?逆时针转|^程序走完，等 30 分钟放凉/, 'dwfilter'], [/^看水槽下面/, 'dwhose'], [/^还有水/, 'dwcall'], [/^不要照(这里| Bosch)/, 'dwnot'], [/^看水槽是不是/, 'dwsink'], [/疏通剂/, 'dwpour'], [/^不到两杯/, 'dwsmall'], [/^内壁上/, 'dwdrops'], [/^每次洗完/, 'dwlook']];
  // The lists: first what is the same in several of them, then one drawing for each problem.
  const STILL = /^(还是|还在|还有水|碗还是|仍|有代码，或|水从正下方来|水从机器底下来|别的代码|又出现)/;
  RULES.push([STILL, 'dwcall'], [/^按住 Cancel|^开机，按住 Start|按住 Cancel\/Drain 键|按住 Start 键/, 'dwreset'], [/松开卡箍/, 'dwflush'], [/^打开水槽的水龙头/, 'dwtap'], [/^水槽边上有个|^水从水槽边/, 'dwgap'], [/^看水槽自己/, 'dwsink'], [/^看(水槽下面的)?排水管/, 'dwhose'], [/^程序走完后/, 'dwmuch'], [/滤网那个坑|没有细滤网|^有细滤网|^滤网下面|^水是脏的/, 'dwsmall'], [/^下一次开始/, 'dwreset'], [/^先在上面的型号|^在上面选/, 'dwplate']);
  const BY = {
    dwclean: [[/进水阀/, 'dwinlet'], [/glass trap），抓住/, 'dwtrap'], [/^用手转一圈/, 'dwarm'], [/滤网/, 'dwfilter'], [/喷臂上的小孔/, 'dwarm'], [/热水器|热水/, 'dwhot'], [/洗洁精|洗碗块|洗涤剂盒|洗碗粉|多放一点洗涤剂/, 'dwpod'], [/白雾|光亮剂/, 'dwrinse'], [/程序|只洗一层/, 'dwoption'], [/./, 'dwload']],
    dwdry: [[/光亮剂/, 'dwrinse'], [/热水|水温/, 'dwhot'], [/内壁/, 'dwdrops'], [/斜着放|碰在一起/, 'dwload'], [/^(选|打开|按 Dry Boost|晚上洗|看有没有 Heated)/, 'dwoption'], [/^看屏幕|^屏幕/, 'dwscreen'], [/./, 'dwajar']],
    dwleak: [[/^先停下来|^又漏了/, 'dwoff'], [/^看水在哪里|^把水全部/, 'dwwhere'], [/门封/, 'dwseal'], [/泡沫/, 'dwsuds'], [/光亮剂/, 'dwrinse'], [/放平/, 'dwlevel'], [/浮子/, 'dwfloat'], [/屏幕/, 'dwscreen'], [/喷臂/, 'dwarm'], [/洗涤剂/, 'dwpod'], [/门有没有关严/, 'dwshut'], [/刀叉盘/, 'dwload'], [/./, 'dwinlet']],
    dwstart: [[/^屏幕上有 (IE|F12)|进水阀/, 'dwinlet'], [/延时/, 'dwdelay'], [/锁/, 'dwlock'], [/^(用力把门|把门关紧|看门)/, 'dwshut'], [/排水声|只按一下|先按 Power|用软布擦干面板/, 'dwoption'], [/倒 1 品脱/, 'dwtap'], [/^(关掉|按 Cancel)/, 'dwoff'], [/./, 'dwpower']],
    dwcode: [[/./, 'dwscreen']]
  }, sort = (zh, id) => ((BY[id] || []).find(q => q[0].test(zh)) || [])[1];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'dish' ? !STILL.test(zh) && !/^在上面选/.test(zh) && sort(zh, id) || (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.dish = {
    dwwater: [box(22, 6, 24) + bad(104, 18), box(22, 6, 4) + yes(104, 18), '洗完底部只剩一点清水', 'Only a little clear water stays at the bottom'],
    dwother: [plate(12, 30, '……'), plate(12, 30, 'SHE53…'), '型号里有 53，才照这里的步骤做', 'The steps here fit only a number with 53 in it'],
    dwclean: [plate(12, 30, '• • •') + bad(116, 40), plate(12, 30, '') + yes(116, 40), '碗是干净的，杯子是透亮的', 'Dishes are clean and glasses are clear'],
    dwdry: [cup(30, 40, 1.6) + drop(24, 40) + drop(76, 50) + bad(104, 18), cup(30, 40, 1.6) + yes(104, 18), '拿出来是干的，塑料的可能还有一点水', 'Dishes come out dry. Plastic may still hold a little water'],
    dwleak: [box(22, 0) + drop(20, 96) + drop(100, 92) + drop(60, 98) + bad(110, 18), box(22, 0) + yes(110, 18), '洗完一次，地上是干的', 'The floor stays dry through a whole cycle'],
    dwstart: [r(12, 30, 100, 36, 5, 'dark') + bad(112, 24), r(12, 30, 100, 36, 5, 'dark') + r(24, 38, 60, 20, 3, 'lit') + yes(112, 24), '按下去就亮，关上门就开始', 'It lights up and starts once the door is shut'],
    dwcode: [r(12, 30, 100, 36, 5, 'dark') + r(22, 38, 80, 20, 3, 'glass') + t(40, 54, 'E ?', 16, 'v') + bad(112, 24), r(12, 30, 100, 36, 5, 'dark') + r(22, 38, 80, 20, 3, 'glass') + t(40, 54, '1:09', 16, 'v') + yes(112, 24), '屏幕上只有剩下的时间', 'The display shows only the time that is left'],
    dwnormal: [box(22, 6, 24) + bad(104, 18), box(22, 6, 4) + yes(104, 18), '只有一点清水，不用修', 'A little clear water needs no repair']
  };
  L.PART.dish = {
    strainer: ['底部的圆筒加一张平网，挡住残渣。逆时针转就能取出。', 'A cylinder in a flat sieve at the bottom that holds back food. Turn it counterclockwise to take it out.'], pumpcover: ['滤网下面的小盖子，按到咔哒一声才算装好。', 'A small cover below the filter. It is in place once it clicks.'],
    drainpump: ['把脏水抽出去的泵，在滤网下面。', 'The pump that pushes the dirty water out, below the filter.'], drainhose: ['把水送到水槽下面的软管，中间要有一段抬高。', 'The hose that takes the water to the sink. Part of it has to be raised.'], disposer: ['排水管常接在水槽下的厨余处理机上。它堵了，水就排不走。', 'The hose is often connected to the garbage disposal under the sink. If that is clogged, the water cannot leave.'],
    keys: ['选程序、开始、取消都在这里。错误代码也显示在这里。', 'You choose, start and cancel cycles here. Error codes show here too.'], plate: ['门里面或门边的小标牌，写着型号。Bosch 的写在 E-Nr. 后面。', 'The small plate inside or at the edge of the door with the model number. On a Bosch it follows E-Nr.'], racks: ['放碗的篮子。取出下层，才拿得到滤网。', 'They hold the dishes. Take out the lower one to reach the filter.'],
    sprays: ['转着喷水的臂，上面有小孔。小孔堵了，就洗不干净。', 'The arms that turn and spray the water through small holes. With the holes blocked, dishes stay dirty.'], frontdoor: ['往下翻开的门，铭牌在里面。', 'It folds down. The rating plate is inside.'], tub: ['里面的不锈钢箱子。底部剩一点清水是正常的。', 'The box inside. A little clear water at the bottom is normal.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['dish', /光亮剂/, /\brinse aid\b/i, '光亮剂', 'Rinse aid', '另外倒进去的液体，让水从碗上滑下来，干得快。不是洗涤剂。', 'A liquid with its own small tank. It makes water slide off the dishes so they dry. It is not detergent.', () => small(r(14, 4, 20, 8, 2, 'dark') + r(10, 12, 28, 26, 4, 'water'))],
    ['dish', /air gap/, /\bair gap\b/i, '小圆帽（air gap）', 'Air gap', '有的水槽在水龙头旁边有这个小圆帽，防止脏水流回洗碗机。', 'A small round cap beside the faucet on some sinks. It keeps dirty water from running back.', () => small(p('M6 36h36', 'thick') + r(16, 12, 16, 24, 6, 'mid'))],
    ['dish', /断路器/, /\bbreaker\b/i, '断路器', 'Circuit breaker', '配电箱里的开关，一个管一路电。', 'A switch in the home panel. Each one controls one circuit.', () => small(r(14, 6, 20, 32, 3) + r(18, 10, 12, 12, 2, 'dark'))],
    ['dish', /排水泵盖|泵盖/, /\bpump cover\b/i, '排水泵盖', 'Pump cover', '滤网下面的小盖子，盖着排水泵。', 'The small cover below the filter, over the drain pump.', () => small(cover(24, 24))],
    ['dish', /厨余处理机/, /\bgarbage disposals?\b/i, '厨余处理机', 'Garbage disposal', '装在水槽下面、把剩菜打碎的机器。', 'The machine under the sink that grinds up food scraps.', () => small(r(12, 8, 24, 28, 5, 'dark') + p('M10 6h28', 'thick'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
