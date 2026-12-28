// Drawings for capsule and pod machines: the repair steps, what each problem looks like, and what the parts are.
// Same shapes and rules as pics.js and auto-pics.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./auto-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, A = node ? require('./pod-models.js') : root.Atlas;
  const { p, c, r, t, g, arrow, turn, yes, bad, clock, drop, steam, wave, cup, tankBox, cloth, lamp, bottle, filter } = X.H, D = X.D;

  // --- pieces ---
  const dots = (list, q = 2, k = 'cof') => list.map(a => c(a[0], a[1], q, k)).join(''), mug = (x, y, k = 'cof') => cup(x, y) + p(`M${x - 11} ${y + 4}h22l-2 11h-18z`, k);
  const kcup = (x, y, k = 'b') => p(`M${x - 13} ${y}h26l-4 24h-18z`, k) + r(x - 16, y - 4, 32, 5, 2, 'mid'), dome = (x, y, k = 'mid') => p(`M${x - 18} ${y}h36q-3 17-18 17t-18-17z`, k) + r(x - 21, y - 4, 42, 5, 2);
  const holder = (x, y) => p(`M${x} ${y}h44l-5 26h-34z`, 'dark') + r(x - 5, y - 5, 54, 7, 3, 'mid'), funnel = (x, y) => p(`M${x} ${y}h30l-10 14v8h-10v-8z`, 'mid'), needle = (x, y, up) => p(up ? `M${x - 3} ${y}L${x} ${y - 13}l3 13z` : `M${x - 3} ${y}L${x} ${y + 13}l3-13z`, 'red');
  const clip = (x1, y1, x2, y2) => p(`M${x1} ${y1}L${x2} ${y2}`, 'thick') + p(`M${x2} ${y2}q10-8 14 0t-10 9`, 'th');
  // The machine from the side: body, head and handle. up = the handle is lifted.
  const pm = (x, y, up) => r(x, y + 6, 32, 78, 5) + r(x, y + 20, 66, 24, 5) + r(x - 2, y + 82, 74, 9, 3, 'dark') + (up ? p(`M${x + 6} ${y + 18}L${x + 50} ${y - 8}`, 'thick') + needle(x + 38, y + 2) : r(x + 4, y + 12, 64, 9, 4, 'act')) + (up ? '' : p(`M${x + 50} ${y + 44}v5`));
  const button = (x, y, n = 1) => Array.from({ length: n }, (_, i) => c(x + i * 24, y, 9, 'act')).join(''), finger = (x, y) => p(`M${x} ${y + 36}V${y}q0-6 5-6t5 6v14l14 4q6 2 4 9l-3 9z`), plugs = (x, y) => r(x, y, 26, 18, 5, 'dark') + p(`M${x + 26} ${y + 5}h9M${x + 26} ${y + 13}h9`) + p(`M${x} ${y + 9}h-16`, 'thick'), run = (x, y, k = 'flow') => p(`M${x - 4} ${y}v18M${x + 4} ${y}v18`, k), wall = (x, y) => r(x, y, 34, 46, 5) + p(`M${x + 12} ${y + 17}v10M${x + 22} ${y + 17}v10`);
  const minutes = s => { const m = /(\d+(?:[–-]\d+)?) ?(秒|分钟|小时)/.exec(s); return m ? m[1] + { 秒: ' s', 分钟: ' min', 小时: ' h' }[m[2]] : ''; };

  // The jug on its plate under the filter drawer, and the milk frother on its base.
  const jug = (x, y, k = 'cof', lvl = 16) => p(`M${x} ${y}h40q8 18 4 40h-48q-4-22 4-40z`, 'glass') + p(`M${x - 5} ${y + 40 - lvl}h50v${lvl}h-50z`, k) + p(`M${x + 43} ${y + 6}q18 2 14 26`, 'thick'), plate = (x, y, k = 'dark') => r(x, y, 66, 7, 3, k), froth = (x, y, lvl = 22) => r(x, y, 46, 54, 6, 'glass') + (lvl ? wave(x + 3, y + 51 - lvl, 40, lvl, 'milk') : '') + r(x - 6, y + 56, 58, 8, 3, 'dark'), whisk = (x, y) => p(`M${x} ${y}v22`, 'thick') + c(x, y + 28, 8, 'mid');
  Object.assign(D, {
    podjug: () => r(26, 8, 78, 18, 5, 'mid') + jug(74, 40) + arrow(150, 62, 128, 62) + plate(66, 86) + clock(192, 46, '20 s', 26),
    podjugfilter: () => r(24, 12, 60, 14, 4, 'mid') + p('M30 30h50l-8 34H38z', 'dark') + arrow(92, 46, 122, 46) + r(150, 6, 34, 10, 3, 'dark') + p('M174 16v8', 'thick') + p('M168 26v14M176 26v14', 'flow') + p('M146 46h50l-8 34h-34z', 'mid') + c(171, 80, 5, 'red'),
    podjugdose: () => p('M36 26h70l-14 48H50z', 'glass') + p('M44 50h54l-7 24H51z', 'cof') + t(71, 94, '≤ 15', 16, 'v') + arrow(120, 46, 146, 46) + p('M156 40h30q-2 16-15 16t-15-16z', 'cof') + p('M186 42l28-14', 'thick'),
    podjugwarm: () => jug(48, 22) + plate(40, 68, 'red') + steam(112, 30) + c(156, 74, 9, 'lit') + clock(190, 40, '2 h', 24),
    podmilk: () => froth(70, 22, 30) + p('M62 40h62M62 58h62', 'redl') + t(152, 45, 'LATTE', 13, 'v') + t(150, 63, 'CAPP', 13, 'v') + p('M20 10l28 8-8 22-28-8z', 'milk') + arrow(44, 30, 66, 18),
    podwhisk: () => froth(40, 30, 0) + whisk(63, 40) + arrow(63, 4, 63, 30) + froth(148, 30, 0) + whisk(171, 50) + yes(214, 30),
    podfrothbase: () => froth(44, 20, 20) + arrow(24, 30, 24, 66) + r(134, 60, 66, 22, 5, 'dark') + c(152, 71, 5, 'lit') + c(168, 71, 5, 'lit') + c(184, 71, 5, 'lit') + yes(212, 40),
    podfrothwash: () => r(40, 6, 34, 10, 3, 'dark') + p('M62 16v8', 'thick') + p('M56 26v12M64 26v12', 'flow') + froth(38, 40, 0) + p('M142 46h60l-6 44h-48z', 'mid') + wave(147, 60, 48, 26) + whisk(172, 34) + clock(214, 26, '', 12),
    podstate: () => [44, 120, 196].map((x, i) => r(x - 22, 12, 44, 26, 5, 'dark') + c(x, 25, 6, i ? 'lit' : 'b') + (i === 2 ? run(x, 40) + cup(x, 72) + bad(x + 24, 60) : cup(x, 72) + (i ? t(x - 4, 60, '?', 15, 'v') : p(`M${x - 8} 50l16 12M${x + 8} 50l-16 12`, 'redl')))).join(''),
    podfill: s => tankBox(120, 22, 40) + p('M22 20h46l-4 40H28z', 'glass') + wave(26, 34, 38, 22) + arrow(76, 32, 112, 24) + drop(98, 48, .8) + drop(110, 62, .8) + (/倒回/.test(s) ? '' : t(194, 42, 'MAX', 12, 'v') + p('M122 38h54', 'redl') + t(200, 84, '+2 oz', 13, 'v')),
    podtank: () => tankBox(36, 6, 14) + arrow(112, 20, 112, 70) + r(30, 86, 72, 14, 3, 'dark') + p('M134 100V30h60v70') + tankBox(136, 20, 12) + yes(212, 46),
    podlift: () => tankBox(40, 0, 20) + arrow(114, 62, 114, 18) + r(34, 88, 70, 12, 3, 'dark') + cloth(150, 46) + drop(160, 86, .7) + drop(190, 90, .7),
    podhandle: () => pm(24, 12, 1) + arrow(108, 26, 108, 66) + pm(140, 12) + yes(216, 74),
    podneedle: () => r(28, 14, 76, 12, 4, 'mid') + needle(66, 26) + holder(44, 62) + needle(66, 86, 1) + clip(82, 42, 118, 22) + clip(74, 78, 124, 88) + c(182, 52, 26, 'ban') + finger(172, 40) + p('M163 70L201 34', 'banl'),
    podexit: () => p('M34 34h74l-9 52H43z', 'dark') + p('M44 44h54l-6 36H50z') + needle(71, 78, 1) + clip(78, 64, 126, 26) + plugs(170, 28) + arrow(214, 66, 176, 66) + dots([[62, 74], [80, 72]]),
    podenter: () => pm(30, 14, 1) + clip(74, 34, 120, 58) + c(182, 48, 32, 'glass') + p('M182 20l-9 34h18z', 'red') + c(177, 46, 3, 'dark') + c(187, 46, 3, 'dark') + clip(188, 46, 214, 70),
    podrinse: () => arrow(14, 16, 14, 52) + pm(28, 12) + run(78, 60) + cup(78, 82) + bad(116, 24) + kcup(142, 14) + t(186, 82, '× 2', 22, 'v') + cup(148, 70) + wave(139, 75, 18, 10),
    podholder: () => holder(36, 20) + arrow(58, 104, 58, 82) + funnel(43, 54) + arrow(104, 34, 130, 34) + r(150, 6, 34, 10, 3, 'dark') + p('M174 16v8', 'thick') + p('M168 26v16M176 26v16', 'flow') + holder(142, 54) + drop(204, 72, .8),
    podlevel: () => g(66, 48, kcup(0, -12), 1, 20) + bad(66, 14) + p('M34 76h64l-6 24H40z', 'dark') + arrow(108, 60, 134, 60) + kcup(176, 34) + p('M144 60h64l-6 26h-52z', 'dark') + yes(176, 14),
    podcapsule: (s, m) => /Vertuo|圆顶/.test(s + (m ? m.name : '')) ? dome(64, 36, 'cof') + arrow(64, 60, 64, 84) + yes(100, 30) + g(174, 56, dome(0, 0), 1, 180) + bad(210, 30) : kcup(64, 40, 'cof') + yes(100, 30) + kcup(172, 40) + c(166, 40, 2, 'dark') + c(178, 40, 2, 'dark') + bad(208, 30),
    podlock: () => c(78, 52, 36, 'mid') + c(78, 52, 24) + p('M78 52L42 52', 'thick') + turn(78, 52, 44, -1) + r(158, 46, 46, 38, 6, 'dark') + p('M168 46v-10q0-13 13-13t13 13v10', 'thick') + c(181, 64, 5, 'lit'),
    podeject: s => (/往右转/.test(s) ? turn(212, 26, 16) : '') + p('M30 84h80l-6 16H36z', 'dark') + r(36, 60, 68, 24, 5) + p('M38 58L100 18', 'thick') + arrow(118, 52, 118, 18) + dome(172, 40, 'cof') + arrow(172, 64, 172, 84) + p('M146 88h54v12h-54z', 'mid'),
    podair: () => tankBox(28, 20, 16) + [[44, 66], [54, 56], [66, 70]].map(a => c(a[0], a[1], 4)).join('') + arrow(94, 56, 126, 56) + r(138, 14, 60, 18, 5, 'mid') + run(168, 34) + p('M142 58h56l-6 40h-44z') + wave(146, 70, 48, 24),
    podlever: () => pm(26, 14, 1) + g(74, 40, kcup(0, 0, 'cof'), .7) + arrow(118, 26, 118, 64) + pm(144, 14) + yes(218, 74),
    podreset: s => { const m = /连按 (\d)|按住 Lungo|再按一次/.exec(s) || ['']; return r(26, 24, 74, 48, 8, 'dark') + c(63, 48, 14, 'act') + finger(60, 56) + (/连按/.test(m[0]) ? t(130, 60, '× ' + m[1], 26, 'v') : t(126, 58, minutes(s) || '× 1', 20, 'v')) + p('M184 32a20 20 0 1 0 18 12M202 26v18h-18', 'go'); },
    podpurge: () => pm(24, 12) + run(74, 58, 'oill') + mug(74, 78, 'water') + button(136, 40) + (finger(134, 48)) + clock(196, 44, '5 s', 24) + steam(92, 62),
    podwarm: () => pm(20, 12) + run(70, 58) + cup(70, 78) + wave(61, 83, 18, 9) + arrow(108, 60, 134, 60) + mug(174, 58) + steam(163, 46) + yes(214, 30),
    podsize: () => mug(56, 46, 'glass') + r(34, 26, 44, 60, 5) + wave(37, 38, 38, 46, 'mid') + arrow(98, 58, 126, 58) + r(150, 46, 34, 40, 5) + wave(153, 56, 28, 28, 'cof') + yes(208, 40),
    podstrong: () => r(28, 30, 90, 40, 8, 'dark') + t(73, 45, 'STRONG', 15, 'inv') + finger(80, 60) + arrow(134, 50, 158, 50) + mug(188, 42) + dots([[180, 30], [188, 26], [196, 30]], 3),
    podwater: () => cup(66, 40) + wave(57, 45, 18, 10) + t(58, 88, '?', 20, 'v') + mug(172, 40) + t(166, 88, '?', 20, 'v') + p('M120 24v64', 'th'),
    podstop: () => r(34, 24, 74, 50, 8, 'dark') + c(71, 49, 14, 'lit') + finger(68, 58) + arrow(126, 50, 152, 50) + c(186, 50, 26) + r(177, 41, 18, 18, 2, 'red'),
    podmyk: () => c(66, 50, 34, 'mid') + [[66, 50], [66, 32], [84, 50], [66, 68], [48, 50]].map(a => c(a[0], a[1], 4, 'dark')).join('') + yes(108, 24) + c(170, 50, 34, 'mid') + c(170, 50, 4, 'dark') + bad(212, 24),
    podbin: () => r(26, 20, 62, 72, 5) + r(34, 54, 46, 28, 3, 'dark') + arrow(94, 68, 126, 68) + p('M136 50h72l-5 44h-62z') + kcup(158, 64, 'cof') + kcup(186, 68, 'cof'),
    podstuck: () => pm(28, 14, 1) + g(76, 44, kcup(0, 0, 'cof'), .8, 28) + c(178, 48, 28, 'ban') + finger(168, 36) + p('M158 68L198 28', 'banl'),
    podspoon: () => p('M30 58h76l-8 40H38z', 'dark') + g(68, 50, kcup(0, 0, 'cof'), 1, 24) + p('M92 46L150 16', 'thick') + p('M80 52q4-10 14-8l-2 8q-8 6-12 0z', 'mid') + arrow(166, 62, 192, 62) + yes(208, 62),
    podcool: s => (/压下/.test(s) ? arrow(12, 66, 12, 92) + arrow(12, 48, 12, 22) : '') + pm(24, 14) + clock(132, 46, minutes(s.replace(/^.*?等 ?(?=\d)/, '')) || '', 26) + p('M196 24v52M180 36l32 28M212 36l-32 28', 'flow'),
    podunplug: s => plugs(44, 42) + arrow(90, 82, 40, 82) + wall(104, 28) + (/10 秒/.test(s) ? clock(190, 44, '10 s', 26) : /30 分钟/.test(s) ? clock(190, 44, '30 min', 26) : r(170, 22, 32, 58, 6) + r(174, 29, 24, 40, 2, 'glass') + c(186, 74, 2, 'dark')),
    podwipe: () => r(30, 16, 76, 24, 6, 'mid') + r(60, 40, 16, 12, 2, 'dark') + cloth(76, 48) + drop(56, 70, .7) + arrow(130, 44, 156, 44) + r(168, 30, 50, 22, 6, 'mid') + yes(194, 72),
    podmax: () => tankBox(60, 20, 10) + p('M54 40h70', 'redl') + t(144, 45, 'MAX', 14, 'v') + drop(50, 30, .8) + drop(134, 74, .8) + arrow(176, 30, 176, 66),
    podupright: () => g(24, 92, pm(0, 0), .8, -90) + bad(96, 22) + drop(48, 96, .8) + arrow(112, 60, 138, 60) + pm(152, 12) + yes(222, 74),
    podon: s => r(30, 26, 80, 50, 8, 'dark') + c(70, 50, 15, 'lit') + p('M70 41v9M63 45a9 9 0 1 0 14 0') + finger(68, 60) + clock(172, 44, minutes(s) || '', 26),
    podbottle: () => p('M62 8h16v12q14 6 14 20v58H48V40q0-14 14-20z', 'glass') + wave(51, 46, 38, 49) + r(62, 4, 16, 8, 2, 'act') + arrow(106, 54, 136, 54) + tankBox(152, 20, 22),
    podclean: () => r(28, 14, 80, 28, 8, 'mid') + run(68, 44) + p('M42 66h54l-6 34H48z') + wave(46, 78, 46, 18) + c(160, 50, 22) + c(160, 50, 9, 'act') + p('M190 34a32 32 0 0 1-8 40M176 78l5-4 5 5', 'go') + bad(214, 24),
    // Only for the plain lists
    podblink: s => { const n = /亮得久、灭得短|闪一下、停一下/.test(s) ? 1 : /闪两下/.test(s) ? 2 : /闪三下/.test(s) ? 3 : 0, on = i => n ? i < n : true; return [0, 1, 2, 3].map(i => c(44 + i * 34, 44, 12, on(i) && i < (n || 4) ? 'lit' : 'b')).join('') + (n ? p(`M${44 + n * 34} 66v14M${54 + n * 34} 66v14`, 'thick') : arrow(40, 76, 150, 76)) + button(200, 48); },
    podsteady: s => lamp(70, 50, !/灭了/.test(s)) + arrow(100, 50, 132, 50) + (/灭了/.test(s) ? cup(172, 46) + wave(163, 51, 18, 10, 'cof') + yes(212, 74) : pm(150, 12) + yes(224, 74)),
    podbrew: () => pm(26, 12) + run(76, 58, 'oill') + mug(76, 78) + c(176, 50, 28, 'ban') + p('M160 62L194 38', 'thick') + p('M156 70L196 30', 'banl'),
    podall: () => [0, 1, 2, 3, 4, 5].map(i => c(38 + i * 32, 36, 11, 'lit')).join('') + arrow(120, 54, 120, 78) + kcup(150, 72) + arrow(172, 80, 196, 80),
    podalt: () => p('M28 92L76 24l24 34 14-18 36 52z', 'mid') + p('M64 41l12-17 13 18-12-4z') + c(192, 52, 24, 'ban') + r(188, 34, 8, 30, 3, 'red') + p('M175 69L209 35', 'banl'),
    podwifi: () => p('M40 48q30-26 60 0M50 60q20-17 40 0M60 72q10-8 20 0', 'go') + c(70, 82, 4, 'ok') + kcup(168, 40, 'cof') + yes(206, 32),
    podfunnel: () => holder(44, 16) + funnel(51, 60) + arrow(108, 40, 108, 84) + r(150, 6, 34, 10, 3, 'dark') + p('M174 16v8', 'thick') + p('M168 26v16M176 26v16', 'flow') + funnel(156, 58),
    podfit: () => holder(52, 16) + arrow(74, 50, 74, 70) + p('M28 74h92v24H28z') + r(50, 74, 48, 24, 2, 'dark') + p('M130 30l12 12M142 24v16M156 30l-10 12', 'go') + yes(190, 54),
    podout: () => pm(28, 14, 1) + arrow(76, 88, 76, 68) + holder(140, 30) + arrow(162, 92, 162, 68),
    podused: () => pm(28, 14, 1) + arrow(108, 44, 138, 44) + kcup(168, 32, 'cof') + p('M148 72h42l-4 28h-34z', 'mid'),
    podhold: s => r(22, 26, 90, 48, 8, 'dark') + (/8 oz|两个(按?键|箭头)|1[02] oz 键/.test(s) ? button(50, 50, 2) + finger(48, 60) + finger(76, 60) : button(66, 50) + finger(64, 60)) + clock(178, 46, minutes(s.replace(/^.*?按住/, '')) || '', 26),
    podpress: s => r(26, 26, 74, 48, 8, 'dark') + button(63, 50) + finger(60, 58) + (/3 次/.test(s) ? t(122, 58, '× 3', 24, 'v') : arrow(116, 50, 142, 50)) + r(168, 14, 44, 14, 4, 'mid') + run(190, 30) + p('M168 54h44l-4 40h-36z') + wave(171, 66, 38, 24),
    podpot: () => r(38, 12, 74, 20, 5, 'mid') + run(75, 34) + p('M46 56h58v44H46z', 'glass') + wave(49, 74, 52, 24) + steam(120, 58) + arrow(178, 78, 130, 78),
    poddishes: () => r(36, 10, 78, 88, 5) + p('M36 30h78') + c(48, 20, 3, 'act') + r(48, 40, 54, 22, 2, 'mid') + p('M46 66h58M46 86h58', 'th') + yes(140, 28) + tankBox(160, 24, 60),
    podset: () => r(26, 22, 96, 60, 8, 'dark') + r(34, 30, 80, 32, 4, 'glass') + t(74, 53, '7:00', 20) + c(176, 52, 15, 'lit') + p('M176 28v-8M176 84v-8M200 52h8M144 52h8M193 35l6-6M153 75l6-6M193 69l6 6M153 29l6 6', 'warnl'),
    podsoak: () => pm(28, 12) + p('M42 44q6 8 0 16M50 40q6 10 0 20', 'flow') + clock(156, 46, '30 min', 30),
    podupright: () => r(40, 14, 60, 80, 8) + r(48, 22, 44, 18, 4, 'dark') + arrow(112, 88, 112, 26) + p('M170 26v44M151 37l38 22M189 37l-38 22', 'flow') + c(170, 48, 32, 'ban') + p('M147 25L193 71', 'banl'), podthaw: () => r(40, 22, 54, 66, 8) + r(48, 30, 38, 16, 4, 'dark') + clock(176, 48, '2 h', 26),
    podplughold: () => c(66, 50, 26, 'dark') + c(66, 50, 15, 'act') + arrow(66, 6, 66, 32) + t(116, 62, '+', 30) + r(142, 36, 36, 26, 5, 'dark') + p('M178 43h14M178 55h14M142 49h-14', 'thick') + arrow(196, 49, 222, 49),
    podtwelve: s => cup(56, 44) + wave(47, 49, 18, 10) + arrow(82, 54, 108, 54) + t(140, 64, '× ' + ((/至少 (\d+) 次/.exec(s) || /冲(两)遍/.exec(s) || (/重复两次|冲三次/.test(s) ? ['', '3'] : null) || ['', '2'])[1].replace('两', '2')), 28, 'v') + drop(200, 50, 1.300)
  });

  // Which drawing goes with a line of a plain list. The lines that the guided check also uses share its drawing.
  const IDS = new Set(['plights', 'pneedle', 'pdescale', 'pclock', 'pnoclock', 'pstore', 'pclean']), LINE = {};
  for (const [key, q] of Object.entries(A.PODS.GUIDED)) { IDS.add(key.split('/')[1]); for (const [, , pic, , head, more, , , o] of q.steps) LINE[(o && o.tag ? o.tag[0] : '') + head + (more || '')] = pic; }
  const RULES = [
    // K-Duo, K-Café and the machines with two coffee buttons
    [/^按电源键开机，用 H/, 'podset'], [/^定时：水加到/, 'podjug'], [/^按 AUTO 键/, 'podset'], [/^选杯数，再按|^取消定时/, 'podpress'], [/^这个功能要 AUTO OFF|^想改时间/, 'podhold'], [/^打奶底座的灯/, 'podwhisk'], [/^POD 和 CARAFE|^COFFEE 和|^冲泡键在闪：可以按/, 'podsteady'], [/^CARAFE 键亮红灯/, 'podjugwarm'], [/^AUTO 灯和小时钟/, 'podset'], [/^所有的灯一起闪/, 'call'], [/^杯量键全亮/, 'podsteady'], [/^红色加热灯|^冲泡灯一明一暗/, 'podwarm'], [/^绿色 Auto Off/, 'podpress'],
    [/^把空的咖啡壶放好|^用 CARAFE 和/, 'podjug'], [/^选 POD 和|^再用 POD 和/, 'podtwelve'], [/^放 30 分钟以上，再把/, 'podsoak'], [/^灯一闪/, 'podpress'], [/^进不了除垢/, 'podclean'], [/^水箱里加/, 'descale'], [/^每次用完：.*咖啡壶/, 'podjug'], [/^经常：取出滤杯/, 'podjugfilter'], [/^每次用：换新鲜/, 'autorefill'], [/^硬水每|^咖啡变慢、变凉，或到了/, 'descale'],
    [/^取下水箱，(抬起|压下)把手/, 'podtank'], [/^压下把手。排完|^等水停下/, 'askoff'], [/^同时按住两个(键|按键)/, 'podhold'], [/^灯在闪，(还没|只流)|^橙灯闪三下/, 'podblink'], [/^闪一下、停一下/, 'podblink'], [/^连着做了很多杯/, 'podcool'], [/^(不停地一起闪|乱闪，又刚)/, 'podhold'],
    // putting it away
    [/^关机，拔掉插头，取出用过/, 'podout'], [/^倒空水箱/, 'podtank'], [/^直立放在/, 'podupright'], [/^再用时：.*除一次垢/, 'descale'], [/^再用时/, 'podtwelve'], [/^在零度以下/, 'podthaw'], [/^拔掉插头。打开机头/, 'podeject'], [/^合上机头/, 'podlock'], [/^按住按键不放/, 'podplughold'], [/^大约 30 秒后|^排空后它|^排完它会/, 'askoff'], [/^同时按 Espresso/, 'podpress'], [/^取下水箱，抬起/, 'podpot'], [/^同时按住两个键/, 'podhold'], [/^压下把手，倒空/, 'trayout'],
    [/^要用的时候再开机/, 'podon'], [/^(停用 |平时它停用).*自己关机/, 'askoff'], [/^想改成 30 分钟|^不想让它自动关机/, 'podhold'], [/^先把机器连上/, 'podwifi'], [/^打开 Keurig App/, 'podset'], [/^到时间之前/, 'podfill'],
    [/^(按一下|再按一下|继续按)设置键/, 'podpress'], [/太阳图标/, 'podset'],
    [/^先看插头和插座/, 'wetplug'], [/^只有一点水/, 'podunplug'], [/^(还是不行|其他情况|灯乱闪|4 到 12)/, 'call'], [/^(有焦味)/, 'wetplug'], [/^只用/, 'descale'], [/连按 3 次|最大杯量。冲完|^(倒空水箱，加.*|冲泡键)一闪就按/, 'podpress'], [/^停下后/, 'autorefill'],
    // lights
    [/ICED 的灯一起亮/, 'podall'], [/小山图标/, 'podalt'], [/(交替)?闪三下|闪两下|亮得久、灭得短/, 'podblink'], [/ADD WATER|加水灯/, 'podtank'], [/^除垢灯|^DESCALE|^提示除垢/, 'descale'], [/不认得胶囊/, 'podwifi'], [/不闪了/, 'podhandle'], [/自己灭|自动关机/, 'podon'], [/冲泡灯灭了/, 'podsteady'], [/正在出咖啡/, 'podbrew'], [/^慢慢变暗/, 'podcool'], [/准备好了/, 'podsteady'], [/杯量键在闪/, 'podpress'], [/在加热|每秒闪|一明一暗/, 'podblink'],
    // needles
    [/^关机，拔掉插头/, 'podunplug'], [/把它取出来/, 'podout'], [/^拔下胶囊座/, 'podfunnel'], [/胶囊座底部里面的刺针/, 'podexit'], [/^装回漏斗/, 'podfit'], [/盖子底下刺针/, 'podenter'], [/冲两杯清水/, 'podrinse'], [/清理上下/, 'podneedle'],
    // descaling and cleaning
    [/放 30 分钟|刚要出水时/, 'podsoak'], [/至少 \d+ 次|重复两次|冲两遍/, 'podtwelve'], [/^按住冲泡键/, 'podhold'], [/倒进(整瓶|三分之一)|倒一份|同样的除垢剂/, 'descale'], [/按住/, 'podhold'], [/左箭头|连按 3 次|^按 (HOT|Lungo)|^抬一下把手|一闪就按/, 'podpress'], [/容器/, 'podpot'], [/让旧胶囊掉/, 'podeject'], [/锁住/, 'podlock'], [/等它自己停。想/, 'autofinish'], [/干布|湿布擦咖啡|湿布擦咖啡出口/, 'podwipe'], [/晾干，再做/, 'autofinish'], [/倒回水箱/, 'podfill'],
    [/洗碗机上层|洗碗机上层洗/, 'poddishes'], [/漏斗，冲洗/, 'podholder'], [/接水盘/, 'trayout'], [/每 3(–6)? 个月/, 'descale'], [/用过的胶囊/, 'podused'], [/水箱/, 'autorefill']
  ];
  const pick = X.pick, find = zh => { const x = RULES.find(q => q[0].test(zh)); return x ? x[1] : ''; };
  X.pick = (zh, id, cat) => cat === 'coffee' && IDS.has(id) ? LINE[zh] || find(zh) : pick(zh, id, cat);

  // --- what each problem looks like, on a 120 x 100 sheet ---
  const front = (more = '') => r(24, 4, 64, 34, 8) + r(34, 0, 44, 8, 3, 'act') + r(30, 38, 52, 46, 2) + r(48, 38, 16, 7, 2, 'dark') + r(20, 86, 72, 9, 3, 'dark') + more, pour = p('M52 46v16M60 46v16', 'oill'), good = front(pour + mug(56, 64)), light = (x, k) => c(x, 24, 4, k);
  Object.assign(L.LOOKS.coffee, {
    pnocoffee: [front(cup(56, 64) + bad(56, 54)), good, '咖啡流进杯子', 'Coffee runs into the cup'],
    pwater: [g(6, 12, tankBox(0, 0, 14)) + lamp(94, 34, 1) + drop(94, 66, 1.100, 'b') + p('M82 54l24 24', 'warnl'), g(6, 12, tankBox(0, 0, 14)) + yes(94, 44), '提示消失，能正常做咖啡', 'The warning goes away and it brews'],
    ppartial: [front(drop(56, 54, .5, 'cof') + cup(56, 64) + p('M47 78h18l-1 3h-16z', 'cof')), good, '咖啡连续流，杯子装满', 'Coffee runs steadily and fills the cup'],
    poverflow: [front(pour + mug(56, 64) + p('M42 66q-8 8-6 18M70 66q8 8 6 18', 'oill') + bad(100, 60)), good, '杯子装满就停，不流到外面', 'It stops when the cup is full'],
    pnoise: [front(p('M96 24q8 12 0 24M106 16q14 20 0 40', 'redl')), front(p('M98 44q5 8 0 16', 'go')), '只有平常的水泵声', 'Only the usual hum of the pump'],
    pgrounds: [c(60, 50, 40) + c(60, 50, 32, 'cof') + [[44, 40], [58, 34], [74, 44], [50, 60], [66, 64], [78, 58], [60, 50]].map(a => c(a[0], a[1], 3, 'dark')).join(''), c(60, 50, 40) + c(60, 50, 32, 'cof') + yes(98, 20), '杯子里没有渣', 'No grounds in the cup'],
    pcold: [front(pour + mug(56, 64) + p('M108 34v28M98 41l20 14M118 41L98 55', 'flow')), front(pour + mug(56, 64) + g(72, 62, steam(0, 0), .8)), '咖啡端起来是热的', 'The coffee is hot in the cup'],
    pweak: [front(p('M52 46v16M60 46v16', 'flow') + mug(56, 64, 'glass')), good, '颜色变深，味道不再像水', 'It is darker and no longer watery'],
    pstuck: [r(20, 46, 76, 46, 6) + p('M24 42L92 12', 'thick') + g(62, 40, kcup(0, 0, 'cof'), .8, 24) + bad(104, 30), r(20, 46, 76, 46, 6) + r(18, 36, 80, 10, 4, 'act') + yes(104, 22), '盖子能合上，把手能压到底', 'The lid closes and the handle goes all the way'],
    pleak: [front(cup(56, 64)) + p('M4 94q18-7 46-4t66 2-20 7-66 1-46-5z', 'water'), front(cup(56, 64)) + yes(108, 74), '擦干以后，台面不再有水', 'The counter stays dry after you wipe it'],
    ppower: [front(bad(56, 62)), front(light(72, 'lit') + light(60, 'lit') + yes(56, 62)), '灯亮了，机器能启动', 'The light comes on and the machine starts'],
    ptaste: [mug(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 41q10-9 20 0') + p('M88 26q8 6 0 12t0 12', 'redl'), mug(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 34q10 10 20 0'), '没有怪味', 'No odd taste'],
    plights: [front(light(72, 'red') + light(60, 'lit') + light(48, 'lit')), front(light(72, 'b') + light(60, 'ok') + light(48, 'ok') + yes(56, 62)), '灯正常，能做咖啡', 'The light is normal and it brews'],
    pcarafe: [g(12, 8, r(0, 0, 80, 14, 5, 'mid') + g(20, 18, jug(0, 0, 'cof', 8)) + plate(12, 62)) + p('M30 78q-14 8-18 14M92 78q12 6 14 14', 'oill') + bad(104, 40), g(12, 8, r(0, 0, 80, 14, 5, 'mid') + g(20, 18, jug(0, 0, 'cof', 30)) + plate(12, 62, 'red')) + yes(106, 30), '壶装满，不溢出来，做完两小时内是热的', 'The carafe is full, nothing runs over and it stays hot for two hours'],
    pfroth: [froth(34, 16, 14) + bad(100, 30), froth(34, 16, 26) + [[42, 34], [52, 32], [62, 35], [72, 33]].map(a => c(a[0], a[1], 6, 'w')).join('') + yes(100, 30), '奶是热的，上面有一层细泡', 'The milk is hot with a layer of fine foam on top'],
    pneedle: [r(20, 12, 80, 14, 4, 'mid') + p('M52 26l8 30 8-30z', 'red') + [[54, 34], [64, 38], [58, 46], [70, 30], [48, 40]].map(a => c(a[0], a[1], 3.500, 'cof')).join('') + p('M30 66h60l-6 26H36z', 'dark'), r(20, 12, 80, 14, 4, 'mid') + p('M52 26l8 30 8-30z', 'red') + p('M30 66h60l-6 26H36z', 'dark') + yes(98, 46), '针孔是通的，没有渣', 'The needle holes are clear'],
    pdescale: [g(4, 4, p('M4 20H60V72H4z') + p('M8 60l6-7 7 6 6-8 8 7 7-6 7 6 6-5v18H8z', 'mid')) + bottle(84, 34), g(6, 12, tankBox(0, 0, 16)) + yes(94, 50), '程序走完，清水也冲过了', 'The cycle is finished and rinsed with fresh water'],
    pclock: [r(12, 24, 96, 52, 8, 'dark') + r(20, 32, 80, 36, 4, 'glass') + t(60, 57, '--:--', 20) + bad(102, 26), r(12, 24, 96, 52, 8, 'dark') + r(20, 32, 80, 36, 4, 'glass') + t(60, 57, '7:30', 20) + yes(102, 26), '屏幕显示现在的时间', 'The screen shows the right time'],
    pnoclock: [r(12, 24, 96, 52, 8, 'dark') + r(20, 32, 80, 36, 4, 'glass') + t(60, 57, '--:--', 20) + bad(102, 26), front(light(72, 'lit') + light(60, 'lit') + yes(56, 62)), '要用时，机器能开起来', 'The machine comes on when you need it'],
    pstore: [front(p('M40 60q8-8 16 0t16 0', 'redl') + bad(60, 74)), front(yes(56, 62)), '再用时，水没有怪味，机器不漏', 'When you use it again, the water smells fine and nothing leaks'],
    pclean: [front([[50, 52], [62, 58], [54, 70], [66, 74], [44, 66]].map(a => c(a[0], a[1], 3, 'cof')).join('')) + cloth(76, 60), front(yes(56, 62)), '各处干净，没有旧胶囊', 'Everything is clean and no old pod is inside']
  });

  // --- parts and words ---
  Object.assign(L.PART.coffee, {
    pod: ['放胶囊的地方。机器在这里刺破胶囊，让热水冲过咖啡。', 'Where the pod or capsule goes. The machine pierces it here and runs hot water through the coffee.'],
    needle: ['很尖的小针，上下各一处。上面的让水进去，下面的让咖啡出来。', 'Small sharp needles above and below the pod. The upper one lets water in, the lower one lets coffee out.'],
    lever: ['打开和合上机器的把手。放好胶囊后，要合到底。', 'Opens and closes the machine. Close it all the way after you put a pod in.'],
    used: ['接用过的胶囊的盒子，满了要倒。', 'Catches the used capsules. Empty it when it is full.'],
    carafe: ['煮一壶咖啡用的玻璃壶，放在保温盘上。上面是放滤纸的滤杯。', 'The jug for a whole pot. It stands on the hot plate, under the drawer for the paper filter.'],
    frother: ['单独的打奶杯，放在机器旁边的底座上，里面有搅拌头。', 'A separate jug for milk with a whisk inside. It stands on a base beside the machine.']
  });
  const small = (d, z, x, y) => g(x, y, d, z);
  L.WORD.push(
    ['coffee', /胶囊座/, /pod holder|\bholder\b/i, '胶囊座', 'Pod holder', '放胶囊的小杯，可以从机器里取出来洗。底部有一根尖针。', 'The small cup the pod sits in. It comes out for washing and has a sharp needle in its bottom.', () => small(holder(0, 0), .9, 7, 9)],
    ['coffee', /刺针/, /needle/i, '刺针', 'Needles', '刺穿胶囊的尖针，胶囊上面和下面各一处。', 'The sharp points that pierce the pod, one above it and one below.', () => small(needle(0, 0) + needle(0, 40, 1) + r(-20, -8, 40, 8, 2, 'mid') + r(-20, 40, 40, 6, 2, 'dark'), .8, 28, 8)],
    ['coffee', /漏斗/, /funnel/i, '漏斗', 'Funnel', '套在胶囊座下面的小零件，咖啡从这里流进杯子。用手一拔就下来。', 'The small part under the pod holder that guides coffee into the mug. It pulls off by hand.', () => small(funnel(0, 0), 1.4, 7, 6)],
    ['coffee', /废胶囊盒/, /capsule container/i, '废胶囊盒', 'Used capsule container', '接用过的胶囊的盒子，可以抽出来倒。', 'The box that catches used capsules. It slides out.', () => p('M8 12h40l-4 28H12z') + small(kcup(0, 0, 'cof'), .7, 28, 18)],
    ['coffee', /止滴口/, /drip stop/i, '止滴口', 'Drip stop', '滤杯底下的小活门。拿开咖啡壶时，它把咖啡挡住。', 'The small valve under the filter drawer. It holds the coffee back when you take the carafe away.', () => p('M10 8h40l-8 20H18z', 'mid') + c(30, 32, 5, 'red')],
    ['coffee', /搅拌头/, /whisk/i, '搅拌头', 'Whisk', '打奶杯里会转的小零件，靠磁力带动，可以取出来洗。', 'The small part that turns in the milk. It lifts out for washing.', () => whisk(28, 4)],
    ['coffee', /Lungo/, /\bLungo\b/, 'Lungo 键', 'Lungo button', '大杯键，出约 110 毫升。旁边的 Espresso 键出约 40 毫升。', 'The large cup button, about 3.7 oz. Espresso next to it gives about 1.35 oz.', () => c(16, 26, 9) + c(40, 26, 14, 'act')]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
