// Guided checks: one question at a time, instead of a fixed list of steps. app.js draws them; this file only holds the
// questions and works out where the answers lead. Answers are kept as a trail of [node, answer], so going back or
// changing an answer drops everything that depended on it.
(function (root) {
  const R = typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks;
  const YES = ['yes', '是', 'Yes'], NO = ['no', '不是', 'No'], DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '出水了', 'It flows now'], STILL = ['no', '还是不出水', 'Still nothing'];
  const STEAMS = ['yes', '蒸汽正常了', 'Steam is strong now'], WEAK = ['no', '还是弱或没有', 'Still weak or none'];
  const LOCK = ['水箱要向下压到底，锁到位。', 'Press down until it locks into place.'];
  // ask = something to look at, do = something to try. An answer is [name, 中文, English, where it leads].
  // why = the links in relations.js that make this part worth checking; the page shows them with their source.
  // note = what an answer suggests; always shown as a possibility, never as a finding.
  // null = the thing it pointed to has been tried and did not help.
  // seen = where the symptom shows, used until the reader points at a place: part, 中文, English. It is never called the cause.

  // No water from the group head. o holds only what differs between machines, as each manual has it:
  // run = how to run water, seat = how the tank locks, flash = the lights report an empty tank, warm = what to wait for,
  // hot = how to get hot water and where it comes out, screen = the manual shows owners how to take the screen out, scale = descaling is a listed cause.
  function noflow(o) {
    const n = {}, wet = o.warm ? 'warm' : 'bare', last = o.scale ? 'clean' : 'hand', part = o.hot ? 'hot' : 'wipe';
    n.tank = { kind: 'ask', part: 'tank', pic: 'seat', why: ['noflow.tank'], zh: o.seat ? [`水箱里有水，而且${o.seat[0]}了吗？`, '水箱要推到底，锁扣要扣上。'] : ['水箱里有水，而且压到底了吗？', o.flash ? '水箱要向下压到底，贴紧机身后面。' : LOCK[0]], en: o.seat ? [`Is there water in the tank, and is it ${o.seat[1]}?`, 'Push it fully in and close the latch.'] : ['Is there water in the tank, and is it pushed all the way down?', o.flash ? 'There should be no gap behind it.' : LOCK[1]],
      to: [[...YES, o.flash ? 'blink' : wet], [...NO, 'fill'], [...DUNNO, 'fill']] };
    n.fill = { kind: 'do', part: 'tank', pic: 'tank', why: ['noflow.tank'], zh: [`把水箱加满，${o.seat ? '推到底并扣紧' : '压到底'}，再${o.run[0]}。`, '不装手柄，下面放一个杯子。出来的水很烫。'], en: [`Fill the tank, ${o.seat ? 'push it fully in, close the latch' : 'push it all the way down'}, then ${o.run[1]}.`, 'Leave the portafilter off and put a cup underneath. The water is very hot.'],
      to: [[...WORKS, 'solved'], [...STILL, o.flash ? 'blink' : wet]] };
    if (o.flash) {
      n.blink = { kind: 'ask', part: 'panel', pic: 'lamps', why: ['noflow.flash'], zh: ['按“单杯”键时，按键灯快速闪 6 下吗？', '闪 6 下表示机器没检测到水。'], en: ['When you press 1 CUP, do the lights flash quickly 6 times?', 'Six flashes mean the machine detects no water.'],
        to: [[...YES, 'reseat', ['机器没检测到水箱里的水', 'the machine not detecting water in the tank']], [...NO, 'bare'], [...DUNNO, 'bare']] };
      n.reseat = { kind: 'do', part: 'tank', pic: 'seat', why: ['noflow.tank'], zh: ['取下水箱，重新装回，压到底，再按“单杯”键。', '装回前确认水箱里有水。'], en: ['Take the tank off, refit it, push it all the way down and press 1 CUP again.', 'Check there is water in it before you refit it.'],
        to: [[...WORKS, 'solved'], ['flash', '还是闪 6 下', 'Still 6 flashes', 'hand'], ['no', '不闪了，但不出水', 'No flashes, no water', 'bare']] };
    }
    if (o.warm) n.warm = { kind: 'do', part: 'boiler', pic: 'wait', why: ['noflow.heat'], zh: [`${o.warm[0]}，再${o.run[0]}。`, '不装手柄，下面放一个杯子。'], en: [`${o.warm[1]}, then ${o.run[1]}.`, 'Leave the portafilter off and put a cup underneath.'],
      to: [[...WORKS, 'solved'], [...STILL, 'bare']] };
    n.bare = { kind: 'ask', part: 'group', pic: 'flush', why: ['noflow.coffee'], zh: [`取下手柄，${o.run[0]}。冲煮头出水正常吗？`, '下面放一个杯子。水很烫，手不要靠近。'], en: [`Take the portafilter off and ${o.run[1]}. Does water flow normally from the group head?`, 'Put a cup underneath. The water is very hot, so keep your hands clear.'],
      to: [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '很少或没有', 'Little or none', part], [...DUNNO, part]] };
    n.coffee = { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.coffee'], zh: ['研磨调粗一点，少放粉，再做一杯。', '先用清洁工具上的针通开粉碗小孔。'], en: ['Grind a little coarser, use less coffee and make another cup.', 'First clear the basket holes with the pin on the cleaning tool.'],
      to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', last, null]] };
    if (o.hot) n.hot = { kind: 'ask', part: o.hot[0], pic: 'knob', why: ['noflow.split'], zh: o.hot[1], en: o.hot[2],
      to: [[...YES, o.wipe === 0 ? 'clean' : 'wipe', ['冲煮头这一侧的水路堵了', 'a blockage on the group head side']], [...NO, 'clean', ['水泵或共用的水路有问题', 'the pump or the shared water path']], [...DUNNO, 'clean']] };
    if (o.wipe !== 0) n.wipe = { kind: 'do', part: 'gasket', pic: 'groupwipe', why: ['noflow.screen'], zh: [`放凉后用湿布擦净冲煮头和分水网，再${o.run[0]}。`, '不要自己拆分水网。'], en: [`Let it cool, wipe the group head and shower screen with a damp cloth, then ${o.run[1]}.`, 'Do not take the shower screen out.'],
      to: [[...WORKS, 'solved'], [...STILL, last]] };
    if (o.screen && n.wipe) Object.assign(n.wipe, { list: 'screen', zh: [n.wipe.zh[0], '还是脏，下面有拆下来洗的步骤。'], en: [n.wipe.en[0], 'Still dirty? The steps for taking the screen out are below.'] });
    if (o.scale) n.clean = { kind: 'do', part: 'boiler', pic: 'descale', why: ['noflow.scale'], list: 'descale', zh: [`运行一次${o.scale[0]}。`, '下面有完整步骤。完全不出水时程序可能走不完，就选“还是不出水”。'], en: [`Run the ${o.scale[1]} once.`, 'The full steps are below. If no water moves at all, the cycle may not finish. Choose "Still nothing".'],
      to: [[...WORKS, 'solved'], [...STILL, 'hand']] };
    return { start: 'tank', seen: ['group', '不出水的位置', 'No water here'], nodes: n };
  }

  // No water, for manuals whose causes do not follow the list above: the checks are written out one by one.
  const dry = (start, nodes) => ({ start, seen: ['group', '不出水的位置', 'No water here'], nodes });
  const look = (part, pic, why, zh, en, to) => ({ kind: 'ask', part, pic, why, zh, en, to }), attempt = (part, pic, why, zh, en, next, list, still = STILL) => ({ kind: 'do', part, pic, why, list, zh, en, to: [[...WORKS, 'solved'], [...still, ...[].concat(next)]] });
  const SPLASH = ['不装手柄，下面放一个杯子。出来的水很烫。', 'Leave the portafilter off and put a cup underneath. The water is very hot.'];
  const bare = (none) => look('group', 'flush', ['noflow.grind'], ['取下手柄，按咖啡键。冲煮头出水正常吗？', '下面放一个杯子。水很烫，手不要靠近。'], ['Take the portafilter off and press the coffee button. Does water flow normally from the group head?', 'Put a cup underneath. The water is very hot, so keep your hands clear.'],
    [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细，或压得太紧', 'coffee ground too fine or pressed too hard']], ['no', '很少或没有', 'Little or none', none], [...DUNNO, none]]);

  // Weak or no steam. Each step is [part, drawing, links, [中文, 中文], [English, English], list], tried in the order given.
  // milk = what to change when the steam itself is strong. The first question is answered from memory, so nobody has to run steam for it.
  function steam(o) {
    const n = {}, ids = Object.keys(o.steps), after = id => ids[ids.indexOf(id) + 1] || 'hand', tip = ids.find(i => ['purge', 'tip'].includes(i));
    if (o.milk) {
      n.look = { kind: 'ask', part: 'wand', pic: 'steamlow', why: ['steam.milk'], zh: ['平时打奶时，蒸汽有力吗？', '凭记忆回答就行，不用为了回答再打一次蒸汽。'], en: ['When you froth milk, is the steam strong?', 'Answer from memory. You do not need to run steam again for this.'],
        to: [['strong', '有力，但奶泡打不好', 'Strong, but the milk will not foam', 'milk'], ['weak', '很弱或没有', 'Weak or none', ids[0]], [...DUNNO, ids[0]]] };
      n.milk = { kind: 'do', part: 'wand', pic: 'milk', why: ['steam.milk'], list: o.milk[2], zh: o.milk[0], en: o.milk[1], to: [['yes', '奶泡正常了', 'The milk foams now', 'solved'], ['no', '还是打不好', 'Still will not foam', tip]] };
    }
    for (const id of ids) {
      const [part, pic, why, zh, en, list] = o.steps[id];
      n[id] = id === 'tank'
        ? { kind: 'ask', part, pic, why, zh, en, to: [[...YES, after('fill')], [...NO, 'fill'], [...DUNNO, 'fill']] }
        : { kind: 'do', part, pic, why, list, zh, en, to: [[...STEAMS, 'solved'], [...WEAK, after(id)]] };
    }
    return { start: o.milk ? 'look' : ids[0], seen: ['wand', '蒸汽弱的位置', 'Weak steam here'], nodes: n };
  }
  const HOT = ['蒸汽和热水很烫，手和脸离开喷嘴。', 'Steam and hot water burn. Keep your hands and face away from the tip.'];
  const JUG = [['用冷牛奶，喷嘴放到奶面下 1–2 厘米再开蒸汽。', '奶转起来后，慢慢放低奶缸，让喷嘴靠近奶面。'], ['Use cold milk and put the tip 1–2 cm under the surface before you start the steam.', 'Once the milk spins, lower the jug slowly so the tip comes up to the surface.']];
  // Shared by the Breville machines whose manuals list the same causes. go = how to start steam.
  const seated = go => ({
    tank: ['tank', 'seat', ['steam.tank'], ['水箱里有水，而且压到底了吗？', LOCK[0]], ['Is there water in the tank, and is it pushed all the way down?', LOCK[1]]],
    fill: ['tank', 'tank', ['steam.tank'], [`把水箱加满，压到底，再${go[0]}。`, HOT[0]], [`Fill the tank, push it all the way down, then ${go[1]}.`, HOT[1]]]
  });
  const heat = (go, zh, en) => ['boiler', 'wait', ['steam.heat'], [`${zh}，再${go[0]}。`, '蒸汽棒对着接水盘。刚开始出一点水是正常的。'], [`${en}, then ${go[1]}.`, 'Point the wand into the drip tray. A little water at first is normal.']];
  const scale = (zh, en) => ['boiler', 'descale', ['steam.scale'], [`很久没除垢，就运行一次${zh}，再试蒸汽。`, '下面有完整步骤。最近刚做过，就选“还是弱或没有”。'], [`If descaling is overdue, run the ${en} once and try the steam again.`, 'The full steps are below. If you did it recently, choose "Still weak or none".'], 'descale'];
  const tip = (why, zh, en) => ['wand', 'nozzle', why, zh, en], purge = (zh, en) => ['wand', 'purge', ['steam.tip'], [zh, HOT[0]], [en, HOT[1]]];
  const cup = ['按“单杯”键', 'press 1 CUP'], cycle = ['除垢程序', 'descale cycle'], dial = ['把蒸汽旋钮转到蒸汽', 'turn the steam dial to steam'];
  const outlet = (part, zh, en) => [part, [`${zh}，热水口出热水吗？`, '热水口下面放一个杯子，小心烫伤。'], [`${en}. Does hot water come out of the hot water outlet?`, 'Put a cup under the outlet and mind the heat.']];
  const tank = ['tank', 'tank', ['steam.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".']];

  // model/problem: [manual, check]. A machine is listed only when its own manual gives the causes; the rest keep the fixed list of steps.
  const MACHINES = {
    'bes450/noflow': ['BES450', noflow({ run: cup, flash: 1, scale: ['清洁除垢程序', 'clean and descale cycle'], hot: ['wand', ['按“热水”键，蒸汽棒出热水吗？', '蒸汽棒对着接水盘或杯子，小心烫伤。'], ['Press HOT WATER. Does hot water come out of the steam wand?', 'Point the wand into the drip tray or a cup and mind the heat.']] })],
    'bes500/noflow': ['BES500', noflow({ run: cup, scale: cycle })],
    'bes870/noflow': ['BES870', noflow({ run: cup, scale: cycle, screen: 1, warm: ['等电源键的灯不再闪', 'Wait until the POWER light stops flashing'], hot: outlet('knob', '把蒸汽旋钮转到热水', 'Turn the steam dial to hot water') })],
    'bes878/noflow': ['BES878', noflow({ run: cup, scale: cycle, hot: outlet('knob', '把蒸汽旋钮转到热水', 'Turn the steam dial to hot water') })],
    'bes880/noflow': ['BES880', noflow({ run: ['点一下屏幕上的“Brew”', 'touch Brew on the screen'], scale: cycle, wipe: 0, hot: outlet('panel', '点屏幕上的“Hot Water”', 'Touch Hot Water on the screen') })],
    'bes920/noflow': ['BES920', noflow({ run: cup, seat: ['锁扣扣紧', 'latched in place'], warm: ['等电源键的灯不再闪', 'Wait until the POWER light stops flashing'] })],
    'e24/noflow': ['e24', dry('tank', {
      tank: look('tank', 'tank', ['noflow.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".'], [[...YES, 'bare'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.empty'], ['把水箱加满，再按咖啡键。', SPLASH[0]], ['Fill the tank, then press the coffee button.', SPLASH[1]], 'bare'),
      bare: bare('air'),
      coffee: { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.grind'], zh: ['研磨调粗一点，压轻一点，再做一杯。', '粉碗堵了，就等它放凉，取出来用开水泡 10 分钟，再冲净。'], en: ['Grind a little coarser, tamp more lightly and make another cup.', 'If the basket is blocked, let it cool, take it out, soak it for 10 minutes in water that has just boiled, then rinse.'], to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', 'screen', null]] },
      air: attempt('pump', 'knob', ['noflow.air'], ['关掉蒸汽，打开蒸汽旋钮，按咖啡键，让蒸汽棒流出约一杯水。', '下面放一个杯子，水很烫。然后关上旋钮，再按一次咖啡键停下，最后试冲煮头。'], ['Turn steam off, open the steam knob and press the coffee button until about a cup of water has come out of the wand.', 'Catch it in a cup, it is hot. Close the knob, switch the pump off with the same button, then try the group head.'], 'screen'),
      screen: attempt('gasket', 'brush', ['noflow.dirty'], ['关机、拔电并放凉，用刷子刷净分水网，再试一次。', '不要自己拆分水网。'], ['Switch off, unplug and let it cool. Brush the shower screen clean and try again.', 'Do not take the shower screen out.'], 'hand')
    })],
    'anna/noflow': ['anna', dry('gauge', {
      gauge: look('gauge', 'pressure', ['noflow.gauge'], ['不出咖啡时，压力表指在哪里？', '凭记忆回答就行。没留意就选“不确定”。'], ['When no coffee came out, where was the pressure gauge?', 'Answer from memory. If you did not notice, choose "Not sure".'],
        [['zero', '0 附近', 'Near 0', 'tank'], ['high', '超过 14 bar', 'Above 14 bar', 'coffee', ['咖啡粉太细、太多，或压得太紧', 'coffee too fine, too much of it, or pressed too hard']], [...DUNNO, 'tank']]),
      tank: look('tank', 'tank', ['noflow.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".'], [[...YES, 'mode'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.empty'], ['把水箱加满，再打开水泵开关。', SPLASH[0]], ['Fill the tank, then switch the pump on.', SPLASH[1]], 'mode'),
      mode: attempt('panel', 'knoboff', ['noflow.mode'], ['把拨杆放回咖啡位置，再打开水泵开关。', SPLASH[0]], ['Set the lever back to coffee, then switch the pump on.', SPLASH[1]], 'refill'),
      refill: attempt('boiler', 'tank', ['noflow.refill'], ['刚打过蒸汽，就给锅炉补水，再试一次。', '下面有完整步骤。最近没打过蒸汽，就选“还是不出水”。'], ['If you have just steamed milk, refill the boiler and try again.', 'The full steps are below. If you have not used steam lately, choose "Still nothing".'], 'hand', 'refill'),
      coffee: { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.grind'], zh: ['研磨调粗一点，少放粉，压轻一点，再做一杯。', '还是不出，可能是分水网脏了。手册要求交给维修点处理。'], en: ['Grind a little coarser, use less coffee, tamp more lightly and make another cup.', 'Still nothing? The shower screen may be dirty. The manual leaves that to a service centre.'], to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', 'hand', ['分水网脏了，需要维修点清理', 'a dirty shower screen, which a service centre should clean']]] }
    })],
    'go/noflow': ['go', dry('tank', {
      tank: look('tank', 'seat', ['noflow.tank'], ['水箱里有水，而且装到位了吗？', '水位低也算“不是”。'], ['Is there water in the tank, and is it fitted properly?', 'If the level is low, answer "No".'], [[...YES, 'boiler'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.tank'], ['把水箱加满并装到位，再按咖啡键。', SPLASH[0]], ['Fill the tank, fit it properly, then press the coffee button.', SPLASH[1]], 'boiler'),
      boiler: attempt('boiler', 'flush', ['noflow.boiler'], ['刚打过蒸汽，就给锅炉补水，再试一次。', '下面有完整步骤。最近没打过蒸汽，就选“还是不出水”。'], ['If you have just steamed milk, refill the boiler and try again.', 'The full steps are below. If you have not used steam lately, choose "Still nothing".'], 'bare', 'refill'),
      bare: bare('hand'),
      coffee: { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.grind'], zh: ['研磨调粗一点，每杯放约 7–9 克粉，压轻一点，再做一杯。', '水能正常流出，说明问题多半在咖啡粉。'], en: ['Grind a little coarser, use about 7–9 g of coffee per cup, tamp lightly and make another.', 'Water flowed without coffee, so the coffee is the likely reason.'], to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', 'hand', null]] }
    })],
    'bes450/steam': ['BES450', steam({ milk: JUG, steps: { ...seated(['按“蒸汽”键', 'press STEAM']), ready: heat(['按“蒸汽”键', 'press STEAM'], '等机器预热好', 'Let the machine heat up'),
      purge: purge('蒸汽棒对准接水盘，按住“蒸汽”键 3 秒冲一下，再试蒸汽。', 'Point the wand into the drip tray, hold STEAM for 3 seconds to flush it, then try the steam again.'),
      tip: tip(['steam.tip', 'steam.tool'], ['关机、拔电并放凉。用清洁工具拧下喷嘴，通开小孔。', '擦净后拧回去，插电，再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the tip with the cleaning tool and clear the holes.', 'Wipe it, screw it back on, plug in and try the steam.']), scale: scale('清洁除垢程序', 'clean and descale cycle') } })],
    'bes500/steam': ['BES500', steam({ milk: [['牛奶加到奶缸的 MIN 和 MAX 之间，再打一次。', '自动打奶时，蒸汽棒要完全放下。下面有更多检查。'], ['Fill the jug with milk between MIN and MAX and try again.', 'For automatic frothing the wand must be all the way down. More checks are below.'], 'milk'], steps: { ...seated(['按“蒸汽”键', 'press STEAM']), ready: heat(['按“蒸汽”键', 'press STEAM'], '等机器预热好', 'Let the machine heat up'),
      purge: purge('把蒸汽棒放到最低，按住“蒸汽”键 5 秒冲一下，再试蒸汽。', 'Lower the wand all the way, hold STEAM for 5 seconds to flush it, then try the steam again.'),
      tip: tip(['steam.tip', 'steam.tool'], ['关机、拔电并放凉。用清洁工具拧下喷嘴，通开小孔。', '擦净后拧回去，插电，再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the tip with the cleaning tool and clear the holes.', 'Wipe it, screw it back on, plug in and try the steam.']), scale: scale(...cycle) } })],
    'bes870/steam': ['BES870', steam({ milk: JUG, steps: { ...seated(dial), ready: heat(['试蒸汽', 'try the steam'], '把蒸汽旋钮完全转到蒸汽，等 STEAM/HOT WATER 灯不再闪', 'Turn the steam dial fully to steam, wait for the STEAM/HOT WATER light to stop flashing'),
      tip: tip(['steam.tip'], ['蒸汽旋钮转回待机，关机、拔电并放凉。用清洁工具上的针通开喷嘴小孔。', '通好后插电，再试蒸汽。'], ['Set the steam dial to standby, switch off, unplug and let it cool. Clear the tip holes with the pin on the cleaning tool.', 'Then plug in and try the steam.']),
      soak: ['wand', 'soak', ['steam.tip'], ['再次关机放凉，拧下喷嘴，用热水泡一会儿，再通一次。', '拧回去再试蒸汽。'], ['Switch off and let it cool again. Unscrew the tip, soak it in hot water and clear the holes once more.', 'Screw it back on and try the steam.']], scale: scale(...cycle) } })],
    'bes878/steam': ['BES878', steam({ milk: JUG, steps: { ...seated(dial), ready: heat(dial, '等机器预热好', 'Let the machine heat up'),
      tip: tip(['steam.tip'], ['关机、拔电并放凉，用清洁工具通开喷嘴小孔。', '通好后插电，再试蒸汽。'], ['Switch off, unplug and let it cool. Clear the hole in the tip with the cleaning tool.', 'Then plug in and try the steam.']),
      soak: ['wand', 'soak', ['steam.tip'], ['再次关机放凉，拧下喷嘴，用热水泡一会儿，再通一次。', '拧回去再试蒸汽。'], ['Switch off and let it cool again. Unscrew the tip, soak it in hot water and clear it once more.', 'Screw it back on and try the steam.']], scale: scale(...cycle) } })],
    'bes880/steam': ['BES880', steam({ milk: [['用冷牛奶，牛奶要没过蒸汽棒上的那一圈，再打一次。', '自动打奶时，蒸汽棒要完全放下。下面有更多检查。'], ['Use cold milk, enough to cover the ring on the wand, and try again.', 'For automatic frothing the wand must be all the way down. More checks are below.'], 'milk'], steps: { ...seated(['点“Milk”试蒸汽', 'touch Milk to try the steam']), ready: heat(['点“Milk”', 'touch Milk'], '等机器预热好', 'Let the machine heat up'),
      tip: ['wand', 'screen', ['steam.tip'], ['打开“设置”，选“蒸汽棒清洁”，照屏幕做完，再试蒸汽。', HOT[0]], ['Open Settings, choose steam wand cleaning, follow the screen, then try the steam again.', HOT[1]]], scale: scale(...cycle) } })],
    'bes920/steam': ['BES920', steam({ milk: JUG, steps: { ready: ['boiler', 'wait', ['steam.ready'], ['关上蒸汽拨杆，等机器预热好，再抬起拨杆。', '蒸汽棒对着接水盘。没热好就打开，机器会响。'], ['Close the steam lever, let the machine heat up, then lift the lever.', 'Point the wand into the drip tray. If you open it too early, the machine beeps.']],
      tip: tip(['steam.tip'], ['关上蒸汽拨杆，关机、拔电并放凉。用清洁工具上的针通开喷嘴小孔。', '通好后插电，再试蒸汽。'], ['Close the steam lever, switch off, unplug and let it cool. Clear the tip holes with the pin on the cleaning tool.', 'Then plug in and try the steam.']),
      soak: ['wand', 'soak', ['steam.tip'], ['再次关机放凉，用清洁工具拧下喷嘴，泡在热水里。', '拧回去再试蒸汽。'], ['Switch off and let it cool again. Unscrew the tip with the cleaning tool and soak it in hot water.', 'Screw it back on and try the steam.']] } })],
    'e24/steam': ['e24', steam({ milk: [['换冷牛奶，喷嘴放在奶面下一点点，不要插太深。', '喷嘴要一直碰到牛奶，不要只碰到奶泡。'], ['Use cold milk. Keep the tip shallow, only slightly below the surface.', 'The tip should stay in the milk, not only in the foam.']], steps: {
      ready: ['boiler', 'wait', ['steam.ready'], ['按下蒸汽键，等蒸汽温度灯亮，再慢慢打开蒸汽旋钮。', '每次连续打蒸汽不要超过 60 秒。'], ['Press the steam button, wait for the steam temperature light, then open the steam knob slowly.', 'Do not steam for more than 60 seconds at a time.']],
      refill: ['boiler', 'tank', ['steam.boiler'], ['关掉蒸汽，加满水箱，给锅炉补水，再试蒸汽。', '下面有完整步骤。小心热水和蒸汽。'], ['Turn steam off, fill the tank and refill the boiler, then try the steam again.', 'The full steps are below. Mind the hot water and steam.'], 'refill'],
      tip: tip(['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，用流动的水冲洗。', '装回去，插电，再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the nozzle and rinse it under running water.', 'Refit it, plug in and try the steam.']) } })],
    'silvia/steam': ['silvia', steam({ steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满，再试蒸汽。', HOT[0]], ['Fill the tank, then try the steam again.', HOT[1]]],
      ready: ['boiler', 'wait', ['steam.ready'], ['打开蒸汽开关，等橙色加热灯灭，再慢慢打开旋钮。', '蒸汽棒对着接水盘。刚开始出一点水是正常的。'], ['Switch steam on, wait for the orange heating light to go off, then open the knob slowly.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: ['wand', 'soak', ['steam.tip'], ['把蒸汽棒浸在奶渍清洁液里，用蒸汽加热，再泡至少 10 分钟。', '然后换清水，再用蒸汽加热冲一遍。不要用铝制容器。'], ['Stand the wand in milk cleaner, heat it with steam and leave it for at least 10 minutes.', 'Then do the same in fresh water. Do not use an aluminium container.']] } })],
    'anna/steam': ['anna', steam({ steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满，给锅炉补水，再试蒸汽。', '下面有补水步骤。小心热水和蒸汽。'], ['Fill the tank, refill the boiler, then try the steam again.', 'The refill steps are below. Mind the hot water and steam.'], 'refill'],
      ready: ['boiler', 'wait', ['steam.ready'], ['拨杆放到蒸汽，等就绪灯亮，再打开蒸汽旋钮。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Set the lever to steam, wait for the ready light, then open the steam knob.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: tip(['steam.tip'], ['关机、拔电并放凉，用细针通开喷嘴的小孔。', '通好后插电，再试蒸汽。'], ['Switch off, unplug and let it cool, then clear the hole in the tip with a needle.', 'Then plug in and try the steam.']) } })],
    'go/steam': ['go', steam({ steps: { refill: ['boiler', 'tank', ['steam.boiler'], ['关掉蒸汽，加满水箱，给锅炉补水，再试蒸汽。', '下面有完整步骤。小心热水和蒸汽。'], ['Turn steam off, fill the tank and refill the boiler, then try the steam again.', 'The full steps are below. Mind the hot water and steam.'], 'refill'],
      ready: ['boiler', 'wait', ['steam.ready'], ['打开蒸汽开关，等机器热好，再开蒸汽阀约 5 秒。', '隔约 10 秒，再重复两次，蒸汽会更足。下面放一个杯子。'], ['Switch steam on, let it heat up, then open the steam valve for about 5 seconds.', 'Do it twice more, about 10 seconds apart, for fuller steam. Put a cup underneath.']],
      tip: tip(['steam.tip'], ['关机、拔电，放凉至少 30 分钟，用细针通开喷嘴小孔。', '也可以把喷嘴拧下来通。装回去再试蒸汽。'], ['Switch off, unplug and let it cool for at least 30 minutes, then clear the tip holes with a needle.', 'You can also unscrew the tip to do this. Refit it and try the steam.']) } })],
    'appartamento/steam': ['rockettca', steam({ steps: { ready: ['boiler', 'pressure', ['steam.rest'], ['让机器歇一会儿，等锅炉压力表回到约 1 bar，再试蒸汽。', '先对着接水盘放 5 秒蒸汽。'], ['Let the machine rest until the boiler gauge is back to about 1 bar, then try the steam.', 'Start with 5 seconds of steam into the drip tray.']],
      tip: tip(['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，用回形针通开小孔。', '装回去，插电，等压力回来再试。'], ['Switch off, unplug and let it cool. Unscrew the tip and clear the holes with a paper clip.', 'Refit it, plug in and wait for the pressure to return before you try.']) } })]
  };
  const FLOWS = {}, add = list => { for (const [key, [manual, f]] of Object.entries(list)) FLOWS[key] = Object.assign(f, { manual }); };
  add(MACHINES);   // cars-flows.js adds the cars
  const flowOf = (model, id) => FLOWS[model + '/' + id] || null;
  // The links behind one check, and every source a whole guided check rests on.
  const whyOf = (f, id) => f.nodes[id].why.map(w => R.link4(w, f.manual));
  const sourcesOf = f => [...new Set(Object.keys(f.nodes).flatMap(id => whyOf(f, id).map(w => w.src)))];
  // Where the trail leads: a node name, 'solved' or 'hand'. A trail that no longer fits is cut at the first answer that does not.
  function walk(f, trail) {
    let at = f.start; const good = [];
    for (const [id, a] of trail || []) { const o = id === at && f.nodes[id] && f.nodes[id].to.find(o => o[0] === a); if (!o) break; good.push([id, a]); at = o[3]; }
    return { at, trail: good };
  }
  // What the person saw, what they tried, and what it may point to. L: 0 = 中文, 1 = English.
  function facts(f, trail, L) {
    const out = { seen: [], tried: [], maybe: null };
    for (const [id, a] of walk(f, trail).trail) {
      const n = f.nodes[id], o = n.to.find(o => o[0] === a);
      (n.kind === 'ask' ? out.seen : out.tried).push([(L ? n.en : n.zh)[0], o[1 + L]]);
      if (o.length > 4) out.maybe = o[4] && o[4][L];
    }
    return out;
  }
  const api = { FLOWS, add, flowOf, whyOf, sourcesOf, walk, facts };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasFlows = api;
})(typeof self !== 'undefined' ? self : this);
