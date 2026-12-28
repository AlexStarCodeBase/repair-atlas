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
  const again = (x, y = 14) => arrow(x - 20, y + 38, x - 4, y + 38) + front(x, y, 'even', .6) + yes(x + 44, y + 2);

  Object.assign(D, {
    waface: () => front(14, 8, 'even') + yes(92, 16) + p('M112 8v92', 'th') + top(128, 8, '', .8) + bad(190, 14) + g(200, 4, r(0, 0, 32, 46, 3) + c(16, 24, 10, 'dark') + r(0, 48, 32, 46, 3) + c(16, 72, 10, 'dark'), .95) + bad(216, 50),
    wawhen: () => front(30, 8, 'side', 1, 4) + shaking(28, 10) + t(150, 74, '?', 44, 'v'),
    waload: () => front(8, 10, 'side', .95) + arrow(79, 56, 95, 56) + front(98, 10, 'even', .95) + again(185, 24),
    walevel: () => front(14, 14, '', .9, 0) + level(17, 0) + floor(4, 98, 90) + arrow(96, 24, 80, 30) + foot(124, 92) + wrench(142, 72, 90) + turn(124, 40, 13, 1) + again(185, 24),
    wadrum: () => front(16, 8) + arrow(110, 40, 74, 50) + arrow(74, 62, 110, 72) + back(138, 8, 1, .95) + t(214, 60, '?', 24, 'v'),
    wabolts: () => g(32, 8, plug(0, 0), .7) + bad(72, 14) + back(52, 32, 1, .72) + wrench(112, 75, 90) + turn(126, 42, 12, -1) + arrow(128, 74, 146, 74) + back(154, 32, 0, .72) + yes(216, 38),
    waspread: () => front(20, 8, 'side') + arrow(100, 54, 124, 54) + front(132, 8, 'even') + yes(212, 16),
    waask: () => back(24, 8) + t(108, 74, '?', 36, 'v') + r(146, 16, 78, 74, 5) + p('M158 34h54M158 50h54M158 66h36', 'th'),
    wastand: () => foot(38, 92) + foot(78, 92) + floor(16, 96, 86) + yes(58, 40) + p('M116 8v92', 'th') + g(140, 6, r(0, 0, 44, 44, 4) + c(22, 24, 13, 'dark') + r(0, 46, 44, 44, 4) + c(22, 70, 13, 'dark'), 1) + bad(200, 30),
    wacall: () => front(16, 8, 'even', .95, 0) + shaking(18, 6) + r(120, 18, 84, 72, 5) + yes(134, 34) + yes(134, 54) + yes(134, 74) + p('M150 34h44M150 54h44M150 74h30', 'th')
  });
  // --- a drawing for every answer of the three questions (pairs.js) ---
  const N = { waFront: () => front(84, 8, 'even'), waOther: () => top(58, 8, '', .95) + g(154, 6, r(0, 0, 40, 46, 3) + c(20, 24, 13, 'dark') + r(0, 48, 40, 46, 3) + c(20, 72, 13, 'dark')), waNew: () => front(64, 8) + p('M150 30l24-12 24 12v34l-24 12-24-12zM150 30l24 12 24-12M174 42v34', 'l'), waOnce: () => front(84, 8, 'side', 1, 3) + shaking(82, 8), waAlways: () => [22, 96, 170].map(x => front(x, 26, 'even', .62, 4) + g(x, 22, shaking(0, 0), .62)).join(''), waMoves: () => front(50, 8) + arrow(146, 44, 116, 44) + arrow(146, 62, 176, 62) + yes(196, 53), waStuck: () => front(50, 8) + arrow(176, 53, 138, 53) + bad(196, 53) };
  Object.assign(P.N, N); for (const k in N) D['pair-' + k] = N[k];
  P.ONE['washake/waface'] = { yes: 'waFront', no: 'waOther' }; P.ONE['washake/wawhen'] = { new: 'waNew', once: 'waOnce', always: 'waAlways' }; P.ONE['washake/wadrum'] = { moves: 'waMoves', stuck: 'waStuck' };

  const RULES = [[/^(?:是|看它是不是) ?LG 的滚筒/, 'waface'], [/什么时候开始晃/, 'wawhen'], [/^按暂停，等滚筒停稳、水排掉/, 'waload'], [/顶板的对角/, 'walevel'], [/推一推滚筒/, 'wadrum'], [/^先拔掉插头/, 'wabolts'], [/^按暂停，等滚筒停稳，把衣服/, 'waspread'], [/^刚装好的滚筒/, 'waask'], [/^看四只脚/, 'wastand'], [/^还是晃/, 'wacall']];
  const pick = X.pick; X.pick = (zh, id, cat) => cat === 'wash' ? (RULES.find(q => q[0].test(zh)) || [])[1] || '' : pick(zh, id, cat);

  L.LOOKS.wash = {
    washake: [front(24, 6, 'side', 1, 4) + shaking(22, 6), front(24, 6, 'even') + yes(108, 16), '脱水时只有一点抖，机器不走动', 'Only a little shaking in the spin, and it stays in its place'],
    waother: [top(24, 6) + bad(108, 16), front(24, 6, 'even') + yes(108, 16), '门在正面的 LG 洗衣机，才照这里的步骤做', 'The steps here fit only an LG washer with the door in front']
  };
  L.PART.wash = {
    wdrum: ['装衣服的不锈钢桶，脱水时转得最快。', 'The steel drum that holds the laundry. It turns fastest in the spin.'], laundry: ['缠在一边，重量就偏了。大约三分之二满最好。', 'Tangled on one side, it puts the weight there. About two thirds full is best.'], wfeet: ['底下四只能调高低的脚，上面有锁紧螺母。', 'The four feet underneath that can be set higher or lower. Each has a lock nut.'],
    shipbolts: ['运输时固定滚筒的长螺栓，在背后。装好后必须拆掉。', 'Long bolts at the back that hold the drum in transport. They have to come out once the washer is in place.'], foamblock: ['运输时垫在滚筒底下的泡沫，也要拿走。', 'The foam under the drum in transport. It has to come out too.'], wkeys: ['UE 说的是衣服不平衡。', 'UE means that the laundry is unbalanced.'],
    wdoor: ['滚筒停稳以后才能开。', 'Open it only once the drum stands still.'], wbody: ['机身。不要自己拆开。', 'The cabinet. Do not open it yourself.']
  };
  const small = (d, z = 1, x = 2, y = 2) => g(x, y, d, z);
  L.WORD.push(
    ['wash', /运输螺栓/, /\bshipping bolts?\b/i, '运输螺栓', 'Shipping bolt', '出厂时在背后固定滚筒的长螺栓，装好后要拆掉。', 'A long bolt that holds the drum from the back until the washer is in place.', () => small(r(6, 12, 34, 7, 3, 'mid') + r(2, 8, 10, 15, 2, 'lit'))],
    ['wash', /锁紧螺母/, /\block nuts?\b/i, '锁紧螺母', 'Lock nut', '机脚上的螺母，拧紧后脚就不会自己转动。', 'The nut on a foot. Once tight, it keeps the foot from turning by itself.', () => small(foot(24, 36))]
  );
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
