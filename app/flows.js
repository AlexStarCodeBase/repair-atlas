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
  const bare = (none, run = ['按咖啡键', 'press the coffee button'], why = 'noflow.grind') => look('group', 'flush', [].concat(why), [`取下手柄，${run[0]}。冲煮头出水正常吗？`, '下面放一个杯子。水很烫，手不要靠近。'], [`Take the portafilter off and ${run[1]}. Does water flow normally from the group head?`, 'Put a cup underneath. The water is very hot, so keep your hands clear.'],
    [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细，或压得太紧', 'coffee ground too fine or pressed too hard']], ['no', '很少或没有', 'Little or none', none], [...DUNNO, none]]);

  // The same tests in the order most of these manuals give them. next = where to go if the coffee change does not help.
  const alarm = (part, why, zh, en, no) => look(part, 'lamps', why, zh, en, [[...YES, 'fill'], [...NO, no], [...DUNNO, 'fill']]);
  const coarser = (why, zh, en, next) => ({ kind: 'do', part: 'porta', pic: 'coarser', why: [why], zh, en, to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', next, null]] });
  const pin = next => attempt('porta', 'holes', ['noflow.basket'], ['等粉碗放凉，取出来冲净，用细针通开堵住的小孔，再做一杯。', '对着光看，每个小孔都透光才算通了。'], ['Let the basket cool, take it out, rinse it and clear blocked holes with a pin. Then make another cup.', 'Hold it up to the light. Light should show through every hole.'], next, undefined, ['no', '还是不出', 'Still nothing']);
  const unscale = next => attempt('boiler', 'descale', ['noflow.scale'], ['很久没除垢，就除垢一次，再试。', '下面有完整步骤。最近刚做过，或水完全流不动，就选“还是不出水”。'], ['If descaling is overdue, descale once and try again.', 'The full steps are below. If you did it recently, or no water moves at all, choose "Still nothing".'], next, 'descale');
  const lift = ['抬起拨杆', 'lift the lever'], backflush = (zh, en) => attempt('group', 'blind', ['noflow.oils'], [zh, '下面有完整步骤。水很烫，先把拨杆放到底，再慢慢取手柄。'], [en, 'The full steps are below. The water is very hot. Put the lever fully down before you ease the portafilter off.'], 'hand', 'clean');

  // Weak or no steam. Each step is [part, drawing, links, [中文, 中文], [English, English], list], tried in the order given.
  // milk = what to change when the steam itself is strong: 中文, English, list, link. The first question is answered from memory, so nobody has to run steam for it.
  function steam(o) {
    const n = {}, ids = Object.keys(o.steps), after = id => ids[ids.indexOf(id) + 1] || 'hand', tip = ids.find(i => ['purge', 'tip'].includes(i));
    if (o.milk) {
      n.look = { kind: 'ask', part: 'wand', pic: 'steamlow', why: [o.milk[3] || 'steam.milk'], zh: ['平时打奶时，蒸汽有力吗？', '凭记忆回答就行，不用为了回答再打一次蒸汽。'], en: ['When you froth milk, is the steam strong?', 'Answer from memory. You do not need to run steam again for this.'],
        to: [['strong', '有力，但奶泡打不好', 'Strong, but the milk will not foam', 'milk'], ['weak', '很弱或没有', 'Weak or none', ids[0]], [...DUNNO, ids[0]]] };
      n.milk = { kind: 'do', part: 'wand', pic: 'milk', why: [o.milk[3] || 'steam.milk'], list: o.milk[2], zh: o.milk[0], en: o.milk[1], to: [['yes', '奶泡正常了', 'The milk foams now', 'solved'], ['no', '还是打不好', 'Still will not foam', tip]] };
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
  const puffs = (start, nodes) => ({ start, seen: ['wand', '蒸汽弱的位置', 'Weak steam here'], nodes }), puff = (part, pic, why, zh, en, to, list) => ({ kind: 'do', part, pic, why, list, zh, en, to: [[...STEAMS, 'solved'], ...to] });
  const REPAIR = ['机器没有产生蒸汽压力，需要维修点检查', 'no steam pressure building up, which a service centre should check'];
  const unclog = (why, zh, en) => tip(why, [zh, '通好后装回去，插电，等机器热好再试蒸汽。'], [en, 'Then refit it, plug in, let it heat up and try the steam.']);
  // The Stilosa and the Dedica have the same kind of frother, and De'Longhi gives one list of checks for it.
  const OPEN = ['knob', 'knob', ['steam.open'], ['把蒸汽旋钮开到最大，再试一次。', HOT[0]], ['Turn the steam dial as far open as it goes and try again.', HOT[1]]];
  const COLD = (zh, en) => [[zh, '奶缸要够大，牛奶打发后会涨到两三倍。'], [en, 'Use a big enough jug. The milk grows to two or three times its volume.'], undefined, 'steam.cold'];
  const cup = ['按“单杯”键', 'press 1 CUP'], cycle = ['除垢程序', 'descale cycle'], dial = ['把蒸汽旋钮转到蒸汽', 'turn the steam dial to steam'];
  const outlet = (part, zh, en) => [part, [`${zh}，热水口出热水吗？`, '热水口下面放一个杯子，小心烫伤。'], [`${en}. Does hot water come out of the hot water outlet?`, 'Put a cup under the outlet and mind the heat.']];
  const tank = ['tank', 'tank', ['steam.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".']];

  // model/problem: [manual, check]. Two sources: the machine's manual first, then the maker's own help page. A machine is listed only when its own manual gives the causes; the rest keep the fixed list of steps.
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
      tip: tip(['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，用回形针通开小孔。', '装回去，插电，等压力回来再试。'], ['Switch off, unplug and let it cool. Unscrew the tip and clear the holes with a paper clip.', 'Refit it, plug in and wait for the pressure to return before you try.']) } })],
    'ec260/noflow': ['stilosaman', dry('tank', {
      tank: look('tank', 'tank', ['noflow.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".'], [[...YES, 'bare'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'seat', ['noflow.empty'], ['把水箱加满，向下压到底，等 READY 灯亮，再把旋钮转到冲煮。', SPLASH[0]], ['Fill the tank, press it all the way down, wait for the READY light, then turn the dial to brew.', SPLASH[1]], 'bare'),
      bare: bare('scale', ['等 READY 灯亮，把旋钮转到冲煮', 'wait for the READY light and turn the dial to brew'], 'noflow.coffee'),
      coffee: coarser('noflow.coffee', ['咖啡粉换粗一点，少放一点，压轻一点，再做一杯。', '受潮结块的粉不要用。'], ['Use slightly coarser coffee, a little less of it, press more lightly and make another cup.', 'Do not use coffee that is damp or lumpy.'], 'basket'),
      basket: pin('scale'), scale: unscale('hand')
    })],
    'ec9155/noflow': ['arte', dry('light', {
      light: alarm('panel', ['noflow.light'], ['缺水灯亮着吗？', '也看一眼水箱：没水或没放稳，就选“是”。'], ['Is the no-water light on?', 'Look at the tank too. If it is empty or loose, answer "Yes".'], 'circuit'),
      fill: attempt('tank', 'seat', ['noflow.tank'], ['取下水箱，加满，装回去，再轻轻往下压。然后冲煮一次。', '压下去，水箱底部的阀门才会打开。' + SPLASH[0]], ['Take the tank off, fill it, put it back and press it down lightly. Then run a coffee.', 'Pressing down opens the valve under the tank. ' + SPLASH[1]], 'circuit'),
      circuit: attempt('panel', 'lamps', ['noflow.circuit'], ['如果只有 OK 灯亮着，按一下 OK 灯下面的键，等机器补好水。', '其他灯也亮着，就选“还是不出水”。'], ['If OK is the only light on, press the button under it and let the machine fill itself.', 'If other lights are on too, choose "Still nothing".'], 'bare'),
      bare: bare('scale', ['冲煮一次', 'run a coffee'], 'noflow.coffee'),
      coffee: coarser('noflow.coffee', ['研磨调粗一档，少放一点粉，再做一杯。', '水能正常流出，说明问题多半在咖啡粉或粉碗。'], ['Grind one step coarser, use a little less coffee and make another cup.', 'Water flowed without coffee, so the coffee or the basket is the likely reason.'], 'basket'),
      basket: pin('scale'), scale: unscale('hand')
    })],
    'kes6403/noflow': ['kes6403', dry('light', {
      light: alarm('panel', ['noflow.light'], ['水箱灯一直在闪吗？', '也看一眼水箱：没水或没放稳，就选“是”。'], ['Does the water light keep blinking?', 'Look at the tank too. If it is empty or loose, answer "Yes".'], 'bare'),
      fill: attempt('tank', 'seat', ['noflow.light'], ['取下水箱，加满，重新装到位，再按 Start。', SPLASH[0]], ['Take the tank off, fill it, fit it properly and press Start.', SPLASH[1]], 'wand'),
      wand: attempt('wand', 'nozzle', ['noflow.wand'], ['关机、拔电并放凉。按释放键取下蒸汽棒，用细针通开小孔，冲净后装回，再试。', '蒸汽棒堵了，水箱灯也会一直闪。'], ['Switch off, unplug and let it cool. Press the release button, take the wand off, clear its hole with a pin, rinse, refit and try again.', 'The water light can blink because of the wand, not only the tank.'], 'bare'),
      bare: bare('scale', ['按 Start 冲煮', 'press Start to brew']),
      coffee: coarser('noflow.grind', ['研磨调粗一点，压轻一点，再做一杯。', '水能正常流出，说明问题多半在咖啡粉或粉碗。'], ['Grind a little coarser, tamp more lightly and make another cup.', 'Water flowed without coffee, so the coffee or the basket is the likely reason.'], 'basket'),
      basket: pin('scale'), scale: unscale('hand')
    })],
    'kes6551/noflow': ['kes6551', dry('light', {
      light: alarm('panel', ['noflow.light'], ['“没有水”灯亮着吗？', '也看一眼水箱：没水或没放稳，就选“是”。亮的是“没有水流”灯，就选“不是”。'], ['Is the "No water" light on?', 'Look at the tank too. If it is empty or loose, answer "Yes". If it is the "No water flowing" light, answer "No".'], 'bare'),
      fill: attempt('tank', 'seat', ['noflow.light'], ['取下水箱，加满，对准接口装到位，再冲煮一次。', SPLASH[0]], ['Take the tank off, fill it, line it up with the connector, push it home and run a coffee.', SPLASH[1]], 'bare'),
      bare: bare('prime', ['按冲煮键', 'press the brew button'], 'noflow.coffee'),
      prime: attempt('pump', 'pump', ['noflow.dry'], ['用随机附带的引水瓶给水泵灌水，再试一次。', '下面有完整步骤。找不到引水瓶，就选“还是不出水”。'], ['Prime the pump with the bottle that came with the machine, then try again.', 'The full steps are below. If you cannot find the bottle, choose "Still nothing".'], 'scale', 'airlock'),
      coffee: coarser('noflow.coffee', ['研磨调粗一点，少放一点粉，洗净粉碗，再做一杯。', '水能正常流出，说明问题多半在咖啡粉或粉碗。'], ['Grind a little coarser, use less coffee, wash the basket and make another cup.', 'Water flowed without coffee, so the coffee or the basket is the likely reason.'], 'scale'),
      scale: unscale('hand')
    })],
    'marax/noflow': ['maraxext', dry('light', {
      light: look('panel', 'lamps', ['noflow.light'], ['水箱灯一直稳定亮着吗？', '稳定亮着表示机器知道水箱里有水。'], ['Is the water tank light on and steady?', 'Steady means the machine can tell there is water in the tank.'], [[...YES, 'bare'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'seat', ['noflow.light'], ['取下水箱，加满，重新装到位，等水箱灯稳定亮起，再抬起拨杆。', SPLASH[0]], ['Take the tank out, fill it, fit it properly and wait for a steady tank light. Then lift the lever.', SPLASH[1]], 'bare'),
      bare: bare('clean', lift),
      coffee: coarser('noflow.grind', ['研磨调粗一点，少放一点粉，压轻一点，再做一杯。', '水能正常流出，说明问题多半在咖啡粉。'], ['Grind a little coarser, use less coffee, tamp more lightly and make another cup.', 'Water flowed without coffee, so the coffee is the likely reason.'], 'blind'),
      blind: look('gauge', 'pressure', ['noflow.blind'], ['手柄装上盲碗（没有孔的粉碗），抬起拨杆。水泵压力表能到 9 bar 吗？', '看完把拨杆放到底，再慢慢取下手柄。'], ['Fit the blind basket, the one without holes, and lift the lever. Does the pump gauge reach 9 bar?', 'Then put the lever fully down before you ease the portafilter off.'], [['yes', '能到 9 bar', 'Yes, 9 bar or more', 'clean', ['机器压力正常，更可能是咖啡粉或冲煮头脏了', 'normal machine pressure, so the coffee or a dirty group head is more likely']], ['no', '到不了', 'No, it stays lower', 'clean', ['盲碗测试压力不够，需要维修点检查', 'low pressure in the blind basket test, which a service centre should check']], [...DUNNO, 'clean']]),
      clean: backflush('反冲清洁一次冲煮头，再试。', 'Backflush the group head once, then try again.')
    })],
    'bianca/noflow': ['biancaext', dry('light', {
      light: alarm('panel', ['noflow.low'], ['屏幕上有缺水提示吗？', '也看一眼水箱：没水就选“是”。'], ['Does the display show the no-water warning?', 'Look at the tank too. If it is empty, answer "Yes".'], 'bare'),
      fill: attempt('tank', 'seat', ['noflow.low'], ['取下水箱，加满常温水，装回原位，再抬起拨杆。', SPLASH[0]], ['Take the tank out, fill it with water at room temperature, put it back and lift the lever.', SPLASH[1]], 'bare'),
      bare: bare('clean', ['把冲煮头上的木拨片推到最右，再抬起拨杆', 'push the paddle on the group fully to the right, then lift the lever'], ['noflow.paddle', 'noflow.grind']),
      coffee: coarser('noflow.grind', ['研磨调粗一点，少放一点粉，压轻一点，再做一杯。', '木拨片保持在最右。'], ['Grind a little coarser, use less coffee, tamp more lightly and make another cup.', 'Keep the paddle fully to the right.'], 'clean'),
      clean: backflush('反冲清洁一次冲煮头，再试。木拨片要在最右。', 'Backflush the group head once, with the paddle fully to the right, then try again.')
    })],
    'mini/noflow': ['mini', dry('light', {
      light: alarm('panel', ['noflow.low'], ['水箱的蓝灯在闪吗？', '闪表示没水，一直亮表示有水。'], ['Is the blue tank light flashing?', 'Flashing means the tank is empty. Steady means it has water.'], 'bare'),
      fill: attempt('tank', 'seat', ['noflow.low'], ['水箱加满过滤水，推回到位，等蓝灯不再闪，再打开冲煮拨杆。', '不要用气泡水或热水。' + SPLASH[0]], ['Fill the tank with filtered water and slide it fully back. Once the blue light stops flashing, open the brew lever.', 'Do not use sparkling or hot water. ' + SPLASH[1]], 'bare'),
      bare: bare('hand', ['打开冲煮拨杆', 'open the brew lever']),
      coffee: coarser('noflow.grind', ['研磨调粗一点，少放一点粉，压轻一点，再做一杯。', '水能正常流出，说明问题多半在咖啡粉。'], ['Grind a little coarser, use less coffee, tamp more lightly and make another cup.', 'Water flowed without coffee, so the coffee is the likely reason.'], 'hand')
    })],
    'ec260/steam': [['stilosaman', 'dlfroth'], steam({ milk: COLD('换刚从冰箱拿出来的低脂牛奶，再打一次。', 'Use low-fat milk straight from the fridge and try again.'), steps: {
      ready: ['boiler', 'wait', ['steam.ready'], ['把旋钮转到蒸汽，等 READY 灯亮，再打开蒸汽旋钮。', HOT[0]], ['Turn the main dial to steam, wait for the READY light, then open the steam dial.', HOT[1]]], open: OPEN,
      tip: unclog(['steam.dirty'], '关机、拔电并放凉。拧下奶泡器，再把喷嘴往下拉出来，用温水冲洗，用细针通开小孔。', 'Switch off, unplug and let it cool. Unscrew the frother, pull the nozzle down and off, rinse both in warm water and clear the holes with a pin.') } })],
    'ec685/steam': [['dedicags', 'dlfroth'], steam({ milk: COLD('换刚从冰箱拿出来的脱脂或低脂牛奶，再打一次。', 'Use skimmed or low-fat milk straight from the fridge and try again.'), steps: {
      ready: ['boiler', 'wait', ['steam.ready'], ['等咖啡键的灯不再闪，再把蒸汽旋钮转到蒸汽。', '刚开始出一点水是正常的，先放进空杯子里。'], ['Wait until the coffee buttons stop blinking, then turn the steam dial to steam.', 'A little water at first is normal. Let it run into an empty cup.']], open: OPEN,
      tip: unclog(['steam.dirty'], '关机、拔电并放凉。拧下奶泡器，再把喷嘴往下拉出来，用温水冲洗，用细针通开小孔。', 'Switch off, unplug and let it cool. Unscrew the frother, pull the nozzle down and off, rinse both in warm water and clear the holes with a needle.') } })],
    'ec9155/steam': [['arte', 'dlfroth'], steam({ steps: {
      ready: ['panel', 'lamps', ['steam.pick'], ['在面板上选蒸汽，看到蒸汽灯闪，再等几秒。', '灯闪表示正在出蒸汽。' + HOT[0]], ['Select steam on the panel, look for the flashing steam light and give it a few seconds.', 'Flashing means steam is on its way. ' + HOT[1]]],
      tip: tip(['steam.dirty'], ['关机、拔电并放凉。用湿布擦净蒸汽棒，用随机的清洁工具通开喷嘴小孔。', '通好后插电，等机器热好再试蒸汽。'], ['Switch off, unplug and let it cool. Wipe the wand with a damp cloth and clear the hole in the nozzle with the cleaning tool supplied.', 'Then plug in, let it heat up and try the steam.']) } })],
    'kes6403/steam': ['kes6403', steam({ milk: [['用冷牛奶，倒到奶缸壶嘴的下沿。喷嘴放在奶面下一点点。', '蒸汽完全停了，再把蒸汽棒拿出来。'], ['Use cold milk, up to the bottom of the spout on the jug. Hold the tip only slightly below the surface.', 'Wait until the steam has stopped before you lift the wand out.']], steps: {
      ready: ['boiler', 'wait', ['steam.heat'], ['把模式旋钮转到 Steam，等蒸汽灯从闪变成一直亮，再按 Start。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Turn the mode button to Steam, wait until the steam light stops flashing and stays on, then press Start.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: unclog(['steam.tip'], '关机、拔电并放凉。按释放键取下蒸汽棒，泡在清洁液里，用细针通开小孔，再冲净。', 'Switch off, unplug and let it cool. Press the release button, take the wand off, soak it in cleaning solution, clear the hole with a pin and rinse.'), scale: scale('除垢程序', 'descale cycle') } })],
    'kes6551/steam': ['kes6551', steam({ milk: COLD('换刚从冰箱拿出来的牛奶（约 4°C），倒进随机的钢奶缸，再打一次。', 'Use milk straight from the fridge, about 4°C (39°F), in the steel jug supplied, and try again.'), steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满并装到位，再试蒸汽。', HOT[0]], ['Fill the tank, fit it properly and try the steam again.', HOT[1]]],
      ready: ['boiler', 'wait', ['steam.ready'], ['选蒸汽模式，等加热灯从闪变成一直亮，再开蒸汽。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Choose steam, wait until the heating light stops flashing and stays on, then start the steam.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: tip(['steam.tip'], ['关机、拔电并放凉，用细针通开喷嘴的小孔。', '通好后插电，等机器热好再试蒸汽。'], ['Switch off, unplug and let it cool, then clear the hole in the tip with a pin.', 'Then plug in, let it heat up and try the steam.']), scale: scale('除垢程序', 'descale cycle') } })],
    'marax/steam': ['maraxext', puffs('gauge', {
      gauge: look('gauge', 'pressure', ['steam.gauge'], ['蒸汽压力表有压力吗？', '热好后一般在 0.9 bar 以上。指在 0 附近就选“不是”。'], ['Does the steam gauge show pressure?', 'Once hot it is usually above 0.9 bar. If it sits near 0, answer "No".'], [[...YES, 'tip', ['喷嘴堵了', 'a blocked tip']], [...NO, 'restart'], [...DUNNO, 'restart']]),
      restart: puff('power', 'wait', ['steam.gauge'], ['确认水箱有水，关机再开机，等 10 分钟，再试蒸汽。', '等的时候留意蒸汽压力表有没有升上来。'], ['Check there is water in the tank, switch off and on again, wait 10 minutes and try the steam.', 'While you wait, watch whether the steam gauge climbs.'], [['up', '有压力，但蒸汽还是弱', 'Pressure, but weak steam', 'tip', ['喷嘴堵了', 'a blocked tip']], ['no', '10 分钟后还是没压力', 'No pressure after 10 minutes', 'hand', REPAIR]]),
      tip: puff('wand', 'nozzle', ['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，通开每个小孔，冲净。', '装回去，插电，等压力回来再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the tip, clear every hole and rinse it.', 'Refit it, plug in, wait for the pressure to return and try the steam.'], [[...WEAK, 'hand']])
    })],
    'bianca/steam': ['biancaext', steam({ steps: {
      ready: ['boiler', 'pressure', ['steam.warm'], ['开机后等约 25 分钟，屏幕显示“Ok”、压力表约 1–1.2 bar，再打开蒸汽旋钮。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Give it about 25 minutes from switching on. When the display says "Ok" and the gauge reads about 1–1.2 bar, open the steam knob.', 'Point the wand into the drip tray. A little water at first is normal.']],
      off: ['panel', 'screen', ['steam.off'], ['在屏幕设置里找到蒸汽锅炉，确认是“ON”，等它热好再试。', '为了省电，它可能被关掉了。'], ['Find the steam boiler in the display settings, check that it is ON, let it heat up and try again.', 'It may have been switched off to save energy.']],
      tip: unclog(['steam.tip'], '关机、拔电并放凉，用细针通开蒸汽棒末端的小孔。', 'Switch off, unplug and let it cool, then clear the hole in the tip with a needle.') } })],
    'mini/steam': ['mini', puffs('gauge', {
      gauge: look('gauge', 'pressure', ['steam.press'], ['左边的压力表在 1.3–2 bar 之间吗？', '明显低于 1.3 bar 就选“不是”。'], ['Is the left gauge between 1.3 and 2 bar?', 'If it is clearly below 1.3 bar, answer "No".'], [[...YES, 'tip', ['喷嘴堵了', 'a blocked tip']], [...NO, 'ready'], [...DUNNO, 'ready']]),
      ready: puff('boiler', 'wait', ['steam.lamp'], ['等红灯一直亮、不再闪，左边的压力表也升上来，再试蒸汽。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Wait until the red light is steady and the left gauge has climbed, then try the steam.', 'Point the wand into the drip tray. A little water at first is normal.'], [['up', '有压力，但蒸汽还是弱', 'Pressure, but weak steam', 'tip', ['喷嘴堵了', 'a blocked tip']], ['no', '压力一直升不上来', 'The pressure never climbs', 'hand', REPAIR]]),
      tip: puff('wand', 'soak', ['steam.tip'], ['关上蒸汽，把喷嘴泡在一杯热水里，等奶渍变软。', '用湿布擦净，对着接水盘短放一下蒸汽，再试。小心烫伤。'], ['Close the steam and stand the tip in a cup of hot water until the dried milk softens.', 'Wipe it with a damp cloth, give a short burst into the drip tray and try again. Mind the heat.'], [[...WEAK, 'hand']])
    })]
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
