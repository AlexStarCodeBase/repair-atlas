// Drawings for bean-to-cup machines: the repair steps, what each problem looks like, and what the parts are.
// Same shapes and rules as pics.js and looks.js: drawn here by hand, nothing traced or copied from a manual.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, A = node ? require('./auto-models.js') : root.Atlas;
  const { p, c, r, t, g, arrow, turn, yes, bad, clock, drop, steam, wave, cup, tankBox, cloth, lamp, bottle, filter } = X.H, D = X.D;

  // --- pieces ---
  const dots = (list, k = 'cof', q = 2) => list.map(a => c(a[0], a[1], q, k)).join('');
  const body = (x, y) => r(x + 12, y - 8, 54, 9, 3) + r(x, y, 78, 84, 6) + r(x + 8, y + 8, 62, 13, 3, 'dark') + r(x + 28, y + 30, 22, 13, 3, 'mid') + p(`M${x + 34} ${y + 43}v5M${x + 44} ${y + 43}v5`) + r(x - 2, y + 82, 82, 9, 3, 'dark');
  const mug = (x, y, k = 'cof') => cup(x, y) + p(`M${x - 11} ${y + 4}h22l-2 11h-18z`, k);
  const group = (x, y) => r(x, y, 38, 52, 5, 'dark') + r(x + 6, y + 6, 26, 22, 3, 'lit') + r(x + 9, y + 2, 20, 6, 2, 'mid') + r(x + 15, y + 28, 8, 16, 1, 'mid') + r(x + 34, y + 14, 9, 22, 4, 'act');
  const door = (x, y) => r(x, y, 66, 84, 5) + r(x + 9, y + 12, 46, 60, 3, 'dark') + p(`M${x + 66} ${y + 6}l22-8v88l-22-8z`, 'b');
  const box = (x, y, full) => p(`M${x} ${y}h62l-5 36h-52z`) + (full ? [0, 1, 2, 3].map(i => r(x + 9 + i % 2 * 24, y + 20 - (i / 2 | 0) * 11, 20, 9, 2, 'cof')).join('') : '');
  const tray = (x, y, lvl) => p(`M${x} ${y}h76l-6 18H${x + 6}z`, 'dark') + (lvl ? wave(x + 8, y + 3, 60, 8) : ''), jug = (x, y, f = 14) => p(`M${x} ${y}h38l4 46h-46z`) + p(`M${x + 38} ${y + 6}q14 2 5 24`) + wave(x - 1, y + f, 40, 45 - f, 'milk');
  const pin = p('M0 0L26-26', 'thick'), dial = (x, y, q, a) => c(x, y, q, 'mid') + g(x, y, p(`M0 0V${-q + 4}`, 'thick'), 1, a), step = (x, y, n, on) => Array.from({ length: n }, (_, i) => r(x + i * 20, y - i * 11, 14, 14 + i * 11, 2, i < on ? 'act' : 'b')).join('');
  const frother = (x, y) => p(`M${x} ${y}v22`, 'thick') + r(x - 7, y + 22, 14, 34, 5, 'dark') + r(x - 8, y + 34, 16, 4, 1, 'mid'), latte = (x, y) => p(`M${x} ${y}h40v14l12 8-4 6-10-6v26h-38z`) + r(x - 2, y - 7, 44, 8, 3, 'dark') + wave(x + 3, y + 20, 33, 25, 'milk');
  const flowing = (x, y) => p(`M${x} ${y}v20M${x + 8} ${y}v20M${x + 16} ${y}v20`, 'flow'), foam = (x, y) => c(x, y, 6, 'milk') + c(x + 11, y - 3, 7, 'milk') + c(x + 23, y, 6, 'milk'), chute = (x, y) => p(`M${x} ${y}h44l-12 24v34h-20v-34z`) + dots([[x + 18, y + 30], [x + 25, y + 36], [x + 19, y + 43], [x + 26, y + 50]], 'cof', 3);

  Object.assign(D, {
    autofilter: s => tankBox(28, 20, 24) + r(46, 60, 22, 30, 4, 'mid') + (/^把滤芯装回/.test(s) ? arrow(130, 60, 94, 60) : arrow(94, 60, 130, 60)) + r(148, 34, 30, 46, 6, 'mid') + p('M155 42v30M163 42v30M171 42v30', 'th'),
    autogrind: s => { const up = /大数字|7 的方向|粗的方向/.test(s); return p('M34 26H118L104 62H48z', 'glass') + dots([[56, 38], [72, 36], [90, 39], [64, 50], [84, 51]], 'cof', 5) + r(56, 62, 40, 26, 3) + dial(170, 54, 26, up ? 45 : -45) + turn(170, 50, 38, up ? 1 : -1) + (up ? dots([[205, 88], [215, 92], [224, 87]], 'cof', 4) : dots([[205, 88], [210, 92], [215, 88], [220, 92], [225, 88]], 'cof', 1.500)); },
    autoair: s => (/奶泡器/.test(s) ? frother(66, 10) : r(44, 14, 44, 20, 5, 'mid') + r(62, 34, 10, 10, 2, 'dark')) + (/奶泡器/.test(s) ? '' : p('M67 44v26', 'flow')) + p('M46 74h42l-5 26H51z') + wave(50, 86, 34, 12) + steam(96, 62) + r(150, 34, 50, 38, 8, 'dark') + p('M168 43v20l16-10z', 'ok') + arrow(214, 53, 202, 53),
    autospout: () => r(52, 16, 72, 32, 7, 'mid') + r(66, 48, 12, 12, 2, 'dark') + r(98, 48, 12, 12, 2, 'dark') + p('M104 62L140 98', 'thick') + arrow(152, 82, 122, 62) + cloth(174, 36),
    autochute: () => chute(66, 24) + p('M88 6V66', 'thick') + arrow(116, 14, 116, 46) + r(152, 38, 26, 22, 4, 'dark') + p('M178 45h9M178 53h9') + bad(204, 49),
    brewrinse: () => r(38, 6, 30, 10, 3, 'dark') + p('M58 16v10', 'thick') + flowing(50, 26) + group(38, 48) + arrow(94, 72, 128, 72) + group(150, 34) + p('M202 32q9-6 18 0M202 44q9-6 18 0M202 56q9-6 18 0', 'go'),
    autocups: () => [0, 1, 2, 3, 4].map(i => mug(34 + i * 42, 46) + t(30 + i * 42, 88, i + 1, 13, 'v')).join('') + yes(202, 28),
    autostrong: () => [0, 1, 2].map(i => g(56 + i * 30, 44, '<ellipse rx="11" ry="15" class="pc-cof"/>' + p('M0-13q6 6 0 13t0 13', 'w'), 1, 18)).join('') + arrow(56, 82, 116, 82) + mug(178, 50),
    autocup: () => r(40, 10, 40, 14, 4, 'mid') + flowing(52, 26) + cup(60, 56) + wave(50, 64, 19, 8) + arrow(96, 62, 128, 62) + mug(168, 52) + steam(157, 44),
    autotemp: () => p('M50 20q0-7 8-7t8 7v44a15 15 0 1 1-16 0z') + c(58, 76, 10, 'red') + r(54, 26, 8, 46, 3, 'red') + arrow(88, 82, 88, 26) + step(124, 74, 4, 4),
    autoblack: () => mug(66, 50) + steam(55, 42) + yes(66, 90) + latte(138, 40) + p('M130 34L190 96', 'redl'),
    automilk: () => r(36, 10, 64, 90, 6) + p('M36 44h64M90 24v10M90 54v14') + p('M56 62v28M44 69l24 14M68 69l-24 14', 'flow') + arrow(108, 60, 134, 60) + p('M150 38l8-14h22l8 14v60h-38z') + r(150, 58, 38, 22, 1, 'milk'),
    autodial: s => latte(44, 40) + dial(68, 26, 11, 60) + dial(166, 54, 30, 50) + (/(转|旋钮)到 ?CLEAN|^Set dial/.test(s) ? t(212, 18, 'CLEAN', 13, 'v') : foam(206, 30)),
    latteclick: () => r(30, 8, 50, 92, 5) + r(80, 34, 10, 14, 2, 'dark') + latte(126, 40) + arrow(120, 84, 88, 84) + p('M100 24l-6-9M108 21v-11M116 24l6-9', 'go'),
    lattewash: () => p('M38 40h34v52h-34z') + p('M96 40h12v52h-12M108 40l12 8', 'thick') + arrow(76, 24, 92, 24) + arrow(70, 24, 54, 24) + r(160, 8, 34, 10, 3, 'dark') + p('M184 18v8', 'thick') + flowing(176, 28) + p('M150 60h66l-8 34h-50z') + wave(155, 70, 56, 20),
    autofroth: () => p('M48 8v22', 'thick') + r(41, 36, 14, 24, 4, 'dark') + r(43, 68, 10, 22, 3, 'mid') + arrow(74, 34, 74, 86) + r(150, 8, 34, 10, 3, 'dark') + p('M174 18v8', 'thick') + flowing(166, 28) + r(166, 54, 16, 30, 5, 'dark') + drop(158, 98, .6) + drop(190, 98, .6),
    autodeep: () => p('M84 48h60l6 50H78z') + wave(83, 66, 62, 30, 'milk') + p('M112 6v34', 'thick') + r(106, 40, 12, 34, 4, 'dark') + p('M162 66h14M162 74h14') + arrow(169, 52, 169, 64) + arrow(169, 88, 169, 76) + t(184, 75, '1 cm', 13, 'v'),
    autosteam: s => (/Steam/.test(s) ? r(34, 34, 62, 36, 8, 'dark') + p('M52 60c-5-6 5-9 0-16M64 60c-5-6 5-9 0-16M76 60c-5-6 5-9 0-16', 'w') + arrow(64, 98, 64, 76) : dial(64, 54, 28, 120)) + frother(158, 6) + p('M136 66h44l-4 36h-36z') + steam(190, 60),
    autolid: () => latte(36, 44).replace(/<rect[^>]*>/, '') + r(34, 18, 44, 9, 3, 'dark') + c(56, 12, 7, 'mid') + arrow(92, 50, 92, 20) + p('M112 24v54', 'thick') + p('M148 54h66l-8 40h-50z') + wave(153, 66, 56, 25) + steam(170, 46),
    autonozzle: () => r(34, 12, 70, 88, 5) + r(74, 42, 26, 20, 5, 'mid') + c(100, 52, 6, 'dark') + cloth(120, 44) + arrow(168, 34, 140, 40),
    autopipe: () => p('M46 24q0 60 40 60t40-50', 'thick') + bad(86, 58) + arrow(134, 56, 158, 56) + p('M174 24q0 60 22 60t22-50', 'go') + yes(196, 54),
    autoconnector: () => frother(56, 6) + r(120, 22, 22, 30, 5, 'mid') + r(122, 62, 18, 22, 3, 'dark') + arrow(160, 56, 160, 92) + flowing(186, 12) + r(184, 40, 20, 24, 3, 'dark'),
    brewout: () => door(20, 14) + group(116, 32) + arrow(166, 42, 196, 42) + arrow(196, 78, 166, 78),
    autooff: s => (/插头|拔电/.test(s) ? r(20, 40, 26, 18, 5, 'dark') + p('M46 45h9M46 53h9') + r(74, 26, 34, 46, 5) + p('M86 42v10M96 42v10') + arrow(66, 86, 40, 86) : c(62, 54, 30) + p('M62 34v18M50 42a17 17 0 1 0 24 0', 'thick')) + body(140, 14),
    brewlever: () => group(66, 14) + r(56, 74, 34, 8, 3, 'act') + arrow(74, 104, 74, 86) + p('M150 28h50M150 66h50', 'th') + arrow(196, 48, 152, 48) + turn(200, 90, 9),
    pucksout: () => body(20, 12) + lamp(44, 26, 1) + box(140, 18, 1) + arrow(108, 40, 132, 40) + dots([[158, 78], [172, 88], [186, 80], [166, 96], [182, 98]], 'cof', 4),
    trayin: () => body(24, 10) + r(30, 58, 66, 22, 3, 'mid') + tray(136, 74) + arrow(148, 58, 112, 58) + arrow(134, 98, 112, 98),
    autodays: () => box(26, 34) + r(35, 60, 20, 9, 2, 'cof') + r(126, 18, 80, 74, 6) + p('M126 38h80') + [0, 1, 2].map(i => r(134 + i * 23, 48, 18, 18, 3, i < 2 ? 'act' : 'b')).join('') + t(142, 86, '72 h', 14, 'v'),
    trayout: () => arrow(24, 60, 24, 96) + g(44, 34, tray(0, 0, 1), 1, 28) + p('M100 68q16 10 14 34', 'flow') + drop(80, 92, .8) + cloth(158, 44) + p('M140 88h80', 'th'),
    autolevel: () => p('M20 102h200', 'thick') + body(38, 11) + r(140, 60, 72, 20, 6) + c(176, 70, 7, 'ok') + p('M164 60v20M188 60v20', 'th') + yes(176, 40),
    autotankdry: s => (/取下水箱/.test(s) ? arrow(20, 78, 20, 26) : '') + tankBox(38, 20, 26) + drop(108, 84, .8) + cloth(104, 40) + c(188, 50, 22, 'glass') + p('M203 66l18 20', 'thick') + p('M186 36l-5 12 8 4-5 12', 'redl'),
    autoswitch: () => body(26, 12) + r(138, 20, 52, 70, 8, 'dark') + r(147, 28, 34, 26, 4, 'act') + p('M164 33v16', 'w') + c(164, 72, 7, 'ring') + arrow(222, 41, 194, 41),
    autosoak: () => tankBox(46, 22, 12) + [0, 1, 2].map(i => c(62 + i * 14, 78, 6, 'act')).join('') + dots([[60, 60], [74, 50], [86, 62]], 'b', 3) + p('M176 22a30 30 0 1 0 22 48a26 26 0 0 1-22-48z', 'lit'),
    autonoise: () => body(22, 12) + p('M112 34q9 14 0 30M122 26q16 22 0 46M132 18q22 30 0 62', 'redl') + clock(190, 46, '', 24) + t(183, 94, '?', 18, 'v'),
    autostone: () => p('M40 12H124L108 48H56z', 'glass') + dots([[62, 26], [80, 22], [98, 28]], 'cof', 5) + r(62, 48, 40, 26, 3) + p('M76 40l8-6 8 5-2 9-10 1z', 'mid') + p('M44 58l-10-4M44 68l-10 4M120 58l10-4M120 68l10 4', 'warnl') + r(166, 40, 26, 20, 4, 'dark') + p('M192 46h9M192 54h9') + bad(180, 84),
    autohopper: () => p('M36 40H120L104 76H52z', 'glass') + r(58, 76, 40, 20, 3) + p('M66 68l7-5 7 4-2 6-9 1z', 'mid') + r(74, 8, 12, 46, 3, 'dark') + p('M80 8q10-8 60 4t60 40', 'thick') + arrow(104, 58, 92, 40) + dots([[176, 86], [192, 92], [206, 84], [188, 78]], 'cof', 5),
    // Only for the plain lists
    autobag: s => r(48, 20, 56, 76, 6, 'cof') + p('M48 34h56', 'w') + arrow(112, 44, 140, 44) + p('M144 50h72l-14 34h-44z', 'glass') + dots([[164, 60], [180, 58], [196, 61], [172, 72], [190, 72]], 'cof', 5),
    autogrease: () => group(56, 34) + p('M112 22h34v14h-34z', 'mid') + p('M146 29h12') + dots([[88, 88], [64, 90]], 'lit', 4) + arrow(132, 50, 104, 74) + p('M176 24v66M192 24v66', 'thick') + dots([[176, 44], [192, 60], [176, 76]], 'lit', 4),
    automark: () => c(84, 54, 34, 'lit') + p('M84 18v14M78 26l6 8 6-8', 'dark') + t(103, 24, 'N', 17, 'v') + p('M84 4v10M79 9l5 7 5-7', 'thick') + yes(156, 54),
    brewin: () => door(20, 14) + group(136, 30) + arrow(130, 56, 82, 56) + p('M100 26l-6-9M108 23v-11M116 26l6-9', 'go'),
    brewpull: () => door(20, 14) + group(112, 30) + arrow(162, 56, 200, 56) + t(166, 38, 'PUSH', 14, 'v'),
    autodoor: () => door(20, 14) + group(34, 30) + tankBox(146, 22, 30) + arrow(212, 72, 212, 34),
    autoclose: () => r(30, 14, 70, 84, 5) + r(40, 24, 50, 64, 3) + r(80, 50, 5, 14, 2, 'dark') + yes(112, 22) + tankBox(146, 22, 20) + arrow(212, 30, 212, 74),
    autobrush: () => door(20, 14) + dots([[42, 72], [52, 78], [62, 70], [56, 64]], 'cof', 4) + p('M66 66L138 28', 'thick') + r(136, 14, 44, 12, 5, 'mid') + arrow(178, 60, 150, 44),
    autopot: () => r(28, 12, 74, 20, 5, 'mid') + r(46, 32, 9, 9, 1, 'dark') + r(74, 32, 9, 9, 1, 'dark') + p('M50 42v26M78 42v26', 'flow') + p('M34 60h64v40H34z', 'glass') + wave(37, 78, 58, 20) + steam(112, 62) + arrow(164, 82, 126, 82),
    autobutton: () => r(28, 26, 104, 58, 8, 'dark') + r(38, 36, 50, 38, 4, 'glass') + c(110, 55, 12, 'act') + p('M162 92V58q0-6 5-6t5 6v14l14 4q6 2 4 9l-3 9z', 'b') + arrow(158, 54, 128, 54),
    autodrink: () => r(24, 34, 192, 40, 10, 'dark') + [0, 1, 2, 3].map(i => c(52 + i * 45, 54, 11, i < 2 ? 'lit' : 'b')).join('') + arrow(56, 90, 184, 90),
    autotab: () => p('M52 34h56l-10 24v36H62V58z') + c(80, 18, 11, 'act') + arrow(108, 14, 96, 16) + arrow(80, 34, 80, 62) + r(148, 40, 60, 12, 4, 'dark') + arrow(178, 78, 178, 58),
    autorefill: () => tankBox(38, 20, 14) + arrow(110, 28, 110, 80) + drop(158, 40, 1.300) + drop(188, 60, 1.300) + drop(158, 80, 1.300),
    autofloat: () => tray(38, 62, 1) + r(68, 34, 8, 26, 2, 'red') + arrow(92, 56, 92, 28) + arrow(134, 50, 160, 50) + g(174, 40, tray(0, 0, 0), .7, 24),
    autocold: () => body(30, 12) + p('M146 20q0-7 8-7t8 7v44a15 15 0 1 1-16 0z') + c(154, 76, 10, 'water') + arrow(188, 82, 188, 30),
    autocool: s => body(30, 12) + X.H.steam(116, 36) + X.H.clock(176, 46, (/(\d+) 分钟/.exec(s) || ['', ''])[1] && /(\d+) 分钟/.exec(s)[1] + ' min', 28),
    autofinish: () => p('M40 54a34 34 0 1 0 12-26M52 12v18h18', 'go') + yes(74, 54) + mug(170, 50, 'water') + drop(170, 28, .9)
  });
  // The triangle and the lights it is read with: a line under a light is steady, a comb is flashing.
  { const mark = (x, on) => p(on ? `M${x - 14} 88h28` : `M${x - 14} 92v-10h7v10h7v-10h7v10h7v-10`, 'go'), tri = (x, on) => p(`M${x} 26L${x + 18} 58H${x - 18}Z`, 'lit') + t(x, 54, '!', 20, 'v') + mark(x, on), dot = (x, on) => c(x, 44, 11, 'lit') + mark(x, on);
    D.autotriangle = s => /只有/.test(s) ? tri(76, 1) + tri(164, 0) : /浓淡/.test(s) ? tri(50, 1) + [104, 144, 184].map(x => dot(x, 0)).join('') : /Steam/.test(s) ? g(20, 24, tankBox(0, 0, 14), .6) + mark(48, 0) + tri(112, 0) + r(150, 32, 62, 26, 8, 'dark') + t(181, 50, 'STEAM', 14, 'inv') + mark(181, 0) : tri(76, 1) + dot(164, 0); }
  D.autodrip = () => [40, 120, 200].map((x, i) => r(x - 18, 12, 36, 14, 4, 'mid') + (i ? cup(x, 72) : mug(x, 72)) + (i === 0 ? p(`M${x - 4} 26v44M${x + 4} 26v44`, 'oill') : i === 1 ? drop(x, 46, .7, 'cof') : bad(x, 48))).join('');

  // Which drawing goes with a line of a plain list. The lines that the guided check also uses share its drawing.
  const IDS = new Set(), LINE = {};
  for (const [key, q] of Object.entries(A.AUTO.GUIDED)) { IDS.add(key.split('/')[1]); for (const [, , pic, , head, more] of q.steps) LINE[head + (more || '')] = pic; }
  for (const id of ['alights', 'abrewer', 'adescale', 'aclean']) IDS.add(id);
  const RULES = [
    [/^19：/, 'plugfine'], [/^水箱的图标/, 'seat'], [/^点清洁图标/, 'autobutton'], [/^05：里面有空气。关机/, 'autoair'], [/^中途停了/, 'autorefill'],
    [/^只有三角灯|^三角灯(和|亮、)|^水箱灯和三角灯/, 'autotriangle'], [/^水箱灯亮/, 'seat'],    [/^先看插头和插座/, 'wetplug'],    [/联系.{0,12}客服|客服（/, 'call'], [/^只用.*(除垢|EcoDecalk)/, 'descale'], [/^只用 JURA 清洁片/, 'autotab'], [/^“?水箱”?的?灯亮|^Fill tank|^Fill water|^取下水箱，加满/, 'seat'], [/咖啡豆的灯|Fill bean/, 'autobag'], [/饮品的灯/, 'autodrink'], [/所有警示灯/, 'autofilter'], [/总警报|General alarm/, 'autobrush'],
    [/一直亮：渣盒|not fitted/, 'trayin'], [/在闪：冲泡组件|03 或 04/, 'brewrinse'], [/Insert brewing/, 'brewin'], [/水路空了|circuit empty|里面有空气。加满/, 'autoair'], [/^05：/, 'seat'], [/^01：|粉道|咖啡粉口有没有堵|咖啡粉口和水箱|清理咖啡粉口/, 'autochute'], [/Too hot|过热/, 'autocool'], [/太冷/, 'autocold'], [/Ground too fine/, 'autogrind'], [/Set dial/, 'autodial'], [/该除垢了/, 'descale'], [/Clean、Descale/, 'autobutton'],
    [/润滑脂/, 'autogrease'], [/箭头|黄色标记/, 'automark'], [/^按住 PUSH|往里按/, 'brewpull'], [/清水冲干净|泡约 5 分钟|泡水冲洗|泡 5 分钟|冲洗冲泡组件/, 'brewrinse'], [/自然晾干/, 'brewrinse'], [/^顺着|^装回抽屉/, 'brewin'], [/再关门|^关好侧门/, 'autoclose'], [/打开(右边的)?侧门/, 'autodoor'], [/用电源键关机/, 'autooff'], [/剩的咖啡渣|刷掉、吸走/, 'autobrush'],
    [/倒进整瓶|A 线|3 片除垢片/, 'descale'], [/红色标记/, 'autofloat'], [/容器/, 'autopot'], [/^按 (Descale|Clean|CLEAN)|键 3 秒|按快速指南|每月：按/, 'autobutton'], [/Add cleaning tablet/, 'autotab'], [/机器要求再冲|中间不要停|照屏幕提示/, 'autofinish'], [/AquaClean 滤芯|取出软水滤芯|把滤芯装回去/, 'autofilter'],
    [/加清水到|冲净水箱|换掉水箱/, 'autorefill'], [/先冲洗 2/, 'autoair'], [/通开小孔/, 'autospout'], [/CLEAN 冲洗/, 'autodial'], [/^每次用完奶/, 'autofroth'], [/平时每天/, 'autorefill'], [/渣盒/, 'pucksout']
  ];
  const pick = X.pick, bean = zh => { const x = RULES.find(q => q[0].test(zh)); return x ? x[1] : ''; };
  X.pick = (zh, id, cat) => cat === 'coffee' && IDS.has(id) ? LINE[zh.replace(/^(太苦|太酸|还是酸)：/, '')] || bean(zh) : pick(zh, id, cat);

  // --- what each problem looks like, on a 120 x 100 sheet ---
  const front = (more = '') => r(30, 4, 52, 7, 2) + r(16, 10, 80, 78, 6) + r(24, 16, 64, 12, 3, 'dark') + r(44, 34, 24, 11, 3, 'mid') + r(12, 86, 88, 9, 3, 'dark') + more, run = p('M50 46v18M62 46v18', 'oill'), good = front(run + mug(56, 64)), lit = k => c(80, 22, 4, k);
  const milky = f => p('M34 40h48l5 50H29z') + p('M82 48q18 2 6 28') + wave(33, f, 50, 88 - f, 'milk'), foamy = milky(58) + g(44, 54, foam(0, 0)) + g(60, 54, foam(0, 0)), sound = k => p('M104 34q8 14 0 28M110 26q14 22 0 44', k);
  Object.assign(L.LOOKS.coffee, {
    anocoffee: [front(drop(56, 54, .6, 'cof') + cup(56, 64)), good, '咖啡连续流进杯子', 'Coffee runs into the cup without stopping'],
    aweak: [front(p('M50 46v18M56 46v18M62 46v18', 'flow') + mug(56, 64, 'glass')), good, '咖啡颜色变深，味道不再像水', 'The coffee is darker and no longer tastes watery'],
    acold: [front(run + mug(56, 64) + p('M108 30v34M99 38l18 18M117 38L99 56', 'flow')), front(run + mug(56, 64) + g(70, 62, steam(0, 0), .8)), '咖啡端起来是热的', 'The coffee is hot in the cup'],
    amilk: [milky(66) + bad(58, 22), foamy + yes(58, 22), '奶泡细，牛奶是热的', 'Fine foam and hot milk'],
    astuck: [g(-14, 4, door(20, 8)) + g(66, 32, group(0, 0)) + bad(90, 16), g(-14, 4, door(20, 8) + group(28, 24)) + yes(102, 50), '冲泡组件装回去，侧门能关上', 'The brew group goes back in and the door closes'],
    abrewer: [group(40, 24) + dots([[46, 20], [60, 16], [72, 22], [50, 84], [66, 88]], 'cof', 4), group(40, 24) + yes(98, 48), '组件干净，装回时“咔”一声', 'The brew group is clean and clicks into place'],
    apucks: [front(lit('red') + g(26, 50, box(0, 0, 1), .95)), front(lit('b') + g(26, 50, box(0, 0), .95)) + yes(108, 50), '倒空以后，渣盒的提示消失', 'The grounds message goes away once it is empty'],
    aleak: [front(cup(56, 62)) + p('M4 94q18-7 46-4t66 2-20 7-66 1-46-5z', 'water'), front(cup(56, 62)) + yes(110, 74), '擦干以后，台面不再有水', 'The counter stays dry after you wipe it'],
    apower: [front() + bad(56, 62), front(lit('lit') + c(66, 22, 4, 'lit') + yes(56, 62)), '灯或屏幕亮了，机器能启动', 'The lights or screen come on and the machine starts'],
    awater: [tankBox(10, 14, 20) + drop(94, 40, 1.100, 'b') + p('M80 26l28 28', 'warnl') + lamp(94, 80, 1), tankBox(10, 14, 20) + drop(94, 40, 1.100) + yes(94, 80), '热水能稳定流出，提示消失', 'Hot water runs steadily and the warning goes away'],
    awetpucks: [p('M18 40h84l-8 50H26z') + p('M28 62q14-10 28 0t34-2l-5 26H33z', 'cof') + drop(40, 28, 1) + drop(64, 22, 1) + drop(84, 30, 1), p('M18 40h84l-8 50H26z') + r(30, 66, 24, 14, 4, 'cof') + r(60, 66, 24, 14, 4, 'cof') + r(44, 50, 24, 14, 4, 'cof') + yes(98, 22), '新的咖啡渣是一块一块的圆饼', 'Fresh pucks are firm round cakes'],
    ahopper: [p('M18 24h84L84 78H36z', 'glass') + p('M28 46q16-8 32 0t32 0L84 78H36z', 'cof') + bad(98, 18), p('M18 24h84L84 78H36z', 'glass') + dots([[40, 44], [54, 40], [70, 46], [82, 42], [48, 58], [64, 60], [76, 58], [58, 72]], 'cof', 5) + yes(98, 18), '只有干的咖啡豆，磨起来声音平稳', 'Only dry beans, and it grinds evenly'],
    anoise: [front() + sound('redl'), front() + p('M104 44q5 8 0 16', 'go'), '只有平常的磨豆声和水泵声', 'Only the usual grinding and pumping sounds'],
    ataste: [mug(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 41q10-9 20 0'), mug(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 34q10 10 20 0'), '不再明显发酸或发苦', 'No longer sharply sour or bitter'],
    alights: [front(lit('red') + c(68, 22, 4, 'lit') + c(56, 22, 4, 'lit')), front(c(80, 22, 4) + c(68, 22, 4, 'ok') + c(56, 22, 4, 'ok') + yes(56, 62)), '警示灯灭了，能正常做咖啡', 'The warning is gone and you can make coffee'],
    adescale: [g(4, 4, p('M4 20H60V72H4z') + p('M8 60l6-7 7 6 6-8 8 7 7-6 7 6 6-5v18H8z', 'mid')) + bottle(84, 34), tankBox(10, 14, 16) + yes(94, 50), '程序走完，清水也冲过了', 'The cycle is finished and rinsed with fresh water'],
    aclean: [front(dots([[50, 52], [62, 58], [54, 70], [66, 74], [44, 66]], 'cof', 3)) + cloth(76, 60), front(yes(56, 62)), '各处干净，没有提示灯', 'Everything is clean and no reminder is lit']
  });

  // --- parts and words ---
  Object.assign(L.PART.coffee, {
    brewer: ['在机器里面，把咖啡粉压实，再让热水冲过去。多数机器可以从侧门取出来洗。', 'Sits inside. It presses the ground coffee and lets hot water through. On most machines it slides out at the side for rinsing.'],
    pucks: ['装咖啡渣的盒子，在接水盘后面，可以抽出来倒掉。', 'The box that catches used coffee. It sits behind the drip tray and slides out to empty.'],
    spout: ['咖啡流出来的地方，可以上下移动。', 'Where the coffee comes out. It slides up and down.'],
    milk: ['加热牛奶、打出奶泡的部分。', 'The part that heats and froths the milk.'],
    chute: ['咖啡粉掉下去的通道。上面的盖子打开，可以直接放现成的咖啡粉。', 'The channel that ground coffee falls through. Lift its lid to add ready-ground coffee.']
  });
  const small = (d, z, x, y) => g(x, y, d, z);
  L.WORD.push(
    ['coffee', /冲泡组件/, /brew group/i, '冲泡组件', 'Brew group', '机器里面的一个部件，把咖啡粉压实，再让热水冲过去。', 'A part inside the machine that presses the coffee and lets hot water through.', () => small(group(0, 0), .78, 14, 1)],
    ['coffee', /渣盒/, /grounds container/i, '渣盒', 'Grounds container', '装咖啡渣的盒子，在接水盘后面。', 'The box that catches used coffee, behind the drip tray.', () => small(box(0, 0, 1), .85, 4, 7)],
    ['coffee', /奶泡器/, /frother/i, '奶泡器', 'Milk frother', '把蒸汽打进牛奶、做出奶泡的部件。', 'The part that blows steam into milk to make foam.', () => small(frother(0, 0), .72, 30, 2)],
    ['coffee', /LatteGo/, /LatteGo/, 'LatteGo 奶壶', 'LatteGo container', '装在机器正面的奶壶，由两块组成，没有管子。', 'The milk container that clips onto the front. It is two pieces, with no tubes.', () => small(latte(0, 0), .75, 10, 7)],
    ['coffee', /咖啡粉口|粉道/, /pre-ground|coffee (duct|chute|funnel)|chute\b/i, '咖啡粉口', 'Coffee chute', '咖啡粉掉下来的通道。', 'The channel that ground coffee falls through.', () => small(chute(0, 0), .7, 14, 2)],
    ['coffee', /润滑脂/, /\bgrease\b/i, '润滑脂', 'Grease', '厂家给冲泡组件用的食品级润滑脂，涂薄薄一层。不要用别的油。', "The maker's food-safe grease for the brew group. Use a thin layer, and no other oil.", () => p('M8 14h34v16H8z', 'mid') + p('M42 22h8') + c(54, 26, 3, 'lit')]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
