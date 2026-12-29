// Guided checks for the e-bikes in ebike-models.js: the reason behind each step and the page it comes from.
// auto-flows.js turns the steps into questions; relations.js explains what a reason is. A reason whose page is about another bike, or about e-bikes
// in general, stands as general, and the page says so.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./ebike-models.js') : root.EbikeAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.BIKE) return;
  // at = 'key' or 'key:page', several with a space between. The last one also stands for bikes it was not written for.
  const D = '2026-12-25', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; };
  Object.assign(R.LINKS, {
    'eb.hurtpack': link('signals', 'battery', 'charger', '鼓、裂、漏、湿或有味的电池可能起火，不能再用。', 'A battery that is swollen, cracked, leaking, wet or smells can catch fire and must not be used.', 'ebrr1:24 ebrrp:25 ebrr2:21 ebrw5:20 ebxp4:55 ebxp3h:53 eblv2:23 eblv3:21 ebav2:21 ebav3:21 ebtips'),
    'eb.rocker': link('operates', 'lock', 'battery', '电池自己有一个开关，关着的时候整辆车都没电。', 'The battery has a switch of its own. While it is off, the whole bike has no power.', 'ebxp4:47'),
    'eb.xpkey': link('operates', 'lock', 'battery', '钥匙转到 ON，电池才供电。它停在 OFF 时，只是锁着。', 'The battery gives power only with the key at ON. At OFF it is just locked.', 'ebxp3h:53'),
    'eb.press': link('operates', 'battery', 'display', '电池自己有一个开关按钮，灯灭着的时候整辆车都没电。', 'The battery has a power button of its own. While its light is off, the whole bike has no power.', 'eblv2:24 ebav2:22'),
    'eb.power': link('operates', 'buttons', 'display', '这款只有车把上的一个电源键。', 'This model has only one power button, on the handlebar.', 'eblv3:22 ebav3:20'),
    'eb.kinds': link('part_of', 'levers', 'brakes', '拉线的和油压的，毛病和修法都不一样。', 'Cable brakes and hydraulic brakes fail and are fixed in different ways.', 'ebxp3h:26 ebxp3m:25'),
    'eb.recalled': link('signals', 'brakes', 'levers', '机械碟刹的卡钳召回过，会突然刹不住。', 'The calipers of the mechanical disc brakes were recalled, because the brakes can suddenly fail.', 'ebrec'),
    'eb.barrel': link('operates', 'levers', 'brakes', '刹车线松了，刹把就要捏得很深。', 'With a slack brake cable the lever goes in too far.', 'ebrr2:18 ebxp3m:25'),
    'eb.acodes': link('signals', 'display', 'cables', '每个代码指着一个零件。厂家建议一出现就停下来。', 'Each code points to one part. The maker advises you to stop as soon as one appears.', 'eblv2:30 ebav2:28 ebav3:35 eblv3:35'),
    'eb.wcodes': link('signals', 'display', 'cables', '警告有自己的一张表，和错误代码不一样。', 'Warnings have a table of their own, which differs from the one for errors.', 'ebav3:34 eblv3:34'),
    'eb.current': link('causes', 'motor', 'controller', '电流太大，控制器会自己停下来，免得过热。', 'When the current is too high, the controller shuts down so that it does not overheat.', 'ebrw5:44 eba21'),
    'eb.thrback': link('causes', 'throttle', 'motor', '油门弹不回来，或线坏了，车就会报错。', 'A throttle that does not spring back, or a damaged cable, sets off the code.', 'ebrw5:44 eba22'),
    'eb.brakeon': link('causes', 'levers', 'motor', '开机时刹把没松开，车就当成刹车坏了。', 'If a brake lever is not released while the bike starts, it takes the brake switch for broken.', 'ebrr1:49 ebrrp:51 ebrr2:45 ebrw5:44 eba25'),
    'eb.heat': link('causes', 'motor', 'controller', '用力太久，电机或控制器会过热，先停下来保护自己。', 'After working hard for long, the motor or the controller overheats and stops to protect itself.', 'eba26'),
    'eb.jam': link('causes', 'rear', 'motor', '轮子被卡住，电机还在使劲，车就停掉它。', 'If the wheel is blocked while the motor keeps pushing, the bike stops the motor.', 'eba27'),
    'eb.volt': link('causes', 'battery', 'motor', '电池电压太低，车就不出力。', 'When the voltage of the battery is too low, the bike gives no push.', 'ebrw5:43 eba28'),
    'eb.unlocked': link('causes', 'lock', 'battery', '电池没推到底，锁就扣不上。', 'If the battery is not pushed in all the way, the lock cannot close.', 'ebav3:21 eblv3:25'),
    'eb.app': link('operates', 'display', 'controller', '车上的软件太旧，会一直提醒。', 'With old software on the bike, the reminder keeps coming back.', 'ebav3:34 eblv3:34'),
    'eb.radkey': link('operates', 'lock', 'battery', '钥匙转到“开”，电池才供电。拔掉钥匙，它还是开着。', 'The battery gives power only after the key is turned to on. It stays on when you take the key out.', 'ebrr1:33 ebrrp:35 ebrw5:19 ebrr2:19'),
    'eb.radpack': link('signals', 'battery', 'charger', '这三种编号的电池，不充不骑也会起火。', 'Batteries with these three numbers can catch fire even when nobody charges or rides.', 'ebrad'),
    'eb.radcodes': link('signals', 'display', 'cables', '每个代码指着一个零件。', 'Each code points to one part.', 'ebrr1:49 ebrrp:51 ebrw5:43 ebrr2:45'),
    'eb.stuckkey': link('causes', 'buttons', 'display', '电源键一直按着，车就会报错。', 'A power button that stays pressed sets off the code.', 'ebrw5:44'),
    'eb.restart': link('operates', 'display', 'controller', '关机再开，控制器会重新开始。', 'Switching off and on makes the controller start afresh.', 'ebrw5:44'),
    'eb.key': link('operates', 'lock', 'battery', '有的车要先打开电池的开关或钥匙，车才有电。', 'On some bikes the battery needs its switch or key turned on before anything works.', 'eblank'),
    'eb.terminal': link('causes', 'battery', 'display', '电池触点没对上，电就过不去。', 'If the battery contacts do not meet, no power gets through.', 'ebrr1:48 ebrrp:50 ebrr2:42 ebrw5:41 ebxp4:26 ebxp3h:52 eblv2:23 eblv3:21 ebav2:28 ebav3:21 ebvelo'),
    'eb.empty': link('causes', 'battery', 'display', '电池空了，屏幕就不亮。', 'With an empty battery the display stays dark.', 'ebrr1:48 ebrrp:50 ebrr2:42 ebrw5:41 ebxp4:63 ebxp3h:57 ebav2:28 eblank'),
    'eb.displug': link('causes', 'cables', 'display', '屏幕或按键的插头松了，按了也没反应。', 'If the plug of the display or the button pad is loose, pressing does nothing.', 'ebrr1:48 ebrrp:50 ebrr2:42 ebrw5:41 ebxp4:63 ebxp3h:57 eblv3:13 eba30 eblank'),
    'eb.codefirst': link('signals', 'display', 'motor', '车自己查出毛病时，屏幕会显示代码。', 'When the bike finds a fault by itself, the display shows a code.', 'ebrr1:49 ebrrp:51 ebrr2:44 ebrw5:43 ebxp4:64 ebxp3h:58 eblv2:30 eblv3:35 ebav2:28 ebav3:35 ebvelo'),
    'eb.pasoff': link('operates', 'buttons', 'motor', '助力关着，踩踏板和按油门都没有力。', 'With assist off, neither pedaling nor the throttle gives any push.', 'ebrr1:34 ebrrp:36 ebrr2:26 ebxp3h:43 eblv3:22 ebav3:23 ebxp4:31'),
    'eb.cutoff': link('causes', 'levers', 'motor', '刹把没弹回来，会一直把电机断开。', 'A brake lever that has not sprung back can keep the motor switched off.', 'ebrr1:52 ebrrp:54 ebrr2:39 ebrw5:37 eblv2:5 eblv3:5 ebav2:26 ebav3:23 ebvelo'),
    'eb.split': link('signals', 'pedals', 'throttle', '分开试，就知道是踏板那边还是油门那边。', 'Trying them one at a time shows whether the pedal side or the throttle side has failed.', 'ebxp3h:57 ebxp4:63'),
    'eb.pasplug': link('causes', 'sensor', 'motor', '踏板感应器的插头松了，车就不知道你在踩。', 'If the plug of the pedal sensor is loose, the bike does not know that you are pedaling.', 'ebrw5:43 ebxp3h:58 ebxp4:64'),
    'eb.thrplug': link('causes', 'throttle', 'motor', '油门的插头松了，按了也没有力。', 'If the throttle plug is loose, pressing it does nothing.', 'ebrr1:48 ebrrp:50 ebrr2:42 ebrw5:41 ebxp4:64 ebxp3h:58 eba22 ebe8'),
    'eb.motorplug': link('causes', 'motor', 'controller', '电机的插头没推到底，电机就不转。', 'If the motor plug is not pushed all the way in, the motor does not turn.', 'ebrr1:48 ebrrp:50 ebrr2:42 ebrw5:41 ebxp4:64 ebxp3h:58 eba23 ebav2:28 ebe7'),
    'eb.codes': link('signals', 'display', 'cables', '每个代码指着一个零件，先看它的插头。', 'Each code points to one part. Its plug is the first thing to check.', 'ebxp3h:58 ebxp4:64'),
    'eb.hot': link('signals', 'motor', 'display', 'HOT 是太热了，放凉就好，不是着火。', 'HOT means too much heat. It clears once the bike has cooled, and is not a fire.', 'ebxp3h:58 ebxp4:64'),
    'eb.low': link('causes', 'battery', 'motor', '电压太低，车会停掉助力保护电池。', 'When the voltage is too low, the bike stops the assist to protect the battery.', 'ebrw5:43 ebxp4:64 ebxp3h:58 eblv3:25 ebav3:26 ebvelo'),
    'eb.light': link('signals', 'charger', 'battery', '红灯是在充，绿灯是充满了；不亮是没有通电。', 'Red means charging and green means full. No light means no power.', 'ebrr1:24 ebrrp:25 ebrr2:22 ebrw5:21 ebxp4:55 ebxp3h:50 eblv2:22 eblv3:20 ebav2:20 ebav3:20 ebtips'),
    'eb.outlet': link('causes', 'charger', 'battery', '插座没电，或线没插紧，充电器的灯就不亮。', 'With a dead outlet or a loose cord, the light on the charger stays off.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebxp3h:55 ebav2:28 ebxp4:61'),
    'eb.cold': link('causes', 'battery', 'charger', '电池太冷或太热，会自己拒绝充电。', 'A battery that is too cold or too hot refuses to charge.', 'ebrr1:24 ebrrp:25 ebrr2:21 ebrw5:20 ebxp4:58 ebxp3h:51 eblv2:22 eblv3:20 ebav2:20 ebav3:20 ebvelo'),
    'eb.port': link('causes', 'port', 'battery', '充电口脏了、湿了或接触不好，电就进不去。', 'A dirty, wet or loose charging port keeps the power out.', 'ebxp4:59 ebxp3h:51 ebach ebtips'),
    'eb.badpack': link('signals', 'charger', 'battery', '一直是红灯，电池可能坏了，要找厂家。', 'If the light stays red, the battery may have failed and the maker has to look at it.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebxp3h:55 ebach ebxp4:61'),
    'eb.fade': link('causes', 'battery', 'motor', '同样的路突然少跑一大截，可能是电池坏了一部分。', 'A sudden big drop on the same route can mean that part of the battery has failed.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebav2:28 ebvelo'),
    'eb.load': link('causes', 'motor', 'battery', '高档助力、上坡、载重和一直按油门，都费电。', 'High assist, hills, weight and holding the throttle all use more power.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebxp3h:31 eblv2:9 eblv3:9 ebav2:24 ebav3:9 ebxp4:41'),
    'eb.winter': link('causes', 'battery', 'motor', '天冷时电池放不出那么多电。', 'In the cold a battery gives less power.', 'ebrr2:20 ebrw5:18 ebvelo'),
    'eb.tire': link('causes', 'rear', 'battery', '气不足，轮胎贴地太多，电就用得快。', 'A soft tire rolls badly and uses up the battery faster.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebxp4:70 ebav2:28 ebvelo'),
    'eb.rub': link('causes', 'brakes', 'rear', '刹车一直蹭着，轮子一两圈就停。', 'With a rubbing brake, the wheel stops within a turn or two.', 'ebrr1:48 ebrrp:50 ebrr2:43 ebrw5:42 ebav2:28 ebrub'),
    'eb.lever': link('signals', 'levers', 'brakes', '刹把碰到车把，刹车就不够力了，不能骑。', 'A lever that touches the handlebar means the brake is too weak to ride with.', 'ebrr1:8 ebrr2:18 ebxp4:32 ebxp3h:26 eblv2:5 eblv3:5 ebvelo'),
    'eb.bed': link('operates', 'brakes', 'brakes', '新刹车要刹停几十次，才有足够的力。', 'New brakes reach full power only after a few dozen stops.', 'ebrr2:42 ebrw5:33 ebxp4:33 ebxp3h:27 ebsqueal'),
    'eb.dirt': link('causes', 'brakes', 'brakes', '碟片上有油或灰，一刹车就叫。', 'Grease or dust on the disc makes the brake squeal.', 'ebav3:14 ebsqueal ebvelo'),
    'eb.pad': link('causes', 'brakes', 'levers', '刹车片太薄，会没力、会响，还会刮坏碟片。', 'Pads that are too thin brake badly, make noise and damage the disc.', 'ebrr2:35 ebrw5:34 ebxp4:33 ebxp3h:27 ebvelo'),
    'eb.adjust': link('operates', 'brakes', 'brakes', '蹭得太紧要重新对准，厂家建议交给车店。', 'A brake that rubs hard has to be lined up again. The maker recommends a bike shop.', 'ebrub'),
    'eb.shake': link('causes', 'battery', 'motor', '电池没装紧，颠一下就会断电。', 'If the battery is not held tightly, a bump can cut the power.', 'ebav2:28 ebach ebvelo')
  });

  const GOOD = { ebdead: ['能开机了', 'It turns on now'], ebnomotor: ['有力了', 'It pushes now'], ebcode: ['代码没了', 'The code is gone'], ebcharge: ['能充了', 'It charges now'], ebrange: ['又能跑远了', 'The range is back'], ebnoise: ['不响了', 'It is quiet now'], ebsoft: ['刹车有力了', 'The brakes feel firm now'], ebcut: ['不再断电了', 'It no longer cuts out'] };
  const BAD = { ebdead: ['还是不亮', 'Still dark'], ebnomotor: ['还是没力', 'Still no push'], ebcode: ['代码还在', 'The code is still there'], ebcharge: ['还是充不进', 'Still not charging'], ebrange: ['还是跑不远', 'Still short'], ebnoise: ['还在响', 'Still noisy'], ebsoft: ['还是软', 'Still soft'], ebcut: ['还会断', 'It still cuts out'] };
  const SEEN = { ebdead: ['display', '屏幕不亮', 'The display stays dark'], ebnomotor: ['motor', '电机在后轮中间', 'The motor sits in the rear wheel'], ebcode: ['display', '代码显示在这里', 'The code shows here'], ebcharge: ['charger', '看这里的灯', 'Look at the light here'], ebrange: ['battery', '电从这里来', 'The power comes from here'], ebnoise: ['brakes', '声音从这里来', 'The noise comes from here'], ebsoft: ['levers', '手感在这里', 'You feel it here'], ebcut: ['battery', '先看电池', 'Start with the battery'] };
  // What was behind the problem when a step solves it.
  const FOUND = {
    'eb.rocker': ['电池开关没打开', 'a battery switch that was off'], 'eb.key': ['电池没打开', 'a battery that was switched off'], 'eb.terminal': ['电池触点没接上', 'battery contacts that did not meet'], 'eb.empty': ['电池没电了', 'an empty battery'], 'eb.displug': ['屏幕或按键的插头松了', 'a loose plug of the display or buttons'], 'eb.pasoff': ['助力关着', 'assist that was switched off'], 'eb.cutoff': ['刹把没弹回来', 'a brake lever that had not sprung back'],
    'eb.radkey': ['钥匙没转到“开”', 'a key that was not at on'], 'eb.stuckkey': ['电源键没弹回来', 'a stuck power button'], 'eb.restart': ['控制器要重新启动', 'a controller that needed a restart'],
    'eb.xpkey': ['钥匙没转到 ON', 'a key that was not at ON'], 'eb.press': ['电池的按钮没按亮', 'a battery button that was off'], 'eb.power': ['电源键按得不够久', 'a power button that was not held long enough'], 'eb.barrel': ['刹车线松了', 'a slack brake cable'],
    'eb.current': ['电流太大', 'too much current'], 'eb.thrback': ['油门没弹回来', 'a throttle that had not sprung back'], 'eb.brakeon': ['开机时刹把没松开', 'a brake lever that was held while starting'], 'eb.heat': ['太热了', 'too much heat'], 'eb.jam': ['后轮被卡住', 'a blocked rear wheel'], 'eb.volt': ['电量太低', 'a battery that was too low'], 'eb.unlocked': ['电池没推到底', 'a battery that was not fully in'], 'eb.app': ['软件旧了', 'old software'],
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
