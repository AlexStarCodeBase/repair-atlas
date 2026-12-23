// Guided checks for the capsule and pod machines in pod-models.js: the reasons behind each step, with the page of the manual they come from.
// auto-flows.js turns the steps into questions; relations.js explains what a reason is.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./pod-models.js') : root.Atlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  const D = '2026-12-23', link = (type, from, to, zh, en, at, general) => ({ type, from, to, zh, en, at, checked: D, tech: null, ...(general && { general }) });
  // The same page of each Keurig guide: use, care, descaling and troubles, service. The K-Supreme Plus Smart guide spreads them over more pages.
  const use = { kmini: 19, kminiplus: 2, kslim: 3, kselect: 3, kelite: 2, ksupreme: 4 }, care = { kmini: 20, kminiplus: 3, kslim: 4, kselect: 4, kelite: 4, ksupreme: 6 }, fix = { kmini: 21, kminiplus: 4, kslim: 5, kselect: 5, kelite: 5, ksupreme: 7 }, scale = { ...fix, ksupreme: 6 }, tray = { ...care, ksupreme: 5 };
  const only = (o, ...keys) => Object.fromEntries(keys.map(k => [k, o[k]]));
  Object.assign(R.LINKS, {
    // Keurig
    'pod.water': link('causes', 'tank', 'pump', '水不够，机器就不开始冲。', 'Without enough water the machine does not start a brew.', fix),
    'pod.handle': link('causes', 'lever', 'panel', '把手没压到底，机器就不能冲。', 'The handle has to be all the way down before it can brew.', { ...use, ...only(fix, 'kselect', 'kelite') }),
    'pod.alllights': link('signals', 'panel', 'panel', '各种杯量和 ICED 的灯全亮时，要拿走胶囊，再按一次电源键。', 'When all size lights and ICED are on, take the pod out and press the power button once.', { kelite: 5 }),
    'pod.needle': link('causes', 'needle', 'pod', '刺针里有咖啡渣，水过不去，咖啡就少。', 'Coffee grounds in the needle hold the water back, so you get less coffee.', fix),
    'pod.grounds': link('causes', 'needle', 'pod', '咖啡渣积在上下两处刺针里，会被冲进杯子。', 'Grounds collect in the needles above and below the pod and wash into the cup.', fix),
    'pod.rinse': link('operates', 'pump', 'needle', '清理刺针后，用两杯清水把松动的渣冲掉。', 'Two brews of plain water flush out what you loosened.', care),
    'pod.punctured': link('causes', 'pod', 'pod', '已经刺破的胶囊，咖啡渣会从盖子上的洞跑出来。', 'With a pod that is already pierced, grounds escape through the holes in its lid.', { ksupreme: 7 }),
    'pod.purge': link('operates', 'panel', 'pump', '按住按键把里面的水放完，机器才能重新开始。', 'Holding the button empties the water left inside, so it can start afresh.', only(fix, 'kmini', 'kminiplus', 'kslim')),
    'pod.seat': link('causes', 'tank', 'pump', '水箱没放好，或冲泡时被动过，水就会不够。', 'If the tank is not seated, or was moved during a brew, the cup comes up short.', { ...only(fix, 'kselect', 'kelite', 'ksupreme'), vertuoplus: 21, vertuonext: 30 }, 'kramount'),
    'pod.overcup': link('causes', 'panel', 'pod', '水比杯子能装的多，就会溢出来。', 'If the brew is larger than the cup, it runs over.', { kmini: 19, vertuoplus: 12, vertuonext: 18, essenza: 12 }, 'ttsize'),
    'pod.overseat': link('causes', 'needle', 'pod', '水箱没放好、刺针堵了或水垢多，出水量会不准。', 'A badly seated tank, a clogged needle or scale can throw the amount off.', {}, 'kover'),
    'pod.shake': link('causes', 'pump', 'shell', '水泵会震动，松动的水箱和旁边的东西会跟着响。', 'The pump vibrates, so a loose tank or anything it touches rattles.', {}, 'kloud'),
    'pod.noiserinse': link('causes', 'pump', 'pod', '新机器里可能有包装碎屑，冲几次清水会安静一些。', 'A new machine can hold bits of packing. A few rinses can quieten it.', {}, 'kloud'),
    'pod.noisescale': link('causes', 'boiler', 'pump', '水垢多了，水泵更吃力，声音更大。', 'With scale inside, the pump works harder and gets louder.', {}, 'kloud'),
    'pod.noiseair': link('causes', 'pump', 'spout', '水路里有空气，水泵会响，却不出水。', 'With air in the water path the pump is loud but no water comes.', {}, 'nesair'),
    'pod.noiseclean': link('operates', 'spout', 'shell', '有人清洁里面以后，声音变小了。', 'Cleaning the inside has made some machines quieter.', {}, 'ttnoise'),
    'pod.holder': link('causes', 'pod', 'pod', '胶囊座脏了，咖啡就流不畅。', 'A dirty pod holder slows the coffee.', only(fix, 'kmini', 'kminiplus', 'kslim', 'ksupreme'), 'kramount'),
    'pod.funnel': link('causes', 'pod', 'pod', '漏斗经常洗，咖啡才新鲜。', 'Washing the funnel often keeps the coffee fresh.', only(care, 'kmini', 'kminiplus', 'kslim', 'ksupreme')),
    'pod.scale': link('causes', 'boiler', 'pump', '水垢堵住水路，咖啡就出得少、出得慢。', 'Limescale narrows the water path, so less coffee comes and it comes slowly.', { ...scale, ksupreme: 7, vertuoplus: 21, vertuonext: 30, essenza: 16 }),
    'pod.warm': link('causes', 'pod', 'pod', '杯子和管路是冷的，第一杯就不够热。', 'With a cold mug and cold pipes, the first cup is not hot enough.', {}, 'ttwarm'),
    'pod.warmweak': link('causes', 'boiler', 'pod', '机器没热透，咖啡喝起来又淡又平。', 'Before the machine is warm, coffee tastes flat and weak.', {}, 'ttwarm'),
    'pod.temp': link('operates', 'panel', 'boiler', '冲泡温度可以自己调。', 'You can set the brew temperature yourself.', { kelite: 3, ksupreme: 4 }),
    'pod.circuit': link('causes', 'power', 'panel', '和别的电器共用一路电，电不够，机器就不正常。', 'If other appliances overload the same circuit, the machine may not work properly.', fix),
    'pod.scalecold': link('causes', 'boiler', 'pod', '水垢太多，水就热不好。', 'With too much scale, the water does not heat well.', { vertuoplus: 21, vertuonext: 30, essenza: 16 }, 'mealcold'),
    'pod.size': link('causes', 'panel', 'pod', '水越多，咖啡越淡。', 'The more water you use, the weaker the coffee.', {}, 'ttsize'),
    'pod.strong': link('operates', 'panel', 'pod', '机器有加浓设置。', 'The machine has a setting for stronger coffee.', { kminiplus: 2, kselect: 3, kelite: 3, ksupreme: 4 }),
    'pod.level': link('causes', 'pod', 'lever', '胶囊没放平，针就刺不正。', 'The needle cannot pierce a pod properly if it does not sit level.', {}, 'trlevel'),
    'pod.holderfit': link('operates', 'pod', 'lever', '胶囊座要对准两条筋，从上面按到位。', 'The pod holder has to line up with its two ribs and snap in from the top.', care),
    'pod.fivehole': link('causes', 'pod', 'lever', '旧款滤杯的盖子对不上针，机器就合不上。', 'The lid of an older refillable filter does not match the needles, so the machine will not close.', { ksupreme: 7 }),
    'pod.tray': link('causes', 'tray', 'shell', '接水盘只能装约 240 毫升，满了会溢出来。', 'The drip tray holds only about 8 oz and then spills over.', tray),
    'pod.max': link('causes', 'tank', 'shell', '加水不能超过 MAX 线。', 'The water must not go above the MAX line.', { kmini: 19 }),
    'pod.upright': link('causes', 'shell', 'shell', '机器放倒，里面水箱的水会流出来。', 'If the machine lies down, water leaks from the tank inside.', { kselect: 6, kelite: 6 }),
    'pod.frozen': link('causes', 'shell', 'power', '冻过的机器要先放到室温。', 'A machine that has been below freezing has to warm up first.', { kmini: 22, kminiplus: 5, kslim: 6, kselect: 6, kelite: 6, ksupreme: 7 }),
    'pod.taste': link('causes', 'tank', 'pod', '水里有漂白味或矿物味，咖啡也会有。', 'If the water tastes of chlorine or minerals, so does the coffee.', { kmini: 22, kminiplus: 5, kslim: 6, kselect: 6, kelite: 6, ksupreme: 7 }),
    // All of them
    'pod.autooff': link('operates', 'board', 'power', '一段时间不用，机器会自己关机。', 'After a while without use, the machine switches itself off.', { ...fix, vertuoplus: 14, vertuonext: 21, essenza: 12 }),
    'pod.tank': link('causes', 'tank', 'pump', '水箱空了或没放好，机器就没有水可用。', 'With the tank empty or not seated, the machine has no water to use.', { ...only(fix, 'kselect', 'kelite', 'ksupreme'), kslim: 3, vertuoplus: 21, vertuonext: 30, essenza: 16 }),
    'pod.cord': link('signals', 'power', 'power', '电源线或插头坏了，不能再用。', 'With a damaged cord or plug, do not use the machine.', { vertuoplus: 3, vertuonext: 5, essenza: 3 }),
    // Nespresso
    'pod.lock': link('causes', 'lever', 'panel', '把手没往左锁紧，机器不会开始。', 'It does not start until the handle is locked to the left.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.capsule': link('causes', 'pod', 'spout', '胶囊用过、压坏或放错，机器不出咖啡。', 'With a used, damaged or badly placed capsule, no coffee comes.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.code': link('operates', 'pod', 'panel', '机器读胶囊边上的条码，来决定用多少水。', 'The machine reads the code on the capsule to choose the amount of water.', { vertuoplus: 13, vertuonext: 20 }, 'neshow'),
    'pod.flush': link('causes', 'spout', 'spout', '里面剩下的咖啡会挡住水，清洁程序能冲掉。', 'Leftover coffee inside gets in the way, and the cleaning cycle flushes it out.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.twice': link('causes', 'spout', 'spout', '杯子里有渣，要连做两次清洁程序。', 'For grounds in the cup, the cleaning cycle has to run twice.', { vertuoplus: 22, vertuonext: 30 }),
    'pod.wipe': link('operates', 'spout', 'spout', '咖啡出口要经常用湿布擦。', 'The coffee outlet should be wiped often with a damp cloth.', { vertuoplus: 17, vertuonext: 25 }),
    'pod.air': link('causes', 'tank', 'pump', '水路里有空气，水就出不来。不放胶囊冲一次，可以把它赶出去。', 'Air in the water path holds the water back. Running it without a capsule pushes the air out.', { nesfaq: ['nesfaq'] }),
    'pod.prime': link('causes', 'pump', 'spout', '新机器要先用温水冲过，才会出水。', 'A new machine has to be run with warm water first.', { essenza: 16 }),
    'pod.onlywater': link('signals', 'pod', 'spout', '放了胶囊还只出清水，就要找客服。', 'If only water comes out with a capsule in place, support has to look at it.', { essenza: 16 }),
    'pod.kind': link('causes', 'pod', 'spout', '流得快慢和咖啡的种类有关。', 'How fast it flows depends on the kind of coffee.', { essenza: 16 }),
    'pod.volume': link('causes', 'panel', 'pump', '杯量改过以后，机器会一直照新的做。', 'Once a cup size has been changed, the machine keeps using it.', { vertuoplus: 14, vertuonext: 21, essenza: 12 }),
    'pod.mode': link('signals', 'panel', 'spout', '只流清水，说明机器在清洁、除垢或排水。', 'If only water runs, the machine is cleaning, descaling or emptying itself.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.restart': link('operates', 'power', 'board', '断电 10 秒，机器会重新开始。', 'Unplugging it for 10 seconds restarts the machine.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.cup': link('causes', 'spout', 'spout', '冷杯子会让咖啡变凉。', 'A cold cup cools the coffee.', { vertuoplus: 21, vertuonext: 30, essenza: 16 }),
    'pod.lockeject': link('causes', 'pod', 'lever', '旧胶囊要先弹出来，才能放新的。', 'The used capsule has to drop out before a new one goes in.', { vertuoplus: 13, vertuonext: 22 }),
    'pod.call': link('signals', 'pod', 'pod', '胶囊卡住时，要关机拔电，找 Nespresso 处理。', 'If a capsule is stuck, switch off, unplug and call Nespresso.', { vertuoplus: 3, vertuonext: 6 }),
    'pod.bin': link('causes', 'used', 'lever', '废胶囊盒只能装 5–6 颗，满了就掉不下去。', 'The capsule container holds 5–6. When it is full, nothing more can drop.', { essenza: 9 }),
    'pod.stuck': link('causes', 'pod', 'lever', '胶囊歪了或还很烫时，会卡住把手。', 'A capsule that is tilted or still hot can jam the lever.', {}, 'nesstuck'),
    'pod.traybin': link('causes', 'tray', 'shell', '接水盘满了，水会流到台面上。', 'A full drip tray spills onto the counter.', {}, 'tray'),
    'pod.leaktank': link('causes', 'tank', 'shell', '漏水时，先看水箱有没有放好。', 'When it leaks, first check that the water tank is seated.', { vertuoplus: 21, vertuonext: 30 }),
    'pod.leakcapsule': link('causes', 'pod', 'used', '胶囊没放正，水会漏进废胶囊盒。', 'If the capsule is not placed correctly, water leaks into the capsule container.', { essenza: 16 }),
    'pod.headwater': link('causes', 'pod', 'shell', '清洁或除垢时，机头里会积一点水。', 'Some water can collect in the head during cleaning or descaling.', { vertuonext: 25 }),
    'pod.fresh': link('operates', 'tank', 'pump', '水箱要冲净，换新鲜的饮用水。', 'Rinse the tank and use fresh drinking water.', { vertuoplus: 17, vertuonext: 24, essenza: 10 }),
    'pod.lungo': link('operates', 'panel', 'pump', '不放胶囊按 Lungo 键，可以冲洗机器。', 'Pressing Lungo without a capsule rinses the machine.', { essenza: 10 })
  });

  const GOOD = { pnocoffee: ['出咖啡了', 'Coffee flows now'], pwater: ['提示消失了', 'The warning is gone'], ppartial: ['杯子满了', 'The cup is full now'], poverflow: ['不溢了', 'No more overflow'], pnoise: ['不吵了', 'It is quiet again'], pgrounds: ['没有渣了', 'No more grounds'], pcold: ['够热了', 'Hot enough now'], pweak: ['浓了', 'Stronger now'], pstuck: ['好了', 'That worked'], pleak: ['不漏了', 'It is dry now'], ppower: ['能开机了', 'It turns on now'], ptaste: ['没有怪味了', 'It tastes fine now'] };
  const BAD = { pnocoffee: ['还是不行', 'Still no coffee'], pwater: ['还在提示', 'It still asks for water'], ppartial: ['还是不满', 'Still short'], poverflow: ['还是溢出来', 'Still overflows'], pnoise: ['还是很响', 'Still loud'], pgrounds: ['还是有渣', 'Still grounds'], pcold: ['还是不够热', 'Still not hot enough'], pweak: ['还是很淡', 'Still weak'], pstuck: ['还是不行', 'Still stuck'], pleak: ['还在漏', 'Still leaking'], ppower: ['还是没反应', 'Still nothing'], ptaste: ['还有怪味', 'Still tastes odd'] };
  const HERE = ['pod', '胶囊放在这里', 'The pod goes here'], SEEN = { pnocoffee: HERE, pwater: ['tank', '水箱在这里', 'The water tank is here'], ppartial: HERE, poverflow: HERE, pnoise: ['shell', '声音从里面来', 'The noise is inside'], pgrounds: HERE, pcold: HERE, pweak: HERE, pstuck: ['lever', '把手在这里', 'The handle is here'], pleak: ['tray', '先看这里有没有水', 'Look for water here first'], ppower: ['panel', '按了没反应', 'No response here'], ptaste: ['tank', '水箱在这里', 'The water tank is here'] };
  F.add(F.fromSteps(A.PODS.GUIDED, { GOOD, BAD, SEEN }));
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
