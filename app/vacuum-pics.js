// Drawings for robot vacuums: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a maker's page.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./vacuum-models.js') : root.VacuumAtlas;
  if (!X || !X.H || !L || !P || !A || !A.VAC) return;
  const { p, c, r, t, g, arrow, turn, yes, bad, drop, clock, cloth, wall, plug } = X.H, D = X.D;

  // --- pieces ---
  // The underside, about 92 across, its front at the top. two = the ordinary 600 (yellow tabs, one brush with bristles), otherwise a single roller.
  const roller = (x, y, w, k = 'mid') => r(x, y, w, 9, 4, k), bristle = (x, y, w, k = 'act') => p(Array.from({ length: Math.floor(w / 5) }, (_, i) => `M${x + 3 + i * 5} ${y - 2}l2 13`).join(''), 'th') + r(x, y + 1, w, 7, 3, k);
  const under = (x, y, two = 1, z = 1, hair = 0) => g(x, y, c(46, 46, 45, 'dark') + c(46, 15, 6, 'mid') + r(4, 36, 9, 22, 3, 'mid') + r(79, 36, 9, 22, 3, 'mid') + r(19, 35, 54, 27, 3) + (two ? roller(22, 38, 48) + bristle(22, 49, 48) + r(26, 60, 9, 7, 2, 'lit') + r(57, 60, 9, 7, 2, 'lit') : roller(22, 44, 48, 'act')) + (hair ? p('M28 40q8 10 4 18M40 38q-6 12 4 20M54 40q8 8 0 18', 'redl') : ''), z);
  const top = (x, y, z = 1, k = 'lit') => g(x, y, c(46, 46, 45, 'mid') + c(46, 46, 32) + c(46, 46, 11, 'dark') + c(46, 68, 6, k), z);
  const bin = (x, y, z = 1, dirt = 1) => g(x, y, p('M4 6h68l6 34H-2z', 'mid') + r(24, 0, 28, 8, 3, 'lit') + (dirt ? p('M8 36q14-14 30-6t32 2v6H6z', 'dark') : ''), z);
  const filt = (x, y, z = 1, dusty = 1) => g(x, y, r(0, 0, 60, 30, 3) + p('M8 4v22M16 4v22M24 4v22M32 4v22M40 4v22M48 4v22', dusty ? 'thick' : 'th') + r(54, 8, 12, 14, 2, 'lit'), z);
  const can = (x, y) => p(`M${x} ${y}h44l-5 40h-34z`, 'mid') + p(`M${x + 12} ${y + 8}l3 26M${x + 22} ${y + 8}v26M${x + 32} ${y + 8}l-3 26`, 'th');
  const crumbs = (x, y) => [[-22, -14], [-4, -26], [18, -20], [26, 2], [10, 14], [-12, 10], [-28, 12], [4, 30]].map(([a, b], i) => c(x + a, y + b, i % 2 ? 2.5 : 3.5, 'red')).join('');
  const dry = (x, y) => drop(x, y, 1.2) + p(`M${x - 14} ${y + 16}L${x + 14} ${y - 12}`, 'banl');
  const spiral = (x, y, z = 1) => g(x, y, p('M0 0q8-8 12 2t-14 10-18-14 16-22 30 14-22 32', 'go'), z), again = x => arrow(x, 54, x + 18, 54) + top(x + 24, 26, .58) + spiral(x + 50, 52, .9);
  // The charging base from the front, about 60 across. on = its light.
  const base = (x, y, z = 1, on = 0) => g(x, y, r(8, 0, 44, 40, 6, 'mid') + p('M0 40h60l8 16H-8z') + r(17, 44, 8, 5, 1, 'lit') + r(35, 44, 8, 5, 1, 'lit') + (on ? c(30, 12, 5, 'ok') + p('M30 2v-6M20 6l-5-4M40 6l5-4', 'litl') : c(30, 12, 4, 'dark')), z);
  const phone = (x, y) => r(x, y, 34, 62, 6) + r(x + 4, y + 7, 26, 42, 2, 'glass') + c(x + 17, y + 56, 2, 'dark'), waves = (x, y, k = 'go') => p(`M${x - 14} ${y - 8}q14-14 28 0M${x - 8} ${y - 1}q8-8 16 0`, k) + c(x, y + 6, 2.5, 'dark');
  const router = (x, y) => r(x, y, 56, 18, 4, 'dark') + p(`M${x + 10} ${y}v-18M${x + 46} ${y}v-18`, 'thick') + c(x + 14, y + 9, 2.5, 'lit') + c(x + 24, y + 9, 2.5, 'lit'), sock = (x, y) => wall(x, y) + plug(x + 60, y + 14);
  // What a step says the robot shows: the first number after "错误", or how often it beeps.
  const shown = z => (m => m ? (m[1] === '响' ? m[2] + '×' : 'Error ' + m[2]) : 'Error ?')(/(错误|响) (\d+)/.exec(z));

  Object.assign(D, {
    rvunder: () => top(8, 8, .9) + turn(108, 54, 16) + under(134, 6) + p('M176 104l-6-26M212 104l-14-26', 'go'),
    rvspot: () => c(66, 54, 48) + crumbs(66, 54) + top(50, 38, .35) + arrow(66, 54, 84, 40) + arrow(124, 54, 144, 54) + top(150, 8, .9) + t(134, 100, 'SPOT', 13, 'v') + p('M154 88L186 72', 'go'),
    rvbin: () => top(4, 4, .62) + g(16, 58, bin(0, 0, .46, 0)) + arrow(33, 82, 33, 102) + arrow(66, 50, 82, 50) + bin(88, 14, .72) + arrow(114, 48, 114, 62) + can(92, 66) + again(156),
    rvfilter: () => bin(6, 10, .7, 0) + filt(12, 58, .8) + arrow(66, 72, 82, 68) + g(94, 26, filt(0, 0, .72), 1, 24) + can(88, 66) + again(156),
    rvbrush: () => under(4, 8, 1, .95, 1) + arrow(94, 54, 110, 54) + bristle(114, 30, 34) + r(108, 29, 6, 11, 2, 'lit') + roller(114, 62, 34) + r(108, 61, 6, 11, 2, 'lit') + p('M120 24q8 12 2 22M134 24q-6 12 4 22', 'redl') + again(160),
    rvnot: () => under(14, 8, 0) + p('M124 12v88', 'th') + r(140, 14, 86, 76, 5) + p('M152 32h60M152 48h60M152 64h40', 'th') + p('M136 96L230 10', 'banl'),
    rvtwo: () => under(12, 6) + yes(104, 14) + p('M120 8v92', 'th') + under(134, 6, 0) + t(226, 106, 'Plus', 12, 'v').replace('x="226"', 'x="214"'),
    rvsite: () => under(8, 8, 0, .9) + arrow(98, 54, 118, 54) + r(126, 16, 102, 74, 6) + p('M126 32h102', 'th') + r(136, 42, 36, 36, 3, 'mid') + p('M180 46h38M180 58h38M180 70h24', 'th'),
    rvcall: () => under(10, 8, 1, .9) + r(114, 18, 86, 70, 5) + yes(128, 34) + yes(128, 54) + yes(128, 74) + p('M144 34h46M144 54h46M144 74h34', 'th') + p('M206 100L234 72', 'thick'),
    // the other robots, and the other problems
    rvtry: () => c(66, 54, 48) + crumbs(66, 54) + top(10, 38, .35) + arrow(44, 54, 92, 54) + arrow(124, 54, 144, 54) + top(150, 8, .9) + p('M156 54h72', 'go'),
    rvroll: () => under(4, 8, 0, .95, 1) + arrow(94, 54, 110, 54) + roller(116, 40, 40, 'act') + r(108, 41, 8, 7, 2, 'lit') + p('M120 32q8 12 2 24M138 32q-6 12 4 24', 'redl') + arrow(134, 74, 134, 92) + again(160),
    rvrinse: () => p('M10 14h26q10 0 10 10v6', 'thick') + drop(46, 40) + drop(40, 52, .8) + drop(52, 54, .8) + filt(14, 62, .95, 0) + arrow(82, 66, 100, 66) + clock(126, 48, '24 h') + again(156),
    rvbase: () => base(18, 28, 1, 1) + arrow(128, 60, 96, 60) + sock(160, 30),
    rvpins: () => base(8, 34, .95) + cloth(44, 66) + arrow(84, 92, 56, 92) + under(112, 10, 0, .8) + r(140, 24, 9, 5, 1, 'lit') + r(152, 24, 9, 5, 1, 'lit') + cloth(168, 14) + arrow(204, 24, 172, 24),
    rvgreen: () => base(20, 24, 1.2) + r(118, 30, 44, 24, 3, 'mid') + p('M124 34h32v16h-32z', 'red') + arrow(116, 78, 62, 82) + bad(190, 42),
    rvplace: () => base(150, 40, 1, 1) + top(20, 22, .75) + arrow(96, 62, 138, 78) + p('M120 26l8 6M116 38h10', 'go'),
    rvhold: z => top(10, 8, 1) + arrow(100, 20, 68, 44) + clock(150, 44, ((/(\d+) 秒/.exec(z) || [0, ''])[1] + ' s').trim()) + arrow(180, 52, 200, 52) + yes(216, 52),
    rvbatt: () => r(40, 34, 84, 44, 5) + r(52, 26, 14, 8, 1, 'dark') + r(98, 26, 14, 8, 1, 'dark') + t(78, 63, '?', 22, 'v') + bad(154, 42) + under(170, 20, 0, .7),
    rvtemp: () => p('M44 22v44', 'cable') + c(44, 76, 12, 'red') + r(37, 14, 14, 54, 7) + p('M58 26h10M58 40h10M58 54h10', 'th') + t(80, 34, '104 °F', 14, 'v') + t(80, 78, '39 °F', 14, 'v') + base(162, 38, .9, 1),
    rvtime: () => base(20, 32, 1.1, 1) + top(28, 14, .5) + clock(150, 48, '') + arrow(176, 48, 196, 48) + yes(214, 48),
    rvswitch: () => top(10, 8, .95) + arrow(120, 28, 100, 44) + r(134, 34, 60, 34, 17, 'dark') + c(176, 51, 13, 'ok') + t(146, 57, 'I', 16, 'inv') + arrow(142, 90, 186, 90),
    rvspace: () => p('M10 14h220', 'thick') + g(92, 14, r(0, 0, 56, 14, 3, 'mid')) + arrow(88, 22, 30, 22) + arrow(152, 22, 210, 22) + arrow(120, 34, 120, 78) + top(103, 80, .36),
    rvapart: () => base(12, 32, .9, 1) + p('M74 64h92', 'go') + arrow(120, 64, 78, 64) + arrow(120, 64, 162, 64) + r(178, 34, 26, 50, 6, 'dark') + p('M191 30v-14M182 30l-8-12M200 30l8-12', 'redl'),
    rvtape: () => top(14, 10, .95) + p('M32 18l40-6 4 12-40 8z', 'red') + arrow(66, 14, 104, 4) + base(150, 34, 1) + p('M160 40l24-4 2 10-24 5z', 'red') + arrow(182, 38, 214, 22),
    rvcam: () => top(20, 10, .95) + c(62, 16, 6, 'dark') + cloth(76, 6) + arrow(120, 16, 84, 16) + yes(180, 52),
    rvwheel: () => under(10, 8, 0, .95) + arrow(104, 40, 104, 20) + arrow(104, 60, 104, 82) + g(170, 52, c(0, 0, 30, 'dark') + c(0, 0, 13) + p('M-26-6q12 8 24-2M4 20q10-6 18 0', 'redl')) + turn(170, 52, 42),
    rvfront: () => under(8, 8, 0, .95) + arrow(54, 20, 104, 20) + c(134, 28, 14, 'dark') + p('M112 28h44', 'thick') + p('M124 18q10 10 20 0', 'redl') + arrow(134, 50, 134, 82) + yes(190, 52),
    rvedge: () => c(60, 54, 8, 'dark') + p('M60 54L20 34M60 54L100 34M60 54V98', 'thick') + p('M52 46q8 14 18 4', 'redl') + arrow(76, 54, 120, 54) + p('M150 54l36-20M150 54l36 20M150 54h-6', 'thick') + c(150, 54, 8, 'dark') + yes(214, 54),
    rvbump: () => top(36, 14, .9) + p('M38 44q6-32 40-34t40 34', 'thick') + arrow(150, 20, 116, 30) + arrow(150, 44, 124, 46) + yes(196, 54),
    rvrug: () => top(14, 16, .5) + p('M6 68h70', 'thick') + p(Array.from({ length: 12 }, (_, i) => `M${8 + i * 6} 68v-12`).join(''), 'th') + bad(66, 24) + arrow(92, 54, 128, 54) + top(148, 18, .5) + p('M136 68h90', 'thick') + yes(212, 30),
    rvsuck: () => bin(10, 20, .8) + arrow(48, 60, 48, 86) + under(112, 8, 0, .95) + r(140, 42, 34, 12, 3, 'dark') + p('M146 48h22', 'redl') + arrow(222, 48, 182, 48),
    rvcheck: () => under(16, 8, 0, .95) + c(60, 82, 16, 'dark') + arrow(130, 78, 82, 82) + t(140, 60, '?', 30, 'v'),
    rvnoopen: () => under(16, 8, 0, .95) + c(28, 30, 3, 'dark') + c(92, 30, 3, 'dark') + p('M130 20l36 36M166 56l-6 10-8-8z', 'thick') + bad(196, 40),
    rvnocap: () => bristle(30, 40, 80) + p('M30 36h-14v16h14', 'redl') + arrow(20, 80, 20, 60) + bad(150, 48) + r(180, 40, 14, 18, 3, 'lit'),
    rvhair: () => roller(20, 34, 90, 'act') + r(10, 34, 10, 9, 2, 'dark') + c(116, 38, 5, 'dark') + p('M24 26q8 14 0 26M100 26q-8 14 2 26', 'redl') + arrow(40, 66, 40, 92) + turn(176, 48, 22) + roller(150, 74, 56, 'act'),
    rvwipe: () => roller(20, 40, 90, 'act') + cloth(50, 32) + arrow(96, 74, 40, 74) + yes(140, 46) + p('M190 20l-8 14h16l-8 14', 'litl'),
    rvcliff: () => under(10, 8, 0, .95) + c(30, 24, 4, 'dark') + c(78, 24, 4, 'dark') + c(24, 78, 4, 'dark') + c(84, 78, 4, 'dark') + cloth(84, 16) + arrow(132, 26, 92, 26) + yes(176, 54),
    rvsun: () => base(70, 40, 1.1) + c(24, 22, 12, 'lit') + p('M24 2v-1M42 22h8M36 34l8 8M24 40v8', 'litl') + arrow(46, 34, 72, 46) + bad(170, 50),
    rvclear: () => base(90, 40, .95, 1) + p('M22 98V60h26v38M22 60V32', 'thick') + arrow(50, 50, 20, 24) + p('M176 92q10-24 24-10l22 4v8h-46z', 'mid') + arrow(186, 66, 216, 48),
    rvbeacon: () => base(20, 24, 1.2) + r(34, 34, 44, 12, 2, 'glass') + cloth(60, 26) + arrow(114, 38, 76, 40) + yes(160, 54),
    rvcarry: () => top(10, 30, .6) + arrow(66, 30, 126, 30) + base(160, 44, .95, 1) + top(104, 48, .5) + arrow(150, 72, 164, 80),
    rvhouse: () => p('M30 52L90 14L150 52', 'thick') + r(40, 50, 100, 48, 2) + p('M90 50v48M40 74h50', 'th') + base(46, 78, .3, 1) + top(110, 58, .28) + p('M108 72Q80 92 66 88', 'redl') + t(176, 62, '?', 30, 'v'),
    rvbands: z => router(14, 48) + waves(42, 20) + arrow(80, 52, 108, 52) + t(118, 44, '2.4 GHz', 16, 'v') + yes(210, 38) + t(118, 82, '5 GHz', 16, 'v') + (/5 GHz 都行/.test(z) ? yes(210, 76) : bad(210, 76)),
    rvphone: () => phone(26, 22) + waves(43, 42) + arrow(72, 52, 110, 52) + top(122, 14, .85) + waves(161, 52, 'litl'),
    rvrouter: () => router(12, 60) + waves(40, 32) + p('M68 69h28', 'cable') + arrow(100, 88, 136, 88) + plug(112, 60) + clock(178, 46, '10 s'),
    rvnear: () => router(14, 52) + waves(42, 24) + base(168, 40, .9, 1) + arrow(160, 66, 88, 66),
    rvlight: z => top(16, 6, 1) + p('M62 52m-16 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0', /[绿蓝]灯|橙灯|灯变蓝|Wi-Fi 灯/.test(z) ? 'go' : 'redl') + p('M100 22l12-8M104 40h14M104 66h14', /[绿蓝]灯|橙灯|灯变蓝|Wi-Fi 灯/.test(z) ? 'go' : 'redl') + arrow(150, 84, 116, 66) + (/响/.test(z) ? t(150, 50, shown(z), 26, 'v') : p('M150 34h70M150 50h70', 'th')),
    rvnumber: z => top(12, 10, .9) + r(110, 26, 116, 44, 8) + p('M110 44l-14 6 14 6', 'b') + t(124, 54, shown(z), 18, 'v') + arrow(168, 100, 168, 78),
    rvwait: () => phone(30, 22) + waves(47, 42) + bad(76, 30) + clock(130, 46, '') + arrow(160, 48, 196, 48) + top(196, 30, .4)
  });
  // --- a drawing for every answer of the two questions (pairs.js) ---
  const N = { rvTabs: () => under(74, 8), rvRoller: () => under(74, 8, 0), rvLeft: () => c(120, 54, 48) + crumbs(120, 54), rvClean: () => c(120, 54, 48) + yes(120, 54), rvStuck: () => under(28, 8, 1, 1, 1) + t(174, 60, 'Error 2', 18, 'v'), rvStop: () => under(74, 8, 0, 1, 1) };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['rvdebris/rvunder'] = { yes: 'rvTabs', no: 'rvRoller' }; P.ONE['rvdebris/rvspot'] = { left: 'rvLeft', clean: 'rvClean', error: 'rvStuck' }; P.ONE['rvdebris/rvtry'] = { left: 'rvLeft', clean: 'rvClean', error: 'rvStop' };

  // The lists: what is the same in several of them, then one drawing for each step of a problem.
  const STILL = /^(还是|还有碎屑|别的编号|别的灯|清完又亮)/, BY = {
    rvcharge: [[/^触点发绿/, 'rvgreen'], [/^先从墙上拔掉/, 'rvpins'], [/台灯|电源线|适配器/, 'rvbase'], [/^DOCK/, 'rvlight'], [/按住 CLEAN/, 'rvhold'], [/杂牌|别的充电座|别家/, 'rvbatt'], [/太冷/, 'rvtemp'], [/侧面的电源开关|机器的电源开关|总开关/, 'rvswitch'], [/^从空充|^橙灯/, 'rvtime'], [/./, 'rvplace']],
    rvdock: [[/^先从墙上/, 'rvpins'], [/靠墙/, 'rvspace'], [/^虚拟墙|磁条/, 'rvapart'], [/贴纸/, 'rvtape'], [/侧轮/, 'rvwheel'], [/重启/, 'rvhold'], [/房子太大/, 'rvhouse'], [/^不要/, 'rvsun'], [/椅子/, 'rvclear'], [/定位窗口/, 'rvbeacon'], [/再打开/, 'rvswitch'], [/插着电|有没有电/, 'rvbase'], [/^CLEAN/, 'rvlight'], [/传感器/, 'rvcliff'], [/./, 'rvcarry']],
    rvjam: [[/黄色卡扣/, 'rvbrush'], [/^不要在少了/, 'rvnocap'], [/底盖/, 'rvnoopen'], [/^边刷/, 'rvedge'], [/^(前轮|小前轮|前面的小轮)/, 'rvfront'], [/^(侧轮|两个大轮子)/, 'rvwheel'], [/^前挡板/, 'rvbump'], [/厚地毯/, 'rvrug'], [/^风扇/, 'rvsuck'], [/^拖地/, 'rvcheck'], [/湿布擦/, 'rvwipe'], [/^(清掉两头|用手转|装回主刷|主刷和盖板)/, 'rvhair'], [/./, 'rvroll']],
    rvwifi: [[/VPN.*路由器拔电|路由器拔电/, 'rvrouter'], [/频段|2\.4 GHz/, 'rvbands'], [/^看(机器上的)? ?Wi-Fi 灯/, 'rvlight'], [/按住|^照说明书重置/, 'rvhold'], [/^等超过/, 'rvwait'], [/离路由器近|信号/, 'rvnear'], [/充电座上/, 'rvplace'], [/./, 'rvphone']],
    rvcode: [[/^错误|^充电错误/, 'rvnumber'], [/^说的是(刷子|主刷)/, 'rvroll'], [/^说的是(传感器|台阶)/, 'rvcliff'], [/^说的是滤网/, 'rvrinse'], [/^说的是充电/, 'rvpins'], [/^说的是尘盒/, 'rvbin'], [/^说的是电池/, 'rvbatt'], [/^按键没反应/, 'rvhold'], [/^在上面选/, 'rvsite'], [/^红灯(闪|一直亮)|^红光|^红灯一明|^只有|^CLEAN|电源灯闪红/, 'rvlight'], [/./, 'rvsite']]
  };
  const RULES = [[STILL, 'rvcall'], [/让它开始清扫/, 'rvtry'], [/再翻过来看/, 'rvunder'], [/先在上面的型号/, 'rvsite'], [/晾 24 小时，全干了/, 'rvrinse'], [/黄色卡扣，取出/, 'rvbrush'], [/取出两根主刷|(取|拿)出主刷/, 'rvroll'], [/^让它停下[^。]*(取下|取出|抽出左边的)滤网/, 'rvfilter'], [/^让它停下.*(抽出|取出)尘盒/, 'rvbin'], [/主刷盖板/, 'rvunder'], [/^把它正着放/, 'rvspot'], [/取下滤网/, 'rvfilter'], [/取出主刷/, 'rvbrush'], [/抽出尘盒/, 'rvbin'], [/^还有碎屑/, 'rvcall'], [/^不要照这里/, 'rvnot'], [/^不要只看型号/, 'rvtwo'], [/支持网站/, 'rvsite']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'vacuum' ? !STILL.test(zh) && ((BY[id] || []).find(q => q[0].test(zh)) || [])[1] || (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.vacuum = {
    rvcharge: [base(30, 34) + top(36, 12, .5, 'red') + bad(106, 20), base(30, 34, 1, 1) + top(36, 12, .5) + yes(106, 20), '放上充电座，灯亮，或响一声', 'On its base a light comes on or it beeps'], rvdock: [base(70, 40, .8) + top(4, 14, .5) + p('M36 60q-20 20 6 30t30-14', 'redl') + bad(110, 18), base(60, 40, .8, 1) + top(4, 40, .5) + arrow(48, 64, 62, 72) + yes(110, 18), '扫完自己回去充电', 'It drives back and charges when it is done'],
    rvjam: [under(14, 6, 0, .95, 1) + bad(112, 18), under(14, 6, 0, .95) + yes(112, 18), '刷子和轮子都转得顺', 'Brushes and wheels turn freely'], rvcode: [top(14, 6, .95, 'red') + p('M100 30l12-6M102 50h12', 'redl') + bad(112, 82), top(14, 6, .95) + yes(112, 82), '没有红灯，也不报错', 'No red light and no error'],
    rvwifi: [top(6, 30, .6) + waves(88, 40, 'redl') + bad(88, 70), top(6, 30, .6) + waves(88, 40) + yes(88, 70), 'App 里显示已连接', 'The app shows it as connected'], rvother: [g(12, 6, under(0, 0, 0), 1), g(12, 6, under(0, 0), 1), '有两个黄色卡扣和毛刷，才照普通 600 的步骤做', 'Only a robot with two yellow tabs and a bristle brush fits the steps for an ordinary 600'], rvdebris: [c(58, 52, 42) + crumbs(58, 52) + bad(104, 18), c(58, 52, 42) + yes(104, 18), '同一小块地，扫一次就干净', 'One run leaves the same patch clean'] };
  L.PART.vacuum = {
    dustbin: ['装扫进来的碎屑，往外抽就能取出。能不能水洗，各款不一样。', 'Holds what was picked up and pulls out. Whether it may be washed differs by model.'], filter: ['在尘盒上，挡住灰。有的只能磕干净，有的能水洗，看你这一款的步骤。', 'Sits on the bin and holds back dust. Some may only be tapped clean and others may be washed, so follow the steps for yours.'],
    brushes: ['一根或两根滚动的刷子，把碎屑扫进尘盒。毛发爱缠在两头。', 'One or two rolling brushes that sweep debris into the bin. Hair winds around their ends.'], bearings: ['套在主刷两头的小帽，普通 600 的是黄色。里面容易缠毛发，少了它不要开机。', 'Caps at the ends of the brushes, yellow on an ordinary 600, where hair collects. Do not run the robot without them.'],
    guard: ['盖住主刷的框或盖子，靠卡扣固定。', 'The frame or door over the brushes. Tabs hold it.'], buttons: ['开始、停止和灯都在这里。Roomba 上，CLEAN 扫全屋，SPOT 只扫一小圈。', 'You start and stop it here, and its lights are here too. On a Roomba, CLEAN does the whole room and SPOT one small circle.'],
    bumper: ['前面会往里缩的一圈，碰到东西就转弯。卡住了，它会乱走或停下。', 'The rim at the front that gives way when it meets something. If it sticks, the robot wanders or stops.'], dock: ['机器回来充电的座子。两边和前面要空出来，触点要干净。', 'The robot comes back here to charge. It needs space on both sides and in front, and clean contacts.'],
    side: ['伸在外面的小刷子，把墙边的碎屑拨进来。', 'The small brush at the side that flicks debris in from the edges.'], caster: ['前面的小轮，会缠头发。', 'The small wheel at the front. Hair winds around it.'], wheels: ['带着机器走的两个轮子。', 'The two wheels that move the robot.'], body: ['机身。底盖不要自己打开。', 'The body. Do not open the bottom cover yourself.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['vacuum', /轴套/, /\bbearings?\b/i, '轴套', 'Brush bearing', '主刷两头的黄色小帽，能拔下来。', 'The yellow cap at each end of a main brush. It pulls off.', () => small(roller(12, 12, 32) + r(4, 11, 9, 12, 2, 'lit'))],
    ['vacuum', /黄色卡扣/, /\byellow tabs?\b/i, '黄色卡扣', 'Yellow tab', '主刷盖板边上的两个小扳手，往上扳就开。', 'Two small levers at the edge of the brush guard. Lift them to open it.', () => small(r(2, 8, 44, 16, 3) + r(8, 20, 9, 8, 2, 'lit') + r(31, 20, 9, 8, 2, 'lit'))],
    ['vacuum', /触点/, /\b(?:contacts|pins)\b/i, '触点', 'Charging contacts', '机器底下和充电座上的小金属片，碰在一起才充得进电。', 'Small metal plates under the robot and on its base. It charges only where they touch.', () => small(r(4, 14, 40, 20, 4, 'mid') + r(11, 20, 9, 7, 1, 'lit') + r(28, 20, 9, 7, 1, 'lit'))],
    ['vacuum', /悬崖传感器|防跌传感器/, /\b(?:cliff|drop) sensors?\b/i, '悬崖传感器', 'Cliff sensor', '机器底下的小窗口，看前面是不是台阶。脏了，它会以为到处是台阶。', 'Small windows underneath that look for stairs. When they are dirty, it sees a drop everywhere.', () => small(c(24, 22, 17) + c(24, 11, 3, 'dark') + c(12, 28, 3, 'dark') + c(36, 28, 3, 'dark'))],
    ['vacuum', /定位窗口/, /\blocation beacon\b/i, '定位窗口', 'Location beacon', '充电座上的深色小窗口，机器靠它找到座。', 'The dark window on the dock that the robot steers by.', () => small(r(8, 6, 32, 32, 4, 'mid') + r(13, 12, 22, 9, 2, 'glass'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
