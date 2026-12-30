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

  // Water supply: a faucet in the wall with its hose, a hose over a bucket, the screen in the port, a puddle, and the washer from the side with its back to the right.
  const tap = (x, y, k = 'red', z = 1) => g(x, y, r(0, 12, 26, 9, 3) + r(20, 12, 9, 18, 2) + r(5, 2, 16, 5, 2, k === 'red' ? 'act' : 'mid') + p('M13 7v5', 'thick') + p('M24 30v26', k === 'red' ? 'redl' : 'thick'), z), bucket = (x, y) => p(`M${x} ${y}h34l-5 28h-24z`, 'mid') + p(`M${x + 2} ${y + 9}h30`, 'water'), screen = (x, y, dirty) => c(x, y, 13, 'mid') + p(`M${x - 9} ${y - 5}h18M${x - 11} ${y}h22M${x - 9} ${y + 5}h18M${x - 5} ${y - 9}v18M${x} ${y - 11}v22M${x + 5} ${y - 9}v18`, 'th') + (dirty ? c(x - 4, y - 3, 3, 'dark') + c(x + 4, y + 4, 3.5, 'dark') + c(x + 3, y - 6, 2, 'dark') : ''),
    puddle = (x, y, w = 44) => p(`M${x} ${y}q${w / 2}-9 ${w} 0q-${w / 2} 9-${w} 0z`, 'water'), side = (x, y, where = '') => g(x, y, r(0, 0, 56, 80, 4) + r(4, 80, 9, 6, 2, 'dark') + r(43, 80, 9, 6, 2, 'dark') + p('M56 20h10v-16M56 66h12v-50', 'thick') + (where === 'front' ? puddle(-40, 86, 38) + drip(-8, 44) + drip(-8, 62) : where === 'back' ? puddle(62, 86, 38) + drip(76, 34) + drip(76, 58) : where === 'low' ? puddle(-22, 88, 40) + r(-2, 64, 6, 12, 1, 'lit') : ''));
  // A padlock, a clock, the panel, and an outlet with its reset button.
  const padlock = (x, y, open) => p(open ? `M${x + 6} ${y + 20}v-8q0-10 10-10t10 8` : `M${x + 6} ${y + 20}v-8q0-10 10-10t10 10v8`, 'thick') + r(x, y + 20, 32, 26, 4, 'lit') + c(x + 16, y + 32, 4, 'dark'), clock = (x, y) => c(x, y, 24, 'dark') + c(x, y, 20) + p(`M${x} ${y}V${y - 15}M${x} ${y}l10 6`, 'thick'), panel = (x, y, on, s = '') => r(x, y, 96, 40, 5, 'dark') + r(x + 34, y + 9, 54, 22, 3, on ? 'glass' : 'dark') + c(x + 17, y + 20, 9, on ? 'lit' : 'mid') + (s ? t(x + 42, y + 26, s, 15, 'v') : ''), socket = (x, y) => r(x, y, 40, 64, 5) + [12, 44].map(q => p(`M${x + 14} ${y + q}v8M${x + 26} ${y + q}v8`, 'thick')).join('') + r(x + 13, y + 26, 14, 6, 1, 'red') + r(x + 13, y + 34, 14, 6, 1, 'dark');
  Object.assign(D, {
    wadoorq: () => front(24, 8) + padlock(112, 26) + t(168, 74, '?', 44, 'v'),
    wapause: () => panel(10, 30, 1) + p('M22 44v12M30 44v12', 'thick') + arrow(112, 50, 126, 50) + clock(154, 50) + arrow(184, 50, 196, 50) + padlock(202, 26, 1),
    walock: () => padlock(20, 24) + arrow(60, 50, 76, 50) + panel(84, 30, 1) + t(90, 24, '3 s', 14, 'v') + arrow(186, 50, 198, 50) + padlock(204, 24, 1),
    walatch: () => c(60, 54, 40, 'dark') + c(60, 54, 30) + cloth(82, 62) + bad(104, 20) + arrow(112, 54, 134, 54) + front(146, 8) + padlock(222, 40),
    waunplug: () => g(14, 14, plug(0, 0), .9) + arrow(82, 50, 98, 50) + clock(126, 50) + arrow(156, 50, 170, 50) + front(178, 14, '', .75),
    wastartq: () => panel(30, 30, 0) + t(150, 74, '?', 44, 'v') + p('M47 90V66', 'go'),
    waoutlet: () => socket(16, 18) + p('M56 36h22q8 0 8 8v10', 'thick') + p('M74 54h24l8 22h-40z', 'lit') + p('M86 76v14M72 92h28', 'thick') + arrow(110, 50, 126, 50) + r(134, 12, 46, 76, 5, 'dark') + r(148, 30, 18, 36, 3, 'mid') + r(150, 32, 14, 14, 2, 'act') + arrow(196, 66, 196, 34),
    wapress: () => front(12, 8) + arrow(108, 50, 92, 50) + panel(122, 30, 1) + p('M139 90V64', 'go') + t(182, 86, '3 s', 14, 'v'),
    wacode: () => panel(30, 28, 1, 'OE') + arrow(136, 48, 152, 48) + r(160, 12, 66, 76, 4) + p('M168 26h48M168 40h48M168 54h32M168 68h40', 'th'),
    waleakq: () => side(40, 6) + puddle(16, 94, 150) + t(150, 70, '?', 40, 'v'),
    wacap: () => hatch(16, 24) + drip(30, 78) + puddle(14, 94, 60) + turn(52, 38, 14, 1) + arrow(88, 50, 112, 50) + hatch(130, 24) + yes(204, 30),
    wainlet: () => g(8, 6, plug(0, 0), .6) + bad(42, 12) + tap(52, 2, 'mid') + turn(72, 60, 12, -1) + c(122, 34, 13, 'act') + c(122, 34, 6, 'dark') + p('M116 60h12v26h-12z', 'mid') + arrow(122, 50, 122, 58) + arrow(146, 54, 164, 54) + tap(176, 6, 'mid') + yes(218, 84),
    waloose: () => pipe(4, 8) + drip(110, 50) + drip(114, 66) + puddle(84, 96, 44) + arrow(130, 50, 146, 50) + g(148, 8, r(28, 34, 16, 56, 2) + p('M2 72H12Q20 72 20 62V22Q20 12 28 12T36 22V50', 'thick') + p('M24 40h24', 'act')) + yes(214, 30),
    wafillq: () => tap(30, 6, 'mid', 1.1) + front(84, 8) + t(176, 74, '?', 44, 'v'),
    wataps: () => tap(34, 20) + tap(84, 20, 'mid') + turn(50, 16, 12, -1) + turn(100, 16, 12, -1) + arrow(128, 54, 146, 54) + front(156, 10) + yes(236, 90),
    wabend: () => r(4, 8, 58, 84, 5, 'mid') + p('M58 24h10l16 8-14 12 16 12V4', 'redl') + bad(98, 24) + arrow(110, 50, 126, 50) + r(134, 8, 58, 84, 5, 'mid') + p('M188 24h14q8 0 8-8V4', 'thick') + yes(222, 40),
    waflow: () => tap(26, 0) + bucket(34, 62) + tap(80, 0, 'mid') + bucket(88, 62) + turn(38, 4, 11, -1) + t(160, 74, '?', 44, 'v'),
    wascreen: () => screen(34, 50, 1) + arrow(56, 50, 74, 50) + brush(84, 34) + p('M84 64q17 8 34 0', 'water') + arrow(128, 50, 146, 50) + screen(172, 50) + yes(204, 50),
    wareset: () => g(10, 14, plug(0, 0), .9) + arrow(76, 50, 91, 50) + c(120, 52, 26, 'dark') + c(120, 52, 22) + p('M120 52V36M120 52l10 6', 'thick') + t(152, 58, '1 min', 14, 'v') + front(196, 24, '', .55),
    wapack: () => top(14, 8) + p('M22 44q28-14 56 0v8q-28-10-56 0z', 'lit') + arrow(50, 40, 50, 12) + r(120, 8, 60, 84, 5, 'mid') + p('M176 78h40', 'thick') + arrow(196, 68, 222, 68),
    warecallq: () => top(18, 8) + r(110, 18, 100, 64, 5) + t(120, 40, 'MODEL WA…', 13) + p('M120 52h78M120 64h50', 'th') + c(200, 24, 9, 'lit'),
    waoff: () => tap(30, 20) + tap(80, 20, 'mid') + turn(46, 16, 12, 1) + turn(96, 16, 12, 1) + bad(124, 24) + r(156, 14, 46, 74, 5, 'dark') + r(170, 30, 18, 34, 3, 'mid') + r(172, 48, 14, 14, 2, 'act') + t(162, 82, 'OFF', 11, 'inv'),
    watowel: () => tap(40, 16, 'mid', 1.2) + r(46, 28, 40, 24, 8, 'act') + p('M52 22q-4-5 0-10M66 22q-4-5 0-10M80 22q-4-5 0-10', 'go') + t(128, 62, '5 min', 20, 'v'),
    waface: () => front(14, 8, 'even') + yes(92, 16) + p('M112 8v92', 'th') + top(128, 8, '', .8) + bad(190, 14) + g(200, 4, r(0, 0, 32, 46, 3) + c(16, 24, 10, 'dark') + r(0, 48, 32, 46, 3) + c(16, 72, 10, 'dark'), .95) + bad(216, 50),
    wawhen: () => front(30, 8, 'side', 1, 4) + shaking(28, 10) + t(150, 74, '?', 44, 'v'),
    waload: () => front(8, 10, 'side', .95) + arrow(79, 56, 95, 56) + front(98, 10, 'even', .95) + again(185, 24),
    walevel: () => front(14, 14, '', .9, 0) + level(17, 0) + floor(4, 98, 90) + arrow(96, 24, 80, 30) + foot(124, 92) + wrench(142, 72, 90) + turn(124, 40, 13, 1) + again(185, 24),
    wadrum: () => front(16, 8) + arrow(110, 40, 74, 50) + arrow(74, 62, 110, 72) + back(138, 8, 1, .95) + t(214, 60, '?', 24, 'v'),
    waboltq: () => g(32, 8, plug(0, 0), .7) + arrow(54, 44, 30, 44) + back(96, 8, 1, .95) + t(196, 60, '?', 24, 'v'),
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
    wafilterd: () => g(14, 6, plug(0, 0), .7) + bad(50, 12) + r(8, 34, 62, 24, 4, 'dark') + r(14, 50, 50, 24, 4) + p('M24 60h12M42 60h14', 'th') + arrow(39, 76, 39, 98) + arrow(76, 54, 94, 54) + c(124, 50, 18, 'dark') + c(124, 50, 12, 'act') + r(116, 47, 16, 6, 2) + turn(124, 50, 24, -1) + pan(96, 88) + arrow(154, 54, 168, 54) + front(174, 26, '', .75) + yes(222, 90),
    wadrawer: () => r(14, 20, 86, 30, 4, 'dark') + r(22, 40, 70, 34, 4) + p('M34 50h16M56 50h26', 'th') + arrow(57, 78, 57, 98) + brush(112, 34) + p('M112 62q17 8 34 0', 'water') + arrow(154, 52, 170, 52) + r(176, 34, 54, 26, 4) + yes(222, 26),
    watub: () => front(16, 8) + r(100, 20, 34, 40, 4, 'act') + r(108, 12, 18, 9, 2, 'dark') + arrow(98, 50, 78, 54) + turn(52, 56, 12, 1) + arrow(140, 54, 156, 54) + front(162, 12, '', .85) + yes(222, 88),
    waring: () => top(24, 8) + c(60, 62, 21, 'th') + p('M42 58q6-4 12 0t12 0 12 0', 'water') + yes(116, 16) + t(140, 60, '= OK', 20, 'v'),
    waplumb: () => r(30, 30, 22, 64, 3) + p('M33 34q8-5 16 0v12h-16z', 'water') + drip(28, 26) + drip(56, 28) + bad(74, 40) + p('M100 8v92', 'th') + g(120, 14, r(0, 0, 90, 74, 5) + p('M14 20h62M14 38h62M14 56h40', 'th')) + wrench(200, 64, 40),
    wacall: () => front(16, 8, 'even', .95, 0) + shaking(18, 6) + r(120, 18, 84, 72, 5) + yes(134, 34) + yes(134, 54) + yes(134, 74) + p('M150 34h44M150 54h44M150 74h30', 'th')
  });
  // --- a drawing for every answer of the three questions (pairs.js) ---
  const N = { waBolted: () => back(84, 8, 1) + yes(178, 30), waCapped: () => back(84, 8, 0) + bad(178, 30), waFront: () => front(84, 8, 'even'), waOther: () => top(58, 8, '', .95) + g(154, 6, r(0, 0, 40, 46, 3) + c(20, 24, 13, 'dark') + r(0, 48, 40, 46, 3) + c(20, 72, 13, 'dark')), waNew: () => front(64, 8) + p('M150 30l24-12 24 12v34l-24 12-24-12zM150 30l24 12 24-12M174 42v34', 'l'), waOnce: () => front(84, 8, 'side', 1, 3) + shaking(82, 8), waAlways: () => [22, 96, 170].map(x => front(x, 26, 'even', .62, 4) + g(x, 22, shaking(0, 0), .62)).join(''), waMoves: () => front(50, 8) + arrow(146, 44, 116, 44) + arrow(146, 62, 176, 62) + yes(196, 53), waStuck: () => front(50, 8) + arrow(176, 53, 138, 53) + bad(196, 53),
    waWater: () => pool(84, 8), waDamp: () => front(84, 8, 'even') + drip(108, 70) + drip(122, 74) + drip(136, 70), waRing: () => top(84, 8) + p('M174 30q8 10 0 20M184 24q12 16 0 32', 'go'), waRuns: () => r(110, 30, 22, 62, 3) + p('M88 14Q116 10 121 36', 'water') + arrow(121, 44, 121, 82) + yes(158, 60), waBacks: () => r(110, 30, 22, 62, 3) + p('M113 34q8-5 16 0v20h-16z', 'water') + arrow(121, 28, 121, 8) + drip(98, 30) + drip(144, 30) + bad(166, 60),
    waMusty: () => front(84, 8) + [[106, 40], [134, 44], [112, 70], [130, 68]].map(([a, b]) => c(a, b, 4, 'dark')).join(''), waSewer: () => pipe(66, 8, 'deep') + smell(182, 40), waBurnt: () => front(84, 8) + p('M112 4q-6-4 0-8M126 4q-6-4 0-8', 'th') + p('M120 36l-10 18h8l-4 16 14-20h-8l4-14z', 'lit') };
  Object.assign(N, { waShut: () => padlock(104, 28), waLoose: () => c(110, 54, 38, 'dark') + c(110, 54, 28) + cloth(132, 62) + bad(170, 26), waDry: () => front(84, 8, 'even') + yes(178, 30), waDark: () => panel(72, 30, 0) + bad(188, 30), waLit: () => panel(72, 30, 1) + yes(188, 30), waLeakFront: () => side(92, 4, 'front'), waLeakBack: () => side(70, 4, 'back'), waLeakLow: () => side(92, 4, 'low'), waStrong: () => tap(88, 0, 'mid', 1.1) + p('M108 34h14v34h-14z', 'water') + bucket(98, 66) + yes(170, 50), waWeak: () => tap(88, 0, 'mid', 1.1).replace('M24 30v26', 'M24 30v2') + drip(115, 46) + bucket(98, 66) + bad(170, 50),
    waNoWater: () => front(84, 8) + bad(178, 30), waSlowWater: () => front(84, 8) + drip(120, 46) + drip(120, 62), waOverfull: () => g(84, 8, front(0, 0) + p('M17 40q5-4 10 0t10 0 10 0 9 0A20 20 0 0 1 17 52z', 'water')) + puddle(66, 100, 108) + drip(72, 70) });
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['washake/waface'] = { yes: 'waFront', no: 'waOther' }; P.ONE['washake/wawhen'] = { new: 'waNew', once: 'waOnce', always: 'waAlways' }; P.ONE['wadrain/waseen'] = { water: 'waWater', damp: 'waDamp', ring: 'waRing' }; P.ONE['wadrain/wapour'] = { down: 'waRuns', back: 'waBacks' }; P.ONE['wasmell/wasmellq'] = { must: 'waMusty', sewer: 'waSewer', burnt: 'waBurnt' };
  P.ONE['wadoor/wadoorq'] = { stuck: 'waShut', loose: 'waLoose' }; P.ONE['wadoor/waseen'] = { yes: 'waWater', no: 'waDry' }; P.ONE['wastart/wastartq'] = { dark: 'waDark', on: 'waLit' };
  P.ONE['waleak/waleakq'] = { front: 'waLeakFront', back: 'waLeakBack', low: 'waLeakLow' }; P.ONE['waleak/wapour'] = { down: 'waRuns', back: 'waBacks' }; P.ONE['wafill/wafillq'] = { none: 'waNoWater', slow: 'waSlowWater', over: 'waOverfull' }; P.ONE['wafill/waflow'] = { strong: 'waStrong', weak: 'waWeak' };
  P.ONE['washake/wadrum'] = { moves: 'waMoves', stuck: 'waStuck' }; P.ONE['washake/waboltq'] = { there: 'waBolted', gone: 'waCapped' };

  const RULES = [[/是哪种情况？.*烫|是打不开，还是锁不上/, 'wadoorq'], [/^按 Start\/Pause 暂停/, 'wapause'], [/Child Lock/, 'walock'], [/锁孔边/, 'walatch'], [/^隔着门上的玻璃看/, 'waseen'], [/^拔掉插头，等更新/, 'waunplug'], [/^拔掉插头，等 (?![12] 分钟再插回去。重新)/, 'waunplug'], [/^按电源键，/, 'wastartq'], [/插一盏灯/, 'waoutlet'], [/按住开始键 3 秒/, 'wapress'], [/^还是不行：联系|^还是不启动/, 'wacall'],
    [/水是从哪里出来|看水从哪里出来/, 'waleakq'], [/^打开正面底部的小盖板，看滤网/, 'wacap'], [/橡胶垫圈/, 'wainlet'], [/有没有裂口/, 'waloose'], [/^进水是哪种情况|^刚按下开始/, 'wafillq'], [/^把冷、热两个水龙头都开到底|^看别的水龙头|^只有接洗衣机的/, 'wataps'], [/背后的进水管，把折弯/, 'wabend'], [/^先关掉两个水龙头，拔掉插头。拧下/, 'waflow'], [/接进水管的口/, 'wascreen'], [/^拔掉插头，等 [12] 分钟/, 'wareset'], [/^看运输用的东西/, 'wapack'], [/^这台是 2011|^2011 年到|年的召回|^不在里面|三星的召回页面查|^更新软件/, 'warecallq'], [/^关掉冷、热两个水龙头|^修好以前/, 'waoff'], [/^天冷时，水龙头/, 'watowel'], [/^衣服松松地放/, 'waspread'], [/^在召回里、又没处理过/, 'wapress'], [/^联系三星，免费上门|^联系厂家，告诉|^还漏|^还是不进水/, 'wacall'], [/^刚装好的，问安装/, 'waask'],
    [/^(?:是|看它是不是) ?LG 的滚筒/, 'waface'], [/什么时候开始晃/, 'wawhen'], [/^按暂停，等滚筒停稳、水排掉/, 'waload'], [/顶板的对角/, 'walevel'], [/推一推滚筒/, 'wadrum'], [/^先拔掉插头。看机器背后/, 'waboltq'], [/^先拔掉插头。/, 'wabolts'], [/^按暂停，等滚筒停稳，把衣服/, 'waspread'], [/^刚装好的滚筒/, 'waask'], [/^看四只脚/, 'wastand'], [/^还是晃|^还是不行：先不要再用|^还是有味道/, 'wacall'],
    [/筒里有没有积水/, 'waseen'], [/脱水转速（Spin）|^看洗的是哪个程序/, 'waspeed'], [/^按暂停，等它停稳/, 'waload'], [/很多泡沫/, 'wasuds'], [/的排水管/, 'wahose'], [/滤网就在后面/, 'wafilterd'], [/^先拔掉插头，等水放凉/, 'wafilter'], [/往排水口慢慢倒/, 'wapour'], [/Delay End/, 'wacalib'], [/^闻一闻空筒/, 'wasmellq'], [/橡胶圈/, 'waseal'], [/洗衣液盒拉出来/, 'wadrawer'], [/^把筒清空/, 'watub'],
    [/平衡环|^刚搬过机器/, 'waring'], [/^筒里看得到水/, 'waseen'], [/^先不要再洗衣服|^请水管工/, 'waplumb'], [/^通好以后/, 'wahose']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'wash' ? (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  const CODE = /^(?:[A-Za-z0-9 .:\-、，]|或|只有|灯闪|灯一直亮|一直闪|一直响|次|\/|没有屏幕|和)*[：，]|^代码每家|^屏幕要你输密码|^别的(?: F 和 E | F )?代码|灯在闪的|^按什么都没反应|^Hot 和 |^屏幕说|^屏幕提醒跑|^别的提示：|^LG 的 [OI]E、/; RULES.push([CODE, 'wacode']);
  L.LOOKS.wash = {
    wadoor: [front(24, 6) + padlock(104, 24), front(24, 6) + padlock(104, 24, 1), '停下几分钟后，锁的灯灭了，门就能开', 'A few minutes after it stops, the lock light goes out and the door opens'],
    wastart: [panel(20, 28, 0) + bad(126, 20), panel(20, 28, 1) + yes(126, 20), '按下开始，灯亮，水流进来', 'After you press start, a light comes on and water runs in'],
    wacode: [panel(20, 28, 1, 'OE'), panel(20, 28, 1, '45'), '屏幕上只有剩下的时间', 'The display shows only the time that is left'],
    waleak: [side(50, 2, 'back'), front(24, 6) + yes(108, 16), '洗完地面是干的', 'The floor is dry after a wash'],
    wafill: [front(24, 6) + bad(108, 16), pool(24, 6) + yes(108, 16), '开始以后几分钟，水进到筒里', 'A few minutes after the start, water runs into the drum'],
    waover: [N.waOverfull(), pool(24, 6) + yes(108, 16), '进够水就自己停', 'The water stops by itself once there is enough'],
    wasupply: [g(-40, 0, N.waWeak()), g(-40, 0, N.waStrong()), '水龙头开到底，水流又粗又急', 'With the faucet fully open the water runs thick and fast'],
    warecall: [top(24, 6, '') + shaking(22, 6), top(24, 6) + yes(108, 16), '型号和序列号不在召回里', 'The model and serial number are not in a recall'],
    wadrain: [pool(24, 6), front(24, 6, 'even') + yes(108, 16), '筒里没有积水，衣服只有点潮，不滴水', 'No water in the drum, and the laundry is damp but does not drip'],
    wasmell: [front(24, 6) + smell(48, 60, 'redl'), front(24, 6) + yes(108, 16), '空筒闻不出霉味或臭味', 'The empty drum has no musty or bad smell'],
    waring: [top(24, 6) + p('M104 30q8 10 0 20M114 24q12 16 0 32', 'go'), top(24, 6) + yes(108, 16), '筒里看不到水，只有一点晃水声', 'No water to see in the drum, only a little sloshing'],
    wapipe: [g(28, 0, D['pair-waBacks']().replace(/^/, ''), .7, 0), front(24, 6, 'even') + yes(108, 16), '水倒进排水口，很快流下去', 'Water poured into the drain runs down quickly'],
    washake: [front(24, 6, 'side', 1, 4) + shaking(22, 6), front(24, 6, 'even') + yes(108, 16), '脱水时只有一点抖，机器不走动', 'Only a little shaking in the spin, and it stays in its place'],
    waother: [top(24, 6) + bad(108, 16), front(24, 6, 'even') + yes(108, 16), '门在正面的 LG 洗衣机，才照这里的步骤做', 'The steps here fit only an LG washer with the door in front']
  };
  L.PART.wash = {
    wdrum: ['装衣服的筒，脱水时转得最快。', 'The drum that holds the laundry. It turns fastest in the spin.'], laundry: ['缠在一边，重量就偏了。大约三分之二满最好。', 'Tangled on one side, it puts the weight there. About two thirds full is best.'], wfeet: ['底下四只能调高低的脚，上面有锁紧螺母。', 'The four feet underneath that can be set higher or lower. Each has a lock nut.'],
    inlethose: ['背后两根细管，把冷水和热水从水龙头接进来。红色是热水，蓝色是冷水。', 'The two thinner hoses at the back that bring hot and cold water from the faucets. Red is hot, blue is cold.'],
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
