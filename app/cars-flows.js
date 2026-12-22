// Guided checks for cars, added to those in flows.js. "Will not start" is the only one so far. A car is listed only when its own
// owner's manual covers the steps; the links with the pages are in relations.js. The order is the same for all of them, and only
// what the manual says differently is written per car. Nothing here touches brakes, steering, airbags, fuel lines or high voltage.
(function (root) {
  const F = typeof module !== 'undefined' ? require('./flows.js') : root.AtlasFlows;
  const DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '启动了', 'It started'], STILL = ['no', '还是打不着', 'Still will not start'], BATT = ['12V 电瓶可能没电了', 'the 12 V battery may be flat'];

  // key = [中文, 中文, English, English]: how this car starts when it does not find the key.
  // turn = the manual tells an engine that turns over from one that does not. lights = it says what the lights do on a flat battery.
  // flood = [中文, 中文, English, English, link]: what to do when the engine turns but does not fire. hold = the 15 second start.
  // blade = some versions start with an ordinary key. prep / parkmore = extra words for the first try. fuel = the link behind "is there fuel".
  function nostart(o) {
    const n = {}, last = o.hold ? 'hold' : 'hand', fire = o.flood ? 'flood' : 'hand', add = (i, a) => a ? a[i] : '';
    n.turns = { kind: 'ask', part: 'engine', pic: 'ignition', why: [o.turn ? 'nostart.turn' : 'nostart.click'], zh: ['按启动键时，发动机转得动吗？', '转得动，会听到启动机连续转的声音。凭记忆回答就行。'], en: ['When you press the start button, does the engine turn over?', 'If it does, you hear the starter spinning steadily. Answering from memory is fine.'],
      to: [['turns', '转得动，但着不了', 'It turns but does not start', 'fuel'], ['no', '不转、很慢，或咔哒响', 'No, slowly, or it only clicks', 'park'], [...DUNNO, 'park']] };
    n.park = { kind: 'do', part: 'dash', pic: 'startpress', why: ['nostart.park'], zh: [`${add(0, o.prep)}挂 P，踩实刹车，再按一下启动键。`, add(0, o.parkmore) || '不要踩油门，也不要一直按着启动键。'], en: [`${add(1, o.prep)}Shift to P, press the brake pedal firmly, then press the start button once.`, add(1, o.parkmore) || 'Stay off the accelerator and do not hold the button down.'],
      to: [[...WORKS, 'solved'], ['turns', '转得动了，但着不了', 'It turns now but does not start', 'fuel'], [...STILL, 'look']] };
    n.look = { kind: 'ask', part: 'dash', pic: o.lights ? 'halves' : 'warnlamp', why: ['nostart.key', o.lights ? 'nostart.lights' : 'nostart.click'],
      zh: ['再按一次启动键，看到或听到哪一种？', o.lights ? '先打开车内灯，启动时看它有没有变暗。' : '看仪表上的提示，也听听声音。'], en: ['Press the start button again. Which of these do you notice?', o.lights ? 'Turn the cabin light on first and watch if it dims while you try to start.' : 'Read the message on the dash and listen as well.'],
      to: [['key', '提示找不到钥匙', 'A "key not found" message', 'key'], o.lights ? ['dim', '灯很暗、变暗或不亮', 'Lights dim or go out', 'jump', BATT] : ['click', '连续快速的咔哒声', 'Rapid clicking', 'jump', BATT], ['unsure', '都不是，或不确定', 'Neither, or not sure', 'key']] };
    n.key = { kind: 'do', part: 'key', pic: o.slot ? 'keyslot' : 'fobstart', why: ['nostart.key'], zh: [o.key[0], o.key[1] + (o.blade ? '插钥匙启动的车，直接选“还是打不着”。' : '')], en: [o.key[2], o.key[3] + (o.blade ? ' If yours starts with an ordinary key, choose "Still will not start".' : '')],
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
    'glc/nostart': ['glc', car({ slot: 1, prep: ['先关掉空调、音响等用电的东西。', 'Switch off the climate control, radio and other things that use power. '], key: slot('中控台前部的钥匙标记处', 'the spot with the key symbol, low at the front of the console', '先从钥匙圈上取下来。以后每次启动和行驶，钥匙都要放在那里，直到修好。', 'Take it off the key ring first. Until it is fixed, leave the key there for every start and the whole trip.') })],
    'countryman/nostart': ['mini', car({ parkmore: STICK, key: ['把钥匙贴在转向柱上的标记处，看仪表提示。', '认到钥匙后，10 秒内踩住刹车启动。没认到就稍微挪一下再试。', 'Find the key mark on the steering column, hold the key against it and watch the dash.', 'Once the key is recognized, hold the brake and start within 10 seconds. If not, move the key slightly and try again.'] })]
  });
  if (typeof module !== 'undefined') module.exports = F;
})(typeof self !== 'undefined' ? self : this);
