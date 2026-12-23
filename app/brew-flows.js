// Guided checks for the coffee itself, added to those in flows.js: it pours too fast, too slowly, tastes wrong or is not hot, and for a
// loud machine. All 19 machines have the five. The order is the same for all of them; what a manual says differently is given per machine at the bottom.
// Steps that its own manual does not cover use a general source, and the page says so. Nothing here opens the machine.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./flows.js') : root.AtlasFlows;
  const LINKS = (typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks).LINKS;
  const A = typeof module !== 'undefined' ? require('./models.js') : root.Atlas;
  const DUNNO = ['unsure', '不确定', 'Not sure'];
  // Steps tried in the order given: [name, part, drawing, links, [中文, 中文], [English, English], list]. A step that did not help leads to the next.
  const tries = (n, steps, good, still, last) => steps.forEach(([id, part, pic, why, zh, en, list], i) => { n[id] = { kind: 'do', part, pic, why, list, zh, en, to: [[...good, 'solved'], [...still, ...(i + 1 < steps.length ? [steps[i + 1][0], null] : last)]] }; });
  const NEXT = ['一次只改一样，再做一杯比较。', 'Change one thing at a time, then make a cup and compare.'];
  const fresh = why => ['fresh', 'porta', 'beans', [why], ['换一包新鲜的咖啡豆，再做一杯。', '看包装上的烘焙日期。豆子放得太久，咖啡会稀，味道也淡。'], ['Open a fresh bag of beans and make another cup.', 'Check the roast date on the bag. Beans kept too long give thin, dull coffee.']];
  // The one step that has the portafilter off with pressure possibly still behind it.
  const OFF = ['下面放一个杯子，水很烫。', 'Put a cup underneath. The water is very hot.'];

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
  const MACHINE = ['咖啡粉都试过了，可能是机器的压力不够', 'the machine may not reach its pressure, now that the coffee has been ruled out', 'all'];

  // Too slow. With no coffee in the way, a normal flow points to the coffee; a poor one is the "no water" check.
  function slow(o) {
    const n = {}, GOOD = ['yes', '正常了', 'It pours well now'], STILL = ['no', '还是太慢', 'Still too slow'];
    n.bare = { kind: 'ask', part: 'group', pic: 'flush', why: ['brew.bare', 'noflow.vent'], zh: ['先停水，等 1–2 分钟，慢慢取下手柄，再像平时那样出水。水流正常吗？', OFF[0]], en: ['Stop the water, wait 1–2 minutes and ease the portafilter off. Then run water as usual. Does it flow normally?', OFF[1]],
      to: [['yes', '正常', 'Yes, normally', 'coarser', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '也很慢，或没有水', 'Also slow, or no water', 'goto:noflow'], [...DUNNO, 'goto:noflow']] };
    tries(n, [coarser(o),
      ['less', 'porta', 'dose', o.dose ? [o.much, 'brew.dose'] : [o.much], [`少放一点粉，轻一点压，再做一杯。`, o.dose ? `${o.dose[0]}。压平就行，不要用全身的力气。` : '压平就行，不要用全身的力气。'], ['Use a little less coffee, press it more lightly and make another cup.', o.dose ? `${o.dose[1]}. Flat is enough. Do not lean on it.` : 'Flat is enough. Do not lean on it.']],
      ...(o.holes ? [['holes', 'porta', 'holes', [o.holes], ['等粉碗放凉，取出来冲净，再对着光看小孔。', '有小孔不透光，就用细针通开，再做一杯。'], ['Let the basket cool, take it out, rinse it and hold it up to the light.', 'Clear any hole that shows no light with a fine pin, then make another cup.']]] : []),
      ...(o.oils ? [['oils', 'group', 'blind', [o.oils], ['给冲煮头做一次反冲清洁，再做一杯。', '下面有完整步骤。水很烫，先把拨杆放到底，再慢慢取手柄。'], ['Backflush the group head once, then make another cup.', 'The full steps are below. The water is very hot. Put the lever fully down before you ease the portafilter off.'], 'clean']] : [])],
      GOOD, STILL, ['hand', ['咖啡粉和粉碗都试过了，水路或水泵需要检查', 'the water path or the pump, now that the coffee and the basket have been ruled out', 'all']]);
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
    if (o.rinse) tries(n, [['rinse', 'tank', 'flush', ['taste.rinse'], ['刚除过垢，就用清水再冲一遍，再做一杯。', '除垢液没冲净，咖啡会发酸。最近没除过垢，就选“还是酸或淡”。'], ['If you have just descaled, rinse again with clean water and make another cup.', 'Descaler left inside makes coffee taste acid. If you have not descaled lately, choose "Still sour or weak".']]], GOOD, SOUR, ['warm', null]);
    tries(n, [['warm', 'porta', 'warm', [o.says('taste.warm') ? 'taste.warm' : 'taste.cold'], o.warm[0], o.warm[1]], finer(o),
      ['longer', 'porta', 'scale', ['taste.longer'], ['让咖啡多流几秒，杯里多一点，再尝。', '18 克粉大约流出 36 克咖啡，可以拿来对照。'], ['Let the coffee run a few seconds longer, for a slightly bigger cup, and taste it.', 'For comparison, 18 g of ground coffee gives about 36 g in the cup.']],
      ...temp('hotter', 1), fresh(o.says('brew.old') ? 'brew.old' : 'brew.stale')], GOOD, SOUR, ['hand', HOT]);
    if (o.cool) tries(n, [['cool', o.cool[1] === 'purge' ? 'wand' : 'group', o.cool[1], [o.cool[0]], o.cool[2], o.cool[3], o.cool[4]]], GOOD, BITTER, ['time', null]);
    n.time = { kind: 'ask', part: 'porta', pic: 'shottime', why: ['brew.time'], zh: ['这一杯流了多少秒？', '从按下按键算起。做双份时，一般是 25–35 秒。'], en: ['How many seconds did this cup take?', 'Count from pressing the button. A double usually takes 25–35 seconds.'],
      to: [['short', '明显不到 25 秒', 'Clearly under 25', 'finer', ['咖啡粉太粗，水过得太快', 'coffee ground too coarse, so water rushes through']], ['long', '超过 35 秒', 'Over 35', 'coarser', ['咖啡粉太细，水过得太慢', 'coffee ground too fine, so water takes too long']], ['unsure', '差不多，或没计时', 'About right, or not timed', 'shorter']] };
    tries(n, [coarser(o), ['shorter', 'porta', 'scale', ['taste.longer'], ['让咖啡早几秒停，杯里少一点，再尝。', '越到后面流出来的越苦。18 克粉大约对 36 克咖啡。'], ['Stop the coffee a few seconds sooner, for a slightly smaller cup, and taste it.', 'The last part is the most bitter. 18 g of ground coffee goes with about 36 g in the cup.']],
      ...temp('cooler', 0)], GOOD, BITTER, ['wash', null]);
    tries(n, [['wash', 'group', 'soapwash', ['taste.dirty'], ['等机器放凉，洗净手柄和粉碗，再擦净冲煮头。', '旧咖啡油会发苦、发臭。更彻底的清洁，下面有步骤。'], ['Let the machine cool, wash the portafilter and basket, then wipe the group head.', 'Old coffee oil tastes bitter and stale. Steps for a deeper clean are below.'], o.clean], ['beans', ...fresh(o.says('brew.old') ? 'brew.old' : 'brew.stale').slice(1)]], GOOD, ODD, ['hand', HOT]);
    return { start: 'taste', seen: ['porta', '味道不对', 'Tastes wrong'], nodes: n };
  }

  // The coffee is not hot. First coffee or milk, then whether the water itself steams: if it does, the cold parts take the heat away. A cold machine is the "not heating" check.
  // ready / scale = the steps this machine already has in that check. auto = it heats the milk by itself and its milk temperature can be set.
  function mild(o) {
    const n = {}, GOOD = ['yes', '够热了', 'It is hot enough now'], COOL = ['no', '还是不够热', 'Still not hot enough'], HOT = ['温控器或加热部分可能不准，要由维修人员量温度', 'the temperature control or heater, which a technician can measure'], CUP = ['杯子和手柄是凉的', 'a cold cup and portafilter'];
    n.which = { kind: 'ask', part: 'porta', pic: 'shotcool', shots: { shot: 'shotcool', milk: 'milkcool', unsure: 'look' }, why: ['mild.milk', 'mild.cup'], zh: ['哪一种不够热？', '不加奶先尝一口就知道。小心烫。'], en: ['Which one is not hot enough?', 'Taste a sip before the milk goes in. Mind the heat.'],
      to: [['shot', '咖啡本身', 'The coffee itself', 'water'], ['milk', '加了奶才不热', 'Only once the milk is in', 'milk', ['牛奶没有打热', 'milk that was not heated enough']], [...DUNNO, 'water']] };
    n.milk = { kind: 'do', part: 'wand', pic: 'milk', why: ['mild.milk'], zh: [o.auto ? '把奶压在感应点上，再把奶温调高一档，重新打一杯。' : '重新打一杯奶，打到约 60–65°C 再停。', o.auto ? '奶壶要平稳地压住接水盘上的感应点。' : o.says('mild.milk') ? '没有温度计，就一手扶着奶壶，摸着烫手了就停。' : '用厨房温度计量最准。奶不要一次打太多，先放掉蒸汽棒里的水。'], en: [o.auto ? 'Set the jug on the sensor, raise the milk temperature one step and heat a fresh jug.' : 'Heat a fresh jug of milk to about 140–150°F (60–65°C).', o.auto ? 'The jug has to sit flat on the sensor in the drip tray.' : o.says('mild.milk') ? 'No thermometer? Keep a hand on the jug and stop when it feels hot.' : 'A kitchen thermometer is the surest way. Heat less milk at a time, and let the water out of the wand first.'],
      to: [[...GOOD, 'solved', ['牛奶没有打热', 'milk that was not heated enough']], [...COOL, 'water', null]] };
    n.water = { kind: 'ask', part: 'group', pic: 'flush', why: ['mild.pour', 'noflow.vent'], zh: ['等机器热好。刚做过咖啡，先等 1–2 分钟。慢慢取下手柄，放半杯水。水冒热气吗？', '不要用手试水，会烫伤。'], en: ['Let it heat up. If you have just made coffee, wait 1–2 minutes. Ease the portafilter off and run half a cup of water. Does it steam?', 'Do not test the water with your hand, it can burn you.'],
      to: [['hot', '冒热气', 'Yes, it steams', 'warm', CUP], ['cold', '完全是凉的', 'No, it is cold', 'goto:noheat', ['机器没有加热', 'a machine that is not heating']], ['unsure', '只是温的，或不确定', 'Only warm, or not sure', 'ready', ['机器还没热好', 'a machine that is not fully heated']]] };
    tries(n, [['ready', o.ready.part, o.ready.pic, ['cold.warm', 'mild.ready'], o.ready.zh, o.ready.en]], GOOD, COOL, ['warm', null]);
    tries(n, [['warm', 'porta', 'warm', [o.says('taste.warm') ? 'taste.warm' : 'cold.cup'], [o.warm[0][0], '手柄是凉的，水一碰到就降温。'], [o.warm[1][0], 'A cold portafilter cools the water on contact.']],
      ['cup', 'porta', 'warmcup', ['mild.cup'], ['往杯子里倒热水，等半分钟，倒掉，马上做一杯。', '厚杯子更吸热。做好就喝，不要放着。'], ['Fill the cup with hot water, wait half a minute, empty it and make the coffee right away.', 'Thick cups soak up more heat. Drink it soon after it is made.']],
      ...(o.temp ? [['hotter', 'panel', 'temp', ['taste.set', '?mild.up'], ['把咖啡的水温调高一档，再做一杯。', o.temp[0]], ['Set the coffee temperature one step higher and make another cup.', o.temp[1]]]] : []),
      ...(o.scale ? [['descale', 'tank', 'descale', ['cold.scale'], ['很久没除垢，就除垢一次，再做一杯。', '下面有完整步骤。最近刚做过，就选“还是不够热”。'], ['If it has not been descaled for a long time, descale it once and make another cup.', 'The full steps are below. If you did it recently, choose "Still not hot enough".'], 'descale']] : [])], GOOD, COOL, ['hand', HOT]);
    return { start: 'which', seen: ['porta', '咖啡不够热', 'Coffee not hot'], nodes: n };
  }

  // The machine is loud. A knock or a harsh noise is not looked into at home. A steady loud hum starts with water and air.
  // mill = it has a grinder. entry = the library has the answer for a loud grinder.
  function loud(o) {
    const n = {}, GOOD = ['yes', '声音正常了', 'It sounds normal now'], STILL = ['no', '还是很响', 'Still loud'], LOOSE = ['水泵可能松了，或里面有零件坏了。先停用、拔电，送修', 'a loose pump or a broken part inside. Stop using it, unplug it and have it repaired'], WORN = ['水泵可能磨损了。出水也变小，就先停用，送修', 'a worn pump. If less water comes out as well, stop using it and have it repaired'], STONE = ['磨豆机里可能有异物。先停用、拔电，请维修人员清理', 'a foreign object in the grinder. Stop using it, unplug it and have it cleared'];
    n.when = { kind: 'ask', part: 'pump', pic: 'humrun', shots: { run: 'humrun', brief: 'humbrief', harsh: 'humharsh', unsure: 'look' }, why: ['hum.fill', 'hum.loose'], zh: ['最像哪一种声音？', '有焦味、冒烟，或声音很吓人，就先关机、拔电。'], en: ['Which sound is it most like?', 'With a burning smell, smoke or an alarming noise, switch off and unplug it first.'],
      to: [['run', '出水时一直嗡嗡大响', 'Loud humming while water runs', 'tank', ['水泵抽到了空气，或水路不畅', 'a pump that draws air, or a narrowed water path']], ['brief', '只响一阵，或打蒸汽时响', 'Only for a moment, or with steam', 'usual', ['多半是正常的抽水声', 'most likely the normal pump sound']], ['harsh', '金属敲击、刮擦或磨东西', 'Metal knocking, scraping or grinding', o.mill ? 'mill' : 'hand', LOOSE], [...DUNNO, 'tank']] };
    if (o.mill) n.mill = { kind: 'ask', part: 'grinder', pic: 'stone', why: ['hum.stone'], zh: ['是磨咖啡豆的时候响吗？', '先停止研磨。不要把手指伸进去。'], en: ['Does it happen while grinding beans?', 'Stop grinding first, and keep your fingers out.'],
      to: [['yes', '是', 'Yes', o.entry ? 'goto:grindnoise' : 'hand', STONE], ['no', '不是', 'No', 'hand', LOOSE], [...DUNNO, 'hand', LOOSE]] };
    n.usual = { kind: 'do', part: 'pump', pic: 'ear', why: ['hum.fill', '?hum.steam'], zh: ['做一杯咖啡，从头听到尾。声音会自己停，咖啡也正常吗？', '刚开机、补水和打蒸汽时响一阵，是正常的。'], en: ['Make a cup and listen from start to finish. Does the noise stop by itself, and is the coffee normal?', 'A spell of noise at switch-on, while refilling or with steam is normal.'],
      to: [['yes', '会停，咖啡也正常', 'It stops, and the coffee is normal', 'solved', ['正常的抽水声，机器没有坏', 'normal pump noise, not a fault']], ['no', '一直响，或流得比以前小', 'It goes on, or less comes out', 'tank', null]] };
    tries(n, [['tank', 'tank', 'tank', ['hum.tank'], ['水箱装满冷水，放平，压到底，再听一次。', '底部的进水口要对准机器上的接口。'], ['Fill the tank with cold water, set it level, push it all the way in and listen again.', 'The outlet at the bottom has to line up with the machine.']],
      ['air', 'wand', 'purge', ['hum.air'], ['把蒸汽棒对准空杯，放热水或蒸汽，流得稳了就关。', '水和蒸汽很烫，手离远一点。水箱用干过以后，最需要做这一步。'], ['Point the wand into an empty cup and run hot water or steam. Close it once the flow is steady.', 'It is very hot, so keep your hands clear. This matters most after the tank has run dry.']],
      ...(o.scale ? [['descale', 'tank', 'descale', ['hum.scale'], ['很久没除垢，就除垢一次，再听。', '下面有完整步骤。最近刚做过，就选“还是很响”。'], ['If it has not been descaled for a long time, descale it once and listen again.', 'The full steps are below. If you did it recently, choose "Still loud".'], 'descale']] : [])], GOOD, STILL, ['worn', null]);
    n.worn = { kind: 'ask', part: 'group', pic: 'pump', why: ['hum.worn', ...(o.scale ? [] : ['hum.scale'])], zh: ['出水比以前小，或做一杯更慢吗？', '凭感觉就行，不用拆。'], en: ['Does less water come out, or does a cup take longer than before?', 'Go by feel. Nothing needs to come apart.'],
      to: [['yes', '是', 'Yes', 'hand', WORN], ['no', '和以前一样', 'No, same as before', 'hand', o.scale ? ['固定水泵的软垫可能松了或老化。还能用，但要找时间送修', 'worn or loose pump mounts. You can still use it, but have it looked at'] : ['水垢或固定水泵的软垫。还能用，但请经销商或维修点检查', 'scale, or worn pump mounts. You can still use it, but have a dealer or service shop check it']], [...DUNNO, 'hand', o.scale ? ['水泵磨损了，或固定它的软垫松了。出水变小就先停用，送修', 'a worn pump, or loose pump mounts. If less water comes out, stop using it and have it repaired'] : ['水泵、水垢或固定水泵的软垫。出水变小就先停用，送修', 'the pump, scale or the pump mounts. If less water comes out, stop using it and have it repaired']]] };
    return { start: 'when', seen: ['pump', '声音从里面来', 'The noise is in here'], nodes: n };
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
    const cold = F.FLOWS[id + '/noheat'].nodes, kb = A.kbFor(id);
    Object.assign(o, { ready: cold.wait, scale: !!cold.scale, auto: ['bes500', 'bes880'].includes(id), mill: A.partsOf(A.modelOf(id)).includes('grinder'), entry: kb.some(e => e.id === 'grindnoise') });
    F.add({ [id + '/lukewarm']: [manual, mild(o)], [id + '/noise']: [manual, loud(o)] });
    F.add({ [id + '/fast']: [manual, fast(o)], [id + '/slow']: [manual, slow(o)], [id + '/taste']: [manual, taste(o)] });
  }
  if (typeof module !== 'undefined') module.exports = F;
})(typeof self !== 'undefined' ? self : this);
