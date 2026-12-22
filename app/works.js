// How a machine works when all is well, and what changes when one thing goes wrong. works-view.js draws it; this file holds the facts.
// Every sentence names the manual page it rests on. A machine shows only the steps its own manual supports. No manual describes
// the pipes inside, so nothing here says in what order the inner parts are joined.
(function (root) {
  const R = typeof module !== 'undefined' ? require('./relations.js') : root.AtlasLinks;
  const D = '2026-12-22', fact = (part, zh, en, at) => ({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at, checked: D });
  // Which manual a model is checked against, or several: the first that says it is used. A model without a stored manual has no entry and shows nothing.
  const MANUAL = { bes450: 'BES450', bes500: 'BES500', bes870: 'BES870', bes878: 'BES878', bes880: 'BES880', bes920: 'BES920', e24: 'e24', silvia: 'silvia', anna: 'anna', marax: ['marax', 'maraxext'], bianca: ['bianca', 'biancaext'], go: 'go', appartamento: 'rockettca', mini: 'mini', ec260: 'stilosaman', ec685: 'ec685man', ec9155: ['arte', 'artequick'], kes6403: 'kes6403', kes6551: 'kes6551' };

  // Making coffee and steaming milk, as steps in the order the reader meets them. For each step the first fact this manual supports is used.
  // box = the box in the drawing the step is about; lit = the flows that run during the step.
  const FACTS = {
    // Making coffee
    'brew.tank': fact('tank', ['水箱供水', '做咖啡的水都来自水箱。水箱空了，后面就没有水可用。'], ['The tank supplies the water', 'Every cup is made with water from this tank. When it is empty, nothing after it has water to work with.'], { BES450: 10, BES500: 9, BES870: 11, BES878: 11, BES880: 11, BES920: 10, e24: 18, silvia: 8, anna: 11, go: 24, marax: 10, bianca: 10, rockettca: 52, mini: 19, stilosaman: 6, ec685man: 6, arte: 5, kes6403: 5, kes6551: 7 }),
    'heat.jet': fact('boiler', ['先把水加热', '机器里的加热器约 3 秒就能达到做咖啡的温度。'], ['The water gets hot', 'A heater inside reaches coffee temperature in about 3 seconds.'], { BES450: 9, BES500: 8, BES878: 9, BES880: 10 }),
    'heat.coil': fact('boiler', ['先把水加热', '机器里有一圈不锈钢水管，用来把水温控制准。'], ['The water gets hot', 'A coil of steel tube inside keeps the water at the right temperature.'], { BES870: 7 }),
    'heat.dual': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。这台有两个：一个做咖啡，一个出蒸汽。'], ['The water gets hot', 'A boiler is a small tank that heats water. This machine has two: one for coffee, one for steam.'], { BES920: 6, bianca: 8, mini: 9 }),
    'heat.off': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。橙色加热灯灭了，水就热好了。'], ['The water gets hot', 'A boiler is a small tank that heats water. When the orange heating light goes off, it is hot enough.'], { silvia: 9 }),
    'heat.on': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。咖啡温度灯亮了，水就热好了。'], ['The water gets hot', 'A boiler is a small tank that heats water. When the coffee temperature light comes on, it is hot enough.'], { e24: 18 }),
    'heat.pid': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。屏幕显示里面的温度，就绪灯一直亮着就是热好了。'], ['The water gets hot', 'A boiler is a small tank that heats water. The display shows its temperature, and the ready light stays on once it is hot.'], { anna: 11 }),
    'heat.auto': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。约 4 分钟热好，到了温度会自动停止加热。'], ['The water gets hot', 'A boiler is a small tank that heats water. It takes about 4 minutes, and the heating stops by itself at the right temperature.'], { go: 24 }),
    'heat.lights': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。两个指示灯和开关的灯圈都亮着不闪，就是热好了。'], ['The water gets hot', 'A boiler is a small tank that heats water. It is ready when both lights and the ring on the switch stay on without flashing.'], { marax: 11 }),
    'heat.bar': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。压力表到约 1 bar，就是热起来了。'], ['The water gets hot', 'A boiler is a small tank that heats water. It is up to heat when the gauge reads about 1 bar.'], { rockettca: 54 }),
    'heat.ready': fact('boiler', ['先把水加热', '锅炉就是装热水的小罐。READY 灯亮了，水就热好了。'], ['The water gets hot', 'A boiler is a small tank that heats water. When the READY light comes on, it is hot enough.'], { stilosaman: 8 }),
    'heat.blink': fact('boiler', ['先把水加热', '机器里的加热器把水加热。灯不再闪，就是热好了。'], ['The water gets hot', 'A heater inside heats the water. It is ready when the light stops blinking.'], { ec685man: 7, arte: 5, kes6403: 5, kes6551: 7 }),
    'start.cup': fact('panel', ['你按下按键', '按“单杯”或“双杯”键，机器就开始做咖啡。'], ['You press a button', 'Press 1 CUP or 2 CUP and the machine starts.'], { BES450: 12, BES500: 11, BES870: 14, BES878: 16, BES920: 11, ec685man: 7 }),
    'start.touch': fact('panel', ['你点一下屏幕', '点屏幕上的“Brew”，机器就开始做咖啡。'], ['You touch the screen', 'Touch Brew on the screen and the machine starts.'], { BES880: 15 }),
    'start.dial': fact('panel', ['你把旋钮转到咖啡', '旋钮转到咖啡的位置，机器就开始做咖啡。'], ['You turn the dial to coffee', 'Turn the dial to the coffee position and the machine starts.'], { stilosaman: 8 }),
    'start.ok': fact('panel', ['你按下 OK 键', '先用旋钮选好饮品，再按 OK，机器就开始做咖啡。'], ['You press OK', 'Choose the drink with the dial, press OK and the machine starts.'], { arte: 4 }),
    'start.press': fact('panel', ['你按下开始键', '选好咖啡和杯量，按开始键，机器就开始做咖啡。'], ['You press start', 'Choose espresso and the cup size, press the start button and the machine starts.'], { kes6403: 7, kes6551: 9 }),
    'start.button': fact('panel', ['你按下按键', '按咖啡键，机器就开始做咖啡。'], ['You press a button', 'One press of the coffee button starts the machine.'], { e24: 18, go: 29, silvia: 9 }),
    'start.pump': fact('panel', ['你打开水泵开关', '拨杆放在咖啡位置，再把水泵开关往上拨。'], ['You switch the pump on', 'With the lever set to coffee, flip the pump switch up.'], { anna: 11 }),
    'start.lever': fact('group', ['你抬起拨杆', '把冲煮头上的拨杆抬到顶，机器就开始做咖啡。'], ['You lift the lever', 'Lift the lever on the group head all the way and the machine starts.'], { marax: 12, bianca: 12, rockettca: 56 }),
    'start.paddle': fact('group', ['你把拨杆拨到左边', '把冲煮头上的拨杆从右拨到左，水就开始流。'], ['You move the paddle to the left', 'Move the paddle on the group head from right to left and the water starts.'], { mini: 13 }),
    'pump.hum': fact('pump', ['水泵推水', '水泵把水往前推。这时听到一阵阵的声音是正常的。'], ['The pump pushes the water', 'The pump pushes the water along. A pulsing sound now is normal.'], { BES450: 19, BES500: 19, BES870: 32, BES878: 24, BES880: 28 }),
    'pump.two': fact('pump', ['水泵推水', '水泵把水往前推。这台有两个水泵：一个管咖啡，一个管蒸汽。'], ['The pump pushes the water', 'A pump pushes the water along. This machine has two: one for coffee, one for steam.'], { BES920: 6 }),
    'pump.wait': fact('pump', ['水泵推水', '先听到水泵响，过几秒水才出来，这是正常的。'], ['The pump pushes the water', 'You hear the pump first, and the water follows a few seconds later. That is normal.'], { e24: 17 }),
    'pump.heater': fact('pump', ['水泵推水', '水泵把水送进加热器。'], ['The pump pushes the water', 'The pump moves water into the heater.'], { kes6403: 5, kes6551: 7 }),
    'pump.lamp': fact('pump', ['水泵推水', '水泵工作时，开关的灯圈会闪。'], ['The pump pushes the water', 'The ring on the power switch flashes while the pump is working.'], { marax: 12 }),
    'pump.fill': fact('pump', ['水泵推水', '水泵把水送进锅炉。'], ['The pump pushes the water', 'The pump moves water into the boiler.'], { go: 24, rockettca: 54 }),
    'pump.switch': fact('pump', ['水泵推水', '开关往上拨，水泵把水推向冲煮头；往下拨，水就停。'], ['The pump pushes the water', 'With the switch up, the pump sends water to the group head. Flip it down and the water stops.'], { anna: 11 }),
    'pump.has': fact('pump', ['水泵推水', '这台机器用水泵来推水。'], ['The pump pushes the water', 'This machine uses a pump to push the water.'], { silvia: 14, bianca: 6, mini: 9, stilosaman: 12 }),
    'soft': fact('group', ['先轻轻地浸湿咖啡粉', '冲煮头是机器下面出水的圆形部件。它先用小水压，让咖啡粉均匀吸水膨胀。'], ['The coffee is wetted gently', 'The group head is the round part the water comes out of. It starts at low pressure so the coffee swells evenly.'], { BES450: 9, BES500: 8, BES870: 15, BES878: 9, BES880: 10, BES920: 6 }),
    'gauge': fact('gauge', ['压力表动起来', '压力表显示水用多大的力穿过咖啡粉。'], ['The gauge moves', 'The needle shows how hard the water is being pushed through the coffee.'], { BES870: 15, BES920: 7, anna: 11, go: 29, bianca: 13, mini: 25, kes6551: 11 }),
    'out.grind': fact('porta', ['热水穿过咖啡粉', '手柄里的咖啡粉决定快慢：磨得细就流得慢，磨得粗就流得快。'], ['Hot water passes through the coffee', 'The coffee in the handle sets the speed: a finer grind slows the flow, a coarser one speeds it up.'], { BES450: 11, BES500: 10, BES870: 19, BES878: 15, BES880: 19, BES920: 19, e24: 24, silvia: 15, anna: 14, rockettca: 68, ec685man: '13–14', kes6403: 14, kes6551: '15–16' }),
    'out.cup': fact('porta', ['热水穿过咖啡粉', '水穿过手柄里的咖啡粉，咖啡流进杯子。'], ['Hot water passes through the coffee', 'The water goes through the coffee in the handle, and espresso runs into the cup.'], { go: 29, marax: 12, bianca: 12, mini: 15, stilosaman: 8, artequick: 11 }),
    'stop.auto': fact('panel', ['机器自己停下', '到了预设的量或时间，机器自动停。'], ['The machine stops itself', 'It stops on its own at the set amount or time.'], { BES450: 12, BES500: 11, BES870: 14, BES878: 16, BES880: 15, BES920: 11, ec685man: 7 }),
    'stop.button': fact('panel', ['你再按一次停下', '杯子够满了，再按一次同一个键。'], ['You press again to stop', 'When there is enough in the cup, press the same button again.'], { e24: 19, silvia: 9, go: 29 }),
    'stop.dial': fact('panel', ['你把旋钮转回来', '杯子够满了，把旋钮转回 ON，水就停。'], ['You turn the dial back', 'When there is enough in the cup, turn the dial back to ON to stop the water.'], { stilosaman: 8 }),
    'stop.dose': fact('panel', ['杯量由你选', '你选的单杯或双杯，决定出多少咖啡。'], ['You chose how much', 'The single or double size you picked sets how much coffee you get.'], { kes6403: 7, kes6551: 9, artequick: 11 }),
    'stop.pump': fact('panel', ['你关掉水泵开关', '杯子够满了，把水泵开关往下拨。'], ['You switch the pump off', 'When there is enough in the cup, flip the pump switch down.'], { anna: 11 }),
    'stop.lever': fact('group', ['你放下拨杆', '杯子够满了，把拨杆放回原位。'], ['You lower the lever', 'When there is enough in the cup, put the lever back down.'], { marax: 12, bianca: 13, rockettca: 56 }),
    'stop.paddle': fact('group', ['你把拨杆关上', '杯子够满了，用同一根拨杆把水关掉。'], ['You close the paddle', 'When there is enough in the cup, use the same paddle to stop the water.'], { mini: 16 }),
    // Steaming milk
    'steam.water': fact('tank', ['蒸汽也要用水', '蒸汽是水变的。水箱空了，就没有蒸汽。'], ['Steam needs water too', 'Steam is made from water. With an empty tank there is no steam.'], { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28, silvia: 15, anna: 14, kes6551: 17 }),
    'switch.button': fact('panel', ['你打开蒸汽开关', '机器从做咖啡切换到出蒸汽。'], ['You switch steam on', 'The machine changes from coffee to steam.'], { silvia: 10, e24: 19, anna: 12, go: 29 }),
    'switch.dial': fact('knob', ['你把旋钮转到蒸汽', '蒸汽灯开始闪，表示机器正在加热。'], ['You turn the dial to steam', 'The steam light flashes while the machine heats up.'], { BES870: 16 }),
    'switch.turn': fact('panel', ['你把旋钮转到蒸汽', '机器从做咖啡切换到出蒸汽。'], ['You turn the dial to steam', 'The machine changes from coffee to steam.'], { stilosaman: 9 }),
    'switch.blink': fact('panel', ['你选择蒸汽', '蒸汽灯开始闪，表示机器正在加热。'], ['You choose steam', 'The steam light blinks while the machine heats up.'], { ec685man: 8, kes6403: 8, kes6551: 10 }),
    'hot.wait': fact('boiler', ['热到能出蒸汽', '机器热好了，蒸汽才有力。没热好时蒸汽很小，或者没有。'], ['It gets hot enough for steam', 'Steam is strong only once the machine is hot. Before that there is little or none.'], { BES450: 19, BES500: 19, BES878: 24, BES880: 28 }),
    'hot.steady': fact('boiler', ['热到能出蒸汽', '蒸汽灯不再闪，就可以打奶了。'], ['It gets hot enough for steam', 'When the steam light stops flashing, it is ready.'], { BES870: 16, ec685man: 8, kes6403: 8, kes6551: 10 }),
    'hot.light': fact('boiler', ['热到能出蒸汽', '出蒸汽比做咖啡要更热。蒸汽就绪灯亮了，就可以用。'], ['It gets hot enough for steam', 'Steam needs more heat than coffee. When the steam ready light comes on, you can use it.'], { e24: 19, anna: 12 }),
    'hot.ready': fact('boiler', ['热到能出蒸汽', '等 READY 灯亮，就可以用。'], ['It gets hot enough for steam', 'Wait for the READY light to come on.'], { stilosaman: 9 }),
    'hot.moment': fact('boiler', ['等几秒', '蒸汽灯在闪，几秒后蒸汽才出来。'], ['Give it a few seconds', 'The steam light flashes, and the steam follows a few seconds later.'], { arte: 5 }),
    'hot.off': fact('boiler', ['热到能出蒸汽', '等橙色加热灯灭，就可以用。'], ['It gets hot enough for steam', 'Wait for the orange heating light to go off.'], { silvia: 10 }),
    'hot.over': fact('boiler', ['热到能出蒸汽', '要有足够的蒸汽，锅炉里的水要超过 100 °C。'], ['It gets hot enough for steam', 'For strong steam, the water in the boiler has to go above 100 °C.'], { go: 29 }),
    'hot.own': fact('boiler', ['蒸汽有自己的锅炉', '锅炉就是装热水的小罐。这台有一个专门出蒸汽的。'], ['Steam has its own boiler', 'A boiler is a small tank that heats water. This machine has one just for steam.'], { BES920: 6, bianca: 8, mini: 9 }),
    'hot.bar': fact('gauge', ['先有压力，才有蒸汽', '压力表有读数了，才能出蒸汽。'], ['Pressure first, then steam', 'Steam is available once the gauge shows pressure.'], { rockettca: 57 }),
    'hot.lights': fact('boiler', ['热到能出蒸汽', '两个指示灯和开关的灯圈都亮着不闪，就可以用。'], ['It gets hot enough for steam', 'It is ready when both lights and the ring on the switch stay on without flashing.'], { marax: 11 }),
    'open.button': fact('panel', ['你按下蒸汽键', '按“蒸汽”键，蒸汽开始出来。'], ['You press STEAM', 'One press of the STEAM button starts it.'], { BES450: 13, BES500: 13, arte: 4 }),
    'open.dial': fact('knob', ['你把旋钮转到蒸汽', '转到蒸汽，蒸汽开始出来；转回竖直就停。'], ['You turn the dial to steam', 'Turn it to steam to start, and back to upright to stop.'], { BES878: 17 }),
    'open.touch': fact('panel', ['你点一下屏幕', '点屏幕上的“Milk”，蒸汽开始出来。'], ['You touch the screen', 'Touch Milk on the screen to start it.'], { BES880: 16 }),
    'open.lever': fact('knob', ['你抬起蒸汽拨杆', '抬起拨杆出蒸汽，放下就停。'], ['You move the steam lever', 'Open the lever to start, close it to stop.'], { BES920: 12 }),
    'open.knob': fact('knob', ['你打开蒸汽旋钮', '慢慢打开旋钮，蒸汽才会出来。'], ['You open the steam knob', 'Open the knob slowly to let the steam out.'], { e24: 19, silvia: 10, anna: 12, go: 30, marax: 13, bianca: 13, rockettca: 57 }),
    'open.turn': fact('knob', ['你打开蒸汽旋钮', '转动蒸汽旋钮，蒸汽就出来。开得越大，蒸汽越多。'], ['You open the steam knob', 'Turn the steam knob to let the steam out. The further you open it, the more comes out.'], { mini: 14 }),
    'open.dial2': fact('knob', ['你打开蒸汽旋钮', '转动蒸汽旋钮，蒸汽就出来。'], ['You open the steam dial', 'Turn the steam dial and the steam comes out.'], { stilosaman: 9, ec685man: 8 }),
    'open.start': fact('panel', ['你按下开始键', '按开始键，蒸汽出来；再按一次就停。'], ['You press start', 'Press the start button for steam, and press it again to stop.'], { kes6403: 8, kes6551: 10 }),
    'steam.hum': fact('pump', ['水泵也在工作', '出蒸汽时听到水泵的声音，是正常的。'], ['The pump works here too', 'Hearing the pump while steam comes out is normal.'], { BES450: 19, BES500: 13, BES870: 16, BES878: 18, BES880: 16 }),
    'steam.wet': fact('wand', ['先出一点水', '刚打开时，蒸汽棒会先出一点水，然后才是蒸汽。对着接水盘放掉就好。'], ['A little water comes first', 'The wand lets out a little water before the steam. Let it run into the drip tray.'], { BES870: 16, e24: 19, silvia: 10, anna: 12, bianca: 13, mini: 14, stilosaman: 9, ec685man: 8, kes6403: 8, kes6551: 10, artequick: 13 }),
    'milk.hot': fact('wand', ['蒸汽加热牛奶', '蒸汽从喷嘴冲进牛奶，把牛奶加热，也打出奶泡。'], ['Steam heats the milk', 'Steam rushes out of the tip into the milk, heating it and making foam.'], { BES450: 13, BES500: 13, BES870: 16, BES878: 17, BES880: 16, BES920: 21, e24: 19, silvia: 10, anna: 12, go: 30, marax: 4, bianca: 13, rockettca: 57, mini: 14, stilosaman: 9, ec685man: 8, kes6403: 8, kes6551: 10, artequick: 13 }),
    'after.auto': fact('wand', ['用完自动冲一下', '把蒸汽棒放回最低，机器会自动把里面的奶冲出来。'], ['It rinses itself afterwards', 'Lower the wand all the way and the machine blows the leftover milk out.'], { BES500: 13, BES880: 16 }),
    'after.wipe': fact('wand', ['用完冲一下', '再放几秒蒸汽，把喷嘴里的奶冲出来，免得堵住。'], ['Rinse it afterwards', 'Run steam for a few more seconds to clear milk from the tip, so it does not block.'], { BES450: 13, BES878: 18, BES920: 21, silvia: 10, go: 30, marax: 4, bianca: 13, rockettca: 57, mini: 14, kes6551: 10 }),
    'after.water': fact('wand', ['用完冲一下', '放几秒热水，再把蒸汽棒擦干净。'], ['Rinse it afterwards', 'Run hot water through the wand for a few seconds, then wipe it.'], { kes6403: 11 }),
    'after.cloth': fact('wand', ['用完马上擦', '用湿布擦净蒸汽棒，免得奶干在上面。'], ['Wipe it straight away', 'Wipe the wand with a damp cloth before the milk dries on it.'], { artequick: 13 }),
    'after.blink': fact('boiler', ['用完降温', '两个咖啡键一起闪，就是太热了。打开蒸汽旋钮放掉热水和蒸汽，再做咖啡。'], ['Cool it afterwards', 'If both coffee buttons blink together, it is too hot. Open the steam dial to let hot water and steam out before the next coffee.'], { ec685man: 8 }),
    'after.wait': fact('boiler', ['用完降温', '出完蒸汽，机器对咖啡来说太热。等它降温再做，不然咖啡会焦。'], ['Cool it afterwards', 'After steaming, the machine is too hot for coffee. Let it cool first, or the coffee will taste burnt.'], { stilosaman: 9 }),
    'after.drip': fact('boiler', ['用完自己排一点水', '机器会往接水盘排一点水，让温度回到合适的位置。'], ['It lets out some water afterwards', 'The machine runs a little water into the drip tray to bring its temperature back to the right level.'], { BES870: 16 }),
    'after.refill': fact('boiler', ['用完补水', '打完奶，让水泵把水补回机器里，再做咖啡。'], ['Refill it afterwards', 'After frothing, let the pump bring water back into the machine before the next coffee.'], { anna: 12 }),
    'after.cool': fact('boiler', ['用完降温', '出完蒸汽，机器对咖啡来说太热。从冲煮头放一些热水，把温度降下来。'], ['Cool it afterwards', 'After steaming, the machine is too hot for coffee. Run some hot water from the group head to bring it down.'], { e24: 20 }),
    // Used only in "what if"
    'if.coarse': Object.assign(fact('porta', ['', '咖啡粉太粗，水很快就穿过去，咖啡又稀又淡。'], ['', 'With coffee ground too coarse, water rushes through and the espresso is thin.'], { BES450: 18, BES500: 19, BES870: 29, BES878: 24, BES880: 28, BES920: 29, e24: 24, silvia: 15, anna: 14, rockettca: 68, maraxext: 22, biancaext: 28, ec685man: 13, kes6403: 14, kes6551: 16 }), { type: 'causes' }),
    'sign.loud': fact('pump', ['', '机器的声音会变得很大。'], ['', 'The machine gets very loud.'], { BES450: 18, BES500: 18, BES878: 23, BES880: 27, stilosaman: 12, kes6551: 16 }),
    'sign.dark': fact('panel', ['', '水位低时，按键灯不亮。'], ['', 'The button lights stay off when the water is low.'], { BES500: 9 })
  };
  // [step, facts to choose from, box, flows that run]
  const MODES = {
    brew: { steps: [['brew.tank'], ['heat.jet', 'heat.coil', 'heat.dual', 'heat.off', 'heat.on', 'heat.pid', 'heat.auto', 'heat.lights', 'heat.bar', 'heat.ready', 'heat.blink'], ['start.cup', 'start.touch', 'start.button', 'start.pump', 'start.lever', 'start.paddle', 'start.dial', 'start.ok', 'start.press'], ['pump.hum', 'pump.two', 'pump.wait', 'pump.lamp', 'pump.fill', 'pump.switch', 'pump.heater', 'pump.has'], ['soft'], ['gauge'], ['out.grind', 'out.cup'], ['stop.auto', 'stop.button', 'stop.pump', 'stop.lever', 'stop.paddle', 'stop.dial', 'stop.dose']],
      box: ['tank', 'boiler', 'control', 'pump', 'group', 'group', 'porta', 'control'], lit: [[], [], ['signal'], ['signal', 'in'], ['signal', 'in', 'out'], ['signal', 'in', 'out'], ['signal', 'in', 'out', 'end'], []], end: 'group', order: ['control', 'tank', 'pump', 'boiler', 'group', 'porta'], always: ['group'], flows: { in: ['tank', 'pump'] } },
    steam: { steps: [['steam.water'], ['switch.button', 'switch.dial', 'switch.turn', 'switch.blink'], ['hot.wait', 'hot.steady', 'hot.light', 'hot.off', 'hot.over', 'hot.own', 'hot.bar', 'hot.lights', 'hot.ready', 'hot.moment'], ['open.button', 'open.dial', 'open.touch', 'open.lever', 'open.knob', 'open.turn', 'open.dial2', 'open.start'], ['steam.hum'], ['steam.wet'], ['milk.hot'], ['after.auto', 'after.wipe', 'after.drip', 'after.refill', 'after.cool', 'after.water', 'after.cloth', 'after.blink', 'after.wait']],
      box: ['tank', 'control', 'boiler', 'control', 'pump', 'wand', 'milk', 'wand'], lit: [[], ['signal'], ['signal'], ['signal'], ['signal', 'in'], ['signal', 'in', 'out'], ['signal', 'in', 'out', 'end'], []], end: 'wand', order: ['control', 'tank', 'pump', 'boiler', 'wand', 'milk'], always: ['wand'], flows: { in: ['tank', 'pump'] } }
  };


  // What if one thing went wrong. The key is the link that says it can cause the symptom; without that link for this manual it is not offered.
  // box = where it is assumed; then = [box, what happens there]; signs = links that say what else you would notice; entry = the answers to open for a real problem.
  const DRY = ['没有水', 'No water'], LITTLE = ['很少或没有', 'Little or none'], NONE = ['没有咖啡', 'No coffee'], WEAK = ['弱或没有', 'Weak or none'], SLOW = ['出不来', 'Held back'], FLAT = ['不起泡', 'No foam'], FAST = ['流得太快', 'Too fast'];
  const TANK = ['noflow.flash', 'noflow.gauge', 'sign.loud', 'sign.dark'];
  const dry = (box, zh, en, signs) => ({ mode: 'brew', box, name: [zh, en], then: { group: DRY, porta: NONE }, signs: signs || [], entry: 'noflow' });
  const weak = (box, zh, en) => ({ mode: 'steam', box, name: [zh, en], then: { wand: WEAK }, signs: [], entry: 'steam' });
  // see = what the reader would notice, when it is not the usual sign for that answer.
  const slow = (box, zh, en) => ({ mode: 'brew', box, name: [zh, en], then: { group: LITTLE, porta: SLOW }, signs: [], entry: 'noflow' });
  const foam = (zh, en, box = 'wand') => ({ mode: 'steam', box, name: [zh, en], then: { milk: FLAT }, signs: [], entry: 'steam', see: 'foam' });
  const FAULTS = {
    'noflow.tank': dry('tank', '水箱空了或没装好', 'Tank empty or not seated', TANK), 'noflow.empty': dry('tank', '水箱空了', 'Tank empty', TANK),
    'noflow.air': dry('pump', '水泵里有气泡', 'Air bubble in the pump'), 'noflow.boiler': dry('boiler', '打完奶没补水', 'Not refilled after steaming'), 'noflow.heat': dry('boiler', '还没热好', 'Not hot yet'), 'noflow.scale': dry('boiler', '水垢太多', 'Too much scale'),
    'noflow.mode': dry('control', '蒸汽开关没关', 'Steam switch left on', ['noflow.gauge']), 'noflow.dirty': dry('group', '出水的滤网脏了', 'Dirty shower screen'),
    'noflow.oils': { mode: 'brew', box: 'group', name: ['冲煮头堵了', 'Clogged group head'], then: { group: LITTLE, porta: SLOW }, signs: [], entry: 'noflow' }, 'noflow.paddle': dry('group', '木拨片没推到最右', 'Paddle not fully to the right'),
    'noflow.dry': dry('pump', '水泵里没有水', 'Pump has run dry'), 'noflow.outlet': dry('group', '出水口堵了', 'Blocked outlet'),
    'noflow.foil': slow('group', '分水网堵了', 'Blocked shower screen'), 'noflow.dirt': slow('group', '冲煮头或粉碗脏了', 'Dirty group head or basket'),
    'noflow.basket': slow('porta', '粉碗的小孔堵了', 'Blocked basket holes'), 'noflow.fine': slow('porta', '咖啡粉太细', 'Coffee too fine'), 'noflow.full': slow('porta', '粉放得太多', 'Too much coffee'),
    'noflow.coffee': { mode: 'brew', box: 'porta', name: ['咖啡粉太细或太多', 'Coffee too fine or too much'], then: { group: LITTLE, porta: SLOW }, signs: [], entry: 'noflow' },
    'noflow.grind': { mode: 'brew', box: 'porta', name: ['咖啡粉太细或压太紧', 'Coffee too fine or packed too hard'], then: { group: LITTLE, porta: SLOW }, signs: ['noflow.gauge'], entry: 'noflow' },
    'if.coarse': { mode: 'brew', box: 'porta', name: ['咖啡粉太粗', 'Coffee too coarse'], then: { porta: FAST }, signs: [], entry: 'fast' },
    'steam.tank': weak('tank', '水箱空了或没装好', 'Tank empty or not seated'), 'steam.empty': weak('tank', '水箱空了', 'Tank empty'), 'steam.boiler': weak('boiler', '锅炉里的水用完了', 'Boiler has run dry'),
    'steam.heat': weak('boiler', '还没热好', 'Not hot yet'), 'steam.rest': weak('boiler', '刚用了很多蒸汽', 'Steam just used heavily'), 'steam.tip': weak('wand', '喷嘴堵了', 'Blocked tip'), 'steam.scale': weak('boiler', '水垢太多', 'Too much scale'), 'steam.dirty': foam('奶泡器脏了', 'Dirty frother'), 'steam.cold': foam('牛奶不够凉', 'Milk not cold enough', 'milk'), 'steam.setting': foam('旋钮停在 HOT MILK', 'Dial left on HOT MILK'), 'steam.off': weak('control', '蒸汽锅炉被关掉了', 'Steam boiler switched off')
  };

  // Turns one set of tables into the functions the page uses. cars-works.js brings its own tables.
  // general = links from a general source may be used, because the page marks them; without it the drawing claims only what the manual says.
  // A fact's label renames its box for the cars it covers.
  // MODES[x].order = the boxes of its drawing, .always = those shown even without a step, .flows = { flow: [from box, to box] }.
  function make({ FACTS, MODES, FAULTS, MANUAL, general = false, ...more }) {
    const say = (id, manual) => R.link4(id, manual, FACTS) || [R.link4(id, manual)].find(x => x && (general || !x.general));
    // The normal steps for one model, or null when no manual covers it.
    function modeOf(model, mode) {
      const manual = MANUAL[model], m = MODES[mode]; if (!manual || !m || m.only && !m.only(model)) return null;
      const steps = m.steps.map((ids, i) => { const id = ids.find(x => (!FACTS[x].only || FACTS[x].only(model)) && say(x, manual)); return id ? Object.assign({ head: FACTS[id].head, part: FACTS[id].part, box: m.box[i], lit: m.lit[i] }, say(id, manual)) : null; }).filter(Boolean);
      const boxes = m.order.filter(b => m.always.includes(b) || steps.some(s => s.box === b)), has = f => !m.flows[f] || m.flows[f].every(b => boxes.includes(b));
      const names = {}; for (const s of steps) if (FACTS[s.id] && FACTS[s.id].label) names[s.box] = FACTS[s.id].label;
      return { manual, mode, boxes, names, end: m.end, steps: steps.map(s => Object.assign(s, { lit: s.lit.filter(has) })) };
    }
    const faultsOf = (model, mode) => Object.keys(FAULTS).filter(id => FAULTS[id].mode === mode && modeOf(model, mode) && say(id, MANUAL[model]));
    // One fault followed through the drawing. It goes only as far as the manual says; every other box is 'unknown', never 'fine'.
    function simulate(model, id) {
      const f = FAULTS[id], manual = MANUAL[model], why = f && manual && say(id, manual), m = f && modeOf(model, f.mode); if (!why || !m) return null;
      const state = {}; for (const b of m.boxes) state[b] = f.then[b] ? { kind: 'effect', text: f.then[b] } : { kind: 'unknown' };
      state[f.box] = Object.assign({ kind: 'assumed' }, f.then[f.box] ? { text: f.then[f.box] } : {});
      const result = x => FAULTS[x].see || FAULTS[x].entry;
      return { id, mode: f.mode, box: f.box, name: f.name, why, state, signs: f.signs.map(s => say(s, manual)).filter(Boolean), same: faultsOf(model, f.mode).filter(x => x !== id && result(x) === result(id)), entry: f.entry, see: result(id) };
    }
    return { FACTS, MODES, FAULTS, MANUAL, ...more, modeOf, faultsOf, simulate, modesOf: model => Object.keys(MODES).filter(k => modeOf(model, k)) };
  }
  const api = Object.assign(make({ FACTS, MODES, FAULTS, MANUAL }), { make });
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasWorks = api;
})(typeof self !== 'undefined' ? self : this);
