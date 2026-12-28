// Guided checks for the bean-to-cup machines in auto-models.js: the reasons behind each step, with the page of the manual they come from,
// and the questions built from the same steps as the plain lists. relations.js explains what a reason is, flows.js how the answers lead on.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./auto-models.js') : root.Atlas, F = node ? require('./flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  const D = '2026-12-22', link = (type, from, to, zh, en, at, general) => ({ type, from, to, zh, en, at, checked: D, tech: null, ...(general && { general }) });
  Object.assign(R.LINKS, {
    'auto.tank': link('causes', 'tank', 'spout', '水箱没水或没装好，机器就不做咖啡。', 'With the water tank empty or not seated, the machine makes no coffee.', { ph3200: 18, ph4300: 22, ph5500: 16, evo: 39, dinamica: 21, jurae8: 31 }),
    'auto.filter': link('causes', 'tank', 'spout', '滤芯没泡好，或用了超过 3 个月，会把水堵住。', 'A filter that was not soaked properly, or is over 3 months old, can block the water.', { ph3200: 21, ph4300: 26, ph5500: 19 }),
    'auto.filterair': link('causes', 'tank', 'pump', '滤芯没泡透，机器会吸进空气，声音很大，也出不了咖啡。', 'If the filter was not soaked, the machine draws in air. It gets loud and cannot brew.', { ph3200: 15, ph4300: 28, ph5500: 21 }),
    'auto.fine': link('causes', 'grinder', 'spout', '咖啡磨得太细，水过不去，就只滴几滴或不出来。', 'Coffee ground too fine holds the water back, so it only drips or stops.', { ph3200: 21, ph4300: 26, ph5500: 19, evo: 41, dinamica: 24, jurae8: 32, magenta: 33 }),
    'auto.coarse': link('causes', 'grinder', 'spout', '咖啡磨得太粗，咖啡就稀。', 'Coffee ground too coarse makes a thin cup.', { ph3200: 20, ph4300: 25, ph5500: 18, evo: 41, dinamica: 24, magenta: 33 }, 'shots'),
    'auto.spout': link('causes', 'spout', 'spout', '咖啡出口的小孔堵了，咖啡就出不来。', 'Blocked holes in the spout stop the coffee.', { ph3200: 21, ph4300: 26, ph5500: 19, evo: 41, dinamica: 24, magenta: 33 }),
    'auto.dirty': link('causes', 'brewer', 'spout', '冲泡组件脏了，咖啡就出得慢或不出。', 'A dirty brew group slows or stops the coffee.', { ph3200: 21, ph4300: 26, ph5500: 19 }),
    'auto.chute': link('causes', 'chute', 'brewer', '粉道堵了，磨好的咖啡粉就落不下去。', 'If the coffee duct is blocked, the ground coffee cannot drop through.', { ph3200: 21, ph4300: 26, ph5500: 19, magenta: 31 }),
    'auto.funnel': link('causes', 'chute', 'spout', '咖啡粉口堵了，咖啡就做不好，机器也可能报警。', 'A clogged ground coffee funnel spoils the coffee and can set off a warning.', { evo: 41, dinamica: 22 }),
    'auto.thinchute': link('causes', 'chute', 'spout', '粉口堵了，落下去的粉不够，咖啡就很稀。', 'A clogged chute lets too little coffee through, and the cup is watery.', { evo: 41, magenta: 33 }),
    'auto.scale': link('causes', 'boiler', 'spout', '水垢堵住水路，咖啡就出得慢。', 'Limescale narrows the water path and slows the coffee.', { ph3200: 21, ph4300: 26, ph5500: 19, jurae8: 32, magenta: 33 }),
    'auto.wait': link('signals', 'board', 'panel', '机器发现里面有杂质，会先停一下，等它恢复再选。', 'When it detects residue inside, the machine pauses. Wait, then choose the drink again.', { evo: 41, dinamica: 24 }),
    'auto.air': link('causes', 'tank', 'pump', '水路里有空气或没有水，机器就送不出水。', 'With air in the water path, or no water in it, the machine cannot deliver any.', { ph3200: 18, ph4300: 23, ph5500: 16, evo: 40, dinamica: 22, magenta: 31 }),
    'auto.airnoise': link('causes', 'tank', 'pump', '水箱没推到底，吸进空气，声音就会变大。', 'If the tank is not fully in, the machine draws in air and gets louder.', { ph3200: 23, ph4300: 28, ph5500: 21 }, 'noise'),
    'auto.adjust': link('causes', 'grinder', 'spout', '机器刚开始用或换了豆子，要做几杯才能自己调好。', 'A new machine, or new beans, needs a few cups before it has adjusted itself.', { ph3200: 20, ph4300: 25, ph5500: 18, evo: 30, magenta: 33 }),
    'auto.strength': link('operates', 'panel', 'grinder', '咖啡浓度可以在机器上选。', 'You can choose the strength of the coffee on the machine.', { ph3200: 8, ph4300: 13, ph5500: 9, evo: 30, dinamica: 11, jurae8: 19, magenta: 22 }),
    'auto.stale': link('causes', 'grinder', 'spout', '豆子开封太久，味道就淡了。', 'Beans that have been open too long lose their taste.', { evo: 41 }),
    'auto.beansold': link('causes', 'grinder', 'spout', '豆子放得太久，咖啡就又淡又稀。', 'Old beans make dull, thin coffee.', {}, 'shots'),
    'auto.lube': link('causes', 'brewer', 'spout', '冲泡组件脏了或缺润滑，咖啡会变稀。', 'A brew group that is dirty or needs grease makes watery coffee.', { ph3200: 20, ph4300: 25, ph5500: 18 }),
    'auto.cup': link('causes', 'spout', 'spout', '冷杯子会让咖啡变凉。', 'A cold cup cools the coffee.', { ph3200: 21, ph4300: 25, ph5500: 19, evo: 40, dinamica: 24, magenta: 17 }, 'wll'),
    'auto.idle': link('causes', 'boiler', 'spout', '停了 2–3 分钟没做咖啡，里面的管路就凉了。', 'After 2–3 minutes without a coffee, the pipes inside have cooled.', { evo: 40, dinamica: 24 }),
    'auto.temp': link('causes', 'panel', 'boiler', '温度设得低，咖啡就不够热。', 'With the temperature set low, the coffee is not hot enough.', { ph3200: 20, ph4300: 25, ph5500: 18, evo: 40, dinamica: 24, magenta: 33 }),
    'auto.tempset': link('operates', 'panel', 'boiler', '每种饮品的温度都可以单独调。', 'The temperature can be set for each drink.', { jurae8: 19 }),
    'auto.milkcool': link('causes', 'milk', 'spout', '加了奶，不管冷热，咖啡都会变凉一些。', 'Milk always cools the coffee, whether it is hot or cold.', { ph3200: 21, ph4300: 25, ph5500: 19 }),
    'auto.scalecold': link('causes', 'boiler', 'spout', '该除垢了，咖啡也会不够热。', 'Coffee can also run cool when descaling is due.', { evo: 40 }),
    'auto.milkkind': link('causes', 'milk', 'milk', '牛奶不够凉，或种类不合适，就打不好奶泡。', 'Milk that is not cold enough, or the wrong kind, does not froth well.', { ph3200: 22, ph4300: 27, ph5500: 20, evo: 41, dinamica: 25, jurae8: 13, magenta: 19 }),
    'auto.milkdirty': link('causes', 'milk', 'milk', '奶泡器里有奶渍，就打不出奶泡。', 'Dried milk in the frother stops it from making foam.', { ph3200: 22, ph4300: 26, ph5500: 20, evo: 41, dinamica: 25, jurae8: 32, magenta: 33 }),
    'auto.milkfit': link('causes', 'milk', 'milk', '奶泡器的零件没装紧，就打不出奶泡。', 'The frother makes no foam if its parts are not fitted properly.', { ph3200: 22, ph4300: 26, ph5500: 20, magenta: 33 }),
    'auto.milkhole': link('causes', 'milk', 'milk', '奶或水垢堵住小孔，蒸汽就出不来。', 'Milk or scale in the small holes blocks the steam.', { ph3200: 14, evo: 37, jurae8: 32, magenta: 33 }),
    'auto.milkdeep': link('operates', 'milk', 'milk', '奶泡器伸进牛奶约 1 厘米，最容易打出奶泡。', 'The frother works best about 1 cm (½ in) deep in the milk.', { ph3200: 9 }),
    'auto.steamknob': link('operates', 'milk', 'milk', '蒸汽旋钮要拧到底，才有蒸汽。', 'The steam knob has to be turned as far as it goes.', { evo: 31 }),
    'auto.milkdial': link('causes', 'milk', 'milk', '奶壶上的旋钮位置不对，奶泡就少。', 'With the dial in the wrong position there is little froth.', { dinamica: 25 }),
    'auto.milknozzle': link('causes', 'milk', 'milk', '接奶壶的接口脏了，奶泡就不好。', 'A dirty connection nozzle spoils the froth.', { dinamica: 25 }),
    'auto.milkpipe': link('part_of', 'milk', 'milk', '奶管和出奶嘴用旧了要换，大约每 3 个月一次。', 'The milk pipe and spout wear out and are due about every 3 months.', { jurae8: 21 }),
    'auto.stuckout': link('causes', 'brewer', 'brewer', '组件停的位置不对，就取不出来。关机再开，它会回到原位。', 'If the group stopped in the wrong position it will not come out. Switching off and on moves it back.', { ph3200: 20, ph4300: 24, ph5500: 18, magenta: 32 }),
    'auto.stuckin': link('causes', 'brewer', 'brewer', '组件的位置没对好，就装不进去。', 'The group will not go in unless it is set to the right position.', { ph3200: 20, ph4300: 25, ph5500: 18, magenta: 33 }),
    'auto.stuckon': link('causes', 'panel', 'brewer', '机器没有关机，冲泡组件就取不出来。', 'The brew group cannot come out while the machine is on.', { evo: 41, dinamica: 16 }),
    'auto.stucklever': link('causes', 'brewer', 'brewer', '组件太高装不进去时，压一下两个小杆就对了。', 'If the group is hard to insert, pressing its two levers sets it right.', { evo: 38, dinamica: 17 }),
    'auto.pucksoff': link('causes', 'pucks', 'panel', '机器关着时倒渣，它不会重新计数，灯就一直亮。', 'If you empty it while the machine is off, the count does not reset and the light stays on.', { ph3200: 19, ph4300: 24, ph5500: 17, jurae8: 20, magenta: 32 }),
    'auto.pucksday': link('signals', 'pucks', 'panel', '要在机器开着时清空渣盒。清空之前，机器不做咖啡。', 'Empty the container with the machine on. Until then it makes no coffee.', { evo: 36, dinamica: 15 }),
    'auto.pucksdays': link('signals', 'pucks', 'panel', '第一杯之后 72 小时，渣盒没满也会提示。', 'It also asks 72 hours after the first coffee, even if it is not full.', { evo: 36, dinamica: 15 }),
    'auto.trays': link('causes', 'tray', 'panel', '渣盒或接水盘没装好，机器会报警。', 'The machine warns you when the grounds container or drip tray is not in place.', { ph3200: 18, evo: 40, dinamica: 21, jurae8: 31 }, 'on'),
    'auto.leaktray': link('causes', 'tray', 'shell', '接水盘太满，水会流到台面上。', 'An overfull drip tray spills onto the counter.', { ph3200: 22, ph4300: 27, ph5500: 20, dinamica: 16, magenta: 34 }, 'bottom'),
    'auto.leaktank': link('causes', 'tank', 'shell', '水箱没推到底，看起来就像机器在漏水。', 'If the tank is not fully in, the machine can seem to leak.', { ph3200: 22, ph4300: 27, ph5500: 20 }),
    'auto.leaklevel': link('causes', 'shell', 'tray', '机器没放平，接水盘会溢出来。', 'On a surface that is not level, the drip tray overflows.', { ph3200: 22, ph4300: 27, ph5500: 20, jurae8: 10, magenta: 7 }),
    'auto.leakgrille': link('causes', 'tray', 'shell', '接水盘的格栅没装回，水和蒸汽会跑到台面上。', 'Without the drip tray grille, water and steam reach the counter.', { evo: 41 }),
    'auto.leaklatte': link('causes', 'milk', 'tray', '奶壶和框架没扣紧，牛奶会从底下漏出来。', 'If the milk container is not clipped into its frame, milk leaks from the bottom.', { ph3200: 22, ph4300: 27, ph5500: 20 }),
    'auto.leakbrewer': link('causes', 'brewer', 'shell', '冲泡组件脏了或堵了，也会像漏水。', 'A dirty or clogged brew group can also look like a leak.', { ph3200: 22, ph4300: 27, ph5500: 20 }),
    'auto.cord': link('signals', 'power', 'power', '电源线或插头坏了，不能再用，要找厂家处理。', 'With a damaged cord or plug, do not use the machine. The maker has to deal with it.', { evo: 27, dinamica: 5, jurae8: 11, magenta: 6 }),
    'auto.plug': link('causes', 'power', 'panel', '插头没插好，机器就开不了。', 'If it is not plugged in properly, it will not come on.', { evo: 40, dinamica: 24, magenta: 32 }),
    'auto.mainswitch': link('causes', 'power', 'panel', '背后的总开关没开，机器就没反应。', 'With the main switch at the back off, nothing happens.', { dinamica: 24 }),
    'auto.hold': link('causes', 'panel', 'panel', '电源键按得太短，机器不会开。', 'A power button pressed too briefly does not switch it on.', { magenta: 32 }),
    'auto.tankscale': link('causes', 'tank', 'panel', '水箱里水垢太多，机器就看不准有没有水。', 'With heavy limescale in the tank, the machine misreads the water level.', { jurae8: 32 }),
    'auto.wetpuck': link('causes', 'grinder', 'pucks', '磨得太粗，咖啡渣就又湿又散，咖啡也淡。', 'With too coarse a grind the used coffee is wet and loose, and the cup is thin.', {}, 'dlpucks'),
    'auto.wetdose': link('causes', 'grinder', 'pucks', '粉太少，压出来的饼就又薄又湿。', 'Too little coffee makes thin, wet pucks.', {}, 'dlpucks'),
    'auto.wetempty': link('signals', 'pucks', 'grinder', '看新做的咖啡渣，才知道磨得对不对。', 'Fresh pucks show whether the grind is right.', {}, 'dlpucks'),
    'auto.wrongbeans': link('causes', 'grinder', 'grinder', '豆仓只能放烘好的咖啡豆，别的东西会弄坏或堵住磨豆机。', 'Only roasted beans belong in the hopper. Anything else can clog or damage the grinder.', { jurae8: 7, magenta: 7, evo: 30 }, 'oilybeans'),
    'auto.oily': link('causes', 'grinder', 'grinder', '油多的豆子会粘住磨豆机，换不油的豆子能带走油。', 'Oily beans stick in the grinder. Drier beans help carry the oil out.', {}, 'oilybeans'),
    'auto.powder': link('operates', 'chute', 'brewer', '咖啡粉有自己的入口，不经过磨豆机。', 'Ground coffee has its own opening and skips the grinder.', { ph3200: 9, ph4300: 13, ph5500: 8, jurae8: 19, dinamica: 15, magenta: 18, evo: 30 }),
    'auto.stone': link('causes', 'grinder', 'grinder', '磨豆机里有石子等异物，声音会特别大。', 'A foreign object in the grinder makes it very loud.', { jurae8: 32, dlgrind: ['dlgrind'] }, 'kanoise'),
    'auto.noisebrewer': link('causes', 'brewer', 'brewer', '声音和平时不一样，冲泡组件可能要清洗和上油。', 'If the sound changes, the brew group may need cleaning and grease.', { ph3200: 23, ph4300: 28, ph5500: 21 }),
    'auto.sour': link('causes', 'grinder', 'spout', '磨得太粗，咖啡没冲够，就会发酸。', 'With too coarse a grind the coffee is under-extracted and sour.', {}, 'sourbit'),
    'auto.sourcold': link('causes', 'boiler', 'spout', '水温偏低，咖啡也会发酸。', 'Water that is too cool also makes sour coffee.', {}, 'sourbit'),
    'auto.bitter': link('causes', 'grinder', 'spout', '磨得太细，咖啡冲过头，就会发苦。', 'With too fine a grind the coffee is over-extracted and bitter.', {}, 'sourbit')
  });

  const GOOD = { anocoffee: ['出咖啡了', 'Coffee flows now'], aweak: ['浓了', 'Stronger now'], acold: ['够热了', 'Hot enough now'], amilk: ['有奶泡了', 'It froths now'], astuck: ['好了', 'That worked'], apucks: ['灯灭了', 'The light is off'], awetpucks: ['成饼了', 'They hold together'], ahopper: ['正常磨豆了', 'It grinds normally'], aleak: ['不漏了', 'It is dry now'], apower: ['能开机了', 'It turns on now'], awater: ['出水了', 'Water flows now'], anoise: ['正常了', 'It sounds normal'], ataste: ['好喝了', 'It tastes right'] };
  const BAD = { anocoffee: ['还是不出，或很慢', 'Still nothing, or slow'], aweak: ['还是很稀', 'Still weak'], acold: ['还是不够热', 'Still not hot enough'], amilk: ['还是没有奶泡', 'Still no foam'], astuck: ['还是不行', 'Still stuck'], apucks: ['灯还亮着', 'Still on'], awetpucks: ['还是很湿', 'Still wet'], ahopper: ['还没好', 'Not yet'], aleak: ['还在漏', 'Still leaking'], apower: ['还是没反应', 'Still nothing'], awater: ['还是不行', 'Still no water'], anoise: ['还是很响', 'Still loud'], ataste: ['还是不对', 'Still off'] };
  const SEEN = { anocoffee: ['spout', '咖啡从这里出来', 'Coffee comes out here'], aweak: ['spout', '咖啡从这里出来', 'Coffee comes out here'], acold: ['spout', '咖啡从这里出来', 'Coffee comes out here'], amilk: ['milk', '奶泡在这里打', 'Milk is frothed here'], astuck: ['brewer', '冲泡组件在这里', 'The brew group is here'], apucks: ['pucks', '咖啡渣掉在这里', 'Used coffee drops here'], awetpucks: ['pucks', '咖啡渣掉在这里', 'Used coffee drops here'], ahopper: ['grinder', '豆仓在这里', 'The bean hopper is here'], aleak: ['tray', '先看这里有没有水', 'Look for water here first'], apower: ['panel', '按了没反应', 'No response here'], awater: ['tank', '水箱在这里', 'The water tank is here'], anoise: ['shell', '声音从里面来', 'The noise is inside'], ataste: ['spout', '咖啡从这里出来', 'Coffee comes out here'] };
  // What was behind the problem when a step solves it, by the reason of that step.
  const FOUND = {
    'auto.tank': ['水箱没水或没装好', 'an empty or badly seated tank'],
    'auto.filter': ['滤芯没泡好，或该换了', 'a filter that was not soaked or is due for a change'],
    'auto.filterair': ['滤芯没泡透，吸进了空气', 'a filter that was not soaked and let air in'],
    'auto.fine': ['咖啡磨得太细', 'coffee ground too fine'],
    'auto.coarse': ['咖啡磨得太粗', 'coffee ground too coarse'],
    'auto.spout': ['咖啡出口堵了', 'a blocked coffee spout'],
    'auto.dirty': ['冲泡组件脏了', 'a dirty brew group'],
    'auto.chute': ['粉道堵了', 'a blocked coffee duct'],
    'auto.funnel': ['咖啡粉口堵了', 'a clogged ground coffee funnel'],
    'auto.thinchute': ['粉口堵了，粉落得不够', 'a clogged chute that let too little coffee through'],
    'auto.scale': ['水垢堵住水路', 'limescale in the water path'],
    'auto.wait': ['机器发现杂质，暂停了一下', 'a pause after the machine detected residue'],
    'auto.air': ['水路里有空气', 'air in the water path'],
    'auto.airnoise': ['水箱没推到底，吸进了空气', 'a tank that was not fully in and let air in'],
    'auto.adjust': ['机器还在自己调整', 'the machine still adjusting itself'],
    'auto.strength': ['浓度设得太低', 'a strength setting that was too low'],
    'auto.stale': ['豆子不新鲜', 'stale beans'],
    'auto.beansold': ['豆子不新鲜', 'stale beans'],
    'auto.lube': ['冲泡组件脏了', 'a dirty brew group'],
    'auto.cup': ['杯子是冷的', 'a cold cup'],
    'auto.idle': ['机器停了一会儿，管路凉了', 'pipes that cooled while the machine stood idle'],
    'auto.temp': ['温度设得太低', 'a temperature setting that was too low'],
    'auto.tempset': ['温度设得太低', 'a temperature setting that was too low'],
    'auto.milkcool': ['牛奶让咖啡变凉了', 'milk cooling the coffee'],
    'auto.scalecold': ['水垢太多', 'too much limescale'],
    'auto.milkkind': ['牛奶不够凉，或种类不合适', 'milk that was too warm or the wrong kind'],
    'auto.milkdirty': ['奶泡器里有奶渍', 'dried milk in the frother'],
    'auto.milkfit': ['奶泡器没有装紧', 'a frother that was not fitted properly'],
    'auto.milkhole': ['奶泡器的小孔堵了', 'a blocked hole in the frother'],
    'auto.milkdeep': ['奶泡器伸得太深或太浅', 'a frother held at the wrong depth'],
    'auto.steamknob': ['蒸汽旋钮没拧到底', 'a steam knob that was not fully open'],
    'auto.milkdial': ['奶壶旋钮的位置不对', 'a milk dial in the wrong position'],
    'auto.milknozzle': ['接奶壶的接口脏了', 'a dirty milk connector'],
    'auto.milkpipe': ['奶管用旧了', 'a worn milk pipe'],
    'auto.stuckout': ['冲泡组件停的位置不对', 'a brew group that stopped in the wrong position'],
    'auto.stuckin': ['冲泡组件的位置没对好', 'a brew group that was not lined up'],
    'auto.stuckon': ['机器没有完全关机', 'a machine that was not fully off'],
    'auto.stucklever': ['冲泡组件的高度不对', 'a brew group set at the wrong height'],
    'auto.pucksoff': ['机器没有重新数杯数', 'a cup count that had not been reset'],
    'auto.pucksday': ['渣盒没有在开机时清空', 'a container that was not emptied with the machine on'],
    'auto.pucksdays': ['到了 72 小时，机器定时提醒', 'the reminder that comes after 72 hours'],
    'auto.trays': ['接水盘或渣盒没推到底', 'a tray or container that was not fully in'],
    'auto.leaktray': ['接水盘太满', 'an overfull drip tray'],
    'auto.leaktank': ['水箱没推到底', 'a tank that was not fully in'],
    'auto.leaklevel': ['机器没放平', 'a machine that did not stand level'],
    'auto.leakgrille': ['接水盘的格栅没装回', 'a missing drip tray grille'],
    'auto.leaklatte': ['奶壶没扣紧', 'a milk container that was not clipped in'],
    'auto.leakbrewer': ['冲泡组件脏了或堵了', 'a dirty or clogged brew group'],
    'auto.plug': ['插头没插好', 'a loose plug'],
    'auto.mainswitch': ['背后的总开关没开', 'a main switch that was off'],
    'auto.hold': ['电源键按得太短', 'a power button pressed too briefly'],
    'auto.tankscale': ['水箱里有水垢', 'limescale in the tank'],
    'auto.wetpuck': ['磨得太粗', 'a grind that was too coarse'],
    'auto.wetdose': ['粉太少', 'too little coffee'],
    'auto.wetempty': ['旧的渣放久了，自己散开', 'old pucks that fell apart with time'],
    'auto.wrongbeans': ['豆仓里有不该放的东西', 'something in the hopper that does not belong there'],
    'auto.oily': ['豆子太油，粘住了磨豆机', 'oily beans sticking in the grinder'],
    'auto.stone': ['磨豆机里有异物', 'a foreign object in the grinder'],
    'auto.noisebrewer': ['冲泡组件要清洗和上油', 'a brew group that needed cleaning and grease'],
    'auto.sour': ['磨得太粗，咖啡没冲够', 'a grind that was too coarse'],
    'auto.sourcold': ['水温偏低', 'water that was too cool'],
    'auto.bitter': ['磨得太细，咖啡冲过头', 'a grind that was too fine'],
    'leak.anytray': ['接水盘太满', 'an overfull drip tray'],
    'leak.anytank': ['水箱没装好，或外面有水', 'a badly seated or wet tank'],
    'power.outlet': ['原来的插座没电', 'a dead outlet'],
    'power.plug': ['插头没插好', 'a loose plug'],
    'power.seat': ['有零件没装好', 'a part that was not in place']
  };
  // What is left for the maker to look at once every step has failed. Shown only when none was skipped.
  const LEFT = { anocoffee: ['水泵或里面的水路。告诉厂家做过哪些检查', 'the pump or the water path inside. Tell the maker which checks you did'], acold: ['加热部分', 'the heating system'], amilk: ['蒸汽或吸奶的部分', 'the steam or milk system'], apucks: ['渣盒或接水盘的感应器', 'the sensor of the container or tray'], awater: ['水箱感应器或水泵', 'the tank sensor or the pump'], aleak: ['里面的水管或密封圈', 'a hose or seal inside'], apower: ['机器里面的电路', 'the electrics inside the machine'], astuck: ['冲泡组件的传动部分', 'the drive of the brew group'], ahopper: ['磨豆机里还有东西。不要自己拆', 'something still in the grinder. Do not open it yourself'] };
  // The same steps as the plain list, as a guided check. pod-flows.js uses it too.
  F.fromSteps = (guided, { GOOD, BAD, SEEN, FOUND, LEFT }) => {
    const flows = {};
    for (const [key, { manual, steps }] of Object.entries(guided)) {
      const id = key.split('/')[1], nodes = {};
      steps.forEach(([name, part, pic, why, zh, zd, en, ed, more = {}], i) => {
        const found = why.map(w => FOUND[w.replace('?', '')]).find(Boolean) || null, next = more.still || (steps[i + 1] ? steps[i + 1][0] : 'hand');
        nodes[name] = { kind: more.ask ? 'ask' : 'do', part, pic, why, zh: [zh, zd], en: [en, ed], ...(more.list && { list: more.list }),
          to: more.ask || (more.end ? [['quiet', '已经停用', 'I have stopped using it', 'hand']] : [more.goodto ? [...more.good, more.goodto] : more.good ? [...more.good, 'solved', found] : ['yes', ...GOOD[id], 'solved', found], [...(more.bad || ['no', ...BAD[id]]), next, next === 'hand' && LEFT[id] ? [...LEFT[id], 'all'] : null]]) };
      });
      // A tested part that did not help is not blamed any more, except when a question first pointed to it.
      flows[key] = [manual, { start: steps[0][0], seen: SEEN[id], nodes }];
    }
    return flows;
  };
  F.add(F.fromSteps(A.AUTO.GUIDED, { GOOD, BAD, SEEN, FOUND, LEFT }));
  F.FOUND = FOUND;
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
