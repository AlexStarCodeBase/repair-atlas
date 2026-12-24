// Steps that each car's own manual describes in its own way: which switch, how many seconds, which cover. In our own words, with the page.
// 'problem/step': { manual: [page, what to do, how, what to do (English), how (English), drawing if it needs its own, then more pages and what they say if one is not enough] }. What a manual does not say is left out. cars-own.js puts them into the checks.
(function (root) {
  const CLEAR = ['手和头离开窗框，这时碰到东西也不会退回。', ' Keep hands and heads clear: the window will not back off meanwhile.'];
  const teach = (page, zh, en) => [page, '把这扇窗重新教一遍，再试一键升降。', zh + CLEAR[0], 'Teach this window its end points again, then try one-touch.', en + CLEAR[1]];
  // Makers that describe the same procedure in several manuals.
  const korea = p => teach(p, '通电。把窗升到关严，继续往上拉住开关至少 1 秒。', 'Turn the power on. Close the window and keep pulling the switch up for at least 1 more second.');
  const toyota = p => teach(p, '通电。拉住开关把窗升到关严，松手，再拉住 6 秒。按住开关降到底，多按 1 秒，松手，再按住 4 秒。最后拉住升到关严，多拉 1 秒。中途松手，就从头来。', 'Turn the power on. Hold the switch up until the window is shut, let go, then hold it up for 6 seconds. Hold it down until fully open plus 1 second, let go, then hold it down for 4 seconds. Last, hold it up until shut plus 1 second. If you let go halfway, start over.');
  const ford = (p, s, t) => teach(p, `整套要在 30 秒内做完。先关上窗。按住开关降到底，再多按${s}。拉住升到关严，再多拉${s}。降和升各再做一次。`, `Finish within 30 seconds. Shut the window. Hold the switch down until fully open and ${t} longer. Hold it up until shut and ${t} longer. Repeat the down and the up once more.`);
  const chrysler = p => teach(p, '通电，关好车门。拉住开关升到关严，再多拉 2 秒。按住开关降到底，再多按 2 秒。', 'Turn the power on and shut the door. Hold the switch up until shut plus 2 seconds. Then hold it down until fully open plus 2 seconds.');
  const gm = p => teach(p, '关好所有车门，通电。把窗降一点，再升到关严，继续拉住开关一小会儿。再降到底，继续按住一小会儿。', 'Shut all doors and turn the power on. Lower the window a little, raise it until shut and keep pulling the switch for a moment. Lower it fully and keep pressing for a moment.');
  const nissan = p => teach(p, '通电。先把窗降到一半以下。拉住开关升到关严，再多拉 3 秒以上，松手。其他窗也这样做。', 'Turn the power on. Lower the window more than halfway. Hold the switch up until shut and more than 3 seconds longer, then let go. Do the same for the other windows.');
  const TEACH = {
    elantra: korea(193), tucson: korea('5-59'), gv70: korea(216), ioniq5: korea('5-65'), sportage: korea(['kwin']),
    camry: toyota(181), rav4: toyota(167), corolla: toyota(117), lexrx: toyota(155), tacoma: toyota(173), bz4x: toyota(214), camryh: toyota(145), prius: toyota(156),
    f150om: ford(158, '几秒', 'a few seconds'), mache: ford(108, '几秒', 'a few seconds'), nautilus: ford(125, '几秒', 'a few seconds'), explorer: ford(117, ' 2 秒', '2 seconds'),
    durango: chrysler(61), pacifica: chrysler(85), ramom: chrysler(69), jeepl: teach(93, '通电。前窗：拉住开关升到关严，再多拉 3 秒。后窗的做法不同，看手册这一页。', 'Turn the power on. Front windows: hold the switch up until shut plus 3 seconds. The rear windows are reset in another way: see this page of the manual.'),
    silvom: gm(39), sierraom: gm(42), encom: gm(32), xt5om: gm(33), prologue: gm(28), sentra: nissan('2-78'), qx60: nissan('2-110'),
    outlander: teach('3-86', '启动车，关好车门。把窗降到底。拉住开关升到关严，再多拉 3 秒以上，松手。', 'Start the car and shut the door. Lower the window fully. Hold the switch up until shut and more than 3 seconds longer, then let go.'),
    rogue: teach('2-88', '关好车门，通电。拉住开关升到关严，松手，再拉住 5 秒。按住降到底，松手，再按住 5 秒。最后升到关严。', 'Shut the door and turn the power on. Hold the switch up until shut, let go, then hold it up for 5 seconds. Hold it down until fully open, let go, then hold it down for 5 seconds. Last, close the window.'),
    cx5: teach('3-38', '通电，先确认驾驶座的车窗锁没按下。把窗降到底。拉住开关升到关严，再多拉 2 秒。', 'Turn the power on and check that the window lock on the driver door is off. Lower the window fully. Hold the switch up until shut plus 2 seconds.'),
    outback: teach(141, '关好车门，通电。降到底，再按住 1 秒。升到关严，再拉住 1 秒。', 'Shut the door and turn the power on. Lower the window fully and hold the switch down 1 second. Raise it until shut and hold the switch up 1 second.'),
    xc60: teach(['vowin'], '先把窗升到关严。再用手动档位，把开关往关窗方向拨三次。', 'Shut the window fully first. Then move the switch toward closed three times, only as far as the manual (first) step.'),
    f60om: teach(81, '停稳，发动机开着。先把窗降到底。把开关拉到有阻力的位置，一直拉住。窗关上约 15 秒后会自己开关一两次，那时再松手。', 'Stand still with the engine running. Open the window fully. Pull the switch to the point where it resists and keep holding. About 15 seconds after it shuts, the window opens and closes by itself once or twice. Then let go.'),
    rivian: teach(448, '先在中控屏关掉车窗锁。把窗降到底，再按住 5 秒。升到关严，再拉住 5 秒。', 'Switch the window lock off on the center screen first. Lower the window fully and hold the switch down 5 more seconds. Raise it until shut and hold it up 5 more seconds.')
  };
  // The release for a lever that stays in Park with the brake pressed, only where the manual gives it to the owner. The car can roll as soon as it is out of Park.
  const free = (page, zh, en) => [page, '按手册的应急方法，手动解锁换挡杆。能换挡了吗？', '停在平地，先拉紧驻车制动，右脚一直踩住刹车。' + zh, 'Unlock the lever by hand, the way the manual gives for an emergency. Does it shift?', 'Be on level ground, set the parking brake first and keep your foot on the brake. ' + en];
  const honda = p => free(p, '关掉车。取出遥控器里的机械钥匙，尖端包上布，撬开换挡杆旁的小盖。钥匙插进孔里按住，同时按换挡杆上的按钮，换到 N。', 'Switch the car off. Take the metal key out of the remote, wrap its tip in cloth and lift the small cover by the lever. Push the key into the slot, hold it, press the lever button and move to N.');
  const FREE = {
    civic: honda(['cvshift']), accord: honda(['acshift']),
    elantra: free(306, '关掉车。小心掀起换挡杆底部的软套。用平口螺丝刀按住里面的解锁钮，同时移动换挡杆。', 'Switch the car off. Carefully lift the boot at the base of the lever. Hold the release inside with a flat screwdriver while you move the lever.'),
    sportage: free(['kshift'], '关掉车。小心掀起换挡杆底部的软套。平口螺丝刀伸进小孔往下按，同时移动换挡杆，再装回软套。', 'Switch the car off. Carefully lift the boot at the base of the lever. Press a flat screwdriver down in the small hole while you move the lever, then refit the boot.'),
    cx5: free('4-67', '用包了布的平口螺丝刀撬开换挡杆旁的小盖。螺丝刀伸进去往下按，同时按住换挡杆的按钮，再移动换挡杆。', 'Pry off the small cover by the lever with a flat screwdriver wrapped in cloth. Push the screwdriver down inside, hold the lever button and move the lever.'),
    outback: free(324, '关掉发动机。平口螺丝刀包上布，插进两条缝里往上撬，取下中间的托盘或无线充电板。按住里面的解锁处，同时移动换挡杆。', 'Switch the engine off. Wrap a flat screwdriver in cloth, put it in the two slits and lift, then take out the center tray or the wireless charger. Press the release under it while you move the lever.')
  };
  // Remote start: makers use three different button sequences. Where the manual gives none, the step stays general.
  const GAS = ['燃油车不要在关着门的车库里启动，废气会要命。', ' Never start an engine in a closed garage. The fumes kill.'], NONE = ['', ''];
  const keys = (page, zh, how, en, howEn, end = GAS, ...pic) => [page, zh, how + end[0], en, howEn + end[1], ...pic];
  const hyundai = (p, end) => keys(p, '走到离车 10 米以内，按一次锁车键。4 秒内按住远程启动键，按 2 秒以上。', '启动后 10 分钟内没有带钥匙上车，它会自己熄火。', 'Stand within 32 feet. Press lock once. Within 4 seconds, press remote start and keep it pressed for over 2 seconds.', 'It switches off by itself if nobody gets in with the key within 10 minutes.', end);
  const mopar = p => keys(p, '5 秒内按两次远程启动键，每次按下就松开。', '按完它会自己锁门，再启动。两次不要按得太急。', 'Press and release the remote start button twice within 5 seconds.', 'It locks the doors by itself, then starts. Do not rush the two presses.', GAS, 'rstwice');
  const fordKeys = (p, t, tEn) => keys(p, `按一次锁车键，再在${t}内按两次远程启动键。`, '响喇叭表示没有启动成功。', `Press lock once, then press the remote start button twice within ${tEn}.`, 'If the horn sounds, the start has failed.');
  const nissanKeys = p => keys(p, '按一次锁车键。5 秒内按住远程启动键，直到转向灯闪、尾灯亮。', '看不到车时，至少按住 2 秒。', 'Press lock once. Within 5 seconds, hold the remote start button until the turn signals flash and the tail lights come on.', 'If you cannot see the car, hold it for at least 2 seconds.');
  const gmTwice = (p, end) => keys(p, '按两次远程启动键。转向灯闪，就是收到了。', '远程启动时，停车灯会一直亮着。', 'Press the remote start button twice. The turn signals flash when the car has received it.', 'The parking lights stay on while it runs.', end, 'rstwice');
  const gmHold = p => keys(p, '按一次锁车键，马上按住远程启动键，直到转向灯闪。', '看不到车灯，就至少按住 4 秒。', 'Press lock once, then straight away hold the remote start button until the turn signals flash.', 'If you cannot see the lights, hold it for at least 4 seconds.');
  const ORDER = {
    elantra: hyundai(300), tucson: hyundai('5-10'), sportage: hyundai(['kremote']), ioniq5: hyundai('6-8', NONE),
    gv70: keys(153, '走到离车 10 米以内，按一次锁车键。4 秒内按住远程启动键。', '启动后 10 分钟内没有带钥匙上车，它会自己熄火。', 'Stand within 32 feet. Press lock once. Within 4 seconds, press remote start and keep it pressed.', 'It switches off by itself if nobody gets in with the key within 10 minutes.'),
    mdx: keys(445, '按一次锁车键，再按住发动机启动键。', '看遥控器：绿灯亮，是启动了；红灯闪，是离得太远，走近再按。', 'Press lock once, then the engine start button, and keep that one pressed.', 'Watch the remote: green means the engine runs, blinking red means you are out of range. Go closer and try again.'),
    accordh: keys(100, '按一次锁车键，再按住启动键。', '车灯先闪一次，成功后再闪六次。完全不闪，是离得太远，走近再按。', 'Press lock once, then press and hold the start button.', 'The lights flash once, then six times when it has worked. No flash means you are out of range. Go closer and try again.'),
    jeepl: mopar(41), durango: mopar(18), pacifica: mopar(25), ramom: mopar(23),
    f150om: fordKeys(183, ' 3 秒', '3 seconds'), explorer: fordKeys(130, '几秒', 'a few seconds'), nautilus: fordKeys(137, '几秒', 'a few seconds'),
    rogue: nissanKeys('3-21'), sentra: nissanKeys('3-18'), qx60: nissanKeys('3-19'),
    silvom: gmTwice(18), sierraom: gmTwice(21), prologue: gmTwice(13, NONE), xt5om: gmHold(14), encom: gmHold(15),
    outback: keys(315, '3 秒内按两次远程启动器上的按钮。', '它是单独的一个小遥控器，不是车钥匙。车收到后，喇叭响一声。喇叭响两声，是有东西没关好。', 'Press the button on the remote starter fob twice within 3 seconds.', 'This is a separate small fob, not the car key. The horn sounds once when the car has received it, and twice when a condition is not met.', GAS, 'rstwice')
  };
  // What clears the limit of one or two remote starts.
  const again = (page, zh, how, en, howEn) => [page, zh, how, en, howEn];
  const fordAgain = p => again(p, '进车正常启动一次，关掉，再试远程。', '最多连着远程启动两次，之后要这样才会恢复。', 'Start the car once from inside, switch it off, then try the remote again.', 'Only two remote starts in a row are allowed. This resets the count.');
  const nissanAgain = (p, n) => again(p, '关掉双闪。进车正常启动，开出去一小段，再试远程。', `远程启动用过${n[0]}后，车速要超过 7 公里/小时一次，才能再用。`, 'Switch the hazards off. Start the car from inside, drive a short way, then try the remote again.', `After ${n[1]} remote start${n[1] === 'one' ? '' : 's'}, the car has to be driven at 4 mph or more before it works again.`);
  const gmAgain = (p, m) => again(p, '关掉双闪。进车启动一次，关掉，再试远程。', `远程启动加起来最多 ${m} 分钟，用完就要这样才会恢复。`, 'Switch the hazards off. Start the car once from inside, switch it off, then try the remote again.', `Remote starts add up to ${m} minutes at most. After that, this resets it.`);
  const hondaAgain = p => again(p, '把另一把遥控器也带离车。进车正常启动一次，再试远程。', '车里有别的遥控器，或已经远程启动过两次，都不会启动。', 'Take any second remote away from the car. Start the car once from inside, then try the remote again.', 'It will not start with another remote in the car, or after two remote starts.');
  const AGAIN = {
    f150om: fordAgain(184), explorer: fordAgain(130), nautilus: fordAgain(137), rogue: nissanAgain('3-22', ['一次', 'one']), sentra: nissanAgain('3-18', ['两次', 'two']), qx60: nissanAgain('3-19', ['两次', 'two']), prologue: gmAgain(13, 60), silvom: gmAgain(18, 30), sierraom: gmAgain(21, 30),
    accordh: hondaAgain(100), crv: hondaAgain(['hremote']), civic: hondaAgain(['cvremote']), accord: hondaAgain(['acremote']),
    jeepl: [41], durango: [18], pacifica: [26], ramom: [23], xt5om: [15], encom: [15]
  };
  const fordMenu = p => [p, '在中控屏选“车辆”→“远程启动设置”，打开远程启动。', '用手机启动的，再看应用有没有和车配对。', 'On the center screen, choose Vehicle, then Remote Start Setup, and switch remote start on.', 'If you use a phone, check that the app is still paired with the car.'];
  // The parking brake: one kind for each car, and which way the switch goes.
  const down = (page, zh = '', en = '') => [page, '通电，用力踩住刹车，按下驻车制动开关。红灯灭了吗？', '电子的，按下是松开，往上拉是拉紧。' + zh, 'With the power on, press the brake pedal hard and press the parking brake switch down. Did the red light go out?', 'It is electric: press down to release, pull up to set.' + en, 'pbdown'];
  const shutAll = p => down(p, '仪表提示关门或系安全带，就先照做。', ' If the dash asks you to shut a door or buckle up, do that first.');
  // One press sets it and the next one releases it, so only the red light tells which of the two happened.
  const toggle = (page, zh = '', en = '') => [page, '通电，用力踩住刹车，按一下驻车制动开关。红灯灭了吗？', '这款车拉紧和松开都是按一下。以红灯为准：灯亮是拉紧，灯灭是松开。' + zh, 'With the power on, press the brake pedal hard and press the parking brake switch once. Did the red light go out?', 'On this car one press sets it and the next press releases it. Go by the red light: on means set, off means released.' + en, 'pbtoggle'];
  const gmBrake = (p, how = down) => how(p, '如果黄色的驻车制动灯也亮着，就一直按住开关，直到红灯灭。', ' If the amber parking brake light is on too, keep holding the switch until the red light goes out.');
  const PARK = {
    rav4: down(214), corolla: down(143), lexrx: down(205), tacoma: down(223), bz4x: down(245), camryh: down(187), prius: down(193),
    elantra: shutAll(322), gv70: shutAll(329), ioniq5: shutAll('6-26'), sportage: down(['kepb']),
    crv: down(['hepb']), civic: down(['cvepb']), accord: down(['acepb']), accordh: down(105),
    mdx: [568, '通电，用力踩住刹车，把驻车制动开关往上拉。红灯灭了吗？', '这款车的方向和多数车相反：往上拉是松开，按下是拉紧。', 'With the power on, press the brake pedal hard and pull the parking brake switch up. Did the red light go out?', 'This car works the other way round from most: pull up to release, press to set.', 'pbutton'],
    glc: [222, '通电，用力踩住刹车，拉一下驻车制动的拉柄。红灯灭了吗？', '这款车拉是松开，推是拉紧。', 'With the power on, press the brake pedal hard and pull the parking brake handle. Did the red light go out?', 'On this car, pull to release and push to set.', 'pbpull'],
    jeepl: down(138), pacifica: toggle(126), ramom: down(120), durango: [92, '启动车，用力踩住刹车，再踩一下驻车制动踏板，感觉松开了就抬脚。红灯灭了吗？', '这款车的驻车制动是脚踩的，在左脚那边。', 'Start the car, press the brake pedal hard, then push the parking brake pedal once more and lift your foot when it gives. Did the red light go out?', 'This car has a foot-operated parking brake, on the left.', 'pbpedal'],
    f150om: down(293), explorer: down(221), nautilus: down(228), rogue: down('5-27'), qx60: down('5-26'), outlander: down('6-20'),
    sentra: ['5-23', '用力踩住刹车，挂 P，松开驻车制动。红灯灭了吗？', '脚踩的：再用力踩一下，它就弹起。手拉的：先提一点，按住按钮，再放到底。', 'Press the brake pedal hard, shift to P and release the parking brake. Did the red light go out?', 'Foot type: press it firmly once more and it lets go. Hand lever: pull up slightly, hold the button and lower it fully.', 'pbpedal'],
    tucson: shutAll('6-30'), cx5: down('4-101', '没踩住刹车，按了也不会松开。', ' It does not let go unless the brake pedal is pressed.'), outback: down(340), f60om: down(110),
    mache: down(198), silvom: gmBrake(241, toggle), sierraom: gmBrake(245, toggle), xt5om: gmBrake(207, toggle), encom: gmBrake(206), prologue: gmBrake(170, toggle)
  };
  // Stuck in snow or mud: how to switch off the traction control only, and keep the stability control.
  const rock = (page, zh, how, en, howEn) => [page, zh + '再慢慢前后挪。出来了吗？', how + '车前后不要站人。出来后马上再打开。', en + ' Then rock the car gently. Are you out?', howEn + ' Keep people away from the front and back. Switch it on again as soon as you are out.'];
  const quick = (page, key, extra = NONE) => rock(page, `停稳，短按一下 ${key} 键。`, extra[0] || '短按只关牵引力控制。', `Stop, then press the ${key} button briefly.`, extra[1] || 'A short press switches off the traction control only.');
  const threeSec = ['短按只关牵引力控制。按住 3 秒以上，会连防侧滑一起关掉。', 'A short press switches off the traction control only. Holding it for more than 3 seconds switches off the stability control as well.'];
  const seconds = ['短按只关牵引力控制。按住几秒，会连防侧滑一起关掉。', 'A short press switches off the traction control only. Holding it for a few seconds switches off the stability control as well.'];
  const untilBeep = p => rock(p, '按住 VSA OFF 键，听到“嘀”一声再松开。', '先开着它试，出不来再关。', 'Keep VSA OFF pressed until it beeps.', 'Try with it on first. Switch it off only if that fails.');
  const chryslerRock = p => rock(p, '按一下 ESC OFF 键。左右转方向盘，清开前轮周围。', '在 D 和 R 之间换挡，油门轻踩。每来回 5 次，挂 N 怠速 1 分钟，免得变速箱过热。', 'Press the ESC OFF button. Turn the steering wheel both ways to clear the front tires.', 'Shift between D and R with a light foot. After every 5 cycles, idle in N for 1 minute so that the transmission does not overheat.');
  const nissanRock = p => rock(p, '在仪表菜单的“VDC 设置”里关掉 VDC。左右转方向盘，清开前轮周围。', '在 R 和 D 之间换挡，换挡前先松油门。试几次还不行，就叫拖车。', 'Switch VDC off under "VDC Setting" in the dash menu. Turn the steering wheel both ways to clear the front tires.', 'Shift between R and D, letting go of the gas before each shift. If a few tries fail, call a tow truck.');
  const STUCK = {
    camry: quick(324, 'VSC OFF'), corolla: quick(226, 'VSC OFF'), tacoma: quick(425, 'VSC OFF'), camryh: quick(318, 'VSC OFF'), prius: quick(346, 'VSC OFF'), bz4x: quick(389, 'VSC OFF'), rav4: quick(320, 'VSC OFF', threeSec), lexrx: quick(368, 'VSC OFF', threeSec),
    elantra: quick(332, 'ESC OFF', threeSec), tucson: quick('6-38', 'ESC OFF', threeSec), gv70: quick(336, 'ESC OFF', threeSec), ioniq5: quick('6-32', 'ESC OFF'), sportage: quick(['kesc'], 'ESC OFF', threeSec),
    f150om: quick(306, 'OFF', seconds), explorer: quick(227, 'OFF', seconds),
    mache: rock(211, '停稳，按仪表台上的防滑键。', '只关牵引力控制，防侧滑还开着。', 'Stop, then press the traction control switch on the instrument panel.', 'This switches off the traction control only. The stability control stays on.'),
    nautilus: rock(239, '关好驾驶座车门，启动车。在中控屏的“控制”菜单里，关掉牵引力控制。', '这款车没有单独的按键。', 'Shut the driver door and start the car. In the controls menu on the screen, switch traction control off.', 'This car has no separate button.'),
    jeepl: chryslerRock(315), durango: chryslerRock(271), pacifica: chryslerRock(261), ramom: chryslerRock(331), sentra: nissanRock('6-15'), qx60: nissanRock('6-18'),
    rogue: rock('5-166', '在仪表菜单的“VDC 设置”里，选“系统”，关掉 VDC。', '开着它，踩到底发动机也不出力。', 'Under "VDC Setting" in the dash menu, choose "System" and switch VDC off.', 'With it on, the engine holds back even with the pedal to the floor.'),
    mdx: untilBeep(480), civic: untilBeep(['cvvsa']), crv: untilBeep(['hvsa']),
    accord: rock(['acvsa'], '在仪表的菜单里关掉 VSA。', '先开着它试，出不来再关。', 'Switch VSA off in the dash menu.', 'Try with it on first. Switch it off only if that fails.'),
    cx5: rock('4-111', '按一下 TCS OFF 键。', '不要一直按着：按住 10 秒以上，它又会自己打开。', 'Press the TCS OFF switch once.', 'Do not keep holding it: after 10 seconds or more it comes back on by itself.'),
    outback: rock(333, '按一下防侧滑的 OFF 键。', '只在陷住时才关。', 'Press the Vehicle Dynamics Control OFF switch.', 'Switch it off only when you are stuck.'),
    silvom: quick(244, 'OFF', ['短按只关牵引力控制。轮子还在空转时按没有用，先停下来。', 'A short press switches off the traction control only. It does nothing while the wheels are spinning, so stop first.']), sierraom: quick(247, 'OFF'), xt5om: quick(209, 'OFF'), encom: quick(208, 'OFF', ['短按只关牵引力控制。轮子还在空转时按没有用，先停下来。', 'A short press switches off the traction control only. It does nothing while the wheels are spinning, so stop first.']),
    prologue: rock(174, '在中控屏选“控制”→“驾驶”→“牵引力控制”，关掉它。', '只关牵引力控制，不要选连防侧滑一起关的那一项。', 'On the screen, choose Controls, Drive, Traction Control and switch it off.', 'Choose traction control only, not the option that switches off the stability control as well.')
  };
  // The manual says the same as the general step: only the page is named.
  const same = o => Object.fromEntries(Object.entries(o).map(([man, page]) => [man, [page]]));
  const SHUT = same({ elantra: 300, jeepl: 41, durango: 18, pacifica: 26, ramom: 23, f150om: 183, explorer: 130, nautilus: 137, rogue: '3-22', silvom: 17, sierraom: 20, xt5om: 15, encom: 15, accordh: 100, crv: ['hremote'], civic: ['cvremote'], accord: ['acremote'], outback: 316 });
  const ROLL = same({ rav4: 372, tacoma: 505, bz4x: 445, prius: 392, elantra: 186, tucson: '5-48', gv70: 204, ioniq5: '5-55', pacifica: 60, ramom: 44, explorer: 156, nautilus: 167, f150om: 213, outlander: '3-68', outback: 232, silvom: 137, sierraom: 141, xt5om: 115, encom: 119, mache: 143, prologue: 111 });
  // Start-stop: when this car keeps its engine running, what a new battery needs, and what the light means.
  const idle = (page, zh, en, ...more) => [page, '发动机热了以后，按下面的条件再停一次。', zh, 'With the engine warm, meet the conditions below and stop once more.', en, undefined, ...more];
  const NEXT = p => [p, '不停机的条件接着写在这一页。', 'The list of conditions goes on here.'];
  const HOOD30 = p => [p, '开着引擎盖启动过，启停就不工作。这一页写了怎么恢复。', 'Starting with the hood open keeps start-stop off. This page shows how to get it back.'];
  const toyotaIdle = (page, zh, en, ...more) => idle(page, `踩紧刹车，系好安全带，关好驾驶座门，关掉前挡除雾。${zh}如果是开着引擎盖启动的，先关好盖，熄火等 30 秒以上再启动。`, `Press the brake firmly, buckle up, shut the driver door and switch the windshield defogger off. ${en}If you started with the hood open, shut it, switch off, wait at least 30 seconds and start again.`, ...more);
  const hondaIdle = (page, zh, en, ...more) => idle(page, `空调不要设在 Hi 或 Lo，风量调小。${zh}两次停车之间要开到 5 公里/小时以上。如果是开着引擎盖启动的，先熄火，关好盖再启动。`, `Do not leave the climate control on Hi or Lo, and turn the fan down. ${en}Go above 3 mph between two stops. If you started with the hood open, switch off, shut it and start again.`, ...more);
  const HTEMP = ['电瓶在 5°C 以下时也不停机。', 'It also stays on while the battery is at 41°F or colder. '];
  const koreaIdle = (page, zh, en, ...more) => idle(page, `系好安全带，关好驾驶座门和引擎盖。停车前方向盘不要转过半圈。${zh}`, `Buckle up and shut the driver door and the hood. Turn the steering wheel less than half a turn before you stop. ${en}`, ...more);
  const chryslerIdle = (page, zh, en) => idle(page, `先看仪表的 Stop/Start 页面，它写着现在的状态。常见的原因：刹车踩得不够紧，除雾开着，方向盘打着，上次停车后没开到 8 公里/小时。${zh}`, `Look at the Stop/Start screen in the dash first: it shows the state of the system. Common reasons: brake not pressed hard enough, full defrost, wheel turned, or not above 5 mph since the last stop. ${en}`);
  const ACC = ['自适应巡航开着时也不停机。', 'It also stays on with adaptive cruise set.'];
  const nissanIdle = (page, next) => idle(page, '启动后要先开一段。踩紧刹车，方向盘摆正。关掉前挡和后窗除雾，风量不要开到最大。引擎盖要在启动前关好。', 'Drive a little after starting. Press the brake firmly with the wheel straight. Switch the front and rear defrosters off and do not run the fan at its highest speed. The hood must be shut before you start.', NEXT(next));
  const gmIdle = page => idle(page, '系好安全带，关好车门和引擎盖，把空调调小。上次停车以后要开起来一段。有的驾驶模式下不停机，换回普通模式试。', 'Buckle up, shut the doors and the hood and turn the climate control down. Get up to speed between two stops. Some drive modes keep the engine on, so try the normal one.');
  const WARM = {
    rav4: toyotaIdle(306, '不要用雪地或多地形模式。', 'Leave snow and Multi-terrain modes off. ', HOOD30(307)), tacoma: toyotaIdle(305, '不要用四驱（4H、4L）、后差速锁和拖车模式。', 'Leave 4H, 4L, the rear differential lock and tow/haul mode off. ', HOOD30(306)), lexrx: toyotaIdle(297, '', '', NEXT(298), HOOD30(299)),
    civic: hondaIdle(['cvidle'], HTEMP[0] + '运动模式下也不停机。', HTEMP[1] + 'It stays on in SPORT mode too. '), crv: hondaIdle(['hidle'], HTEMP[0] + '雪地模式下也不停机。', HTEMP[1] + 'It stays on in SNOW mode too. '), accord: hondaIdle(['acidle'], ...HTEMP),
    mdx: hondaIdle(475, '电瓶在 -10°C 以下，或用雪地、运动、升高模式时，也不停机。', 'It also stays on with the battery at 14°F or colder, and in SNOW, SPORT or LIFT mode. ', NEXT(476)),
    elantra: koreaIdle(338, '', '', NEXT(339)), tucson: koreaIdle('6-49', '两次停车之间要开到 5 公里/小时以上。A 是白色，就是条件不够，不是故障。', 'Go above 3 mph between two stops. A white A means that the conditions are not met. It is not a fault.'), gv70: koreaIdle(356, '两次停车之间要开到 8 公里/小时以上。', 'Go above 5 mph between two stops.'), sportage: koreaIdle(['kidle'], '仪表上有时会写出不停机的原因。', 'On some cars the dash shows the reason.'),
    jeepl: chryslerIdle(152, '', ''), durango: chryslerIdle(104, ...ACC), pacifica: chryslerIdle(135, ...ACC), ramom: idle(145, '踩紧刹车。关好车门和引擎盖，系好安全带。关掉前挡除雾、拖车模式和低速四驱。空调还没把车里调到设定的温度时，也不停机。仪表的 Stop/Start 页面写着现在的状态。', 'Press the brake firmly, shut the doors and the hood and buckle up. Switch full defrost, TOW/HAUL and 4WD LOW off. It also stays on until the cabin reaches the set temperature. The Stop/Start screen in the dash shows the state.'),
    rogue: nissanIdle('5-180', '5-181'), sentra: nissanIdle('5-138', '5-139'), qx60: nissanIdle('5-178', '5-179'),
    cx5: idle('4-13', '方向盘摆正，手不要用力扶着它。踩住刹车，慢慢停，不要急刹。仪表上的 i-stop 黄灯不能亮着。', 'Keep the steering wheel straight and do not lean on it. Hold the brake and stop gently, not hard. The amber i-stop light must be off.'),
    outback: idle(349, '方向盘摆正不动，刹车踩到底，不要急刹。关掉后窗除雾和 X-MODE，出风不要选前挡除雾。系好安全带，关好驾驶座门和引擎盖。', 'Keep the wheel straight and still, press the brake fully and do not brake hard. Switch the rear defogger and X-MODE off and do not aim the air at the windshield. Buckle up and shut the driver door and the hood.'),
    f60om: idle(107, '方向盘摆正。引擎盖要锁好。车里还没到设定的温度、刚倒过车、走走停停，都不停机。', 'Keep the wheel straight and the hood latched. It also stays on until the cabin reaches the set temperature, right after reversing and in stop-and-go traffic.'),
    glc: idle(181, '停在停车标志前、前车又走了、方向盘打得多，发动机都会继续转。要确认，就停稳后踩住刹车挂 P。', 'The engine stays on at a stop sign, when the car ahead moves off again, or with the wheel turned sharply. To check, stop, hold the brake and shift to P.'),
    silvom: gmIdle(218), sierraom: gmIdle(222), xt5om: gmIdle(195), encom: gmIdle(196)
  };
  const learn = (page, zh, en) => [page, '让车停着休息，重新认识新电瓶。', zh, 'Leave the car parked so that it learns the new battery.', en];
  const koreaLearn = (page, z, e) => learn(page, `熄火停 4 小时左右，不要通电。然后把发动机启动、熄火${z}，再开出去试。`, `Leave it switched off for about 4 hours. Then start and stop the engine ${e} and go for a drive.`);
  const SETTLE = { elantra: koreaLearn(340, ' 2 到 3 次', '2 to 3 times'), sportage: koreaLearn(['kidlefix'], ' 2 到 3 次', '2 to 3 times'),
    ...Object.fromEntries([['tucson', '6-53'], ['gv70', 360]].map(([man, p]) => [man, learn(p, '熄火，拔掉后来加装的导航、行车记录仪等。停 4 小时，然后把发动机启动、熄火 3 到 4 次，再开出去试。', 'Switch off and unplug add-ons such as a dash cam. Wait 4 hours, then start and stop the engine 3 to 4 times and go for a drive.')])),
    lexrx: [299, '正常开，累计开满一小时左右再看。', '换过或断过电瓶后，车会先给电瓶补充电，最长约一小时，这时启停不工作。', 'Drive as usual for about an hour in all, then check again.', 'After a battery change or disconnection the car first tops the battery up for as long as an hour, and start-stop waits.'],
    ...same({ rav4: 306, tacoma: 306, rogue: '5-181', sentra: '5-139', qx60: '5-179', cx5: '4-13', outback: 349, silvom: 218, sierraom: 222, xt5om: 195, encom: 196 }) };
  const fordIdle = page => [page, '看启停按键上有没有亮着 OFF。亮着，就再按一次。', '关掉只管这一次，下次启动会自己打开。图标是灰色、划掉的，不是被关了，是现在的条件不合适。', 'See whether OFF is lit in the start-stop button. If it is, press it once more.', 'Switching it off lasts for one drive only. A gray, crossed-out symbol does not mean off. It means that the conditions are not right just now.'];
  const PRESS = { f150om: fordIdle(249), explorer: fordIdle(177), nautilus: [192, '熄火，重新启动，再开一段。', '用按键关掉只管这一次，下次启动会自己打开。图标是灰色、划掉的，不是被关了，是现在的条件不合适。', 'Switch off, start again and drive for a while.', 'Switching it off with the button lasts for one drive only. A gray, crossed-out symbol does not mean off. It means that the conditions are not right just now.', undefined, [193, '灰色、划掉的图标表示现在不能用，不是被关掉。', 'A gray, crossed-out symbol means not available just now, not switched off.']], ...same({ mdx: 474, civic: ['cvidle'], crv: ['hidle'], accord: ['acidle'], rav4: 305, sportage: ['kidleoff'] }) };
  // Driver assistance paused: where this car's radar and camera sit, so that the right spot gets cleaned. Rear = what a blind spot or rear warning asks for.
  const REAR = ['提示是盲点或后方的，就擦后保险杠两角。', ' For a blind spot or rear warning, clean the rear bumper corners.'];
  const eyes = (page, [zh, en], rear = REAR, zhMore = '', enMore = '', ...more) => [page, `停好车，擦干净${zh}，和车内后视镜前面那块挡风玻璃。`, `雷达和摄像头就在这两处。用软布和清水。${zhMore}${rear[0]}`, `Park, then clean ${en} and the patch of windshield ahead of the inside mirror.`, `The radar and the camera sit there. Wipe with a soft cloth and plain water. ${enMore}${rear[1].trim()}`.trim(), undefined, ...more];
  const BADGE = ['车头的车标', 'the badge on the front'], LOWER = ['车头下格栅的正中', 'the middle of the lower front grille'], GRILL = ['车头的格栅', 'the front grille'], NOSE = ['车头和前保险杠', 'the nose and the front bumper'], NOREAR = ['', ''];
  const JET = ['不要用高压水直冲车标。', 'Do not aim a pressure washer at the badge. '];
  const toyotaEyes = (page, wash, spot = BADGE, ...more) => eyes(page, spot, REAR, ...(spot === BADGE ? JET : ['不要用高压水直冲。', 'Do not aim a pressure washer at it. ']), [wash, '洗车时水不要直冲雷达。这一页写了雷达在哪里。', 'Water must not be aimed at the radar when washing. This page says where it is.'], ...more);
  const CAMERA = p => [p, '这一页画了前面的摄像头和雷达在哪里。', 'This page shows where the front camera and the radar are.'];
  const COVER = ['车头的雷达盖', 'the radar cover in the nose'];
  const chryslerEyes = page => eyes(page, LOWER, REAR, '提示写着 Wipe Front Radar 的，擦格栅；写着 Clean Front Windshield 的，擦玻璃。', 'If the message says Wipe Front Radar, it is the grille. If it says Clean Front Windshield, it is the glass. ');
  const gmEyes = page => eyes(page, ['整个车头', 'the whole front of the car'], NOREAR);
  const EYES = {
    camry: toyotaEyes(249, 443), camryh: toyotaEyes(210, 368), corolla: toyotaEyes(163, 262), prius: toyotaEyes(217, 401), tacoma: toyotaEyes(245, 514), lexrx: toyotaEyes(231, 424, BADGE, CAMERA(230)), rav4: toyotaEyes(235, 381, COVER), bz4x: toyotaEyes(262, 452, COVER, CAMERA(261)),
    mdx: eyes(490, BADGE, NOREAR), crv: eyes(['hsense'], BADGE, NOREAR), accord: eyes(['acsense'], BADGE, NOREAR), accordh: eyes(235, GRILL, REAR, '不要用溶剂或抛光粉。', 'No solvents or polish. '), cx5: eyes('4-239', BADGE),
    elantra: eyes(528, GRILL), tucson: eyes('7-142', GRILL), gv70: eyes(395, NOSE, REAR, '', '', [396, '雷达附近的保险杠不能贴东西。', 'Nothing may be stuck on the bumper near the radar.']), ioniq5: eyes('7-158', NOSE), sportage: eyes(['ksense'], COVER),
    f150om: eyes(402, LOWER, NOREAR), mache: eyes(278, LOWER, NOREAR), nautilus: eyes(313, LOWER, NOREAR), explorer: eyes(238, NOSE, REAR),
    jeepl: chryslerEyes(158), durango: chryslerEyes(111), pacifica: chryslerEyes(142),
    silvom: gmEyes(293), sierraom: gmEyes(296), xt5om: gmEyes(233), encom: gmEyes(229), prologue: gmEyes(199),
    rogue: eyes('5-138', NOSE), sentra: eyes('5-102', ['车头的车标和前保险杠', 'the badge and the front bumper']), qx60: eyes('5-139', NOSE), outlander: eyes('6-116', COVER), glc: eyes(226, NOSE), rivian: eyes(225, ['前保险杠正中', 'the middle of the front bumper']),
    // One place only: these have the camera at the mirror, and the manual names no radar in the nose.
    civic: [['cvsense'], '停好车，擦干净车内后视镜前面那块挡风玻璃，里外都看。', '管这些功能的摄像头在后视镜后面。用软布和清水，不要碰镜头。', 'Park, then clean the patch of windshield ahead of the inside mirror. Look at both sides of the glass.', 'The camera for these functions sits behind the mirror. Wipe with a soft cloth and plain water, and do not touch the lens.'],
    f60om: [173, '停好车，擦干净车内后视镜前面那块挡风玻璃。', '摄像头装在后视镜旁边。用软布和清水。', 'Park, then clean the patch of windshield ahead of the inside mirror.', 'The camera sits by the mirror. Wipe with a soft cloth and plain water.'],
    ramom: [152, '停好车，擦干净挡风玻璃正中、车内后视镜前面那一块。', '提示写着 Wipe Front Radar，也是擦这里：这款车的传感器在挡风玻璃上，不在格栅里。提示是盲点的，擦尾灯，传感器在尾灯里。', 'Park, then clean the middle of the windshield, just ahead of the inside mirror.', 'Do this even if the message says Wipe Front Radar: on this truck that sensor sits at the windshield, not in the grille. For a blind spot message, clean the tail lights: those sensors sit inside them.', undefined, [279, '盲点监测的传感器装在尾灯里。', 'The blind spot sensors sit inside the tail lights.']]
  };
  // Gearbox too hot: most makers want the engine left running, which people do not expect.
  const idling = (page, zh = '挂 P', en = 'shift to P', zh2 = '', en2 = '') => [page, `停在安全的地方，${zh}，发动机开着，不要熄火，等提示消失。`, `这款车的手册要求怠速降温。${zh2}提示没消失就不要开。`, `Stop in a safe place, ${en}, leave the engine running and wait for the message to clear.`, `The manual for this car says to cool it at idle. ${en2}Do not drive while the message is on.`];
  const chryslerHot = page => idling(page, '挂 P 或 N', 'shift to P or N', '可以把转速稍微提高一点。灯亮着硬开，油会沸腾溢出，可能着火。', 'You may hold the engine slightly above idle. Driving on with the light on can make the fluid boil over and catch fire. ');
  const cvtHot = page => [page, '停在安全的地方，等它凉下来，再慢慢开一小段。', '提示 CVT hot 时，车会自己减小动力，保护变速箱。踩油门没劲，先不用当成坏了。', 'Stop in a safe place, let it cool, then drive a short way gently.', 'With the CVT hot message the car cuts its own power to protect the gearbox. Weak pull at that moment does not mean that something broke.'];
  const toyotaHot = (page, zh, en) => [page, '停在安全的地方，挂 P，等提示消失。', zh, 'Stop in a safe place, shift to P and wait for the message to clear.', en];
  const seen = ['提示消失以后，也请经销商检查一次。这款车的手册这样要求。', 'Have a dealer check the car even after it clears. The manual for this car asks for that.'];
  const COOL = { elantra: idling(314), tucson: idling('6-23'), gv70: idling(324), silvom: idling(226), sierraom: idling(230), encom: idling(203), xt5om: idling(203), outback: idling(169), jeepl: chryslerHot(123), durango: chryslerHot(81), rogue: cvtHot('2-34'), sentra: cvtHot('2-31'),
    tacoma: toyotaHot(216, '消失了就可以接着开。一直不消失，就联系经销商，不要硬开。', 'Once it clears you can drive on. If it stays, call a dealer and do not drive.'), corolla: toyotaHot(137, ...seen), lexrx: toyotaHot(198, ...seen) };
  // Power steering that protects itself after a lot of turning on the spot.
  const toyotaRest = page => [page, '不要再打方向，关掉车，等 10 分钟，再试一次。', '原地来回打方向多了，助力会发热，自己变弱。凉下来就恢复。', 'Stop turning the wheel, switch the car off, wait 10 minutes and try again.', 'After a lot of turning on the spot the assist gets hot and weakens itself. It comes back once cool.'];
  const HOLD = ['不要把方向盘打到底再用力顶住。', 'Do not hold the wheel hard against its end stop.'];
  const REST = { camry: toyotaRest(327), camryh: toyotaRest(320), corolla: toyotaRest(228), rav4: toyotaRest(321), lexrx: toyotaRest(369), tacoma: toyotaRest(427), prius: toyotaRest(348), bz4x: toyotaRest(391),
    accordh: [25, '停几分钟，不要转方向盘，再试一次。', '慢速时一直打方向，或打到底顶着不放，助力会发热变弱。凉了就恢复。常这样做会伤到它。', 'Leave the wheel alone for a few minutes, then try again.', 'Turning a lot at low speed, or holding it at the end stop, heats the assist and weakens it. It recovers once cool. Doing this often can damage it.'],
    ...same({ rogue: '5-161', qx60: '5-164', outlander: '6-133', cx5: '7-25' }) };
  // Lights inside: how long they may stay on, and the button that keeps them on or off.
  const after = (page, zh, en) => [page, '关好门，锁车，在外面等一会儿。灯灭了吗？', zh, 'Shut the doors, lock the car and wait outside for a while. Did the light go out?', en];
  const toyotaLight = page => after(page, '忘了关，熄火 20 分钟后车也会自己关掉。过了 20 分钟还亮，才是有问题。', 'If you forget it, the car switches it off 20 minutes after it is turned off. Only a light that stays on longer is a fault.');
  const koreaLight = (page, n, open) => after(page, `用遥控器锁车，约 5 秒就灭。只关门，约 ${n} 分钟后灭。有门开着，要 ${open} 分钟。`, `Locked with the remote, it goes out in about 5 seconds. With the doors only shut it takes about ${n} minutes, and with a door open ${open} minutes.`);
  const hondaLight = page => after(page, '关门后约 30 秒灭。有一扇门没关好，要 15 分钟左右才灭。', 'With every door shut it goes out in about 30 seconds. With a door ajar it takes about 15 minutes.');
  const tenLight = page => after(page, '忘了关，熄火 10 分钟后车也会自己关掉。', 'If you forget it, the car switches it off 10 minutes after it is turned off.');
  const DOME = { camry: toyotaLight(408), camryh: toyotaLight(340), corolla: toyotaLight(244), rav4: toyotaLight(347), lexrx: toyotaLight(396), tacoma: toyotaLight(462), prius: toyotaLight(368), bz4x: toyotaLight(418), elantra: koreaLight(223, 20, 40), tucson: koreaLight('5-92', 10, 40), gv70: koreaLight(254, 20, 25), ioniq5: koreaLight('5-95', 20, 25),
    mdx: hondaLight(212), accordh: hondaLight(143), civic: hondaLight(['cvlight']), accord: hondaLight(['aclight']), durango: tenLight(45), pacifica: tenLight(65), ramom: tenLight(50), prologue: tenLight(117) };
  const defeat = page => [page, '按一下车顶控制台上的 Dome Defeat 键。', '按下它，门开着灯也不亮。旁边的 Dome ON 键按着没弹起，灯就一直亮。', 'Press Dome Defeat, one of the buttons above the front seats.', 'It keeps the lights off even with a door open. If the Dome ON button next to it is on, the lights stay on.'];
  const fordLight = page => [page, '按一下车顶控制台上“全部车内灯”的键，再按一次。', '这个键会把所有车内灯一起打开。', 'Press the button for all interior lamps on the overhead console, then press it again.', 'That button switches every lamp inside on together.'];
  const KNOB = { jeepl: defeat(75), ramom: defeat(50), f150om: fordLight(156), explorer: fordLight(112), mache: fordLight(106), nautilus: fordLight(120),
    silvom: [147, '按一下车顶控制台上灯旁边的 OFF 键。', '键上的小灯亮，门开着车内灯也不亮。再按一次就恢复。', 'Press the OFF button by the dome lamp in the overhead console.', 'While its small light is on, the lamps stay off even with a door open. Press again to undo it.'],
    sierraom: [151, '按一下车顶控制台上灯旁边的 OFF 键。', '键上的小灯亮，门开着车内灯也不亮。再按一次就恢复。', 'Press the OFF button by the dome lamp in the overhead console.', 'While its small light is on, the lamps stay off even with a door open. Press again to undo it.'],
    f60om: [157, '按住车内灯的键约 3 秒。', '短按只是开关一次，按住才会一直关着。', 'Hold the button for the interior lights for about 3 seconds.', 'A short press only switches them once. Holding it keeps them off.'] };
  // Seat belts: the child-seat lock of the passenger belts, a belt stuck when wound in, and one that winds in slowly.
  const BELT = same({ camry: 32, camryh: 31, corolla: 29, rav4: 31, tacoma: 33, lexrx: 28, prius: 33, bz4x: 35, accordh: 30, mdx: 40, civic: ['cvbelt'], crv: ['hbelt'], accord: ['acbelt'], elantra: 43, tucson: '3-25', gv70: 70, ioniq5: '3-39', sportage: ['kbelt'], rogue: '1-18', sentra: '1-16', qx60: '1-22', outlander: '2-16', cx5: '2-28', outback: 57,
    encom: 47, xt5om: 49, silvom: 55, sierraom: 59, prologue: 43, explorer: 42, f150om: 69, mache: 44, nautilus: 52, jeepl: 273, durango: 232, pacifica: 215, ramom: 295, rivian: 65 });
  const TUG = same({ accordh: 82, mdx: 42, civic: ['cvbuckle'], crv: ['hbuckle'], accord: ['acbuckle'], elantra: 41, tucson: '3-24', gv70: 68, ioniq5: '3-25', rogue: '1-17', sentra: '1-15', qx60: '1-22', outlander: '2-16', cx5: '2-28', encom: 49, xt5om: 50, silvom: 57, sierraom: 61, prologue: 45 });
  const loop = page => [page, '用干净的干布，擦掉安全带上方导环里的灰。', '导环积了灰，带子会收得很慢。顺便把拧住的带子理顺。', 'Wipe the dirt out of the loop above the seat with a clean, dry cloth.', 'Dirt in that loop makes the belt wind in slowly. Straighten the belt too if it is twisted.', 'beltwash'];
  const WASH = { ...same({ accordh: 83, mdx: 46, civic: ['cvbeltcare'], crv: ['hbeltcare'], accord: ['acbeltcare'], outlander: '10-4', cx5: '2-27' }), rogue: loop('1-20'), sentra: loop('1-18'), qx60: loop('1-25') };
  // Emissions test: how the check engine light tells that the self-tests are done, and the drive that finishes them.
  const ON = ['不踩刹车按启动键，让仪表全亮，但不启动发动机。故障灯过一会儿闪了吗？', 'With your foot off the brake, press the start button until the dash lights up, without starting the engine. Does the check engine light blink after a while?'];
  const blink = (page, zh, en) => [page, ON[0], zh, ON[1], en];
  const hondaBlink = page => blink(page, '亮几秒后自己灭，是自检做完了。闪 5 下，是还没做完。', 'If it goes out after a few seconds, the self-tests are done. Five blinks mean they are not.');
  const nissanBlink = page => blink(page, '它先一直亮 20 秒。接着闪 10 秒，是自检还没做完。不闪，是做完了。', 'It stays on for 20 seconds first. If it then blinks for 10 seconds, the self-tests are not done. No blinking means they are.');
  const chryslerBlink = page => blink(page, '看约 15 秒。接着闪约 10 秒，是自检还没做完。一直亮着不闪，是做完了。', 'Watch for about 15 seconds. If it then flashes for about 10 seconds, the self-tests are not done. Staying on without flashing means they are.');
  const BLINK = { civic: hondaBlink(['cvsmog']), accord: hondaBlink(['acsmog']), crv: hondaBlink(['hsmog']), crvh: hondaBlink(['chsmog']), mdx: hondaBlink(737), accordh: blink(393, '亮 15 到 20 秒后灭，是自检做完了。闪 5 到 10 下，是还没做完。', 'If it goes out after 15 to 20 seconds, the self-tests are done. Five to ten blinks mean they are not.'),
    rogue: nissanBlink('10-32'), sentra: nissanBlink('10-22'), qx60: nissanBlink('10-34'), outlander: nissanBlink('11-30'), jeepl: chryslerBlink(132), durango: chryslerBlink(87), pacifica: chryslerBlink(118), ramom: chryslerBlink(115) };
  const LOOP = ['照手册的顺序开一次，让车把自检做完。', 'Do the drive from the manual once, so that the car finishes its self-tests.'], MILD = ['气温要在 4 到 35 °C。', 'It has to be 40 to 95 °F outside.'];
  const gasLoop = (page, off) => [page, LOOP[0], `油加到约四分之三，停够 6 小时。在室外启动，怠速 20 秒，再在 P 挡保持 2000 转约 3 分钟。然后上高速，时速 50 到 60 英里开 20 分钟，不用巡航，中间有 90 秒油门不动。再在市区开 10 分钟，熄火停 ${off} 分钟。${MILD[0]}`,
    LOOP[1], `Fill the tank to about three quarters and leave the car off for 6 hours. Start it outdoors, idle 20 seconds, then hold 2,000 rpm in P for about 3 minutes. Drive 20 minutes on a highway at 50 to 60 mph without cruise control, with 90 seconds on a steady pedal. Add 10 minutes in town, then switch off for ${off} minutes. ${MILD[1]}`];
  const hybridLoop = (page, zh, en) => [page, LOOP[0], `油加到约四分之三，${zh}停够 6 小时。然后上高速，时速 50 到 60 英里开 20 分钟，不用巡航，中间有 90 秒油门不动。再在市区开 10 分钟，关掉车停 40 分钟。${MILD[0]}`,
    LOOP[1], `Fill the tank to about three quarters${en} and leave the car off for 6 hours. Drive 20 minutes on a highway at 50 to 60 mph without cruise control, with 90 seconds on a steady pedal. Add 10 minutes in town, then switch off for 40 minutes. ${MILD[1]}`];
  const usual = (page, zh, en) => [page, '像平常一样开几天，再去检。', zh, 'Drive as you normally do for some days, then go for the test.', en];
  const RIG = ['四驱款要先告诉检测站：不能上只转两个轮子的测功机，会伤车。', 'With all-wheel drive, tell the station first: a dynamometer that turns only two wheels can damage the car.'];
  const gmDays = page => usual(page, '刚换过电瓶、电瓶没过电，或刚修过，都会这样。去之前看一眼：打开电源不启动时，故障灯要亮；启动后要灭。', 'A new or drained battery or a recent repair causes this. Look before you go: the check engine light has to come on with the power on and go out once the engine runs.');
  const chryslerDays = page => usual(page, '刚修过、电瓶没过电或换过，就会这样。开几天后，再看一次灯闪不闪。', 'A recent repair or a drained or new battery causes this. After some days, check again whether the light flashes.');
  const awdDays = page => usual(page, '刚断过电瓶或刚修过，就会这样。' + RIG[0], 'A disconnected battery or a recent repair causes this. ' + RIG[1]);
  const MILES = { civic: gasLoop(['cvsmog'], 30), accord: gasLoop(['acsmog'], 40), crvh: hybridLoop(['chsmog'], '', ''), accordh: hybridLoop(393, '先开 10 分钟，其中一次到 50 英里以上，再', ', drive 10 minutes and reach 50 mph once,'),
    mdx: [738, '照手册的顺序开一次，让车把自检做完。', '两种发动机的步骤不同：3.5 升看第 738 页，3.0 升看第 739 页。都要停够 6 小时，再在高速和市区各开一段。', 'Do the drive from the manual once, so that the car finishes its self-tests.', 'The two engines differ: page 738 for the 3.5 L and page 739 for the 3.0 L. Both need 6 hours switched off, then a highway part and a city part.'],
    silvom: gmDays(119), sierraom: gmDays(123), encom: gmDays(102), xt5om: gmDays(101), jeepl: chryslerDays(132), durango: chryslerDays(87), pacifica: chryslerDays(118), ramom: chryslerDays(115), rogue: awdDays('10-32'), qx60: awdDays('10-34'), outlander: awdDays('11-29'),
    outback: usual(308, '刚断过或换过电瓶，就会这样。要先告诉检测站这是四驱车：不能上只转两个轮子的测功机，会伤变速箱。', 'A disconnected or new battery causes this. Tell the station first that the car has all-wheel drive: a dynamometer that turns only two wheels ruins the transmission.') };
  // Toyota: a light set off by a loose cap does not clear at once.
  const slowCap = page => [page, '看油箱盖密封圈有没有裂，再把盖子拧紧，接着开。', '灯不会马上灭。开了几次还亮，存下的故障码要再开 40 次以上才会清掉。', 'Check the fuel cap seal for cracks, tighten the cap and keep driving.', 'The light does not go out at once. If it is still on after several trips, the stored code needs 40 or more trips to clear.'];
  const CAP = { camry: slowCap(454), camryh: slowCap(377), corolla: slowCap(270), rav4: slowCap(390), tacoma: slowCap(523), lexrx: slowCap(432), prius: slowCap(409) };
  // The wrong grade is already in the tank: how much it matters in this car. ok = the grade this car lives on, so a lower one means 85 or 86.
  const LOWG = ['已经加了低标号，跑得正常吗？', 'The lower grade is in the tank. Does the car run normally?'];
  const grade = (page, zh, en) => [page, LOWG[0], zh, LOWG[1], en];
  const fine = (page, zh = '', en = '') => grade(page, `这台车加 87 号就够，加了 87 就没有加错。若加的是 85 或 86，手册不允许：不要急加速，尽早加满 87 或更高的。${zh}`, `87 is all this car needs, so 87 is not a mistake. 85 or 86 is below what the manual allows: no hard acceleration, and top up with 87 or higher soon.${en}`);
  const knock = p => fine(p, '一直有敲击声会伤发动机。', ' Knocking that does not stop can damage the engine.'), high = p => fine(p, '高原地区的“普通汽油”常常就是 85。', ' At high altitude, "regular" is often 85.');
  const gmV8 = p => grade(p, '2.7 升和 5.3 升发动机加 87 就对了。6.2 升 V8 加了 87 也能开，只是力气小一些，不用放油。下次加 91。', '87 is right for the 2.7L and 5.3L. The 6.2L V8 can run on 87 too, with less power, so there is no need to drain it. Use 91 next time.');
  const GRADE = { ...Object.fromEntries(Object.entries({ camry: 590, camryh: 491, corolla: 373, rav4: 496, tacoma: 629, prius: 528, cx5: '3-26' }).map(([k, p]) => [k, knock(p)])), ...Object.fromEntries(Object.entries({ explorer: 180, f150om: 253, outback: 304 }).map(([k, p]) => [k, high(p)])),
    ...Object.fromEntries(Object.entries({ accordh: 116, crv: ['hspec'], accord: ['accspec'], crvh: ['chspec'], elantra: 677, tucson: '9-75', sportage: ['kcap'], rogue: '10-4', sentra: '10-4', outlander: '11-3', encom: 237, pacifica: 313, nautilus: 398 }).map(([k, p]) => [k, fine(p)])),
    silvom: [...gmV8(301), undefined, [302, '这一页写了 6.2 升 V8 该加几号，加了 87 会怎样。', 'This page covers the 6.2L V8: the grade it wants and what 87 does.']], sierraom: gmV8(305),
    civic: grade(['civspec'], '自动挡（CVT）加 87 就对了。手动挡要 91：低于 87 会伤发动机，加了 87 就轻踩油门，下次加 91。', '87 is right with the automatic (CVT). The manual-gearbox models want 91: with 87 in the tank go easy, and use 91 next time. Below 87 can damage the engine.'),
    xt5om: grade(242, '3.6 升发动机加 87 就对了。2.0 升加了 87 也能开，只是力气小一些，不用放油。下次加 91。', '87 is right for the 3.6L. The 2.0L can run on 87 too, with less power, so there is no need to drain it. Use 91 next time.'),
    jeepl: grade(414, '2.0 升和 3.6 升发动机加 87 就对了。5.7 升建议 89，加了 87 也可以，不用放油。', '87 is right for the 2.0L and 3.6L. The 5.7L prefers 89 but accepts 87, so there is no need to drain it.'),
    ramom: grade(394, '3.6 升发动机加 87 就对了。5.7 升建议 89，加了 87 也可以。6.2 升只能加 91：不要急加速，尽早加满 91。', '87 is right for the 3.6L. The 5.7L prefers 89 but accepts 87. The 6.2L takes only 91: no hard acceleration, and top up with 91 soon.'),
    durango: grade(330, '3.6 升发动机加 87 就对了。5.7 升建议 89，加了 87 也可以。更大的高性能发动机必须加 91：不要急加速，尽早加满 91。', '87 is right for the 3.6L. The 5.7L prefers 89 but accepts 87. The larger performance engines require 91: no hard acceleration, and top up with 91 soon.'),
    qx60: grade('10-4', '建议加 91，但加了 87 也能开，只是力气小一些，不用放油。下次加 91。', '91 is recommended, but it can run on 87 with less power, so there is no need to drain it. Use 91 next time.'),
    gv70: grade(8, '建议加 91。低一些会没力、更费油。不要急加速，下次加 91。', '91 is recommended. Less costs power and fuel economy. No hard acceleration, and use 91 next time.'),
    mdx: grade(31, '建议加 91。加了 87 到 90，偶尔有敲击声、力气小一些，下次加 91。低于 87 会伤发动机，尽早加满 91。', '91 is recommended. With 87 to 90, expect some knocking and less power, and use 91 next time. Below 87 can damage the engine: top up with 91 soon.'),
    f60om: grade(259, '建议加 91，最低 87，所以加了 87 也能开。John Cooper Works 款建议 93，最低 91。加低了，尽早加满高标号。', '91 is recommended and 87 is the minimum, so 87 will do. John Cooper Works models: 93 recommended, 91 minimum. If it is below that, top up with a higher grade soon.'),
    lexrx: grade(532, '这台车要 91 或更高，低于 91 可能伤发动机。不要急加速，尽早加满 91。', 'This car needs 91 or higher, and less can damage the engine. No hard acceleration, and top up with 91 soon.') };
  const api = { STEPS: { 'wrongfuel/gentle': GRADE, 'smog/blink': BLINK, 'smog/miles': MILES, 'smog/cap': CAP, 'belt/slow': BELT, 'belt/tug': TUG, 'belt/wash': WASH, 'window/teach': TEACH, 'shift/free': FREE, 'remotestart/order': ORDER, 'remotestart/flash': AGAIN, 'remotestart/closed': SHUT, 'remotestart/menu': { f150om: fordMenu(183), explorer: fordMenu(130), nautilus: fordMenu(137), mache: fordMenu(120) }, 'parkbrake/press': PARK, 'slip/stuck': STUCK, 'garage/roll': ROLL, 'gearbox/cool': COOL, 'steering/rest': REST, 'domelight/wait': DOME, 'domelight/knob1': KNOB, 'assist/clean': EYES, 'startstop/warm': WARM, 'startstop/settle': SETTLE, 'startstop/press': PRESS, 'startstop/swap': same({ mdx: 473, civic: ['cvidle'], crv: ['hidle'], accord: ['acidle'], outback: 349, tucson: '6-53' }) },
    WHY: { 'wrongfuel/gentle': ['标号低一点要不要紧，要看发动机。这一页写了这款车最低能加几号。', 'Whether a lower grade matters depends on the engine. This page gives the lowest one this car accepts.'], 'remotestart/order': ['每个牌子的按法不同，按错了车不会启动。这一页写了这款车的按法。', 'Each maker uses its own button sequence, and the wrong one does nothing. This page gives the one for this car.'], 'slip/stuck': ['陷在雪或泥里，防滑系统会收住动力。这一页写了怎么关掉它。', 'In snow or mud the system holds the power back. This page shows how to switch it off.'],
      'window/teach': ['电瓶断过电，或一键升降不灵，手册给了重新设置的办法。', 'After a dead battery, or when one-touch stops, the manual gives this way to reset it.'], 'shift/free': ['踩住刹车还是离不开 P，手册给了这个应急解锁。', 'If the lever stays in Park with the brake pressed, the manual gives this emergency release.'] } };
  if (typeof module !== 'undefined') module.exports = api; else root.CarSteps = api;
})(typeof self !== 'undefined' ? self : this);
