// Drawings for ranges and ovens: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./range-models.js') : root.RangeAtlas;
  if (!X || !X.H || !L || !P || !A || !A.RG) return;
  const { p, c, r, t, g, arrow, turn, clock, yes, bad, drop, steam, cloth, wall, plug, phone } = X.H, D = X.D;

  // --- pieces ---
  // A gas burner from the side: base, holes and cap. on = with a flame.
  const flames = (x, y, k = 'water') => [0, 1, 2, 3, 4].map(i => p(`M${x + i * 13} ${y}q-5-7 0-15 5 8 0 15z`, k)).join('');
  const burner = (x, y, on = 0, cap = 1, z = 1) => g(x, y, r(0, 22, 64, 16, 4, 'mid') + p('M8 26v5M20 26v5M32 26v5M44 26v5M56 26v5', 'thick') + (cap ? r(4, 11, 56, 10, 4, 'dark') : '') + (on ? flames(6, 21) : ''), z);
  const tip = (x, y, on = 0) => r(x, y, 7, 24, 2, 'w') + p(`M${x + 3.500} ${y}v-6`, 'thick') + (on ? p(`M${x - 7} ${y - 12}l6 5M${x + 14} ${y - 12}l-6 5M${x + 3.500} ${y - 20}v8`, 'litl') : '');
  // A knob seen from the front; a = where its mark points.
  const knob = (x, y, a = 0, z = 1) => g(x, y, c(0, 0, 22, 'dark') + g(0, 0, r(-3, -20, 6, 22, 2, 'lit'), 1, a), z);
  // The oven from the front, 84 by 88. s = what is seen through the window.
  const oven = (x, y, s = '', z = 1) => g(x, y, r(0, 0, 84, 88, 5) + r(5, 5, 74, 13, 3, 'dark') + r(32, 8, 20, 7, 2, 'glass') + p('M12 25H72', 'thick') + r(12, 32, 60, 42, 4, 'dark') + s, z);
  const hot = p('M26 66q-4-6 0-12t0-12M42 66q-4-6 0-12t0-12M58 66q-4-6 0-12t0-12', 'redl'), cold = p('M22 44h40M22 53h40M22 62h40', 'flow'), rack = p('M14 60h56', 'w'), food = r(28, 48, 28, 11, 3, 'act'), pan = r(24, 52, 36, 7, 2, 'mid');
  const ring = (x, y, on = 0, q = 28) => c(x, y, q, 'dark') + c(x, y, q * .72, on ? 'red' : 'mid') + c(x, y, q * .44, 'dark') + c(x, y, q * .2, on ? 'red' : 'mid'), pot = (x, y) => r(x, y, 54, 30, 4, 'mid') + p(`M${x - 12} ${y + 8}h12M${x + 54} ${y + 8}h12`, 'thick');
  const panel = (s = '') => r(14, 28, 130, 50, 6, 'dark') + r(26, 38, 72, 30, 3, 'glass') + c(114, 46, 5, 'lit') + c(130, 46, 5, 'mid') + c(114, 62, 5, 'mid') + c(130, 62, 5, 'mid') + s, words = (x, y, s, z = 15) => t(x, y, s, z, 'v');
  const breaker = (x, y, on) => r(x, y, 26, 40, 3, 'mid') + r(x + 7, on ? y + 5 : y + 21, 12, 14, 2, on ? 'act' : 'red');
  const num = (z, re, d) => (re.exec(z) || [0, d])[1], shown = z => (/(F\d+|tESt|dE(?= 或)|HS|LOC|Loc Door|PF|SAB|OFF|Bad Line|u(?=：))/.exec(z) || [/横线/.test(z) ? '-' : /^4：|代码 4/.test(z) ? '4' : /^6：|代码 6/.test(z) ? '6' : 'E ?'])[0];

  Object.assign(D, {
    rgwhich: () => knob(40, 56, 50) + turn(40, 56, 32) + words(18, 14, 'LITE', 12) + burner(100, 40) + tip(172, 54, 1) + clock(212, 44, ''),
    rgbreaker: z => breaker(12, 24, 0) + breaker(42, 24, 0) + arrow(78, 30, 78, 58) + clock(110, 38, /30 秒/.test(z) ? '30 s' : /几分钟/.test(z) ? '… min' : '1 min') + breaker(138, 24, 1) + breaker(168, 24, 1) + arrow(204, 58, 204, 30) + yes(224, 40),
    rgvalve: () => p('M6 60H96') + c(50, 60, 13, 'mid') + p('M32 60H70', 'thick') + yes(50, 28) + p('M130 60H220') + c(174, 60, 13, 'mid') + p('M174 60V26', 'thick') + bad(204, 34) + words(28, 96, 'OPEN', 12) + words(154, 96, 'SHUT', 12),
    rgcapfit: () => g(8, 26, r(0, 22, 64, 16, 4, 'mid') + g(4, 10, r(0, 0, 56, 10, 4, 'dark'), 1, 12)) + bad(40, 16) + arrow(84, 52, 106, 52) + burner(118, 26) + arrow(150, 8, 150, 32) + yes(206, 40),
    rgports: () => burner(10, 34, 0, 0, 1.4) + p('M124 84L76 76', 'thick') + arrow(122, 60, 84, 72) + cloth(150, 20) + drop(196, 24, .8) + yes(204, 70),
    rgtip: () => burner(10, 36) + tip(86, 50) + cloth(98, 40) + arrow(112, 26, 92, 38) + drop(168, 40) + bad(168, 66) + yes(210, 50),
    rgshows: () => panel(words(38, 60, 'LOC', 18)) + r(166, 34, 24, 20, 3, 'lit') + p('M170 34v-6q0-8 8-8t8 8v6', 'litl') + words(200, 60, '?', 28),
    rgunlock: z => panel(words(34, 60, /DEMO|tESt/.test(z) ? 'DEMO' : /Sb/.test(z) ? 'Sb' : /横线/.test(z) ? '-' : 'LOC', 16)) + arrow(114, 104, 114, 72) + clock(180, 38, num(z, /按住 ?(?:有锁图标的键|Off) (\d+)/, '3') + ' s') + yes(218, 80),
    rgfuel: () => oven(6, 8, p('M20 66h10q4 0 4-5v-4q0-5 5-5t5 5v4q0 5 4 5h16', 'redl')) + words(94, 56, '?', 28) + oven(118, 8, flames(16, 70, 'act')) + yes(222, 24),
    rgelemlook: () => breaker(8, 28, 0) + p('M50 84V40h30v44h30V40h30v44', 'redl') + bad(80, 26) + p('M74 56l12 8M86 56l-12 8', 'thick') + words(158, 62, '?', 30) + clock(208, 44, ''),
    rgflame: () => burner(20, 40, 1, 1, 1.2) + yes(114, 40) + burner(140, 40, 0, 1, 1.1) + bad(222, 40),
    rghow: () => oven(8, 8, rack + food) + g(116, 14, p('M0 0V80H112', 'th') + p('M4 40q12-30 24 0t24 0 24 0 24 0', 'redl') + p('M0 40h110', 'th')) + words(150, 14, '30°F', 12),
    rgpre: () => oven(8, 8, hot) + clock(124, 40, '') + p('M142 80q8 8 0 18M152 74q14 12 0 30', 'litl') + arrow(150, 40, 172, 40) + oven(178, 24, rack + food, .66),
    rgpans: () => r(20, 12, 110, 84, 4, 'dark') + p('M22 62h106', 'w') + r(50, 48, 50, 13, 3, 'act') + arrow(48, 54, 26, 54) + arrow(102, 54, 124, 54) + arrow(75, 44, 75, 18) + words(140, 40, '2 in', 14) + words(140, 60, '5 cm', 14) + yes(196, 48),
    rgseal: () => r(14, 8, 96, 88, 5) + r(22, 16, 80, 72, 8, 'dark') + r(27, 21, 70, 62, 6) + p('M92 48l14 8M106 48l-14 8', 'redl') + c(160, 44, 20, 'glass') + p('M174 58l18 20', 'thick') + arrow(138, 46, 112, 50) + yes(216, 40),
    rgadj: () => panel(words(32, 60, '+15°F', 18)) + arrow(160, 68, 160, 38) + arrow(180, 38, 180, 68) + yes(212, 52),
    rgcall: () => oven(10, 8, cold) + r(112, 18, 88, 72, 5) + yes(126, 34) + yes(126, 54) + yes(126, 74) + p('M142 34h48M142 54h48M142 74h34', 'th') + p('M206 100L234 72', 'thick'),
    rgleave: () => p('M14 46L56 14L98 46V98H14z', 'b') + r(44, 62, 24, 36, 2, 'dark') + arrow(74, 82, 124, 82) + c(144, 40, 9) + p('M128 78q0-26 16-26t16 26z') + phone(190, 24),
    rgall: () => burner(8, 40, 1, 1, .8) + tip(64, 50, 1) + burner(84, 40, 0, 1, .8) + tip(140, 50, 1) + burner(160, 40, 0, 1, .8) + tip(216, 50, 1) + yes(112, 18),
    rgoff: () => knob(44, 54, 0) + words(30, 22, 'OFF', 12) + arrow(80, 54, 112, 54) + knob(140, 54, 0) + yes(196, 54),
    rgdry: z => burner(8, 40) + drop(20, 30, .9) + drop(44, 26) + arrow(82, 58, 104, 58) + clock(134, 44, /几个小时/.test(z) ? '… h' : '') + burner(164, 40, 0, 1, .9) + yes(196, 24),
    rgblow: () => knob(30, 56, 0, .9) + arrow(54, 56, 80, 56) + c(104, 56, 8, 'mid') + p('M150 44q-10-4-22 0M150 56q-10-4-22 0M150 68q-10-4-22 0', 'flow') + r(154, 36, 46, 34, 10, 'dark') + r(176, 68, 14, 28, 4, 'dark') + yes(222, 40),
    rgmatch: () => g(8, 30, r(0, 30, 44, 14, 4, 'mid') + r(4, 6, 36, 10, 4, 'dark')) + arrow(30, 50, 30, 58) + g(74, 30, r(0, 30, 72, 14, 4, 'mid') + r(6, 6, 60, 10, 4, 'dark')) + arrow(110, 50, 110, 58) + yes(180, 50),
    rgcycle: () => ring(50, 52, 1) + arrow(86, 44, 108, 44) + arrow(108, 62, 86, 62) + ring(144, 52, 0) + yes(200, 52),
    rgcord: () => wall(12, 22) + plug(74, 36) + bad(118, 26) + c(170, 34, 9) + p('M154 72q0-26 16-26t16 26z') + r(190, 60, 26, 16, 3, 'dark') + p('M196 60v-5h14v5', 'thick'),
    rgswap: () => ring(42, 52, 0, 26) + r(68, 48, 16, 8, 2, 'mid') + arrow(92, 52, 124, 52) + r(130, 48, 16, 8, 2, 'mid') + ring(172, 52, 1, 26) + words(212, 60, '?', 24),
    rgpush: () => knob(60, 54, 0) + arrow(130, 54, 88, 54) + knob(180, 54, 60) + turn(180, 54, 32),
    rgseat: () => ring(60, 54, 0, 30) + r(90, 49, 22, 10, 2, 'mid') + r(132, 40, 14, 28, 3, 'dark') + arrow(96, 32, 130, 32) + yes(190, 54),
    rgrest: () => ring(46, 62, 0) + pot(18, 10) + arrow(84, 24, 112, 24) + clock(140, 44, '30 min') + ring(196, 56, 1, 24),
    rgsecs: () => ring(36, 54, 1, 24) + ring(92, 54, 1, 24) + ring(148, 54, 0, 24) + bad(148, 18) + clock(206, 42, '30 s'),
    rgmagnet: () => pot(28, 20) + p('M44 88V72q0-10 11-10t11 10v16', 'redl') + arrow(55, 60, 55, 52) + ring(166, 56, 1, 32) + p('M134 56h64M166 24v64', 'w') + yes(218, 30),
    rgcode: z => panel(words(62 - Math.min(9, shown(z).length) * 4.5, 60, shown(z), shown(z).length > 5 ? 13 : 20)) + arrow(62, 104, 62, 82) + words(180, 62, '?', 28),
    rgwipe: () => ring(50, 56, 0, 30) + drop(40, 40) + drop(62, 48, .8) + arrow(88, 56, 108, 56) + cloth(112, 44) + yes(190, 54),
    rgbook: () => r(20, 14, 70, 80, 4) + p('M32 32h46M32 46h46M32 60h34', 'th') + arrow(96, 54, 118, 54) + g(114, 6, r(6, 28, 100, 50, 6, 'dark') + r(16, 38, 54, 30, 3, 'glass') + words(24, 58, 'F ?', 16)),
    rgdivide: () => r(20, 10, 100, 86, 4, 'dark') + r(24, 50, 60, 8, 2, 'act') + arrow(60, 40, 98, 40) + arrow(134, 54, 156, 54) + r(164, 22, 64, 62, 4, 'dark') + r(166, 50, 60, 7, 2, 'act') + yes(196, 36),
    rgnoforce: () => oven(14, 8, hot) + arrow(116, 30, 152, 30) + p('M130 90L108 52', 'thick') + bad(180, 44),
    rgcool: () => oven(10, 8, hot) + clock(128, 40, '30-90 min') + arrow(146, 80, 166, 80) + oven(172, 22, cold, .7),
    rgcancel: z => panel(words(34, 60, 'OFF', 18)) + arrow(114, 104, 114, 72) + clock(186, 40, (/(\d+) 秒/.exec(z) || [0, '30'])[1] + ' s'),
    rglatch: () => oven(10, 20, '', .9) + p('M20 10H90', 'th') + r(66, 5, 14, 11, 3, 'lit') + arrow(62, 10, 28, 10) + yes(140, 50),
    rgselfclean: () => panel(words(30, 59, 'CLEAN', 15)) + arrow(114, 104, 114, 72) + clock(186, 40, '3 min') + arrow(130, 104, 130, 72),
    rgclear: () => ring(56, 58, 0, 30) + r(30, 30, 50, 24, 3, 'act') + bad(94, 24) + arrow(102, 58, 124, 58) + ring(164, 58, 0, 30) + yes(214, 40),
    rgkids: () => knob(46, 44, 40) + p('M84 96q-4-16 6-18l8-6 6 4 12 8v12z', 'mid') + arrow(92, 74, 68, 58) + bad(118, 32) + r(160, 48, 34, 28, 4, 'lit') + p('M167 48v-9q0-10 10-10t10 10v9', 'litl') + yes(216, 60),
    rgrecalls: () => r(18, 8, 84, 88, 5) + knob(34, 26, 0, .45) + knob(54, 26, 0, .45) + knob(74, 26, 0, .45) + r(26, 44, 68, 40, 4, 'dark') + r(118, 34, 60, 34, 3, 'lit') + words(128, 56, 'CPSC', 15) + phone(196, 24),
    rgco: () => oven(12, 8, hot) + p('M96 40q12-10 24 0t24 0M96 56q12-10 24 0t24 0', 'flow') + c(174, 38, 9) + p('M158 76q0-26 16-26t16 26z') + bad(212, 40),
    rgfoil: () => r(18, 10, 104, 86, 4, 'dark') + flames(44, 88, 'act') + p('M24 76l8-4 8 4 8-4 8 4 8-4 8 4 8-4 8 4 8-4 8 4', 'w') + bad(156, 50),
    rgplate: () => r(14, 8, 64, 88, 5) + p('M78 20L108 34V84L78 80z', 'mid') + r(52, 40, 22, 14, 2, 'lit') + arrow(140, 47, 82, 47) + r(150, 28, 76, 40, 4, 'mid') + words(162, 53, 'NE63…', 15)
  });

  // --- a drawing for every answer of the questions (pairs.js) ---
  const loc = s => r(66, 28, 108, 48, 6, 'dark') + r(78, 38, 84, 28, 3, 'glass') + s, N = {
    rgOne: () => burner(20, 40, 1, 1, .9) + burner(92, 40, 0, 1, .9) + bad(120, 24) + burner(164, 40, 1, 1, .9), rgSilent: () => burner(84, 40) + tip(156, 54) + bad(196, 40), rgSparks: () => burner(84, 40) + tip(156, 54, 1) + bad(196, 40),
    rgLocked: () => loc(words(100, 59, 'LOC', 20)), rgDark: () => r(66, 28, 108, 48, 6, 'dark') + r(78, 38, 84, 28, 3, 'dark'), rgNormal: () => loc(words(92, 59, '350°F', 18)),
    rgElec: () => oven(78, 8, p('M20 66h10q4 0 4-5v-4q0-5 5-5t5 5v4q0 5 4 5h16', 'redl')), rgGas: () => oven(78, 8, flames(16, 70, 'act')), rgCracked: () => p('M70 84V34h32v50h32V34h32v50', 'redl') + p('M96 52l12 8M108 52l-12 8', 'thick') + bad(196, 40), rgWhole: () => p('M70 84V34h32v50h32V34h32v50', 'redl') + yes(196, 40),
    rgLights: () => burner(82, 40, 1, 1, 1.1) + yes(180, 40), rgNoFlame: () => burner(82, 40, 0, 1, 1.1) + bad(180, 40),
    rgUnder: () => oven(78, 8, rack + r(28, 48, 28, 11, 3, 'w')) + clock(196, 44, ''), rgOver: () => oven(78, 8, rack + r(28, 48, 28, 11, 3, 'mid') + p('M32 44q-3-5 0-9M42 44q-3-5 0-9M52 44q-3-5 0-9', 'th')) + bad(190, 40), rgSwing: () => p('M50 54q14-34 28 0t28 0 28 0 28 0 28 0', 'redl') + p('M50 54h140', 'th'), rgCold: () => oven(78, 8, cold) + bad(190, 40)
  };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['rgburn/rgwhich'] = { one: 'rgOne', silent: 'rgSilent', nogas: 'rgSparks' }; P.ONE['rgoven/rgshows'] = { lock: 'rgLocked', dark: 'rgDark', normal: 'rgNormal' }; P.ONE['rgoven/rgfuel'] = { elec: 'rgElec', gas: 'rgGas' }; P.ONE['rgoven/rgelemlook'] = { broken: 'rgCracked', whole: 'rgWhole' };
  P.ONE['rgoven/rgflame'] = { lights: 'rgLights', none: 'rgNoFlame' }; P.ONE['rgtemp/rghow'] = { under: 'rgUnder', over: 'rgOver', swing: 'rgSwing', cold: 'rgCold' };

  const STILL = /^(还是|还在|凉透了|别的代码，或)[^，。]*[：，]?.*联系/;
  const BY = {
    rgburn: [[/^没有咔哒声的/, 'rgbreaker'], [/^有咔哒声却/, 'rgvalve'], [/盖拿起来/, 'rgcapfit'], [/^关掉，放凉。用针/, 'rgports'], [/点火针擦/, 'rgtip'], [/./, 'rgwhich']],
    rgoven: [[/^看插头/, 'rgbreaker'], [/^用电的/, 'rgelemlook'], [/^用燃气的/, 'rgflame'], [/用电还是用燃气/, 'rgfuel'], [/^看烤箱的屏幕/, 'rgshows'], [/./, 'rgunlock']],
    rgtemp: [[/^空着预热/, 'rgpre'], [/^用一层烤架/, 'rgpans'], [/密封条/, 'rgseal'], [/上下来回/, 'rghow'], [/./, 'rgadj']],
    rgclick: [[/燃气味/, 'rgleave'], [/几个一起响/, 'rgall'], [/转到 Off/, 'rgoff'], [/吹风机/, 'rgblow'], [/自己的底座/, 'rgmatch'], [/对准底座/, 'rgcapfit'], [/点火针/, 'rgtip'], [/./, 'rgdry']],
    rgsurf: [[/一会儿红/, 'rgcycle'], [/^都不热：|^玻璃面的：关掉断路器/, 'rgbreaker'], [/接错/, 'rgcord'], [/另一个同样大小/, 'rgswap'], [/先按下去/, 'rgpush'], [/推到底/, 'rgseat'], [/放凉 30 分钟/, 'rgrest'], [/30 秒，看哪个/, 'rgsecs'], [/磁铁/, 'rgmagnet'], [/HS/, 'rgcode'], [/代码 4/, 'rgclear'], [/代码 6/, 'rgcord'], [/带下划线/, 'rgmagnet'], [/./, 'rgpush']],
    rgcode: [[/^(关掉断路器|别的代码：|先按 Clear)/, 'rgbreaker'], [/隔板/, 'rgdivide'], [/带下划线/, 'rgmagnet'], [/^4：/, 'rgclear'], [/同一个代码/, 'rgplate'], [/说明书里的代码表|在你的说明书里查/, 'rgbook'], [/Bad Line|^6：|插座接错/, 'rgcord'], [/./, 'rgcode']],
    rglock: [[/不要撬/, 'rgnoforce'], [/30 到 90 分钟/, 'rgcool'], [/Self Clean/, 'rgselfclean'], [/LOC/, 'rgunlock'], [/最左边/, 'rglatch'], [/断路器/, 'rgbreaker'], [/./, 'rgcancel']],
    rgsafe: [[/什么都别放/, 'rgoff'], [/孩子/, 'rgkids'], [/召回/, 'rgrecalls'], [/取暖/, 'rgco'], [/锡纸/, 'rgfoil'], [/./, 'rgplate']]
  };
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'range' ? STILL.test(zh) ? 'rgcall' : ((BY[id] || []).find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  const pn = s => r(12, 30, 100, 36, 5, 'dark') + r(22, 38, 80, 20, 3, 'glass') + s, O = s => oven(14, 6, s, .95);
  L.LOOKS.range = {
    rgburn: [burner(24, 40) + tip(96, 54, 1) + bad(108, 18), burner(24, 40, 1) + yes(108, 18), '转到 Lite，几秒内就有一圈火', 'On Lite a ring of flame appears within seconds'],
    rgoven: [O(cold) + bad(108, 18), O(hot) + yes(108, 18), '预热完，开门有一股热气', 'After preheating, hot air comes out of the door'],
    rgtemp: [O(rack + r(28, 48, 28, 11, 3, 'dark')) + bad(108, 18), O(rack + food) + yes(108, 18), '照菜谱的时间，烤得正好', 'Food is done in the time the recipe gives'],
    rgclick: [burner(20, 40) + tip(92, 54, 1) + p('M106 40q6 8 0 18M114 34q12 14 0 30', 'redl'), burner(20, 40) + tip(92, 54) + yes(112, 24), '旋钮关好，就没有声音', 'With the knobs off it is silent'],
    rgsurf: [ring(60, 54, 0, 34) + bad(108, 18), ring(60, 54, 1, 34) + yes(108, 18), '开大，一会儿就红', 'On high it soon glows'],
    rgcode: [pn(t(40, 54, 'F9', 16, 'v')) + bad(112, 24), pn(t(36, 54, '12:30', 16, 'v')) + yes(112, 24), '屏幕上只有时间或温度', 'The display shows only the time or the temperature'],
    rglock: [O(hot) + r(92, 20, 22, 18, 3, 'lit') + p('M96 20v-5q0-7 7-7t7 7v5', 'litl'), O('') + yes(108, 18), '凉了以后，门一拉就开', 'Once it is cool, the door opens easily'],
    rgsafe: [knob(60, 54, 60, 1.3) + bad(108, 18), knob(60, 54, 0, 1.3) + yes(108, 18), '不用的时候，旋钮都关着', 'Every knob is off when nobody cooks']
  };
  L.PART.range = {
    rgcap: ['灶面上出火的地方：下面是带小孔的炉头，上面盖着一片盖子。', 'Where the flame comes out: a burner with small holes and a cap on top.'], rgspark: ['炉头边上的小白柱，打出火花点燃燃气。', 'The small white post beside the burner. Its spark lights the gas.'], rgelem: ['用电加热的炉头，有盘管式的，也有玻璃面下的。', 'A burner that heats with electricity, as a coil or under a glass top.'],
    rgknobs: ['开火和调火的旋钮。', 'The knobs that light and set the burners.'], rgpanel: ['设烤箱温度和时间的地方。错误代码也在这里。', 'You set the oven here. Error codes show here too.'], rgdoor: ['烤箱门，四周有一圈密封条。型号写在门框或下面的抽屉上。', 'The oven door with a gasket around it. The model number is at the door frame or on the drawer below.'],
    rgrack: ['放烤盘的架子，可以换高低。', 'The racks that hold the pans. They fit at several heights.'], rgheat: ['用电的是一根加热管，用燃气的在底板下面。', 'An electric oven has an element here. In a gas oven the flame is under the floor.'], rgpower: ['插头和配电箱里的断路器。用电的有两个。', 'The plug and the breakers in the home panel. An electric range has two.'], rggas: ['用燃气的才有。手柄和管子平行，就是开着。只看，不要动。', 'Only a gas range has it. It is open when the handle is parallel to the pipe. Look, but leave it alone.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['range', /断路器/, /\bbreakers?\b/i, '断路器', 'Circuit breaker', '配电箱里的开关。用电的炉灶占两个，常常连在一起。', 'A switch in the home panel. An electric range uses two, often joined together.', () => small(r(8, 6, 14, 32, 3) + r(26, 6, 14, 32, 3) + r(11, 10, 8, 12, 2, 'dark') + r(29, 10, 8, 12, 2, 'dark'))],
    ['range', /点火针/, /\bigniters?\b/i, '点火针', 'Igniter', '炉头边上的小白柱，通电时打出火花。', 'The small white post beside a burner. It sparks when it gets power.', () => small(tip(18, 16, 1))],
    ['range', /炉头盖/, /\bburner caps?\b|\bcaps?\b/i, '炉头盖', 'Burner cap', '盖在炉头上的一片圆盖，可以拿起来。', 'The round lid on top of a gas burner. It lifts off.', () => small(burner(0, 4, 0, 1, .7))],
    ['range', /安息日模式/, /\bSabbath mode\b/i, '安息日模式', 'Sabbath mode', '给守安息日的人用的功能，开着时很多按键不起作用。', 'A function for people who keep the Sabbath. Many buttons do nothing while it is on.', () => small(p('M30 8a18 18 0 1 0 8 26a14 14 0 0 1-8-26z', 'act'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
