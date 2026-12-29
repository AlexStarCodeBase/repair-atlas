// Drawings for dryers: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./dryer-models.js') : root.DryerAtlas;
  if (!X || !X.H || !L || !P || !A || !A.DRY) return;
  const { p, c, r, t, g, arrow, turn, clock, yes, bad, drop, steam, bottle, cloth, wall, plug, phone } = X.H, D = X.D;

  // --- pieces ---
  // The machine from the front, 76 by 90. s = what is seen through the round door.
  const front = (x, y, s = '', z = 1) => g(x, y, r(0, 0, 76, 90, 5) + r(5, 5, 66, 12, 3, 'dark') + c(16, 11, 3.5, 'lit') + r(38, 8, 26, 6, 2, 'glass') + c(38, 53, 27, 'mid') + c(38, 53, 21, 'dark') + s, z);
  const socks = p('M24 62q4-12 12-8t14-2 4 12q-14 9-30-2z', 'act'), full = p('M20 56q6-20 18-16t18 2q4 14-2 22-16 10-32 0-4-4-2-8z', 'act'), heat = p('M28 62q-4-7 0-13t0-13M38 64q-4-7 0-13t0-13M48 62q-4-7 0-13t0-13', 'redl'), cool = p('M26 44h24M26 53h24M26 62h24', 'flow');
  // The back: the round outlet with its duct, and the cord.
  const back = (x, y, s = '', z = 1) => g(x, y, r(0, 0, 76, 90, 5) + r(8, 8, 60, 62, 3, 'mid') + c(38, 78, 9, 'dark') + s, z);
  const screen = (x, y, lint = 0, z = 1) => g(x, y, r(0, 0, 60, 46, 5, 'mid') + r(5, 5, 50, 32, 3) + p('M12 6v30M20 6v30M28 6v30M36 6v30M44 6v30M50 6v30', 'th') + r(18, 39, 24, 9, 3, 'dark') + (lint ? p('M7 8q10-6 20 2t26-2v14q-12 8-24 0t-22 4z', 'act') : ''), z);
  // The hood on the outside wall. air = 0 none, 1 weak, 2 strong.
  const hood = (x, y, air = 0, z = 1) => g(x, y, p('M0 0V84', 'thick') + p('M0 22h22l16 34h-38z', 'mid') + (air > 1 ? p('M38 56L58 40', 'thick') + arrow(26, 52, 62, 66) + arrow(20, 62, 54, 80) : p('M2 56L36 57', 'thick') + (air ? p('M14 64q-3 5 0 10M24 64q-3 5 0 10', 'flow') : '')), z);
  const dial = (x, y, s = '') => r(x, y, 112, 34, 6, 'dark') + c(x + 20, y + 17, 11, 'mid') + p(`M${x + 20} ${y + 17}v-9`, 'w') + r(x + 42, y + 8, 60, 18, 3, 'glass') + s, words = (x, y, s, z = 13) => t(x, y, s, z, 'v');
  const breaker = (x, y, on) => r(x, y, 26, 40, 3, 'mid') + r(x + 7, on ? y + 5 : y + 21, 12, 14, 2, on ? 'act' : 'red'), again = (x, y = 26) => arrow(x - 22, y + 28, x - 5, y + 28) + front(x, y, socks, .6) + yes(x + 40, y + 4);
  const metal = (d, k = 'cable') => p(d, k), flame = (x, y) => p(`M${x} ${y}q-10-12 0-24 1 8 6 10 6 8-6 14z`, 'act');
  const shown = z => (/([A-Za-z]{0,3}\d{0,3}[A-Z]?\d?)/.exec(z.replace(/^(屏幕上是|停过电，屏幕上是|新装的机器，屏幕上只有|只有) ?/, '').trim()) || [0, 'E ?'])[1] || 'E ?', label = z => /Check Vent/.test(z.slice(0, 12)) ? 'Check Vent' : /^(PCB|Humidity|Temperature)/.test(z) ? /^[A-Za-z]+/.exec(z)[0] : /^F 和 E/.test(z) ? 'F1 E1' : /^锁/.test(z) ? '3 s' : shown(z);

  Object.assign(D, {
    drcycle: z => dial(8, 14) + arrow(28, 84, 28, 50) + clock(154, 34, (/(\d) 分钟/.exec(z) || [0, '5'])[1] + ' min') + front(184, 12, heat, .66) + arrow(230, 92, 212, 62),
    drfuel: () => back(8, 6, p('M54 20h24', 'thick') + g(30, 40, c(0, 0, 13, 'dark') + p('M-5-5v6M5-5v6M0 4v5', 'w')), .95) + t(94, 50, '?', 26, 'v') + back(130, 6, p('M54 60H92V96', 'thick') + g(30, 40, c(0, 0, 8, 'dark') + p('M-2.500-3v5M2.500-3v5', 'w')), .95) + arrow(232, 34, 216, 56) + flame(200, 34),
    drbreaker: () => breaker(12, 24, 0) + breaker(42, 24, 0) + arrow(76, 30, 76, 58) + clock(108, 38, '1 min') + breaker(136, 24, 1) + breaker(166, 24, 1) + arrow(200, 58, 200, 30) + yes(222, 40),
    drgas: () => metal('M6 60H76') + c(40, 60, 13, 'mid') + p('M40 60V28', 'thick') + bad(18, 28) + turn(62, 30, 15) + metal('M122 60H196') + c(158, 60, 13, 'mid') + p('M142 60H176', 'thick') + yes(206, 32),
    drflow: () => screen(6, 14, 1, .8) + arrow(30, 62, 30, 92) + screen(66, 26, 0, .8) + arrow(120, 48, 136, 48) + hood(150, 10, 2, 1),
    drfeel: () => front(12, 8, heat) + arrow(136, 80, 100, 64) + p('M140 90q-6-14 6-18l18-4 26 4v18z', 'mid') + clock(204, 34, ''),
    drlint: () => screen(6, 22, 1) + arrow(36, 20, 36, 4) + arrow(72, 46, 88, 46) + p('M104 8h24v10', 'thick') + drop(128, 28) + drop(124, 40, .8) + drop(133, 42, .8) + screen(98, 50, 0, .85) + again(190),
    drload: () => front(10, 8, full) + bad(94, 16) + arrow(96, 54, 114, 54) + front(120, 8, socks) + yes(204, 16),
    drhood: () => hood(50, 10, 2) + arrow(150, 30, 114, 44) + c(168, 26, 9) + p('M152 64q0-26 16-26t16 26z') + t(204, 60, '?', 28, 'v'),
    drduct: () => back(6, 6, '', .8) + metal('M37 69V84Q37 92 52 88T66 66Q74 56 84 62V98') + bad(96, 40) + arrow(108, 54, 122, 54) + back(128, 6, '', .8) + metal('M158 69V88H214V98') + yes(214, 40),
    drsensor: () => c(56, 54, 40, 'mid') + c(56, 54, 32, 'dark') + r(38, 74, 14, 5, 2, 'glass') + r(58, 74, 14, 5, 2, 'glass') + cloth(104, 62) + arrow(104, 76, 78, 77) + drop(150, 30) + yes(198, 50),
    drlevel: () => front(18, 12, '', .92) + r(24, 2, 56, 10, 4, 'glass') + c(52, 7, 3.500, 'ok') + p('M12 97h88', 'thick') + g(150, 40, r(-14, -20, 28, 20, 3) + r(-4, 0, 8, 26, 1, 'mid') + r(-16, 26, 32, 7, 3, 'dark')) + turn(196, 58, 18) + arrow(150, 98, 150, 82),
    drstartbtn: z => dial(10, 16, '') + c(30, 33, 11, 'lit') + p('M30 100V50', 'thick') + arrow(30, 84, 30, 50) + clock(166, 40, (/(\d) 秒/.exec(z) || [0, '3'])[1] + ' s'),
    drtouch: () => dial(10, 34) + cloth(60, 12) + arrow(98, 20, 122, 34) + drop(142, 30, .8) + yes(186, 50),
    drpower: () => wall(12, 22) + plug(74, 36) + arrow(116, 62, 66, 62) + breaker(144, 26, 1) + breaker(176, 26, 1) + arrow(214, 62, 214, 34),
    drtrips: () => breaker(20, 26, 0) + arrow(58, 34, 58, 62) + bad(33, 14) + g(120, 20, c(16, 8, 9) + p('M0 58q0-34 16-34t16 34z') + r(-10, 34, 16, 22, 3, 'dark')) + yes(180, 40),
    drdoor: () => r(14, 8, 60, 88, 5) + p('M74 20L104 34V84L74 80z', 'mid') + arrow(128, 56, 96, 56) + yes(180, 50),
    drlock: z => dial(10, 32, r(64, 44, 18, 12, 3, 'lit') + p('M68 44v-4q0-5 5-5t5 5v4', 'litl')) + p('M73 104V72', 'thick') + arrow(73, 92, 73, 66) + clock(174, 40, '3 s'),
    drlamp: () => front(14, 8, c(38, 42, 6, 'lit') + p('M38 50v8M28 46l-6 5M48 46l6 5', 'litl')) + arrow(138, 50, 100, 60) + yes(170, 50),
    drreset: z => wall(10, 26) + g(70, 34, plug(0, 0)) + arrow(108, 26, 142, 26) + clock(180, 40, (/(\d+) 秒/.exec(z) || [0, '5'])[1] + ' s'),
    drscreen: z => r(30, 20, 180, 60, 6, 'dark') + r(44, 32, 152, 36, 3, 'glass') + words(120 - Math.min(11, label(z).length) * 6, 57, label(z), 20) + arrow(120, 106, 120, 86),
    drspin: () => front(14, 8, cool) + clock(134, 40, '') + bad(182, 40),
    drcool: z => front(14, 8, heat) + clock(140, 40, (/(\d+) 分钟/.exec(z) || [0, '30'])[1] + ' min') + arrow(140, 86, 172, 86) + front(180, 26, socks, .6) + yes(232, 30),
    drfew: () => front(10, 8, p('M30 66q4-6 10-3t6 1-4 6-12-4z', 'act')) + bad(94, 16) + arrow(96, 54, 114, 54) + front(120, 8, full) + yes(204, 16),
    droption: () => dial(16, 30, words(66, 52, 'MORE DRY', 11)) + arrow(88, 104, 88, 70) + arrow(150, 60, 150, 34) + yes(190, 46),
    drtimed: () => dial(16, 30, words(66, 52, 'TIME', 12)) + arrow(36, 104, 36, 70) + clock(176, 44, ''),
    drbeep: () => dial(10, 32) + p('M134 40q8 10 0 20M146 32q14 18 0 36', 'litl') + front(174, 12, full, .8),
    drcoins: () => c(56, 54, 42, 'mid') + c(56, 54, 33, 'dark') + c(28, 36, 5, 'lit') + c(82, 74, 5, 'lit') + p('M40 88l10 6', 'w') + arrow(28, 30, 10, 8) + arrow(90, 78, 120, 92) + yes(180, 50),
    drflat: () => p('M20 30Q60 10 100 30', 'thick') + p('M42 38h36q10 14 0 26t-36 0-0-26z', 'mid') + arrow(108, 50, 128, 50) + p('M140 30Q180 10 220 30', 'thick') + c(180, 48, 20, 'mid') + turn(180, 48, 32) + yes(222, 80),
    drvalve: () => metal('M10 60H90') + c(50, 60, 14, 'mid') + p('M34 34q-6 8 0 16M66 34q6 8 0 16', 'litl') + flame(130, 78) + yes(184, 50),
    drball: () => front(10, 8, p('M26 54a13 13 0 1 0 24 0a13 13 0 1 0-24 0M30 50q10 6 16 0M32 60q8-6 14 0', 'act')) + bad(94, 16) + arrow(96, 54, 114, 54) + front(120, 8, socks) + yes(204, 16),
    drpocket: () => p('M20 20h60l8 70H12z', 'act') + r(34, 40, 30, 28, 3, 'w') + c(92, 30, 6, 'lit') + c(106, 46, 5, 'lit') + arrow(52, 40, 84, 24) + yes(180, 50),
    drtop: () => front(20, 24, socks, .8) + r(34, 6, 26, 18, 3, 'red') + arrow(66, 14, 110, 14) + yes(180, 54),
    drhum: () => front(14, 8, cool) + p('M104 34q8 10 0 20M116 26q14 18 0 36', 'th') + yes(170, 50),
    drworse: () => front(14, 8, p('M24 40l8 8-6 8 10 8M52 40l-8 8 6 8-8 8', 'redl')) + p('M104 34q8 10 0 20M116 26q14 18 0 36', 'redl') + bad(170, 50),
    drempty: () => front(14, 8) + turn(52, 60, 14) + p('M104 34q8 10 0 20', 'litl') + t(150, 62, '?', 28, 'v'),
    drrattle: () => back(16, 6, '', .8) + metal('M46 69V88H96') + p('M104 10V98', 'thick') + bad(130, 40) + arrow(150, 84, 122, 84),
    drbelow: () => screen(20, 6, 0, .9) + arrow(82, 40, 82, 12) + p('M14 60h66v36h-66z', 'dark') + c(36, 86, 4, 'lit') + p('M56 90l12-8', 'w') + p('M150 88q-6-14 6-18l18-4 26 4v18z', 'mid') + arrow(148, 76, 92, 82),
    drleave: () => p('M14 46L56 14L98 46V98H14z', 'b') + r(44, 62, 24, 36, 2, 'dark') + arrow(74, 82, 124, 82) + c(144, 40, 9) + p('M128 78q0-26 16-26t16 26z') + phone(190, 24),
    drstop: () => front(10, 8, p('M30 40q8-8 4 4t8 6-4 10M46 40q-6 8 0 12', 'redl')) + bad(94, 18) + wall(116, 28) + g(174, 38, plug(0, 0)) + arrow(208, 22, 236, 22),
    drnew: z => front(14, 8, heat) + clock(138, 40, (/(\d+) 分钟/.exec(z) || [0, '15'])[1] + ' min') + r(178, 18, 48, 62, 2, 'glass') + p('M202 18v62', 'thick') + arrow(194, 96, 218, 96),
    drroom: () => r(14, 16, 52, 66, 2, 'glass') + p('M40 16v66', 'thick') + arrow(60, 48, 92, 48) + p('M112 34q10-8 20 0t20 0M112 48q10-8 20 0t20 0M112 62q10-8 20 0t20 0', 'flow') + front(174, 14, socks, .7),
    drwash: () => front(8, 12, full + drop(30, 40, .7) + drop(46, 38, .7), .85) + arrow(82, 54, 104, 54) + front(112, 12, socks, .85) + yes(200, 46),
    drrub: () => c(56, 54, 42, 'mid') + c(56, 54, 33, 'dark') + cloth(42, 48) + arrow(64, 40, 88, 28) + bottle(128, 30) + yes(196, 50),
    drwire: () => breaker(30, 26, 1) + arrow(70, 34, 70, 62) + front(100, 10, '', .8) + p('M150 20q6 8 0 16M160 16q8 12 0 24', 'redl') + bad(200, 40),
    drsynth: () => dial(10, 16, words(66, 38, 'LOW', 12)) + turn(30, 33, 20, -1) + p('M150 24h20l8 8 8-8h20l8 20-12 6v38h-48v-38l-12-6z', 'act') + yes(222, 84),
    dranimal: () => hood(34, 8, 0) + p('M56 78q8-10 18-2l8-4-4 8q-10 8-22-2z', 'red') + arrow(80, 80, 112, 92) + arrow(124, 48, 140, 48) + hood(156, 8, 0) + yes(214, 40),
    drblue: () => flame(60, 76) + bad(60, 28) + p('M150 76q-12-14 0-28 2 9 7 12 7 9-7 16z', 'water') + yes(150, 28) + arrow(80, 60, 100, 60),
    drunplug: () => wall(20, 26) + g(80, 36, plug(0, 0)) + arrow(114, 20, 150, 20) + front(166, 8, '', .8),
    drsweep: () => back(6, 4, '', .8) + metal('M37 72V84H74') + arrow(74, 60, 98, 60) + metal('M110 84H168') + p('M112 78q6-6 12 0t12 0v10q-10 6-24 0z', 'act') + arrow(124, 96, 124, 108) + yes(204, 50),
    drouts: () => hood(30, 8, 1) + p('M46 60q10-8 18 2t14-2v10q-14 8-32 0z', 'act') + arrow(70, 72, 104, 90) + arrow(118, 48, 134, 48) + hood(150, 8, 2),
    drmetal: () => p('M14 40q6-10 12 0t12 0 12 0 12 0 12 0', 'thick') + p('M14 60q6 10 12 0t12 0 12 0 12 0 12 0', 'thick') + bad(44, 20) + r(128, 36, 80, 26, 3, 'mid') + p('M148 36v26M168 36v26M188 36v26', 'th') + words(136, 84, '4 in · 10 cm', 12) + yes(168, 20) + arrow(94, 50, 118, 50),
    drlong: () => back(4, 6, '', .7) + metal('M31 60V82H124V30H206') + arrow(60, 100, 204, 100) + hood(208, 4, 0, .5) + t(92, 74, '90°', 13, 'v'),
    droften: () => r(24, 18, 72, 66, 5) + r(24, 18, 72, 14, 5, 'red') + [0, 1, 2].map(i => [0, 1, 2, 3].map(j => c(36 + j * 16, 46 + i * 13, 3, j === 2 && i === 1 ? 'act' : 'mid')).join('')).join('') + arrow(108, 52, 126, 52) + metal('M140 60H200') + p('M206 40v40M214 46v28', 'thick') + yes(170, 28),
    droutdoor: () => p('M10 46L60 10L110 46V98H10z') + front(24, 44, '', .56) + metal('M66 82H124') + arrow(126, 82, 156, 82) + yes(186, 60),
    drtest: () => front(8, 14, heat, .8) + metal('M70 80H112') + hood(120, 6, 2) + yes(212, 26),
    drreplug: () => wall(10, 26) + g(70, 34, plug(0, 0)) + arrow(108, 26, 142, 26) + clock(176, 38, '5 min') + arrow(214, 74, 188, 74),
    drrinse: () => screen(6, 22, 1) + arrow(36, 20, 36, 4) + arrow(72, 46, 88, 46) + p('M104 8h24v10', 'thick') + drop(128, 28) + drop(124, 40, .8) + drop(133, 42, .8) + screen(98, 50, 0, .85) + clock(188, 40, '') + yes(222, 60),
    drcond: () => front(6, 6, r(44, 74, 26, 12, 2, 'act')) + arrow(88, 82, 108, 82) + r(114, 30, 62, 40, 3, 'mid') + p('M122 34v32M130 34v32M138 34v32M146 34v32M154 34v32M162 34v32M170 34v32', 'th') + p('M196 8h20v12', 'thick') + drop(216, 32) + drop(210, 44, .8) + drop(221, 46, .8),
    drfins: () => front(6, 6, r(44, 74, 26, 12, 2, 'act')) + arrow(88, 82, 108, 82) + r(114, 30, 62, 40, 3, 'mid') + p('M122 34v32M130 34v32M138 34v32M146 34v32M154 34v32M162 34v32M170 34v32', 'th') + p('M222 10V40L190 52', 'cable') + p('M176 46l14 0 0 14-14 0z', 'act'),
    drtank: () => front(6, 8, r(5, 5, 30, 12, 2, 'act')) + arrow(56, 4, 92, 4) + g(108, 14, r(0, 0, 54, 26, 4, 'mid') + r(4, 10, 46, 13, 2, 'water')) + arrow(134, 46, 134, 66) + p('M112 74q22-8 44 0v12h-44z', 'water') + metal('M184 90V60Q184 40 200 40T216 60V96') + yes(230, 30),
    drhoseturn: () => metal('M10 40H50L58 60L66 36L74 60H100') + bad(60, 18) + arrow(108, 50, 126, 50) + metal('M134 50H214') + drop(224, 64) + yes(176, 26),
    drair: () => r(8, 12, 100, 86, 2) + front(18, 34, '', .62) + arrow(104, 74, 70, 74) + p('M108 30v44', 'thick') + arrow(112, 40, 140, 40) + g(172, 30, c(0, 34, 8, 'red') + r(-4, -20, 8, 50, 4) + p('M0 30V4', 'redl')) + p('M182 14h8M182 34h8M182 54h8', 'th') + yes(214, 40),
    drmop: () => front(8, 2, '', .8) + p('M6 92q16-8 34-3t34 3q-12 9-34 7t-34-7z', 'water') + cloth(80, 66) + breaker(140, 26, 0) + arrow(176, 34, 176, 64) + bad(208, 46),
    drmove: z => front(10, 8) + arrow(96, 50, 118, 50) + clock(150, 40, (/(\d) 小时/.exec(z) || [0, '1'])[1] + ' h') + arrow(180, 50, 194, 50) + front(196, 26, socks, .5),
    drpillow: () => p('M20 30q40-12 80 0 10 24 0 48-40 12-80 0-10-24 0-48z', 'act') + p('M116 60q-6-8 0-16t0-16M130 60q-6-8 0-16t0-16', 'th') + yes(180, 50),
    drnovent: () => back(8, 6, '') + metal('M46 84H92') + yes(100, 20) + p('M118 10v88', 'th') + g(140, 6, r(0, 0, 76, 90, 5) + r(8, 8, 60, 62, 3, 'mid')) + bad(226, 20),
    drheatpump: () => front(14, 8, socks) + r(112, 14, 60, 22, 4, 'mid') + p('M118 24q8-6 16 0t16 0 16 0v8h-48z', 'water') + p('M96 84q30 8 40-8', 'thick') + drop(142, 90) + clock(204, 44, ''),
    drtower: () => r(40, 2, 56, 50, 4) + c(68, 30, 15, 'dark') + r(40, 54, 56, 50, 4) + c(68, 82, 15, 'dark') + breaker(130, 34, 1) + metal('M176 50H224'),
    drrecall: () => r(30, 8, 70, 90, 4) + p('M42 24h46M42 36h46M42 48h30', 'th') + r(42, 60, 46, 24, 3, 'lit') + words(48, 77, '2023', 14) + arrow(112, 54, 134, 54) + phone(150, 24) + yes(208, 50),
    drplate: () => r(14, 8, 64, 88, 5) + p('M78 20L108 34V84L78 80z', 'mid') + r(52, 40, 22, 14, 2, 'lit') + arrow(140, 47, 82, 47) + r(150, 28, 76, 40, 4, 'mid') + words(158, 53, 'DLE…', 15),
    drcall: () => front(10, 8, cool) + r(112, 18, 88, 72, 5) + yes(126, 34) + yes(126, 54) + yes(126, 74) + p('M142 34h48M142 54h48M142 74h34', 'th') + p('M206 100L234 72', 'thick')
  });

  // --- a drawing for every answer of the questions (pairs.js) ---
  const N = { drWarm: () => front(82, 8, heat) + yes(182, 30), drDamp: () => front(82, 8, full + drop(30, 44, .8) + drop(48, 42, .8)) + bad(182, 30), drCold: () => front(82, 8, cool) + bad(182, 30), drElec: () => c(120, 54, 32, 'dark') + p('M106 38v18M134 38v18M120 64v12', 'w'), drGasIn: () => metal('M30 70H110') + c(120, 70, 13, 'mid') + p('M106 70H134', 'thick') + flame(176, 70),
    drFeelWarm: () => front(82, 8, heat), drFeelCold: () => front(82, 8, cool), drStrong: () => hood(80, 8, 2), drWeak: () => hood(80, 8, 1) + bad(160, 40), drNoHood: () => hood(80, 8, 0) + t(140, 62, '?', 30, 'v') };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['drheat/drcycle'] = { warm: 'drWarm', damp: 'drDamp', cold: 'drCold' }; P.ONE['drheat/drfuel'] = { elec: 'drElec', gas: 'drGasIn' }; P.ONE['drslow/drfeel'] = { warm: 'drFeelWarm', cold: 'drFeelCold' }; P.ONE['drslow/drhood'] = { strong: 'drStrong', weak: 'drWeak', unsure: 'drNoHood' };

  const STILL = /^(还是|还在|还不|清完还是|味道还在|风还是|别的代码|又出现)[^，。]*[：，]?.*联系/;
  const NOV = { drheat: [[/^关机，拔/, 'drreplug'], [/^(取出门口|拿出毛絮滤网，打开)/, 'drrinse']], drslow: [[/^(取出门口|拿出毛絮滤网，打开)/, 'drrinse'], [/^冷凝款/, 'drcond'], [/散热片/, 'drfins'], [/^看水排/, 'drtank'], [/进风口/, 'drair']], drstart: [[/放着 \d 小时/, 'drmove'], [/^Finish in|^先选好/, 'drtimed']],
    drshort: [[/^水盒/, 'drtank'], [/^看滤网/, 'drrinse'], [/^还有一点|^放得太少|^Wrinkle/, 'drtimed']], drsmell: [[/深度保养/, 'drcond'], [/洗衣液/, 'drwash'], [/枕头/, 'drpillow']] };
  const BY = {
    drwater: [[/^先擦干/, 'drmop'], [/排水管/, 'drhoseturn'], [/^冷凝款/, 'drcond'], [/平不平/, 'drlevel'], [/门开一下/, 'drdoor'], [/./, 'drtank']],
    drcare: [[/^每烘一篮/, 'drlint'], [/^(取出门口|拿出毛絮滤网，打开)/, 'drrinse'], [/^冷凝款/, 'drcond'], [/散热片/, 'drfins'], [/感应条/, 'drsensor'], [/./, 'drair']],
    drheat: [[/^用电的/, 'drbreaker'], [/^用燃气的/, 'drgas'], [/^清干净/, 'drflow'], [/用电加热|用电还是/, 'drfuel'], [/./, 'drcycle']],
    drslow: [[/^取出毛絮/, 'drlint'], [/到屋外/, 'drhood'], [/^拔掉插头，看机器后面/, 'drduct'], [/感应条(?!，它)/, 'drsensor'], [/水平尺/, 'drlevel'], [/滚筒装|只烘一桶|别塞满/, 'drload'], [/./, 'drfeel']],
    drstart: [[/^看插头/, 'drpower'], [/又跳/, 'drtrips'], [/^按住 Start/, 'drstartbtn'], [/^把手和面板/, 'drtouch'], [/筒里的灯/, 'drlamp'], [/童锁|锁住|Controls Locked/, 'drlock'], [/^不亮/, 'drpower'], [/合上，按 Power|把断路器合上/, 'drbreaker'], [/^停过电/, 'drreset'], [/^屏幕上是 (dE|dC)/, 'drdoor'], [/^(屏幕上是|新装的)/, 'drscreen'], [/筒却不转/, 'drspin'], [/太热/, 'drcool'], [/旋钮停在/, 'drtimed'], [/延长线/, 'drunplug'], [/./, 'drdoor']],
    drshort: [[/^屏幕上是/, 'drscreen'], [/水平尺/, 'drlevel'], [/^还是早停/, 'drflow'], [/感应条.*擦|擦.*感应条/, 'drsensor'], [/^Damp Alert/, 'drbeep'], [/太热|热得自己/, 'drcool'], [/^(把|干度)/, 'droption'], [/No Heat/, 'drtimed'], [/./, 'drfew']],
    drnoise: [[/尖叫，|别再用|皮带/, 'drworse'], [/阀|用燃气的/, 'drvalve'], [/滚轮压扁|滚轮/, 'drflat'], [/^空筒/, 'drempty'], [/拧成一团|抖散，再|尖叫声/, 'drball'], [/后面咔啦/, 'drrattle'], [/滤网下面/, 'drbelow'], [/机器顶上/, 'drtop'], [/平不平/, 'drlevel'], [/^咔啦响：衣袋|里外翻/, 'drpocket'], [/硬币/, 'drcoins'], [/./, 'drhum']],
    drsmell: [[/^闻到燃气/, 'drleave'], [/^有烧焦味/, 'drstop'], [/电线的味道/, 'drwire'], [/涂的那层|空筒开着/, 'drnew'], [/人造丝/, 'drsynth'], [/死老鼠/, 'dranimal'], [/火苗/, 'drblue'], [/^屏幕上是/, 'drscreen'], [/外面发烫/, 'drflow'], [/擦滚筒/, 'drrub'], [/^发霉/, 'drwash'], [/./, 'drroom']],
    drcode: [[/在上面选/, 'drplate'], [/^没有你的型号/, 'drrecall'], [/^说到/, 'drflow'], [/^关掉它|^别的字母/, 'drbreaker'], [/./, 'drscreen']],
    drvent: [[/^拔掉插头/, 'drunplug'], [/^拆下机器/, 'drsweep'], [/^到屋外/, 'drouts'], [/^管子要用/, 'drmetal'], [/^每/, 'droften'], [/^必须/, 'droutdoor'], [/^都接好|^它能自己测/, 'drtest'], [/./, 'drlong']],
    drother: [[/^看机器后面/, 'drnovent'], [/^没有这根/, 'drheatpump'], [/一座塔/, 'drtower'], [/2023/, 'drrecall'], [/./, 'drplate']]
  };
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'dryer' ? STILL.test(zh) ? 'drcall' : ([...(NOV[id] || []), ...(BY[id] || [])].find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  const pan = s => r(12, 30, 100, 36, 5, 'dark') + r(22, 38, 80, 20, 3, 'glass') + s, ring = k => p('M100 34q8 14 0 28M108 28q12 20 0 40', k);
  L.LOOKS.dryer = {
    drheat: [front(18, 6, cool) + bad(104, 18), front(18, 6, heat) + yes(104, 18), '空筒跑几分钟，开门里面是热的', 'After a few minutes the empty drum feels warm'],
    drslow: [front(18, 6, full + drop(30, 44, .8) + drop(48, 42, .8)) + bad(104, 18), front(18, 6, socks) + yes(104, 18), '一个程序走完，衣服就干了', 'One cycle dries the load'],
    drstart: [r(12, 30, 100, 36, 5, 'dark') + bad(112, 24), r(12, 30, 100, 36, 5, 'dark') + r(24, 38, 60, 20, 3, 'lit') + yes(112, 24), '按住 Start，滚筒就转起来', 'Hold Start and the drum turns'],
    drshort: [front(18, 6, full + drop(38, 40, .8)) + clock(104, 60, '', 11) + bad(104, 18), front(18, 6, socks) + clock(104, 60, '', 11) + yes(104, 18), '它自己停的时候，衣服是干的', 'When it stops by itself, the clothes are dry'],
    drnoise: [front(14, 6, socks) + ring('redl'), front(14, 6, socks) + p('M100 40q4 8 0 16', 'go'), '只有平常的转动声和风声', 'Only the usual sound of turning and air'],
    drsmell: [front(18, 6, socks) + p('M100 60q-6-8 0-16t0-16M110 60q-6-8 0-16t0-16', 'redl'), front(18, 6, socks) + yes(104, 18), '只有干净衣服的味道', 'Only the smell of clean clothes'],
    drcode: [pan(t(40, 54, 'd90', 16, 'v')) + bad(112, 24), pan(t(40, 54, '0:41', 16, 'v')) + yes(112, 24), '屏幕上只有剩下的时间', 'The display shows only the time that is left'],
    drvent: [hood(40, 8, 1) + bad(100, 18), hood(40, 8, 2) + yes(108, 18), '机器转着，屋外的盖板被风吹开', 'With the dryer running, air pushes the outside flap open'],
    drwater: [front(18, 2, '', .9) + p('M14 92q16-8 34-3t34 3q-12 9-34 7t-34-7z', 'water') + bad(104, 18), front(18, 2, '', .9) + yes(104, 18), '地上是干的，它能一直烘到完', 'The floor is dry and it runs to the end'],
    drcare: [screen(26, 24, 1) + bad(104, 18), screen(26, 24, 0) + yes(104, 18), '滤网是干净的，看得见网眼', 'The filter is clean and you can see through the mesh'],
    drother: [front(10, 6, '', .9) + t(90, 60, '?', 26, 'v'), back(10, 6, '', .9) + metal('M44 80H112') + yes(104, 24), '后面有粗管子通到屋外，才照这里做', 'The steps fit only a dryer with a wide duct to the outside']
  };
  L.PART.dryer = {
    lintscreen: ['挡住毛絮的网，在门口下沿或机器顶上。每烘一篮都要清。', 'The screen that catches lint, at the door opening or on top. Clean it after every load.'], ventduct: ['机器后面那根粗管子，把湿热的风送到屋外。', 'The wide duct behind the dryer that takes the warm, moist air outside.'], venthood: ['外墙上的出风口，有一块会自己开关的盖板。', 'The outlet on the outside wall, with a flap that opens and shuts by itself.'],
    drydrum: ['衣服在里面翻的大圆筒。', 'The big round drum the clothes tumble in.'], drybars: ['滚筒里或滤网旁的两条金属，衣服碰到它，它就知道干没干。', 'Two metal strips in the drum or near the lint screen. They feel how damp the clothes are.'], drypanel: ['选程序、开始、锁按键都在这里。错误代码也显示在这里。', 'You choose and start cycles and lock the buttons here. Error codes show here too.'],
    drydoor: ['门没扣紧，它就不转。型号写在门框里面。', 'It does not turn unless the door is latched. The model number is inside the opening.'], drypower: ['插头和配电箱里的断路器。用电加热的有两个。', 'The plug and the breakers in the home panel. An electric dryer has two.'], gascock: ['用燃气的才有。手柄和管子平行，就是开着。', 'Only a gas dryer has it. It is open when the handle is parallel to the pipe.'], dryfeet: ['四只能转高转低的脚，用来放平。', 'Four legs that turn up or down to level it.'],
    drycond: ['没有排气管的才有。湿气在这里变成水。前面还有一片滤网，毛絮会积在上面。', 'Only in a dryer without a vent. The moisture turns to water here. Lint collects on it and on the filter in front.'], dryhose: ['没有排气管的才有。水流进水盒，要自己倒，或从后面的细管排走。', 'Only in a dryer without a vent. The water goes into a container you empty, or down a thin hose at the back.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['dryer', /冷凝器/, /\bcondenser\b/i, '冷凝器', 'Condenser', '一块带很多薄片的金属，湿气碰到它变成水。', 'A block of thin metal fins where the moisture turns to water.', () => small(r(4, 8, 36, 28, 3, 'mid') + p('M10 10v24M16 10v24M22 10v24M28 10v24M34 10v24', 'th'))],
    ['dryer', /断路器/, /\bbreakers?\b/i, '断路器', 'Circuit breaker', '配电箱里的开关。用电的烘干机占两个，常常连在一起。', 'A switch in the home panel. An electric dryer uses two, often joined together.', () => small(r(8, 6, 14, 32, 3) + r(26, 6, 14, 32, 3) + r(11, 10, 8, 12, 2, 'dark') + r(29, 10, 8, 12, 2, 'dark'))],
    ['dryer', /感应条/, /\bsensor\b/i, '湿度感应条', 'Moisture sensor', '两条露在外面的金属，衣服碰到时量出还有多湿。', 'Two bare metal strips that measure how damp the clothes are when they touch.', () => small(c(22, 22, 19, 'mid') + r(10, 26, 10, 4, 1, 'glass') + r(24, 26, 10, 4, 1, 'glass'))],
    ['dryer', /排气口/, /\bhood\b/i, '屋外的排气口', 'Vent hood', '外墙上的小罩子，烘干机的风从这里出去。', 'The small cover on the outside wall where the air of the dryer leaves.', () => small(hood(4, 2, 0, .5))],
    ['dryer', /EcoBoost|Eco Dry|Energy Saver/, /\b(?:EcoBoost|Eco Dry|Energy Saver)\b/i, '节能选项', 'Eco option', '用低一些的温度烘，省电，但时间更长。', 'It dries at a lower heat. That saves power but takes longer.', () => small(p('M10 34q0-26 28-26 0 28-28 26zM10 38q4-12 16-20', 'act'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
