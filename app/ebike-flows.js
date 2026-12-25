// Guided checks for the e-bikes in ebike-models.js: the reason behind each step and the page it comes from.
// auto-flows.js turns the steps into questions; relations.js explains what a reason is. A reason whose page is about another bike, or about e-bikes
// in general, stands as general, and the page says so.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./ebike-models.js') : root.EbikeAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.BIKE) return;
  // at = 'key' or 'key:page', several with a space between. The last one also stands for bikes it was not written for.
  const D = '2026-12-25', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; };
  Object.assign(R.LINKS, {
    'eb.hurtpack': link('signals', 'battery', 'charger', '鼓、裂、漏、湿或有味的电池可能起火，不能再用。', 'A battery that is swollen, cracked, leaking, wet or smells can catch fire and must not be used.', 'ebxp4:55 ebtips'),
    'eb.rocker': link('operates', 'lock', 'battery', '电池自己有一个开关，关着的时候整辆车都没电。', 'The battery has a switch of its own. While it is off, the whole bike has no power.', 'ebxp4:47'),
    'eb.key': link('operates', 'lock', 'battery', '有的车要先打开电池的开关或钥匙，车才有电。', 'On some bikes the battery needs its switch or key turned on before anything works.', 'eblank'),
    'eb.terminal': link('causes', 'battery', 'display', '电池触点没对上，电就过不去。', 'If the battery contacts do not meet, no power gets through.', 'ebxp4:26 ebvelo'),
    'eb.empty': link('causes', 'battery', 'display', '电池空了，屏幕就不亮。', 'With an empty battery the display stays dark.', 'ebxp4:63 eblank'),
    'eb.displug': link('causes', 'cables', 'display', '屏幕或按键的插头松了，按了也没反应。', 'If the plug of the display or the button pad is loose, pressing does nothing.', 'ebxp4:63 eblank'),
    'eb.codefirst': link('signals', 'display', 'motor', '车自己查出毛病时，屏幕会显示代码。', 'When the bike finds a fault by itself, the display shows a code.', 'ebxp4:64 ebvelo'),
    'eb.pasoff': link('operates', 'buttons', 'motor', '助力关着，踩踏板和按油门都没有力。', 'With assist off, neither pedaling nor the throttle gives any push.', 'ebxp4:31'),
    'eb.cutoff': link('causes', 'levers', 'motor', '刹把没弹回来，会一直把电机断开。', 'A brake lever that has not sprung back can keep the motor switched off.', 'ebvelo'),
    'eb.split': link('signals', 'pedals', 'throttle', '分开试，就知道是踏板那边还是油门那边。', 'Trying them one at a time shows whether the pedal side or the throttle side has failed.', 'ebxp4:63'),
    'eb.pasplug': link('causes', 'sensor', 'motor', '踏板感应器的插头松了，车就不知道你在踩。', 'If the plug of the pedal sensor is loose, the bike does not know that you are pedaling.', 'ebxp4:64'),
    'eb.thrplug': link('causes', 'throttle', 'motor', '油门的插头松了，按了也没有力。', 'If the throttle plug is loose, pressing it does nothing.', 'ebxp4:64 ebe8'),
    'eb.motorplug': link('causes', 'motor', 'controller', '电机的插头没推到底，电机就不转。', 'If the motor plug is not pushed all the way in, the motor does not turn.', 'ebxp4:64 ebe7'),
    'eb.codes': link('signals', 'display', 'cables', '每个代码指着一个零件，先看它的插头。', 'Each code points to one part. Its plug is the first thing to check.', 'ebxp4:64'),
    'eb.hot': link('signals', 'motor', 'display', 'HOT 是太热了，放凉就好，不是着火。', 'HOT means too much heat. It clears once the bike has cooled, and is not a fire.', 'ebxp4:64'),
    'eb.low': link('causes', 'battery', 'motor', '电压太低，车会停掉助力保护电池。', 'When the voltage is too low, the bike stops the assist to protect the battery.', 'ebxp4:64 ebvelo'),
    'eb.light': link('signals', 'charger', 'battery', '红灯是在充，绿灯是充满了；不亮是没有通电。', 'Red means charging and green means full. No light means no power.', 'ebxp4:55 ebtips'),
    'eb.outlet': link('causes', 'charger', 'battery', '插座没电，或线没插紧，充电器的灯就不亮。', 'With a dead outlet or a loose cord, the light on the charger stays off.', 'ebxp4:61'),
    'eb.cold': link('causes', 'battery', 'charger', '电池太冷或太热，会自己拒绝充电。', 'A battery that is too cold or too hot refuses to charge.', 'ebxp4:58 ebvelo'),
    'eb.port': link('causes', 'port', 'battery', '充电口脏了、湿了或接触不好，电就进不去。', 'A dirty, wet or loose charging port keeps the power out.', 'ebxp4:59 ebtips'),
    'eb.badpack': link('signals', 'charger', 'battery', '一直是红灯，电池可能坏了，要找厂家。', 'If the light stays red, the battery may have failed and the maker has to look at it.', 'ebxp4:61'),
    'eb.fade': link('causes', 'battery', 'motor', '同样的路突然少跑一大截，可能是电池坏了一部分。', 'A sudden big drop on the same route can mean that part of the battery has failed.', 'ebvelo'),
    'eb.load': link('causes', 'motor', 'battery', '高档助力、上坡、载重和一直按油门，都费电。', 'High assist, hills, weight and holding the throttle all use more power.', 'ebxp4:41'),
    'eb.winter': link('causes', 'battery', 'motor', '天冷时电池放不出那么多电。', 'In the cold a battery gives less power.', 'ebvelo'),
    'eb.tire': link('causes', 'rear', 'battery', '气不足，轮胎贴地太多，电就用得快。', 'A soft tire rolls badly and uses up the battery faster.', 'ebxp4:70 ebvelo'),
    'eb.rub': link('causes', 'brakes', 'rear', '刹车一直蹭着，轮子一两圈就停。', 'With a rubbing brake, the wheel stops within a turn or two.', 'ebrub'),
    'eb.lever': link('signals', 'levers', 'brakes', '刹把碰到车把，刹车就不够力了，不能骑。', 'A lever that touches the handlebar means the brake is too weak to ride with.', 'ebxp4:32 ebvelo'),
    'eb.bed': link('operates', 'brakes', 'brakes', '新刹车要刹停几十次，才有足够的力。', 'New brakes reach full power only after a few dozen stops.', 'ebxp4:33 ebsqueal'),
    'eb.dirt': link('causes', 'brakes', 'brakes', '碟片上有油或灰，一刹车就叫。', 'Grease or dust on the disc makes the brake squeal.', 'ebsqueal ebvelo'),
    'eb.pad': link('causes', 'brakes', 'levers', '刹车片太薄，会没力、会响，还会刮坏碟片。', 'Pads that are too thin brake badly, make noise and damage the disc.', 'ebxp4:33 ebvelo'),
    'eb.adjust': link('operates', 'brakes', 'brakes', '蹭得太紧要重新对准，厂家建议交给车店。', 'A brake that rubs hard has to be lined up again. The maker recommends a bike shop.', 'ebrub'),
    'eb.shake': link('causes', 'battery', 'motor', '电池没装紧，颠一下就会断电。', 'If the battery is not held tightly, a bump can cut the power.', 'ebvelo')
  });

  const GOOD = { ebdead: ['能开机了', 'It turns on now'], ebnomotor: ['有力了', 'It pushes now'], ebcode: ['代码没了', 'The code is gone'], ebcharge: ['能充了', 'It charges now'], ebrange: ['又能跑远了', 'The range is back'], ebnoise: ['不响了', 'It is quiet now'], ebsoft: ['刹车有力了', 'The brakes feel firm now'], ebcut: ['不再断电了', 'It no longer cuts out'] };
  const BAD = { ebdead: ['还是不亮', 'Still dark'], ebnomotor: ['还是没力', 'Still no push'], ebcode: ['代码还在', 'The code is still there'], ebcharge: ['还是充不进', 'Still not charging'], ebrange: ['还是跑不远', 'Still short'], ebnoise: ['还在响', 'Still noisy'], ebsoft: ['还是软', 'Still soft'], ebcut: ['还会断', 'It still cuts out'] };
  const SEEN = { ebdead: ['display', '屏幕不亮', 'The display stays dark'], ebnomotor: ['motor', '电机在后轮中间', 'The motor sits in the rear wheel'], ebcode: ['display', '代码显示在这里', 'The code shows here'], ebcharge: ['charger', '看这里的灯', 'Look at the light here'], ebrange: ['battery', '电从这里来', 'The power comes from here'], ebnoise: ['brakes', '声音从这里来', 'The noise comes from here'], ebsoft: ['levers', '手感在这里', 'You feel it here'], ebcut: ['battery', '先看电池', 'Start with the battery'] };
  // What was behind the problem when a step solves it.
  const FOUND = {
    'eb.rocker': ['电池开关没打开', 'a battery switch that was off'], 'eb.key': ['电池没打开', 'a battery that was switched off'], 'eb.terminal': ['电池触点没接上', 'battery contacts that did not meet'], 'eb.empty': ['电池没电了', 'an empty battery'], 'eb.displug': ['屏幕或按键的插头松了', 'a loose plug of the display or buttons'], 'eb.pasoff': ['助力关着', 'assist that was switched off'], 'eb.cutoff': ['刹把没弹回来', 'a brake lever that had not sprung back'],
    'eb.pasplug': ['踏板感应器的插头松了', 'a loose plug of the pedal sensor'], 'eb.thrplug': ['油门的插头松了', 'a loose throttle plug'], 'eb.motorplug': ['电机的插头没到底', 'a motor plug that was not fully in'], 'eb.hot': ['太热了', 'too much heat'], 'eb.low': ['电量太低', 'a battery that was too low'], 'eb.outlet': ['插座没电，或线没插紧', 'a dead outlet or a loose cord'], 'eb.cold': ['电池太冷或太热', 'a battery that was too cold or too hot'], 'eb.port': ['一个充电口有问题', 'a fault in one charging port'],
    'eb.winter': ['天冷', 'cold weather'], 'eb.tire': ['轮胎气不足', 'soft tires'], 'eb.rub': ['刹车蹭着轮子', 'a brake that rubbed'], 'eb.load': ['助力太高，或载得重', 'a high assist level or a heavy load'], 'eb.bed': ['新刹车没磨合', 'new brakes that were not worn in'], 'eb.dirt': ['碟片脏了', 'a dirty disc'], 'eb.pad': ['刹车片太薄', 'brake pads that were too thin'], 'eb.shake': ['电池没装紧', 'a battery that was not held tightly']
  };
  const LEFT = { ebdead: ['电池、屏幕或控制器', 'the battery, the display or the controller'], ebnomotor: ['控制器或电机', 'the controller or the motor'], ebcode: ['代码指的那个零件', 'the part the code points to'], ebcharge: ['电池或充电器', 'the battery or the charger'], ebrange: ['老化的电池', 'a worn battery'], ebnoise: ['刹车没对准', 'a brake that is out of line'], ebsoft: ['油里有空气，或刹车线松了', 'air in the fluid, or a loose cable'], ebcut: ['里面的接线或控制器', 'the wiring inside or the controller'] };
  const FLOW = guided => F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT });
  F.add(FLOW(A.BIKE.GUIDED));
  // No model chosen: the same checks, resting on general reasons only. manual is empty, because no maker's page is this bike's own.
  for (const [key, [, f]] of Object.entries(FLOW(A.BIKE.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  // An answer names the pages its own steps rest on.
  const pages = f => F.sourcesOf(f);
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = pages(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = pages(F.COMMON[e.id]);
  // An answer counts as this bike's own only when one of those pages is about it.
  for (const m of A.MODELS) for (const e of m.kb) if (!e.src.some(k => A.BIKE.V[m.fam].own.includes(k))) e.own = 0;
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
