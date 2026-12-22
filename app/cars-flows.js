// Guided checks for cars, added to those in flows.js. There are two: "will not start" and "tire pressure light". A car is listed only when its own
// owner's manual covers the steps; the links with the pages are in relations.js. The order is the same for all of them, and only
// what the manual says differently is written per car. Nothing here touches brakes, steering, airbags, fuel lines or high voltage.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./flows.js') : root.AtlasFlows;
  const DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '启动了', 'It started'], STILL = ['no', '还是打不着', 'Still will not start'], BATT = ['12V 电瓶可能没电了', 'the 12 V battery may be flat'];

  // key = [中文, 中文, English, English]: how this car starts when it does not find the key.
  // turn = the manual tells an engine that turns over from one that does not. lights = it says what the lights do on a flat battery.
  // flood = [中文, 中文, English, English, link]: what to do when the engine turns but does not fire. hold = the 15 second start.
  // dial = it has a start switch to turn instead of a button; 'knob' = one that only turns clockwise and springs back. press = the button is held until the engine starts.
  // blade = some versions start with an ordinary key. prep / parkmore = extra words for the first try. fuel = the link behind "is there fuel".
  function nostart(o) {
    const n = {}, last = o.hold ? 'hold' : 'hand', fire = o.flood ? 'flood' : 'hand', add = (i, a) => a ? a[i] : '', B = o.dial ? ['启动旋钮', '拧', 'turn the start switch'] : ['启动键', '按', 'press the start button'], knob = o.dial === 'knob', pic = knob ? 'startknob' : o.dial ? 'startdial' : 'startpress';
    n.turns = { kind: 'ask', part: 'engine', pic: o.dial ? pic : 'ignition', why: [o.turn ? 'nostart.turn' : 'nostart.click'], zh: [`${B[1]}${B[0]}时，发动机转得动吗？`, '转得动，会听到启动机连续转的声音。凭记忆回答就行。'], en: [`When you ${B[2]}, does the engine turn over?`, 'If it does, you hear the starter spinning steadily. Answering from memory is fine.'],
      to: [['turns', '转得动，但着不了', 'It turns but does not start', 'fuel'], ['no', '不转、很慢，或咔哒响', 'No, slowly, or it only clicks', 'park'], [...DUNNO, 'park']] };
    n.park = { kind: 'do', part: 'dash', pic, why: [knob ? 'nostart.knob' : o.dial ? 'nostart.dial' : 'nostart.park'], zh: [`${add(0, o.prep)}挂 P，踩实刹车，再${knob ? '把启动旋钮顺时针拧一下，然后松手' : o.dial ? '把启动旋钮拧到 2，然后松手' : o.press ? '按住启动键，发动机一启动就松手' : '按一下启动键'}。`, add(0, o.parkmore) || '不要踩油门，也不要一直按着启动键。'], en: [`${add(1, o.prep)}Shift to P, press the brake pedal firmly, then ${knob ? 'turn the start knob clockwise and let go' : o.dial ? 'turn the start switch to 2 and let go' : o.press ? 'hold the start button and let go as soon as the engine starts' : 'press the start button once'}.`, add(1, o.parkmore) || 'Stay off the accelerator and do not hold the button down.'],
      to: [[...WORKS, 'solved'], ['turns', '转得动了，但着不了', 'It turns now but does not start', 'fuel'], [...STILL, 'look']] };
    n.look = { kind: 'ask', part: 'dash', pic: o.lights ? 'halves' : 'warnlamp', why: ['nostart.key', o.lights ? 'nostart.lights' : 'nostart.click'],
      zh: [`再${B[1]}一次${B[0]}，看到或听到哪一种？`, o.lights ? '先打开车内灯，启动时看它有没有变暗。' : '看仪表上的提示，也听听声音。'], en: [`${o.dial ? 'Turn the start switch' : 'Press the start button'} again. Which of these do you notice?`, o.lights ? 'Turn the cabin light on first and watch if it dims while you try to start.' : 'Read the message on the dash and listen as well.'],
      to: [['key', '提示找不到钥匙', 'A "key not found" message', 'key'], o.lights ? ['dim', '灯很暗、变暗或不亮', 'Lights dim or go out', 'jump', BATT] : ['click', '连续快速的咔哒声', 'Rapid clicking', 'jump', BATT], ['unsure', '都不是，或不确定', 'Neither, or not sure', 'key']] };
    n.key = { kind: 'do', part: 'key', pic: knob ? 'keyreader' : o.dial ? 'keycup' : o.slot ? 'keyslot' : 'fobstart', why: ['nostart.key'], zh: [o.key[0], o.key[1] + (o.blade ? '插钥匙启动的车，直接选“还是打不着”。' : '')], en: [o.key[2], o.key[3] + (o.blade ? ' If yours starts with an ordinary key, choose "Still will not start".' : '')],
      to: [[...WORKS, 'solved', ['钥匙电池可能快没电了', 'the key battery may be running low']], [...STILL, 'jump', null]] };
    n.jump = { kind: 'do', part: 'battery', pic: 'twocars', why: ['nostart.jump'], list: 'jump', zh: ['照下面的步骤给 12V 电瓶搭电，再启动。', '不要给结冰、开裂或漏液的电瓶搭电。没有线或没把握，请叫道路救援。'], en: ['Jump-start the 12 V battery with the steps below, then try again.', 'Do not jump a battery that is frozen, cracked or leaking. Call roadside help if you have no cables or are not sure.'],
      to: [[...WORKS, 'solved', BATT], [...STILL, last, null], ['cannot', '没有线，或没把握', 'No cables, or not sure', 'hand', BATT]] };
    if (o.hold) n.hold = { kind: 'do', part: 'dash', pic: 'starthold', why: ['nostart.hold'], zh: ['拉驻车制动，挂 P，把电源切到 ACC。然后踩实刹车，按住启动键 15 秒。', `不踩刹车按一下启动键，就能切换电源。这是应急办法，启动了也要请经销商检查。${o.blade ? '插钥匙启动的车不适用。' : ''}`], en: ['Set the parking brake, shift to P and switch to ACC. Then press the brake firmly and hold the start button for 15 seconds.', `Pressing the button with your foot off the brake switches the power mode. For emergencies only: have a dealer check the car even if it starts.${o.blade ? ' Not for cars with an ordinary key.' : ''}`],
      to: [[...WORKS, 'solved', ['启动系统可能有故障，需要经销商检查', 'a fault in the starting system, which a dealer should check']], [...STILL, 'hand', null]] };
    n.fuel = { kind: 'ask', part: 'fuel', pic: 'fuelgauge', why: ['nostart.fuel'], zh: ['看油表，油箱里还有油吗？', '指针在 E 附近，或低油量灯亮着，就选“不是”。'], en: ['Look at the fuel gauge. Is there fuel in the tank?', 'If it is near E, or the low fuel light is on, answer "No".'],
      to: [['yes', '是', 'Yes', fire], ['no', '不是', 'No', 'refuel', ['油箱里的油不够', 'not enough fuel in the tank']], [...DUNNO, 'refuel']] };
    n.refuel = { kind: 'do', part: 'fuel', pic: 'refuel', why: o.least ? ['nostart.least'] : ['nostart.fuel'], zh: [`${o.least ? `至少加 ${o.least[0]}汽油` : '加一些汽油'}，再启动一次。`, '车开不动，就叫道路救援送油。加油时远离明火，不要抽烟。'], en: [`Add ${o.least ? `at least ${o.least[1]} of ` : 'some '}gasoline, then try to start again.`, 'If you cannot drive to a station, ask roadside help to bring fuel. Keep flames and cigarettes away.'],
      to: [[...WORKS, 'solved'], [...STILL, fire, null]] };
    if (o.flood) n.flood = { kind: 'do', part: 'engine', pic: o.flood[5] || 'gaspedal', why: [o.flood[4]], zh: [o.flood[0], o.flood[1] + '闻到汽油味就停下，不要再试。'], en: [o.flood[2], o.flood[3] + ' If you smell gasoline, stop and do not try again.'],
      to: [[...WORKS, 'solved'], [...STILL, 'hand', null]] };
    return { start: 'turns', seen: ['engine', '打不着火的位置', 'Will not start here'], nodes: n };
  }

  // Electric cars: the screens stay dark, or the car will not leave Park. wake / soft / key = [中文, 中文, English, English, drawing]. touch = the screen can be
  // restarted on its own first. trunk = an open front trunk keeps it in Park. charge = the manual says to charge it when a jump start was not enough.
  function nodrive(o) {
    const n = {}, GO = ['yes', '能挂 D 了', 'It shifts to Drive'], NO = ['no', '还是不行', 'Still will not'], ON = ['yes', '屏幕亮了', 'The screen is on'], OFF = ['no', '还是黑的', 'Still dark'], LOW = ['12V 低压系统可能没电了', 'the 12 V system may be flat'];
    const step = (part, why, w, to) => ({ kind: 'do', part, pic: w[4], why: [why], zh: w.slice(0, 2), en: w.slice(2, 4), to });
    n.screen = { kind: 'ask', part: 'dash', pic: 'screen', why: ['evstart.wake'], zh: ['坐进车里，踩一下刹车。中间的屏幕亮了吗？', '进不了车，就选“没亮”。'], en: ['Sit in the car and press the brake. Is the center screen on?', 'If you cannot get in, answer "No".'], to: [['yes', '亮了', 'Yes', 'gear'], ['no', '没亮', 'No', 'wake'], [...DUNNO, 'wake']] };
    n.wake = step('key', 'evstart.wake', o.wake, [[...ON, 'gear'], [...OFF, o.touch ? 'touch' : 'jump', o.touch ? null : LOW]]);
    if (o.touch) n.touch = step('dash', 'evstart.screen', o.touch, [[...ON, 'gear', ['屏幕卡住了，重启后恢复', 'a frozen screen, fixed by the restart']], [...OFF, 'jump', LOW]]);
    n.jump = { kind: 'do', part: 'battery', pic: 'supply', why: ['evstart.low'], list: 'jump', zh: ['照下面的步骤给 12V 低压系统接上外接电源。', '没有电源或没把握，请叫道路救援。不要拿这台车给别的车搭电。'], en: ['Connect an outside 12 V supply with the steps below.', 'Call roadside help if you have no supply or are not sure. Never use this car to jump another one.'], to: [[...ON, 'gear', LOW], [...OFF, 'hand', LOW], ['cannot', '没有电源，或没把握', 'No supply, or not sure', 'hand', LOW]] };
    n.gear = { kind: 'do', part: 'charge', pic: 'gear', why: ['evstart.cable', 'evstart.gear'], zh: [`拔掉充电枪${o.trunk ? '，关严前备箱' : ''}。坐好，踩实刹车，再挂 D。`, '充电枪插着，或没踩刹车，都挂不了挡。'], en: [`Unplug the charging cable${o.trunk ? ' and shut the front trunk' : ''}. Sit down, press the brake firmly and shift to Drive.`, 'It will not shift with the cable in, or without the brake.'], to: [[...GO, 'solved'], [...NO, 'key']] };
    n.key = step('key', 'evstart.key', o.key, [[...GO, 'solved', ['车刚才没认出钥匙', 'the car had not recognized the key']], [...NO, 'soft']]);
    n.soft = step('dash', 'evstart.soft', o.soft, [[...GO, 'solved', ['软件卡住了，重启后恢复', 'a software hang, fixed by the restart']], [...NO, o.charge ? 'charge' : 'hand']]);
    if (o.charge) n.charge = step('charge', 'evstart.hv', o.charge, [[...GO, 'solved', ['高压电池的电太少', 'too little charge in the main battery']], [...NO, 'hand', null], ['cannot', '附近没有充电桩', 'No charger close by', 'hand', ['高压电池的电可能太少', 'too little charge in the main battery, perhaps']]]);
    return { start: 'screen', seen: ['dash', '没反应的位置', 'Not responding here'], nodes: n };
  }

  // Tire pressure light. Works for electric cars as well. drive = what clears the light once the tires are right. reset = [中文, 中文, English, English]: how to
  // store the new pressures. first = the manual wants them stored after every change, so that comes before the drive. again = the manual names leaks.
  // cold = it says cold weather lowers the pressure. spare = it says other wheels can upset the system. beep = the car signals when a tire is full.
  function tpms(o) {
    const n = {}, OUT = ['yes', '灯灭了', 'The light is off'], ON = ['no', '灯还亮着', 'The light is still on'], END = ['某个轮胎在漏气，或胎压监测系统有故障', 'a leaking tire, or a fault in the monitoring system'];
    const FAULT = ['胎压监测系统可能有故障', 'a fault in the tire pressure monitoring system'], next = o.first ? 'reset' : 'drive';
    n.light = { kind: 'ask', part: 'dash', pic: 'tirelamp', why: ['tpms.low', 'tpms.flash'], zh: ['启动后看胎压灯：一直亮着，还是先闪一分钟左右？', '一直亮：有轮胎缺气。先闪再常亮：监测系统有问题。'], en: ['Start the car and watch the tire light. Does it stay on, or flash for about a minute first?', 'Steady means a tire is low. Flashing first means the monitoring system has a problem.'],
      to: [['steady', '一直亮着', 'It stays on', 'look'], ['flash', '先闪，再常亮', 'It flashes, then stays on', o.spare === 0 ? 'hand' : 'wheels', FAULT], [...DUNNO, 'look']] };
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
    n.fill = { kind: 'do', part: 'tire', pic: 'inflate', why: ['tpms.label'], zh: ['把四个轮胎都充到门框标签的数字，拧回气门帽。', o.beep ? '用胎压计核对。有充气提示的车，充够时喇叭会响一声。' : '充多了，就按一下气门中间的小针放掉一点，再量一次。'], en: ['Fill all four tires to the number on the door label and put the valve caps back.', o.beep ? 'Check with a gauge. On cars with a fill alert, the horn sounds once when a tire is full.' : 'If a tire is too full, press the small pin in the middle of the valve to let air out, then measure again.'],
      to: [...(o.first ? [['done', '都充好了', 'All filled', 'reset']] : [[...OUT, 'solved', ['轮胎气不够', 'low tire pressure']], ['no', '充好了，灯还亮', 'Filled, light still on', 'drive']]), ['cannot', '充不进，或很快又瘪', 'Will not hold air', 'flat', ['轮胎扎了或破了', 'a punctured or damaged tire']]] };
    if (!o.first) n.drive = { kind: 'do', part: 'dash', pic: o.restart ? 'startpress' : 'drive', why: ['tpms.drive'], zh: [o.drive[0], '车发飘、跑偏或抖动，就马上找安全的地方停下。'], en: [o.drive[1], 'If the car wanders, pulls or shakes, stop somewhere safe at once.'],
      to: [[...OUT, 'solved', ['轮胎气不够', 'low tire pressure']], [...ON, o.reset ? 'reset' : 'hand', o.reset ? null : END]] };
    if (o.reset) n.reset = { kind: 'do', part: 'dash', pic: 'tpmsset', why: ['tpms.reset'], zh: o.reset.slice(0, 2), en: o.reset.slice(2),
      to: [[...OUT, 'solved', ['轮胎气不够，或胎压没有重新存入', 'low tire pressure, or pressures that were not stored again']], [...ON, 'hand', END]] };
    return { start: 'light', seen: ['dash', '灯在这里', 'Light is here'], nodes: n };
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
    'accord/nostart': ['accord', car(HONDA, { hold: 1 })],
    'mdx/nostart': ['mdx', car(HONDA, { hold: 1, key: honda('A') })],
    'elantra/nostart': ['elantra', car(KOREA, { blade: 1 })],
    'tucson/nostart': ['tucson', car(KOREA)],
    'gv70/nostart': ['gv70', car(KOREA)],
    'sportage/nostart': ['sportage', car(KOREA, { turn: 1 })],
    'f150/nostart': ['f150om', car({ blade: 1, slot: 1, least: ['5 升', '1.3 gal (5 L)'], parkmore: LOCK, flood: ford, key: slot('备用槽，按键朝车尾', 'the backup slot with its buttons toward the rear', '有中控台：槽在杯架的垫子下面。没有中控台：掀开中间的储物格盖。', 'With a center console, the slot is under the cup holder mat. Without one, lift the lid of the middle storage box.') })],
    'explorer/nostart': ['explorer', car({ slot: 1, least: ['3.8 升', '3.8 L (1 gal)'], parkmore: LOCK, flood: ford, key: slot('中控台储物格里的备用槽，按键朝车尾', 'the backup slot under the center console lid, with its buttons toward the rear') })],
    'nautilus/nostart': ['nautilus', car({ slot: 1, least: ['3.8 升', '1 gal (3.8 L)'], parkmore: LOCK, flood: ford, key: slot('中控台储物格里的备用槽，按键朝车尾', 'the backup slot under the center console lid, with its buttons toward the rear') })],
    'ram1500/nostart': ['ramom', car(MOPAR)],
    'grandcherokee/nostart': ['jeepl', car(MOPAR)],
    'durango/nostart': ['durango', car(MOPAR)],
    'pacifica/nostart': ['pacifica', car(MOPAR)],
    'silverado/nostart': ['silvom', car({ slot: 1, flood: gm(1), key: slot('中控台上的钥匙槽', 'the key pocket in the center console', '前排是整排座椅的车，槽在中间储物格的下层。', 'With a front bench seat, the pocket is in the lower part of the middle storage box.') })],
    'sierra/nostart': ['sierraom', car({ slot: 1, flood: gm(1), key: slot('中控台上的钥匙槽', 'the key pocket in the center console', '前排是整排座椅的车，槽在中间储物格的下层。', 'With a front bench seat, the pocket is in the lower part of the middle storage box.') })],
    'xt5/nostart': ['xt5om', car({ slot: 1, flood: gm(1), key: slot('中控台储物格里的钥匙槽', 'the key pocket inside the center console box', '先掀起里面的托盘，才看得到槽。钥匙很久没动过，先晃一下再试。', 'Lift the tray inside to find it. If the key has not moved for a while, move it a little first and try again.') })],
    'encoregx/nostart': ['encom', car({ slot: 1, flood: gm(0), key: slot('中控台上的钥匙槽，按键朝车头', 'the key pocket in the center console, buttons toward the front') })],
    'rogue/nostart': ['rogue', car(NISSAN)],
    'sentra/nostart': ['sentra', car(NISSAN, { parkmore: STICK })],
    'qx60/nostart': ['qx60', car(NISSAN)],
    'outlander/nostart': ['outlander', car(NISSAN)],
    'cx5/nostart': ['cx5', car({ key: ['一直踩住刹车。启动键绿灯闪烁时，把钥匙车标的中心对准启动键。', '绿灯不闪、一直亮着时，再按启动键。钥匙上不要挂别的金属。', 'Keep the brake down. While the green light on the start button flashes, hold the center of the badge on the key against the button.', 'Press the button once the green light stays on. Keep other keys and metal away from it.'], flood: ['等 10 秒。拉驻车制动，挂 P，把油门踩到底，踩住刹车，按启动键。', '一启动马上松开油门，转速会突然升高。没启动就松开油门，再启动一次。', 'Wait 10 seconds. With the parking brake on and the car in P, press the accelerator to the floor, hold the brake and press the start button.', 'Let go of the accelerator the moment it starts, because the engine will rev up. If it does not start, try again with your foot off the accelerator.', 'nostart.flood'] })],
    'outback/nostart': ['outback', car({ key: ['拉驻车制动，挂 P，踩住刹车，用钥匙碰启动键，钥匙按键朝向自己。', '听到提示音后，踩着刹车按启动键。', 'Set the parking brake, shift to P, hold the brake and touch the start button with the key, key buttons facing you.', 'After the chime, keep the brake down and press the button.'], flood: ['松开刹车按一下启动键，关掉电源，等 10 秒。再用力踩住刹车启动一次。', '每次按启动键不要超过 10 秒。', 'Press the button with your foot off the brake to switch the power off and wait 10 seconds. Then press the brake hard and start again.', 'Never hold the button for more than 10 seconds.', 'nostart.wait', 'startpress'] })],
    'q5/nostart': ['q5', car({ slot: 1, key: ['用钥匙背面贴住中控台上的钥匙感应处。踩住刹车，按启动键。', '手册的图标出了位置。能启动后，尽快换钥匙电池。', 'Hold the back of the key against the key spot on the center console. Press the brake and press the start button.', 'The manual has a picture of the spot. Once it runs, change the key battery soon.'], least: ['15 升（4 加仑）', '4 gallons (15 L)'], flood: hondaF })],
    'cayenne/nostart': ['cayenne', car({ dial: 1, slot: 1, parkmore: ['不要踩油门。旋钮拧到 2 就会自动启动，不用一直拧着。', 'Stay off the accelerator. At 2 the car starts by itself, so there is no need to hold it.'], key: ['把钥匙竖着放进左前杯架，贴着杯壁，背面朝车尾。启动旋钮拧到 2，回到 0，再拧到 2。', '拧的时候踩住刹车。能启动后，尽快换钥匙电池。', 'Stand the key in the left front cup holder, against the wall, its back facing the rear of the car. Turn the start switch to 2, back to 0, then to 2 again.', 'Keep the brake pressed while you turn. Once it runs, change the key battery soon.'],
      flood: ['等约 10 秒，把启动旋钮拧回 0。踩实刹车，再拧到 2 启动一次。', '不要踩油门。', 'Wait about 10 seconds and turn the start switch back to 0. Press the brake firmly and turn it to 2 once more.', 'Stay off the accelerator.', 'nostart.wait', 'startdial'] })],
    'glc/nostart': ['glc', car({ slot: 1, prep: ['先关掉空调、音响等用电的东西。', 'Switch off the climate control, radio and other things that use power. '], key: slot('中控台前部的钥匙标记处', 'the spot with the key symbol, low at the front of the console', '先从钥匙圈上取下来。以后每次启动和行驶，钥匙都要放在那里，直到修好。', 'Take it off the key ring first. Until it is fixed, leave the key there for every start and the whole trip.') })],
    'x3/nostart': ['x3', car({ parkmore: ['不要踩油门，也不要短时间反复启动，启动机会过热。', 'Stay off the accelerator. Do not start it over and over, because the starter overheats.'], key: ['把钥匙背面贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Hold the back of the key against the mark on the steering column and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })],
    'tiguan/nostart': ['tiguan', car({ press: 1, blade: 1, parkmore: ['不要踩油门。插钥匙启动的车，照平时拧钥匙。', 'Stay off the accelerator. If yours has an ordinary key, turn it as usual.'], key: ['踩住刹车，把钥匙贴在转向柱右侧的饰板上，再按启动键。', SOON[0], 'Hold the brake, hold the key against the right side of the steering column cover and press the start button.', SOON[1]], flood: ['停下，等约 1 分钟。再挂 P，踩实刹车，按住启动键启动一次。', '一启动就松手。不要推车或拖车启动。', 'Stop and wait about a minute. Then shift to P, press the brake firmly and hold the start button once more.', 'Let go as soon as it starts. Do not push or tow the car to start it.', 'nostart.wait', 'startpress'] })],
    'xc60/nostart': ['xc60', car({ dial: 'knob', parkmore: ['不要踩油门。拧一下就会自动启动，不用一直拧着。', 'Stay off the accelerator. One turn is enough, so there is no need to hold it.'], key: ['把钥匙放进中控台杯架里的读取处。踩住刹车，拧一下启动旋钮。', '杯架里不要放别的钥匙、金属或电子产品。' + SOON[0], 'Put the key on the reader in the cup holder of the center console. Hold the brake and turn the start knob.', 'Keep other keys, metal and electronics out of the cup holder. ' + SOON[1]], flood: ['连试 3 次都没启动，就等 3 分钟。再踩实刹车，拧一下启动旋钮。', '不要踩油门。', 'After 3 failed tries, wait 3 minutes. Then press the brake firmly and turn the start knob once more.', 'Stay off the accelerator.', 'nostart.wait', 'startknob'] })],
    'defender/nostart': ['defender', car({ parkmore: ['不要踩油门。启动不了就停下，一直试会把电瓶耗光。', 'Stay off the accelerator. If it does not start, stop: trying over and over drains the battery.'], key: ['踩住刹车，把钥匙平贴在转向柱侧面的标记处，再按一下启动键。', '钥匙不要和手机、金属放在一起。' + SOON[0], 'Hold the brake, hold the key flat against the mark on the side of the steering column and press the start button.', 'Keep the key away from phones and metal. ' + SOON[1]] })],
    'modely/nostart': ['modely', nodrive({ trunk: 1,
      wake: ['带着手机钥匙或钥匙卡，打开车门，再踩一下刹车。', '开门或踩刹车会把车叫醒，等几秒看屏幕。', 'With your phone key or key card, open a door and press the brake.', 'Either one wakes the car. Give the screen a few seconds.', 'card'],
      touch: ['同时按住方向盘上的两个滚轮，直到屏幕变黑再松手。', '松手后等约 30 秒，屏幕会重新亮起。', 'Hold both scroll wheels on the steering wheel until the screen goes black, then let go.', 'The screen comes back about 30 seconds later.', 'wheels'],
      key: ['把钥匙卡放在中控台的读卡处，再踩住刹车挂 D。', '读卡处在手机无线充电板上，早些年的车在杯架后面。读到后 2 分钟内开走。', 'Put the key card on the reader in the center console, then hold the brake and shift to Drive.', 'The reader is on the wireless phone charger, or behind the cup holders on earlier cars. Drive off within 2 minutes.', 'card'],
      soft: ['挂 P，在屏幕上点“控制 > 安全 > 关闭电源”。', '至少 2 分钟不碰屏幕、踏板和车门，再踩刹车叫醒它，挂 D。', 'In Park, tap Controls > Safety > Power Off on the screen.', 'Leave the screen, pedals and doors alone for at least 2 minutes, then press the brake to wake it and shift to Drive.', 'screen'] })],
    'r1s/nostart': ['rivian', nodrive({
      wake: ['把钥匙卡贴在驾驶座的车门把手上，最多等 8 秒。', '也可以按遥控钥匙的解锁键。车醒了会解锁，屏幕会亮。', 'Hold the key card against the driver\'s door handle for up to 8 seconds.', 'The unlock button on the key fob works too. The car unlocks and its screens come on.', 'card'],
      key: ['把钥匙卡贴在驾驶座车门内侧的饰板上，等几秒听提示音。', '感应处没有标记。响了以后踩住刹车挂 D。用遥控钥匙的，把钥匙带进车里。', 'Hold the key card against the inside trim of the driver\'s door for a few seconds until it chimes.', 'The spot is not marked. After the chime, hold the brake and shift to Drive. If you use a key fob, have it inside the car.', 'card'],
      soft: ['挂 P，同时按住方向盘最外侧的两个按键 15 秒。', '屏幕会黑约 1 分钟。亮起后踩住刹车，再挂 D。', 'In Park, hold the two outermost buttons on the steering wheel for 15 seconds.', 'The screens go dark for about a minute. When they return, hold the brake and shift to Drive.', 'wheels'],
      charge: ['插上附近的充电桩，充到 25%。拔掉后再踩住刹车挂 D。', '车开不动，附近又没有充电桩，就联系 Rivian 拖车。', 'Plug in at a charger close by and charge to 25%. Unplug, hold the brake and shift to Drive.', 'If the car cannot move and no charger is near, ask Rivian to transport it.', 'charge'] })],
    'countryman/nostart': ['mini', car({ parkmore: STICK, key: ['把钥匙贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Find the key mark on the steering column, hold the key against it and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })]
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
    'crv/tpms': ['crv', tire(hcal('车辆设置“Vehicle Settings”', 'the "Vehicle Settings" menu'))],
    'civic/tpms': ['civic', tire(hcal('车辆设置“Vehicle Settings”', 'the "Vehicle Settings" menu'))],
    'accord/tpms': ['accord', tire(hcal('仪表的“Vehicle settings”', 'the "Vehicle settings" menu on the dash', '30–60 mph (48–97 km/h)', '48–97 km/h'))],
    'mdx/tpms': ['mdx', tire(at('开几公里', 'Drive a few miles'))],
    'elantra/tpms': ['elantra', tire(FEW)],
    'tucson/tpms': ['tucson', tire(FEW)],
    'gv70/tpms': ['gv70', tire(FEW)],
    'sportage/tpms': ['sportage', tire(FEW)],
    'f150/tpms': ['f150om', tire(FORD)],
    'explorer/tpms': ['explorer', tire(FORD)],
    'nautilus/tpms': ['nautilus', tire(FORD, stored('打开电源，在屏幕的车辆设置里选胎压，按住重置键。', 'Switch the ignition on, open tire pressure in the vehicle settings on the screen, and hold the reset button.', '有的车没有这一项，就选“灯还亮着”。四个轮胎的胎压都对了才能做。', 'If your car does not have it, choose "The light is still on". Only do this once all four tires are right.'))],
    'ram1500/tpms': ['ramom', tire(MOP)],
    'grandcherokee/tpms': ['jeepl', tire(MOP)],
    'durango/tpms': ['durango', tire(MOP)],
    'pacifica/tpms': ['pacifica', tire(MOP)],
    'silverado/tpms': ['silvom', tire(ONCE, { beep: 1, again: 0 })],
    'sierra/tpms': ['sierraom', tire(ONCE, { beep: 1, again: 0 })],
    'xt5/tpms': ['xt5om', tire(ONCE, { beep: 1, again: 0 })],
    'encoregx/tpms': ['encom', tire(ONCE, { beep: 1, again: 0 })],
    'rogue/tpms': ['rogue', tire(NIS, { beep: 1 })],
    'sentra/tpms': ['sentra', tire(NIS, { beep: 1 })],
    'qx60/tpms': ['qx60', tire(NIS)],
    'outlander/tpms': ['outlander', tire(NIS, { beep: 1, cold: 0 })],
    'cx5/tpms': ['cx5', tire(at('以 25 km/h 以上的速度开 10 分钟', 'Drive faster than 16 mph (25 km/h) for 10 minutes'))],
    'outback/tpms': ['outback', tire(at('以 40 km/h 以上的速度开几分钟', 'Drive faster than 25 mph (40 km/h) for a few minutes'))],
    'glc/tpms': ['glc', tire(FEW, { cold: 0 }, stored('车辆通电，在仪表的“Service”里选“Tire Pressure”，出现“Use current pressures as new reference values?”时选“Yes”。', 'With the car switched on, open "Service" on the dash and choose "Tire Pressure". When it asks "Use current pressures as new reference values?", choose "Yes".'))],
    'countryman/tpms': ['mini', tire(mini(stored('启动，先不要开走。在中间的屏幕上依次选“My MINI”“Vehicle status”“Tire Pressure Monitor”“Perform reset”，然后开几分钟。', 'Start the engine but stay parked. On the center screen choose "My MINI", "Vehicle status", "Tire Pressure Monitor", "Perform reset", then drive for a few minutes.', '有的车这一项叫“Flat Tire Monitor”。四个轮胎的胎压都对了才能做。', 'On some cars it is called "Flat Tire Monitor". Only do this once all four tires are right.')))],
    'x3/tpms': ['x3', tire(mini({ spare: 0 }), stored('启动，先不要开走。在中间屏幕的轮胎页面选“Perform reset”，然后开车，车会自己完成。', 'Start the engine but stay parked. On the tire page of the center screen choose "Perform reset", then drive and the car finishes by itself.'))],
    'tiguan/tpms': ['tiguan', tire(mini(stored('先熄火，再打开电源。在屏幕的“Vehicle”菜单里选“Tires”，按“SET”，再按“Confirm”。', 'Switch the ignition off and on again. In the "Vehicle" menu on the screen choose "Tires", tap "SET", then "Confirm".', '之后用不同的速度至少开 20 分钟。四个轮胎的胎压都对了才能做。', 'Then drive at least 20 minutes at different speeds. Only do this once all four tires are right.')))],
    'q5/tpms': ['q5', tire(mini({ spare: 0 }), stored('停稳，打开电源。在屏幕上依次选“VEHICLE”“Settings & Service”“Tire pressure monitoring”“Store tire pressure”，再选“Yes, store now”。', 'Stop and switch the ignition on. On the screen choose "VEHICLE", "Settings & Service", "Tire pressure monitoring", "Store tire pressure", then "Yes, store now".', '四个轮胎的胎压都对了才能做。装着防滑链时不要存。', 'Only do this once all four tires are right, and not with snow chains on.'))],
    'cayenne/tpms': ['cayenne', tire(ONCE, { cold: 0 })],
    'defender/tpms': ['defender', tire(at('以 25 km/h 以上的速度开 5–10 分钟', 'Drive faster than 16 mph (25 km/h) for 5–10 minutes'))],
    'xc60/tpms': ['xc60', tire({ first: 1, cold: 0 }, stored('在室外启动，停稳。在屏幕上打开“Car Status”，选“TPMS”“Store Pressure”，再按“OK”，然后以 35 km/h 以上的速度开。', 'Start the engine outdoors and stay parked. On the screen open "Car Status", choose "TPMS", "Store Pressure" and "OK", then drive faster than 22 mph (35 km/h).', '存好以前不要熄火。四个轮胎的胎压都对了才能做。', 'Do not switch off before it is stored. Only do this once all four tires are right.'))],
    'modely/tpms': ['modely', tire(at('以 25 km/h 以上的速度开一小段路', 'Drive a short way faster than 15 mph (25 km/h)'), { spare: 0 })],
    'r1s/tpms': ['rivian', tire(at('开 10 分钟左右', 'Drive for about 10 minutes'), { again: 0, cold: 0 })]
  });
  if (typeof module !== 'undefined') module.exports = F;
})(typeof self !== 'undefined' ? self : this);
