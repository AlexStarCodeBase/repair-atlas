// Bean-to-cup (fully automatic) coffee machines. They sit in the coffee section next to the machines in models.js, but share none of its answers:
// they have no portafilter, group head or gasket. Each has its own answers, written here from its maker's manual in our own words.
// The same steps feed the plain list of an answer and its guided check (auto-flows.js), so the two can never disagree.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./models.js') : root.Atlas, { PARTS, S } = A;
  const src = (key, title, url) => { S[key] = [title, url]; };
  src('ph3200', 'Philips: 2200 and 3200 series manual', 'https://cdn.shopify.com/s/files/1/0069/8272/9826/files/22003200.pdf');
  src('phspec', 'Philips: EP3241 data sheet', 'https://www.documents.philips.com/assets/20211008/b2b38fa4a6e1419dbaafadbb008db560.pdf');
  src('evo', "De'Longhi: Magnifica Evo full manual (same series, another market)", 'https://dls.delonghigroup.com/files/docs/5/A1-57132C8433.pdf');
  src('evoquick', "De'Longhi: ECAM29043 US quick guide", 'https://dls.delonghigroup.com/files/pdfmanuals/EN-57132C7700.pdf');
  src('dinamica', "De'Longhi: Dinamica ECAM35075 manual", 'https://dls.delonghigroup.com/files/docs/5/A1-57132C8285.pdf');
  src('jurae8', 'JURA: E8 manual', 'https://cdn.shopify.com/s/files/1/0131/2381/3434/files/jura-e8-user-manual.pdf');
  src('magenta', 'Gaggia: Magenta Plus manual', 'https://www.gaggia.com/app/uploads/2023/10/6420-010-27802-MAN.-GAG.-MAGENTA-Plus-OVERICE-120V-EN-FR-Rev-01-1.pdf');

  src('dlpucks', "De'Longhi: loose or wet coffee pucks", 'https://www.delonghi.com/en-gb/faqs/Why-are-the-coffee-pucks-inside-the-grounds-container-not--compacted/a/10730');
  src('oilybeans', 'Seattle Coffee Gear: oily beans in an automatic', 'https://www.seattlecoffeegear.com/blogs/scg-blog/ask-gail-accidentally-put-oily-beans-superauto');
  src('kanoise', 'KitchenAid: noise, fully automatic machines', 'https://producthelp.kitchenaid.com/Countertop_Appliances/Coffee_and_Espresso/Espresso/Fully_Automatic_Espresso/Operation/Noise_During_Brewing');
  src('wllauto', 'Whole Latte Love: what a super-automatic is', 'https://www.wholelattelove.com/blogs/articles/what-is-a-super-automatic-espresso-machine');
  src('ecsauto', 'ECS Coffee: what happens when you press brew', 'https://ecscoffee.com/blogs/ecs/from-bean-to-button-what-actually-happens-when-you-press-brew-on-a-super-automatic-espresso-machine');

  Object.assign(PARTS, { brewer: ['冲泡组件', 'Brew group'], pucks: ['咖啡渣盒', 'Grounds container'], spout: ['咖啡出口', 'Coffee spout'], milk: ['奶泡器', 'Milk frother'], chute: ['咖啡粉口', 'Ground coffee chute'] });
  const LIST = ['tank', 'grinder', 'chute', 'brewer', 'pump', 'boiler', 'spout', 'pucks', 'milk', 'panel', 'board', 'power', 'tray', 'shell'];
  const SYSTEMS = [
    { id: 'water', zh: '供水', en: 'Water supply', parts: ['tank', 'pump'] }, { id: 'heat', zh: '加热', en: 'Heating', parts: ['boiler'] },
    { id: 'grind', zh: '磨豆', en: 'Grinding', parts: ['grinder', 'chute'] }, { id: 'brew', zh: '冲泡与出咖啡', en: 'Brewing', parts: ['brewer', 'spout', 'pucks'] },
    { id: 'steam', zh: '打奶泡', en: 'Milk', parts: ['milk'] }, { id: 'control', zh: '控制与供电', en: 'Controls and power', parts: ['panel', 'board', 'power'] },
    { id: 'body', zh: '机身与接水', en: 'Housing and drip tray', parts: ['tray', 'shell'] }
  ];

  // A step: [name, part, drawing, reasons, 中文, 中文 detail, English, English detail, more]. The reasons are in auto-flows.js.
  // more.ask = the answers of a question. Its own words stay out of the plain list. more.list = the answer that holds the full steps.
  const HOT = ['水很烫，手离远一点。', 'The water is very hot, so keep your hands clear.'];

  // What each maker's manual says about the same small job.
  const V = {
    ph: {
      own: 'ph3200', shop: ['飞利浦客服', 'Philips support'],
      fine: ['磨豆机正在磨的时候，按下磨豆旋钮，往小数字拧一格。', '旋钮在豆仓里面。只能在磨的时候拧，一次只拧一格。再做 2–3 杯，才看得出变化。', 'While the grinder is running, press the grind knob down and turn it one notch to a lower number.', 'The knob is inside the bean hopper. Turn it only while it grinds, one notch at a time. Make 2–3 more drinks before you judge.'],
      coarse: ['磨豆机正在磨的时候，按下磨豆旋钮，往大数字拧一格。', '旋钮在豆仓里面。只能在磨的时候拧，一次只拧一格。再做 2–3 杯，才看得出变化。', 'While the grinder is running, press the grind knob down and turn it one notch to a higher number.', 'The knob is inside the bean hopper. Turn it only while it grinds, one notch at a time. Make 2–3 more drinks before you judge.'],
      temp: ['把咖啡温度调到最高。', '先关机。按住“咖啡量”键，等它的灯亮起。再按到 3 个灯都亮，按启动键确认，然后开机。', 'Set the coffee temperature to the highest level.', 'Switch the machine off. Hold the coffee quantity icon until its lights come on, tap until all 3 are lit, press start to confirm, then switch on.'],
      strong: ['把咖啡浓度调高一档，再做一杯。', '按“浓度”键，3 档里最高的最浓。', 'Raise the aroma strength one level and make another cup.', 'Tap the aroma strength icon. The highest of the 3 levels is the strongest.'],
      spout: ['用细毛刷或针，把咖啡出口的小孔通一通。', '先关机放凉。通完用湿布擦干净。', 'Clear the small holes in the coffee spout with a pipe cleaner or a needle.', 'Switch off and let it cool first. Wipe it with a damp cloth afterwards.'],
      chute: ['关机并拔掉插头，用勺柄把咖啡粉口里的粉捅下去。', '先取出冲泡组件，再打开粉口的盖子，勺柄上下动几次。掉下来的粉要清干净。', 'Switch off, unplug, and push the packed coffee down the chute with a spoon handle.', 'Take the brew group out first. Open the chute lid and work the handle up and down a few times, then clear away the coffee that falls.'],
      seat: ['取下水箱，加满水，再装回去，推到底。', '没推到底，机器会吸进空气。', 'Take the water tank off, fill it, and push it back in as far as it goes.', 'If it is not fully in, the machine draws in air.']
    },
    evo: {
      own: ['evo', 'evoquick', 'dlgrind'], shop: ["De'Longhi 客服", "De'Longhi support"],
      fine: ['磨豆机正在磨的时候，把磨豆旋钮往 1 的方向拧一格。', '只能在磨的时候拧，一次只拧一格。至少再做 2 杯，才看得出变化。', 'While the grinder is running, turn the grind dial one click towards 1.', 'Turn it only while it grinds, one click at a time. Make at least 2 more cups before you judge.'],
      coarse: ['磨豆机正在磨的时候，把磨豆旋钮往 7 的方向拧一格。', '只能在磨的时候拧，一次只拧一格。至少再做 2 杯，才看得出变化。', 'While the grinder is running, turn the grind dial one click towards 7.', 'Turn it only while it grinds, one click at a time. Make at least 2 more cups before you judge.'],
      temp: ['在设置里把咖啡温度调到“高”。', '按住设置键约 5 秒，等设置的灯亮起，选“咖啡温度”，再选“高”并确认。', 'Set the coffee temperature to high in the settings.', 'Hold the settings button for about 5 seconds until its lights come on, choose coffee temperature, pick high and confirm.'],
      strong: ['把咖啡浓度选为“浓”，再做一杯。', '有淡、中、浓三档。', 'Choose the strong aroma and make another cup.', 'There are three levels: mild, medium and strong.'],
      rinse: ['做咖啡前，先冲洗一次管路。', '按住冲洗键约 5 秒，热水会从咖啡出口流出。' + HOT[0], 'Run a rinse just before you make coffee.', 'Hold the rinse button for about 5 seconds. Hot water runs from the coffee spouts. ' + HOT[1]],
      spout: ['用布擦咖啡出口，再用牙签把小孔通开。', '先放凉。两个出口都要看。', 'Wipe the coffee spouts with a cloth and clear the holes with a toothpick.', 'Let them cool first, and check both.'],
      chute: ['关机并拔掉插头，用刷子清干净咖啡粉口。', '打开粉口的盖子，把结块的粉刷掉。', 'Switch off, unplug, and clear the ground coffee funnel with the brush.', 'Open its lid and brush out the packed coffee.'],
      seat: ['取下水箱，加满水，再装回去，推到底。', '没装到位，缺水的灯会一直亮。', 'Take the water tank off, fill it, and push it back in as far as it goes.', 'If it is not seated, the water light stays on.']
    },
    din: {
      own: ['dinamica', 'dlgrind'], shop: ["De'Longhi 客服", "De'Longhi support"],
      temp: ['在设置里把咖啡温度调高一档。', '按设置键，选“General”，再选“Set temperature”，选好后确认。大杯咖啡变化最明显。', 'Raise the coffee temperature in the settings.', 'Press the settings button, choose General, then Set temperature, pick a higher value and confirm. Long drinks change the most.'],
      strong: ['把咖啡浓度调高一档，再做一杯。', '按浓度键选择。', 'Raise the intensity one level and make another cup.', 'Use the intensity button.'],
      rinse: ['做咖啡前，先冲洗一次管路。', '下面放一个容器，按冲洗键（Rinsing）。' + HOT[0], 'Run a rinse just before you make coffee.', 'Put a container underneath and press the Rinsing button. ' + HOT[1]],
      seat: ['取下水箱，加满水，再装回去，推到底，听到“咔”一声。', '没装到位，屏幕会显示 Fill tank 或 Insert tank。', 'Take the water tank off, fill it, and push it back in until it clicks.', 'If it is not seated, the screen shows Fill tank or Insert tank.']
    },
    jura: {
      own: 'jurae8', shop: ['JURA 客服（1-800-220-5701）', 'JURA support (1-800-220-5701)'],
      fine: ['磨豆机正在磨的时候，把研磨开关往细的方向拧一点。', '开关在咖啡粉口的盖子下面。不在磨的时候拧，会弄坏它。', 'While the grinder is running, turn the grinder switch a little finer.', 'The switch is under the ground coffee cover. Turning it while the grinder is still can damage it.'],
      coarse: ['磨豆机正在磨的时候，把研磨开关往粗的方向拧一点。', '开关在咖啡粉口的盖子下面。不在磨的时候拧，会弄坏它。', 'While the grinder is running, turn the grinder switch a little coarser.', 'The switch is under the ground coffee cover. Turning it while the grinder is still can damage it.'],
      temp: ['把这种饮品的温度调高。', '按住饮品图标约 2 秒，进“Product settings”，把 Temperature 调高，再按 Save。', 'Raise the temperature of this drink.', 'Hold the drink for about 2 seconds, open Product settings, raise Temperature and press Save.'],
      strong: ['把这种饮品的浓度调高，再做一杯。', '按住饮品图标约 2 秒，进“Product settings”，把 Coffee strength 调高，再按 Save。', 'Raise the strength of this drink and make another cup.', 'Hold the drink for about 2 seconds, open Product settings, raise Coffee strength and press Save.'],
      seat: ['取下水箱，倒掉旧水，加满冷水，再装回去。', '先看水箱有没有裂、底下有没有东西垫着。', 'Take the water tank off, fill it with fresh cold water and put it back.', 'Check that it has no crack and that nothing sits underneath it.']
    },
    mg: {
      own: 'magenta', shop: ['Gaggia 客服（1-888-389-4123）', 'Gaggia support (1-888-389-4123)'],
      fine: ['按下豆仓里的磨豆旋钮，用随机的钥匙往细的方向拧一格。', '标记越小，磨得越细。一次只拧一格，再做几杯看变化。', 'Press the grind knob inside the hopper and turn it one notch finer with the key supplied.', 'The smaller the mark, the finer the grind. One notch at a time, then make a few cups.'],
      coarse: ['按下豆仓里的磨豆旋钮，用随机的钥匙往粗的方向拧一格。', '标记越大，磨得越粗。一次只拧一格，再做几杯看变化。', 'Press the grind knob inside the hopper and turn it one notch coarser with the key supplied.', 'The larger the mark, the coarser the grind. One notch at a time, then make a few cups.'],
      temp: ['把这种咖啡的温度调到最高。', '选好饮品，按 TEMP 键，直到显示最高温度。做完后机器会问要不要保存。', 'Set this coffee to the highest temperature.', 'Pick the drink and press TEMP until it shows the highest level. The machine offers to save it afterwards.'],
      strong: ['把咖啡浓度调高一档，再做一杯。', '选好饮品后按浓度键，一共 5 档。', 'Raise the aroma one level and make another cup.', 'Pick the drink, then press the aroma button. There are 5 levels.'],
      spout: ['用小瓶刷把咖啡出口的小孔刷干净。', '先关机放凉。', 'Clean the holes in the coffee spout with a small bottle brush.', 'Switch off and let it cool first.'],
      chute: ['关机并拔掉插头，用勺柄把粉道里的粉清干净。', '先取出冲泡组件，再从上面的咖啡粉口捅几下。掉下来的粉要清走。', 'Switch off, unplug, and clear the coffee duct with a spoon handle.', 'Take the brew group out first, then work the handle in the ground coffee opening. Clear away what falls.'],
      seat: ['取下水箱，加满水，擦净底座，再装回去推到底。', '可以这样取放两三次，把空气赶出来。', 'Take the water tank off, fill it, wipe its seat and push it fully back in.', 'Doing this two or three times helps push the air out.']
    }
  };
  V.din.fine = V.evo.fine; V.din.coarse = V.evo.coarse; V.din.spout = V.evo.spout; V.din.chute = V.evo.chute;

  const pick = (id, part, pic, why, t, more) => [id, part, pic, [].concat(why), ...t, more];
  const DESCALE = ['descale', 'tank', 'descale', [], '做一次除垢。', '下面有完整步骤。先看一遍再开始。', 'Run a descale.', 'The full steps are below. Read them once before you start.', { list: 'adescale' }];
  const WASH = ['wash', 'brewer', 'brewrinse', [], '取出冲泡组件，用清水冲干净，晾干再装回。', '它在侧门里面。下面有完整步骤。', 'Take the brew group out, rinse it, let it dry and put it back.', 'It sits behind the service door. The full steps are below.', { list: 'abrewer' }];
  const why = (s, ...w) => [...s.slice(0, 3), w, ...s.slice(4)];
  const DUNNO = ['unsure', '不确定', 'Not sure'];

  // A first question that sorts out what the reader sees. It is used only where the answers lead to different checks. to = [id, 中文, English, next step, what it points to].
  const sort = (part, pic, why, zh, zd, en, ed, ...ask) => ['sort', part, pic, why, zh, zd, en, ed, { ask }];
  A.sortStep = sort;

  // [title, what is behind it, English title, English text, flags, steps]. k = the family, m = the model.
  const ANSWERS = {
    anocoffee: (v, k) => [['咖啡不出来，或一滴一滴地出', '先看水箱和提示灯，再看磨得是不是太细、出口有没有堵。', 'No coffee comes out, or only drips', 'Check the tank and the warning lights first, then a grind that is too fine and a blocked spout.', { hot: 1 }], [
      ['how', 'spout', 'autodrip', [k === 'jura' || k === 'mg' ? 'auto.fine' : 'auto.tank'], '按下咖啡键后，是哪一种情况？', '在旁边看一杯做完。', 'What happens after you press the coffee button?', 'Watch one cup from start to finish.', { ask: [['lamp', '有灯亮、灯闪或屏幕有提示', 'A light or a message comes on', 'goto:alights'], ['drip', '一滴一滴，很慢', 'Slow drips', 'grind', ['咖啡磨得太细', 'coffee ground too fine']], ['dry', '一点也不出来', 'Nothing at all', 'tank'], [...DUNNO, 'tank']] }],
      pick('tank', 'tank', 'seat', k === 'mg' ? 'auto.air' : 'auto.tank', v.seat),
      ...(k === 'ph' ? [['filter', 'tank', 'autofilter', ['auto.filter'], '取出水箱里的 AquaClean 滤芯，不装滤芯做一杯。', '这样就出咖啡了，说明滤芯没泡好或该换了。滤芯最多用 3 个月。', 'Take the AquaClean filter out of the tank and make a cup without it.', 'If coffee flows now, the filter was not soaked properly or is due for a change. It lasts 3 months at most.']] : []),
      ...(k === 'evo' || k === 'din' ? [['wait', 'panel', 'wait', ['auto.wait'], '等机器恢复到可以用的样子，再选一次咖啡。', '机器发现里面有杂质时，会先停一下。', 'Wait until the machine is ready again, then choose your coffee once more.', 'It pauses by itself when it detects residue inside.']] : []),
      pick('grind', 'grinder', 'autogrind', 'auto.fine', v.coarse),
      ...(k === 'din' ? [['air', 'tank', 'autoair', ['auto.air'], '装上热水嘴，放一点热水，直到水流稳定。', '装了滤芯的机器，水路里可能有气泡。下面放一个杯子。' + HOT[0], 'Fit the hot water spout and run a little hot water until it flows steadily.', 'With a filter fitted, an air bubble can block the water. Put a cup underneath. ' + HOT[1]]] : []),
      ...(k === 'mg' ? [['push', 'spout', 'autoair', ['auto.spout'], '选一杯大杯咖啡，用“咖啡粉”模式，但不放粉。', '热水会把咖啡出口冲开。下面放一个杯子。' + HOT[0], 'Make a long coffee in pre-ground mode, without adding any coffee.', 'The hot water flushes the spout. Put a cup underneath. ' + HOT[1]]] : []),
      ...(v.spout ? [pick('spout', 'spout', 'autospout', 'auto.spout', v.spout)] : []),
      ...(k === 'ph' ? [why(WASH, 'auto.dirty')] : []),
      ...(v.chute ? [pick('chute', 'chute', 'autochute', k === 'evo' || k === 'din' ? 'auto.funnel' : 'auto.chute', v.chute)] : []),
      ...(k === 'ph' || k === 'mg' || k === 'jura' ? [why(DESCALE, 'auto.scale')] : [])
    ]],
    aweak: (v, k) => [['咖啡很稀、很淡', '多半是磨得太粗、浓度调得低，或粉没有顺利落下去。', 'Coffee is watery or weak', 'Usually the grind is too coarse, the strength is set low, or coffee is not dropping through properly.', {}], [
      ['new', 'grinder', 'beans', ['auto.adjust'], '机器是新的、刚换了豆子，或很久没用过吗？', '头几杯淡是正常的，机器还在调整。', 'Is the machine new, did you just change beans, or has it been unused for a long time?', 'The first few cups can be weak while the machine adjusts itself.', { ask: [['yes', '是', 'Yes', 'cups', ['机器还在自己调整', 'the machine still adjusting itself']], ['no', '不是', 'No', 'strong'], [...DUNNO, 'strong']] }],
      ['cups', 'grinder', 'autocups', ['auto.adjust'], '先做 5 杯咖啡，再尝味道。', '机器会自己调整，头几杯偏淡是正常的。', 'Make 5 cups first, then taste again.', 'The machine adjusts itself, so the first cups can be thin.'],
      pick('strong', 'panel', 'autostrong', 'auto.strength', v.strong),
      pick('grind', 'grinder', 'autogrind', 'auto.coarse', v.fine),
      ['beans', 'grinder', 'beans', [k === 'evo' ? 'auto.stale' : 'auto.beansold'], '换一包新鲜的、写着 espresso（意式）的咖啡豆。', '不要用裹了糖或加了香味的豆子，会粘住磨豆机。', 'Try a fresh bag of beans marked "espresso".', 'Avoid beans coated with sugar or flavoring. They can stick in the grinder.'],
      ...(v.chute && k !== 'ph' ? [pick('chute', 'chute', 'autochute', k === 'din' ? 'auto.funnel' : 'auto.thinchute', v.chute)] : []),
      ...(k === 'ph' ? [why(WASH, 'auto.lube')] : [])
    ].filter(s => k === 'ph' || k === 'mg' || k === 'evo' || !['new', 'cups'].includes(s[0]))],
    acold: (v, k) => [['咖啡不够热', '冷杯子、机器闲置和温度设得低，都会让咖啡变凉。', 'Coffee is not hot enough', 'A cold cup, an idle machine or a low temperature setting all cool the coffee.', { hot: 1 }], [
      ...(k === 'ph' ? [sort('milk', 'autoblack', ['auto.milkcool'], '不加奶的咖啡也不够热吗？', '凭记忆回答就行。', 'Is coffee without milk cool too?', 'Answer from memory.', ['no', '只有加奶的不够热', 'Only the milk drinks', 'black', ['牛奶让咖啡变凉了', 'milk cooling the coffee']], ['yes', '不加奶的也不够热', 'Black coffee too', 'cup'], [...DUNNO, 'cup'])] : v.rinse ? [sort('spout', 'autocup', ['auto.idle'], '连着做第二杯，也不够热吗？', '机器停几分钟，里面的管路就凉了。', 'Is a second cup made straight after the first cool too?', 'The pipes inside cool down within a few minutes.', ['first', '只有第一杯不够热', 'Only the first one', 'rinse', ['机器停了一会儿，管路凉了', 'pipes that cooled while the machine stood idle']], ['every', '第二杯也不够热', 'The second one too', 'temp'], [...DUNNO, 'cup'])] : []),
      ['cup', 'spout', 'autocup', ['auto.cup'], '先用热水烫一下杯子，再做咖啡。', '倒掉热水，马上接咖啡。', 'Warm the cup with hot water before you make coffee.', 'Tip the water out and brew straight away.'],
      ...(v.rinse ? [pick('rinse', 'spout', 'autoair', 'auto.idle', v.rinse)] : []),
      pick('temp', 'panel', 'autotemp', k === 'jura' ? 'auto.tempset' : 'auto.temp', v.temp),
      ...(k === 'ph' ? [['black', 'milk', 'autoblack', ['auto.milkcool'], '做一杯不加奶的咖啡，比一比。', '只有加奶的不够热，是奶把咖啡降温了，机器没有坏。', 'Make a cup without milk and compare.', 'If only the milk drink is cool, the milk is cooling it. The machine is fine.']] : []),
      ...(k === 'evo' ? [why(DESCALE, 'auto.scalecold')] : [])
    ]],
    amilk: (v, k, m) => [['打不出奶泡，或奶泡很少', '先看牛奶够不够凉，再把奶泡器拆开洗干净、装紧。', 'No milk foam, or very little', 'Check that the milk is cold, then take the frother apart, wash it and refit it firmly.', { hot: 1 }], [
      sort('milk', 'autosteam', ['auto.milkkind', 'auto.milkdirty'], '打奶泡时，是哪一种情况？', '蒸汽很烫，手离远一点。', 'What happens when it froths milk?', 'Steam is very hot, so keep your hands clear.', ['thin', '有蒸汽，但奶泡很少', 'Steam comes, but little foam', 'cold'], ['none', '蒸汽很小，或吸不到奶', 'Hardly any steam, or no milk is drawn in', 'wash', ['奶泡器里有奶渍，堵住了', 'dried milk blocking the frother']], [...DUNNO, 'cold']),
      ['cold', 'milk', 'automilk', ['auto.milkkind'], ...(k === 'ph' ? ['换成刚从冰箱拿出来的半脱脂或全脂牛奶。', '无乳糖牛奶也可以。不同牌子的奶泡会差很多。', 'Use semi-skimmed or whole milk straight from the fridge.', 'Lactose-free milk works too. Foam differs a lot between brands.'] : k === 'mg' ? ['换成刚从冰箱拿出来的牛奶，蛋白质 3% 以上。', '大约 5°C 最好。壶里只装三分之一。', 'Use milk straight from the fridge with at least 3% protein.', 'About 41°F (5°C) is best. Fill the jug one third full.'] : k === 'jura' ? ['换成刚从冰箱拿出来的牛奶。', '4–8°C（39–46°F）最好。', 'Use milk straight from the fridge.', '39–46°F (4–8°C) is best.'] : ['换成刚从冰箱拿出来的脱脂或半脱脂牛奶。', '大约 5°C 最好。还是不好，就换一个牌子。', 'Use skimmed or semi-skimmed milk straight from the fridge.', 'About 41°F (5°C) is best. If that does not help, try another brand.'])],
      ...(k === 'din' ? [['dial', 'milk', 'autodial', ['auto.milkdial'], '把奶壶上的旋钮转到奶泡多的位置。', '停在 CLEAN 或“无奶泡”的位置，就打不出奶泡。', 'Turn the dial on the milk container to more froth.', 'On CLEAN or no froth it makes no foam.']] : []),
      ...(m === 'ep3241' ? [
        ['click', 'milk', 'latteclick', ['auto.milkfit'], '把 LatteGo 奶壶重新装紧，听到“咔”一声。', '奶壶上端先勾进框架，再把下端按紧。整个装到机器上，也要按到底。', 'Refit the LatteGo milk container until it clicks.', 'Hook the top into the frame, then press the bottom home. Push the whole unit fully onto the machine too.'],
        ['wash', 'milk', 'lattewash', ['auto.milkdirty'], '拆开 LatteGo，把奶壶和框架都洗干净。', '用温水加洗洁精冲洗，或放进洗碗机。', 'Take LatteGo apart and wash the container and the frame.', 'Use lukewarm water with washing-up liquid, or the dishwasher.']]
      : m === 'ep2220' ? [
        ['wash', 'milk', 'autofroth', ['auto.milkdirty', 'auto.milkhole'], '等奶泡器放凉，取下来拆开冲洗。', '金属管上有个小孔，要完全通开。再把两个零件装回去。', 'Let the frother cool, take it off, pull it apart and rinse it.', 'The small hole in the metal tube must be completely clear. Then fit the two parts back together.'],
        ['deep', 'milk', 'autodeep', ['auto.milkdeep'], '打奶时，奶泡器只伸进牛奶约 1 厘米。', '牛奶约 100 毫升。每次最多打 90 秒。', 'Put the frother only about 1 cm (½ in) into the milk.', 'Use about 100 ml of milk, for 90 seconds at most.']]
      : k === 'evo' ? [
        ['wash', 'milk', 'autofroth', ['auto.milkdirty', 'auto.milkhole'], '放凉后，把奶泡器逆时针转下来，拆开洗。', '用牙签通开里面小管上的两个小孔。装回时往上推，转紧。', 'Once cool, turn the cappuccino maker counter-clockwise, pull it off and wash it.', 'Clear the two holes in its inner tube with a toothpick. Push it back up and turn it tight.'],
        ['steam', 'milk', 'autosteam', ['auto.steamknob'], '把蒸汽旋钮拧到底，再打一次。', '没拧到底，蒸汽就不够。小心烫伤。', 'Open the steam knob fully and froth again.', 'If it is not fully open there is not enough steam. Mind the heat.']]
      : k === 'din' ? [
        ['wash', 'milk', 'autolid', ['auto.milkdirty'], '拆开奶壶的盖子、旋钮和吸奶管，用热水洗干净。', '看吸奶管和出奶嘴有没有被奶堵住。', 'Take the milk lid, dial and tubes apart and wash them in hot water.', 'Check that the intake tube and the milk spout are not blocked with dried milk.'],
        ['nozzle', 'milk', 'autonozzle', ['auto.milknozzle'], '用海绵擦干净机器上接奶壶的接口。', '然后把奶壶推到底。', 'Wipe the connector that the milk container plugs into with a sponge.', 'Then push the container fully in.']]
      : k === 'jura' ? [
        ['wash', 'milk', 'autofroth', ['auto.milkdirty'], '拔下奶管，取下奶泡器，全部拆开冲洗。', '奶渍很硬，就先泡在 250 毫升水加一份 JURA 奶路清洁剂里。装回时每个零件都要推紧。', 'Pull off the milk pipe, take the frother off, pull it all apart and rinse it.', 'For hard residue, soak the parts first in 8.5 oz (250 ml) of water with one dose of JURA milk cleaner. Push every part firmly back together.'],
        ['pipe', 'milk', 'autopipe', ['auto.milkpipe'], '换一根新的奶管和出奶嘴。', '大约 3 个月就该换一次。', 'Fit a new milk pipe and milk spout.', 'They are due about every 3 months.'],
        ['black', 'milk', 'autoconnector', ['auto.milkhole'], '取下奶泡器，拧下黑色接头，清洗干净。', '只在蒸汽或水很小、水泵声音很轻时做。用咖啡粉量勺上的六角孔来拧，装回时只用手拧紧。先放凉。', 'Take the frother off, unscrew the black connector and clean it.', 'Do this only if there is little steam or water and the pump is very quiet. Use the hexagonal hole in the coffee spoon, and tighten by hand only. Let it cool first.']]
      : [
        ['wash', 'milk', 'autofroth', ['auto.milkdirty', 'auto.milkfit'], '放凉后，取下奶泡器，拆开用清水洗。', '装回时每个零件都要装到位。用蒸汽棒的那款，拧下喷嘴冲洗。', 'Once cool, take the frother off, pull it apart and rinse it.', 'Fit every part back properly. On the version with a steam wand, unscrew the tip and rinse that.'],
        ['purge', 'milk', 'autoair', ['auto.milkhole'], '放一点热水，把里面的奶冲出来。', '下面放一个杯子，选“HOT WATER”。可能先喷蒸汽，手离远一点。', 'Run a little hot water to flush out the milk inside.', 'Put a cup underneath and choose HOT WATER. Steam may come first, so keep clear.']])
    ]],
    astuck: (v, k) => k === 'jura' ? null : [['冲泡组件取不出来，或装不回去', '机器没关好，或组件停的位置不对。不要硬拉硬塞。', 'The brew group will not come out or go back in', 'The machine is not fully off, or the group stopped in the wrong position. Do not force it.', { elec: 1 }], [
      ['which', 'brewer', 'brewout', ['auto.stuck' + (k === 'evo' || k === 'din' ? 'on' : 'out')], '是取不出来，还是装不回去？', '指侧门里面的冲泡组件。', 'Will it not come out, or not go back in?', 'This is about the brew group behind the side door.', { ask: [['out', '取不出来', 'It will not come out', 'out'], ['in', '装不回去', 'It will not go in', 'in'], [...DUNNO, 'out']] }],
      ...(k === 'evo' || k === 'din' ? [
        ['out', 'panel', 'autooff', ['auto.stuckon'], '用电源键关机，等机器完全停下，再取一次。', '先取下水箱，再开侧门。两边的彩色按钮要同时往里按，再往外拉。', 'Switch off with the power button, wait until it has fully stopped, then try again.', 'Take the tank off and open the door. Press both colored buttons inwards together, then pull.', { still: 'hand' }],
        ['in', 'brewer', 'brewlever', ['auto.stucklever'], '把组件上的两个小杆压一下，再顺着导轨推进去。', '按住 PUSH 的位置推到底，听到“咔”一声。两个彩色按钮要弹出来。', 'Press the two levers on the group, then slide it back along the rails.', 'Push on the PUSH mark until it clicks. Both colored buttons should pop out.']
      ] : [
        ['out', 'brewer', 'autooff', ['auto.stuckout'], '关上侧门，装好水箱和接水盘，关机再开机。', '机器会把组件送回正确位置。等它热好，再关机取一次。', 'Close the service door, refit the tank and tray, then switch off and on again.', 'The machine moves the group back into place. Wait until it is ready, switch off and try again.', { still: 'hand' }],
        ['in', 'brewer', 'brewlever', ['auto.stuckin'], '把组件底部的拨杆压到底，再装一次。', k === 'ph' ? '黄色圆筒上的箭头，要对准黑色箭头和 N。推进去时不要按 PUSH。' : '侧面两个黄色标记要对齐，黄色挂钩要推到最高。推进去时不要按 PUSH。', 'Push the lever at the bottom of the group fully down, then try again.', k === 'ph' ? 'The arrow on the yellow cylinder must line up with the black arrow and the N. Do not press PUSH while sliding it in.' : 'The two yellow marks on the side must match and the yellow hook must be all the way up. Do not press PUSH while sliding it in.'],
        ['reset', 'power', 'autooff', ['auto.stuckin'], k === 'ph' ? '先不装组件，关好侧门，装好水箱。关机拔电，等 30 秒再开机。' : '先不装组件，装好接水盘和渣盒，关好侧门。拔掉插头再插上。', '机器会自己回到起点。再按上一步的方法装回组件。', k === 'ph' ? 'Leave the group out, close the door and refit the tank. Switch off, unplug, wait 30 seconds and switch on.' : 'Leave the group out, refit the drip tray and grounds container and close the door. Unplug, then plug in again.', 'The machine returns to its start position. Then refit the group as in the step before.']
      ])
    ]],
    apucks: (v, k) => [['渣盒倒空了，灯还亮着', '机器是靠数杯数来提醒的。关着机倒渣，它不会重新数。', 'Grounds container light stays on after emptying', 'The machine counts cups to know when it is full. Emptying it while switched off does not reset the count.', {}], [
      sort('pucks', 'pucksout', [k === 'evo' || k === 'din' ? 'auto.pucksday' : 'auto.pucksoff'], '倒渣的时候，机器是开着的吗？', '关着机倒，它不会重新数。', 'Was the machine switched on when you emptied it?', 'If it was off, the count does not reset.', ['off', '是关着的', 'No, it was off', 'on', ['关着机倒渣，机器没有重新数', 'emptying it while the machine was off']], ['on', '是开着的', 'Yes, it was on', 'seat'], [...DUNNO, 'on']),
      ['on', 'pucks', 'pucksout', [k === 'evo' || k === 'din' ? 'auto.pucksday' : 'auto.pucksoff'], '机器开着时，取出接水盘和渣盒，倒空。', k === 'ph' || k === 'mg' ? '等 5 秒以上，再装回去。装回太快，机器没有归零。' : '洗干净，再推回去，推到底。', 'With the machine switched on, take out the drip tray and grounds container and empty them.', k === 'ph' || k === 'mg' ? 'Leave it out for at least 5 seconds. Too quick, and the count does not reset.' : 'Rinse them and push them all the way back in.'],
      ['seat', 'tray', 'trayin', ['auto.trays'], '把接水盘和渣盒再推一次，推到底。', '没推到底，机器也会报警。', 'Push the drip tray and grounds container in once more, all the way.', 'The machine also warns you when they are not fully in.'],
      ...(k === 'evo' || k === 'din' ? [['days', 'pucks', 'autodays', ['auto.pucksdays'], '渣盒没满也提示，就照样倒一次。', '做第一杯后 72 小时，机器也会要求清空，这是正常的。平时不要拔掉插头，否则时间算不准。', 'Empty it even if it is not full.', 'The machine also asks 72 hours after the first coffee. That is normal. Leave it plugged in between uses, or it loses count of the time.']] : [])
    ]],
    awetpucks: (v, k) => [['咖啡渣很湿、散开不成饼', '多半是磨得太粗，或粉太少，压不紧。', 'Used coffee is wet and falls apart', 'Usually the grind is too coarse or there is too little coffee to press together.', {}], [
      sort('pucks', 'pucksout', ['auto.wetempty'], '你看的是刚做出来的咖啡渣吗？', '放了几天的渣会自己散开。', 'Are you looking at fresh pucks?', 'Pucks left for days fall apart by themselves.', ['yes', '是刚做的', 'Yes, just made', 'finer', ['磨得太粗，压不紧', 'a grind that is too coarse to hold together']], ['old', '放了一段时间', 'No, they have been there a while', 'empty', ['放久了，自己散开的', 'pucks that fell apart with time']], [...DUNNO, 'empty']),
      ['empty', 'pucks', 'pucksout', ['auto.wetempty'], '倒空渣盒，做两杯，再看新的咖啡渣。', '放了几天的渣会自己散开，不能用来判断。', 'Empty the grounds container, make two cups and look at the fresh pucks.', 'Pucks left for days fall apart by themselves, so judge only fresh ones.', { still: 'finer', good: ['yes', '新的渣成饼', 'The fresh ones hold together'] }],
      pick('finer', 'grinder', 'autogrind', 'auto.wetpuck', v.fine),
      pick('strong', 'panel', 'autostrong', 'auto.wetdose', v.strong)
    ]],
    ahopper: (v, k) => [['豆仓里放错了：咖啡粉、油亮的豆子或别的东西', '豆仓只能放烘好的咖啡豆。粉和油会把磨豆机堵住。', 'Something wrong in the bean hopper: ground coffee, oily beans or an object', 'The hopper is only for roasted beans. Ground coffee and oil clog the grinder.', {}], [
      sort('grinder', 'autohopper', ['auto.wrongbeans', 'auto.powder'], '放错的是什么？', '先不要再磨。', 'What went into the hopper?', 'Do not grind any more for now.', ['oily', '表面油亮的豆子', 'Beans that look oily', 'light', ['豆子太油，粘住了磨豆机', 'oily beans sticking in the grinder']], ['powder', '咖啡粉', 'Ground coffee', 'stop', ['咖啡粉堵住了磨豆机。以后要倒进单独的粉口', 'ground coffee clogging the grinder. It belongs in its own opening']], ['unsure', '硬的东西，或不确定', 'Something hard, or not sure', 'object', ['磨豆机里可能有硬东西', 'something hard in the grinder']]),
      ['stop', 'grinder', 'autohopper', ['auto.wrongbeans'], '不要再磨。关机拔电，倒出豆子，用吸尘器把豆仓吸干净。', '不要把手指伸进磨豆机，也不要倒水冲。', 'Stop grinding. Switch off, unplug, tip out what you can and vacuum the hopper clean.', 'Keep your fingers out of the grinder and never rinse it with water.'],
      ['light', 'grinder', 'beans', ['auto.oily'], '换上浅烘或中烘、表面不油的豆子，做两三杯。', '能把里面剩下的油和粉带出来。头几杯味道会怪，倒掉。', 'Fill in light or medium roast beans that do not look oily and make two or three cups.', 'They carry out the oil and powder left inside. The first cups taste odd, so tip them out.', { still: 'hand' }],
      ['object', 'grinder', 'autohopper', ['auto.stone'], '硬的东西：关机拔电，倒出豆子，用吸尘器吸走。', '不要把手指伸进磨豆机。装回一点豆子，再做一杯，听声音。一响就马上关掉。', 'Something hard: switch off, unplug, tip out the beans and vacuum it out.', 'Keep your fingers out of the grinder. Put a few beans back, make a cup and listen. Switch off at once if it is loud.', { still: 'hand', bad: ['no', '还是很响，或吸不出来', 'Still loud, or it will not come out'] }]
    ]],
    aleak: (v, k, m) => [['机器下面或旁边有水', '多半是接水盘满了，或水箱没装到位。先确认水没有碰到插头。', 'Water under or around the machine', 'Usually a full drip tray or a badly seated tank. First make sure no water has reached the plug.', { elec: 1 }], [
      ['wet', 'power', 'wetplug', ['leak.anypower'], '插头、插座或电源线沾到水了吗？', '只看，不要用手摸。', 'Has water reached the plug, the outlet or the power cord?', 'Only look. Do not touch.', { say: ['先看插头和插座。沾到水就不要碰，先断开这一路电源。', 'Look at the plug and outlet first. If they are wet, do not touch them. Switch off that circuit.'], ask: [['yes', '沾到了', 'Yes, it is wet', 'stop'], ['no', '没有，都是干的', 'No, all dry', 'tray'], ['unsure', '看不清', 'Cannot tell', 'stop']] }],
      ['tray', 'tray', 'trayout', [k === 'jura' ? 'leak.anytray' : 'auto.leaktray'], '倒空接水盘和渣盒，擦干台面，再推回去。', '接水盘里有水是正常的，机器每次都会冲洗。每天倒一次。', 'Empty the drip tray and grounds container, dry the counter and push them back in.', 'Water in the tray is normal, because the machine rinses itself. Empty it every day.'],
      ...(k === 'evo' ? [['grille', 'tray', 'trayin', ['auto.leakgrille'], '看接水盘上面的格栅有没有装回去。', '洗完忘了装，水和蒸汽就会跑到外面。', 'Check that the drip tray grille is back in place.', 'If it was left off after cleaning, steam and water get out.']] : []),
      ...(k === 'ph' || k === 'jura' || k === 'mg' ? [['level', 'shell', 'autolevel', ['auto.leaklevel'], '把机器放在平的台面上。', '放歪了，接水盘会从一边流出来。', 'Stand the machine on a level surface.', 'If it tilts, water runs out of one side of the tray.']] : []),
      ['tank', 'tank', 'autotankdry', [k === 'ph' ? 'auto.leaktank' : 'leak.anytank'], '取下水箱，擦干外面，看有没有裂缝，再装回推到底。', '装回后在旁边垫一张纸巾，看哪里先湿。', 'Take the tank off, dry it, look for cracks, then push it fully back in.', 'Lay a paper towel beside the machine and see where it gets wet first.'],
      ...(m === 'ep3241' ? [['latte', 'milk', 'latteclick', ['auto.leaklatte'], '漏的是牛奶，就把 LatteGo 奶壶重新装紧。', '上端先勾进框架，下端按紧，听到“咔”一声。', 'If it is milk, refit the LatteGo container.', 'Hook the top into the frame and press the bottom until it clicks.']] : []),
      ...(k === 'ph' ? [why(WASH, 'auto.leakbrewer')] : [])
    ]],
    apower: (v, k) => [['开不了机，没有反应', '先排除焦味、破损和沾水，再看插头和插座。', 'It will not turn on', 'Rule out a burning smell, damage and water first, then check the plug and the outlet.', { elec: 1 }], [
      ['safe', 'power', 'wetplug', ['power.burn', '?auto.cord'], '有没有下面这些情况？', '只看和闻，不要用手摸插头。', 'Do you notice any of these?', 'Only look and smell. Do not touch the plug.', { say: ['有焦味、电源线破损或沾了水，就不要插电，联系' + v.shop[0] + '。', 'If there is a burning smell, a damaged cord or water on it, do not plug it in. Contact ' + v.shop[1] + '.'], ask: [['burn', '焦味、发烫、破损或电到手', 'Burning smell, heat, damage or a shock', 'danger'], ['trip', '一开机就跳闸', 'It trips the breaker', 'trip'], ['fine', '都没有，是干的', 'None of these, and dry', 'outlet'], ['unsure', '沾了水，或看不清', 'Wet, or cannot tell', 'stop']] }],
      ['outlet', 'power', 'testlamp', ['power.outlet'], '拔下插头，把一盏灯插到同一个插座上试试。', '灯不亮，就是插座没电，换一个插座。', 'Unplug the machine and try a lamp in the same outlet.', 'If the lamp stays off, the outlet has no power. Use another one.', { good: ['yes', '换插座后能开机', 'It turns on in another outlet'], still: 'plug', bad: ['no', '插座有电，机器还是没反应', 'The outlet works, the machine does not'] }],
      ['plug', 'power', 'plugfine', [k === 'ph' || k === 'jura' ? 'power.plug' : 'auto.plug'], '把插头完全插进墙上的插座。', '不要用插线板。', 'Push the plug fully into a wall outlet.', 'Do not use a power strip.'],
      ...(k === 'din' ? [['main', 'power', 'autoswitch', ['auto.mainswitch'], '把机器背后的总开关按到 I。', '然后再按前面的电源键。', 'Set the main switch on the back of the machine to I.', 'Then press the power button on the front.']] : []),
      ...(k === 'mg' ? [['hold', 'panel', 'hold', ['auto.hold'], '按住电源键几秒再松手。', '只点一下，它可能不会开。', 'Hold the power button for a few seconds, then let go.', 'A quick tap may not switch it on.']] : []),
      ...(k === 'ph' || k === 'jura' || k === 'evo' ? [['seat', 'tray', 'trayin', ['power.seat'], '装好水箱、接水盘和渣盒，关好门和盖子，再开机。', '有的机器少装一样就不启动。', 'Fit the tank, drip tray and grounds container, close every door and lid, then switch on.', 'Some machines will not start with a part missing.']] : [])
    ]],
    awater: (v, k) => [['水箱有水，还是提示加水或抽不上水', '水箱没推到底，或水路里有空气。', 'It asks for water, or draws none, with a full tank', 'The tank is not fully in, or there is air in the water path.', { hot: 1 }], [
      ...(k === 'ph' || k === 'evo' || k === 'din' ? [sort('panel', 'autoair', ['auto.air'], '是哪一种情况？', '看灯或屏幕，也听一听水泵。', 'Which one is it?', 'Look at the lights or the screen, and listen for the pump.', ['light', '只是提示加水', 'It only asks for water', 'seat', ['水箱没有推到底', 'a tank that is not fully in']], ['air', '水泵在响，却不出水', 'The pump runs, but no water comes', k === 'ph' ? 'filter' : 'run', ['水路里有空气', 'air in the water path']], [...DUNNO, 'seat'])] : []),
      pick('seat', 'tank', 'seat', k === 'jura' ? 'auto.tank' : 'auto.air', v.seat),
      ...(k === 'ph' ? [['filter', 'tank', 'autofilter', ['auto.filterair'], '取出 AquaClean 滤芯，摇 5 秒，倒着泡进冷水里再装回。', '没有泡透的滤芯会吸进空气，声音很大，也不出水。', 'Take the AquaClean filter out, shake it for 5 seconds, soak it upside down in cold water and refit it.', 'A filter that is not soaked lets air in, which is loud and stops the water.'],
        ['run', 'milk', 'autoair', ['auto.air'], '警示灯亮、启动灯又在闪：奶泡器或热水口下面放杯子，按启动键。', '机器会把空气排出来。会喷出小股热水，手离远一点。', 'Alarm light on and start light flashing: put a cup under the hot water spout or frother and press start.', 'The machine pushes the air out. Small jets of hot water come first, so keep clear.']] : []),
      ...(k === 'evo' ? [['run', 'milk', 'autosteam', ['auto.air'], '在奶泡器下面放一个杯子，按“Steam”键。', '水路空了，机器就会这样提示。水和蒸汽很烫，手离远一点。', 'Put a cup under the cappuccino maker and press the Steam button.', 'This is what the empty water circuit light asks for. Water and steam are very hot, so keep clear.']] : []),
      ...(k === 'din' ? [['run', 'milk', 'autoair', ['auto.air'], '装上热水嘴，下面放杯子，按 OK，让水流到正常。', '屏幕会显示 Water circuit empty。' + HOT[0], 'Fit the hot water spout, put a cup underneath and press OK until water flows normally.', 'The screen shows Water circuit empty. ' + HOT[1]]] : []),
      ...(k === 'mg' ? [['filter', 'tank', 'autofilter', ['auto.air'], '取出 INTENZA+ 滤芯，摇一摇，再装回去。', '这样能把滤芯里的空气赶出来。', 'Take the INTENZA+ filter out, shake it and put it back.', 'This gets the air out of the filter.']] : []),
      ...(k === 'jura' ? [['soak', 'tank', 'autosoak', ['auto.tankscale'], '给水箱除水垢：装满水，溶 3 片 JURA 除垢片，泡一夜。', '先取下滤芯。泡完彻底冲净，再加清水。', 'Descale the tank: fill it with water, dissolve 3 JURA descaling tablets and leave it overnight.', 'Take the filter out first. Rinse the tank very well before you use it again.']] : [])
    ]],
    anoise: (v, k) => [['声音很大，或和平时不一样', '磨豆和水泵的声音是正常的。突然变响，先看水箱，再看磨豆机。', 'It is loud, or sounds different', 'Grinding and pumping are normally noisy. If it suddenly gets louder, check the tank first, then the grinder.', {}], [
      ['when', 'shell', 'autonoise', [k === 'jura' ? 'auto.stone' : 'auto.airnoise'], '什么时候最响？', '站在旁边听一杯做完。', 'When is it loudest?', 'Listen while it makes one cup.', { ask: [['grind', '磨豆的时候，有刺耳的碎裂声', 'While grinding, with harsh cracking', k === 'evo' || k === 'din' ? 'empty' : 'stone', ['磨豆机里有异物', 'a foreign object in the grinder']], ['pump', '出水的时候', 'While water is running', 'seat', ['水路里有空气', 'air in the water path']], [...DUNNO, 'seat']] }],
      pick('seat', 'tank', 'seat', 'auto.airnoise', v.seat, k === 'evo' || k === 'din' ? { still: 'hand' } : k === 'ph' ? {} : { still: 'hand' }),
      ...(k === 'ph' ? [['filter', 'tank', 'autofilter', ['auto.filterair'], '取出 AquaClean 滤芯，摇 5 秒，泡透再装回。', '没有泡透，机器会吸进空气，声音很大。', 'Take the AquaClean filter out, shake it for 5 seconds, soak it and refit it.', 'If it is not soaked, the machine draws in air and gets loud.'],
        ['wash', 'brewer', 'brewrinse', ['auto.noisebrewer'], '取出冲泡组件，冲洗干净，再上一层薄薄的润滑脂。', '下面有完整步骤。', 'Take the brew group out, rinse it and apply a thin layer of grease.', 'The full steps are below.', { list: 'abrewer', still: 'hand' }]] : []),
      ...(k === 'evo' || k === 'din' ? [['empty', 'grinder', 'autohopper', ['auto.stone'], '关机拔电，倒出咖啡豆，用吸尘器把豆仓里的异物吸走。', '不要把手指伸进磨豆机。再放一点豆子，插电做一杯，听声音。', 'Switch off, unplug, empty the beans and vacuum any foreign objects out of the hopper.', 'Keep your fingers out of the grinder. Add a few beans, plug in, make a cup and listen.']] : []),
      ['stone', 'grinder', 'autostone', ['auto.stone'], '停止使用，关机拔电，不要自己拆磨豆机。', '里面可能有石子等硬东西。联系' + v.shop[0] + '。', 'Stop using it, switch off, unplug, and do not open the grinder.', 'There may be a stone or another hard object inside. Contact ' + v.shop[1] + '.', { end: 1 }]
    ]],
    ataste: (v, k) => [['咖啡太酸或太苦', '机器没有坏，多半是磨的粗细和温度不合适。每次只改一样。', 'Coffee tastes too sour or too bitter', 'The machine is usually fine. The grind or the temperature does not suit the beans. Change one thing at a time.', {}], [
      ['which', 'spout', 'tsour', ['auto.sour', 'auto.bitter'], '喝起来更像哪一种？', '酸像柠檬，苦像没加糖的浓茶。', 'Which is it closer to?', 'Sour is like lemon. Bitter is like strong black tea.', { ask: [['sour', '太酸', 'Too sour', 'finer', ['咖啡没有冲够', 'coffee that is under-extracted']], ['bitter', '太苦', 'Too bitter', 'coarser', ['咖啡冲过头了', 'coffee that is over-extracted']], [...DUNNO, 'fresh']] }],
      pick('finer', 'grinder', 'autogrind', 'auto.sour', v.fine, { still: 'hotter', tag: ['太酸：', 'Too sour: '] }),
      pick('hotter', 'panel', 'autotemp', 'auto.sourcold', v.temp, { still: 'fresh', tag: ['还是酸：', 'Still sour: '] }),
      pick('coarser', 'grinder', 'autogrind', 'auto.bitter', v.coarse, { tag: ['太苦：', 'Too bitter: '] }),
      ['fresh', 'grinder', 'beans', ['auto.beansold'], '换一包新鲜的咖啡豆再试。', '看包装上的烘焙日期。', 'Try a fresh bag of beans.', 'Look for the roast date on the bag.']
    ]]
  };

  // Jobs with a fixed order, and the meaning of the lights. Plain lists: [中文 title, text, [steps]], [English ...], flags.
  const L = (zh, en, flags = {}) => [zh, en, flags];
  const JOBS = {
    alights: {
      ph: L(['警示灯怎么看', '灯在面板上。先按灯的意思处理，再继续用。', ['“水箱”灯亮：加满水，把水箱推到底。', '“渣盒”灯亮：机器开着时倒空，等 5 秒再装回。', '三角警示灯一直亮：渣盒或接水盘没放好，或侧门没关。', '三角警示灯在闪：冲泡组件没装好或卡住。取出来冲洗、上润滑脂，再装回。', '警示灯亮、启动灯在闪：里面有空气。加满水，奶泡器或热水口下面放杯子，按启动键。小心热水。', '饮品的灯一个接一个亮：正在加热，等它们全部常亮。', '所有警示灯一起闪：拔掉插头，取出 AquaClean 滤芯，清理咖啡粉口和冲泡组件，再开机。还在闪，就关机等 30 分钟。仍然闪，联系飞利浦客服。']],
        ['What the warning lights mean', 'The lights are on the front panel. Deal with the one that is lit, then carry on.', ['Water tank light: fill the tank and push it fully in.', 'Grounds container light: empty it with the machine on, and wait 5 seconds before you put it back.', 'Triangle alarm light on: the grounds container or drip tray is not in place, or the service door is open.', 'Triangle alarm light flashing: the brew group is not in place or is stuck. Take it out, rinse and grease it, then refit it.', 'Alarm light on and start light flashing: there is air inside. Fill the tank, put a cup under the hot water spout or frother and press start. Mind the hot water.', 'Drink lights coming on one by one: it is heating. Wait until they all stay lit.', 'All warning lights flashing: unplug it, take out the AquaClean filter, clear the ground coffee chute and brew group, then switch on. Still flashing: switch off for 30 minutes. If that fails, contact Philips support.']]),
      evo: L(['指示灯怎么看', '每个图案的意思不一样。先处理亮着的那个。', ['饮品的灯在闪：正在加热，等一会儿。', '水箱的灯亮：加满水，把水箱推到底。', '渣盒的灯亮：倒空渣盒和接水盘，装好推到底。', '咖啡豆的灯亮：加豆，再按任意键。', '提示水路空了的灯亮：奶泡器下面放杯子，按“Steam”键。小心热水。', '除垢的灯亮：该除垢了，照“怎么除垢”做。', '总警报的灯亮：机器里面很脏，或冲泡组件没装回。清理后还亮，联系 De\'Longhi 客服。']],
        ['What the lights mean', 'Each symbol means something different. Deal with the one that is lit.', ['Drink lights flashing: it is heating. Wait a moment.', 'Water tank light: fill the tank and push it fully in.', 'Grounds container light: empty the container and the drip tray, then push both fully in.', 'Coffee bean light: add beans, then press any button.', 'Empty water circuit light: put a cup under the cappuccino maker and press Steam. Mind the hot water.', 'Descale light: descaling is due. Follow "How to descale".', "General alarm light: the inside is very dirty, or the brew group is missing. If it stays on after cleaning, contact De'Longhi support."]]),
      din: L(['屏幕上的提示怎么看', '屏幕是英文提示。找到你看到的那一句，照着做。', ['Fill tank 或 Insert tank：加满水，把水箱推到底，听到“咔”一声。', 'Empty grounds container：机器开着时，倒空渣盒和接水盘。', 'Ground too fine：磨豆时把旋钮往 7 拧一格。', 'Fill beans container：加咖啡豆。豆子还有，就清理咖啡粉口。', 'Insert brewing group assembly：冲泡组件没装回，照“冲泡组件怎么取、洗、装”做。', 'Water circuit empty：装好热水嘴，下面放杯子，按 OK。小心热水。', 'Set dial to CLEAN：奶壶的旋钮转到 CLEAN，冲洗奶路。', 'General alarm：机器里面很脏，按清洁步骤清理。清完还显示，联系 De\'Longhi 客服。']],
        ['What the messages mean', 'Find the message you see and do what it asks for.', ['Fill tank or Insert tank: fill it and push it in until it clicks.', 'Empty grounds container: empty the container and drip tray with the machine on.', 'Ground too fine: turn the grind dial one click towards 7 while it grinds.', 'Fill beans container: add beans. If there are beans, clear the ground coffee funnel.', 'Insert brewing group assembly: the brew group is not back in. See "Remove, rinse and refit the brew group".', 'Water circuit empty: fit the hot water spout, put a cup underneath and press OK. Mind the hot water.', 'Set dial to CLEAN: turn the dial on the milk container to CLEAN to rinse the milk path.', "General alarm: the inside is very dirty. Follow the cleaning steps. If it still shows, contact De'Longhi support."]]),
      jura: L(['屏幕上的提示怎么看', '屏幕是英文提示。找到你看到的那一句，照着做。', ['Fill water tank：加满冷水，装回水箱。', 'Empty grounds 或 Empty drip tray：机器开着时，倒空渣盒和接水盘。', 'Drip tray not fitted：把接水盘推到底。', 'Fill bean container：加咖啡豆。', 'Too hot：等几分钟，让机器降温。', 'Clean、Descale 或 Clean the milk system：按提示运行对应的程序。', 'ERROR 2 或 ERROR 5：机器太冷，在室温下放暖再开。', '其他 ERROR：停用，联系 JURA 客服（1-800-220-5701）。']],
        ['What the messages mean', 'Find the message you see and do what it asks for.', ['Fill water tank: fill it with cold water and put it back.', 'Empty grounds or Empty drip tray: empty both with the machine on.', 'Drip tray not fitted: push the tray fully in.', 'Fill bean container: add beans.', 'Too hot: wait a few minutes for it to cool.', 'Clean, Descale or Clean the milk system: run the program it asks for.', 'ERROR 2 or ERROR 5: the machine is too cold. Let it warm up to room temperature.', 'Any other ERROR: stop and contact JURA support (1-800-220-5701).']]),
      mg: L(['屏幕上的错误代码怎么看', '屏幕会显示一把钥匙和一个数字。', ['01：磨豆机或粉道堵了。拔电，取出冲泡组件，用勺柄清理粉道。', '03 或 04：冲泡组件脏了、缺润滑或没装好。取出来清洗，再装回。', '05：水路里有空气。把水箱取放两三次，擦净底座。有滤芯，就取出来摇一摇。', '14：机器过热。关机等 30 分钟再开，可以重复 2–3 次。', '渣盒的图标一直在：机器开着时倒空，等 5 秒再装回。', '其他代码，或照做后还显示：联系 Gaggia 客服（1-888-389-4123）。']],
        ['What the error codes mean', 'The screen shows a key and a number.', ['01: the grinder or coffee duct is blocked. Unplug, take the brew group out and clear the duct with a spoon handle.', '03 or 04: the brew group is dirty, dry or badly seated. Take it out, clean it and refit it.', '05: there is air in the water path. Take the tank off and refit it two or three times and wipe its seat. If it has a filter, take that out and shake it.', '14: the machine overheated. Switch off for 30 minutes, then on again. You can do this 2–3 times.', 'Grounds container icon stays on: empty it with the machine on and wait 5 seconds before refitting.', 'Any other code, or it comes back: contact Gaggia support (1-888-389-4123).']])
    },
    abrewer: {
      ph: L(['冲泡组件怎么取、洗、装', '它负责把咖啡粉压实，再冲咖啡。每周冲洗一次，咖啡就不容易堵。', ['关机，取下水箱，打开侧门。', '按住 PUSH，抓住把手把冲泡组件拉出来。', '用清水冲干净，上面的滤网也要冲。不要用洗洁精，不要用布擦，自然晾干。', '每 2 个月，在活塞、底部的轴和两边导轨上涂一层薄薄的飞利浦润滑脂。', '看黄色圆筒上的箭头有没有对准黑色箭头和 N。没对准，就把底部拨杆压到底。', '顺着导轨推进去，听到“咔”一声。推的时候不要按 PUSH。', '关好侧门，装回水箱。']],
        ['Remove, rinse and refit the brew group', 'This part presses the coffee and brews it. Rinse it once a week and it is less likely to clog.', ['Switch off, take the water tank off and open the service door.', 'Press PUSH and pull the brew group out by its grip.', 'Rinse it with plain water, including the filter on top. No detergent and no cloth. Let it air-dry.', 'Every 2 months, put a thin layer of Philips grease on the piston, the shaft at the bottom and the rails on both sides.', 'Check that the arrow on the yellow cylinder lines up with the black arrow and the N. If not, push the bottom lever fully down.', 'Slide it back along the rails until it clicks. Do not press PUSH while you do this.', 'Close the service door and refit the tank.']], { elec: 1 }),
      evo: L(['冲泡组件怎么取、洗、装', '它负责把咖啡粉压实，再冲咖啡。机器开着时取不出来，不要硬拉。', ['用电源键关机，等机器完全停下。', '取下水箱，打开右边的侧门。', '两个彩色按钮同时往里按，把冲泡组件拉出来。', '在清水里泡约 5 分钟，再用水冲干净。不要用洗洁精，也不要放洗碗机。', '用刷子清掉机器里面剩的咖啡渣。', '顺着支架推进去，按 PUSH 的位置推到底，听到“咔”一声。装不进去，先压一下两个小杆。', '看两个彩色按钮有没有弹出来，再关门，装回水箱。']],
        ['Remove, rinse and refit the brew group', 'This part presses the coffee and brews it. It cannot come out while the machine is on, so do not force it.', ['Switch off with the power button and wait until the machine has fully stopped.', 'Take the water tank off and open the door on the right side.', 'Press the two colored buttons inwards together and pull the brew group out.', 'Soak it in plain water for about 5 minutes, then rinse it. No detergent and no dishwasher.', 'Brush out the coffee left inside the machine.', 'Slide it back onto its support and push on the PUSH mark until it clicks. If it will not go in, press the two levers first.', 'Check that both colored buttons popped out, then close the door and refit the tank.']], { elec: 1 }),
      mg: L(['冲泡组件怎么取、洗、装', '它负责把咖啡粉压实，再冲咖啡。每周冲洗一次，咖啡就不容易堵。', ['关机，拔掉插头。取出接水盘和渣盒，打开侧门。', '按住 PUSH，抓住把手把冲泡组件拉出来。再取出残渣抽屉。', '用勺柄清理粉道，再用温水冲洗组件、上面的滤网和抽屉。不要用洗洁精。', '自然晾干，不要用布擦。', '按用量每 1–4 个月，在底部的轴和两边导轨上涂一层随机的润滑脂。', '看侧面两个黄色标记有没有对齐，黄色挂钩要推到最高。没对齐，就把拨杆压到底。', '装回抽屉，再把组件推进去，听到“咔”一声。推的时候不要按 PUSH。最后关门。']],
        ['Remove, rinse and refit the brew group', 'This part presses the coffee and brews it. Rinse it once a week and it is less likely to clog.', ['Switch off and unplug. Take out the drip tray and grounds container and open the service door.', 'Press PUSH and pull the brew group out by its handle. Take out the residue drawer too.', 'Clear the coffee duct with a spoon handle. Rinse the group, the filter on top and the drawer with lukewarm water. No detergent.', 'Let it air-dry. Do not use a cloth.', 'Every 1–4 months, depending on use, put a thin layer of the grease supplied on the pin at the bottom and the rails on both sides.', 'Check that the two yellow marks on the side match and the yellow hook is all the way up. If not, push the lever fully down.', 'Refit the drawer, then slide the group in until it clicks. Do not press PUSH while you do this. Close the door.']], { elec: 1 })
    },
    adescale: {
      ph: L(['怎么除垢', '“Calc / Clean”灯慢慢闪，就该除垢了。大约 30 分钟，中间不要停。', ['只用飞利浦除垢剂，不要用醋。机器保持开着，取下奶壶或奶泡器。', '倒空接水盘和渣盒，装回去。', '倒空水箱，取出 AquaClean 滤芯。倒进整瓶除垢剂，加水到 Calc / Clean 线，装回。', '咖啡出口和热水口下面放一个 1.5 升的容器。', '按住 Calc / Clean 键 3 秒，再按启动键。水很烫。', '水箱空了，就冲净水箱，加清水到 Calc / Clean 线。倒空容器放回，再按启动键冲洗约 3 分钟。', '停水后等饮品的灯全亮，再装上新的 AquaClean 滤芯。']],
        ['How to descale', 'It is due when the Calc / Clean light flashes slowly. It takes about 30 minutes. Do not stop it halfway.', ['Use Philips descaler only, never vinegar. Leave the machine on and take off the milk container or frother.', 'Empty the drip tray and grounds container and put them back.', 'Empty the tank and take the AquaClean filter out. Pour in the whole bottle of descaler, fill with water to the Calc / Clean line and refit the tank.', 'Put a 1.5 liter container under the coffee spout and the hot water spout.', 'Hold Calc / Clean for 3 seconds, then press start. The water is very hot.', 'When the tank is empty, rinse it and fill with fresh water to the Calc / Clean line. Empty the container, put it back and press start for a 3-minute rinse.', 'When the water stops, wait until all drink lights stay on, then fit a new AquaClean filter.']], { hot: 1 }),
      evo: L(['怎么除垢', '除垢的灯亮了就要做。大约 45 分钟，开始后不能中断。', ['只用 De\'Longhi 除垢剂。用量和按键顺序，看随机快速指南里“除垢”那几页。', '取出软水滤芯，倒空接水盘和渣盒。', '出口下面放一个 2 升的容器。', '按快速指南开始除垢，让它一直做完。水很烫。', '提示加水时，倒空容器，冲净水箱，加清水到 MAX，做第一次冲洗。', '把滤芯装回，再加清水到 MAX，做第二次冲洗。', '机器要求再冲一次，是因为上次没加到 MAX，照做就行。']],
        ['How to descale', 'Do it when the descale light comes on. It takes about 45 minutes and cannot be stopped once it starts.', ["Use De'Longhi descaler only. The amounts and buttons are on the descaling pages of the quick guide that came with the machine.", 'Take the softener filter out and empty the drip tray and grounds container.', 'Put a 2 liter container under the spouts.', 'Start the descale as the quick guide shows and let it run to the end. The water is very hot.', 'When it asks for water, empty the container, rinse the tank and fill it with fresh water to MAX for the first rinse.', 'Refit the filter, fill to MAX again and run the second rinse.', 'If it asks for one more rinse, the tank was not filled to MAX. Just follow it.']], { hot: 1 }),
      din: L(['怎么除垢', '屏幕显示 Descale 时就要做。大约 45 分钟，做完再停。', ['只用 De\'Longhi 的 EcoDecalk。屏幕提示时按 OK，或进设置，选“Maintenance”，再选“Descale”。', '取下水箱，拿掉滤芯，倒空。除垢剂倒到 A 线，再加 1 升水到 B 线，装回。', '倒空接水盘和渣盒，装回去。', '咖啡出口和热水嘴下面放一个 1.8 升以上的容器，按 OK 开始。流出来的是烫的酸水，不要碰。', '结束后倒空容器，冲净水箱，加清水到 MAX，按 OK 做第一次冲洗。', '装回滤芯，再加清水到 MAX，做第二次冲洗。', '最后倒空接水盘和渣盒。']],
        ['How to descale', 'Do it when the screen shows Descale. It takes about 45 minutes. Let it finish.', ["Use De'Longhi EcoDecalk only. Press OK at the prompt, or open the settings, choose Maintenance, then Descale.", 'Take the tank off, remove the filter and empty it. Pour descaler to line A, add 1 liter of water to line B and refit the tank.', 'Empty the drip tray and grounds container and put them back.', 'Put a container of at least 1.8 liters under the coffee and hot water spouts and press OK. The liquid is hot and acidic, so keep clear.', 'When it ends, empty the container, rinse the tank, fill to MAX and press OK for the first rinse.', 'Refit the filter, fill to MAX again and run the second rinse.', 'Empty the drip tray and grounds container at the end.']], { hot: 1 }),
      jura: L(['怎么除垢', '屏幕显示 Descale 时就要做。大约 40 分钟，中断可能弄坏机器。用 CLEARYL 滤芯的，不需要除垢。', ['只用 JURA 除垢片，不要用醋。不要碰到眼睛和皮肤。', '按 Descale，再按 Start。倒空接水盘和渣盒，装回去。', '倒空水箱。3 片除垢片放进 500 毫升水里，完全溶开，再倒进水箱装回。', '热水口下面放一个容器，按 Next。水很烫。', '提示时倒空接水盘和渣盒。冲净水箱，加满冷水装回。', '倒空容器，放到咖啡出口和热水口下面，按 Next，等它做完。', '最后倒空接水盘和渣盒。']],
        ['How to descale', 'Do it when the screen shows Descale. It takes about 40 minutes, and stopping it can damage the machine. With a CLEARYL filter it is not needed.', ['Use JURA descaling tablets only, never vinegar. Keep them away from eyes and skin.', 'Press Descale, then Start. Empty the drip tray and grounds container and put them back.', 'Empty the tank. Dissolve 3 tablets fully in 17 oz (500 ml) of water, pour it into the tank and refit it.', 'Put a container under the hot water spout and press Next. The water is very hot.', 'When asked, empty the drip tray and grounds container. Rinse the tank, fill it with cold water and refit it.', 'Empty the container, put it under the coffee and hot water spouts, press Next and let it finish.', 'Empty the drip tray and grounds container at the end.']], { hot: 1 }),
      mg: L(['怎么除垢', '屏幕提示时就要做。大约 25 分钟，可以按 START/STOP 暂停。', ['只用 Gaggia 除垢剂。有奶泡器的，先取下来。', '按 CLEAN/SET，选 CLEAN，再选 DESCALING，按 START/STOP。', '倒空接水盘和渣盒，装回去。', '倒空水箱，取出 INTENZA+ 滤芯。倒进整瓶除垢剂，加水到 CALC CLEAN 线，装回。', '蒸汽管和咖啡出口下面放一个 1.5 升的容器。水很烫。', '照屏幕提示做完除垢，再冲净水箱，做完冲洗。', '把滤芯装回去。除垢时不要取冲泡组件。']],
        ['How to descale', 'Do it when the screen asks. It takes about 25 minutes, and START/STOP pauses it.', ['Use Gaggia descaler only. Take the frother off if it has one.', 'Press CLEAN/SET, choose CLEAN, then DESCALING, and press START/STOP.', 'Empty the drip tray and grounds container and put them back.', 'Empty the tank and take the INTENZA+ filter out. Pour in the whole bottle of descaler, fill with water to the CALC CLEAN line and refit it.', 'Put a 1.5 liter container under the steam tube and the coffee spout. The water is very hot.', 'Follow the screen to the end of the descale, then rinse the tank and finish the rinse.', 'Refit the filter. Do not remove the brew group while it is descaling.']], { hot: 1 })
    },
    aclean: {
      ph: L(['多久清洁什么', '照这个做，机器不容易堵，咖啡味道也稳定。', ['每次用完奶：拆开奶壶或奶泡器，冲洗干净。', '每天：倒空接水盘。红色标记浮上来，就马上倒。', '机器提示时：开着机，倒空渣盒。', '每周：冲洗冲泡组件、水箱、接水盘和渣盒。', '每周：看咖啡粉口有没有堵。拔掉插头再清理。', '每 2 个月：给冲泡组件上润滑脂。', '最多 3 个月：换 AquaClean 滤芯。']],
        ['What to clean and how often', 'Keeping to this prevents blockages and keeps the taste steady.', ['After every milk drink: take the milk container or frother apart and rinse it.', 'Every day: empty the drip tray, and at once when the red marker comes up.', 'When the machine asks: empty the grounds container with the machine on.', 'Every week: rinse the brew group, water tank, drip tray and grounds container.', 'Every week: check that the ground coffee chute is clear. Unplug before you clean it.', 'Every 2 months: grease the brew group.', 'Every 3 months at most: replace the AquaClean filter.']]),
      evo: L(['多久清洁什么', '用清水就行，不要用溶剂和金属工具。', ['每次用完奶：放几秒热水，再把奶泡器拆下来洗。', '每天：倒空接水盘和渣盒。', '每月：关机拔电，取出接水盘，把里面的咖啡渣刷掉、吸走。', '每月：擦咖啡出口，用牙签通开小孔。', '定期：取出冲泡组件泡水冲洗。', '接水盘的红色标记要浮上来时，马上倒水。', '超过 3 天没用：换掉水箱里的水，先冲洗几次。']],
        ['What to clean and how often', 'Plain water is enough. Do not use solvents or metal tools.', ['After every milk drink: run hot water for a few seconds, then take the cappuccino maker off and wash it.', 'Every day: empty the drip tray and grounds container.', 'Every month: switch off, unplug, take the drip tray out and brush and vacuum out the coffee inside.', 'Every month: wipe the coffee spouts and clear the holes with a toothpick.', 'Regularly: take the brew group out, soak it and rinse it.', 'Empty the drip tray before its red marker comes up.', 'After 3 days without use: change the water in the tank and rinse a few times first.']], { elec: 1 }),
      din: L(['多久清洁什么', '用清水就行，不要用溶剂和金属工具。', ['每次用完奶：旋钮转到 CLEAN 冲洗，再用海绵擦接口。', '每周：关机拔电，取出接水盘，把里面的咖啡渣刷掉、吸走。', '每月：取出冲泡组件，泡 5 分钟再冲洗。', '每月：清理咖啡粉口和水箱。', '经常：擦咖啡出口，用牙签通开小孔。', '接水盘的红色标记要浮上来时，马上倒水。', '超过 3–4 天没用：先冲洗 2–3 次。']],
        ['What to clean and how often', 'Plain water is enough. Do not use solvents or metal tools.', ['After every milk drink: turn the dial to CLEAN to rinse, then wipe the connector with a sponge.', 'Every week: switch off, unplug, take the drip tray out and brush and vacuum out the coffee inside.', 'Every month: take the brew group out, soak it for 5 minutes and rinse it.', 'Every month: clear the ground coffee funnel and wash the tank.', 'Often: wipe the coffee spouts and clear the holes with a toothpick.', 'Empty the drip tray before its red marker comes up.', 'After 3–4 days without use: run 2–3 rinses first.']], { elec: 1 }),
      jura: L(['怎么做清洁程序', '屏幕显示 Clean 时就要做，大约 20 分钟。这台机器的冲泡组件在里面，靠这个程序清洁，不要自己拆。', ['只用 JURA 清洁片。不要碰到眼睛和皮肤。', '按 Clean，再按 Start。倒空接水盘和渣盒，装回去。', '咖啡出口和奶泡器下面各放一个容器，按 Next。水很烫。', '提示 Add cleaning tablet 时，打开咖啡粉口的盖子，放进一片，盖好，按 Next。', '等它做完，中间不要停。', '最后倒空接水盘和渣盒。', '平时每天：换水箱里的水，倒空接水盘和渣盒，冲洗奶管，清洁奶泡器。']],
        ['Run the cleaning program', 'Do it when the screen shows Clean. It takes about 20 minutes. The brew group stays inside this machine and is cleaned by this program, so do not take it apart.', ['Use JURA cleaning tablets only. Keep them away from eyes and skin.', 'Press Clean, then Start. Empty the drip tray and grounds container and put them back.', 'Put one container under the coffee spout and one under the milk frother, then press Next. The water is very hot.', 'When it says Add cleaning tablet, open the ground coffee cover, drop one in, close it and press Next.', 'Let it finish without stopping it.', 'Empty the drip tray and grounds container at the end.', 'Every day: change the water, empty the drip tray and grounds container, rinse the milk pipe and clean the frother.']], { hot: 1 }),
      mg: L(['多久清洁什么', '照这个做，机器不容易堵，咖啡味道也稳定。', ['每次用完奶：冲洗奶泡器，或擦干净蒸汽棒。', '接水盘的红色标记浮上来：倒空，冲洗。', '机器提示时：开着机，倒空渣盒。', '每周：冲洗冲泡组件和水箱，拆开奶泡器清洗。', '每周：用勺柄清理咖啡粉口。', '每月：按 CLEAN/SET，选 CLEAN，再选 BREW GROUP CLEANING，用 Gaggia 清洁片，约 5 分钟。', '每 1–4 个月：给冲泡组件上润滑脂。用得越多，间隔越短。']],
        ['What to clean and how often', 'Keeping to this prevents blockages and keeps the taste steady.', ['After every milk drink: rinse the frother, or wipe the steam wand.', 'When the red marker comes up in the drip tray: empty and rinse it.', 'When the machine asks: empty the grounds container with the machine on.', 'Every week: rinse the brew group and water tank, and take the frother apart to wash it.', 'Every week: clear the ground coffee opening with a spoon handle.', 'Every month: press CLEAN/SET, choose CLEAN, then BREW GROUP CLEANING, with a Gaggia tablet. It takes about 5 minutes.', 'Every 1–4 months: grease the brew group. The more you use it, the more often.']])
    }
  };
  JOBS.abrewer.din = JOBS.abrewer.evo;
  const ASK = (node ? require('./coffee-ask.js') : root.AtlasCoffeeAsk).AUTO; Object.assign(JOBS, ASK.JOBS);   // everyday questions

  const KEYS = {
    anocoffee: '不出咖啡|没有咖啡|没咖啡|咖啡+出不来|咖啡+不出来|不出水|咖啡+很慢|一滴一滴|几滴|drops come out|few drops|只磨豆|磨豆+不出|出得慢|咖啡出口+堵|出口+堵|咖啡豆+没有|不磨豆|磨豆机+堵|磨豆机+不|no coffee|coffee+not coming|coffee+won\'t come|nothing comes out|nothing came out|coffee+slow|drip by drip|only drips|grinds but|won\'t brew|not brewing|spout+block|spout+clog|not grinding|won\'t grind|grinder+not|grinder+block|grinder+jam|no water',
    aweak: '咖啡+稀|咖啡+淡|没有油脂|像水|太稀|太淡|没味道|watery|weak coffee|coffee+weak|coffee+thin|no crema|tastes like water',
    acold: '预热杯子|烫杯子|warm the cup|preheat the cup|咖啡+不热|咖啡+不烫|咖啡+凉|咖啡+冷|温的|不够热|coffee+not hot|coffee+cold|lukewarm|not hot enough|coffee+cool',
    amilk: '奶泡|打奶|没有泡|牛奶+不出|奶+不出来|牛奶+不热|奶壶|奶管|奶+喷|蒸汽|froth|foam|milk+not|milk+no|lattego|lattecrema|milk container|milk carafe|steam|cappuccino maker|pannarello|milk+spray|milk pipe',
    astuck: '冲泡组件+取不|冲泡组件+拿不|冲泡组件+装不|冲泡组件+卡|冲泡器+取不|冲泡器+装不|冲泡器+卡|brew group+stuck|brew group+won\'t|brew group+can\'t|brew group+cannot|brewing unit+stuck|infuser+stuck|infuser+won\'t|infuser+can\'t|brewer+stuck|can\'t remove+brew|brewing group+stuck|brewing group+won\'t',
    abrewer: '冲泡组件|冲泡器|清洗冲泡|润滑|clean+brew group|brew group+clean|brew group|brewing group|infuser|grease|lubricat|brew unit',
    apucks: '渣盒|渣盒+灯|咖啡渣盒|倒渣|咖啡渣+灯|咖啡渣+满|渣+提示|empty grounds|grounds container|grounds+light|pucks container|coffee grounds+full|dreg|empty the container',
    aleak: '漏水|下面有水|底下有水|台面+水|接水盘+水|接水盘+满|渗水|漏奶|leak|water under|water underneath|puddle|water on the counter|drip tray+full|drip tray+water|drip tray+fill|tray fills',
    apower: '开不了机|不开机|没反应|没有反应|按了+没反应|没电|不通电|won\'t turn on|not turning on|doesn\'t turn on|no power|dead|won\'t start|no response|won\'t power',
    awater: '缺水|no hot water|不出热水|没有热水|水箱+提示|水箱+有水|一直提示加水|提示加水|抽不上水|抽水|空气|滤芯|水箱灯|fill tank|fill water tank|water tank+light|add water|asks for water|tank+full+says|air in|airlock|water circuit|aquaclean|water filter|not drawing water|intenza',
    awetpucks: '渣+湿|渣+稀|咖啡渣+散|渣+不成|湿渣|grounds+wet|grounds+soggy|grounds+mush|puck+wet|pucks+wet|wet puck|puck+fall|pucks+fall|watery puck|sludge',
    ahopper: '豆仓|咖啡粉+倒|咖啡粉+放|油亮|油豆|豆子+油|豆子+出油|磨豆机+进水|bean hopper|hopper|ground coffee in|oily|flavored beans|water in+hopper|wrong coffee',
    anoise: '声音很大|声音大|噪音|异响|很吵|响声|咔咔|磨豆机+响|磨豆机+声音|loud|noise|noisy|rattl|grinding sound|cracking|grinder+loud|squeak',
    ataste: '太酸|太苦|发酸|发苦|酸|苦|焦苦|sour|bitter|burnt taste|tastes burnt|tastes bad|acidic',
    alights: '指示灯|灯+闪|灯+亮|灯+意思|警示灯|报警|屏幕|提示|错误代码|错误码|故障码|三角|感叹号|error|warning light|light+flash|light+blink|lights+on|light+mean|alarm|message|code|triangle|please wait|general alarm',
    adescale: '一次垢|除垢|除垢灯|descale light|水垢|除水垢|calc|descal|limescale|scale',
    aclean: '怎么清洁|怎么清洗|清洁程序|清洁片|多久清洁|保养|清洁+机器|how+clean|cleaning tablet|cleaning program|clean the machine|maintenance|how often'
  };
  const PART1 = { anocoffee: ['spout', 'grinder', 'tank', 'chute', 'brewer'], aweak: ['grinder', 'chute', 'brewer'], acold: ['boiler', 'spout', 'panel'], amilk: ['milk'], astuck: ['brewer'], abrewer: ['brewer'], apucks: ['pucks', 'tray'], awetpucks: ['pucks', 'grinder'], ahopper: ['grinder', 'chute'], aleak: ['tray', 'tank', 'shell'], apower: ['power', 'board', 'panel'], awater: ['tank', 'pump'], anoise: ['pump', 'grinder', 'shell'], ataste: ['spout', 'grinder'], alights: ['panel', 'board'], adescale: ['boiler', 'tank'], aclean: ['tray', 'brewer', 'spout'] };
  Object.assign(KEYS, ASK.KEYS); Object.assign(PART1, ASK.PART1);

  // The machines. about = the line under the name; missing = what the sources we read do not say.
  const M = [
    { id: 'ep3241', fam: 'ph', brand: 'Philips', name: '3200 LatteGo', code: 'EP3241', tank: '1.8 L', milk: 'lattego', specs: ['ph3200', 'phspec'], about: ['全自动，自动奶壶，水箱 1.8 L，豆仓 275 g，12 档研磨', 'Fully automatic, LatteGo milk container, 1.8 L tank, 275 g hopper, 12 grind settings'] },
    { id: 'ep2220', fam: 'ph', brand: 'Philips', name: '2200', code: 'EP2220', tank: '1.8 L', milk: 'wand', specs: ['ph3200'], about: ['全自动，手动奶泡器，水箱 1.8 L，豆仓 275 g，12 档研磨', 'Fully automatic, manual milk frother, 1.8 L tank, 275 g hopper, 12 grind settings'] },
    { id: 'ecam29043', fam: 'evo', brand: "De'Longhi", name: 'Magnifica Evo', code: 'ECAM29043', dial: 1, tank: '1.8 L', milk: 'wand', specs: ['evoquick', 'evo'], about: ['全自动，手动奶泡器，水箱 1.8 L，豆仓 250 g', 'Fully automatic, manual milk frother, 1.8 L tank, 250 g hopper'] },
    { id: 'ecam35075', fam: 'din', brand: "De'Longhi", name: 'Dinamica LatteCrema', code: 'ECAM35075', mains: 1, tank: null, milk: 'carafe', specs: ['dinamica'], about: ['全自动，自动奶壶，屏幕提示', 'Fully automatic, automatic milk container, text display'], missing: [['水箱容量', 'tank size'], ['豆仓容量', 'hopper size']] },
    { id: 'e8', fam: 'jura', fixed: 1, brand: 'Jura', name: 'E8', code: '', tank: '1.9 L', milk: 'pipe', specs: ['jurae8'], about: ['全自动，奶管吸奶，水箱 1.9 L（64 oz），豆仓 280 g，冲泡组件不能自己取出', 'Fully automatic, milk drawn through a pipe, 1.9 L (64 oz) tank, 280 g hopper, brew group not removable'] },
    { id: 'magentaplus', fam: 'mg', brand: 'Gaggia', name: 'Magenta Plus', code: '', tank: null, milk: 'wand', specs: ['magenta'], about: ['全自动，手动奶泡器，5 档研磨，彩色屏幕', 'Fully automatic, manual milk frother, 5 grind settings, color display'], missing: [['水箱容量', 'tank size'], ['豆仓容量', 'hopper size']] }
  ];
  // Turns a kind of machine into answers: M = the machines, V = each family's wording, KIND = the flag that marks them. pod-models.js uses it too.
  A.answersOf = ({ M, V, KIND, PART1, ANSWERS, JOBS, KEYS, more }) => {
    const GUIDED = {}, own = k => [].concat(V[k].own);
    for (const m of M) {
      const k = m.fam, v = V[k]; Object.assign(m, { [KIND]: true, full: [m.brand, m.name, m.code].filter(Boolean).join(' '), kb: [] }, more);
      const add = (id, zh, en, flags) => m.kb.push(Object.assign({ id, parts: PART1[id].filter(p => !m.lacks || !m.lacks.includes(p)), src: own(k), kw: KEYS[id], keys: KEYS[id].split('|'), zh, en, own: 1, elec: 0, hot: 0, pro: 0 }, flags));
      for (const id of Object.keys(PART1)) {
        if (ANSWERS[id]) {
          const a = ANSWERS[id](v, k, m.id); if (!a) continue; const [[zt, zw, et, ew, flags], steps] = a, say = i => steps.flatMap(s => { const o = s[8] || {}; return o.ask ? (o.say ? [o.say[i]] : []) : [(o.tag ? o.tag[i] : '') + s[4 + 2 * i] + (i && s[7] ? ' ' : '') + s[5 + 2 * i]]; });
          const last = ['还是不行，联系' + (/^\w/.test(v.shop[0]) ? ' ' : '') + v.shop[0] + '。不要自己打开机器。', 'Still no better: contact ' + v.shop[1] + '. Do not open the machine.'];
          GUIDED[m.id + '/' + id] = { manual: v.own, part: PART1[id][0], steps }; add(id, [zt, zw, [...say(0), last[0]]], [et, ew, [...say(1), last[1]]], flags);
        } else { const j = JOBS[id][k]; if (j) add(id, j[0], j[1], j[2]); }
      }
    }
    return GUIDED;
  };
  const GUIDED = A.answersOf({ M, V, KIND: 'bean', PART1, ANSWERS, JOBS, KEYS, more: { grinder: 1, systems: SYSTEMS } });
  // Where the brew group cannot come out, its questions belong to the cleaning program.
  for (const m of M) if (m.fixed) { const e = m.kb.find(x => x.id === 'aclean'); e.kw += '|冲泡组|冲泡器|brew group|brewing group|brew unit|infuser|asking to clean'; e.keys = e.kw.split('|'); }

  // The machines in models.js keep their own functions; these add an answer for a bean-to-cup machine and pass everything else on.
  // Words that mean a machine with a handle and nothing else: the question is about another machine even if its other words fit an answer here.
  const SURE = /粉碗|压粉|粉饼|冲煮头|分水网|\bporta ?filters?\b|\btamp(er|ing)?\b|\bgroup ?head\b|\bshower screen\b|\bfilter basket\b/i, chips = (list, q) => { const own = list.filter(m => new RegExp(m.brand, 'i').test(q)); return (own.length ? own : list).map(m => ({ cat: 'coffee', id: m.id })); };
  A.sureHandle = SURE; A.chips = chips;
  const H = node ? require('./held.js') : root.AtlasHeld;
  A.hold(M);
  const { partsOf, kbFor, systemsOf, misfit } = A, bean = id => M.find(m => m.id === id), SEMI = A.MODELS.slice(), trip = A.KB.find(e => e.id === 'trip');
  const TRIP = trip && Object.assign({}, trip, { keys: trip.kw.split('|'), parts: ['power', 'boiler'] });
  const AUTO = /全自动|冲泡组件|冲泡器|渣盒|咖啡渣盒|super[- ]?automatic|fully automatic|bean[- ]to[- ]cup|grounds container|pucks container|brew(ing)? (unit|group)\b(?! head)|\binfuser\b|lattego|lattecrema|aquaclean|intenza|magnifica|dinamica|\bjura\b|优瑞|\bphilips\b|飞利浦/i, HANDLE = /手柄|粉碗|压粉|粉饼|冲煮头|分水网|\bporta ?filters?\b|\btamp(er|ing)?\b|\bgroup ?head\b|\bshower screen\b|\bfilter basket\b/i;
  // How people say it, for answers every fully automatic machine has.
  const SAY = { awater: '不冲洗|不能冲洗|won\'t rinse|not rinse|doesn\'t rinse|not rinsing|rinse+not working', apower: '触屏|触摸屏|屏幕+没反应|按键+没反应|屏幕+不亮|touch screen|touchscreen|screen+not responding|buttons+not responding|screen+blank|screen+black', ataste: '怎么调磨豆|磨豆+粗细|研磨+调|磨多细|grind setting|how fine|grind size|change+grind|adjust+grind', aclean: '霉味|发霉|有霉|滤芯|水箱+味|水箱+脏|mold|mould|musty|mildew|smells bad|water filter|filter+replace|filter+change|filter light', anocoffee: '半杯|half a cup|half cup|half full|short cup|做到一半|停在一半|一半就停|量太少|豆子不往下|豆子+不下|只有一边|stops halfway|stops mid|too small|only half|beans+not go|beans don\'t|one side|one spout' };
  const more = e => SAY[e.id] ? Object.assign({}, e, { kw: e.kw + '|' + SAY[e.id], keys: (e.kw + '|' + SAY[e.id]).split('|') }) : e;
  Object.assign(A, {
    AUTO: { GUIDED, V, FAMILIES: Object.fromEntries(M.map(m => [m.id, m.fam])) },
    SEMI, MODELS: A.MODELS.concat(M), modelOf: id => bean(id) || SEMI.find(m => m.id === id) || null,
    partsOf: m => m && m.bean ? LIST.slice() : partsOf(m), systemsOf: m => m && m.bean ? SYSTEMS.map(s => Object.assign({}, s, { parts: s.parts.slice() })) : systemsOf(m),
    kbFor: id => { const m = bean(id); return m ? m.all || (m.all = [...m.kb.filter(e => H.keeps(e, true)).map(more), TRIP].filter(Boolean)) : kbFor(id); },
    misfit(q, id) {
      const m = bean(id);
      if (m) return HANDLE.test(q) ? [m.full + ' 没有手柄', 'The ' + m.full + ' has no portafilter', '全自动机自己磨豆、压粉和冲泡，里面做这件事的是冲泡组件。如果是另一台咖啡机，请换型号。', 'A bean-to-cup machine grinds, presses and brews by itself. The brew group inside does that job. If you mean another coffee machine, change the model.', ['anocoffee', 'aweak', 'astuck', 'abrewer'].filter(x => m.kb.some(e => e.id === x)), SURE.test(q)] : null;
      const near = misfit(q, id); if (near || !AUTO.test(q)) return near;
      return ['这像是一台全自动咖啡机', 'This sounds like a bean-to-cup machine', '全自动机和带手柄的机器查法不同。选你的机器。没有你的型号时，请看它自己的说明书。', 'Bean-to-cup machines are checked differently from ones with a handle. Pick yours. If it is not here, follow its own manual.', [], true, chips(M, q)];
    }
  });
  if (node) module.exports = A;
})(typeof self !== 'undefined' ? self : this);
