// The Roomba 600 series and its one answer so far, written like ebike-models.js. One thing is cleaned at a time, and after each the same patch of floor is tried again,
// so the reader sees which one it was. Never a step here: the battery, the charging base, the bottom cover.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./vacuum-kb.js') : root.VacuumAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (vacuum-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'dust', zh: '集尘', en: 'Dust', parts: ['dustbin', 'filter'] }, { id: 'sweep', zh: '清扫', en: 'Sweeping', parts: ['brushes', 'bearings', 'guard', 'side'] },
    { id: 'move', zh: '行走', en: 'Moving', parts: ['wheels', 'caster'] }, { id: 'body', zh: '机身和按键', en: 'Body and buttons', parts: ['buttons', 'body'] }
  ];
  // own = iRobot's pages about this series, or about every series with it named.
  const V = {
    rv6: { own: ['rvcare', 'rvbin', 'rvbrush', 'rvspot', 'rvoften', 'rverr', 'rvkinds'], shop: ['iRobot 客服', 'iRobot Customer Care'] },
    any: { own: [], shop: ['iRobot 客服', 'iRobot Customer Care'] }
  };

  // Which robot it is comes first, by what is on the underside: 615 is the number of an ordinary 600 and of a Plus 600.
  const ANSWERS = {
    rvdebris: () => [['扫完仍有碎屑', '先看它在同一小块地上吸不吸得起来，再依次清尘盒、滤网和主刷。每清一样，都回到那里再试一次。', 'Debris is left after cleaning', 'First see whether it can pick up on one small patch. Then clean the bin, the filter and the brushes in turn, and try the same patch after each.', { elec: 1 }], [
      ['kind', 'guard', 'rvunder', ['rv.tabs', 'rv.kinds'], '让机器停下，从充电座上拿开，翻过来看：主刷盖板上有两个黄色卡扣，里面有一把毛刷吗？', '不要只看型号数字：615 有普通款，也有 Plus 款，清法不同。', 'Stop the robot, take it off its base and turn it over. Does the brush guard have two yellow tabs, with a bristle brush inside?', 'Do not go by the number alone: there is an ordinary 615 and a Plus 615, and they are cleaned differently.',
        { ask: [['yes', '有黄色卡扣和毛刷', 'Yes, yellow tabs and a bristle brush', 'spot'], ['no', '没有，只有一根滚刷', 'No, just a single roller', 'goto:rvother'], ['unsure', '看不清', 'Cannot tell', 'spot']], say: ['让机器停下，从充电座上拿开，再翻过来看。主刷盖板有两个黄色卡扣、里面有一把毛刷，才是普通 600 系列。', 'Stop the robot, take it off its base and turn it over. Only the ordinary 600 series has two yellow tabs on the brush guard and a bristle brush inside.'] }],
      ['spot', 'buttons', 'rvspot', ['rv.spot', 'rv.err'], '把它正着放在有碎屑的地方，按 SPOT。它停下后，碎屑还在吗？', '它会在大约 1 米（3 英尺）宽的一圈里来回扫。记住这个位置，后面都在这里试。', 'Set it upright on the debris and press SPOT. When it stops, is the debris still there?', 'It covers a circle about 3 ft (1 m) wide and comes back. Remember the spot, because every later try is done here.',
        { ask: [['left', '还有', 'Yes, some is left', 'bin'], ['clean', '没有了，扫干净了', 'No, it is clean', 'solved', ['它吸得起来，之前可能没扫到这里', 'it does pick up, and may have missed this place before']], ['error', '主刷不转，或报 Error 2', 'The brushes do not turn, or it reports Error 2', 'brush', ['有东西挡住主刷', 'something that stops the main brushes']], ['unsure', '不确定', 'Not sure', 'bin']], say: ['把它正着放在有碎屑的地方，按 SPOT，等它停下，看碎屑还在不在。记住这个位置。报 Error 2 就直接清主刷。', 'Set it upright on the debris, press SPOT, wait until it stops and see what is left. Remember the spot. If it reports Error 2, go straight to the brushes.'] }],
      ['bin', 'dustbin', 'rvbin', ['rv.bin', 'rv.dry'], '等它停下，按住释放键抽出尘盒，倒空，装回去，再在同一处按 SPOT。', '不要水洗尘盒，也不要让它沾水。厂家建议每次用完都倒。', 'Wait until it stops. Press the release tab, pull the bin out, empty it and put it back. Then press SPOT on the same patch.', 'Do not wash the bin or get it wet. The maker says to empty it after every use.'],
      ['filter', 'filter', 'rvfilter', ['rv.filter', 'rv.dry'], '让它停下，抽出尘盒，取下滤网，在垃圾桶边轻轻磕掉灰。都装回去，再在同一处按 SPOT。', '不要水洗滤网。每周清一次，有宠物就两次。用了 2 个月，就换新的。', 'Stop it and pull the bin out. Take out the filter and tap the dust off against a trash can. Put both back, then press SPOT on the same patch.', 'Do not wash the filter. Clean it once a week, or twice with pets. After 2 months, fit a new one.'],
      ['brush', 'brushes', 'rvbrush', ['rv.hair', 'rv.caps'], '让它停下，翻过来，扳起两个黄色卡扣，取出主刷，清掉毛发。都装回去，再在同一处按 SPOT。', '两头的黄色轴套也要取下来，把轴套里和金属轴上的毛发清掉。不要在少了轴套时开机。找不到黄色卡扣就停下，那是别的系列。', 'Stop it and turn it over. Lift both yellow tabs, take the brushes out and remove the hair. Put it all back, then press SPOT on the same patch.', 'Take off the yellow bearings at the ends too, and clear the hair inside them and on the metal shafts. Do not run it without the bearings. If there are no yellow tabs, stop: it is another series.']
    ], ['还有碎屑：联系 iRobot 客服，把做过的检查和每次试的结果告诉他们。不要打开底盖。', 'If debris is still left, contact iRobot Customer Care. Tell them what you cleaned and what each try showed. Do not open the bottom cover.']]
  };
  // Another series: nothing is cleaned here, because what may get wet and how the brushes come out differ. The first question of the check leads here.
  const OTHER = [['这台不是普通 600 系列', '这里的步骤不适用。先认清是哪个系列，再照 iRobot 那个系列的页面清理。', ['不要照这里的步骤清理。哪些零件不能沾水、主刷怎么取，各系列不一样。', '不要只看型号数字：615 有普通款，也有 Plus 615。普通款有两个黄色卡扣和一把毛刷，Plus 款只有一根滚刷。', '到 iRobot 支持网站选你的机型，照那一页清理。拿不准，就联系 iRobot 客服。']],
    ['This is not an ordinary 600 series', 'The steps here do not fit. Find out which series it is, then follow the page iRobot has for it.', ['Do not clean it by the steps here. Which parts must stay dry, and how the brushes come out, differ from series to series.', 'Do not go by the number alone: there is an ordinary 615 and a Plus 615. The ordinary one has two yellow tabs and a bristle brush, the Plus one a single roller.', 'Choose your robot on the iRobot support site and follow that page. If you are not sure, contact iRobot Customer Care.']], { info: [] }];
  const JOBS = { rvother: { rv6: OTHER, any: OTHER } };
  const KEYS = { rvother: '哪个系列|什么系列|哪一款|分清|分辨|不是+600|plus 6|滚刷|which series|which roomba|what series|not+600|single roller|plus 600|tell+apart', rvdebris: '碎屑|扫不干净|吸不干净|吸不起来|吸不上来|扫完+脏|扫完+灰|扫过+灰|吸力+弱|吸力+小|吸力+差|没吸力|漏灰|掉渣|头发+留|地上+留|主刷+不转|debris|crumbs|dirt+left|leaves dirt|leaving dirt|not picking up|won\'t pick up|doesn\'t pick up|pick up|pickup|suction|clumps|hair+left|not cleaning well|floor+dirty|still dirty|error 2|brushes+turn|brush+spinning' };
  const PART1 = { rvdebris: ['brushes', 'dustbin', 'filter', 'bearings', 'guard', 'buttons'], rvother: ['guard', 'brushes', 'body'] };

  const M = [{ id: 'roomba600', fam: 'rv6', brand: 'iRobot', name: 'Roomba 600 series', code: '', lacks: [], specs: ['rvcare', 'rvbin', 'rvbrush'], site: /Roomba 600 |Knowledge\/(?:7270|11179|163)$/, about: ['普通 600 系列，两个黄色卡扣，有一把毛刷。不包括 Plus 600。目前只收了“扫完仍有碎屑”', 'The ordinary 600 series, with two yellow tabs and a bristle brush. Not the Plus 600. So far it covers debris left after cleaning'] }];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'vacuum', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same check. Its first question finds out whether the steps fit.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: [] }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'vacuum', PART1, ANSWERS, JOBS, KEYS });
  for (const e of [...M[0].kb, ...ANY[0].kb]) if (e.id === 'rvother') e.src = ['rvkinds', 'rvcare'];
  for (const e of ANY[0].kb) e.own = 0;
  A.KB.push(...ANY[0].kb);

  const partsOf = () => LIST, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  const CORDED = /手持|立式|推着|洗地机|\b(?:upright|handheld|stick|cordless|canister|shop|central|wet[- ]dry) vac(?:uum)?s?\b|\bdyson\b/i;
  Object.assign(A, { VAC: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: () => SYSTEMS,
    misfit: q => CORDED.test(q) ? ['这不像是扫地机器人', 'This does not sound like a robot vacuum', '这里只查自己会走的扫地机器人。手持、立式吸尘器请看它自己的说明书。', 'Only robots that drive by themselves are covered here. For a handheld or an upright vacuum, follow its own manual.', [], true] : null });

  // The names. 600 numbers open this series; its first question then tells an ordinary 615 from a Plus 615. Other robots are said to be missing, so nobody gets steps that do not fit.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ';
    N.NAMES.push(['vacuum', ['roomba600'], name('(?:irobot®? |i robot )?roomba®? ?6\\d\\d(?! ?(?:plus|combo|max))(?: series)?')]);
    const OTHER = [['(?:irobot )?(?:roomba )?plus ?(?:[4-6]\\d\\d)(?: series| combo)?|roomba ?6\\d\\d ?plus', 'iRobot Roomba Plus'], ['(?:irobot )?roomba ?(?:[1-57-9]\\d\\d|[ijse]\\d\\w*|combo(?: \\w+)?|max(?: \\w+)?|essential|\\d{4})(?: series)?', 'iRobot Roomba'], ['braava(?: \\w+)?', 'iRobot Braava'], ['roborock(?: \\w+)?|石头扫地机', 'Roborock'], ['ecovacs(?: \\w+)?|deebot(?: \\w+)?|科沃斯', 'Ecovacs'], ['dreame ?bot(?: \\w+)?|dreametech|追觅', 'Dreame'], ['eufy robo ?vac(?: \\w+)?|robovac(?: \\w+)?', 'eufy'], ['shark (?:iq|ai|matrix|ion) robot|shark robot(?: vacuum)?', 'Shark'], ['narwal|云鲸', 'Narwal']].map(([re, full]) => [name(re), full]);
    const missing = N.missing; N.missing = q => missing(q) || (OTHER.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null;
  }
  if (node) { module.exports = A; require('./vacuum-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
