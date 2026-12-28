// How a pod machine makes coffee and how descaling cleans it, and what changes when one thing goes wrong. The logic is in works.js, the drawing in works-view.js.
// The manuals say what the owner sees and does; how the water meets the coffee inside partly comes from general sources, and the page then says so.
(function (root) {
  const node = typeof module !== 'undefined', K = node ? require('./works.js') : root.AtlasWorks, A = node ? require('./pod-models.js') : root.Atlas;
  if (node) require('./pod-flows.js');   // brings in the reasons the simulations rest on
  const fact = (part, zh, en, at, more) => Object.assign({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at, checked: '2026-12-23' }, more);
  const kind = k => id => A.modelOf(id).kind === k, keurig = kind('k'), vertuo = kind('v'), lever = kind('o');
  const MANUAL = {}; for (const m of A.MODELS) if (m.pod) MANUAL[m.id] = A.PODS.GUIDED[m.id + '/pnocoffee'].manual;

  const five = name => Object.fromEntries(['kclassic', 'kexpress', 'ksup', 'kduo', 'kcafe'].map(k => [k, '§' + name]));   // these copies carry no page numbers
  const FACTS = {
    'pw.cup': fact('tank', ['你倒进一杯水', '加多少水，就做多少咖啡。一次 6 到 12 盎司。'], ['You pour in one cup of water', 'The water you add is the coffee you get, from 6 to 12 oz.'], { kmini: 19, kminiplus: 2 }),
    'pw.fill': fact('tank', ['你把水箱加满', '用新鲜的水。水箱要放稳。'], ['You fill the water tank', 'Use fresh water and seat the tank firmly.'], { kslim: 3, kselect: 3, kelite: 2, ksupreme: 4, vertuoplus: 12, vertuonext: 24, essenza: 10, ...five('Before You Brew'), vertuopop: 18, citiz: 9, pixie: 9 }),
    'pw.pierce': fact('needle', ['合上把手，刺针刺穿胶囊', '上面一处进水，下面一处出咖啡。所以锡纸盖不用撕。'], ['Closing the handle pierces the pod', 'One needle above lets water in, one below lets coffee out. That is why the foil lid stays on.'], { kmini: 20, kminiplus: 3, kslim: 4, kselect: 4, kelite: 4, ksupreme: 6, ...five('Cleaning') }, { only: keurig }),
    'pw.read': fact('pod', ['锁上把手，机器读胶囊', '它认出是哪种咖啡，自己决定用多少水。'], ['You lock the handle and it reads the capsule', 'It recognizes the coffee and chooses the amount of water.'], { vertuoplus: 13, vertuonext: 20, vertuopop: 31 }, { only: vertuo }),
    'pw.close': fact('lever', ['压下把手，刺穿胶囊', '胶囊被夹紧，正面被刺出小孔，水才能进去。'], ['Closing the lever pierces the capsule', 'It is held tight and gets small holes, so the water can go in.'], {}, { only: lever, general: 'neshow' }),
    'pw.press': fact('panel', ['你按下按键', '机器先加热，再自己开始。'], ['You press the button', 'It heats first, then starts by itself.'], { kmini: 19, kminiplus: 2, kslim: 3, kselect: 3, kelite: 3, vertuoplus: 13, vertuonext: 20 }),
    'pw.pick': fact('panel', ['你选好杯量，按下按键', '灯不闪了才能开始。'], ['You choose a size and press the button', 'It is ready when the light stops blinking.'], { ksupreme: 4, essenza: 10, ...five('Brew'), vertuopop: 6, citiz: 10, pixie: 10 }),
    'pw.heat2': fact('boiler', ['冷水进到加热器', '大约要 2 分钟。灯一明一暗就是在加热。'], ['Cold water goes to the heater', 'It takes about 2 minutes. The light pulses while it heats.'], { kmini: 19, kminiplus: 2 }),
    'pw.heat': fact('boiler', ['冷水进到加热器', '灯在闪，就是在加热。'], ['Cold water goes to the heater', 'A blinking light means that it is heating.'], { vertuoplus: 12, vertuonext: 21, essenza: 10, vertuopop: 6, citiz: 9, pixie: 9 }),
    'pw.heatin': fact('boiler', ['水泵把冷水送进加热器', '水在里面烧热，再送去冲咖啡。'], ['The pump sends cold water to the heater', 'The water is heated there before it goes to the coffee.'], {}, { only: keurig, general: 'podhow' }),
    'pw.through': fact('pod', ['热水从胶囊里穿过去', '热水从上面进去，冲过咖啡粉和滤纸，再从下面出来。这时不要抬把手。'], ['Hot water runs through the pod', 'It goes in at the top, through the coffee and its filter, and out at the bottom. Do not lift the handle now.'], {}, { only: keurig, general: 'podhow' }),
    'pw.spin': fact('pod', ['胶囊高速旋转', '热水进到胶囊里，机器带着它飞快地转，把咖啡甩出来。'], ['The capsule spins fast', 'Hot water goes in and the spinning throws the coffee out at the rim.'], {}, { only: vertuo, general: 'neshow' }),
    'pw.push': fact('pump', ['水泵用高压把热水推过去', '这台机器的水泵最高 19 bar。'], ['The pump pushes hot water through', 'The pump in this machine reaches up to 19 bar.'], { essenza: 9, citiz: 7, pixie: 15 }, { only: lever }),
    'pw.done': fact('pod', ['咖啡流进杯子', '冲泡灯灭了，就是做好了。'], ['Coffee runs into the mug', 'It is finished when the brew light goes out.'], { kmini: 19, kminiplus: 2, kslim: 3 }),
    'pw.done1': fact('pod', ['咖啡流进杯子', '大约 1 分钟。做好后，再等 1 分钟就能做下一杯。'], ['Coffee runs into the mug', 'It takes about a minute, and a minute later you can make the next cup.'], { kselect: 3, kelite: 2, kclassic: '§Brew' }),
    'pw.done2': fact('pod', ['咖啡流进杯子', '屏幕显示 Enjoy，就是做好了。'], ['Coffee runs into the mug', 'It is finished when the screen says Enjoy.'], { ksupreme: 4 }),
    'pw.stop': fact('spout', ['咖啡流进杯子', '到了设定的量，机器自己停下。想早点停，再按一下。'], ['Coffee runs into the cup', 'It stops by itself at the set amount. Press the button again to stop it sooner.'], { vertuoplus: 13, vertuonext: 20, essenza: 11, vertuopop: 17, citiz: 10, pixie: 10 }),
    'pw.take': fact('pod', ['你把用过的胶囊拿走', '等它完全停下，再抬把手。这时里面还很烫。'], ['You take the used pod out', 'Lift the handle only when it has stopped. It is still very hot inside.'], { kmini: 19, kminiplus: 2, kslim: 3, ksupreme: 4, ...five('Brew') }, { only: keurig, label: ['取出胶囊', 'Pod out'] }),
    'pw.drop': fact('used', ['用过的胶囊掉进盒子', '打开机头，它自己弹出去。盒子满了要倒。'], ['The used capsule drops into its container', 'It drops out by itself when you open the head. Empty the container when it is full.'], { vertuoplus: 13, vertuonext: 22, vertuopop: 32 }),
    'pw.drop5': fact('used', ['用过的胶囊掉进盒子', '抬起再压下把手，它就掉下去。盒子只能装 5–6 颗。'], ['The used capsule drops into its container', 'Lift and close the lever and it drops. The container holds only 5–6.'], { essenza: 11 }),
    'pw.drop9': fact('used', ['用过的胶囊掉进盒子', '抬起再压下把手，它就掉下去。盒子能装 9–11 颗。'], ['The used capsule drops into its container', 'Lift and close the lever and it drops. The container holds 9–11.'], { citiz: 7, pixie: 8 }),
    'pw.done3': fact('pod', ['咖啡流进杯子', '冲泡时不要抬把手，也不要动水箱。里面的水很烫。'], ['Coffee runs into the mug', 'Do not lift the handle or move the tank during a brew. The water inside is very hot.'], { kexpress: '§Brew', ksup: '§Brew', kduo: '§Brew', kcafe: '§Brew' }),
    // Descaling
    'dw.why': fact('boiler', ['水垢积在里面', '水里的矿物质会在加热的地方结成硬壳，水就过不去。'], ['Scale builds up inside', 'Minerals in the water form a hard crust where it is heated, and block the water.'], { kmini: 21, kminiplus: 4, kslim: 5, kselect: 5, kelite: 5, ksupreme: 6, ...five('Descaling') }),
    'dw.alert': fact('panel', ['机器提醒你除垢', '灯交替闪三下，再一直亮。之后只能再做几杯。'], ['The machine tells you to descale', 'The light blinks three times and then stays on. After that it makes only a few more cups.'], { vertuoplus: 18, vertuonext: 30, vertuopop: 32 }),
    'dw.when': fact('boiler', ['水垢积在里面', '咖啡变慢、变凉，或出不来，就该除垢了。'], ['Scale builds up inside', 'Descale when coffee gets slow or cool, or stops.'], { essenza: 16, citiz: 17, pixie: 15 }),
    'dw.mix': fact('tank', ['水箱里倒进除垢剂和水', '只用厂家的除垢剂。这时不放胶囊。'], ['Descaler and water go into the tank', "Use only the maker's descaler, and leave the pod out."], { kmini: 21, kminiplus: 4, kslim: 5, kselect: 5, kelite: 5, ksupreme: 6, vertuoplus: 18, vertuonext: 26, essenza: 14, ...five('Descaling'), vertuopop: 22, citiz: 14, pixie: 13 }),
    'dw.run': fact('boiler', ['除垢剂流过加热的地方', '它和水垢反应，把水垢溶掉。可能会有泡沫，这是正常的。'], ['Descaler runs through the heater', 'It reacts with the scale and dissolves it. You may see some foam, which is normal.'], { kmini: 21, kminiplus: 4, kslim: 5, kselect: 5, kelite: 5, ksupreme: 6, ...five('Descaling') }),
    'dw.run2': fact('boiler', ['除垢剂流过机器', '你启动除垢后，水从出口流出来。水很烫。'], ['Descaler runs through the machine', 'Once you start it, the liquid runs out of the outlet. It is hot.'], { vertuoplus: 19, vertuonext: 28, essenza: 14, vertuopop: 24, citiz: 14, pixie: 14 }),
    'dw.soak': fact('boiler', ['停 30 分钟，让水垢泡软', '机器里留着除垢剂，慢慢起作用。'], ['It rests for 30 minutes', 'Descaler stays inside and keeps working on the scale.'], { kmini: 21, kminiplus: 4, kselect: 5, kelite: 5, kclassic: '§Descaling', kduo: '§Descaling', kcafe: '§Descaling' }),
    'dw.rinse': fact('tank', ['再用清水冲干净', '水箱冲净，换清水，把剩下的除垢剂冲走。'], ['Fresh water rinses it out', 'Rinse the tank, fill it with fresh water and flush out what is left.'], { kmini: 21, kminiplus: 4, kslim: 5, kselect: 5, kelite: 5, ksupreme: 6, vertuoplus: 19, vertuonext: 28, essenza: 14, ...five('Descaling'), vertuopop: 24, citiz: 15, pixie: 14 })
  };
  const MODES = {
    coffee: { steps: [['pw.cup', 'pw.fill'], ['pw.pierce', 'pw.read', 'pw.close'], ['pw.press', 'pw.pick'], ['pw.heat2', 'pw.heat', 'pw.heatin'], ['pw.through', 'pw.spin', 'pw.push'], ['pw.done', 'pw.done1', 'pw.done2', 'pw.done3', 'pw.stop'], ['pw.take', 'pw.drop', 'pw.drop5', 'pw.drop9']],
      box: ['tank', 'pod', 'panel', 'heater', 'pod', 'cup', 'used'], lit: [[], [], ['ctl'], ['cold'], ['cold', 'hot'], ['cold', 'hot', 'pour'], ['drop']], end: 'cup', order: ['panel', 'heater', 'pod', 'cup', 'tank', 'used'], always: ['tank', 'heater', 'pod', 'cup'], flows: { ctl: ['panel', 'heater'], cold: ['tank', 'heater'], hot: ['heater', 'pod'], pour: ['pod', 'cup'], drop: ['pod', 'used'] } },
    descale: { steps: [['dw.why', 'dw.alert', 'dw.when'], ['dw.mix'], ['dw.run', 'dw.run2'], ['dw.soak'], ['dw.rinse']],
      box: ['heater', 'tank', 'heater', 'heater', 'tank'], lit: [[], [], ['cold', 'hot', 'out'], [], ['cold', 'hot', 'out']], end: 'cup', order: ['heater', 'pod', 'cup', 'tank'], always: ['heater', 'pod', 'cup', 'tank'], flows: { cold: ['tank', 'heater'], hot: ['heater', 'pod'], out: ['pod', 'cup'] } }
  };
  const f = (mode, see, entry) => (box, zh, en, then) => ({ mode, box, name: [zh, en], then: then || {}, signs: [], entry, see }), none = f('coffee', 'none', 'pnocoffee'), short = f('coffee', 'short', 'ppartial'), thin = f('coffee', 'thin', 'pweak');
  const NO = ['没有咖啡', 'No coffee'], HALF = ['不满', 'Too little'], THIN = ['很淡', 'Weak'], COOL = ['不够热', 'Not hot'];
  const FAULTS = {
    'pod.water': none('tank', '水不够', 'Not enough water', { cup: NO }), 'pod.tank': none('tank', '水箱没放好', 'Tank not seated', { cup: NO }), 'pod.handle': none('pod', '把手没压到底', 'Handle not fully down', { cup: NO }), 'pod.lock': none('pod', '把手没锁住', 'Handle not locked', { cup: NO }),
    'pod.capsule': none('pod', '胶囊用过或放错', 'Used or misplaced capsule', { cup: NO }), 'pod.prime': none('tank', '新机器还没冲过水', 'New machine not rinsed yet', { cup: NO }),
    'pod.needle': short('pod', '刺针堵了', 'Blocked needle', { cup: HALF }), 'pod.scale': short('heater', '水垢太多', 'Too much scale', { cup: HALF }),
    'pod.grounds': f('coffee', 'gritty', 'pgrounds')('pod', '刺针里有咖啡渣', 'Grounds in the needles', { cup: ['有渣', 'Grounds'] }), 'pod.twice': f('coffee', 'gritty', 'pgrounds')('pod', '里面有剩咖啡', 'Coffee left inside', { cup: ['有渣', 'Grounds'] }),
    'pod.size': thin('panel', '水选得太多', 'Too much water', { cup: THIN }), 'pod.cup': f('coffee', 'cool', 'pcold')('cup', '杯子是冷的', 'Cold cup', { cup: COOL }), 'pod.leakcapsule': f('coffee', 'wet', 'pleak')('pod', '胶囊没放正', 'Capsule not straight', { used: ['有水', 'Water in it'] }),
    'pod.scalecold': f('descale', 'cool', 'pcold')('heater', '一直不除垢', 'Never descaled', { cup: COOL })
  };
  const T1 = 8, T2 = 92, C = [2, 130, 258, 386], P = { panel: [C[0], T1], heater: [C[1], T1], pod: [C[2], T1], cup: [C[3], T1], tank: [C[1], T2], used: [C[2], T2] };
  const FLOW = { ctl: ['signal', 'M76 33H127'], cold: ['cold', 'M166 90V61'], hot: ['hot', 'M204 33H255'], pour: ['coffee', 'M332 33H383'], drop: ['coffee', 'M294 60V89'] };
  const SCENES = { coffee: { box: P, flow: FLOW }, descale: { box: P, flow: { cold: ['cold', 'M166 90V61'], hot: ['hot', 'M204 33H255'], out: ['hot', 'M332 33H383'] } } };
  const SHOW = { panel: 'panel', heater: 'boiler', pod: 'pod', cup: 'tray', tank: 'tank', used: 'used' };
  const T = {
    zh: { modes: { coffee: '怎么做出咖啡', descale: '除垢时发生什么' }, flows: { signal: '控制', cold: '冷水', hot: '热水', coffee: '咖啡' }, box: { panel: '按键', heater: '加热', pod: '胶囊', cup: '杯子', tank: '水箱', used: '废胶囊盒' }, boxes: { descale: { pod: '空的胶囊座' } },
      result: { none: '机器不开始，或没有咖啡。', short: '咖啡流得慢，杯子装不满。', gritty: '杯子里有咖啡渣。', thin: '咖啡很淡，像水。', cool: '咖啡能出来，但不够热。', wet: '废胶囊盒里有水，像是机器漏水。' } },
    en: { modes: { coffee: 'How it makes coffee', descale: 'What descaling does' }, flows: { signal: 'Control', cold: 'Cold water', hot: 'Hot water', coffee: 'Coffee' }, box: { panel: 'Buttons', heater: 'Heater', pod: 'Pod', cup: 'Cup', tank: 'Water tank', used: 'Used capsules' }, boxes: { descale: { pod: 'Empty holder' } },
      result: { none: 'It does not start, or no coffee comes out.', short: 'Coffee runs slowly and the cup is not full.', gritty: 'There are coffee grounds in the cup.', thin: 'The coffee is weak and watery.', cool: 'Coffee comes out, but it is not hot enough.', wet: 'There is water in the capsule container, as if the machine leaked.' } }
  };
  const api = K.make({ FACTS, MODES, FAULTS, MANUAL, SCENES, SHOW, T, general: true });
  if (node) module.exports = api; else root.PodWorks = api;
})(typeof self !== 'undefined' ? self : this);
