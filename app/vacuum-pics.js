// Drawings for robot vacuums: the steps, what the problem looks like, and what the parts are.
// Same shapes and rules as pics.js: drawn here by hand, nothing traced or copied from a maker's page.
(function (root) {
  const node = typeof module !== 'undefined', X = node ? require('./pod-pics.js') : root.AtlasPics, L = node ? require('./looks.js') : root.AtlasLooks, P = node ? require('./pairs.js') : root.AtlasPairs, A = node ? require('./vacuum-models.js') : root.VacuumAtlas;
  if (!X || !X.H || !L || !P || !A || !A.VAC) return;
  const { p, c, r, t, g, arrow, turn, yes, bad, drop } = X.H, D = X.D;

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

  Object.assign(D, {
    rvunder: () => top(8, 8, .9) + turn(108, 54, 16) + under(134, 6) + p('M176 104l-6-26M212 104l-14-26', 'go'),
    rvspot: () => c(66, 54, 48) + crumbs(66, 54) + top(50, 38, .35) + arrow(66, 54, 84, 40) + arrow(124, 54, 144, 54) + top(150, 8, .9) + t(134, 100, 'SPOT', 13, 'v') + p('M154 88L186 72', 'go'),
    rvbin: () => top(4, 4, .62) + g(16, 58, bin(0, 0, .46, 0)) + arrow(33, 82, 33, 102) + arrow(66, 50, 82, 50) + bin(88, 14, .72) + arrow(114, 48, 114, 62) + can(92, 66) + again(156),
    rvfilter: () => bin(6, 10, .7, 0) + filt(12, 58, .8) + arrow(66, 72, 82, 68) + g(94, 26, filt(0, 0, .72), 1, 24) + can(88, 66) + again(156),
    rvbrush: () => under(4, 8, 1, .95, 1) + arrow(94, 54, 110, 54) + bristle(114, 30, 34) + r(108, 29, 6, 11, 2, 'lit') + roller(114, 62, 34) + r(108, 61, 6, 11, 2, 'lit') + p('M120 24q8 12 2 22M134 24q-6 12 4 22', 'redl') + again(160),
    rvnot: () => under(14, 8, 0) + p('M124 12v88', 'th') + r(140, 14, 86, 76, 5) + p('M152 32h60M152 48h60M152 64h40', 'th') + p('M136 96L230 10', 'banl'),
    rvtwo: () => under(12, 6) + yes(104, 14) + p('M120 8v92', 'th') + under(134, 6, 0) + t(226, 106, 'Plus', 12, 'v').replace('x="226"', 'x="214"'),
    rvsite: () => under(8, 8, 0, .9) + arrow(98, 54, 118, 54) + r(126, 16, 102, 74, 6) + p('M126 32h102', 'th') + r(136, 42, 36, 36, 3, 'mid') + p('M180 46h38M180 58h38M180 70h24', 'th'),
    rvcall: () => under(10, 8, 1, .9) + r(114, 18, 86, 70, 5) + yes(128, 34) + yes(128, 54) + yes(128, 74) + p('M144 34h46M144 54h46M144 74h34', 'th') + p('M206 100L234 72', 'thick')
  });
  // --- a drawing for every answer of the two questions (pairs.js) ---
  const N = { rvTabs: () => under(74, 8), rvRoller: () => under(74, 8, 0), rvLeft: () => c(120, 54, 48) + crumbs(120, 54), rvClean: () => c(120, 54, 48) + yes(120, 54), rvStuck: () => under(28, 8, 1, 1, 1) + t(174, 60, 'Error 2', 18, 'v') };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['rvdebris/rvunder'] = { yes: 'rvTabs', no: 'rvRoller' }; P.ONE['rvdebris/rvspot'] = { left: 'rvLeft', clean: 'rvClean', error: 'rvStuck' };

  const RULES = [[/主刷盖板/, 'rvunder'], [/^把它正着放/, 'rvspot'], [/取下滤网/, 'rvfilter'], [/取出主刷/, 'rvbrush'], [/抽出尘盒/, 'rvbin'], [/^还有碎屑/, 'rvcall'], [/^不要照这里/, 'rvnot'], [/^不要只看型号/, 'rvtwo'], [/支持网站/, 'rvsite']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'vacuum' ? (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.vacuum = { rvother: [g(12, 6, under(0, 0, 0), 1), g(12, 6, under(0, 0), 1), '有两个黄色卡扣和毛刷，才照这里的步骤做', 'Only a robot with two yellow tabs and a bristle brush fits the steps here'], rvdebris: [c(58, 52, 42) + crumbs(58, 52) + bad(104, 18), c(58, 52, 42) + yes(104, 18), '同一小块地，按 SPOT 扫一次就干净', 'One SPOT run leaves the same patch clean'] };
  L.PART.vacuum = {
    dustbin: ['装扫进来的碎屑。按住释放键往外抽。不能水洗。', 'Holds what was picked up. Press the release tab and pull. Do not wash it.'], filter: ['在尘盒上，挡住灰。磕干净就行，不能水洗。', 'Sits on the bin and holds back dust. Tap it clean. Do not wash it.'],
    brushes: ['一把毛刷、一根胶刷，把碎屑扫进尘盒。', 'One with bristles and one of rubber. They sweep debris into the bin.'], bearings: ['套在主刷两头的黄色小帽，里面容易缠毛发。少了它不要开机。', 'Yellow caps at the ends of the brushes, where hair collects. Do not run the robot without them.'],
    guard: ['盖住主刷的框，扳起两个黄色卡扣就能打开。', 'The frame over the brushes. Lift its two yellow tabs to open it.'], buttons: ['CLEAN 扫全屋，SPOT 只扫一小圈。', 'CLEAN does the whole room. SPOT does one small circle.'],
    side: ['伸在外面的小刷子，把墙边的碎屑拨进来。', 'The small brush at the side that flicks debris in from the edges.'], caster: ['前面的小轮，会缠头发。', 'The small wheel at the front. Hair winds around it.'], wheels: ['带着机器走的两个轮子。', 'The two wheels that move the robot.'], body: ['机身。底盖不要自己打开。', 'The body. Do not open the bottom cover yourself.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['vacuum', /轴套/, /\bbearings?\b/i, '轴套', 'Brush bearing', '主刷两头的黄色小帽，能拔下来。', 'The yellow cap at each end of a main brush. It pulls off.', () => small(roller(12, 12, 32) + r(4, 11, 9, 12, 2, 'lit'))],
    ['vacuum', /黄色卡扣/, /\byellow tabs?\b/i, '黄色卡扣', 'Yellow tab', '主刷盖板边上的两个小扳手，往上扳就开。', 'Two small levers at the edge of the brush guard. Lift them to open it.', () => small(r(2, 8, 44, 16, 3) + r(8, 20, 9, 8, 2, 'lit') + r(31, 20, 9, 8, 2, 'lit'))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
