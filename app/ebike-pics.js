// Drawings for e-bikes: the repair steps, what each problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a maker's page.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./ebike-models.js') : root.EbikeAtlas;
  if (!X || !X.H || !L || !P || !A || !A.BIKE) return;
  const { p, c, r, t, g, arrow, turn, yes, bad, clock, drop, cloth, bottle, wall, gauge } = X.H, D = X.D;

  // --- pieces ---
  const tire = (x, y, q, k = '') => c(x, y, q, 'dark') + c(x, y, q * .72) + p(Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI + .3, u = Math.cos(a) * q * .7, v = Math.sin(a) * q * .7; return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), 'th') + c(x, y, q * .24, k || 'mid');
  // A bike seen from its chain side, about 100 wide and 70 high. hub = the colour of the motor, pack = the colour of the battery.
  const bike = (x, y, z = 1, { hub = 'mid', pack = 'act', fold = 0 } = {}) => g(x, y, tire(19, 51, 17, hub) + tire(83, 51, 17) + p('M19 51L42 50L36 24M19 51L38 30', 'l') + (fold ? p('M36 28L58 42L74 24', 'thick') + r(55, 34, 6, 13, 1, 'red') : p('M42 50L74 26M37 28L73 22', 'thick') + g(48, 41, r(0, -7, 22, 8, 2, pack), 1, -37)) + p('M83 51L74 24L70 4M70 4l-9 2M70 4l3-3') + p('M36 24L33 14') + r(24, 9, 18, 6, 3, 'dark') + c(42, 50, 5, 'dark') + p('M42 50l7 9M45 59h9'), z);
  const pack = (x, y, k = 'dark') => r(x, y, 78, 34, 6, k) + r(x + 8, y - 7, 26, 9, 4, 'mid') + r(x + 60, y + 9, 10, 16, 2, 'lit'), packs = (x, y, s = 1) => g(x, y, pack(0, 0), s);
  const brick = (x, y, k) => p(`M${x - 20} ${y + 14}h20`, 'cable') + r(x, y, 56, 30, 5, 'dark') + p(`M${x + 10} ${y + 9}h16M${x + 10} ${y + 15}h16M${x + 10} ${y + 21}h16`, 'w') + p(`M${x + 56} ${y + 15}h20`, 'cable') + (k ? c(x + 43, y + 15, 7, k) : c(x + 43, y + 15, 7, 'mid'));
  // The two halves of a quick plug, with the arrows that have to meet.
  const quick = (x, y, k = 'ok', gap = 26) => p(`M${x - 34} ${y}h34`, 'cable') + r(x, y - 9, 30, 18, 4, k) + p(`M${x + 15} ${y - 5}l7 5-7 5`, 'w') + p(`M${x + 30} ${y - 4}h7M${x + 30} ${y + 4}h7`) + r(x + 30 + gap, y - 10, 30, 20, 4, k) + p(`M${x + 53 + gap} ${y - 5}l-7 5 7 5`, 'w') + p(`M${x + 60 + gap} ${y}h34`, 'cable');
  const plugged = (extra, k) => g(0, 0, extra) + quick(128, 78, k, 16) + arrow(132, 54, 150, 54) + arrow(196, 54, 178, 54);
  // A handlebar grip with its brake lever, seen from above. gap = room between the two.
  const grip = (x, y, gap, k = 'mid') => r(x, y, 86, 14, 6, 'dark') + r(x - 34, y + 3, 36, 8, 2) + r(x - 14, y - 3, 14, 22, 3, 'mid') + p(`M${x - 6} ${y + 20}L${x + 14} ${y + 16 + gap}L${x + 80} ${y + 14 + gap}`, 'thick') + (k === 'red' ? c(x + 60, y + 15, 8, 'ban') : '');
  const disc = (x, y, q = 28) => c(x, y, q, 'mid') + c(x, y, q * .62) + p([0, 1, 2, 3, 4].map(i => { const a = i / 5 * Math.PI * 2; return `M${x} ${y}L${(x + Math.cos(a) * q * .66).toFixed(1)} ${(y + Math.sin(a) * q * .66).toFixed(1)}`; }).join('')) + c(x, y, q * .16, 'dark'), caliper = (x, y, a = 0) => g(x, y, r(-10, -13, 20, 26, 4, 'dark') + c(0, -6, 2, 'lit') + c(0, 6, 2, 'lit'), 1, a);
  // Two brake pads with their backing plates, seen from above, with the disc between them. w = how thick the pad material is.
  const pads = (x, y, w, k = 'act') => r(x - 2.5, y - 8, 5, 74, 1, 'mid') + r(x - 6 - w, y, w, 44, 1, k) + r(x - 12 - w, y - 3, 6, 50, 1, 'dark') + r(x + 6, y, w, 44, 1, k) + r(x + 6 + w, y - 3, 6, 50, 1, 'dark');
  const screen = (x, y, s, k = 'glass', w = 78, z = 17) => r(x, y, w, 50, 8, 'dark') + r(x + 7, y + 7, w - 14, 36, 3, k) + (s ? t(x + w / 2, y + 31, s, z) : ''), pad3 = (x, y, on) => r(x, y, 28, 66, 8, 'dark') + [['+', 15], ['⏻', 35], ['−', 55]].map(([s, d], i) => r(x + 5, y + d - 9, 18, 16, 4, on === i ? 'lit' : 'b') + (i === 1 ? c(x + 14, y + d - 1, 4, 'th').replace('/>', ' fill="none"/>') + p(`M${x + 14} ${y + d - 7}v5`, 'th') : p(`M${x + 9} ${y + d - 1}h10` + (i ? '' : `M${x + 14} ${y + d - 6}v10`), 'th'))).join('');
  const finger = (x, y) => p(`M${x} ${y + 36}V${y}q0-6 5-6t5 6v14l14 4q6 2 4 9l-3 9z`), hot = (x, y) => p(`M${x} ${y}q5 5 0 10t0 10M${x + 9} ${y}q5 5 0 10t0 10M${x + 18} ${y}q5 5 0 10t0 10`, 'redl'), snow = (x, y, q = 11) => p([0, 60, 120].map(a => { const u = Math.cos(a * Math.PI / 180) * q, v = Math.sin(a * Math.PI / 180) * q; return `M${(x - u).toFixed(1)} ${(y - v).toFixed(1)}L${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`; }).join(''), 'flow');
  const cone = (x, y) => p(`M${x} ${y}l9-26h6l9 26z`, 'red') + p(`M${x + 5} ${y - 13}h14`, 'w3') + r(x - 4, y, 32, 5, 2, 'dark'), rocker = (x, y, on) => r(x, y, 40, 58, 6, 'dark') + r(x + 9, y + 9, 22, 40, 3) + r(x + 9, y + (on ? 9 : 29), 22, 20, 3, on ? 'lit' : 'mid') + t(x + 20, y + 24, 'I', 13) + t(x + 20, y + 45, 'O', 13), keyed = (x, y, a = 0) => g(x, y, c(0, 0, 9, 'lit') + c(-2, 0, 2.500, 'dark') + p('M9 0h22v6M24 0v5', 'thick'), 1, a);
  const port = (x, y, wet) => c(x, y, 22, 'dark') + c(x, y, 13, 'mid') + c(x, y, 4, 'dark') + (wet ? drop(x - 9, y + 5, .7) + drop(x + 10, y - 2, .7) : ''), degrees = s => (s.match(/\d+(?:[–-]\d+)?°C/) || [''])[0], folds = m => !!(m && m.shape === 'fold');
  // Each maker writes its codes in its own way: E007, a bare 21, or E21.
  const coded = m => m && m.brand === 'Rad Power Bikes' ? '21' : !m || m.brand !== 'Aventon' ? 'E007' : /3$/.test(m.id) ? 'E21' : '21', stars = (x, y) => [0, 1, 2, 3].map(i => c(x + i * 11, y, 3.2, 'dark')).join('');
  // The five lights of the assist level, 0 to 4, with those that flash.
  const lamps = (on, x = 14, y = 40, d = 26) => r(x - 6, y - 14, d * 5 + 4, 48, 6, 'dark') + [0, 1, 2, 3, 4].map(i => c(x + 9 + i * d, y + 2, 7, on.includes(i) ? 'red' : 'mid') + t(x + 9 + i * d, y + 27, i, 12, 'w')).join('');
  // A padlock. shut = locked.
  const padlock = (x, y, shut) => p(shut ? `M${x + 6} ${y}v-9a9 9 0 0 1 18 0v9` : `M${x + 6} ${y}v-9a9 9 0 0 1 18 0v2`, 'l') + r(x, y, 30, 24, 4, shut ? 'red' : 'ok') + c(x + 15, y + 11, 3, 'dark');

  Object.assign(D, {
    ebcheck: () => packs(14, 40) + yes(100, 26) + p('M136 44q34-16 78 0v30q-40 14-78 0z', 'red') + p('M150 52l14 8-6 10M190 48l-10 12 12 8', 'w') + drop(226, 60, .9) + bad(218, 26),
    ebrocker: () => rocker(30, 24, 1) + arrow(84, 72, 84, 38) + pad3(124, 20, 1) + finger(146, 56) + screen(178, 28, '52V', 'glass', 56, 14),
    ebkey: () => c(42, 54, 24, 'mid') + r(39, 42, 6, 24, 2, 'dark') + turn(42, 54, 34) + pad3(110, 20, 1) + finger(132, 56) + screen(166, 28, '', 'lit', 64),
    ebkeypull: () => c(36, 54, 23, 'mid') + r(33, 42, 6, 24, 2, 'dark') + turn(36, 54, 32) + arrow(74, 54, 92, 54) + keyed(100, 54) + pad3(144, 20, 1) + finger(166, 56) + screen(184, 28, '', 'lit', 50),
    eblabel: () => g(16, 36, pack(0, 0), 1.300) + r(28, 48, 72, 22, 2) + t(64, 64, '…1304', 14) + c(64, 59, 32, 'ringo') + p('M88 82l16 16', 'thick') + t(166, 74, '?', 42, 'v') + p('M200 90q-8-14 6-20 0 8 6 8 6-8 2-16 16 10 8 28z', 'red'),
    eblamps: () => lamps([0, 2]) + arrow(150, 54, 172, 54) + r(180, 26, 44, 56, 6, 'dark') + c(202, 54, 13, 'glass') + c(202, 54, 6, 'dark'),
    ebtension: () => p('M20 30H200M20 74q40 0 74-18t106 18', 'th') + c(24, 52, 20, 'mid') + c(206, 52, 20, 'mid') + c(24, 52, 5, 'dark') + c(206, 52, 5, 'dark') + c(94, 62, 11, 'lit') + p('M94 62l22 30', 'thick') + arrow(94, 100, 94, 80),
    ebfold: s => bike(6, 24, .98, { fold: 1 }) + p('M122 78L160 50', 'thick') + p('M236 78L196 50', 'thick') + r(154, 42, 12, 12, 1, 'lit') + r(190, 42, 12, 12, 1, 'lit') + arrow(150, 26, 172, 34) + arrow(206, 26, 184, 34) + p('M166 45h7M166 51h7M183 45h7M183 51h7'),
    ebseat: () => p('M14 86L118 34', 'thick') + g(38, 60, pack(0, 0), .8, -26) + arrow(78, 14, 86, 32) + bike(138, 26, .95) + yes(222, 16),
    ebfull: s => brick(30, 40, 'ok') + g(108, 38, pack(0, 0), .8) + clock(204, 44, (/(\d+–\d+) 小时/.exec(s) || ['', ''])[1] ? /(\d+–\d+) 小时/.exec(s)[1] + ' h' : '', 22),
    ebplug: () => plugged(screen(16, 14, '', 'glass', 58) + p('M46 64q4 16 30 14h18', 'cable')),
    ebpasplug: () => plugged(c(48, 48, 26, 'mid') + c(48, 48, 15) + c(48, 48, 6, 'dark') + p('M48 48l26 30', 'thick') + r(26, 14, 16, 10, 2, 'lit') + p('M34 24q-26 60 60 54', 'cable')),
    ebthrplug: () => plugged(r(16, 26, 70, 16, 7, 'dark') + r(62, 22, 12, 24, 3, 'mid') + p('M64 46l-14 14', 'thick') + p('M70 46q2 32 24 32', 'cable') + finger(40, 56)),
    ebmotorplug: () => plugged(tire(48, 50, 38, 'act') + p('M48 50q24 6 28 26l18 2', 'cable'), 'dark'),
    ebscreen: (s, m) => screen(14, 28, coded(m), 'red', 64, 15) + screen(88, 28, 'OFF', 'glass', 64, 16) + screen(162, 28, '20', 'glass', 64, 20) + t(46, 100, '1', 14, 'v') + t(120, 100, '2', 14, 'v') + t(194, 100, '3', 14, 'v'),
    ebassist: (s, m) => pad3(28, 22, 0) + finger(50, 36) + arrow(92, 54, 118, 54) + screen(132, 28, /ECO/.test(s) || (m && !/^(xp3|level2|rad.*)$/.test(m.id)) ? 'ECO' : '1', 'glass', 84, 22) + yes(224, 24),
    eblever: () => g(38, 24, grip(0, 0, 4), .8) + arrow(74, 82, 74, 54) + p('M120 16v80', 'th') + g(160, 24, grip(0, 0, 24), .8) + arrow(196, 64, 196, 92),
    ebtest: () => c(50, 46, 14, 'dark') + p('M50 46l22 26M66 74h18M50 46L30 20M22 18h16', 'thick') + turn(50, 46, 30) + p('M116 18v74', 'th') + r(138, 38, 70, 16, 7, 'dark') + r(184, 34, 12, 24, 3, 'mid') + p('M186 58l-14 14', 'thick') + arrow(196, 84, 176, 80) + t(50, 104, '1', 14, 'v') + t(172, 104, '2', 14, 'v'),
    ebcodes: (s, m) => screen(18, 22, /W/.test(s) ? 'W01' : coded(m), 'red', 84, 20) + arrow(108, 47, 132, 47) + r(142, 16, 82, 66, 4) + p('M150 30h40M150 44h60M150 58h52M150 70h30', 'th') + p('M196 74l22-22 6 6-22 22-8 2z', 'lit'),
    ebcool: (s, m) => screen(14, 28, m && m.brand !== 'Lectric' ? '!' : 'HOT', 'red', 70, 18) + hot(30, 2) + arrow(92, 52, 112, 52) + tire(146, 56, 28, 'act') + p('M182 40q10-8 20 0M182 54q10-8 20 0M182 68q10-8 20 0', 'flow') + clock(220, 28, '', 14),
    eblight: () => brick(24, 6, '') + brick(24, 40, 'ok') + brick(24, 74, 'red') + t(144, 26, '1', 14, 'v') + t(144, 60, '2', 14, 'v') + t(144, 94, '3', 14, 'v') + wall(180, 34),
    eboutlet: () => brick(26, 20, 'ok') + arrow(108, 60, 132, 60) + wall(138, 32) + yes(186, 30) + r(20, 74, 92, 20, 4) + p('M36 80v8M58 80v8M80 80v8', 'thick') + p('M30 100L104 66', 'banl') + p('M196 92q-14-22 8-22t10 20', 'cable') + p('M184 98L228 64', 'banl'),
    ebroom: s => snow(24, 30) + snow(44, 56, 8) + arrow(56, 74, 84, 74) + p('M88 54L132 14l44 40M98 50v48h68V50', 'l') + g(110, 66, pack(0, 0), .6) + t(208, 62, degrees(s).split('–').pop() ? degrees(s) : '20°C', 15, 'v'),
    ebport: (s, m) => port(46, 50, 1) + bad(80, 24) + (folds(m) || /换一个口/.test(s) ? port(126, 50) + yes(158, 24) + g(170, 62, pack(0, 0), .75) : g(110, 40, pack(0, 0), .95) + port(198, 56).replace('r="22"', 'r="17"') + yes(222, 26)),
    ebunplug: () => brick(26, 40, 'red') + arrow(122, 82, 92, 82) + wall(122, 34) + c(202, 54, 28, 'ban') + g(183, 46, pack(0, 0), .48) + p('M182 34L222 74', 'banl'),
    ebdrop: () => snow(32, 20, 12) + p('M14 94V44M14 94h48', 'l') + p('M18 54l14 8 14 16 14 10', 'go') + p('M92 94V24M92 94h48', 'l') + p('M96 34q24 14 42 40', 'go') + p('M170 94V24M170 94h48', 'l') + p('M174 34h18v44h22', 'redl') + t(38, 108, '1', 13, 'v') + t(116, 108, '2', 13, 'v') + t(194, 108, '3', 13, 'v'),
    ebpump: () => tire(54, 56, 38) + r(116, 40, 14, 50, 3, 'mid') + p('M123 40V18M108 18h30', 'thick') + arrow(150, 16, 150, 44) + p('M116 86q-20 10-32 4', 'cable') + c(196, 54, 24) + gauge(196, 54, 24, 40, 'PSI'),
    ebspin: () => tire(60, 56, 38, 'act') + turn(60, 56, 50) + p('M130 12v84', 'th') + disc(184, 54, 34) + caliper(212, 34, 42) + p('M206 16l8 8M222 20l-6 8', 'redl'),
    eblow: () => pad3(18, 22, 2) + arrow(66, 38, 66, 72) + bike(86, 26, 1.05) + r(190, 20, 34, 26, 3, 'mid') + p('M196 20v-6h22v6', 'l') + p('M186 50L228 14', 'banl') + p('M190 92l38-26v26z', 'mid'),
    ebsqueeze: () => g(38, 14, grip(0, 0, 24), .8) + yes(20, 48) + p('M120 8v52', 'th') + g(160, 14, grip(0, 0, 1, 'red'), .8) + bad(224, 50) + arrow(60, 86, 104, 86) + p('M112 100h70', 'l') + cone(130, 94),
    ebwhen: () => clock(38, 42, '', 24) + t(38, 98, '1', 14, 'v') + g(76, 18, grip(34, 8, 4), .62) + p('M92 62l-8 8M106 64v10M120 62l8 8', 'redl') + t(114, 98, '2', 14, 'v') + disc(194, 44, 26) + caliper(216, 26, 42) + p('M184 6q-10 2-14 10M178 78q-10-2-12-10', 'redl') + t(194, 98, '3', 14, 'v'),
    ebbed: () => bike(10, 24, .95) + arrow(112, 78, 142, 78) + cone(152, 84) + t(190, 34, '10–30 ×', 15, 'v'),
    ebwipe: () => disc(60, 54, 38) + g(74, 34, cloth(0, 0)) + turn(60, 54, 48) + bottle(144, 26) + t(156, 104, 'IPA', 13, 'v') + clock(204, 40, '', 18) + finger(196, 66) + p('M184 106L226 66', 'banl'),
    ebpads: s => { const n = (/(\d\.\d) ?毫米/.exec(s) || ['', ''])[1]; return pads(56, 26, 13) + yes(98, 24) + pads(156, 26, 3, 'red') + bad(192, 24) + (n ? t(200, 80, '< ' + n + ' mm', 12, 'v') : ''); },
    ebshop: () => disc(50, 50, 32) + caliper(76, 30, 42) + arrow(94, 54, 120, 54) + p('M130 46l10-24h76l10 24z', 'red') + r(136, 46, 84, 46, 2) + r(146, 58, 24, 34, 1, 'dark') + g(178, 58, bike(0, 0, .36)),
    ebpress: () => g(16, 40, pack(0, 0), 1) + c(76, 60, 8, 'ok') + finger(76, 62) + arrow(112, 60, 132, 60) + pad3(142, 20, 1) + finger(164, 56) + screen(186, 28, '', 'lit', 48),
    ebpower: () => pad3(40, 20, 1) + finger(62, 56) + arrow(104, 54, 130, 54) + screen(142, 28, '', 'lit', 78),
    ebport1: () => g(14, 34, pack(0, 0), 1) + arrow(104, 52, 124, 52) + port(152, 50, 1) + bad(178, 24) + port(206, 50).replace('r="22"', 'r="20"') + yes(226, 24),
    ebthrback: () => g(12, 30, r(0, 6, 72, 16, 7, 'dark') + r(48, 2, 12, 24, 3, 'mid') + p('M50 26l-16 6', 'thick')) + arrow(94, 46, 114, 46) + g(124, 30, r(0, 6, 72, 16, 7, 'dark') + r(48, 2, 12, 24, 3, 'mid') + p('M50 26l-4 22', 'thick')) + turn(172, 60, 18) + yes(216, 26) + finger(38, 64),
    ebjam: () => tire(66, 56, 40) + p('M22 18q24 14 40 34q16 10 34 0', 'redl') + p('M88 22l14-10M96 28l16-6', 'redl') + bad(120, 24) + arrow(126, 60, 146, 60) + tire(196, 56, 28) + turn(196, 56, 38),
    ebletter: () => screen(20, 28, 'E21', 'red', 84, 22) + screen(136, 28, 'W02', 'lit', 84, 22) + c(47, 53, 13, 'ringo') + c(162, 53, 14, 'ringo'),
    ebapp: () => r(22, 12, 46, 84, 7, 'dark') + r(27, 20, 36, 66, 2, 'glass') + p('M45 34v22M36 48l9 9 9-9M34 66h22') + arrow(82, 54, 110, 54) + screen(120, 28, '', 'glass', 90) + p('M146 40h10v10h-10zM174 40h10v10h-10zM146 58h10v8h-10zM166 54h8M174 62h10', 'l') + yes(222, 26),
    ebkinds: () => g(18, 22, grip(20, 0, 20), .8) + r(6, 25, 14, 11, 3, 'lit') + p('M10 25v11M15 25v11M6 30H-4', 'th') + p('M120 12v88', 'th') + g(150, 22, grip(20, 0, 20), .8) + r(140, 8, 32, 13, 3, 'act') + p('M142 24q-14 4-14 30', 'thick') + t(60, 104, '1', 14, 'v') + t(186, 104, '2', 14, 'v'),
    ebbarrel: () => g(56, 24, grip(20, 0, 20), 1) + r(26, 30, 18, 14, 3, 'lit') + p('M30 30v14M35 30v14M40 30v14M26 37H4', 'th') + turn(35, 37, 20) + arrow(188, 86, 188, 62) + yes(216, 26),
    ebcuthow: () => screen(8, 20, '', 'dark', 52) + screen(66, 20, '20', 'glass', 52, 15) + screen(124, 20, '', 'glass', 52) + p('M134 56a16 16 0 0 1 32 0') + p('M150 56l12-10', 'needle') + screen(182, 20, 'HOT', 'red', 52, 13) + [34, 92, 150, 208].map((x, i) => t(x, 92, i + 1, 14, 'v')).join(''),

    // Lines of the plain lists
    eblimit: s => p('M20 80a44 44 0 0 1 88 0z') + p('M64 78l30-26', 'needle') + c(64, 78, 5, 'dark') + c(160, 48, 30, 'ban') + t(160, 56, /最高 28/.test(s) ? '28' : '20', 24) + t(210, 54, 'mph', 14, 'v'),
    ebclass: () => screen(16, 26, '20 → 28', 'glass', 104, 17) + arrow(128, 50, 150, 50) + r(160, 16, 60, 70, 4) + p('M170 30h40M170 42h40M170 54h26', 'th') + t(190, 78, '§', 18, 'v'),
    ebthrlimit: () => r(16, 36, 74, 16, 7, 'dark') + r(64, 32, 12, 24, 3, 'mid') + p('M66 56l-14 14', 'thick') + t(120, 52, '≤ 20', 20, 'v') + c(180, 46, 13, 'dark') + p('M180 46l20 24M194 72h16', 'thick') + turn(180, 46, 26),
    ebnomod: () => screen(20, 30, '35+', 'red', 80, 20) + p('M14 92L108 18', 'banl') + disc(170, 52, 30) + p('M206 26l10-8M212 40l12-3M206 78l10 8', 'redl'),
    ebwalk: () => bike(80, 28, 1.05) + c(56, 26, 9) + p('M56 35v28l-12 30M56 63l12 30M56 44l24 0', 'thick') + arrow(196, 82, 226, 82),
    ebfront: () => bike(14, 22, 1.1) + c(105, 78, 24, 'ringo') + p('M160 20v44', 'thick') + r(150, 58, 20, 18, 4, 'mid') + turn(160, 66, 26) + yes(212, 40),
    ebrear: () => tire(56, 54, 40, 'red') + p('M56 54q26 6 34 28h20', 'cable') + arrow(118, 52, 138, 52) + p('M146 46l10-24h60l10 24z', 'red') + r(152, 46, 68, 46, 2) + r(164, 58, 22, 34, 1, 'dark') + p('M198 62v16M190 70h16', 'thick'),
    ebtube: () => tire(56, 54, 38) + p('M88 34q18-4 22-16M94 46h20', 'flow') + g(84, 40, p('M0 0L14-10', 'thick')) + p('M150 54a34 26 0 1 0 68 0a34 26 0 1 0-68 0', 'plas') + r(196, 24, 20, 14, 3, 'red'),
    ebdry: () => bike(10, 22, 1) + g(74, 30, cloth(0, 0)) + drop(30, 14, .8) + drop(54, 8, .7) + arrow(124, 54, 146, 54) + g(152, 42, pack(0, 0), .85) + g(180, 26, cloth(0, 0), .8),
    ebairdry: () => port(50, 52, 1) + arrow(84, 52, 106, 52) + port(140, 52) + p('M174 36q10-8 20 0M174 50q10-8 20 0M174 64q10-8 20 0', 'flow') + clock(218, 40, '', 14),
    ebnowet: () => port(34, 40, 1) + brick(80, 26, 'red') + p('M12 88L150 8', 'banl') + p('M160 12v84', 'th') + g(172, 62, pack(0, 0), .72) + arrow(200, 18, 200, 48),
    ebhose: () => bike(14, 24, 1) + p('M150 26l28 10-4 10-28-8z', 'dark') + p('M142 34q-18 4-34 18M142 38q-14 10-28 24', 'flow') + p('M120 92L198 14', 'banl') + r(206, 44, 24, 30, 4, 'water') + p('M206 44q12-16 24 0', 'l'),
    ebdrown: () => bike(66, 12, 1.05, { pack: 'red' }) + X.H.wave(20, 58, 200, 40) + bad(210, 26),
    ebsixty: s => r(14, 32, 72, 44, 6) + r(86, 46, 7, 16, 2, 'dark') + r(18, 36, /75%/.test(s) ? 48 : 38, 36, 3, 'ok') + t(52, 102, /75%/.test(s) ? '75%' : /40–70%/.test(s) ? '40–70%' : '60%', 20, 'v') + p('M112 100L226 62', 'thick') + g(140, 34, pack(0, 0), .8, -18) + arrow(118, 56, 112, 22),
    ebpackoff: () => g(20, 34, pack(0, 0), 1.200) + c(96, 58, 9, 'mid') + finger(96, 60) + clock(172, 48, '3 s', 22),
    ebpull: () => g(38, 40, pack(0, 0), 1.200) + arrow(46, 30, 46, 10) + arrow(118, 30, 118, 10) + p('M20 86L160 86', 'thick') + yes(196, 50),
    ebmenu: s => pad3(24, 22, 0) + r(29, 68, 18, 16, 4, 'lit') + t(38, 81, '−', 14) + arrow(66, 54, 92, 54) + screen(104, 26, '', 'glass', 100) + padlock(138, 48, 0),
    ebpop: () => p('M14 92L128 34', 'thick') + g(38, 50, pack(0, 0), .8, -27) + arrow(66, 38, 60, 14) + p('M136 80q0-10 12-10h48q14 0 14 12v14h-60q-14 0-14-16z') + g(140, 36, pack(0, 0), .8) + yes(222, 26),
    ebwheellock: () => tire(56, 56, 40) + padlock(41, 48, 1) + arrow(108, 54, 128, 54) + screen(138, 28, '', 'red', 84) + padlock(165, 46, 1),
    ebroll: () => bike(66, 26, 1.05) + arrow(56, 60, 24, 60) + arrow(184, 60, 216, 60),
    ebpass: () => screen(24, 26, '', 'glass', 96) + stars(55, 51) + arrow(132, 52, 156, 52) + padlock(178, 46, 0) + yes(222, 26),
    ebaskaventon: (s, m) => screen(20, 28, m && m.id === 'aventure2' ? '28' : '20', 'glass', 80, 24) + t(130, 66, '?', 34, 'v') + p('M168 26h48q6 0 6 6v30q0 6-6 6h-26l-12 14v-14h-10q-6 0-6-6V32q0-6 6-6z') + p('M172 40h40M172 52h28', 'th'),
    ebsinch: () => bike(10, 26, 1, { fold: 1 }) + p('M112 46h18M116 60h20M112 74h18', 'redl') + p('M12 98L128 16', 'banl') + disc(184, 50, 26) + caliper(206, 24, 42),
    ebshelf: () => p('M20 50L70 12l50 38M30 46v52h80V46', 'l') + g(42, 66, pack(0, 0), .72) + c(70, 34, 8, 'lit') + c(174, 50, 32, 'ban') + r(160, 32, 28, 40, 2, 'mid') + p('M164 66q-4-16 10-24q14 10 10 24z', 'red') + p('M152 28L196 72', 'banl'),
    ebmonths: s => r(24, 20, 70, 66, 5) + r(24, 20, 70, 16, 4, 'red') + t(59, 70, (/([\d–]+) 个月/.exec(s) || ['', '2–3'])[1], 24) + arrow(104, 54, 128, 54) + g(138, 36, r(0, 0, 70, 38, 6) + r(70, 12, 7, 14, 2, 'dark') + r(4, 4, 38, 30, 3, 'ok')),
    ebdeadpack: () => g(20, 38, r(0, 0, 80, 42, 6) + r(80, 13, 8, 16, 2, 'dark') + r(4, 4, 8, 34, 2, 'red')) + brick(140, 42, 'red') + p('M126 96L222 16', 'banl'),
    ebright: () => brick(28, 26, 'ok') + g(40, 72, pack(0, 0), .7) + yes(110, 70) + brick(150, 26, '') + t(178, 84, '?', 22, 'v') + p('M136 72L216 14', 'banl'),
    ebawake: s => p('M16 52L62 14l46 38M26 48v48h72V48', 'l') + g(38, 62, brick(14, 0, 'red'), .62) + c(150, 34, 10) + p('M132 78q0-32 18-32t18 32z') + c(146, 33, 1.500, 'dark') + c(154, 33, 1.500, 'dark') + t(206, 60, degrees(s) || '20°C', 13, 'v'),
    ebunplug1: () => brick(26, 40, 'ok') + arrow(126, 78, 96, 78) + wall(130, 34) + clock(204, 44, '1 h', 22),
    ebhotbrick: () => brick(34, 48, 'red') + hot(44, 14) + arrow(150, 32, 118, 32) + wall(156, 40) + bad(214, 60),
    ebshift: () => c(56, 54, 22, 'mid') + c(56, 54, 14) + c(56, 54, 5, 'dark') + p('M56 32H150M56 76L150 66', 'th') + c(156, 50, 17, 'dark') + p('M156 50l16 26M166 78h14', 'thick') + turn(156, 50, 30),
    ebhanger: () => p('M60 10v36', 'thick') + r(55, 44, 10, 44, 3, 'dark') + yes(94, 26) + p('M160 10v36', 'thick') + g(160, 44, r(-5, 0, 10, 44, 3, 'red'), 1, 24) + bad(204, 26),
    ebguard: () => p('M40 26v36q0 14 14 14h30', 'thick') + r(92, 40, 12, 46, 3, 'dark') + arrow(66, 50, 42, 50) + c(150, 52, 26, 'mid') + c(150, 52, 8, 'dark') + p('M186 26v52h-22', 'thick') + yes(214, 26),
    ebchain: () => p('M20 40h110', 'th') + [26, 46, 66, 86, 106].map(x => r(x, 34, 16, 12, 6, 'mid')).join('') + drop(66, 22, .9, 'oil') + g(124, 54, cloth(0, 0)) + bottle(186, 26, 'lit'),
    ebrecalls: () => g(22, 34, pack(0, 0), 1.3) + r(34, 48, 64, 18, 2) + t(66, 61, 'RP-1304', 12) + p('M50 100q-8-14 6-20 0 8 6 8 6-8 2-16 16 10 8 28z', 'red') + bad(136, 28) + brick(160, 42, 'red') + p('M150 90L228 24', 'banl'),
    ebsearch: () => c(70, 48, 28, 'glass') + p('M90 68l24 24', 'thick') + bike(47, 32, .46) + r(140, 20, 80, 62, 5) + p('M150 36h48M150 50h58M150 64h36', 'th'),
    ebserial: () => g(18, 34, pack(0, 0), 1.150) + r(30, 46, 52, 18, 2) + t(56, 59, '…1304', 12) + c(56, 55, 30, 'ringo') + t(168, 64, '?', 34, 'v') + bike(182, 40, .5),
    ebkeyout: () => c(60, 54, 26, 'mid') + r(57, 40, 6, 28, 2, 'dark') + keyed(110, 54, 180) + turn(60, 54, 38) + arrow(150, 54, 190, 54) + yes(214, 54),
    ebslideout: (s, m) => !folds(m) ? D.ebpop() : p('M20 88L64 54', 'thick') + p('M150 88L104 54', 'thick') + g(74, 42, pack(0, 0), .8, -36) + arrow(96, 60, 160, 16) + finger(188, 44) + p('M176 82L222 34', 'banl'),
    ebcontact: () => g(20, 36, pack(0, 0), 1) + r(98, 42, 10, 8, 1, 'lit') + r(98, 56, 10, 8, 1, 'lit') + yes(120, 26) + g(140, 36, pack(0, 0), .8) + r(203, 42, 10, 7, 1, 'dark') + r(203, 54, 10, 7, 1, 'dark') + drop(222, 58, .8) + bad(224, 24),
    eblockin: (s, m) => folds(m) ? bike(8, 24, 1, { fold: 1 }) + keyed(128, 34) + rocker(182, 26, 1) + arrow(58, 84, 58, 106) : bike(8, 24, 1) + arrow(66, 14, 62, 36) + keyed(140, 54) + yes(206, 54),
    eblatch: () => p('M18 80L58 48', 'thick') + p('M136 80L96 48', 'thick') + r(52, 40, 50, 12, 3, 'dark') + r(70, 30, 14, 32, 3, 'red') + yes(76, 88) + p('M196 96V54M196 48V14M178 14h36', 'thick') + r(188, 44, 16, 14, 3, 'red') + yes(226, 50),
    ebshake: () => p('M20 26h64M52 26v50', 'thick') + arrow(30, 46, 14, 46) + arrow(74, 46, 90, 46) + r(116, 32, 40, 12, 5, 'dark') + p('M136 44v44', 'thick') + arrow(120, 60, 104, 60) + arrow(152, 60, 168, 60) + tire(204, 56, 26),
    ebservice: s => t(60, 62, (/([\d–]+) 英里/.exec(s) || [])[1] ? /([\d–]+) 英里/.exec(s)[1] + ' mi' : '100+ km', 17, 'v') + arrow(110, 54, 130, 54) + g(0, 0, p('M140 46l10-24h68l10 24z', 'red') + r(146, 46, 76, 46, 2) + r(156, 58, 24, 34, 1, 'dark') + p('M202 54v22M194 80h16', 'thick'))
  });

  // --- a drawing for every answer of a question (pairs.js) --- one clear picture each, so that they can be compared.
  const face = (s, k = 'glass', z = 22) => screen(70, 24, s, k, 100, z), lampRow = k => brick(92, 36, k), split = (a, b) => g(26, 30, c(24, 24, 13, 'dark') + p('M24 24l20 24M38 50h16', 'thick')) + (a ? yes : bad)(60, 24) + g(138, 34, r(0, 6, 70, 16, 7, 'dark') + r(46, 2, 12, 24, 3, 'mid') + p('M48 26l-14 14', 'thick')) + (b ? yes : bad)(220, 24);
  const chart = (d, k, more = '') => p('M66 94V16M66 94h108', 'l') + p(d, k) + more;
  const N = {
    ebFine: () => g(68, 32, pack(0, 0), 1.35) + yes(196, 28), ebHurt: () => p('M62 40q56-24 116 0v42q-60 22-116 0z', 'red') + p('M84 50l18 12-8 16M150 46l-14 18 16 10', 'w') + drop(204, 66, 1.1) + bad(204, 24),
    ebCode: () => face('!', 'red', 30), ebE7: () => face('E007', 'red'), ebOff: () => face('OFF'), ebNormal: () => face('20', 'glass', 28), ebBlack: () => face('', 'dark'), ebHot: () => face('HOT', 'red'), ebE3: () => face('E003', 'red'), ebE6: () => face('E006', 'red'), ebE8: () => face('E008', 'red'), ebE10: () => face('E010', 'red'), ebE9: () => face('E009', 'red'),
    ebThree: () => g(56, 34, pack(0, 0), 1.500) + r(68, 48, 90, 26, 2) + t(113, 66, '…1304', 17) + bad(196, 24), ebOther: () => g(56, 34, pack(0, 0), 1.500) + r(68, 48, 90, 26, 2) + p('M78 56h60M78 66h44', 'th') + yes(196, 24),
    ebL0: () => lamps([0], 58), ebL1: () => lamps([1], 58), ebL2: () => lamps([2], 58), ebL02: () => lamps([0, 2], 58), ebLall: () => lamps([0, 1, 2, 3, 4], 58), ebC6: () => face('6', 'red'), ebC15: () => face('15', 'red'), ebC17: () => face('17', 'red'), ebC24: () => face('24', 'red'), ebC34: () => face('34', 'red'), ebCelse: () => face('?', 'red', 28),
    eb21: () => face('21', 'red'), eb22: () => face('22', 'red'), eb23: () => face('23', 'red'), eb25: () => face('25', 'red'), eb26: () => face('26', 'red'), eb27: () => face('27', 'red'), eb30: () => face('30', 'red'), eb29: () => face('29', 'red'), ebE21: () => face('E21', 'red'), ebE23: () => face('E23', 'red'), ebE25: () => face('E25', 'red'), ebE28: () => face('E28', 'red'), ebE30: () => face('E30', 'red'), ebE140: () => face('E140', 'red'), ebE145: () => face('E145', 'red'), ebE29: () => face('E29', 'red'), 
    ebW01: () => face('W01', 'lit'), ebW02: () => face('W02', 'lit'), ebW04: () => face('W04', 'lit'), ebW08: () => face('W08', 'lit'), ebW09: () => face('W09', 'lit'), ebW108: () => face('W108', 'lit'), ebW101: () => face('W101', 'lit'), ebLetE: () => face('E…', 'red', 30), ebLetW: () => face('W…', 'lit', 30), ebLocked: () => face('', 'glass') + padlock(105, 46, 1),
    ebCable: () => g(66, 26, grip(20, 0, 22), 1.150) + r(38, 32, 20, 14, 3, 'lit') + p('M42 32v14M48 32v14M54 32v14M38 39H10', 'th'), ebHose: () => g(66, 26, grip(20, 0, 22), 1.150) + r(60, 10, 44, 15, 3, 'act') + p('M54 38q-22 4-22 50', 'thick'),
    ebNoPedal: () => split(0, 1), ebNoThr: () => split(1, 0), ebNeither: () => split(0, 0),
    ebDarkLamp: () => lampRow(''), ebGreen: () => lampRow('ok') + g(150, 74, r(0, 0, 44, 20, 3) + r(3, 3, 12, 14, 1, 'red')), ebRed: () => lampRow('red') + clock(206, 84, '', 14),
    ebColder: () => snow(104, 30, 16) + snow(144, 58, 11) + g(66, 66, pack(0, 0), .8), ebSlowly: () => chart('M70 28q50 14 100 50', 'go'), ebSudden: () => chart('M70 28h44v46h56', 'redl'),
    ebRoom: () => grip(80, 30, 26) + yes(196, 30), ebTouch: () => grip(80, 30, 1, 'red') + bad(196, 30), ebNew: () => bike(66, 18, 1.1) + p('M196 24v16M188 32h16M210 46v10M205 51h10', 'litl'), ebOnBrake: () => grip(80, 24, 4) + arrow(120, 76, 120, 52) + p('M176 60l10 8M184 48h14M176 36l10-8', 'redl'), ebRub: () => disc(116, 54, 38) + caliper(148, 28, 42) + p('M98 4q-16 4-22 18M88 98q-14-6-18-20', 'redl'),
    ebAtSpeed: () => p('M60 90a60 60 0 0 1 120 0z') + p('M120 88l38-36', 'needle') + c(120, 88, 6, 'dark') + t(120, 58, '20', 20, 'v')
  };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  // One table for every maker's codes. Older and newer Aventon bikes write the same number differently, so their options have ids of their own.
  const CODES = { c3: 'ebE3', c6: 'ebE6', c7: 'ebE7', c8: 'ebE8', c10: 'ebE10', hot: 'ebHot', c9: 'ebE9', a21: 'eb21', a22: 'eb22', a23: 'eb23', a25: 'eb25', a26: 'eb26', a27: 'eb27', a30: 'eb30', a29: 'eb29', e21: 'ebE21', e23: 'ebE23', e25: 'ebE25', e28: 'ebE28', e30: 'ebE30', e140: 'ebE140', e145: 'ebE145', e29: 'ebE29', w1: 'ebW01', w2: 'ebW02', w4: 'ebW04', w8: 'ebW08', w9: 'ebW09', w108: 'ebW108', w0: 'ebW101' }, KINDS = { cable: 'ebCable', oil: 'ebHose' };
  Object.assign(CODES, { a6: 'ebC6', a15: 'ebC15', a17: 'ebC17', a24: 'ebC24', a34: 'ebC34', aelse: 'ebCelse' });
  const TAG = { yes: 'ebThree', no: 'ebOther' };
  for (const k of ['ebdead', 'ebcharge', 'ebrange', 'ebcut', 'ebnomotor', 'ebcode']) P.ONE[k + '/eblabel'] = TAG;
  P.ONE['ebcode/eblamps'] = { l0: 'ebL0', l1: 'ebL1', l2: 'ebL2', l02: 'ebL02', lall: 'ebLall' };
  const HURT = { fine: 'ebFine', bad: 'ebHurt' };
  P.NONE.memory[1] += ' ebnoise/ebtouchxp ebsoft/ebtouchxp';
  Object.assign(P.ONE, {
    'ebdead/ebcheck': HURT, 'ebcharge/ebcheck': HURT, 'ebrange/ebcheck': HURT, 'ebcut/ebcheck': HURT,
    'ebnomotor/ebscreen': { code: 'ebCode', off: 'ebOff', fine: 'ebNormal' }, 'ebnomotor/ebtest': { pedal: 'ebNoPedal', thr: 'ebNoThr', both: 'ebNeither' },
    'ebcode/ebcodes': CODES, 'ebcode/ebletter': { err: 'ebLetE', warn: 'ebLetW', lock: 'ebLocked' }, 'ebnoise/ebkinds': KINDS, 'ebsoft/ebkinds': KINDS, 'ebcharge/eblight': { none: 'ebDarkLamp', green: 'ebGreen', red: 'ebRed' },
    'ebrange/ebdrop': { cold: 'ebColder', slow: 'ebSlowly', sudden: 'ebSudden' }, 'ebnoise/ebsqueeze': { yes: 'ebRoom', no: 'ebTouch' }, 'ebnoise/ebwhen': { new: 'ebNew', brake: 'ebOnBrake', always: 'ebRub' },
    'ebsoft/ebsqueeze': { touch: 'ebTouch', gap: 'ebRoom' }, 'ebcut/ebcuthow': { dark: 'ebBlack', on: 'ebNormal', speed: 'ebAtSpeed', code: 'ebCode' }
  });

  // Which drawing goes with a line of a plain list. The lines that the guided check also uses share its drawing.
  const LINE = {};
  for (const q of [...Object.values(A.BIKE.GUIDED), ...Object.values(A.BIKE.COMMON)]) for (const [, , pic, , head, more, , , o] of (q.steps || q[1].steps)) { LINE[(o && o.tag ? o.tag[0] : '') + head + (more || '')] = pic; if (o && o.say) LINE[o.say[0]] = pic; }
  const RULES = [
    [/^电池背面的标签/, 'eblabel'], [/危险废物/, 'ebdeadpack'], [/^厂家告诉/, 'ebserial'], [/把钥匙转到“关/, 'ebkeyout'], [/^看链条张紧器/, 'ebtension'], [/^链子老是掉/, 'ebshop'],
    [/^(在美国，多数|出厂时最高|最高速度看|手册没写最高)/, 'eblimit'], [/设置里改/, 'ebclass'], [/^能不能改/, 'ebaskaventon'], [/^油门最多/, 'ebthrlimit'], [/^不要装解除/, 'ebnomod'], [/^速度很低/, 'ebassist'],
    [/^停下来，下车推/, 'ebwalk'], [/^先打气/, 'ebpump'], [/^一会儿又瘪/, 'ebtube'], [/^前轮：/, 'ebfront'], [/^后轮：/, 'ebrear'],
    [/把电池取下来，.*用干布/, 'ebdry'], [/^看电池的触点和充电口/, 'ebairdry'], [/^全干了/, 'ebnowet'], [/^洗车/, 'ebhose'], [/水里泡过/, 'ebdrown'],
    [/^把电池充到大约/, 'ebsixty'], [/^放在干燥/, 'ebshelf'], [/^每 [\d–]+ 个月/, 'ebmonths'], [/^再骑以前/, 'ebpump'], [/^放空了/, 'ebdeadpack'],
    [/^只用这辆车原配/, 'ebright'], [/^直接插墙上/, 'eboutlet'], [/地方充，/, 'ebawake'], [/^灯变绿就拔/, 'ebunplug1'], [/^充电器外壳/, 'ebhotbrick'],
    [/^关机，抬起后轮/, 'ebshift'], [/U 形/, 'ebguard'], [/^(看后轮旁边的变速器|从后面看)/, 'ebhanger'], [/^链条/, 'ebchain'], [/^都没问题还是跳/, 'ebshop'],
    [/^Aventon Sinch/, 'ebsinch'], [/按住电池上的按钮/, 'ebpackoff'], [/^用两只手/, 'ebpull'], [/选 (?:Battery|Bike) Lock/, 'ebmenu'], [/^听到提示音/, 'ebpop'], [/^(弹不出来|忘了密码)/, 'call'],
    [/拍下代码/, 'ebcodes'], [/^选上你的品牌/, 'ebsearch'], [/^写着 HOT/, 'ebcool'], [/^代码又出现/, 'call'],
    [/^不要硬推/, 'ebwheellock'], [/^写着失败/, 'ebroll'], [/^设过开机密码/, 'ebpass'],
    [/^Lectric XP 3\.0，/, 'ebtouchxp'], [/^Rad Power/, 'ebrecalls'], [/CPSC|没有召回/, 'ebsearch'], [/^买二手/, 'ebserial'],
    [/钥匙(?:从车架底下)?开锁|^用钥匙转到/, 'ebkeyout'], [/^关掉屏幕，/, 'ebrockoff'], [/^要骑就转到 ON/, 'ebkey'], [/^(按住折叠扣|托住电池)/, 'ebslideout'], [/^看两边的触点/, 'ebcontact'], [/^装回去/, 'eblockin'], [/^最后把开关/, 'ebrocker'],
    [/^轮胎：/, 'ebpump'], [/^刹车：/, 'ebsqueeze'], [/^车把、坐垫/, 'ebshake'], [/^电池：/, 'ebcheck'], [/^折叠扣/, 'eblatch'], [/去车店检查一次/, 'ebservice'],
    [/^(剩下|调好)/, 'ebshop'], [/^(还是|代码还在|又断了|联系)/, 'call']
  ];
  D.ebrockoff = () => screen(20, 28, '', 'dark', 84) + arrow(112, 52, 136, 52) + rocker(160, 24, 0) + arrow(216, 36, 216, 72);
  D.ebtouchxp = () => bike(10, 24, 1, { fold: 1 }) + g(120, 22, disc(40, 34, 28) + caliper(64, 14, 42), 1) + bad(212, 24) + p('M120 92L208 18', 'banl');
  const pick = X.pick, find = zh => { const x = RULES.find(q => q[0].test(zh)); return x ? x[1] : ''; };
  X.pick = (zh, id, cat) => cat === 'ebike' ? LINE[zh] || find(zh) : pick(zh, id, cat);

  // --- what each problem looks like, on a 120 x 100 sheet ---
  const face2 = (s, k, z = 20) => screen(14, 22, s, k, 92, z), mini = o => bike(6, 24, 1.05, o), batt = (n, k) => r(18, 30, 78, 42, 6) + r(96, 42, 8, 18, 2, 'dark') + r(22, 34, n, 34, 3, k);
  L.LOOKS.ebike = {
    ebdead: [face2('', 'dark') + bad(104, 18), face2('52V', 'glass') + yes(104, 18), '一按电源键，屏幕就亮', 'The display lights up when you press power'],
    ebnomotor: [mini({ hub: 'red' }) + bad(104, 16), mini({ hub: 'ok' }) + yes(104, 16), '踩一两圈，就觉得有人在后面推', 'After a turn or two of the pedals you feel a push'],
    ebcode: [face2('!', 'red', 26) + bad(104, 18), face2('20', 'glass', 24) + yes(104, 18), '屏幕只显示速度和电量', 'The display shows only speed and battery'],
    ebcharge: [brick(26, 34, 'red') + clock(60, 80, '', 14) + bad(104, 18), brick(26, 34, 'ok') + yes(104, 18), '先红灯，充满后变绿灯', 'Red at first, then green when full'],
    ebrange: [batt(16, 'red') + bad(104, 18), batt(56, 'ok') + yes(104, 18), '同一条路，跑完还剩和以前差不多的电', 'The same route leaves about as much charge as it used to'],
    ebnoise: [disc(54, 54, 34) + caliper(82, 32, 42) + p('M90 8l8-4M100 18l10-2M100 60l10 4', 'redl') + bad(104, 88), disc(54, 54, 34) + caliper(82, 32, 42) + yes(104, 88), '轮子转起来没有蹭的声音，刹车不尖叫', 'The wheel spins without rubbing and the brakes do not squeal'],
    ebsoft: [g(6, 24, grip(26, 8, 1, 'red'), .95) + bad(104, 16), g(6, 24, grip(26, 8, 24), .95) + yes(104, 16), '捏到底，刹把和车把之间还有空隙', 'Even pulled hard, the lever stays clear of the grip'],
    ebcut: [face2('', 'dark') + p('M4 88l20-6 12 8 16-10 16 8 20-6 24 4', 'redl') + bad(104, 18), face2('20', 'glass', 24) + p('M4 86h112', 'th') + yes(104, 18), '过坑也不断电', 'The power stays on, even over bumps'],
    ebspeed: [p('M14 82a46 46 0 0 1 92 0z') + p('M60 80l32-26', 'needle') + t(60, 60, '20', 18, 'v'), p('M14 82a46 46 0 0 1 92 0z') + p('M60 80L34 50', 'needle') + yes(104, 18), '慢下来，电机又接上', 'The motor joins in again when you slow down'],
    ebflat: [tire(58, 46, 36) + r(20, 80, 78, 6, 2, 'dark') + p('M40 80q18 8 36 0', 'redl') + bad(104, 18), tire(58, 46, 36) + r(20, 83, 78, 4, 2, 'mid') + yes(104, 18), '轮胎捏着是硬的', 'The tire feels firm when you squeeze it'],
    ebwet: [port(52, 50, 1) + drop(92, 30, .8) + drop(98, 60, .8) + bad(104, 14), port(52, 50) + yes(104, 14), '充电口和触点都是干的', 'The charging port and the contacts are dry'],
    ebstore: [batt(10, 'red') + bad(104, 18), batt(46, 'ok') + yes(104, 18), '长时间不骑，电量留在六成左右', 'Kept at about 60% while the bike is not used'],
    ebcharger: [r(12, 40, 96, 20, 4) + p('M28 46v8M50 46v8M72 46v8', 'thick') + bad(104, 18), brick(26, 20, 'ok') + g(42, 58, wall(0, 0), .8) + yes(104, 18), '原配充电器，直接插墙上', 'The original charger, plugged straight into the wall'],
    ebgears: [p('M56 6v34', 'thick') + g(56, 38, r(-6, 0, 12, 46, 3, 'red'), 1, 24) + bad(104, 18), p('M56 6v34', 'thick') + r(50, 38, 12, 46, 3, 'dark') + yes(104, 18), '链条不跳；有变速器的，从后面看是直的', 'The chain does not jump. A derailleur, if there is one, hangs straight'],
    ebrecall: [g(16, 34, pack(0, 0), 1.1, 0) + p('M44 84q-8-14 6-22 0 8 6 8 6-8 2-18 18 12 8 32z', 'red') + bad(104, 18), g(16, 34, pack(0, 0), 1.1) + yes(104, 18), '编号不在召回里，或已经换过', 'The number is not in a recall, or the part was replaced'],
    ebout: [g(14, 34, pack(0, 0), 1.050, 8) + p('M8 86h104', 'thick') + bad(104, 18), g(14, 46, pack(0, 0), 1.050) + p('M8 86h104', 'thick') + yes(104, 18), '推到底、锁上，一点都不晃', 'Pushed in fully, locked and not moving at all'],
    ebunlock: [tire(54, 54, 40) + padlock(39, 46, 1) + bad(104, 16), tire(54, 54, 40) + turn(54, 54, 48) + yes(104, 16), '屏幕不再写 Bike Locked，后轮推得动', 'The display no longer says Bike Locked and the rear wheel rolls'],
    ebcare: [mini() + p('M4 60l-3 8M52 14l8-4M54 22h9', 'redl') + bad(104, 16), mini() + yes(104, 16), '胎有气，刹车硬，没有松的地方', 'Firm tires, firm brakes, nothing loose']
  };

  // --- parts and words ---
  L.PART.ebike = {
    battery: ['给整辆车供电。鼓、裂、泡过水或有怪味，就不能再用。绝对不要拆开。', 'Powers the whole bike. Do not use it if it is swollen, cracked, soaked or smells. Never open it.'],
    lock: ['锁住电池的钥匙孔，有的旁边还有一个电池开关。', 'The keyhole that holds the battery, on some bikes with a battery switch beside it.'],
    port: ['充电器插在这里。里面要干、要干净。', 'Where the charger plugs in. It must be dry and clean inside.'],
    charger: ['把墙上的电变成电池能用的电。只能用原配的。', 'Turns wall power into what the battery needs. Use only the original one.'],
    motor: ['藏在后轮中间，转起来推着车走。', 'Hidden in the middle of the rear wheel. It turns the wheel and pushes the bike.'],
    sensor: ['在曲柄旁边，告诉车你在踩。', 'Sits beside the cranks and tells the bike that you are pedaling.'],
    cables: ['连着屏幕、刹车、油门和电机的线，中间有能拔开的插头。', 'Connect the display, brakes, throttle and motor, with plugs that pull apart.'],
    controller: ['小电脑，决定给电机多少电。', 'A small computer that decides how much power the motor gets.'],
    display: ['显示速度、电量和错误代码。', 'Shows speed, battery level and error codes.'],
    buttons: ['左车把上的按键：开关机，加减助力。', 'The buttons on the left handlebar: power, more assist, less assist.'],
    throttle: ['一按就走，不用踩。', 'Press it and the bike moves without pedaling.'],
    lights: ['前灯和尾灯，用车的电池供电。', 'The headlight and tail light, powered by the bike battery.'],
    levers: ['捏下去就刹车。碰到车把，就是不够力了。', 'Squeeze to brake. If a lever touches the grip, the brake is too weak.'],
    brakes: ['轮子旁边的碟片和夹住它的卡钳。刚骑完很烫。', 'The disc at each wheel and the caliper that grips it. Hot after a ride.'],
    front: ['前轮，里面没有电机，可以拆下来补胎。', 'The front wheel has no motor and can come off to fix a flat.'],
    rear: ['后轮，电机在中间，还连着线。', 'The rear wheel, with the motor in the middle and its cable attached.'],
    pedals: ['踩着转的踏板和曲柄。', 'The pedals and the arms they turn on.'],
    chain: ['把踏板的力传到后轮，变速器也在这里。', 'Carries your pedaling to the rear wheel. The gears are here too.'],
    frame: ['撑住整辆车。有裂缝就不能再骑。', 'Holds the whole bike. Do not ride it with a crack.'],
    hinge: ['车架从这里折开。骑以前一定要锁紧，小心夹手。', 'The frame folds here. Lock it firmly before you ride, and mind your fingers.'],
    fork: ['夹住前轮，过坑时会缩一下。', 'Holds the front wheel and gives a little over bumps.'],
    seat: ['坐垫和坐管，能调高低。', 'The saddle and its post, which moves up and down.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['ebike', /快插头/, /quick plug/i, '快插头', 'Quick plug', '线中间的小插头，直着拔就开。两边的箭头对准了再插。', 'A small plug in a cable. It pulls straight apart. Line up the arrows before you push it together.', () => small(r(0, 12, 20, 14, 3, 'ok') + r(28, 11, 20, 16, 3, 'ok') + p('M10 16l5 3-5 3M38 16l-5 3 5 3', 'w'))],
    ['ebike', /助力/, /\bassist\b/i, '助力', 'Assist', '踩的时候电机帮你出多少力，用车把上的按键调。', 'How much the motor helps while you pedal. You set it with the buttons on the handlebar.', () => small(pad3(12, 0, 0), .6)],
    ['ebike', /曲柄/, /\bcranks?\b/i, '曲柄', 'Crank', '连着踏板的两根短臂。', 'The two short arms that hold the pedals.', () => small(c(20, 14, 9, 'dark') + p('M20 14l16 20M30 36h14', 'thick'))],
    ['ebike', /碟片/, /\bdisc\b/i, '碟片', 'Brake disc', '轮子中间的金属圆片，刹车片夹住它，车就停。', 'The metal plate at the middle of the wheel. The pads grip it to stop the bike.', () => small(disc(24, 20, 18))],
    ['ebike', /卡钳/, /\bcaliper\b/i, '卡钳', 'Caliper', '夹住碟片的那个小方块，刹车片在里面。', 'The small block that squeezes the disc. The pads sit inside it.', () => small(disc(18, 22, 15) + g(34, 12, caliper(0, 0, 42), .7))],
    ['ebike', /刹车片/, /\b(?:brake )?pads?\b/i, '刹车片', 'Brake pads', '卡钳里的两块薄片，越用越薄。', 'Two thin blocks inside the caliper that wear away with use.', () => small(pads(26, 8, 8), .56, 8, 0)],
    ['ebike', /变速器/, /\bderailleur\b/i, '变速器', 'Derailleur', '后轮旁边带两个小轮的架子，换挡时推着链条走。', 'The arm with two small wheels beside the rear wheel. It moves the chain when you change gear.', () => small(r(18, 0, 10, 30, 3, 'dark') + c(23, 8, 6, 'mid') + c(23, 26, 6, 'mid'))],
    ['ebike', /控制器/, /\bcontroller\b/i, '控制器', 'Controller', '车上的小电脑，决定给电机多少电。', 'The small computer that decides how much power the motor gets.', () => small(r(4, 8, 42, 22, 3, 'mid') + p('M12 4v30M20 4v30M28 4v30M36 4v30', 'th'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
