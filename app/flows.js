// Guided checks: one question at a time, instead of a fixed list of steps. app.js draws them; this file only holds the
// questions and works out where the answers lead. Answers are kept as a trail of [node, answer], so going back or
// changing an answer drops everything that depended on it.
(function (root) {
  const R = typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks;
  const NOTED = typeof module !== 'undefined' ? require('./noted.js') : root.AtlasNoted;
  const YES = ['yes', '是', 'Yes'], NO = ['no', '不是', 'No'], DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '出水了', 'It flows now'], STILL = ['no', '还是不出水', 'Still nothing'];
  const STEAMS = ['yes', '蒸汽正常了', 'Steam is strong now'], WEAK = ['no', '还是弱或没有', 'Still weak or none'];
  const LOCK = ['水箱要向下压到底，锁到位。', 'Press down until it locks into place.'];
  // ask = something to look at, do = something to try. An answer is [name, 中文, English, where it leads].
  // why = the links in relations.js that make this part worth checking; the page shows them with their source.
  // note = what an answer suggests; always shown as a possibility, never as a finding. Leaving a step out suggests nothing: on 'cannot' a note is
  // allowed only with 'until' as its third part, and then says how to stay safe until the check is done, never what may be broken.
  // null = the thing it pointed to has been tried and did not help.
  // seen = where the symptom shows, used until the reader points at a place: part, 中文, English. It is never called the cause.

  // Taking the portafilter off while there is pressure behind it burns people, so stopping and waiting is the first thing said, before the action.
  const freed = run => ({ zh: [`先停水，等 1–2 分钟，慢慢取下手柄，再${run[0]}。冲煮头出水正常吗？`, '下面放一个杯子，水很烫。'], en: [`Stop the water, wait 1–2 minutes and ease the portafilter off. Then ${run[1]}. Does water flow normally from the group head?`, 'Put a cup underneath. The water is very hot.'] });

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
    if (o.warm) n.warm = { kind: 'do', part: 'panel', pic: 'wait', why: ['noflow.heat'], zh: [`${o.warm[0]}，再${o.run[0]}。`, '不装手柄，下面放一个杯子。'], en: [`${o.warm[1]}, then ${o.run[1]}.`, 'Leave the portafilter off and put a cup underneath.'],
      to: [[...WORKS, 'solved'], [...STILL, 'bare']] };
    n.bare = { kind: 'ask', part: 'group', pic: 'flush', why: ['noflow.coffee', 'noflow.vent'], ...freed(o.run),
      to: [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '很少或没有', 'Little or none', part], [...DUNNO, part]] };
    n.coffee = { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.coffee'], zh: ['研磨调粗一点，少放粉，再做一杯。', '先用清洁工具上的针通开粉碗小孔。'], en: ['Grind a little coarser, use less coffee and make another cup.', 'First clear the basket holes with the pin on the cleaning tool.'],
      to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', last, null]] };
    if (o.hot) n.hot = { kind: 'ask', part: o.hot[0], pic: 'knob', why: ['noflow.split'], zh: o.hot[1], en: o.hot[2],
      to: [[...YES, o.wipe === 0 ? 'clean' : 'wipe', ['冲煮头这一侧的水路堵了', 'a blockage on the group head side']], [...NO, o.prime ? 'prime' : 'clean', ['水泵或共用的水路有问题', 'the pump or the shared water path']], [...DUNNO, o.prime ? 'prime' : 'clean']] };
    // No water on either side: the maker's general page draws water in before it thinks of descaling. prime = the button for one cycle.
    if (o.prime) n.prime = { kind: 'do', part: 'group', pic: 'flush', why: ['noflow.repeat'], zh: [`不装手柄，按${o.prime[0]}冲一次，等它自己停。来回做几次，水稳了就停。`, '下面放一个大杯子，水很烫。水箱要一直有水。几次都没有水，就别再试了。'], en: [`With the portafilter off, press ${o.prime[1]} and let it stop by itself. Do this a few times and stop once water flows steadily.`, 'Put a large cup underneath. The water is very hot. Keep water in the tank. If a few runs bring none, stop trying.'],
      to: [[...WORKS, 'solved'], [...STILL, 'clean']] };
    if (o.wipe !== 0) n.wipe = { kind: 'do', part: 'gasket', pic: 'groupwipe', why: ['noflow.screen'], zh: [`放凉后用湿布擦净冲煮头和分水网，再${o.run[0]}。`, '不要自己拆分水网。'], en: [`Let it cool, wipe the group head and shower screen with a damp cloth, then ${o.run[1]}.`, 'Do not take the shower screen out.'],
      to: [[...WORKS, 'solved'], [...STILL, last]] };
    if (o.screen && n.wipe) Object.assign(n.wipe, { list: 'screen', zh: [n.wipe.zh[0], '还是脏，下面有拆下来洗的步骤。'], en: [n.wipe.en[0], 'Still dirty? The steps for taking the screen out are below.'] });
    if (o.scale) n.clean = { kind: 'do', part: 'tank', pic: 'descale', why: ['noflow.scale'], list: 'descale', zh: [`运行一次${o.scale[0]}。`, '下面有完整步骤。除垢液没有流出来，或冲洗没走完，就选“没做，或做不了”。'], en: [`Run the ${o.scale[1]} once.`, 'The full steps are below. If the descaler never ran out, or the rinse did not finish, choose "Not done, or cannot do it".'],
      to: [[...WORKS, 'solved'], [...STILL, 'hand']] };
    return { start: 'tank', seen: ['group', '不出水的位置', 'No water here'], nodes: n };
  }

  // No water, for manuals whose causes do not follow the list above: the checks are written out one by one.
  const dry = (start, nodes) => ({ start, seen: ['group', '不出水的位置', 'No water here'], nodes });
  const look = (part, pic, why, zh, en, to, said) => ({ kind: 'ask', part, pic, why, zh, en, to, ...(said ? { said } : {}) }), attempt = (part, pic, why, zh, en, next, list, still = STILL) => ({ kind: 'do', part, pic, why, list, zh, en, to: [[...WORKS, 'solved'], [...still, ...[].concat(next)]] });
  const SPLASH = ['不装手柄，下面放一个杯子。手柄还装着，就等 1–2 分钟再慢慢取下，水很烫。', 'Leave the portafilter off and put a cup underneath. If it is still on, wait 1–2 minutes and ease it off. The water is very hot.'];
  const bare = (none, run = ['按咖啡键', 'press the coffee button'], why = 'noflow.grind') => look('group', 'flush', [].concat(why, 'noflow.vent'), freed(run).zh, freed(run).en,
    [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细，或压得太紧', 'coffee ground too fine or pressed too hard']], ['no', '很少或没有', 'Little or none', none], [...DUNNO, none]]);

  // The same tests in the order most of these manuals give them. next = where to go if the coffee change does not help.
  const alarm = (part, why, zh, en, no) => look(part, 'lamps', why, zh, en, [[...YES, 'fill'], [...NO, no], [...DUNNO, 'fill']]);
  const coarser = (why, zh, en, next) => ({ kind: 'do', part: 'porta', pic: 'coarser', why: [why], zh, en, to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', next, null]] });
  const pin = next => attempt('porta', 'holes', ['noflow.basket'], ['等粉碗放凉，取出来冲净，用细针通开堵住的小孔，再做一杯。', '对着光看，每个小孔都透光才算通了。'], ['Let the basket cool, take it out, rinse it and clear blocked holes with a pin. Then make another cup.', 'Hold it up to the light. Light should show through every hole.'], next, undefined, ['no', '还是不出', 'Still nothing']);
  const unscale = next => attempt('tank', 'descale', ['noflow.scale'], ['很久没除垢，就除垢一次，再试。', '下面有完整步骤。最近刚做过，就选“还是不出水”。水流不动、没走完，就选“没做，或做不了”。'], ['If descaling is overdue, descale once and try again.', 'The full steps are below. If you did it recently, choose "Still nothing". If no water moves and it cannot finish, choose "Not done, or cannot do it".'], next, 'descale');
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
  const heat = (go, zh, en) => ['panel', 'wait', ['steam.heat'], [`${zh}，再${go[0]}。`, '蒸汽棒对着接水盘。刚开始出一点水是正常的。'], [`${en}, then ${go[1]}.`, 'Point the wand into the drip tray. A little water at first is normal.']];
  const scale = (zh, en) => ['tank', 'descale', ['steam.scale'], [`很久没除垢，就运行一次${zh}，再试蒸汽。`, '下面有完整步骤。最近刚做过，就选“还是弱或没有”。'], [`If descaling is overdue, run the ${en} once and try the steam again.`, 'The full steps are below. If you did it recently, choose "Still weak or none".'], 'descale'];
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
  const EASE = ['水很烫，取手柄时不要急。', 'The water is very hot, so take your time with the portafilter.'];
  const RIM = {
    seat: ['porta', 'lock', 'leak.seat', ['先停水，等 1–2 分钟，慢慢取下手柄。重新装上，向右拧到拧不动为止，再做一杯。', EASE[0]], ['Stop the water, wait 1–2 minutes and ease the portafilter off. Refit it, turn it right until it will not go further and make another cup.', EASE[1]]],
    rim: ['porta', 'rimwipe', 'leak.rim', ['擦掉粉碗边上的咖啡粉，再装上手柄做一杯。', '每次压完粉，都用手指把边上抹干净。'], ['Wipe the coffee off the rim of the basket, refit the portafilter and make another cup.', 'Run a finger around the rim every time after tamping.']],
    dose: ['porta', 'dose', 'leak.dose', ['少放一点咖啡粉，再做一杯。', '压好以后，粉要比粉碗的边低一些。'], ['Use a little less coffee and make another cup.', 'Once tamped, the coffee should sit below the rim of the basket.']],
    fine: ['porta', 'coarser', 'leak.fine', ['把咖啡粉磨粗一点，再做一杯。', '每次只调一格，再看还漏不漏。'], ['Grind the coffee a little coarser and make another cup.', 'Change one notch at a time and check again.']],
    damp: ['porta', 'cloth', 'leak.damp', ['把粉碗和手柄两边的卡脚擦干，再装粉做一杯。', '湿的时候会打滑，手柄容易松。'], ['Dry the basket and the two lugs on the portafilter, then add coffee and make another cup.', 'When they are wet they slip, and the portafilter works loose.']],
    dirty: ['gasket', 'brush', 'leak.dirty', ['关机、拔电并放凉。用刷子刷净冲煮头里的密封圈，再用湿布擦一遍。', '密封圈是手柄顶住的那一圈橡胶。擦好后插电再试。'], ['Switch off, unplug and let it cool. Brush the gasket inside the group head clean, then wipe it with a damp cloth.', 'The gasket is the rubber ring the portafilter presses against. Then plug in and try again.']],
    // For manuals that say how to do it right but not that it leaks otherwise: the leak itself rests on general sources.
    padlock: ['porta', 'lock', 'leak.fit', ['先停水，等 1–2 分钟，慢慢取下手柄。重新装上，拧到把手对准冲煮头上的锁形图标，再做一杯。', EASE[0]], ['Stop the water, wait 1–2 minutes and ease the portafilter off. Refit it, turn it until the handle lines up with the padlock symbol on the group head and make another cup.', EASE[1]]],
    front: ['porta', 'lock', 'leak.fit', ['先停水，等 1–2 分钟，慢慢取下手柄。重新装上，从左往右拧紧，让把手正对着你，再做一杯。', EASE[0]], ['Stop the water, wait 1–2 minutes and ease the portafilter off. Refit it, turn it firmly from left to right until the handle points straight at you and make another cup.', EASE[1]]],
    wipe: ['porta', 'rimwipe', 'leak.wipe', ['擦掉粉碗边上的咖啡粉，再装上手柄做一杯。', '每次压完粉，都用手指把边上抹干净。'], ['Wipe the coffee off the rim of the basket, refit the portafilter and make another cup.', 'Run a finger around the rim every time after tamping.']],
    brush: ['gasket', 'brush', ['leak.brush', 'leak.anydirty'], ['关机、拔电并放凉。用刷子刷净冲煮头里的密封圈，再用湿布擦一遍。', '密封圈是手柄顶住的那一圈橡胶。只刷密封圈，中间的分水网用布擦。'], ['Switch off, unplug and let it cool. Brush the gasket inside the group head clean, then wipe it with a damp cloth.', 'The gasket is the rubber ring the portafilter presses against. Brush only the gasket and wipe the screen in the middle with the cloth.']]
  };
  // own = the entry with the steps, when the manual shows owners how to change the gasket; without it a worn one goes to a service centre.
  function rims(ids, own) {
    const n = {}; ids.filter(id => RIM[id]).forEach((id, i) => { n[id] = mend(...RIM[id], ids[i + 1] || 'worn'); });
    n.worn = { kind: 'ask', part: 'gasket', pic: 'worn', why: ['leak.worn'], zh: ['关机、拔电并放凉。冲煮头里的密封圈发硬、发亮或有裂纹吗？', '好的橡胶圈是软的。手柄要比以前拧得更靠右才不漏，也算“是”。'], en: ['Switch off, unplug and let it cool. Is the gasket in the group head hard, shiny or cracked?', 'A good rubber ring is soft. If the handle has to go further right than before to stop the leak, answer "Yes".'],
      to: [[...YES, own ? 'renew' : 'hand', AGED], [...NO, 'hand', ['粉碗的边可能有凹陷，因为密封圈看着没坏。边不平就换粉碗', 'a dented basket rim, since the gasket looks fine. If the rim is not even, replace the basket']], [...DUNNO, 'hand']] };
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
    full: ['tray', 'tray', ['leak.full', '?leak.often'], [TRAY[0], '做咖啡和冲洗的水都流到这里，每天至少倒一次。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Empty it at least once a day.']],
    hook: ['tray', 'tray', 'leak.tray', [TRAY[0], '平着推到头，听到磁铁“咔”一声才算装好。只是搁在上面会漏。'], [TRAY[1], 'Slide it in level until the magnet clicks. If it is only resting there, water gets out.']],
    anytank: ['tank', 'tankleak', ['leak.anytank', '?leak.tankin'], ['取下水箱，擦干外面，看有没有裂缝，再装回到位。擦干台面，再用一次。', '有裂缝就不要再用，换一个新水箱。'], ['Take the tank off, dry the outside, look for cracks and fit it back properly. Dry the counter and use the machine again.', 'If it is cracked, stop using it and get a new tank.']],
    valve: ['tank', 'tankwipe', 'leak.valve', ['取下水箱，洗净水箱和底部的阀门，擦干后装回，压到底。再用一次。', '水箱有裂缝就要换新的。'], ['Take the tank off, wash it and the valve underneath, dry it, refit it and press it down. Then use the machine again.', 'If the tank is cracked, it needs replacing.']],
    anytray: ['tray', 'tray', ['leak.anytray', '?leak.trayin'], [TRAY[0], '冲煮和冲洗的水都会流到这里。盘里有水是正常的，流到外面才是漏。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Water in the tray is normal; water outside it is a leak.']],
    often: ['tray', 'tray', ['leak.often', 'leak.anytray', '?leak.trayin'], [TRAY[0], '冲煮和冲洗的水都会流到这里。盘里有水是正常的，流到外面才是漏。'], [TRAY[1], 'Water from brewing and rinsing ends up here. Water in the tray is normal; water outside it is a leak.']],
    over: ['tray', 'tray', 'leak.over', [TRAY[0], '盘里有水是正常的，满了才会流到外面。'], [TRAY[1], 'Water in the tray is normal. It only gets out when the tray is full.']],
    hoses: ['tank', 'tank', ['noflow.hoses', 'leak.hoses'], ['打开水箱盖，把两根水管都放回水箱里。擦干台面，再用一次。', '其中一根会把多余的水送回水箱，掉在外面就会漏。'], ['Open the tank lid and put both hoses back inside the tank. Dry the counter and use the machine again.', 'One of them carries spare water back to the tank, so it leaks if it hangs outside.']]
  };
  // plug = the link for the first question, when the manual itself says nothing about the cord.
  function leak(base, ids, own, wand, plug = 'leak.power') {
    const n = {
      wet: { kind: 'ask', part: 'power', pic: 'wetplug', why: [plug], zh: ['插头、插座或电源线沾到水了吗？', '只看，不要用手摸。'], en: ['Has water reached the plug, the outlet or the power cord?', 'Only look. Do not touch.'], to: [['yes', '沾到了', 'Yes, it is wet', 'stop'], ['no', '没有，都是干的', 'No, all dry', 'where'], ['unsure', '看不清', 'Cannot tell', 'stop']] },
      // shots = a drawing for each answer, shown on its button in place of the one above the question.
      where: { kind: 'ask', part: 'shell', pic: 'dryoff', why: ['leak.inside', '?leak.power'], shots: { rim: 'atrim', wand: 'atwand', base: 'atbase', unsure: 'look' }, zh: ['先关机、拔电，擦干机器和台面。水是从哪里漏出来的？', '选最像的一项。凭记忆回答就行。'], en: ['Switch off, unplug, and dry the machine and the counter. Where did the water come from?', 'Pick the closest one. Answering from memory is fine.'],
        to: [['rim', '做咖啡时，从手柄边上', 'Around the handle, while brewing', ids[0]], ['wand', '从蒸汽棒', 'From the steam wand', wand ? 'purge' : 'goto:wanddrip'], ['base', '机器下面或水箱旁边', 'Under the machine or by the tank', base[0]], ['unsure', '不确定', 'Not sure', base[0]]] }
    };
    if (wand) n.purge = { kind: 'do', part: 'wand', pic: 'purge', why: ['leak.purge'], zh: ['先把蒸汽棒对准接水盘，再冲洗它。', '冲洗时喷出水是正常的，对准就不会弄湿台面。小心烫伤。'], en: ['Point the wand into the drip tray before you flush it.', 'Water coming out as you flush is normal, and this keeps it off the counter. Mind the heat.'], to: [[...DRY, 'solved'], ['no', '没用的时候也在滴', 'It drips when not in use', 'goto:wanddrip']] };
    base.forEach((id, i) => { n[id] = mend(...BASE[id], base[i + 1] || 'paper'); });
    n.paper = { kind: 'ask', part: 'tank', pic: 'tankleak', why: ['leak.inside'], zh: ['关机、拔电。水箱装上水，单独放在干纸巾上等 10 分钟。纸湿了吗？', '纸是干的，就是机器里面在漏：不要再插电，也不要自己拆开。'], en: ['Switch off and unplug. Stand the filled tank on a dry paper towel for 10 minutes. Is the paper wet?', 'If it stays dry, the leak is inside the machine. Do not plug it in again or open it up.'],
      to: [['yes', '湿了', 'Yes, wet', 'hand', ['水箱本身在漏', 'the tank itself leaking']], ['no', '是干的', 'No, dry', 'hand', ['机器里面漏水。不要再插电', 'a leak inside the machine. Do not plug it in again']], [...DUNNO, 'hand', ['还没找到漏水的位置。查清前不要再插电', 'the source has not been found. Do not plug it in until it is']]] };
    return { start: 'wet', seen: ['shell', '有水的位置', 'Water here'], nodes: Object.assign(n, rims(ids, own)) };
  }
  // Will not turn on (dead) and does not heat (cold). Both start by looking at the plug and cord: burning, a shock or damage, a tripped
  // breaker and water each stop the check on their own warning. After that, only what is outside the machine and safe with no tools.
  // 'danger' = the general warning, 'trip' = the one for a tripped breaker.
  const LIT = ['yes', '灯亮了', 'It comes on'], DARK = ['no', '还是没反应', 'Still nothing'], HEATS = ['yes', '热了', 'It heats up'], CHILL = ['no', '还是不热', 'Still cold'];
  const safe = (cord, next) => ({ kind: 'ask', part: 'power', pic: 'plugfine', why: [...(cord ? ['power.cord'] : []), 'power.burn', '?power.odd'], shots: { burn: 'burnplug', trip: 'breaker', fine: 'plugfine', unsure: 'wetplug' },
    zh: ['先看插头和电线，有下面的情况吗？', '只看、只闻，不要用手碰。'], en: ['Look at the plug and cord first. Do you see any of these?', 'Only look and smell. Do not touch.'],
    to: [['burn', '焦味、发烫、破损或电到手', 'Burning smell, heat, damage or a shock', 'danger'], ['trip', '一开机就跳闸', 'It trips the breaker', 'trip'], ['fine', '都没有，是干的', 'None of these, and dry', next], ['unsure', '沾了水，或看不清', 'Wet, or cannot tell', 'stop']] });
  // Steps tried in the order given: [part, drawing, links, [中文, 中文], [English, English], list].
  const tries = (n, steps, good, still, last) => steps.forEach(([id, part, pic, why, zh, en, list], i) => { n[id] = { kind: 'do', part, pic, why, list, zh, en, to: [[...good, 'solved'], [...still, ...(i + 1 < steps.length ? [steps[i + 1][0]] : last)]] }; });
  const NOPOWER = ['插座有电，但机器不通电，需要维修人员检查', 'power at the outlet but none in the machine, which a technician should check'];
  const NOHEAT = ['过热保护断开，或加热部分坏了，需要维修人员检查', 'a tripped overheat cut-out or a failed heater, which a technician should check'];
  const REST = {
    // [time, 中文], as each manual has it
    pump: ['rest', 'power', 'wait', ['power.rest'], ['关机、拔电，放凉 30–60 分钟，再插电开机。', '连续用久了容易这样。不要拆开机身。'], ['Switch off, unplug and let it cool for 30–60 minutes. Then plug in and switch on.', 'This can follow long use. Never take the covers off.']],
    hour: ['rest', 'panel', 'wait', ['power.pause'], ['关机，等 60 分钟，再开机。', '屏幕显示 E1、E2 或 E3，就选“还是”，联系 Breville。'], ['Switch off, wait 60 minutes and switch on again.', 'If the display shows E1, E2 or E3, choose "Still" and contact Breville.']]
  };
  // on = the switch, and how to wake it. cord = this manual says what to do about a damaged cord. sleep = it switches itself off. ends = the cord comes off the machine.
  // fit = what else has to be in place. rest = the pause its manual asks for.
  // side: the switch is on the side of the machine, not among the buttons (coffee-places.js).
  function dead(o) {
    const n = { safe: safe(o.cord !== 0, 'on') }, seat = {
      any: ['fit', 'tank', 'seat', ['power.seat'], ['取下水箱和接水盘，重新装到位，盖好盖子，再开机。', '有的机器缺一样就不启动。'], ['Take the tank and drip tray off, refit them firmly, close the lids and switch on.', 'Some machines will not start with one of them missing.']],
      water: ['fit', 'tank', 'tank', ['power.water'], ['把水箱加满，重新装到位，再开机。', '水箱没水或没放稳，灯可能就不亮。'], ['Fill the tank, fit it firmly and switch on.', 'The lights may stay off with the tank empty or loose.']],
      hopper: ['fit', 'grinder', 'hopper', ['power.hopper'], ['把豆仓放正，顺时针转到锁住，再开机。', '豆仓没锁好，机器就不启动。'], ['Seat the bean hopper, turn it clockwise until it locks and switch on.', 'The machine will not start until the hopper is locked.']]
    }[o.fit || 'any'];
    tries(n, [['on', o.side ? 'power' : 'panel', 'switch', o.sleep ? ['power.switch', 'power.sleep'] : ['power.switch'], ...o.on],
      ['plug', 'power', 'strip', ['power.plug', '?power.wall', '?power.wallin'], ['先关机。插头直接插进墙上的插座，插到底，再开机。', (o.ends ? '电线连着机器的那一头也要插紧。' : '') + '不要用插线板或延长线。'], ['Switch off first. Push the plug fully into a wall outlet, then switch on.', (o.ends ? 'Push in the end at the machine too. ' : '') + 'Do not use a power strip or extension cord.']]], LIT, DARK, ['outlet']);
    n.outlet = { kind: 'ask', part: 'power', pic: 'testlamp', why: ['power.outlet'], zh: ['先拔掉咖啡机。把台灯插到同一个插座上，会亮吗？', '用手机充电器试也可以。'], en: ['Unplug the coffee machine. Does a lamp work in the same outlet?', 'A phone charger will do too.'], to: [[...YES, 'fit'], [...NO, 'other', ['插座没电，要请电工检查', 'a dead outlet, which an electrician should check']], [...DUNNO, 'other']] };
    n.other = { kind: 'do', part: 'power', pic: 'replug', why: ['power.outlet'], zh: ['换一个确定有电、带漏电保护的墙上插座，再开机。', '原来的插座没电，就请电工看，不要自己拆。'], en: ['Use another wall outlet that you know works and has GFCI protection. Switch on.', 'If the first outlet is dead, have an electrician look at it. Do not open it yourself.'], to: [[...LIT, 'solved'], [...DARK, 'fit', null]] };
    tries(n, [seat, ...(o.rest ? [REST[o.rest]] : [])], LIT, DARK, ['hand', NOPOWER]);
    return { start: 'safe', seen: ['panel', '没反应的位置', 'No response here'], nodes: n };
  }
  // wake = how to end sleep while a light still shows. wait = how to tell that it is hot. blink = all lights flashing: [中文, English] for the pause its
  // manual asks for, or 0 when it says to stop. extra = steps only this manual has. scale = the maker lets owners descale it.
  function cold(o) {
    const n = { safe: safe(o.cord !== 0, 'lamp') }, first = o.wake ? 'wake' : 'wait', end = ['hand', NOHEAT];
    n.lamp = { kind: 'ask', part: 'panel', pic: 'lamps', why: ['power.switch'], zh: ['开机后，机器上的灯或屏幕亮着吗？', '一个都不亮，就先解决“开不了机”。'], en: ['With the machine switched on, is any light or the display on?', 'If nothing is lit, sort out "will not turn on" first.'], to: [[...YES, 'blink' in o ? 'blink' : first], [...NO, 'goto:nopower'], [...DUNNO, 'blink' in o ? 'blink' : first]] };
    if ('blink' in o) n.blink = { kind: 'ask', part: 'panel', pic: 'lamps', why: [o.blinkwhy || 'cold.blink'], zh: o.blinkask ? o.blinkask[0] : ['所有灯在一起闪吗？', '只有一个灯在闪，多半是在加热，选“不是”。'], en: o.blinkask ? o.blinkask[1] : ['Are all the lights flashing together?', 'If only one is flashing, it is probably heating. Answer "No".'],
      to: [[...YES, ...(o.blink ? ['rest'] : ['hand', ['机器报警。拔掉电源，联系厂家客服', 'a fault warning. Unplug it and contact the maker']])], [...NO, first], [...DUNNO, first]] };
    if (o.blink) tries(n, [['rest', 'panel', 'wait', ['power.pause'], ...o.blink]], HEATS, ['no', '还是一起闪', 'Still flashing'], ['hand', ['机器报警，需要联系厂家客服', 'a fault warning, which the maker should look at']]);
    tries(n, [...(o.wake ? [['wake', o.wakepic ? 'group' : 'panel', o.wakepic || 'hold', ['power.sleep'], ...o.wake]] : []), ...(o.before || []), ['wait', o.needle ? 'gauge' : 'panel', 'heatup', ['cold.warm'], ...o.wait], ...(o.extra || [])], HEATS, CHILL, ['water']);
    const after = [...(o.rest ? [REST[o.rest]] : []), ...(o.scale ? [['scale', 'tank', 'descale', ['cold.scale'], ['很久没除垢，就除垢一次，再试。', '下面有完整步骤。最近刚做过，就选“还是不热”。水完全是冷的，就先不做，选“没做，或做不了”。'], ['If descaling is overdue, descale once and try again.', 'The full steps are below. If you did it recently, choose "Still cold". If the water is stone cold, leave it and choose "Not done, or cannot do it".'], 'descale']] : [])];
    n.water = { kind: 'ask', part: 'group', pic: 'hotrun', why: ['cold.cup', 'cold.cutout'], zh: ['不装手柄，放半杯水。水冒热气吗？', '只看热气，不要用手试。'], en: ['Leave the portafilter off and run half a cup of water. Does it steam?', 'Look for steam. Do not test it with your hand.'],
      to: [['yes', '冒热气', 'Yes, it steams', 'goto:lukewarm'], ['no', '不冒，是凉的', 'No, it is cold', after.length ? after[0][0] : 'hand', NOHEAT], [...DUNNO, after.length ? after[0][0] : 'hand']] };
    if (after.length) tries(n, after, HEATS, CHILL, end);
    return { start: 'safe', seen: ['group', '不热的位置', 'Cold here'], nodes: n };
  }
  // The Breville machines that are hot in seconds.
  const quick = (zh, en) => [[`${zh}，等几秒，再做一杯。`, '这款几秒就能热好，不用等很久。'], [`${en}, wait a few seconds and make a cup.`, 'This model heats in seconds, so there is no long wait.']];
  const PAUSE = (min, zh, en) => [[`关机、拔电，等 ${min} 分钟，再插电开机。`, zh], [`Switch off, unplug, wait ${min} minutes, then plug in and switch on.`, en]];
  const THREE = ['seat', 'rim', 'dose'], DRYCORD = 'leak.anypower';

  // model/problem: [manual, check]. The machine's manual comes first, then the maker's own help page. Where neither covers a step, a general
  // source may be used (links with `general`), and the page then says that the step is not from this model's manual. Never another model's figures.
  const MACHINES = {
    // on: [中文, English], each an action and a hint.
    'bes450/nopower': ['BES450', dead({ sleep: 1, rest: 'pump', on: [['按一下“单杯”键。', '10 分钟不用，它会自动待机，灯会灭。'], ['Press 1 CUP once.', 'After 10 minutes without use it goes to standby and the lights go out.']] })],
    'bes450/noheat': ['BES450', cold({ rest: 'pump', scale: 1, wait: quick('按一下“单杯”键', 'Press 1 CUP once') })],
    'bes500/nopower': ['BES500', dead({ rest: 'pump', fit: 'water', on: [['按一下“单杯”“双杯”或“蒸汽”键，哪个都行。', '这三个键都能开机。'], ['Press 1 CUP, 2 CUP or STEAM.', 'Any of the three switches the machine on.']] })],
    'bes500/noheat': ['BES500', cold({ rest: 'pump', scale: 1, wait: quick('按一下“单杯”键', 'Press 1 CUP once') })],
    'bes870/nopower': ['BES870', dead({ sleep: 1, rest: 'pump', on: [['按一下电源键（POWER）。', '3 小时不用，它会自动关机。'], ['Press POWER once.', 'After 3 hours without use it switches itself off.']] })],
    'bes870/noheat': ['BES870', cold({ rest: 'pump', scale: 1, wake: [['按一下任意键唤醒它，电源键（POWER）除外。', '1 小时不用，它会休眠，电源灯慢慢闪。'], ['Press any button except POWER to wake it.', 'After an hour without use it sleeps and the POWER light flashes slowly.']], wait: [['等电源键（POWER）的灯不再闪，再做一杯。', '灯闪表示还在加热。'], ['Wait until the POWER light stops flashing, then make a cup.', 'A flashing light means it is still heating.']] })],
    'bes878/nopower': ['BES878', dead({ sleep: 1, rest: 'pump', on: [['按一下电源键（POWER）。', '30 分钟不用，它会自动关机。'], ['Press POWER once.', 'After 30 minutes without use it switches itself off.']] })],
    'bes878/noheat': ['BES878', cold({ rest: 'pump', scale: 1, wait: quick('按一下电源键（POWER）', 'Press POWER once') })],
    'bes880/nopower': ['BES880', dead({ sleep: 1, rest: 'pump', on: [['按一下电源键（POWER）。', '30 分钟不用，它会自动关机。'], ['Press POWER once.', 'After 30 minutes without use it switches itself off.']] })],
    'bes880/noheat': ['BES880', cold({ rest: 'pump', scale: 1, wait: quick('按一下电源键（POWER）', 'Press POWER once') })],
    'bes920/nopower': ['BES920', dead({ sleep: 1, rest: 'hour', on: [['按一下电源键（POWER）。', '4 小时不用，它会自动关机。'], ['Press POWER once.', 'After 4 hours without use it switches itself off.']] })],
    'bes920/noheat': ['BES920', cold({ rest: 'hour', scale: 1, wake: [['按一下任意键唤醒它，电源键（POWER）除外。', '1 小时不用，它会进入省电状态。'], ['Press any button except POWER to wake it.', 'After an hour without use it goes into power save.']], before: [['shut', 'knob', 'knoboff', ['cold.open'], ['把蒸汽拨杆和热水旋钮都关到底，再等它加热。', '有一个开着，温度就上不来。'], ['Close the steam lever and the hot water dial fully, then let it heat.', 'It cannot reach temperature with either one open.']]], wait: [['开机后等约 10 分钟，电源键（POWER）的灯不再闪，再做一杯。', '四个冲煮键都亮起来，才算热好。'], ['Give it about 10 minutes from switching on. Make a cup once the POWER light stops flashing.', 'It is hot when all four brew buttons are lit.']] })],
    'ec260/nopower': [['stilosaman', 'dlstioff'], dead({ sleep: 1, on: [['开到 ON，看 ON 灯亮不亮。已经在 ON，就关掉再打开。', '放着不用，它会自动关机。'], ['Switch it to ON and look for the ON light. If it is already on, switch it off and on again.', 'It switches itself off when left alone.']] })],
    'ec260/noheat': [['stilosaman', 'dlstioff'], cold({ scale: 1, wait: [['打开电源，等 READY 灯亮，再做一杯。', 'ON 灯只表示通了电，READY 灯亮才算热好。'], ['Switch on, wait for the READY light and make a cup.', 'The ON light only means it has power. READY means it is hot.']] })],
    'ec685/nopower': ['ec685man', dead({ side: 1, sleep: 1, on: [['按下总开关。已经开着，就按一下面板上的任意一个键。', '放着不用，它会自动休眠，按任意键就能叫醒。'], ['Press the main switch. If it is already on, press any button on the panel.', 'Left alone it goes to standby, and any button wakes it.']] })],
    'ec685/noheat': ['ec685man', cold({ blink: 0, blinkask: [['三个键的灯一直一起闪吗？', '只有两个咖啡键在闪，是在加热，选“不是”。三个键只快闪几秒，多半是水箱没水或没压到底，先加水。'], ['Do all three button lights keep flashing together?', 'If only the two coffee buttons flash, it is heating. Answer "No". If all three flash quickly for just a few seconds, the tank is probably empty or not pressed down, so fill it first.']], scale: 1, wait: [['等咖啡键的灯不再闪、一直亮着，再做一杯。', '灯闪表示还在加热。'], ['Wait until the coffee button lights stop flashing and stay on, then make a cup.', 'Flashing means it is still heating.']] })],
    'ec9155/nopower': [['arte', 'dlarteoff'], dead({ side: 1, sleep: 1, on: [['确认总开关打开，再按一下 OK 键。', '放着不用，它会自动休眠，灯会灭。'], ['Check the main switch is on, then press OK.', 'Left alone, it goes to standby and the lights go out.']] })],
    'ec9155/noheat': [['arte', 'dlarteoff'], cold({ scale: 1, blinkwhy: 'power.pause', blinkask: [['三个温度灯一起闪吗？', '这是总警示。只有 OK 灯在闪，是在加热，选“不是”。'], ['Are the three temperature lights flashing together?', 'That is the general alarm. If only the OK light flashes, it is heating. Answer "No".']], blink: [['关机，等 10 分钟，再开机。', '三个灯还是一起闪，就停用，联系 De\'Longhi 客服。'], ['Switch off, wait 10 minutes and switch on again.', 'If all three flash again, stop using it and contact De\'Longhi support.']], wait: [['等 OK 灯不再闪、一直亮着，再做一杯。', 'OK 灯闪表示还在加热。'], ['Wait until the OK light stops flashing and stays on, then make a cup.', 'A flashing OK light means it is still heating.']] })],
    'e24/nopower': ['e24', dead({ ends: 1, on: [['按一下电源开关，看电源灯亮不亮。', '开关上的灯亮了，就是通电了。'], ['Press the power switch and look for the power light.', 'Once that light is on, the machine has power.']] })],
    'e24/noheat': ['e24', cold({ scale: 1, wait: [['开机后等几分钟，看到咖啡温度灯亮，再做一杯。', '手柄装在机器上一起预热。'], ['Give it a few minutes. When the coffee temperature light is on, make a cup.', 'Leave the portafilter in the machine so it warms up too.']] })],
    'silvia/nopower': ['silvia', dead({ on: [['打开总开关，看绿灯亮不亮。', '绿灯亮了，就是通电了。'], ['Turn the main switch on and look for the green light.', 'Green means the machine has power.']] })],
    'silvia/noheat': ['silvia', cold({ wait: [['打开总开关，等橙色加热灯灭，再做一杯。', '橙灯亮表示正在加热。橙灯从来不亮，水也不热，就选“还是不热”。'], ['Switch on, wait for the orange heating light to go off and make a cup.', 'Orange means it is heating. If it never comes on and the water stays cold, choose "Still cold".']] })],
    'anna/nopower': ['anna', dead({ side: 1, ends: 1, on: [['按机身右边的电源开关，看开关上的灯亮不亮。', '灯亮了，就是通电了。'], ['Press the switch on the right side and look for its light.', 'Once it is lit, the machine has power.']] })],
    'anna/noheat': ['anna', cold({ wait: [['开机后等约 3 分钟，就绪灯亮了，再做一杯。', '10 分钟后就绪灯还没变化，就选“还是不热”。'], ['Give it about 3 minutes. When the ready light comes on, make a cup.', 'If the ready light has not changed after 10 minutes, choose "Still cold".']] })],
    'marax/nopower': ['maraxext', dead({ cord: 0, sleep: 1, ends: 1, on: [['按总开关，看开关的一圈灯亮不亮。', '那一圈灯在闪，就是待机了。把拨杆完全抬起，再放回去。'], ['Press the main switch and look for the ring of light around it.', 'If the ring flashes, it is in standby. Lift the lever all the way and put it back.']] })],
    'marax/noheat': ['maraxext', cold({ cord: 0, wakepic: 'lamps', wake: [['开关的一圈灯在闪，就把拨杆完全抬起，再放回去。', '30 分钟不用，它会待机。没在闪，就选“还是不热”。'], ['If the ring around the switch flashes, lift the lever all the way and put it back.', 'It goes to standby after 30 minutes. If the ring is not flashing, choose "Still cold".']], extra: [['tank', 'tank', 'seat', ['cold.tank'], ['把水箱加满、装到位，关机再开机，等 10 分钟。', '水箱灯要一直亮着。压力表 10 分钟后还不动，就选“还是不热”。'], ['Fill the tank, fit it firmly, switch off and on again and wait 10 minutes.', 'The tank light should be steady. If the gauge has not moved after 10 minutes, choose "Still cold".']]], wait: [['开机后等约 24 分钟，两个小灯和开关的灯都一直亮，再做一杯。', '就绪灯在闪，表示还在加热。'], ['Give it about 24 minutes. Make a cup once both small lights and the switch are steady.', 'A flashing ready light means it is still heating.']] })],
    'bianca/nopower': ['biancaext', dead({ sleep: 1, ends: 1, on: [['按总开关，再按一下屏幕旁的“+”或“−”。', '屏幕只隔几秒亮一下图标，就是待机了。'], ['Press the main switch, then press + or − by the display.', 'If the display only shows an icon every few seconds, it is in standby.']] })],
    'bianca/noheat': ['biancaext', cold({ wake: [['按一下屏幕旁的“+”或“−”，唤醒它。', '待机时，锅炉的温度会降低。'], ['Press + or − by the display to wake it.', 'In standby it lets the boilers cool down.']], wait: [['开机后等约 25 分钟，屏幕显示“Ok”，压力表约 1–1.2 bar，再做一杯。', '屏幕上的温度在闪，表示还在加热。'], ['Give it about 25 minutes. Make a cup once the display says "Ok" and the gauge reads about 1–1.2 bar.', 'A flashing temperature means it is still heating.']] })],
    'go/nopower': ['go', dead({ sleep: 1, on: [['按总开关。已经开着，就关掉再打开。', '默认 90 分钟不用，它会自动关闭加热。'], ['Press the power switch. If it is already on, switch it off and on again.', 'As set at the factory, it shuts down after 90 minutes without use.']] })],
    'go/noheat': ['go', cold({ wake: [['短按一下咖啡键，它会重新加热。', '机器开着却是凉的，多半是进了省电状态（ECO）。'], ['Press the coffee button briefly and it starts heating again.', 'On but cold usually means it has gone into ECO mode.']], wait: [['开机后等约 4 分钟，看到屏幕上的温度到位，再做一杯。', '屏幕显示“UP”，表示还在加热。'], ['Give it about 4 minutes. Make a cup once the display shows the full temperature.', '"UP" on the display means it is still heating.']] })],
    'appartamento/nopower': ['rockettca', dead({ sleep: 1, ends: 1, on: [['打开总开关，再把拨杆抬起、放下一次。', '开关开着却像没开，多半是进了省电状态（ECO）。'], ['Turn the main switch on, then raise and lower the lever once.', 'On at the switch but looking dead usually means ECO mode.']] })],
    'appartamento/noheat': ['rockettca', cold({ needle: 1, wake: [['把拨杆抬起，再放下一次，唤醒它。', '60 分钟不用，它会休眠；TCA 款是 30 分钟。'], ['Raise and lower the lever once to wake it.', 'It sleeps after 60 minutes without use, or 30 on the TCA version.']], wakepic: 'flush', wait: [['等锅炉压力表升到约 1 bar，再做一杯。', '指针不动，就选“还是不热”。'], ['Wait until the boiler gauge reaches about 1 bar, then make a cup.', 'If the needle does not move, choose "Still cold".']] })],
    'mini/nopower': ['mini', dead({ side: 1, fit: 'water', on: [['按下总开关，它在机身左后方。', '红灯亮了，就是通电了。'], ['Press the main switch at the left rear of the machine.', 'A red light means the machine has power.']] })],
    'mini/noheat': ['mini', cold({ wait: [['等红灯一直亮着，或只是每隔 3 秒灭一下，再做一杯。', '亮 1 秒、灭 1 秒，才是还在加热。'], ['Wait until the red light stays on, or only goes off for a second every 3 seconds, then make a cup.', 'One second on and one second off means it is still heating.']] })],
    'kes6403/nopower': ['kes6403', dead({ on: [['按下总开关。', '灯先闪，不再闪就是能用了。'], ['Press the main power switch.', 'The lights flash first and stop once it is ready.']] })],
    'kes6403/noheat': ['kes6403', cold({ blink: PAUSE(10, '还是一起闪，就联系 KitchenAid 客服。', 'If they still flash together, contact KitchenAid.'), scale: 1, wait: [['等灯不再闪，再做一杯。', '灯闪表示还在加热。'], ['Wait until the lights stop flashing, then make a cup.', 'Flashing means it is still heating.']] })],
    'kes6551/nopower': ['kes6551', dead({ fit: 'hopper', on: [['按下电源键，看灯亮不亮。', '加热灯先闪，不再闪就是能用了。'], ['Press the power button and look for the lights.', 'The heating light flashes first and stops once it is ready.']] })],
    'kes6551/noheat': ['kes6551', cold({ blink: PAUSE(10, '这表示加热器过热。还是一起闪，就联系 KitchenAid 客服。', 'It means the heater has overheated. If they still flash together, contact KitchenAid.'), scale: 1, wait: [['等加热灯不再闪，再做一杯。', '灯闪表示还在加热。'], ['Wait until the heating light stops flashing, then make a cup.', 'Flashing means it is still heating.']] })],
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
    'go/gasketleak': [['go', 'profcare'], rim(['seat'])], 'go/under': [['go', 'profcare'], leak(['often', 'anytank'], ['seat'])],
    'appartamento/gasketleak': ['rockettca', rim(['front'])], 'appartamento/under': ['rockettca', leak(['hook'], ['front'])],
    'ec260/gasketleak': [['stilosaman', 'dlstileak'], rim(THREE)], 'ec260/under': [['stilosaman', 'dlstileak'], leak(['valve', 'anytray'], THREE)],
    'ec685/gasketleak': [['ec685man', 'dldedleak'], rim(['seat', 'dose'])], 'ec685/under': [['ec685man', 'dldedleak'], leak(['over', 'anytank'], ['seat', 'dose'], null, 0, DRYCORD)],
    'ec9155/gasketleak': [['arte', 'dlarteleak'], rim(['seat'])], 'ec9155/under': [['arte', 'dlarteleak'], leak(['often', 'anytank'], ['seat'], null, 0, DRYCORD)],
    'kes6403/gasketleak': ['kes6403', rim(THREE)], 'kes6403/under': ['kes6403', leak(['often', 'anytank'], THREE)],
    'kes6551/gasketleak': ['kes6551', rim(['fine', 'dose', 'seat'])], 'kes6551/under': ['kes6551', leak(['own', 'tank'], ['fine', 'dose', 'seat'])],
    'bes450/noflow': ['BES450', noflow({ run: cup, flash: 1, prime: ['“双杯”键', '2 CUP'], scale: ['清洁除垢程序', 'clean and descale cycle'], hot: ['wand', ['按“热水”键，蒸汽棒出热水吗？', '蒸汽棒对着接水盘或杯子，小心烫伤。'], ['Press HOT WATER. Does hot water come out of the steam wand?', 'Point the wand into the drip tray or a cup and mind the heat.']] })],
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
      air: attempt('knob', 'knob', ['noflow.air'], ['关掉蒸汽，打开蒸汽旋钮，按咖啡键，让蒸汽棒流出约一杯水。', '下面放一个杯子，水很烫。然后关上旋钮，再按一次咖啡键停下，最后试冲煮头。'], ['Turn steam off, open the steam knob and press the coffee button until about a cup of water has come out of the wand.', 'Catch it in a cup, it is hot. Close the knob, switch the pump off with the same button, then try the group head.'], 'screen'),
      screen: attempt('gasket', 'brush', ['noflow.dirty'], ['关机、拔电并放凉，用刷子刷净分水网，再试一次。', '不要自己拆分水网。'], ['Switch off, unplug and let it cool. Brush the shower screen clean and try again.', 'Do not take the shower screen out.'], 'hand')
    })],
    'anna/noflow': ['anna', dry('gauge', {
      gauge: look('gauge', 'pressure', ['noflow.gauge'], ['不出咖啡时，压力表指在哪里？', '凭记忆回答就行。没留意就选“不确定”。'], ['When no coffee came out, where was the pressure gauge?', 'Answer from memory. If you did not notice, choose "Not sure".'],
        [['zero', '0 附近', 'Near 0', 'tank'], ['high', '超过 14 bar', 'Above 14 bar', 'coffee', ['咖啡粉太细、太多，或压得太紧', 'coffee too fine, too much of it, or pressed too hard']], [...DUNNO, 'tank']]),
      tank: look('tank', 'tank', ['noflow.empty'], ['水箱里有水吗？', '看一眼水位，不够就算“不是”。'], ['Is there water in the tank?', 'Check the level. If it is low, answer "No".'], [[...YES, 'mode'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.empty'], ['把水箱加满，再打开水泵开关。', SPLASH[0]], ['Fill the tank, then switch the pump on.', SPLASH[1]], 'mode'),
      mode: attempt('panel', 'knoboff', ['noflow.mode'], ['把拨杆放回咖啡位置，再打开水泵开关。', SPLASH[0]], ['Set the lever back to coffee, then switch the pump on.', SPLASH[1]], 'refill'),
      refill: attempt('knob', 'tank', ['noflow.refill'], ['刚打过蒸汽，就给锅炉补水，再试一次。', '下面有完整步骤。最近没打过蒸汽，就选“没做，或做不了”。'], ['If you have just steamed milk, refill the boiler and try again.', 'The full steps are below. If you have not used steam lately, choose "Not done, or cannot do it".'], 'hand', 'refill'),
      coffee: { kind: 'do', part: 'porta', pic: 'coarser', why: ['noflow.grind'], zh: ['研磨调粗一点，少放粉，压轻一点，再做一杯。', '还是不出，可能是分水网脏了。手册要求交给维修点处理。'], en: ['Grind a little coarser, use less coffee, tamp more lightly and make another cup.', 'Still nothing? The shower screen may be dirty. The manual leaves that to a service centre.'], to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', 'hand', ['分水网脏了，需要维修点清理', 'a dirty shower screen, which a service centre should clean']]] }
    })],
    'go/noflow': ['go', dry('tank', {
      tank: look('tank', 'seat', ['noflow.tank'], ['水箱里有水，而且装到位了吗？', '水位低也算“不是”。'], ['Is there water in the tank, and is it fitted properly?', 'If the level is low, answer "No".'], [[...YES, 'boiler'], [...NO, 'fill'], [...DUNNO, 'fill']]),
      fill: attempt('tank', 'tank', ['noflow.tank'], ['把水箱加满并装到位，再按咖啡键。', SPLASH[0]], ['Fill the tank, fit it properly, then press the coffee button.', SPLASH[1]], 'boiler'),
      boiler: attempt('group', 'flush', ['noflow.boiler'], ['刚打过蒸汽，就给锅炉补水，再试一次。', '下面有完整步骤。最近没打过蒸汽，就选“没做，或做不了”。'], ['If you have just steamed milk, refill the boiler and try again.', 'The full steps are below. If you have not used steam lately, choose "Not done, or cannot do it".'], 'bare', 'refill'),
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
      tip: ['panel', 'screen', ['steam.tip'], ['打开“设置”，选“蒸汽棒清洁”，照屏幕做完，再试蒸汽。', HOT[0]], ['Open Settings, choose steam wand cleaning, follow the screen, then try the steam again.', HOT[1]]], scale: scale(...cycle) } })],
    'bes920/steam': ['BES920', steam({ milk: JUG, steps: { ready: ['panel', 'wait', ['steam.ready'], ['关上蒸汽拨杆，等机器预热好，再抬起拨杆。', '蒸汽棒对着接水盘。没热好就打开，机器会响。'], ['Close the steam lever, let the machine heat up, then lift the lever.', 'Point the wand into the drip tray. If you open it too early, the machine beeps.']],
      tip: tip(['steam.tip'], ['关上蒸汽拨杆，关机、拔电并放凉。用清洁工具上的针通开喷嘴小孔。', '通好后插电，再试蒸汽。'], ['Close the steam lever, switch off, unplug and let it cool. Clear the tip holes with the pin on the cleaning tool.', 'Then plug in and try the steam.']),
      soak: ['wand', 'soak', ['steam.tip'], ['再次关机放凉，用清洁工具拧下喷嘴，泡在热水里。', '拧回去再试蒸汽。'], ['Switch off and let it cool again. Unscrew the tip with the cleaning tool and soak it in hot water.', 'Screw it back on and try the steam.']] } })],
    'e24/steam': ['e24', steam({ milk: [['换冷牛奶，喷嘴放在奶面下一点点，不要插太深。', '喷嘴要一直碰到牛奶，不要只碰到奶泡。'], ['Use cold milk. Keep the tip shallow, only slightly below the surface.', 'The tip should stay in the milk, not only in the foam.']], steps: {
      ready: ['panel', 'wait', ['steam.ready'], ['按下蒸汽键，等蒸汽温度灯亮，再慢慢打开蒸汽旋钮。', '每次连续打蒸汽不要超过 60 秒。'], ['Press the steam button, wait for the steam temperature light, then open the steam knob slowly.', 'Do not steam for more than 60 seconds at a time.']],
      refill: ['tank', 'tank', ['steam.boiler'], ['关掉蒸汽，加满水箱，给锅炉补水，再试蒸汽。', '下面有完整步骤。小心热水和蒸汽。'], ['Turn steam off, fill the tank and refill the boiler, then try the steam again.', 'The full steps are below. Mind the hot water and steam.'], 'refill'],
      tip: tip(['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，用流动的水冲洗。', '装回去，插电，再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the nozzle and rinse it under running water.', 'Refit it, plug in and try the steam.']) } })],
    'silvia/steam': ['silvia', steam({ steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满，再试蒸汽。', HOT[0]], ['Fill the tank, then try the steam again.', HOT[1]]],
      ready: ['panel', 'wait', ['steam.ready'], ['打开蒸汽开关，等橙色加热灯灭，再慢慢打开旋钮。', '蒸汽棒对着接水盘。刚开始出一点水是正常的。'], ['Switch steam on, wait for the orange heating light to go off, then open the knob slowly.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: ['wand', 'soak', ['steam.tip'], ['把蒸汽棒浸在奶渍清洁液里，用蒸汽加热，再泡至少 10 分钟。', '然后换清水，再用蒸汽加热冲一遍。不要用铝制容器。'], ['Stand the wand in milk cleaner, heat it with steam and leave it for at least 10 minutes.', 'Then do the same in fresh water. Do not use an aluminium container.']] } })],
    'anna/steam': ['anna', steam({ steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满，给锅炉补水，再试蒸汽。', '下面有补水步骤。小心热水和蒸汽。'], ['Fill the tank, refill the boiler, then try the steam again.', 'The refill steps are below. Mind the hot water and steam.'], 'refill'],
      ready: ['panel', 'wait', ['steam.ready'], ['拨杆放到蒸汽，等就绪灯亮，再打开蒸汽旋钮。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Set the lever to steam, wait for the ready light, then open the steam knob.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: tip(['steam.tip'], ['关机、拔电并放凉，用细针通开喷嘴的小孔。', '通好后插电，再试蒸汽。'], ['Switch off, unplug and let it cool, then clear the hole in the tip with a needle.', 'Then plug in and try the steam.']) } })],
    'go/steam': ['go', steam({ steps: { refill: ['tank', 'tank', ['steam.boiler'], ['关掉蒸汽，加满水箱，给锅炉补水，再试蒸汽。', '下面有完整步骤。小心热水和蒸汽。'], ['Turn steam off, fill the tank and refill the boiler, then try the steam again.', 'The full steps are below. Mind the hot water and steam.'], 'refill'],
      ready: ['panel', 'wait', ['steam.ready'], ['打开蒸汽开关，等机器热好，再开蒸汽阀约 5 秒。', '隔约 10 秒，再重复两次，蒸汽会更足。下面放一个杯子。'], ['Switch steam on, let it heat up, then open the steam valve for about 5 seconds.', 'Do it twice more, about 10 seconds apart, for fuller steam. Put a cup underneath.']],
      tip: tip(['steam.tip'], ['关机、拔电，放凉至少 30 分钟，用细针通开喷嘴小孔。', '也可以把喷嘴拧下来通。装回去再试蒸汽。'], ['Switch off, unplug and let it cool for at least 30 minutes, then clear the tip holes with a needle.', 'You can also unscrew the tip to do this. Refit it and try the steam.']) } })],
    'appartamento/steam': ['rockettca', steam({ steps: { ready: ['gauge', 'pressure', ['steam.rest'], ['让机器歇一会儿，等锅炉压力表回到约 1 bar，再试蒸汽。', '先对着接水盘放 5 秒蒸汽。'], ['Let the machine rest until the boiler gauge is back to about 1 bar, then try the steam.', 'Start with 5 seconds of steam into the drip tray.']],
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
      keys: attempt('panel', 'lamps', ['noflow.keys'], ['把蒸汽旋钮关上，等咖啡键的灯不再闪、一直亮着，再按“单杯”键。', '三个键的灯一直一起闪，机器没反应，就马上拔电，选“还是不出水”，联系 De\'Longhi 客服。'], ['Close the steam dial, wait until the coffee button lights stop blinking and stay on, then press the 1-cup button.', 'If all three lights keep blinking and nothing works, unplug at once, choose "Still nothing" and contact De\'Longhi support.'], 'bare'),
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
      prime: attempt('knob', 'knob', ['noflow.prime', 'noflow.airlock'], ['蒸汽棒下面放一个杯子，慢慢打开旋钮，只开咖啡键。蒸汽棒出水后关上旋钮，再看冲煮头。', '可能先喷出蒸汽和热水，手和脸离远一点。几秒后还没有水，就先关掉咖啡键。'], ['Put a cup under the wand, open the knob slowly and switch on only the coffee switch. Once water runs from the wand, close the knob and look at the group head.', 'Steam and hot water may spit out first, so keep clear. If no water comes within a few seconds, switch the coffee switch off.'], 'clean'),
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
      light: alarm('panel', ['noflow.light'], ['缺水灯亮着，或者在闪吗？', '也看一眼水箱：没水或没放稳，就选“是”。'], ['Is the no-water light on or flashing?', 'Look at the tank too. If it is empty or loose, answer "Yes".'], 'circuit'),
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
      prime: attempt('tank', 'pump', ['noflow.dry'], ['用随机附带的引水瓶给水泵灌水，再试一次。', '下面有完整步骤。找不到引水瓶，就选“还是不出水”。'], ['Prime the pump with the bottle that came with the machine, then try again.', 'The full steps are below. If you cannot find the bottle, choose "Still nothing".'], 'scale', 'airlock'),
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
      ready: ['panel', 'wait', ['steam.ready'], ['把旋钮转到蒸汽，等 READY 灯亮，再打开蒸汽旋钮。', HOT[0] + '一次不要超过 60 秒。'], ['Turn the main dial to steam, wait for the READY light, then open the steam dial.', HOT[1] + ' No more than 60 seconds at a time.']], open: OPEN,
      tip: unclog(['steam.dirty'], '关机、拔电并放凉。顺时针拧下奶泡器，再把喷嘴往下拉出来，用温水冲洗，用细针通开小孔。', 'Switch off, unplug and let it cool. Turn the frother clockwise to take it off, pull the nozzle down and off, rinse both in warm water and clear the holes with a pin.') } })],
    'ec685/steam': [['ec685man', 'dlfroth'], steam({ milk: COLD('换刚从冰箱拿出来的脱脂或低脂牛奶，再打一次。', 'Use skimmed or low-fat milk straight from the fridge and try again.'), steps: {
      setting: ['wand', 'knob', ['steam.setting'], ['把奶泡器上的小旋钮转到 CAPPUCCINO，再试。', '停在 HOT MILK 只会加热，不会起泡。没有这个小旋钮，就选“还是弱或没有”。'], ['Turn the small dial on the frother to CAPPUCCINO and try again.', 'On HOT MILK it only heats the milk. If yours has no such dial, choose "Still weak or none".']],
      ready: ['panel', 'wait', ['steam.ready'], ['按蒸汽键，等它的灯不再闪、一直亮着，再转开蒸汽旋钮。', '刚开始出一点水是正常的，先放进空杯子里。一次不要超过 60 秒。'], ['Press the steam button, wait until its light stops blinking and stays on, then open the steam dial.', 'A little water at first is normal. Let it run into an empty cup. No more than 60 seconds at a time.']], open: OPEN,
      tip: unclog(['steam.dirty'], '关机、拔电并放凉。扶住蒸汽棒，逆时针拧下奶泡器，再把喷嘴往下拉出来，用温水冲洗，用细针通开小孔。', 'Switch off, unplug and let it cool. Hold the wand, turn the frother counter-clockwise to take it off, pull the nozzle down and off, rinse both in warm water and clear the holes with a needle.') } })],
    'ec9155/steam': [['arte', 'dlfroth'], steam({ steps: {
      ready: ['panel', 'lamps', ['steam.button', 'steam.pick'], ['按面板上的蒸汽键，看到蒸汽灯闪，再等几秒。', '灯闪表示正在出蒸汽。' + HOT[0]], ['Press the steam button on the panel, look for the flashing steam light and give it a few seconds.', 'Flashing means steam is on its way. ' + HOT[1]]],
      tip: tip(['steam.dirty'], ['关机、拔电并放凉。用湿布擦净蒸汽棒，用随机的清洁工具通开喷嘴小孔。', '通好后插电，等机器热好再试蒸汽。'], ['Switch off, unplug and let it cool. Wipe the wand with a damp cloth and clear the hole in the nozzle with the cleaning tool supplied.', 'Then plug in, let it heat up and try the steam.']) } })],
    'kes6403/steam': ['kes6403', steam({ milk: [['用冷牛奶，倒到奶缸壶嘴的下沿。喷嘴放在奶面下一点点。', '蒸汽完全停了，再把蒸汽棒拿出来。'], ['Use cold milk, up to the bottom of the spout on the jug. Hold the tip only slightly below the surface.', 'Wait until the steam has stopped before you lift the wand out.']], steps: {
      ready: ['panel', 'wait', ['steam.heat'], ['把模式旋钮转到 Steam，等蒸汽灯从闪变成一直亮，再按 Start。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Turn the mode button to Steam, wait until the steam light stops flashing and stays on, then press Start.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: unclog(['steam.tip'], '关机、拔电并放凉。按释放键取下蒸汽棒，泡在清洁液里，用细针通开小孔，再冲净。', 'Switch off, unplug and let it cool. Press the release button, take the wand off, soak it in cleaning solution, clear the hole with a pin and rinse.'), scale: scale('除垢程序', 'descale cycle') } })],
    'kes6551/steam': ['kes6551', steam({ milk: COLD('换刚从冰箱拿出来的牛奶（约 4°C），倒进随机的钢奶缸，再打一次。', 'Use milk straight from the fridge, about 4°C (39°F), in the steel jug supplied, and try again.'), steps: { tank, fill: ['tank', 'tank', ['steam.empty'], ['把水箱加满并装到位，再试蒸汽。', HOT[0]], ['Fill the tank, fit it properly and try the steam again.', HOT[1]]],
      ready: ['panel', 'wait', ['steam.ready'], ['选蒸汽模式，等加热灯从闪变成一直亮，再开蒸汽。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Choose steam, wait until the heating light stops flashing and stays on, then start the steam.', 'Point the wand into the drip tray. A little water at first is normal.']],
      tip: tip(['steam.tip'], ['关机、拔电并放凉，用细针通开喷嘴的小孔。', '通好后插电，等机器热好再试蒸汽。'], ['Switch off, unplug and let it cool, then clear the hole in the tip with a pin.', 'Then plug in, let it heat up and try the steam.']), scale: scale('除垢程序', 'descale cycle') } })],
    'marax/steam': ['maraxext', puffs('gauge', {
      gauge: look('gauge', 'pressure', ['steam.gauge'], ['蒸汽压力表有压力吗？', '热好后一般在 0.9 bar 以上。指在 0 附近就选“不是”。'], ['Does the steam gauge show pressure?', 'Once hot it is usually above 0.9 bar. If it sits near 0, answer "No".'], [[...YES, 'tip', ['喷嘴堵了', 'a blocked tip']], [...NO, 'restart'], [...DUNNO, 'restart']]),
      restart: puff('power', 'wait', ['steam.gauge'], ['确认水箱有水，关机再开机，等 10 分钟，再试蒸汽。', '等的时候留意蒸汽压力表有没有升上来。'], ['Check there is water in the tank, switch off and on again, wait 10 minutes and try the steam.', 'While you wait, watch whether the steam gauge climbs.'], [['up', '有压力，但蒸汽还是弱', 'Pressure, but weak steam', 'tip', ['喷嘴堵了', 'a blocked tip']], ['no', '10 分钟后还是没压力', 'No pressure after 10 minutes', 'hand', REPAIR]]),
      tip: puff('wand', 'nozzle', ['steam.tip'], ['关机、拔电并放凉。拧下喷嘴，通开每个小孔，冲净。', '装回去，插电，等压力回来再试蒸汽。'], ['Switch off, unplug and let it cool. Unscrew the tip, clear every hole and rinse it.', 'Refit it, plug in, wait for the pressure to return and try the steam.'], [[...WEAK, 'hand']])
    })],
    'bianca/steam': ['biancaext', steam({ steps: {
      ready: ['panel', 'pressure', ['steam.warm'], ['开机后等约 25 分钟，屏幕显示“Ok”、压力表约 1–1.2 bar，再打开蒸汽旋钮。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Give it about 25 minutes from switching on. When the display says "Ok" and the gauge reads about 1–1.2 bar, open the steam knob.', 'Point the wand into the drip tray. A little water at first is normal.']],
      off: ['panel', 'screen', ['steam.off'], ['在屏幕设置里找到蒸汽锅炉，确认是“ON”，等它热好再试。', '为了省电，它可能被关掉了。'], ['Find the steam boiler in the display settings, check that it is ON, let it heat up and try again.', 'It may have been switched off to save energy.']],
      tip: unclog(['steam.tip'], '关机、拔电并放凉，用细针通开蒸汽棒末端的小孔。', 'Switch off, unplug and let it cool, then clear the hole in the tip with a needle.') } })],
    'mini/steam': ['mini', puffs('gauge', {
      gauge: look('gauge', 'pressure', ['steam.press'], ['左边的压力表在 1.3–2 bar 之间吗？', '明显低于 1.3 bar 就选“不是”。'], ['Is the left gauge between 1.3 and 2 bar?', 'If it is clearly below 1.3 bar, answer "No".'], [[...YES, 'tip', ['喷嘴堵了', 'a blocked tip']], [...NO, 'ready'], [...DUNNO, 'ready']]),
      ready: puff('panel', 'wait', ['steam.lamp'], ['等红灯一直亮着，或只是每隔 3 秒灭一下，左边的压力表也升上来，再试蒸汽。', '蒸汽棒对着接水盘。先出一点水是正常的。'], ['Wait until the red light stays on, or only goes off for a second every 3 seconds, and the left gauge has climbed. Then try the steam.', 'Point the wand into the drip tray. A little water at first is normal.'], [['up', '有压力，但蒸汽还是弱', 'Pressure, but weak steam', 'tip', ['喷嘴堵了', 'a blocked tip']], ['no', '压力一直升不上来', 'The pressure never climbs', 'hand', REPAIR]]),
      tip: puff('wand', 'soak', ['steam.tip'], ['关上蒸汽，把喷嘴泡在一杯热水里，等奶渍变软。', '用湿布擦净，对着接水盘短放一下蒸汽，再试。小心烫伤。'], ['Close the steam and stand the tip in a cup of hot water until the dried milk softens.', 'Wipe it with a damp cloth, give a short burst into the drip tray and try again. Mind the heat.'], [[...WEAK, 'hand']])
    })]
  };
  // A link written '?id' is shown only when this model's own manual (or a named source) says it. It is left out for the others, and never needed for the check.
  const own = (n, manual) => { n.why = n.why.map(w => w[0] !== '?' ? w : R.link4(w.slice(1), manual) ? w.slice(1) : '').filter(Boolean); };
  // No model chosen. COMMON holds checks that rest on what holds for most machines; they are used only then, and the page calls them general steps.
  // The first question sorts out where the water is missing, so nobody has to choose between problems that sound alike.
  const RUN = ['像做咖啡那样放水', 'run water as if making coffee'];
  // Problems that people describe with the same words, and whose causes the check named first goes through anyway.
  const SORTS = { noflow: ['airlock', 'steam', 'sensor'] };
  // "Steam still works" and "hot water is fine" are half the answer to "where is there no water?". A no in the same few words (no steam, steam is weak) is not.
  const FINE = '(?:works?|working|fine|ok(?:ay)?|good|great|normal(?:ly)?|strong|comes? out|coming out|flows?)', works = (en, zh) => q => [...q.matchAll(new RegExp('[^.,;!?，。；！？]{0,12}(?:\\b(?:' + en + ')\\b[^.,;!?]{0,24}?\\b' + FINE + '\\b|(?:' + zh + ')[^，。；,.]{0,6}?(?:正常|能用|可以用|好的|没问题|没事|有力|出得来|能出|还有))', 'g'))].some(m => !/\b(?:no|not|never|nothing|neither|without|barely|hardly|weak|poor|nor|if|when|until|before|used to)\b|n't|不|没(?!问题|事)|弱|很小|如果|以前/.test(m[0]));
  const STEAMOK = works('steam(?: wand| function| side)?|steamer|frother|milk wand', '蒸汽棒?|奶泡'), WATEROK = works('hot water(?: tap| spout| outlet| button| wand)?', '热水(?:口|棒|键)?'), HAS = /\b(?:still|only|just) (?:get|gets|have|has|got|makes?|gives?|produces?)(?: \w+)? steam\b|\b(?:can|does|will|it) still steams?\b|(?:还|仍|只)(?:能|可以|会|是)?(?:有|出|打|喷)(?:出)?(?:蒸汽|奶泡)/;
  const GROUPSAY = (zh, en, wand) => ({ zh: [zh + '，只有冲咖啡的地方不出水，对吗？', '冲咖啡的地方叫冲煮头，就是装手柄的位置。凭记忆回答就行。'], en: [en + ', and only the brewing side gives no water. Is that right?', 'The brewing side is the group head, where the portafilter goes. Answering from memory is fine.'],
    to: { group: ['对，只有那里不出水', 'Yes, only there'], wand, both: ['不对，两处都不出', 'No, nothing at either'] } });
  const COMMON = { noflow: { manual: 'BES450', ...dry('where', {
    where: look('group', 'flush', ['noflow.split'], ['哪里没有水？', '先看冲煮头（装手柄的地方），再看热水口或蒸汽棒。凭记忆回答就行。'], ['Where is there no water?', 'Think of the group head, where the portafilter goes, and then the hot water outlet or steam wand. Answering from memory is fine.'],
      [['group', '只有冲煮头不出水', 'Only at the group head', 'bare', ['冲煮头这一侧的水路堵了，或咖啡粉太细', 'a blockage on the group head side, or coffee ground too fine']], ['wand', '只有蒸汽棒不出', 'Only at the steam wand', 'goto:steam'], ['both', '两处都不出', 'At both', 'tank', ['水箱没装好，或水泵里有空气', 'a badly seated tank, or air in the pump']], ['unsure', '说不清', 'Not sure', 'tank']], [{ when: q => STEAMOK(q) || HAS.test(q), ...GROUPSAY('蒸汽正常', 'Steam works', ['不对，是蒸汽棒不出', 'No, it is the steam wand']) }, { when: WATEROK, ...GROUPSAY('热水正常', 'Hot water works', ['不对，是蒸汽棒不出', 'No, it is the steam wand']) }]),
    tank: look('tank', 'seat', ['noflow.tank'], ['水箱里有水，而且装到底了吗？', '用力按一下，水箱和机身之间没有缝才算到底。'], ['Is there water in the tank, and is it pushed all the way in?', 'Press it firmly. There should be no gap between the tank and the machine.'], [[...YES, 'air'], [...NO, 'fill'], [...DUNNO, 'fill']]),
    fill: attempt('tank', 'tank', ['noflow.tank'], [`把水箱加满，装到底，再${RUN[0]}。`, '带滤芯的，先取下滤芯试一次。下面放一个杯子，水很烫。'], [`Fill the tank, push it all the way in, then ${RUN[1]}.`, 'If it has a filter, try once without it. Put a cup underneath. The water is very hot.'], 'air'),
    air: { kind: 'do', part: 'wand', pic: 'knob', why: ['noflow.airlock'], zh: ['打开热水口或蒸汽棒，放到水流稳定，关上，再看冲煮头出不出水。', '先在下面放一个杯子。水和蒸汽很烫，手和脸离开出口。'], en: ['Open the hot water outlet or steam wand until the water runs steadily, close it, then check the group head.', 'Put a cup underneath first. Water and steam burn, so keep your hands and face away.'],
      to: [[...WORKS, 'solved'], ['no', '冲煮头还是不出水', 'Still nothing at the group head', 'bare', null], ['none', '两处都还是没水', 'Still nothing at either', 'hand', ['水泵或共用的水路有问题', 'the pump or the shared water path']]] },
    bare: look('group', 'flush', ['noflow.coffee', 'noflow.vent'], freed(RUN).zh, freed(RUN).en, [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '很少或没有', 'Little or none', 'wipe'], [...DUNNO, 'wipe']]),
    coffee: coarser('noflow.coffee', ['把咖啡粉磨粗一点，少放一点，再做一杯。', '先把粉碗冲净，对着光看，每个小孔都要透光。'], ['Grind a little coarser, use less coffee and make another cup.', 'Rinse the basket first and hold it up to the light. Light should show through every hole.'], 'hand'),
    wipe: attempt('gasket', 'groupwipe', ['noflow.screen'], ['关机放凉，用湿布擦净冲煮头和分水网，再开机放水。', '分水网是冲煮头里那片带小孔的金属片。不要自己拆。'], ['Switch off and let it cool, wipe the group head and shower screen with a damp cloth, then switch on and run water.', 'The shower screen is the metal plate with small holes in the group head. Do not take it out.'], 'hand')
  }) } };
  const FLOWS = {}, add = list => { for (const [key, [manual, f]] of Object.entries(list)) { Object.values(f.nodes).forEach(n => own(n, manual)); FLOWS[key] = Object.assign(f, { manual }); } };
  add(MACHINES);   // cars-flows.js adds the cars
  // A check with a reason that no longer has a source is not offered at all; the reader gets the ordinary steps instead.
  // cat = 'coffee' or 'car', for a problem that has the same name in both parts of the site.
  const flowOf = (model, id, cat) => { const f = model ? FLOWS[model + '/' + id] : COMMON[id]; return f && !(cat === 'coffee' && f.car) && (!R.WITHDRAWN.size || Object.keys(f.nodes).every(k => whyOf(f, k).every(Boolean))) ? f : null; };
  // The links behind one check, and every source a whole guided check rests on.
  const whyOf = (f, id) => f.nodes[id].why.map(w => R.link4(w, f.manual));
  const sourcesOf = f => [...new Set(Object.keys(f.nodes).flatMap(id => whyOf(f, id).map(w => w.src)))];
  // Where the trail leads: a node name, 'solved', 'hand', a warning ('stop' = wet plug, 'trip', 'danger') or 'goto:id'. A trail that no longer fits is cut at the first answer that does not.
  // 'skip' = the reader did not or could not do it. It is recorded as not done and leads where "no" leads, never where a result that nobody saw would lead.
  // left = where it leads on a step without a plain "no", when going on as if it had been done would be wrong or unsafe.
  const SKIP = ['skip', '没做，或做不了', 'Not done, or cannot do it'];
  // until = what to be careful with until it has been done. A saved "cannot" from before a step had the general button counts as "skip".
  const answer = (n, a) => n.kind === 'do' && (a === 'skip' || a === 'cannot' && canSkip(n)) ? [...SKIP, n.left || (n.to.find(o => o[0] === 'no' && o[3] !== 'solved') || n.to.find(o => o[3] !== 'solved'))[3], ...(n.until ? [[...n.until, 'until']] : [])] : n.to.find(o => o[0] === a);
  // Answers to a step to do that only say what was found: there was nothing to clear, fill or replace, so nothing was done.
  const LOOKED = ['asis', 'fine', 'tight'];
  // On a step to do, "cannot" always means that it was not done. Such a step has its own words for that, so it does not get the general button as well.
  const undone = (n, a) => n.kind === 'do' && (a === 'skip' || a === 'cannot'), canSkip = n => n.kind === 'do' && !n.to.some(o => o[0] === 'cannot');
  function walk(f, trail) {
    let at = f.start; const good = [];
    for (const [id, a, again] of trail || []) { const o = id === at && f.nodes[id] && answer(f.nodes[id], a); if (!o) break; good.push([id, a, ...(again ? [again] : [])]); at = o[3]; }
    return { at, trail: good };
  }
  // What the question itself already says about the first thing a check asks. It is taken over as an answer the reader can see and change, never as a hidden one, and only where the
  // words can mean nothing else: "flashing" beside "steady", or "if it flashes", is asked as usual. What comes after it, such as other signs of danger, is always asked.
  const STEADY = /一直亮|常亮|长亮|稳定亮|亮着不灭|\b(solid|steady|steadily|constant(ly)?)\b|\b(stays?|stayed|staying|always|constantly) (on|lit)\b/, NOFLASH = /(不|没有?|未)(在|会|再)?闪(烁)?|\b(not|isn ?'?t|doesn ?'?t|never|no|without|rather than|instead of) (a |any )?(flash|blink)\w*/g, FLASH = /闪|\b(flash|blink)(es|ing|ed)?\b/, MAYBE = /(如果|要是|万一|会不会|什么时候|之前|刚才|昨天)[^，。,.?？]{0,12}闪|\b(if|when|whenever|unless|until|before|was|were|had|used to|starts?|started|stopped|sometimes|occasionally)\b[^.?!,]{0,40}\b(flash|blink)|\b(flashed|blinked)\b/;
  const HEARD = { mil: { light: q => { const no = NOFLASH.test(q); NOFLASH.lastIndex = 0; const s = q.replace(NOFLASH, ' '), on = STEADY.test(s) || no, blink = FLASH.test(s); return MAYBE.test(s) || on === blink ? null : on ? 'steady' : 'flash'; } } };
  const heard = (f, id, q) => { const g = f && HEARD[id] && HEARD[id][f.start], a = g && (q || '').trim() && g(q.toLowerCase().replace(/[\u2018\u2019]/g, "'")); return a && f.nodes[f.start].to.some(o => o[0] === a) ? [[f.start, a]] : []; };
  // The same question put as one to confirm, when the reader has already said half of it. Only the words change: the answers keep their names and lead where they always led.
  const asSaid = (n, q) => { const x = n.said && q && n.said.find(x => x.when(q.toLowerCase().replace(/[\u2018\u2019]/g, "'"))); return x ? { ...n, zh: x.zh, en: x.en, to: n.to.map(o => x.to[o[0]] ? [o[0], ...x.to[o[0]], ...o.slice(3)] : o) } : n; };
  // The same thing asked in other words in two checks: what was answered in the first, and what that is called in the second.
  const SAME = { 'noheat.water=yes': 'lukewarm.water=hot', 'lukewarm.water=cold': 'noheat.water=no', 'noheat.wait=no': 'lukewarm.ready=no', 'slow.bare=no': 'noflow.bare=no', 'mil.red=oil': 'oillight.which=red' };
  // of = the check of this model with a given id. Answers from earlier checks (past = [{ id, trail }]) that this one would ask for again are filled in, marked true. Only an answer that goes on
  // to another question here is taken over: nothing ends, stops or changes check without a click. A step that was left out is asked again.
  function fill(of, id, trail, past) {
    const f = of(id), had = new Map(); let { at, trail: out } = walk(f, trail);
    for (const p of past || []) {
      const g = of(p.id);
      for (const [k, a] of g ? walk(g, p.trail).trail : []) {
        if (undone(g.nodes[k], a)) continue;
        const [same, b] = (SAME[p.id + '.' + k + '=' + a] || '').split('=');
        had.set(g.nodes[k].zh[0], a); if (b) had.set(same, b);
      }
    }
    for (let n; (n = f.nodes[at]);) { const a = had.get(n.zh[0]) ?? had.get(id + '.' + at), o = a && n.to.find(o => o[0] === a); if (!o || !f.nodes[o[3]] || out.some(x => x[0] === at)) break; out = [...out, [at, a, true]]; at = o[3]; }
    return out;
  }
  // A step that was left out before the end, done after all: the answers given after it still hold, so they are put back up to the first step that was left out too. rest = those answers.
  function regain(f, trail, rest) {
    let { at, trail: out } = walk(f, trail);
    for (let n; (n = f.nodes[at]);) { const r = rest.find(r => r[0] === at), o = r && !undone(n, r[1]) && answer(n, r[1]); if (!o || !f.nodes[o[3]] && o[3] !== 'hand' || out.some(x => x[0] === at)) break; out = [...out, r]; at = o[3]; }
    return out;
  }
  // "It is still not fixed", said after the end: the one answer that means just that, or none when the step has to be asked again.
  const unsolved = (f, n) => { const rest = n.to.filter(o => o[3] !== 'solved' && o[0] !== 'cannot' && !(n.kind === 'do' && LOOKED.includes(o[0]))), [o] = rest; return rest.length === 1 && ['no', 'on', 'done'].includes(o[0]) && (f.nodes[o[3]] || o[3] === 'hand') ? o : null; };
  // What the person saw, what they tried, and what it may point to. L: 0 = 中文, 1 = English.
  // A conclusion marked 'all' holds only because everything before it was tried, so a skipped step takes it back. The page then says that it is not clear yet.
  function facts(f, trail, L) {
    const out = { seen: [], unsure: [], tried: [], skipped: [], maybe: null, by: null, open: false, until: null };
    let missed = false;   // a step was left out since the last conclusion
    for (const [id, a, again] of walk(f, trail).trail) {
      const n = f.nodes[id], o = answer(n, a);
      // Answered in an earlier check already, which is where it is listed.
      // Only looked at: the step tells the reader to clear or to fill something, and that did not happen. So the answer stands alone, without the step.
      // A question is named by what it looked at (noted.js): the record states what was found and gives no orders.
      const line = [n.kind === 'ask' ? NOTED.name(n.zh[0], n.en[0], L) : LOOKED.includes(a) ? '' : (L ? n.en : n.zh)[0], o[1 + L]];
      if (again) { if (o.length > 4 && o[4]) { out.maybe = o[4][L]; out.by = line; } continue; }
      // Not done: it is listed as such, and what the earlier answers point to stays exactly as it was.
      if (undone(n, a)) { out.skipped.push((L ? n.en : n.zh)[0]); missed = true; if (o[4] && o[4][2] === 'until') out.until = o[4][L]; continue; }
      // Looked, but could not tell: that is not something that was seen, so it has a list of its own.
      (n.kind !== 'ask' ? LOOKED.includes(a) ? out.seen : out.tried : a === 'unsure' && /不确定|不清|看不/.test(o[1]) ? out.unsure : out.seen).push(line);
      // by = the answer that the conclusion rests on, so that the reader and the technician can both check it.
      // One more try that did not help says nothing about a cause whose own step was left out, so that cause stands.
      if (o.length > 4 && !(o[4] === null && n.kind === 'do' && out.maybe && missed)) { const open = o[4] && o[4][2] === 'all' && out.skipped.length; out.maybe = o[4] && !open ? o[4][L] : null; out.by = out.maybe ? line : null; missed = false; }
    }
    // open = the conclusion itself says that the cause was not found or not ruled out.
    const zh = out.maybe && walk(f, trail).trail.map(([id, a]) => answer(f.nodes[id], a)[4]).filter(m => m && m[L] === out.maybe).pop(); out.open = !zh || /^(还(不|没|分)|没(排除|有存下|发现))/.test(zh[0]); return out;
  }
  Object.values(COMMON).forEach(f => Object.values(f.nodes).forEach(n => own(n, f.manual)));
  const api = { FLOWS, COMMON, SORTS, own, SKIP, answer, canSkip, undone, regain, add, flowOf, whyOf, sourcesOf, walk, heard, asSaid, fill, unsolved, facts, LOOKED };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasFlows = api;
})(typeof self !== 'undefined' ? self : this);
