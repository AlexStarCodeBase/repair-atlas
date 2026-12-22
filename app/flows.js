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

  // Leaks. rim = the checks for a leak around the portafilter, in the manual's order; it is used on its own and as one branch of `leak`.
  // An answer may also lead to 'stop' (the wet plug warning) or to 'goto:id' (another answer).
  const DRY = ['yes', '不漏了', 'No more leak'], LEAKS = ['no', '还是漏', 'Still leaking'], AGED = ['密封圈老化，要换新的', 'a worn gasket that needs replacing'];
  const mend = (part, pic, why, zh, en, next, list) => ({ kind: 'do', part, pic, why: [].concat(why), list, zh, en, to: [[...DRY, 'solved'], [...LEAKS, next]] });
  const EASE = ['水很烫。等水完全停了，再慢慢取下手柄。', 'The water is very hot. Wait until it has stopped, then ease the portafilter off.'];
  const RIM = {
    seat: ['porta', 'lock', 'leak.seat', ['取下手柄，重新装上，向右拧到拧不动为止，再做一杯。', EASE[0]], ['Take the portafilter off, refit it, turn it right until it will not go further and make another cup.', EASE[1]]],
    rim: ['porta', 'rimwipe', 'leak.rim', ['擦掉粉碗边上的咖啡粉，再装上手柄做一杯。', '每次压完粉，都用手指把边上抹干净。'], ['Wipe the coffee off the rim of the basket, refit the portafilter and make another cup.', 'Run a finger around the rim every time after tamping.']],
    dose: ['porta', 'dose', 'leak.dose', ['少放一点咖啡粉，再做一杯。', '压好以后，粉要比粉碗的边低一些。'], ['Use a little less coffee and make another cup.', 'Once tamped, the coffee should sit below the rim of the basket.']],
    fine: ['porta', 'coarser', 'leak.fine', ['把咖啡粉磨粗一点，再做一杯。', '每次只调一格，再看还漏不漏。'], ['Grind the coffee a little coarser and make another cup.', 'Change one notch at a time and check again.']],
    damp: ['porta', 'cloth', 'leak.damp', ['把粉碗和手柄两边的卡脚擦干，再装粉做一杯。', '湿的时候会打滑，手柄容易松。'], ['Dry the basket and the two lugs on the portafilter, then add coffee and make another cup.', 'When they are wet they slip, and the portafilter works loose.']],
    dirty: ['gasket', 'brush', 'leak.dirty', ['关机、拔电并放凉。用刷子刷净冲煮头里的密封圈，再用湿布擦一遍。', '密封圈是手柄顶住的那一圈橡胶。擦好后插电再试。'], ['Switch off, unplug and let it cool. Brush the gasket inside the group head clean, then wipe it with a damp cloth.', 'The gasket is the rubber ring the portafilter presses against. Then plug in and try again.']],
    // For manuals that say how to do it right but not that it leaks otherwise: the leak itself rests on general sources.
    padlock: ['porta', 'lock', 'leak.fit', ['取下手柄，重新装上，拧到把手对准冲煮头上的锁形图标，再做一杯。', EASE[0]], ['Take the portafilter off, refit it, turn it until the handle lines up with the padlock symbol on the group head and make another cup.', EASE[1]]],
    front: ['porta', 'lock', 'leak.fit', ['取下手柄，重新装上，从左往右拧紧，让把手正对着你，再做一杯。', EASE[0]], ['Take the portafilter off, refit it, turn it firmly from left to right until the handle points straight at you and make another cup.', EASE[1]]],
    wipe: ['porta', 'rimwipe', 'leak.wipe', ['擦掉粉碗边上的咖啡粉，再装上手柄做一杯。', '每次压完粉，都用手指把边上抹干净。'], ['Wipe the coffee off the rim of the basket, refit the portafilter and make another cup.', 'Run a finger around the rim every time after tamping.']],
    brush: ['gasket', 'brush', ['leak.brush', 'leak.anydirty'], ['关机、拔电并放凉。用刷子刷净冲煮头里的密封圈，再用湿布擦一遍。', '密封圈是手柄顶住的那一圈橡胶。只刷密封圈，中间的分水网用布擦。'], ['Switch off, unplug and let it cool. Brush the gasket inside the group head clean, then wipe it with a damp cloth.', 'The gasket is the rubber ring the portafilter presses against. Brush only the gasket and wipe the screen in the middle with the cloth.']]
  };
  // own = the entry with the steps, when the manual shows owners how to change the gasket; without it a worn one goes to a service centre.
  function rims(ids, own) {
    const n = {}; ids.filter(id => RIM[id]).forEach((id, i) => { n[id] = mend(...RIM[id], ids[i + 1] || 'worn'); });
    n.worn = { kind: 'ask', part: 'gasket', pic: 'worn', why: ['leak.worn'], zh: ['关机、拔电并放凉。冲煮头里的密封圈发硬、发亮或有裂纹吗？', '好的橡胶圈是软的。手柄要比以前拧得更靠右才不漏，也算“是”。'], en: ['Switch off, unplug and let it cool. Is the gasket in the group head hard, shiny or cracked?', 'A good rubber ring is soft. If the handle has to go further right than before to stop the leak, answer "Yes".'],
      to: [[...YES, own ? 'renew' : 'hand', AGED], [...NO, 'hand'], [...DUNNO, 'hand']] };
    if (own) n.renew = mend('gasket', 'gasket', 'leak.worn', ['换一个新的密封圈，再做一杯。', '下面有完整步骤。要买这个型号专用的，没把握就请维修点换。'], ['Fit a new gasket, then make another cup.', 'The full steps are below. Buy the one made for this model, or ask a service centre if you are unsure.'], 'hand', own);
    return n;
  }
  const rim = (ids, own) => ({ start: ids[0], seen: ['gasket', '漏水的位置', 'Leaking here'], nodes: rims(ids, own) });
  // Water under or around the machine: first whether it has reached the electricity, then where it comes from.
  // base = the checks for water underneath, in the manual's order; wand = this manual also names flushing the wand.
  const TRAY = ['把接水盘倒空，推到底，擦干台面，再用一次。', 'Empty the drip tray, push it fully in, dry the counter and use the machine again.'];
  const BASE = {
    tank: ['tank', 'seat', 'leak.tank', ['取下水箱，擦干外面，重新装上并压到底。擦干台面，再用一次。', '压到底后，水箱和机身之间没有缝。'], ['Take the tank off, dry the outside, refit it and push it all the way down. Dry the counter and use the machine again.', 'When it is fully in, there is no gap between the tank and the machine.']],
    own: ['tray', 'tray', 'leak.own', [TRAY[0], '接水盘上的满水提示浮起来，就该倒了。用完后等机器排完水，再拿出接水盘。'], [TRAY[1], 'When the tray full sign floats up, it is time to empty it. Let the machine finish draining before you pull the tray out.']],
    full: ['tray', 'tray', 'leak.full', [TRAY[0], '做咖啡和冲洗的水都流到这里，每天至少倒一次。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Empty it at least once a day.']],
    hook: ['tray', 'tray', 'leak.tray', [TRAY[0], '平着推到头，听到磁铁“咔”一声才算装好。只是搁在上面会漏。'], [TRAY[1], 'Slide it in level until the magnet clicks. If it is only resting there, water gets out.']],
    anytank: ['tank', 'tankleak', 'leak.anytank', ['取下水箱，擦干外面，看有没有裂缝，再装回到位。擦干台面，再用一次。', '有裂缝就不要再用，换一个新水箱。'], ['Take the tank off, dry the outside, look for cracks and fit it back properly. Dry the counter and use the machine again.', 'If it is cracked, stop using it and get a new tank.']],
    valve: ['tank', 'tankwipe', 'leak.valve', ['取下水箱，洗净水箱和底部的阀门，擦干后装回，压到底。再用一次。', '水箱有裂缝就要换新的。'], ['Take the tank off, wash it and the valve underneath, dry it, refit it and press it down. Then use the machine again.', 'If the tank is cracked, it needs replacing.']],
    anytray: ['tray', 'tray', 'leak.anytray', [TRAY[0], '冲煮和冲洗的水都会流到这里。盘里有水是正常的，流到外面才是漏。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Water in the tray is normal; water outside it is a leak.']],
    often: ['tray', 'tray', ['leak.often', 'leak.anytray'], [TRAY[0], '冲煮和冲洗的水都会流到这里。盘里有水是正常的，流到外面才是漏。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Water in the tray is normal; water outside it is a leak.']],
    over: ['tray', 'tray', 'leak.over', [TRAY[0], '盘里有水是正常的，满了才会流到外面。'], [TRAY[1], 'Water in the tray is normal. It only gets out when the tray is full.']],
    hoses: ['tank', 'tank', ['noflow.hoses', 'leak.hoses'], ['打开水箱盖，把两根水管都放回水箱里。擦干台面，再用一次。', '其中一根会把多余的水送回水箱，掉在外面就会漏。'], ['Open the tank lid and put both hoses back inside the tank. Dry the counter and use the machine again.', 'One of them carries spare water back to the tank, so it leaks if it hangs outside.']]
  };
  // plug = the link for the first question, when the manual itself says nothing about the cord.
  function leak(base, ids, own, wand, plug = 'leak.power') {
    const n = {
      wet: { kind: 'ask', part: 'power', pic: 'wetplug', why: [plug], zh: ['插头、插座或电源线沾到水了吗？', '只看，不要用手摸。'], en: ['Has water reached the plug, the outlet or the power cord?', 'Only look. Do not touch.'], to: [['yes', '沾到了', 'Yes, it is wet', 'stop'], ['no', '没有，都是干的', 'No, all dry', 'where'], ['unsure', '看不清', 'Cannot tell', 'stop']] },
      // shots = a drawing for each answer, shown on its button in place of the one above the question.
      where: { kind: 'ask', part: 'shell', pic: 'dryoff', why: ['leak.inside'], shots: { rim: 'atrim', wand: 'atwand', base: 'atbase', unsure: 'look' }, zh: ['先关机、拔电，擦干机器和台面。水是从哪里漏出来的？', '点最像的一张图。凭记忆回答就行。'], en: ['Switch off, unplug, and dry the machine and the counter. Where did the water come from?', 'Pick the closest picture. Answering from memory is fine.'],
        to: [['rim', '做咖啡时，从手柄边上', 'Around the handle, while brewing', ids[0]], ['wand', '从蒸汽棒', 'From the steam wand', wand ? 'purge' : 'goto:wanddrip'], ['base', '机器下面或水箱旁边', 'Under the machine or by the tank', base[0]], ['unsure', '不确定', 'Not sure', base[0]]] }
    };
    if (wand) n.purge = { kind: 'do', part: 'wand', pic: 'purge', why: ['leak.purge'], zh: ['先把蒸汽棒对准接水盘，再冲洗它。', '冲洗时喷出水是正常的，对准就不会弄湿台面。小心烫伤。'], en: ['Point the wand into the drip tray before you flush it.', 'Water coming out as you flush is normal, and this keeps it off the counter. Mind the heat.'], to: [[...DRY, 'solved'], ['no', '没用的时候也在滴', 'It drips when not in use', 'goto:wanddrip']] };
    base.forEach((id, i) => { n[id] = mend(...BASE[id], base[i + 1] || 'paper'); });
    n.paper = { kind: 'ask', part: 'tank', pic: 'tankleak', why: ['leak.inside'], zh: ['关机、拔电。水箱装上水，单独放在干纸巾上等 10 分钟。纸湿了吗？', '纸是干的，就是机器里面在漏：不要再插电，也不要自己拆开。'], en: ['Switch off and unplug. Stand the filled tank on a dry paper towel for 10 minutes. Is the paper wet?', 'If it stays dry, the leak is inside the machine. Do not plug it in again or open it up.'],
      to: [['yes', '湿了', 'Yes, wet', 'hand', ['水箱本身在漏', 'the tank itself leaking']], ['no', '是干的', 'No, dry', 'hand', ['机器里面漏水。不要再插电', 'a leak inside the machine. Do not plug it in again']], [...DUNNO, 'hand', ['还没找到漏水的位置。查清前不要再插电', 'the source has not been found. Do not plug it in until it is']]] };
    return { start: 'wet', seen: ['shell', '有水的位置', 'Water here'], nodes: Object.assign(n, rims(ids, own)) };
  }
  const THREE = ['seat', 'rim', 'dose'], DRYCORD = 'leak.anypower';

  // model/problem: [manual, check]. The machine's manual comes first, then the maker's own help page. Where neither covers a step, a general
  // source may be used (links with `general`), and the page then says that the step is not from this model's manual. Never another model's figures.
  const MACHINES = {
    'bes450/gasketleak': ['BES450', rim(THREE)], 'bes450/under': ['BES450', leak(['tank', 'full'], THREE, null, 1)],
    'bes500/gasketleak': ['BES500', rim(THREE)], 'bes500/under': ['BES500', leak(['own', 'tank'], THREE)],
    'bes870/gasketleak': ['BES870', rim(THREE, 'seal')], 'bes870/under': ['BES870', leak(['own', 'tank'], THREE, 'seal')],
    'bes878/gasketleak': ['BES878', rim(THREE)], 'bes878/under': ['BES878', leak(['tank', 'full'], THREE)],
    'bes880/gasketleak': ['BES880', rim(THREE, 'seal')], 'bes880/under': ['BES880', leak(['own', 'tank'], THREE, 'seal')],
    'bes920/gasketleak': ['BES920', rim(['seat', 'rim', 'damp', 'dose'])], 'bes920/under': ['BES920', leak(['often', 'anytank'], ['seat', 'rim', 'damp', 'dose'])],
    'e24/gasketleak': ['e24', rim(['seat', 'dirty', 'rim'])], 'e24/under': ['e24', leak(['anytray', 'anytank'], ['seat', 'dirty', 'rim'])],
    'silvia/gasketleak': ['silvia', rim(['wipe', 'brush'])], 'silvia/under': [['silvia', 'silviafoot'], leak(['over', 'hoses', 'anytank'], ['wipe', 'brush'])],
    'anna/gasketleak': ['anna', rim(['seat', 'dose', 'rim', 'dirty'])], 'anna/under': ['anna', leak(['anytray', 'anytank'], ['seat', 'dose', 'rim', 'dirty'])],
    'marax/gasketleak': ['maraxext', rim(['padlock', 'brush'])], 'marax/under': ['maraxext', leak(['often', 'anytank'], ['padlock', 'brush'], null, 0, DRYCORD)],
    'bianca/gasketleak': ['biancaext', rim(['padlock', 'wipe', 'brush'])], 'bianca/under': ['biancaext', leak(['anytray', 'anytank'], ['padlock', 'wipe', 'brush'])],
    'mini/gasketleak': ['mini', rim(['rim', 'seat', 'dirty'], 'gasketleak')], 'mini/under': ['mini', leak(['anytray', 'anytank'], ['rim', 'seat', 'dirty'], 'gasketleak')],
    'go/gasketleak': [['go', 'profcare'], rim(['seat'])], 'go/under': [['go', 'profcare'], leak(['often', 'anytank'], ['seat'], null, 0, DRYCORD)],
    'appartamento/gasketleak': ['rockettca', rim(['front'])], 'appartamento/under': ['rockettca', leak(['hook'], ['front'])],
    'ec260/gasketleak': [['stilosaman', 'dlstileak'], rim(THREE)], 'ec260/under': [['stilosaman', 'dlstileak'], leak(['valve', 'anytray'], THREE)],
    'ec685/gasketleak': [['ec685man', 'dldedleak'], rim(['seat', 'dose'])], 'ec685/under': [['ec685man', 'dldedleak'], leak(['over', 'anytank'], ['seat', 'dose'], null, 0, DRYCORD)],
    'ec9155/gasketleak': [['arte', 'dlarteleak'], rim(['seat'])], 'ec9155/under': [['arte', 'dlarteleak'], leak(['often', 'anytank'], ['seat'], null, 0, DRYCORD)],
    'kes6403/gasketleak': ['kes6403', rim(THREE)], 'kes6403/under': ['kes6403', leak(['often', 'anytank'], THREE)],
    'kes6551/gasketleak': ['kes6551', rim(['fine', 'dose', 'seat'])], 'kes6551/under': ['kes6551', leak(['own', 'tank'], ['fine', 'dose', 'seat'])],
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
    'ec685/noflow': ['ec685man', dry('tank', {
      tank: look('tank', 'seat', ['noflow.tank'], ['水箱里有水，而且向下压到底了吗？', '往下压，水箱底部的阀门才会打开。'], ['Is there water in the tank, and is it pressed all the way down?', 'Pressing down opens the valves under the tank.'], [[...YES, 'keys'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'seat', ['noflow.tank'], ['把水箱加满，不要超过 MAX，装回去向下压到底，再按“单杯”键。', SPLASH[0]], ['Fill the tank, no higher than MAX, refit it, press it all the way down and press the 1-cup button.', SPLASH[1]], 'keys'),
      keys: attempt('panel', 'lamps', ['noflow.keys'], ['等咖啡键的灯不再闪、一直亮着，再按“单杯”键。', '所有灯一起闪，就马上拔电，选“还是不出水”，联系 De\'Longhi 客服。'], ['Wait until the coffee button lights stop blinking and stay on, then press the 1-cup button.', 'If all the lights blink together, unplug at once, choose "Still nothing" and contact De\'Longhi support.'], 'bare'),
      bare: bare('scale', ['按“单杯”键', 'press the 1-cup button'], 'noflow.coffee'),
      coffee: coarser('noflow.coffee', ['咖啡粉换粗一点，少放一点，压轻一点，再做一杯。', '受潮结块的粉不要用。'], ['Use slightly coarser coffee, a little less of it, press more lightly and make another cup.', 'Do not use coffee that is damp or lumpy.'], 'basket'),
      basket: pin('outlet'),
      outlet: attempt('group', 'flush', ['noflow.outlet'], ['不放咖啡粉，按几次咖啡键，放掉约半升水，再做一杯。', '下面放一个大杯子。水很烫。'], ['Without any coffee in it, press the coffee button a few times to run through about half a litre of water. Then make another cup.', 'Put a large cup underneath. The water is very hot.'], 'scale'),
      scale: unscale('hand')
    })],
    'silvia/noflow': ['silvia', dry('tank', {
      tank: look('tank', 'tank', ['noflow.empty', 'noflow.hoses'], ['水箱里有水，而且两根水管都插在水里吗？', '掀开顶上的水箱盖就能看到。'], ['Is there water in the tank, and are both hoses in it?', 'Lift the lid on top of the machine to see.'], [[...YES, 'bare'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.empty', 'noflow.hoses'], ['把水箱加满，两根水管都放进去，再按咖啡键。', SPLASH[0]], ['Fill the tank, put both hoses in it, then press the coffee switch.', SPLASH[1]], 'bare'),
      bare: bare('prime', ['按咖啡键', 'press the coffee switch'], 'noflow.fine'),
      coffee: coarser('noflow.fine', ['研磨调粗一点，再做一杯。', '水能正常流出，说明问题多半在咖啡粉或粉碗。'], ['Grind a little coarser and make another cup.', 'Water flowed without coffee, so the coffee or the basket is the likely reason.'], 'clean'),
      prime: attempt('pump', 'knob', ['noflow.prime', 'noflow.airlock'], ['蒸汽棒下面放一个杯子，慢慢打开旋钮，只开咖啡键。蒸汽棒出水后关上旋钮，再看冲煮头。', '可能先喷出蒸汽和热水，手和脸离远一点。几秒后还没有水，就先关掉咖啡键。'], ['Put a cup under the wand, open the knob slowly and switch on only the coffee switch. Once water runs from the wand, close the knob and look at the group head.', 'Steam and hot water may spit out first, so keep clear. If no water comes within a few seconds, switch the coffee switch off.'], 'clean'),
      clean: attempt('group', 'blind', ['noflow.dirt'], ['洗净粉碗，再用盲碗（没有孔的粉碗）反冲清洁一次冲煮头，然后再试。', '下面有完整步骤。水很烫。手册要求不要用刷子刷中间的分水网。'], ['Wash the basket, backflush the group head once with the blind basket, the one without holes, then try again.', 'The full steps are below. The water is very hot. The manual says not to brush the shower screen in the middle.'], 'hand', 'clean')
    })],
    'appartamento/noflow': ['rockettca', dry('light', {
      light: alarm('panel', ['noflow.low'], ['正面的灯在快速闪吗？', 'TCA 款会闪洋红色。也看一眼水箱：没水或没放稳，就选“是”。'], ['Is the light on the front flashing quickly?', 'On the TCA version it flashes magenta. Look at the tank too. If it is empty or loose, answer "Yes".'], 'lever'),
      fill: attempt('tank', 'seat', ['noflow.low', 'noflow.seat'], ['把水箱加满，用力压到底，再抬起拨杆。', '不要用蒸馏水。' + SPLASH[0]], ['Fill the tank, press it firmly all the way down, then lift the lever.', 'Do not use distilled water. ' + SPLASH[1]], 'lever'),
      lever: attempt('group', 'flush', ['noflow.lever'], ['把拨杆放到底，再完全抬起来。', SPLASH[0]], ['Lower the lever fully, then lift it all the way up.', SPLASH[1]], 'bare'),
      bare: bare('clean', lift, ['noflow.fine', 'noflow.full']),
      coffee: coarser('noflow.fine', ['研磨调粗一点，少放一点粉，再做一杯。', '水能正常流出，说明问题多半在咖啡粉。'], ['Grind a little coarser, use less coffee and make another cup.', 'Water flowed without coffee, so the coffee is the likely reason.'], 'clean'),
      clean: attempt('group', 'blind', ['noflow.foil'], ['反冲清洁一次冲煮头，再试。', '下面有完整步骤。水很烫，先把拨杆放到底，再慢慢取手柄。'], ['Backflush the group head once, then try again.', 'The full steps are below. The water is very hot. Put the lever fully down before you ease the portafilter off.'], 'hand', 'clean')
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
    'ec685/steam': [['ec685man', 'dlfroth'], steam({ milk: COLD('换刚从冰箱拿出来的脱脂或低脂牛奶，再打一次。', 'Use skimmed or low-fat milk straight from the fridge and try again.'), steps: {
      setting: ['wand', 'knob', ['steam.setting'], ['把奶泡器上的小旋钮转到 CAPPUCCINO，再试。', '停在 HOT MILK 只会加热，不会起泡。没有这个小旋钮，就选“还是弱或没有”。'], ['Turn the small dial on the frother to CAPPUCCINO and try again.', 'On HOT MILK it only heats the milk. If yours has no such dial, choose "Still weak or none".']],
      ready: ['boiler', 'wait', ['steam.ready'], ['按蒸汽键，等它的灯不再闪、一直亮着，再转开蒸汽旋钮。', '刚开始出一点水是正常的，先放进空杯子里。'], ['Press the steam button, wait until its light stops blinking and stays on, then open the steam dial.', 'A little water at first is normal. Let it run into an empty cup.']], open: OPEN,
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
  // Where the trail leads: a node name, 'solved', 'hand', 'stop' or 'goto:id'. A trail that no longer fits is cut at the first answer that does not.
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
