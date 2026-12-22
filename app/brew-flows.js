// Guided checks for the coffee itself, added to those in flows.js: it pours too fast, too slowly, or tastes wrong. All 19 machines
// have the three. The order is the same for all of them; what a manual says differently is given per machine at the bottom.
// Steps that its own manual does not cover use a general source, and the page says so. Nothing here opens the machine.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./flows.js') : root.AtlasFlows;
  const LINKS = (typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks).LINKS;
  const DUNNO = ['unsure', '不确定', 'Not sure'];
  // Steps tried in the order given: [name, part, drawing, links, [中文, 中文], [English, English], list]. A step that did not help leads to the next.
  const tries = (n, steps, good, still, last) => steps.forEach(([id, part, pic, why, zh, en, list], i) => { n[id] = { kind: 'do', part, pic, why, list, zh, en, to: [[...good, 'solved'], [...still, ...(i + 1 < steps.length ? [steps[i + 1][0], null] : last)]] }; });
  const NEXT = ['一次只改一样，再做一杯比较。', 'Change one thing at a time, then make a cup and compare.'];
  const fresh = why => ['fresh', 'porta', 'beans', [why], ['换一包新鲜的咖啡豆，再做一杯。', '看包装上的烘焙日期。豆子放得太久，咖啡会稀，味道也淡。'], ['Open a fresh bag of beans and make another cup.', 'Check the roast date on the bag. Beans kept too long give thin, dull coffee.']];
  // The one step that has the portafilter off with pressure possibly still behind it.
  const OFF = ['先停止出水，等 1–2 分钟再慢慢取下。下面放一个杯子，水很烫。', 'Stop the water and wait 1–2 minutes before easing it off. Put a cup underneath. The water is very hot.'];

  // o.dial = how to set the grinder built into this machine. o.dose = how much coffee its basket takes, with the link. o.wall = ready-ground coffee needs its other basket.
  // o.test = a test its manual gives to tell the machine from the coffee. says(link) = its own manual says it.
  const grind = (o, fine) => o.dial ? (fine ? [o.dial[0], o.dial[2]] : [o.dial[1], o.dial[3]]) : fine ? ['把磨豆机调细一档，再做一杯。', 'Set the grinder one step finer and make another cup.'] : ['把磨豆机调粗一档，再做一杯。', 'Set the grinder one step coarser and make another cup.'];
  const READY = [['没有磨豆机，就买包装上写着 espresso（意式浓缩）的咖啡粉。', 'No grinder? Buy ground coffee marked "espresso".'], ['没有磨豆机，就换一种粗一点的意式咖啡粉。', 'No grinder? Try an espresso coffee that is ground a little coarser.']];
  const finer = (o, id = 'finer') => { const g = grind(o, 1); return [id, o.dial ? 'grinder' : 'porta', 'finer', o.dial ? ['brew.coarse', 'brew.dial'] : ['brew.coarse'], [g[0], o.dial ? NEXT[0] : READY[0][0]], [g[1], o.dial ? NEXT[1] : READY[0][1]]]; };
  const coarser = (o, id = 'coarser') => { const g = grind(o, 0); return [id, o.dial ? 'grinder' : 'porta', 'coarser', o.dial ? [o.fine, 'brew.dial'] : [o.fine], [g[0], o.dial ? NEXT[0] : READY[1][0]], [g[1], o.dial ? NEXT[1] : READY[1][1]]]; };

  // Too fast and thin.
  function fast(o) {
    const n = {}, GOOD = ['yes', '正常了', 'It pours well now'], STILL = ['no', '还是太快、太稀', 'Still fast and thin'];
    n.time = { kind: 'ask', part: 'porta', pic: 'shottime', why: ['brew.time'], zh: ['从按下按键算起，一杯流了多少秒？', '用手机计时。做双份时，一般是 25–35 秒。'], en: ['How many seconds does a cup take, counted from pressing the button?', 'Use the timer on your phone. A double usually takes 25–35 seconds.'],
      to: [['short', '明显不到 25 秒', 'Clearly under 25', 'finer', ['咖啡粉太粗、太少，或没压实', 'coffee that is too coarse, too little of it, or not pressed firmly']], ['right', '25 秒或更久，但很稀', '25 or more, but thin', 'fresh', ['咖啡豆不新鲜', 'beans that are no longer fresh']], [...DUNNO, 'finer']] };
    const own = o.says('brew.few') ? 'brew.few' : 'brew.fill', press = o.says('brew.light') ? 'brew.light' : 'brew.even';
    tries(n, [finer(o),
      ['more', 'porta', 'dose', o.dose ? [own, 'brew.dose'] : [own], [o.dose ? `多放一点粉。${o.dose[0]}。` : '粉碗没装满，就多放一点粉，再做一杯。', '不要装到顶住机器。单份粉碗放单份的量，双份粉碗放双份的量。'], [o.dose ? `Use a little more coffee. ${o.dose[1]}.` : 'If the basket is not full, add a little more coffee and make another cup.', 'Do not fill it so high that it touches the machine. Match the amount to the single or double basket.']],
      ['tamp', 'porta', 'tamp', [press], ['先把粉铺平，再平着往下压实，再做一杯。', press === 'brew.light' ? '压歪了，水会从一边冲过去。' : '压平比用力更要紧。压歪了，水会从一边冲过去。'], ['Level the coffee, press it down flat and firm, then make another cup.', press === 'brew.light' ? 'If it is tilted, water rushes down one side.' : 'Flat matters more than hard. If it is tilted, water rushes down one side.']],
      ...(o.wall ? [['wall', 'porta', 'basket', [o.wall[0]], o.wall[1], o.wall[2]]] : []), fresh(o.says('brew.old') ? 'brew.old' : 'brew.stale')], GOOD, STILL, o.test ? ['test', null] : ['hand', MACHINE]);
    if (o.test) n.test = { kind: 'ask', part: 'gauge', pic: 'pressure', why: [o.test[0]], zh: o.test[1], en: o.test[2], to: [['yes', o.test[3], o.test[4], 'hand', ['机器的压力正常，问题还在咖啡粉或粉碗上', 'the coffee or the basket, because the machine reaches its pressure']], ['no', '到不了', 'It does not get there', 'hand', MACHINE], [...DUNNO, 'hand']] };
    return { start: 'time', seen: ['porta', '流得太快', 'Pours too fast'], nodes: n };
  }
  const MACHINE = ['咖啡粉都试过了，可能是机器的压力不够', 'the machine may not reach its pressure, now that the coffee has been ruled out'];

  // Too slow. With no coffee in the way, a normal flow points to the coffee; a poor one is the "no water" check.
  function slow(o) {
    const n = {}, GOOD = ['yes', '正常了', 'It pours well now'], STILL = ['no', '还是太慢', 'Still too slow'];
    n.bare = { kind: 'ask', part: 'group', pic: 'flush', why: ['brew.bare', 'noflow.vent'], zh: ['取下手柄，像平时那样出水。水流正常吗？', OFF[0]], en: ['Take the portafilter off and run water as usual. Does it flow normally?', OFF[1]],
      to: [['yes', '正常', 'Yes, normally', 'coarser', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '也很慢，或没有水', 'Also slow, or no water', 'goto:noflow'], [...DUNNO, 'goto:noflow']] };
    tries(n, [coarser(o),
      ['less', 'porta', 'dose', o.dose ? [o.much, 'brew.dose'] : [o.much], [`少放一点粉，轻一点压，再做一杯。`, o.dose ? `${o.dose[0]}。压平就行，不要用全身的力气。` : '压平就行，不要用全身的力气。'], ['Use a little less coffee, press it more lightly and make another cup.', o.dose ? `${o.dose[1]}. Flat is enough. Do not lean on it.` : 'Flat is enough. Do not lean on it.']],
      ...(o.holes ? [['holes', 'porta', 'holes', [o.holes], ['等粉碗放凉，取出来冲净，再对着光看小孔。', '有小孔不透光，就用细针通开，再做一杯。'], ['Let the basket cool, take it out, rinse it and hold it up to the light.', 'Clear any hole that shows no light with a fine pin, then make another cup.']]] : []),
      ...(o.oils ? [['oils', 'group', 'blind', [o.oils], ['给冲煮头做一次反冲清洁，再做一杯。', '下面有完整步骤。水很烫，先把拨杆放到底，再慢慢取手柄。'], ['Backflush the group head once, then make another cup.', 'The full steps are below. The water is very hot. Put the lever fully down before you ease the portafilter off.'], 'clean']] : [])],
      GOOD, STILL, ['hand', ['咖啡粉和粉碗都试过了，水路或水泵需要检查', 'the water path or the pump, now that the coffee and the basket have been ruled out']]);
    return { start: 'bare', seen: ['porta', '流得太慢', 'Pours too slowly'], nodes: n };
  }

  // Tastes wrong. Sour or watery and bitter or burnt have different ways out; a bitter cup that ran fast is still too coarse.
  // o.warm = this maker's way to warm the portafilter. o.cool = what to do before the first cup or after steaming. o.temp = where this machine sets the brewing temperature.
  function taste(o) {
    const n = {}, GOOD = ['yes', '好喝了', 'It tastes right now'], SOUR = ['no', '还是酸或淡', 'Still sour or weak'], BITTER = ['no', '还是苦或焦', 'Still bitter or burnt'], ODD = ['no', '还是怪', 'Still odd'];
    const HOT = ['水温可能不准，要让维修人员量一下', 'the brewing water may be too hot or too cold, which a technician can measure'];
    const temp = (id, up) => o.temp ? [[id, 'panel', 'temp', ['taste.set', 'taste.temp'], [`把咖啡的水温调${up ? '高' : '低'}一档，再做一杯。`, o.temp[0]], [`Set the coffee temperature one step ${up ? 'higher' : 'lower'} and make another cup.`, o.temp[1]]]] : [];
    n.taste = { kind: 'ask', part: 'porta', pic: 'tsour', shots: { sour: 'tsour', bitter: 'tbitter', odd: 'todd', unsure: 'look' }, why: ['taste.sour', 'taste.bitter'], zh: ['喝起来最像哪一种？', '不加糖和奶，尝一小口。小心烫。'], en: ['Which one is it most like?', 'Take a small sip without sugar or milk. Mind the heat.'],
      to: [['sour', '酸，或淡得像水', 'Sour, or thin like water', o.rinse ? 'rinse' : 'warm', ['咖啡的味道没有冲够', 'too little taste drawn out of the coffee']], ['bitter', '苦，或有焦味', 'Bitter, or burnt', o.cool ? 'cool' : 'time', ['咖啡冲过头了', 'too much drawn out of the coffee']], ['odd', '怪味、陈味', 'Stale or odd', 'wash', ['机器或手柄上有旧咖啡油，或豆子不新鲜', 'old coffee oil on the machine, or stale beans']], [...DUNNO, 'time']] };
    if (o.rinse) tries(n, [['rinse', 'boiler', 'flush', ['taste.rinse'], ['刚除过垢，就用清水再冲一遍，再做一杯。', '除垢液没冲净，咖啡会发酸。最近没除过垢，就选“还是酸或淡”。'], ['If you have just descaled, rinse again with clean water and make another cup.', 'Descaler left inside makes coffee taste acid. If you have not descaled lately, choose "Still sour or weak".']]], GOOD, SOUR, ['warm', null]);
    tries(n, [['warm', 'porta', 'warm', [o.says('taste.warm') ? 'taste.warm' : 'taste.cold'], o.warm[0], o.warm[1]], finer(o),
      ['longer', 'porta', 'scale', ['taste.longer'], ['让咖啡多流几秒，杯里多一点，再尝。', '18 克粉大约流出 36 克咖啡，可以拿来对照。'], ['Let the coffee run a few seconds longer, for a slightly bigger cup, and taste it.', 'For comparison, 18 g of ground coffee gives about 36 g in the cup.']],
      ...temp('hotter', 1), fresh(o.says('brew.old') ? 'brew.old' : 'brew.stale')], GOOD, SOUR, ['hand', HOT]);
    if (o.cool) tries(n, [['cool', 'boiler', o.cool[1], [o.cool[0]], o.cool[2], o.cool[3], o.cool[4]]], GOOD, BITTER, ['time', null]);
    n.time = { kind: 'ask', part: 'porta', pic: 'shottime', why: ['brew.time'], zh: ['这一杯流了多少秒？', '从按下按键算起。做双份时，一般是 25–35 秒。'], en: ['How many seconds did this cup take?', 'Count from pressing the button. A double usually takes 25–35 seconds.'],
      to: [['short', '明显不到 25 秒', 'Clearly under 25', 'finer', ['咖啡粉太粗，水过得太快', 'coffee ground too coarse, so water rushes through']], ['long', '超过 35 秒', 'Over 35', 'coarser', ['咖啡粉太细，水过得太慢', 'coffee ground too fine, so water takes too long']], ['unsure', '差不多，或没计时', 'About right, or not timed', 'shorter']] };
    tries(n, [coarser(o), ['shorter', 'porta', 'scale', ['taste.longer'], ['让咖啡早几秒停，杯里少一点，再尝。', '越到后面流出来的越苦。18 克粉大约对 36 克咖啡。'], ['Stop the coffee a few seconds sooner, for a slightly smaller cup, and taste it.', 'The last part is the most bitter. 18 g of ground coffee goes with about 36 g in the cup.']],
      ...temp('cooler', 0)], GOOD, BITTER, ['wash', null]);
    tries(n, [['wash', 'group', 'soapwash', ['taste.dirty'], ['等机器放凉，洗净手柄和粉碗，再擦净冲煮头。', '旧咖啡油会发苦、发臭。更彻底的清洁，下面有步骤。'], ['Let the machine cool, wash the portafilter and basket, then wipe the group head.', 'Old coffee oil tastes bitter and stale. Steps for a deeper clean are below.'], o.clean], ['beans', ...fresh(o.says('brew.old') ? 'brew.old' : 'brew.stale').slice(1)]], GOOD, ODD, ['hand', HOT]);
    return { start: 'taste', seen: ['porta', '味道不对', 'Tastes wrong'], nodes: n };
  }

  // What differs between machines, as each manual has it.
  const RINSE = [['粉碗和手柄先用热水冲热，擦干，再做一杯。', '手柄是凉的，水一碰到就降温，咖啡容易酸。'], ['Warm the basket and portafilter with hot water, wipe them dry and make a cup.', 'A cold portafilter cools the water, and the coffee turns sour.']];
  const STAY = [['空手柄装在机器上，跟机器一起热透，再做一杯。', '手柄是凉的，水一碰到就降温，咖啡容易酸。'], ['Leave the empty portafilter in the machine until both are hot, then make a cup.', 'A cold portafilter cools the water, and the coffee turns sour.']];
  const RUN = [['装上空手柄，先放一杯热水，倒掉，再做一杯。', '手柄是凉的，水一碰到就降温，咖啡容易酸。'], ['Fit the empty portafilter, run a cup of hot water through it, pour that away and make a cup.', 'A cold portafilter cools the water, and the coffee turns sour.']];
  const WALL = why => [why, ['用买来的咖啡粉，就换成双层粉碗，再做一杯。', '双层粉碗底部外面只有一个小孔。自己现磨的粉用单层粉碗。'], ['With ready-ground coffee, change to the dual wall basket and make another cup.', 'A dual wall basket has a single hole on the outside. Fresh home-ground coffee goes in the single wall one.']];
  const AFTER = [['刚打过蒸汽，就先放掉一些热水，等机器降温再做。', '用杯子接着，水很烫。没打过蒸汽，就选“还是苦或焦”。'], ['If you have just steamed milk, run off some hot water and let the machine cool before the next coffee.', 'Catch it in a cup, it is very hot. If you have not used steam, choose "Still bitter or burnt".']];
  const g = (zh, en) => [`双份粉碗大约放 ${zh} 克`, `The double basket takes about ${en} g`], D19 = g('16–19', '16–19');
  const NUM = ['把研磨刻度（GRIND SIZE）调到更小的数字，一次一格。', '把研磨刻度（GRIND SIZE）调到更大的数字，一次一格。', 'Set GRIND SIZE to a smaller number, one step at a time.', 'Set GRIND SIZE to a larger number, one step at a time.'];
  const TOUCH = ['在屏幕上把研磨数字调小，一次一格。', '在屏幕上把研磨数字调大，一次一格。', 'Set a smaller grind number on the screen, one step at a time.', 'Set a larger grind number on the screen, one step at a time.'];
  const KNOB = ['把机器上的研磨旋钮往细的方向调一格。', '把机器上的研磨旋钮往粗的方向调一格。', 'Turn the grind setting on the machine one step finer.', 'Turn the grind setting on the machine one step coarser.'];
  const MENU = ['在屏幕菜单里找 SHOT TEMP。', 'Look for SHOT TEMP in the menu.'], LEVELS = ['有低、中、高三档。', 'There are three levels: low, medium and high.'];
  const MACHINES = {
    bes450: ['BES450', { dose: D19, warm: RINSE, clean: 'screen' }],
    bes500: ['BES500', { dose: D19, warm: RINSE, clean: 'clean' }],
    bes870: ['BES870', { dose: D19, dial: NUM, wall: WALL('brew.wall'), warm: RINSE, clean: 'clean', temp: ['在 Advanced Temperature Mode 里调，每按一次变 2°F。', 'Use Advanced Temperature Mode. Each press changes it by 2°F.'] }],
    bes878: ['BES878', { dose: D19, dial: KNOB, wall: WALL('brew.wall'), warm: RINSE, clean: 'clean', temp: MENU }],
    bes880: ['BES880', { dose: D19, dial: TOUCH, wall: WALL('brew.wall'), warm: RINSE, clean: 'clean', temp: ['在屏幕的 Settings（设置）里调。', 'It is under Settings on the screen.'] }],
    bes920: ['BES920', { wall: WALL('brew.wall'), warm: RINSE, clean: 'clean', temp: ['按 MENU，直到 SHOT TEMP 闪，再按上下键。', 'Press MENU until SHOT TEMP flashes, then use the arrows.'],
      test: ['brew.empty', ['装上空的双层粉碗，按 MANUAL。压力表过得了 5 bar 吗？', '粉碗里不放咖啡粉。下面放一个杯子，水很烫。'], ['Fit the empty dual wall basket and press MANUAL. Does the gauge pass 5 bar?', 'No coffee in the basket. Put a cup underneath. The water is very hot.'], '过了 5 bar', 'It passes 5 bar'] }],
    ec260: [['stilosaman', 'dlstioff'], { warm: RUN, rinse: 1, clean: 'screen', cool: ['taste.burnt', 'purge', ...AFTER] }],
    ec685: ['ec685man', { warm: RUN, clean: 'screen', temp: LEVELS }],
    ec9155: ['arte', { dial: KNOB, warm: RUN, clean: 'screen', temp: LEVELS }],
    e24: ['e24', { warm: STAY, clean: 'clean', cool: ['taste.burnt', 'purge', ...AFTER], wall: ['brew.jet', ['看装的是哪种粉碗，跟手柄里的起泡配件要配对。', '“crema perfetta”粉碗要装起泡配件，传统粉碗不装。'], ['Check which basket is in, and match it to the frothing device in the portafilter.', 'The "crema perfetta" basket needs the frothing device. The traditional basket goes without it.']] }],
    silvia: ['silvia', { warm: STAY, clean: 'clean' }],
    anna: ['anna', { warm: STAY, clean: 'clean', temp: ['在温度屏（PID）上调，出厂是 95°C。', 'Use the temperature display (PID). It leaves the factory at 95°C.'] }],
    marax: ['maraxext', { dose: g('14–18', '14–18'), warm: RUN, clean: 'clean', temp: ['用接水盘后面的三挡开关：0 温，I 热，II 更热。', 'Use the three-way switch behind the drip tray: 0 warm, I hot, II extra hot.'],
      test: ['noflow.blind', ['手柄换上盲碗，抬起拨杆。压力表到得了 9 bar 吗？', '盲碗是没有孔的粉碗。看完把拨杆放到底，再慢慢取手柄，水很烫。'], ['Fit the blind basket and lift the lever. Does the gauge reach 9 bar?', 'A blind basket has no holes. Then put the lever fully down and ease the portafilter off. The water is very hot.'], '到了 9 bar', 'It reaches 9 bar'] }],
    bianca: ['biancaext', { warm: STAY, clean: 'clean', temp: ['在小屏幕的第 1 项里调。', 'It is item 1 on the small display.'] }],
    go: ['go', { dose: ['每杯大约放 7–9 克', 'Use about 7–9 g for each cup'], warm: STAY, clean: 'clean', temp: ['在温度屏上调，出厂是 93°C。', 'Use the temperature display. It leaves the factory at 93°C.'] }],
    appartamento: ['rockettca', { warm: STAY, clean: 'clean', cool: ['taste.idle', 'flush', ['机器闲置过 10 分钟，就先放水 2–4 秒，再做一杯。', '闲置后水会过热。先出来的可能是滚水和蒸汽，离远一点。'], ['If the machine has sat idle for 10 minutes, run water for 2–4 seconds first, then make a cup.', 'The water overheats while idle. Boiling water and steam may come first, so keep clear.'], 'coolflush'] }],
    mini: ['mini', { warm: STAY, clean: 'clean' }],
    kes6403: ['kes6403', { dose: g('18–20', '18–20'), wall: WALL('brew.wall'), warm: RUN, clean: 'screen', temp: LEVELS }],
    kes6551: ['kes6551', { dose: g('17–19', '17–19'), dial: KNOB, wall: WALL('brew.wall'), warm: RINSE, clean: 'screen', temp: LEVELS }]
  };
  for (const [id, [manual, o]] of Object.entries(MACHINES)) {
    const says = link => !!LINKS[link] && [].concat(manual).some(m => LINKS[link].at[m]), first = (...links) => links.find(says);
    Object.assign(o, { says, fine: first('noflow.coffee', 'noflow.grind', 'noflow.fine'), much: first('noflow.coffee', 'noflow.full', 'noflow.grind') || 'brew.much', holes: first('noflow.coffee', 'noflow.basket', 'noflow.dirt', 'brew.clog'), oils: first('noflow.oils', 'noflow.foil') });
    F.add({ [id + '/fast']: [manual, fast(o)], [id + '/slow']: [manual, slow(o)], [id + '/taste']: [manual, taste(o)] });
  }
  if (typeof module !== 'undefined') module.exports = F;
})(typeof self !== 'undefined' ? self : this);
