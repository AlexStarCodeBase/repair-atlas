// How an e-bike pushes and how it charges, and what changes when one thing goes wrong. The logic is in works.js, the drawing in works-view.js.
// What happens inside partly comes from a general source, and the page then says so.
(function (root) {
  const node = typeof module !== 'undefined', K = node ? require('./works.js') : root.AtlasWorks, A = node ? require('./ebike-models.js') : root.EbikeAtlas;
  if (!A || !A.BIKE) return;
  if (node) require('./ebike-flows.js');   // brings in the reasons the simulations rest on
  const fact = (part, zh, en, at) => ({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at: Object.fromEntries((at || '').split(' ').filter(Boolean).map(x => { const [k, p] = x.split(':'); return [k, p ? +p : 'web']; })), checked: '2026-12-25', general: 'ebparts' });
  const MANUAL = Object.fromEntries(A.MODELS.map(m => [m.id, A.BIKE.V[m.fam].own]));

  const FACTS = {
    'er.pack': fact('battery', ['电池供电', '屏幕、灯和电机都用这块电池的电。'], ['The battery supplies the power', 'The display, the lights and the motor all run on it.'], ''),
    'er.feel': fact('sensor', ['感应器知道你在踩', '踏板一转，曲柄旁边的感应器就告诉控制器。'], ['A sensor notices that you pedal', 'As soon as the pedals turn, the sensor beside the cranks tells the controller.'], ''),
    'er.press': fact('throttle', ['或者你按油门', '不用踩，也能让电机出力。'], ['Or you press the throttle', 'It asks the motor for power without any pedaling.'], ''),
    'er.brain': fact('controller', ['控制器决定给多少电', '它看你选的助力档，再把电送给电机。'], ['The controller decides how much', 'It goes by the assist level you chose and sends that much power to the motor.'], ''),
    'er.turn': fact('motor', ['电机转动后轮', '电机就在后轮中间，直接推着轮子走。'], ['The motor turns the rear wheel', 'It sits in the middle of the rear wheel and pushes it directly.'], ''),
    'er.cut': fact('levers', ['一捏刹车，电机就停', '刹把里有个感应器，会让控制器马上断电。'], ['Pull a brake and the motor stops', 'A sensor in the lever tells the controller to cut the power at once.'], ''),
    'ec.wall': fact('charger', ['插座供电', '充电器要直接插在墙上。'], ['The outlet supplies power', 'Plug the charger straight into the wall.'], 'ebxp4:57 eblv2:21 eblv3:19'),
    'ec.brick': fact('charger', ['充电器给出合适的电', '每个充电器只配一种电池。电压不对，电池可能起火。'], ['The charger turns it into the right kind', 'Each charger matches one kind of battery. The wrong voltage can set the battery on fire.'], ''),
    'ec.in': fact('port', ['电从充电口进去', '里面有水或脏东西，就不能插。'], ['It goes in through the port', 'Never plug in when there is water or dirt inside.'], ''),
    'ec.guard': fact('battery', ['电池里的保护板看着', '太热、电压不对，它就把电断开。绝对不要绕过它。'], ['A guard inside the battery watches', 'If it gets too hot or the voltage is wrong, it cuts the power. Never bypass it.'], ''),
    'ec.fill': fact('battery', ['电慢慢充进去', '充电器上是红灯。人要在旁边，不要睡着了还在充。'], ['The battery fills slowly', 'The light on the charger is red. Stay nearby and never charge while you sleep.'], 'ebrr1:24 ebrrp:25 ebrr2:22 ebrw5:21 ebxp4:55 ebxp3h:50 eblv2:22 eblv3:20 ebav2:20 ebav3:20 ebtips'),
    'ec.full': fact('charger', ['变绿就是满了', '拔掉充电器，不要一直插着。'], ['Green means full', 'Unplug the charger and do not leave it connected.'], 'ebrr1:24 ebrrp:25 ebrr2:22 ebrw5:21 ebxp4:55 ebxp3h:50 eblv2:22 eblv3:20 ebav2:20 ebav3:20 ebtips')
  };
  const MODES = {
    ride: { steps: [['er.pack'], ['er.feel'], ['er.press'], ['er.brain'], ['er.turn'], ['er.cut']], box: ['battery', 'sensor', 'throttle', 'controller', 'motor', 'levers'], lit: [['feed', 'show'], ['feed', 'step'], ['feed', 'press'], ['feed', 'step', 'drive'], ['feed', 'step', 'drive', 'push'], ['cut']], end: 'wheel',
      order: ['battery', 'display', 'sensor', 'throttle', 'levers', 'controller', 'motor', 'wheel'], always: ['battery', 'controller', 'motor', 'wheel', 'display'], flows: { feed: ['battery', 'controller'], show: ['battery', 'display'], step: ['sensor', 'controller'], press: ['throttle', 'controller'], cut: ['levers', 'controller'], drive: ['controller', 'motor'], push: ['motor', 'wheel'] } },
    charge: { steps: [['ec.wall'], ['ec.brick'], ['ec.in'], ['ec.guard'], ['ec.fill'], ['ec.full']], box: ['outlet', 'charger', 'port', 'guard', 'battery', 'light'], lit: [['in'], ['in', 'out'], ['in', 'out', 'pass'], ['in', 'out', 'pass', 'fill'], ['in', 'out', 'pass', 'fill'], ['tell']], end: 'battery',
      order: ['outlet', 'charger', 'light', 'port', 'guard', 'battery'], always: ['outlet', 'charger', 'port', 'battery'], flows: { in: ['outlet', 'charger'], out: ['charger', 'port'], pass: ['port', 'guard'], fill: ['guard', 'battery'], tell: ['charger', 'light'] } }
  };
  const f = (mode, see, entry) => (box, zh, en, then) => ({ mode, box, name: [zh, en], then: then || {}, signs: [], entry, see });
  const dark = f('ride', 'dark', 'ebdead'), weak = f('ride', 'nopush', 'ebnomotor'), short = f('ride', 'short', 'ebrange'), cuts = f('ride', 'cuts', 'ebcut'), stuck = f('charge', 'nocharge', 'ebcharge');
  const NO = ['没有电', 'No power'], STILL = ['不转', 'Stays still'], EMPTY = ['充不进', 'Not filling'];
  const FAULTS = {
    'eb.empty': dark('battery', '电池空了', 'Empty battery', { display: ['不亮', 'Dark'], controller: NO, wheel: STILL }), 'eb.displug': dark('display', '屏幕的插头松了', 'Loose display plug', { controller: ['没人叫醒', 'Not woken'], wheel: STILL }),
    'eb.pasplug': weak('sensor', '感应器的插头松了', 'Loose sensor plug', { controller: ['不知道你在踩', 'Unaware'], wheel: STILL }), 'eb.thrplug': weak('throttle', '油门的插头松了', 'Loose throttle plug', { controller: ['没收到', 'No signal'], wheel: STILL }),
    'eb.motorplug': weak('motor', '电机的插头没到底', 'Motor plug not fully in', { wheel: STILL }), 'eb.cutoff': weak('levers', '刹把没弹回来', 'Brake lever stuck', { controller: ['一直断开', 'Stays off'], wheel: STILL }),
    'eb.tire': short('wheel', '轮胎气不足', 'Soft tires', { battery: ['用得快', 'Drains fast'] }), 'eb.load': short('motor', '助力高，载得重', 'High assist, heavy load', { battery: ['用得快', 'Drains fast'] }),
    'eb.shake': cuts('battery', '电池没装紧', 'Battery not held tightly', { display: ['一闪就黑', 'Goes dark'], wheel: STILL }),
    'eb.outlet': stuck('outlet', '插座没电', 'Dead outlet', { light: ['不亮', 'Dark'], battery: EMPTY }), 'eb.port': stuck('port', '充电口脏了或湿了', 'Dirty or wet port', { battery: EMPTY }), 'eb.cold': stuck('guard', '电池太冷或太热', 'Battery too cold or too hot', { battery: EMPTY })
  };
  const T1 = 8, T2 = 92, C = [2, 130, 258, 386];
  const SCENES = {
    ride: { box: { battery: [C[0], T1], controller: [C[1], T1], motor: [C[2], T1], wheel: [C[3], T1], display: [C[0], T2], sensor: [C[1], T2], throttle: [C[2], T2], levers: [C[3], T2] },
      flow: { feed: ['power', 'M76 33H127'], drive: ['power', 'M204 33H255'], push: ['hot', 'M332 33H383'], show: ['power', 'M38 60V89'], step: ['signal', 'M166 90V63'], press: ['signal', 'M294 90V80H184V63'], cut: ['signal', 'M422 90V72H196V63'] } },
    charge: { box: { outlet: [C[0], T1], charger: [C[1], T1], port: [C[2], T1], guard: [C[3], T1], battery: [C[3], T2], light: [C[1], T2] },
      flow: { in: ['power', 'M76 33H127'], out: ['power', 'M204 33H255'], pass: ['power', 'M332 33H383'], fill: ['power', 'M422 60V89'], tell: ['signal', 'M166 60V89'] } }
  };
  const SHOW = { battery: 'battery', controller: 'controller', motor: 'motor', wheel: 'rear', display: 'display', sensor: 'sensor', throttle: 'throttle', levers: 'levers', outlet: 'charger', charger: 'charger', light: 'charger', port: 'port', guard: 'battery' };
  const T = {
    zh: { modes: { ride: '怎么推着你走', charge: '怎么充电' }, flows: { power: '电', hot: '推力', signal: '信号' }, box: { battery: '电池', controller: '控制器', motor: '电机', wheel: '后轮', display: '屏幕', sensor: '踏板感应', throttle: '油门', levers: '刹把', outlet: '插座', charger: '充电器', light: '指示灯', port: '充电口', guard: '保护板' },
      result: { dark: '按电源键没反应，屏幕是黑的。', nopush: '屏幕亮着，电机却不出力。', short: '能骑，但一次充电跑不远。', cuts: '骑着骑着突然没电，过一会儿又好了。', nocharge: '充电器插着，电量却不涨。' } },
    en: { modes: { ride: 'How it pushes you along', charge: 'How it charges' }, flows: { power: 'Power', hot: 'Push', signal: 'Signal' }, box: { battery: 'Battery', controller: 'Controller', motor: 'Motor', wheel: 'Rear wheel', display: 'Display', sensor: 'Pedal sensor', throttle: 'Throttle', levers: 'Brake levers', outlet: 'Outlet', charger: 'Charger', light: 'Light', port: 'Port', guard: 'Guard' },
      result: { dark: 'The power button does nothing and the display is dark.', nopush: 'The display is on, but the motor does not push.', short: 'It rides, but not far on one charge.', cuts: 'The power drops out while riding, then comes back.', nocharge: 'The charger is plugged in, but the battery does not fill.' } }
  };
  const api = K.make({ FACTS, MODES, FAULTS, MANUAL, SCENES, SHOW, T, general: true });
  if (node) module.exports = api; else root.EbikeWorks = api;
})(typeof self !== 'undefined' ? self : this);
