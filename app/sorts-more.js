// More guided checks for sorts.js: problems of every car and of every machine with a portafilter that are met less often.
// The facts are those of the plain answers in cars-more.js, cars-daily.js and models.js; the reasons are in relations.js.
// A check that was not done never becomes the reason for a cause: "not done" has no cause of its own, and what is left over at the end is marked "all".
(function (root) {
  const checks = ({ ask, act, four, flow, to, yes, no, asis, DUNNO, CANNOT, FIXED, STILL, HOT }) => {
    const NOTSURE = (zh, en) => ['unsure', zh, en];
    // The last step for something electric: its fuse, where the car has the steps for one, and otherwise the shop.
    const blown = (part, why, what, end) => act('fuse', 'fusesame', why, [`关掉车，查${what[0]}的保险丝。断了就换同样安培数的。`, '下面有步骤。换了又断，就不要再换。', `Switch the car off and check the ${what[1]} fuse. If it has blown, fit one with the same amp rating.`, 'The steps are below. If the new one blows too, stop there.'],
      [to(yes('换了，好了', 'Replaced, and it works'), 'solved', '保险丝断了', 'a blown fuse'), to(asis('保险丝没断，没有换', 'The fuse was not blown, so nothing was changed'), end[0], end[1], end[2]), to(no('换了，还是不行', 'Replaced, still not working'), end[0], end[1], end[2])], { list: 'fuse' });

    const CARS = {
      slip: () => flow(['dash', '灯在这里亮', 'The light is here'], 'lamp', {
        lamp: four('dash', ['grip.flash', 'grip.off'], ['打滑灯是什么样子？', '图案是一辆小车，后面两道弯线。', 'What does the slip light do?', 'It shows a small car with two wavy lines behind it.'],
          [to(['flash', '路滑时闪几下', 'It flashes on slippery roads'], 'ease'), to(['off', '旁边写着 OFF', 'It says OFF beside it'], 'press'), to(['on', '不写 OFF，一直亮', 'Always on, without OFF'], 'brakes'), to(NOTSURE('没有灯，但车打滑', 'No light, but the car slips'), 'tread')], ['skidlamp', 'skidoff', 'warnlamp', 'mudwheel']),
        ease: act('dash', 'skidlamp', 'grip.flash', ['松一点油门，开慢一点。灯不闪了吗？', '轮子打滑时闪，是系统在帮你。', 'Ease off and slow down. Has it stopped flashing?', 'It flashes while a wheel slips, because the system is helping you.'],
          [to(yes('不闪了', 'Yes, it stopped'), 'solved', '路滑，系统在工作，是正常的', 'a slippery road and the system at work, which is normal'), to(no('干路上也常闪', 'It flashes on dry roads too'), 'tread')]),
        press: act('dash', 'skidbtn', 'grip.off', ['按一下同样图案的按键。灯灭了吗？', '按键多半在仪表旁边或中间。', 'Press the button with the same symbol. Is the light out?', 'It is usually beside the dash or in the middle.'],
          [to(yes('灭了', 'Yes'), 'solved', '有人把它关掉了', 'a system that someone had switched off'), to(no('还亮着', 'No, still on'), 'brakes')]),
        brakes: ask('dash', 'warnlamp', 'grip.on', ['刹车灯也亮着吗？', '还在开，就先停到安全的地方再看。', 'Is a brake light on as well?', 'If you are driving, stop somewhere safe before you look.'],
          [to(yes('亮着', 'Yes'), 'tow', '刹车系统可能也有故障。不要再开，叫拖车', 'a fault that may also affect the brakes. Do not drive it, have it towed'), to(no('没有', 'No'), 'restart'), to(DUNNO, 'tow', '没排除刹车故障。先不要开，叫拖车', 'a brake fault that has not been ruled out. Do not drive it, have it towed')]),
        restart: act('dash', 'startpress', 'grip.on', ['停稳，关掉车再启动。灯灭了吗？', '刚启动时亮几秒是自检。', 'Stop, switch the car off and start again. Is the light out?', 'A few seconds at start-up is the self-test.'],
          [to(yes('灭了', 'Yes'), 'solved', '系统临时停用过一次。再亮就要读故障码', 'a system that shut down once. If it comes back, have the code read'), to(no('还亮着', 'No, still on'), 'hand', '防滑系统停用了。可以慢点开，尽快读故障码', 'a traction system that has shut down. Drive gently and have the code read soon')]),
        tread: ask('tire', 'treadbar', 'grip.tread', ['轮胎花纹快磨平了，或气不够吗？', '花纹磨到和沟里的小横条一样高，就是磨平了。', 'Is the tread almost gone, or are the tires low on air?', 'Tread level with the small bars in the grooves is worn out.'],
          [to(yes('是', 'Yes'), 'hand', '轮胎抓不住路。花纹磨平就换，气不够就充到车门框标签上的数值', 'tires that cannot grip. Replace worn ones, and fill low ones to the label in the door frame'), to(no('都正常', 'No, both fine'), 'stuck'), to(DUNNO, 'stuck')]),
        stuck: act('dash', 'skidoff', 'grip.stuck', ['陷在雪或泥里，就按 OFF 键关掉防滑，慢慢前后挪。出来了吗？', '车前后不要站人。出来后马上再打开。', 'If you are stuck in snow or mud, press the OFF button and rock the car gently. Are you out?', 'Keep people away from the front and back. Switch it on again as soon as you are out.'],
          [to(yes('出来了', 'Yes'), 'solved', '地面太滑', 'ground too slippery to grip'), to(no('还陷着', 'No, still stuck'), 'hand', '轮子抓不住地。不要一直踩，叫道路救援', 'wheels that find no grip. Do not keep spinning them, call roadside help'), to(CANNOT('没陷住，平时也滑', 'Not stuck, it just slips'), 'hand')])
      }),
      foggy: () => flow(['body', '起雾', 'Mist here'], 'side', {
        side: ask('body', 'glassin', 'mist.damp', ['用手指在玻璃里面抹一下。雾是在里面吗？', '还在开、看不清，就先停到安全的地方。', 'Wipe the inside of the glass with a finger. Is the mist on the inside?', 'If you are driving and cannot see, stop somewhere safe first.'],
          [to(['in', '在里面', 'Yes, inside'], 'clear'), to(['out', '在外面', 'No, outside'], 'warm'), to(DUNNO, 'clear')]),
        warm: act('dash', 'nocold', 'mist.cold', ['不要用最冷的风对着玻璃吹，再开一下雨刮。变清楚了吗？', '很潮湿的天气，冷玻璃的外面会起雾。', 'Keep the coldest air off the glass and run the wipers once. Is it clear?', 'In very humid weather, cold glass mists on the outside.'],
          [to(yes('清楚了', 'Yes'), 'solved', '冷风把玻璃吹得太凉', 'cold air on the glass'), to(no('还是起雾', 'No, still misty'), 'clear')]),
        clear: act('dash', 'defrost', 'mist.damp', ['按前挡除雾键，风量开大，打开 A/C，关掉内循环。', 'A/C 能除湿，冬天也有用。', 'Press the front defrost button, turn the fan up, switch the A/C on and recirculation off.', 'A/C dries the air, in winter too.'],
          [to(yes('清楚了', 'It is clear'), 'solved', '车里湿气太重', 'damp air in the car'), to(no('还是起雾', 'Still misty'), 'mats')]),
        mats: act('body', 'mats', 'mist.wet', ['收走湿脚垫、湿衣服，再除一次雾。', '车里有水，雾会一直回来。', 'Take out wet mats and clothes, then clear the glass again.', 'With water in the car, the mist keeps coming back.'],
          [to(yes('不起雾了', 'It stays clear'), 'solved', '车里有湿的东西', 'wet things in the car'), to(no('很快又起雾', 'It mists again'), 'air')]),
        air: ask('cabin', 'airweak', ['mist.wet', 'mist.damp'], ['地板是湿的，或出风很小吗？', '掀开脚垫摸一下。', 'Is the floor wet, or is the airflow weak?', 'Lift the mats and feel underneath.'],
          [to(['wet', '地板湿', 'The floor is wet'], 'goto:wetfloor'), to(['weak', '出风很小', 'Weak airflow'], 'goto:cabinfilter'), to(NOTSURE('都不是，或不确定', 'Neither, or not sure'), 'hand', '空调除不了湿。请维修店检查空调', 'an AC that no longer dries the air. Have a shop check it', 'all')])
      }),
      phone: () => flow(['dash', '连不上', 'No link here'], 'what', {
        what: ask('dash', 'usbphone', 'link.stuck', ['是手机连不上，还是整个屏幕都没反应？', '请停好车再弄。', 'Is it only the phone, or does the whole screen not respond?', 'Park before you try anything.'],
          [to(['phone', '只有手机连不上', 'Only the phone'], 'how'), to(['screen', '整个屏幕没反应', 'The whole screen'], 'reboot'), to(DUNNO, 'reboot')]),
        reboot: act('dash', 'startpress', 'link.stuck', ['挂 P，关掉车，打开再关上车门，等屏幕全黑几分钟，再启动。', '软件卡住了，这样多半能好。', 'Shift to P, switch off, open and close the door, wait a few minutes until the screen is dark, then start again.', 'This usually clears software that has frozen.'],
          [to(FIXED, 'solved', '软件卡住了', 'frozen software'), to(['link', '屏幕好了，手机连不上', 'Screen fine, phone still not'], 'how'), to(['no', '屏幕还是没反应', 'The screen is still dead'], 'hand', '车上的屏幕或它的软件。请经销商检查，并问有没有软件更新', 'the car\'s screen or its software. Have a dealer check it and ask about an update')]),
        how: ask('dash', 'btpair', 'link.how', ['你用蓝牙还是数据线？', '无线 CarPlay 也算蓝牙。', 'Do you use Bluetooth or a cable?', 'Wireless CarPlay counts as Bluetooth.'],
          [to(['bt', '蓝牙', 'Bluetooth'], 'bt'), to(['wire', '数据线', 'A cable'], 'wire'), to(DUNNO, 'bt')]),
        bt: act('dash', 'btpair', 'link.how', ['手机打开蓝牙，关掉飞行模式。车上的音源选蓝牙，音量调大。', '再把手机重启一次。', 'Turn Bluetooth on and airplane mode off in the phone. Choose Bluetooth as the source in the car and turn the volume up.', 'Then restart the phone.'],
          [to(FIXED, 'solved', '蓝牙没开，或音源没选对', 'Bluetooth being off, or the wrong source'), to(STILL, 'pair')]),
        wire: act('dash', 'usbphone', 'link.cable', ['换一根能传数据的线，插到标着手机图案或 CarPlay 的口。', '有的线和有的口只能充电。', 'Use a cable that carries data, in the port marked with a phone or CarPlay symbol.', 'Some cables and some ports only charge.'],
          [to(FIXED, 'solved', '线或插口只能充电', 'a cable or port that only charges'), to(STILL, 'pair')]),
        pair: act('dash', 'btpair', 'link.how', ['在手机和车机里都删掉对方，再重新配对。', '手机弹出的权限都选允许。', 'Delete the car from the phone and the phone from the car, then pair again.', 'Allow every permission the phone asks for.'],
          [to(FIXED, 'solved', '旧的配对出错了', 'an old pairing that had gone wrong'), to(STILL, 'update')]),
        update: act('dash', 'app', 'link.stuck', ['更新手机系统和车机软件，再试一次。', 'iPhone 还要看“屏幕使用时间”有没有禁用 CarPlay。', 'Update the phone and the car\'s software, then try again.', 'On an iPhone, also check that Screen Time does not block CarPlay.'],
          [to(FIXED, 'solved', '软件太旧，或 CarPlay 被禁用', 'old software, or CarPlay being blocked'), to(STILL, 'other')]),
        other: ask('dash', 'app', 'link.how', ['换一部手机，连得上吗？', '借家人的手机试一次。', 'Does another phone connect?', 'Borrow one and try once.'],
          [to(yes('连得上', 'Yes'), 'hand', '你的手机有问题，车是好的。找手机售后', 'your phone, not the car. Ask the phone\'s support'), to(no('也连不上', 'No'), 'hand', '车上的屏幕或它的软件。请经销商检查，并问有没有软件更新', 'the car\'s screen or its software. Have a dealer check it and ask about an update'), to(NOTSURE('没有别的手机', 'No other phone'), 'hand')])
      }),
      camera: () => flow(['body', '镜头在这里', 'The lens is here'], 'look', {
        look: ask('dash', 'camlens', 'cam.dirt', ['倒车画面是看不清，还是完全没有？', '没修好之前，倒车先绕车看一圈，再看后视镜并回头看。', 'Is the picture blurry, or is there none at all?', 'Until it is fixed, walk around the car first, then use the mirrors and look over your shoulder.'],
          [to(['blur', '看不清', 'Blurry'], 'wipe'), to(['black', '黑屏或蓝屏', 'Black or blue'], 'restart'), to(DUNNO, 'wipe')]),
        wipe: act('body', 'camlens', 'cam.dirt', ['用软湿布擦后牌照上方或尾门拉手旁的小镜头。', '不要用硬东西刮冰雪。', 'Wipe the small lens above the rear plate or by the trunk handle with a soft damp cloth.', 'Do not scrape off ice or snow.'],
          [to(yes('看得清了', 'It is clear'), 'solved', '镜头脏了', 'a dirty lens'), to(no('还是不行', 'No better'), 'restart')]),
        restart: act('dash', 'startpress', 'cam.stuck', ['停好车，关掉车，等几分钟再启动，挂倒挡看。', '踩住刹车再挂倒挡，车后不要有人。', 'Park, switch off, wait a few minutes, start again and select reverse.', 'Hold the brake while you select reverse, with nobody behind the car.'],
          [to(yes('有画面了', 'The picture is back'), 'solved', '屏幕软件卡住了', 'screen software that had frozen'), to(STILL, 'recall')]),
        recall: act('body', 'recall', 'cam.recall', ['用车架号查召回。倒车影像的召回很常见。', '车架号在挡风玻璃左下角。', 'Look up recalls with the VIN. Camera recalls are common.', 'The VIN is at the lower corner of the windshield on the driver\'s side.'],
          [to(['yes', '有召回', 'There is one'], 'hand', '有召回，由经销商免费修', 'a recall, which a dealer fixes for free'), to(['no', '没有', 'None'], 'lid'), to(CANNOT('没查', 'Not checked'), 'lid')]),
        lid: ask('body', 'record', 'cam.wire', ['开关尾门时，画面会变吗？', '请人看着屏幕，你慢慢开关尾门。', 'Does the picture change when the trunk lid moves?', 'Have someone watch the screen while you move the lid slowly.'],
          [to(yes('会变', 'Yes'), 'hand', '尾门里的线多半断了', 'a wire in the lid that has probably broken'), to(no('不变，一直没有', 'No, always the same'), 'hand', '摄像头、屏幕或接线。告诉维修店画面一直没有，开关尾门也不变', 'the camera, the screen or the wiring. Tell the shop that moving the lid changes nothing'), to(DUNNO, 'hand')])
      }),
      alarm: o => flow(['body', '一直响', 'It keeps going'], 'stop1', {
        stop1: act('key', 'alarmoff', 'siren.stop', o.card ? ['用手机、钥匙卡或遥控器开锁。停了吗？', '先让它停下来，再找原因。', 'Unlock the car with your phone, key card or fob. Has it stopped?', 'Stop it first, then look for the reason.'] : ['按遥控器的开锁键。没停，再按一次红色喇叭键。停了吗？', '先让它停下来，再找原因。', 'Press unlock on the fob. If it goes on, press the red horn button once. Has it stopped?', 'Stop it first, then look for the reason.'],
          [to(['quiet', '停了', 'Yes'], 'shut'), to(no('还在响', 'No, still going'), 'start')]),
        start: act('dash', 'startpress', 'siren.stop', o.card ? ['换另一把钥匙进车，踩住刹车挂挡。停了吗？', '手机不行就用钥匙卡。', 'Get in with another key, hold the brake and shift out of Park. Has it stopped?', 'If the phone does not work, use the key card.'] : ['用钥匙进车，踩住刹车启动。停了吗？', '遥控器没电，就把它贴近启动按键再按。', 'Get in with the key, hold the brake and start the car. Has it stopped?', 'With a flat fob, hold it against the start button and press.'],
          [to(['quiet', '停了', 'Yes'], 'shut'), to(no('还在响', 'No, still going'), 'hand', '警报系统或钥匙没被认出来。请经销商或道路救援处理', 'the alarm system, or a key the car does not recognize. Call a dealer or roadside help')]),
        shut: act('body', 'doorshut', 'siren.door', ['把每扇门、后备箱和引擎盖重新关严，再锁车。还会自己响吗？', '没关严的那一个，常会反复触发它。', 'Shut every door, the trunk and the hood again firmly, then lock. Does it still go off?', 'One that is not fully shut often sets it off again and again.'],
          [to(yes('不响了', 'No, it is quiet'), 'solved', '有一扇门或盖子没关严', 'a door or lid that was not fully shut'), to(no('还会自己响', 'Yes, it still does'), 'empty')]),
        empty: act('body', 'kidcar', 'siren.inside', ['让人和宠物都下车，关好车窗和天窗，再锁。还会响吗？', '车里有动静，或车窗开着，也会触发。', 'With every person and pet out and all windows shut, lock the car. Does it still go off?', 'Movement inside or an open window can trigger it.'],
          [to(yes('不响了', 'No, it is quiet'), 'solved', '车里有动静，或车窗没关', 'movement inside or an open window'), to(no('还会自己响', 'Yes, it still does'), 'batt')]),
        batt: act('battery', 'batttest', 'siren.batt', ['请配件店测一下 12V 电瓶，很多地方免费。', '电瓶弱了，警报会乱响。', 'Have a parts store test the 12 V battery, often for free.', 'A weak battery can set the alarm off.'],
          [to(['weak', '电瓶弱', 'It is weak'], 'hand', '12V 电瓶弱了，换掉它', 'a weak 12 V battery that needs replacing'), to(['good', '电瓶正常', 'It is fine'], 'hand', '引擎盖或车门的开关。请维修店检查', 'a hood or door switch. Have a shop check them'), to(CANNOT('还没测', 'Not tested yet'), 'hand')])
      }),
      belt: () => flow(['body', '安全带', 'Seat belt'], 'what', {
        what: four('body', ['strap.lock', 'strap.bag'], ['安全带是哪一种情况？', '撞过车，或带子有割口，选最后一个。', 'What does the belt do?', 'After a crash, or with a cut in the webbing, choose the last one.'],
          [to(['stuck', '拉不出或收不回', 'Will not pull out or go back'], 'slow'), to(['chime', '一直提示没系', 'It keeps chiming'], 'bag'), to(['click', '插不进或弹不出', 'Will not click in or release'], 'buckle'), to(NOTSURE('有割口、撞过，或不确定', 'Cut, crashed, or not sure'), 'hand', '安全带可能受过伤。这个座位先不要坐人，请经销商检查', 'a belt that may be damaged. Let nobody use that seat and have a dealer check it')], ['beltslow', 'seatbag', 'seatfix', 'belt']),
        slow: act('body', 'beltslow', ['strap.child', 'strap.lock'], ['松开插扣，让带子整条收到底，再慢慢拉出来。', '乘客座的带子拉到头，会锁成固定儿童座椅的状态：咔咔响，只收不放。收到底就解开。', 'Unbuckle, let the belt wind in completely, then pull it out slowly.', 'A passenger belt pulled all the way out locks for a child seat: it clicks and only winds in. Winding in fully releases it.'],
          [to(yes('拉得动了', 'It moves now'), 'solved', '拉到头或拉得太猛，安全带锁住了，是正常的', 'a belt that locked after a full or sharp pull, which is normal'), to(['wind', '收不回去', 'It will not wind in'], 'wash'), to(['no', '收到底了，还是拉不出', 'Wound in, but still stuck'], 'tug')]),
        wash: act('body', 'beltwash', 'strap.grime', ['把带子理顺，用温水加温和的肥皂擦干净，晾干再收。', '不要用漂白水或溶剂。带子穿过的导环也擦一下。', 'Untwist the belt, clean it with mild soap and warm water, and let it dry before it winds in.', 'No bleach or solvent. Wipe the loop the belt runs through too.'],
          [to(yes('能收回去了', 'It winds in now'), 'solved', '带子或导环脏了，或带子拧住了', 'a dirty or twisted belt'), to(['no', '还是收不回去', 'It still will not'], 'hand', '安全带的卷收器坏了。这个座位先不要坐人，请经销商修', 'a failed belt retractor. Let nobody use that seat and have a dealer repair it')]),
        tug: act('body', 'beltpull', 'strap.lock', ['用力拉一下，往回送一点，松手，再慢慢拉出来。', '完全收回以后，有时会锁死。', 'Tug it once firmly, feed it back a little, let go, then draw it out slowly.', 'It sometimes locks after winding in fully.'],
          [to(yes('拉得动了', 'It moves now'), 'solved', '完全收回时锁住了', 'a belt that had locked when fully wound in'), to(STILL, 'hand', '安全带的卷收器坏了。这个座位先不要坐人，请经销商修', 'a failed belt retractor. Let nobody use that seat and have a dealer repair it')]),
        bag: act('body', 'seatbag', 'strap.bag', ['拿开座位上的包或宠物，或把那个座位的安全带扣上。', '系统会把重的东西当成人。', 'Take bags or pets off the seat, or buckle that seat.', 'The car counts something heavy as a person.'],
          [to(yes('不响了', 'It is quiet'), 'solved', '座位上的东西被当成了人', 'something on the seat that counted as a person'), to(no('还在提示', 'Still chiming'), 'hand', '座椅或安全带插口里的感应器', 'the sensor in the seat or the buckle')]),
        buckle: act('body', 'seatfix', 'strap.dirt', ['看插口里有没有硬币、碎屑，把拧住的带子理顺。', '不要往里喷油。', 'Look for a coin or crumbs in the buckle and straighten a twisted belt.', 'Do not spray oil inside.'],
          [to(yes('能扣上，也能弹出', 'It latches and releases'), 'solved', '插口里有东西，或带子拧住了', 'something in the buckle or a twisted belt'), to(STILL, 'hand', '安全带的插口坏了。这个座位先不要坐人，请经销商修', 'a failed buckle. Let nobody use that seat and have a dealer repair it')])
      }),
      cruise: o => flow(['dash', '巡航用不了', 'Cruise will not work'], 'lamp', {
        lamp: ask('dash', 'warnlamp', 'pace.lamp', [o.ev ? '仪表上有故障提示、打滑灯或刹车灯亮着吗？' : '仪表上有故障灯、打滑灯或刹车灯亮着吗？', '停好车再看。', o.ev ? 'Is a fault message, or a traction or brake light, on?' : 'Is a check engine, traction or brake light on?', 'Look while parked.'],
          [to(yes('有', 'Yes'), 'hand', '那盏灯说的问题。先处理它，巡航多半会自己恢复', 'the fault behind that light. Deal with it first, and cruise often comes back by itself'), to(no('都没有', 'No, none'), 'set'), to(DUNNO, 'set')]),
        set: act('dash', 'cruisebtn', 'pace.set', ['挂 D 挡，车速稳定后按巡航总开关，再按 SET。', '车太慢，或踩着刹车时，都设不上。只在安全的路上试。', 'In Drive at a steady speed, press the cruise button, then SET.', 'It will not set if you are too slow or touching the brake. Try only where it is safe.'],
          [to(yes('设上了', 'It holds the speed'), 'solved', '设定的顺序或车速不对', 'the order of the buttons, or too low a speed'), to(STILL, 'rear')]),
        rear: ask('taillight', 'behind', 'pace.brake', ['停好车，请人站在车后侧面看，你踩刹车。刹车灯正常吗？', '踩下亮，松开灭，就是正常。', 'Parked, have someone watch from behind and to the side while you press the brake. Do the brake lights work?', 'On when pressed and off when released is right.'],
          [to(yes('正常', 'Yes'), 'front'), to(no('不亮，或一直亮', 'Dark, or always on'), 'goto:taillight'), to(NOTSURE('没人帮忙看', 'Nobody to watch'), 'front')]),
        front: act('body', 'sensorwipe', 'pace.front', ['擦干净车头和挡风玻璃上方摄像头前面，天气好时再试。', '会自动跟车的巡航，在大雨、大雪、大雾时停用是正常的。', 'Clean the front of the car and the glass in front of the camera, then try again in good weather.', 'Cruise that follows the car ahead switches off in heavy rain, snow or fog. That is normal.'],
          [to(FIXED, 'solved', '前面的感应器被挡住了', 'a blocked sensor at the front'), to(STILL, o.blown ? 'blown' : 'hand', o.blown ? undefined : '刹车灯开关、车速传感器或方向盘上的按键。请维修店读故障码', 'the brake light switch, the speed sensor or the steering wheel buttons. Have the codes read', 'all')]),
        ...(o.blown ? { blown: blown('dash', 'pace.brake', ['巡航', 'cruise'], ['hand', '刹车灯开关、车速传感器或方向盘上的按键。请维修店读故障码', 'the brake light switch, the speed sensor or the steering wheel buttons. Have the codes read']) } : {})
      }),
      assist: () => flow(['dash', '提示在这里', 'The message is here'], 'weather', {
        weather: ask('body', 'wait', 'eyes.weather', ['现在有大雨、大雪、大雾，或太阳正对着车头吗？', '车被晒得很烫也算。可以继续开，但要自己保持车距、看好盲区。', 'Is there heavy rain, snow or fog, or low sun ahead?', 'A very hot car counts too. You can keep driving, but keep your own distance and check your blind spots.'],
          [to(yes('有', 'Yes'), 'later'), to(no('没有', 'No'), 'clean'), to(DUNNO, 'clean')]),
        later: act('dash', 'wait', 'eyes.weather', ['等天气好转，或车凉下来，再看提示还在不在。', '这种时候停用是正常的。', 'Wait until the weather clears or the car cools, then see whether the message is gone.', 'Switching off in these conditions is normal.'],
          [to(yes('提示没了', 'It is gone'), 'solved', '天气或高温挡住了感应器', 'weather or heat that blocked the sensors'), to(no('还在', 'Still there'), 'clean')]),
        clean: act('body', 'sensorwipe', 'eyes.dirt', ['停好车，用软布和清水擦干净车头、保险杠和摄像头前面的玻璃。', '泥、雪和虫子都会挡住。', 'Park and wipe the front, the bumpers and the glass in front of the camera with clean water and a soft cloth.', 'Mud, snow and insects all block it.'],
          [to(yes('提示没了', 'It is gone'), 'solved', '感应器脏了', 'dirty sensors'), to(no('还在', 'Still there'), 'block')]),
        block: act('body', 'camsticker', 'eyes.dirt', ['拿掉挡在前面的贴纸、贴膜、牌照框、保护罩，或摄像头旁边的记录仪。', '没有这些，就选“还在”。', 'Take away stickers, film, plate frames, a front cover, or a dash cam beside the camera.', 'If there is nothing there, choose "Still there".'],
          [to(yes('提示没了', 'It is gone'), 'solved', '有东西挡住了感应器', 'something in front of the sensors'), to(no('还在', 'Still there'), 'again')]),
        again: act('dash', 'startpress', 'eyes.reset', ['关掉车再启动，在标线清楚的路上开一段。', '有的提示要开一会儿才会消失。', 'Switch the car off and on, then drive for a while on a road with clear lines.', 'Some messages take a short drive to clear.'],
          [to(yes('提示没了', 'It is gone'), 'solved', '感应器临时停用过', 'sensors that had shut down for a while'), to(no('还在', 'Still there'), 'hit')]),
        hit: ask('body', 'crash', 'eyes.aim', ['最近换过挡风玻璃，或撞过车头吗？', '轻轻碰过一下也算。', 'Has the windshield been replaced or the front been hit lately?', 'A light knock counts too.'],
          [to(yes('有', 'Yes'), 'hand', '前摄像头或雷达要校准。告诉维修店“请读故障码，并校准前摄像头和雷达”', 'a front camera or radar that needs calibrating. Ask the shop to "read the codes and calibrate the front camera and radar"'), to(no('没有', 'No'), 'hand', '前摄像头或雷达有故障。请维修店读故障码', 'a fault in the front camera or radar. Have the codes read', 'all'), to(DUNNO, 'hand')])
      }),
      mirror: o => flow(['body', '后视镜', 'Mirror'], 'what', {
        what: four('body', ['mirr.see', 'mirr.select'], ['后视镜是哪一种情况？', '镜子没了，或看不清后方，就不要上高速。', 'What is wrong with the mirror?', 'If it is gone or you cannot see behind, stay off the highway.'],
          [to(['gone', '没了，或外壳断了', 'Gone, or the housing broke'], 'hand', '整个后视镜要换。先不要上高速，少变道，尽快修', 'a mirror that has to be replaced whole. Stay off the highway, avoid changing lanes and fix it soon'), to(['glass', '只有镜片裂了', 'Only the glass is cracked'], 'glass'), to(['move', '电动的不能调', 'It will not adjust'], 'select'), to(NOTSURE('冻住了，或不确定', 'Frozen, or not sure'), 'ice')], ['mirrorgone', 'mirrorglass', 'mirrorswitch', 'mirrorice']),
        glass: act('body', 'mirrorglass', 'mirr.glass', ['买同年份、同车型、带底座的镜片，取下旧的，把新的压到咔一声。', '戴手套和护目镜。原来能加热的，要买能加热的。', 'Buy the glass with its backing for your year and model, take the old one out and press the new one in until it clicks.', 'Wear gloves and eye protection. If yours was heated, buy a heated one.'],
          [to(yes('换好了', 'Replaced'), 'solved', '镜片裂了', 'cracked glass'), to(no('买了，装不上', 'It does not fit'), 'hand', '镜片要换。请维修店做', 'cracked glass. Have a shop replace it'), to(CANNOT(), 'hand')]),
        ice: act('body', 'mirrorice', 'mirr.ice', ['有冰就打开后窗除雾，等冰化开再调。', '很多车会同时加热后视镜。不要硬掰。', 'If there is ice, switch on the rear defroster and wait for it to melt before you adjust.', 'It also heats the mirrors on many cars. Do not force them.'],
          [to(yes('能动了', 'It moves'), 'solved', '冻住了', 'ice'), to(asis('镜子没有结冰', 'There was no ice on the mirror'), 'select'), to(no('冰化了，还是不动', 'Thawed, still stuck'), 'select')]),
        select: act('dash', 'mirrorswitch', 'mirr.select', ['先把选择钮拨到 L 或 R，再按方向。', '选择钮停在中间时，两面都不动。', 'Turn the selector to L or R first, then press a direction.', 'With the selector in the middle, neither one moves.'],
          [to(yes('能调了', 'It adjusts'), 'solved', '选择钮在中间', 'the selector sitting in the middle'), to(['one', '只有一面不动', 'Only one is dead'], 'hear'), to(['both', '两面都不动', 'Neither moves'], o.blown ? 'blown' : 'hand', o.blown ? undefined : '后视镜的保险丝或开关。请维修店检查', 'the mirror fuse or the switch. Have a shop check them')]),
        ...(o.blown ? { blown: blown('body', 'mirr.select', ['后视镜', 'mirror'], ['hand', '后视镜的开关或接线', 'the mirror switch or its wiring']) } : {}),
        hear: ask('body', 'mirrorhear', 'mirr.motor', ['按着开关听那一面。有声音吗？', '关掉收音机和风扇再听。', 'Hold the switch and listen to that mirror. Is there a sound?', 'Turn the radio and fan off first.'],
          [to(yes('有声音，但不动', 'Sound, but no movement'), 'hand', '后视镜里面的机构坏了', 'broken parts inside the mirror'), to(no('没有声音', 'No sound'), 'hand', '开关、接线或后视镜的电机', 'the switch, the wiring or the mirror motor'), to(DUNNO, 'hand')])
      }),
      keyturn: () => flow(['dash', '钥匙卡住', 'The key is stuck'], 'which', {
        which: ask('key', 'keycyl', 'lockcyl.gear', ['是拧不动，还是拔不出来？', '不要用力拧，钥匙会断在里面。', 'Will it not turn, or not come out?', 'Do not force it. The key can snap inside.'],
          [to(['turn', '拧不动', 'It will not turn'], 'wheel'), to(['out', '拔不出来', 'It will not come out'], 'gear'), to(DUNNO, 'wheel')]),
        wheel: act('dash', 'steerkey', 'lockcyl.wheel', ['一只手把方向盘往能动的那边轻轻转，另一只手同时轻轻拧钥匙。', '方向盘锁住时，钥匙也会被卡住。', 'Gently turn the wheel to the side that gives a little and turn the key gently at the same time.', 'A locked steering wheel holds the key too.'],
          [to(yes('拧动了', 'It turns'), 'solved', '方向盘锁住了', 'a locked steering wheel'), to(STILL, 'gear')]),
        gear: act('dash', 'parkfoot', 'lockcyl.gear', ['把挡杆再往 P 推一下，踩住刹车，再试钥匙。', '自动挡没完全挂到 P，钥匙拧不动，也拔不出来。', 'Push the shifter into P once more, hold the brake and try the key again.', 'If an automatic is not fully in P, the key will not turn or come out.'],
          [to(yes('好了', 'It works'), 'solved', '没有完全挂到 P', 'a shifter that was not fully in P'), to(STILL, 'dark')]),
        dark: ask('dash', 'battlamp', 'lockcyl.flat', ['仪表完全不亮吗？', '开一下车内灯，也看亮不亮。', 'Is the dash completely dark?', 'Try the cabin light as well.'],
          [to(yes('完全不亮', 'Yes'), 'goto:jump'), to(no('会亮', 'No, it lights up'), 'spare'), to(DUNNO, 'spare')]),
        spare: act('key', 'keybent', 'lockcyl.worn', ['看钥匙弯了没有、齿磨平了没有，再用备用钥匙试。', '没有备用钥匙，就选“还是不行”。', 'Look for a bent key or worn teeth, then try the spare.', 'If there is no spare, choose "Still not working".'],
          [to(yes('备用钥匙能用', 'The spare works'), 'solved', '旧钥匙磨坏了，配一把新的', 'a worn key. Have a new one cut'), to(STILL, 'blow')]),
        blow: act('dash', 'keyblow', 'lockcyl.worn', ['用罐装压缩空气吹一吹锁孔，再试。', '不要往里面灌油。', 'Blow out the lock with canned air and try again.', 'Do not pour oil into it.'],
          [to(FIXED, 'solved', '锁孔里有灰', 'dirt in the lock'), to(STILL, 'hand', '锁芯多半坏了。叫有执照的锁匠或经销商，先问清总价', 'a lock cylinder that has probably failed. Call a licensed locksmith or the dealer and ask for the full price first', 'all')])
      }),
      domelight: () => flow(['body', '灯不灭', 'It stays on'], 'wait', {
        wait: act('body', 'lockwait', 'dome.wait', ['关好门，锁车，在外面等几分钟。灯灭了吗？', '灯过一会儿才灭，是正常的。', 'Shut the doors, lock the car and wait outside for a few minutes. Is the light out?', 'It is normal for it to take a while.'],
          [to(yes('灭了', 'Yes'), 'solved', '灯会晚一点才灭，是正常的', 'a light that fades late, which is normal'), to(no('还亮着', 'No, still on'), 'shut')]),
        shut: act('body', 'doorshut', 'dome.door', ['把每扇门和后备箱都打开，再用力关严。灯灭了吗？', '仪表上常会显示哪一扇没关。', 'Open every door and the trunk and shut them firmly. Is the light out?', 'The dash often shows which one is open.'],
          [to(yes('灭了', 'Yes'), 'solved', '有一扇门没关严', 'a door that was not fully shut'), to(no('还亮着', 'No, still on'), 'knob1')]),
        knob1: act('dash', 'domeswitch', 'dome.switch', ['把车顶灯旁边的开关拨到 DOOR 或 OFF。', '一直在 ON，灯就不灭。', 'Move the switch beside the roof light to DOOR or OFF.', 'If it is on ON, the light never goes out.'],
          [to(yes('灭了', 'It is out'), 'solved', '灯的开关在 ON', 'the light switch being on ON'), to(no('还亮着', 'Still on'), 'dim')]),
        dim: act('dash', 'dimmer', 'dome.switch', ['把调仪表亮度的旋钮，往暗的方向转一点。', '很多车转到最亮，车内灯就会一直亮。', 'Turn the dash brightness wheel down a little.', 'On many cars the brightest setting keeps the cabin light on.'],
          [to(yes('灭了', 'It is out'), 'solved', '仪表亮度转到了最亮', 'the dash brightness at its highest'), to(no('还亮着', 'Still on'), 'after')]),
        after: ask('body', 'doorkey', 'dome.sensor', ['是开过某一扇门以后，才一直亮吗？', '一时修不了，就拔掉车内灯的保险丝，免得电瓶没电。', 'Does it stay on only after one particular door was opened?', 'If it cannot be fixed now, pull the cabin light fuse so that the battery does not go flat.'],
          [to(yes('是', 'Yes'), 'hand', '那扇门的感应开关多半坏了。告诉维修店是哪一扇', 'the sensor in that door, most likely. Tell the shop which one'), to(no('一直都亮', 'No, always'), 'hand', '灯的开关或接线', 'the light switch or its wiring'), to(DUNNO, 'hand')])
      }),
      garage: () => flow(['dash', '车上的按键', 'The button in the car'], 'orig', {
        orig: ask('dash', 'garagebtn', 'gate.orig', ['原来的遥控器，打得开车库门吗？', '先分清是车，还是开门机。', 'Does the original remote open the garage door?', 'This tells the car and the opener apart.'],
          [to(yes('打得开', 'Yes'), 'learn1'), to(no('打不开', 'No'), 'hand', '遥控器没电，或开门机有问题，不是车', 'a flat remote or the opener, not the car'), to(NOTSURE('没有遥控器', 'There is no remote'), 'hand', '要有能用的遥控器，才能配对。先向开门机的厂家要一个', 'a working remote, which pairing needs. Get one from the maker of the opener first')]),
        learn1: act('dash', 'garageremote', 'gate.pair', ['照下面的步骤，用遥控器教会车上的按键。', '门会突然动，人和车都离开门下面。', 'Follow the steps below to teach the car button from the remote.', 'The door can move suddenly. Keep people and the car clear of it.'],
          [to(yes('门动了', 'The door moves'), 'solved', '车上的按键还没学会遥控器', 'a button that had not learned the remote'), to(no('门还是不动', 'The door does not move'), 'roll')], { list: 'garage' }),
        roll: act('dash', 'garagelearn', 'gate.roll', ['按一下开门机上的 LEARN 键，30 秒内回车里，按住车上的键 2 秒再松开。', '最多做 3 次。用梯子要站稳。', 'Press LEARN on the opener, go back to the car within 30 seconds, hold the car button for 2 seconds and let go.', 'Do this up to 3 times. Stand safely if you use a ladder.'],
          [to(yes('门动了', 'The door moves'), 'solved', '开门机用滚动码，要多做这一步', 'an opener with a rolling code, which needs this extra step'), to(no('门还是不动', 'The door does not move'), 'cell')]),
        cell: act('dash', 'coin', 'gate.pair', ['给遥控器换新电池，再配一次。', '电池弱，车上的按键学不会。', 'Put a new battery in the remote and pair again.', 'With a weak battery the car cannot learn the signal.'],
          [to(yes('门动了', 'The door moves'), 'solved', '遥控器的电池弱', 'a weak battery in the remote'), to(no('门还是不动', 'The door does not move'), 'hand', '开门机和车不兼容，或车上没有这个功能。打 HomeLink 客服 1-800-355-3515，准备好开门机的牌子和型号', 'an opener that does not match, or a car without this function. Call HomeLink at 1-800-355-3515 with the make and model of the opener')])
      }),
      startstop: o => flow(['dash', '启停不工作', 'Start-stop is idle'], 'lamp', {
        lamp: ask('dash', 'stopstart', ['idle.lampoff', 'idle.amber'], ['仪表上带圈的 A 是什么样子？', '没有 A 灯，就选“不确定”。', 'What does the circled A on the dash look like?', 'If there is none, choose "Not sure".'],
          [to(['off', '写着 OFF 或划掉', 'It says OFF or is crossed out'], 'press'), ...(o.paused ? [to(['amber', '停稳时是黄色', 'Yellow while stopped'], 'warm')] : [to(['amber', '黄色，或写着要检修', 'Yellow, or asks for service'], 'hand', '启停系统有故障。请维修店读故障码。车还能开，但不要在路中间等它自动启动', 'a fault in the start-stop system. Have the code read. You can drive, but do not count on it restarting in traffic')]), to(DUNNO, 'warm')]),
        press: act('dash', 'stopstart', 'idle.lampoff', ['按一下带圈 A 的按键，打开它，再开一段。', '有的车每次启动后都要重新选。', 'Press the button with the circled A to switch it on, then drive for a while.', 'Some cars need this after every start.'],
          [to(yes('会停机了', 'It stops the engine now'), 'solved', '有人把它关掉了', 'a system that someone had switched off'), to(no('还是不停机', 'Still does not'), 'warm')]),
        warm: act('dash', 'heatset', 'idle.cond', ['发动机热了以后，把空调和除雾调小，系好安全带、关好门，再停一次。', '很冷、很热时不停机，是正常的。', 'With the engine warm, turn the AC and defroster down, buckle up, shut the doors and stop once more.', 'Not stopping in very hot or cold weather is normal.'],
          [to(yes('会停机了', 'It stops the engine now'), 'solved', '刚才的条件不合适', 'conditions that were not right'), to(no('还是不停机', 'Still does not'), 'swap')]),
        swap: ask('battery', 'battswap', 'idle.agm', ['是换过或断过电瓶以后才这样的吗？', '看收据，或看电瓶上的日期。', 'Did it start after the battery was replaced or disconnected?', 'Check the receipt or the date on the battery.'],
          [to(yes('是', 'Yes'), 'settle'), to(no('不是', 'No'), 'long'), to(DUNNO, 'long')]),
        settle: act('battery', 'drive', 'idle.settle', ['先正常开几天，其中跑一段长的。', '换过或断过电瓶后，车要重新认识它，启停会停一阵。', 'Drive normally for some days, with one longer trip.', 'After a new or disconnected battery the car has to learn it again, and start-stop pauses meanwhile.'],
          [to(yes('会停机了', 'It stops the engine now'), 'solved', '换过或断过电瓶，系统要重新认识它', 'a new or disconnected battery that the car had to learn again'), to(no('还是不停机', 'Still does not'), 'hand', '电瓶不是启停车专用的（AGM 或 EFB），或没在车里登记。请维修店检查', 'a battery that is not made for start-stop (AGM or EFB), or was not registered in the car. Have a shop check it')]),
        long: act('battery', 'drive', 'idle.short', ['连续开半小时以上，再看几天。', '一直只开短途，电瓶充不满，它就不停机。', 'Drive for more than half an hour in one go, then watch it for a few days.', 'With only short trips the battery never fills up, so the engine is kept running.'],
          [to(yes('会停机了', 'It stops the engine now'), 'solved', '短途开太多，电瓶没充满', 'too many short trips to fill the battery'), to(no('还是不停机', 'Still does not'), 'hand', '电瓶多半老了。请配件店测一下', 'an old battery, most likely. Have a parts store test it')])
      }),
      smog: o => flow(['exhaust', '尾气没过', 'Failed the test'], 'why', {
        why: four('dash', ['test.lamp', 'test.ready'], ['报告上写的是哪一项不合格？', '看不懂，就请检测站指给你看。', 'Which item does the report say failed?', 'If it is unclear, ask the station to point it out.'],
          [to(['lamp', '故障灯亮', 'Check engine light'], 'cap'), to(['ready', '“未就绪”', '"Not ready"'], o.blink ? 'blink' : 'miles'), to(['high', '尾气数值太高', 'Readings too high'], 'hand', '发动机或排气系统有问题。把报告交给会修排放的维修店，先问清诊断费，再问有没有免费复检或补助', 'a fault in the engine or exhaust. Take the report to a shop that repairs emissions, ask the price of the diagnosis first, and ask about a free retest or aid'), o.blink ? to(NOTSURE('还没去检，或不确定', 'Not tested yet, or not sure'), 'blink') : to(DUNNO, 'hand')], ['milonly', 'smogready', 'exhaust', 'smogfail']),
        // Only where the manual says how the light tells it: whether the self-tests are done, before paying for a test.
        ...(o.blink ? { blink: act('dash', 'milonly', 'test.ready', ['打开电源但不启动，看故障灯。过一会儿它闪了吗？', '闪，是自检还没做完。', 'Switch on without starting and watch the check engine light. Does it blink after a while?', 'Blinking means the self-tests are not finished.'],
          [to(no('没闪', 'No'), 'solved', '自检已经做完。启动后故障灯也灭，就可以去检', 'self-tests that are done. If the light also goes out once the engine runs, go and get it tested'), to(yes('闪了', 'Yes'), 'miles'), to(CANNOT(), 'miles')]) } : {}),
        cap: o.nocap ? act('fuel', 'capless', 'test.flap', ['打开加油口，看小挡板边上有没有脏东西、漏斗有没有忘在里面。关严小门，开几天。', '这款车没有油箱盖。', 'Open the fuel door and check the flap for dirt or a funnel left inside. Shut the door firmly and drive for a few days.', 'This car has no fuel cap.'],
          [to(yes('故障灯灭了', 'The light went out'), 'solved', '加油口没关严。复检前先正常开几天', 'a filler that was not closed properly. Drive normally for some days before the retest'), to(no('还亮着', 'Still on'), 'code')]) : act('fuel', 'capseal', 'test.cap', ['看油箱盖密封圈有没有裂，再把盖子拧紧，开几天。', '这是最便宜的原因。', 'Check the fuel cap seal for cracks, tighten the cap and drive for a few days.', 'This is the cheapest cause.'],
          [to(yes('故障灯灭了', 'The light went out'), 'solved', '油箱盖没拧紧，或密封圈坏了。复检前先正常开几天', 'a loose or worn fuel cap. Drive normally for some days before the retest'), to(no('还亮着', 'Still on'), 'code')]),
        code: act('dash', 'obd', 'test.lamp', o.noport ? ['请维修店读故障码，先修好它，再去复检。', '不要只清除故障码去碰运气，那样会变成“未就绪”。', 'Have a shop read the code and fix that fault before the retest.', 'Do not just clear the code and hope. That turns it into "not ready".'] : ['读故障码，先修好它，再去复检。', '配件店常可以代读。不要只清除故障码去碰运气，那样会变成“未就绪”。', 'Read the code and fix that fault before the retest.', 'Parts stores often read it for you. Do not just clear it and hope. That turns it into "not ready".'],
          [to(['got', '有代码', 'There is a code'], 'hand', '代码指出的那个系统。修好以后再复检', 'the system the code names. Repair it, then retest'), to(CANNOT('还没读', 'Not read yet'), 'hand')]),
        miles: act('dash', 'smogready', 'test.ready', ['正常开几天，市区和高速都要有，油保持在一半到四分之三，再去检。', '刚断过电瓶或刚清过故障码，就会这样。', 'Drive normally for some days, city and highway, with the tank between half and three quarters full, then go back.', 'A disconnected battery or a cleared code causes this.'],
          [to(o.blink ? yes('开完了，灯不再闪', 'Done, and the light no longer blinks') : yes('通过了', 'It passed'), 'solved', '刚断过电瓶，或刚清过故障码', 'a battery that was disconnected or a code that was cleared'), to(o.blink ? no('开了几天，还是闪', 'Still blinks after some days') : no('还是“未就绪”', 'Still "not ready"'), 'hand', '有一项自检一直做不完。请维修店查是哪一项', 'a self-test that never finishes. Have a shop find out which one')])
      }),
      pumpclick: () => flow(['fuel', '老是跳枪', 'It clicks off here'], 'gauge', {
        gauge: ask('dash', 'fuelgauge', 'fill.full', ['油表已经快满了吗？', '看加油前的油量，和已经加进去多少。', 'Is the tank already almost full?', 'Think of the level before and how much has gone in.'],
          [to(yes('快满了', 'Yes'), 'enough'), to(no('还差很多', 'No, far from it'), 'slow'), to(DUNNO, 'slow')]),
        enough: act('fuel', 'nozzlestop', 'fill.full', ['第一次跳停就停手，不要再硬加。', '多加的油会流进油气回收系统，把它弄坏。', 'Stop at the first click. Do not force more in.', 'Extra fuel runs into the vapor system and ruins it.'],
          [to(yes('好，不加了', 'Done, I stopped'), 'solved', '油箱满了，油枪停是正常的', 'a full tank, where stopping is normal'), to(no('其实没满', 'It is not full after all'), 'slow')]),
        slow: act('fuel', 'nozzleslow', 'fill.splash', ['只扣一半，慢慢加。', '油溅回来，油枪就会停。', 'Squeeze the handle only halfway and fill slowly.', 'The nozzle stops when fuel splashes back.'],
          [to(yes('不跳了', 'It keeps going'), 'solved', '加得太快，油溅回来了', 'filling too fast, so fuel splashed back'), to(no('还是跳', 'It still clicks off'), 'turn')]),
        turn: act('fuel', 'nozzleturn', 'fill.splash', ['把油枪往外退一点，或转四分之一圈，再加。', '换个角度，油就不会溅到油枪口。', 'Pull the nozzle out a little or turn it a quarter, then go on.', 'Another angle keeps the splash off the tip.'],
          [to(yes('不跳了', 'It keeps going'), 'solved', '油枪的角度不对', 'the angle of the nozzle'), to(no('还是跳', 'It still clicks off'), 'other')]),
        other: act('fuel', 'fuelpump2', 'fill.vent', ['换一台油枪，或下次换一家加油站。', '换了就好，说明车没事。', 'Use another pump, or another station next time.', 'If that works, the car is fine.'],
          [to(yes('不跳了', 'It keeps going'), 'solved', '是那台油枪的问题，车没事', 'that pump, not the car'), to(no('哪里都跳', 'It does it everywhere'), 'hand', '油箱的通气管或活性炭罐堵了。告诉维修店“加油跳枪，请查通气管和炭罐”', 'a blocked tank vent or charcoal canister. Tell the shop "the pump keeps clicking off, please check the vent and canister"')])
      }),
      gauges: o => flow(['dash', '表不准', 'Wrong reading here'], 'which', {
        which: four('dash', ['dial.speed', 'dial.all'], ['哪个表不对？', '车速表坏了，就用手机地图看车速，跟着车流慢慢开。', 'Which gauge is wrong?', 'With a dead speedometer, use the map on your phone and follow the traffic slowly.'],
          [to(['speed', '车速表', 'Speedometer'], 'lamp'), to(['fuel', '油表', 'Fuel gauge'], 'full'), to(['all', '几个表一起不动', 'Several at once'], 'again'), to(DUNNO, 'again')], ['speedphone', 'fuelgauge', 'gaugesdead', 'look']),
        lamp: ask('dash', 'warnlamp', 'dial.speed', ['故障灯、刹车灯或打滑灯也亮着吗？', '停好车再看。', 'Is a check engine, brake or traction light on too?', 'Look while parked.'],
          [to(yes('亮着', 'Yes'), 'hand', '车速传感器或它的线。先不要开快，尽快修', 'the speed sensor or its wiring. Keep your speed down and repair it soon'), to(no('没有', 'No'), 'reset'), to(DUNNO, 'reset')]),
        reset: act('dash', 'startpress', 'dial.all', ['靠边停稳，关掉车，等一分钟再启动。车速表好了吗？', '好了也记下来，再出现就送修。', 'Pull over, switch off, wait a minute and start again. Is the speedometer right?', 'Note it down even so. If it happens again, have it repaired.'],
          [to(FIXED, 'solved', '仪表卡住过一次', 'a dash that had frozen once'), to(STILL, 'hand', '车速传感器或仪表。尽快修', 'the speed sensor or the dash itself. Repair it soon')]),
        full: ask('dash', 'tripmeter', 'dial.fuel', ['加满油后，指针会到 F 吗？', '修好之前把里程清零，跑到平时一半的里程就加油。', 'After filling up, does the needle reach F?', 'Until it is fixed, reset the trip meter and refuel at half your usual distance.'],
          [to(yes('会到 F', 'Yes'), 'hand', '油表在中间的位置不准。用里程估算油量，请维修店检查油箱里的浮子', 'a gauge that is off in the middle. Go by distance and have the float in the tank checked'), to(no('不会，或乱跳', 'No, or it jumps'), 'hand', '油箱里的浮子多半坏了', 'the float in the tank, most likely'), to(DUNNO, 'hand')]),
        again: act('dash', 'startpress', 'dial.all', ['靠边停稳，关掉车，等一分钟再启动。表都动了吗？', '好了也记下来，再出现就送修。', 'Pull over, switch off, wait a minute and start again. Do the gauges move?', 'Note it down even so. If it happens again, have it repaired.'],
          [to(FIXED, 'solved', '仪表卡住过一次', 'a dash that had frozen once'), to(STILL, o.blown ? 'blown' : 'hand')]),
        ...(o.blown ? { blown: blown('dash', 'dial.all', ['仪表', 'instrument'], ['hand', '仪表的供电或仪表本身', 'the power supply of the dash, or the dash itself']) } : {})
      }),
      reardefrost: o => flow(['body', '后窗不热', 'Rear glass stays cold'], 'on', {
        on: act('dash', 'rearbtn', 'wires.on', ['启动车，按带方框和三条波浪线的按键，等 5 到 10 分钟，看后窗。', '按键的灯要亮。约 20 分钟后自动关，是正常的。', 'Start the car, press the button with a box and three wavy lines, wait 5 to 10 minutes and look at the rear glass.', 'The button should light up. Switching off after about 20 minutes is normal.'],
          [to(yes('变清楚了', 'It clears'), 'solved', '只是要等一会儿', 'nothing but time. It takes a few minutes'), to(['line', '只有一两条不化雾', 'Only a line or two stay misty'], 'line'), to(['none', '整面都不热', 'None of it warms up'], 'tabs')]),
        line: act('body', 'rearpaint', 'wires.line', ['找到断开的那一小段，关掉除雾，用后窗除雾线修复剂补上。', '擦净，两边贴胶带，等干透再开。以后不要用刮刀刮里面。', 'Find the small break, switch the defroster off and mend it with a rear defroster repair kit.', 'Clean it, mask both sides and let it dry fully. Never scrape the inside.'],
          [to(yes('那条线好了', 'That line works'), 'solved', '那条线断了一小段', 'a small break in that line'), to(asis('没找到断的地方', 'I found no break in the line'), 'hand', '那条除雾线可能断了，请人检查', 'a possible break in that line, which someone should check'), to(no('补好了，还是不热', 'Repaired, still cold'), 'hand', '那条除雾线断了', 'a break in that line')]),
        tabs: ask('body', 'rearbreak', 'wires.tab', ['后窗两侧的接头，有没有掉下来？', '只看，不要拉线。', 'Has a connector come off at either side of the rear glass?', 'Only look. Do not pull on the wires.'],
          [to(yes('掉了', 'Yes'), 'hand', '接头掉了，整面都没有电。请维修店重新接上', 'a connector that came off, so none of the glass gets power. Have a shop refit it'), to(no('都在', 'No, both are on'), o.blown ? 'blown' : 'hand', o.blown ? undefined : '后窗除雾的保险丝、开关或继电器', 'the defroster fuse, switch or relay'), to(DUNNO, o.blown ? 'blown' : 'hand')]),
        ...(o.blown ? { blown: blown('body', 'wires.fuse', ['后窗除雾', 'rear defroster'], ['hand', '开关或继电器。告诉维修店按键的灯亮不亮', 'the switch or the relay. Tell the shop whether the button lights up']) } : {})
      }),
      seatheat: o => flow(['body', '座椅', 'Seat'], 'burn', {
        burn: ask('body', 'seathot', 'warmseat.burn', ['有某一处特别烫、有焦味，或坐垫发黑吗？', '有就马上关掉，会烫伤或着火。', 'Is one spot very hot, is there a burning smell, or is the seat scorched?', 'If so, switch it off now. It can burn you or start a fire.'],
          [to(yes('有', 'Yes'), 'hand', '加热丝短路。不要再开座椅加热，请维修店处理', 'a shorted heating wire. Do not use the seat heater again and have a shop deal with it'), to(no('没有', 'No'), 'on'), to(DUNNO, 'hand', '没排除过热。先不要用座椅加热，请维修店看', 'overheating that has not been ruled out. Leave the seat heater off and have a shop look')]),
        on: act('dash', 'seatwarm', 'warmseat.on', ['启动车再开座椅加热，调到最高，坐 5 分钟。', '很多车只有启动后才加热，热了会自动变小。', 'Start the car, set the seat heater to high and sit for 5 minutes.', 'Many cars only heat with the car running, and turn down by themselves once warm.'],
          [to(yes('热了', 'It is warm'), 'solved', '车没启动，或等得不够久', 'the car not running, or too little time'), to(['all', '几个座位都不热', 'Several seats stay cold'], o.blown ? 'blown' : 'hand', o.blown ? undefined : '座椅加热的保险丝或共用的线路', 'the seat heater fuse or the shared wiring'), to(['one', '只有一处不热', 'Only one spot stays cold'], 'under')]),
        ...(o.blown ? { blown: blown('body', 'warmseat.fuse', ['座椅加热', 'seat heater'], ['hand', '座椅加热的开关或线路', 'the seat heater switch or wiring']) } : {}),
        under: act('body', 'seatplug', 'warmseat.wire', ['看座椅下面有没有东西压着线，拿开再试。', '不要拔黄色的插头，那是安全气囊的。', 'Look under the seat for anything pressing on the wires, move it and try again.', 'Do not unplug anything yellow. That is the airbag.'],
          [to(yes('热了', 'It is warm'), 'solved', '东西压住了线', 'something pressing on the wires'), to(no('还是不热', 'Still cold'), 'hand', '座垫里的加热丝多半断了。要拆椅套换加热垫，先问价', 'a broken heating wire in the seat, most likely. The cover has to come off, so ask the price first')])
      }),
      squeak: () => flow(['body', '车门响', 'Noisy door'], 'sag', {
        sag: ask('body', 'doorsag', 'hinge.sag', ['关门时，要往上抬一下才扣得上吗？', '慢慢关，看门边和车身对不对得齐。', 'Do you have to lift the door to make it latch?', 'Close it slowly and see whether it lines up with the body.'],
          [to(yes('要抬', 'Yes'), 'hand', '门轴磨坏了，或门歪了。找维修店或钣金店，说清是哪扇门', 'worn hinges or a door out of line. Ask a shop or body shop and say which door it is'), to(no('不用', 'No'), 'kind'), to(DUNNO, 'kind')]),
        kind: ask('body', 'checkarm', ['hinge.dry', 'hinge.arm'], ['是哪一种声音？', '慢慢开门，耳朵靠近门轴听。', 'What does it sound like?', 'Open the door slowly and listen near the hinges.'],
          [to(['snap', '咔、嘣地响', 'A click or pop'], 'arm'), to(['rub', '橡胶发涩的声音', 'Rubber rubbing'], 'seal'), to(NOTSURE('吱吱响，或不确定', 'A squeak, or not sure'), 'lube')]),
        lube: act('body', 'hingelube', 'hinge.dry', ['擦干净门轴，喷白色锂基脂，把门来回开关几次。', '擦掉多余的。WD-40 留不住，还会粘灰。', 'Clean the hinges, spray white lithium grease and work the door back and forth.', 'Wipe off the extra. WD-40 does not last and collects dust.'],
          [to(yes('不响了', 'It is quiet'), 'solved', '门轴干了', 'dry hinges'), to(no('还在响', 'Still noisy'), 'arm')]),
        arm: ask('body', 'checkarm', 'hinge.arm', ['看门和车身之间那根拉杆。它的螺丝松了，或拉杆在晃吗？', '只看，手指不要伸进门缝。', 'Look at the arm between the door and the body. Is its bolt loose, or does the arm wobble?', 'Only look. Keep your fingers out of the gap.'],
          [to(yes('松了或在晃', 'Yes'), 'hand', '限位拉杆松了或磨损了。螺丝拧紧还响，就换一根', 'a loose or worn check arm. If it still pops with the bolt tight, replace the arm'), to(no('都很紧', 'No, all firm'), 'seal'), to(DUNNO, 'seal')]),
        seal: act('body', 'sealwipe', 'hinge.seal', ['擦干净门边的橡胶条，抹薄薄一层硅基润滑剂。', '天冷时也不容易粘住。', 'Clean the rubber seal around the door and apply a thin layer of silicone lubricant.', 'It also keeps the door from sticking in the cold.'],
          [to(yes('不响了', 'It is quiet'), 'solved', '橡胶条发涩', 'dry rubber seals'), to(no('还在响', 'Still noisy'), 'hand', '还没找到是哪里响。告诉维修店是哪扇门、开到哪个位置响', 'a noise that has not been placed yet. Tell the shop which door it is and how far open it is when it happens')])
      }),
      doorclose: () => flow(['body', '关不严', 'Will not shut'], 'gap', {
        gap: act('body', 'doorjamb', 'latch.gap', ['车停稳后，清掉门缝里的安全带、衣服、垫子、泥或雪，再关。', '还在开，就别去拉门，慢慢减速靠边停。门关不严不要上路。', 'With the car stopped, clear belts, clothes, mats, mud or snow out of the gap and shut it.', 'If you are driving, do not reach for the door. Slow down gently and pull over. Do not drive with a door that is not shut.'],
          [to(yes('关严了', 'It shuts'), 'solved', '门缝里夹了东西', 'something caught in the gap'), to(STILL, 'latch')]),
        latch: ask('body', 'latchflip', 'latch.flip', ['看门侧边的锁舌。门开着，它却已经合拢了吗？', '锁舌是门侧边会转的金属钩。', 'Look at the latch on the edge of the door. Is it closed although the door is open?', 'It is the metal hook that turns.'],
          [to(yes('合拢了', 'Yes'), 'flip'), to(no('是张开的', 'No, it is open'), 'clean'), to(DUNNO, 'clean')]),
        flip: act('body', 'latchflip', 'latch.flip', ['拉住门外的拉手，用螺丝刀轻轻把锁舌拨开，再慢慢关门。', '手指不要伸进锁里。', 'Hold the outside handle, flip the latch open gently with a screwdriver, then close the door slowly.', 'Keep your fingers out of the latch.'],
          [to(yes('关严了', 'It shuts'), 'solved', '锁舌卡在关上的位置', 'a latch stuck in the closed position'), to(STILL, 'clean')]),
        clean: act('body', 'icedoor', 'latch.dirt', ['刷干净锁舌，喷一点润滑剂，来回拨几次。冻住了用除冰剂。', '做完擦干，再慢慢关门。', 'Brush the latch clean, spray a little lubricant and work it a few times. Use de-icer if it is frozen.', 'Wipe it dry, then close the door slowly.'],
          [to(yes('关严了', 'It shuts'), 'solved', '锁舌脏了、生锈或冻住了', 'a dirty, rusty or frozen latch'), to(STILL, 'sag')]),
        sag: ask('body', 'doorsag', 'latch.sag', ['关门时，要往上抬一下才对得上吗？', '不要用绳子绑着开。', 'Do you have to lift the door to make it line up?', 'Do not tie it shut and drive.'],
          [to(yes('要抬', 'Yes'), 'hand', '门轴或锁扣的位置不对，要请钣金店调。门关不严不要开，叫拖车或上门维修', 'hinges or a striker out of line, which a body shop can adjust. Do not drive with the door open. Have it towed or repaired on the spot'), to(no('不用', 'No'), 'hand', '锁舌坏了。门关不严不要开，叫拖车或上门维修', 'a failed latch. Do not drive with the door open. Have it towed or repaired on the spot', 'all'), to(DUNNO, 'hand', '门轴、锁扣或锁舌有问题。门关不严不要开，叫拖车或上门维修', 'a fault in the hinges, striker or latch. Do not drive with the door open. Have it towed or repaired on the spot')])
      }),
      windnoise: () => flow(['body', '风声', 'Wind noise'], 'hum', {
        hum: ask('tire', 'windspeed', 'gust.hum', ['慢慢开时也有嗡嗡声，而且越快越响吗？', '开到时速 70 公里左右才有的，多半是风。', 'Is there a hum at low speed too, which gets louder as you go faster?', 'A noise that only starts at about 45 mph is usually wind.'],
          [to(yes('是', 'Yes'), 'hand', '轮胎或轮毂轴承，不是风。尽快送检', 'a tire or wheel bearing, not wind. Have it checked soon'), to(no('快了才有', 'No, only at speed'), 'rack'), to(DUNNO, 'rack')]),
        rack: act('body', 'rackoff', 'gust.rack', ['车顶有架子或横杆，就拆下来开一段，比一比。', '没有架子，就选“还在响”。', 'If there is a roof rack or crossbars, take them off, drive and compare.', 'If there is none, choose "Still there".'],
          [to(yes('没声音了', 'It is quiet'), 'solved', '车顶架的风声。要留着用，就装正，再加导风板', 'the roof rack. If you keep it, fit it straight and add a wind deflector'), to(no('还在响', 'Still there'), 'seal')]),
        seal: act('body', 'sealwipe', 'gust.seal', ['车窗和天窗关到底，擦干净门窗的胶条，把掉出来的压回去。', '顺便看有没有裂开、压扁。', 'Close the windows and sunroof fully, wipe the door and window seals and press back any that came out.', 'Look for cracks and flat spots as well.'],
          [to(yes('没声音了', 'It is quiet'), 'solved', '胶条脏了，或没贴好', 'dirty seals, or one out of place'), to(no('还在响', 'Still there'), 'paper')]),
        paper: act('body', 'papertest', 'gust.seal', ['关门时夹一张纸，再往外抽。沿着门边试 6 到 8 处。', '一抽就出来的地方，就漏风。', 'Shut a sheet of paper in the door and pull it out. Try 6 to 8 spots around the door.', 'Where it slides out easily, air gets in.'],
          [to(['found', '有一处一抽就出来', 'It slides out at one spot'], 'hand', '那一处的胶条不贴了，或门歪了。换原厂胶条，或请维修店调门', 'a seal that no longer grips there, or a door out of line. Fit a factory seal or have the door adjusted'), to(['no', '每一处都夹得紧', 'Tight everywhere'], 'tape')]),
        tape: act('body', 'sealtape', 'gust.seal', ['用不伤漆的美纹胶带贴住一条可疑的缝，请人开车，你来听。', '一次只贴一处，试完撕掉。', 'Cover one suspect gap with painter\'s tape and listen while someone else drives.', 'One gap at a time. Take the tape off afterwards.'],
          [to(['found', '贴住一处就不响了', 'Quiet with one gap taped'], 'hand', '就是那条缝漏风。告诉维修店是哪一处，请他们换胶条或重新装好', 'wind getting in at that gap. Tell the shop where it is, so that they can refit it or replace the seal'), to(['no', '贴了也响', 'No difference'], 'hand', '还没找到漏风的地方。告诉维修店多快时响，最近有没有换过玻璃或后视镜', 'a leak that has not been found. Tell the shop at what speed it starts and whether glass or a mirror was replaced lately')])
      }),
      remotestart: o => flow(['key', '远程启动不了', 'No remote start'], 'has', {
        has: ask('key', 'fobstart', 'far.has', ['钥匙上有远程启动键，或手机上有这个功能吗？', '按键上多半是一个转圈的箭头。', 'Does the fob have a remote start button, or does your phone app offer it?', 'The button usually shows a circular arrow.'],
          [to(yes('有', 'Yes'), 'closed'), to(no('没有', 'No'), 'hand', '这台车可能本来就没有这个功能。请经销商用车架号确认', 'a car that may not have this function at all. Ask a dealer to check with the VIN'), to(DUNNO, 'closed')]),
        closed: act('body', 'rsclosed', 'far.shut', ['关好车门、引擎盖和后备箱，挂 P，关掉车，钥匙带下车。', '差一样，车都不肯启动。', 'Shut the doors, hood and trunk, shift to P, switch the car off and take the key with you.', 'The car refuses if any one of these is missing.'],
          [to(yes('能启动了', 'It starts'), 'solved', '有门没关严，或钥匙留在车里', 'something not shut, or the key left inside'), to(STILL, 'order')]),
        order: act('key', 'rskey', 'far.order', ['走近一些，先按一次锁车键，马上再按住远程启动键 2 秒以上。', o.ev ? '先后顺序不对，它不会启动。' : '燃油车不要在关着门的车库里启动，废气会要命。', 'Stand closer. Press lock once, then straight away press the start button on the fob and count to three before you let go.', o.ev ? 'It will not start in the wrong order.' : 'Never start an engine in a closed garage. The fumes kill.'],
          [to(yes('能启动了', 'It starts'), 'solved', '按键的顺序或时间不对', 'the order or timing of the buttons'), to(STILL, 'flash')]),
        flash: act('dash', 'rshazard', 'far.count', ['关掉双闪，进车正常启动一次，再试远程。', '双闪亮着，或已经远程启动过一两次，都会停用。', 'Switch the hazards off, start the car once from inside, then try the remote again.', 'It is blocked while the hazards flash, and after one or two remote starts.'],
          [to(yes('能启动了', 'It starts'), 'solved', '双闪开着，或远程启动的次数用完了', 'the hazards, or the limit on remote starts'), to(STILL, 'menu')]),
        menu: act('dash', 'rssetting', 'far.menu', ['在中控屏的车辆设置里，打开“远程启动”。', '用手机启动的，再看服务有没有到期。', 'Switch "remote start" on in the vehicle settings on the screen.', 'If you use a phone, check that the service has not expired.'],
          [to(yes('能启动了', 'It starts'), 'solved', '设置里关掉了，或手机服务到期', 'a setting that was off, or an expired service'), to(STILL, 'lamp')]),
        lamp: ask('dash', 'warnlamp', 'far.lamp', ['仪表上有故障灯，或油量、电量很低吗？', '进车看一眼。', 'Is a warning light on, or is the fuel or charge very low?', 'Get in and take a look.'],
          [to(yes('有', 'Yes'), 'hand', '车因为这个停用了远程启动。先处理那盏灯，或加油、充电', 'the reason the car blocks remote start. Deal with that light first, or refuel or charge'), to(no('都没有', 'No, neither'), 'hand', '引擎盖开关或 12V 电瓶。告诉维修店用钥匙能正常启动，只有远程不行', 'the hood switch or the 12 V battery. Tell the shop that it starts with the key and only the remote fails', 'all'), to(DUNNO, 'hand')])
      }),
      hazards: o => flow(['dash', '双闪', 'Hazard lights'], 'what', {
        what: ask('dash', 'hazardbtn', 'blink.stuck', ['是关不掉，还是打不开？', '一直闪会把电瓶用光。', 'Will they not switch off, or not switch on?', 'Flashing for hours empties the battery.'],
          [to(['on', '关不掉', 'Will not switch off'], 'horn'), to(['off', '打不开', 'Will not switch on'], 'turn'), to(DUNNO, 'horn')]),
        horn: ask('dash', 'alarmoff', 'blink.alarm', ['喇叭也在响吗？', '灯闪加喇叭响，多半是防盗警报。', 'Is the horn going too?', 'Flashing lights with the horn usually mean the alarm.'],
          [to(yes('在响', 'Yes'), 'goto:alarm'), to(no('没有', 'No'), 'press'), to(DUNNO, 'press')]),
        press: act('dash', 'hazardbtn', 'blink.stuck', ['把红色三角按键用力按几下，看它能不能弹回来。', '按键卡住，是最常见的原因。', 'Press the red triangle button firmly a few times and see whether it springs back.', 'A stuck button is the most common cause.'],
          [to(yes('灭了', 'They are off'), 'solved', '双闪按键卡住了', 'a stuck hazard button'), to(no('还在闪', 'Still flashing'), 'hit')]),
        hit: ask('dash', 'crash', 'blink.crash', ['刚撞过，或急刹过吗？', '先确认人没事。', 'Was there a crash or a hard stop just before?', 'Make sure everyone is fine first.'],
          [to(yes('有，气囊没弹出', 'Yes, airbags did not open'), 'restart'), to(['bag', '有，气囊弹出过', 'Yes, an airbag opened'], 'tow', '撞过以后，车自己打开了双闪。气囊弹出过，不要再开，叫拖车', 'a car that switched them on after a crash. With an airbag open, do not drive it, have it towed'), to(NOTSURE('没有，或不确定', 'No, or not sure'), 'hand', '双闪按键或控制它的模块。要停很久，就请维修店教你先断开它', 'the hazard button or the module that controls it. If the car has to stand for long, ask a shop how to disconnect it')]),
        restart: act('dash', 'startpress', 'blink.crash', ['关掉车，等一会儿再启动，再按一次按键。', '急刹或碰撞以后，很多车会自己打开双闪。', 'Switch the car off, wait a moment, start again and press the button once more.', 'Many cars switch them on by themselves after hard braking or a crash.'],
          [to(yes('灭了', 'They are off'), 'solved', '车在碰撞或急刹后自己打开了双闪', 'a car that switched them on after a crash or hard stop'), to(no('还在闪', 'Still flashing'), 'hand', '控制双闪的模块。告诉维修店之前撞过或急刹过', 'the module that controls them. Tell the shop about the crash or hard stop')]),
        turn: ask('taillight', 'behind', 'blink.fuse', ['转向灯也不亮吗？', '左右各打一次，下车看。', 'Are the turn signals dead too?', 'Try left and right and look from outside.'],
          [to(yes('也不亮', 'Yes'), o.blown ? 'blown' : 'hand', o.blown ? undefined : '转向灯的保险丝或控制模块', 'the turn signal fuse or the control module'), to(no('转向灯正常', 'No, they work'), 'poke'), to(DUNNO, o.blown ? 'blown' : 'poke')]),
        ...(o.blown ? { blown: blown('dash', 'blink.fuse', ['转向灯', 'turn signal'], ['hand', '控制闪光的继电器或模块', 'the flasher relay or the control module']) } : {}),
        poke: act('dash', 'hazardbtn', 'blink.stuck', ['把红色三角按键按到底几次。双闪亮了吗？', '转向灯正常，说明灯泡没坏。', 'Press the red triangle button all the way in a few times. Do they flash?', 'Working turn signals mean the bulbs are fine.'],
          [to(yes('亮了', 'Yes'), 'solved', '按键接触不好', 'a button with a poor contact'), to(no('还是不亮', 'No'), 'hand', '双闪按键或它的接线', 'the hazard button or its wiring')])
      }),
      glovebox: () => flow(['dash', '手套箱', 'Glove box'], 'which', {
        which: ask('dash', 'glovelap', 'bin.full', ['是关不上，还是打不开？', '开着的时候不要坐副驾，撞车时会伤到腿。', 'Will it not close, or not open?', 'While it hangs open, nobody should sit there. It injures the legs in a crash.'],
          [to(['close', '关不上', 'Will not close'], 'empty'), to(['open', '打不开', 'Will not open'], 'push'), to(DUNNO, 'empty')]),
        empty: act('dash', 'gloveempty', 'bin.full', ['把东西全拿出来，看上边和两侧有没有纸卡住，再慢慢关。', '最常见的是塞得太满。', 'Take everything out, look for paper caught at the top and sides, then close it slowly.', 'Too much inside is the most common cause.'],
          [to(yes('关上了', 'It closes'), 'solved', '东西塞得太满，或有东西卡住', 'too much inside, or something caught'), to(STILL, 'lately')]),
        lately: ask('cabin', 'glovefilter', 'bin.filter', ['最近换过空调滤芯吗？', '换滤芯要拆开手套箱，容易没装回原位。', 'Was the cabin filter changed lately?', 'That means taking the glove box down, and it is easy to refit it wrongly.'],
          [to(yes('换过', 'Yes'), 'clips'), to(no('没有', 'No'), 'latch'), to(DUNNO, 'latch')]),
        clips: act('dash', 'glovesides', 'bin.filter', ['把两侧的卡脚扣回去，挂好小拉杆，把里面的滤芯盖按到咔一声。', '两侧要对齐，再慢慢关。', 'Snap both side stops back in, hook up the small arm and press the filter cover until it clicks.', 'Line up both sides, then close it slowly.'],
          [to(yes('关上了', 'It closes'), 'solved', '换滤芯后没装回原位', 'a glove box that was not refitted properly after the filter change'), to(STILL, 'latch')]),
        latch: act('dash', 'glovelatch', 'bin.latch', ['看锁舌和上面的扣环对不对得上。扣环松了，就拧紧螺丝。', '裂了就要换。', 'See whether the latch meets the loop above it. Tighten the screws if the loop is loose.', 'A cracked one has to be replaced.'],
          [to(yes('关上了', 'It closes'), 'solved', '扣环松了', 'a loose loop'), to(STILL, 'hand', '锁舌、扣环或阻尼杆坏了，要换', 'a broken latch, loop or damper that has to be replaced')]),
        push: act('dash', 'glovestuck', 'bin.stuck', ['先用钥匙开锁。再一手往里按住箱门，一手拉把手。', '多半是说明书顶住了。不要硬撬。', 'Unlock it with the key. Then push the lid in with one hand and pull the handle with the other.', 'The manual inside usually presses on it. Do not pry.'],
          [to(yes('打开了', 'It opens'), 'solved', '锁着，或里面的东西顶住了', 'a lock, or something inside pressing on it'), to(STILL, 'hand', '锁扣或把手里面坏了。不要硬撬', 'a failed latch or handle. Do not pry it open')])
      }),
      wrongfuel: () => flow(['fuel', '加错了油', 'Wrong fuel here'], 'run', {
        run: ask('dash', 'roadside', 'fuelmix.run', ['发动机现在在转吗？', '没启动，就不要启动，也不要通电。', 'Is the engine running now?', 'If it is off, do not start it or switch the power on.'],
          [to(yes('在转', 'Yes'), 'off'), to(no('没有启动', 'No'), 'type'), to(DUNNO, 'off')]),
        off: act('dash', 'roadside', 'fuelmix.run', ['慢慢靠边，停到安全的地方，熄火。', '熄火后不要再启动。', 'Pull over somewhere safe and switch the engine off.', 'Do not start it again.'],
          [to(['done', '熄火了', 'It is off'], 'type'), to(CANNOT('还停不下来', 'Cannot stop yet'), 'type')]),
        type: ask('fuel', 'fuelask', ['fuelmix.kind', 'fuelmix.grade'], ['加错的是哪一种？', '看小票，或问加油站的人。留好小票。', 'What went in by mistake?', 'Check the receipt or ask the station. Keep the receipt.'],
          [to(['mix', '汽油和柴油弄混了', 'Gas and diesel mixed up'], 'hand', '油箱里有错的油。不要启动，叫拖车，告诉对方“加错油了，需要放油并清洗油路”', 'the wrong fuel in the tank. Do not start it. Have it towed and say "wrong fuel, needs draining and flushing"'), to(['grade', '只是标号低了', 'Only a lower octane'], 'gentle'), to(DUNNO, 'hand', '还不知道是什么油。先不要启动，叫拖车', 'an unknown fuel. Do not start it, have it towed')]),
        gentle: act('fuel', 'refuel', 'fuelmix.grade', ['可以启动，温和驾驶，下次加高标号。跑得正常吗？', '不要急加速。', 'You can start it. Drive gently and use the higher octane next time. Does it run normally?', 'Avoid hard acceleration.'],
          [to(yes('正常', 'Yes'), 'solved', '标号低了一点，通常不严重', 'a slightly lower octane, which is usually not serious'), to(no('有敲击声或故障灯', 'Knocking, or a warning light'), 'hand', '这台发动机受不了低标号。送检，并告诉对方加的是什么油', 'an engine that does not tolerate the lower octane. Have it checked and say what went in')])
      })
    };

    // o.home = its owner may descale it.
    const COFFEE = {
      slip: () => flow(['porta', '手柄松动', 'The handle comes loose'], 'off', {
        off: act('panel', 'wait', 'loose.press', ['马上停止做咖啡，关机。等水停下，再等 1–2 分钟，然后慢慢取下手柄。', '脸和手离远。不要去扶或拧还在出水的手柄。', 'Stop the shot at once and switch off. Once the water has stopped, wait 1–2 minutes, then take the portafilter off slowly.', 'Keep your face and hands away. Do not hold or tighten it while water flows.'],
          [to(['done', '取下来了', 'It is off'], 'worn'), to(['stuck', '有嘶嘶声，或转不动', 'It hisses or will not turn'], 'hand', '里面还有压力。停手，等机器完全放凉，再联系厂家', 'pressure still inside. Stop, let the machine cool down fully, then call the maker'), to(CANNOT(), 'hand')]),
        worn: ask('gasket', 'worn', 'loose.gasket', ['放凉后看密封圈。磨薄、发硬或有裂纹吗？', '密封圈是冲煮头里的一圈橡胶。', 'Once it is cool, look at the gasket. Is it thin, hard or cracked?', 'The gasket is the rubber ring inside the group head.'],
          [to(yes('有', 'Yes'), 'hand', '密封圈磨损了，要换。用适合这台机器的', 'a worn gasket that needs replacing with one made for this machine'), to(no('没有', 'No'), 'lock'), to(DUNNO, 'lock')]),
        lock: act('porta', 'lock', 'loose.lock', ['擦干净粉碗边缘，少放一点粉，把手柄装正、拧到位，再做一杯。', '站开一点看。松动就马上停。', 'Wipe the rim of the basket, use a little less coffee, lock the handle straight and fully, then make a cup.', 'Stand back and watch. Stop at once if it moves.'],
          [to(yes('不松了', 'It stays put'), 'solved', '手柄没拧到位，或粉太多', 'a handle not fully locked, or too much coffee'), to(no('还是会松', 'It still moves'), 'hand', '手柄或冲煮头磨损了。不要再用，送修', 'a worn handle or group. Stop using it and have it repaired')])
      }),
      channel: () => flow(['porta', '乱喷', 'It sprays here'], 'same', {
        same: ask('porta', 'basket', ['spray.weak', 'spray.basket'], ['每次都在同一个地方喷吗？', '凭记忆回答就行。', 'Does it spray at the same spot every time?', 'Answering from memory is fine.'],
          [to(yes('总在同一处', 'Yes, always there'), 'swap'), to(no('每次不一样', 'No, it varies'), 'even'), to(DUNNO, 'even')]),
        even: act('porta', 'tamp', 'spray.weak', ['把粉打散、铺平，水平压粉，轻轻锁上手柄，再做一杯。', '结块要弄开。锁的时候不要磕碰。', 'Break up clumps, level the coffee, tamp it flat, lock the handle gently and make a cup.', 'Do not knock it as you lock it in.'],
          [to(yes('不喷了', 'It runs evenly'), 'solved', '粉没有铺匀，水从薄弱处冲过去', 'uneven coffee, so water broke through the weak spot'), to(no('还在喷', 'Still sprays'), 'less')]),
        less: act('porta', 'dose', 'spray.dose', ['少放一点粉，再做一杯。', '粉饼不要碰到分水网。', 'Use a little less coffee and make another cup.', 'The coffee should not touch the shower screen.'],
          [to(yes('不喷了', 'It runs evenly'), 'solved', '粉太多，碰到了分水网', 'too much coffee, touching the screen'), to(no('还在喷', 'Still sprays'), 'bare')]),
        swap: act('porta', 'basket', 'spray.basket', ['换一个粉碗，再做一杯。', '没有别的粉碗，就选“还在喷”。', 'Try another basket and make a cup.', 'If you have no other, choose "Still sprays".'],
          [to(yes('不喷了', 'It runs evenly'), 'solved', '原来的粉碗堵了或变形了', 'a blocked or bent basket'), to(no('还在喷', 'Still sprays'), 'bare')]),
        bare: ask('group', 'even', 'spray.screen', ['不装手柄，放水几秒。水往一边偏吗？', HOT[0], 'Run water for a few seconds without the handle. Does it lean to one side?', HOT[1]],
          [to(yes('偏向一边', 'Yes'), 'wash'), to(no('很均匀', 'No, it is even'), 'goto:dial'), to(DUNNO, 'wash')]),
        wash: act('group', 'groupwipe', 'spray.screen', ['关机放凉，用湿布擦净冲煮头和分水网，再放水看。', '分水网是冲煮头里带小孔的金属片。不要自己拆。', 'Switch off, let it cool, wipe the group head and shower screen with a damp cloth, then run water and look again.', 'The shower screen is the metal plate with small holes. Do not take it out.'],
          [to(yes('水均匀了，也不喷了', 'Even now, and no spray'), 'solved', '分水网脏了', 'a dirty shower screen'), to(no('还是偏', 'Still to one side'), 'hand', '分水网堵死或变形了，要换', 'a clogged or bent shower screen that has to be replaced')])
      }),
      cupgrounds: () => flow(['porta', '杯里有渣', 'Grounds in the cup'], 'rinse', {
        rinse: act('group', 'groupbrush', 'grit.group', ['不装手柄，放水几秒，再用小刷子刷密封圈和分水网。做一杯看看。', `杯底有一层很细的粉，是正常的。${HOT[0]}`, 'Run water for a few seconds without the handle, then brush the gasket and shower screen. Make a cup and look.', `A very fine layer at the bottom is normal. ${HOT[1]}`],
          [to(yes('没有颗粒了', 'No more bits'), 'solved', '冲煮头上有旧渣', 'old grounds on the group head'), to(no('还有颗粒', 'Still bits'), 'rim')]),
        rim: act('porta', 'rimwipe', 'grit.rim', ['擦净粉碗边缘，少放一点粉，再做一杯。', '边上有粉，或粉碰到分水网，都会漏进杯子。', 'Wipe the rim of the basket clean, use a little less coffee and make another cup.', 'Coffee on the rim, or touching the screen, ends up in the cup.'],
          [to(yes('没有颗粒了', 'No more bits'), 'solved', '粉碗边上有粉，或粉太多', 'coffee on the rim, or too much of it'), to(no('还有颗粒', 'Still bits'), 'holes')]),
        holes: ask('porta', 'holes', 'grit.basket', ['把粉碗对着灯看。有裂口、凹痕，或特别大的孔吗？', '先冲净擦干。', 'Hold the basket up to a light. Is there a crack, a dent or an oversized hole?', 'Rinse and dry it first.'],
          [to(yes('有', 'Yes'), 'hand', '粉碗坏了，换一个同尺寸的新粉碗', 'a damaged basket. Replace it with a new one of the same size'), to(no('没有', 'No'), 'coarse'), to(DUNNO, 'coarse')]),
        coarse: act('porta', 'coarser', 'grit.fine', ['研磨调粗一格，再做一杯。', '刀片式磨豆机会打出很多粉末。', 'Grind one step coarser and make another cup.', 'A blade grinder makes a lot of dust.'],
          [to(yes('没有颗粒了', 'No more bits'), 'solved', '研磨太细', 'too fine a grind'), to(no('还有颗粒', 'Still bits'), 'hand', '磨豆机的粉不均匀，或粉碗和手柄不合。换锥刀或平刀磨豆机的粉试一次', 'uneven grounds, or a basket that does not match the handle. Try coffee from a burr grinder', 'all')])
      }),
      lowp: o => flow(['porta', '压力不够', 'Low pressure'], 'time', {
        time: ask('porta', 'shottime', ['press.grind', 'press.air'], ['咖啡流出来是快还是慢？', '从按下开始数。一般 25 到 30 秒流完一杯。', 'Does the coffee run fast or slowly?', 'Count from the moment you press. A shot usually takes 25 to 30 seconds.'],
          [to(['fast', '很快就流完', 'It gushes'], 'finer'), to(['slow', '很慢，或几乎不出', 'Slowly, or hardly at all'], 'goto:slow'), to(DUNNO, 'finer')]),
        finer: act('porta', 'finer', 'press.grind', ['研磨调细一点，把粉铺平压平，再做一杯。', '一次只调一格。', 'Grind a little finer, level and tamp the coffee, then make a cup.', 'Change one step at a time.'],
          [to(yes('压力正常了', 'The pressure is right'), 'solved', '粉太粗，挡不住水', 'coffee too coarse to hold the water back'), to(no('还是低', 'Still low'), 'dose')]),
        dose: act('porta', 'dose', 'press.dose', ['确认粉量和粉碗匹配，粉少了就加一点。', '双份粉碗不要只放一份的粉。', 'Match the amount of coffee to the basket and add a little if it is low.', 'Do not put a single dose in a double basket.'],
          [to(yes('压力正常了', 'The pressure is right'), 'solved', '粉太少', 'too little coffee'), to(no('还是低', 'Still low'), 'prime')]),
        prime: act('tank', 'tank', 'press.air', ['加满水箱，装到底，放一次热水，再做一杯。', HOT[0], 'Fill the tank, push it all the way in, run hot water once, then make a cup.', HOT[1]],
          [to(yes('压力正常了', 'The pressure is right'), 'solved', '水泵里有空气', 'air in the pump'), to(no('还是低', 'Still low'), o.blind ? 'blind' : o.home ? 'lime' : 'hand', o.blind || o.home ? undefined : '水泵或里面的阀门。告诉厂家换过什么粉、流一杯要多少秒', 'the pump or an inner valve. Tell the maker which coffee you tried and how many seconds a shot takes', 'all')]),
        // Only where the manual gives a pressure test with the basket without holes (coffee-steps.js).
        ...(o.blind ? { blind: act('porta', 'blindcup', 'press.pump', ['', '', '', ''], [to(yes('到了', 'Yes, it does'), 'solved', '机器是好的，问题在咖啡粉。换新鲜的豆子，再磨细一点', 'a machine that is fine. The coffee is the problem: use fresh beans and grind finer'), ...(o.home ? [to(no('达不到', 'No, it stays below'), 'lime'), to(CANNOT(), 'lime')] : [to(no('达不到', 'No, it stays below'), 'hand', '水泵或里面的阀门。告诉厂家装盲碗时压力表读到多少', 'the pump or an inner valve. Tell the maker what the gauge read with the blind basket', 'all'), to(CANNOT(), 'hand')])]) } : {}),
        ...(o.home ? { lime: act('tank', 'descale', 'press.pump', ['很久没除垢，就除垢一次，再做一杯。', '下面有完整步骤。最近刚做过，就选“还是低”。', 'If descaling is overdue, descale once and make a cup.', 'The full steps are below. If you did it recently, choose "Still low".'],
          [to(yes('压力正常了', 'The pressure is right'), 'solved', '水垢堵住了水路', 'scale in the water path'), to(no('还是低', 'Still low'), 'hand', '水泵或里面的阀门。告诉厂家换过什么粉、流一杯要多少秒', 'the pump or an inner valve. Tell the maker which coffee you tried and how many seconds a shot takes', 'all')], { list: 'descale' }) } : {})
      }),
      traywater: () => flow(['tray', '水在这里', 'Water here'], 'where', {
        where: ask('tray', 'tray', 'pan.normal', ['水只在接水盘里吗？', '看机器下面和台面是不是干的。', 'Is the water only in the drip tray?', 'Check that the counter under the machine is dry.'],
          [to(yes('只在盘里', 'Yes'), 'watch'), to(no('盘子外面也有', 'No, outside it too'), 'goto:under'), to(DUNNO, 'watch')]),
        watch: act('tray', 'normal', ['pan.normal', 'pan.idle'], ['倒空接水盘，做一杯，再让机器闲着几分钟。水是什么时候来的？', '做完咖啡、放蒸汽和冲洗时出水，都是正常的。', 'Empty the tray, make a cup, then leave the machine idle for a few minutes. When does water arrive?', 'Water after a shot, steam or a rinse is normal.'],
          [to(['shot', '只在做完咖啡或放蒸汽后', 'Only after a shot or steam'], 'solved', '机器在泄压排水，是正常的。每天倒掉就好', 'the machine releasing its pressure, which is normal. Just empty it every day'), to(['idle', '闲着也一直滴', 'It keeps dripping while idle'], 'goto:groupdrip')])
      }),
      wetpuck: o => flow(['porta', '粉饼很湿', 'Wet coffee here'], o.more ? 'more' : 'fit', {
        // Where the manual reads a wet puck as water that ran through too fast (coffee-steps.js).
        ...(o.more ? { more: act('porta', 'finer', 'soggy.valve', ['', '', '', ''], [to(yes('干了，味道也好', 'Drier, and it tastes good'), 'solved', '粉太粗、太少或没压实，水流得太快', 'coffee that was too coarse, too little or loosely tamped, so the water ran through too fast'), to(no('还是很湿', 'Still wet'), 'fit')]) } : {}),
        fit: ask('porta', 'valve', 'soggy.valve', ['做完咖啡，机器会“噗”一声把水排进接水盘吗？', '会，就说明它有泄压用的三通阀。', 'After a shot, does the machine release water into the tray with a short hiss?', 'If so, it has a three-way valve that releases the pressure.'],
          [to(yes('会', 'Yes'), 'clean'), to(no('不会', 'No'), 'taste1'), to(DUNNO, 'taste1')]),
        taste1: act('porta', 'normal', 'soggy.valve', ['再做一杯，尝一下。味道正常吗？', '没有三通阀的机器，粉饼偏湿是正常的。', 'Make another cup and taste it. Is it fine?', 'On a machine without that valve, a wet puck is normal.'],
          [to(yes('正常', 'Yes'), 'solved', '机器没有泄压阀，粉饼湿一点是正常的', 'a machine without that valve, where a wet puck is normal'), to(no('味道也不对', 'No, it tastes off'), 'goto:taste')]),
        clean: act('group', 'groupbrush', 'soggy.clog', ['关机放凉，刷净冲煮头和分水网，再做一杯。等几秒再取手柄。', '分水网是冲煮头里带小孔的金属片。不要自己拆。', 'Switch off, let it cool, brush the group head and shower screen, then make a cup. Wait a few seconds before you remove the handle.', 'The shower screen is the metal plate with small holes. Do not take it out.'],
          [to(yes('粉饼干了', 'The puck is drier'), 'solved', '冲煮头里有咖啡渣，水排不干净', 'residue in the group head that kept the water in'), to(no('还是很湿', 'Still wet'), 'hand', '泄压的阀门可能堵了。味道正常，可以先不管；要修就联系厂家', 'a pressure release valve that may be blocked. If the coffee tastes fine, you can leave it. To fix it, call the maker')])
      })
    };
    return { CARS, COFFEE };
  };
  if (typeof module !== 'undefined') module.exports = checks; else root.AtlasSortsMore = checks;
})(typeof self !== 'undefined' ? self : this);
