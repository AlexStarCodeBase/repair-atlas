// Help for someone who has never opened the machine: what each problem looks like, what it looks like once it is right,
// and what the unusual words mean. Everything here describes; it never adds a cause or a repair step to an answer.
// All drawings are our own, made from the shapes in pics.js.
(function (root) {
  const X = typeof module !== 'undefined' ? require('./pics.js') : root.AtlasPics;
  const { p, c, r, t, g, arrow, turn, yes, bad, clock, drop, steam, wave, wheel, car, cup, tankBox, cloth, lamp, plug, wall, gauge, bottle, filter } = X.H;

  // --- pieces, on a 120 x 100 sheet ---
  // The front of a coffee machine: head, handle, cup and base.
  const top = r(14, 4, 92, 20, 5) + c(28, 14, 3, 'dark') + c(40, 14, 3, 'dark') + r(36, 24, 40, 8, 2, 'mid'), base = r(14, 92, 92, 6, 2, 'dark');
  const hand = p('M32 34H80L76 47H36z') + p('M50 47v6M62 47v6') + r(80, 35, 30, 9, 4, 'dark'), mug = cup(56, 73), pour = p('M50 55v17M62 55v17', 'oill');
  const brew = (more = '', h = hand) => top + base + h + mug + more, cofcup = (x, y) => cup(x, y) + p(`M${x - 11} ${y + 3}h22l-2 12h-18z`, 'cof');
  const good = brew(pour), sec = clock(98, 62, '', 12) + t(98, 88, '25–35', 11, 'v');
  const body = (more = '') => r(24, 6, 72, 14, 4) + r(66, 20, 30, 54, 2) + r(32, 20, 24, 8, 2, 'mid') + r(24, 74, 72, 10, 3, 'dark') + more;
  const wand = p('M34 4V26Q34 40 44 52L52 62', 'thick'), jug = (f, k = 'milk') => p('M46 46h44l5 44H42z') + p('M90 54q16 2 4 24') + wave(45, f, 46, 88 - f, k);
  const dash = s => r(12, 12, 96, 76, 14, 'dark') + s;
  const SIGN = {
    engine: 'M38 62V44H46V38H66V44H72L80 52V66H74L70 70H48L44 62zM30 46V60M30 53H38M55 38V32M47 32H63M80 57H88M88 50V65',
    oil: 'M28 48L38 54H64L88 42L70 68H40V54M52 54V46M46 46H60M92 54q5 7 0 9-5-2 0-9', battery: 'M34 42H86V70H34zM42 42v-6h9v6M69 42v-6h9v6M42 56h9M69 56h9M73.500 51.500v9',
    tire: 'M44 32Q28 50 44 66H76Q92 50 76 32M60 36V52M60 59v.01M46 66v7M55 66v7M64 66v7M73 66v7', heat: 'M60 30V56M60 34h9M60 42h9M60 50h9M60 56a5 5 0 1 0 .01 0M34 74q6.500-6 13 0t13 0 13 0 13 0',
    brake: 'M60 34a17 17 0 1 0 .01 0M60 41V53M60 60v.01M36 34Q25 51 36 68M84 34Q95 51 84 68', bag: 'M46 32a5 5 0 1 0 .01 0M44 48L38 70H60L70 80M46 50L62 62M76 40a10 10 0 1 0 .01 0'
  };
  const sign = (k, how) => dash(p(SIGN[k], how));
  const fob = r(30, 26, 32, 56, 12, 'dark') + r(38, 38, 16, 8, 3) + r(38, 52, 16, 8, 3), road = p('M4 88H116', 'th'), auto = car(12, 48, 1) + road, waves = p('M100 34q8 8 0 18M108 28q12 14 0 30', 'go');
  const tire = (x, y, q) => c(x, y, q, 'dark') + c(x, y, q * .5) + c(x, y, 2, 'dark'), slump = p('M28 82Q24 18 60 18T92 82Q104 90 88 88H32Q16 90 28 82z', 'dark') + c(60, 56, 19) + c(60, 56, 2, 'dark');
  const glass = s => p('M14 82Q20 22 60 20T106 82z', 'glass') + s, blade = p('M34 80L78 40', 'thick') + p('M58 80L92 50', 'thick'), lampFront = r(18, 26, 40, 48, 18), beam = p('M64 38L112 26M64 50H114M64 62L112 74', 'litl');
  const tail = k => r(12, 18, 96, 60, 14) + r(26, 28, 68, 20, 5, 'glass') + r(18, 54, 20, 14, 3, 'red') + r(82, 54, 20, 14, 3, k), jack = r(38, 24, 44, 62, 5, 'dark'), battery = r(26, 38, 68, 44) + r(34, 30, 12, 8, 1, 'red') + r(74, 30, 12, 8, 1, 'dark') + t(40, 64, '+', 20) + t(80, 63, '−', 20);
  const air = (k, n) => r(12, 28, 50, 44, 6) + p('M20 40h34M20 50h34M20 60h34') + p(n > 1 ? 'M70 38q9-8 18 0t18 0M70 50q9-8 18 0t18 0M70 62q9-8 18 0t18 0' : 'M70 50q5-4 10 0', k);
  const machineLamp = on => body(lamp(110, 14, on)), under = (s = '') => body(s), hopper = (s = '') => p('M36 8H84L74 34H46z', 'glass') + [[48, 18], [60, 16], [72, 19], [54, 28], [66, 28]].map(q => c(q[0], q[1], 4.500, 'cof')).join('') + r(42, 36, 36, 26, 4) + p('M38 74h44l-5 16H43z') + s;

  // problem: [what it looks like now, what it looks like when it is right, 中文, English]
  const LOOKS = {
    coffee: {
      noflow: [brew(p('M50 58v10M62 58v10', 'th')) + bad(92, 66), good, '水或咖啡从冲煮头稳稳流出来', 'Water or coffee flows steadily from the group head'],
      airlock: [tankBox(8, 14, 12) + p('M66 50h12', 'thick') + r(78, 38, 26, 24, 5, 'mid') + p('M80 30q6-6 11 0t11 0M80 70q6 6 11 0t11 0', 'go')  + bad(91, 90), tankBox(8, 14, 40) + p('M66 50h12', 'thick') + r(78, 38, 26, 24, 5, 'mid') + arrow(37, 24, 37, 48) + drop(96, 80, .9), '水流稳定，水箱里的水在减少', 'Steady flow, and the tank level goes down'],
      noise: [body(p('M104 26q8 14 0 30M112 18q14 22 0 46M16 26q-8 14 0 30', 'redl')), body(p('M104 34q5 8 0 16', 'go')), '只有平常的嗡嗡声', 'Only the usual hum'],
      gasketleak: [brew(drop(26, 54, .8) + drop(28, 76, .8) + drop(90, 60, .8) + pour), good, '咖啡只从手柄下面流出，边上是干的', 'Coffee comes only from the spouts and the rim stays dry'],
      slip: [top + base + g(10, 26, hand, 1, 6) + drop(26, 54, .8) + drop(92, 58, .8) + bad(24, 74), good, '手柄拧到位，做咖啡时一动不动', 'The portafilter is fully locked and stays still during the shot'],
      lock: [top + base + g(6, 26, hand, 1, 4) + bad(24, 62), top + base + hand + p('M30 66Q56 82 96 58M84 58l13-1-4 12', 'go'), '能用手拧紧，而且不漏水', 'Hand-tight, with no leaks'],
      fast: [top + base + hand + cup(56, 73) + p('M50 54v19M56 54v19M62 54v19', 'flow') + arrow(94, 54, 94, 82, 'warnl'), top + base + hand + cofcup(56, 73) + pour + sec, '约 25–35 秒流完一杯，不再像水一样', 'A shot takes about 25–35 seconds and is no longer watery'],
      slow: [brew(drop(50, 62, .6, 'cof')) + clock(98, 64, '', 13), top + base + hand + cofcup(56, 73) + pour + sec, '约 25–35 秒流完一杯', 'A shot takes about 25–35 seconds'],
      channel: [brew(p('M38 48L22 66M46 50L36 74M70 50L84 72M76 48L98 62', 'oill')), good, '咖啡从中间均匀流下，不乱喷', 'Coffee falls evenly, with no spray'],
      beans: [cofcup(40, 56) + clock(86, 46, '?', 16), cofcup(40, 56) + clock(86, 46, '', 16) + yes(86, 82), '每天用差不多的时间，做出差不多的味道', 'About the same time and the same taste every day'], store: [tankBox(30, 14, 24) + bad(100, 30), tankBox(30, 14, 0) + yes(100, 30), '再用时没有霉味，也不漏水', 'When you use it again, no musty smell and no leaks'],
      dial: [cofcup(40, 56) + clock(86, 46, '?', 16), cofcup(40, 56) + clock(86, 46, '25–35', 16), '25–35 秒接到约 36 克，不酸也不苦', 'About 36 g in 25–35 seconds, neither sour nor bitter'],
      cupgrounds: [cofcup(56, 50) + [[48, 62], [56, 65], [62, 61], [53, 58], [59, 57]].map(q => c(q[0], q[1], 2.500, 'dark')).join('') + bad(96, 40), cofcup(56, 50) + yes(96, 40), '杯底干净，最多一层很细的粉', 'A clean cup, at most a thin layer of very fine powder'],
      froth: [jug(66) + [[56, 60], [68, 56], [80, 61]].map(q => c(q[0], q[1], 6)).join('') + bad(104, 30), jug(60) + yes(104, 30), '表面发亮，看不到泡泡，像流动的油漆', 'Glossy like wet paint, with no visible bubbles'],
      water: [tankBox(30, 14, 24) + [[44, 56], [58, 66], [70, 50]].map(q => c(q[0], q[1], 4, 'leaf')).join('') + bad(100, 30), tankBox(30, 14, 24) + yes(100, 30), '水箱干净，白水尝起来没有怪味', 'The tank is clean and plain water has no odd taste'],
      taste: [cofcup(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 41q10-9 20 0'), cofcup(56, 62) + c(56, 30, 20, 'lit') + p('M47 25v3M65 25v3M46 34q10 10 20 0'), '不再明显发酸或发苦', 'No longer sharply sour or bitter'],
      lowp: [gauge(60, 50, 38, -85), gauge(60, 50, 38, 15), '冲煮时指针升到正常位置', 'The needle rises to its normal range while brewing'],
      steam: [wand + jug(64) + p('M20 40q-3-5 0-10', 'th') + bad(104, 20), wand + jug(56) + c(56, 54, 6, 'milk') + c(68, 51, 7, 'milk') + c(81, 54, 6, 'milk') + steam(84, 34), '蒸汽有力，牛奶能打出细泡', 'Strong steam that turns milk into fine foam'],
      wanddrip: [p('M50 6V34Q50 48 62 60L68 68', 'thick') + drop(70, 84, .9) + r(24, 92, 72, 6, 2, 'dark'), p('M50 6V34Q50 48 62 60L68 68', 'thick') + r(24, 92, 72, 6, 2, 'dark') + yes(92, 70), '关上以后不再滴水', 'No drips once it is closed'],
      noheat: [cup(48, 58) + r(84, 16, 12, 52, 6) + c(90, 74, 11, 'water') + r(87, 60, 6, 14, 3, 'water') + bad(48, 30), cup(48, 58) + steam(37, 50) + r(84, 16, 12, 52, 6) + c(90, 74, 11, 'red') + r(87, 26, 6, 48, 3, 'red'), '机器热了，出来的水是烫的', 'The machine warms up and the water is hot'],
      lukewarm: [cofcup(48, 58) + p('M48 48q-3-5 0-10', 'th') + r(84, 16, 12, 52, 6) + c(90, 74, 11, 'lit') + r(87, 50, 6, 24, 3, 'lit'), cofcup(48, 58) + steam(37, 50) + r(84, 16, 12, 52, 6) + c(90, 74, 11, 'red') + r(87, 26, 6, 48, 3, 'red'), '咖啡端起来是热的', 'The coffee is hot in the cup'],
      nopower: [g(-10, 0, machineLamp(0)) + bad(44, 52), g(-10, 0, machineLamp(1)), '灯亮了，机器能启动', 'The lights come on and the machine starts'],
      trip: [r(26, 10, 68, 80, 5) + [0, 1].map(i => r(38 + i * 24, 24, 18, 50, 3) + r(42 + i * 24, i ? 52 : 28, 10, 18, 2, i ? 'red' : 'dark')).join('') + arrow(108, 34, 108, 70, 'warnl'), r(26, 10, 68, 80, 5) + [0, 1].map(i => r(38 + i * 24, 24, 18, 50, 3) + r(42 + i * 24, 28, 10, 18, 2, 'dark')).join('') + yes(106, 50), '开机后不再跳闸', 'The power stays on'],
      traywater: [body(p('M18 84h84l-6 13H24z', 'dark') + wave(26, 88, 68, 5)), body(p('M18 84h84l-6 13H24z', 'dark')) + yes(108, 72), '只在冲煮和冲洗后有一点水', 'Only a little water, after brewing or rinsing'],
      groupdrip: [top + base + drop(56, 46, .8) + drop(56, 72, .8), top + base + yes(56, 60), '擦干以后不再滴水', 'Stays dry after you wipe it'],
      wetpuck: [p('M22 30H98L88 74H32z') + p('M26 46H94L87 71H33z', 'cof') + wave(25, 38, 70, 10) + drop(60, 16, .7), p('M22 30H98L88 74H32z') + p('M26 46H94L87 71H33z', 'cof') + p('M40 54h12M62 60h14', 'th') + yes(60, 90), '咖啡渣成一整块。没有三通阀的机器偏湿也正常', 'The used coffee holds together. Machines with no three-way valve stay wetter'],
      under: [under(p('M8 90q20-7 46-4t58 3-26 9-60 1-44-9z', 'water')), under(yes(110, 92)), '擦干以后，台面不再有水', 'The counter stays dry after you wipe it'],
      sensor: [tankBox(10, 14, 10) + lamp(94, 34, 1) + drop(94, 70, 1, 'b') + p('M82 58l24 24', 'warnl'), tankBox(10, 14, 10) + lamp(94, 34, 0) + yes(94, 70), '缺水提示消失', 'The no-water warning goes away'],
      descale: [g(4, 4, p('M4 20H60V72H4z') + p('M8 60l6-7 7 6 6-8 8 7 7-6 7 6 6-5v18H8z', 'mid')) + bottle(84, 34), tankBox(10, 14, 16) + yes(94, 50), '程序走完，清水也冲过了', 'The cycle is finished and rinsed with fresh water'],
      buttons: [r(10, 34, 100, 34, 8) + c(32, 51, 8, 'lit') + c(60, 51, 8, 'lit') + c(88, 51, 8, 'lit') + p('M32 26v-8M60 26v-8M88 26v-8M20 86v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8', 'litl'), r(10, 34, 100, 34, 8) + c(32, 51, 8, 'lit') + c(60, 51, 8) + c(88, 51, 8) + yes(60, 86), '灯恢复平常的样子，按键有反应', 'The lights look normal and the buttons work'],
      screen: [top + base + p('M44 34v50M52 34q0 26-10 50', 'flow') + bad(84, 56), top + base + p('M42 34v50M52 34v50M62 34v50M72 34v50', 'flow'), '水从滤网各处均匀流下', 'Water falls evenly from the whole screen'],
      stops: [brew(p('M50 55v5M62 55v5', 'oill')) + r(88, 58, 7, 20, 1, 'red') + r(99, 58, 7, 20, 1, 'red'), good, '能一直做完一杯，不中途停', 'It finishes a cup without stopping'],
      clean: [top + base + p('M38 34q4 8 8 0t8 0 8 0 8 0', 'cof') + cloth(66, 56), top + base + p('M42 34v50M52 34v50M62 34v50M72 34v50', 'flow'), '程序结束，流出来的是清水', 'The cycle is finished and the water runs clear'],
      milk: [wand + jug(66) + bad(104, 20), wand + jug(56) + c(56, 54, 6, 'milk') + c(68, 51, 7, 'milk') + c(81, 54, 6, 'milk') + yes(104, 20), '奶泡细，牛奶是热的', 'Fine foam and warm milk'],
      nogrounds: [hopper() + bad(100, 66), hopper(p('M60 62v10', 'oill') + p('M43 78h34l-3 10H46z', 'cof')), '咖啡粉正常落进手柄', 'Ground coffee drops into the handle'],
      grindnoise: [hopper(p('M94 30q8 14 0 30M102 22q14 22 0 46M26 30q-8 14 0 30', 'redl')), hopper(p('M94 40q5 8 0 16', 'go') + p('M43 78h34l-3 10H46z', 'cof')), '只有平常的磨豆声', 'Only the usual grinding sound'],
      refill: [g(0, 0, wand + jug(60)) + p('M100 40v36M88 40l24 36', 'warnl'), good, '冲煮头重新出水', 'Water flows from the group head again'],
      coolflush: [top + base + steam(45, 84) + steam(45, 60), top + base + p('M42 34v50M52 34v50M62 34v50M72 34v50', 'flow'), '不再冒蒸汽，水流平稳', 'No more steam, only a calm flow of water']
    },
    car: {
      nostart: [auto + p('M34 22l8 10M60 16v12M86 22l-8 10', 'warnl'), auto + arrow(38, 26, 84, 26), '发动机能启动并保持运转', 'The engine starts and keeps running'],
      hevstart: [auto + r(44, 2, 32, 20, 3, 'dark') + bad(84, 12), auto + r(38, 2, 44, 20, 3, 'ok') + t(60, 16, 'READY', 11) + arrow(38, 26, 84, 26), 'READY 灯亮着，能挂 D 开走', 'The READY light is on and it shifts to Drive'],
      evstart: [auto + r(44, 2, 32, 20, 3, 'dark') + bad(84, 12), auto + r(44, 2, 32, 20, 3, 'glass') + t(60, 17, 'D', 14) + arrow(38, 26, 84, 26), '屏幕亮了，能挂 D 开走', 'The screen is on and it shifts to Drive'],
      jump: [battery + bad(60, 18), battery + yes(60, 18), '没电的车启动了，线也拆好了', 'The car runs and the cables are off'],
      battlight: [sign('battery', 'redl'), sign('battery', 'th'), '修好后，开车时灯不再亮', 'After repair the light stays off while driving'],
      mil: [sign('engine', 'litl'), sign('engine', 'th'), '灯灭了，而且不再亮', 'The light goes off and stays off'],
      oillight: [sign('oil', 'redl'), sign('oil', 'th'), '油位正常，灯也灭了。灯还亮就不要启动', 'Oil level is right and the light is off. If it stays on, do not run the engine'],
      oilscreen: [r(14, 40, 92, 20, 5) + r(17, 43, 14, 14, 3, 'red') + p('M34 32v36M86 32v36', 'thick') + t(34, 84, 'MIN', 11) + t(86, 84, 'MAX', 11), r(14, 40, 92, 20, 5) + r(17, 43, 52, 14, 3, 'ok') + p('M34 32v36M86 32v36', 'thick') + t(34, 84, 'MIN', 11) + t(86, 84, 'MAX', 11), '屏幕上的油位正常，没有加油提示', 'The level on the screen is fine and no message asks for oil'],
      oilcheck: [p('M60 6V44', 'thick') + r(52, 44, 16, 48, 4) + r(52, 80, 16, 12, 3, 'oil') + p('M46 56h28M46 76h28') + t(94, 60, 'MAX', 11) + t(94, 80, 'MIN', 11), p('M60 6V44', 'thick') + r(52, 44, 16, 48, 4) + r(52, 64, 16, 28, 3, 'oil') + p('M46 56h28M46 76h28') + t(94, 60, 'MAX', 11) + t(94, 80, 'MIN', 11), '油位在两个标记之间', 'The oil sits between the two marks'],
      overheat: [sign('heat', 'redl'), sign('heat', 'th'), '温度回到正常，也不再漏水', 'The temperature is back to normal and nothing leaks'],
      coolantlow: [r(26, 24, 52, 62, 8) + r(42, 14, 20, 10, 3, 'dark') + wave(29, 76, 46, 8, 'cool') + p('M62 40h16M62 66h16') + t(98, 44, 'MAX', 11) + t(98, 70, 'MIN', 11), r(26, 24, 52, 62, 8) + r(42, 14, 20, 10, 3, 'dark') + wave(29, 50, 46, 34, 'cool') + p('M62 40h16M62 66h16') + t(98, 44, 'MAX', 11) + t(98, 70, 'MIN', 11), '液位在两个标记之间，几天后也不降', 'The level sits between the marks and stays there'],
      tpms: [sign('tire', 'litl'), sign('tire', 'th'), '充到门框标签的数字，开一段路后灯灭', 'Tires match the door label and the light goes off after a short drive'],
      flat: [slump + p('M4 90H116', 'th'), tire(60, 50, 38) + p('M4 90H116', 'th'), '备胎装好，螺母都拧紧了', 'The spare is on and every nut is tight'],
      flatkit: [slump + p('M4 90H116', 'th'), tire(60, 50, 38) + p('M4 90H116', 'th'), '开约 10 分钟再量，胎压没有往下掉，慢慢开去轮胎店', 'After a short drive the pressure still holds, and you head slowly to a tire shop'],
      tread: [p('M10 90V52h20v4h20v-4h20v4h20v-4h20v38z', 'dark') + bad(60, 26), p('M10 90V30h20v32h20V30h20v32h20V30h20v60z', 'dark') + yes(60, 14), '花纹够深，胎侧没有鼓包', 'Deep grooves and no bulges on the side'],
      vibration: [auto + p('M8 34q6-6 0-14M112 34q-6-6 0-14M20 24q6-6 0-14M100 24q-6-6 0-14', 'warnl'), auto + yes(60, 24), '各种速度下都不抖', 'Smooth at every speed'],
      pull: [r(44, 40, 32, 52, 10) + r(50, 52, 20, 12, 3, 'glass') + p('M60 34Q60 16 88 12M78 6l11 6-6 10', 'warnl'), r(44, 40, 32, 52, 10) + r(50, 52, 20, 12, 3, 'glass') + arrow(60, 34, 60, 6), '在平直路上能走直', 'It tracks straight on a flat road'],
      brakenoise: [c(50, 50, 34, 'mid') + c(50, 50, 11) + r(68, 26, 18, 36, 4, 'red') + p('M94 34q8 12 0 26M103 26q12 20 0 42', 'redl'), c(50, 50, 34, 'mid') + c(50, 50, 11) + r(68, 26, 18, 36, 4, 'red') + yes(104, 48), '修好后，刹车时没有尖叫或摩擦声', 'After repair, no squeal or grinding when braking'],
      brakelight: [sign('brake', 'redl'), sign('brake', 'th'), '灯灭了，踏板踩下去有力。踏板发软就不要开', 'The light is off and the pedal feels firm. With a soft pedal, do not drive'],
      srs: [sign('bag', 'litl'), sign('bag', 'th'), '启动几秒后灯自己熄灭', 'The light goes out a few seconds after starting'],
      wipers: [glass(blade + p('M30 44q20-14 40-8M34 56q20-14 36-10', 'flow')), glass(blade) + yes(60, 36), '一刮就干净，不留水痕', 'One wipe leaves clear glass, no streaks'],
      washer: [glass(blade) + bad(60, 36), glass(blade + p('M50 80q-6-24-20-30M56 80V40M62 80q8-24 22-26', 'flow')), '水能喷到玻璃上', 'Fluid sprays onto the glass'],
      headlight: [lampFront + bad(92, 50), lampFront + c(38, 50, 12, 'lit') + beam, '近光和远光两边都亮', 'Both sides light up on low and high beam'],
      taillight: [tail('b') + bad(92, 88), tail('red') + yes(92, 88), '每个灯都亮，转向灯闪得不快不慢', 'Every light works and the signals blink at normal speed'],
      fuse: [r(30, 14, 60, 42, 5, 'glass') + p('M44 56v32M76 56v32', 'thick') + p('M44 54V38h9M76 54V38h-9') + bad(60, 76), r(30, 14, 60, 42, 5, 'glass') + p('M44 56v32M76 56v32', 'thick') + p('M44 54V38q16-14 32 0v16') + yes(60, 76), '换上同规格的保险丝后，电器恢复工作', 'With a matching new fuse, it works again'],
      key: [fob + bad(90, 50), fob + waves, '按一下，车就有反应', 'The car responds to a press'],
      shift: [r(40, 6, 40, 88, 10) + ['P', 'R', 'N', 'D'].map((s, i) => (i ? '' : c(60, 20, 10, 'red')) + t(60, 25 + i * 20, s, 14, i ? 't' : 'inv')).join('') + bad(100, 22), r(40, 6, 40, 88, 10) + ['P', 'R', 'N', 'D'].map((s, i) => (i === 3 ? c(60, 80, 10, 'act') : '') + t(60, 25 + i * 20, s, 14, i === 3 ? 'inv' : 't')).join('') + arrow(98, 24, 98, 80), '踩住刹车就能换挡', 'It shifts with your foot on the brake'],
      acwarm: [air('redl', 3), air('flow', 3), '出风口吹出冷风', 'Cold air from the vents'],
      cabinfilter: [air('go', 1) + bad(98, 50), air('go', 3), '风量恢复，没有异味', 'Strong airflow and no smell'],
      glare: [glass(c(44, 50, 6, 'lit') + c(66, 50, 6, 'lit') + p('M44 38V30M34 44l-7-5M34 58l-7 5M66 38V30M76 44l7-5M76 58l7 5', 'litl') + p('M30 72q12-6 24 0t24 0 18 0', 'th')), glass(c(48, 52, 4, 'lit') + c(64, 52, 4, 'lit') + yes(88, 60)), '下雨晚上，对面车灯只是两个亮点，路看得清', 'On a rainy night, oncoming lights are just two bright dots and you can see the road'],
      foggy: [glass(p('M34 70q-8-10 0-20t0-14M54 72q-8-12 0-22t0-20M76 72q-8-12 0-22t0-20', 'th') + p('M30 60q30-14 60 0', 'w3')), glass(yes(60, 52)), '玻璃清楚，能看清路', 'The glass is clear'],
      leaks: [car(12, 34, 1) + p('M26 88q16-9 40-5t28 4-26 8-50-7z', 'cool') + drop(52, 76, .6, 'cool'), car(12, 34, 1) + p('M4 74H116', 'th') + yes(60, 88), '修好后，地上不再有新的液体', 'After repair, no new fluid on the ground'],
      enginenoise: [auto + p('M8 34q-6 8 0 16M96 28q8 10 0 22M106 20q12 16 0 36', 'redl'), auto + yes(60, 26), '声音恢复平常', 'It sounds normal again'],
      thirsty: [r(52, 30, 26, 52, 4, 'mid') + r(56, 36, 18, 12, 2, 'glass') + p('M78 44h7q7 0 7 9v16', 'thick') + arrow(28, 80, 28, 26, 'warnl'), r(52, 30, 26, 52, 4, 'mid') + r(56, 36, 18, 12, 2, 'glass') + p('M78 44h7q7 0 7 9v16', 'thick') + yes(28, 54), '同样的路程，一箱油能开得和以前差不多远', 'A tank takes you about as far as it used to'],
      airfilter: [filter(29, 24, 'mid') + c(44, 40, 4, 'dark') + c(62, 52, 5, 'dark') + c(78, 38, 3, 'dark') + bad(60, 84), filter(29, 24) + yes(60, 84), '新滤芯平整装好，盖子扣紧', 'The new filter sits flat and the lid is latched'],
      gascap: [r(20, 10, 80, 80, 12) + c(52, 52, 22, 'mid') + g(18, -8, c(66, 48, 20, 'dark') + r(62, 32, 8, 32, 3, 'mid')), r(20, 10, 80, 80, 12) + c(60, 50, 24, 'dark') + r(56, 30, 8, 40, 3, 'mid') + yes(98, 14), '拧到听见咔哒声', 'Turned until it clicks'],
      hoodopen: [p('M112 52L60 52Q30 54 10 62V84H112') + wheel(38, 84, 12) + p('M60 40v-18M52 30l8-9 8 9', 'go'), p('M112 52L60 52L20 14', 'thick') + p('M60 52L40 60H10V84H112V52') + p('M44 58L38 30') + wheel(38, 84, 12), '打开时撑得稳，关上后完全锁好', 'Held firmly open, or fully latched shut'],
      charging: [auto + p('M104 66h12', 'thick') + p('M64 10L52 28h14l-6 14', 'litl') + bad(92, 24), auto + p('M104 66h12', 'thick') + p('M64 10L52 28h14l-6 14', 'litl') + yes(92, 24), '车上显示正在充电', 'The car shows that it is charging'],
      screen: [r(14, 20, 92, 58, 6, 'dark') + bad(60, 49), r(14, 20, 92, 58, 6, 'dark') + r(22, 27, 76, 44, 3, 'glass') + p('M32 40h40M32 52h54') + yes(86, 38), '屏幕亮起，能正常点按', 'The screen is on and responds'],
      hvinfo: [auto + r(34, 80, 42, 8, 2, 'lit') + p('M64 8L52 26h14l-6 14', 'litl'), auto + yes(60, 26), '没有警告灯，车能正常行驶', 'No warning lights and the car drives normally'],
      range: [r(16, 34, 80, 36, 6) + r(96, 44, 6, 16, 2, 'dark') + r(21, 39, 18, 26, 3, 'red') + arrow(86, 52, 48, 52), r(16, 34, 80, 36, 6) + r(96, 44, 6, 16, 2, 'dark') + r(21, 39, 64, 26, 3, 'act') + yes(54, 18), '续航回到平常的水平', 'The range is back to what you usually get']
    }
  };

  // One plain sentence for each part: what it is and what it does.
  const PART = {
    coffee: {
      tank: ['装清水的盒子，通常可以拿下来加水。', 'The box that holds fresh water. It usually lifts off for filling.'], pump: ['在机器里面，把水箱的水压出去。工作时的嗡嗡声就是它。', 'Sits inside and pushes water from the tank. It makes the humming sound.'], boiler: ['在机器里面，把水加热。', 'Sits inside and heats the water.'], valve: ['在机器里面的小开关，管冲煮时放水，以及做完后泄压。', 'A small switch inside that lets brewing water through and releases pressure afterwards.'],
      group: ['热水出来的地方，手柄就锁在它下面。', 'Where hot water comes out. The handle locks in underneath it.'], gasket: ['密封圈是一圈橡胶，防止漏水。分水网是带小孔的金属片，让水均匀洒下。', 'The gasket is a rubber ring that stops leaks. The shower screen is a metal disc with holes that spreads the water.'], porta: ['带把手、用来装咖啡粉的部件。里面带小孔的金属杯叫粉碗。', 'The part with the handle that holds the coffee. The metal cup with tiny holes inside it is the basket.'],
      wand: ['喷蒸汽、打奶泡的细管子。', 'The thin pipe that blows steam to froth milk.'], knob: ['开关蒸汽的旋钮，以及它后面的阀门。', 'The dial that turns steam on and off, and the valve behind it.'], gauge: ['像小钟表，指针显示水压有多大。', 'Looks like a small clock. The needle shows the water pressure.'], panel: ['用来操作机器的按键和灯。', 'The buttons and lights that run the machine.'], board: ['机器里面的电路板，控制整台机器。', 'The circuit board inside that runs the machine.'],
      power: ['插头、电线和总开关。', 'The plug, the cord and the main switch.'], tray: ['杯子下面接水的盘子，可以抽出来倒掉。', 'The tray under the cup that catches water. It slides out to empty.'], shell: ['机器外面的壳。', 'The outside of the machine.'], grinder: ['把咖啡豆磨成粉的部分，上面装豆子。', 'Grinds the beans, which sit in the container on top.']
    },
    car: {
      tire: ['车轮外面的橡胶圈，里面充着气。', 'The air-filled rubber around each wheel.'], brake: ['车轮后面的圆盘和夹住它的刹车片，让车停下来。', 'A disc behind each wheel and the pads that squeeze it to stop the car.'], battery: ['给启动、车灯和电脑供电的小电池。标 + 的是正极，标 − 的是负极。', 'The small battery that powers starting, lights and computers. It has a + and a − post.'], engine: ['烧油、带动车子的机器。', 'Burns fuel to move the car.'], oil: ['加机油的口，和一根用来量油的细长铁条（油尺）。', 'The opening for engine oil, and the long thin stick that measures it (the dipstick).'],
      post: ['引擎盖下面专门用来搭电的接点。红色的接正极。', 'The points under the hood made for jumper cables. The red one is positive.'], coolant: ['给发动机降温的系统。带颜色的冷却液装在一个半透明的壶里。', 'Keeps the engine cool. The coloured coolant sits in a see-through bottle.'], airfilter: ['挡住灰尘的纸滤网，发动机吸进去的空气先经过它。', 'A paper filter that keeps dust out of the air the engine breathes.'], cabin: ['挡住灰尘的滤网，空调吹进车里的风先经过它。', 'A filter that cleans the air blown into the cabin.'], fuse: ['一盒小保险丝。电流过大时保险丝会断开，保护电器。', 'A box of small fuses. A fuse breaks on purpose when too much current flows.'], wiper: ['刮挡风玻璃的长臂和橡胶条。', 'The arms and rubber blades that wipe the windshield.'],
      washer: ['喷到挡风玻璃上的清洗液，装在引擎盖下的壶里。', 'The cleaning fluid sprayed on the windshield, kept in a bottle under the hood.'], headlight: ['车头照路的灯。', 'The lights at the front that light the road.'], taillight: ['车尾的灯，以及前后闪烁的转向灯。', 'The lights at the back, and the blinking turn signals.'], dash: ['方向盘后面和中间的屏幕、灯和按钮。', 'The screens, lights and buttons around the steering wheel and in the middle.'], key: ['用来锁车、开车的遥控器。', 'The remote that locks and starts the car.'],
      exhaust: ['把废气从车尾排出去的管子。', 'The pipe that carries exhaust gas out at the back.'], fuel: ['装汽油的油箱，和车侧面加油的口。', 'The gas tank, and the opening on the side where you fill it.'], charge: ['插充电枪的口。', 'The socket where you plug in to charge.'], motor: ['用电带动车轮的机器。', 'Uses electricity to turn the wheels.'], hv: ['车底的大电池，给驱动电机供电。电压很高，不要碰。', 'The large battery under the floor that drives the car. High voltage, so never touch it.'], hood: ['车头的盖子，打开能看到发动机。', 'The lid at the front that covers the engine.'], body: ['车的外壳和车门。', 'The outer panels and doors.']
    }
  };

  // Words a first-timer may not know: [section, how it is written in the steps (中文), (English), name, what it is, drawing on a 60 x 44 sheet].
  const s = (d, z = .5, x = 0, y = 0) => g(x, y, d, z), WORD = [
    ['coffee', /分水网/, /shower screen|\bscreen\b/i, '分水网', 'Shower screen', '冲煮头底下带小孔的圆形金属片，水从这里洒下来。', 'The round metal disc with holes under the group head. Water comes through it.', () => c(30, 22, 18, 'mid') + [[-8, -7], [0, -9], [8, -7], [-10, 2], [0, 0], [10, 2], [-6, 9], [6, 9]].map(q => c(30 + q[0], 22 + q[1], 1.800, 'dark')).join('')],
    ['coffee', /密封圈|旧圈|新圈/, /gasket/i, '密封圈', 'Gasket', '冲煮头里的一圈橡胶，压住手柄，防止漏水。', 'The rubber ring in the group head that seals against the handle.', () => c(30, 22, 15, 'ring')],
    ['coffee', /盲碗|清洁垫/, /blind basket|blank|cleaning disc/i, '盲碗 / 清洁垫', 'Blind basket or cleaning disc', '没有小孔的粉碗，或盖住小孔的垫片。清洁时用它把水挡住。', 'A basket with no holes, or a disc that covers them. It holds the water back for cleaning.', () => p('M12 14H48L42 34H18z', 'mid')],
    ['coffee', /粉碗/, /basket/i, '粉碗', 'Basket', '手柄里装咖啡粉的金属杯，底部有很多小孔。', 'The metal cup inside the handle that holds the coffee. Its base has tiny holes.', () => p('M10 12H50L44 34H16z') + p('M20 30v.01M26 30v.01M32 30v.01M38 30v.01')],
    ['coffee', /冲煮头/, /group head|(?<!brew )\bgroup\b/i, '冲煮头', 'Group head', '热水出来的地方，手柄就锁在它下面。', 'Where hot water comes out. The handle locks in underneath.', () => r(10, 6, 40, 12, 3) + r(16, 18, 28, 7, 2, 'mid') + p('M22 28v10M30 28v10M38 28v10', 'flow')],
    ['coffee', /手柄/, /portafilter/i, '手柄', 'Portafilter', '带把手、装咖啡粉的部件，锁在冲煮头下面。', 'The part with a handle that holds the coffee and locks under the group head.', () => p('M4 14H34L31 24H7z') + p('M15 24v6M23 24v6') + r(34, 14, 23, 7, 3, 'dark')],
    ['coffee', /压粉|压平/, /\btamp/i, '压粉', 'Tamp', '用小压锤把粉碗里的咖啡粉压平压实。', 'Press the coffee flat and firm in the basket with a small hand press.', () => p('M10 22H50L45 40H15z') + p('M13 28H47L44 38H16z', 'cof') + r(16, 20, 28, 6, 2, 'mid') + r(26, 4, 8, 16, 3, 'dark')],
    ['coffee', /研磨/, /\bgrind (a|it|one|finer|coarser|is|too)|grind too|finer grind/i, '研磨粗细', 'Grind size', '咖啡粉颗粒的大小。越细，水流得越慢；越粗，水流得越快。', 'How big the coffee grains are. Finer slows the water, coarser speeds it up.', () => [[10, 16], [18, 26], [10, 30], [21, 14]].map(q => c(q[0], q[1], 5, 'cof')).join('') + Array.from({ length: 12 }, (_, i) => c(38 + i % 4 * 5, 14 + (i / 4 | 0) * 6, 1.700, 'cof')).join('')],
    ['coffee', /除垢|水垢/, /descal|\bscale\b/i, '除垢', 'Descale', '用专用清洁剂溶掉机器里的水垢。水垢是水留下的白色硬壳。', 'Dissolve scale, the hard white crust that water leaves inside, with a special cleaner.', () => s(bottle(20, 8), .8, -6, -2) + p('M36 38V24l5 5 5-7 5 6 5-4v14z', 'mid')],
    ['coffee', /电磁阀|三通阀/, /solenoid|three-way valve/i, '电磁阀', 'Solenoid valve', '机器里面的电控小开关，管放水和泄压。自己看不到，也不要自己拆。', 'An electric switch for water inside the machine. You cannot see it from outside, and it is not one to open yourself.', () => r(18, 16, 24, 18, 3) + r(23, 6, 14, 10, 2, 'dark') + p('M4 25h14M42 25h14', 'thick')],
    ['coffee', /喷嘴/, /\btip\b|nozzle/i, '喷嘴', 'Steam tip', '蒸汽棒最下面的小头，上面有出蒸汽的小孔。', 'The small end piece of the steam wand, with holes for the steam.', () => p('M30 2V22', 'thick') + p('M21 20h18l-4 18H25z', 'mid') + c(27, 32, 1.500, 'dark') + c(33, 32, 1.500, 'dark')],
    ['coffee', /漏电保护/, /gfci/i, '漏电保护插座', 'GFCI outlet', '带“测试”和“复位”小按钮的插座，发现漏电会自动断电。', 'An outlet with small TEST and RESET buttons that cuts the power if current leaks.', () => r(16, 2, 28, 40, 4) + p('M25 9v7M35 9v7M25 30v7M35 30v7') + r(24, 19, 12, 7, 1, 'red')],
    ['coffee', /刀盘/, /\bburrs?\b/i, '刀盘', 'Burr', '磨豆机里带齿的金属盘，把豆子磨碎。边缘很锋利。', 'The toothed metal ring in the grinder that crushes the beans. Its edges are sharp.', () => c(30, 22, 18, 'mid') + c(30, 22, 7) + p('M30 4v11M30 29v11M12 22h11M37 22h11')],
    ['car', /油尺/, /dipstick/i, '油尺', 'Dipstick', '插在发动机里的细长铁条，拔出来能看到油有多高。', 'A long thin stick in the engine. Pull it out to read the oil level.', () => c(9, 22, 6, 'act') + p('M15 22H50', 'thick') + p('M38 16v12M47 16v12') + r(38, 18, 9, 8, 1, 'oil')],
    ['car', /副水箱|冷却液/, /reservoir|coolant/i, '副水箱', 'Coolant reservoir', '引擎盖下半透明的壶，里面是带颜色的冷却液，侧面有上下标记。', 'The see-through bottle of coloured coolant under the hood, with two marks on its side.', () => r(16, 10, 30, 32, 5) + r(24, 4, 14, 6, 2, 'dark') + wave(18, 24, 26, 16, 'cool') + p('M38 18h8M38 34h8')],
    ['car', /OBD|读码器/, /OBD/, 'OBD2 读码器', 'OBD2 scanner', '插在车内接口上的小仪器，能读出车自己记下的故障代码。', 'A small tool that plugs into the car and reads the fault code it has stored.', () => r(28, 4, 26, 36, 4, 'dark') + r(32, 9, 18, 12, 2, 'glass') + p('M28 24H18', 'thick') + p('M4 16h14l-2 14H6z')],
    ['car', /正极|负极/, /positive|negative/i, '正极和负极', 'Positive and negative', '电瓶上的两个金属接头。正极标 +，负极标 −。', 'The two metal posts on a battery. Positive is marked +, negative −.', () => r(8, 14, 44, 26) + r(13, 8, 9, 6, 1, 'red') + r(38, 8, 9, 6, 1, 'dark') + t(18, 33, '+', 15) + t(42, 32, '−', 15)],
    ['car', /搭铁/, /ground point|bare metal/i, '搭铁点', 'Ground point', '车身上露出来的金属点，用来接负极线。位置看手册。', 'A bare metal point on the car for the negative cable. Your manual shows where.', () => p('M4 26h52v14H4z', 'mid') + c(30, 20, 9, 'dark') + p('M30 11V3', 'cable')],
    ['car', /螺母/, /\bnuts?\b/i, '车轮螺母', 'Wheel nuts', '把车轮固定在车上的那几颗大螺母。', 'The large nuts that hold the wheel on.', () => c(30, 44, 40, 'dark') + c(30, 44, 33) + [-42, 0, 42].map(a => g(30, 44, c(0, -22, 5, 'act') + c(0, -22, 1.500), 1, a)).join('')],
    ['car', /千斤顶/, /\bjack\b(?!-)/i, '千斤顶', 'Jack', '把车顶起来的工具。车只靠它撑着时，不要钻到车下。', 'The tool that lifts the car. Never go under a car held up only by a jack.', () => p('M10 38h40L30 20zM10 38l20-32 20 32') + r(22, 2, 16, 6, 1, 'act')],
    ['car', /发电机/, /alternator/i, '发电机', 'Alternator', '发动机带动的部件，开车时给电瓶充电。', 'Turned by the engine, it charges the battery while you drive.', () => c(30, 22, 17, 'mid') + c(30, 22, 7, 'dark') + p('M32 12l-6 11h8l-4 10', 'litl')],
    ['car', /四轮定位/, /alignment/i, '四轮定位', 'Alignment', '维修店把四个车轮的角度调正，让车走直。', 'A shop sets the angles of the wheels so the car runs straight.', () => r(20, 4, 20, 36, 5) + r(12, 6, 6, 12, 2, 'dark') + r(42, 6, 6, 12, 2, 'dark') + r(12, 26, 6, 12, 2, 'dark') + r(42, 26, 6, 12, 2, 'dark')],
    ['car', /内循环/, /recirc/i, '内循环', 'Recirculation', '只循环车里的空气，不吸外面的空气。按钮上是车里转圈的箭头。', 'Reuses the air inside the car. Its button shows an arrow looping inside a car.', () => s(car(0, 0, .62), 1, 1, 10) + p('M22 8q12-8 20 2M42 3v8h-8', 'go')],
    ['car', /三元催化/, /catalytic/i, '三元催化器', 'Catalytic converter', '排气管上净化废气的部件，坏了很贵。', 'Cleans the exhaust gas. It is costly to replace.', () => p('M4 22h12M44 22h12', 'thick') + r(16, 11, 28, 22, 9, 'mid')]
  ];
  const PIC = d => `<svg viewBox="0 0 120 100" aria-hidden="true">${d}</svg>`;
  const look = (cat, id, right) => { const l = LOOKS[cat] && LOOKS[cat][id]; return l ? PIC(l[right ? 1 : 0]) : ''; };
  const right = (cat, id, i) => { const l = LOOKS[cat] && LOOKS[cat][id]; return l ? l[2 + i] : ''; };
  const about = (cat, id, i) => (PART[cat] && PART[cat][id] || [])[i] || '';
  // The unusual words in one step, at most two. i = 0 Chinese, 1 English. kind = 'pod' or 'bean': on those machines "screen" is a display and a
  // "tip" is advice, so the parts of an espresso machine that share those words are left out.
  const UNLIKE = { pod: ['分水网', '喷嘴'], bean: ['分水网'] };
  const words = (cat, text, i, kind) => WORD.map(w => [w, w[0] === cat && !(UNLIKE[kind] || []).includes(w[3]) ? text.search(w[1 + i]) : -1]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]).slice(0, 2)
    .map(([w]) => ({ name: w[3 + i], text: w[5 + i], pic: `<svg viewBox="0 0 60 44" aria-hidden="true">${w[7]()}</svg>` }));
  // A step that sends the reader to another answer: the Chinese words that do so, and the answer to open.
  const GOTO = { coffee: [[/照“怎么除垢”做|^做一次除垢/, 'adescale'], [/照“怎么除垢”做|^做一次除垢/, 'pdescale'], [/清理上下两处刺针/, 'pneedle'], [/清洁程序。/, 'pclean'], [/照“冲泡组件怎么取、洗、装”做/, 'abrewer'], [/按“[^”]*不出[^”]*”检查/, 'noflow']], car: [[/照“搭电启动”/, 'jump'], [/照“冷却液不足”/, 'coolantlow'], [/按“爆胎或扎胎[^”]*”/, 'flat'], [/“[^”]*保险丝[^”]*”|保险丝步骤/, 'fuse'], [/照“保养时间表”/, 'due'], [/照“换几个轮胎”/, 'newtires']] };
  const next = (cat, zh, id, has = () => true) => { const x = (GOTO[cat] || []).find(q => q[1] !== id && has(q[1]) && q[0].test(zh)); return x ? x[1] : null; };
  // Warning lights, in the order the page offers them.
  const LAMPS = ['mil', 'oillight', 'battlight', 'overheat', 'tpms', 'brakelight', 'srs'];
  const api = { LOOKS, PART, WORD, LAMPS, look, right, about, words, next };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasLooks = api;
})(typeof self !== 'undefined' ? self : this);
