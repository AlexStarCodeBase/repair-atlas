// Drawings for refrigerators: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./fridge-models.js') : root.FridgeAtlas;
  if (!X || !X.H || !L || !P || !A || !A.COLD) return;
  const { p, c, r, t, g, arrow, turn, clock, yes, bad, drop, bottle, cloth, wall, plug, phone } = X.H, D = X.D;

  // --- pieces ---
  // The refrigerator from the front, 60 by 96, shut: two doors above a drawer. s = what is added on it.
  const shut = (x, y, s = '', z = 1) => g(x, y, r(0, 0, 60, 92, 4) + p('M30 0V58M0 58H60', 'th') + r(24, 26, 3, 20, 1, 'dark') + r(33, 26, 3, 20, 1, 'dark') + r(18, 64, 24, 3, 1, 'dark') + r(8, 20, 12, 16, 2, 'dark') + p('M6 92v4M54 92v4', 'thick') + s, z);
  // The same with the fridge section open: shelves, and the vent at the back. s = what stands in it.
  const inside = (x, y, s = '', z = 1) => g(x, y, r(0, 0, 60, 92, 4) + r(4, 4, 52, 52, 2, 'mid') + p('M4 22H56M4 40H56', 'thick') + r(20, 7, 20, 5, 1, 'dark') + r(4, 61, 52, 27, 2, 'mid') + p('M4 70H56', 'th') + s, z);
  const flake = (x, y, z = 1, k = 'flow') => g(x, y, p('M0-9V9M-8-4.500L8 4.500M-8 4.500L8-4.500', k), z), cube = (x, y, k = 'water') => r(x, y, 9, 9, 2, k), food = r(9, 27, 12, 12, 2, 'act') + r(26, 30, 9, 9, 2, 'act') + r(40, 26, 9, 13, 2, 'act') + r(10, 45, 16, 10, 2, 'act'), cool = p('M22 14v6M30 14v6M38 14v6', 'flow');
  const bin = (x, y, s = '', z = 1) => g(x, y, p('M0 0H56L50 44H6z') + s, z), ice = cube(8, 26) + cube(20, 30) + cube(32, 27) + cube(14, 14) + cube(27, 15) + cube(39, 14), lump = p('M8 38q-4-14 8-18 4-12 16-6 14-2 14 10 6 10-4 14z', 'water');
  const spout = (x, y, s = '') => r(x, y, 44, 70, 5, 'dark') + r(x + 16, y + 8, 12, 8, 2, 'lit') + s, glass = (x, y, k = '') => p(`M${x} ${y}h24l-3 28h-18z`, 'glass') + k, panel = (x, y, s = '') => r(x, y, 116, 40, 6, 'dark') + r(x + 8, y + 8, 100, 24, 3, 'glass') + s, words = (x, y, s, z = 15) => t(x, y, s, z, 'v');
  const filter = (x, y, k = 'mid', z = 1) => g(x, y, r(0, 0, 58, 22, 9, k) + r(-8, 5, 9, 12, 2, 'dark') + p('M16 0v22M44 0v22', 'th'), z), breaker = (x, y, on) => r(x, y, 26, 40, 3, 'mid') + r(x + 7, on ? y + 5 : y + 21, 12, 14, 2, on ? 'act' : 'red'), pipe = (d, k = 'cable') => p(d, k), valve = (x, y, open) => c(x, y, 12, 'mid') + (open ? p(`M${x - 16} ${y}H${x + 16}`, 'thick') : p(`M${x} ${y - 16}V${y + 16}`, 'thick'));
  const day = (x, y) => clock(x, y, '24 h'), ring = (x, y, k = 'th') => p(`M${x} ${y}q8 10 0 20M${x + 12} ${y - 8}q14 18 0 36`, k), snow = p('M6 8q6-5 12 0t12 0 12 0 12 0', 'flow') + p('M6 52q6 5 12 0t12 0 12 0 12 0', 'flow'), puddle = (x, y) => p(`M${x} ${y}q14-8 30-3t30 3q-12 9-30 7t-30-7z`, 'water');
  const shown = z => { const m = /^(?:屏幕上是 ?)?(OF OF|Er FF|F dH|Ice Off|21E|88 88|0F 0F|5E|77 77|Door Ajar|DI SP|Cooling Off|Power Outage|[A-Za-z]{2,3}(?![a-z]))/.exec(z) || /(DE|PF|HI|Sb|41)/.exec(z); return m ? m[1] : 'E ?'; };

  Object.assign(D, {
    rflook: () => inside(14, 6, food + c(30, 17, 4, 'lit')) + arrow(116, 40, 84, 26) + panel(112, 52, words(134, 78, 'OFF ?', 17)),
    rfdemo: () => panel(8, 8, words(38, 34, 'OFF', 17)) + arrow(40, 88, 40, 52) + arrow(88, 88, 88, 52) + p('M132 28h14', 'th') + arrow(134, 40, 156, 40) + inside(166, 4, cool, .92) + yes(234, 20),
    rfpower: () => wall(12, 22) + plug(74, 36) + arrow(116, 62, 66, 62) + breaker(136, 24, 0) + arrow(172, 58, 172, 30) + breaker(184, 24, 1) + yes(226, 40),
    rfset: z => panel(8, 24, words(20, 50, /Power Cool/.test(z) ? '0°F' : '37°F', 17) + words(68, 50, /Power Cool/.test(z) ? 'Cool' : '0°F', 17)) + arrow(66, 104, 66, 68) + day(156, 38) + shut(186, 10, '', .85),
    rfvents: () => inside(8, 8, food + r(18, 12, 24, 10, 2, 'red')) + bad(82, 18) + arrow(70, 20, 96, 50) + arrow(104, 56, 122, 56) + inside(130, 8, food + cool) + yes(206, 18),
    rfseal: () => shut(10, 8) + p('M72 40h34v26h-34z', 'w') + arrow(92, 53, 124, 53) + cloth(140, 40) + drop(150, 22) + arrow(178, 78, 178, 34) + p('M196 12v84', 'thick') + p('M204 12v84', 'act'),
    rfround: () => p('M10 6V100H112', 'thick') + shut(36, 6, '', .95) + arrow(34, 50, 14, 50) + arrow(94, 50, 116, 50) + g(140, 30, c(0, 26, 7, 'red') + r(-3, -18, 6, 40, 3) + p('M0 22V-4', 'redl')) + p('M172 40h34l8 12h-50zM206 52q16 10 6 34', 'mid') + arrow(168, 80, 204, 70),
    rficeon: z => panel(8, 12, words(22, 38, /Reset/.test(z) ? 'Reset' : /Ice Off/.test(z) ? 'Ice Off' : 'Ice On', 15)) + arrow(52, 94, 52, 58) + (/秒/.test(z) ? clock(154, 36, (/([\d]+(?: 到 \d+)?) 秒/.exec(z) || [0, '3'])[1].replace(' 到 ', '-') + ' s') : yes(154, 40)) + bin(182, 40, ice, .9),
    rficearm: () => r(12, 18, 70, 26, 4, 'mid') + p('M82 30h20V14', 'redl') + arrow(114, 18, 114, 50) + p('M82 34h16v30', 'go') + bin(18, 54, ice, .9) + g(150, 30, r(0, 0, 40, 24, 12, 'mid') + c(28, 12, 9, 'act')) + words(156, 74, 'ON') + yes(216, 42),
    rficecold: z => panel(8, 20, words(24, 46, /零下/.test(z) ? '-4°F' : '0°F', 18) + flake(92, 40)) + arrow(50, 98, 50, 64) + day(156, 38) + bin(182, 36, ice, .9),
    rfjam: () => bin(8, 40, lump) + arrow(36, 34, 36, 8) + bad(74, 30) + arrow(74, 60, 92, 60) + bin(98, 40, ice) + arrow(162, 62, 186, 62) + p('M194 20v72M194 92h40V20h-40', 'thick') + yes(214, 50),
    rfflow: () => spout(20, 16, glass(30, 52, p('M42 32V76', 'water') + r(34, 64, 16, 14, 1, 'water'))) + arrow(100, 50, 76, 50) + spout(136, 16, glass(146, 52, drop(158, 44, .8))) + t(200, 62, '?', 28, 'v'),
    rffilter: () => filter(18, 14) + arrow(48, 44, 48, 72) + bad(94, 24) + filter(92, 62, 'act') + turn(170, 66, 20) + clock(214, 34, ''),
    rfline: () => shut(8, 8, '', .8) + pipe('M58 70H78L88 54L98 76H112') + bad(88, 34) + arrow(118, 60, 134, 60) + pipe('M142 70H186') + valve(200, 70, 1) + yes(200, 36),
    rftest: z => r(14, 22, 84, 30, 4, 'mid') + c(86, 44, 5, 'act') + arrow(120, 76, 92, 50) + turn(44, 38, 14) + drop(44, 72) + p('M20 90h60', 'act') + clock(158, 36, /10/.test(z) ? '10 s' : '3 s') + ring(196, 36, 'litl'),
    rfcall: () => inside(14, 6, food) + r(100, 16, 88, 74, 5) + yes(114, 32) + yes(114, 52) + yes(114, 72) + p('M130 32h48M130 52h48M130 72h34', 'th') + p('M196 98L226 68', 'thick'),
    // --- the lists ---
    rflock: z => panel(8, 24, r(48, 36, 18, 12, 3, 'lit') + p('M52 36v-4q0-5 5-5t5 5v4', 'litl')) + arrow(57, 104, 57, 58) + (/秒/.test(z) ? clock(166, 40, '3 s') : r(150, 24, 40, 54, 3) + p('M158 38h24M158 50h24M158 62h16', 'th')),
    rfdoors: () => g(8, 6, r(0, 0, 60, 92, 4) + r(4, 4, 52, 52, 2, 'mid') + p('M60 4L90 14V64L60 56z', 'mid')) + arrow(122, 40, 96, 40) + shut(150, 6) + yes(226, 24),
    rfbypass: () => filter(14, 12) + arrow(46, 40, 46, 62) + r(92, 60, 26, 20, 5, 'act') + arrow(124, 70, 148, 70) + spout(170, 14, glass(180, 50, p('M192 30V74', 'water'))),
    rftry: () => filter(12, 40) + arrow(42, 34, 42, 8) + arrow(92, 54, 116, 54) + spout(134, 16, glass(144, 52, p('M156 32V76', 'water'))) + yes(206, 40),
    rfcup: () => spout(16, 16) + p('M92 40h44l-4 44h-36z', 'glass') + r(97, 56, 34, 27, 2, 'water') + p('M92 56h10', 'th') + words(98, 32, '3/4') + arrow(66, 50, 86, 50) + clock(184, 40, '10 s'),
    rfpurge: () => spout(14, 16, p('M36 32V70', 'water')) + p('M86 40h40l8 12v40h-56V52z', 'glass') + r(80, 62, 52, 28, 2, 'water') + arrow(62, 64, 80, 64) + p('M166 82V34M184 82V34M202 82V34', 'water') + c(176, 48, 4, 'w') + c(194, 64, 4, 'w') + arrow(216, 40, 216, 82),
    rfro: () => r(16, 22, 18, 60, 8, 'act') + r(40, 22, 18, 60, 8, 'act') + r(64, 22, 18, 60, 8, 'act') + arrow(94, 50, 118, 50) + spout(136, 16, glass(146, 52, drop(158, 42, .7))) + clock(212, 44, ''),
    rffrozen: () => inside(8, 6, r(34, 42, 18, 12, 3, 'water') + flake(43, 48, .6, 'w')) + bad(82, 20) + panel(98, 22, words(112, 48, '39°F', 16)) + arrow(182, 104, 182, 66) + clock(226, 60, '', 11),
    rfwipe: () => shut(8, 4, '', .86) + puddle(8, 92) + cloth(76, 70) + arrow(74, 60, 74, 32) + breaker(134, 26, 0) + arrow(170, 34, 170, 64) + bad(206, 46),
    rfshut: () => pipe('M10 62H200') + valve(100, 62, 0) + turn(100, 62, 32) + bad(222, 62) + words(80, 20, '↻', 18),
    rfjoint: () => pipe('M8 54H92') + r(92, 40, 30, 28, 4, 'dark') + p('M84 46v16', 'thick') + p('M72 46v16', 'redl') + arrow(20, 80, 84, 80) + pipe('M150 54H200') + r(200, 40, 30, 28, 4, 'dark') + p('M192 46v16', 'thick') + yes(174, 24),
    rfcrack: () => filter(24, 20, 'mid', 1.2) + p('M52 22l8 9-7 6 8 9', 'redl') + bad(110, 32) + arrow(64, 58, 64, 78) + c(150, 46, 16, 'act') + c(150, 46, 9) + arrow(180, 46, 204, 46) + yes(222, 46),
    rfdrip: () => spout(18, 14, glass(28, 52, drop(40, 40, .8) + r(32, 66, 16, 12, 1, 'water'))) + clock(116, 40, '5 s') + arrow(148, 50, 172, 50) + spout(182, 14) + yes(236, 30),
    rfempty: () => bin(12, 12, ice) + arrow(74, 36, 104, 60) + p('M110 62q40-10 90 0v14q-46 14-90 0z', 'mid') + cube(134, 56) + cube(152, 54) + cube(168, 58) + bad(216, 30),
    rfpitcher: () => p('M30 24h40v60h-40zM70 36q18 2 16 18t-16 14', 'glass') + r(33, 50, 34, 32, 2, 'water') + p('M44 26l7 9-6 6', 'redl') + arrow(50, 20, 50, 4) + cloth(116, 44) + arrow(154, 54, 178, 54) + yes(204, 54),
    rflean: () => g(30, 10, p('M10 0L64-6L70 74L16 80z') + p('M12 44L68 38', 'th')) + p('M12 98H120', 'thick') + p('M46 92v6M98 84v14', 'thick') + turn(98, 66, 13) + arrow(148, 84, 148, 40) + g(190, 40, r(-14, -20, 28, 20, 3) + r(-4, 0, 8, 26, 1, 'mid') + r(-16, 26, 32, 7, 3, 'dark')),
    rfdrain: () => inside(10, 4, p('M8 84q10-8 22-3t22 2v5h-44z', 'water') + flake(30, 78, .6, 'w')) + arrow(104, 82, 74, 82) + phone(140, 24) + p('M196 90L226 60', 'thick'),
    rftowel: () => shut(8, 8, '', .85) + arrow(64, 40, 92, 40) + pipe('M98 24V88H150') + r(90, 40, 16, 12, 2, 'dark') + p('M124 50h40v30h-40z', 'w') + drop(144, 64) + arrow(170, 64, 200, 64) + bad(218, 64),
    rfchute: () => p('M40 10H92L80 60H52z', 'mid') + p('M46 48q10-8 20 0t18 0', 'flow') + flake(66, 36, .8) + arrow(100, 40, 124, 40) + p('M142 10H194L182 60H154z', 'mid') + p('M150 62h36', 'thick') + yes(214, 30),
    rfunder: () => shut(14, 4, drop(16, 48) + drop(16, 64, .8)) + puddle(10, 96) + arrow(110, 60, 60, 50) + phone(150, 24),
    rfshelf: () => inside(10, 6, r(20, 26, 16, 13, 2, 'act') + p('M24 24q-3-4 0-8M32 24q-3-4 0-8', 'redl') + drop(28, 48, .7)) + arrow(76, 40, 102, 40) + p('M112 60q0-22 26-22t26 22z', 'mid') + p('M104 62h68', 'thick') + cloth(196, 46),
    rfgurg: () => p('M20 20H90V44H20V68H90V92H20', 'thick') + c(48, 20, 5, 'water') + c(70, 44, 5, 'water') + c(38, 68, 5, 'water') + c(66, 92, 5, 'water') + ring(116, 44) + yes(180, 54),
    rfhiss: () => flake(50, 20) + drop(50, 44) + drop(64, 56, .8) + p('M20 76h70', 'redl') + p('M34 70q-4-6 0-12M78 70q-4-6 0-12', 'th') + ring(116, 44) + yes(180, 54),
    rfpop: () => inside(14, 6) + p('M20 30l7 5-5 6 8 5M66 60l-7 5 5 6-8 5', 'litl') + arrow(92, 40, 112, 40) + arrow(112, 60, 92, 60) + yes(180, 50),
    rfhum: () => c(56, 54, 34, 'mid') + p('M56 54q-4-24 10-26 12 12-10 26zM56 54q24-4 26 10-12 12-26-10zM56 54q4 24-10 26-12-12 10-26zM56 54q-24 4-26-10 12-12 26 10z', 'dark') + turn(56, 54, 42) + ring(120, 44) + yes(186, 54),
    rfbuzz: () => r(14, 26, 74, 28, 4, 'mid') + ring(98, 32, 'redl') + pipe('M30 54V92') + bad(30, 80) + arrow(134, 50, 156, 50) + g(166, 38, r(0, 0, 44, 26, 13, 'mid') + c(14, 13, 10, 'dark')) + words(172, 84, 'OFF'),
    rfshake: () => shut(18, 24, '', .78) + r(26, 6, 26, 18, 3, 'red') + arrow(58, 14, 98, 14) + p('M10 24v76', 'thick') + arrow(70, 60, 94, 60) + g(140, 40, r(-14, -20, 28, 20, 3) + r(-4, 0, 8, 26, 1, 'mid') + r(-16, 26, 32, 7, 3, 'dark')) + turn(140, 52, 24) + yes(206, 54),
    rfbeep: () => g(8, 6, r(0, 0, 60, 92, 4) + p('M60 4L86 12V62L60 56z', 'mid')) + ring(104, 24, 'redl') + arrow(134, 60, 100, 60) + shut(156, 6) + yes(230, 24),
    rfhinge: () => r(16, 20, 60, 76, 4) + r(60, 12, 26, 10, 3, 'dark') + c(76, 17, 4, 'lit') + bottle(120, 14) + arrow(116, 24, 92, 20) + yes(186, 50),
    rffanice: () => c(56, 54, 34, 'mid') + p('M56 54q-4-24 10-26 12 12-10 26zM56 54q24-4 26 10-12 12-26-10zM56 54q4 24-10 26-12-12 10-26z', 'dark') + p('M74 24q14 2 18 16l-12 4-10-10z', 'water') + p('M70 22l6 8M84 26l-4 8', 'redl') + bad(116, 24) + phone(150, 24),
    rfclick: () => p('M20 20H80V44H20z', 'mid') + p('M24 48H76', 'thick') + arrow(100, 48, 100, 24) + arrow(114, 24, 114, 48) + clock(150, 40, '') + yes(200, 50),
    rfbang: () => pipe('M10 40H90V84') + p('M100 30l10 10-8 8 12 10M84 20l4-12M98 24l10-8', 'redl') + arrow(20, 60, 70, 60) + phone(150, 24),
    rfrub: () => p('M8 6V100', 'thick') + g(14, 8, r(20, 0, 56, 88, 4) + p('M20 4L2 14V60L20 54z', 'mid')) + p('M4 24l8 4M4 40l8 4', 'redl') + arrow(100, 50, 134, 50) + p('M150 6V100', 'thick') + shut(176, 8, '', .9),
    rficefall: () => r(18, 10, 70, 18, 4, 'mid') + cube(40, 34) + cube(58, 44) + arrow(98, 30, 98, 60) + bin(24, 56, cube(12, 26) + cube(26, 28), 1) + ring(116, 60) + yes(180, 50),
    rftorch: () => r(14, 6, 60, 92, 4, 'dark') + p('M44 6V98', 'litl') + g(100, 44, r(0, 0, 34, 14, 3, 'mid') + p('M34-4h10v22h-10z', 'lit')) + arrow(96, 51, 66, 51) + bad(176, 34) + p('M160 60h40', 'litl'),
    rfhot: () => p('M20 50h60q-3 30-16 30h-28q-13 0-16-30z', 'mid') + p('M36 42q-5-7 0-13M50 42q-5-7 0-13M64 42q-5-7 0-13', 'redl') + clock(116, 40, '') + arrow(140, 56, 160, 56) + inside(172, 6, food, .95),
    rfless: () => g(8, 6, r(0, 0, 60, 92, 4) + p('M60 4L90 14V64L60 56z', 'mid')) + clock(122, 36, '') + arrow(146, 60, 116, 74) + shut(166, 6) + drop(196, 40, .7) + yes(238, 24),
    rfmelt: z => g(6, 4, r(0, 0, 60, 80, 4) + r(4, 4, 52, 46, 2, 'mid') + p('M60 4L84 12V56L60 50z', 'mid') + snow + drop(20, 60, .8) + drop(38, 64, .8)) + p('M4 94h84', 'act') + clock(116, 34, /1 到 3 天/.test(z) ? '1-3 d' : /24/.test(z) ? '24 h' : '') + wall(142, 22) + plug(192, 34) + arrow(190, 80, 224, 80),
    rfwipefrost: () => r(10, 10, 62, 82, 4, 'mid') + p('M14 20q8-6 16 0t16 0 16 0v18q-8 6-16 0t-16 0-16 0z', 'flow') + cloth(38, 52) + arrow(78, 60, 108, 44) + panel(122, 30, words(140, 56, '1°F +', 15)),
    rfwarmer: z => panel(8, 24, words(24, 50, /42/.test(z) ? '37-42' : /[Pp]ower Cool/.test(z) ? 'Cool' : '37°F', 17)) + arrow(96, 104, 96, 68) + day(158, 38) + inside(190, 6, food, .82),
    rfaway: () => inside(8, 6, r(18, 12, 24, 10, 2, 'act') + flake(30, 17, .5, 'w')) + bad(82, 18) + arrow(96, 54, 116, 54) + inside(130, 6, cool + r(12, 44, 16, 11, 2, 'act')) + yes(206, 18),
    rficeoff: () => r(10, 14, 76, 28, 4, 'mid') + g(24, 54, r(0, 0, 44, 26, 13, 'mid') + c(14, 13, 10, 'dark')) + arrow(84, 67, 60, 67) + words(30, 98, 'OFF', 14) + pipe('M120 40H156') + bad(172, 40) + flake(204, 76, 1.2),
    rfroom: () => p('M10 46L60 10L110 46V98H10z') + shut(44, 42, '', .54) + g(92, 56, c(0, 26, 6, 'water') + r(-2.500, -10, 5, 34, 2)) + arrow(124, 60, 150, 60) + p('M158 46L198 16L238 46V98H158z') + shut(182, 46, '', .5) + yes(222, 62),
    rfhalf: () => inside(8, 6, r(10, 45, 9, 10, 2, 'act')) + bad(82, 18) + arrow(96, 54, 116, 54) + inside(130, 6, food) + yes(206, 18),
    rfsensor: () => r(10, 10, 100, 86, 4, 'mid') + p('M46 12h28q-2 14-14 14t-14-14z', 'lit') + p('M30 20v22h60v-22', 'th') + arrow(60, 46, 34, 46) + arrow(60, 46, 86, 46) + r(24, 66, 20, 26, 2, 'act') + r(70, 70, 24, 22, 2, 'act') + yes(150, 50),
    rfcode: z => r(30, 20, 180, 60, 6, 'dark') + r(44, 32, 152, 36, 3, 'glass') + words(120 - Math.min(12, shown(z).length) * 5.500, 57, shown(z), 18) + arrow(120, 106, 120, 86),
    rfoff60: z => breaker(20, 26, 1) + arrow(60, 32, 60, 62) + breaker(76, 26, 0) + clock(134, 38, /30 秒/.test(z) ? '30 s' : '60 s') + arrow(166, 62, 166, 32) + breaker(182, 26, 1) + yes(226, 44),
    rfreplug: z => wall(10, 26) + g(70, 34, plug(0, 0)) + arrow(108, 26, 142, 26) + clock(176, 38, /5 分钟/.test(z) ? '5 min' : /30 秒/.test(z) ? '30 s' : '1-2 min') + arrow(214, 74, 188, 74),
    rfthaw: () => inside(10, 6, r(10, 72, 14, 14, 2, 'act') + r(30, 74, 18, 12, 2, 'act') + drop(38, 68, .6)) + arrow(108, 80, 76, 80) + p('M140 30h50v30h-50z', 'act') + flake(165, 45, .8, 'w') + t(202, 58, '?', 26, 'v'),
    rfwrite: () => panel(8, 14, words(30, 40, 'F3 E1', 15)) + arrow(70, 58, 100, 78) + r(110, 60, 60, 40, 3) + p('M118 72h40M118 84h28', 'th') + phone(196, 26),
    rfpan: () => shut(14, 4, '', .84) + p('M12 90h54l-5 11H17z', 'mid') + r(16, 93, 46, 5, 1, 'water') + drop(98, 60) + arrow(98, 92, 74, 94) + yes(140, 50),
    rfbottles: () => bottle(20, 20) + bottle(44, 20) + p('M40 14l4-8M48 14l4-8', 'redl') + arrow(90, 50, 116, 50) + bottle(128, 20) + bottle(172, 20) + yes(220, 40),
    rfbrand: () => shut(10, 6) + p('M84 30h60v40h-60z', 'mid') + words(92, 56, 'A B C') + arrow(150, 50, 172, 50) + r(180, 18, 50, 68, 3) + p('M188 32h34M188 46h34M188 60h22', 'th'),
    rfsticker: () => g(8, 4, r(0, 0, 60, 92, 4) + r(4, 4, 52, 52, 2, 'mid') + p('M60 4L90 14V64L60 56z', 'mid') + r(8, 10, 12, 16, 1, 'lit')) + arrow(140, 24, 32, 24) + r(146, 14, 82, 50, 3) + p('M154 28h60M154 40h60M154 52h36', 'th'),
    rfmini: () => r(16, 36, 46, 56, 4) + r(52, 54, 3, 18, 1, 'dark') + p('M30 32q-6-8 0-16M44 32q-6-8 0-16', 'redl') + bad(82, 24) + wall(104, 28) + g(162, 38, plug(0, 0)) + arrow(196, 22, 226, 22),
    rfrecall: () => bin(12, 12, ice + p('M44 4l-6 12 8 8-6 12', 'redl')) + bad(86, 20) + arrow(78, 50, 104, 50) + r(114, 8, 62, 88, 4) + p('M124 22h42M124 34h42M124 46h28', 'th') + words(126, 76, '2024', 14) + phone(196, 24),
    rfbuiltin: () => r(6, 6, 30, 92, 1, 'mid') + shut(38, 6) + r(100, 6, 30, 92, 1, 'mid') + bad(152, 24) + r(170, 14, 46, 78, 3) + c(182, 32, 5) + c(198, 32, 5) + c(182, 52, 5) + c(198, 52, 5) + arrow(166, 98, 140, 98),
    rfoutage: () => shut(10, 6, flake(30, 76, .8)) + breaker(84, 30, 0) + clock(140, 38, '4 h') + clock(196, 38, '48 h') + arrow(72, 90, 110, 90)
  });

  // --- a drawing for every answer of the questions (pairs.js) ---
  const N = { rfDemo: () => panel(62, 28, words(92, 56, 'OFF', 20)) + bad(200, 48), rfDark: () => inside(90, 6, '') + bad(172, 24), rfFine: () => inside(90, 6, food + c(30, 17, 4, 'lit')) + yes(172, 24), rfStrong: () => spout(98, 14, glass(108, 50, p('M120 30V74', 'water') + r(112, 58, 16, 18, 1, 'water'))), rfWeak: () => spout(98, 14, glass(108, 50, drop(120, 42, .8))) + bad(164, 30), rfNone: () => g(90, 6, r(0, 0, 60, 92, 4) + p('M0 32H60', 'th') + r(50, 10, 3, 14, 1, 'dark') + r(50, 40, 3, 24, 1, 'dark')) };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['rfwarm/rflook'] = { demo: 'rfDemo', dark: 'rfDark', fine: 'rfFine' }; P.ONE['rfice/rfflow'] = { strong: 'rfStrong', weak: 'rfWeak', none: 'rfNone' };

  const STILL = /^(还是|越来越响|擦掉以后|别的代码)[^。]*[：，]?.*联系/;
  const BY = {
    rfwarm: [[/^看冰箱里的灯/, 'rflook'], [/展示模式里/, 'rfdemo'], [/^灯不亮/, 'rfpower'], [/^把冷藏|^按 |^用减号/, 'rfset'], [/出风口的食物/, 'rfvents'], [/门封/, 'rfseal'], [/./, 'rfround']],
    rfice: [[/铁臂的/, 'rficearm'], [/^(把冷冻)/, 'rficecold'], [/^接一杯水/, 'rfflow'], [/^滤水芯/, 'rffilter'], [/^看进水管/, 'rfline'], [/Test/, 'rftest'], [/^取出冰盒/, 'rfjam'], [/./, 'rficeon']],
    rfwater: [[/推到锁住/, 'rffilter'], [/出水口是不是关掉/, 'rflock'], [/压板/, 'rfpurge'], [/锁|Sabbath|光条/, 'rflock'], [/^冰盒没推到底/, 'rfjam'], [/水压/, 'rfflow'], [/门都关紧/, 'rfdoors'], [/旁通塞/, 'rfbypass'], [/^慢的话|这时有水/, 'rftry'], [/3\/4 杯/, 'rfcup'], [/水箱(?:会|可能)冻住/, 'rffrozen'], [/反渗透/, 'rfro'], [/空气|装满/, 'rfpurge'], [/进水管/, 'rfline'], [/./, 'rffilter']],
    rfleak: [[/^先擦干/, 'rfwipe'], [/^漏得停不下来/, 'rfshut'], [/^滤水芯用过|^一时没有/, 'rffilter'], [/滤水芯那里|取下滤水芯/, 'rfcrack'], [/纸巾/, 'rftowel'], [/^后面漏|进水管有没有裂|铜管/, 'rfjoint'], [/一直滴/, 'rfpurge'], [/倒空/, 'rfempty'], [/加水壶/, 'rfpitcher'], [/底下的接水盘/, 'rfpan'], [/往后仰/, 'rflean'], [/排水管堵/, 'rfdrain'], [/出冰的口/, 'rfchute'], [/门下面/, 'rfunder'], [/架子上/, 'rfshelf'], [/门开了很久/, 'rfdoors'], [/./, 'rfdrip']],
    rfnoise: [[/^咕噜/, 'rfgurg'], [/^嘶嘶/, 'rfhiss'], [/^噼啪/, 'rfpop'], [/^嗡嗡/, 'rfhum'], [/瓶子/, 'rfbottles'], [/^隔一阵/, 'rfbuzz'], [/顶上的东西|^抖动/, 'rfshake'], [/^滴滴/, 'rfbeep'], [/^门轴/, 'rfhinge'], [/风扇打到|风扇叶/, 'rffanice'], [/咔哒/, 'rfclick'], [/^砰/, 'rfbang'], [/进水管折弯/, 'rfline'], [/碰到了柜子/, 'rfrub'], [/./, 'rficefall']],
    rffrost: [[/手电/, 'rftorch'], [/^看门能不能|夹着/, 'rfdoors'], [/^看出冰口/, 'rfchute'], [/冰盒里有霜/, 'rfjam'], [/门封|夹一张纸/, 'rfseal'], [/^挪开挡住|出风口/, 'rfvents'], [/^看冷冻设|^冷藏设|^冷冻不要/, 'rfset'], [/放凉/, 'rfhot'], [/^少开门/, 'rfless'], [/自己化/, 'rfmelt'], [/干毛巾|干布/, 'rfwipefrost'], [/./, 'rflean']],
    rfcold: [[/制冰机/, 'rficeoff'], [/车库|房间/, 'rfroom'], [/半满/, 'rfhalf'], [/感应器/, 'rfsensor'], [/出风口|送风口/, 'rfaway'], [/./, 'rfwarmer']],
    rfcode: [[/断路器/, 'rfoff60'], [/^先看型号/, 'rfsticker'], [/^锁的图标/, 'rflock'], [/有门的图标|^一直滴滴叫|^Door Alarm/, 'rfbeep'], [/没有列别的/, 'rfwrite'], [/^Er FF|^F dH|^21E|^化冰前/, 'rfmelt'], [/^Ice Off/, 'rfjam'], [/^FF|冻的东西|^冻的/, 'rfthaw'], [/^要清掉|^停电以后/, 'rfreplug'], [/^F 开头/, 'rfwrite'], [/选你的品牌/, 'rfbrand'], [/贴纸/, 'rfsticker'], [/^灯亮/, 'rflook'], [/./, 'rfcode']],
    rfother: [[/小冰箱/, 'rfmini'], [/冰盒/, 'rfrecall'], [/贴纸/, 'rfsticker'], [/嵌在/, 'rfbuiltin'], [/停电/, 'rfoutage'], [/./, 'rfcall']]
  };
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'fridge' ? STILL.test(zh) ? 'rfcall' : ((BY[id] || []).find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z), pan = s => r(12, 30, 100, 36, 5, 'dark') + r(22, 38, 80, 20, 3, 'glass') + s;
  L.LOOKS.fridge = {
    rfwarm: [inside(22, 2, food + p('M22 20q-4-6 0-12M36 20q-4-6 0-12', 'redl'), .95) + bad(104, 18), inside(22, 2, food + cool, .95) + yes(104, 18), '一天以后，冷藏室在 37°F 上下', 'After a day the fridge section is around 37°F'],
    rfice: [bin(26, 34) + bad(104, 18), bin(26, 34, ice) + yes(104, 18), '一天以后，冰盒里有新的冰', 'After a day there is new ice in the bin'],
    rfwater: [spout(30, 12, glass(40, 48, drop(52, 40, .8))) + bad(104, 18), spout(30, 12, glass(40, 48, p('M52 28V72', 'water') + r(44, 58, 16, 16, 1, 'water'))) + yes(104, 18), '一按，水就稳稳地出来', 'Press it and the water runs steadily'],
    rfleak: [shut(24, 0, '', .88) + puddle(16, 88) + bad(104, 18), shut(24, 0, '', .88) + yes(104, 18), '擦干以后，地上一直是干的', 'After you wipe it, the floor stays dry'],
    rfnoise: [shut(16, 2, '', .92) + ring(80, 30, 'redl') + ring(98, 22, 'redl'), shut(16, 2, '', .92) + p('M82 40q4 8 0 16', 'go'), '只有平常的嗡嗡声和咕噜声', 'Only the usual hum and gurgle'],
    rffrost: [inside(22, 2, food + snow, .95) + bad(104, 18), inside(22, 2, food, .95) + yes(104, 18), '里面是干的，没有新的霜', 'The inside is dry, without new frost'],
    rfcold: [inside(22, 2, r(18, 27, 24, 12, 2, 'act') + flake(30, 33, .6, 'w'), .95) + bad(104, 18), inside(22, 2, r(18, 27, 24, 12, 2, 'act'), .95) + yes(104, 18), '冷藏室的菜是凉的，没有冻', 'Vegetables are cool and not frozen'],
    rfcode: [pan(t(38, 54, 'Er FF', 15, 'v')) + bad(112, 24), pan(t(38, 54, '37°F', 16, 'v')) + yes(112, 24), '屏幕上只有温度', 'The display shows only the temperature'],
    rfother: [r(36, 34, 40, 52, 4) + r(66, 52, 3, 16, 1, 'dark') + bad(104, 18), shut(24, 0, '', .92) + yes(104, 18), '是单独立着的大冰箱，才照这里做', 'The steps fit only a full size refrigerator that stands by itself']
  };
  L.PART.fridge = {
    fgvents: ['后壁上的小格子，冷气从这里吹出来。不要挡住。', 'The small grille at the back where the cold air comes out. Keep it clear.'], fgseal: ['门边一圈软的胶条。贴得紧，冷气才留得住。', 'The soft strip around the door. The cold stays in only when it touches all around.'], fgkeys: ['调温度、开关制冰、锁住出水口都在这里。代码也显示在这里。', 'You set the temperature, switch the ice maker and lock the dispenser here. Codes show here too.'],
    fgpower: ['后面的插头，和配电箱里管它的那个断路器。', 'The plug behind it, and its breaker in the home panel.'], icemaker: ['做冰的小机器，下面接着冰盒。它可以单独关掉。', 'The small machine that makes ice, with a bin below. It can be turned off by itself.'], fgspout: ['门上或里面接水的地方。不是每台都有。', 'Where you fill a glass, in the door or inside. Not every refrigerator has one.'],
    fgfilter: ['过滤水的一根芯，半年换一次。在里面的角落或下面的盖板里。', 'A cartridge that cleans the water. Replace it twice a year. It sits in a corner inside or behind a cover at the bottom.'], fgline: ['后面那根细水管，另一头接到墙上或水槽下的阀门。', 'The thin water line behind it. Its other end goes to a valve in the wall or under the sink.'], fgcoils: ['冰箱的热从下面和后面散出去，要留空，别积灰。', 'The heat leaves at the bottom and the back. Keep space and no dust there.'],
    fgfeet: ['前面两只能转高转低的脚，用来放平。', 'Two legs at the front that turn up or down to level it.'], fgfresh: ['放菜、奶和剩菜的地方，要 37°F 上下。', 'Where vegetables, milk and leftovers go. It should be around 37°F.'], fgfreezer: ['冻东西和做冰的地方，要 0°F 上下。', 'Where food is frozen and ice is made. It should be around 0°F.']
  };
  L.WORD.push(
    ['fridge', /展示模式/, /\bshop mode\b/i, '展示模式', 'Shop mode', '店里摆着看时用的：灯和屏幕都亮，但不制冷。', 'For the showroom: the light and display work, but nothing cools.', () => small(shut(8, 2, c(14, 28, 5, 'lit'), .44))],
    ['fridge', /门封/, /\b(?:door )?seals?\b/i, '门封', 'Door seal', '门边一圈软的胶条，关上时贴住冰箱。', 'The soft strip around the door that touches the cabinet when it is shut.', () => small(r(8, 4, 28, 38, 3, 'dark') + r(12, 8, 20, 30, 2))],
    ['fridge', /滤水芯|滤芯/, /\bwater filter\b/i, '滤水芯', 'Water filter', '一根装在冰箱里的滤芯，水先经过它。', 'A cartridge in the refrigerator that the water passes first.', () => small(filter(8, 14, 'act', .6))],
    ['fridge', /出风口/, /\bvents?\b/i, '出风口', 'Air vent', '后壁或顶上的小格子，冷气从这里出来。', 'The small grille at the back or top where cold air comes out.', () => small(r(4, 10, 36, 14, 2, 'dark') + p('M12 28v10M22 28v10M32 28v10', 'flow'))],
    ['fridge', /旁通塞/, /\bbypass plug\b/i, '旁通塞', 'Bypass plug', '不装滤芯时塞在那里的小塞子，让水直接过去。', 'A small plug that takes the place of the filter, so that water flows without it.', () => small(r(12, 14, 20, 16, 4, 'act') + r(6, 18, 7, 8, 1, 'dark'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
