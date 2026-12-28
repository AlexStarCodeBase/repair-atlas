// Drawings for dishwashers: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./dish-models.js') : root.DishAtlas;
  if (!X || !X.H || !L || !P || !A || !A.DISH) return;
  const { p, c, r, t, g, arrow, turn, clock, yes, bad, drop } = X.H, D = X.D;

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

  Object.assign(D, {
    dwplate: () => box(6, 10, 0, .95) + p('M84 96L112 104H190L204 96z', 'b') + arrow(100, 76, 118, 60) + plate(124, 24, 'SHE53…'),
    dwmuch: () => box(20, 10, 22) + arrow(110, 60, 98, 68) + t(120, 40, '?', 30, 'v') + cup(150, 50, 1.1) + cup(192, 50, 1.1),
    dwreset: () => r(10, 24, 104, 30, 5, 'dark') + c(28, 39, 9, 'lit') + r(48, 32, 34, 14, 2, 'glass') + p('M28 92V56', 'thick') + arrow(28, 72, 28, 52) + clock(140, 34, '4 s') + arrow(162, 54, 176, 54) + box(180, 14, 8, .7) + arrow(207, 80, 207, 100),
    dwfilter: () => sieve(10, 40, 1) + arrow(42, 36, 42, 12) + turn(78, 28, 13, -1) + arrow(82, 62, 98, 62) + p('M112 8h22v10', 'thick') + drop(134, 28) + drop(130, 42, .8) + drop(139, 44, .8) + sieve(104, 48, 0, .9) + again(186),
    dwpump: () => wheel(34, 74) + cover(44, 40, 14) + spoon(74, 30, 62) + arrow(82, 34, 82, 10) + c(20, 58, 3, 'red') + c(48, 84, 3, 'red') + p('M12 86l8-5 2 9z', 'red') + arrow(104, 54, 118, 54) + wheel(142, 74) + cover(142, 48) + arrow(142, 8, 142, 26) + again(186),
    dwhose: () => sink(8, 14) + hose(0, 0, 'M52 60H78Q92 60 88 46T100 30Q112 26 114 44V100') + bad(96, 62) + arrow(120, 54, 134, 54) + hose(0, 0, 'M134 60Q146 60 146 30Q148 14 156 16Q164 18 164 34V100') + again(190),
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

  const RULES = [[/^打开门，看门里面/, 'dwplate'], [/程序走完后/, 'dwmuch'], [/^关好门/, 'dwreset'], [/撬开排水泵盖/, 'dwpump'], [/^等它凉了/, 'dwfilter'], [/^看水槽下面/, 'dwhose'], [/^还有水/, 'dwcall'], [/^不要照这里/, 'dwnot'], [/^看水槽是不是/, 'dwsink'], [/疏通剂/, 'dwpour'], [/^不到两杯/, 'dwsmall'], [/^内壁上/, 'dwdrops'], [/^每次洗完/, 'dwlook']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'dish' ? (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.dish = {
    dwwater: [box(22, 6, 24) + bad(104, 18), box(22, 6, 4) + yes(104, 18), '洗完底部最多剩两杯水', 'No more than two cups of water stay at the bottom'],
    dwother: [plate(12, 30, '……'), plate(12, 30, 'SHE53…'), '型号里有 53，才照这里的步骤做', 'The steps here fit only a number with 53 in it'],
    dwnormal: [box(22, 6, 24) + bad(104, 18), box(22, 6, 4) + yes(104, 18), '不到两杯水，不用修', 'Less than two cups needs no repair']
  };
  L.PART.dish = {
    strainer: ['底部的圆筒加一张平网，挡住残渣。逆时针转就能取出。', 'A cylinder in a flat sieve at the bottom that holds back food. Turn it counterclockwise to take it out.'], pumpcover: ['滤网下面的小盖子，按到咔哒一声才算装好。', 'A small cover below the filter. It is in place once it clicks.'],
    drainpump: ['把脏水抽出去的泵，在滤网下面。', 'The pump that pushes the dirty water out, below the filter.'], drainhose: ['把水送到水槽下面的软管，中间要有一段抬高。', 'The hose that takes the water to the sink. Part of it has to be raised.'], disposer: ['排水管常接在水槽下的厨余处理机上。它堵了，水就排不走。', 'The hose is often connected to the garbage disposal under the sink. If that is clogged, the water cannot leave.'],
    keys: ['开关键按住约 4 秒，会取消程序并排水。', 'Hold the On/Off button for about 4 seconds to cancel the cycle and drain.'], plate: ['门里面的小标牌，写着型号（E-Nr.）。', 'The small plate inside the door with the model number (E-Nr.).'], racks: ['放碗的篮子。取出下层，才拿得到滤网。', 'They hold the dishes. Take out the lower one to reach the filter.'],
    sprays: ['转着喷水的臂。', 'The arms that turn and spray the water.'], frontdoor: ['往下翻开的门，铭牌在里面。', 'It folds down. The rating plate is inside.'], tub: ['里面的不锈钢箱子。剩不到两杯水是正常的。', 'The steel box inside. Less than two cups of water left in it is normal.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['dish', /叶轮/, /\bimpeller\b/i, '叶轮', 'Impeller', '排水泵里转动的小轮子，把水推出去。', 'The small wheel in the drain pump that pushes the water out.', () => small(wheel(24, 20))],
    ['dish', /排水泵盖|泵盖/, /\bpump cover\b/i, '排水泵盖', 'Pump cover', '滤网下面的小盖子，能用勺子撬开。', 'The small cover below the filter. A spoon lifts it off.', () => small(cover(24, 24))],
    ['dish', /厨余处理机/, /\bgarbage disposals?\b/i, '厨余处理机', 'Garbage disposal', '装在水槽下面、把剩菜打碎的机器。', 'The machine under the sink that grinds up food scraps.', () => small(r(12, 8, 24, 28, 5, 'dark') + p('M10 6h28', 'thick'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
