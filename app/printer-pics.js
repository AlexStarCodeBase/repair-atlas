// Drawings for 3D printers: the repair steps, what each problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a maker's page.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./printer-models.js') : root.PrinterAtlas;
  if (!X || !X.H || !L || !P || !A || !A.PRINT) return;
  const { p, c, r, t, g, arrow, turn, yes, bad, clock, drop, steam, cloth, bottle } = X.H, D = X.D;

  // --- pieces --- x, y of a nozzle is its tip.
  const noz = (x, y, k = 'oil') => r(x - 11, y - 27, 22, 17, 3, 'mid') + p(`M${x - 9} ${y - 10}h18l-6 10h-6z`, k), head = (x, y, k) => r(x - 21, y - 56, 42, 32, 6) + c(x, y - 40, 9, 'mid') + c(x, y - 40, 2, 'dark') + noz(x, y, k);
  const plate = (x, y, w) => r(x, y, w, 6, 2, 'dark'), spool = (x, y, q = 24, k = 'act') => c(x, y, q, k) + c(x, y, q * .62) + c(x, y, q * .24, 'dark') + p(`M${x} ${y - q * .62}v${q * .38}M${x} ${y + q * .24}v${q * .38}M${x - q * .62} ${y}h${q * .38}M${x + q * .24} ${y}h${q * .38}`, 'th');
  // A print, seen from the side, with its layers.
  const print = (x, y, w, h, k = 'act') => r(x, y, w, h, 2, k) + Array.from({ length: Math.max(0, Math.floor(h / 7) - (h % 7 ? 0 : 1)) }, (_, i) => p(`M${x + 1} ${y + 7 * (i + 1)}h${w - 2}`, 'w')).join('');
  const line = (x, y1, y2) => p(`M${x} ${y1}V${y2}`, 'plas'), screen = (x, y, s, k = 'glass', w = 74) => r(x, y, w, 46, 6, 'dark') + r(x + 6, y + 6, w - 12, 34, 3, k) + (s ? t(x + w / 2, y + 30, s, 17) : ''), finger = (x, y) => p(`M${x} ${y + 36}V${y}q0-6 5-6t5 6v14l14 4q6 2 4 9l-3 9z`);
  const glove = (x, y) => p(`M${x} ${y + 34}V${y + 12}q0-6 6-6t6 6v-8q0-6 6-6t6 6v26q0 12-12 12z`, 'lit') + r(x - 2, y + 34, 28, 9, 2, 'mid'), tweezers = (x, y, q = 0) => g(x, y, p('M0 0L30-12M0 0L32 4', 'thick'), 1, q), hot = (x, y) => p(`M${x} ${y}q5 5 0 10t0 10M${x + 9} ${y}q5 5 0 10t0 10`, 'redl');
  const plug = (x, y) => r(x, y, 26, 18, 5, 'dark') + p(`M${x + 26} ${y + 5}h9M${x + 26} ${y + 13}h9`) + p(`M${x} ${y + 9}h-16`, 'thick'), wall = (x, y) => r(x, y, 34, 40, 4) + p(`M${x + 12} ${y + 12}v7M${x + 22} ${y + 12}v7`, 'thick') + c(x + 17, y + 28, 3, 'dark'), wifi = (x, y) => p(`M${x - 30} ${y - 34}q30-26 60 0M${x - 20} ${y - 22}q20-17 40 0M${x - 10} ${y - 10}q10-8 20 0`, 'go') + c(x, y, 4, 'ok');
  // The two kinds of printer, small, seen from the front.
  const open = (x, y) => r(x, y + 62, 70, 14, 4, 'dark') + r(x + 6, y + 4, 8, 60, 2) + r(x + 6, y + 22, 58, 8, 3) + r(x + 32, y + 14, 20, 24, 4, 'mid') + p(`M${x + 38} ${y + 38}h8l-3 6h-2z`, 'oil') + plate(x + 18, y + 54, 46), box = (x, y, m = '') => r(x, y, 66, 78, 5) + r(x + 7, y + 10, 52, 54, 3, 'glass') + m;
  const printer = m => m && m.shape === 'box' ? (x, y) => box(x, y, r(x + 24, y + 16, 18, 16, 3, 'mid') + plate(x + 14, y + 50, 38)) : open, switchAt = (x, y, on) => r(x, y, 40, 58, 6, 'dark') + r(x + 9, y + 9, 22, 40, 3) + r(x + 9, y + (on ? 9 : 29), 22, 20, 3, on ? 'lit' : 'mid') + t(x + 20, y + 24, 'I', 13) + t(x + 20, y + 45, 'O', 13);
  const degrees = (s, i = 0) => (s.match(/\d+(?:[–-]\d+)?°C/g) || [])[i] || '', minutes = s => { const m = /(\d+(?:[–-]\d+)?) ?(分钟|小时)/.exec(s); return m ? m[1] + (m[2] === '小时' ? ' h' : ' min') : ''; }, curl = (x, y, w) => p(`M${x} ${y}q${w * .12} 14 ${w * .3} 14h${w * .4}q${w * .18} 0 ${w * .3}-14v12q-${w * .1} 12-${w * .28} 12h-${w * .44}q-${w * .18} 0-${w * .28}-12z`, 'act');

  Object.assign(D, {
    fdfirst: () => plate(10, 84, 62) + print(20, 77, 42, 7) + head(41, 76) + yes(64, 14) + plate(88, 84, 62) + g(120, 74, r(-22, 0, 44, 7, 2, 'act'), 1, -14) + head(120, 60) + bad(144, 14) + plate(166, 84, 62) + p('M172 82q6-8 12 0t12 0 12 0 14 0', 'plas') + noz(197, 76) + bad(222, 40),
    fdsquish: () => noz(60, 84) + plate(22, 84, 78) + p('M34 82h52', 'plas') + p('M28 90l10 8M44 90l10 8M60 90l10 8', 'redl') + bad(100, 26) + noz(176, 74) + plate(138, 84, 78) + p('M148 79h28', 'plas') + arrow(206, 70, 206, 82) + arrow(206, 96, 206, 88) + yes(216, 26),
    fdstop: () => screen(26, 24, '') + r(55, 39, 16, 16, 2, 'red') + finger(62, 52) + arrow(116, 50, 140, 50) + noz(182, 50) + plate(148, 88, 68) + arrow(206, 74, 206, 40),
    fdprofile: () => spool(56, 50, 32) + r(40, 74, 32, 16, 2) + t(56, 87, 'PLA', 12, 'v') + t(112, 58, '=', 28) + screen(136, 26, 'PLA', 'glass', 80) + yes(222, 24),
    fdplate: () => p('M20 72l20-34h64l-14 34z', 'dark') + [[44, 48], [60, 56], [78, 46], [70, 64], [50, 64], [88, 58]].map(a => c(a[0], a[1], 1.500, 'lit')).join('') + t(112, 88, 'PEI', 13, 'v') + t(122, 58, '=', 26) + r(138, 20, 86, 60, 6, 'dark') + r(144, 26, 74, 48, 3, 'glass') + p('M154 62l12-22h42l-8 22z', 'dark') + yes(222, 88),
    fdwash: s => p('M24 74l26-44h84l-20 44z', 'dark') + arrow(18, 40, 18, 12) + g(66, 44, r(0, 0, 34, 16, 4, 'lit')) + c(62, 40, 5) + c(104, 44, 6) + c(110, 58, 4) + c(56, 58, 4) + p('M170 12v14M170 12h26v10M160 26h20', 'thick') + p('M164 32v26M170 32v34M176 32v26', 'flow') + (bottle ? g(190, 40, bottle(0, 0), .8) : '') + p('M40 88q30-8 62 0', 'flow'),
    fdfilm: () => p('M16 70l18-32h62l-14 32z', 'dark') + p('M30 62q22-10 48-4l-4 9H28z', 'water') + yes(104, 26) + p('M136 70l18-32h62l-14 32z', 'dark') + drop(162, 52, .7) + drop(182, 48, .7) + drop(194, 60, .7) + drop(172, 62, .7) + bad(224, 26),
    fdacetone: () => p('M62 8h16v12q14 6 14 20v58H48V40q0-14 14-20z', 'red') + t(70, 74, 'C₃H₆O', 12, 'inv') + c(168, 52, 34, 'ban') + p('M142 66l14-26h40l-10 26z', 'dark') + p('M144 28L192 76', 'banl'),
    fdlevel: () => plate(20, 82, 110) + noz(48, 78) + [[30, 88], [66, 88], [102, 88]].map(a => p(`M${a[0]} ${a[1]}v8`, 'go')).join('') + arrow(70, 58, 104, 58) + p('M104 76v-8', 'th') + screen(148, 26, '') + p('M162 50l10 10 22-24', 'go'),
    fdbrim: () => plate(12, 84, 88) + print(44, 40, 24, 42) + arrow(108, 60, 132, 60) + plate(140, 84, 88) + r(152, 79, 64, 5, 1, 'lit') + print(172, 40, 24, 39) + yes(218, 40),
    fdglue: () => p('M20 80l26-44h84l-20 44z', 'dark') + p('M54 60q16-12 30 0t30-4', 'w3') + g(120, 26, r(-12, 0, 24, 40, 3, 'lit') + r(-9, -10, 18, 10, 2), 1, 24) + arrow(166, 74, 206, 74) + arrow(206, 58, 166, 58),
    fdnozzle: () => noz(60, 62) + p('M50 60q-6 10 6 12t10-8', 'plas') + hot(78, 32) + g(92, 58, cloth ? cloth(0, 0) : '') + arrow(140, 50, 160, 50) + noz(190, 62, 'lit') + yes(218, 30),
    fdlatch: () => r(26, 10, 56, 28, 6) + noz(54, 74) + p('M36 44h36', 'redl') + p('M78 40q12 4 6 16', 'thick') + bad(98, 26) + arrow(112, 50, 136, 50) + r(148, 14, 56, 30, 6) + noz(176, 71) + p('M200 42q4 8-10 10', 'thick') + yes(218, 26),
    fdair: () => plate(24, 86, 84) + print(38, 66, 56, 20) + noz(66, 42) + p('M66 48v12', 'th') + bad(104, 30) + plate(136, 86, 84) + print(150, 66, 56, 20) + noz(178, 62) + p('M178 0v34', 'plas') + yes(218, 30),
    fdspool: () => spool(50, 48, 32) + p('M78 34q16-8 10 10t14 2-2 16 22-4', 'plas') + bad(122, 24) + p('M140 88V54q0-10 12-10l16 10V22', 'tube') + bad(190, 34) + p('M200 88q0-50 22-64', 'tube') + yes(222, 80),
    fdlid: () => r(30, 40, 84, 58, 5) + r(40, 50, 64, 38, 3, 'glass') + g(30, 36, r(0, -8, 84, 7, 2, 'mid'), 1, -14) + arrow(126, 40, 126, 6) + r(150, 20, 50, 74, 5) + g(200, 20, p('M0 4l26 10v54L0 66z', 'glass')) + arrow(176, 56, 214, 56),
    fdpurge: s => head(54, 62) + line(54, 0, 6) + p('M54 64v18q0 8 8 8t6-8-10-4', 'plas') + arrow(84, 24, 84, 60) + screen(112, 26, degrees(s) || '250°C', 'glass', 92) + hot(214, 32),
    fdneedle: () => noz(70, 48) + p('M70 100V34', 'needle') + r(62, 86, 16, 12, 3, 'dark') + arrow(94, 86, 94, 56) + hot(44, 24) + glove(116, 40) + noz(188, 48) + g(188, 50, p('M0 0L18 40', 'needle')) + p('M170 84h36', 'banl') + bad(218, 26),
    fdcold: s => { const a = degrees(s) || '220°C', b = degrees(s, 1) || '100°C'; return noz(24, 70) + arrow(24, 4, 24, 36) + t(62, 64, a, 14, 'v') + arrow(92, 58, 108, 58) + noz(124, 70, 'mid') + t(162, 64, b, 14, 'v') + arrow(188, 58, 202, 58) + p('M216 8v54', 'plas') + p('M211 62h10l-3 12h-4z', 'dark') + arrow(230, 62, 230, 14); },
    fdstring: () => plate(16, 86, 86) + print(24, 40, 20, 45) + print(74, 40, 20, 45) + p('M44 48q14 6 30 0M44 58q16 8 30-1M44 70q12 5 30 0M44 78q18-6 30 1', 'th') + bad(108, 26) + plate(136, 86, 86) + print(144, 40, 20, 45) + print(194, 40, 20, 45) + yes(180, 26),
    fddry: s => r(24, 18, 88, 70, 8) + r(32, 26, 72, 46, 4, 'glass') + spool(68, 50, 20) + steam(58, 14) + clock(150, 48, minutes(s) || '8 h', 26) + t(206, 56, '50°C', 15, 'v'),
    fdoven: s => r(18, 14, 108, 78, 6) + r(28, 34, 88, 46, 4, 'glass') + spool(72, 57, 18) + c(36, 24, 4, 'dark') + c(52, 24, 4, 'dark') + p('M96 24l6-5 6 5-6 5z') + t(170, 44, degrees(s) || '50°C', 20, 'v') + t(170, 74, minutes(s) || '8 h', 20, 'v'),
    fdmicro: () => r(16, 24, 104, 62, 5) + r(24, 32, 64, 46, 3, 'glass') + spool(56, 55, 16) + p('M100 38h10M100 48h10M100 58h10', 'thick') + c(178, 52, 34, 'ban') + p('M160 36q8 8 0 16t0 16M176 36q8 8 0 16t0 16', 'flow') + p('M154 28L202 76', 'banl'),
    fdbedoff: () => D.fdmicro().slice(0, 0) + open(28, 14) + spool(120, 44, 26) + arrow(94, 60, 82, 60) + c(190, 50, 30, 'ban') + r(168, 52, 44, 6, 2, 'dark') + spool(190, 42, 12) + p('M169 29L211 71', 'banl'),
    fdturn: () => plate(24, 74, 92) + r(40, 54, 60, 20, 4, 'act') + r(48, 58, 44, 12, 2) + turn(70, 44, 22) + clock(160, 48, '6 h', 26),
    fdseal: () => p('M40 14h84v78H40z', 'glass') + r(40, 12, 84, 8, 2, 'act') + spool(82, 50, 22) + r(94, 74, 24, 14, 2) + p('M99 80h14', 'th') + yes(150, 50),
    fdcooler: () => noz(60, 74) + hot(40, 14) + r(100, 12, 16, 62, 8) + c(108, 80, 12, 'red') + r(104, 40, 8, 40, 0, 'red') + arrow(136, 26, 136, 66) + noz(186, 74) + yes(216, 30),
    fdhotter: () => noz(60, 74) + r(100, 12, 16, 62, 8) + c(108, 80, 12, 'red') + r(104, 24, 8, 56, 0, 'red') + arrow(136, 66, 136, 26) + noz(186, 66) + line(186, 68, 92) + hot(204, 30),
    fdwalls: () => r(20, 30, 32, 40, 3, 'act') + r(84, 30, 32, 40, 3, 'act') + p('M36 50h64', 'redl') + bad(68, 24) + r(140, 30, 32, 40, 3, 'act') + r(186, 30, 32, 40, 3, 'act') + p('M156 74v10h46v-10', 'go') + yes(180, 16),
    fdblob: () => r(46, 6, 44, 30, 6) + p('M36 36q-12 20 4 32t30 4 34-2-4-32q-10-8-30-8t-34 6z', 'act') + p('M46 50q12-8 22 0t20 0M44 62q14 8 28 0', 'w') + bad(122, 22) + plate(144, 88, 82) + p('M154 86q-6-22 14-20t8-14 18 4 14 6 6 22z', 'act') + p('M160 78q10-14 20-4t22-6M164 70q14 10 30 2', 'w'),
    fdsoft: s => (/前盖/.test(s) ? arrow(10, 26, 10, 4) : '') + r(28, 4, 44, 26, 6) + p('M22 30q-10 18 4 30t28 2 28-2-4-28q-8-8-26-8t-30 6z', 'act') + hot(92, 16) + hot(92, 46) + t(146, 44, degrees(s) || '250°C', 22, 'v') + glove(190, 40) + (minutes(s) ? t(146, 76, minutes(s), 18, 'v') : ''),
    fdpick: () => r(44, 4, 44, 26, 6) + noz(66, 72) + p('M54 52q-14 4-14 16t18 8 10-10', 'act') + p('M78 30v20M84 30v20', 'warnl') + tweezers(34, 74, 150) + arrow(26, 84, 6, 96) + c(164, 48, 32, 'ban') + p('M152 28v40M164 28v40', 'warnl') + finger(172, 40) + p('M142 70L186 26', 'banl'),
    fdswitch: (s, m) => { const off = /关机|关掉|拔掉/.test(s); return switchAt(36, 20, !off) + (off ? arrow(92, 34, 92, 62) + plug(140, 30) + arrow(190, 70, 140, 70) + wall(196, 20) : finger(66, 40) + p('M104 48h20', 'th') + printer(m)(136, 12) + t(222, 40, '?', 24, 'v')); },
    fdunplug: () => plug(50, 40) + arrow(100, 78, 44, 78) + wall(112, 28) + c(190, 50, 28, 'ban') + r(172, 40, 36, 22, 3, 'dark') + p('M180 51h20', 'warnl') + p('M170 70L210 30', 'banl'),
    fdshift: () => plate(16, 86, 84) + print(30, 58, 40, 28) + print(44, 30, 40, 28) + p('M30 58h54', 'redl') + bad(108, 26) + plate(138, 86, 84) + print(160, 30, 40, 56) + yes(218, 26),
    fdpath: (s, m) => printer(m)(30, 12) + p('M112 84h14l-4-6h8M112 70l10 4', 'plas') + tweezers(126, 74, -20) + arrow(170, 62, 206, 40) + plug(176, 74),
    fdslide: () => r(16, 40, 130, 6, 2, 'mid') + r(56, 22, 44, 44, 6) + arrow(50, 78, 20, 78) + arrow(106, 78, 136, 78) + p('M78 66v8', 'th') + finger(74, 60) + t(192, 60, '?', 34, 'v'),
    fdcutter: () => r(60, 12, 50, 60, 6) + noz(85, 98) + p('M60 34h-20v18h20', 'thick') + arrow(14, 43, 34, 43) + p('M150 80q20-30 40-24', 'thick') + c(150, 82, 5, 'dark') + p('M196 40q12 8 6 22', 'go') + p('M160 40q8-14 22-14', 'go'),
    fdspeed: () => p('M24 80a44 44 0 0 1 88 0z') + p('M68 78L52 46', 'needle') + c(68, 78, 5, 'dark') + p('M34 60l6 4M68 38v8M102 60l-6 4', 'th') + t(150, 60, '100%', 20, 'v') + yes(204, 52),
    fddraft: s => /关上/.test(s) ? box(40, 12) + p('M96 12v78', 'thick') + p('M10 34h18M6 50h22M10 66h18', 'flow') + yes(128, 50) + t(178, 58, 'ABS', 18, 'v') : r(14, 16, 74, 22, 5, 'mid') + p('M22 44q10 10 24 14M40 44q12 12 30 16M58 44q12 10 30 12', 'flow') + bad(98, 26) + arrow(116, 56, 140, 56) + open(152, 14),
    fdmaterial: () => plate(18, 86, 88) + curl(24, 60, 76) + t(62, 48, 'ABS', 16, 'v') + bad(108, 26) + plate(136, 86, 88) + print(144, 66, 72, 20) + t(180, 50, 'PLA', 16, 'v') + yes(222, 26),
    fdcurl: () => noz(62, 40) + p('M62 42v50', 'plas') + yes(96, 26) + noz(168, 40) + p('M168 42q0 14 14 12t14-14-14-8', 'plas') + bad(212, 74),
    fdhome: () => noz(64, 46) + plate(26, 50, 78) + arrow(40, 92, 40, 64) + arrow(88, 92, 88, 64) + p('M52 30l-10-8M76 30l10-8', 'redl') + bad(112, 26) + noz(176, 46) + plate(138, 78, 78) + arrow(200, 74, 200, 56) + yes(222, 26),
    fdcooldown: s => noz(48, 74) + hot(20, 26) + r(82, 10, 16, 64, 8) + c(90, 80, 12, 'red') + r(86, 50, 8, 28, 0, 'red') + p('M78 44h24', 'go') + t(134, 50, degrees(s) || '140°C', 16, 'v') + clock(196, 50, '', 26),
    fdclear: () => plate(16, 80, 92) + print(34, 62, 22, 18) + c(74, 76, 3, 'act') + c(84, 77, 2, 'act') + arrow(44, 54, 44, 22) + arrow(118, 50, 140, 50) + plate(146, 80, 80) + p('M150 90h72', 'th') + yes(186, 44),
    fdtable: (s, m) => printer(m)(30, 4) + p('M12 84h110M24 84v16M110 84v16', 'thick') + yes(134, 44) + r(158, 14, 40, 30, 6) + p('M178 14q0-14 30-12', 'tube') + p('M206 44q16 10 4 26', 'th') + noz(178, 72),
    fdtemps: () => r(24, 14, 126, 70, 8, 'dark') + r(32, 22, 110, 54, 4, 'glass') + g(50, 32, noz(0, 28), .7) + t(96, 46, '0°C', 16) + p('M40 66h22', 'thick') + t(96, 72, '60°C', 16) + p('M66 50h66', 'th') + t(192, 60, '?', 34, 'v'),
    fdwire: () => r(30, 40, 46, 38, 6) + noz(53, 104) + p('M53 40q0-30 34-30t40 26', 'cable') + p('M100 14l8 10M108 12l-8 12', 'redl') + arrow(84, 60, 112, 60) + arrow(22, 60, 4, 60) + screen(146, 34, '103', 'red'),
    fdroom: s => p('M20 50L64 14l44 36M30 44v50h68V44', 'l') + r(56, 40, 12, 34, 6) + c(62, 78, 9, 'red') + r(59, 54, 6, 22, 0, 'red') + t(166, 60, degrees(s) || '20°C', 20, 'v'),
    fdoutlet: () => plug(34, 34) + arrow(28, 72, 66, 72) + wall(82, 24) + yes(126, 24) + r(140, 30, 74, 22, 4) + p('M154 37v7M176 37v7M198 37v7', 'thick') + p('M150 72L204 14', 'banl'),
    fdcord: () => p('M20 70q40-60 70 0', 'cable') + r(8, 62, 18, 24, 4, 'dark') + r(84, 62, 18, 24, 4, 'dark') + bad(56, 74) + arrow(116, 54, 138, 54) + p('M154 70q32-60 62 0', 'cable') + r(144, 62, 18, 24, 4, 'dark') + r(208, 62, 18, 24, 4, 'dark') + yes(186, 74),
    fdwifi: () => wifi(56, 64) + arrow(98, 50, 128, 50) + screen(142, 26, '?'), fdjoin: () => screen(24, 24, '', 'glass', 96) + wifi(72, 58) + arrow(130, 48, 152, 48) + r(162, 34, 62, 26, 5) + t(193, 53, '● ● ●', 13),
    fdband: () => wifi(50, 58) + t(50, 88, '2.4', 20, 'v') + yes(94, 26) + wifi(156, 58) + t(156, 88, '5', 20) + bad(200, 26),
    fdnear: (s, m) => g(0, 0, printer(m)(18, 14)) + arrow(96, 58, 134, 58) + r(150, 60, 60, 18, 4, 'dark') + p('M160 60V36M200 60V36', 'thick') + c(164, 69, 2, 'lit') + c(174, 69, 2, 'ok') + g(180, 46, wifi(0, 0), .7),
    fdsame: () => wifi(120, 52) + r(24, 40, 36, 52, 5, 'dark') + r(28, 46, 28, 36, 2, 'glass') + arrow(68, 62, 94, 54) + r(168, 44, 52, 48, 5) + noz(194, 80) + arrow(164, 64, 146, 54),
    fdcard: () => p('M44 20h30l10 12v50H44z', 'dark') + p('M52 26v10M60 26v10M68 28v8', 'lit') + arrow(98, 52, 126, 52) + screen(142, 26, '') + r(214, 40, 8, 20, 1, 'mid') + yes(180, 86),
    fdzoff: () => noz(54, 72) + plate(16, 84, 78) + arrow(96, 66, 96, 40) + arrow(96, 74, 96, 96) + screen(126, 26, 'Z', 'glass', 60) + c(210, 50, 17, 'mid') + p('M196 24a26 26 0 0 1 28 0l-2-8M224 24l-8 2', 'go'),
    fdretract: () => r(30, 10, 56, 44, 6) + c(46, 32, 12, 'mid') + c(70, 32, 9, 'mid') + p('M58 0v58', 'plas') + noz(58, 88) + arrow(100, 60, 100, 20) + t(128, 60, '40', 22) + arrow(148, 52, 168, 52) + t(194, 60, '25', 24, 'v') + t(194, 82, 'mm/s', 12, 'v'),
    fdprobe: () => r(20, 10, 60, 36, 6) + noz(40, 73) + r(60, 46, 14, 16, 2, 'mid') + p('M67 62v24', 'needle') + arrow(92, 60, 92, 86) + arrow(106, 86, 106, 60) + t(134, 78, '×2', 22, 'v') + r(168, 26, 28, 30, 4, 'mid') + c(182, 41, 6, 'red') + p('M160 28l-8-6M204 28l8-6M160 54l-8 6M204 54l8 6', 'redl') + bad(218, 82),
    fdpid: () => screen(18, 22, '', 'glass', 96) + p('M28 46l9-12 9 20 9-20 9 20 9-20 9 12', 'redl') + arrow(122, 48, 144, 48) + screen(150, 22, '', 'glass', 78) + p('M160 56q8-16 16-14t44 0', 'go'),
    fdvolt: () => plug(30, 40) + arrow(50, 76, 16, 76) + r(100, 16, 96, 70, 6, 'dark') + r(118, 32, 60, 24, 4, 'red') + r(122, 35, 26, 18, 3, 'lit') + t(135, 75, '115', 14, 'inv') + t(168, 75, '230', 14, 'inv') + yes(218, 30),
    fdname: () => r(14, 26, 92, 44, 5) + t(60, 54, '★#件.gcode', 13) + bad(112, 24) + arrow(116, 50, 134, 50) + r(142, 26, 82, 44, 5) + t(183, 54, 'part1.gcode', 12, 'v') + yes(226, 84),
    fdformat: () => p('M30 20h30l10 12v50H30z', 'dark') + p('M38 26v10M46 26v10M54 28v8', 'w') + arrow(82, 50, 104, 50) + r(112, 18, 112, 66, 6, 'dark') + r(118, 24, 100, 48, 3, 'glass') + t(168, 44, 'FAT32', 16, 'v') + t(168, 64, '4096', 15, 'v'),
    fdcoldmenu: () => screen(18, 24, '✓', 'glass', 84) + finger(82, 58) + arrow(118, 48, 138, 48) + noz(168, 76, 'mid') + p('M168 6v42', 'plas') + arrow(192, 60, 192, 18) + glove(204, 40),
    fdnetwork: () => r(30, 24, 40, 62, 6, 'dark') + r(35, 31, 30, 44, 2, 'glass') + g(50, 62, wifi(0, 0), .5) + arrow(78, 54, 112, 54) + screen(122, 28, '') + g(159, 62, wifi(0, 0), .45) + yes(214, 28),
    fdphoto: s => screen(20, 26, /103/.test(s) ? '103' : '0300…', 'glass', 88) + r(140, 24, 74, 54, 8, 'dark') + c(177, 52, 17) + c(177, 52, 9, 'glass') + r(148, 18, 18, 8, 2, 'mid') + arrow(136, 50, 116, 50),
    fdfanduct: () => r(40, 14, 58, 58, 6) + c(69, 43, 22, 'mid') + p('M69 43q-2-16 10-18M69 43q14-6 18 6M69 43q8 14-4 18M69 43q-16 4-18-8', 'l') + p('M52 74q8 8 0 18M66 74q8 8 0 18', 'plas') + tweezers(104, 84, -10) + arrow(150, 74, 184, 60),
    fdrail: () => r(20, 60, 180, 8, 3, 'mid') + r(82, 44, 44, 40, 6) + drop(56, 44, .9, 'oil') + p('M44 16h22l-6 16h-10z', 'dark') + arrow(134, 34, 184, 34) + arrow(184, 22, 134, 22),
    fdscrew: () => r(66, 4, 12, 92, 2, 'mid') + [14, 26, 38, 50, 62, 74, 86].map(y => p(`M66 ${y}l12-6`, 'l')).join('') + r(52, 44, 40, 16, 4, 'dark') + arrow(110, 80, 110, 20) + arrow(126, 20, 126, 80) + p('M168 30h26l-4 50h-18z', 'lit') + r(172, 22, 18, 8, 2, 'dark'),
    fdbelt: () => c(44, 50, 18, 'mid') + c(180, 50, 18, 'mid') + p('M44 32h136M44 68h136', 'thick') + p('M112 32v36', 'th') + screen(78, 6, '!', 'lit', 60),
    fdfilter: () => r(24, 22, 64, 62, 5, 'dark') + p('M34 30v46M44 30v46M54 30v46M64 30v46M74 30v46', 'w') + arrow(100, 54, 126, 54) + r(140, 22, 64, 62, 5, 'lit') + p('M150 30v46M160 30v46M170 30v46M180 30v46M190 30v46', 'th') + yes(218, 26),
    fdserial: () => r(24, 12, 92, 76, 4) + p('M34 22h22v22H34zM40 28h10v10H40z', 'dark') + p('M64 26h40M64 36h30', 'th') + t(70, 74, '…  A  …', 17) + c(70, 68, 13, 'ringo') + t(168, 60, '6', 34, 'v') + arrow(150, 64, 92, 68),
    fdrefund: () => screen(20, 24, 'A1', 'glass', 78) + arrow(106, 48, 128, 48) + r(138, 26, 40, 34, 3, 'mid') + p('M138 36h40M158 26v34', 'l') + t(206, 52, '$', 30, 'v')
  });

  // --- a drawing for every answer of a question (pairs.js) --- one clear picture each, so that they can be compared.
  const flat = (x = 60, w = 120) => plate(x, 88, w), part = (more = '') => flat() + print(96, 60, 48, 28) + more, frown = (x, y) => bad(x, y), off = (k, more = '') => r(76, 14, 88, 62, 7, 'dark') + r(84, 22, 72, 46, 3, k ? 'glass' : 'dark') + more;
  const temps = (a, b, i) => r(52, 12, 136, 82, 8, 'dark') + r(60, 20, 120, 66, 4, 'glass') + (i === 0 ? r(64, 24, 112, 28, 4, 'lit') : i === 1 ? r(64, 55, 112, 28, 4, 'lit') : '') + g(84, 47, noz(0, 0), .75) + t(136, 45, a, 17) + p('M70 72h28', 'thick') + t(136, 76, b, 17);
  const N = {
    fdLoose: () => flat() + g(120, 62, print(-28, -8, 56, 16), 1, -16) + noz(120, 40) + frown(204, 28), fdEdge: () => flat() + curl(74, 60, 92) + p('M74 86v-8M166 86v-8', 'redl') + frown(204, 28), fdFlat: () => flat() + p('M74 84q8-8 16 0t16 0 16 0 16 0 16 0 14 0', 'plas') + noz(120, 78) + frown(204, 28), fdNone: () => flat() + noz(120, 70) + p('M108 78l24 0', 'th') + t(120, 34, '…', 24) + frown(204, 28),
    fdScrape: () => flat() + noz(120, 88) + p('M92 94l12 9M112 94l12 9M132 94l12 9', 'redl') + p('M84 60q-8 6 0 12M156 60q8 6 0 12', 'redl') + frown(204, 28), fdOnlyFlat: () => flat() + p('M74 84h92', 'plas') + noz(120, 78),
    fdAir: () => part(noz(120, 40) + p('M120 44v12', 'th') + frown(204, 28)), fdClick: () => r(84, 12, 72, 50, 6) + c(108, 36, 16, 'mid') + c(134, 36, 13, 'mid') + c(108, 36, 4, 'dark') + c(134, 36, 4, 'dark') + p('M120 0v66', 'plas') + noz(120, 98) + p('M66 24l-12-6M64 38H50M66 52l-12 6M174 24l12-6M176 38h14M174 52l12 6', 'redl'), fdTight: () => flat() + noz(120, 88) + p('M84 78h20M136 78h20', 'th') + frown(204, 28), fdWrap: () => r(92, 2, 56, 34, 6) + p('M82 34q-16 22 4 38t34 4 38-2-2-40q-12-8-36-8t-38 8z', 'act') + p('M94 52q12-8 24 0t24 0M92 64q16 8 34 0', 'w') + frown(204, 28),
    fdGood: () => noz(120, 40) + line(120, 42, 100) + yes(180, 60), fdCurl: () => noz(120, 40) + p('M120 42q0 18 18 14t16-18-20-6', 'plas') + frown(204, 60), fdDry: () => noz(120, 40) + p('M108 58l24 24M132 58l-24 24', 'redl'),
    fdRestart: () => off(1, p('M104 44a18 18 0 1 1 8 16', 'go') + p('M104 56l8 5-1-10', 'go')),
    fdNoodles: () => flat() + p('M76 84q-6-20 16-18t8-16 22 6 18 4 24 8 2 16z', 'act') + p('M84 78q14-14 26-4t30-4', 'w') + noz(120, 36), fdWrapHot: () => N.fdWrap().replace(frown(204, 28), '') + hot(182, 34) + hot(204, 34), fdWrapCold: () => N.fdWrap().replace(frown(204, 28), '') + t(202, 60, '0°C', 20, 'v'),
    fdLifted: () => flat() + g(120, 64, print(-34, -12, 68, 24), 1, -9) + p('M92 84v-10', 'redl') + noz(166, 48) + frown(204, 28), fdFaster: () => D.fdspeed().slice(0, D.fdspeed().indexOf('<text')) + arrow(136, 60, 176, 60) + t(204, 67, '×2', 24, 'v'), fdFirm: () => part(yes(204, 28)),
    fdNozCold: () => temps('0°C', '60°C', 0), fdBedCold: () => temps('220°C', '0°C', 1), fdSlow: () => temps('120°C', '35°C', 2) + clock(212, 40, '', 18), fdBurnt: () => P.N.plugBurnt(),
    fdDead: () => off(0), fdDark: () => off(0, c(120, 90, 8, 'lit') + p('M102 90h-8M138 90h8', 'litl')), fdNoWifi: () => off(1, g(120, 60, wifi(0, 0), .8) + p('M92 30l54 32', 'redl')), fdHasWifi: () => off(1, g(120, 60, wifi(0, 0), .8)) + yes(184, 26)
  };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  Object.assign(P.ONE, {
    'nostick/fdfirst': { loose: 'fdLoose', edge: 'fdEdge', flat: 'fdFlat', none: 'fdNone' }, 'squish/fdsquish': { yes: 'fdScrape', no: 'fdOnlyFlat' }, 'noflow3d/fdair': { none: 'fdAir', click: 'fdClick', low: 'fdTight', blob: 'fdWrap' }, 'noflow3d/fdpurge': { good: 'fdGood', curl: 'fdCurl', no: 'fdDry' }, 'gaps/fdcurl': { straight: 'fdGood', curl: 'fdCurl' },
    'blob/fdblob': { loose: 'fdNoodles', heat: 'fdWrapHot', cold: 'fdWrapCold' }, 'layershift/fdshift': { lift: 'fdLifted', fast: 'fdFaster', no: 'fdFirm' }, 'noheat3d/fdtemps': { nozzle: 'fdNozCold', bed: 'fdBedCold', slow: 'fdSlow', smell: 'fdBurnt' }, 'nopower3d/fdswitch': { dead: 'fdDead', dark: 'fdDark', burnt: 'fdBurnt', restart: 'fdRestart' }, 'offline/fdwifi': { no: 'fdNoWifi', yes: 'fdHasWifi' }
  });
  P.NONE.ear[1] += ' stringing/fdstring homing/fdhome'; P.NONE.sense[1] += ' layershift/fdslide'; P.NONE.plain[1] += ' noheat3d/fdwire';

  // Which drawing goes with a line of a plain list. The lines that the guided check also uses share its drawing.
  const IDS = new Set(['wash3d', 'dry3d', 'codes3d', 'recall3d', 'care3d']), LINE = {};
  for (const q of [...Object.entries(A.PRINT.GUIDED), ...Object.entries(A.PRINT.COMMON)]) { IDS.add(q[0].split('/')[1]); for (const [, , pic, , head, more, , , o] of q[1].steps) { LINE[(o && o.tag ? o.tag[0] : '') + head + (more || '')] = pic; if (o && o.say) LINE[o.say[0]] = pic; } }
  const RULES = [
    [/^等打印板凉/, 'fdclear'], [/^用热水和一点/, 'fdwash'], [/^用热水冲干净/, 'fdfilm'], [/^用干净的纸巾/, 'fdclear'], [/^不要用丙酮/, 'fdacetone'],
    [/^最省事/, 'fddry'], [/^用烤箱/, 'fdoven'], [/^不要用微波炉/, 'fdmicro'], [/^这台可以用热床/, 'fdturn'], [/^这台不能用|^用打印机的热床/, 'fdbedoff'], [/^烘完/, 'fdseal'],
    [/^拍下/, 'fdphoto'], [/^(101|103|0300-0[12]00|和温度)/, 'fdunplug'], [/^401|归零或调平/, 'fdlevel'], [/^701/, 'fdfanduct'], [/^707/, 'fdlatch'], [/^“喷头异常/, 'fdswitch'], [/^(别的代码|选上你的型号)/, 'look'], [/^(查不到|同一个代码)/, 'call'],
    [/^先把那句话/, 'fdphoto'], [/^说喷头或热床/, 'fdunplug'], [/^说请插入存储卡/, 'fdcard'], [/^说上次意外/, 'fdoutlet'], [/^说 CR-Touch/, 'fdprobe'], [/^屏幕花了/, 'fdswitch'], [/^109/, 'fdfilter'], [/^205/, 'fdunplug'], [/^304/, 'fdlevel'], [/^(1101|1102)/, 'fdfanduct'], [/^1211/, 'fdspool'], [/^1220/, 'fdair'], [/^1231/, 'fdcutter'], [/^2002/, 'fdnear'],
    [/^左右和前后/, 'fdrail'], [/^升降的/, 'fdscrew'], [/^抹完以后/, 'fdlevel'], [/^皮带松了/, 'fdslide'], [/^空气滤芯/, 'fdfilter'],
    [/^看机身背后/, 'fdserial'], [/^第 6 位是 A/, 'fdunplug'], [/^到 Bambu Lab/, 'fdrefund'], [/^第 6 位不是|^A1 mini 不在/, 'fdserial'],
    [/^每周/, 'fdfanduct'], [/^每个月/, 'fdrail'], [/^每三个月/, 'fdscrew'], [/^常洗/, 'fdwash'], [/^屏幕提示皮带/, 'fdbelt'],
    [/^还有一点细丝/, 'fdstring'], [/^还是翘/, 'fdbrim'], [/^还有缝/, 'fdneedle'], [/^同一个代码/, 'fdphoto'], [/^还是/, 'call']
  ];
  const pick = X.pick, find = zh => { const x = RULES.find(q => q[0].test(zh)); return x ? x[1] : ''; };
  X.pick = (zh, id, cat) => cat === 'printer' ? LINE[zh] || find(zh) : pick(zh, id, cat);

  // --- what each problem looks like, on a 120 x 100 sheet ---
  const base = plate(14, 86, 92), good = (x = 36, y = 46, w = 48, h = 40) => base + print(x, y, w, h), fine = good() + yes(104, 24), dead = m => r(22, 18, 76, 56, 6, 'dark') + r(30, 26, 60, 40, 3, m ? 'glass' : 'dark') + (m || '');
  L.LOOKS.printer = {
    nostick: [base + g(60, 66, print(-26, -8, 52, 14), 1, -18) + noz(60, 48) + bad(102, 24), base + print(26, 79, 68, 7) + head(60, 78) + yes(104, 24), '第一层平平地贴在板上', 'The first layer lies flat on the plate'],
    squish: [base + noz(60, 86) + p('M20 84q8-6 14 0t14 0 14 0 14 0 14 0 10 0', 'plas') + p('M28 92l8 6M48 92l8 6M68 92l8 6', 'redl') + bad(102, 24), base + p('M22 81h76', 'plas') + noz(60, 77) + yes(104, 24), '第一层的线条略扁，表面平整', 'The first layer lines are slightly flat and smooth'],
    noflow3d: [base + print(36, 72, 48, 14) + head(60, 60) + p('M60 62v8', 'th') + bad(102, 24), base + print(36, 66, 48, 20) + head(60, 65) + yes(104, 24), '料连续流出来，线条不断', 'Filament flows steadily and the lines are unbroken'],
    stringing: [base + print(20, 34, 20, 52) + print(80, 34, 20, 52) + p('M40 42q18 8 40 0M40 54q20 10 40-2M40 66q16 6 40 0M40 76q22-8 40 2', 'th') + bad(60, 18), base + print(20, 34, 20, 52) + print(80, 34, 20, 52) + yes(60, 18), '两根柱子之间干干净净', 'The space between the parts is clean'],
    blob: [r(38, 4, 44, 26, 6) + p('M30 30q-14 20 4 34t30 4 32-2-2-34q-10-8-30-8t-34 6z', 'act') + p('M40 46q12-8 22 0t18 0M38 58q14 8 28 0', 'w') + base + bad(106, 24), base + head(60, 62) + print(36, 63, 48, 23) + yes(104, 24), '喷头干净，零件牢牢站在板上', 'The tool head is clean and the part stands firm'],
    layershift: [base + print(26, 60, 42, 26) + print(44, 32, 42, 28) + p('M26 60h60', 'redl') + bad(104, 22), base + print(38, 32, 44, 54) + yes(104, 22), '侧面上下对齐', 'The sides line up from bottom to top'],
    warp: [base + curl(22, 60, 76) + p('M22 82v-8M98 82v-8', 'redl') + bad(102, 24), base + print(22, 66, 76, 20) + yes(104, 24), '四个角都贴着板', 'All four corners lie on the plate'],
    gaps: [base + print(32, 40, 56, 46) + p('M38 52h12M60 52h20M36 64h22M66 64h8M44 76h10M62 76h22', 'w3') + bad(104, 22), base + print(32, 40, 56, 46) + yes(104, 22), '每层都密实，没有缝', 'Every layer is solid, with no gaps'],
    homing: [plate(14, 54, 92) + noz(60, 52) + arrow(30, 92, 30, 66) + arrow(90, 92, 90, 66) + p('M46 34l-10-8M74 34l10-8', 'redl') + bad(104, 22), base + noz(60, 78) + yes(104, 22), '自己归零，接着开始打印', 'It homes by itself and starts printing'],
    noheat3d: [dead(t(60, 53, '0°C', 20)) + bad(102, 18), dead(t(60, 52, '220°C', 15)) + yes(102, 18), '温度升到设定值，然后稳住', 'The temperature reaches its target and holds'],
    nopower3d: [dead() + bad(60, 46), dead(c(60, 46, 10, 'lit')) + yes(102, 18), '灯亮了，屏幕有画面', 'The light is on and the screen shows a picture'],
    offline: [g(26, 36, open(0, 0), .8) + p('M34 26q26-24 52 0M44 33q16-14 32 0', 'th') + p('M42 8l36 26', 'redl') + bad(100, 24), g(26, 36, open(0, 0), .8) + g(60, 32, wifi(0, 0), .7) + yes(102, 24), '软件里能看到这台打印机', 'The app shows the printer'],
    wash3d: [p('M16 78l22-46h70l-18 46z', 'dark') + c(54, 56, 7, 'mid') + c(76, 48, 7, 'mid') + c(70, 66, 7, 'mid') + bad(104, 20), p('M16 78l22-46h70l-18 46z', 'dark') + p('M44 66l10-20M64 66l10-20', 'w') + yes(104, 20), '水在板上铺开，不聚成水珠', 'Water spreads over the plate and does not bead'],
    dry3d: [spool(56, 52, 34) + drop(96, 26, .8) + drop(102, 58, .8) + drop(20, 24, .7), spool(56, 52, 34) + yes(102, 24), '打印时没有噼啪声和气泡', 'No crackling or bubbles while printing'],
    codes3d: [dead(t(60, 53, '!', 28)) + bad(102, 18), dead(yes(60, 46)), '屏幕不再报错', 'The screen shows no error'],
    recall3d: [plate(14, 40, 78) + p('M52 46q0 18 14 18t10 28', 'cable') + p('M62 56l10 14M72 56l-10 14', 'redl') + bad(104, 24), plate(14, 40, 78) + p('M52 46q0 20 12 24t12 22', 'cable') + yes(104, 24), '换过线，或确认不在召回里', 'The cable was replaced, or it is not part of the recall'],
    care3d: [r(12, 46, 96, 8, 3, 'mid') + r(42, 32, 34, 36, 5) + c(22, 50, 5, 'act') + c(92, 50, 4, 'act') + bad(104, 22), r(12, 46, 96, 8, 3, 'mid') + r(42, 32, 34, 36, 5) + yes(104, 22), '导轨干净，来回很顺', 'The rails are clean and everything glides']
  };

  // --- parts and words ---
  L.PART.printer = {
    spool: ['绕着耗材的盘子。料要能顺着转出来，打结就会断料。', 'The reel of filament. It has to unwind freely, because a tangle stops the print.'],
    tube: ['把耗材引到喷头的白色管子，不能折死弯。', 'The tube that guides the filament to the tool head. It must not be bent sharply.'],
    head: ['带着喷嘴走的那一块，里面有风扇、齿轮和热端。', 'The block that carries the nozzle, with the fans, the gear and the hotend inside.'],
    extruder: ['用齿轮咬住耗材往下推。料走不动时会咔咔响。', 'A gear grips the filament and pushes it down. When the filament cannot move, it clicks.'],
    hotend: ['加热并融化耗材的部分，工作时很烫。', 'Heats and melts the filament. Very hot while working.'],
    nozzle: ['最下面的小孔，融化的料从这里出来。', 'The small hole at the bottom where the melted filament comes out.'],
    fan: ['吹凉刚打出来的塑料，也给热端上半截降温。', 'Cools the fresh plastic and the upper half of the hotend.'],
    plate: ['可以取下来的薄板，零件打在它上面。', 'The thin removable sheet that parts are printed on.'],
    bed: ['打印板下面会发热的平台，帮第一层粘住。', 'The heated table under the plate. It helps the first layer stick.'],
    belts: ['拉着喷头和热床来回走，靠它们对准位置。', 'They pull the tool head and the bed back and forth and keep them in position.'],
    zaxis: ['让喷头或热床一层一层升降的长螺杆。', 'The long screws that raise the tool head or lower the bed, layer by layer.'],
    screen: ['显示温度、进度和错误代码，也在这里连 Wi-Fi。', 'Shows temperatures, progress and error codes. Wi-Fi is set up here too.'],
    power: ['电源线插口和总开关，多半在背后。', 'The power inlet and the main switch, usually at the back.'],
    frame: ['撑住所有零件的架子，要放在稳的桌子上。', 'Holds everything together. It needs a steady table.'],
    door: ['挡风、保温。打 PLA 时通常要打开。', 'Keeps drafts out and heat in. Usually left open for PLA.'],
    lid: ['顶上的盖子。打 PLA 时可以取下来散热。', 'The cover on top. Take it off for PLA so that heat can escape.']
  };
  const small = (d, z, x, y) => g(x, y, d, z);
  L.WORD.push(
    ['printer', /调平/, /level(?:ing)?\b/i, '调平', 'Bed leveling', '机器自己量打印板每一处的高低，让喷嘴离板一样远。', 'The printer measures the plate at many points, so that the nozzle keeps the same distance everywhere.', () => small(noz(24, 26) + plate(0, 30, 50), 1, 3, 4)],
    ['printer', /裙边/, /\bbrim\b/i, '裙边', 'Brim', '零件四周多打的一圈薄边，帮它抓住板，打完撕掉。', 'A thin flat ring printed around the part to hold it down. It peels off.', () => small(r(0, 28, 52, 5, 1, 'lit') + print(16, 6, 20, 22), 1, 2, 4)],
    ['printer', /切片软件|Bambu Studio|ELEGOO Slicer/, /\bslicer\b|Bambu Studio/i, '切片软件', 'Slicer', '电脑上的软件，把模型切成一层层，也在那里选耗材和打印板。', 'The program that cuts a model into layers. Filament and plate are chosen there too.', () => small(r(0, 0, 50, 34, 4, 'dark') + r(4, 4, 42, 24, 2, 'glass') + print(14, 8, 22, 16), 1, 3, 2)],
    ['printer', /冷拔/, /cold pull/i, '冷拔', 'Cold pull', '趁料半软的时候拔出来，把喷嘴里的脏东西一起带走。', 'Pulling the filament out while half soft, so that it takes the dirt in the nozzle with it.', () => small(p('M10 0v22', 'plas') + p('M5 22h10l-3 12h-4z', 'dark') + arrow(34, 34, 34, 4), 1, 8, 2)],
    ['printer', /归零/, /\bhom(?:e|es|ing)\b/i, '归零', 'Homing', '开打以前，喷头和热床先回到起点，机器才知道自己在哪里。', 'Before printing, the tool head and bed go to their starting point, so the printer knows where it is.', () => small(p('M4 20L26 2l22 18M10 16v22h32V16', 'l'), 1, 2, 0)],
    ['printer', /热端/, /\bhotend\b/i, '热端', 'Hotend', '喷头里会发热的那一节，喷嘴在它的最下面。', 'The part of the tool head that heats, with the nozzle at its lower end.', () => small(noz(24, 38), 1, 3, 0)],
    ['printer', /通针/, /cleaning needle/i, '通针', 'Cleaning needle', '很细的钢针，用来捅喷嘴的小孔，常常随机附送。', 'A very thin steel pin for the hole in the nozzle. One often comes with the printer.', () => p('M8 40L44 6', 'needle') + r(38, 0, 12, 10, 3, 'dark')]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
