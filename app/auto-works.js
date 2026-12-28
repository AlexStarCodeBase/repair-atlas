// How a bean-to-cup machine makes coffee and froths milk, and what changes when one thing goes wrong. The logic is in works.js, the drawing in works-view.js.
// The manuals say what the owner sees and does; how the brew group works inside comes from general sources, and the page then says so.
(function (root) {
  const node = typeof module !== 'undefined', K = node ? require('./works.js') : root.AtlasWorks, A = node ? require('./auto-models.js') : root.Atlas;
  if (node) require('./auto-flows.js');   // brings in the reasons the simulations rest on
  const fact = (part, zh, en, at, more) => Object.assign({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at, checked: '2026-12-22' }, more);
  const milk = id => A.modelOf(id).milk, wand = id => milk(id) === 'wand', auto = id => !wand(id);
  const MANUAL = {}; for (const m of A.MODELS) if (m.bean) MANUAL[m.id] = A.AUTO.GUIDED[m.id + '/anocoffee'].manual;

  const FACTS = {
    'aw.press': fact('panel', ['你选一种咖啡', '按一下，后面的事机器自己做完。'], ['You choose a coffee', 'After that the machine does everything by itself.'], { ph3200: 8, ph4300: 11, ph5500: 7, evo: 30, dinamica: 10, jurae8: 19, magenta: 17 }),
    'aw.grind': fact('grinder', ['磨豆机现磨咖啡豆', '每一杯都现磨。磨得粗还是细，你可以调。'], ['The grinder grinds the beans', 'They are ground fresh for each cup. You can set how fine.'], { ph3200: 11, ph4300: 14, ph5500: 10, evo: 31, dinamica: 10, jurae8: 18, magenta: 23 }),
    'aw.tamp': fact('brewer', ['冲泡组件把粉压实', '咖啡粉落进冲泡组件，在里面被压成一块粉饼。'], ['The brew group presses the coffee', 'The ground coffee drops into the brew group, which presses it into a puck.'], {}, { general: 'wllauto' }),
    'aw.heat': fact('boiler', ['水从水箱进来，加热', '水一般热到 90–96°C 再去冲咖啡。'], ['Water comes from the tank and is heated', 'It is usually heated to about 195–205°F.'], {}, { general: 'ecsauto' }),
    'aw.brew': fact('brewer', ['热水用力穿过粉饼', '水压一般约 9 bar。咖啡的味道就是这样冲出来的。'], ['Hot water is pushed through the puck', 'The pressure is usually around 9 bar. This is what brews the coffee.'], {}, { general: 'ecsauto' }),
    'aw.pour': fact('spout', ['咖啡从出口流进杯子', '出口可以上下移动，靠近杯口更好。'], ['Coffee runs from the spout into the cup', 'You can slide the spout up or down to suit the cup.'], { ph3200: 8, ph4300: 10, ph5500: 7, dinamica: 11, magenta: 17 }),
    'aw.flow': fact('spout', ['咖啡从出口流进杯子', '水量到了，机器自己停下。'], ['Coffee runs from the spout into the cup', 'The machine stops by itself at the set amount.'], { evo: 31, jurae8: 19 }),
    'aw.puck': fact('pucks', ['用过的粉饼掉进渣盒', '机器会数做了几杯，满了就提醒你倒。'], ['The used puck drops into the grounds container', 'The machine counts the cups and tells you when to empty it.'], { ph3200: 20, ph4300: 24, ph5500: 17, jurae8: 20, magenta: 32 }),
    'aw.puck72': fact('pucks', ['用过的粉饼掉进渣盒', '满了，或第一杯后过了 72 小时，机器会提醒你倒。'], ['The used puck drops into the grounds container', 'The machine tells you to empty it when it is full, or 72 hours after the first coffee.'], { evo: 36, dinamica: 15 }),
    'aw.rinse': fact('tray', ['机器自己冲洗', '一部分冲洗的水流进接水盘，所以它满得很快。这是正常的。'], ['The machine rinses itself', 'Some of the rinse water goes into the drip tray, so it fills quickly. That is normal.'], { ph3200: 19, ph4300: 24, ph5500: 17, magenta: 32 }),
    'aw.rinseoff': fact('tray', ['机器自己冲洗', '做过咖啡，关机时会从出口流出一点热水。'], ['The machine rinses itself', 'When you switch off after making coffee, a little hot water runs from the spout.'], { evo: 30, dinamica: 8, jurae8: 20 }),
    // Milk
    'am.press': fact('panel', ['你选蒸汽', '选好蒸汽，按开始。'], ['You choose steam', 'Select steam, then press start.'], { ph3200: 9, magenta: 19 }, { only: wand }),
    'am.knob': fact('milk', ['你打开蒸汽', '把蒸汽旋钮拧到底。'], ['You turn on the steam', 'Open the steam knob fully.'], { evo: 31 }, { only: wand }),
    'am.pick': fact('panel', ['你选一种带奶的饮品', '牛奶和咖啡，机器按顺序自己做。'], ['You choose a milk drink', 'The machine makes the milk and the coffee in turn.'], { ph3200: 9, ph4300: 11, ph5500: 7, dinamica: 14, jurae8: 17 }, { only: auto }),
    'am.steam': fact('boiler', ['机器加热，送出蒸汽', '蒸汽用来加热牛奶，也用来打泡。'], ['The machine heats up and makes steam', 'The steam both heats the milk and froths it.'], { ph3200: 9, evo: 31, magenta: 19 }, { general: 'wllauto' }),
    'am.dip': fact('milk', ['蒸汽在牛奶里打出泡', '奶泡器伸进奶壶，把蒸汽和牛奶搅在一起。奶泡留在奶壶里，你自己倒。'], ['Steam froths the milk in your jug', 'The frother sits in the jug and mixes steam into the milk. You pour the foam yourself.'], { ph3200: 9, evo: 31, magenta: 20 }, { only: wand }),
    'am.jug': fact('milk', ['牛奶从奶壶进到奶泡器', '奶壶直接装在机器上，要推到底。'], ['Milk goes from its container to the frother', 'The container plugs straight into the machine and must be fully in.'], { ph3200: 8, ph4300: 11, ph5500: 7, dinamica: 13 }, { only: auto }),
    'am.pipe': fact('milk', ['牛奶从奶管进到奶泡器', '奶管一头接奶泡器，一头放进牛奶。'], ['Milk goes through a pipe to the frother', 'One end of the pipe is on the frother, the other is in the milk.'], { jurae8: 13 }, { only: auto }),
    'am.pour': fact('spout', ['奶泡直接流进杯子', '到了设定的量，机器自己停下。'], ['Foam runs straight into the cup', 'The machine stops at the set amount.'], { ph3200: 9, ph4300: 11, ph5500: 7, dinamica: 14, jurae8: 17 }, { only: auto }),
    'am.clean': fact('milk', ['用完马上清洗', '奶干在里面，下次就打不出奶泡。'], ['Clean it straight away', 'If milk dries inside, it will not froth next time.'], { ph3200: 14, ph4300: 18, ph5500: 12, evo: 37, dinamica: 14, jurae8: 24, magenta: 23 })
  };
  const MODES = {
    coffee: { steps: [['aw.press'], ['aw.grind'], ['aw.tamp'], ['aw.heat'], ['aw.brew'], ['aw.pour', 'aw.flow'], ['aw.puck', 'aw.puck72'], ['aw.rinse', 'aw.rinseoff']],
      box: ['panel', 'grinder', 'brewer', 'heater', 'brewer', 'spout', 'pucks', 'tray'], lit: [['ctl'], ['drop'], ['drop'], ['cold'], ['cold', 'hot'], ['cold', 'hot', 'pour'], ['puck'], ['cold', 'hot', 'rinse']], end: 'spout',
      order: ['panel', 'grinder', 'brewer', 'spout', 'tank', 'heater', 'pucks', 'tray'], always: ['tank', 'spout'], flows: { ctl: ['panel', 'grinder'], drop: ['grinder', 'brewer'], cold: ['tank', 'heater'], hot: ['heater', 'brewer'], pour: ['brewer', 'spout'], puck: ['brewer', 'pucks'], rinse: ['spout', 'tray'] } },
    milk: { steps: [['am.press', 'am.knob', 'am.pick'], ['am.steam'], ['am.jug', 'am.pipe', 'am.dip'], ['am.pour'], ['am.clean']],
      box: ['panel', 'heater', 'frother', 'cup', 'frother'], lit: [['ctl'], ['cold', 'steam'], ['cold', 'steam', 'mix'], ['steam', 'mix', 'foam'], []], end: 'frother',
      order: ['panel', 'heater', 'frother', 'cup', 'tank', 'milk'], always: ['tank', 'milk', 'frother'], flows: { ctl: ['panel', 'heater'], cold: ['tank', 'heater'], steam: ['heater', 'frother'], mix: ['milk', 'frother'], foam: ['frother', 'cup'] } }
  };
  const f = (mode, see, entry) => (box, zh, en, then) => ({ mode, box, name: [zh, en], then: then || {}, signs: [], entry, see }), none = f('coffee', 'none', 'anocoffee'), thin = f('coffee', 'thin', 'aweak'), flat = f('milk', 'flat', 'amilk');
  const NO = ['没有咖啡', 'No coffee'], DRIP = ['几滴', 'Drips'], THIN = ['很稀', 'Thin'], NOFOAM = ['没有奶泡', 'No foam'];
  const FAULTS = {
    'auto.tank': none('tank', '水箱空了或没装好', 'Tank empty or not seated', { spout: NO }), 'auto.fine': none('grinder', '磨得太细', 'Ground too fine', { spout: DRIP }), 'auto.spout': none('spout', '咖啡出口堵了', 'Blocked spout', { spout: DRIP }),
    'auto.chute': none('grinder', '粉道堵了', 'Blocked coffee duct', { brewer: ['没有粉', 'No coffee'], spout: NO }), 'auto.scale': none('heater', '水垢太多', 'Limescale', { spout: DRIP }), 'auto.dirty': none('brewer', '冲泡组件脏了', 'Dirty brew group', { spout: DRIP }),
    'auto.coarse': thin('grinder', '磨得太粗', 'Ground too coarse', { spout: THIN }), 'auto.lube': thin('brewer', '冲泡组件缺润滑', 'Brew group needs grease', { spout: THIN }), 'auto.thinchute': thin('grinder', '粉口堵了一半', 'Half-blocked chute', { spout: THIN }),
    'auto.temp': f('coffee', 'cool', 'acold')('panel', '温度设得低', 'Temperature set low', { spout: ['不够热', 'Not hot'] }), 'auto.idle': f('coffee', 'cool', 'acold')('heater', '停了几分钟，管路凉了', 'Pipes cooled down', { spout: ['不够热', 'Not hot'] }),
    'auto.pucksoff': f('coffee', 'light', 'apucks')('pucks', '关着机倒了渣', 'Emptied while off', { panel: ['灯一直亮', 'Light stays on'] }), 'auto.leaktray': f('coffee', 'wet', 'aleak')('tray', '接水盘太满', 'Drip tray too full', { tray: ['溢出来', 'Overflows'] }),
    'auto.milkkind': flat('milk', '牛奶不够凉或种类不对', 'Warm or unsuitable milk', { frother: NOFOAM }), 'auto.milkdirty': flat('frother', '奶泡器里有奶渍', 'Dirty frother', { frother: NOFOAM }), 'auto.milkfit': flat('frother', '零件没装紧', 'Parts not fitted', { frother: NOFOAM }),
    'auto.milkdial': flat('frother', '奶壶旋钮位置不对', 'Dial in the wrong place', { frother: ['奶泡少', 'Little foam'] })
  };
  const T1 = 8, T2 = 92, C = [2, 130, 258, 386];
  const SCENES = {
    coffee: { box: { panel: [C[0], T1], grinder: [C[1], T1], brewer: [C[2], T1], spout: [C[3], T1], tank: [C[0], T2], heater: [C[1], T2], pucks: [C[2], T2], tray: [C[3], T2] },
      flow: { ctl: ['signal', 'M76 33H127'], drop: ['coffee', 'M204 22H255'], cold: ['cold', 'M76 117H127'], hot: ['hot', 'M204 110H230V44H255'], pour: ['coffee', 'M332 33H383'], puck: ['coffee', 'M294 60V89'], rinse: ['hot', 'M422 60V89'] } },
    milk: { box: { panel: [C[0], T1], heater: [C[1], T1], frother: [C[2], T1], cup: [C[3], T1], tank: [C[1], T2], milk: [C[2], T2] },
      flow: { ctl: ['signal', 'M76 33H127'], cold: ['cold', 'M166 90V61'], steam: ['steam', 'M204 33H255'], mix: ['milk', 'M294 90V61'], foam: ['milk', 'M332 33H383'] } }
  };
  const SHOW = { panel: 'panel', grinder: 'grinder', brewer: 'brewer', spout: 'spout', tank: 'tank', heater: 'boiler', pucks: 'pucks', tray: 'tray', frother: 'milk', milk: 'milk', cup: 'spout' };
  const T = {
    zh: { modes: { coffee: '怎么做出咖啡', milk: '怎么打奶泡' }, flows: { signal: '控制', cold: '冷水', hot: '热水', steam: '蒸汽', coffee: '咖啡', milk: '牛奶' }, box: { panel: '按键', grinder: '磨豆机', brewer: '冲泡组件', spout: '咖啡出口', tank: '水箱', heater: '加热', pucks: '渣盒', tray: '接水盘', frother: '奶泡器', milk: '牛奶', cup: '杯子' },
      result: { none: '咖啡出不来，或只有几滴。', thin: '咖啡又稀又淡。', cool: '咖啡能出来，但不够热。', light: '渣盒倒空了，灯还亮着。', wet: '台面上有水，像是机器漏水。', flat: '打不出奶泡，或奶泡很少。' } },
    en: { modes: { coffee: 'How it makes coffee', milk: 'How it froths milk' }, flows: { signal: 'Control', cold: 'Cold water', hot: 'Hot water', steam: 'Steam', coffee: 'Coffee', milk: 'Milk' }, box: { panel: 'Buttons', grinder: 'Grinder', brewer: 'Brew group', spout: 'Spout', tank: 'Water tank', heater: 'Heater', pucks: 'Grounds container', tray: 'Drip tray', frother: 'Frother', milk: 'Milk', cup: 'Cup' },
      result: { none: 'No coffee comes out, or only a few drops.', thin: 'The coffee is thin and weak.', cool: 'Coffee comes out, but it is not hot enough.', light: 'The grounds container is empty, but its light stays on.', wet: 'There is water on the counter, as if the machine leaked.', flat: 'There is no milk foam, or very little.' } }
  };
  const api = K.make({ FACTS, MODES, FAULTS, MANUAL, SCENES, SHOW, T });
  if (node) module.exports = api; else root.AutoWorks = api;
})(typeof self !== 'undefined' ? self : this);
