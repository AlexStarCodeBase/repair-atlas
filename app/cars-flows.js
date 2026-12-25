// Guided checks for cars, added to those in flows.js. There are ten: "will not start", "tire pressure light",
// "check engine light", "engine overheating", "AC not cold", "key fob does nothing", "brake noise", "shaking", "pulls to one side", "glass smears in the rain" and "uses more fuel" (not for electric cars, which have "range drops fast"). Hybrids get wording of their own, because their engine starts and stops by itself. Electric cars have no such engine, so those two are "does not charge" and "range drops fast". A car is listed only when its own
// owner's manual covers the steps; the links with the pages are in relations.js. The order is the same for all of them, and only
// what the manual says differently is written per car. Nothing here takes apart brakes, steering, airbags, fuel lines or high voltage.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./brew-flows.js') : root.AtlasFlows;
  const A = typeof module !== 'undefined' ? require('./cars-models.js') : root.CarAtlas;
  const LINKS = (typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks).LINKS;
  const DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '启动了', 'It started'], STILL = ['no', '还是打不着', 'Still will not start'], BATT = ['12V 电瓶可能没电了', 'the 12 V battery may be flat'];

  // key = [中文, 中文, English, English]: how this car starts when it does not find the key.
  // turn = the manual tells an engine that turns over from one that does not. lights = it says what the lights do on a flat battery.
  // flood = [中文, 中文, English, English, link]: what to do when the engine turns but does not fire. hold = the 15 second start.
  // dial = it has a start switch to turn instead of a button; 'knob' = one that only turns clockwise and springs back. press = the button is held until the engine starts.
  // blade = some versions start with an ordinary key. prep / parkmore = extra words for the first try. fuel = the link behind "is there fuel".
  function nostart(o) {
    const n = {}, last = o.hold ? 'hold' : 'hand', fire = o.flood ? 'flood' : 'hand', add = (i, a) => a ? a[i] : '', knob = o.dial === 'knob', pic = knob ? 'startknob' : o.dial ? 'startdial' : 'startpress';
    // One try tells the causes apart: the reader starts the car once and picks what happened, instead of being asked about the sound, the try and the lights in turn.
    n.start = { kind: 'do', part: 'dash', pic, shots: { yes: 'pair-engineOn', turns: 'pair-engineTurns', key: 'pair-noKey', dim: 'pair-dimDash', click: 'pair-rapid', no: 'pair-engineOff' },
      why: [knob ? 'nostart.knob' : o.dial ? 'nostart.dial' : 'nostart.park', ...(o.turn ? ['nostart.turn'] : []), 'nostart.key', o.lights ? 'nostart.lights' : 'nostart.click'],
      zh: [`${add(0, o.prep)}挂 P，踩实刹车，再${knob ? '把启动旋钮顺时针拧一下，然后松手' : o.dial ? '把启动旋钮拧到 2，然后松手' : o.press ? '按住启动键，发动机一启动就松手' : '按一下启动键'}。发生了什么？`, `${o.lights ? '先打开车内灯，看它有没有变暗。' : ''}${add(0, o.parkmore) || '不要踩油门，也不要一直按着启动键。'}`],
      en: [`${add(1, o.prep)}Shift to P, press the brake pedal firmly, then ${knob ? 'turn the start knob clockwise and let go' : o.dial ? 'turn the start switch to 2 and let go' : o.press ? 'hold the start button and let go as soon as the engine starts' : 'press the start button once'}. What happens?`, `${o.lights ? 'Turn the cabin light on first and watch if it dims. ' : ''}${add(1, o.parkmore) || 'Stay off the accelerator and do not hold the button down.'}`],
      to: [[...WORKS, 'solved'], ['turns', '转得动，但着不了', 'It turns but does not start', 'fuel'], ['key', '提示找不到钥匙', 'A "key not found" message', 'key'], o.lights ? ['dim', '灯很暗、变暗或不亮', 'Lights dim or go out', 'jump', BATT] : ['click', '连续快速的咔哒声', 'Rapid clicking', 'jump', BATT], ['no', '不转或很慢，没有以上情况', 'No or slow turning, none of these', 'key']] };
    n.key = { kind: 'do', part: 'key', pic: knob ? 'keyreader' : o.dial ? 'keycup' : o.slot ? 'keyslot' : 'fobstart', why: ['nostart.key'], zh: [o.key[0], o.key[1] + (o.blade ? '插钥匙启动的车，直接选“还是打不着”。' : '')], en: [o.key[2], o.key[3] + (o.blade ? ' If yours starts with an ordinary key, choose "Still will not start".' : '')],
      to: [[...WORKS, 'solved', ['钥匙电池可能快没电了', 'the key battery may be running low']], [...STILL, 'jump', null]] };
    n.jump = { kind: 'do', part: 'battery', pic: 'twocars', why: ['nostart.jump'], list: 'jump', zh: ['照下面的步骤给 12V 电瓶搭电，再启动。', '不要给结冰、开裂或漏液的电瓶搭电。没有线或没把握，请叫道路救援。'], en: ['Jump-start the 12 V battery with the steps below, then try again.', 'Do not jump a battery that is frozen, cracked or leaking. Call roadside help if you have no cables or are not sure.'],
      to: [[...WORKS, 'solved', BATT], [...STILL, last, null], ['cannot', '没做，或没把握', 'Not done, or not sure', last]] };
    if (o.hold) n.hold = { kind: 'do', part: 'dash', pic: 'starthold', why: ['nostart.hold'], zh: ['拉驻车制动，挂 P，把电源切到 ACC。然后踩实刹车，按住启动键 15 秒。', `不踩刹车按一下启动键，就能切换电源。这是应急办法，启动了也要请经销商检查。${o.blade ? '插钥匙启动的车不适用。' : ''}`], en: ['Set the parking brake, shift to P and switch to ACC. Then press the brake firmly and hold the start button for 15 seconds.', `Pressing the button with your foot off the brake switches the power mode. For emergencies only: have a dealer check the car even if it starts.${o.blade ? ' Not for cars with an ordinary key.' : ''}`],
      to: [[...WORKS, 'solved', ['启动系统可能有故障，需要经销商检查', 'a fault in the starting system, which a dealer should check']], [...STILL, 'hand', null]] };
    n.fuel = { kind: 'ask', part: 'dash', pic: 'fuelgauge', why: ['nostart.fuel', '?nostart.lowfuel'], zh: ['看油表，油箱里还有油吗？', '指针在 E 附近，或低油量灯亮着，就选“不是”。'], en: ['Look at the fuel gauge. Is there fuel in the tank?', 'If it is near E, or the low fuel light is on, answer "No".'],
      to: [['yes', '是', 'Yes', fire], ['no', '不是', 'No', 'refuel', ['油箱里的油不够', 'not enough fuel in the tank']], [...DUNNO, 'refuel']] };
    n.refuel = { kind: 'do', part: 'fuel', pic: 'refuel', why: o.least ? ['nostart.least'] : ['nostart.fuel', '?nostart.lowfuel'], zh: [`${o.least ? `至少加 ${o.least[0]}汽油` : '加一些汽油'}，再启动一次。`, '车开不动，就叫道路救援送油。加油时远离明火，不要抽烟。'], en: [`Add ${o.least ? `at least ${o.least[1]} of ` : 'some '}gasoline, then try to start again.`, 'If you cannot drive to a station, ask roadside help to bring fuel. Keep flames and cigarettes away.'],
      to: [[...WORKS, 'solved'], [...STILL, fire, null]] };
    if (o.flood) n.flood = { kind: 'do', part: 'dash', pic: o.flood[5] || 'gaspedal', why: [o.flood[4]], zh: [o.flood[0], o.flood[1] + '闻到汽油味就停下，不要再试。'], en: [o.flood[2], o.flood[3] + ' If you smell gasoline, stop and do not try again.'],
      to: [[...WORKS, 'solved'], [...STILL, 'hand', null]] };
    return { start: 'start', seen: ['engine', '打不着火的位置', 'Will not start here'], nodes: n };
  }

  // Electric cars: the screens stay dark, or the car will not leave Park. wake / soft / key = [中文, 中文, English, English, drawing]. touch = the screen can be
  // restarted on its own first. trunk = an open front trunk keeps it in Park. charge = the manual says to charge it when a jump start was not enough.
  function nodrive(o) {
    const n = {}, GO = ['yes', '能挂 D 了', 'It shifts to Drive'], NO = ['no', '还是不行', 'Still will not'], ON = ['yes', '屏幕亮了', 'The screen is on'], OFF = ['no', '还是黑的', 'Still dark'], LOW = ['12V 低压系统可能没电了', 'the 12 V system may be flat'];
    const step = (part, why, w, to) => ({ kind: 'do', part, pic: w[4], why: [why], zh: w.slice(0, 2), en: w.slice(2, 4), to });
    n.wake = step('key', 'evstart.wake', o.wake, [[...ON, 'gear'], [...OFF, o.touch ? 'touch' : 'jump', o.touch ? null : LOW]]);
    if (o.touch) n.touch = step('dash', 'evstart.screen', o.touch, [[...ON, 'gear', ['屏幕卡住了，重启后恢复', 'a frozen screen, fixed by the restart']], [...OFF, 'jump', LOW]]);
    n.jump = { kind: 'do', part: 'battery', pic: 'supply', why: ['evstart.low'], list: 'jump', zh: ['照下面的步骤给 12V 低压系统接上外接电源。', '没有电源或没把握，请叫道路救援。不要拿这台车给别的车搭电。'], en: ['Connect an outside 12 V supply with the steps below.', 'Call roadside help if you have no supply or are not sure. Never use this car to jump another one.'], to: [[...ON, 'gear', LOW], [...OFF, 'hand', null], ['cannot', '没有电源，或没把握', 'No supply, or not sure', 'hand']] };
    n.gear = { kind: 'do', part: 'dash', pic: 'gear', why: ['evstart.cable', 'evstart.gear'], zh: [`拔掉充电枪${o.trunk ? '，关严前备箱' : ''}。坐好，踩实刹车，再挂 D。`, '充电枪插着，或没踩刹车，都挂不了挡。'], en: [`Unplug the charging cable${o.trunk ? ' and shut the front trunk' : ''}. Sit down, press the brake firmly and shift to Drive.`, 'It will not shift with the cable in, or without the brake.'], to: [[...GO, 'solved'], [...NO, 'key']] };
    n.key = step('key', 'evstart.key', o.key, [[...GO, 'solved', ['车刚才没认出钥匙', 'the car had not recognized the key']], [...NO, 'soft']]);
    n.soft = step('dash', 'evstart.soft', o.soft, [[...GO, 'solved', ['软件卡住了，重启后恢复', 'a software hang, fixed by the restart']], [...NO, o.charge ? 'charge' : 'hand']]);
    if (o.charge) n.charge = step('charge', 'evstart.hv', o.charge, [[...GO, 'solved', ['高压电池的电太少', 'too little charge in the main battery']], [...NO, 'hand', null], ['cannot', '附近没有充电桩', 'No charger close by', 'hand']]);
    return { start: 'wake', seen: ['dash', '没反应的位置', 'Not responding here'], nodes: n };
  }

  // Hybrids, and electric cars with a key fob and a start button. These start without a sound, so the light on the dash decides. ev = has a charge port instead of a tank.
  // light = [中文, English] the light that means it can drive. key = the start node's words, [中文, 中文, English, English, drawing]. dim = the manual says dim lights mean a flat 12 V battery.
  // empty = the manual says to charge first when the main battery is nearly empty. hold = the 15 second start. acc = that start wants ACC first.
  function ready(o) {
    const n = {}, [L, LE] = o.light, ON = ['yes', '灯亮了', 'The light is on'], OFF = ['no', '还是不亮', 'Still off'], GO = ['yes', '能开走了', 'It drives now'], FAULT = o.ev ? ['电动系统可能有故障', 'a fault in the electric drive system'] : ['混动系统可能有故障', 'a fault in the hybrid system'], KEYLOW = ['钥匙电池可能快没电了', 'the key battery may be running low'], last = o.hold ? 'hold' : 'hand';
    // One press tells the causes apart. A tank or main battery that is nearly empty is an answer here, not a question of its own later on.
    n.press = { kind: 'do', part: 'dash', pic: 'startpress', shots: { yes: 'pair-ready', key: 'pair-noKey', dim: 'pair-dimDash', low: o.ev ? 'pair-battEmpty' : 'pair-fuelLow', no: 'pair-notReady' },
      why: ['ready.start', 'ready.on', ...(o.ev ? ['ready.cable'] : []), 'ready.key', o.dim ? 'ready.dim' : 'ready.jump', ...(o.ev ? o.empty ? ['ready.empty'] : [] : ['nostart.fuel', '?nostart.lowfuel'])],
      zh: [`${o.ev ? '拔掉充电枪。' : ''}挂 P，踩实刹车，再按一下启动键。仪表上是哪一种？`, `不要踩油门。先打开车内灯，看它暗不暗。${L}亮着就是启动了，没有声音是正常的。已经亮着，就不用再按。`],
      en: [`${o.ev ? 'Unplug the charging cable. ' : ''}In P, brake firmly and press the start button once. What does the dash show?`, `Stay off the accelerator. Turn the cabin light on first and see if it is dim. When ${LE} is on, the car has started. Hearing nothing is normal. If it is on already, do not press again.`],
      to: [[...ON, 'gear', null], ['key', '提示找不到钥匙', 'A "key not found" message', 'key'], ['dim', '灯很暗、不亮，或仪表全黑', 'Lights dim or dead, or a black dash', 'jump', BATT],
        ...(!o.ev ? [['low', '油表快到底，或低油量灯亮', 'Fuel gauge near empty, or its light is on', 'refuel', ['油箱里的油不够', 'not enough fuel in the tank']]] : o.empty ? [['low', '电量快到 0', 'Charge close to 0', 'charge', ['高压电池的电太少', 'too little charge in the main battery']]] : []),
        ['no', '灯不亮，也没有以上情况', 'Light stays off, none of these', 'key']] };
    n.gear = { kind: 'do', part: 'dash', pic: 'gear', why: o.ev ? ['ready.cable', 'ready.shift'] : ['ready.on'], zh: [`${o.ev ? '拔掉充电枪。' : ''}坐好，踩实刹车，再挂 D。`, o.ev ? '充电枪插着，或没踩刹车，都挂不了挡。' : '发动机会在需要时自己启动，起步时没声音也能开。'], en: [`${o.ev ? 'Unplug the charging cable. ' : ''}Sit down, press the brake firmly and shift to Drive.`, o.ev ? 'It will not shift with the cable in, or without the brake.' : 'The engine starts by itself when it is needed. The car can pull away without a sound.'],
      to: [[...GO, 'solved'], ['no', '挂不了 D', 'It will not shift', ...(o.ev ? ['hand', ['换挡或电动系统可能有故障', 'a fault in the shifter or the electric drive system']] : ['goto:shift'])]] };
    n.key = { kind: 'do', part: 'key', pic: o.key[4] || 'fobstart', why: ['ready.key'], zh: o.key.slice(0, 2), en: o.key.slice(2, 4), to: [[...ON, 'solved', KEYLOW], [...OFF, 'jump', null]] };
    if (o.ev && o.empty) {
      n.charge = { kind: 'do', part: 'charge', pic: 'charge', why: ['ready.empty'], zh: ['插上附近的充电桩，先充一会儿。拔掉后，踩住刹车再启动。', '车开不动，附近又没有充电桩，就叫道路救援。'], en: ['Plug in at a charger close by and charge for a while. Unplug, hold the brake and start again.', 'If the car cannot move and no charger is near, call roadside help.'], to: [[...ON, 'solved'], [...OFF, 'jump', null], ['cannot', '附近没有充电桩', 'No charger close by', 'hand']] };
    }
    if (!o.ev) {
      n.refuel = { kind: 'do', part: 'fuel', pic: 'refuel', why: ['nostart.fuel', '?nostart.lowfuel'], zh: ['加一些汽油，再启动一次。', '车开不动，就叫道路救援送油。加油时远离明火，不要抽烟。'], en: ['Add some gasoline, then try to start again.', 'If you cannot drive to a station, ask roadside help to bring fuel. Keep flames and cigarettes away.'], to: [[...ON, 'solved'], [...OFF, 'jump', null]] };
    }
    n.jump = { kind: 'do', part: 'battery', pic: 'supply', why: ['ready.jump'], list: 'jump', zh: ['照下面的步骤给 12V 电瓶搭电，再启动。', '橙色线缆绝对不要碰。没有线或没把握，请叫道路救援。'], en: ['Jump-start the 12 V battery with the steps below, then try again.', 'Never touch orange cables. Call roadside help if you have no cables or are not sure.'], to: [[...ON, 'solved', BATT], [...OFF, last, last === 'hand' ? FAULT : null], ['cannot', '没做，或没把握', 'Not done, or not sure', 'hand']] };
    if (o.hold) n.hold = { kind: 'do', part: 'dash', pic: 'starthold', why: ['ready.hold'], zh: ['拉驻车制动，挂 P，把电源切到 ACC。然后踩实刹车，按住启动键 15 秒。', '不踩刹车按一下启动键，就能切换电源。这是应急办法，启动了也要请经销商检查。'], en: ['Set the parking brake, shift to P and switch to ACC. Then press the brake firmly and hold the start button for 15 seconds.', 'Pressing the button with your foot off the brake switches the power mode. For emergencies only: have a dealer check the car even if it starts.'],
      to: [[...ON, 'solved', ['启动系统可能有故障，需要经销商检查', 'a fault in the starting system, which a dealer should check']], [...OFF, 'hand', FAULT]] };
    return { start: 'press', seen: ['dash', '看这里的灯', 'Look for the light here'], nodes: n };
  }

  // Tire pressure light. Works for electric cars as well. drive = what clears the light once the tires are right. reset = [中文, 中文, English, English]: how to
  // store the new pressures. first = the manual wants them stored after every change, so that comes before the drive. again = the manual names leaks.
  // cold = it says cold weather lowers the pressure. spare = it says other wheels can upset the system. beep = the car signals when a tire is full.
  function tpms(o) {
    const n = {}, OUT = ['yes', '灯灭了', 'The light is off'], ON = ['no', '灯还亮着', 'The light is still on'], END = ['某个轮胎在漏气，或胎压监测系统有故障', 'a leaking tire, or a fault in the monitoring system'];
    const FAULT = ['胎压监测系统可能有故障', 'a fault in the tire pressure monitoring system'], next = o.first ? 'reset' : 'drive';
    n.light = { kind: 'ask', part: 'dash', pic: 'tirelamp', why: ['tpms.low', 'tpms.flash'], zh: ['启动后，胎压灯是怎么亮的？', '盯着仪表看大约一分钟。'], en: ['After you start the car, how does the tire light come on?', 'Watch the dash for about a minute.'],
      to: [['steady', '一直亮', 'It stays on', 'look'], ['flash', '先闪约一分钟，再常亮', 'It flashes for about a minute, then stays on', o.spare === 0 ? 'hand' : 'wheels', FAULT], [...DUNNO, 'look']] };
    if (o.spare !== 0) n.wheels = { kind: 'ask', part: 'tire', pic: 'spare', why: ['tpms.spare'], zh: ['最近换过轮胎、轮圈，或装着备胎吗？', '这时灯不能提醒你胎压低，要自己用胎压计量。'], en: ['Were the tires or wheels changed lately, or is the spare on?', 'For now the light cannot warn you about low pressure, so check the tires with a gauge.'],
      to: [['yes', '是', 'Yes', 'hand', ['换上的车轮没有传感器，或没有和车配对', 'a wheel without a sensor, or one the car does not know yet']], ['no', '没有', 'No', 'hand', FAULT], [...DUNNO, 'hand', FAULT]] };
    n.look = { kind: 'ask', part: 'tire', pic: 'flat', why: ['tpms.low'], zh: ['停在安全的地方，绕车看一圈。有轮胎瘪了、裂了或扎了东西吗？', '看着不瘪也可能缺气，下一步会用胎压计量。'], en: ['Park somewhere safe and walk around the car. Is a tire flat, cut or pierced?', 'A tire can be low without looking flat. The next step measures it.'],
      to: [['yes', '有', 'Yes', 'flat', ['轮胎扎了或破了', 'a punctured or damaged tire']], ['no', '没有', 'No', 'gauge'], [...DUNNO, 'gauge']] };
    n.flat = { kind: 'do', part: 'tire', pic: 'swap', why: ['tpms.low'], list: 'flat', zh: ['不要继续开。按下面的步骤处理，或叫道路救援。', '处理好也要尽快去轮胎店修好原来的轮胎。'], en: ['Do not drive on it. Use the steps below, or call roadside help.', 'Even then, have a tire shop repair the original tire soon.'],
      to: [['done', '处理好了，还要去修胎', 'Done, now to the tire shop', 'hand'], ['cannot', '做不了，或没把握', 'Cannot do it, or not sure', 'hand']] };
    n.gauge = { kind: 'ask', part: 'tire', pic: 'tirecheck', why: ['tpms.label', 'tpms.cold', ...(o.cold === 0 ? [] : ['tpms.temp'])], zh: ['停车 3 小时后，用胎压计量四个轮胎。有低于门框标签的吗？', '标签在驾驶座门框上。不要照轮胎侧面的数字充气。'], en: ['After 3 hours parked, measure all four tires with a gauge. Is any below the door label?', 'The label is in the driver\'s door opening. Do not go by the number on the side of the tire.'],
      to: [['yes', '有，偏低', 'Yes, at least one', o.again === 0 ? 'fill' : 'again'], ['no', '四个都够', 'No, all four are right', next], ['unsure', '没有胎压计，或不确定', 'No gauge, or not sure', 'fill']] };
    if (o.again !== 0) {
      n.again = { kind: 'ask', part: 'tire', pic: 'nail', why: ['tpms.leak'], zh: ['这个轮胎最近充过气，又低了吗？', '只有一个轮胎反复变低，多半在漏气。'], en: ['Was this same tire filled lately, and is it low again?', 'One tire that keeps going low is probably leaking.'],
        to: [['yes', '是，又低了', 'Yes, low again', 'leak', ['这个轮胎在慢慢漏气', 'a slow leak in that tire']], ['no', '不是', 'No', 'fill'], [...DUNNO, 'fill']] };
      n.leak = { kind: 'do', part: 'tire', pic: 'tireshop', why: ['tpms.leak'], zh: ['先充到门框标签的数字，再去轮胎店查漏气。', '充不进气，或很快又瘪，就不要开，叫道路救援。'], en: ['Fill it to the number on the door label, then have a tire shop look for the leak.', 'If it will not hold air, do not drive. Call roadside help.'],
        to: [['yes', '修好了，灯灭了', 'Repaired, light off', 'solved'], ['no', '还没修，或查不出', 'Not yet, or nothing found', 'hand']] };
    }
    n.fill = { kind: 'do', left: o.first ? 'hand' : undefined, part: 'tire', pic: 'inflate', why: ['tpms.label'], zh: ['把四个轮胎都充到门框标签的数字，拧回气门帽。', o.beep ? '用胎压计核对。有充气提示的车，充够时喇叭会响一声。' : '充多了，就按一下气门中间的小针放掉一点，再量一次。'], en: ['Fill all four tires to the number on the door label and put the valve caps back.', o.beep ? 'Check with a gauge. On cars with a fill alert, the horn sounds once when a tire is full.' : 'If a tire is too full, press the small pin in the middle of the valve to let air out, then measure again.'],
      to: [...(o.first ? [['done', '都充好了', 'All filled', 'reset']] : [[...OUT, 'solved', ['轮胎气不够', 'low tire pressure']], ['no', '充好了，灯还亮', 'Filled, light still on', 'drive']]), ['burst', '充不进，或很快又瘪', 'Will not hold air', 'flat', ['轮胎扎了或破了', 'a punctured or damaged tire']]] };
    if (!o.first) n.drive = { kind: 'do', part: 'dash', pic: o.restart ? 'startpress' : 'drive', why: ['tpms.drive'], zh: [o.drive[0], '车发飘、跑偏或抖动，就马上找安全的地方停下。'], en: [o.drive[1], 'If the car wanders, pulls or shakes, stop somewhere safe at once.'],
      to: [[...OUT, 'solved', ['轮胎气不够', 'low tire pressure']], [...ON, o.reset ? 'reset' : 'hand', o.reset ? null : END]] };
    if (o.reset) n.reset = { kind: 'do', part: 'dash', pic: 'tpmsset', why: ['tpms.reset'], zh: o.reset.slice(0, 2), en: o.reset.slice(2),
      to: [[...OUT, 'solved', ['轮胎气不够，或胎压没有重新存入', 'low tire pressure, or pressures that were not stored again']], [...ON, 'hand', END]] };
    return { start: 'light', seen: ['dash', '灯在这里', 'Light is here'], nodes: n };
  }

  // Check engine light, gasoline cars only. slow = [中文, 中文, English, English]: what the manual says to do while it flashes. blink = the link behind that.
  // still = a car whose light has gone steady again may go on to the later steps. cap = it has a fuel cap that clicks; 'maybe' = we could not find out, so the reader looks.
  // door / adapter = other ways this maker's filler can turn the light on. low = [中文, English] amount of fuel, or 1. oil = low oil can lead to this light.
  // stay = the manual lets it go through some ordinary driving first. code = 0: the maker does not want owners to plug anything into the diagnostic port. go = extra words for driving on.
  function mil(o) {
    const n = {}, FAULT = o.code === 0 ? ['发动机或排放系统可能有故障，要请维修店读故障码', 'a fault in the engine or the emission control system, which a shop should read the code for'] : ['发动机或排放系统可能有故障', 'a fault in the engine or the emission control system'], MISS = ['发动机可能缺火', 'the engine may be misfiring'], last = o.code === 0 ? 'hand' : 'code', end = to => to === 'hand' || to === 'code' ? FAULT : null;
    const order = [o.cap && 'cap', o.door && 'door', o.adapter && 'adapter', o.low && 'level', o.oil && 'oil', o.stay && 'trips', last].filter(Boolean), after = k => order[order.indexOf(k) + 1], first = order[0];
    const slow = o.slow || ['松开油门，找安全的地方停车，熄火。', '不要急加速，也不要拖重物。', 'Ease off the accelerator, stop somewhere safe and switch the engine off.', 'No hard acceleration and no towing.'];
    n.light = { kind: 'ask', part: 'dash', pic: 'millamp', why: ['mil.steady', o.blink || 'mil.flash'], zh: ['发动机启动后，故障灯是一直亮，还是在闪？', '左边是一直亮，右边是在闪。闪比一直亮急得多。'], en: ['With the engine running, is the light steady or flashing?', 'Left is steady, right is flashing. Flashing is far more urgent.'],
      to: [['steady', '一直亮', 'Steady', 'other'], ['flash', '在闪', 'Flashing', 'slow', MISS], [...DUNNO, 'other']] };
    n.slow = { kind: 'do', part: 'dash', pic: 'roadside', why: [o.blink || 'mil.flash'], zh: [slow[0], slow[1] + '不要停在干草上，排气管很烫。'], en: [slow[2], slow[3] + ' Do not park on dry grass, because the exhaust is very hot.'],
      to: [['stopped', '已停好，还会闪或抖', 'Stopped, still flashing or shaking', 'hand', MISS], ['steady', '不闪也不抖了，灯还亮', 'Calm now, but the light is on', 'hand', ['发动机可能缺过火，仍要尽快检查', 'an earlier misfire, which still needs checking soon']]] };
    n.other = { kind: 'ask', part: 'dash', pic: 'milonly', shots: { none: 'milonly', red: 'milred', shake: 'milshake', unsure: 'look' }, why: ['mil.red', '?mil.oilred'], zh: ['除了这个灯，还有别的不对劲吗？', '有冒烟、焦味或汽油味，马上停车，点右上角的“冒烟、焦味或汽油味”。'], en: ['Apart from this light, is anything else wrong?', 'With smoke, a burning smell or a gasoline smell, stop at once and use the red link about smoke at the top.'],
      to: [['none', '没有，开起来正常', 'No, it drives normally', first], ['red', '还有红灯亮着', 'A red light is on too', 'red'], ['shake', '车在抖，或没劲', 'It shakes or has no power', 'slow', MISS], [...DUNNO, first]] };
    n.red = { kind: 'ask', part: 'dash', pic: 'milred', shots: { heat: 'redheat', oil: 'redoil', batt: 'battlamp', unsure: 'warnlamp' }, why: ['mil.red', '?mil.oilred'], zh: ['先停到安全的地方，熄火。亮的是哪个红灯？', '水温高时，绝对不要打开水箱盖。'], en: ['Stop somewhere safe and switch off first. Which red light is on?', 'A hot engine means the radiator cap stays shut, always.'],
      to: [['heat', '水温', 'Temperature', 'goto:overheat'], ['oil', '机油', 'Oil', 'goto:oillight'], ['batt', '电瓶', 'Battery', 'goto:battlight'], ['unsure', '别的，或不确定', 'Another one, or not sure', 'hand', ['红灯代表更急的故障，先不要开', 'a more urgent fault behind the red light, so do not drive on']]] };
    if (o.cap) n.cap = { kind: 'do', left: after('cap'), part: 'fuel', pic: 'gascap', why: ['mil.cap'], zh: ['熄火，打开加油口，把油箱盖拧到听见“咔哒”。', `先看盖子边上有没有夹住东西。远离明火和香烟。${o.cap === 'maybe' ? '没有油箱盖的车，选“本来就是紧的”。' : ''}`], en: ['Switch off, open the fuel door and turn the cap until it clicks.', `Check that nothing is caught under the cap. Keep flames and cigarettes away.${o.cap === 'maybe' ? ' If your car has no cap, choose "It was already tight".' : ''}`],
      to: [['loose', '刚才松了，已拧紧', 'It was loose, now tight', 'trips', ['油箱盖没拧紧', 'a loose fuel cap']], ['tight', '本来就是紧的', 'It was already tight', after('cap'), end(after('cap'))], ['broken', '盖子坏了或不见了', 'The cap is damaged or missing', 'hand', ['油箱盖坏了，要换同车型的盖子', 'a bad fuel cap, which needs one made for this car']]] };
    if (o.door) n.door = { kind: 'do', part: 'fuel', pic: 'fueldoor', why: ['mil.door'], zh: ['把加油口的小门完全关严，看灯灭没灭。', '这款车没有油箱盖要拧。门关严后，灯大约 5 秒就会灭。'], en: ['Shut the fuel door completely, then see if the light goes off.', 'There is no fuel cap to tighten on this car. With the door shut, the light should go off in about 5 seconds.'],
      to: [['off', '灯灭了', 'The light is off', 'solved', ['加油口的门没关严', 'a fuel door that was not fully shut']], ['on', '灯还亮着', 'The light is still on', after('door'), end(after('door'))]] };
    if (o.adapter) n.adapter = { kind: 'do', left: after('adapter'), part: 'fuel', pic: 'funnel', why: ['mil.adapter'], zh: ['熄火，打开加油口，看加油漏斗是不是还插在里面。', '用油桶加过油才会用到它。插着就拔出来。这款车没有油箱盖要拧。'], en: ['Switch off, open the fuel door and see if the filling funnel is still in there.', 'It is only used to fill up from a gas can. If it is there, take it out. This car has no fuel cap to tighten.'],
      to: [['out', '刚才插着，已拔掉', 'It was there, now removed', 'trips', ['加油漏斗忘了拔', 'a funnel left in the filler']], ['asis', '里面没有漏斗', 'No funnel in there', after('adapter'), end(after('adapter'))]] };
    if (o.low) {
      n.level = { kind: 'ask', part: 'dash', pic: 'fuelgauge', why: ['mil.low'], zh: ['看油表，油快用完了吗？', '指针在 E 附近，或低油量灯亮着，就选“是”。'], en: ['Look at the fuel gauge. Is the tank nearly empty?', 'If it is near E, or the low fuel light is on, answer "Yes".'],
        to: [['yes', '是', 'Yes', 'refuel', ['油箱里的油太少', 'too little fuel in the tank']], ['no', '不是', 'No', after('level'), end(after('level'))], [...DUNNO, 'refuel']] };
      n.refuel = { kind: 'do', part: 'fuel', pic: 'refuel', why: ['mil.low'], zh: [`尽快去加油${o.low[0] ? `，至少 ${o.low[0]}` : ''}。`, '加油时熄火，远离明火，不要抽烟。跳枪后不要再硬加。'], en: [`Fill up soon${o.low[1] ? `, with at least ${o.low[1]}` : ''}.`, 'Switch off, keep flames and cigarettes away, and stop when the nozzle clicks off.'],
        to: [['done', '加好了', 'Done', 'trips'], ['off', '加完灯就灭了', 'Done, and the light went off', 'solved', ['油箱里的油太少', 'too little fuel in the tank']]] };
    }
    if (o.oil) n.oil = { kind: 'do', part: 'oil', pic: 'dip', why: ['mil.oil'], list: 'oilcheck', zh: ['停在平地，熄火等几分钟，拔油尺看机油够不够。', '发动机和排气管很烫，不要碰。'], en: ['Park on level ground, switch off, wait a few minutes and check the oil on the dipstick.', 'Keep your hands off the hot engine and exhaust.'],
      to: [['low', '偏低，已补到位', 'It was low, now topped up', 'trips', ['机油不够', 'too little engine oil']], ['fine', '油位正常', 'The level is fine', after('oil'), null], ['cannot', '看不懂，或没把握', 'Cannot tell, or not sure', after('oil')]] };
    if (o.cap || o.adapter || o.low || o.oil || o.stay) n.trips = { kind: 'do', part: 'dash', pic: 'drive', why: [o.stay ? 'mil.stay' : 'mil.trips'], zh: ['照常用车几次，看灯灭没灭。', '灯不会马上灭。途中灯闪、车抖或没劲，就减速停车。'], en: ['Use the car normally for a few trips and see if the light goes off.', 'It does not go off at once. If it flashes, or the car shakes or loses power, slow down and stop.'],
      to: [['off', '灯灭了', 'The light is off', 'solved'], ['on', '灯还亮着', 'The light is still on', last, FAULT]] };
    if (last === 'code') n.code = { kind: 'do', part: 'dash', pic: 'obd', why: ['mil.code'], zh: ['用 OBD2 读码器读出故障码，记下来。', `很多配件店可以免费代读。代码只说明哪个系统有问题，不要照着代码直接买零件。${o.go ? o.go[0] : ''}`], en: ['Read the code with an OBD2 scanner and write it down.', `Many parts stores read it for free. The code only names the system with a problem, so do not buy parts from it.${o.go ? ' ' + o.go[1] : ''}`],
      to: [['read', '读到了，看是哪一种', 'I have the code, what is it?', 'goto:codes', FAULT], ['cannot', '读不了', 'Cannot read it', 'hand']] };
    return { start: 'light', seen: ['dash', '灯在这里', 'Light is here'], nodes: n };
  }

  // Electric cars: it does not charge. The light at the port says which way to go. soft = [中文, 中文, English, English]: what the manual gives as a last try.
  // light = this car's own question about the light or the message: part, drawing, words and answers. shut = 0: nothing in its manual about dirt in the port. swap / soft are left out when the manual has no such step.
  // plug = the answer that means "not fully in" has its own color on this car. sleep = the light is off while the car is asleep. later = where to turn the schedule off.
  function charging(o) {
    const n = {}, ON = ['yes', '开始充电了', 'It is charging'], NO = ['no', '还是充不进', 'Still not charging'], SCHED = ['设了定时充电', 'a charging schedule'], CAR = ['车的充电系统可能有故障', 'a fault in the car\'s charging system'], first = o.shut === 0 ? 'light' : 'port', last = o.soft ? 'soft' : 'hand';
    n.heat = { kind: 'ask', part: 'charge', pic: 'hotplugs', why: ['charge.heat'], zh: ['插头、插座或充电线发烫、变色或破损吗？', '冒烟、有焦味或起火，就远离车辆，点右上角的“冒烟、焦味”那一行。'], en: ['Is the plug, outlet or cable hot, discolored or damaged?', 'With smoke, a burning smell or fire, move away from the car and use the red link about smoke at the top.'],
      to: [['yes', '是', 'Yes', 'leave', ['插座、插头或充电线过热', 'an overheating outlet, plug or cable']], ['no', '没有', 'No', first], [...DUNNO, 'leave']] };
    n.leave = { kind: 'do', part: 'charge', pic: 'breaker', why: ['charge.heat'], zh: ['先关掉这个插座的断路器，不要再用它充电。', '请电工检查插座。发烫或融化的插头，不要用手去拔。'], en: ['Switch off the breaker for that outlet and stop charging from it.', 'Have an electrician check the outlet. Do not pull out a plug that is hot or melted.'],
      to: [['done', '已停用', 'Stopped using it', 'hand', ['插座、插头或充电线过热', 'an overheating outlet, plug or cable']], ['cannot', '够不到，或没把握', 'Cannot reach it, or not sure', 'hand', ['不要再用这个插座充电，请电工检查', 'do not charge from this outlet, and have an electrician check it', 'until']]] };
    if (first === 'port') n.port = { kind: 'ask', part: 'charge', pic: 'portlook', why: ['charge.debris'], zh: ['拔下充电枪。充电口或插头里有脏东西吗？', '只用眼睛看。不要伸手，也不要用工具去掏。'], en: ['Unplug the cable. Is there dirt or anything else in the port or the plug?', 'Only look. Do not put your fingers or a tool inside.'],
      to: [['yes', '有', 'Yes', 'hand', ['充电口或插头里有异物', 'something in the charge port or the plug']], ['no', '干净', 'No, it is clean', 'light'], [...DUNNO, 'light']] };
    n.light = o.light ? { kind: 'ask', part: 'charge', ...o.light, to: [...o.light.to.map(a => a.length > 4 ? a : a[3] === 'later' ? [...a, SCHED] : a), [...DUNNO, 'seat']] } : { kind: 'ask', part: 'charge', pic: 'portblue', shots: { red: 'portred', blue: 'portbluesteady', off: 'portoff', unsure: 'look' }, why: ['charge.light'], zh: [`再插上。充电口的灯是什么样？`, '绿灯闪是正在充电，绿灯一直亮是充好了。'], en: ['Plug it back in. What does the light at the port show?', 'Pulsing green means it is charging. Solid green means it is done.'],
      to: [['red', o.plug ? '红色或橙色' : '红色', o.plug ? 'Red or amber' : 'Red', 'seat'], ['blue', '蓝色，一直亮', 'Solid blue', 'later', SCHED], ['off', '不亮', 'No light', o.sleep ? 'wake' : 'seat'], [...DUNNO, 'seat']] };
    if (o.sleep) n.wake = { kind: 'do', part: 'charge', pic: 'unlockcar', why: ['charge.sleep'], zh: ['解锁车辆，或按一下充电枪上的按钮，再看灯。', '车锁着又停了很久，灯会自己关掉。'], en: ['Unlock the car or press the button on the charging handle, then look again.', 'The light switches itself off when the car has been locked and asleep for a while.'], to: [[...ON, 'solved'], [...NO, 'seat']] };
    n.later = { kind: 'do', part: 'dash', pic: 'screen', why: ['charge.later'], zh: o.later.slice(0, 2), en: o.later.slice(2), to: [[...ON, 'solved', SCHED], [...NO, 'seat', null]] };
    n.seat = { kind: 'do', part: 'charge', pic: 'charge', why: ['charge.seat'], zh: ['拔下来，对正，再用力插到底。', '看屏幕上有没有写原因，记下来。'], en: ['Unplug it, line it up and push it all the way in.', 'Read any message on the screen and write it down.'], to: [[...ON, 'solved', ['插头没插到底', 'a plug that was not fully in']], [...NO, o.swap ? 'swap' : last, o.swap ? null : CAR]] };
    if (o.swap) n.swap = { kind: 'do', part: 'charge', pic: 'charge', why: ['charge.swap'], zh: [o.swap[0], '换了就能充，说明问题在原来的充电设备，不在车上。'], en: [o.swap[1], 'If that works, the fault is in the first charger and not in the car.'], to: [[...ON, 'solved', ['原来的充电桩、插座或线有问题', 'a fault in the first charger, outlet or cable']], [...NO, last, CAR], ['cannot', '附近没有别的', 'Nothing else close by', last]] };
    if (o.soft) n.soft = { kind: 'do', part: 'dash', pic: o.soft[4], why: ['charge.soft'], zh: o.soft.slice(0, 2), en: o.soft.slice(2, 4), to: [[...ON, 'solved', ['软件卡住了，重启后恢复', 'a software hang, fixed by the restart']], [...NO, 'hand', CAR]] };
    return { start: 'heat', seen: ['charge', '充不进电的位置', 'Not charging here'], nodes: n };
  }

  // Engine overheating. off = the manual says to switch off at once; the others say to let the engine idle while there is no steam.
  // idle = [中文, English] how long to idle. fan = the manual has you look at the cooling fan while it idles. heater = it has you turn the heater up.
  // stay = still hot after idling means a service call. front = clear the front air intakes. half = fill only halfway. slow = drive slowly for about 10 minutes first.
  // mark = the reservoir has one mark, not two. neck = the marks are inside the filler neck, so the cold cap has to come off.
  // acfan = look at the fan after a restart with the AC on. pro: 'fill' = only a workshop adds coolant, 'level' = it also checks it, 'drive' = get help before driving on, 'all' = an overheated car goes to a dealer anyway.
  function heat(o) {
    const n = {}, LEAK = ['冷却液在漏', 'a coolant leak'], LOW = ['冷却液不够', 'too little coolant'], FAN = ['散热风扇不转', 'a cooling fan that does not turn'], AGAIN = ['冷却系统还有故障，需要维修人员检查', 'a fault in the cooling system, which a technician should find'];
    const pro = o.pro || '', check = pro === 'level' ? 'leak' : 'level', cool = o.front ? 'front' : check, end = pro === 'all' || pro === 'drive' ? 'hand' : 'restart';
    n.steam = { kind: 'ask', part: 'hood', pic: 'steamhood', why: ['heat.steam'], zh: ['先停到安全的地方，挂 P。引擎盖里冒蒸汽，或者车下在流水吗？', '有火苗或烧焦味，人马上离开车，拨打 911。'], en: ['Stop somewhere safe and shift to P. Is there steam from the hood, or liquid running out under the car?', 'With flames or a burning smell, get everyone away from the car and call 911.'],
      to: [['yes', '有', 'Yes', 'steamoff'], ['no', '都没有', 'No, neither', o.off ? 'off' : 'watch'], [...DUNNO, 'steamoff']] };
    n.steamoff = { kind: 'do', left: 'hand', part: 'hood', pic: 'standback', why: ['heat.steam', '?heat.hood', 'heat.cap'], zh: ['马上熄火，人离车头远一点。引擎盖先不要开。', '蒸汽和热水会烫伤人。等蒸汽没了、发动机完全凉了再看。'], en: ['Switch the engine off at once and stay back from the front of the car. Leave the hood shut.', 'Steam and hot water burn. Wait until the steam has gone and the engine is fully cold before you look.'],
      to: [['cold', '凉透了，不冒了', 'It is cold and has stopped', cool], ['leak', '还在漏，或不敢看', 'Still leaking, or I would rather not look', 'hand', LEAK]] };
    if (!o.off) {
      const warm = o.heater ? ['关掉空调，暖风开到最热、风量最大，打开车窗。', 'Turn the AC off, set the heater to its hottest with full fan and open the windows.'] : ['关掉空调。', 'Turn the AC off.'];
      // The fan and the gauge are watched in the same few minutes, with one ending each.
      n.watch = { kind: 'do', part: o.fan ? 'coolant' : 'dash', pic: o.fan ? 'fan' : 'tempgauge', why: ['heat.run', ...(o.fan ? ['heat.fan'] : []), ...(o.heater ? ['heat.heater'] : [])],
        zh: [o.fan ? `先不要熄火，怠速${o.idle[0]}。打开引擎盖看风扇转不转，再看水温有没有降。` : `让发动机怠速${o.idle[0]}，看水温有没有降。`, `${warm[0]}${o.fan ? '手、头发和衣服离风扇远一点。风扇不转，' : ''}水温还往上走，或冒出蒸汽，就马上熄火。`],
        en: [o.fan ? `Let the engine idle ${o.idle[1]}. Open the hood: does the fan turn? Then watch whether the temperature drops.` : `Let the engine idle ${o.idle[1]} and watch whether the temperature comes down.`, `${warm[1]} ${o.fan ? 'Keep hands, hair and clothes well away from the fan. If the fan is still, the temperature keeps climbing' : 'If it keeps climbing'}, or steam appears, switch off at once.`],
        to: [['down', '降下来了', 'It came down', 'off'], ...(o.fan ? [['fan', '风扇不转，我已经熄火', 'The fan is still, and I switched off', 'hand', FAN]] : []), ['hot', '没降，我已经熄火', 'It did not, and I switched off', o.stay ? 'hand' : 'off', o.stay ? AGAIN : null]] };
    }
    n.off = { kind: 'do', part: 'coolant', pic: 'hotcap', why: [o.off ? 'heat.stop' : 'heat.wait', '?heat.cooldown', '?heat.hood', 'heat.cap'], zh: [`${o.off ? '关掉空调，马上熄火' : '熄火'}，等发动机完全凉下来，至少 30 分钟。`, '热的时候绝对不要打开水箱盖或副水箱盖，滚烫的水会喷出来。'], en: [`${o.off ? 'Turn the AC off and switch the engine off right away.' : 'Switch the engine off.'} Let it cool completely, for at least 30 minutes.`, 'Never open the radiator cap or the coolant reservoir while it is hot. Scalding liquid sprays out.'],
      to: [['cold', '已经凉透', 'It is cold now', cool], ['cannot', '等不了，或位置不安全', 'Cannot wait, or not a safe spot', 'hand']] };
    if (o.off) n.off.why.push('heat.wait');
    if (o.front) n.front = { kind: 'do', part: 'coolant', pic: 'grille', why: ['heat.front'], zh: ['看车头的进气口，把堵住的树叶、泥或雪清掉。', '进气口堵了，风吹不到散热器。'], en: ['Look at the air openings at the front and clear away leaves, mud or snow.', 'When they are blocked, no air reaches the radiator.'],
      to: [['clear', '清掉了', 'Cleared it', check, ['车头进气口堵了', 'blocked air openings at the front']], ['fine', '本来就没堵', 'It was not blocked', check]] };
    // Where only a workshop checks the coolant, the reader just looks for a leak. Everywhere else a leak is one of the answers about the level.
    if (pro === 'level') n.leak = { kind: 'ask', part: 'coolant', pic: 'drip', why: ['heat.leak', 'heat.drip'], zh: ['看水管、散热器和车底，有没有漏冷却液？', '冷却液多半有颜色。只滴清水，通常是空调的水，属于正常。'], en: ['Look at the hoses, the radiator and under the car. Is coolant leaking?', 'Coolant is usually colored. Clear water alone normally comes from the AC and is fine.'],
      to: [['yes', '在漏', 'Yes', 'hand', LEAK], ['no', '没有', 'No', 'limp'], [...DUNNO, 'limp']] };
    if (pro === 'level') n.limp = { kind: 'do', part: 'dash', pic: 'drive', why: ['heat.limp', 'heat.dealer'], zh: ['水温低于红色区域，才慢慢开到最近的维修店。', '路上不要急加速。冷却液要由维修店检查和添加，不要自己加。'], en: ['Only with the temperature below the red zone, drive gently to the nearest workshop.', 'Do not accelerate hard. The workshop checks and adds the coolant, so do not add any yourself.'],
      to: [['there', '到维修店了', 'I am at the workshop', 'hand', AGAIN], ['hot', '又热了，已停车熄火', 'Hot again, stopped and switched off', 'hand', AGAIN]] };
    else {
      n.level = { kind: 'ask', part: 'coolant', pic: 'reserve', shots: { leak: 'pair-leakCool', ...(o.mark ? { ok: 'markok', low: 'marklow', empty: 'markempty' } : { ok: 'reserve', low: 'reservelow', empty: 'reserveempty' }), unsure: 'look' }, why: ['heat.level', 'heat.leak', 'heat.drip', ...(o.neck ? ['heat.cap'] : [])],
        zh: o.neck ? ['凉透后，先看水管和车底有没有漏，再慢慢拧开副水箱盖。是哪一种？', '上下两个标记在加水口里面。发动机或盖子还有一点热，就先不要开。只滴清水多半是空调的水，属于正常。'] : ['凉透后，看水管和车底有没有漏，再从外面看副水箱。是哪一种？', `不用开盖。壶身上有${o.mark ? '一个液位标记' : '上下两个标记'}。只滴清水多半是空调的水，属于正常。`],
        en: o.neck ? ['With the engine cold, look for leaks, then slowly open the coolant reservoir cap. Which is it?', 'Leaks show at the hoses and under the car. The two marks are inside the filler neck. If the engine or the cap is still at all warm, leave it shut. Clear water alone normally comes from the AC and is fine.'] : ['With the engine cold, look for leaks, then read the coolant reservoir. Which is it?', `Leaks show at the hoses and under the car. Read the level from outside and leave the cap on. The tank has ${o.mark ? 'one level mark' : 'an upper and a lower mark'}. Clear water alone normally comes from the AC and is fine.`],
        to: [['leak', '在漏有颜色的水', 'Colored liquid is leaking', 'hand', LEAK], ['ok', ...(o.mark ? ['到了标记，或更高', 'At the mark or higher'] : ['在两个标记之间', 'Between the two marks']), end, end === 'hand' ? AGAIN : null], ['low', ...(o.mark ? ['看得见，但低于标记', 'Visible, but below the mark'] : ['低于下面的标记', 'Below the lower mark']), pro === 'all' ? 'hand' : 'fill', LOW], ['empty', '看不到冷却液', 'No coolant to be seen', 'hand', LEAK], ['unsure', '看不清', 'Cannot tell', 'hand', AGAIN]] };
      if (pro === 'all') n.level.why.push('heat.dealer');
      else n.fill = { kind: 'do', part: 'coolant', pic: o.mark ? 'markok' : 'refill', why: ['heat.level', 'heat.cap'], list: 'coolantlow', zh: ['凉透后，按下面的步骤慢慢补冷却液。', `${o.half ? '这次只补到上下标记的中间。' : o.mark ? '补到标记处就停。' : '不要超过上面的标记。'}没有合适的冷却液，就叫道路救援。`], en: ['With the engine cold, add coolant slowly, following the steps below.', `${o.half ? 'This time fill only to halfway between the marks.' : o.mark ? 'Stop at the mark.' : 'Stay under the upper mark.'} If you do not have the right coolant, call roadside help.`],
        to: [['done', '补好了', 'Done', end], ['cannot', '没有冷却液，或没把握', 'No coolant, or not sure', 'hand']] };
    }
    if (end === 'restart' && pro !== 'level') {
      n.restart = o.acfan ? { kind: 'ask', part: 'coolant', pic: 'fan', why: ['heat.fan'], zh: ['启动发动机，打开空调。散热风扇在转吗？', '手、头发和衣服离风扇远一点。不转就马上熄火。'], en: ['Start the engine and turn the AC on. Is the cooling fan turning?', 'Keep hands, hair and clothes well away from it. If it does not turn, switch off at once.'],
        to: [['yes', '在转', 'Yes, it turns', 'drive'], ['no', '不转，已熄火', 'No, and I switched off', 'hand', FAN], ['unsure', '看不清，已熄火', 'Not sure, and I switched off', 'hand']] }
        : { kind: 'do', left: 'hand', part: 'dash', pic: 'tempgauge', why: ['heat.again', '?heat.fix'], zh: ['启动发动机，先不要开走，看几分钟水温。', '又升高或红灯又亮，就马上熄火，不要再开。'], en: ['Start the engine, stay parked and watch the temperature for a few minutes.', 'If it climbs again, or the red light returns, switch off at once and do not drive.'],
          to: [['ok', '水温正常', 'It stays normal', 'drive'], ['hot', '又热了，已熄火', 'Hot again, and I switched off', 'hand', AGAIN]] };
      n.drive = { kind: 'do', part: 'dash', pic: 'drive', why: [...(o.slow ? ['heat.slow'] : []), ...(o.load ? ['heat.load'] : []), 'heat.again', '?heat.fix'].filter((x, i, a) => a.indexOf(x) === i), zh: [o.slow ? '先慢慢开 10 分钟左右，一直留意水温。' : '慢慢开一段，一直留意水温。', '不要拖车、爬长坡或急加速。水温正常，也要尽快去检查为什么会过热。'], en: [o.slow ? 'Drive slowly for about 10 minutes and keep an eye on the temperature.' : 'Drive gently for a while and keep an eye on the temperature.', 'No towing, long climbs or hard acceleration. Even if it stays normal, have the cause checked soon.'],
        to: [['ok', '一直正常，会去检查', 'It stays normal, and I will have it checked', 'solved'], ['hot', '又热了，已停车熄火', 'Hot again, stopped and switched off', 'hand', AGAIN]] };
    }
    return { start: 'steam', seen: ['dash', '警告在这里', 'Warning is here'], nodes: n };
  }

  // Electric cars: the range drops faster than expected. habits / compare / parked = [中文, 中文, English, English]: what this car's own screens offer. warn / tire = 0, or no parked: its manual has nothing on it, so the step is left out. night = [中文, English]: how to store the car, when the manual does not say to leave it plugged in.
  function range(o) {
    const n = {}, BETTER = ['yes', '好多了', 'Much better'], SAME = ['no', '还是掉得很快', 'Still drops fast'], FAULT = ['车的耗电或电池需要厂家检查', 'something that uses power, or the battery, which the maker should check'], drive = o.tire === 0 ? 'habits' : 'tires';
    if (o.warn !== 0) n.warn = { kind: 'ask', part: 'dash', pic: 'screen', why: ['range.fault'], zh: ['屏幕上有红色或黄色的故障提示吗？', '低温时续航变短是正常的，天暖后会恢复一些。'], en: ['Does the screen show a red or yellow fault message?', 'Less range in cold weather is normal. Some of it comes back when it is warm.'],
      to: [['yes', '有', 'Yes', 'hand', ['车报告了故障', 'a fault the car has reported']], ['no', '没有', 'No', 'when'], [...DUNNO, 'when']] };
    n.when = { kind: 'ask', part: 'dash', pic: 'rangedrop', why: ['range.use', o.parked ? 'range.parked' : o.night ? 'range.store' : 'range.plug'], zh: ['电量在什么时候掉得快？', '分不清，就先按“开车时”查。'], en: ['When does it drop fast?', 'If you cannot tell, start with driving.'],
      to: [['drive', '开车时', 'While driving', drive], ['park', '停着不动时', 'While parked', o.parked ? 'parked' : 'night'], [...DUNNO, drive]] };
    if (o.tire !== 0) n.tires = { kind: 'do', part: 'tire', pic: 'tirecheck', why: ['range.tire'], zh: ['停车 3 小时后量四个轮胎，充到门框标签的数值。', '胎压低，车更费电。标签在驾驶座门框上。'], en: ['After 3 hours parked, measure all four tires and fill them to the door label.', 'Low tires use more power. The label is in the driver\'s door opening.'],
      to: [['low', '有偏低的，已充好', 'Some were low, now filled', 'habits', ['胎压偏低', 'low tire pressure']], ['fine', '四个都够', 'All four were right', 'habits'], ['cannot', '现在量不了', 'Cannot measure now', 'habits']] };
    n.habits = { kind: 'do', part: 'dash', pic: 'acoff', why: ['range.use'], zh: o.habits.slice(0, 2), en: o.habits.slice(2), to: [[...BETTER, 'solved', ['车速、空调或载重让车更费电', 'speed, climate control or load using more power']], [...SAME, 'compare']] };
    n.compare = { kind: 'do', part: 'dash', pic: 'screen', why: ['range.estimate'], zh: o.compare.slice(0, 2), en: o.compare.slice(2), to: [['clear', '找到原因了，和用法有关', 'Found it: it is how the car is used', 'solved', ['路况、天气或用法让车更费电', 'the road, weather or use taking more power']], [...SAME, 'hand', FAULT]] };
    if (o.parked) n.parked = { kind: 'do', part: 'dash', pic: 'screen', why: ['range.parked'], zh: o.parked.slice(0, 2), en: o.parked.slice(2), to: [['done', '关好了', 'Switched them off', 'night'], ['asis', '本来就没开', 'None were on', 'night']] };
    n.night = { kind: 'do', part: 'charge', pic: 'charge', why: [o.night ? 'range.store' : 'range.plug'], zh: ['记下电量，停一晚再看。', '停着会少一点电，这是正常的。' + (o.night ? o.night[0] : '能充电时就一直插着。')], en: ['Note the charge level, leave the car overnight and look again.', 'Losing a little while parked is normal. ' + (o.night ? o.night[1] : 'Leave the car plugged in when you can.')], to: [[...BETTER, 'solved', ['停车时还有功能在用电', 'features using power while parked']], [...SAME, 'hand', FAULT]] };
    return { start: o.warn === 0 ? 'when' : 'warn', seen: ['hv', '电量在这里', 'Charge is here'], nodes: n };
  }

  // The AC does not get cold. Works on electric cars too; only cars with an engine are asked about the temperature gauge.
  // recirc / cold = this car's manual says recirculation cools faster / that the AC may stay off near freezing. gas = the link that says too little refrigerant weakens the AC. quit = the manual says to switch off an AC that does not cool.
  function acool(o) {
    const n = {}, GAS = ['制冷剂可能漏了，或空调零件坏了', 'a refrigerant leak or a failed AC part'], FAN = ['鼓风机或它的电路有问题', 'a fault in the cabin fan or its circuit'], YES = ['yes', '变凉了', 'It is cold now'];
    const hot = o.ev ? 'front' : 'gauge', quit = o.quit ? ['还不凉就关掉空调，免得坏得更厉害。', 'If it still does not cool, switch the AC off so that no more damage is done.'] : ['还不凉，就不要自己加制冷剂。', 'If it still does not cool, do not add refrigerant yourself.'];
    n.air = { kind: 'ask', part: 'dash', pic: 'vent', shots: { strong: 'airstrong', weak: 'airweak', none: 'airnone', unsure: 'look' }, why: ['cool.filter'], zh: ['把风量开到最大。出风口的风有多大？', '先不管凉不凉，只看风大不大。'], en: ['Turn the fan to its highest setting. How much air comes out of the vents?', 'Never mind the temperature for now. Only judge how strong the air is.'],
      to: [['strong', '风很大', 'Plenty of air', 'set'], ['weak', '风很小', 'Very little air', 'filter'], ['none', '没有风', 'No air at all', 'hand', FAN], ['unsure', '不确定', 'Not sure', 'set']] };
    n.filter = { kind: 'do', part: 'cabin', pic: 'glovefilter', why: ['cool.filter', '?cool.change', '?cool.weak'], list: 'cabinfilter', zh: ['检查空调滤芯，脏了就换。', '照下面的步骤做。没把握，请维修店换。'], en: ['Check the cabin filter and replace it if it is dirty.', 'Follow the steps below. If you are not sure, have a shop do it.'],
      to: [['yes', '风大了，也凉了', 'Strong and cold now', 'solved', ['空调滤芯脏了', 'a dirty cabin filter']], ['no', '风正常了，还是不凉', 'Good airflow, still not cold', 'set', null], ['weak', '换了还是没风', 'New filter, still weak', 'hand', FAN]] };
    n.set = { kind: 'do', part: 'dash', pic: 'ac', why: [o.mode || 'cool.on', ...(o.recirc ? ['cool.fast'] : []), ...(o.cold ? ['cool.cold'] : [])], zh: [`${o.ev ? '车通电' : '启动发动机'}，打开${o.mode ? '屏幕上的“Heating, Cooling, and Conditioning”' : ' A/C'}，温度调到最低${o.recirc ? '，再打开内循环' : ''}。等几分钟。`, `关好车窗。${o.ev ? '' : '在室外或通风的地方做，不要在关着门的车库里。'}${o.cold ? '外面接近 0°C 时，空调可能不制冷，这是正常的。' : ''}`], en: [`${o.ev ? 'Switch the car on' : 'Start the engine'}, turn ${o.mode ? '“Heating, Cooling, and Conditioning” on in the screen' : 'the A/C on'}${o.recirc ? ', set the lowest temperature and turn recirculation on' : ' and set the lowest temperature'}. Wait a few minutes.`, `Close the windows.${o.ev ? '' : ' Do this outdoors, never in a closed garage.'}${o.cold ? ' Near freezing outside, the AC may not cool. That is normal.' : ''}`],
      to: [[...YES, 'solved', ['空调没有开对', 'a setting that kept the AC from cooling']], ['no', '还是不凉', 'Still not cold', hot, null]] };
    if (!o.ev) n.gauge = { kind: 'ask', part: 'dash', pic: 'tempgauge', why: ['cool.heat'], zh: ['看仪表。水温偏高，或有过热提示吗？', '有的车没有水温表，只看有没有红色的水温灯。'], en: ['Look at the dash. Is the engine temperature high, or is there an overheating warning?', 'Some cars have no gauge. Then look for a red temperature light.'],
      to: [['yes', '有', 'Yes', 'goto:overheat'], ['no', '没有', 'No', 'front'], [...DUNNO, 'front']] };
    n.front = { kind: 'do', part: o.ev ? 'body' : 'coolant', pic: 'grille', why: ['cool.front', '?cool.clean', o.gas || 'cool.gas', 'cool.service', '?cool.shop'], zh: [`${o.ev ? '关闭车辆' : '熄火，等发动机放凉'}。看车头的进气口，用手拿掉树叶和杂物，再试一次空调。`, `不要用高压水冲，也不要把工具伸进去。${quit[0]}`], en: [`${o.ev ? 'Switch the car off' : 'Switch off and let the engine cool'}. Look into the air openings at the front, take out leaves and rubbish by hand, then try the AC again.`, `No pressure washer, and no tools inside. ${quit[1]}`],
      to: [[...YES, 'solved', ['车头进气口堵了', 'blocked air openings at the front']], ['asis', '没有堵，没有清理', 'Not blocked, so nothing was cleared', 'hand', GAS], ['no', '清理了，还是不凉', 'Cleared it, still not cold', 'hand', GAS]] };
    return { start: 'air', seen: ['dash', '不凉的位置', 'Not cold here'], nodes: n };
  }

  // The key fob does nothing. start = this car's backup way to start, taken from its "will not start" check. recipe = which steps of the "key" answer change the battery.
  // pro = the manual leaves the battery to a professional. shop = it recommends a dealer but gives the steps. alarm = the manual says the metal key can set off the alarm.
  const COIN = ['新旧电池都要放在儿童拿不到的地方，误吞会造成严重伤害。', 'Keep new and used batteries away from children. Swallowing one causes serious injury.'];
  function fob(o) {
    const n = {}, FLAT = ['钥匙里的电池没电了', 'a flat battery in the key'], KEY = ['钥匙要换电池，或请经销商检查', 'the key needs a battery, or a check by a dealer'];
    n.near = { kind: 'do', part: 'key', pic: 'keyaway', why: ['fob.signal'], zh: ['站到驾驶门旁边。让钥匙离开手机、电脑和金属物，再按一次开锁键。', '身上的其他车钥匙也先拿远一点。'], en: ['Stand next to the driver\'s door. Hold the key away from phones, computers and metal, then press unlock again.', 'Move any other car keys away as well.'],
      to: [['yes', '有反应了', 'It works now', 'solved', ['钥匙的信号被挡住了', 'a blocked key signal']], ['no', '还是没反应', 'Still nothing', 'spare', null]] };
    n.spare = { kind: 'ask', part: 'key', pic: 'twokeys', why: ['fob.spare'], zh: ['换备用钥匙试一次。车有反应吗？', '没有备用钥匙，就选“没有备用，或不确定”。'], en: ['Try the spare key. Does the car respond?', 'If you have no spare, choose "No spare, or not sure".'],
      to: [['yes', '有，备用钥匙能用', 'Yes, the spare works', 'battery'], ['no', '两把都没反应', 'Neither key works', 'door'], ['unsure', '没有备用，或不确定', 'No spare, or not sure', 'door']] };
    n.door = { kind: 'ask', part: 'body', pic: 'keyblade', why: ['fob.open', 'fob.car', ...(o.alarm ? ['fob.alarm'] : [])], zh: ['取出钥匙里的机械钥匙，打开驾驶门。车内灯或仪表亮吗？', o.alarm ? '这样开门，警报可能会响。用钥匙启动车，警报就停。' : '车门本来就能开，就直接看灯。'], en: ['Take the metal key out of the fob and open the driver\'s door. Do the cabin lights or the dash come on?', o.alarm ? 'The alarm may go off. Starting the car with the key stops it.' : 'If the door is open already, just look at the lights.'],
      to: [['yes', '亮', 'Yes', 'battery'], ['no', '不亮，或很暗', 'No, or very dim', 'goto:nostart'], [...DUNNO, 'battery']] };
    n.battery = { kind: 'do', part: 'key', pic: o.pro ? 'call' : 'keyopen', why: [o.pro ? 'fob.shop' : 'fob.swap'], ...(o.pro ? {} : { list: 'key', steps: o.steps }), zh: o.pro ? ['请经销商更换钥匙里的纽扣电池。', '这款车的手册要求由专业人员更换。' + COIN[0]] : ['给钥匙换一颗同型号的新纽扣电池。', `照下面的步骤做。${o.shop ? '手册建议请经销商换，免得弄坏钥匙。' : ''}`], en: o.pro ? ['Have a dealer change the coin battery in the key.', 'This manual leaves the job to a professional. ' + COIN[1]] : ['Fit a new coin battery of the same type in the key.', `Follow the steps below.${o.shop ? ' The manual recommends a dealer, because the key is easy to damage.' : ''}`],
      to: [['yes', '换好后有反应了', 'It works with the new battery', 'solved', FLAT], ['no', '换了还是没反应', 'Changed, still nothing', 'start', null], ['cannot', '还没换，想先开走', 'Not changed yet, I need to drive', 'start']] };
    n.start = { kind: 'do', part: 'key', pic: o.start.pic, why: o.start.why, zh: o.start.zh, en: o.start.en,
      to: [[...WORKS, 'hand', KEY], [...STILL, 'goto:nostart']] };
    return { start: 'near', seen: ['key', '没反应的钥匙', 'The key that does nothing'], nodes: n };
  }

  // The same for Model Y and R1S, which also open with a card or a phone. card / phone = [中文, 中文, English, English].
  function evkey(o) {
    const n = {}, OK = ['yes', '有反应了', 'It works now'], NO = ['no', '还是没反应', 'Still nothing'], LOST = ['钥匙要重新配对，或请厂家检查', 'the key needs pairing again, or a check by the maker'];
    n.card = { kind: 'do', part: 'body', pic: 'card', why: ['fob.card'], zh: [o.card[0], o.card[1]], en: [o.card[2], o.card[3]],
      to: [['yes', '车门开了', 'The door unlocked', 'which', null], ['no', '卡也没反应', 'The card does nothing either', 'goto:nostart'], ['cannot', '没有带卡', 'No card with me', 'which']] };
    n.which = { kind: 'ask', part: 'key', pic: 'twokeys', why: ['fob.card'], zh: ['平时用哪一种开车门？', '先处理没反应的那一种。'], en: ['What do you normally open the car with?', 'Deal with the one that does not respond.'],
      to: [['phone', '手机', 'My phone', 'phone'], ['fob', '遥控钥匙', 'A key fob', 'battery'], ['unsure', '都用，或不确定', 'Both, or not sure', 'phone']] };
    n.phone = { kind: 'do', part: 'key', pic: 'app', why: ['fob.phone'], zh: [o.phone[0], o.phone[1]], en: [o.phone[2], o.phone[3]],
      to: [[...OK, 'solved', ['手机和车断开了', 'the phone had lost its connection to the car']], ['no', '还是没反应', 'Still nothing', 'hand', LOST], ['fob', '我还有遥控钥匙要查', 'I have a fob to check too', 'battery', null]] };
    n.battery = { kind: 'do', part: 'key', pic: 'keyopen', why: ['fob.swap'], list: 'key', steps: o.steps, zh: ['给遥控钥匙换一颗同型号的新纽扣电池。', '照下面的步骤做。'], en: ['Fit a new coin battery of the same type in the key fob.', 'Follow the steps below.'],
      to: [[...OK, 'solved', ['遥控钥匙里的电池没电了', 'a flat battery in the key fob']], [...NO, 'hand', LOST]] };
    return { start: 'card', seen: ['key', '没反应的钥匙', 'The key that does nothing'], nodes: n };
  }

  // Ways to start with a key the car does not find.
  const SOON = ['能启动后，尽快换钥匙电池。', 'Once it runs, change the key battery soon.'];
  const touch = (zh, en) => [`挂 P，踩住刹车，用钥匙${zh}碰一下启动键。`, '听到提示音后，再踩实刹车，短按启动键。', `Shift to P, hold the brake and touch the start button with ${en}.`, 'After the beep, press the brake firmly and give the button a short press.'];
  const press = [`挂 P，踩住刹车，直接用钥匙去按启动键。`, SOON[0], 'Shift to P, hold the brake and push the start button with the key itself.', SOON[1]];
  const honda = c => [`按一下启动键。按键闪烁时，用钥匙上的 ${c} 标志碰它，钥匙按键朝向自己。`, '提示音响后，10 秒内踩住刹车，再按启动键。', `Press the start button. While it flashes, touch it with the ${c} logo on the key, key buttons facing you.`, 'After the beep, hold the brake and press the button within 10 seconds.'];
  const chime = ['挂 P，踩实刹车，用钥匙碰一下启动键。', '听到提示音后，10 秒内踩着刹车按启动键。', 'Shift to P, press the brake firmly and touch the start button with the key.', 'After the chime, keep the brake down and press the button within 10 seconds.'];
  const nose = ['挂 P，踩住刹车，用钥匙没有机械钥匙的那一头顶住启动键，按下去。', SOON[0], 'Shift to P, hold the brake and push the start button with the end of the key fob opposite the metal key.', SOON[1]];
  const slot = (zh, en, zh2 = SOON[0], en2 = SOON[1]) => [`把钥匙放进${zh}。然后挂 P，踩住刹车，按启动键。`, zh2, `Put the key in ${en}. Then shift to P, hold the brake and press the start button.`, en2];
  // When the engine turns but does not fire.
  const again = (zh, en, zh0 = '', en0 = '') => [`${zh0}挂 P，踩实刹车，再按正常步骤启动一次。`, zh, `${en0 ? en0 + ' shift' : 'Shift'} to P, press the brake firmly and start it the normal way once more.`, en];
  const CALM = ['不要长时间连续打火。', 'Do not keep cranking for long.'], W30 = again('不要踩油门，也不要一直按着启动键。', 'Stay off the accelerator and do not hold the button down.', '等至少 30 秒。', 'Wait at least 30 seconds,');
  const toyota = [...again(...CALM), 'nostart.flood', 'startpress'], hondaF = [...W30, 'nostart.wait', 'startpress'];
  const ford = ['等 10 秒。拉驻车制动，挂 P，踩住刹车，把油门踩到底，按启动键。', '启动机停下后松开油门，再按一次启动键。', 'Wait 10 seconds. With the parking brake on and the car in P, hold the brake, press the accelerator to the floor and press the start button.', 'When the starter stops, let go of the accelerator and press the button again.', 'nostart.three'];
  const mopar = ['拉驻车制动，挂 P，踩住刹车，把油门踩到底不放，再启动，最多转 10 秒。', '松开油门，等 10–15 秒，再正常启动一次。', 'With the parking brake on and the car in P, hold the brake, keep the accelerator on the floor and crank for up to 10 seconds.', 'Let go of the accelerator, wait 10–15 seconds, then start it the normal way.', 'nostart.flood'];
  const nissan = ['拉驻车制动，挂 P，踩住刹车，把油门踩到底不放，让启动机转 5–6 秒，再按启动键关掉。', '松开油门，踩着刹车正常启动一次。启动机每次最多转 15 秒，中间停 10 秒。', 'With the parking brake on and the car in P, hold the brake, keep the accelerator on the floor and crank for 5–6 seconds, then press the button to stop.', 'Let go of the accelerator and start it the normal way. Never crank for more than 15 seconds, and rest 10 seconds in between.', 'nostart.flood'];
  const gm = max => [`拉驻车制动，挂 P，踩住刹车，把油门踩到底不放，再按启动键${max ? '，最多 15 秒' : ''}。`, '一启动就松开油门。没启动就等至少 15 秒，再试一次。', `With the parking brake on and the car in P, hold the brake, keep the accelerator on the floor and press the start button${max ? ' for up to 15 seconds' : ''}.`, 'Let go of the accelerator as soon as it starts. If it does not, wait at least 15 seconds and try once more.', 'nostart.flood'];
  const LOCK = ['短时间试太多次，车会暂时不让启动，要等至少 15 分钟。', 'After too many tries the car blocks starting for a while. Wait at least 15 minutes.'], STICK = ['手动挡挂空挡，把离合踩到底。', 'With a manual gearbox, use neutral and press the clutch right down.'];
  const TOYOTA = { turn: 1, lights: 1, hold: 1, key: touch('有车标的一面', 'the side of the key that has the badge'), flood: toyota }, HONDA = { turn: 1, key: honda('H'), flood: hondaF }, KOREA = { lights: 1, key: press }, MOPAR = { key: nose, flood: mopar }, NISSAN = { key: chime, flood: nissan };
  // No model chosen: the checks that hold for most cars, with the Camry manual behind them. Where the key goes differs by car, so that step says so.
  // The manual behind the checks shown while no car is chosen. It is a source in the library (S), not the model.
  F.ANYCAR = 'camry';
  F.COMMON.nostart = { manual: F.ANYCAR, ...nostart({ turn: 1, lights: 1, blade: 1, key: ['挂 P，踩住刹车，把钥匙贴着启动键，再按一次。', '有的车要把钥匙放进杯架或专门的槽，位置看手册。', 'Shift to P, hold the brake, hold the key against the start button and press it again.', 'In some cars the key goes in a cup holder or a slot instead. The manual shows where.'] }) };
  Object.values(F.COMMON.nostart.nodes).forEach(n => F.own(n, F.ANYCAR));
  const car = (...o) => nostart(Object.assign({}, ...o));

  // car/problem: [manual, check]. For manuals that exist only as web pages the name is the car's id and relations.js names the page.
  F.add({
    'camry/nostart': ['camry', car(TOYOTA, { blade: 1 })],
    'rav4/nostart': ['rav4', car(TOYOTA, { blade: 1 })],
    'corolla/nostart': ['corolla', car(TOYOTA, { key: touch('', 'the key') })],
    'tacoma/nostart': ['tacoma', car(TOYOTA, { parkmore: STICK })],
    'rx350/nostart': ['lexrx', car(TOYOTA)],
    'crv/nostart': ['crv', car(HONDA)],
    'civic/nostart': ['civic', car(HONDA, { hold: 1 })], 
    'hrv/nostart': ['hrv', car(HONDA, { hold: 1 })],
    'accord/nostart': ['accord', car(HONDA, { hold: 1 })],
    'mdx/nostart': ['mdx', car(HONDA, { hold: 1, key: honda('A') })],
    'elantra/nostart': ['elantra', car(KOREA, { blade: 1 })],
    'tucson/nostart': ['tucson', car(KOREA)],
    'gv70/nostart': ['gv70', car(KOREA)],
    'sportage/nostart': ['sportage', car(KOREA, { turn: 1 })], 
    'telluride/nostart': ['telluride', car(KOREA, { turn: 1 })], 
    'santafe/nostart': ['santafe', car(KOREA)],
    'f150/nostart': ['f150om', car({ blade: 1, slot: 1, least: ['5 升', '1.3 gal (5 L)'], parkmore: LOCK, flood: ford, key: slot('备用槽，按键朝车尾', 'the backup slot with its buttons toward the rear', '有中控台：槽在杯架的垫子下面。没有中控台：掀开中间的储物格盖。', 'With a center console, the slot is under the cup holder mat. Without one, lift the lid of the middle storage box.') })],
    'explorer/nostart': ['explorer', car({ slot: 1, least: ['3.8 升', '3.8 L (1 gal)'], parkmore: LOCK, flood: ford, key: slot('中控台储物格里的备用槽，按键朝车尾', 'the backup slot under the center console lid, with its buttons toward the rear') })], 
    'maverick/nostart': ['maverick', car({ least: ['5 升', '5 L (1.3 gal)'], blade: 1, key: ['按一下遥控器的开锁键，把钥匙放在身边，离手机和金属远一点。再挂 P，踩住刹车，按启动键。', '锁车时留在车里的钥匙会被停用，按开锁键才恢复。', 'Press unlock on the remote and keep the key on you, away from phones and metal. Then shift to P, hold the brake and press the start button.', 'A key left inside while the car is locked gets switched off. Pressing unlock wakes it up.'] })],
    'nautilus/nostart': ['nautilus', car({ slot: 1, least: ['3.8 升', '1 gal (3.8 L)'], parkmore: LOCK, flood: ford, key: slot('中控台储物格里的备用槽，按键朝车尾', 'the backup slot under the center console lid, with its buttons toward the rear') })],
    'ram1500/nostart': ['ramom', car(MOPAR)],
    'grandcherokee/nostart': ['jeepl', car(MOPAR)], 
    'wrangler/nostart': ['wrangler', car(MOPAR, { key: ['挂 P，踩住刹车，用钥匙顶住启动键，按下去。', SOON[0], 'Shift to P, hold the brake and push the start button with the key fob.', SOON[1]] })],
    'durango/nostart': ['durango', car(MOPAR)],
    'pacifica/nostart': ['pacifica', car(MOPAR)],
    'silverado/nostart': ['silvom', car({ slot: 1, flood: gm(1), key: slot('中控台上的钥匙槽', 'the key pocket in the center console', '前排是整排座椅的车，槽在中间储物格的下层。', 'With a front bench seat, the pocket is in the lower part of the middle storage box.') })],
    'sierra/nostart': ['sierraom', car({ slot: 1, flood: gm(1), key: slot('中控台上的钥匙槽', 'the key pocket in the center console', '前排是整排座椅的车，槽在中间储物格的下层。', 'With a front bench seat, the pocket is in the lower part of the middle storage box.') })],
    'xt5/nostart': ['xt5om', car({ slot: 1, flood: gm(1), key: slot('中控台储物格里的钥匙槽', 'the key pocket inside the center console box', '先掀起里面的托盘，才看得到槽。钥匙很久没动过，先晃一下再试。', 'Lift the tray inside to find it. If the key has not moved for a while, move it a little first and try again.') })],
    'encoregx/nostart': ['encom', car({ slot: 1, flood: gm(0), key: slot('中控台上的钥匙槽，按键朝车头', 'the key pocket in the center console, buttons toward the front') })], 
    'trax/nostart': ['trax', car({ slot: 1, blade: 1, flood: gm(1), key: slot('放遥控钥匙的小槽，按键朝车头', 'the key pocket, buttons toward the front') })], 
    'equinox/nostart': ['equinox', car({ flood: gm(0), key: slot('杯架', 'the cup holder') })],
    'rogue/nostart': ['rogue', car(NISSAN)],
    'sentra/nostart': ['sentra', car(NISSAN, { parkmore: STICK })],
    'qx60/nostart': ['qx60', car(NISSAN)],
    'outlander/nostart': ['outlander', car(NISSAN)],
    'cx5/nostart': ['cx5', car({ key: ['一直踩住刹车。启动键绿灯闪烁时，把钥匙车标的中心对准启动键。', '绿灯不闪、一直亮着时，再按启动键。钥匙上不要挂别的金属。', 'Keep the brake down. While the green light on the start button flashes, hold the center of the badge on the key against the button.', 'Press the button once the green light stays on. Keep other keys and metal away from it.'], flood: ['等 10 秒。拉驻车制动，挂 P，把油门踩到底，踩住刹车，按启动键。', '一启动马上松开油门，转速会突然升高。没启动就松开油门，再启动一次。', 'Wait 10 seconds. With the parking brake on and the car in P, press the accelerator to the floor, hold the brake and press the start button.', 'Let go of the accelerator the moment it starts, because the engine will rev up. If it does not start, try again with your foot off the accelerator.', 'nostart.flood'] })],
    'outback/nostart': ['outback', car({ key: ['拉驻车制动，挂 P，踩住刹车，用钥匙碰启动键，钥匙按键朝向自己。', '听到提示音后，踩着刹车按启动键。', 'Set the parking brake, shift to P, hold the brake and touch the start button with the key, key buttons facing you.', 'After the chime, keep the brake down and press the button.'], flood: ['松开刹车按一下启动键，关掉电源，等 10 秒。再用力踩住刹车启动一次。', '每次按启动键不要超过 10 秒。', 'Press the button with your foot off the brake to switch the power off and wait 10 seconds. Then press the brake hard and start again.', 'Never hold the button for more than 10 seconds.', 'nostart.wait', 'startpress'] })], 
    'forester/nostart': ['forester', car({ blade: 1, hold: 1, key: ['拉驻车制动，挂 P，踩住刹车，用钥匙碰启动键，钥匙按键朝向自己。', '听到提示音后，踩着刹车按启动键。', 'Set the parking brake, shift to P, hold the brake and touch the start button with the key, key buttons facing you.', 'After the chime, keep the brake down and press the button.'], flood: ['松开刹车按一下启动键，关掉电源，等 10 秒。再用力踩住刹车启动一次。', '每次启动不要超过 10 秒。插钥匙启动的款：每次最多拧 10 秒，中间至少等 10 秒。', 'Press the button with your foot off the brake to switch the power off and wait 10 seconds. Then press the brake hard and start again.', 'Never crank for more than 10 seconds. With an ordinary key: turn it for 10 seconds at most and wait at least 10 seconds in between.', 'nostart.wait', 'startpress'] })], 
    'crosstrek/nostart': ['crosstrek', car({ blade: 1, hold: 1, key: ['拉手刹，挂 P，踩住刹车，用钥匙碰启动键，钥匙按键朝向自己。', '听到提示音后，踩着刹车按启动键。', 'Set the parking brake, shift to P, hold the brake and touch the start button with the key, key buttons facing you.', 'After the chime, keep the brake down and press the button.'], flood: ['松开刹车按一下启动键，关掉电源，等 10 秒。再用力踩住刹车启动一次。', '每次启动不要超过 10 秒。插钥匙启动的款：每次最多拧 10 秒，中间至少等 10 秒。', 'Press the button with your foot off the brake to switch the power off and wait 10 seconds. Then press the brake hard and start again.', 'Never crank for more than 10 seconds. With an ordinary key: turn it for 10 seconds at most and wait at least 10 seconds in between.', 'nostart.wait', 'startpress'] })],
    'q5/nostart': ['q5', car({ slot: 1, key: ['用钥匙背面贴住中控台上的钥匙感应处。踩住刹车，按启动键。', '手册的图标出了位置。能启动后，尽快换钥匙电池。', 'Hold the back of the key against the key spot on the center console. Press the brake and press the start button.', 'The manual has a picture of the spot. Once it runs, change the key battery soon.'], least: ['15 升（4 加仑）', '4 gallons (15 L)'], flood: hondaF })],
    'cayenne/nostart': ['cayenne', car({ dial: 1, slot: 1, parkmore: ['不要踩油门。旋钮拧到 2 就会自动启动，不用一直拧着。', 'Stay off the accelerator. At 2 the car starts by itself, so there is no need to hold it.'], key: ['把钥匙竖着放进左前杯架，贴着杯壁，背面朝车尾。启动旋钮拧到 2，回到 0，再拧到 2。', '拧的时候踩住刹车。能启动后，尽快换钥匙电池。', 'Stand the key in the left front cup holder, against the wall, its back facing the rear of the car. Turn the start switch to 2, back to 0, then to 2 again.', 'Keep the brake pressed while you turn. Once it runs, change the key battery soon.'],
      flood: ['等约 10 秒，把启动旋钮拧回 0。踩实刹车，再拧到 2 启动一次。', '不要踩油门。', 'Wait about 10 seconds and turn the start switch back to 0. Press the brake firmly and turn it to 2 once more.', 'Stay off the accelerator.', 'nostart.wait', 'startdial'] })],
    'glc/nostart': ['glc', car({ slot: 1, prep: ['先关掉空调、音响等用电的东西。', 'Switch off the climate control, radio and other things that use power. '], key: slot('中控台前部的钥匙标记处', 'the spot with the key symbol, low at the front of the console', '先从钥匙圈上取下来。以后每次启动和行驶，钥匙都要放在那里，直到修好。', 'Take it off the key ring first. Until it is fixed, leave the key there for every start and the whole trip.') })],
    'x3/nostart': ['x3', car({ parkmore: ['不要踩油门，也不要短时间反复启动，启动机会过热。', 'Stay off the accelerator. Do not start it over and over, because the starter overheats.'], key: ['把钥匙背面贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Hold the back of the key against the mark on the steering column and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })], 
    'x1/nostart': ['x1', car({ key: ['把钥匙背面贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Hold the back of the key against the mark on the steering column and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })], 
    'x5/nostart': ['x5', car({ key: ['把钥匙背面贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Hold the back of the key against the mark on the steering column and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })], 
    'bmw3/nostart': ['bmw3', car({ key: ['把钥匙背面贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Hold the back of the key against the mark on the steering column and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })],
    'tiguan/nostart': ['tiguan', car({ press: 1, blade: 1, parkmore: ['不要踩油门。插钥匙启动的车，照平时拧钥匙。', 'Stay off the accelerator. If yours has an ordinary key, turn it as usual.'], key: ['踩住刹车，把钥匙贴在转向柱右侧的饰板上，再按启动键。', SOON[0], 'Hold the brake, hold the key against the right side of the steering column cover and press the start button.', SOON[1]], flood: ['停下，等约 1 分钟。再挂 P，踩实刹车，按住启动键启动一次。', '一启动就松手。不要推车或拖车启动。', 'Stop and wait about a minute. Then shift to P, press the brake firmly and hold the start button once more.', 'Let go as soon as it starts. Do not push or tow the car to start it.', 'nostart.wait', 'startpress'] })],
    'xc60/nostart': ['xc60', car({ dial: 'knob', parkmore: ['不要踩油门。拧一下就会自动启动，不用一直拧着。', 'Stay off the accelerator. One turn is enough, so there is no need to hold it.'], key: ['把钥匙放进中控台杯架里的读取处。踩住刹车，拧一下启动旋钮。', '杯架里不要放别的钥匙、金属或电子产品。' + SOON[0], 'Put the key on the reader in the cup holder of the center console. Hold the brake and turn the start knob.', 'Keep other keys, metal and electronics out of the cup holder. ' + SOON[1]], flood: ['连试 3 次都没启动，就等 3 分钟。再踩实刹车，拧一下启动旋钮。', '不要踩油门。', 'After 3 failed tries, wait 3 minutes. Then press the brake firmly and turn the start knob once more.', 'Stay off the accelerator.', 'nostart.wait', 'startknob'] })],
    'defender/nostart': ['defender', car({ parkmore: ['不要踩油门。启动不了就停下，一直试会把电瓶耗光。', 'Stay off the accelerator. If it does not start, stop: trying over and over drains the battery.'], key: ['踩住刹车，把钥匙平贴在转向柱侧面的标记处，再按一下启动键。', '钥匙不要和手机、金属放在一起。' + SOON[0], 'Hold the brake, hold the key flat against the mark on the side of the steering column and press the start button.', 'Keep the key away from phones and metal. ' + SOON[1]] })],
    'modely/nostart': ['modely', nodrive({ trunk: 1,
      wake: ['带着手机钥匙或钥匙卡上车，踩一下刹车。中间的屏幕亮了吗？', '开门或踩刹车会把车叫醒，等几秒看屏幕。进不了车，就选“还是黑的”。', 'Get in with your phone key or key card and press the brake. Is the center screen on?', 'Opening a door or pressing the brake wakes the car. Give the screen a few seconds. If you cannot get in, choose "Still dark".', 'card'],
      touch: ['同时按住方向盘上的两个滚轮，直到屏幕变黑再松手。', '松手后等约 30 秒，屏幕会重新亮起。', 'Hold both scroll wheels on the steering wheel until the screen goes black, then let go.', 'The screen comes back about 30 seconds later.', 'wheels'],
      key: ['把钥匙卡放在中控台的读卡处，再踩住刹车挂 D。', '读卡处在手机无线充电板上，早些年的车在杯架后面。读到后 2 分钟内开走。', 'Put the key card on the reader in the center console, then hold the brake and shift to Drive.', 'The reader is on the wireless phone charger, or behind the cup holders on earlier cars. Drive off within 2 minutes.', 'card'],
      soft: ['挂 P，在屏幕上点“控制 > 安全 > 关闭电源”。', '至少 2 分钟不碰屏幕、踏板和车门，再踩刹车叫醒它，挂 D。', 'In Park, tap Controls > Safety > Power Off on the screen.', 'Leave the screen, pedals and doors alone for at least 2 minutes, then press the brake to wake it and shift to Drive.', 'screen'] })],
    'r1s/nostart': ['rivian', nodrive({
      wake: ['把钥匙卡贴在驾驶座的车门把手上，最多等 8 秒。屏幕亮了吗？', '也可以按遥控钥匙的解锁键。车醒了会解锁，屏幕会亮。进不了车，就选“还是黑的”。', 'Hold the key card against the driver\'s door handle for up to 8 seconds. Do the screens come on?', 'The unlock button on the key fob works too. The car unlocks and its screens come on. If you cannot get in, choose "Still dark".', 'card'],
      key: ['把钥匙卡贴在驾驶座车门内侧的饰板上，等几秒听提示音。', '感应处没有标记。响了以后踩住刹车挂 D。用遥控钥匙的，把钥匙带进车里。', 'Hold the key card against the inside trim of the driver\'s door for a few seconds until it chimes.', 'The spot is not marked. After the chime, hold the brake and shift to Drive. If you use a key fob, have it inside the car.', 'card'],
      soft: ['挂 P，同时按住方向盘最外侧的两个按键 15 秒。', '屏幕会黑约 1 分钟。亮起后踩住刹车，再挂 D。', 'In Park, hold the two outermost buttons on the steering wheel for 15 seconds.', 'The screens go dark for about a minute. When they return, hold the brake and shift to Drive.', 'wheels'],
      charge: ['插上附近的充电桩，充到 25%。拔掉后再踩住刹车挂 D。', '车开不动，附近又没有充电桩，就联系 Rivian 拖车。', 'Plug in at a charger close by and charge to 25%. Unplug, hold the brake and shift to Drive.', 'If the car cannot move and no charger is near, ask Rivian to transport it.', 'charge'] })],
    'countryman/nostart': ['f60om', car({ parkmore: STICK, key: ['把钥匙贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Find the key mark on the steering column, hold the key against it and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })]
  });

  // Hybrids and the electric cars with a start button.
  const RL = ['READY 灯', 'the READY light'], TOYKEY = touch('有车标的一面', 'the side of the key that has the badge'), HONKEY = honda('H');
  F.add({
    'camryh/nostart': ['camryh', ready({ light: RL, dim: 1, hold: 1, key: TOYKEY })],
    'prius/nostart': ['prius', ready({ light: RL, dim: 1, hold: 1, key: TOYKEY })],
    'accordh/nostart': ['accordh', ready({ light: RL, hold: 1, key: HONKEY })],
    'crvh/nostart': ['crvh', ready({ light: RL, hold: 1, key: HONKEY })],
    'ioniq5/nostart': ['ioniq5', ready({ ev: 1, light: RL, dim: 1, empty: 1, key: press })],
    'bz4x/nostart': ['bz4x', ready({ ev: 1, light: RL, dim: 1, empty: 1, hold: 1, key: touch('', 'the key') })],
    'mache/nostart': ['mache', ready({ ev: 1, light: ['绿色的车辆就绪灯', 'the green vehicle ready light'], key: [...slot('备用槽', 'the backup slot', '掀起中控扶手，把里面的储物盒往后推，就能看到槽。', 'Lift the center armrest and slide the storage box back to find the slot.'), 'keyslot'] })],
    'prologue/nostart': ['prologue', ready({ ev: 1, light: ['车辆就绪灯', 'the vehicle ready light'], key: [...slot('中控储物格里的钥匙槽', 'the key pocket inside the center console'), 'keyslot'] })]
  });

  // What clears the light, as each manual has it.
  const at = (zh, en) => ({ drive: [`${zh}，看灯灭没灭。`, `${en}, then see if the light is off.`] }), READY = '四个轮胎的胎压都对了，才能做这一步。';
  const FEW = at('开几分钟', 'Drive for a few minutes'), ONCE = { restart: 1, drive: ['熄火，再启动一次，看灯还亮不亮。', 'Switch off, start again and see if the light is still on.'] };
  const MOP = at('以 24 km/h 以上的速度开一会儿，最多约 20 分钟', 'Drive faster than 15 mph (24 km/h) for up to 20 minutes'), FORD = at('以 32 km/h 以上的速度开至少 2 分钟', 'Drive faster than 20 mph (32 km/h) for at least 2 minutes'), NIS = at('以 25 km/h 以上的速度开一小段路', 'Drive a short way faster than 16 mph (25 km/h)');
  const stored = (zh, en, zh2 = READY, en2 = 'Only do this once all four tires are at the right pressure.') => ({ reset: [zh, zh2, en, en2] });
  const blink = (zh, en) => stored(zh, en, '先停车熄火 20 分钟，四个轮胎都要是凉的、胎压正确。之后以 40 km/h 以上开 10–30 分钟。', 'First park with the engine off for 20 minutes, with all four tires cold and at the right pressure. Afterwards drive at 25 mph (40 km/h) or more for 10–30 minutes.');
  const HCAL = { first: 1, again: 0 }, hcal = (zh, en, mph = '31–62 mph (50–100 km/h)', kmh = '50–100 km/h') => ({ ...HCAL, ...stored(`停稳挂 P，电源打开。在${zh}里选“TPMS Calibration”，再选“Calibrate”。`, `Stop, shift to P with the power on. In ${en}, choose "TPMS Calibration", then "Calibrate".`, `之后以 ${kmh} 累计开约 30 分钟，车会自己完成校准。装着小备胎时不能校准。`, `Then drive about 30 minutes in total at ${mph} and the car finishes by itself. It does not work with the compact spare on.`) });
  const mini = o => ({ first: 1, again: 0, cold: 0, ...o }), tire = (...o) => tpms(Object.assign({}, ...o));
  F.add({
    'camry/tpms': ['camry', tire(FEW, blink('在仪表菜单里依次选“Vehicle Settings”“TPWS”“Set Pressure”，按住确认键，直到胎压灯闪 3 下。', 'In the dash menu choose "Vehicle Settings", "TPWS", "Set Pressure", and hold the OK button until the tire light blinks 3 times.'))],
    'rav4/tpms': ['rav4', tire(FEW, blink('在仪表菜单里依次选“Vehicle Settings”“TPWS”“Set Pressure”，按住确认键，直到胎压灯闪 3 下。', 'In the dash menu choose "Vehicle Settings", "TPWS", "Set Pressure", and hold the OK button until the tire light blinks 3 times.'))],
    'corolla/tpms': ['corolla', tire(FEW, stored('停稳并启动。在仪表菜单里依次选“Vehicle Settings”“TPWS setting”“Tire Pressure Setting”“Setting by Specified Pressure”，再选标签上的胎压。', 'Stop with the engine running. In the dash menu choose "Vehicle Settings", "TPWS setting", "Tire Pressure Setting", "Setting by Specified Pressure", then the pressures on the label.', '胎压灯慢闪 3 下，表示开始存入。', 'The tire light blinks slowly 3 times when it starts storing them.'))],
    'tacoma/tpms': ['tacoma', tire(FEW, blink('在仪表菜单里依次选“Vehicle Settings”“TPWS setting”“Setting Pressure”，按住确认键，直到胎压灯闪 3 下。', 'In the dash menu choose "Vehicle Settings", "TPWS setting", "Setting Pressure", and hold the OK button until the tire light blinks 3 times.'))],
    'rx350/tpms': ['lexrx', tire(FEW, stored('停稳并启动。在中间的屏幕上依次选“Vehicle customize”“Tire pressure”“Set indicated air pressure”，再选标签上的胎压。', 'Stop with the engine running. On the center screen choose "Vehicle customize", "Tire pressure", "Set indicated air pressure", then the pressures on the label.', '胎压灯慢闪 3 下，表示开始存入。', 'The tire light blinks slowly 3 times when it starts storing them.'))],
    ...Object.fromEntries(['camryh', 'prius', 'bz4x'].map(id => [id + '/tpms', [id, tire(FEW, stored('停稳，让 READY 亮着。在仪表菜单里依次选“Vehicle Settings”“TPWS setting”“Tire Pressure Setting”“Setting by Specified Pressure”，再选标签上的胎压。', 'Stop with READY on. In the dash menu choose "Vehicle Settings", "TPWS setting", "Tire Pressure Setting", "Setting by Specified Pressure", then the pressures on the label.', '胎压灯慢闪 3 下，表示开始存入。', 'The tire light blinks slowly 3 times when it starts storing them.'))]])),
    'accordh/tpms': ['accordh', tire(hcal('中间屏幕的“Vehicle Settings”', 'the "Vehicle Settings" menu on the center screen', '30–60 mph (48–97 km/h)', '48–97 km/h'))],
    'crvh/tpms': ['crvh', tire(hcal('车辆设置“Vehicle Settings”', 'the "Vehicle Settings" menu'))],
    'ioniq5/tpms': ['ioniq5', tire(at('以 25 km/h 以上的速度开约 10 分钟', 'Drive faster than 15.5 mph (25 km/h) for about 10 minutes'), { spare: 0, again: 0 })],
    'mache/tpms': ['mache', tire(FORD, { again: 0 })],
    'prologue/tpms': ['prologue', tire(at('开一小段路', 'Drive a short way'), { beep: 1, again: 0, cold: 0 })],
    'crv/tpms': ['crv', tire(hcal('车辆设置“Vehicle Settings”', 'the "Vehicle Settings" menu'))],
    'civic/tpms': ['civic', tire(hcal('车辆设置“Vehicle Settings”', 'the "Vehicle Settings" menu'))], 
    'hrv/tpms': ['hrv', tire(hcal('仪表的“Vehicle settings”', 'the "Vehicle settings" menu on the dash', '30–60 mph (48–97 km/h)', '48–97 km/h'))],
    'accord/tpms': ['accord', tire(hcal('仪表的“Vehicle settings”', 'the "Vehicle settings" menu on the dash', '30–60 mph (48–97 km/h)', '48–97 km/h'))],
    'mdx/tpms': ['mdx', tire(at('开几公里', 'Drive a few miles'))],
    'elantra/tpms': ['elantra', tire(FEW)],
    'tucson/tpms': ['tucson', tire(FEW)],
    'gv70/tpms': ['gv70', tire(FEW)],
    'sportage/tpms': ['sportage', tire(FEW)], 
    'telluride/tpms': ['telluride', tire(FEW)], 
    'santafe/tpms': ['santafe', tire(FEW)],
    'f150/tpms': ['f150om', tire(FORD)],
    'explorer/tpms': ['explorer', tire(FORD)], 
    'maverick/tpms': ['maverick', tire(FORD)],
    'nautilus/tpms': ['nautilus', tire(FORD, stored('打开电源，在屏幕的车辆设置里选胎压，按住重置键。', 'Switch the ignition on, open tire pressure in the vehicle settings on the screen, and hold the reset button.', '有的车没有这一项，就选“灯还亮着”。四个轮胎的胎压都对了才能做。', 'If your car does not have it, choose "The light is still on". Only do this once all four tires are right.'))],
    'ram1500/tpms': ['ramom', tire(MOP)],
    'grandcherokee/tpms': ['jeepl', tire(MOP)], 
    'wrangler/tpms': ['wrangler', tire(MOP)],
    'durango/tpms': ['durango', tire(MOP)],
    'pacifica/tpms': ['pacifica', tire(MOP)],
    'silverado/tpms': ['silvom', tire(ONCE, { beep: 1, again: 0 })],
    'sierra/tpms': ['sierraom', tire(ONCE, { beep: 1, again: 0 })],
    'xt5/tpms': ['xt5om', tire(ONCE, { beep: 1, again: 0 })],
    'encoregx/tpms': ['encom', tire(ONCE, { beep: 1, again: 0 })], 
    'trax/tpms': ['trax', tire(ONCE, { beep: 1, again: 0 })], 
    'equinox/tpms': ['equinox', tire(ONCE, { beep: 1, again: 0 })],
    'rogue/tpms': ['rogue', tire(NIS, { beep: 1 })],
    'sentra/tpms': ['sentra', tire(NIS, { beep: 1 })],
    'qx60/tpms': ['qx60', tire(NIS)],
    'outlander/tpms': ['outlander', tire(NIS, { beep: 1, cold: 0 })],
    'cx5/tpms': ['cx5', tire(at('以 25 km/h 以上的速度开 10 分钟', 'Drive faster than 16 mph (25 km/h) for 10 minutes'))],
    'outback/tpms': ['outback', tire(at('以 40 km/h 以上的速度开几分钟', 'Drive faster than 25 mph (40 km/h) for a few minutes'))], 
    'forester/tpms': ['forester', tire(at('以 32 km/h 以上的速度开几分钟', 'Drive faster than 20 mph (32 km/h) for a few minutes'))], 
    'crosstrek/tpms': ['crosstrek', tire(at('以 32 km/h 以上的速度开几分钟', 'Drive faster than 20 mph (32 km/h) for a few minutes'))],
    'glc/tpms': ['glc', tire(FEW, { cold: 0 }, stored('车辆通电，在仪表的“Service”里选“Tire Pressure”，出现“Use current pressures as new reference values?”时选“Yes”。', 'With the car switched on, open "Service" on the dash and choose "Tire Pressure". When it asks "Use current pressures as new reference values?", choose "Yes".'))],
    'countryman/tpms': ['f60om', tire(mini(stored('启动，先不要开走。在中间的屏幕上依次选“My MINI”“Vehicle status”“Tire Pressure Monitor”“Perform reset”，然后开几分钟。', 'Start the engine but stay parked. On the center screen choose "My MINI", "Vehicle status", "Tire Pressure Monitor", "Perform reset", then drive for a few minutes.', '有的车这一项叫“Flat Tire Monitor”。四个轮胎的胎压都对了才能做。', 'On some cars it is called "Flat Tire Monitor". Only do this once all four tires are right.')))],
    'x3/tpms': ['x3', tire(mini({ spare: 0 }), stored('启动，先不要开走。在中间屏幕的轮胎页面选“Perform reset”，然后开车，车会自己完成。', 'Start the engine but stay parked. On the tire page of the center screen choose "Perform reset", then drive and the car finishes by itself.'))], 
    'x1/tpms': ['x1', tire(mini({ spare: 0 }), stored('启动，先不要开走。中间屏幕的轮胎页面有“Perform reset”，就选它，然后开几分钟。没有这一项，直接开几分钟。', 'Start the engine but stay parked. If the tire page of the center screen offers "Perform reset", choose it, then drive for a few minutes. If it does not, just drive for a few minutes.'))], 
    'x5/tpms': ['x5', tire(mini({ spare: 0 }), stored('启动，先不要开走。中间屏幕的轮胎页面有“Perform reset”，就选它，然后开几分钟。没有这一项，直接开几分钟。', 'Start the engine but stay parked. If the tire page of the center screen offers "Perform reset", choose it, then drive for a few minutes. If it does not, just drive for a few minutes.'))], 
    'bmw3/tpms': ['bmw3', tire(mini({ spare: 0 }), stored('启动，先不要开走。中间屏幕的轮胎页面有“Perform reset”，就选它，然后开几分钟。没有这一项，直接开几分钟。', 'Start the engine but stay parked. If the tire page of the center screen offers "Perform reset", choose it, then drive for a few minutes. If it does not, just drive for a few minutes.'))],
    'tiguan/tpms': ['tiguan', tire(mini(stored('先熄火，再打开电源。在屏幕的“Vehicle”菜单里选“Tires”，按“SET”，再按“Confirm”。', 'Switch the ignition off and on again. In the "Vehicle" menu on the screen choose "Tires", tap "SET", then "Confirm".', '之后用不同的速度至少开 20 分钟。四个轮胎的胎压都对了才能做。', 'Then drive at least 20 minutes at different speeds. Only do this once all four tires are right.')))],
    'q5/tpms': ['q5', tire(mini({ spare: 0 }), stored('停稳，打开电源。在屏幕上依次选“VEHICLE”“Settings & Service”“Tire pressure monitoring”“Store tire pressure”，再选“Yes, store now”。', 'Stop and switch the ignition on. On the screen choose "VEHICLE", "Settings & Service", "Tire pressure monitoring", "Store tire pressure", then "Yes, store now".', '四个轮胎的胎压都对了才能做。装着防滑链时不要存。', 'Only do this once all four tires are right, and not with snow chains on.'))],
    'cayenne/tpms': ['cayenne', tire(ONCE, { cold: 0 })],
    'defender/tpms': ['defender', tire(at('以 25 km/h 以上的速度开 5–10 分钟', 'Drive faster than 16 mph (25 km/h) for 5–10 minutes'))],
    'xc60/tpms': ['xc60', tire({ first: 1, cold: 0 }, stored('在室外启动，停稳。在屏幕上打开“Car Status”，选“TPMS”“Store Pressure”，再按“OK”，然后以 35 km/h 以上的速度开。', 'Start the engine outdoors and stay parked. On the screen open "Car Status", choose "TPMS", "Store Pressure" and "OK", then drive faster than 22 mph (35 km/h).', '存好以前不要熄火。四个轮胎的胎压都对了才能做。', 'Do not switch off before it is stored. Only do this once all four tires are right.'))],
    'modely/tpms': ['modely', tire(at('以 25 km/h 以上的速度开一小段路', 'Drive a short way faster than 15 mph (25 km/h)'), { spare: 0 })],
    'r1s/tpms': ['rivian', tire(at('开 10 分钟左右', 'Drive for about 10 minutes'), { again: 0, cold: 0 })]
  });
  // Check engine light: what each manual says to do while it flashes, and what the owner can look at.
  const hon = ['松开油门，停到安全的地方熄火，至少等 10 分钟。', '周围不能有易燃的东西。再启动还闪，就以 50 km/h 以下开去最近的经销商。', 'Ease off, stop somewhere safe and leave the engine off for at least 10 minutes.', 'Keep away from anything that can burn. If a restart brings the flashing back, go straight to a dealer close by, no faster than 31 mph (50 km/h).'];
  const gmc = ['减速，不要急加速或爬陡坡。还在闪，就安全停车熄火。', '等至少 10 秒再启动。还闪，就尽快送修。', 'Slow down, with no hard acceleration or steep climbs. If it keeps flashing, stop somewhere safe and switch off.', 'Wait at least 10 seconds and start again. If it still flashes, have it repaired soon.'];
  const nis = ['减速到 72 km/h 以下，不要急加速、急减速，少爬陡坡。', '尽量少载重、少拖车，然后送去检查。抖得厉害就停车。', 'Stay below 45 mph (72 km/h), with no hard acceleration or braking and few steep hills.', 'Carry and tow as little as you can and have it inspected. If it shakes badly, stop.'];
  const mop = ['松开油门，找安全的地方停车熄火，马上联系维修。', '再开下去，车可能很快没劲，三元催化器也会坏。', 'Ease off, stop somewhere safe, switch off and arrange service right away.', 'If you drive on, the car can soon lose power and the catalytic converter can be ruined.'];
  const frd = ['马上减速，不要急加速或急减速，尽快送去检查。', '抖得厉害或没劲，就停到安全的地方，叫拖车。', 'Slow down at once, with no hard acceleration or braking, and get it checked soon.', 'If it shakes badly or has no power, stop somewhere safe and have it towed.'];
  const sub = ['减速，不要急加速，避开陡坡。', '少载重，不要拖车，马上送去检查。抖得厉害就停车。', 'Slow down, with no hard acceleration, and avoid steep hills.', 'Carry less, do not tow and have it checked at once. If it shakes badly, stop.'];
  const easy = ['马上减速，慢慢开去最近的维修店。', '抖得厉害或没劲，就停到安全的地方熄火，叫拖车。', 'Slow down at once and drive gently to the nearest repair shop.', 'If it shakes badly or has no power, stop somewhere safe, switch off and have it towed.'];
  const TY = { cap: 1, low: 1 }, HM = { slow: hon, go: ['路上不要开快，马上去经销商检查。', 'Do not drive fast, and have a dealer check it right away.'] }, HY = { cap: 1, oil: 1 }, MO = { slow: mop, blink: 'mil.cat', stay: 1, code: 0 }, FO = { slow: frd, door: 1, code: 0 }, GC = { slow: gmc, blink: 'mil.ease', adapter: 1, code: 0 }, NI = { slow: nis, low: ['11.4 升', '3 gallons (11.4 L)'] };
  // Brake noise. Nothing here is a test drive or a look inside: a red light or a soft pedal goes to its own warning, grinding means do not drive,
  // and a steady squeal means a workshop. Only a light noise after rain or parking gets a step. life = the car shows how much brake pad is left.
  const WORN = ['刹车片可能快磨完了，要尽快换', 'brake pads that are nearly worn out and need replacing soon'];
  function brakes(o) {
    const n = {};
    n.pedal = { kind: 'ask', part: 'dash', pic: 'softpedal', why: ['brk.red'], zh: ['停稳再看：红色刹车灯亮着，或踏板变软、踩得更深吗？', '有一样就先不要开。不确定，也按“是”处理。'], en: ['Once stopped: is the red brake light on, or is the pedal soft or lower than usual?', 'With either one, do not drive. If you are not sure, treat it as "Yes".'],
      to: [['yes', '是', 'Yes', 'goto:brakelight', ['刹车系统可能有故障', 'a fault in the brake system']], ['no', '都没有', 'No, neither', 'sound'], [...DUNNO, 'goto:brakelight']] };
    n.sound = { kind: 'ask', part: 'brake', pic: 'bsqueal', shots: { grind: 'bgrind', squeal: 'bsqueal', brief: 'bbrief', unsure: 'look' }, why: ['brk.wear', 'brk.grind'], zh: ['最像哪一种声音？', '凭记忆回答，不要为了听声音再开出去。'], en: ['Which sound is it most like?', 'Answer from memory. Do not go for a drive just to listen.'],
      to: [['grind', '低沉的金属摩擦声', 'Deep metal grinding', 'tow', ['刹车片可能磨光了。不要再开，叫拖车', 'brake pads worn down to the metal. Do not drive it, have it towed']], ['squeal', '又尖又长，经常响', 'High squeal, most of the time', o.life ? 'life' : 'hand', WORN], ['brief', '雨后或久停后，头几下才响', 'Only the first stops after rain or parking', 'dry', ['刹车盘上有水或一层薄锈', 'water or light rust on the brake discs']], ['unsure', '别的声音，或说不清', 'Something else, or not sure', 'hand', ['刹车的声音听不准，要请人检查', 'a brake noise that needs someone to look at it']]] };
    if (o.life) n.life = { kind: 'ask', part: 'dash', pic: 'padlife', why: ['brk.life'], zh: ['在仪表屏上打开 Brake Pad Life。剩得很少，或提示更换吗？', '这是估算。数字还高，但一直尖叫，也要去检查。没有这一页，就选“不确定”。'], en: ['Open Brake Pad Life on the instrument display. Is it very low, or does it ask for new pads?', 'It is an estimate. If it is high but the squeal goes on, still have it checked. If your car has no such page, choose "Not sure".'],
      to: [['yes', '是', 'Yes', 'hand', WORN], ['no', '还有很多', 'No, plenty left', 'hand', ['刹车还在响，仍要检查刹车片和刹车盘', 'pads and discs that still need a look, because the squeal goes on']], [...DUNNO, 'hand', WORN]] };
    n.dry = { kind: 'do', part: 'brake', pic: 'bbrief', why: ['brk.dry'], zh: ['下次出门，先在车少的路上慢慢开，轻轻踩几次刹车。', '水和薄锈磨掉后，声音就没了。踏板变软或声音变重，马上停车。'], en: ['On your next trip, start slowly on a quiet road and press the brake lightly a few times.', 'Once the water and light rust wear off, the noise goes. If the pedal turns soft or the noise gets harsh, stop at once.'],
      to: [['yes', '声音没了', 'The noise is gone', 'solved'], ['no', '还在响', 'It still makes noise', 'hand', WORN]] };
    return { start: 'pedal', seen: ['brake', '声音从这里来', 'Noise from here'], nodes: n };
  }

  // Shaking and pulling start with the same question: is it safe to drive at all.
  const LOOSE = ['车轮可能没拧紧，或转向、悬挂松了。不要再开，叫道路救援', 'a loose wheel, or loose steering or suspension parts. Do not drive it, call roadside help'];
  const tires = (n, next, part = 'tire') => ({ kind: 'ask', part, pic: 'sidewall', why: [n], zh: ['停稳，等轮胎凉了，看四个轮胎。有鼓包、裂口、扎钉，或瘪了吗？', '里侧也看一眼。不要钻到车底下。'], en: ['Parked, with the tires cool, look at all four. Any bulge, cut, nail or flat tire?', 'Look at the inner side too, but do not go under the car.'],
    to: [['yes', '有', 'Yes', 'goto:flat', ['轮胎坏了，先不要开', 'a damaged tire, so do not drive on it']], ['no', '没有', 'No', next], ['unsure', '看不清', 'Cannot tell', 'hand', ['轮胎可能有伤，请轮胎店看过再开', 'possible tire damage, which a tire shop should look at before you drive']]] });
  const AIR = [['停车 3 小时后，把四个轮胎都充到门框标签的数字。', '标签在驾驶座门框上。不要照轮胎侧面的数字充气。'], ['After 3 hours parked, set all four tires to the number on the door label.', 'The label is in the driver\'s door opening. Do not go by the number on the side of the tire.']];

  // ev = no engine that can shake. mud = its manual says packed mud unbalances the wheels. rust = it says light rust on the discs makes the car shake under braking.
  function shaking(o) {
    const n = {}, SMOOTH = ['yes', '不抖了', 'It runs smoothly now'], SHAKES = ['no', '还是抖', 'It still shakes'], WARP = ['刹车盘可能磨得不平，要尽快检查刹车', 'brake discs worn uneven, so have the brakes checked soon'], BALANCE = ['车轮可能要重新做动平衡，或轮胎变形了', 'wheels that need balancing, or a tire out of shape'];
    n.bad = { kind: 'ask', part: 'tire', pic: 'loosen', why: ['vib.nuts', 'vib.steer'], zh: ['有下面任何一样吗？突然抖、越抖越重、方向盘发松、刚拆装过车轮。', '有就停在安全的地方，不要再开。'], en: ['Is any of these true: it came on suddenly, it is getting worse, the steering feels loose, or a wheel was just off?', 'If so, stop somewhere safe and do not drive on.'],
      to: [['yes', '有', 'Yes', 'tow', LOOSE], ['no', '都没有', 'No, none', 'when'], [...DUNNO, 'tow', LOOSE]] };
    n.when = { kind: 'ask', part: 'dash', pic: 'shake', why: ['vib.rotor', 'vib.bal'], ...(o.ev ? {} : { shots: { brake: 'vbrake', speed: 'vspeed', idle: 'vidle', unsure: 'look' } }), zh: ['什么时候抖得最厉害？', '凭记忆回答就行。'], en: ['When does it shake the most?', 'Answer from memory.'],
      to: [['brake', '踩刹车时', 'When braking', o.rust ? 'rust' : 'hand', WARP], ['speed', '开到某个车速时', 'At a certain speed', 'look', BALANCE], ...(o.ev ? [] : [['idle', '停着不动也抖', 'Even standing still', 'lamp', ['发动机可能运转不稳', 'an engine that is not running smoothly']]]), [...DUNNO, 'look']] };
    if (o.rust) n.rust = { kind: 'do', part: 'brake', pic: 'bbrief', why: ['vib.rust'], zh: ['刚洗过车或停了很久，就在车少的路上慢慢开，轻轻踩几次刹车。', '这样能磨掉刹车盘上的薄锈。不是这种情况，就选“还是抖”。'], en: ['If the car was just washed or sat for long, drive slowly on a quiet road and press the brake lightly a few times.', 'That wears light rust off the discs. If that is not your case, choose "It still shakes".'], to: [[...SMOOTH, 'solved', ['刹车盘上有一层薄锈', 'light rust on the brake discs']], [...SHAKES, 'hand', WARP]] };
    if (!o.ev) n.lamp = { kind: 'ask', part: 'dash', pic: 'millamp', why: ['vib.engine'], zh: ['发动机故障灯亮着，或在闪吗？', '在闪就不要再开，否则会损坏排气系统。'], en: ['Is the check engine light on or flashing?', 'If it is flashing, do not drive on. That damages the exhaust system.'],
      to: [['yes', '是', 'Yes', 'goto:mil'], ['no', '没亮', 'No', 'hand', ['发动机运转不稳，或固定发动机的垫块坏了，要送修', 'a rough engine or a worn engine mount, which a shop should check']], [...DUNNO, 'goto:mil']] };
    n.look = tires('vib.tire', o.mud ? 'mud' : 'air');
    if (o.mud) n.mud = { kind: 'do', part: 'tire', pic: 'mudwheel', why: ['vib.mud'], zh: ['走过泥地或雪地，就把轮圈里外的泥和雪冲干净。', '粘在一边的泥会让车轮转起来不平衡。没走过，就选“还是抖”。'], en: ['After mud or snow, rinse it out of the wheels, inside and out.', 'Mud stuck on one side throws the wheel off balance. If you have not driven through any, choose "It still shakes".'], to: [[...SMOOTH, 'solved', ['轮圈里粘了泥或雪', 'mud or snow stuck in the wheels']], [...SHAKES, 'air', BALANCE]] };
    n.air = { kind: 'do', part: 'tire', pic: 'tirecheck', why: ['vib.air', 'tpms.label'], list: 'tpms', zh: AIR[0], en: AIR[1], to: [[...SMOOTH, 'solved', ['轮胎气不对', 'wrong tire pressure']], [...SHAKES, 'hand', BALANCE]] };
    return { start: 'bad', seen: ['tire', '抖动多半从这里来', 'Shaking often starts here'], nodes: n };
  }

  // dry = its manual says how to dry wet brakes that pull.
  function pulling(o) {
    const n = {}, STRAIGHT = ['yes', '不偏了', 'It runs straight now'], PULLS = ['no', '还是偏', 'It still pulls'], STUCK = ['有一边的刹车可能卡住了，尽快检查，修好前不要开', 'a brake that sticks on one side. Have it checked soon and do not drive it until then'], ALIGN = ['可能要做四轮定位，也要检查悬挂和转向', 'wheel alignment, with a check of the suspension and steering'];
    n.bad = { kind: 'ask', part: 'tire', pic: 'pulls', why: ['pull.hit', 'vib.steer'], zh: ['有下面任何一样吗？突然跑偏、越来越重、方向盘发松或很沉、刚撞过路沿或大坑。', '有就停在安全的地方，不要再开。'], en: ['Is any of these true: it started suddenly, it is getting worse, the steering is loose or heavy, or you just hit a curb or pothole?', 'If so, stop somewhere safe and do not drive on.'],
      to: [['yes', '有', 'Yes', 'tow', ['转向、悬挂或轮胎可能坏了。不要再开，叫道路救援', 'damage to the steering, suspension or a tire. Do not drive it, call roadside help']], ['no', '都没有', 'No, none', 'when'], [...DUNNO, 'tow', LOOSE]] };
    n.when = { kind: 'ask', part: 'brake', pic: 'vbrake', why: ['pull.brake'], zh: ['是不是只在踩刹车时才偏？', '凭记忆回答就行。'], en: ['Does it pull only when you brake?', 'Answer from memory.'], to: [['yes', '是，只在刹车时', 'Yes, only when braking', o.dry ? 'dry' : 'hand', STUCK], ['no', '不是，平时也偏', 'No, at other times too', 'look'], [...DUNNO, 'look']] };
    if (o.dry) n.dry = { kind: 'do', part: 'brake', pic: 'bbrief', why: ['pull.wet'], zh: ['刚洗过车或涉过水，就在车少的路上慢慢开，轻轻踩几次刹车。', '刹车沾了水，会往一边偏，干了就好。没沾过水，就选“还是偏”。'], en: ['If the brakes just got wet, drive slowly on a quiet road and press the brake lightly a few times.', 'Wet brakes can pull to one side until they dry. If they have not been wet, choose "It still pulls".'], to: [[...STRAIGHT, 'solved', ['刹车沾了水', 'wet brakes']], [...PULLS, 'hand', STUCK]] };
    n.look = tires('vib.tire', 'air');
    n.air = { kind: 'do', part: 'tire', pic: 'tirecheck', why: ['pull.air', 'tpms.label'], list: 'tpms', zh: AIR[0], en: AIR[1], to: [[...STRAIGHT, 'solved', ['左右轮胎的气不一样', 'tires with uneven pressure']], [...PULLS, 'road']] };
    n.road = { kind: 'do', part: 'tire', pic: 'align', why: ['pull.road', 'pull.align'], zh: ['换一条又平又直、车少的路，看还偏不偏。', '很多路面中间高、两边低，车会自己往低的一边走。双手不要离开方向盘。'], en: ['Try a flat, straight, quiet road and see if it still pulls.', 'Many roads are higher in the middle, so any car drifts to the low side. Keep both hands on the wheel.'],
      to: [['yes', '平路上不偏', 'Not on a flat road', 'solved', ['是路面斜，不是车的问题', 'the slope of the road, not the car']], [...PULLS, 'hand', ALIGN]] };
    return { start: 'bad', seen: ['tire', '往一边偏', 'Pulls to one side'], nodes: n };
  }

  // Rain at night: the glass smears and oncoming lights glare. The inside first, then the outside, the film that washing leaves, the wipers and the glass itself.
  // gentle = its maker rules out abrasive cleaners on the glass, so the compound is left to a shop.
  function glare(o) {
    const n = {}, FILM = ['玻璃上还有油膜、蜡或拨水剂', 'oil film, wax or rain repellent still on the glass'], SHOP = ['油膜或拨水剂还在，请玻璃店或经销商处理', 'film or rain repellent that a glass shop or dealer should remove'];
    n.inner = { kind: 'do', part: 'body', pic: 'glassin', why: ['glare.dirt', 'glare.inside'], zh: ['停好车，用玻璃清洁剂和干净的布擦挡风玻璃内侧，再用干布擦干。', '清洁剂喷在布上，不要碰后视镜旁边的摄像头。正在开车，就先减速，找安全的地方停下。'], en: ['Once parked, wipe the inside of the windshield with glass cleaner and a clean cloth, then dry it with another one.', 'Spray the cloth, not the glass, and keep off the camera by the mirror. If you are driving now, slow down and stop somewhere safe first.'],
      to: [['yes', '看得清了', 'I can see clearly now', 'solved', ['玻璃内侧有一层膜', 'a film on the inside of the glass']], ['no', '擦了，还是花', 'Wiped it, still smeary', 'water']] };
    n.water = { kind: 'ask', part: 'body', pic: 'glasswater', shots: { beads: 'glassbeads', sheet: 'glasssheet', unsure: 'look' }, why: ['glare.beads', 'glare.film'], zh: ['用玻璃清洁剂洗净外侧，再冲清水。水在玻璃上是什么样？', '先关掉雨刮，用湿布轻轻擦一下胶条，不然它会把油又刮回玻璃上。'], en: ['Wash the outside with glass cleaner, then rinse with clear water. What does the water do?', 'Switch the wipers off and wipe their rubber gently with a damp cloth, or they put the oil straight back.'],
      to: [['beads', '结成水珠，或一块一块的', 'It forms beads or patches', 'film', FILM], ['sheet', '铺成薄薄一片', 'It spreads into a thin sheet', 'blades'], [...DUNNO, 'film', FILM]] };
    n.film = { kind: 'do', part: 'body', pic: o.gentle ? 'glassout' : 'glasspolish', why: o.gentle ? ['glare.gentle', 'glare.alcohol'] : ['glare.polish'],
      zh: o.gentle ? ['用布蘸稀释过的外用酒精擦外侧，冲净，再看水还结不结珠。', '这款车的说明书不让用带磨料的清洁剂擦玻璃，所以不要自己用去油膜膏。酒精要远离火源。'] : ['用玻璃专用的去油膜膏，一小块一小块地擦外侧，擦到不再结水珠，再冲净。', '要买研磨型的膏，不是玻璃水。先看说明书让不让用。不要让它干在玻璃上，沾到车漆和胶条就马上擦掉。'],
      en: o.gentle ? ['Wipe the outside with diluted rubbing alcohol on a cloth, rinse, and see if the water still beads.', 'This car\'s manual rules out abrasive cleaners on the glass, so do not use a film-removing compound yourself. Keep alcohol away from flames.'] : ['Rub the outside, one small area at a time, with a compound made for removing film from car glass. Stop when water no longer beads, then rinse.', 'Buy a polishing compound, not washer fluid, and check that your manual allows it. Do not let it dry on the glass, and wipe it off paint and rubber at once.'],
      to: [['yes', '水铺开了，也看得清', 'Water spreads out and I can see', 'solved', FILM], ['streaks', '水铺开了，还是花', 'Water spreads out, still smeary', 'blades', null], ['no', '擦了，还结水珠', 'Done, and it still beads', 'hand', SHOP]] };
    n.blades = { kind: 'ask', part: 'wiper', pic: 'wiperclean', why: ['glare.blade'], zh: ['看雨刮胶条。有裂口、变硬，或刮过留下水痕吗？', '关掉雨刮再看。'], en: ['Look at the wiper rubber. Is it split or hard, or does it leave streaks?', 'Switch the wipers off first.'],
      to: [['yes', '有', 'Yes', 'goto:wipers', ['雨刮胶条磨损了', 'worn wiper rubber']], ['no', '都没有', 'No', 'pits'], [...DUNNO, 'goto:wipers']] };
    n.pits = { kind: 'ask', part: 'body', pic: 'glasspits', why: ['glare.pits'], zh: ['白天对着光看玻璃。有很多小麻点、划痕或裂纹吗？', '麻点是小石子打出来的，擦不掉。'], en: ['By day, look at the glass against the light. Is it full of tiny pits, scratches or cracks?', 'Pits come from small stones and do not wipe off.'],
      to: [['yes', '有', 'Yes', 'hand', ['玻璃磨损了，请玻璃店看要不要换', 'worn glass, which a glass shop should look at']], ['no', '没有', 'No', 'hand', ['玻璃和雨刮都查过了，请玻璃店或经销商看一下', 'glass and wipers that both look fine, so a glass shop or dealer should take a look', 'all']], [...DUNNO, 'hand', ['玻璃可能磨损了，请玻璃店看一下', 'possibly worn glass, which a glass shop should look at']]] };
    return { start: 'inner', seen: ['body', '玻璃发花', 'The glass smears'], nodes: n };
  }

  // Uses more fuel than before: gasoline cars and hybrids. A leak and the warning light come first, then what has changed, the tires, brakes that hold on, and a measurement.
  function thirst(o) {
    const n = {}, DOWN = ['yes', '油耗降下来了', 'It came back down'], HIGH = ['no', '试过了，还是高', 'Tried it, still high'], FAULT = ['火花塞、氧传感器或喷油嘴可能有问题，要请维修店检查', 'a problem with the spark plugs, an oxygen sensor or an injector, which a shop should check'];
    const change = (why, pic, part, zh, en) => ({ kind: 'do', part, pic, why, zh, en, to: [[...DOWN, 'solved'], [...HIGH, 'tires', null]] });
    n.leak = { kind: 'ask', part: 'fuel', pic: 'fumes', why: ['burn.smell'], zh: ['车停着时，周围有汽油味，或车下有汽油吗？', '刚加完油闻到一点不算。不要为了查这个去启动车。不确定，也按“有”处理。'], en: ['With the car parked, is there a gasoline smell around it, or gasoline under it?', 'A faint smell right after filling up does not count. Do not start the car to check. If you are not sure, treat it as "Yes".'],
      to: [['yes', '有', 'Yes', 'gas', ['可能在漏汽油', 'a gasoline leak']], ['no', '没有', 'No', 'lamp'], [...DUNNO, 'gas', ['没排除漏汽油', 'a gasoline leak that has not been ruled out']]] };
    n.lamp = { kind: 'ask', part: 'dash', pic: 'millamp', why: ['burn.mil'], zh: ['发动机故障灯亮着，或在闪吗？', '是一个黄色的发动机图案。亮着就先查它。'], en: ['Is the check engine light on or flashing?', 'It is a yellow engine shape. If it is on, start there.'], to: [['yes', '是', 'Yes', 'goto:mil'], ['no', '没亮', 'No', 'change'], [...DUNNO, 'goto:mil']] };
    n.change = { kind: 'ask', part: 'fuel', pic: 'refuel', shots: { trips: 'shorttrip', load: 'roofload', easy: 'fastdrive', unsure: 'look' }, why: ['burn.cold', 'burn.load', 'burn.speed'], zh: ['油耗变高的这段时间，用车有什么不一样？', '选最像的一个。'], en: ['What changed in how the car is used since it got thirsty?', 'Choose the closest one.'],
      to: [['trips', '天冷了，或路程变短', 'Colder weather or shorter trips', 'trips', ['天冷或路程短，不一定是车坏了', 'cold weather or short trips, not always a fault']], ['load', '装得更重，或加了车顶架', 'More weight, or a roof rack', 'load', ['车更重，或车顶挡风', 'extra weight, or wind against the roof']], ['easy', '开得更快、更堵，或常停着等', 'Faster roads, more traffic or waiting', 'easy', ['路况和开法变了', 'a change in roads and driving']], ['unsure', '都没有，或不确定', 'None of these, or not sure', 'tires']] };
    n.trips = change(['burn.cold', ...(o.hev ? ['burn.winter'] : [])], 'shorttrip', 'engine', ['把几件近的事并成一趟办，再看下一箱油。', o.hev ? '混动车冬天要给车里供暖，发动机会更常启动，油耗升高是正常的。' : '不用原地热车，启动后慢慢开就行。冬天油耗升高是正常的。'], ['Combine short errands into one trip, then compare the next tank.', o.hev ? 'In winter a hybrid runs its engine more to heat the cabin, so higher fuel use is normal.' : 'There is no need to warm the car up while parked. Drive off gently. Higher fuel use in winter is normal.']);
    n.load = change(['burn.load', 'burn.rack'], 'roofload', 'body', ['拿走用不到的重东西，拆下不用的车顶架和车顶箱，再看下一箱油。', '备胎或补胎套装，还有随车工具，要留在车上。'], ['Take out heavy things you do not need and any unused roof rack or box, then compare the next tank.', 'Leave the spare tire or sealant kit and the car\'s tools in place.']);
    n.easy = change(['burn.speed', 'burn.wait'], 'fastdrive', 'dash', ['轻一点起步和刹车，车速稳一点，停车等人时熄火，再看下一箱油。', '堵在路上时不要自己熄火，跟着车流走就行。'], ['Start and brake gently, hold a steady speed and switch off while you wait parked. Then compare the next tank.', 'Do not switch off in traffic. Just keep moving with it.']);
    n.tires = { kind: 'do', part: 'tire', pic: 'tirecheck', why: ['burn.tire', 'tpms.label'], list: 'tpms', zh: AIR[0], en: AIR[1], to: [['low', '有轮胎气不够，充好了', 'Some were low, now filled', 'drag', ['轮胎气不够', 'low tire pressure']], ['fine', '气都够', 'All were fine', 'drag'], ['cannot', '现在量不了', 'Cannot measure now', 'drag']] };
    n.drag = { kind: 'ask', part: 'tire', pic: 'hotwheel', why: ['burn.drag', 'burn.stuck', '?burn.epb'], zh: ['平时开完车，有刺鼻的焦味，或一个车轮特别热吗？', (o.hev ? '混动车松开油门会自己减速，这是正常的。' : '松开油门后，车比以前慢得快很多，像被拖着，也算“有”。') + '不要用手摸车轮，可能很烫。先确认驻车制动已经松开。'], en: ['After a normal drive, is there a sharp burning smell, or is one wheel much hotter than the rest?', (o.hev ? 'A hybrid slows by itself when you lift off the gas, and that is normal. ' : 'If the car now slows much faster than it used to when you lift off the gas, as if held back, that also counts as "Yes". ') + 'Do not touch the wheels, they can burn you. First check that the parking brake is off.'],
      to: [['yes', '有', 'Yes', 'tow', ['刹车可能卡住了。不要再开，叫拖车', 'a stuck brake. Do not drive it, have it towed']], ['no', '都没有', 'No, neither', 'measure'], ['unsure', '不确定', 'Not sure', 'hand', ['刹车可能没有完全松开，先请人检查', 'a brake that may not let go fully, so have it checked first']]] };
    n.measure = { kind: 'do', part: 'fuel', pic: 'tripcalc', why: ['burn.calc', 'burn.fault'], zh: ['加满油，把里程清零。下次加满时，用加的升数 ÷ 开的公里数 × 100。', '得出的是百公里油耗。例如加 40 升、开了 500 公里，就是 8 升。再和以前同样季节、同样路程的数字比。'], en: ['Fill the tank and zero the trip meter. At the next fill-up, divide the miles driven by the gallons added.', 'That is your mpg. For example, 300 miles on 10 gallons is 30 mpg. Compare it with what you used to get in the same season on the same kind of trips.'],
      to: [['yes', '和以前差不多', 'About the same as before', 'solved'], ['no', '确实变高了', 'It really is higher', 'hand', FAULT], ['cannot', '没有旧数字，或等不及', 'No old numbers, or cannot wait', 'hand']] };
    return { start: 'leak', seen: ['fuel', '油用得比以前快', 'Fuel goes faster than before'], nodes: n };
  }

  // Brake light on: every car. A red light that stays on always ends in "do not drive". A normal pedal is never a reason to go on, and nobody is told to top up brake fluid.
  function brakelamp(amber) {
    const n = {}, AMBER = ['电子手刹或电子刹车系统有故障。慢慢开，避免急刹，马上去检查。停在平地，挂 P，不要只靠手刹。红灯也亮了或踏板变了，就停下叫拖车', 'a fault in the electric parking brake or the electronic brake system. Drive gently, avoid hard stops and have it checked right away. Park on level ground in P and do not rely on the parking brake alone. If the red light comes on too or the pedal changes, stop and have it towed'], FAULT = ['刹车系统可能有故障，或制动液太少。不要再开，叫拖车', 'a fault in the brake system, or low brake fluid. Do not drive it, have it towed'], SOFT = ['制动液可能漏了，或刹车油管里有空气。不要再开，叫拖车', 'a brake fluid leak, or air in the brake lines. Do not drive it, have it towed'], BOTH = ['整套刹车都可能有问题。不要再开，叫拖车', 'a problem that may affect the whole brake system. Do not drive it, have it towed'];
    n.pedal = { kind: 'ask', part: 'dash', pic: 'softpedal', why: ['stop.soft'], zh: ['先停到安全的地方，挂 P。踩一下刹车：发软、踩得很深，或特别费力吗？', '不要边开边试。不确定，也按“是”处理。踏板正常，也还不能继续开，要接着查。'], en: ['Stop somewhere safe and shift to P first. Press the brake: is it soft, very low or unusually hard to push?', 'Do not test it while driving. If you are not sure, treat it as "Yes". A normal pedal does not mean you can drive on yet, so keep checking.'],
      to: [['yes', '是', 'Yes', 'tow', SOFT], ['no', '和平时一样', 'No, same as usual', 'which'], [...DUNNO, 'tow', SOFT]] };
    n.which = { kind: 'ask', part: 'dash', pic: 'brakered', shots: { red: 'brakered', abs: 'absonly', both: 'brakeboth', amber: 'brakeamber', unsure: 'look' }, why: ['stop.both', 'stop.abs', ...(amber ? ['stop.amber'] : [])], zh: ['仪表上亮的是哪一盏灯？', '红灯是圆圈里一个感叹号，有的车写着 BRAKE 或 P。'], en: ['Which light is on?', 'The red one is an exclamation mark in a circle. Some cars show the word BRAKE or a P.'],
      to: [['red', '只有红灯', 'Only the red one', 'park'], ['abs', '只有黄色 ABS 灯', 'Only the yellow ABS one', 'restart'], ...(amber ? [['amber', '只有黄色的刹车灯，或写着 EPB', 'Only a yellow brake light, or one marked EPB', 'hand', AMBER]] : []), ['both', amber ? '红灯和一盏黄灯都亮' : '红灯和 ABS 灯都亮', amber ? 'Red and a yellow one together' : 'Both red and ABS', 'tow', BOTH], ['unsure', '不确定', 'Not sure', 'park']] };
    n.park = { kind: 'do', part: 'dash', pic: 'brakeoff', why: ['stop.park', 'stop.fluid'], zh: ['在平地上踩住刹车，把驻车制动（手刹）完全松开，再看红灯。', '电子手刹：踩着刹车，按下 P 开关。车留在 P 挡，不要开走。'], en: ['On level ground, hold the brake pedal, release the parking brake all the way, then look at the red light.', 'Electric parking brake: hold the pedal and press the P switch down. Leave the car in Park and do not drive off.'],
      to: [['yes', '红灯灭了', 'The red light went out', 'solved', ['驻车制动没有完全松开', 'a parking brake that was not fully released']], ['no', '还亮着', 'It is still on', 'tow', FAULT]] };
    n.restart = { kind: 'do', part: 'dash', pic: 'absonly', why: ['stop.abs', '?stop.normal'], zh: ['停稳，把车关掉，再启动一次，看 ABS 灯灭不灭。', '刚启动时它会亮几秒，这是自检。以后又亮，就去检查。'], en: ['With the car parked, switch it off, start it again and see if the ABS light goes out.', 'It comes on for a few seconds at each start. That is a self-check. If it returns later, have it checked.'],
      to: [['yes', '灯灭了，别的灯也没亮', 'It went out, and no other light is on', 'solved', ['ABS 只是临时报警', 'a passing ABS warning']], ['no', '还亮着', 'It is still on', 'hand', ['防抱死系统（ABS）有故障。尽快检查，之前开慢一点，避免急刹', 'a fault in the anti-lock brakes (ABS). Have it checked soon. Until then drive gently and avoid hard stops']], ['red', '红灯也亮了', 'The red light is on too', 'tow', BOTH]] };
    return { start: 'pedal', seen: ['dash', '灯在这里亮', 'The light is here'], nodes: n };
  }

  // Oil light on: cars with an engine. The engine stays off while you look, so the oil answer's first step (warm the engine) is left out of the lists.
  // level / add = which steps of "check the oil" to show. nodip = no level can be read with the engine off. again = the manual has the owner restart after topping up (10 = and switch off after 10 seconds).
  function oillamp(o) {
    const n = {}, TOW = ['机油压力太低。不要启动，叫拖车', 'low oil pressure. Do not start the engine, have it towed'], LEAK = ['机油可能漏了。不要启动，叫拖车', 'an oil leak. Do not start the engine, have it towed'], PUMP = ['可能是机油泵、机油滤芯或传感器的问题。不要启动，叫拖车', 'a problem with the oil pump, filter or sensor. Do not start the engine, have it towed'], LOW = ['机油太少，要查机油去了哪里', 'too little oil, and someone has to find out where it went'];
    n.off = { kind: 'do', part: 'dash', pic: 'roadside', why: ['lube.stop', 'lube.knock'], zh: ['停到安全的地方，马上熄火。', '不要想着“再开一小段”。熄火前，留意发动机有没有哒哒的敲击声。'], en: ['Stop somewhere safe and switch the engine off right away.', 'Do not try to make it "just a bit further". Before you switch off, notice if the engine is ticking or knocking.'],
      to: [['done', '已经熄火，没有怪声', 'Engine off, no odd noise', 'which', null], ['knock', '已经熄火，刚才有敲击声', 'Engine off, it was knocking', 'hand', ['发动机可能因为缺机油磨坏了。不要启动，叫拖车', 'engine damage from running short of oil. Do not start it, have it towed']]] };
    n.which = { kind: 'ask', part: 'dash', pic: 'redoil', shots: { red: 'redoil', yellow: 'oillow', unsure: 'look' }, why: ['lube.stop', 'lube.kind'], zh: ['亮的是哪一种？', '不确定，就按红灯处理。'], en: ['Which one came on?', 'If you are not sure, treat it as the red one.'],
      to: [['red', '红色油壶', 'A red oil can', 'leak'], ['yellow', '黄灯，或提示油位低', 'Yellow, or a low level message', 'goto:oilcheck', ['油位低了，要补机油', 'a low oil level that needs topping up']], ['unsure', '不确定', 'Not sure', 'leak']] };
    n.leak = { kind: 'ask', part: 'engine', pic: 'oilleak', why: ['lube.leak'], zh: ['看车头下面。地上有刚滴下来的油吗？', '蹲下看就行，不要钻到车底。发动机很烫，不要碰。'], en: ['Look under the front of the car. Is there fresh oil on the ground?', 'Crouch and look, but do not go under the car. The engine is hot, so do not touch it.'],
      to: [['yes', '有', 'Yes', 'hand', LEAK], ...(o.nodip ? [['no', '没有', 'No', 'hand', TOW], [...DUNNO, 'hand', TOW]] : [['no', '没有', 'No', 'level'], [...DUNNO, 'level']])] };
    if (!o.nodip) {
      n.level = { kind: 'ask', part: o.screen ? 'dash' : 'oil', pic: o.screen ? 'oilscreen' : 'dip', why: ['lube.level'], list: 'oilcheck', steps: o.level || [1], zh: o.screen ? ['车停在平地。只打开电源、不启动，等 2 分钟，在屏幕上看油位。低于“min”吗？', '不要为了看油位去启动发动机。'] : [`车停在平地，熄火后等${/^[约至超]/.test(o.wait[0]) ? '' : ' '}${o.wait[0]}，再看油位。低于下限吗？`, '不要为了看油位去启动发动机。油尺要擦干净再插一次，第二次才准。'], en: o.screen ? ['On level ground, switch the ignition on without starting, wait 2 minutes and read the level on the screen. Is it below "min"?', 'Do not start the engine just to read the level.'] : [`On level ground, wait ${o.wait[1]} with the engine off, then read the oil level. Is it below the low mark?`, 'Do not start the engine to check. Wipe the dipstick and put it in again, because only the second reading counts.'],
        to: [['low', '低于下限', 'Yes, it is low', 'add', ['机油太少', 'too little oil']], ['ok', '不低', 'No, it is fine', 'hand', PUMP], ['unsure', '看不清，或油尺上没有油', 'Cannot tell, or the stick is dry', 'hand', TOW]] };
      n.add = { kind: 'do', part: 'oil', pic: 'oiladd', why: ['lube.level'], list: 'oilcheck', steps: o.add || [2, 3], zh: [`少量多次加入${/^[0-9]/.test(o.oil[0]) ? ' ' : ''}${o.oil[0]}，加到上下限之间，盖好盖子。`, o.again ? '先不要启动，下一步再试。不要加过量。' : '不要加过量。补好后也先不要启动，要先问经销商。'], en: [`Add ${o.oil[1]} a little at a time until it sits between the marks, then close the cap.`, o.again ? 'Do not start the engine yet. That is the next step. Do not overfill.' : 'Do not overfill. Even then, do not start the engine before you have asked a dealer.'],
        to: [['done', '补好了', 'Topped up', o.again ? 'try' : 'hand', o.again ? null : ['油位低过。先不要启动，打电话问经销商能不能开，或叫拖车', 'an oil level that was too low. Do not start it yet. Call a dealer to ask if you can, or have it towed']], ['cannot', '没有机油，或没把握', 'No oil here, or not sure', 'hand', ['不要启动，叫拖车', 'do not start the engine, have it towed', 'until']]] };
      if (o.again) n.try = { kind: 'do', part: 'dash', pic: 'redoil', why: ['lube.again', 'lube.wear'], zh: ['启动发动机，车不要动，盯着红色油壶灯。', o.again === 10 ? '10 秒内没灭，马上熄火，不要再启动。' : '没有很快灭，就马上熄火，不要再启动。'], en: ['Start the engine, keep the car still and watch the red oil can.', o.again === 10 ? 'If it is not out within 10 seconds, switch off at once and do not start it again.' : 'If it does not go out quickly, switch off at once and do not start it again.'],
        to: [['yes', '灯灭了', 'It went out', 'solved', LOW], ['no', '还亮着', 'It stayed on', 'hand', PUMP]] };
    }
    return { start: 'off', seen: ['dash', '灯在这里亮', 'The light is here'], nodes: n };
  }

  // Fluid under the car: every car. What can burn or stop the brakes comes first, then the color. o.ev = no gasoline and no engine oil, and its coolant is left to the maker.
  function puddle(o) {
    const n = {}, BRAKE = ['制动液可能漏了。不要再开，叫拖车', 'a brake fluid leak. Do not drive it, have it towed'], COOL = ['冷却液可能在漏。先不要开，漏多了发动机会过热', 'a coolant leak. Do not drive it for now, because losing coolant overheats the engine'], OIL = ['机油或变速箱油可能在漏，要尽快送修', 'an oil or transmission fluid leak that needs repair soon'], EVC = ['可能是冷却液，也可能是玻璃水。先不要开，不要自己加冷却液，联系厂家服务', 'coolant, or maybe washer fluid. Do not drive it for now and do not add coolant yourself. Contact the maker\'s service'], ODD = ['有液体在漏，但看不出是哪一种', 'a leak of a fluid that could not be identified'];
    if (o.ev) n.hit = { kind: 'ask', part: 'body', pic: 'crash', why: ['drip.hit'], zh: ['车底刚被撞过、刮过，或听到嘶嘶、冒泡的声音吗？', '不确定，也按“是”处理。不要碰地上的液体。'], en: ['Was the underside just hit or scraped, or do you hear hissing or bubbling?', 'If you are not sure, treat it as "Yes". Do not touch the fluid.'],
      to: [['yes', '是', 'Yes', 'danger', ['高压电池可能受损', 'a damaged high-voltage battery']], ['no', '都没有', 'No, neither', 'wheel'], [...DUNNO, 'danger', ['没排除高压电池受损', 'damage to the high-voltage battery that has not been ruled out']]] };
    else n.smell = { kind: 'ask', part: 'fuel', pic: 'fumes', why: ['drip.fuel'], zh: ['闻到汽油味吗？', '不要启动车去试，也不要抽烟。不确定，也按“有”处理。'], en: ['Do you smell gasoline?', 'Do not start the car to find out, and do not smoke. If you are not sure, treat it as "Yes".'],
      to: [['yes', '有', 'Yes', 'gas', ['可能在漏汽油', 'a gasoline leak']], ['no', '没有', 'No', 'wheel'], [...DUNNO, 'gas', ['没排除漏汽油', 'a gasoline leak that has not been ruled out']]] };
    n.wheel = { kind: 'ask', part: 'brake', pic: 'wheeldrip', why: ['drip.brake'], zh: ['液体在车轮里侧、滑腻淡黄，或刹车踏板变软了吗？', '有一样就不要开。踏板只在停着时踩。'], en: ['Is the fluid slippery, pale yellow and close to a wheel, or has the brake pedal gone soft?', 'With either one, do not drive. Only press the pedal while parked.'],
      to: [['yes', '有', 'Yes', 'tow', BRAKE], ['no', '都没有', 'No, neither', 'look'], [...DUNNO, 'tow', ['可能是制动液在漏，先不要开。叫拖车，或请人到场检查', 'a possible brake fluid leak, so do not drive. Have it towed or checked where it stands']]] };
    n.look = { kind: 'ask', part: 'body', pic: 'pwater', shots: { water: 'pwater', color: 'pcool', oil: 'poil', unsure: 'look' }, why: ['drip.look', ...(o.ev ? ['drip.wash'] : ['drip.cool', 'drip.oil'])], zh: ['用纸巾沾一点看颜色。最像哪一种？', '不要用手碰，也不要钻到车底。沾完把手洗干净。'], en: ['Dab a little with a paper towel. Which is it most like?', 'Do not touch it with bare hands and do not go under the car. Wash your hands afterwards.'],
      to: [['water', '清水，没气味', 'Clear water, no smell', 'water'], ['color', '蓝、绿、粉或橙色，很稀', 'Thin and blue, green, pink or orange', o.ev ? 'hand' : 'coolant', o.ev ? EVC : null], ['oil', '棕、黑或红色，滑腻', 'Slick and brown, black or red', o.ev ? 'hand' : 'oil', o.ev ? ['有油液在漏，但看不出从哪里来。先不要开，联系厂家服务', 'an oily leak from an unknown place. Do not drive it for now and contact the maker\'s service'] : ['机油或变速箱油可能在漏', 'an oil or transmission fluid leak']], ['unsure', '看不出来', 'Cannot tell', 'sheet']] };
    n.sheet = { kind: 'do', left: 'hand', part: 'body', pic: 'sheet', why: ['drip.card'], zh: ['在漏液的地方垫一张白纸板，放一夜再看。', '从车边推进去就行，不要钻到车底。拍下颜色和位置。'], en: ['Slide white cardboard under the spot, leave it overnight, then look.', 'Push it in from the side and stay out from under the car. Take a photo of the color and the place.'],
      to: [['water', '只有清水', 'Only clear water', 'water', null], ['color', '有颜色或有油', 'Colored or oily', 'hand', ODD], ['dry', '是干的', 'It is dry', 'solved', ['现在没有在漏，可能是别的车留下的', 'no leak right now. The spot may be from another car']]] };
    n.water = { kind: 'do', part: 'body', pic: 'puddle', why: ['drip.ac'], zh: ['关掉空调，等地面干了再看，还滴不滴。', '开空调时，车会排出清水，停车后还会滴一会儿。这是正常的。'], en: ['Turn the AC off, let the ground dry, then see if it still drips.', 'The AC drains clear water while it runs and for a while after you park. That is normal.'],
      to: [['yes', '不滴了', 'It stopped', 'solved', ['空调排出的水，正常', 'normal water from the AC']], ['no', '没开空调也在滴', 'It drips even without the AC', o.ev ? 'hand' : 'coolant', o.ev ? EVC : null]] };
    if (!o.ev) {
      n.coolant = { kind: 'ask', part: 'coolant', pic: 'reserve', why: ['drip.cool', 'heat.level', 'drip.wash'], zh: ['等发动机完全放凉，从外面看冷却液壶。液面低于下限吗？', '不要打开热的盖子，滚烫的液体会喷出来。'], en: ['Let the engine go fully cold, then look at the coolant reservoir from outside. Is it below the low mark?', 'Never open a hot cap. Scalding liquid can spray out.'],
        to: [['yes', '低了，或是空的', 'Yes, or it is empty', 'hand', COOL], ['no', '不低', 'No', 'hand', ['蓝色的多半是玻璃水，不影响开车。别的颜色可能是冷却液刚开始漏，尽快检查', 'probably washer fluid if it is blue, and you can still drive. Any other color may be a new coolant leak, so have it checked soon']], [...DUNNO, 'hand', ['没排除冷却液在漏。先不要开，漏多了发动机会过热', 'a coolant leak that has not been ruled out. Do not drive it for now, because losing coolant overheats the engine']]] };
      n.oil = { kind: 'ask', part: 'dash', pic: 'redoil', why: ['lube.stop'], zh: ['最近开车时，红色油壶灯亮过吗？', '亮过就不要再启动。'], en: ['Has the red oil can light come on lately?', 'If it has, do not start the engine again.'], to: [['yes', '亮过', 'Yes', 'goto:oillight', ['机油漏得太多，油压不够', 'so much oil lost that the pressure is too low']], ['no', '没有', 'No', 'amount'], [...DUNNO, 'amount']] };
      n.amount = { kind: 'do', part: o.screen ? 'dash' : 'oil', pic: o.screen ? 'oilscreen' : 'dip', why: ['drip.oil', 'lube.leak'], list: 'oilcheck', zh: ['看机油油位。低了就补到上下限之间。', '补油只能撑到维修厂，漏的地方还是要修。红色油液多半是变速箱油，不用查这一步。'], en: ['Check the engine oil level. If it is low, top it up to between the marks.', 'That only gets you to a shop. The leak still needs repair. Red fluid is usually from the transmission, so skip this step for it.'],
        to: [['fine', '油位正常', 'The level is fine', 'hand', OIL], ['low', '低了，已经补好', 'It was low, now topped up', 'hand', ['机油在漏，要尽快送修。路上红色油壶灯一亮就停车熄火', 'an oil leak that needs repair soon. If the red oil can lights up on the way, stop and switch off']], ['asis', '是红色油液，没有查这一步', 'The fluid is red, so I skipped this', 'hand', ['多半是变速箱油在漏。不要开，请人检查', 'probably a transmission fluid leak. Do not drive it, and have it checked']]], until: ['不要开，请人检查', 'do not drive it, and have it checked'] };
    }
    return { start: o.ev ? 'hit' : 'smell', seen: ['body', '地上有液体', 'Fluid on the ground'], nodes: n };
  }

  const engine = { camry: ['camry', TY], rav4: ['rav4', TY], corolla: ['corolla', TY], tacoma: ['tacoma', TY], rx350: ['lexrx', TY], crv: ['crv', HM], civic: ['civic', HM], hrv: ['hrv', HM], accord: ['accord', HM], mdx: ['mdx', HM], elantra: ['elantra', HY], tucson: ['tucson', HY], gv70: ['gv70', HY], sportage: ['sportage', { cap: 1, oil: 1 }], telluride: ['telluride', { cap: 1 }], santafe: ['santafe', { oil: 1 }],
    f150: ['f150om', FO], explorer: ['explorer', FO], maverick: ['maverick', { slow: frd, code: 0 }], nautilus: ['nautilus', FO], ram1500: ['ramom', MO], grandcherokee: ['jeepl', MO], wrangler: ['wrangler', { ...MO, cap: 1 }], durango: ['durango', MO], pacifica: ['pacifica', MO], silverado: ['silvom', GC], sierra: ['sierraom', GC], xt5: ['xt5om', GC], encoregx: ['encom', GC], trax: ['trax', GC], equinox: ['equinox', GC],
    rogue: ['rogue', NI], sentra: ['sentra', { ...NI, cap: 1 }], qx60: ['qx60', NI], outlander: ['outlander', { ...NI, code: 0 }], cx5: ['cx5', { cap: 1, low: 1, code: 0 }], outback: ['outback', { slow: sub, cap: 1, code: 0 }], forester: ['forester', { slow: sub, cap: 1 }], crosstrek: ['crosstrek', { slow: sub, cap: 1 }], glc: ['glc', { cap: 1, code: 0 }], countryman: ['f60om', { slow: easy, cap: 1, code: 0 }], x3: ['x3', { slow: easy, cap: 1, code: 0 }], x1: ['x1', { slow: easy, cap: 1, code: 0 }], x5: ['x5', { slow: easy, cap: 1, code: 0 }], bmw3: ['bmw3', { slow: easy, cap: 1, code: 0 }], tiguan: ['tiguan', { slow: easy, cap: 1 }], q5: ['q5', { slow: easy, blink: 'mil.gentle', cap: 1 }], cayenne: ['cayenne', { cap: 'maybe' }], defender: ['defender', { slow: easy, blink: 'mil.gentle', cap: 1 }], xc60: ['xc60', {}],
    camryh: ['camryh', TY], prius: ['prius', TY], accordh: ['accordh', { ...HM, low: 1 }], crvh: ['crvh', { ...HM, low: 1 }] };
  // On a hybrid the engine may start or stop by itself at any time, so "engine off" has to be "power off, READY out". Applied to the checks written for gasoline cars.
  const HEV = ['camryh', 'prius', 'accordh', 'crvh'], HEVWORDS = [
    [/先不要熄火，怠速一会儿/g, '先不要关闭电源，让它开着等一会儿'], [/熄火后/g, '关闭电源后'], [/(先|马上)?熄火，等发动机放凉/g, '关闭电源，确认 READY 灭了，等发动机放凉'], [/我已经熄火/g, '我已经关闭电源'], [/已停车熄火/g, '已停车并关闭电源'], [/先不要熄火/g, '先不要关闭电源'], [/熄火/g, '关闭电源'], [/发动机启动后，/g, 'READY 亮起后，'], [/启动发动机/g, '按启动键，等 READY 亮'], [/让发动机怠速一会儿/g, '让电源开着，等一会儿'],
    [/switch the engine off/gi, m => m[0] === 'S' ? 'Switch the power off' : 'switch the power off'], [/With the engine running/g, 'With READY on'], [/Start the engine/g, 'Press start until READY is on'], [/Let the engine idle for a while/g, 'Leave the power on for a while'], [/leave the engine off/g, 'leave the power off'], [/Switch off and let the engine cool/g, 'Switch the power off, check that READY is out and let the engine cool']];
  const hybrid = f => { const fix = t => HEVWORDS.reduce((a, [re, to]) => a.replace(re, to), t), walk = v => typeof v === 'string' ? (/[\u4e00-\u9fff ]/.test(v) ? fix(v) : v) : Array.isArray(v) ? v.map(walk) : v; for (const n of Object.values(f.nodes)) { n.zh = walk(n.zh); n.en = walk(n.en); n.to = walk(n.to); } return f; };
  const fit = (id, f) => HEV.includes(id) ? hybrid(f) : f;
  for (const [id, [manual, o]] of Object.entries(engine)) F.add({ [id + '/mil']: [manual, fit(id, mil(o))] });
  F.add({
    'modely/charging': ['modely', charging({ plug: 1, sleep: 1, later: ['在屏幕的充电页面关掉定时充电，或点“开始充电”。', '蓝灯一直亮，是在等你设好的时间。', 'On the charging screen, turn the schedule off or tap "Start Charging".', 'Solid blue means it is waiting for the time you set.'], swap: ['换一根充电线，或换一个充电桩再试。', 'Try another cable or another charger.'], soft: ['挂 P，在屏幕上关闭车辆电源，等 2 分钟再试。', '等的时候不要碰屏幕、踏板和车门。', 'In Park, power the car off from the screen, wait 2 minutes and try again.', 'While you wait, do not touch the screen, the pedals or the doors.', 'screen'] })],
    'r1s/charging': ['rivian', charging({ later: ['在屏幕上打开 Energy，把“Charge Schedule”关掉。', '蓝灯一直亮，是在等你设好的时间。', 'Open Energy on the screen and set "Charge Schedule" to Off.', 'Solid blue means it is waiting for the time you set.'], swap: ['换一个充电桩或另一个插座再试。', 'Try another charger or another outlet.'], soft: ['挂 P，同时按住方向盘最外侧的两个按键 15 秒，再试。', '屏幕会黑约 1 分钟。还是不行，就联系 Rivian。', 'In Park, hold the two outermost buttons on the steering wheel for 15 seconds, then try again.', 'The screens go dark for about a minute. If it still fails, contact Rivian.', 'wheels'] })]
  });
  F.add({
    'ioniq5/charging': ['ioniq5', charging({ light: { part: 'dash', pic: 'screen', why: ['charge.message', 'charge.later'], zh: ['再插上，看仪表。是不是提示在等定时充电？', '充电口的灯只显示电量，不显示故障。原因要看仪表。'], en: ['Plug it back in and read the dash. Does it say it is waiting for a charging schedule?', 'The lights at the port only show the charge level, not faults. The dash gives the reason.'], to: [['yes', '是', 'Yes', 'later'], ['no', '不是，或是别的提示', 'No, or another message', 'seat']] },
      later: ['按住充电口插头右边的按钮 2 秒以上，马上开始充。', '也可以在屏幕上依次选“EV”“AC Charging Settings”“Scheduled Charging”，关掉定时。', 'Hold the button to the right of the plug for over 2 seconds to charge right away.', 'You can also turn it off on the screen under "EV", "AC Charging Settings", "Scheduled Charging".'], swap: ['换一个充电桩或另一根充电线再试。', 'Try another charger or another charging cable.'] })],
    'bz4x/charging': ['bz4x', charging({ light: { pic: 'portoff', shots: { slow: 'portslow', fast: 'portfast', off: 'portoff', unsure: 'look' }, why: ['charge.light', 'charge.brief'], zh: ['再插上，马上看充电口旁的指示灯。它怎么亮？', '一直亮是正在充电。闪过一会儿会自己熄灭，所以要一插上就看。'], en: ['Plug it back in and look at the indicator by the port right away. What does it do?', 'Steady means it is charging. A flashing light goes out after a while, so look as soon as you plug in.'], to: [['slow', '正常速度闪', 'Flashes at a normal pace', 'later'], ['fast', '快速闪', 'Flashes rapidly', 'seat', ['插座、充电线或车有故障', 'a fault in the outlet, the cable or the car']], ['off', '不亮', 'No light', 'seat']] },
      later: ['在仪表的充电设置里，把“Charge Now”打开。', '指示灯正常速度闪，是在等你设好的时间。', 'In the charging settings on the dash, turn "Charge Now" on.', 'Flashing at a normal pace means it is waiting for the time you set.'], swap: ['换一个插座，或换一个充电桩再试。', 'Try another outlet or another charger.'] })],
    'mache/charging': ['mache', charging({ shut: 0, light: { pic: 'portblue', shots: { blue: 'portbluesteady', amber: 'portamber', blink: 'portamberblink', unsure: 'look' }, why: ['charge.light', 'charge.brief'], zh: ['拔下来再插上，马上看充电口的灯。它是什么样？', '蓝色闪动是正在充电。橙色大约 30 秒后会自己熄灭，所以要一插上就看。'], en: ['Unplug, plug back in and look at the light at the port right away. What does it show?', 'Pulsing blue means it is charging. Amber goes out after about 30 seconds, so look as soon as you plug in.'], to: [['blue', '蓝色，但不闪动', 'Blue, not pulsing', 'later'], ['amber', '橙色，一直亮', 'Solid amber', 'seat', ['车的充电系统报告了故障', 'a fault the car\'s charging system has reported']], ['blink', '橙色，在闪', 'Flashing amber', 'swap', ['充电桩、插座或线有问题', 'a fault in the charger, outlet or cable']]] },
      later: ['在屏幕的充电设置里，看有没有设充电时间，把它改掉。', '也可以在 Ford 手机 App 里选马上充电。', 'In the charging settings on the screen, see if preferred charge times are set and change them.', 'You can also choose to charge now in the Ford phone app.'], swap: ['换一个插座、充电线或充电桩再试。', 'Try another outlet, cable or charger.'] })],
    'prologue/charging': ['prologue', charging({ shut: 0, light: { pic: 'portblue', shots: { blue: 'portblueblink', red: 'portredblink', off: 'portoff', unsure: 'look' }, why: ['charge.light'], zh: ['拔下来再插上。充电口的灯是什么样？', '绿灯闪是正在充电，绿灯一直亮是充好了。'], en: ['Unplug and plug back in. What does the light at the port show?', 'Blinking green means it is charging. Solid green means it is done.'], to: [['blue', '蓝色，在闪', 'Pulsing blue', 'later'], ['red', '红色，在闪', 'Pulsing red', 'seat'], ['off', '不亮', 'No light', 'seat', ['插座没电，或插头没插好', 'an outlet with no power, or a loose plug']]] },
      later: ['拔下充电枪，5 秒内再插回去。', '听到一声短响，就会马上开始充。蓝灯闪，是在等你设好的时间。', 'Unplug the cable and plug it back in within 5 seconds.', 'One chirp means it starts charging right away. Pulsing blue means it was waiting for the time you set.'] })]
  });
  // Overheating: what each manual has the driver do first, and how much of the rest it leaves to the owner.
  const FEW_MIN = ['几分钟', 'for a few minutes'], SOME = ['一会儿', 'for a while'], TYH = { off: 1, acfan: 1 }, HNH = { fan: 1, idle: SOME }, KRH = { fan: 1, idle: SOME, half: 1 }, NIH = { fan: 1, heater: 1, idle: SOME }, FOH = { idle: ['几分钟', 'for several minutes'], load: 1 }, MOH = { heater: 1, idle: SOME, stay: 1, pro: 'all' };
  const GMH = (zh, en) => ({ fan: 1, heater: 1, idle: [zh, en], slow: 1, load: 1, mark: 1 }), G5 = GMH(' 5 分钟', 'for 5 minutes'), G3 = GMH(' 3 分钟', 'for 3 minutes');
  const hot = { camry: TYH, rav4: TYH, corolla: TYH, tacoma: TYH, rx350: TYH, crv: HNH, civic: HNH, hrv: HNH, accord: HNH, mdx: HNH, elantra: KRH, tucson: KRH, gv70: KRH, sportage: KRH, telluride: KRH, santafe: KRH, f150: FOH, explorer: FOH, maverick: FOH, nautilus: FOH, ram1500: MOH, grandcherokee: MOH, wrangler: { idle: SOME, stay: 1, pro: 'all' }, durango: MOH, pacifica: MOH, silverado: G5, sierra: G5, xt5: G3, encoregx: G3, trax: G3, equinox: G3,
    rogue: NIH, sentra: NIH, qx60: NIH, outlander: NIH, cx5: { fan: 1, idle: SOME }, outback: { fan: 1, idle: SOME }, forester: { fan: 1, idle: SOME }, crosstrek: { fan: 1, idle: SOME }, glc: { off: 1, front: 1, pro: 'level' }, countryman: { off: 1, neck: 1 }, x3: { off: 1, neck: 1 }, x1: { off: 1, neck: 1 }, x5: { off: 1, neck: 1 }, bmw3: { off: 1, neck: 1 }, tiguan: { off: 1 }, xc60: { idle: FEW_MIN }, q5: { idle: FEW_MIN, stay: 1 }, cayenne: { off: 1, front: 1 }, defender: { off: 1, pro: 'drive' },
    camryh: TYH, prius: TYH, accordh: HNH, crvh: HNH };
  for (const [id, o] of Object.entries(hot)) F.add({ [id + '/overheat']: [engine[id][0], fit(id, heat(o))] });
  F.add({
    'modely/range': ['modely', range({ habits: ['关窗，车速稳一点，空调调小，用座椅加热代替暖风。', '开得快、上坡、低温和多载东西，都更费电。', 'Close the windows, keep a steady moderate speed, ease the climate control and use the seat heater instead of cabin heat.', 'High speed, hills, cold and extra weight all use more power.'],
      compare: ['打开屏幕上的 Energy，看“Drive”页。', '它会列出哪些因素多用了电，例如车速、气温和空调。', 'Open the Energy app on the screen and look at the "Drive" tab.', 'It lists what used extra power, such as speed, temperature and climate control.'],
      parked: ['关掉“Sentry Mode”和“Cabin Overheat Protection”。', '停车时它们一直用电。屏幕的 Energy 里有“Park”页，能看到停车时用了多少。', 'Turn off "Sentry Mode" and "Cabin Overheat Protection".', 'Both use power while parked. The "Park" tab in the Energy app shows how much was used.'] })],
    'r1s/range': ['rivian', range({ habits: ['关窗，车速稳一点，空调调小，再选“Conserve”模式。', '开得快、上坡、低温和多载东西，都更费电。', 'Close the windows, keep a steady moderate speed, ease the climate control and choose "Conserve" mode.', 'High speed, hills, cold and extra weight all use more power.'],
      compare: ['打开屏幕上的 Energy，看续航是按什么估算的。', '按最近的开法估算时，之前开得费电，显示的续航就会变少。', 'Open Energy on the screen and see what the range estimate is based on.', 'When it is based on recent driving, a thirsty trip lowers the range it shows.'],
      parked: ['关掉不用的车内插座和“Gear Guard”录像，取消空调预约。', '停车时它们一直用电。', 'Turn off outlets you do not need and "Gear Guard" video, and cancel any climate schedule.', 'They use power while the car is parked.'] })]
  });
  const STORE = { ioniq5: ['久停时至少每 3 个月充一次，电量不要低于 10%。', 'When it is parked for long, charge it at least every 3 months and keep it above 10%.'], bz4x: ['长期不开，每个月充一次，但不要一直插着充电线。', 'When it is not used for long, charge it once a month, but do not leave the cable connected.'] };
  for (const id of ['ioniq5', 'bz4x', 'mache', 'prologue']) { const e = A.kbFor(id).find(x => x.id === 'range'); if (!e) continue; const use = i => [e.zh[2][i], e.en[2][i]], pair = (a, b, zh, en) => [a[0], zh, a[1], en];
    F.add({ [id + '/range']: [id, range({ night: STORE[id], warn: LINKS['range.fault'].at[id] ? 1 : 0, tire: LINKS['range.tire'].at[id] ? 1 : 0, habits: pair(use(2), 0, '开得快、上坡、低温和多载东西，都更费电。', 'High speed, hills, cold and extra weight all use more power.'), compare: pair(use(3), 0, '显示的续航是估算的，路况和天气一变就会变。', 'The range shown is an estimate and changes with the road and the weather.') })] }); }
  // AC not cold: every car, electric ones too. The manual name is the one the car's other checks use.
  const EVS = ['modely', 'r1s', 'ioniq5', 'bz4x', 'mache', 'prologue'], MAN = id => id === 'r1s' ? 'rivian' : (engine[id] || [id])[0], says = (link, id) => !!LINKS[link].at[MAN(id)];
  for (const id of [...Object.keys(engine), ...EVS]) F.add({ [id + '/acwarm']: [MAN(id), fit(id, acool({ ev: !engine[id], recirc: says('cool.fast', id), cold: says('cool.cold', id), gas: says('cool.amount', id) && 'cool.amount', quit: id === 'tiguan', mode: id === 'r1s' && 'cool.mode' }))] });
  // The key does nothing: every car. Starting without the fob is worded as in "will not start".
  const SHOP = ['corolla', 'rx350', 'tacoma', 'outback', 'forester', 'crosstrek', 'glc', 'camryh', 'prius', 'bz4x'], PRO = ['ram1500', 'tiguan'], STEPS = { cayenne: [3, 4, 5], crv: [3, 4, 5] };
  // These two open with a card or a phone and have a check of their own below.
  const CARD = ['modely', 'r1s'];
  for (const id of [...Object.keys(engine), ...EVS.filter(id => !CARD.includes(id))]) F.add({ [id + '/key']: [MAN(id), fob({ start: F.FLOWS[id + '/nostart'].nodes.key, pro: PRO.includes(id), shop: SHOP.includes(id), steps: STEPS[id] || [2, 3, 4], alarm: says('fob.alarm', id) })] });
  F.add({
    'modely/key': ['modely', evkey({ steps: [2, 3], card: ['把钥匙卡贴在驾驶侧前后门之间的立柱上，停一两秒。', '感应处大约在立柱从下往上三分之一的高度。', 'Hold the key card against the pillar between the driver\'s door and the rear door for a second or two.', 'The reader is about one third of the way up the pillar.'],
      phone: ['看手机还有没有电。打开蓝牙和 Tesla App，再试一次。', '很多手机电量低时会自动关掉蓝牙。让 App 留在后台，不要划掉。', 'Check that the phone has charge. Turn Bluetooth on, open the Tesla app and try again.', 'Many phones switch Bluetooth off when they run low. Leave the app running in the background.'] })],
    'r1s/key': ['rivian', evkey({ steps: [2, 3], card: ['把钥匙卡或手环贴在驾驶门把手上，等几秒。', '只有驾驶门能这样开。', 'Hold the key card or band against the driver\'s door handle for a few seconds.', 'It only works on the driver\'s door.'],
      phone: ['打开手机蓝牙，再用 Rivian App 点“Unlock”。', '手机要先和车配对过。', 'Turn Bluetooth on, then tap "Unlock" in the Rivian app.', 'The phone has to be paired with the car first.'] })]
  });
  // Brake noise, shaking, pulling and smeared glass: every car.
  for (const id of [...Object.keys(engine), ...EVS]) F.add({
    [id + '/brakenoise']: [MAN(id), fit(id, brakes({ life: says('brk.life', id) }))],
    [id + '/vibration']: [MAN(id), fit(id, shaking({ ev: !engine[id], mud: says('vib.mud', id), rust: says('vib.rust', id) }))],
    [id + '/pull']: [MAN(id), pulling({ dry: says('pull.wet', id) })],
    [id + '/glare']: [MAN(id), glare({ gentle: says('glare.gentle', id) })]
  });
  // Uses more fuel: every car with an engine.
  for (const id of Object.keys(engine)) F.add({ [id + '/thirsty']: [MAN(id), fit(id, thirst({ hev: HEV.includes(id) }))] });
  // Brake light and fluid under the car: every car. Oil light: every car with an engine.
  // Only these manuals have the owner start the engine again after topping up the oil. The others say to call the dealer first.
  const AGAIN = { crv: 10, civic: 10, hrv: 10, accord: 10, mdx: 10, accordh: 10, crvh: 10, silverado: 10, sierra: 10, xt5: 10, encoregx: 10, trax: 10, elantra: 1, tucson: 1, gv70: 1, sportage: 1, telluride: 1, santafe: 1, q5: 1 }, NODIP = ['glc', 'x3', 'countryman', 'xc60', 'cayenne'], OILSTEPS = { q5: { screen: 1, level: [1], add: [2] }, defender: { level: [1, 2], add: [3] } };
  for (const id of [...Object.keys(engine), ...EVS]) F.add({ [id + '/brakelight']: [MAN(id), brakelamp(says('stop.amber', id))], [id + '/leaks']: [MAN(id), fit(id, puddle({ ev: !engine[id], screen: id === 'q5' || NODIP.includes(id) }))] });
  for (const id of Object.keys(engine)) { const m = A.modelOf(id); F.add({ [id + '/oillight']: [MAN(id), fit(id, oillamp({ nodip: NODIP.includes(id), again: AGAIN[id], wait: A.say(m, 'wait'), oil: A.say(m, 'oilgrade'), ...OILSTEPS[id] }))] }); }
  if (typeof module !== 'undefined') { module.exports = F; require('./sorts.js'); }   // the browser loads sorts.js by itself
})(typeof self !== 'undefined' ? self : this);
