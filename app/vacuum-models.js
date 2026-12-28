// The robot vacuums and their answers. Debris left behind is a guided check: one thing is cleaned at a time, and after each the same patch of floor is tried again,
// so the reader sees which one it was. The other problems are plain lists, worded for each maker from its own pages and manuals.
// Never a step here: opening the battery, the charging base or the bottom cover.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./vacuum-kb.js') : root.VacuumAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (vacuum-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'dust', zh: '集尘', en: 'Dust', parts: ['dustbin', 'filter'] }, { id: 'sweep', zh: '清扫', en: 'Sweeping', parts: ['brushes', 'bearings', 'guard', 'side'] },
    { id: 'move', zh: '行走', en: 'Moving', parts: ['wheels', 'caster', 'bumper'] }, { id: 'body', zh: '机身、按键和充电', en: 'Body, buttons and charging', parts: ['buttons', 'body', 'dock'] }
  ];
  // own = the pages of this maker about this model, or about every one of its robots. The first one that says it is the source of a step.
  const IR = ['iRobot 客服', 'iRobot Customer Care'], RK = ['Roborock 客服', 'Roborock support'], SH = ['Shark 客服', 'Shark Customer Service'], EU = ['eufy 客服', 'eufy support'], V = {
    rvi: { own: ['rvibin', 'rvpoor', 'rvibrush', 'rvioften', 'rverr2'], shop: IR }, rvj: { own: ['rvibin', 'rvpoor', 'rvibrush', 'rvjoften'], shop: IR },
    rk5: { own: ['rkq5'], shop: RK }, rk7: { own: ['rks7'], shop: RK }, rk8: { own: ['rks8'], shop: RK }, shq: { own: ['shiq'], shop: SH }, sha: { own: ['shai'], shop: SH },
    eu1: { own: ['eu11'], shop: EU }, eu3: { own: ['eu30'], shop: EU }, eu5: { own: ['eu15'], shop: EU },
    rv6: { own: ['rvcare', 'rvbin', 'rvbrush', 'rvspot', 'rvoften', 'rverr', 'rvkinds'], shop: ['iRobot 客服', 'iRobot Customer Care'] },
    any: { own: [], shop: ['厂家客服', "the maker's support"] }
  };

  // The other robots: the same places, in the order that costs the least time. A filter that is rinsed has to dry for a day, so it comes last.
  const AGAIN = '都装回去，再在同一处扫一次。', AGAINE = 'Put it all back and let it clean the same patch again.', KEYON = '打开开关，' + AGAIN, KEYONE = 'Switch it on and let it clean the same patch again.';
  const TRY = ['spot', 'body', 'rvtry', ['rv.try', 'rv.jam'], '把它正着放在有碎屑的地方，让它开始清扫。它走过以后，碎屑还在吗？', '记住这个位置，后面都在这里试。', 'Set it upright on the debris and start it. Once it has gone over the spot, is the debris still there?', 'Remember the spot, because every later try is done here.',
    { ask: [['left', '还有', 'Yes, some is left', 'bin'], ['clean', '没有了，扫干净了', 'No, it is clean', 'solved', ['它吸得起来，之前可能没扫到这里', 'it does pick up, and may have missed this place before']], ['error', '主刷不转，或报主刷的错误', 'The main brush does not turn, or it reports a brush error', 'brush', ['有东西挡住主刷', 'something that stops the main brush']], ['unsure', '不确定', 'Not sure', 'bin']],
      say: ['把它正着放在有碎屑的地方，让它开始清扫，看走过以后还剩多少。记住这个位置。主刷不转，就直接清主刷。', 'Set it upright on the debris, start it and see what is left once it has gone over the spot. Remember the spot. If the main brush does not turn, go straight to it.'] }];
  const BIN = (_, links, ...w) => ['bin', 'dustbin', 'rvbin', links, ...w], BRUSH = (...w) => ['brush', 'brushes', 'rvroll', ['rv.wind'], ...w], FILTER = (pic, links, ...w) => ['filter', 'filter', pic, links, ...w];
  const IRSTEPS = [
    BIN(0, ['rv.full'], '让它停下，按机器后面的按钮，抽出尘盒，倒空。' + AGAIN, '尘盒可以用温水冲，要先取下滤网，冲完完全晾干。不要放进洗碗机。', 'Stop it, press the button at the back of the robot, pull the bin out and empty it. ' + AGAINE, 'You may rinse the bin with warm water once the filter is out. Let it dry completely. Do not put it in a dishwasher.'),
    FILTER('rvfilter', ['rv.tap'], '让它停下，抽出尘盒，抽出左边的滤网，在垃圾桶边轻轻磕掉灰。' + AGAIN, '不要水洗滤网。每周清一次，有宠物就两次。用了 2 个月，就换新的。', 'Stop it, pull the bin out, slide the filter out of its left side and tap the dust off against a trash can. ' + AGAINE, 'Do not wash the filter. Clean it once a week, or twice with pets. After 2 months, fit a new one.'),
    BRUSH('让它停下，翻过来，推主刷右边的卡扣，打开盖子，取出两根主刷，清掉两头的毛发。' + AGAIN, '一头是方的，一头是六角的，装回时要对上形状。灰色的小套底下也会缠毛发。顺便看吸尘口有没有堵。', 'Stop it and turn it over. Push the tab on the right of the brushes, open the door, take out both brushes and clear the hair at their ends. ' + AGAINE, 'One end is square and the other has six sides, so match the shapes when they go back. Hair also winds under the gray caps. See whether the opening behind the brushes is clear too.')];
  const RKSTEPS = k => [
    BIN(0, ['rv.full'], '让它停下，关机，取出尘盒，倒空。' + AGAIN, '尘盒可以用清水冲。不要加清洁剂。完全晾干，才能装回去。', 'Stop it, switch it off, take the dustbin out and empty it. ' + AGAINE, 'You may rinse the dustbin with clean water. Do not add detergent. Let it dry completely before it goes back.'),
    BRUSH(`让它停下，关机，翻过来。按卡扣打开主刷盖，取出${k === 'rk8' ? '两根主刷' : '主刷'}，清掉两头和轴承上的毛发。` + AGAIN, '主刷可以用湿布擦，再避开太阳晾干。不要用强力清洁剂或消毒水。', `Stop it, switch it off and turn it over. Press the latches, open the brush cover, take out ${k === 'rk8' ? 'both main brushes' : 'the main brush'} and clear the hair at the ends and on the bearings. ` + AGAINE, 'You may wipe the brush with a damp cloth and let it dry out of the sun. Do not use harsh cleaners or disinfectant.'),
    FILTER('rvrinse', ['rv.rinse'], '让它停下，关机，取下尘盒上的滤网，用清水反复冲，拍掉灰。晾 24 小时，全干了再装回去，在同一处扫一次。', '不要用手、刷子或硬的东西碰滤网表面，也不要加清洁剂。不要把没干透的装回去。', 'Stop it, switch it off, take the filter off the dustbin, rinse it several times with clean water and tap the dirt out. Let it dry for 24 hours, put it back only when it is fully dry and let it clean the same patch again.', 'Do not touch the surface of the filter with fingers, brushes or hard things, and add no detergent. Do not fit it while it is damp.')];
  const SHBRUSH = more => BRUSH('让它停下，关掉侧面的电源开关，翻过来。往上推盖板上的卡扣，取下盖板，拿出主刷，清掉毛发。平的一头先装，两边都按到咔哒一声。' + KEYON, more[0], 'Stop it, switch it off at the side and turn it over. Push the tabs on the brush door up, lift the door off, take the main brush out and clear the hair. The flat end goes in first. Press both sides of the door until they click. ' + KEYONE, more[1]);
  const SHSTEPS = {
    shq: [BIN(0, ['rv.full'], '让它停下，关掉侧面的电源开关，抽出尘盒，倒空，清掉里面梳齿上的毛发。装到咔哒一声。' + KEYON, '再看充电座里的灰有没有到最满线。到了，就倒掉。', 'Stop it, switch it off at the side, pull the bin out, empty it and clear the hair from the comb inside. Push it in until it clicks. ' + KEYONE, 'Also see whether the dust in the base has reached the max fill line. If it has, empty the base.'),
      FILTER('rvfilter', ['rv.tap'], '让它停下，关掉侧面的电源开关，抽出尘盒，取下滤网，轻轻磕掉灰。' + KEYON, '不要让机器里的滤网沾水。要洗的是充电座里的滤网：每月一次，只用冷水冲，晾 24 小时再装。', 'Stop it, switch it off at the side, pull the bin out, take the filter off and tap the dust out gently. ' + KEYONE, 'Do not let the filter in the robot get wet. The filters to wash are the ones in the base: once a month, with cold water only, and 24 hours to dry.'),
      SHBRUSH(['主刷一头有个小帽，也拔下来清掉里面的毛发。剪毛发时，别剪到刷子。', 'One end of the brush has a cap. Pull it off too and clear the hair inside. Take care not to cut the brush when you cut the hair.'])],
    sha: [BIN(0, ['rv.full'], '让它停下，关掉侧面的电源开关，抽出尘盒，倒空。装到咔哒一声。' + KEYON, '滤网和塑料挡板之间也会积灰，一起清掉。', 'Stop it, switch it off at the side, pull the bin out and empty it. Push it in until it clicks. ' + KEYONE, 'Dust also collects between the filter and the plastic shield. Clear that too.'),
      SHBRUSH(['它会自己清掉一部分毛发。剩下的，要用手拿掉。', 'It clears some of the hair by itself. What is left has to be removed by hand.']),
      FILTER('rvrinse', ['rv.rinse'], '让它停下，关掉侧面的电源开关，抽出尘盒，取下滤网，磕掉灰，用清水冲。晾 24 小时，全干了再装回去，在同一处扫一次。', '大约每月冲一次。平时倒尘盒时，磕一磕就行。', 'Stop it, switch it off at the side, pull the bin out, take the filter off, tap the dust out and rinse it with water. Let it dry for 24 hours, put it back only when it is fully dry and let it clean the same patch again.', 'Rinse it about once a month. Tapping it is enough each time you empty the bin.')] };
  const EUBIN = BIN(0, ['rv.full'], '让它停下，关掉底下的总开关，抽出尘盒，倒空。' + KEYON, '厂家建议每次扫完都倒。', 'Stop it, turn off the main switch underneath, pull the dust collector out and empty it. ' + KEYONE, 'The maker says to empty it after every use.');
  const EUBRUSH = BRUSH('让它停下，关掉底下的总开关，翻过来。扳开主刷盖板的卡扣，取出主刷，用附带的小工具清掉毛发。' + KEYON, '主刷和盖板都要装正，主刷才转得动。每周清一次。', 'Stop it, turn off the main switch underneath and turn it over. Pull the tabs on the brush guard, lift the brush out and clear the hair with the small tool that came with it. ' + KEYONE, 'The brush turns only when it and the guard sit straight. Clean it once a week.');
  const HEPA = FILTER('rvfilter', ['rv.hepa'], '让它停下，关掉底下的总开关，抽出尘盒，取出滤网。用吸尘器或小刷子清掉高效滤网上的灰。' + KEYON, '不要水洗高效滤网，会弄坏它。外面的粗网和海绵可以水洗，要完全晾干。每 2 个月换新的。', 'Stop it, turn off the main switch underneath, pull the dust collector out and take out the filters. Clean the high-performance filter with a vacuum or a small brush. ' + KEYONE, 'Do not wash the high-performance filter, because water damages it. The mesh and the foam in front of it may be washed and must dry completely. Fit new ones every 2 months.');
  const EUSTEPS = { eu1: [EUBIN, HEPA, EUBRUSH], eu3: [EUBIN, HEPA, EUBRUSH], eu5: [EUBIN, EUBRUSH, FILTER('rvrinse', ['rv.rinse'], '让它停下，关掉底下的总开关，抽出尘盒，取出滤网，用清水冲干净。晾 24 小时，全干了再装回去，在同一处扫一次。', '不要用刷子、热水或洗涤剂。每周清一次，有宠物就两次。每 6 个月换新的。', 'Stop it, turn off the main switch underneath, pull the dust collector out, take the filter out and rinse it well with water. Let it dry for 24 hours, put it back only when it is fully dry and let it clean the same patch again.', 'Do not use a brush, hot water or detergent. Clean it once a week, or twice with pets. Fit a new one every 6 months.')] };
  const OTHERS = (v, k) => [['扫完仍有碎屑', '先看它在同一小块地上吸不吸得起来，再依次清尘盒、主刷和滤网。每清一样，都回到那里再试一次。', 'Debris is left after cleaning', 'First see whether it can pick up on one small patch. Then clean the bin, the brush and the filter in turn, and try the same patch after each.', { elec: 1 }],
    [TRY, ...(/^rv/.test(k) ? IRSTEPS : /^rk/.test(k) ? RKSTEPS(k) : SHSTEPS[k] || EUSTEPS[k])],
    [`还有碎屑：联系 ${v.shop[0]}，把做过的检查和每次试的结果告诉他们。不要打开底盖。`, `If debris is still left, contact ${v.shop[1]}. Tell them what you cleaned and what each try showed. Do not open the bottom cover.`]];

  // Which robot it is comes first, by what is on the underside: 615 is the number of an ordinary 600 and of a Plus 600.
  const ANSWERS = {
    rvdebris: (v, k) => !/^(rv6|any)$/.test(k) ? OTHERS(v, k) : [['扫完仍有碎屑', '先看它在同一小块地上吸不吸得起来，再依次清尘盒、滤网和主刷。每清一样，都回到那里再试一次。', 'Debris is left after cleaning', 'First see whether it can pick up on one small patch. Then clean the bin, the filter and the brushes in turn, and try the same patch after each.', { elec: 1 }], [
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
  const OTHER = [['这台不是普通 600 系列', '这里的步骤不适用。先认清是哪一款，再照它自己的步骤清理。', ['不要照这里的步骤清理。哪些零件不能沾水、主刷怎么取，各系列不一样。', '先在上面的型号里找找：Roomba i 和 j 系列、Roborock、Shark、eufy 都有自己的步骤。', '不要只看型号数字：615 有普通款，也有 Plus 615。普通款有两个黄色卡扣和一把毛刷，Plus 款只有一根滚刷。', '没有你的型号，就到厂家的支持网站选机型，照那一页清理。拿不准，就联系厂家。']],
    ['This is not an ordinary 600 series', 'The steps here do not fit. Find out which robot it is, then follow the steps for that one.', ['Do not clean it by the steps here. Which parts must stay dry, and how the brushes come out, differ from series to series.', 'Look for yours among the models above first: the Roomba i and j Series, Roborock, Shark and eufy have steps of their own.', 'Do not go by the number alone: there is an ordinary 615 and a Plus 615. The ordinary one has two yellow tabs and a bristle brush, the Plus one a single roller.', 'If yours is not there, choose it on the support site of its maker and follow that page. If you are not sure, contact the maker.']], { info: [] }];
  // --- the other problems, as lists: J([title, in a word, steps], the same in English). Every list ends with who to turn to. ---
  const KIN = { rv6: 'ir', rvi: 'ir', rvj: 'ir', rk5: 'rk', rk7: 'rk', rk8: 'rk', shq: 'sh', sha: 'sh', eu1: 'eu', eu3: 'eu', eu5: 'eu', any: 'any' };
  const by = v => (/^\w/.test(v.shop[0]) ? ' ' : '') + v.shop[0], still = (v, zh, en) => [`${zh}：联系${by(v)}，把型号和上面每一步的结果告诉他们。`, `${en}: contact ${v.shop[1]}. Tell them the model and what each step showed.`];
  const list = (zt, zw, et, ew, steps) => { const l = steps.filter(Boolean); return [[zt, zw, l.map(x => x[0])], [et, ew, l.map(x => x[1])], { elec: 1 }]; }, each = set => Object.fromEntries(Object.keys(KIN).map(k => [k, set[KIN[k]](V[k], k)]).filter(x => x[1]));
  const HOLD = { rvi: 20, rvj: 9 };   // seconds to hold CLEAN for a restart

  const charge = {
    ir: (v, k) => list('充不上电', '先看充电座有没有电，再擦触点，再对准位置。', 'It will not charge', 'See whether the base has power first, then clean the contacts, then line it up.', [
      ['把充电座的电源线从墙上和座上都拔下来，再插紧。看座上的灯亮不亮。', 'Unplug the cord at the wall and at the base, then push both ends in firmly. See whether the light on the base comes on.'],
      ['灯不亮：在同一个插座上插一盏台灯试试。插座没电，就换一个。插座有电、电线破了，要换电线。电线没破，要换充电座。', 'No light: try a lamp in the same outlet. If the outlet is dead, use another one. If it works and the cord is damaged, replace the cord. If the cord is fine, the base has to be replaced.'],
      ['先从墙上拔掉充电座。把魔术擦或布稍微沾湿，擦机器底下和座上的金属触点。iRobot 说只能用这两样。', 'Unplug the base from the wall first. Wipe the metal contacts under the robot and on the base with a melamine sponge (such as a Magic Eraser) or a cloth, lightly dampened. iRobot allows only these two.'],
      ['触点发绿，或露出铜色，就是坏了，机器或充电座可能要换。', 'Contacts that look green or copper-colored are damaged, and the robot or the base may have to be replaced.'],
      ['插上充电座，把机器放回去，轻轻晃一下，让触点对上。对上了，座上的灯会亮大约 4 秒，再熄灭。熄灭是正常的，它还在充。', 'Plug the base in, set the robot back and wiggle it until the contacts meet. The light on the base then stays on for about 4 seconds and goes out. That is normal, and it keeps charging.'],
      HOLD[k] && [`还不充：把机器拿开，按住 CLEAN 键 ${HOLD[k]} 秒，让它重启，再放回去。地图和定时不会丢。`, `Still not charging: take the robot off, hold CLEAN for ${HOLD[k]} seconds to restart it and set it back. Maps and schedules are kept.`],
      ['不要用杂牌电池。iRobot 说，别的电池可能引起充电错误，也可能失去保修。', 'Do not use batteries of another brand. iRobot says that they may cause charging errors and void the warranty.'], still(v, '还是充不上', 'Still not charging')]),
    rk: (v, k) => list('充不上电', '先看充电座有没有电，再擦触点，再看温度。', 'It will not charge', 'See whether the dock has power first, then clean the contacts, then think of the temperature.', [
      ['看充电座的灯亮不亮，把电源线的两头都插紧。', 'See whether the light on the dock is on, and push both ends of the power cord in firmly.'],
      ['先从墙上拔掉充电座。用柔软的干布擦机器底下和座上的触点。不要用湿布，也不要用湿手。', 'Unplug the dock from the wall first. Wipe the contacts under the robot and on the dock with a soft dry cloth. Do not use a wet cloth or wet hands.'],
      ['开不了机：先当作没电。把它放到充电座上充一会儿，再开机。', 'Will not switch on: take it as an empty battery first. Leave it on the dock for a while, then switch it on.'],
      ['充得很慢：天太冷或太热时，它会自己放慢。机器要在 4 到 40°C（39 到 104°F）的地方用。', 'Charging slowly: in the cold or the heat it slows down by itself. Use the robot where it is between 4 and 40°C (39 and 104°F).'],
      ['从空充到满，不到 6 小时。', 'A full charge takes less than 6 hours.'], still(v, '还是充不上', 'Still not charging')]),
    sh: (v, k) => list('充不上电', '先看侧面的开关，再看充电座的灯，再擦触点。', 'It will not charge', 'Look at the switch on its side first, then at the light on the base, then clean the contacts.', [
      ['看机器侧面的电源开关。要拨到开（I），它才充得进去。', 'Look at the power switch on the side of the robot. It charges only when the switch is on (I).'],
      k === 'sha' ? ['座上的灯是绿的，说明充电座有电。把机器放上去，灯变蓝、机器响一声，才是在充。', 'A green light on the dock means that it has power. Set the robot on it. It is charging once the light turns blue and the robot beeps.'] : ['把机器放到充电座上。座上的灯变蓝、机器响一声，才是在充。', 'Set the robot on its base. It is charging once the light on the base turns blue and the robot beeps.'],
      ['先从墙上拔掉充电座。用干布轻轻擦掉机器底下和座上触点的灰。', 'Unplug the base from the wall first. Gently wipe the dust off the contacts under the robot and on the base with a dry cloth.'],
      ['电池灯闪红：电太少，它自己回不去了。用手把它放到座上。从空充到满，最多要 6 小时。', 'The battery light flashes red: the charge is too low for it to drive back. Set it on the base by hand. A full charge takes up to 6 hours.'],
      k === 'shq' && ['DOCK 亮蓝、“!”亮红，一起闪：充电出错。只用充电座自己的电源线。', 'DOCK blue and "!" red flash together: a charging error. Use only the power cord that belongs to the base.'],
      ['不要用别的充电座或电池，Shark 说可能引起火灾。不要在低于 50°F（10°C）或高于 104°F（40°C）的地方充。', 'Do not use another base or battery. Shark says that they may cause a fire. Do not charge it below 50°F (10°C) or above 104°F (40°C).'], still(v, '还是充不上', 'Still not charging')]),
    eu: (v, k) => list('充不上电', '先看充电座的白灯，再擦触点，再用手放准。', 'It will not charge', 'Look at the white light on the base first, then clean the pins, then set it down by hand.', [
      ['看充电座的白灯亮不亮。不亮，就把电源适配器拔下来重新插，再换一个插座试。', 'See whether the white light on the base is on. If not, unplug the adapter and plug it in again, then try another outlet.'],
      ['先从墙上拔掉充电座。用干布擦机器底下和座上的充电触点。看触点有没有弯、有没有生锈。', 'Unplug the base from the wall first. Wipe the charging pins under the robot and on the base with a dry cloth. See whether a pin is bent or rusty.'],
      ['插上充电座，用手把机器放上去，在触点那头往下按一按。听到响一声，就是接上了。', 'Plug the base in, set the robot on it by hand and press down on the end with the pins. A beep means that they touch.'],
      ['橙灯慢慢地一亮一暗，是在充。蓝灯一直亮，是充满了。从空充到满要 300 到 360 分钟。', 'An orange light that slowly brightens and dims means charging. A steady blue light means full. A full charge takes 300 to 360 minutes.'],
      ['开不了机：看机器底下的总开关开了没有。', 'Will not switch on: see whether the main switch underneath is on.'], still(v, '还是充不上，或座上的灯一直不亮', 'Still not charging, or the light on the base stays off')]),
    any: v => list('充不上电', '先看充电座有没有电，再擦触点，再对准位置。', 'It will not charge', 'See whether the base has power first, then clean the contacts, then line it up.', [
      ['看充电座插紧没有、灯亮不亮。在同一个插座上插一盏台灯试试。', 'See whether the base is plugged in firmly and its light is on. Try a lamp in the same outlet.'],
      ['先从墙上拔掉充电座，用柔软的干布擦机器底下和座上的金属触点。', 'Unplug the base from the wall first. Wipe the metal contacts under the robot and on the base with a soft dry cloth.'],
      ['看机器的电源开关开了没有。有的款式，开关没开就充不进去。', 'See whether the power switch of the robot is on. Some robots do not charge with the switch off.'],
      ['把机器放正，轻轻晃一下，让触点对上。看灯，或听提示音。', 'Set the robot down straight and wiggle it until the contacts meet. Watch for the light or listen for the sound.'],
      ['房间太冷或太热，它会充得慢，或不充。', 'In a room that is very cold or very hot it charges slowly or not at all.'],
      ['不要用别家的充电座或电池。', 'Do not use a base or a battery of another brand.'], still(v, '还是充不上', 'Still not charging')])
  };

  const dock = {
    ir: (v, k) => list('回不到充电座', '先看充电座有没有电、放得对不对，再擦触点、清轮子。', 'It cannot get back to its base', 'See whether the base has power and stands well first, then clean the contacts and the wheels.', [
      ['看充电座有没有电：把电源线两头都插紧，座上的灯要亮一下。不要在它扫地的时候拔掉或挪动充电座。', 'See whether the base has power: push both ends of the cord in and watch its light come on for a moment. Do not unplug or move the base while the robot is cleaning.'],
      ['充电座靠墙放在平的硬地上，前面留出一条路，离楼梯至少 4 英尺（1.2 米）。', 'Put the base against a wall on a hard, level floor, with a clear path in front and at least 4 ft (1.2 m) from any stairs.'],
      ['虚拟墙和别的充电座，要离它至少 8 英尺（2.5 米）。', 'Keep virtual walls and other bases at least 8 ft (2.5 m) away from it.'],
      ['撕掉机器前挡板和充电座上的贴纸、胶带。不要让太阳直晒充电座，它会看不清。', 'Take stickers and tape off the front bumper and the base. Do not leave the base in direct sun, because the robot then cannot see it well.'],
      ['先从墙上拔掉充电座。用稍微沾湿的魔术擦或布，擦机器和座上的触点。' + (k === 'rvj' ? '再用干净的干布，擦机器前面的摄像头。' : ''), 'Unplug the base from the wall first. Wipe the contacts on the robot and the base with a lightly dampened melamine sponge or cloth.' + (k === 'rvj' ? ' Then wipe the camera at the front of the robot with a clean, dry cloth.' : '')],
      ['把机器翻过来，把两个侧轮上下按几次，用手转一转。取下前轮，清掉轴上的毛发。', 'Turn the robot over, push both side wheels up and down a few times and spin them by hand. Take the front wheel out and clear the hair from its axle.'],
      ['中途搬动过它，它就找不到路了。把它放到充电座前面 6 英尺（1.8 米）以内，正对着座，再让它回去。', 'Once you have picked it up and moved it, it cannot find the way. Set it within 6 ft (1.8 m) of the base, facing it, and send it back again.'],
      HOLD[k] && [`还不行，就重启：拿开座，按住 CLEAN 键 ${HOLD[k]} 秒。同时把充电座拔掉几秒，再插上。`, `Still no luck: restart it. Off the base, hold CLEAN for ${HOLD[k]} seconds. Meanwhile unplug the base for a few seconds and plug it in again.`],
      k === 'rvi' ? ['房子太大，也会回不来。充一次电，i3 到 i5 大约能扫 1600 平方英尺，i6 到 i8 大约 2500 平方英尺。', 'A large home can be too much as well. On one charge an i3 to i5 covers about 1600 sq ft and an i6 to i8 about 2500 sq ft.'] : k === 'rvj' && ['房子太大，也会回不来。充一次电，大约能扫 2500 平方英尺。', 'A large home can be too much as well. On one charge it covers about 2500 sq ft.'], still(v, '还是回不去', 'Still cannot get back')]),
    rk: (v, k) => list('回不到充电座', '先把充电座周围空出来，再擦它的定位窗口。', 'It cannot get back to its dock', 'Clear the space around the dock first, then wipe the window it steers by.', [
      ['充电座靠墙放在平地上。两边各空出至少 0.5 米（1.6 英尺），前面空出 1.5 米（4.9 英尺）以上。', 'Put the dock against a wall on a level floor. Leave at least 0.5 m (1.6 ft) free on each side and more than 1.5 m (4.9 ft) in front.'],
      ['把充电座附近的椅子、鞋子和电线挪开。东西太多，它就靠不上去。', 'Move chairs, shoes and cords away from the dock. With too much around it the robot cannot line up.'],
      ['先从墙上拔掉充电座。用柔软的干布擦座上的定位窗口和触点，再擦机器上的传感器。', 'Unplug the dock from the wall first. Wipe the location beacon and the contacts on the dock with a soft dry cloth, then the sensors on the robot.'],
      ['离得太远、被搬动过，或刚做完定点清扫，它可能找不到路。用手把它放回充电座上。', 'Too far away, moved by hand or just done with a spot, it may not find the way. Set it back on the dock by hand.'],
      k === 'rk8' ? ['不要让太阳直晒充电座。', 'Do not leave the dock in direct sun.'] : ['报错误 22 或 23，说的就是找充电座这件事。擦干净定位窗口，再试一次。', 'Errors 22 and 23 are about finding the dock. Wipe the location beacon and try again.'],
      ['还不行：把机器关掉，再打开。', 'Still no luck: switch the robot off and on again.'], still(v, '还是回不去', 'Still cannot get back')]),
    sh: (v, k) => list('回不到充电座', '先把充电座周围空出来，再擦传感器，再看灯。', 'It cannot get back to its base', 'Clear the space around the base first, then wipe the sensors, then read the lights.', [
      ['充电座靠墙放在硬地上，一直插着电。两边各空出 3 英尺（1 米），前面空出 5 英尺（1.5 米）。', 'Put the base against a wall on a hard floor and keep it plugged in. Leave 3 ft (1 m) free on each side and 5 ft (1.5 m) in front.'],
      k === 'sha' ? ['不要放在暖气旁边。放好以后就别再挪：挪了，它可能要重新认一遍房间。', 'Do not put it beside a heater. Leave it in one place: after a move the robot may have to learn the rooms again.'] : ['不要放在暖气旁边，也不要让太阳直晒。', 'Do not put it beside a heater or in direct sun.'],
      ['用干布轻轻擦机器底下的传感器和触点，再擦充电座上的触点。', 'Gently wipe the sensors and contacts under the robot with a dry cloth, then the contacts on the base.'],
      k === 'sha' ? ['CLEAN 亮白、DOCK 亮红，一起闪：它找不到充电座。用手把它放上去。', 'CLEAN white and DOCK red flash together: it cannot find the dock. Set it on the dock by hand.'] : ['CLEAN 亮蓝、DOCK 亮红，一起闪：它没有坐正。重新放一次，充电座的灯要变蓝。', 'CLEAN blue and DOCK red flash together: it does not sit right. Set it down again until the light on the base turns blue.'],
      k === 'sha' && ['BotBoundary 磁条要离充电座至少 10 英尺（3 米）。', 'Keep BotBoundary strips at least 10 ft (3 m) away from the dock.'], still(v, '还是回不去', 'Still cannot get back')]),
    eu: v => list('回不到充电座', '先把充电座周围空出来，再擦触点。', 'It cannot get back to its base', 'Clear the space around the base first, then wipe the pins.', [
      ['充电座靠墙放在平的硬地上，不要放在地毯上。两边各空出 3 英尺（1 米），前面空出 6 英尺（2 米）。', 'Put the base against a wall on a hard, level floor, not on a carpet. Leave 3 ft (1 m) free on each side and 6 ft (2 m) in front.'],
      ['充电座要一直插着电。没有电，机器就回不去。', 'Keep the base plugged in. Without power the robot cannot come back.'],
      ['先从墙上拔掉充电座。用干布擦机器底下和座上的充电触点，再擦机器的传感器。', 'Unplug the base from the wall first. Wipe the charging pins under the robot and on the base with a dry cloth, then the sensors of the robot.'],
      ['离得远，它要走很久。可以把它放到充电座前面 6 英尺以内，正对着座，再按回充键。', 'From far away it takes a long time. You can set it within 6 feet of the base, facing it, and press the button that sends it home.'], still(v, '还是回不去', 'Still cannot get back')]),
    any: v => list('回不到充电座', '先把充电座周围空出来，再擦触点和传感器。', 'It cannot get back to its base', 'Clear the space around the base first, then wipe the contacts and the sensors.', [
      ['充电座靠墙放在平的硬地上，一直插着电。两边和前面都空出来。', 'Put the base against a wall on a hard, level floor and keep it plugged in. Leave space on both sides and in front.'],
      ['不要让太阳直晒充电座，也不要把它放在暖气旁边。', 'Do not leave the base in direct sun or beside a heater.'],
      ['先从墙上拔掉充电座。用柔软的干布擦触点，再擦机器的传感器。', 'Unplug the base from the wall first. Wipe the contacts with a soft dry cloth, then the sensors of the robot.'],
      ['中途搬动过它，它可能找不到路。用手把它放回充电座上。', 'After you have moved it by hand it may not find the way. Set it back on the base by hand.'], still(v, '还是回不去', 'Still cannot get back')])
  };

  const JZ = '刷子或轮子卡住', JE = 'A brush or a wheel is stuck', TAP = ['前挡板卡住：轻轻拍几下，让它弹回来。', 'Front bumper stuck: tap it lightly a few times until it springs back.'];
  const IRWHEEL = ['侧轮：上下按几次，再用手转。一个比另一个紧，就清掉它旁边的毛发。', 'Side wheels: push them up and down a few times and spin them by hand. If one turns harder than the other, clear the hair beside it.'], IRFRONT = ['前轮：用力拔出来，再把轮子从架子里推出来，清掉毛发。装回去要听到咔哒一声。', 'Front wheel: pull it out firmly, push the wheel out of its housing and clear the hair. It clicks when it is back in place.'];
  const IRRUG = ['只在厚地毯上报主刷的错误：把它放到硬地上再试。硬地上没事，就是地毯太厚。', 'A brush error only on a thick carpet: try it on a hard floor. If all is well there, the carpet is too thick.'];
  const jam = {
    ir: (v, k) => list(JZ, '先断开充电座，再依次清主刷、侧轮和前轮。', JE, 'Take it off its base first, then clear the brushes, the side wheels and the front wheel in turn.', k === 'rv6' ? [
      ['让它停下，从充电座上拿开，翻过来。扳起两个黄色卡扣，取出主刷，清掉毛发。两头的黄色轴套也取下来清。', 'Stop it, take it off its base and turn it over. Lift the two yellow tabs, take the brushes out and clear the hair. Take off the yellow bearings at the ends and clean them too.'],
      ['不要在少了轴套时开机。毛发缠得太多，会永久损坏机器。', 'Do not run it without the bearings. Too much hair can damage the robot for good.'], IRWHEEL, IRFRONT, TAP, IRRUG, still(v, '还是卡', 'Still stuck')] : [
      ['让它停下，从充电座上拿开，翻过来。推主刷右边的卡扣，打开盖子，取出两根主刷。', 'Stop it, take it off its base and turn it over. Push the tab on the right of the brushes, open the door and take both brushes out.'],
      ['清掉两头轴上的毛发，再取下灰色的小套，清掉底下的。装回时，方的一头和六角的一头要对上形状。', 'Clear the hair from both ends, take off the gray caps and clear what is under them. When the brushes go back, match the square end and the six-sided end to their places.'],
      ['用手转一转主刷，要转得顺。每周看一次，有宠物就两次。毛发缠得太多，会永久损坏机器。', 'Spin the brushes by hand. They should turn freely. Look at them once a week, or twice with pets. Too much hair can damage the robot for good.'], IRWHEEL, IRFRONT, TAP, IRRUG, still(v, '还是卡', 'Still stuck')]),
    rk: (v, k) => list(JZ, '先关机，再依次清主刷、边刷和轮子。', JE, 'Switch it off first, then clear the main brush, the side brush and the wheels in turn.', [
      [`让它停下，关机，翻过来。按卡扣打开主刷盖，取出${k === 'rk8' ? '两根主刷' : '主刷'}和轴承，清掉两头的毛发。`, `Stop it, switch it off and turn it over. Press the latches, open the brush cover, take out ${k === 'rk8' ? 'both main brushes' : 'the main brush'} and the bearings and clear the hair at the ends.`],
      ['主刷可以用湿布擦，再避开太阳晾干。不要用强力清洁剂。', 'You may wipe the main brush with a damp cloth and let it dry out of the sun. Do not use harsh cleaners.'],
      ['边刷：拧下螺丝，取下边刷，清掉缠住的东西。装回去，拧紧。', 'Side brush: undo the screw, take the brush off and clear what is wound around it. Put it back and tighten the screw.'],
      ['小前轮：' + (k === 'rk8' ? '取下轮子和轴' : '用小螺丝刀把轴撬出来，取下轮子') + '，用水冲掉毛发。擦干，再按紧。', 'Small front wheel: ' + (k === 'rk8' ? 'take out the wheel and its axle' : 'pry the axle out with a small screwdriver, take the wheel out') + ' and rinse the hair off. Dry it and press it firmly back.'],
      ['两个大轮子：拿掉卡在旁边的东西，用柔软的干布擦。', 'The two big wheels: remove whatever is caught beside them and wipe them with a soft dry cloth.'],
      k !== 'rk8' && TAP, k !== 'rk5' && ['拖地支架会升降。看它那里有没有卡东西。', 'The mop mount moves up and down. See whether something is caught there.'], still(v, '还是卡', 'Still stuck')]),
    sh: (v, k) => list(JZ, '先关掉侧面的开关，再依次清主刷、边刷和轮子。', JE, 'Switch it off at the side first, then clear the main brush, the side brushes and the wheels in turn.', [
      ['让它停下，关掉侧面的电源开关，翻过来。往上推盖板上的卡扣，取下盖板，拿出主刷，清掉毛发。', 'Stop it, switch it off at the side and turn it over. Push the tabs on the brush door up, lift the door off, take the main brush out and clear the hair.'],
      ['装回主刷时，平的一头先进去。盖板两边都要按到咔哒一声。', 'When the brush goes back, the flat end goes in first. Press both sides of the door until they click.'],
      ['边刷：解开缠住的线和头发，用干布擦。弯了或坏了，就换新的。', 'Side brushes: unwind string and hair and wipe them with a dry cloth. Fit a new one if it is bent or damaged.'],
      ['两个大轮子：一边用手转，一边刷掉灰，再清掉轴上的毛发。', 'The two big wheels: brush the dust off while you turn them by hand, then clear the hair from the axles.'],
      k === 'shq' ? ['前轮：把它拔出来，清掉轮子和坑里的毛发，再按回去。', 'Front wheel: pull it out, clear the hair from the wheel and its well, and push it back in.'] : ['前轮：用手转一转，刷掉轮子和坑里的灰和毛发。', 'Front wheel: turn it by hand and brush dust and hair off the wheel and out of its well.'],
      ['前挡板：清掉缝里的灰，看它能不能弹回来。', 'Front bumper: clear the dust from its gap and see whether it springs back.'], still(v, '还是卡', 'Still stuck')]),
    eu: (v, k) => list(JZ, '先关掉底下的总开关，再依次清主刷、边刷和轮子。', JE, 'Turn off the main switch underneath first, then clear the rolling brush, the side brushes and the wheels in turn.', [
      ['让它停下，关掉底下的总开关，翻过来。扳开主刷盖板的卡扣，取出主刷，用附带的小工具清掉毛发。', 'Stop it, turn off the main switch underneath and turn it over. Pull the tabs on the brush guard, lift the brush out and clear the hair with the small tool that came with it.'],
      ['主刷和盖板都要装正，盖板要按紧，主刷才转得动。', 'The brush and the guard have to sit straight and the guard has to snap shut, or the brush does not turn.'],
      ['边刷：拔下来，清掉缠在中间的头发和线。可以用湿布擦，干了再装。', 'Side brushes: pull them off and clear the hair and string from the middle. You may wipe them with a damp cloth. Let them dry before they go back.'],
      k === 'eu5' ? ['前面的小轮：拔出来，清掉毛发，再按回去。不要用水洗它。', 'Small front wheel: pull it out, clear the hair and push it back in. Do not wash it with water.'] : ['前面的小轮：拔出来，清掉毛发，再按到咔哒一声。用水冲过，就要完全干了再装。', 'Small front wheel: pull it out, clear the hair and push it back until it clicks. If you rinse it, let it dry completely first.'],
      ['两个大轮子：清掉卡在旁边的毛发和线。', 'The two big wheels: clear the hair and string caught beside them.'], TAP,
      ['风扇卡住：倒空尘盒，看吸尘口有没有堵。', 'Suction fan stuck: empty the dust collector and see whether the suction inlet is blocked.'], still(v, '还是卡', 'Still stuck')]),
    any: v => list(JZ, '先关机，再依次清主刷、边刷和轮子。', JE, 'Switch it off first, then clear the main brush, the side brush and the wheels in turn.', [
      ['让它停下，关机，翻过来。照说明书取出主刷，清掉毛发，两头最容易缠。', 'Stop it, switch it off and turn it over. Take the main brush out as its manual shows and clear the hair. Look at both ends most of all.'],
      ['边刷：清掉缠在中间的头发和线。', 'Side brush: clear the hair and string from the middle.'],
      ['两个大轮子和前面的小轮：用手转一转，清掉旁边的毛发。', 'The two big wheels and the small front wheel: spin them by hand and clear the hair beside them.'], TAP,
      ['不要打开底盖，也不要硬拔取不下来的零件。', 'Do not open the bottom cover, and do not force a part that does not come off.'], still(v, '还是卡', 'Still stuck')])
  };

  const WZ = '连不上 Wi-Fi', WE = 'It will not connect to Wi-Fi', PASS = ['再输一次 Wi-Fi 密码，注意大小写。', 'Enter the Wi-Fi password again and mind capital letters.'];
  const wifi = {
    ir: (v, k) => list(WZ, '先看频段对不对，再在 App 里重连，再都重启一次。', WE, 'See whether the band fits first, then reconnect in the app, then restart everything.', [
      k === 'rvi' ? ['先看频段：i1 到 i5 只能连 2.4 GHz 的 Wi-Fi。i6、i7 和 i8 连 2.4 GHz 或 5 GHz 都行。', 'Look at the band first: an i1 to i5 connects only to 2.4 GHz Wi-Fi. An i6, i7 or i8 takes 2.4 GHz or 5 GHz.'] : k === 'rvj' ? ['j 系列连 2.4 GHz 或 5 GHz 的 Wi-Fi 都行。用家里平时的网络。不要用访客网络。', 'A j Series takes 2.4 GHz or 5 GHz Wi-Fi. Use your normal home network. Do not use a guest network.'] : ['先看型号：iRobot 的联网名单里，600 系列只有 670 和 690。它们只能连 2.4 GHz 的 Wi-Fi。', 'Look at the model first: on the list iRobot gives for Wi-Fi, the only 600 series robots are the 670 and the 690. They connect only to 2.4 GHz.'],
      ['把机器放在充电座上。电全没了，它就连不上。', 'Leave the robot on its base. With an empty battery it cannot connect.'],
      ['以前连得上：在 App 里打开 Product Settings，再选 Wi-Fi Settings，重新连接，输入密码。', 'It used to connect: in the app open Product Settings, then Wi-Fi Settings, reconnect it and enter the password.'],
      ['第一次连：手机打开蓝牙和定位，定位要选“精确”。密码用手打，不要粘贴。不要用平板。', 'Connecting for the first time: turn on Bluetooth and location on the phone, with precise location on. Type the password by hand. Do not paste it, and do not use a tablet.'],
      HOLD[k] ? [`还不行，就都重启：机器拿开座，按住 CLEAN 键 ${HOLD[k]} 秒。路由器拔电 10 秒，插回去等 2 分钟。手机也重启。`, `Still nothing: restart everything. Off its base, hold CLEAN on the robot for ${HOLD[k]} seconds. Unplug the router for 10 seconds, plug it in and wait 2 minutes. Restart the phone too.`] : ['还不行：路由器拔电 10 秒，插回去等 2 分钟。手机也重启。', 'Still nothing: unplug the router for 10 seconds, plug it in and wait 2 minutes. Restart the phone too.'],
      ['把充电座放得离路由器近一点，再试一次。', 'Move the base closer to the router and try again.'], still(v, '还是连不上', 'Still no connection')]),
    rk: (v, k) => list(WZ, '先换到 2.4 GHz，再重置机器的 Wi-Fi，重新添加。', WE, 'Switch to 2.4 GHz first, then reset the Wi-Fi of the robot and add it again.', [
      ['它只能连 2.4 GHz 的 Wi-Fi。手机先连上这个网络。', 'It connects only to 2.4 GHz Wi-Fi. Connect your phone to that network first.'],
      ['重置机器的 Wi-Fi：同时按住说明书标出的两个键，听到“Resetting WiFi”再松开。灯慢慢闪，就可以在 App 里重新添加。', 'Reset the Wi-Fi of the robot: hold the two buttons marked in the manual together until you hear "Resetting WiFi". Once the light flashes slowly, add the robot again in the app.'],
      k === 'rk7' ? ['等超过 1 小时，机器的 Wi-Fi 会自己关掉。要再重置一次。', 'After waiting for more than 1 hour the robot switches its Wi-Fi off. Reset it once more then.'] : k === 'rk8' && ['等超过 30 分钟，机器的 Wi-Fi 会自己关掉。要再重置一次。', 'After waiting for more than 30 minutes the robot switches its Wi-Fi off. Reset it once more then.'],
      ['把机器放得离路由器近一点。把 App 更新到最新，再试一次。', 'Move the robot closer to the router. Update the app and try again.'], PASS, still(v, '还是连不上', 'Still no connection')]),
    sh: (v, k) => list(WZ, '先换到 2.4 GHz，再看机器上的 Wi-Fi 灯。', WE, 'Switch to 2.4 GHz first, then read the Wi-Fi light on the robot.', [
      ['它只能连 2.4 GHz 的 Wi-Fi。很多路由器同时有 2.4 GHz 和 5 GHz，选 2.4 GHz 那个。', 'It connects only to 2.4 GHz Wi-Fi. Many routers have both 2.4 GHz and 5 GHz. Choose the 2.4 GHz one.'],
      k === 'sha' ? ['看机器上的 Wi-Fi 灯：白色是连上了，红色是没连上，白灯闪是在等设置，不亮是还没设置过。', 'Read the Wi-Fi light on the robot: white means connected, red means not connected, flashing white means waiting for setup, and no light means never set up.'] : ['看机器上的 Wi-Fi 灯：蓝色是连上了，红色是没连上，蓝灯闪是在等设置，不亮是还没设置过。', 'Read the Wi-Fi light on the robot: blue means connected, red means not connected, flashing blue means waiting for setup, and no light means never set up.'],
      PASS, ['关掉手机上的 VPN 和代理。在路由器里关掉 Wi-Fi 隔离（isolation）。', 'Turn off any VPN or proxy on the phone. Turn off Wi-Fi isolation in the router.'],
      ['看充电座那里的信号强不强。弱，就换到离路由器近的地方。', 'See whether the signal is strong where the base stands. If it is weak, move the base closer to the router.'], still(v, '还是连不上', 'Still no connection')]),
    eu: (v, k) => k === 'eu1' ? null : list(WZ, '先换到 2.4 GHz，再看 Wi-Fi 灯，再重置。', WE, 'Switch to 2.4 GHz first, then read the Wi-Fi light, then reset it.', [
      ['它只能连 2.4 GHz 的 Wi-Fi，连不上 5 GHz。', 'It connects only to 2.4 GHz Wi-Fi, not to 5 GHz.'],
      ['先充满电，打开机器底下的总开关，放在离路由器近的地方。', 'Charge it fully, turn on the main switch underneath and put it close to the router.'],
      ['看 Wi-Fi 灯。慢慢闪蓝：在等设置。快快闪蓝：找不到路由器，查名字和密码。一直亮蓝：已经连上路由器，还上不了网，就查路由器。', 'Read the Wi-Fi light. Slow blue flashes: it waits for setup. Quick blue flashes: it cannot reach the router, so check the name and the password. Steady blue: it has reached the router, so if there is still no internet, check the router.'],
      ['按住机器上的重置键 10 秒，响一声、蓝灯慢慢闪，就是重置好了。再在 App 里重新添加。', 'Hold the reset button on the robot for 10 seconds. A beep and slow blue flashes mean that it is reset. Then add it again in the app.'],
      ['关掉 VPN 和代理。路由器的加密要选 WPA 或 WPA2。', 'Turn off any VPN or proxy. Set the security of the router to WPA or WPA2.'], still(v, '还是连不上', 'Still no connection')]),
    any: v => list(WZ, '先换到 2.4 GHz，再重新添加机器。', WE, 'Switch to 2.4 GHz first, then add the robot again.', [
      ['很多扫地机器人只能连 2.4 GHz 的 Wi-Fi。手机先连上这个网络。', 'Many robot vacuums connect only to 2.4 GHz Wi-Fi. Connect your phone to that network first.'],
      ['把机器充上电，放在离路由器近的地方。', 'Charge the robot and put it close to the router.'], PASS,
      ['关掉手机上的 VPN。路由器拔电 10 秒，插回去等 2 分钟。', 'Turn off any VPN on the phone. Unplug the router for 10 seconds, plug it in and wait 2 minutes.'],
      ['照说明书重置机器的 Wi-Fi，再在 App 里重新添加。', 'Reset the Wi-Fi of the robot as its manual shows and add it again in the app.'], still(v, '还是连不上', 'Still no connection')])
  };

  const CZ = '亮红灯，或报错误编号', CE = 'A red light or an error number', AGAINZ = '别的编号，或清完又出现', AGAINEN = 'Another number, or it comes back after cleaning';
  const CHG = [['充电错误 4、5 或 21：擦干净充电触点。6 或 7：电池太热或太冷，在室温里放一会儿再充。', 'Charging errors 4, 5 or 21: clean the charging contacts. 6 or 7: the battery is too hot or too cold. Leave it at room temperature for a while, then charge.'], ['充电错误 2 或 3：想一想它有没有沾过水。沾过水，就不要再充，联系 iRobot 客服。', 'Charging errors 2 or 3: think whether it ever got wet. If it did, do not charge it again. Contact iRobot Customer Care.']];
  const code = {
    ir: (v, k) => list(CZ, k === 'rvj' ? '先听它说什么，再看灯怎么亮。' : '先听它报的编号，再照这里做。', CE, k === 'rvj' ? 'Listen to what it says first, then see how the light behaves.' : 'Listen for the number it says first, then follow this list.', k === 'rvj' ? [
      ['红灯一直亮：出错了。按一下 CLEAN，让它把问题再说一遍。', 'A steady red light: something is wrong. Press CLEAN once and it says the problem again.'],
      ['红灯一明一暗：电太少，还不能开始。让它留在充电座上。', 'A red light that pulses: the charge is too low to start. Leave it on its base.'],
      ['红光往后扫：尘盒满了。抽出来倒空。', 'A red light that sweeps to the back: the bin is full. Take it out and empty it.'],
      ['错误 18：它回不到充电座。看充电座有没有电、前面有没有挡住。', 'Error 18: it cannot get back to its base. See whether the base has power and its front is clear.'], ...CHG,
      ['我们没有找到 iRobot 给 j 系列单独列的编号表。别的编号，看 App 里的说明。', 'We found no list of numbers that iRobot wrote for the j Series alone. For other numbers, read what the app says.'], still(v, AGAINZ, AGAINEN)] : k === 'rvi' ? [
      ['错误 1、3 或 13：侧轮悬空了，或它卡住了。放到平的地方，按 CLEAN。', 'Errors 1, 3 or 13: a side wheel hangs in the air, or it is stuck. Put it on a flat floor and press CLEAN.'],
      ['错误 2：主刷转不动。取出两根主刷，清掉毛发。', 'Error 2: the brushes cannot turn. Take both out and clear the hair.'],
      ['错误 4 或 5：侧轮卡住了。用手转一转，清掉毛发。', 'Errors 4 or 5: a side wheel is stuck. Spin it by hand and clear the hair.'],
      ['错误 6 或 12：它以为前面是台阶。换个地方，把底下的悬崖传感器擦干净。', 'Errors 6 or 12: it takes the floor for a drop. Move it and wipe the cliff sensors underneath.'],
      ['错误 9：前挡板卡住了。轻轻拍几下。', 'Error 9: the front bumper is stuck. Tap it lightly a few times.'],
      ['错误 14：它没认出尘盒。装好滤网，把尘盒重新推紧。36：尘盒满了，倒空。', 'Error 14: it does not notice the bin. Fit the filter and push the bin in again. 36: the bin is full. Empty it.'],
      ['错误 17 或 18：它回不到充电座。用手放回去，再看充电座前面有没有挡住。', 'Errors 17 or 18: it cannot get back to its base. Set it there by hand, then see whether something stands in front of the base.'],
      ['错误 26 或 27：吸尘那一路堵了，或太热。清干净滤网，再试。', 'Errors 26 or 27: the way of the air is blocked or it got too hot. Clean the filter and try again.'], ...CHG, still(v, AGAINZ, AGAINEN)] : [
      ['错误 1：一个侧轮悬空了，或它卡住了。换个地方，按 CLEAN。', 'Error 1: a side wheel hangs in the air, or it is stuck. Move it and press CLEAN.'],
      ['错误 2：主刷转不动。打开主刷盖板，把主刷清干净。', 'Error 2: the main brushes cannot turn. Open the brush guard and clean them.'],
      ['错误 5、7 或 10：侧轮卡住了。用手转一转，清掉毛发。', 'Errors 5, 7 or 10: a side wheel is stuck. Spin it by hand and clear the hair.'],
      ['错误 6：底下的悬崖传感器脏了，或它停在台阶边、深色的地面上。换个地方，按 CLEAN。', 'Error 6: the cliff sensors underneath are dirty, or it stands at a drop or on a dark floor. Move it and press CLEAN.'],
      ['错误 9：前挡板卡住了。轻轻拍几下。', 'Error 9: the front bumper is stuck. Tap it lightly a few times.'],
      ['错误 14：它没认出尘盒。抽出尘盒，重新装紧，按 CLEAN。', 'Error 14: it does not notice the bin. Take the bin out, push it in firmly and press CLEAN.'],
      ['错误 18：它回不到充电座。用手放回去，再看充电座前面有没有挡住。', 'Error 18: it cannot get back to its base. Set it there by hand, then see whether something stands in front of the base.'], ...CHG, still(v, AGAINZ, AGAINEN)]),
    rk: (v, k) => list(CZ, k === 'rk8' ? 'S8 不报编号，它会说出来。' : '先听它报的编号，再照这里做。', CE, k === 'rk8' ? 'The S8 gives no numbers. It says what is wrong.' : 'Listen for the number it says first, then follow this list.', k === 'rk8' ? [
      ['S8 的说明书没有列错误编号。出错时，电源灯闪红，它会说出是哪里。', 'The S8 manual lists no error numbers. When something is wrong, the power light flashes red and it says where.'],
      ['说的是主刷、边刷或轮子：关机，翻过来，清掉毛发和卡住的东西。', 'It names the main brush, the side brush or a wheel: switch it off, turn it over and clear the hair and whatever is caught.'],
      ['说的是传感器：用柔软的干布，擦机器侧面和底下的传感器。', 'It names a sensor: wipe the sensors at the side and underneath with a soft dry cloth.'],
      ['说的是滤网：取下来看。脏了就用清水冲，晾 24 小时再装。', 'It names the filter: take it out and look. Rinse it with clean water if it is dirty and let it dry for 24 hours.'],
      ['说的是充电：先从墙上拔掉充电座，用干布擦触点。', 'It names the charging: unplug the dock from the wall and wipe the contacts with a dry cloth.'],
      ['按键没反应，或关不掉：按一下 Reset 键。定时和 Wi-Fi 要重新设。', 'The buttons do nothing, or it will not switch off: press Reset. The schedule and the Wi-Fi have to be set up again.'], still(v, '还是报错', 'Still an error')] : [
      ['错误 1：顶上的激光头被挡住了。拿掉挡着它的东西，再开。2：前挡板卡住了。清干净，轻轻拍一拍。', 'Error 1: the laser turret on top is blocked. Remove what is in its way and start it again. 2: the front bumper is stuck. Clean it and tap it lightly.'],
      ['错误 3、8 或 16：它悬空了、被困住了，或放歪了。搬到平地上，再开。', 'Errors 3, 8 or 16: it hangs in the air, is trapped or stands at an angle. Move it to a level floor and start it again.'],
      ['错误 4：悬崖传感器脏了，或离台阶太近。用干布擦，换个地方。', 'Error 4: the cliff sensors are dirty or it is too close to a drop. Wipe them with a dry cloth and move it.'],
      ['错误 5：主刷卡住了。6：边刷卡住了。7：轮子卡住了。先关机，再翻过来，清掉毛发。', 'Error 5: the main brush is stuck. 6: the side brush is stuck. 7: a wheel is stuck. Switch it off first, then turn it over and clear the hair.'],
      ['错误 9：尘盒没装好。把尘盒和滤网装紧。滤网堵了或没干，也会报错。', 'Error 9: the dustbin is missing. Fit the bin and the filter firmly. A filter that is clogged or damp gives an error too.'],
      ['错误 12：电太少，先充电。13：充电出错。先从墙上拔掉充电座，用干布擦触点。', 'Error 12: the charge is too low, so charge it first. 13: a charging error. Unplug the dock from the wall and wipe the contacts with a dry cloth.'],
      ['错误 14：电池出错。不要拆开它，联系 Roborock 客服。', 'Error 14: something is wrong with the battery. Do not open it. Contact Roborock support.'],
      ['错误 17 或 18：边刷或风扇出错。按一下 Reset 键，让它重启。' + (k === 'rk7' ? '定时和 Wi-Fi 要重新设。' : ''), 'Errors 17 or 18: a fault in the side brush or the fan. Press Reset to restart it.' + (k === 'rk7' ? ' The schedule and the Wi-Fi have to be set up again.' : '')],
      ['错误 22 或 23：它找不到充电座，或没能回去。先从墙上拔掉充电座，用干布擦座上的定位窗口。', 'Errors 22 or 23: it cannot find the dock or could not get back to it. Unplug the dock from the wall and wipe its location beacon with a dry cloth.'],
      ['错误 21：竖着的防撞条被压住了。把机器搬开，再试。' + (k === 'rk7' ? '15' : '26') + '：侧面的墙壁传感器脏了。用干布擦。', 'Error 21: the vertical bumper is pressed. Move the robot and try again. ' + (k === 'rk7' ? '15' : '26') + ': the wall sensor at the side is dirty. Wipe it with a dry cloth.'], k === 'rk7' && ['错误 27：拖布升降的地方卡住了。看有没有东西挡着。28：它停在地毯上。搬到硬地上，再试。', 'Error 27: the part that lifts the mop is stuck. Look for something in its way. 28: it stands on carpet. Move it to a hard floor and try again.'], still(v, AGAINZ, AGAINEN)]),
    sh: (v, k) => { const [c, e] = k === 'sha' ? ['白', 'white'] : ['蓝', 'blue']; return list('亮红灯，是什么意思', '看 CLEAN、DOCK 和“!”这三个灯，哪几个亮、什么颜色。', 'What the red lights mean', 'Look at three lights: CLEAN, DOCK and "!". See which ones flash and in which color.', [
      ['只有 CLEAN 闪红：它卡在什么东西上了。搬到平的地方。', 'Only CLEAN flashes red: it is stuck on something. Move it to a level place.'],
      ['只有 DOCK 闪红：前挡板卡住了。清干净，看它能不能弹回来。', 'Only DOCK flashes red: the front bumper is stuck. Clean it and see whether it springs back.'],
      ['CLEAN 红、DOCK 红，一起闪：尘盒没装好。推到咔哒一声。', 'CLEAN red and DOCK red together: the dust bin is not in place. Push it in until it clicks.'],
      [`CLEAN 红、DOCK ${c}，一起闪：悬崖传感器脏了，或它停在台阶边。用干布擦，换个地方。`, `CLEAN red and DOCK ${e} together: the cliff sensors are dirty or it stands at a drop. Wipe them with a dry cloth and move it.`],
      [`CLEAN ${c}、“!”红：主刷卡住。DOCK 红、“!”红：边刷卡住。三个都红：轮子卡住。关掉开关，清掉毛发。`, `CLEAN ${e} and "!" red: the main brush is stuck. DOCK red and "!" red: a side brush. All three red: a wheel. Switch it off and clear the hair.`],
      ['CLEAN 红、“!”红，一起闪：吸力出错。倒空尘盒，清滤网，看有没有堵。', 'CLEAN red and "!" red together: a fault in the suction. Empty the bin, clean the filter and look for a blockage.'],
      [`CLEAN 红、DOCK ${c}、“!”红，一起闪：开机出错。关掉侧面的开关，再打开。`, `CLEAN red, DOCK ${e} and "!" red together: an error at the start. Switch it off at the side and on again.`],
      k === 'sha' ? ['CLEAN 白、DOCK 红、“!”红，一起闪：轮子的电机出错。关掉侧面的开关，再打开。', 'CLEAN white, DOCK red and "!" red together: a fault in a wheel motor. Switch it off at the side and on again.'] : ['CLEAN 蓝、DOCK 红、“!”红，一起闪：轮子的电机出错，要联系 Shark 客服。', 'CLEAN blue, DOCK red and "!" red together: a fault in a wheel motor. This one needs Shark Customer Service.'], still(v, '别的灯，或清完又出现', 'Other lights, or they come back after cleaning')]); },
    eu: (v, k) => list('亮红灯，还会响', '先看红灯是闪还是一直亮，再数它响几声。', 'A red light and beeps', 'See whether the red light flashes or stays on first, then count the beeps.', [
      ['红灯闪，响 1 声：一个轮子悬空了，或地方太大。换个地方，再开。', 'Red light flashes, 1 beep: a wheel hangs in the air, or the room is very large. Move it and start it again.'],
      ['红灯闪，响 2 声：前挡板卡住了。轻轻拍几下。', 'Red light flashes, 2 beeps: the front bumper is stuck. Tap it lightly a few times.'],
      k === 'eu5' ? ['红灯闪，响 3 声：它卡在台阶边，或被强光照住了。换个地方，再开。', 'Red light flashes, 3 beeps: it is stuck at a drop or blinded by strong sun. Move it and start it again.'] : ['红灯闪，响 3 声：防跌传感器脏了，或它卡在台阶边。用干布擦，换个地方。', 'Red light flashes, 3 beeps: the drop sensors are dirty or it is stuck at a drop. Wipe them with a dry cloth and move it.'],
      ['红灯闪，响 4 声：电太少。放到充电座上，至少充 5 小时。', 'Red light flashes, 4 beeps: the charge is too low. Put it on its base for at least 5 hours.'],
      ['红灯一直亮，响 1 声：大轮子卡住。2 声：边刷卡住。4 声：主刷卡住。关掉总开关，清掉毛发。', 'Red light stays on, 1 beep: a big wheel is stuck. 2 beeps: a side brush. 4 beeps: the rolling brush. Turn off the main switch and clear the hair.'],
      ['红灯一直亮，响 3 声：风扇卡住。关掉总开关，倒空尘盒，看吸尘口有没有堵。', 'Red light stays on, 3 beeps: the suction fan is stuck. Turn off the main switch, empty the dust collector and see whether the inlet is blocked.'], still(v, '清完又亮红灯', 'The red light comes back after cleaning')]),
    any: v => list(CZ, '先记下编号、灯的颜色和它说的话。', CE, 'Write down the number, the color of the light and what it says first.', [
      ['在上面选你的机器：Roomba、Roborock、Shark 和 eufy，编号的意思各不一样。', 'Choose your robot above: the numbers mean different things on a Roomba, a Roborock, a Shark and an eufy.'],
      ['说的是刷子或轮子：关机，翻过来，清掉毛发。', 'It names a brush or a wheel: switch it off, turn it over and clear the hair.'],
      ['说的是台阶或传感器：用柔软的干布擦底下的传感器，换个地方再开。', 'It names a drop or a sensor: wipe the sensors underneath with a soft dry cloth, move it and start it again.'],
      ['说的是尘盒：抽出尘盒，倒空，重新装紧。', 'It names the bin: take the bin out, empty it and push it in firmly.'],
      ['说的是电池：不要拆开它，联系厂家。', 'It names the battery: do not open it. Contact the maker.'], still(v, AGAINZ, AGAINEN)])
  };
  const JOBS = { rvcharge: each(charge), rvdock: each(dock), rvjam: each(jam), rvcode: each(code), rvwifi: each(wifi), rvother: { rv6: OTHER, any: OTHER } };
  // The pages behind each list, nearest to the model first. A list for any robot names the makers that say the same.
  const FROM = {
    rvcharge: { rv6: ['rvchg', 'rvchgerr'], rvi: ['rvchg', 'rvdockerr', 'rvchgerr'], rvj: ['rvchg', 'rvdockerr', 'rvchgerr'], rk5: ['rkq5'], rk7: ['rks7'], rk8: ['rks8'], shq: ['shiq'], sha: ['shai'], eu1: ['eu11', 'euchg'], eu3: ['eu30', 'euchg'], eu5: ['eu15', 'euchg'], any: ['rvchg', 'rkq5', 'shai', 'eu15'] },
    rvdock: { rv6: ['rvdockerr', 'rvhome'], rvi: ['rvdockerr', 'rvhome'], rvj: ['rvdockerr', 'rvhome'], rk5: ['rkq5'], rk7: ['rks7'], rk8: ['rks8'], shq: ['shiq'], sha: ['shai'], eu1: ['eu11', 'eubeep'], eu3: ['eu30', 'eubeep'], eu5: ['eu15', 'eubeep'], any: ['rvdockerr', 'rkq5', 'shiq', 'eu15'] },
    rvjam: { rv6: ['rvbrush', 'rvcare', 'rverr2', 'rvdockerr'], rvi: ['rvibrush', 'rvchg', 'rvdockerr', 'rverr2', 'rvierr'], rvj: ['rvibrush', 'rvchg', 'rvdockerr', 'rverr2'], rk5: ['rkq5'], rk7: ['rks7'], rk8: ['rks8'], shq: ['shiq'], sha: ['shai'], eu1: ['eu11'], eu3: ['eu30'], eu5: ['eu15'], any: ['rvibrush', 'rkq5', 'shai', 'eu15'] },
    rvcode: { rv6: ['rverr', 'rvchgerr'], rvi: ['rvierr', 'rvchgerr'], rvj: ['rvlight', 'rvdockerr', 'rvchgerr'], rk5: ['rkq5'], rk7: ['rks7'], rk8: ['rks8'], shq: ['shiq'], sha: ['shai'], eu1: ['eu11'], eu3: ['eu30'], eu5: ['eu15'], any: ['rvierr', 'rkq5', 'shai', 'eu15'] },
    rvwifi: { rv6: ['rvwifi', 'rvconn'], rvi: ['rvwifi', 'rvconn', 'rvreboot'], rvj: ['rvwifi', 'rvconn', 'rvdockerr'], rk5: ['rkq5'], rk7: ['rks7'], rk8: ['rks8'], shq: ['shiq'], sha: ['shai'], eu3: ['eu30', 'eureset'], eu5: ['eu15', 'eureset'], any: ['rvwifi', 'rkq5', 'shai', 'eu15'] },
    rvother: { rv6: ['rvkinds', 'rvcare'], any: ['rvkinds', 'rvcare'] }
  };
  const KEYS = { rvother: '哪个系列|什么系列|哪一款|分清|分辨|不是+600|plus 6|滚刷|which series|which roomba|what series|not+600|single roller|plus 600|tell+apart', rvdebris: '碎屑|扫不干净|吸不干净|吸不起来|吸不上来|扫完+脏|扫完+灰|扫过+灰|吸力+弱|吸力+小|吸力+差|没吸力|漏灰|掉渣|头发+留|地上+留|debris|crumbs|dirt+left|leaves dirt|leaving dirt|not picking up|won\'t pick up|doesn\'t pick up|pick up|pickup|suction|clumps|hair+left|not cleaning well|floor+dirty|still dirty|主刷+不转|brushes+turn|brush+spinning',
    rvcharge: '充不|充电+不|不充电|充电+慢|充不满|没电|开不了机|开机+没反应|不通电|充电座+不亮|触点|not charg|won\'t charge|will not charge|doesn\'t charge|not hold+charge|charging|battery+dead|won\'t turn on|will not turn on|no power|dock light|slow+charge', rvdock: '回不去|回不到|找不到充电座|找不到+座|回充|不回+充电座|迷路|回家+找不到|return+dock|return+base|find+dock|find+base|find+home|get back+dock|go back+dock|won\'t dock|not dock|docking|gets lost|lost',
    rvjam: '卡住|卡死|缠住|缠+头发|刷子+不转|边刷|轮子+不转|轮子+卡|吱吱|咔咔|异响|stuck|jammed|tangled|side brush|wheel+turn|wheel+stuck|bumper|grinding|clicking|squeak|won\'t move|noise', rvwifi: 'wi-fi|wifi|无线|联网|连不上网|网络+连|掉线|离线|配对|app+连|app+添加|offline|network|router|connect|pair', rvcode: '红灯|错误|报错|代码|编号|提示音|响+声|灯+闪|error|code|red light|beep|flashing|blinking|light+red|says+error' };
  const PART1 = { rvdebris: ['brushes', 'dustbin', 'filter', 'bearings', 'guard', 'buttons'], rvcharge: ['dock', 'body'], rvdock: ['dock', 'wheels', 'caster', 'bumper'], rvjam: ['brushes', 'side', 'wheels', 'caster', 'bumper', 'guard'], rvcode: ['buttons', 'bumper', 'wheels', 'brushes'], rvwifi: ['buttons', 'dock'], rvother: ['guard', 'brushes', 'body'] };

  const MODEL = (id, fam, brand, name, specs, site, zh, en) => ({ id, fam, brand, name, code: '', lacks: [], specs, site, about: [zh, en] });
  const M = [{ id: 'roomba600', fam: 'rv6', brand: 'iRobot', name: 'Roomba 600 series', code: '', lacks: [], specs: ['rvcare', 'rvbin', 'rvbrush'], site: /Roomba 600 |all Roomba models|^iRobot: (?:a Roomba|Roomba Error 2|Error 18)|Knowledge\/(?:7270|11179|163)$/, about: ['普通 600 系列，两个黄色卡扣，有一把毛刷。不包括 Plus 600', 'The ordinary 600 series, with two yellow tabs and a bristle brush. Not the Plus 600'] },
    MODEL('roombai', 'rvi', 'iRobot', 'Roomba i Series', ['rvibin', 'rvioften', 'rvierr'], /i Series|i and j Series|all Roomba models|^iRobot: (?:a Roomba|a robot that|Roomba Error 2|Error 18|setting up|restarting|what the light)/, 'Roomba i 系列，i1 到 i8，两根胶刷。带 + 的多一个自动倒灰的充电座，步骤一样。Combo 的拖地部分没有收', 'The Roomba i Series, i1 to i8, with two rubber brushes. One with a + has a base that empties the bin, and the steps are the same. The mop of a Combo is not covered'),
    MODEL('roombaj', 'rvj', 'iRobot', 'Roomba j Series', ['rvibin', 'rvjoften'], /j Series|all Roomba models|^iRobot: (?:a Roomba|a robot that|Roomba Error 2|Error 18|setting up|restarting|what the light)/, 'Roomba j 系列，例如 j7、j9，前面有摄像头，两根胶刷。带 + 的多一个自动倒灰的充电座。Combo 的拖地部分没有收', 'The Roomba j Series, such as the j7 and j9, with a camera at the front and two rubber brushes. One with a + has a base that empties the bin. The mop of a Combo is not covered'),
    MODEL('roborockq5', 'rk5', 'Roborock', 'Q5', ['rkq5', 'rkq5p'], /Roborock: Q5/, 'Roborock Q5。步骤照它的说明书写。不包括 Q5 Pro 和 Q5 Max', 'The Roborock Q5. The steps follow its manual. The Q5 Pro and Q5 Max are not included'),
    MODEL('roborocks7', 'rk7', 'Roborock', 'S7', ['rks7'], /Roborock: S7/, 'Roborock S7，会扫也会拖。这里只写扫地的部分。不包括 S7 MaxV', 'The Roborock S7, which vacuums and mops. Only the vacuum is covered here. The S7 MaxV is not included'),
    MODEL('roborocks8', 'rk8', 'Roborock', 'S8', ['rks8'], /Roborock: S8/, 'Roborock S8，有两根主刷，会扫也会拖。这里只写扫地的部分。不包括 S8 Pro Ultra 和 S8 MaxV', 'The Roborock S8, which has two main brushes and also mops. Only the vacuum is covered here. The S8 Pro Ultra and S8 MaxV are not included'),
    MODEL('sharkiq', 'shq', 'Shark', 'IQ Robot', ['shiq'], /Shark: IQ/, 'Shark IQ Robot，型号以 RV10 或 AV10 开头。步骤照 RV1000AE（带自动倒灰座）的说明书写。Shark 的网站我们打不开，说明书是商店网站上的一份', 'The Shark IQ Robot, with a number that begins with RV10 or AV10. The steps follow the guide of the RV1000AE, which has a self-empty base. The Shark site does not open for us, so the guide is the copy a shop keeps'),
    MODEL('sharkai', 'sha', 'Shark', 'AI Robot', ['shai'], /Shark: AI/, 'Shark AI Robot，型号以 RV20 或 AV20 开头。不包括 AI Ultra 和 Matrix。Shark 的网站我们打不开，说明书是商店网站上的一份', 'The Shark AI Robot, with a number that begins with RV20 or AV20. The AI Ultra and Matrix are not included. The Shark site does not open for us, so the guide is the copy a shop keeps'),
    MODEL('eufy11s', 'eu1', 'eufy', 'RoboVac 11S', ['eu11'], /eufy: RoboVac 11S|^eufy: a RoboVac/, 'eufy RoboVac 11S，没有 Wi-Fi，用遥控器。不包括 11S Max', 'The eufy RoboVac 11S, which has a remote control and no Wi-Fi. The 11S Max is not included'),
    MODEL('eufy30c', 'eu3', 'eufy', 'RoboVac 30C', ['eu30'], /eufy: RoboVac 30C|^eufy: (?:a|resetting the Wi-Fi of a) RoboVac/, 'eufy RoboVac 30C。不包括 30C Max', 'The eufy RoboVac 30C. The 30C Max is not included'),
    MODEL('eufy15cmax', 'eu5', 'eufy', 'RoboVac 15C Max', ['eu15'], /eufy: RoboVac 15C Max|^eufy: (?:a|resetting the Wi-Fi of a) RoboVac/, 'eufy RoboVac 15C Max。它的滤网可以水洗，和别的款不一样', 'The eufy RoboVac 15C Max. Its filter may be washed, unlike that of the others')];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'vacuum', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same check. Its first question finds out whether the steps fit.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: [] }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'vacuum', PART1, ANSWERS, JOBS, KEYS });
  for (const m of [...M, ...ANY]) for (const e of m.kb) if (FROM[e.id]) e.src = FROM[e.id][m.fam];
  // A numbered error opens the check it belongs to, for the maker whose number it is. The others open the list, which says what to do about each.
  const no = (...n) => n.flatMap(x => ['error ' + x, '错误 ' + x, '错误' + x, 'err ' + x]).join('|'), CHARGE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 21].flatMap(x => ['charging error ' + x, '充电错误 ' + x, '充电错误' + x]).join('|'), ROCK = { rvjam: no(2, 5, 6, 7), rvcharge: no(12, 13), rvdock: no(22, 23) };
  const CODES = { rv6: { rvjam: no(2, 5, 7, 9, 10), rvdock: no(18), rvcharge: CHARGE }, rvi: { rvjam: no(2, 4, 5, 9), rvdock: no(17, 18), rvcharge: CHARGE }, rvj: { rvdock: no(18), rvcharge: CHARGE }, rk5: ROCK, rk7: ROCK };
  for (const m of M) for (const e of m.kb) { const c = (CODES[m.fam] || {})[e.id]; if (c) { e.kw += '|' + c; e.keys = e.kw.split('|'); } }
  for (const e of ANY[0].kb) e.own = 0;
  A.KB.push(...ANY[0].kb);

  const partsOf = () => LIST, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  const CORDED = /手持|立式|推着|洗地机|\b(?:upright|handheld|stick|cordless|canister|shop|central|wet[- ]dry) vac(?:uum)?s?\b|\bdyson\b/i;
  Object.assign(A, { VAC: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: () => SYSTEMS,
    misfit: q => CORDED.test(q) ? ['这不像是扫地机器人', 'This does not sound like a robot vacuum', '这里只查自己会走的扫地机器人。手持、立式吸尘器请看它自己的说明书。', 'Only robots that drive by themselves are covered here. For a handheld or an upright vacuum, follow its own manual.', [], true] : null });

  // A number, with or without the word "error", first says what it means on the chosen robot and then opens the check for it. ch = a charging error, which has numbers of its own.
  const CHS = [2, 3, 4, 5, 6, 7, 21].map(x => 'ch' + x).join(' '), RKTO = { rvjam: '2 5 6 7', rvcharge: '12 13', rvdock: '22 23' };
  ALL.codesOf(A, { list: 'rvcode', models: M.filter(m => ['rv6', 'rvi', 'rvj', 'rk5', 'rk7'].includes(m.fam)), bare: 1, route: { rv6: { rvjam: '2 5 7 9 10', rvdock: '18', rvcharge: CHS }, rvi: { rvjam: '2 4 5 9', rvdock: '17 18', rvcharge: CHS }, rvj: { rvdock: '18', rvcharge: CHS }, rk5: RKTO, rk7: RKTO } });

  // The names. 600 numbers open this series; its first question then tells an ordinary 615 from a Plus 615. Other robots are said to be missing, so nobody gets steps that do not fit.
  // A Q5 or an S7 alone is a car, so the maker has to be named.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ';
    const NAMED = { roomba600: '(?:irobot®? |i robot )?roomba®? ?6\\d\\d(?! ?(?:plus|combo|max))(?: series)?', roombai: '(?:irobot®? |i robot )?roomba®? ?(?:i[1-8](?: ?evo)?\\+?(?! ?combo)(?: series)?|i series)', roombaj: '(?:irobot®? |i robot )?roomba®? ?(?:j[5-9]\\+?(?! ?combo)(?: series)?|j series)',
      roborockq5: '(?:roborock|石头) ?q5\\+?(?! ?(?:pro|max))', roborocks7: '(?:roborock|石头) ?s7\\+?(?! ?(?:max|pro))', roborocks8: '(?:roborock|石头) ?s8\\+?(?! ?(?:max|pro))',
      sharkiq: '(?:shark )?(?:rv|av|ur)10\\d\\d[a-z]{0,4}|shark iq(?: robot)?(?: vacuum)?', sharkai: '(?:shark )?(?:rv|av)20\\d\\d(?!wd)[a-z]{0,4}|shark ai(?! (?:robot )?(?:ultra|vacmop))(?: robot)?(?: vacuum)?',
      eufy11s: '(?:eufy )?robo ?vac ?11s(?! ?max)|eufy 11s(?! ?max)', eufy30c: '(?:eufy )?robo ?vac ?30c(?! ?max)|eufy 30c(?! ?max)', eufy15cmax: '(?:eufy )?robo ?vac ?15c ?max|eufy 15c ?max' };
    for (const id in NAMED) N.NAMES.push(['vacuum', [id], name(NAMED[id])]);
    const OTHER = [['(?:irobot )?(?:roomba )?plus ?(?:[4-6]\\d\\d)(?: series| combo)?|roomba ?6\\d\\d ?plus', 'iRobot Roomba Plus'], ['(?:irobot )?roomba ?(?:[ij]\\d\\+? ?combo|[1-57-9]\\d\\d|[es]\\d\\w*|combo(?: \\w+)?|max(?: \\w+)?|essential|\\d{4})(?: series)?', 'iRobot Roomba'], ['braava(?: \\w+)?', 'iRobot Braava'],
      ['roborock (?!(?:q5|s7|s8)(?! ?(?:pro|max)))\\w+|roborock (?:q5|s7|s8) (?:pro|max)\\w*|石头扫地机', 'Roborock'], ['ecovacs(?: \\w+)?|deebot(?: \\w+)?|科沃斯', 'Ecovacs'], ['dreame ?bot(?: \\w+)?|dreametech|追觅', 'Dreame'], ['(?:eufy )?robo ?vac(?! ?(?:(?:11s|30c)(?! ?max)|15c ?max))(?: \\w+)?|eufy (?:11s|30c) ?max|eufy (?:l|g|x)\\d\\d?\\w*', 'eufy'],
      ['shark (?:ai ultra|matrix|ion)(?: robot)?(?: vacuum)?|shark robot(?: vacuum)?|(?:shark )?(?:rv|av)2[1-9]\\d\\d[a-z0-9]{0,4}', 'Shark'], ['narwal|云鲸', 'Narwal']].map(([re, full]) => [name(re), full]);
    const missing = N.missing; N.missing = q => missing(q) || (OTHER.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null;
  }
  if (node) { module.exports = A; require('./vacuum-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
