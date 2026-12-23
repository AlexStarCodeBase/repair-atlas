// Steps that each car's own manual describes in its own way: which switch, how many seconds, which cover. In our own words, with the page.
// 'problem/step': { manual: [page, what to do, how, what to do (English), how (English)] }. What a manual does not say is left out. cars-own.js puts them into the checks.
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
    mini: teach(81, '停稳，发动机开着。先把窗降到底。把开关拉到有阻力的位置，一直拉住。窗关上约 15 秒后会自己开关一两次，那时再松手。', 'Stand still with the engine running. Open the window fully. Pull the switch to the point where it resists and keep holding. About 15 seconds after it shuts, the window opens and closes by itself once or twice. Then let go.'),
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
  const api = { STEPS: { 'window/teach': TEACH, 'shift/free': FREE },
    WHY: { 'window/teach': ['电瓶断过电，或一键升降不灵，手册给了重新设置的办法。', 'After a dead battery, or when one-touch stops, the manual gives this way to reset it.'], 'shift/free': ['踩住刹车还是离不开 P，手册给了这个应急解锁。', 'If the lever stays in Park with the brake pressed, the manual gives this emergency release.'] } };
  if (typeof module !== 'undefined') module.exports = api; else root.CarSteps = api;
})(typeof self !== 'undefined' ? self : this);
