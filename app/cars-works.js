// How a car starts (gasoline and hybrid versions), watches its tires and (electric ones) drives off, and what changes when one thing goes wrong. The logic is in works.js,
// the drawing in works-view.js. Most sentences rest on the same manual pages as the links in relations.js, so the pages are taken from there.
// The drawings show what each part does for the next one. They are not wiring diagrams and give nothing to do on brakes, fuel lines or high voltage.
// A fact with a general source is only used when the car's own manual says nothing about it, and the page then says so.
(function (root) {
  const node = typeof module !== 'undefined', K = node ? require('./works.js') : root.AtlasWorks, L = (node ? require('./relations.js') : root.AtlasLinks).LINKS, F = node ? require('./cars-flows.js') : root.AtlasFlows, A = node ? require('./cars-models.js') : root.CarAtlas;
  const D = '2026-12-22', fact = (part, zh, en, at, more) => Object.assign({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at, checked: D }, more);
  const at = id => L[id].at, cause = (part, zh, en, pages, more) => fact(part, ['', zh], ['', en], pages, Object.assign({ type: 'causes' }, more));
  const MANUAL = {}; for (const m of A.MODELS) MANUAL[m.id] = (F.FLOWS[m.id + '/tpms'] || { manual: m.man }).manual;
  const ev = id => A.modelOf(id).ev, hev = id => A.modelOf(id).hev;

  // Gasoline cars in the list that are also sold with a hybrid engine: hev = charges itself, phev = has a charging port, both = either kind. Mild hybrids do not count.
  const HYBRID = { f150: 'hev', explorer: 'hev', wrangler: 'phev', maverick: 'hev', nautilus: 'hev', crv: 'hev', accord: 'hev', camry: 'hev', tacoma: 'hev', elantra: 'hev', rav4: 'both', tucson: 'both', santafe: 'hev', sportage: 'both', rx350: 'both', grandcherokee: 'phev', pacifica: 'phev', outlander: 'phev', glc: 'phev', countryman: 'phev', q5: 'phev', cayenne: 'phev', xc60: 'phev', x3: 'phev' , bmw3: 'phev', x5: 'phev'};

  const FACTS = {
    // Starting a gasoline car
    'go.key': fact('key', ['车先找钥匙', '车认出钥匙，才允许启动。'], ['The car looks for the key', 'It only allows a start once it has recognized the key.'], at('nostart.key')),
    'go.button': fact('dash', ['你踩刹车，按启动键', '挂好挡、踩住刹车，启动键才起作用。'], ['You press the brake and the button', 'The start button only works with the right gear selected and the brake pressed.'], at('nostart.park')),
    'go.dial': fact('dash', ['你踩刹车，拧启动旋钮', '挂 P 或 N、踩住刹车，把旋钮拧到 2。'], ['You press the brake and turn the switch', 'Select P or N, hold the brake and turn the start switch to 2.'], at('nostart.dial'), { label: ['启动旋钮', 'Start switch'] }),
    'go.knob': fact('dash', ['你踩刹车，拧启动旋钮', '挂 P、踩住刹车，把旋钮顺时针拧一下再松手。'], ['You press the brake and turn the knob', 'Select P, hold the brake, turn the start knob clockwise and let go.'], at('nostart.knob'), { label: ['启动旋钮', 'Start knob'] }),
    'go.power': fact('battery', ['12V 电瓶供电', '启动要用 12V 电瓶的电。电瓶没电，车就启动不了。'], ['The 12 V battery supplies the power', 'Starting runs on the 12 V battery. When it is flat, the car will not start.'], at('nostart.jump')),
    'go.crank': fact('engine', ['启动机带动发动机', '启动机把发动机转起来，然后自己停下。'], ['The starter turns the engine', 'The starter spins the engine, then stops by itself.'], { camry: 211, rav4: 204, corolla: 133, lexrx: 194, tacoma: 210, jeepl: 133, durango: 88, pacifica: 119, ramom: 117, explorer: 165, nautilus: 179, f150om: 237, outback: 311, forester: 312, xt5om: 194, encom: 194, x3: ['x3start'], xc60: ['vostart'], cayenne: ['cystart'] }),
    'go.hold': fact('engine', ['启动机带动发动机', '按住启动键，启动机就一直转。发动机一启动就松手。'], ['The starter turns the engine', 'The starter spins while you hold the button. Let go as soon as the engine starts.'], { tiguan: ['vwstart'] }),
    'go.starter': fact('engine', ['启动机带动发动机', '启动机用电瓶的电，把发动机转起来。'], ['The starter turns the engine', 'The starter uses power from the battery to turn the engine over.'], {}, { general: 'aaaparts' }),
    'go.fuel': fact('fuel', ['汽油送进发动机', '发动机要有汽油才能自己转下去。油箱里油不够，车就打不着。'], ['Gasoline reaches the engine', 'The engine needs gasoline to keep running by itself. Without enough in the tank, the car will not start.'], Object.assign({}, at('nostart.least'), at('nostart.fuel')), { general: 'aaa' }),
    'go.charge': fact('battery', ['发动机给电瓶充电', '发动机转起来后，会给 12V 电瓶充电。充电出问题，仪表会提醒你。'], ['The engine recharges the battery', 'Once the engine runs, the 12 V battery is charged again. The dash warns you if that stops working.'], { camry: 528, rav4: 447, corolla: 321, lexrx: 480, tacoma: 574, elantra: 107, tucson: '4-13', gv70: 123, mdx: 707, crv: ['hind'], civic: ['civind'], accord: ['accind'], jeepl: 122, durango: 80, pacifica: 111, ramom: 107, explorer: 374, nautilus: 394, f150om: 517, rogue: '2-14', sentra: '2-10', qx60: '2-15', outlander: '3-11', cx5: '7-24', glc: 524, silvom: 118, sierraom: 122, xt5om: 100, encom: 100 }),
    'go.recharge': fact('battery', ['发动机给电瓶充电', '发动机转起来后，会给 12V 电瓶充电。'], ['The engine recharges the battery', 'Once the engine runs, the 12 V battery is charged again.'], { outback: 409 , forester: 398}, { general: 'aaaparts' }),
    // Watching the tires
    'air.need': fact('tire', ['每个轮胎都要有足够的气', '该充多少，写在驾驶座门框的标签上。'], ['Every tire needs enough air', 'How much is on the label in the driver\'s door opening.'], {}, { general: 'nhtsa' }),
    'air.sensor': fact('tire', ['车轮里的传感器量气压', '每个车轮里有一个小传感器，把胎压告诉车。'], ['A sensor in each wheel measures the air', 'Each wheel has a small sensor inside that tells the car the pressure.'], { camry: 474, rav4: 406, corolla: 285, lexrx: 447, tacoma: 538, elantra: 551, tucson: '8-13', gv70: 607, mdx: 668, sportage: ['ktspare'], telluride: ['tuswap'], equinox: ['eqtpms'], wrangler: ['wrpressb'], maverick: ['mvtpms'], santafe: ['sfswap'], jeepl: 264, durango: 224, pacifica: 206, ramom: 287, explorer: 401, nautilus: 421, f150om: 542, rogue: '5-8', sentra: '9-3', qx60: '6-3', outlander: '6-4', cx5: '4-251', outback: 338, forester: 344, glc: 417, f60om: 163, silvom: 388, sierraom: 390, xt5om: 295, encom: 293, rivian: 93, bz4x: 476, mache: 347, prologue: 257, camryh: 394, prius: 427 }, { label: ['传感器', 'Sensors'] }),
    'air.speed': fact('tire', ['车比较四个车轮转得多快', '轮子里没有直接量胎压。缺气的轮胎变小，会转得快一点，车就是这样发现的。'], ['The car compares how fast the wheels turn', 'The pressure is not measured directly. A soft tire is slightly smaller and turns faster, and that is how the car notices.'], { crv: ['hcal'], civic: ['civcal'], accord: ['acccal'], tiguan: ['vwhow'], xc60: ['votpms'], q5: ['q5tire'], accordh: 138, crvh: ['chtpms'] }, { label: ['比较转速', 'Wheel speed'] }),
    'air.watch': fact('tire', ['车一直在看胎压', '开车时，监测系统会查看每个轮胎的胎压。'], ['The car keeps an eye on the pressure', 'The monitoring system checks the pressure of each tire.'], { x3: ['x3how'], defender: ['lrtpms'], cayenne: ['cytire'], modely: ['tpress'], ioniq5: '8-9' }, { label: ['监测系统', 'Monitor'] }),
    'air.store': fact('dash', ['和存下的胎压比较', '这款车拿你存下的胎压当标准，来判断有没有缺气。'], ['It compares with the stored pressure', 'This car uses the pressures you stored to judge if a tire is low.'], at('tpms.reset')),
    'air.low': fact('dash', ['有轮胎缺气，灯一直亮', '至少一个轮胎的气不够，胎压灯就会亮着不灭。'], ['A tire is low: the light stays on', 'When at least one tire is low on air, the tire light comes on and stays on.'], at('tpms.low')),
    'air.flash': fact('dash', ['系统坏了，灯先闪再常亮', '先闪约一分钟再一直亮，是监测系统自己有问题。'], ['System fault: the light flashes first', 'Flashing for about a minute and then staying on means the monitoring system itself has a problem.'], at('tpms.flash'), { general: 'nhtsa' }),
    'air.gauge': fact('tire', ['你量一量，把气充够', '开过的轮胎是热的，读数会偏高。停 3 小时再量才准。'], ['You measure and add air', 'Tires are warm after driving and read too high. Measure after 3 hours parked.'], at('tpms.cold'), { general: 'nhtsa' }),
    'air.clear': fact('dash', ['胎压对了，灯才灭', '充好气后，系统重新收到正确的胎压，灯就会灭。'], ['The light goes off', 'After filling, the light goes off once the system has read the right pressures again.'], at('tpms.drive')),
    'air.again': fact('dash', ['重新存入，灯才灭', '充好气后，要把新的胎压存入系统。'], ['Store it again to clear the light', 'After filling, store the new pressures in the system.'], at('tpms.reset')),
    // Electric cars
    'ev.low': fact('battery', ['12V 低压电先把车叫醒', '门锁、灯和屏幕都用 12V 低压电，不是直接用高压电池。'], ['The 12 V system wakes the car', 'Door locks, lights and screens run on 12 V power, not directly on the main battery.'], at('evstart.low')),
    'ev.key': fact('key', ['车先找钥匙', '车认出手机、钥匙卡或遥控钥匙，才让你开走。'], ['The car looks for the key', 'It only lets you drive once it has recognized your phone, card or fob.'], at('evstart.key')),
    'ev.cable': fact('charge', ['充电枪要先拔掉', '充电枪还插着，车就不能离开 P 挡。'], ['The charging cable has to be out', 'With the cable still in, the car will not leave Park.'], at('evstart.cable')),
    'ev.gear': fact('dash', ['你踩刹车，挂 D', '踩住刹车，车才肯离开 P 挡。没有发动机，所以听不到启动声。'], ['You press the brake and shift to D', 'The car only leaves Park with the brake pressed. There is no engine, so you hear nothing start.'], Object.assign({}, at('evstart.gear'), at('ready.shift'))),
    'ev.twelve': fact('battery', ['要先有 12V 电瓶的电', '12V 电瓶没电，车就启动不了。高压电池有电，也代替不了它。'], ['The 12 V battery comes first', 'With a flat 12 V battery the car will not start, even when the main battery is charged.'], at('ready.jump')),
    'ev.find': fact('key', ['车先找钥匙', '车认出钥匙，才允许启动。'], ['The car looks for the key', 'It only allows a start once it has recognized the key.'], at('ready.key')),
    'ev.unplug': fact('charge', ['充电枪要先拔掉', '充电枪还插着，车就启动不了，或挂不了挡。'], ['The charging cable has to be out', 'With the cable still in, the car will not start or shift.'], at('ready.cable')),
    'ev.button': fact('dash', ['你踩刹车，按启动键', '就绪灯亮了，车就准备好了。没有声音是正常的。'], ['You press the brake and the button', 'Once the ready light is on, the car is ready to drive. Silence is normal.'], at('ready.on')),
    'ev.drive': fact('motor', ['高压电池推动电机', '电机用高压电池的电，带动车轮。'], ['The main battery drives the motor', 'The motor takes power from the main battery and turns the wheels.'], {}, { general: 'afdc' }),
    'ev.regen': fact('motor', ['松开油门，电收回来', '松开加速踏板，车会慢下来，同时把一部分电送回电池。'], ['Lift your foot and power flows back', 'When you lift off the accelerator the car slows down and sends some power back to the battery.'], { rivian: 149, modely: ['tregen'], ioniq5: '6-14', bz4x: 242, mache: 116, prologue: 168 }),
    'ev.topup': fact('hv', ['高压电池给 12V 系统补电', '停着的时候，高压电池也会拿出一点电，保持 12V 系统有电。'], ['The main battery tops up the 12 V system', 'Even when parked, the main battery gives a little power to keep the 12 V system charged.'], { rivian: 147, modely: ['thv'], ioniq5: '1-60', bz4x: 75, mache: 326, prologue: 240 }),
    'ev.plug': fact('charge', ['插上充电枪充电', '外面的电从充电口进来，存进高压电池。'], ['Plug in to charge', 'Power from outside comes in through the charge port and is stored in the main battery.'], {}, { general: 'afdc' }),
    // Hybrid versions. Only some of the manuals cover them, so most sentences come from general sources and say so.
    'hy.wake': fact('battery', ['12V 电瓶先把车叫醒', '和汽油版一样，要先有 12V 电瓶的电，车才启动得了。'], ['The 12 V battery wakes the car', 'As in the gasoline version, the car needs power from the 12 V battery before it can start.'], {}, { general: 'hevhow' }),
    'hy.ready': fact('dash', ['你踩刹车，按启动键', '仪表出现 READY 就能开了。这时发动机可能没有声音，不是坏了。'], ['You press the brake and the button', 'Once the dash shows READY you can drive. The engine may be silent at this point, and that is not a fault.'], { explorer: 174, f150om: 247, nautilus: 189, pacifica: 123, jeepl: 136, camryh: 175, prius: 180, accordh: 111, crvh: ['chon'] }, { general: 'tyhv' }),
    'hy.motor': fact('motor', ['高压电池推动电机', '起步和慢速时，电机用高压电池的电带动车轮。'], ['The main battery drives the motor', 'When pulling away and at low speed, the motor turns the wheels with power from the main battery.'], { accordh: 16, camryh: 67, prius: 70, crvh: ['chsys'] }, { general: 'tyhv' }),
    'hy.engine': fact('engine', ['需要时，发动机才加入', '急加速，或高压电池的电不多时，发动机会自己启动，过后又会自己停下。'], ['The engine joins in when needed', 'With hard acceleration, or when the main battery is low, the engine starts by itself. Later it stops again.'], { explorer: 174, f150om: 247, nautilus: 189, accordh: 16, camryh: 68, prius: 71, crvh: ['chsys'] }, { general: 'tyhv' }),
    'hy.store': fact('hv', ['发动机和刹车给高压电池充电', '发动机转着的时候，还有减速的时候，都会把电存回高压电池。'], ['The engine and braking recharge the main battery', 'Power goes back into the main battery while the engine runs and while the car slows down.'], { accordh: 16, camryh: 68, prius: 71, crvh: ['chsys'] }, { general: 'hevhow' }),
    'hy.topup': fact('hv', ['高压电池给 12V 电瓶补电', '高压电先变成低压电，再给 12V 电瓶充电。'], ['The main battery tops up the 12 V battery', 'High voltage is turned into low voltage, which charges the 12 V battery.'], { accordh: 17, camryh: 69, prius: 72, crvh: ['chsys'] }, { general: 'hevhow' }),
    'hy.plug': fact('charge', ['插电混动还能插上充电', '从充电口充的电也存进高压电池。电快用完时，主要靠发动机。'], ['Plug-in hybrids can also be charged from outside', 'That power goes into the main battery as well. When it is nearly used up, the engine does most of the work.'], {}, { general: 'phevhow', only: id => /phev|both/.test(HYBRID[id]) }),
    'hy.key': fact('key', ['车先找钥匙', '车认出钥匙，才允许启动。'], ['The car looks for the key', 'It only allows a start once it has recognized the key.'], at('ready.key')),
    // Used only in "what if"
    'if.fuel': cause('fuel', '油箱里油不够，车也会打不着。', 'Too little fuel in the tank can also keep the car from starting.', Object.assign({}, at('nostart.least'), at('nostart.fuel')), { general: 'aaa' }),
    'if.wake': cause('battery', '启动要先用 12V 电瓶的电。高压电池有电，也代替不了它。', 'Starting needs power from the 12 V battery first, even when the main battery is charged.', {}, { general: 'hevhow' }),
    'if.early': cause('hv', '高压电池需要充电时，发动机会自己启动。', 'When the main battery needs charging, the engine starts by itself.', { explorer: 175, nautilus: 190 }, { general: 'hevstart' }),
    'if.nokey': cause('key', '车没认出钥匙，就不能启动。手册另外给了一种备用的启动办法。', 'If the car does not recognize the key, it will not start. The manual gives a backup way to start it.', at('ready.key')),
    'if.flat': cause('battery', '12V 电瓶没电，车就启动不了。高压电池有电，也代替不了它。', 'With a flat 12 V battery the car will not start, even when the main battery is charged.', at('ready.jump')),
    'if.self': cause('hv', '高压电池需要充电时，发动机会自己启动。', 'When the main battery needs charging, the engine starts by itself.', {}, { general: 'hevstart' }),
    'if.low': cause('tire', '至少一个轮胎的气不够，胎压灯就会一直亮。', 'When at least one tire is low on air, the tire light comes on and stays on.', at('tpms.low'))
  };

  const gas = id => !ev(id) && !hev(id);
  const MODES = {
    start: { only: gas, steps: [['go.key'], ['go.button', 'go.dial', 'go.knob'], ['go.power'], ['go.crank', 'go.hold', 'go.starter'], ['go.fuel'], ['go.charge', 'go.recharge']],
      box: ['key', 'dash', 'battery', 'starter', 'fuel', 'engine'], lit: [['id'], ['id', 'ctl'], ['ctl', 'power'], ['power', 'turn'], ['turn', 'fuel'], ['fuel', 'back']], end: 'engine',
      order: ['key', 'dash', 'battery', 'starter', 'fuel', 'engine'], always: ['engine'], flows: { id: ['key', 'dash'], ctl: ['dash', 'starter'], power: ['battery', 'starter'], turn: ['starter', 'engine'], fuel: ['fuel', 'engine'], back: ['engine', 'battery'] } },
    hybrid: { only: id => id in HYBRID, steps: [['hy.wake'], ['hy.ready'], ['hy.motor'], ['hy.engine'], ['hy.store'], ['hy.topup'], ['hy.plug']],
      box: ['battery', 'dash', 'motor', 'engine', 'hv', 'hv', 'charge'], lit: [['low'], ['low', 'ctl'], ['power', 'turn'], ['power', 'turn', 'help'], ['gen', 'regen'], ['topup'], ['plug']], end: 'wheels',
      order: ['battery', 'dash', 'motor', 'wheels', 'charge', 'hv', 'engine'], always: ['wheels'], flows: { low: ['battery', 'dash'], ctl: ['dash', 'motor'], power: ['hv', 'motor'], turn: ['motor', 'wheels'], help: ['engine', 'wheels'], gen: ['engine', 'hv'], regen: ['motor', 'hv'], topup: ['hv', 'battery'], plug: ['charge', 'hv'] } },
    // Models that only come as a hybrid.
    own: { only: hev, steps: [['ev.twelve'], ['hy.key'], ['hy.ready'], ['hy.motor'], ['hy.engine'], ['hy.store'], ['hy.topup']],
      box: ['battery', 'key', 'dash', 'motor', 'engine', 'hv', 'hv'], lit: [['low'], ['low', 'id'], ['low', 'id', 'ctl'], ['power', 'turn'], ['power', 'turn', 'help'], ['gen', 'regen'], ['topup']], end: 'wheels',
      order: ['key', 'dash', 'battery', 'motor', 'hv', 'engine', 'wheels'], always: ['wheels'], flows: { low: ['battery', 'dash'], id: ['key', 'dash'], ctl: ['dash', 'motor'], power: ['hv', 'motor'], turn: ['motor', 'wheels'], help: ['engine', 'wheels'], gen: ['engine', 'hv'], regen: ['motor', 'hv'], topup: ['hv', 'battery'] } },
    drive: { only: ev, steps: [['ev.low', 'ev.twelve'], ['ev.key', 'ev.find'], ['ev.cable', 'ev.unplug'], ['ev.button'], ['ev.gear'], ['ev.drive'], ['ev.regen'], ['ev.topup'], ['ev.plug']],
      box: ['battery', 'key', 'charge', 'dash', 'dash', 'motor', 'motor', 'hv', 'charge'], lit: [['low'], ['low', 'id'], ['low', 'id'], ['low', 'id'], ['low', 'id', 'ctl'], ['ctl', 'power', 'turn'], ['regen'], ['topup'], ['plug']], end: 'wheels',
      order: ['key', 'dash', 'battery', 'motor', 'hv', 'charge', 'wheels'], always: ['wheels'], flows: { low: ['battery', 'dash'], id: ['key', 'dash'], ctl: ['dash', 'motor'], power: ['hv', 'motor'], turn: ['motor', 'wheels'], regen: ['motor', 'hv'], topup: ['hv', 'battery'], plug: ['charge', 'hv'] } },
    tires: { steps: [['air.need'], ['air.sensor', 'air.speed', 'air.watch'], ['air.store'], ['air.low'], ['air.flash'], ['air.gauge'], ['air.clear', 'air.again']],
      box: ['tire', 'watch', 'store', 'lamp', 'lamp', 'gauge', 'lamp'], lit: [[], ['feel'], ['feel', 'cmp'], ['feel', 'cmp', 'warn'], ['warn'], ['air'], ['feel', 'cmp']], end: 'lamp',
      order: ['tire', 'watch', 'lamp', 'gauge', 'store'], always: ['lamp'], flows: { feel: ['tire', 'watch'], cmp: ['store', 'watch'], warn: ['watch', 'lamp'], air: ['gauge', 'tire'] } }
  };

  const STILL = ['不转', 'Does not turn'], SPINS = ['转但着不了', 'Turns, no start'], ON = ['一直亮', 'Stays on'], OFF = ['没反应', 'Dead'], PARK = ['挂不了挡', 'Stays in Park'];
  const f = (mode, see, entry) => (box, zh, en, then, signs) => ({ mode, box, name: [zh, en], then, signs: signs || [], entry, see }), dead = f('start', 'dead', 'nostart'), spins = f('start', 'spins', 'nostart'), lit = f('tires', 'lit', 'tpms'), park = f('drive', 'park', 'nostart'), quiet = f('drive', 'quiet', 'nostart'), own = f('own', 'quiet', 'nostart'), NOTREADY = ['就绪灯不亮', 'No ready light'];
  const FAULTS = {
    'nostart.key': dead('key', '车没认出钥匙', 'Key not recognized', { engine: STILL }), 'nostart.jump': dead('battery', '12V 电瓶没电', 'Flat 12 V battery', { engine: STILL }, ['nostart.lights', 'nostart.click']),
    'if.fuel': spins('fuel', '油箱里油不够', 'Not enough fuel', { engine: SPINS }, ['nostart.turn']), 'nostart.flood': spins('engine', '发动机里汽油太多', 'Flooded engine', { engine: SPINS }),
    'evstart.low': f('drive', 'dark', 'nostart')('battery', '12V 低压系统没电', 'Flat 12 V system', { dash: OFF }), 'evstart.key': park('key', '车没认出钥匙', 'Key not recognized', { dash: PARK }),
    'evstart.cable': park('charge', '充电枪没拔', 'Cable still plugged in', { dash: PARK }), 'evstart.hv': park('hv', '高压电池快没电', 'Main battery nearly empty', { dash: PARK }),
    'ready.key': quiet('key', '车没认出钥匙', 'Key not recognized', { dash: NOTREADY }), 'ready.jump': quiet('battery', '12V 电瓶没电', 'Flat 12 V battery', { dash: NOTREADY }, ['ready.dim']),
    'ready.cable': f('drive', 'plugged', 'nostart')('charge', '充电枪没拔', 'Cable still plugged in', { dash: ['开不走', 'Will not go'] }), 'ready.empty': f('drive', 'empty', 'nostart')('hv', '高压电池没电了', 'Main battery empty', { wheels: ['开不走', 'No drive'] }),
    'if.nokey': own('key', '车没认出钥匙', 'Key not recognized', { dash: NOTREADY }), 'if.flat': own('battery', '12V 电瓶没电', 'Flat 12 V battery', { dash: NOTREADY }, ['ready.dim']), 'if.self': f('own', 'early', '')('hv', '高压电池的电不多', 'Main battery is low', { engine: ['自己启动', 'Starts itself'] }),
    'if.wake': f('hybrid', 'noready', '')('battery', '12V 电瓶没电', 'Flat 12 V battery', { dash: ['没有 READY', 'No READY'] }), 'if.early': f('hybrid', 'early', '')('hv', '高压电池的电不多', 'Main battery is low', { engine: ['自己启动', 'Starts itself'] }),
    'if.low': lit('tire', '一个轮胎缺气', 'One tire low on air', { lamp: ON }), 'tpms.temp': lit('tire', '天气突然变冷', 'Sudden cold weather', { lamp: ON }),
    'tpms.leak': lit('tire', '一个轮胎慢慢漏气', 'A slow leak', { lamp: ['灭了又亮', 'Comes back'] }), 'tpms.spare': f('tires', 'blind', 'tpms')('watch', '换上了备胎或别的轮圈', 'Spare or other wheels', { lamp: ['靠不住', 'Unreliable'] }, ['tpms.flash'])
  };

  // The drawings: [x, y] of each box, and each arrow with its colour and path.
  const T1 = 8, T2 = 92, C = [2, 130, 258, 386];
  const SCENES = {
    start: { box: { key: [C[0], T1], dash: [C[1], T1], starter: [C[2], T1], engine: [C[3], T1], battery: [C[2], T2], fuel: [C[3], T2] },
      flow: { id: ['signal', 'M76 33H127'], ctl: ['signal', 'M204 33H255'], power: ['power', 'M294 90V61'], turn: ['turn', 'M332 33H383'], fuel: ['fuel', 'M430 90V61'], back: ['power', 'M400 60C400 86 372 112 333 114'] } },
    hybrid: { box: { battery: [C[0], T1], dash: [C[1], T1], motor: [C[2], T1], wheels: [C[3], T1], charge: [C[1], T2], hv: [C[2], T2], engine: [C[3], T2] },
      flow: { low: ['power', 'M76 33H127'], ctl: ['signal', 'M204 33H255'], power: ['power', 'M280 90V61'], turn: ['turn', 'M332 33H383'], help: ['turn', 'M422 90V61'], gen: ['power', 'M384 117H333'], regen: ['power', 'M308 60V89'], topup: ['power', 'M258 98C246 75 232 75 214 75H54Q38 75 38 61'], plug: ['power', 'M204 117H255'] } },
    own: { box: { battery: [C[0], T1], dash: [C[1], T1], motor: [C[2], T1], wheels: [C[3], T1], key: [C[0], T2], hv: [C[2], T2], engine: [C[3], T2] },
      flow: { low: ['power', 'M76 33H127'], id: ['signal', 'M76 117H150V61'], ctl: ['signal', 'M204 33H255'], power: ['power', 'M280 90V61'], turn: ['turn', 'M332 33H383'], help: ['turn', 'M422 90V61'], gen: ['power', 'M384 117H333'], regen: ['power', 'M308 60V89'], topup: ['power', 'M258 98C246 75 232 75 214 75H54Q38 75 38 61'] } },
    drive: { box: { key: [C[0], T1], dash: [C[1], T1], motor: [C[2], T1], wheels: [C[3], T1], battery: [C[1], T2], hv: [C[2], T2], charge: [C[3], T2] },
      flow: { id: ['signal', 'M76 33H127'], low: ['power', 'M166 90V61'], ctl: ['signal', 'M204 33H255'], power: ['power', 'M280 90V61'], turn: ['turn', 'M332 33H383'], regen: ['power', 'M308 60V89'], topup: ['power', 'M256 117H205'], plug: ['power', 'M384 117H333'] } },
    tires: { box: { tire: [C[0], T1], watch: [194, T1], lamp: [C[3], T1], gauge: [C[0], T2], store: [194, T2] },
      flow: { feel: ['signal', 'M76 33H191'], cmp: ['signal', 'M230 90V61'], warn: ['signal', 'M268 33H383'], air: ['air', 'M38 90V61'] } }
  };
  const SHOW = { key: 'key', dash: 'dash', battery: 'battery', starter: 'engine', engine: 'engine', fuel: 'fuel', motor: 'motor', hv: 'hv', charge: 'charge', wheels: 'tire', tire: 'tire', watch: 'tire', gauge: 'tire', lamp: 'dash', store: 'dash' };
  const NOTE = { zh: { tires: '灯和提示的样子每款车不同，以仪表为准。', start: '这里画的是汽油版。', own: '高压部件和橙色线缆绝对不要碰。', hybrid: '这里画的是混合动力版；旁边的 3D 模型是汽油版，没有画电机和高压电池。高压部件和橙色线缆绝对不要碰。', drive: '高压部件和橙色线缆绝对不要碰。' }, en: { tires: 'The light and messages look different from car to car.', start: 'This shows the gasoline version.', own: 'Never touch high-voltage parts or orange cables.', hybrid: 'This shows the hybrid version. The 3D model beside it is the gasoline one, without the motor and main battery. Never touch high-voltage parts or orange cables.', drive: 'Never touch high-voltage parts or orange cables.' } };
  const T = {
    zh: { modes: { start: '车是怎么启动的', hybrid: '混动版是怎么启动的', own: '混动车是怎么启动的', drive: '电动车怎么开动', tires: '车怎么知道轮胎缺气' }, flows: { signal: '信号', power: '电', turn: '带动', fuel: '汽油', air: '充气' }, box: { key: '钥匙', dash: '启动键', battery: '12V 电瓶', starter: '启动机', engine: '发动机', fuel: '油箱', motor: '电机', hv: '高压电池', charge: '充电口', wheels: '车轮', tire: '轮胎', watch: '监测系统', lamp: '胎压灯', gauge: '你来充气', store: '存下的胎压' }, boxes: { drive: { dash: '屏幕和挡位' } },
      note: m => '这是简化示意图，只说明每个部分做什么，不是接线图。' + NOTE.zh[m], simt: '这是假设，不是在检测你的车。', real: '我的车就是这样，开始检查',
      result: { dead: '按了启动键，发动机不转，车没有启动。', spins: '听得到发动机在转，但就是启动不起来。', lit: '仪表上的胎压灯亮了。', blind: '胎压灯可能先闪再常亮，也不能再提醒你胎压低。', noready: '按了启动键，仪表不出现 READY，车开不走。', quiet: '按了启动键，就绪灯不亮，车开不走。', plugged: '踩刹车、按启动键，车还是启动不了，或挂不了挡。', empty: '高压电池的电用完了，车开不走。', early: '还没开走，发动机就自己响起来。这是正常的，不用修。', dark: '车门、灯和屏幕都没反应。', park: '屏幕可能亮着，但车不肯离开 P 挡。' } },
    en: { modes: { start: 'How the car starts', hybrid: 'How the hybrid version starts', own: 'How a hybrid starts', drive: 'How an electric car drives off', tires: 'How it knows a tire is low' }, flows: { signal: 'Signal', power: 'Power', turn: 'Turns', fuel: 'Gasoline', air: 'Air' }, box: { key: 'Key', dash: 'Start button', battery: '12 V battery', starter: 'Starter', engine: 'Engine', fuel: 'Fuel tank', motor: 'Motor', hv: 'Main battery', charge: 'Charge port', wheels: 'Wheels', tire: 'Tire', watch: 'Monitor', lamp: 'Tire light', gauge: 'You add air', store: 'Stored pressure' }, boxes: { drive: { dash: 'Screen and gear' } },
      note: m => 'A simplified drawing of what each part does, not a wiring diagram. ' + NOTE.en[m], simt: 'This is a made-up case. It is not checking your car.', real: 'My car does this. Start checking',
      result: { dead: 'You press start, but the engine does not turn and the car does not start.', spins: 'You hear the engine turning, but it never starts.', lit: 'The tire light on the dash comes on.', blind: 'The tire light may flash and then stay on, and it can no longer warn you about low pressure.', noready: 'You press start, but the dash never shows READY and the car will not drive.', quiet: 'You press start, but the ready light stays off and the car will not drive.', plugged: 'You press the brake and the start button, but the car will not start or shift.', empty: 'The main battery has run out and the car will not drive.', early: 'The engine starts by itself before you drive off. That is normal and needs no repair.', dark: 'The doors, lights and screens do not respond.', park: 'The screen may be on, but the car will not leave Park.' } }
  };
  const api = K.make({ HYBRID, FACTS, MODES, FAULTS, MANUAL, general: true, SCENES, SHOW, T });
  if (node) module.exports = api; else root.CarWorks = api;
})(typeof self !== 'undefined' ? self : this);
