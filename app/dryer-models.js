// The dryers and their answers. "It turns but stays cold" and "it takes too long" are guided checks: one thing is put right at a time, and after each the heat or a load is tried again,
// so the reader sees which one it was. An electric dryer and a gas dryer part ways at the first question that needs it. The other problems are plain lists, worded for each maker.
// Never a step here: the panels, the heater, the burner, or any gas part behind the valve.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dryer-kb.js') : root.DryerAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (dryer-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'air', zh: '排风', en: 'Airflow', parts: ['lintscreen', 'ventduct', 'venthood', 'drycond', 'dryhose'] }, { id: 'heat', zh: '电和燃气', en: 'Power and gas', parts: ['drypower', 'gascock'] },
    { id: 'drum', zh: '滚筒', en: 'Drum', parts: ['drydrum', 'drybars', 'dryfeet'] }, { id: 'front', zh: '门和按键', en: 'Door and buttons', parts: ['drydoor', 'drypanel'] }
  ];
  // own = the pages of this maker that are about this model or all of its dryers. run = how long the empty dryer runs before the hand goes in. cold = what makes it run without heat on purpose.
  const F5 = ['5 分钟', '5 minutes'], AIR = ['选了 Air Only 或 Fluff，它本来就只吹凉风。', 'On Air Only or Fluff it blows only cool air by design.'], WPV = { run: F5, cold: AIR };
  const LGV = { run: ['2 分钟', '2 minutes'], cold: ['Normal 程序开着 Energy Saver 时，开头吹的是凉风，不是坏了。选 Timed Dry 就没有这一段。', 'With Energy Saver on, the Normal cycle begins with cool air. That is no fault. Timed Dry leaves that part out.'], shop: ['LG 客服', 'LG support'] };
  const SAV = { run: ['1 分钟', '1 minute'], cold: ['选了 Air Fluff，它本来就只吹凉风。选 Time Dry，再关掉 Eco Dry。', 'On Air Fluff it blows only cool air by design. Choose Time Dry and turn Eco Dry off.'], shop: ['Samsung 客服', 'Samsung support'] };
  const GEV = { run: F5, cold: ['选了 Fluff，或程序走到最后的 Cool Down，它本来就只吹凉风。', 'On Fluff, or in the Cool Down at the end of a cycle, it blows only cool air by design.'], shop: ['GE Appliances 客服', 'GE Appliances service'] };
  const EXV = { run: F5, cold: ['选了 Air Fluff，它本来就只吹凉风。', 'On Air Fluff it blows only cool air by design.'] };
  const V = {
    lg40: { ...LGV, own: ['drl40', 'drlheat', 'drlcodes'] }, sa63: { ...SAV, own: ['drs63', 'drs61', 'drsdry', 'drspower'] },
    sa86: { ...SAV, own: ['drs86', 'drsdry', 'drspower'] }, sa41: { ...SAV, own: ['drs41', 'drs32', 'drsdry', 'drspower'] },
    ge70: { ...GEV, cold: ['选了 Air Fluff 或 No Heat，它本来就只吹凉风。换一个有加热的温度。', 'On Air Fluff or No Heat it blows only cool air by design. Choose a temperature with heat.'], own: ['drg70', 'drg60', 'drgslow', 'drgelec'] },
    lg72: { ...LGV, own: ['drl72', 'drlheat', 'drlcodes'] }, lg3: { ...LGV, own: ['drlman', 'drlheat', 'drlcodes'] }, lg: { ...LGV, own: ['drlheat', 'drlcodes', 'drlflow'] }, sa50: { ...SAV, own: ['drs50', 'drsdry', 'drspower'] }, sa45: { ...SAV, own: ['drs45', 'drsdry', 'drspower'] }, sa47: { ...SAV, own: ['drs47', 'drsdry', 'drspower'] }, sa: { ...SAV, own: ['drsdry', 'drspower'] },
    ge58: { ...GEV, cold: ['选了 Air Fluff 或 No Heat，它本来就只吹凉风。换一个有加热的温度。', 'On Air Fluff or No Heat it blows only cool air by design. Choose a temperature with heat.'], own: ['drg58', 'drg72', 'drgslow', 'drgelec'] },
    ge42: { ...GEV, cold: ['选了 Air Fluff、No Heat 或 Quick Fluff，它本来就只吹凉风。换一个有加热的温度。', 'On Air Fluff, No Heat or Quick Fluff it blows only cool air by design. Choose a temperature with heat.'], own: ['drg42', 'drg33', 'drgslow', 'drgelec'] }, ge65: { ...GEV, own: ['drg65', 'drgslow', 'drgelec'] }, gef: { ...GEV, own: ['drgfront', 'drgslow', 'drgelec'] }, ge: { ...GEV, own: ['drgslow', 'drgelec'] },
    wh56: { ...WPV, cold: ['选了 Air Only，它本来就只吹凉风。选有加热的 Timed Dry 来试。', 'On Air Only it blows only cool air by design. Choose Timed Dry with heat for this test.'], own: ['drw56x', 'drw66', 'drwheat', 'drwslow'], shop: ['Whirlpool 客服', 'Whirlpool support'] },
    wh49: { ...WPV, cold: ['选了 No Heat 或 Fluff Air，它本来就只吹凉风。换一个有加热的温度。', 'On No Heat or Fluff Air it blows only cool air by design. Choose a temperature with heat.'], own: ['drw49', 'drwheat', 'drwslow'], shop: ['Whirlpool 客服', 'Whirlpool support'] },
    mt62: { ...WPV, cold: ['温度选了 Air Only，它本来就只吹凉风。选有加热的 Timed Dry 来试。', 'With Air Only as the temperature it blows only cool air by design. Choose Timed Dry with heat for this test.'], own: ['drm62', 'drm62i', 'drmheat', 'drmslow'], shop: ['Maytag 客服', 'Maytag support'] },
    mt66: { ...WPV, cold: ['选了 AirDry，它本来就只吹凉风。选有加热的 Timed Dry 来试。', 'On AirDry it blows only cool air by design. Choose Timed Dry with heat for this test.'], own: ['drm66x', 'drm66', 'drmheat', 'drmslow'], shop: ['Maytag 客服', 'Maytag support'] },
    wh: { ...WPV, own: ['drwheat', 'drwslow'], shop: ['Whirlpool 客服', 'Whirlpool support'] }, mt: { ...WPV, own: ['drmheat', 'drmslow'], shop: ['Maytag 客服', 'Maytag support'] }, am: { ...WPV, own: ['draheat', 'draslow'], shop: ['Amana 客服', 'Amana support'] },
    el: { ...EXV, own: ['dreheat', 'dreslow'], shop: ['Electrolux 客服', 'Electrolux support'] }, fr: { ...EXV, own: ['drfheat', 'drfslow'], shop: ['Frigidaire 客服', 'Frigidaire support'] },
    sq: { run: ['3 分钟', '3 minutes'], cold: ['选了 No Heat，它本来就只吹凉风。', 'On No Heat it blows only cool air by design.'], own: ['drqman', 'drqinst'], shop: ['Speed Queen 的维修点', 'a Speed Queen service provider'] },
    kn: { ...WPV, own: ['drkman', 'drkman69'], shop: ['Kenmore 客服', 'Kenmore support'] },
    // dry = it has no vent: the water goes into a container or down a hose, and the checks are others (HEATV, SLOWV).
    bo: { dry: 1, run: F5, cold: ['选了 Air Fluff，它本来就只吹凉风。热泵款烘的时候只是温的，不烫手，是正常的。', 'On Air Fluff it blows only cool air by design. A heat pump dryer gets warm and never hot, and that is normal.'], own: ['drbwtg', 'drbwqb', 'drbcodes', 'drbdry'], shop: ['Bosch 客服', 'Bosch support'] },
    mi: { dry: 1, run: F5, cold: ['热泵烘干机烘的时候只是温的，不烫手，是正常的。', 'A heat pump dryer gets warm and never hot, and that is normal.'], own: ['drimtwi', 'drimt1'], shop: ['Miele 客服', 'Miele support'] },
    any: { run: F5, cold: ['选了只吹风的程序（Air Only、Air Fluff、No Heat），它本来就不热。', 'On a cycle that only blows air (Air Only, Air Fluff, No Heat) it stays cool by design.'], own: [], shop: ['厂家客服', 'the maker'] }
  };
  const KIN = { sa86: 'sa', sa41: 'sa', ge70: 'ge', lg40: 'lg', sa63: 'sa', lg72: 'lg', lg3: 'lg', lg: 'lg', sa50: 'sa', sa45: 'sa', sa47: 'sa', sa: 'sa', ge58: 'ge', ge42: 'ge', ge65: 'ge', gef: 'ge', ge: 'ge', wh56: 'wp', wh49: 'wp', mt62: 'wp', mt66: 'wp', wh: 'wp', mt: 'wp', am: 'wp', el: 'ex', fr: 'ex', sq: 'sq', kn: 'kn', bo: 'bo', mi: 'mi', any: 'any' };

  // --- it turns, but stays cold ---
  const TRY = v => [`选有加热的定时程序，空筒跑 ${v.run[0]}，开门摸摸`, `choose a timed cycle with heat, run it empty for ${v.run[1]}, open the door and feel inside`];
  // Without a vent there is no gas and no hood: the power is cut for a while, then the filters are washed.
  const HEATV = (v, k) => {
    const [tz, te] = TRY(v);
    return [['转，但是不热', '先确认真的不热，再断电重开，然后清滤网。', 'It turns but does not heat', 'Make sure first that it really stays cold. Then cut the power for a while, and clean the filters after that.', { elec: 1 }], [
      ['cycle', 'drypanel', 'drcycle', k === 'bo' ? ['dr.cold', 'dr.mild'] : ['dr.mild'], `${tz}：里面温吗？`, v.cold[0], `Now ${te}. Is it warm?`, v.cold[1],
        { ask: [['warm', '温的，之前选的程序不加热', 'Warm. The cycle before had no heat', 'solved', ['之前选了不加热的程序', 'a cycle without heat']], ['damp', '温的，但衣服总烘不干', 'Warm, but clothes never get dry', 'goto:drslow'], ['cold', '还是凉的', 'Still cold', 'reset'], ['unsure', '不确定', 'Not sure', 'reset']], say: [`${tz}。${v.cold[0]}`, `First ${te}. ${v.cold[1]}`] }],
      ['reset', 'drypower', 'drreplug', ['dr.reset'], `关机，拔掉插头，等 5 分钟，再插上。${tz}。`, '插头要直接插墙上的插座，不要用延长线。', `Switch it off, pull the plug, wait 5 minutes and plug it in again. Then ${te}.`, 'It has to be plugged straight into the wall outlet, not into an extension cord.'],
      ['flow', 'lintscreen', 'drrinse', ['dr.rinse'], `${RINSE[k][0]}${tz}。`, '滤网堵了，风过不去，它会热过头，自己停掉加热。', `${RINSE[k][1]} Then ${te}.`, 'With clogged filters the air cannot pass, and the dryer gets too hot and cuts its own heat.']
    ], [`还是不热：联系 ${v.shop[0]}，把型号、屏幕上的代码、上面每一步的结果告诉他们。不要拆机器的面板。`, `If it is still cold, contact ${v.shop[1]}. Tell them the model number, any code on the display and what each step showed. Do not take off any panel.`]];
  };
  const RINSE = { bo: ['拿出毛絮滤网，打开，去掉毛絮，用温水冲干净，完全晾干再装回。', 'Take out the lint filter, open it, remove the lint and rinse it with warm water. Let it dry fully before you put it back.'], mi: ['取出门口的毛絮滤网，再取出下面盖板里的底部滤网。用温水冲干净，完全晾干再装回。', 'Take out the lint filters at the door, then the lower filter behind the flap at the bottom. Rinse them with warm water and let them dry fully before you put them back.'] };
  const HEAT = (v, k) => {
    if (v.dry) return HEATV(v, k);
    const [tz, te] = TRY(v), kin = KIN[k], LETTER = { lg: ['看型号也行：DLE 开头的用电，DLG 开头的用燃气。', 'The model number tells it too: DLE is electric and DLG is gas.'], sa: ['看型号也行：DVE 开头的用电，DVG 开头的用燃气。', 'The model number tells it too: DVE is electric and DVG is gas.'] }[kin] || ['也可以看门框上的铭牌或说明书。', 'The plate at the door opening or the manual tells it too.'];
    return [['转，但是不热', '先确认真的不热，再分清是用电还是用燃气：用电的看两个断路器，用燃气的看阀门。', 'It turns but does not heat', 'Make sure first that it really stays cold. Then tell electric from gas: an electric one has two breakers to check, a gas one a valve.', { elec: 1 }], [
      ['cycle', 'drypanel', 'drcycle', ['dr.cold'], `${tz}：里面热吗？`, v.cold[0], `Now ${te}. Is it warm?`, v.cold[1],
        { ask: [['warm', '热了，之前选的程序不加热', 'Warm. The cycle before had no heat', 'solved', ['之前选了不加热的程序', 'a cycle without heat']], ['damp', '热的，但衣服总烘不干', 'Warm, but clothes never get dry', 'goto:drslow'], ['cold', '还是凉的', 'Still cold', 'fuel'], ['unsure', '不确定', 'Not sure', 'fuel']], say: [`${tz}。${v.cold[0]}`, `First ${te}. ${v.cold[1]}`] }],
      ['fuel', 'drypower', 'drfuel', ['dr.fuel'], '看机器后面：它用电加热，还是用燃气？', `用电的，插头又大又粗。用燃气的，后面接着一根燃气管，插的是普通插座。${LETTER[0]}`, 'Look behind it: does it heat with electricity or with gas?', `An electric one has a large, thick plug. A gas one has a gas pipe at the back and uses an ordinary outlet. ${LETTER[1]}`,
        { ask: [['elec', '用电', 'Electric', 'breaker'], ['gas', '用燃气', 'Gas', 'valve'], ['unsure', '看不出来', 'Cannot tell', 'breaker']], say: [`先分清它用电还是用燃气加热。用电的，插头又大又粗。用燃气的，后面接着一根燃气管。${LETTER[0]}`, `See whether it heats with electricity or gas. An electric one has a large, thick plug. A gas one has a gas pipe at the back. ${LETTER[1]}`] }],
      ['breaker', 'drypower', 'drbreaker', ['dr.two'], `用电的：到配电箱关掉它的两个断路器，等 1 分钟，再都合上。${tz}。`, '两个断路器里只跳一个，滚筒照样转，但不热。看着没跳的，也可能只跳了一半。合上又跳，就别再合，请电工来查。', `Electric: at the home panel switch off both of its breakers, wait 1 minute and switch both on again. Then ${te}.`, 'If only one of the two has tripped, the drum still turns but stays cold. One that looks fine can be half tripped. If a breaker trips again, leave it off and call an electrician.', { still: 'flow' }],
      ['valve', 'gascock', 'drgas', ['dr.gas'], `用燃气的：看燃气管上的阀门。手柄和管子平行，才是开着的。没开，就转到平行。${tz}。`, '家里别的燃气灶也点不着，就是燃气停了，找燃气公司。不要拆任何燃气零件。闻到燃气味，别碰开关，马上出去，到外面打电话给燃气公司。', `Gas: look at the valve on the gas pipe. It is open when its handle is parallel to the pipe. If it is not, turn it until it is. Then ${te}.`, 'If other gas appliances do not light either, the gas is off, so call the gas company. Do not take any gas part apart. If you smell gas, touch no switch, go outside and call the gas company from there.'],
      ['flow', 'lintscreen', 'drflow', ['dr.trap'], `清干净毛絮滤网，再到屋外看排气口：机器转着，盖板要被风吹开。堵着就清开。${tz}。`, '风出不去，机器会自己停掉加热。', `Clean the lint screen, then look at the vent hood outside: with the dryer running, the air has to push its flap open. Clear it if it is blocked. Then ${te}.`, 'When the air cannot get out, the dryer cuts its own heat.']
    ], [`还是不热：联系 ${v.shop[0]}，把型号、用电还是用燃气、上面每一步的结果告诉他们。不要拆机器的面板。`, `If it is still cold, contact ${v.shop[1]}. Tell them the model number, whether it is electric or gas, and what each step showed. Do not take off any panel.`]];
  };

  // --- warm, but it takes too long ---
  const SENSOR = {
    lg: ['看毛絮滤网下面，有两条金属的湿度感应条。用湿布擦干净，再擦干。', '上面有一层膜，它就看不准衣服干了没有。', 'Below the lint filter there are two metal strips, the moisture sensor. Wipe them with a damp cloth and dry them.', 'A film on them keeps the dryer from telling whether clothes are dry.'],
    sa: ['找到滚筒里两条弯的金属感应条。用软布蘸一滴洗洁精和水擦干净，再擦干。', '上面有一层膜，它就看不准衣服干了没有。', 'Find the two curved metal sensor bars in the drum. Wipe them with a soft cloth, water and a drop of dish soap, then dry them.', 'A film on them keeps the dryer from telling whether clothes are dry.'],
    ex: ['拔掉插头，找到滚筒前面的金属感应条。用温肥皂水擦干净，再擦干，插回去。', '烘干纸会在上面留一层蜡，它就看不准衣服干了没有。', 'Pull the plug and find the metal sensor bars at the front of the drum. Wash them with warm soapy water, dry them and plug it in again.', 'Dryer sheets leave wax on them, and then the dryer cannot tell whether clothes are dry.']
  };
  SENSOR.kn = SENSOR.lg; SENSOR.bo = ['找到滚筒里的金属感应条。冷凝款用布蘸白醋擦，热泵款用湿海绵擦，再擦干。', '上面有一层膜，它就看不准衣服干了没有。', 'Find the metal sensor strips in the drum. On a condensation dryer wipe them with white vinegar on a cloth, on a heat pump dryer with a damp sponge. Then dry them.', 'A film on them keeps the dryer from telling whether clothes are dry.'];
  const LEVEL = ['把水平尺放在机器顶上，转底脚调平，左右、前后都要平，四只脚都着地。', '机器歪着，衣服碰不到感应条，它就看不准干了没有。', 'Put a level on top and turn the legs until the dryer is level from side to side and front to back, with all four legs on the floor.', 'In a tilted dryer clothes miss the sensor, so it cannot tell whether they are dry.'];
  const LOADS = {
    lg: ['一次只烘一桶洗好的衣服，别塞满，抖散。选 Normal，把 Energy Saver 关掉，再烘一篮。', '厚的和薄的分开烘。Energy Saver 省电，但时间更长。', 'Dry one washer load at a time without packing it in, and shake it out. Choose Normal, turn Energy Saver off and dry another load.', 'Dry thick and thin things apart. Energy Saver uses less power but takes longer.'],
    sa: ['一次只烘一桶洗好的衣服，抖散。把 Eco Dry 关掉，干度调高一档，再烘一篮。', '厚的和薄的分开烘。湿到滴水的，先回洗衣机再甩一次。', 'Dry one washer load at a time and shake it out. Turn Eco Dry off, set the dryness one step higher and dry another load.', 'Dry thick and thin things apart. Spin dripping clothes again in the washer first.'],
    ge58: ['一次只烘一桶洗好的衣服，抖散。把 Eco Dry 关掉，干度选 More Dry，再烘一篮。', '选 Normal 或 Cottons 时，Eco Dry 会自己打开，时间更长。厚的和薄的分开烘。', 'Dry one washer load at a time and shake it out. Turn Eco Dry off, choose More Dry and dry another load.', 'On Normal or Cottons the Eco Dry option comes on by itself, and it takes longer. Dry thick and thin things apart.'],
    ge42: ['一次只烘一桶洗好的衣服，抖散。旋钮转到 More Dry 那边，再烘一篮。', '毛巾这类厚的和薄的分开烘。只放一两件，也会烘不匀。', 'Dry one washer load at a time and shake it out. Turn the knob toward More Dry and dry another load.', 'Dry thick things such as towels apart from thin ones. One or two things alone dry unevenly too.'],
    ge: ['一次只烘一桶洗好的衣服，抖散。把 Eco Dry 换成 Dry 或 More Dry，再烘一篮。', '有的款式一开就是 Eco Dry，时间更长。厚的和薄的分开烘。', 'Dry one washer load at a time and shake it out. Change Eco Dry to Dry or More Dry and dry another load.', 'Some models start on Eco Dry, which takes longer. Dry thick and thin things apart.'],
    wh49: ['一次少放一点，让衣服翻得开，抖散。干度选 More Dry 或 Very Dry，再烘一篮。', '大件和很重的分开烘。塞得太满，烘得慢，也容易皱。', 'Put in less so that the clothes can tumble freely, and shake them out. Choose More Dry or Very Dry and dry another load.', 'Dry large and heavy things apart. A packed drum dries slowly and leaves creases.'],
    mt62: ['一次少放一点，让衣服翻得开，抖散。感应程序的干度选 More，再烘一篮。', '厚的和薄的分开烘。大件单独烘。', 'Put in less so that the clothes can tumble freely, and shake them out. On a sensor cycle choose More as the dryness and dry another load.', 'Dry thick and thin things apart, and large things alone.'],
    mt66: ['一次少放一点，让衣服翻得开，抖散。按一下程序旋钮，打开 Extra Power，再烘一篮。', 'Extra Power 会多烘 10 分钟，更热。干度要在开始前选好，开始以后改不了。', 'Put in less so that the clothes can tumble freely, and shake them out. Press the cycle knob to turn on Extra Power and dry another load.', 'Extra Power adds 10 minutes with more heat. Choose the dryness before you start, because it cannot be changed afterward.'],
    wp: ['滚筒装一半到四分之三，抖散。把 EcoBoost 关掉，再烘一篮。', 'EcoBoost 会让 Normal 程序多跑大约 40 分钟。被子这类大件单独烘，中间停下来翻一次。', 'Fill the drum half to three quarters and shake the clothes out. Turn EcoBoost off and dry another load.', 'EcoBoost adds about 40 minutes to the Normal cycle. Dry bulky things like comforters alone and turn them over halfway.'],
    ex: ['滚筒装三分之一到一半，抖散。干度选 More Dry，再烘一篮。', '厚的和薄的分开烘。', 'Fill the drum a third to half and shake the clothes out. Set the dryness to More Dry and dry another load.', 'Dry thick and thin things apart.'],
    sq: ['别塞满，抖散，厚的和薄的分开。把 Dryness 调高一档，再烘一篮。', '也别只放一两件：太少了翻不起来，干得不匀。', 'Do not pack it in, shake the clothes out and keep thick and thin things apart. Set Dryness one step higher and dry another load.', 'Do not dry just one or two things either. They do not tumble well and dry unevenly.'],
    any: ['滚筒装一半到四分之三，抖散，厚的和薄的分开。关掉节能，干度调高一档，再烘一篮。', '节能的选项会烘得更久。', 'Fill the drum half to three quarters, shake the clothes out and keep thick and thin things apart. Turn the eco option off, set the dryness one step higher and dry another load.', 'Eco options take longer.']
  };
  LOADS.kn = LOADS.any;
  LOADS.lg40 = ['一次只烘一桶洗好的衣服，别塞满，抖散。选 Normal，按 Energy Saver，让屏幕上出现 OFF，再烘一篮。', '这几款的 Normal 一开就带 Energy Saver，开头先吹凉风，也更久。只有几件小东西，用 Time Dry。', 'Dry one washer load at a time without packing it in, and shake it out. Choose Normal, press Energy Saver until the display shows OFF and dry another load.', 'On these dryers Normal starts with Energy Saver on, which blows cool air first and takes longer. For just a few small things use Time Dry.'];
  LOADS.sa63 = ['一次只烘一桶洗好的衣服，抖散，厚的和薄的分开。选 Normal，把 Eco Dry 关掉，再烘一篮。', '这几款的 Normal 和 Time Dry 一开就带 Eco Dry，最多要烘平时的 3 倍久。', 'Dry one washer load at a time, shake it out and keep thick and thin things apart. Choose Normal, turn Eco Dry off and dry another load.', 'On these dryers Normal and Time Dry start with Eco Dry on, which can take up to 3 times as long.'];
  LOADS.ge70 = ['一次只烘一桶洗好的衣服，抖散。按一下 ecoDry 把它关掉，再烘一篮。', '选 Normal 或 Cottons 时，ecoDry 会自己打开，时间更长。只有一两件，就再加几件，让衣服翻得起来。', 'Dry one washer load at a time and shake it out. Press ecoDry to turn it off and dry another load.', 'On Normal or Cottons the ecoDry option comes on by itself, and it takes longer. With only one or two things add a few more so that they tumble well.'];
  LOADS.sa86 = LOADS.sa41 = ['一次只烘一桶洗好的衣服，抖散，厚的和薄的分开。滚筒最多装到四分之三。Eco Dry 开着，就关掉，再烘一篮。', '只有 3 到 5 件，别超过滚筒的四分之一。', 'Dry one washer load at a time, shake it out and keep thick and thin things apart. Fill the drum three quarters at most. Turn Eco Dry off if it is on, and dry another load.', 'A small load is 3 to 5 things and takes up no more than a quarter of the drum.'];
  LOADS.lg72 = ['一次只烘一桶洗好的衣服，别塞满，抖散。选 Normal，按住 Energy Saver 3 秒把它关掉，再烘一篮。', '这款的 Normal 一开就带 Energy Saver，开头先吹凉风。只有几件小东西，用 Time Dry。', 'Dry one washer load at a time without packing it in, and shake it out. Choose Normal, hold Energy Saver for 3 seconds to turn it off and dry another load.', 'On this dryer Normal starts with Energy Saver on, which blows cool air first. For just a few small things use Time Dry.'];
  const COND = {
    bo: ['冷凝款（WTG）：选 Air Fluff 吹凉，拔掉插头，取出冷凝器，只用温水冲干净，完全干了再装回，插上。热泵款（WQB）：不用拆，照屏幕跑一次 basic appliance care 保养程序。然后再烘一篮。', '冷凝款的冷凝器大约每月清一次。', 'Condensation dryer (WTG): cool it down on Air Fluff, pull the plug, take out the condenser and rinse it with warm water only. Put it back when it is fully dry and plug the dryer in. Heat pump dryer (WQB): take nothing out and run the basic appliance care program as the display tells you. Then dry another load.', 'Clean the condenser of a condensation dryer about once a month.'],
    mi: ['拔掉插头，打开下面的盖板，看底部滤网后面的散热片。有毛絮，就用吸尘器的软刷轻轻吸掉。插回去，再烘一篮。', '动作要轻，不要压弯散热片。', 'Pull the plug, open the flap at the bottom and look at the fins behind the lower filter. If there is lint on them, vacuum it off gently with a soft brush nozzle. Plug it in again and dry another load.', 'Be gentle and do not bend the fins.']
  }, WATER = ['看水排不排得走：有水盒的，倒掉，再推到底。接了排水管的，把折弯的地方理直。再烘一篮。', '水排不走，它会停下来，或越烘越慢。', 'See whether the water gets away. Empty the water container, if it has one, and push it all the way in. Straighten a drain hose where it is kinked. Then dry another load.', 'When the water cannot get away, the dryer stops or gets slower.'];
  const AIRIN = { bo: ['房间要在 59 到 86°F 之间，机器前面的进风口不要挡住。开门或开窗通风，再烘一篮。', '它吸的是屋里的空气。房间太冷、太热，都会烘得久。', 'The room should be between 59 and 86°F, with nothing in front of the air inlet. Open a door or a window and dry another load.', 'It draws in the air of the room. When that is too cold or too hot, drying takes longer.'], mi: ['机器前面的进风口不要挡住。小房间要开门或开窗通风，再烘一篮。', '它吸的是屋里的空气，太闷太热就烘得久。', 'Keep the air inlet at the front clear. In a small room open a door or a window, and dry another load.', 'It draws in the air of the room. When that is hot and stale, drying takes longer.'] };
  const SPIN = { bo: ['滚筒别塞满，抖散。洗衣机先用高转速甩一次，干度（Dry Level）调高一档，再烘一篮。', '只有一两件时，用 Time Dry。', 'Do not pack the drum, and shake the clothes out. Spin them at high speed in the washer first, set Dry Level one step higher and dry another load.', 'For just one or two things use Time Dry.'], mi: ['滚筒别塞满，把拧成一团的衣服抖散。洗衣机先用高转速甩一次，再烘一篮。', '最后还有一点潮，就用 Time Dry 再烘一会儿。', 'Do not pack the drum, and shake out clothes that have balled up. Spin them at high speed in the washer first and dry another load.', 'If they are still slightly damp at the end, finish with Time Dry.'] };
  const SLOWV = (v, k) => {
    const [tz, te] = TRY(v), end = SENSOR[k], add = (s, z, e) => [s[0].replace(/。$/, '') + z, s[1], s[2] + e, s[3]];
    return [['烘很久，衣服还是潮的', '先确认是温的，再依次看滤网、装了多少、冷凝器、水和房间。每做一样，都再烘一篮。', 'It runs for ages and clothes stay damp', 'Make sure that it heats. Then look at the filters, the load, the condenser, the water and the room in turn, and dry another load after each.', { elec: 1 }], [
      ['warm', 'drydrum', 'drfeel', ['dr.mild'], `${tz}：里面温吗？`, '没有排气管的烘干机温度低，一篮要的时间本来就长一些。', `Now ${te}. Is it warm?`, 'A dryer without a vent runs cooler, so a load takes longer by nature.',
        { ask: [['warm', '温的', 'Warm', 'lint'], ['cold', '凉的', 'Cold', 'goto:drheat'], ['unsure', '不确定', 'Not sure', 'lint']], say: [`${tz}。是凉的，就照“转，但是不热”查。`, `First ${te}. If it is cold, follow the check for a dryer that does not heat.`] }],
      ['lint', 'lintscreen', 'drrinse', ['dr.rinse'], ...add([RINSE[k][0], '每烘一篮都要清毛絮。没装滤网时不要开机。', RINSE[k][1], 'Remove the lint after every load. Never run the dryer without its filter.'], '，再烘一篮。', ' Then dry another load.')],
      ['load', 'drydrum', 'drload', ['dr.spin'], ...SPIN[k]], ['cond', 'drycond', 'drcond', ['dr.cond'], ...COND[k]], ['drain', 'dryhose', 'drtank', ['dr.water'], ...WATER], ['room', 'drycond', 'drair', ['dr.room'], ...AIRIN[k]],
      ...(end ? [['sensor', 'drybars', 'drsensor', ['dr.bars'], ...add(end, '，再烘一篮。', ' Then dry another load.')]] : [])
    ], [`还是烘不干：联系 ${v.shop[0]}，把型号、屏幕上的代码、每一步的结果告诉他们。`, `If clothes still stay damp, contact ${v.shop[1]}. Tell them the model number, any code on the display and what each step showed.`]];
  };
  const SLOW = (v, k) => {
    if (v.dry) return SLOWV(v, k);
    const kin = KIN[k], [tz, te] = TRY(v), end = SENSOR[kin] || (/ge|wp/.test(kin) ? LEVEL : null), last = end ? 'sensor' : 'hand', l = LOADS[k] || LOADS[kin], code = { lg: ['屏幕上是 d80、d90 或 d95，说的就是风排不出去。', 'd80, d90 or d95 on the display means that the air cannot get out.'], wp: ['屏幕上是 AF 或 F4E3，或 Check Vent 亮着，说的就是风排不出去。', 'AF, F4E3 or a lit Check Vent means that the air cannot get out.'] }[kin] || ['风出不去，湿气就留在筒里。', 'When the air cannot get out, the moisture stays in the drum.'];
    return [['烘很久，衣服还是潮的', '先确认是热的，再依次看毛絮滤网、装了多少、排气管。每做一样，都再烘一篮。', 'It runs for ages and clothes stay damp', 'Make sure that it heats. Then look at the lint screen, the load and the vent in turn, and dry another load after each.', { elec: 1 }], [
      ['warm', 'drydrum', 'drfeel', ['dr.warm'], `${tz}：里面热吗？`, '是热的，机器就在加热，接着看风和衣服。', `Now ${te}. Is it warm?`, 'If it is warm, the heat works, so look at the air and the load next.',
        { ask: [['warm', '热的', 'Warm', 'lint'], ['cold', '凉的', 'Cold', 'goto:drheat'], ['unsure', '不确定', 'Not sure', 'lint']], say: [`${tz}。是凉的，就照“转，但是不热”查。`, `First ${te}. If it is cold, follow the check for a dryer that does not heat.`] }],
      ['lint', 'lintscreen', 'drlint', ['dr.film', 'dr.trap'], '取出毛絮滤网，拿掉毛絮，再用温的肥皂水和软刷洗一遍。晾干，装回去，再烘一篮。', '烘干纸会留下一层看不见的膜，风就过不去。每烘一篮都要清毛絮。没装滤网时不要开机。', 'Take out the lint screen, remove the lint and wash it with warm soapy water and a soft brush. Let it dry, put it back and dry another load.', 'Dryer sheets leave a film that you cannot see and that stops the air. Remove the lint after every load. Never run the dryer without the screen.'],
      ['load', 'drydrum', 'drload', ['dr.load'], ...l],
      ['hood', 'venthood', 'drhood', ['dr.hood'], '机器转着，到屋外看排气口：盖板被吹开，风很足吗？', `风比开到最大的吹风机还弱，就是管子里堵了。${code[0]}`, 'With the dryer running, look at the vent hood outside. Is the flap pushed open by strong air?', `If the air is weaker than a hair dryer on high, the vent is blocked. ${code[1]}`,
        { ask: [['strong', '开着，风很足', 'Open, with strong air', last], ['weak', '没开，或风很弱', 'Closed, or weak air', 'duct'], ['unsure', '看不到排气口', 'Cannot see the hood', 'duct']], say: ['机器转着，到屋外看排气口。盖板要被吹开，风要很足。有毛絮、鸟窝或雪挡着，就清掉。', 'With the dryer running, look at the vent hood outside. Strong air has to push its flap open. Clear away lint, a nest or snow.'] }],
      ['duct', 'ventduct', 'drduct', ['dr.duct', 'dr.metal'], '拔掉插头，看机器后面的排气管。清掉毛絮，把压扁、折弯的地方理直，塑料或铝箔的换成金属管。插回去，再烘一篮。', '用燃气的，别自己拖动，会扯到燃气管，请人来清。穿墙的长管子也请清管道的人来做。', 'Pull the plug and look at the vent duct behind the dryer. Remove the lint, straighten crushed or kinked parts and replace plastic or foil duct with metal. Plug it in again and dry another load.', 'Do not pull out a gas dryer yourself, because that strains the gas pipe. Have someone clean it, and a long duct through the wall too.'],
      ...(end ? [['sensor', end === LEVEL ? 'dryfeet' : 'drybars', end === LEVEL ? 'drlevel' : 'drsensor', [end === LEVEL ? 'dr.level' : 'dr.bars'], end[0].replace(/。$/, '，再烘一篮。'), end[1], end[2] + ' Then dry another load.', end[3]]] : [])
    ], [`还是烘不干：联系 ${v.shop[0]}，把型号、管子大概多长、每一步的结果告诉他们。排气管一定要通到屋外，用燃气的更是。`, `If clothes still stay damp, contact ${v.shop[1]}. Tell them the model number, roughly how long the duct is and what each step showed. The vent must always lead outdoors, above all from a gas dryer.`]];
  };
  const ANSWERS = { drheat: HEAT, drslow: SLOW };

  // --- the other problems, as lists: J([title, in a word, steps], the same in English) ---
  const J = (zh, en, flags = {}) => [zh, en, flags], still = (v, zh, en) => [`${zh}：联系 ${v.shop[0]}，把型号和上面每一步的结果告诉他们。`, `${en}: contact ${v.shop[1]}. Tell them the model number and what each step showed.`];
  const list = (zt, zw, et, ew, steps, flags) => J([zt, zw, steps.map(x => x[0])], [et, ew, steps.map(x => x[1])], flags);

  const SZ = '烘干机不启动', SE = 'The dryer will not start', TRIPS = ['断路器合上又跳，就不要再合，请电工来查。不要换更大的保险丝。', 'If a breaker trips again, leave it off and call an electrician. Do not fit a bigger fuse.'];
  const BOTH = ['看插头插紧没有，再看配电箱：用电的有两个断路器，用燃气的有一个。关掉再合上。', 'See whether the plug is all the way in, then look at the home panel. An electric dryer has two breakers and a gas dryer one. Switch them off and on.'], BZ = '还是不启动', BE = 'Still will not start', ONE = ['看插头插紧没有，再到配电箱把它的断路器关掉，合上。', 'See whether the plug is all the way in, then switch its breaker at the home panel off and on.'];
  const start = {
    wh56: v => list(SZ, '按住 START/PAUSE 久一点，再看断路器、门和按键锁。', SE, 'Hold START/PAUSE longer, then check the breakers, the door and the control lock.', [
      ['用指腹按住 START/PAUSE，不要用指甲。等屏幕倒数 3、2、1，转起来再放开。', 'Hold START/PAUSE with your fingertip, not your nail, while the display counts down 3, 2, 1. Let go when it turns.'], BOTH, TRIPS,
      ['把门关严。看有没有衣服夹在门缝里。', 'Close the door fully. See whether clothes are caught in it.'],
      ['屏幕上是 Loc，是锁住了。按住 CONTROL LOCK 3 秒。没有这个键的，按住 DAMP DRY SIGNAL 3 秒。', 'Loc on the display means that it is locked. Hold CONTROL LOCK for 3 seconds. Without that button hold DAMP DRY SIGNAL for 3 seconds.'], still(v, BZ, BE)]),
    wh49: v => list(SZ, '按住旋钮久一点，再看断路器和门。', SE, 'Hold the knob longer, then check the breakers and the door.', [
      ['按住 PUSH to START，直到滚筒转起来再放开。', 'Hold PUSH to START until the drum turns, then let go.'], BOTH, TRIPS,
      ['把门关严。看有没有衣服夹在门缝里。', 'Close the door fully. See whether clothes are caught in it.'],
      ['说明书没写按键锁，这几款不用找它。', 'The manual describes no control lock, so do not look for one on these models.'], still(v, BZ, BE)]),
    mt62: v => list(SZ, '按住 START/PAUSE 久一点，再看断路器和门。', SE, 'Hold START/PAUSE longer, then check the breakers and the door.', [
      ['按住 START/PAUSE，等屏幕倒数完再放开。轻轻一点不会启动。', 'Hold START/PAUSE until the display has counted down. A quick tap does not start it.'], BOTH, TRIPS,
      ['把门关严。看有没有衣服夹在门缝里。', 'Close the door fully. See whether clothes are caught in it.'],
      ['转到一半又碰了 START/PAUSE，就是暂停了。再按住它一次。', 'If START/PAUSE was touched during the cycle, it is paused. Hold it again.'], still(v, BZ, BE)]),
    mt66: v => list(SZ, '按住 START/PAUSE 久一点，再看断路器、门和按键锁。', SE, 'Hold START/PAUSE longer, then check the breakers, the door and the control lock.', [
      ['先按 POWER。再按住 START/PAUSE，等屏幕倒数 3、2、1，转起来再放开。', 'Touch POWER first. Then hold START/PAUSE while the display counts down 3, 2, 1, and let go when it turns.'], BOTH, TRIPS,
      ['把门关严。看有没有衣服夹在门缝里。', 'Close the door fully. See whether clothes are caught in it.'],
      ['屏幕上是 Loc，或锁的图标亮着：按住 CONTROL LOCK 3 秒。', 'If the display shows Loc or the lock icon is lit, hold CONTROL LOCK for 3 seconds.'], still(v, BZ, BE)]),
    wp: v => list(SZ, '先按久一点，再看断路器、门和按键锁。', SE, 'Hold the button longer first, then check the breakers, the door and the control lock.', [
      ['按住 Start 2 到 5 秒。轻轻一点，电机不会转。', 'Hold Start for 2 to 5 seconds. A quick tap does not start the motor.'],
      ['把手和面板擦干，用指腹按，不要用指甲。', 'Dry your hands and the panel and press with your fingertip, not your nail.'], BOTH, TRIPS,
      ['用力推门，听到卡住的声音。看有没有衣服夹在门缝里。', 'Push the door until the latch catches. See whether clothes are caught in it.'],
      ['Controls Locked 灯亮着，就按住 Cycle Signal 3 秒。屏幕上是 Loc，按住有锁图标的键 3 秒。', 'If the Controls Locked light is on, hold Cycle Signal for 3 seconds. If the display shows Loc, hold the button with the padlock for 3 seconds.'],
      ['旋钮停在 Wrinkle Reduction 上，它不会启动。换成自动或定时的程序。', 'It does not start with the knob on Wrinkle Reduction. Choose an automatic or timed cycle.'], still(v, BZ, BE)]),
    lg: (v, k) => list(SZ, '先看筒里的灯亮不亮，分清是没电，还是锁住了。', SE, 'See whether the light in the drum comes on. It tells no power from a lock.', [
      ['打开门。筒里的灯亮，就是有电。不亮，看插头和墙上的开关，再看断路器：用电的有两个。', 'Open the door. If the light in the drum comes on, it has power. If not, check the plug, any wall switch and the breakers. An electric dryer has two.'],
      ['关掉断路器 5 秒，再合上，按 Power 试一次。', 'Switch the breaker off for 5 seconds, switch it on and press Power.'], TRIPS,
      k === 'lg40' ? ['屏幕上是 CL，或按键只滴滴响，是锁住了。DLEX 和 DLGX 开头的按住 Damp Dry Signal 3 秒。DLE3600 和 DLG3601 同时按住 Time Dry 和 Energy Saver 3 秒。', 'If the display shows CL or the buttons only beep, they are locked. On a DLEX or DLGX hold Damp Dry Signal for 3 seconds. On the DLE3600 and DLG3601 hold Time Dry and Energy Saver together for 3 seconds.'] : k === 'lg72' ? ['按键滴滴响却没反应，是锁住了。按住 Control Lock 键 3 秒。', 'If the buttons only beep, they are locked. Hold Control Lock for 3 seconds.'] : k === 'lg3' ? ['屏幕上是 CL，或按键没反应，是童锁。按住 Wrinkle Care 键 3 秒。', 'If the display shows CL or the buttons do nothing, the control lock is on. Hold Wrinkle Care for 3 seconds.'] : ['屏幕上是 CL，或按键没反应，是童锁。按住有锁图标的键 3 秒。', 'If the display shows CL or the buttons do nothing, the child lock is on. Hold the button with the padlock for 3 seconds.'],
      ['屏幕上是 dE：把毛絮滤网往里推到底，拿开夹在门边的衣服，再关门。', 'If the display shows dE, push the lint filter all the way in, move clothes away from the door and close it again.'],
      ['停过电，屏幕上是 PF：拔掉插头，按住 Start/Pause 5 秒，再插上。', 'After a power cut, with PF on the display, pull the plug, hold Start/Pause for 5 seconds and plug it in again.'], still(v, BZ, BE)]),
    sa: (v, k) => list(SZ, '先分清是没电，还是亮着但不转。', SE, 'First tell no power from one that lights up but does not turn.', [
      ['不亮：先关掉断路器，再去看插头插紧没有。插头或插座有烧焦的痕迹，就别用，请电工来查。', 'If nothing lights up, switch the breaker off first, then see whether the plug is in. If the plug or outlet has burn marks, do not use it and call an electrician.'],
      ['等 30 秒，把断路器合上。用电的有两个，都要合上。', 'Wait 30 seconds and switch the breakers on. An electric dryer has two, and both have to be on.'], TRIPS,
      k === 'sa86' ? ['除了 Power 和 Options 都没反应，是童锁。关上门，按 Options，把旋钮转到 Child Lock，按 OK，再选 Off。', 'If only Power and Options still work, the child lock is on. Shut the door, tap Options, turn the dial to Child Lock, tap OK and choose Off.'] : k === 'sa41' ? ['除了 Power 都没反应，是童锁。DVE41A3000 同时按住 Temp. 和 Time 3 秒，DVE45T3200 同时按住 Dryness 和 Temp. 3 秒。关机再开，它还是锁着。', 'If only Power still works, the child lock is on. On the DVE41A3000 hold Temp. and Time together for 3 seconds, on the DVE45T3200 hold Dryness and Temp. together for 3 seconds. Switching the dryer off and on does not open it.'] : k === 'sa63' ? ['除了 Power 都没反应，是童锁。同时按住 Dryness 和 Temp. 3 秒。关机再开，它还是锁着。', 'If only Power still works, the child lock is on. Hold Dryness and Temp. together for 3 seconds. Switching the dryer off and on does not open it.'] : k === 'sa50' ? ['按键没反应，是童锁。同时按住 Dryness 和 Temp. 3 秒。只解开 1 分钟，要全关掉，就再按住 3 秒。', 'If the buttons do nothing, the child lock is on. Hold Dryness and Temp. together for 3 seconds. That opens it for only 1 minute, so hold them for 3 seconds again to turn it off.'] : ['按键没反应，锁的图标亮着，是童锁。按住有锁图标的键 3 秒。有的款式要两个键一起按。', 'If the buttons do nothing and a padlock is lit, the child lock is on. Hold the button with the padlock for 3 seconds. Some models need two buttons at once.'],
      ['屏幕上是 dC、dE、dF 或 dO：门没关好。拿开夹住的衣服，再推紧。', 'If the display shows dC, dE, dF or dO, the door is not shut. Move any clothes that are caught and push it firmly.'],
      ['屏幕上是 bE、bC2 或 6E：有个键卡住了。关机，把每个键都按一遍，再开。', 'If the display shows bE, bC2 or 6E, a button is stuck. Switch it off, press every button once and switch it on.'],
      ['时间在走，筒却不转：这要修，别再试。', 'If the time counts down but the drum does not turn, it needs a repair. Stop trying.'], still(v, BZ, BE)]),
    ge70: v => list(SZ, '先按 Power 叫醒它，再看插头、断路器和门。', SE, 'Press Power to wake it first, then check the plug, the breakers and the door.', [
      ['屏幕是黑的，可能只是睡着了。按一下 Power。', 'A dark display may only be asleep. Press Power once.'], BOTH, TRIPS,
      ['把门关紧，选一个程序，再按 Start/Pause。这个键的灯在闪，是暂停了，再按一次。', 'Shut the door firmly, choose a cycle and press Start/Pause. If the light of that button flashes, it is paused, so press it again.'],
      ['除了 Power，别的键都没反应，锁的图标亮着，是锁住了。按住 ecoDry 3 秒。', 'If only Power works and a padlock is lit, the buttons are locked. Hold ecoDry for 3 seconds.'], still(v, BZ, BE)]),
    ge58: v => list(SZ, '先按 Power 叫醒它，再看插头和断路器。', SE, 'Press Power to wake it first, then check the plug and the breakers.', [
      ['屏幕是黑的，可能只是睡着了。按一下 Power。', 'A dark display may only be asleep. Press Power once.'], BOTH, TRIPS,
      ['Start 的灯在闪，是暂停了。把门关紧，再按一次 Start。', 'If the Start light flashes, it is paused. Shut the door firmly and press Start again.'],
      ['除了 Power，别的键都没反应，锁的图标亮着，是锁住了。一起按住 Wrinkle Care 和 Less Time 3 秒。有的 GTD72 是一起按住 ecoDry 和 Delay Dry。', 'If only Power works and a padlock is lit, the buttons are locked. Hold Wrinkle Care and Less Time together for 3 seconds. On some GTD72 models hold ecoDry and Delay Dry together.'],
      ['设了延时，它要等到时间才转，最长 24 小时。不想等，就重新选程序，再按 Start。', 'With a delay set it waits before it turns, for up to 24 hours. If you do not want that, choose the cycle again and press Start.'], still(v, BZ, BE)]),
    ge42: v => list(SZ, '先看插头、断路器和门。', SE, 'Check the plug, the breakers and the door first.', [
      BOTH, TRIPS, ['把门关紧，旋钮转到一个程序上，再按 Start。中途开过门，关上以后要再按一次 Start。', 'Shut the door firmly, turn the knob to a cycle and press Start. If the door was opened midway, shut it and press Start again.'], still(v, BZ, BE)]),
    ge: (v, k) => list(SZ, '先看插头、门和 START，再看按键锁。', SE, 'Check the plug, the door and START first, then the control lock.', [
      BOTH, TRIPS, ['把门关紧，START 要按到底，按住一下再放。', 'Shut the door firmly and press START all the way in. Hold it for a moment.'],
      ['新装的机器，屏幕上只有 1 或 2：它在问用电还是用燃气。用 START 选，1 是用电，2 是用燃气。', 'On a newly installed dryer that shows only 1 or 2, it asks whether it is electric or gas. Choose with START: 1 is electric and 2 is gas.'],
      k === 'gef' ? ['按键没反应，是锁住了。按住 Light 键 3 秒。', 'If the buttons do nothing, they are locked. Hold Light for 3 seconds.'] : ['按键没反应，是锁住了。按住 Light 键 3 秒，有的款式是一起按住 Extended Tumble 和减号 3 秒。', 'If the buttons do nothing, they are locked. Hold Light for 3 seconds. On some models hold Extended Tumble and the minus button together for 3 seconds.'], still(v, BZ, BE)]),
    ex: (v, k) => list(SZ, '先按久一点，再看门、插头和断路器。', SE, 'Hold the button longer first, then check the door, the plug and the breakers.', [
      ['按住 Start 2 秒。有旋钮的，先把旋钮转过起点。', 'Hold Start for 2 seconds. With a knob, turn it past the start mark first.'],
      ['把门关紧，看有没有衣服夹着。', 'Shut the door firmly and see whether clothes are caught in it.'], BOTH, TRIPS,
      ['不要用接线板或延长线，插到墙上的插座里。', 'Do not use a power strip or an extension cord. Plug it into the wall outlet.'],
      ['除了 Power，别的键都没反应，是童锁。按住有锁图标的键 3 秒。', 'If no button but Power works, the child lock is on. Hold the button with the padlock for 3 seconds.'],
      ...(k === 'el' ? [['转着转着停了：电机太热。等 30 分钟放凉，筒里少放一点再开。', 'If it stopped while running, the motor got too hot. Let it cool for 30 minutes and start again with a smaller load.']] : []), still(v, BZ, BE)]),
    sq: v => list(SZ, '先看断路器和门，再看是不是电机太热。', SE, 'Check the breakers and the door first, then whether the motor is too hot.', [
      BOTH, TRIPS, ['把门关紧，选好程序，再按 Start。', 'Shut the door firmly, choose a cycle and press Start.'],
      ['按键没反应，是锁住了。按住 Signal 键 3 秒。', 'If the buttons do nothing, they are locked. Hold Signal for 3 seconds.'],
      ['转着转着停了：电机太热。等 10 分钟再按 Start。', 'If it stopped while running, the motor got too hot. Wait 10 minutes and press Start again.'],
      ['屏幕上是 Er 或 ro：按一下 Start/Pause。又出现，就停用，找人修。', 'If the display shows Er or ro, press Start/Pause. If it comes back, stop using it and have it repaired.'], still(v, BZ, BE)]),
    kn: v => list(SZ, '先按久一点，再看断路器、门和按键锁。', SE, 'Hold the button longer first, then check the breakers, the door and the control lock.', [
      ['按住 Start，等滚筒转起来再松手。', 'Hold Start until the drum turns, then let go.'], BOTH, TRIPS, ['把门关紧，看有没有衣服夹着。', 'Shut the door firmly and see whether clothes are caught in it.'],
      ['屏幕上是 CL，是童锁。按住 Less Time 键 3 秒。', 'If the display shows CL, the control lock is on. Hold Less Time for 3 seconds.'], ['屏幕上是 LE：启动的时候门没关好。关紧，再按 Start。', 'If the display shows LE, the door was open at the start. Shut it firmly and press Start again.'], still(v, BZ, BE)]),
    bo: v => list(SZ, '先看插头和门，再看童锁和定时。', SE, 'Check the plug and the door first, then the child lock and the timer.', [
      ONE, TRIPS, ['把门推到咔一声。看有没有衣服夹着。', 'Push the door until it clicks. See whether clothes are caught in it.'], ['先选好程序，再按 Start/Pause。', 'Choose a program first, then press Start/Pause.'],
      ['按键没反应，是童锁。有一个键写着 3 Sec. 的，按住它 3 秒。没有的，同时按住 Time Dry 和 Finish in 3 秒。', 'If the buttons do nothing, the child lock is on. If one button says 3 Sec., hold it for 3 seconds. If none does, hold Time Dry and Finish in together for 3 seconds.'],
      ['Finish in 设了时间，它会等到那时才开始。不要等，就取消它。', 'With a time set under Finish in, it waits before it starts. Cancel that if you do not want to wait.'], ['热泵款刚搬过来的：先放着 2 小时，再开机。', 'A heat pump dryer that was just moved has to stand for 2 hours before you switch it on.'], still(v, BZ, BE)]),
    mi: v => list(SZ, '先看插头和门，再看屏幕。', SE, 'Check the plug and the door first, then the display.', [
      ONE, TRIPS, ['把门关紧，看有没有衣服夹着。', 'Shut the door firmly and see whether clothes are caught in it.'], ['屏幕上是 000：它在问密码，出厂的密码是 250。自己改过又忘了，找 Miele 客服。', 'If the display shows 000, it asks for a PIN, which is 250 from the factory. If you changed it and forgot it, contact Miele service.'],
      ['刚装好或刚搬过来的：先放着 1 小时，再开机。', 'A dryer that was just installed or moved has to stand for 1 hour before you switch it on.'], ['不要用接线板或延长线，插到墙上的插座里。', 'Do not use a power strip or an extension cord. Plug it into the wall outlet.'], still(v, BZ, BE)]),
    any: v => list(SZ, '先看插头和断路器，再看门和按键锁。', SE, 'Check the plug and the breakers first, then the door and the control lock.', [
      BOTH, TRIPS, ['按住 Start 2 到 5 秒。轻轻一点，有的机器不会转。', 'Hold Start for 2 to 5 seconds. A quick tap does not start some dryers.'],
      ['把门推紧，看有没有衣服夹着，毛絮滤网推到底没有。', 'Push the door shut. See whether clothes are caught and whether the lint screen is pushed in.'],
      ['有锁的图标亮着，是童锁。按住那个键 3 秒。', 'If a padlock is lit, the child lock is on. Hold that button for 3 seconds.'],
      ['转着转着停了，可能是电机太热。等 30 分钟放凉再开。', 'If it stopped while running, the motor may be too hot. Let it cool for 30 minutes.'], still(v, BZ, BE)])
  };

  const TZ = '衣服没干就停了', TE = 'It stops before clothes are dry', FEW = ['只有几件时，感应条碰不到衣服，它以为干了。改用定时的程序，或加几条毛巾一起烘。', 'With only a few things in it, clothes miss the sensor and it thinks they are dry. Use a timed cycle or add a few towels.'];
  const AS = (z, e) => [z, e], bars = kin => { const s = SENSOR[kin]; return [s[0] + s[1], s[2] + ' ' + s[3]]; }, LV = [LEVEL[0] + LEVEL[1], LEVEL[2] + ' ' + LEVEL[3]], VENTED = ['还是早停，就看排气管和屋外的排气口有没有堵。照“烘很久，衣服还是潮的”查。', 'If it still stops early, see whether the duct and the hood outside are blocked. Follow the check for clothes that stay damp.'], TB = ['还是没干就停', 'It still stops too early'];
  const short = {
    wh56: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('干度调高一档再烘。开始以后的头 5 分钟里还能改。', 'Set the dryness one step higher and dry it again. It can still be changed in the first 5 minutes.'),
      AS('要自己定时间，用 Timed Dry。', 'To set the time yourself use Timed Dry.'), LV,
      AS('屏幕上是 PF，是烘的时候停过电。先按 POWER 清掉，再重新开始。', 'PF on the display means that the power went out during the cycle. Touch POWER to clear it and start again.'), VENTED, still(v, ...TB)]),
    wh49: v => list(TZ, '先看放了几件，再看干度和机器平不平。', TE, 'Look at how much is in it first, then at the dryness setting and whether it stands level.', [
      AS('只放了很少几件，改用 Timed Dry。', 'For a very small load use Timed Dry.'), LV,
      AS('自动程序的干度选 More Dry 或 Very Dry。', 'On an automatic cycle choose More Dry or Very Dry.'), VENTED, still(v, ...TB)]),
    mt62: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('Less、Normal、More 三档干度只管感应程序。选 More 再烘一次。', 'The three dryness levels, Less, Normal and More, work only on sensor cycles. Choose More and dry it again.'),
      AS('只有几件时，改用 Timed Dry，自己定时间。', 'For only a few things use Timed Dry and set the time yourself.'), LV,
      AS('Damp Dry Signal 响的时候还是潮的，不是烘完了。', 'When the Damp Dry Signal sounds, the clothes are still damp. It is not the end of the cycle.'), VENTED, still(v, ...TB)]),
    mt66: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('感应程序觉得干了就停，时间改不了。干度选高一档，开始前就要选好。', 'A sensor cycle stops when it finds the load dry, and its time cannot be changed. Choose a higher dryness before you start.'),
      AS('要自己定时间，用 Timed Dry，一次加减 5 分钟。', 'To set the time yourself use Timed Dry, which goes up and down in steps of 5 minutes.'), LV,
      AS('屏幕上是 PF，是烘的时候停过电。按住 START/PAUSE 接着烘。', 'PF on the display means that the power went out during the cycle. Hold START/PAUSE to go on.'), VENTED, still(v, ...TB)]),
    wp: v => list(TZ, '先看放了几件，再看干度和机器平不平。', TE, 'Look at how much is in it first, then at the dryness setting and whether it stands level.', [FEW,
      AS('把干度调高一档，或换成 Regular 这类自动程序。厚的衣服用定时程序。', 'Set the dryness one step higher or choose an automatic cycle such as Regular. Use a timed cycle for heavy things.'), LV,
      AS('屏幕上是 PF，是烘的时候停过电。按住 Start 接着烘。', 'PF on the display means that the power went out during the cycle. Hold Start to go on.'), VENTED, still(v, ...TB)]),
    lg: v => list(TZ, '先看放了几件，再擦感应条。', TE, 'Look at how much is in it first, then wipe the sensor.', [
      AS('只有几件时，它以为干了，剩下的时间会跳到 20 分钟以下。加几件一起烘，或用 Speed Dry、Timed Dry。', 'With only a few things in it, it thinks they are dry and the time left drops below 20 minutes. Add more or use Speed Dry or Timed Dry.'), bars('lg'),
      AS('屏幕上是 HS，也说的是这个感应条。擦干净晾干，再烘一次。', 'HS on the display is about this sensor too. Clean it, let it dry and run it again.'),
      AS('把干度调高一档。厚的和薄的分开烘。', 'Set the dryness one step higher. Dry thick and thin things apart.'), VENTED, still(v, ...TB)]),
    sa: v => list(TZ, '先擦感应条，再看放了几件。', TE, 'Wipe the sensor bars first, then look at how much is in it.', [bars('sa'),
      AS('自动程序至少要放 4 条浴巾那么多。只有几件，就用 Time Dry。', 'An automatic cycle needs at least as much as 4 bath towels. For only a few things use Time Dry.'),
      AS('Damp Alert 响的时候才干到大约八成，不是烘完了。不要它，就关掉。', 'Damp Alert sounds when clothes are only about four fifths dry. It is not the end. Turn it off if you do not want it.'),
      AS('把 Eco Dry 关掉，干度调高一档。', 'Turn Eco Dry off and set the dryness one step higher.'),
      AS('热得自己停下来，就是风出不去。先清滤网和排气管，再开。', 'If it shuts itself off from heat, the air cannot get out. Clean the lint screen and the duct before you use it again.'), still(v, ...TB)]),
    ge70: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('只有几件，用 Quick Dry 或 Timed Dry。', 'For just a few things use Quick Dry or Timed Dry.'),
      AS('屏幕上是 00，筒还在转：已经烘完，在做 Wrinkle Care，大约 1 小时，不加热。', 'If the display shows 00 and the drum still turns, drying is over. Wrinkle Care tumbles without heat for about 1 hour.'),
      AS('选了 Air Fluff，它只转 10 分钟，不加热。换一个程序。', 'Air Fluff tumbles for only 10 minutes without heat. Choose another cycle.'), LV, VENTED, still(v, ...TB)]),
    ge58: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('中途开过门又加了衣服，要重新选一次程序，再按 Start。', 'If the door was opened midway and clothes were added, choose the cycle again and press Start.'),
      AS('只有 3 件或更少，用 Quick Dry 或 Timed Dry。', 'For 3 things or fewer use Quick Dry or Timed Dry.'),
      AS('只有领子和裤腰还潮，下次把干度选到 More Dry。', 'If only collars and waistbands are damp, choose More Dry next time.'), LV, VENTED, still(v, ...TB)]),
    ge42: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('旋钮转到 More Dry 那边。厚的衣服要更干的一档。', 'Turn the knob toward More Dry. Heavy fabrics need a drier setting.'),
      AS('不到 5 件，就用 Time Dry。衣服太少，碰不到感应条。', 'For fewer than 5 things use Time Dry. So few miss the sensor.'), LV, VENTED, still(v, ...TB)]),
    ge: v => list(TZ, '先看干度和放了几件，再看机器平不平。', TE, 'Look at the dryness setting and the load first, then see whether it stands level.', [
      AS('把 Eco Dry 换成 Dry 或 More Dry。有的款式一开就是 Eco Dry。', 'Change Eco Dry to Dry or More Dry. Some models start on Eco Dry.'),
      AS('不到 5 件，就用定时的程序。衣服太少，碰不到感应条。', 'For fewer than 5 things use a timed cycle. So few miss the sensor.'), LV, VENTED, still(v, ...TB)]),
    ex: (v, k) => list(TZ, '先看干度，再擦感应条。', TE, 'Look at the dryness setting first, then clean the sensor bars.', [
      AS('干度选 More Dry，再烘一次。', 'Set the dryness to More Dry and run it again.'), bars('ex'), FEW,
      ...(k === 'el' ? [AS('转到一半自己停了：电机太热。等 30 分钟放凉，滚筒只装三分之一到一半。', 'If it shuts off halfway, the motor got too hot. Let it cool for 30 minutes and fill the drum only a third to half.')] : []), VENTED, still(v, ...TB)]),
    sq: v => list(TZ, '先看干度和放了几件。', TE, 'Look at the dryness setting and the load first.', [
      AS('把 Dryness 调高一档，下次就用这一档。', 'Set Dryness one step higher and keep it there for next time.'),
      AS('只有一两条小毛巾，别用自动程序，改用 Time Dry。', 'For just one or two small towels do not use an automatic cycle. Use Time Dry.'),
      AS('太少翻不起来，加几条大毛巾一起烘。', 'Too few things do not tumble. Add a few large towels.'),
      AS('选了 No Heat 的自动程序很快就结束。要吹凉风，用 Time Dry。', 'An automatic cycle on No Heat ends very soon. To tumble without heat use Time Dry.'), VENTED, still(v, ...TB)]),
    kn: v => list(TZ, '先看放了几件，再擦感应条。', TE, 'Look at how much is in it first, then wipe the sensor.', [FEW, bars('kn'), LV,
      AS('Wrinkle Guard 亮着时，它是烘完以后不加热地翻，最长 40 分钟，不是没烘完。', 'While Wrinkle Guard is lit it tumbles without heat after the end, for up to 40 minutes. The load is finished.'), VENTED, still(v, ...TB)]),
    bo: v => list(TZ, '先看放了几件，再看干度和感应条。', TE, 'Look at the load first, then at the dryness setting and the sensor.', [
      AS('放得太少，它以为干了。改用 Time Dry。', 'With too little in it, it thinks the load is dry. Use Time Dry.'), AS('把干度（Dry Level）调高一档。', 'Set Dry Level one step higher.'), bars('bo'),
      AS('水盒满了，它也会停。倒掉，推到底，再按 Start/Pause。', 'It also stops when the water container is full. Empty it, push it all the way in and press Start/Pause.'), still(v, ...TB)]),
    mi: v => list(TZ, '先用定时的程序补烘，再看水盒和滤网。', TE, 'Finish with a timed program first, then look at the container and the filters.', [
      AS('还有一点潮，就用 Time Dry 再烘一会儿。', 'If they are slightly damp, dry them a little longer with Time Dry.'), AS('水盒满了，它会停。倒掉，推到底，再开。', 'It stops when the water container is full. Empty it, push it all the way in and start again.'),
      AS('看滤网有没有堵。门口的和下面的都用温水冲干净，完全晾干再装回。', 'See whether the filters are clogged. Rinse those at the door and the lower one with warm water, and let them dry fully before you put them back.'), still(v, ...TB)]),
    any: v => list(TZ, '先看放了几件，再看干度和感应条。', TE, 'Look at the load first, then at the dryness setting and the sensor.', [FEW,
      AS('把干度调高一档，再烘一次。', 'Set the dryness one step higher and run it again.'),
      AS('找到滚筒前面或滤网旁边的两条金属感应条，用湿布擦干净，再擦干。', 'Find the two metal sensor bars at the front of the drum or near the lint screen. Wipe them with a damp cloth and dry them.'), LV, VENTED, still(v, ...TB)])
  };

  const NZ = '烘干机声音不对', NE = 'The dryer makes a strange noise', NB = ['还在响，或像金属在磨', 'It goes on, or sounds like metal grinding'];
  const COINS = ['停下来，沿着滚筒前后两圈的缝看，拿掉硬币、别针、螺丝。', 'Stop it and look along the seam at the front and back of the drum. Remove coins, pins or screws.'], FLAT = ['放了一阵没用，刚开始几分钟咚咚响是正常的。滚轮压扁了，转热就圆回来。', 'After a while without use, thumping in the first few minutes is normal. The rollers went flat and round out as they warm up.'];
  const EVEN = ['看机器平不平，四只脚都要着地。歪了就转底脚调平。', 'See whether it stands level with all four legs on the floor. If not, turn the legs until it does.'], VALVE = ['用燃气的，烘的时候一下一下咔哒响，是燃气阀在开关，正常。', 'A gas dryer clicks now and then while it runs. That is the gas valve opening and closing, and it is normal.'];
  const TOP = ['拿开机器顶上、旁边靠着的东西。有底座抽屉的，看抽屉里有没有东西在晃。', 'Move things that lie on top or lean against it. With a pedestal, see whether something rattles in its drawer.'], BALL = ['大件拧成一团也会咚咚响。停下来抖散，再接着烘。', 'Large things that ball up thump too. Stop it, shake them out and go on.'];
  const PUMP = ['嗡嗡声、抽水声：是压缩机和水泵在工作，正常。', 'Humming and pumping come from the compressor and the water pump. That is normal.'], EMPTY = ['停下来，拿掉筒里和衣袋里的硬币、扣子。', 'Stop it and remove coins and buttons from the drum and the pockets.'];
  const noise = {
    wp: v => list(NZ, '先分清是正常的声音，还是有东西卡着。', NE, 'First tell a normal sound from something that is stuck.', [VALVE, FLAT, COINS, BALL, ['咔啦响：衣袋掏空，拉链和扣子扣好，里外翻过来。', 'For rattling, empty the pockets, close zippers and buckles and turn things inside out.'], TOP, EVEN, still(v, ...NB)]),
    lg: v => list(NZ, '先掏空衣袋，再听是什么声音。', NE, 'Empty the pockets first, then listen to what kind of sound it is.', [
      ['停下来，拿掉筒里的硬币、发夹。拉链和扣子扣好，里外翻过来。', 'Stop it and remove coins and hairpins from the drum. Close zippers and buttons and turn things inside out.'], FLAT,
      ['嗡嗡声是风机和电机的，正常。', 'Humming comes from the fan and the motor and is normal.'], EVEN,
      ['整个程序一直咚咚响，或尖叫、像金属在刮：别再用，要修。', 'If it thumps through the whole cycle, squeals or scrapes like metal, stop using it. It needs a repair.'], still(v, ...NB)]),
    sa: v => list(NZ, '先看平不平，再空筒转一次来分清。', NE, 'See whether it stands level first, then run it empty to tell the cause.', [EVEN,
      ['拿掉筒里和衣袋里的硬币、扣子。', 'Remove coins and buttons from the drum and the pockets.'],
      ['空筒转一次。空着也咚咚响，就要修。只在放了衣服时响，是衣服拧成一团，抖散就好。', 'Run it empty. If it thumps empty too, it needs a repair. If it thumps only with clothes, they have balled up, so shake them out.'],
      ['后面咔啦响：看排气管有没有碰到墙或机器。', 'For rattling at the back, see whether the vent duct touches the wall or the dryer.'],
      ['尖叫声：停下来，拿出一些衣服。装太多会这样。空着还叫，就要修。', 'For squealing, stop it and take some clothes out. Too much in it does this. If it squeals empty, it needs a repair.'],
      ['嗡嗡声是正常的。', 'Humming is normal.'], still(v, ...NB)]),
    ge: v => list(NZ, '先分清哪些声音是正常的。', NE, 'First know which sounds are normal.', [
      ['刚开始几秒吱一声，正常。', 'A squeak in the first few seconds is normal.'], ['用燃气的，咔哒声和低低的呼呼声，正常。', 'On a gas dryer, clicks and a low roar are normal.'], EVEN,
      ['拔掉插头，戴上手套，看毛絮滤网下面有没有硬币、笔掉进去。看得到、够得着的才拿。', 'Pull the plug, put on gloves and look below the lint filter for coins or pens. Take out only what you can see and reach.'],
      ['一直咚咚响，就停下来。里面的皮带可能坏了，要修。', 'If it keeps thumping, stop it. A belt inside may be worn, and that needs a repair.'], still(v, ...NB)]),
    ex: v => list(NZ, '先看是不是有东西在晃，再看平不平。', NE, 'See whether something rattles first, then whether it stands level.', [
      ['一段音乐或提示音，是告诉你程序结束了。', 'A tune or chime tells you that the cycle has ended.'], ['咔啦响：停下来，拿掉筒里和衣袋里的硬币、别针。', 'For rattling, stop it and remove coins and pins from the drum and the pockets.'], TOP, FLAT, VALVE, EVEN,
      ['吱吱叫、像在磨：别再用，要修。', 'If it squeals or grinds, stop using it. It needs a repair.'], still(v, ...NB)]),
    sq: v => list(NZ, '先分清哪些声音是正常的。', NE, 'First know which sounds are normal.', [
      ['滚筒的接缝碰到滚轮，会有节奏地咚咚响，正常。计时器的滴答声、排气的呼呼声也正常。', 'The seam of the drum thumps evenly as it passes a roller. That is normal, and so are a ticking timer and the rush of air.'],
      ['停下来，拿掉筒里的钉子、硬币、发夹、塑料小玩具。', 'Stop it and remove nails, coins, hairpins or small plastic toys from the drum.'], EVEN, still(v, ...NB)]),
    kn: v => list(NZ, '先分清是正常的声音，还是有东西卡着。', NE, 'First tell a normal sound from something that is stuck.', [VALVE, FLAT, COINS, BALL, EVEN, still(v, ...NB)]),
    bo: v => list(NZ, '嗡嗡声和抽水声是正常的。', NE, 'Humming and pumping are normal.', [PUMP, EMPTY, EVEN, still(v, ...NB)]), mi: v => list(NZ, '嗡嗡声是正常的。', NE, 'Humming is normal.', [PUMP, EMPTY, EVEN, still(v, ...NB)]),
    any: v => list(NZ, '先分清是正常的声音，还是有东西卡着。', NE, 'First tell a normal sound from something that is stuck.', [VALVE, FLAT, COINS, BALL, TOP, EVEN, ['一直尖叫、像金属在磨：别再用，要修。', 'If it keeps squealing or grinds like metal, stop using it. It needs a repair.'], still(v, ...NB)])
  };

  const OZ = '烘干机有味道', OE = 'The dryer smells', GASSY = ['闻到燃气味：别开关任何电器，叫大家都出去，到外面给燃气公司或 911 打电话。', 'If you smell gas, do not switch anything on or off. Get everyone out and call the gas company or 911 from outside.'];
  const SCORCH = ['有烧焦味：马上停下，清干净毛絮滤网。味道不散，就拔掉插头，不要再用，找人修。', 'If it smells burnt, stop it at once and clean the lint screen. If the smell stays, pull the plug, do not use it and have it repaired.'];
  const NEWONE = n => [`新机器头几次有点焦味或油味，是正常的。空筒开着跑大约 ${n} 分钟，把窗打开。`, `A new dryer smells slightly burnt or oily at first. That is normal. Run it empty for about ${n} minutes with a window open.`];
  const ROOM = ['它吸的是屋里的空气。旁边刚刷过漆或有油烟，先开窗散味，再把衣服重洗重烘。', 'It draws in the air of the room. If something was just painted or fried nearby, air the room first, then wash and dry the clothes again.'], MUSTY = ['发霉的味道是衣服湿着放太久。重洗一次，洗完马上拿出来烘。', 'A musty smell comes from clothes that sat wet for too long. Wash them again and dry them right away.'];
  const DRUM = ['擦滚筒：用布蘸温水和洗衣粉调的糊擦，再用湿布擦净，烘几条旧毛巾把它烘干。', 'To clean the drum, rub it with a paste of laundry powder and warm water on a cloth, wipe it with a damp cloth and tumble some old towels to dry it.'], OB = ['味道还在', 'The smell stays'];
  const GASV = ['闻到燃气味：这种烘干机不用燃气，是家里别处漏了。别开关任何电器，叫大家都出去，到外面给燃气公司或 911 打电话。', 'If you smell gas, it leaks somewhere else in the home, because this dryer uses none. Do not switch anything on or off. Get everyone out and call the gas company or 911 from outside.'];
  const smell = {
    wp: (v, k, w = /^wh/.test(k)) => list(OZ, '先排除燃气味和烧焦味，再找普通的味道。', OE, 'Rule out gas and burning first, then look for ordinary smells.', [GASSY, SCORCH, ...(w ? [] : [NEWONE(15)]), ROOM, ...(w ? [DRUM] : [MUSTY]), still(v, ...OB)]),
    lg: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASSY, SCORCH,
      ['新机器头几次有点焦味，是加热的地方涂的那层东西，用几次就没了。', 'A new dryer smells slightly burnt at first. It comes from a coating at the heater and goes away after a few cycles.'],
      ['屏幕上是 d95，先别再用，把排气管清通。', 'If the display shows d95, do not use it until the vent is cleared.'], MUSTY, still(v, ...OB)]),
    sa: v => list(OZ, '先排除燃气味和烧焦味，再找普通的味道。', OE, 'Rule out gas and burning first, then look for ordinary smells.', [GASSY,
      ['有烧电线的味道：别碰机器，去关掉它的断路器，找人修。', 'If it smells of hot wiring, do not touch the dryer. Switch off its breaker and have it repaired.'], NEWONE(15),
      ['别的焦味：清滤网和排气管。人造丝和化纤别用高温。', 'For other burnt smells, clean the lint screen and the duct. Do not dry rayon or synthetics on high heat.'],
      ['像死老鼠的味道：有小动物从屋外钻进了排气管。请人清出来，换一个有盖板的排气口。', 'If it smells of a dead animal, one crept into the vent from outside. Have it cleared and fit a hood with a flap.'],
      ['发霉的味道可能来自洗衣机，或衣服湿着放太久。洗一次洗衣机的筒，衣服洗完马上烘。', 'A musty smell can come from the washer or from clothes that sat wet for too long. Clean the washer and dry clothes right after the wash.'], still(v, ...OB)]),
    ge: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASSY, SCORCH, NEWONE(20),
      ['用燃气的，火苗应该是蓝的。看到是黄的，就停用，找人修。不要自己调。', 'On a gas dryer the flame should be blue. If you see it burn yellow, stop using it and have it repaired. Do not adjust it yourself.'],
      ROOM, still(v, ...OB)]),
    ex: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASSY, SCORCH,
      ['机器外面发烫、有热味：毛絮滤网堵了，或排气管太细、堵着。先清通再用。', 'If the outside gets hot or smells hot, the lint screen is clogged or the vent is blocked or too narrow. Clear it before you use it again.'], ROOM, still(v, ...OB)]),
    sq: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASSY, SCORCH, ROOM, ['烘之前先开窗，把油烟、油漆、清洁剂的味道散掉。', 'Before you dry, open a window and let the smell of frying, paint or cleaners out.'], still(v, ...OB)]),
    kn: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASSY, SCORCH, ['新的用电的机器，第一次加热有点味道，是正常的。', 'A new electric dryer smells slightly the first time it heats. That is normal.'], ROOM, still(v, ...OB)]),
    bo: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASV, SCORCH, ['有潮味的热泵款：照屏幕跑一次 intensive care 深度保养程序。', 'A heat pump dryer that smells musty: run the intensive care program as the display tells you.'], MUSTY, still(v, ...OB)]),
    mi: v => list(OZ, '先排除燃气味和烧焦味。', OE, 'Rule out gas and burning first.', [GASV, SCORCH, ['衣服烘完有味道：洗的时候洗衣液可能放少了。重洗一次，照瓶子上写的量放够。', 'If clothes smell after drying, there may have been too little detergent in the wash. Wash them again with the full amount on the bottle.'], ['羽绒枕头烘热了有自己的味道，正常。', 'Feather pillows have a smell of their own when they get warm. That is normal.'], still(v, ...OB)]),
    any: v => list(OZ, '先排除燃气味和烧焦味，再找普通的味道。', OE, 'Rule out gas and burning first, then look for ordinary smells.', [GASSY, SCORCH, NEWONE(15), ROOM, MUSTY, DRUM, still(v, ...OB)])
  };

  const KZ = '屏幕上有错误代码', KE = 'There is an error code', NEXT = v => [`别的代码，或又出现：联系 ${v.shop[0]}，把型号和代码告诉他们。`, `Any other code, or it comes back: contact ${v.shop[1]} with the model number and the code.`];
  const codes = {
    wh56: v => list(KZ, '先记下代码，再在下面找。', KE, 'Write the code down, then find it below.', [
      ['Check Vent 亮着：风排不出去。机器不会停，但烘得慢。清毛絮滤网，再看排气管和屋外的排气口。', 'Check Vent is lit: the air cannot get out. The dryer goes on, but slowly. Clean the lint screen, then look at the duct and the hood outside.'],
      ['L2：电压不对，多半是刚装好时出现，所以不热。看两个断路器。又出现，请电工来查。', 'L2: the voltage is wrong, mostly right after an installation, so it does not heat. Check both breakers. If it comes back, call an electrician.'],
      ['PF：烘的时候停过电。按 POWER 清掉，再重新开始。', 'PF: the power went out during the cycle. Touch POWER to clear it and start again.'],
      ['Loc：按键锁住了。按住 CONTROL LOCK 3 秒。没有这个键的，按住 DAMP DRY SIGNAL 3 秒。', 'Loc: the buttons are locked. Hold CONTROL LOCK for 3 seconds. Without that button hold DAMP DRY SIGNAL for 3 seconds.'],
      ['F 和 E 轮流出现，例如 F1 E1：里面的零件出错，要找人修。', 'F and E in turn, such as F1 E1: a part inside has a fault and needs a repair.'], NEXT(v)]),
    wh49: v => list(KZ, '这几款用旋钮，没有屏幕，说明书也没写任何代码。', KE, 'These models have knobs and no display, and their manual explains no codes.', [
      ['看到的字母或数字，可能是别的机器的。看门框上的铭牌，核对型号。', 'Letters or numbers you see may belong to another machine. Compare the model number on the plate at the door opening.'], ['每 5 分钟响一次：烘完了，Wrinkle Shield 还在翻衣服，等你来拿。不是坏了。', 'A tone every 5 minutes: the load is done and Wrinkle Shield keeps tumbling until you take it out. That is no fault.'], ['不热、不转或烘得慢，就从那一条问题查起。', 'If it does not heat, does not turn or dries slowly, start from that problem.'], NEXT(v)]),
    mt62: v => list(KZ, '这几款的屏幕多半用字说明，代码很少。', KE, 'These models mostly explain themselves in words and show few codes.', [
      ['Check vent：风排不出去。清毛絮滤网，再看排气管和屋外的排气口。', 'Check vent: the air cannot get out. Clean the lint screen, then look at the duct and the hood outside.'],
      ['L2：家里的供电有问题，所以不热。看两个断路器。又出现，请电工来查。', 'L2: the power supply of the house has a fault, so it does not heat. Check both breakers. If it comes back, call an electrician.'],
      ['F 和 E 轮流出现，例如 F1 E1：里面的零件出错，要找人修。', 'F and E in turn, such as F1 E1: a part inside has a fault and needs a repair.'], NEXT(v)]),
    mt66: v => list(KZ, '先记下代码，再在下面找。', KE, 'Write the code down, then find it below.', [
      ['Check Vent 亮着：风排不出去。机器不会停，但烘得慢。清毛絮滤网，再看排气管和屋外的排气口。', 'Check Vent is lit: the air cannot get out. The dryer goes on, but slowly. Clean the lint screen, then look at the duct and the hood outside.'],
      ['L 或 L2：电压不对，会转但可能不热。看两个断路器，再选有加热的 Timed Dry 试。又出现，请电工来查。', 'L or L2: the voltage is wrong, so it turns but may not heat. Check both breakers, then try Timed Dry with heat. If it comes back, call an electrician.'],
      ['PF：烘的时候停过电。按住 START/PAUSE 接着烘。', 'PF: the power went out during the cycle. Hold START/PAUSE to go on.'],
      ['Loc：按键锁住了。按住 CONTROL LOCK 3 秒。', 'Loc: the buttons are locked. Hold CONTROL LOCK for 3 seconds.'],
      ['F 和 E 轮流出现，例如 F1 E1：里面的零件出错，要找人修。', 'F and E in turn, such as F1 E1: a part inside has a fault and needs a repair.'], NEXT(v)]),
    wp: v => list(KZ, '先记下代码，再在下面找。', KE, 'Write the code down, then find it below.', [
      ['AF 或 F4E3，或 Check Vent 亮着：风排不出去。清毛絮滤网，再看排气管和屋外的排气口。', 'AF or F4E3, or a lit Check Vent: the air cannot get out. Clean the lint screen, then look at the duct and the hood outside.'],
      ['L2：电压不对，所以不热。关掉两个断路器再合上，选有加热的定时程序。又出现，请电工来查。', 'L2: the voltage is wrong, so it does not heat. Switch both breakers off and on and choose a timed cycle with heat. If it comes back, call an electrician.'],
      ['PF：烘的时候停过电。按住 Start 接着烘。', 'PF: the power went out during the cycle. Hold Start to go on.'],
      ['Loc：按键锁住了。按住有锁图标的键 3 秒。', 'Loc: the buttons are locked. Hold the button with the padlock for 3 seconds.'],
      ['F 和 E 轮流出现，例如 F1 E1：里面的零件出错，要找人修。', 'F and E in turn, such as F1 E1: a part inside has a fault and needs a repair.'], NEXT(v)]),
    lg: (v, k) => list(KZ, '先分清哪些能自己处理，哪些要修。', KE, 'First tell the codes you can deal with from the ones that need a repair.', [
      ['d75、d80、d90 或 d95：风排不出去，数字越大堵得越厉害。清滤网和排气管。d95 要清通了才能再用。', 'd75, d80, d90 or d95: the air cannot get out, and a higher number means more blocked. Clean the lint screen and the duct. With d95 do not use it until it is clear.'],
      ['nP：加热的地方没有电。关掉断路器至少 10 秒，再合上。又出现，请电工来查家里的线路。', 'nP: the heater gets no power. Switch the breakers off for at least 10 seconds, then on. If it comes back, have an electrician check the wiring of the house.'],
      ['PS：装的时候电源线接错了，或电压不对。别再用，请装机的人或电工来。', 'PS: the cord was connected wrong or the voltage is off. Do not use it and call the installer or an electrician.'],
      ['gAS 或 9A5：没有燃气。看阀门开着没有，燃气管有没有折弯。', 'gAS or 9A5: no gas arrives. See whether the valve is open and the gas line is kinked.'],
      ['HS：擦干净滤网下面的湿度感应条，再擦干。', 'HS: clean the moisture sensor below the lint filter and dry it.'],
      ['dE、F0 或 Insert Filter：把毛絮滤网推到底，拿开夹住的衣服，再关门。', 'dE, F0 or Insert Filter: push the lint filter all the way in, move clothes that are caught and close the door.'],
      k === 'lg72' || k === 'lg40' ? ['tE1、tE2、tE3、tE4、tE5、tE6 或 tE7：温度感应器坏了。关机，找人修。', 'tE1, tE2, tE3, tE4, tE5, tE6 or tE7: a temperature sensor has failed. Switch it off and have it repaired.'] : ['tE1 或 tE3：拔掉插头，按住 Start/Pause 5 秒，再插上。又出现，就要修。tE4、nE 或 nF：直接找人修。', 'tE1 or tE3: pull the plug, hold Start/Pause for 5 seconds and plug it in again. If it comes back, it needs a repair. tE4, nE or nF: it needs a repair.'],
      k === 'lg40' ? ['CL：按键锁住了，不是坏了。DLEX 和 DLGX 开头的按住 Damp Dry Signal 3 秒，DLE3600 和 DLG3601 同时按住 Time Dry 和 Energy Saver 3 秒。', 'CL: the buttons are locked. It is not a fault. On a DLEX or DLGX hold Damp Dry Signal for 3 seconds, on the DLE3600 and DLG3601 hold Time Dry and Energy Saver together for 3 seconds.'] : k === 'lg72' ? ['Flow Sense 的灯亮着：风排不出去。清通以后又跑了 5 次还亮，就找人修。', 'If the Flow Sense light is on, the air cannot get out. If it is still on 5 cycles after you cleared the vent, have it repaired.'] : ['CL：是童锁，不是坏了。按住有锁图标的键 3 秒。', 'CL: the child lock is on. It is not a fault. Hold the button with the padlock for 3 seconds.'], NEXT(v)]),
    sa86: v => codes.sa63(v), sa41: v => codes.sa63(v),
    sa63: v => list(KZ, '先分清哪些能自己处理，哪些要修。', KE, 'First tell the codes you can deal with from the ones that need a repair.', [
      ['dC：门没关好，或夹了衣服。关严再开始。', 'dC: the door is not shut or clothes are caught in it. Close it fully and start again.'],
      ['HC：里面太热。清毛絮滤网，再看排气管。又出现，就要修。', 'HC: it got too hot inside. Clean the lint screen, then look at the duct. If it comes back, it needs a repair.'],
      ['tC 或 tC5：温度感应器的读数不对。先看滤网和排气管堵了没有。又出现，就要修。', 'tC or tC5: a temperature sensor reads wrong. See first whether the lint screen or the duct is blocked. If it comes back, it needs a repair.'],
      ['9C1：供电不对。看插头和两个断路器，不要用延长线。又出现，请电工来查。', '9C1: the power supply is wrong. Check the plug and both breakers, and do not use an extension cord. If it comes back, call an electrician.'],
      ['FC：电源的频率不对。重新开始一次，又出现就要修。', 'FC: the frequency of the power is wrong. Start the cycle again. If it comes back, it needs a repair.'],
      ['AC、dF 或 3C：依次是电路板之间不通、门的开关坏了、控制板要查。都要找人修。3C 先拔掉插头。', 'AC, dF or 3C: in that order, the boards do not talk to each other, the door switch has failed, or the control board needs a check. All need a repair. With 3C pull the plug first.'],
      ['CLg、Cg、C80 或 C90：测出来排气管堵了。清通再测。', 'CLg, Cg, C80 or C90: the vent test found a blocked duct. Clear it and test again.'],
      ['C1：测的时候筒里有衣服，要空筒。Ct：太冷或太热，在 41 到 95°F 的屋里放 1 小时再测。', 'C1: there were clothes in it during the vent test, which needs an empty drum. Ct: it is too cold or too hot. Leave it for 1 hour in a room of 41 to 95°F and test again.'], NEXT(v)]),
    sa: v => list(KZ, '注意：倒过来的 F 是 t，数字 5 和 S 长得一样。', KE, 'Note: an F upside down is a t, and 5 looks like S.', [
      ['tS、tC、tO、tE、HC 或 HE：里面太热。清干净毛絮滤网和排气管，放凉再开。', 'tS, tC, tO, tE, HC or HE: it got too hot inside. Clean the lint screen and the duct and let it cool before you start again.'],
      ['9C1、9E、2E 或 9E1：电压不对。请电工来查，不要用延长线。', '9C1, 9E, 2E or 9E1: the voltage is wrong. Have an electrician check it, and do not use an extension cord.'],
      ['CLg、Cg、C80 或 C90：测出来排气管堵了。清通再测。', 'CLg, Cg, C80 or C90: the vent test found a blocked duct. Clear it and test again.'],
      ['C1 或 CL1：测的时候筒里有衣服，要空筒。Ct：屋里太冷或太热，等 1 小时再测。', 'C1 or CL1: there were clothes in it during the vent test, which needs an empty drum. Ct: the room is too cold or too hot. Wait 1 hour and test again.'],
      ['dC、dE、dF 或 dO：门没关好。bE、bC2 或 6E：有个键卡住了，把每个键都按一遍。', 'dC, dE, dF or dO: the door is not shut. bE, bC2 or 6E: a button is stuck, so press every button once.'],
      ['AC、AE、Et、FC 或 FE：关掉断路器 60 秒，再合上。', 'AC, AE, Et, FC or FE: switch the breaker off for 60 seconds, then on.'],
      ['dn：在更新程序，不要拔插头，等它做完。', 'dn: it is updating itself. Do not pull the plug, and wait until it is done.'],
      ['HC2、3C 或 oD：依次是燃气点不着、电机出错、烘得太久。关机 3 分钟再开，又出现就要修。', 'HC2, 3C or oD: in that order, the gas burner does not light, the motor has a fault, or the cycle ran too long. Switch it off for 3 minutes. If the code comes back, it needs a repair.'], NEXT(v)]),
    ge70: v => list(KZ, '说明书没有错误代码，只有几种提示和排气管测试的结果。', KE, 'The manual has no fault codes, only a few messages and the results of its vent test.', [
      ['Vent Blocked 亮着：风排得不够。清毛絮滤网，再看排气管和屋外的排气口。用自动程序烘一篮，看它灭不灭。', 'Vent Blocked is lit: too little air gets out. Clean the lint screen, then look at the duct and the hood outside. Dry a load on an automatic cycle and see whether the light goes out.'],
      ['测排气管时的 01、02 和 03：01 是通的，02 要去看一看、清一清，03 是堵得厉害。', '01, 02 or 03 in the vent test: 01 means a clear vent, 02 means check and clean it, 03 means badly blocked.'],
      ['测排气管时是 00：屋里超过 85°F，这次不算。凉一点再测。', '00 in the vent test: the room is above 85°F and the result does not count. Test again when it is cooler.'],
      ['平时是 00，筒还在转：在做 Wrinkle Care，防皱，是正常的。', '00 at other times with the drum still turning: Wrinkle Care is keeping creases out. That is normal.'],
      ['Fabric Refresh Door Open：装清新液的小门没关好。推到底关紧。只有一些款式有。', 'Fabric Refresh Door Open: the small door for the fabric refresher is not shut. Push it closed. Only some models have it.'],
      ['锁的图标亮着：按键锁住了。按住 ecoDry 3 秒。', 'A lit padlock: the buttons are locked. Hold ecoDry for 3 seconds.'], NEXT(v)]),
    ge58: v => list(KZ, '这几款的说明书没有错误代码，只有几种提示。', KE, 'The manuals of these models have no fault codes, only a few messages.', [
      ['Check Vent 亮着（GTD72）：风排得不够。先清毛絮滤网，再看排气管。用自动程序烘一篮，看它灭不灭。', 'Check Vent is lit (GTD72): too little air gets out. Clean the lint screen, then look at the duct. Dry a load on an automatic cycle and see whether the light goes out.'],
      ['Clean Lint Filter 的灯：是提醒，烘完还会亮 15 秒。每次烘之前都清一下。', 'Clean Lint Filter: only a reminder, which stays on for 15 seconds after the cycle. Clean the screen before every load.'],
      ['时间是 00，筒还在转：在做 Wrinkle Care，防皱，是正常的。', 'The time shows 00 and the drum still turns: Wrinkle Care is keeping creases out. That is normal.'],
      ['锁的图标亮着：按键锁住了。一起按住 Wrinkle Care 和 Less Time 3 秒。', 'A lit padlock: the buttons are locked. Hold Wrinkle Care and Less Time together for 3 seconds.'],
      ['选一个选项时响两声：这个程序不能用它，不是坏了。', 'Two beeps when you choose an option: this cycle does not allow it. That is no fault.'], NEXT(v)]),
    ge42: v => list(KZ, '这几款用旋钮，没有屏幕，说明书也没写任何代码。', KE, 'These models have a knob and no display, and their manuals explain no codes.', [
      ['看到的字母或数字，可能是别的机器的。看门框上的铭牌，核对型号。', 'Letters or numbers you see may belong to another machine. Compare the model number on the plate at the door opening.'], ['不热、不转或烘得慢，就从那一条问题查起。', 'If it does not heat, does not turn or dries slowly, start from that problem.'], NEXT(v)]),
    ge: (v, k) => list(KZ, 'GE 没有给烘干机公布代码总表。这里只列说明书和网页里写到的。', KE, 'GE has published no list of codes for its dryers. These are the ones its manuals and pages explain.', [
      ['Check Vent 亮着：风排得不够。清毛絮滤网，再看排气管和屋外的排气口。', 'Check Vent is lit: too little air gets out. Clean the lint screen, then look at the duct and the hood outside.'],
      ['数字 1 和 2：新机器在问用电还是用燃气。用 START 选，1 是用电，2 是用燃气。', 'Only 1 or 2 on the display: a new dryer asks whether it is electric or gas. Choose with START: 1 is electric and 2 is gas.'],
      ['锁的图标亮着：按键锁住了。按住 Light 键 3 秒。', 'A lit padlock: the buttons are locked. Hold Light for 3 seconds.'],
      ['别的字母或数字：关掉断路器 1 分钟，再合上试一次。', 'Any other letters or numbers: switch the breaker off for 1 minute, switch it on and try again.'], NEXT(v)]),
    ex: (v, k) => k === 'fr' ? list(KZ, 'Frigidaire 的说明书用字写出来，不用数字。', KE, 'The Frigidaire guide spells its errors out in words instead of numbers.', [
      ['PCB failed：控制板坏了，要修。', 'PCB failed: the control board has a fault and needs a repair.'],
      ['Humidity sensor failed：它会把这次烘完。擦干净滚筒前面的感应条。先用手动定时的程序，又出现就要修。', 'Humidity sensor failed: it finishes this load. Clean the sensor bars at the front of the drum. Use the manual timed cycles for now. If it comes back, it needs a repair.'],
      ['Temperature sensor failed：温度感应器坏了，要修。', 'Temperature sensor failed: the temperature sensor has a fault and needs a repair.'], NEXT(v)])
      : list(KZ, '先记下代码，再在下面找。', KE, 'Write the code down, then find it below.', [
      ['E42：门没关好，或门锁出错。拿开夹住的衣服，再关紧。', 'E42: the door is not shut, or its lock has a fault. Move any clothes that are caught and shut it firmly.'],
      ['EF1：排气管堵了。清毛絮滤网、排气管和屋外的排气口。', 'EF1: the vent is blocked. Clean the lint screen, the duct and the hood outside.'],
      ['E4：湿度感应条出错。它会把这次烘完。擦干净感应条，又出现就要修。', 'E4: a fault in the moisture sensor. It finishes this load. Clean the bars. If the code comes back, it needs a repair.'],
      ['H4 或 B4：电源线接错了。别再用，请装机的人来。', 'H4 or B4: the power cord is connected wrong. Do not use it and call the installer.'],
      ['H2 或 B2：来的电不对。找电力公司或电工。', 'H2 or B2: the power that arrives is wrong. Call the electric company or an electrician.'], NEXT(v)]),
    sq: v => list(KZ, '说明书里只写了这几种。', KE, 'The guide explains only these.', [
      ['Er 或 ro：电机太热，自己停了。按一下 Start/Pause。又出现，就停用，找人修。', 'Er or ro: the motor got too hot and stopped. Press Start/Pause. If it comes back, stop using it and have it repaired.'],
      ['锁的图标：按键锁住了。按住 Signal 键 3 秒。', 'A padlock: the buttons are locked. Hold Signal for 3 seconds.'],
      ['别的字母或数字：关掉断路器 1 分钟，再合上试一次。', 'Any other letters or numbers: switch the breaker off for 1 minute, switch it on and try again.'], NEXT(v)]),
    kn: v => list(KZ, '这些是 111.6914 和 111.7914 这一批说明书里的代码。别的款可能不同。', KE, 'These are the codes in the manual of the 111.6914 and 111.7914. Others may differ.', [
      ['LE：启动的时候门没关好。关紧，再按 Start。', 'LE: the door was open at the start. Shut it firmly and press Start again.'], ['CL：是童锁，不是坏了。按住 Less Time 键 3 秒。', 'CL: the control lock is on. It is not a fault. Hold Less Time for 3 seconds.'],
      ['E1：湿度感应条脏了。擦干净毛絮滤网下面的两条金属。', 'E1: the moisture sensor is dirty. Clean the two metal strips below the lint filter.'], ['E3：排气口的温度不对。清掉排气口和管子里的毛絮。又出现，就要修。', 'E3: the temperature at the air outlet is wrong. Clear lint from the outlet and the duct. If the code comes back, it needs a repair.'],
      ['E8：电机转不动。拿掉一些衣服，再开。', 'E8: the motor has trouble turning. Take some clothes out and start again.'], ['E6：燃气没点着。看阀门开着没有，别的燃气灶点不点得着。', 'E6: the gas does not light. See whether its valve is open and whether other gas appliances work.'],
      ['HV：来的电压太高。别再用，请电工来查。', 'HV: the voltage that arrives is too high. Stop using it and call an electrician.'], ['E2：里面的温度感应器出错，要找人修。', 'E2: a temperature sensor inside has a fault and needs a repair.'], NEXT(v)]),
    bo: v => list(KZ, '先分清哪些能自己处理，哪些要修。', KE, 'First tell the codes you can deal with from the ones that need a repair.', [
      ['E01 或 E02：毛絮滤网堵了。冲干净，晾干，装回去。还是 E02，就把断路器关掉 30 秒，再合上。', 'E01 or E02: the lint filter is blocked. Rinse it, let it dry and put it back. If E02 stays, switch the breaker off for 30 seconds and on again.'],
      ['E03：排水管堵了或折弯了。理直，再开。', 'E03: the drain hose is blocked or kinked. Straighten it and start again.'], ['E04：装得太多。拿出一些再开。', 'E04: there is too much in it. Take some out and start again.'],
      ['E12：太热，风不够。清滤网和冷凝器，进风口不要挡住。', 'E12: it got too hot, with too little air. Clean the filter and the condenser and keep the air inlet clear.'], ['E16：烘的时候门开了。关紧，再按 Start/Pause。', 'E16: the door was opened during the cycle. Shut it firmly and press Start/Pause.'],
      ['E56：湿度感应条脏了。擦干净，再擦干。', 'E56: the moisture sensor is dirty. Wipe it clean and dry it.'], ['DR：门没关好，或水没排干净，看是哪一款。先关紧门，再看排水管。', 'DR: the door is not shut or the water has not drained, which differs by model. Shut the door firmly first, then look at the drain hose.'],
      ['CArE 或 CrE：是提醒你跑保养程序，不是故障。', 'CArE or CrE: a reminder to run the care program. It is no fault.'], ['Hot：滚筒还在转，是在放凉，不是故障。等它停。', 'Hot: the drum still turns to cool down. It is no fault, so wait until it stops.'],
      ['E63：加热出了故障，要修。', 'E63: the heating has a fault and needs a repair.'], ['E06、E08、E09、E24、E25、E28、E36 或 E90：要找人修。', 'E06, E08, E09, E24, E25, E28, E36 or E90: it needs a repair.'],
      ['想清掉代码：拔掉插头至少 5 分钟，再插上。', 'To clear a code, pull the plug for at least 5 minutes and plug it in again.'], NEXT(v)]),
    mi: v => list(KZ, 'Miele 用字写出来，只有真正的故障才带 F 和数字。', KE, 'Miele spells its messages out. Only real faults come with an F and a number.', [
      ['Clean the lint filter and the plinth filter：门口的滤网和下面的底部滤网都要用温水冲，完全晾干。', 'Clean the lint filter and the plinth filter: rinse the filters at the door and the lower one with warm water, and let them dry fully.'],
      ['Empty container：倒掉水盒，推到底，再开一下门、关上。接了排水管的，看管子有没有折弯。', 'Empty container: empty the water container and push it all the way in, then open and shut the door once. With a drain hose, see whether it is kinked.'],
      ['Blockage detected：衣服拧成一团了。抖散，再开。', 'Blockage detected: the clothes have balled up. Shake them out and start again.'], ['Cooling down：快结束了，在放凉，不是故障。', 'Cooling down: it is nearly finished and cools the load. It is no fault.'],
      ['Service Fault 加 F 和数字：关机，再开。又出现，抄下来，找人修。', 'Service Fault with an F and a number: switch it off and on. If it comes back, write it down and have it repaired.'], ['000：它在问密码，出厂的密码是 250。', '000: it asks for a PIN, which is 250 from the factory.'], NEXT(v)]),
    any: () => list(KZ, '同一个代码，各家的意思不一样。', KE, 'The same code means different things on different makes.', [
      ['在上面选你的品牌和型号，再查这个代码。', 'Choose your brand and model above, then look the code up.'],
      ['没有你的型号，就看说明书里的代码表。', 'If yours is not there, look at the list of codes in its manual.'],
      ['说到 vent 或 filter 的，先清毛絮滤网和排气管。', 'If it mentions a vent or a filter, clean the lint screen and the duct first.'],
      ['关掉它的断路器 1 分钟，合上再试。', 'Switch off its breaker for 1 minute, switch it on and try again.'],
      ['又出现：记下代码和型号，联系厂家客服。', 'It comes back: write down the code and the model number and contact the maker.']])
  };

  // --- the vent: how it should be and how it is cleaned. The lengths are each maker's own. ---
  const WZ = '排气管怎么清、怎么接', WE = 'Cleaning and running the vent', UNPLUG = ['拔掉插头再动手。用燃气的，别自己拖动机器，请人来清。', 'Pull the plug before you start. Do not pull out a gas dryer yourself. Have someone clean its vent.'];
  const SWEEP = ['拆下机器后面那一段管子，两头的毛絮都清掉，再接紧。', 'Take off the duct behind the dryer, remove the lint at both ends and fit it tightly again.'], OUTS = ['到屋外，清掉排气口上的毛絮、鸟窝或雪。盖板要能自己开、自己关。不要加纱网，会挂住毛絮。', 'Outside, clear lint, a nest or snow from the hood. Its flap has to open and shut by itself. Do not add a screen, because it catches lint.'];
  const METAL = ['管子要用 4 英寸（10 厘米）粗的金属管。塑料和铝箔的软管容易压扁、挂毛絮，不要用。', 'Use metal duct 4 inches (10 cm) wide. Plastic and foil hoses get crushed and catch lint, so do not use them.'], TEST = v => [`都接好以后，插上，选有加热的程序空筒跑 ${v.run[0]}，到屋外看盖板有没有被吹开。`, `When it is all together, plug it in, run it empty with heat for ${v.run[1]} and see outside whether the air pushes the flap open.`], CB = ['风还是很弱，或管子在墙里', 'The air is still weak, or the duct runs inside the wall'];
  const LONG = (z, e) => [z, e], RIGID = (z, e, a) => [`${z}硬金属管最长：不拐弯 ${a[0]} 英尺，拐 1 个弯 ${a[1]} 英尺，2 个 ${a[2]} 英尺，3 个 ${a[3]} 英尺${a[4] ? `，4 个 ${a[4]} 英尺` : ''}。`, `${e}Longest rigid metal duct: ${a[0]} feet without an elbow, ${a[1]} feet with 1, ${a[2]} feet with 2, ${a[3]} feet with 3${a[4] ? ` and ${a[4]} feet with 4` : ''}.`];
  const VLEN = {
    lg40: RIGID('用 4 英寸的墙外盖板，', 'With a 4 inch wall cap. ', [65, 55, 47, 36, 28]), sa63: RIGID('', '', [80, 68, 57, 47]),
    sa86: RIGID('用 4 英寸的墙外盖板，', 'With a 4 inch wall cap. ', [80, 68, 57, 47]), sa41: RIGID('', '', [80, 68, 57, 47]), ge70: LONG('最长能接多少，看安装说明里的表。管子越短越好，不要加增压风机。', 'See the table in the installation instructions for the longest run. Keep the duct as short as you can and do not add a booster fan.'),
    lg72: LONG('用 4 英寸的墙外盖板，硬金属管最长：不拐弯 65 英尺，拐 4 个弯 28 英尺。弯头最多 4 个。软的金属管一共不超过 8 英尺。', 'Longest rigid metal duct with a 4 inch wall cap: 65 feet without an elbow and 28 feet with 4. No more than 4 elbows. Flexible metal duct may be 8 feet in all.'), lg3: RIGID('', '', [65, 55, 47, 36, 28]), lg: LONG('最长能接多少，各款不同，看你的安装说明。弯头越少越好。', 'The longest run differs by model, so see your installation guide. The fewer elbows the better.'),
    sa50: RIGID('', '', [80, 68, 57, 47]), sa45: RIGID('', '', [80, 68, 57, 47]), sa47: LONG('最长能接多少，看安装说明。每多一个 90 度的弯，就要少接 6 英尺。', 'See the installation guide for the longest run. Every 90 degree elbow takes 6 feet off it.'), sa: LONG('最长能接多少，看安装说明。每多一个 90 度的弯，就要少接 6 英尺。', 'See the installation guide for the longest run. Every 90 degree elbow takes 6 feet off it.'),
    ge58: LONG('最长能接多少，看安装说明里的表。管子越短越好。', 'See the table in the installation instructions for the longest run. Keep the duct as short as you can.'), ge42: LONG('最长能接多少，看安装说明里的表。管子越短越好。', 'See the table in the installation instructions for the longest run. Keep the duct as short as you can.'), ge65: LONG('半硬的金属管最长 8 英尺。更长的一段用硬管。不要加增压风机。', 'Semi-rigid metal duct may be 8 feet at most. Use rigid duct for anything longer. Do not add a booster fan.'), gef: LONG('半硬的金属管最长 8 英尺。更长的一段用硬管。不要加增压风机。', 'Semi-rigid metal duct may be 8 feet at most. Use rigid duct for anything longer. Do not add a booster fan.'), ge: LONG('半硬的金属管最长 8 英尺。更长的一段用硬管。不要加增压风机。', 'Semi-rigid metal duct may be 8 feet at most. Use rigid duct for anything longer. Do not add a booster fan.'),
    wh56: LONG('管子越短越好，90 度的弯头最多 4 个。', 'Keep the duct as short as you can, with no more than 4 elbows of 90 degrees.'), wh49: LONG('管子越短越好，90 度的弯头最多 4 个。', 'Keep the duct as short as you can, with no more than 4 elbows of 90 degrees.'), mt62: LONG('MED6230 用 4 英寸硬管时，没有弯头最长 64 英尺，2 个弯头 44 英尺，4 个弯头 27 英尺。从底部排风要多算 1 个弯头。', 'With rigid 4 inch duct a MED6230 may have 64 feet without elbows, 44 feet with 2 and 27 feet with 4. Venting from the bottom counts as 1 more elbow.'), mt66: LONG('管子越短越好，90 度的弯头最多 4 个。', 'Keep the duct as short as you can, with no more than 4 elbows of 90 degrees.'),
    wh: LONG('整段最好短于 35 英尺，一个弯头也要算进去。软的金属管最长 7¾ 英尺。', 'Keep the whole run under 35 feet, elbows counted in. Flexible metal duct may be 7¾ feet at most.'), mt: LONG('整段最好短于 35 英尺，弯头越少越好。机器离墙至少 4 英寸，管子才不会压扁。', 'Keep the whole run under 35 feet with as few elbows as possible. Leave at least 4 inches to the wall so that the duct is not crushed.'), am: LONG('整段最好短于 35 英尺，弯头越少越好。确切的长度看安装说明。', 'Keep the whole run under 35 feet with as few elbows as possible. The exact length is in the installation guide.'),
    el: LONG('最长 125 英尺，每拐一个弯少 10 英尺，最多 4 个 90 度的弯。', '125 feet at most, 10 feet less for every turn, and no more than 4 elbows of 90 degrees.'), fr: LONG('最多 4 个 90 度的弯。机器前后都不要被东西挡住。', 'No more than 4 elbows of 90 degrees. Keep the front and back of the dryer clear.'),
    sq: RIGID('', '', [65, 55, 47, 36, 28]), kn: LONG('硬金属管最长：不拐弯 65 英尺，拐 1 个弯 55 英尺，再多一个弯少 6 英尺，最多 4 个弯。这是 111.6914 的数字，你的款看它自己的说明书。', 'Longest rigid metal duct: 65 feet without an elbow and 55 feet with 1. Every further elbow takes 6 feet off, and 4 is the limit. These are the figures of the 111.6914, so see the manual of yours.'), any: LONG('越短越直越好。Whirlpool 建议整段短于 35 英尺，弯头也要算进去。', 'The shorter and straighter, the better. Whirlpool advises less than 35 feet for the whole run, elbows counted in.')
  };
  // This dryer can test its own vent.
  const SELF = { sa86: ['它能自己测排气管：空筒、放凉以后关上门，按 Power，再按住 Options 3 秒，选 Vent Blockage Test，按 OK。大约 2 分钟，中途别开门。No problems detected 就是通的。', 'It can test its vent: with the drum empty and cool and the door shut, tap Power, hold Options for 3 seconds, choose Vent Blockage Test and tap OK. It takes about 2 minutes, so leave the door shut. No problems detected means a clear vent.'], sa41: ['它能自己测排气管：空筒、放凉以后关上门，按 Power。DVE41A3000 按住 Temp. 和 Start/Pause 3 秒，DVE45T3200 按住 Time 和 Start/Pause 3 秒，再按 Start/Pause。大约 2 分钟，中途别开门。出现代码，就清通再测。', 'It can test its vent: with the drum empty and cool and the door shut, press Power. On the DVE41A3000 hold Temp. and Start/Pause for 3 seconds, on the DVE45T3200 hold Time and Start/Pause for 3 seconds, then press Start/Pause. It takes about 2 minutes, so leave the door shut. If a code appears, clear the vent and test again.'], ge70: ['它能自己测排气管：空筒，滤网清干净，按住 Time 和 Level 3 秒，关上门，再按 Start。01 是通的，02 要看一看，03 是堵了。屋里要低于 85°F。', 'It can test its vent: empty the drum, clean the lint screen, hold Time and Level for 3 seconds, shut the door and press Start. 01 means a clear vent, 02 means check it and 03 means it is blocked. The room has to be below 85°F.'], sa63: ['它能自己测排气管：空筒、放凉以后关上门，按 Power，再同时按住 Adjust Time 和 Dryness 3 秒，直到出现 InS，按住 Start/Pause。大约 2 分钟后，0 是通的，CLg 是堵了。', 'It can test its vent: with the drum empty and cool and the door shut, press Power and hold Adjust Time and Dryness together for 3 seconds until InS appears, then hold Start/Pause. After about 2 minutes 0 means a clear vent, and CLg means a blocked one.'], lg40: ['它能自己测排气管：空筒、放凉以后关上门。DLEX 和 DLGX 开头的按住 Signal 和 Temp.，DLE3600 和 DLG3601 按住 Energy Saver 和 Temp.，再按 Power，然后按 Start/Pause。过几分钟，Flow Sense 的灯亮了，或亮 4 格，就是堵了。', 'It can test its vent: let it cool, empty the drum and shut the door. On a DLEX or DLGX hold Signal and Temp., on the DLE3600 and DLG3601 hold Energy Saver and Temp., then press Power, and after that Start/Pause. After a few minutes a lit Flow Sense light or 4 bars mean a blocked vent.'], sa50: ['它能自己测排气管：空筒、放凉以后关上门，按 Power，再同时按住 Adjust Time 和 Dry Level 3 秒，直到出现 In 或 InS，按住 Start/Pause。大约 2 分钟后，End 或 0 是通的，CLg 或 Cg 是堵了。', 'It can test its vent: with the drum empty and cool and the door shut, press Power and hold Adjust Time and Dry Level together for 3 seconds until In or InS appears, then hold Start/Pause. After about 2 minutes End or 0 means a clear vent, and CLg or Cg means a blocked one.'], lg72: ['它能自己测排气管：空筒，关上门，同时按住 POWER、Temp. 和 Signal，直到屏幕上出现次数，再按 START/PAUSE。大约 2 分钟后，一格都不亮就是通的，亮 4 格就是堵得厉害。', 'It can test its vent: with the drum empty and the door shut, hold POWER, Temp. and Signal together until a count appears, then press START/PAUSE. After about 2 minutes no bars mean a clear vent, and 4 bars mean a badly blocked one.'] };
  const OFTEN = { lg72: ['每个月看一眼管子里有没有毛絮，每年至少清 1 次。', 'Look for lint in the duct once a month and clean it at least 1 time a year.'], wp: ['每 1 到 2 年清一次整条管子，烘得慢了就提前清。', 'Have the whole vent cleaned every 1 to 2 years, or sooner when drying slows down.'], sa: ['每年清 1 到 2 次。Samsung 建议请专业的人来做。', 'Clean it 1 to 2 times a year. Samsung advises having a professional do it.'], kn: ['每年清一次整条管子，每个月看一眼屋外的排气口。', 'Clean the whole duct once a year and look at the hood outside once a month.'], ge: ['每年清一次整条管子。', 'Clean the whole duct once a year.'], sq: ['每年用吸尘器吸一次滤网下面的风道。', 'Vacuum the passage below the lint screen once a year.'] };
  const venting = k => { const v = V[k], kin = KIN[k]; return list(WZ, '风路通了，烘得快，也安全。', WE, 'With a clear vent it dries fast and safely.', [UNPLUG, SWEEP, OUTS, METAL, VLEN[k], ...(OFTEN[k] || OFTEN[kin] || k === 'any' ? [OFTEN[k] || OFTEN[kin] || OFTEN.wp] : []),
    ['必须通到屋外，不能排在屋里、阁楼里。燃气烘干机排在屋里会一氧化碳中毒。', 'It must lead outdoors, never into the house or attic. A gas dryer vented indoors can cause carbon monoxide poisoning.'], SELF[k] || TEST(v), still(v, ...CB).map((s, i) => i ? s.replace(/: contact .*/, ': contact a vent cleaning service.') : s.replace(/：联系.*/, '：联系专门清管道的人。'))]); };

  // Without a vent: where the water goes, and what has to be cleaned instead of a duct.
  const QZ = '漏水，或水排不走', QE = 'It leaks, or the water does not drain', UNP = ['先擦干地上的水。水碰到了插座，别碰插头，先去配电箱关掉断路器。', 'Wipe up the water first. If water has reached the outlet, do not touch the plug. Switch off its breaker at the home panel first.'], QB = ['还是漏，或还是排不走', 'It still leaks or does not drain'];
  const tankwater = {
    bo: v => list(QZ, '先擦干，再看水盒、排水管和机器平不平。', QE, 'Wipe it dry first, then look at the container, the hose and whether it stands level.', [UNP, ['有水盒的：倒掉，推到底。水盒满了，它会停。', 'If it has a water container, empty it and push it all the way in. The dryer stops when it is full.'], ['接了排水管的：看管子接紧没有，有没有折弯或堵住。', 'With a drain hose, see whether it is tight, kinked or blocked.'],
      ['冷凝款：拔掉插头，看冷凝器推到底没有，它的胶圈上有没有毛絮。擦干净，装紧。', 'On a condensation dryer pull the plug and see whether the condenser is all the way in and whether there is lint on its seal. Wipe the seal and fit the condenser firmly.'], ['看机器平不平，四只脚都要着地。歪了就转底脚调平。', 'See whether it stands level with all four legs on the floor. If not, turn the legs until it does.'], still(v, ...QB)]),
    mi: v => list(QZ, '先擦干，再看水盒和排水管。', QE, 'Wipe it dry first, then look at the container and the hose.', [UNP, ['每次烘完都倒掉水盒，推到底。', 'Empty the water container after every program and push it all the way in.'], ['倒了还说 Empty container：把门开一下，再关上。', 'If it still says Empty container, open the door once and shut it.'],
      ['接了排水管的：理直折弯的地方。管子最长 4 米。', 'With a drain hose, straighten it where it is kinked. It may be 4 meters long at most.'], still(v, ...QB)])
  };
  const YZ = '没有排气管的，怎么清', YE = 'Cleaning a dryer without a vent', YB = ['清完还是烘得很慢', 'It still dries slowly after that'], EACH = ['每烘一篮，都清一次门口的毛絮滤网。', 'Remove the lint from the filter at the door after every load.'], cut = (x, i) => x[i].replace(/。?(?:插回去，|然后)再烘一篮。$|，再烘一篮。$/, '。').replace(/ (?:Plug it in again and|Then) dry another load\.$/, '').replace(/, and dry another load\.$| and dry another load\.$/, '.');
  const cleaning = {
    bo: v => list(YZ, '它没有排气管，毛絮留在滤网和冷凝器上。', YE, 'It has no vent duct, so the lint stays on the filter and the condenser.', [EACH, RINSE.bo, [cut(COND.bo, 0) + COND.bo[1], cut(COND.bo, 2) + ' ' + COND.bo[3]], bars('bo'), [cut(AIRIN.bo, 0), cut(AIRIN.bo, 2)], still(v, ...YB)]),
    mi: v => list(YZ, '它没有排气管，毛絮留在滤网和散热片上。', YE, 'It has no vent duct, so the lint stays on the filters and the fins.', [EACH, RINSE.mi, [cut(COND.mi, 0) + COND.mi[1], cut(COND.mi, 2) + ' ' + COND.mi[3]], [cut(AIRIN.mi, 0), cut(AIRIN.mi, 2)], still(v, ...YB)])
  };

  // Dryers that work in another way: nothing here fits their vents, because they have none.
  const OTHER = list('没有排气管的，或洗烘一体的', '没有选型号时，这里的步骤是给单独的、有排气管的烘干机写的。', 'A dryer without a vent, or a tower', 'With no model chosen, the steps here are for a separate dryer with a vent duct.', [
    ['看机器后面：有一根大约 4 英寸粗的管子通到屋外，才是这里说的这种。', 'Look behind it. Only a dryer with a duct about 4 inches wide that leads outside is the kind meant here.'],
    ['没有这根管子，是热泵式或冷凝式。它把水收在盒子里，或从细管排走，温度低，烘得慢一些是正常的。是 Bosch 或 Miele 的，在上面选它，有专门的步骤。别的牌子照说明书清滤网。', 'Without that duct it is a heat pump or condenser dryer. It collects water in a tank or drains it through a thin hose, runs cooler and takes longer by nature. For a Bosch or a Miele choose it above, where it has steps of its own. For others clean the filters as the manual shows.'],
    ['洗衣机和烘干机连成一座塔的，下面的断路器和排气管一样要看，但按键和代码不同，照它的说明书。', 'On a washer and dryer built as one tower the breakers and the vent matter just as much, but its buttons and codes differ. Follow its manual.'],
    ['Frigidaire 用燃气的洗烘塔在 2023 年有过一次召回，原因是着火的危险。到 CPSC 的网站，拿型号和序列号核对。', 'Frigidaire gas laundry towers were recalled in 2023 because of a fire hazard. Check the model and serial number on the CPSC site.'],
    ['找到型号，写在门框里面，联系厂家时告诉他们。', 'Find the model number inside the door opening and give it to the maker when you contact them.']], { info: [] });

  const each = set => Object.fromEntries(Object.keys(KIN).filter(k => set[KIN[k]]).map(k => [k, set[KIN[k]](V[k], k)]));
  const JOBS = { drstart: each(start), drshort: each(short), drnoise: each(noise), drsmell: each(smell), drcode: each(codes), drwater: each(tankwater), drcare: each(cleaning), drvent: Object.fromEntries(Object.keys(KIN).filter(k => !V[k].dry).map(k => [k, venting(k)])), drother: { any: OTHER } };
  // The pages behind each list, nearest to the model first. A list for any dryer names the makers that say the same.
  const man = { sa86: ['drs86'], sa41: ['drs41', 'drs32'], ge70: ['drg70', 'drg60'], lg40: ['drl40'], sa63: ['drs63', 'drs61'], lg72: ['drl72'], lg3: ['drlman'], sa50: ['drs50'], sa45: ['drs45'], sa47: ['drs47'], ge58: ['drg58', 'drg72'], ge42: ['drg42', 'drg33'], ge65: ['drg65'], gef: ['drgfront'] }, more = (...s) => k => [...(man[k] || []), ...s], FROM = {
    drstart: { wh56: ['drw56x', 'drw66', 'drwstart'], mt62: ['drm62', 'drm62i', 'drmstart'], wh49: ['drw49', 'drwstart'], mt66: ['drm66x', 'drm66', 'drmstart'], wh: ['drwstart', 'drwcodes'], mt: ['drmstart', 'drmcodes'], am: ['drastart', 'dracodes'], lg: more('drlpower', 'drlcodes'), sa: more('drspower', 'drsspin', 'drscodes'), ge: more('drgstart', 'drglock'), el: ['drestart', 'drestop', 'dreman'], fr: ['drfstart', 'drfman'], sq: ['drqman'], kn: ['drkman', 'drkman69'], bo: ['drbwtg', 'drbwqb'], mi: ['drimtwi', 'drimt1'], any: ['drwstart', 'drestart', 'drestop', 'drlpower'] },
    drshort: { wh56: ['drw56x', 'drwslow'], mt62: ['drm62', 'drmslow'], wh49: ['drw49', 'drwslow'], mt66: ['drm66x', 'drmslow'], wh: ['drwslow', 'drwnoise', 'drwcodes'], mt: ['drmslow', 'drmcodes'], am: ['draslow', 'dranoise', 'dracodes'], lg: more('drlpower', 'drlcodes'), sa: more('drsdry', 'drspower'), ge: more('drgslow'), el: ['dreslow', 'drestop', 'dreman'], fr: ['drfslow', 'drfman'], sq: ['drqman'], kn: ['drkman', 'drkman69'], bo: ['drbwtg', 'drbwqb'], mi: ['drimtwi', 'drimt1'], any: ['drgslow', 'drsdry', 'draslow'] },
    drnoise: { wh56: ['drw56x', 'drwnoise'], mt62: ['drm62i', 'drmnoise'], wh49: ['drw49', 'drwnoise'], mt66: ['drm66x', 'drmnoise'], wh: ['drwnoise'], mt: ['drmnoise'], am: ['dranoise'], lg: more('drlnoise', 'drlthump', 'drlburn'), sa: more('drsnoise'), ge: more('drgnoise'), el: ['drenoise'], fr: ['drfnoise', 'drfman'], sq: ['drqman'], kn: ['drkman', 'drkman69'], bo: ['drbwqb', 'drbwtg'], mi: ['drimtwi', 'drimt1'], any: ['drwnoise', 'drsnoise', 'drlthump'] },
    drsmell: { wh56: ['drwsmell', 'drwheat'], mt62: ['drm62i', 'drmsmell'], wh49: ['drw49', 'drwsmell', 'drwheat'], mt66: ['drm66x', 'drmsmell'], wh: ['drwsmell', 'drwheat'], mt: ['drmsmell'], am: ['drasmell'], lg: more('drlgas', 'drlburn', 'drlflow'), sa: ['drssmell'], ge: ['drgsmell'], el: ['drfman'], fr: ['drfman'], sq: ['drqman'], kn: ['drkman'], bo: ['drbwqb'], mi: ['drimtwi'], any: ['drssmell', 'drmsmell', 'drwsmell'] },
    drcode: { wh56: ['drw56x', 'drwcodes'], mt62: ['drm62', 'drm62i', 'drmcodes'], wh49: ['drw49'], mt66: ['drm66x', 'drmcodes'], wh: ['drwcodes', 'drwvent'], mt: ['drmcodes', 'drmvent'], am: ['dracodes'], lg: more('drlcodes'), sa: more('drscodes'), ge: more('drgstart', 'drglock', 'drgfront'), el: ['drecodes'], fr: ['drfman'], sq: ['drqman'], kn: ['drkman69'], bo: ['drbcodes', 'drbwqb', 'drbwtg'], mi: ['drimtwi', 'drimt1'], any: ['drwcodes', 'drlcodes', 'drscodes'] },
    drvent: { wh56: ['drw56x', 'drw66', 'drwvent'], mt62: ['drm62i', 'drm62', 'drmvent'], wh49: ['drw49', 'drwslow', 'drwvent'], mt66: ['drm66', 'drm66x', 'drmvent'], wh: ['drwguide', 'drwslow', 'drwvent'], mt: ['drmvent', 'drmslow'], am: ['draslow'], lg40: ['drl40', 'drlflow'], lg72: ['drl72', 'drlflow'], lg3: ['drlman', 'drlflow'], lg: ['drlflow', 'drlcodes'], sa: more('drsdry', 'drsclean', 'drstest'), ge: more('drgduct', 'drgvent', 'drgslow'), el: ['dreman', 'dreslow'], fr: ['drfman', 'drfslow'], sq: ['drqinst', 'drqman'], kn: ['drkman69', 'drkman'], any: ['drgvent', 'drgduct', 'drwslow'] },
    drwater: { bo: ['drbwtg', 'drbwqb', 'drbcodes'], mi: ['drimtwi', 'drimt1'] }, drcare: { bo: ['drbwtg', 'drbwqb'], mi: ['drimtwi', 'drimt1'] },
    drother: { any: ['dreslow', 'drlcodes', 'drcpsc'] }
  };
  const KEYS = {
    drheat: '不热|不加热|没有热|没热|不发热|转+凉|转+不热|吹冷风|吹凉风|冷风|凉风|只吹风|筒+凉|not heating|no heat|not heat|won\'t heat|doesn\'t heat|does not heat|not hot|not getting hot|not warm|cold air|cool air|blows cold|blowing cold|heat+not work|spins+no heat|heating element|runs+cold|tumbles+cold|stays cold|not get hot|not get warm',
    drslow: '烘不干|没烘干|潮的|潮湿|还是湿|衣服+湿|很久|太久|好久|几个小时|两遍|两次|三遍|烘+慢|takes too long|taking too long|takes forever|forever+dry|long time|too long|hours+dry|two cycles|twice|still damp|still wet|damp|not drying|won\'t dry|doesn\'t dry|does not dry|slow+dry|drying+slow|weak airflow|no airflow',
    drstart: '不启动|开不了|启动不了|打不开机|没反应|不工作|不转|按键+没|不通电|没电|童锁|锁住|不亮|won\'t start|will not start|not start|doesn\'t start|won\'t turn on|not turning on|no power|dead|child lock|control lock|controls locked|buttons+not|won\'t run|won\'t spin|not spinning|doesn\'t spin|drum+not turn|not tumbling|won\'t tumble',
    drshort: '停+早|早+停|提前+停|没干+停|就停了|自己停|中途停|烘到一半|时间+跳|几分钟+停|感应+不准|感应条|stops too early|stops early|stops+before|shuts off|shuts+off|turns off+mid|stops mid|stops after|ends early|ends too soon|cuts off|sensor+dry|time+jumps|time+drops|auto dry',
    drnoise: '响|噪音|异响|咚咚|吱吱|尖叫|咔哒|咔啦|嗡嗡|声音|磨+声|noise|noisy|loud|squeak|squeal|thump|bang|rattle|rattling|grind|scrape|scraping|click|humming|knocking',
    drsmell: '味道|有味|焦味|糊味|臭|霉味|油味|异味|smell|odor|stink|musty|smells+clothes|smells+new',
    drcode: '错误代码|故障码|代码|报错|灯+闪|error code|fault code|error|code|lights+flash|lights+blink|blinking|flashing',
    drvent: '排气管|排风管|通风管|清+管|管+多长|管+堵|外墙|排气口|怎么接|怎么清|毛絮+清|vent|duct|clean+vent|vent+length|how long+vent|lint buildup|clean+lint|exhaust hose|vent hood|outside flap|foil+hose',
    drwater: '漏水|漏|排水|水盒|倒水|水排不|地上+水|leak|leaking|leaks|puddle|water on the floor|not draining|won\'t drain|drain hose|container full|empty container|water container|water tank',
    drcare: '怎么清|清洗|清洁|保养|冷凝器|散热片|底部滤网|clean the filter|clean+filter|clean+condenser|how+clean|condenser|heat exchanger|plinth filter|maintenance|care program',
    drother: '热泵|冷凝|无排气|没有排气管|没有管子|洗烘塔|洗烘一体|一体机|召回|heat pump|ventless|condenser|no vent|without a vent|laundry center|tower|combo|recall'
  };
  const PART1 = { drheat: ['drypower', 'drypanel', 'gascock', 'lintscreen', 'venthood'], drslow: ['lintscreen', 'ventduct', 'venthood', 'drydrum', 'drybars', 'dryfeet', 'drycond', 'dryhose'], drstart: ['drypanel', 'drydoor', 'drypower'], drshort: ['drybars', 'drydrum', 'drypanel', 'dryfeet'], drnoise: ['drydrum', 'dryfeet'], drsmell: ['drydrum', 'lintscreen', 'ventduct'], drcode: ['drypanel'], drvent: ['ventduct', 'venthood', 'lintscreen'], drwater: ['dryhose', 'drycond', 'dryfeet'], drcare: ['lintscreen', 'drycond', 'drybars'], drother: ['ventduct', 'drypower', 'drydoor'] };

  const NOVENT = ['ventduct', 'venthood', 'gascock'], VENTONLY = ['drycond', 'dryhose'];
  const MODEL = (id, fam, brand, name, specs, site, zh, en) => ({ id, fam, brand, name, code: '', lacks: V[fam].dry ? NOVENT : VENTONLY, specs, site, about: [zh, en] });
  const ALLOF = (b, z, zn, en) => [`${b} 有排气管的单独烘干机，型号多以 ${zn} 开头。步骤照${z}给所有烘干机写的页面，按键可能不同`, `Separate ${b} dryers with a vent, with numbers such as ${en}. The steps follow the pages ${b} wrote for all of them, so the buttons on yours may differ`];
  const M = [MODEL('lg3400dr', 'lg3', 'LG', 'DLE3400 / DLG3401 dryer', ['drlman'], /^LG(?: Canada)?: /, 'LG DLE3400（用电）和 DLG3401（用燃气）。步骤照它的说明书和 LG 的页面写', 'The LG DLE3400 (electric) and DLG3401 (gas). The steps follow its manual and the pages of LG'),
    MODEL('lg4000dr', 'lg40', 'LG', 'DLEX4000 / DLE3600 dryer', ['drl40'], /^LG(?: Canada)?: /, 'LG DLE3600、DLEX4000、DLEX4200、DLEX4500（用电），和 DLG3601、DLGX4001、DLGX4201、DLGX4501（用燃气）。步骤照它们共用的说明书和 LG 的页面写', 'The LG DLE3600, DLEX4000, DLEX4200 and DLEX4500 (electric) and DLG3601, DLGX4001, DLGX4201 and DLGX4501 (gas). The steps follow the manual they share and the pages of LG'),
    MODEL('lg7200dr', 'lg72', 'LG', 'DLE7200 / DLG7201 dryer', ['drl72'], /^LG(?: Canada)?: /, 'LG DLE7200（用电）和 DLG7201（用燃气）。步骤照它们共用的说明书和 LG 的页面写', 'The LG DLE7200 (electric) and DLG7201 (gas). The steps follow the manual they share and the pages of LG'),
    MODEL('lgdr', 'lg', 'LG', 'dryer', ['drlcodes', 'drlflow'], /^LG(?: Canada)?: /, ...ALLOF('LG', ' LG ', 'DLE、DLG、DLEX', 'DLE, DLG or DLEX')),
    MODEL('sam63dr', 'sa63', 'Samsung', 'DVE45B6300 / DVE45R6100 / DVE50BG8300 dryer', ['drs63', 'drs61'], /^Samsung: /, 'Samsung DVE45B6300、DVE50BG8300、DVE45R6100、DVE45R6300（用电），和 DVG 开头的同款（用燃气）。步骤照它们的两份说明书和 Samsung 的页面写', 'The Samsung DVE45B6300, DVE50BG8300, DVE45R6100 and DVE45R6300 (electric) and the same with DVG (gas). The steps follow their two manuals and the pages of Samsung'),
    MODEL('sam86dr', 'sa86', 'Samsung', 'DVE50A8600 / DVE50A8800 dryer', ['drs86'], /^Samsung: /, 'Samsung DVE50A8600、DVE50A8800（用电）和 DVG50A8600、DVG50A8800（用燃气）。步骤照它们共用的说明书和 Samsung 的页面写', 'The Samsung DVE50A8600 and DVE50A8800 (electric) and DVG50A8600 and DVG50A8800 (gas). The steps follow the manual they share and the pages of Samsung'),
    MODEL('sam41dr', 'sa41', 'Samsung', 'DVE41A3000 / DVE45T3200 dryer', ['drs41', 'drs32'], /^Samsung: /, 'Samsung DVE41A3000、DVE45T3200（用电）和 DVG41A3000、DVG45T3200（用燃气）。步骤照它们的两份说明书和 Samsung 的页面写', 'The Samsung DVE41A3000 and DVE45T3200 (electric) and DVG41A3000 and DVG45T3200 (gas). The steps follow their two manuals and the pages of Samsung'),
    MODEL('sam50dr', 'sa50', 'Samsung', 'DVE50R5400 / DVE50R5200 dryer', ['drs50'], /^Samsung: /, 'Samsung DVE50R5400、DVE50R5200（用电）和 DVG50R5400、DVG50R5200（用燃气）。步骤照它们共用的说明书和 Samsung 的页面写', 'The Samsung DVE50R5400 and DVE50R5200 (electric) and DVG50R5400 and DVG50R5200 (gas). The steps follow the manual they share and the pages of Samsung'),
    MODEL('sam45dr', 'sa45', 'Samsung', 'DVE45T6000 / DVG45T6000 dryer', ['drs45'], /^Samsung: /, 'Samsung DVE45T6000、DVE45T6005（用电）和 DVG45T6000、DVG45T6005（用燃气）。步骤照它的说明书和 Samsung 的页面写', 'The Samsung DVE45T6000 and DVE45T6005 (electric) and DVG45T6000 and DVG45T6005 (gas). The steps follow its manual and the pages of Samsung'),
    MODEL('sam47dr', 'sa47', 'Samsung', 'DVE47CG3500 / DVG47CG3500 dryer', ['drs47'], /^Samsung: /, 'Samsung DVE47CG3500（用电）和 DVG47CG3500（用燃气）。步骤照它的说明书和 Samsung 的页面写', 'The Samsung DVE47CG3500 (electric) and DVG47CG3500 (gas). The steps follow its manual and the pages of Samsung'),
    MODEL('samdr', 'sa', 'Samsung', 'dryer', ['drsdry', 'drscodes'], /^Samsung: /, ...ALLOF('Samsung', ' Samsung ', 'DVE、DVG', 'DVE or DVG')),
    MODEL('ge70dr', 'ge70', 'GE', 'Profile PTD60 / PTD70 dryer', ['drg70', 'drg60'], /^GE Appliances: /, 'GE Profile 的 PTD60 和 PTD70，例如 PTD60EBSRWS 和 PTD70EBPTDG。说明书上没印型号，是照商店给这两款放的那一份写的', 'The GE Profile PTD60 and PTD70, such as the PTD60EBSRWS and PTD70EBPTDG. The manual prints no model number. It is the one that shops give for these two'),
    MODEL('ge58dr', 'ge58', 'GE', 'GTD58 / GTD72 dryer', ['drg58', 'drg72'], /^GE Appliances: /, 'GE 的 GTD58 和 GTD72，例如 GTD58EBSVWS 和 GTD72EBSNWS。步骤照 GE 给它们的说明书和 GE Appliances 的页面写', 'The GE GTD58 and GTD72, such as the GTD58EBSVWS and GTD72EBSNWS. The steps follow the manuals GE gives for them and the pages of GE Appliances'),
    MODEL('ge42dr', 'ge42', 'GE', 'GTD42 / GTD33 / GTX33 dryer', ['drg42', 'drg33'], /^GE Appliances: /, 'GE 用旋钮的 GTD42、GTD33 和 GTX33，例如 GTD42EASJWW、GTD33EASKWW（用电）和 GTD42GASJWW（用燃气）。步骤照 GE 给它们的说明书和 GE Appliances 的页面写', 'The GE GTD42, GTD33 and GTX33 with a knob, such as the GTD42EASJWW and GTD33EASKWW (electric) and the GTD42GASJWW (gas). The steps follow the manuals GE gives for them and the pages of GE Appliances'),
    MODEL('ge65dr', 'ge65', 'GE', 'GTD65 dryer', ['drg65'], /^GE Appliances: /, 'GE GTD65 系列，例如 GTD65EB（用电）、GTD65GB（用燃气）。步骤照它的说明书和 GE Appliances 的页面写', 'The GE GTD65 series, such as GTD65EB (electric) and GTD65GB (gas). The steps follow its manual and the pages of GE Appliances'),
    MODEL('gefdr', 'gef', 'GE', 'front load dryer (GFD55, GFD65, PFD87)', ['drgfront'], /^GE Appliances: /, 'GE 和 GE Profile 配滚筒洗衣机的烘干机，例如 GFD55、GFD65、GFV55、PFD87、PFD95。步骤照它们共用的说明书和 GE Appliances 的页面写', 'GE and GE Profile dryers that match a front load washer, such as GFD55, GFD65, GFV55, PFD87 and PFD95. The steps follow the manual they share and the pages of GE Appliances'),
    MODEL('gedr', 'ge', 'GE', 'dryer', ['drgslow', 'drgelec'], /^GE Appliances: /, ...ALLOF('GE', ' GE Appliances ', 'GTD、PTD、GTX', 'GTD, PTD or GTX')),
    MODEL('wh56dr', 'wh56', 'Whirlpool', 'WED5620HW / WED6620HW / WED8620HW dryer', ['drw56x', 'drw66'], /^Whirlpool: /, 'Whirlpool 配滚筒洗衣机的 WED5620H、WED6620H、WED8620H（用电），和 WGD 开头的同款（用燃气）。故障和代码照 WED5620HW 出口版的说明书写，按键照这几款自己的说明书核对过，读得到的只有前几页', 'The Whirlpool WED5620H, WED6620H and WED8620H (electric) and the same with WGD (gas) that match a front load washer. Faults and codes follow the manual of the export version of the WED5620HW. The buttons were compared with the manual of these models, of which only the first pages could be read'),
    MODEL('wh49dr', 'wh49', 'Whirlpool', 'WED4950 / WED4850HW dryer', ['drw49'], /^Whirlpool: /, 'Whirlpool 用旋钮的 WED4950HW、WED4850HW、WED4985EW、WED4616FW（用电），和 WGD 开头的同款（用燃气）。步骤照它们共用的说明书和 Whirlpool 的页面写', 'The Whirlpool WED4950HW, WED4850HW, WED4985EW and WED4616FW with knobs (electric), and the same with WGD (gas). The steps follow the manual they share and the pages of Whirlpool'),
    MODEL('mt62dr', 'mt62', 'Maytag', 'MED6230 / MED7230 / MED8230 dryer', ['drm62', 'drm62i'], /^Maytag: /, 'Maytag 的 MED6230、MED7230、MED8230（用电），和 MGD 开头的同款（用燃气）。步骤照它们共用的快速指南、MED6230HW 的安装说明和 Maytag 的页面写。完整的故障表没找到', 'The Maytag MED6230, MED7230 and MED8230 (electric), and the same with MGD (gas). The steps follow the quick guide they share, the installation guide of the MED6230HW and the pages of Maytag. The full fault table was not found'),
    MODEL('mt66dr', 'mt66', 'Maytag', 'MED6630HW / MED5630HW dryer', ['drm66x', 'drm66'], /^Maytag: /, 'Maytag 配滚筒洗衣机的 MED6630H 和 MED5630H（用电），MGD6630H 和 MGD5630H（用燃气）。步骤照它们的说明书写。故障和代码那几页，用的是同一款出口版的说明书', 'The Maytag MED6630H and MED5630H (electric) and MGD6630H and MGD5630H (gas) that match a front load washer. The steps follow their manual. For faults and codes they follow the manual of the export version'),
    MODEL('whdr', 'wh', 'Whirlpool', 'dryer', ['drwheat', 'drwslow'], /^Whirlpool: /, ...ALLOF('Whirlpool', ' Whirlpool ', 'WED、WGD', 'WED or WGD')), MODEL('mtdr', 'mt', 'Maytag', 'dryer', ['drmheat', 'drmslow'], /^Maytag: /, ...ALLOF('Maytag', ' Maytag ', 'MED、MGD', 'MED or MGD')),
    MODEL('amdr', 'am', 'Amana', 'dryer', ['draheat', 'draslow'], /^Amana: /, ...ALLOF('Amana', ' Amana ', 'NED、NGD', 'NED or NGD')),
    MODEL('eldr', 'el', 'Electrolux', 'dryer', ['dreheat', 'dreslow'], /^Electrolux: /, ...ALLOF('Electrolux', ' Electrolux ', 'ELFE、ELFG', 'ELFE or ELFG')), MODEL('frdr', 'fr', 'Frigidaire', 'dryer', ['drfheat', 'drfslow'], /^Frigidaire: /, ...ALLOF('Frigidaire', ' Frigidaire ', 'FFRE、FFRG', 'FFRE or FFRG')),
    MODEL('sqdr', 'sq', 'Speed Queen', 'DR3, DR5 or DR7 dryer', ['drqman', 'drqinst'], /^Speed Queen: /, 'Speed Queen 家用的 DR3、DR5、DR7。步骤照厂家的使用说明和安装说明写', 'The Speed Queen DR3, DR5 and DR7 for the home. The steps follow the maker\'s user and installation guides'),
    MODEL('kndr', 'kn', 'Kenmore', 'dryer', ['drkman', 'drkman69'], /^Kenmore: /, 'Kenmore 有排气管的单独烘干机，用电或用燃气。步骤照 60222、70222、72332 这一批和 111.6914、111.7914 的说明书写。Kenmore 由不同的厂家代工，别的款按键和代码可能不同', 'Separate Kenmore dryers with a vent, electric or gas. The steps follow the manuals of the 60222, 70222 and 72332 and of the 111.6914 and 111.7914. Different companies made them for Kenmore, so buttons and codes on others may differ'),
    MODEL('bodr', 'bo', 'Bosch', 'ventless dryer', ['drbwtg', 'drbwqb', 'drbcodes', 'drbdry'], /^Bosch: /, 'Bosch 没有排气管的烘干机：冷凝款，例如 WTG86403UC，和热泵款，例如 WQB245AXUC。步骤照这两款的说明书和 Bosch 的页面写', 'Bosch dryers without a vent: condensation dryers such as the WTG86403UC and heat pump dryers such as the WQB245AXUC. The steps follow the manuals of these two and the pages of Bosch'),
    MODEL('midr', 'mi', 'Miele', 'heat pump dryer', ['drimtwi', 'drimt1'], /^Miele: /, 'Miele 没有排气管的热泵烘干机，型号以 WP 结尾，例如 TWI180 WP、TXD160 WP。步骤照 T1 系列的两份说明书写', 'Miele heat pump dryers without a vent, with numbers that end in WP, such as TWI180 WP or TXD160 WP. The steps follow two manuals of the T1 series')];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'dryer', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same checks, in words that fit every maker.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: VENTONLY }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'dryer', PART1, ANSWERS, JOBS, KEYS });
  for (const m of [...M, ...ANY]) for (const e of m.kb) if (FROM[e.id]) { const f = FROM[e.id], s = f[m.fam] || f[KIN[m.fam]]; e.src = typeof s === 'function' ? s(m.fam) : s; }
  // A code opens the check it belongs to, for the maker whose code it is. The rest of them open the list of codes, which says what to do about each.
  // "bE", "HE", "dO" and "AC" are ordinary words or letters, so they need the word "code" or "error" beside them.
  const W = { drheat: 'l2', drslow: 'af|f4e3|f4 e3|check vent', drstart: 'loc', drcode: 'pf|f1e1|f1 e1|f# e#' }, near = s => s.split('|').flatMap(x => ['error+' + x, 'code+' + x, 'shows ' + x, '显示 ' + x, '代码 ' + x]).join('|');
  const LGC = { drheat: 'np|n p|ps|9a5|gas error|gas code', drslow: 'd75|d80|d90|d95|flow sense|check filter', drstart: 'cl|de|insert filter|f0', drshort: 'hs', drcode: 'te1|te2|te3|te4|e13|e05|nf|pf|' + near('ne|add') }, SAC = { drheat: '9c1|9e|2e|9e1|hc2', drslow: 'clg|cg|c80|c90|c8|c9', drstart: 'dc|df|bc2|6e|6c2|child lock|' + near('de|do|be|cl'), drcode: 'ts|t5|tc|to|te|te3|tc5|hc|hc4|et|ae4|ae5|fc|3c|od|dn|ct|c1|cl1|' + near('he|ac|ae|fe') };
  const CODES = { sa86: SAC, sa41: SAC, ge70: { drslow: 'vent blocked', drcode: 'fabric refresh door open' }, wh56: W, mt62: W, mt66: W, wh: W, mt: W, am: W, lg40: { ...LGC, drcode: LGC.drcode + '|te5|te6|te7' }, sa63: SAC, lg72: { ...LGC, drcode: LGC.drcode + '|te5|te6|te7' }, lg3: LGC, lg: LGC, sa50: SAC, sa45: SAC, sa47: SAC, sa: SAC, el: { drheat: 'h4|b4|h2|b2', drslow: 'ef1', drstart: 'e42', drshort: 'e4' }, fr: { drcode: 'pcb failed|sensor failed|humidity sensor|temperature sensor' }, sq: { drstart: 'ro|' + near('er') }, kn: { drheat: 'e6', drslow: 'e3', drshort: 'e1', drstart: 'cl|' + near('le'), drcode: 'e8|e2|' + near('hv') }, bo: { drslow: 'e01|e02|e12', drwater: 'e03', drshort: 'e56', drcode: 'e04|e16|e63|e06|e08|e09|e24|e25|e28|e36|e90|cre|' + near('care|hot|dr') }, mi: { drslow: 'clean the lint filter', drwater: 'empty container', drcode: 'service fault|blockage detected|000|' + near('cooling down') }, ge58: { drslow: 'check vent' }, ge65: { drslow: 'check vent' }, gef: { drslow: 'check vent' }, ge: { drslow: 'check vent' }, any: { drslow: 'check vent|af|d80|d90' } };
  for (const m of [...M, ...ANY]) for (const e of m.kb) { const c = (CODES[m.fam] || {})[e.id]; if (c) { e.kw += '|' + (e.id === 'drcode' ? c : c.split('|').flatMap(x => /\+|^(?:shows|显示|代码) /.test(x) ? [x] : [x, x + ' error', 'error ' + x, x + ' code', 'code ' + x, x + ' error code', 'error code ' + x, 'shows ' + x, 'dryer shows ' + x, '代码 ' + x, '错误 ' + x, '显示 ' + x, '报错 ' + x]).join('|')); e.keys = e.kw.split('|'); } }
  // The guide of a sister brand stands behind this one, so it is not marked as Electrolux's own.
  for (const m of M) for (const e of m.kb) if (m.fam === 'el' && e.id === 'drsmell') e.own = 0;
  for (const e of ANY[0].kb) { e.own = 0; e.zh[2] = e.zh[2].map(x => x.replace('联系 厂家', '联系厂家')); }
  A.KB.push(...ANY[0].kb);

  const partsOf = m => { const lacks = (m || ANY[0]).lacks; return LIST.filter(p => !lacks.includes(p)); }, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  Object.assign(A, { DRY: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: m => SYSTEMS.map(s => ({ ...s, parts: s.parts.filter(p => partsOf(m).includes(p)) })),
    misfit: q => /洗碗机|\bdish ?washers?\b/i.test(q) ? ['这像是洗碗机的问题', 'This sounds like a dishwasher', '这里只查烘干机。请到“洗碗机”里查。', 'Only dryers are covered here. Look under Dishwashers.', [], true] : /洗衣机|\bwashing machines?\b|\b(?:my|the) washer\b/i.test(q) && !/烘干机|干衣机|\bdryers?\b/i.test(q) ? ['这像是洗衣机的问题', 'This sounds like a washing machine', '这里只查烘干机。请到“洗衣机”里查。', 'Only dryers are covered here. Look under Washing machines.', [], true] : null });

  // A code on the display: what it means on this make, said above the answer it opens. The words are those of its list of codes.
  const WTO = { drheat: 'l2', drslow: 'af f4e3', drstart: 'loc' }, LTO = { drheat: 'np ps gas 9a5', drslow: 'd75 d80 d90 d95', drstart: 'cl de f0 insertfilter', drshort: 'hs' }, STO = { drheat: '9c1 9e 2e 9e1 hc2', drslow: 'clg cg c80 c90', drstart: 'dc de df do be bc2 6e' };
  ALL.codesOf(A, { list: 'drcode', models: M, beside: 1, route: { wh: WTO, mt: WTO, am: WTO, lg40: LTO, sa63: STO, sa86: STO, sa41: STO, lg72: LTO, lg3: LTO, lg: LTO, sa50: STO, sa45: STO, sa47: STO, sa: STO, el: { drheat: 'h4 b4 h2 b2', drslow: 'ef1', drstart: 'e42', drshort: 'e4' }, sq: { drstart: 'er ro' }, kn: { drheat: 'e6', drslow: 'e3', drshort: 'e1', drstart: 'cl le' }, bo: { drslow: 'e01 e02 e12', drwater: 'e03', drshort: 'e56' } } });

  // The names. Other dryers are said to be missing, so nobody gets steps that do not fit.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ', D = '(?:dryer|烘干机|干衣机)', MID = '(?: (?!dish|wash|hair)[a-z0-9]+){0,2} ', maker = (en, zh) => `(?:${en})${MID}${D}|(?:${zh})(?:的)? ?${D}`;
    // Numbers with a manual of their own come before the letters that fit every dryer of the maker.
    const NAMED = { sam86dr: '(?:samsung )?dv[eg] ?50a8[68]\\d\\d[a-z0-9]{0,4}', sam41dr: '(?:samsung )?dv[eg] ?(?:41a30|45t32)\\d\\d[a-z0-9]{0,4}', ge70dr: '(?:ge (?:profile )?)?ptd ?[67]0[a-z0-9]{0,8}', lg3400dr: '(?:lg )?dl[eg] ?340[01][a-z0-9]{0,4}', sam50dr: '(?:samsung )?dv[eg] ?50r5[24]\\d{2}[a-z0-9]{0,4}', lg4000dr: '(?:lg )?dl(?:e ?3600|g ?3601|ex ?4[025]00|gx ?4[025]01)[a-z0-9]{0,4}', sam63dr: '(?:samsung )?dv[eg] ?(?:45b63|45r6[13]|50bg83)\\d\\d[a-z0-9]{0,4}', sam45dr: '(?:samsung )?dv[eg] ?45t6\\d00[a-z0-9]{0,4}|(?:samsung )?dv[eg] ?45t600[05][a-z0-9]{0,4}', sam47dr: '(?:samsung )?dv[eg] ?47cg35\\d\\d[a-z0-9]{0,4}', ge58dr: '(?:ge )?gtd ?(?:58|72)[a-z0-9]{0,8}', ge42dr: '(?:ge )?gt(?:d ?(?:42|33)|x ?33)[a-z0-9]{0,8}', ge65dr: '(?:ge )?gtd ?65[a-z0-9]{0,8}', gefdr: `(?:ge (?:profile )?)?(?:gf[dv] ?(?:55|65|85)|pfd ?(?:87|95))[a-z0-9]{0,8}|ge(?: profile)? front ?load(?:ing)? ${D}`,
      lg7200dr: '(?:lg )?dl[eg] ?720[01][a-z0-9]{0,4}', lgdr: `(?:lg )?dl[eg]x? ?\\d{4}[a-z0-9]{0,4}|${maker('lg', 'lg')}`, samdr: `(?:samsung )?dv[eg]? ?\\d{2}[a-z]{1,2}\\d{4}[a-z0-9]{0,4}|${maker('samsung', '三星')}`, gedr: `(?:ge (?:profile )?)?(?:gt[dx]|ptd) ?\\d{2}[a-z0-9]{2,8}|${maker('ge(?: appliances)?', '通用电气')}`,
      wh56dr: '(?:whirlpool )?y?w[eg]d ?(?:5620|6620|8620)[a-z0-9]{0,4}', wh49dr: '(?:whirlpool )?w[eg]d ?(?:(?:4950|4985|4616)[a-z0-9]{0,4}|4850h[a-z0-9]{0,4})', mt62dr: '(?:maytag )?y?m[eg]d ?(?:6230|7230|8230)[a-z0-9]{0,4}', mt66dr: '(?:maytag )?y?m[eg]d ?(?:6630|5630)(?:h[a-z0-9]{0,4})?',
      whdr: `(?:whirlpool )?w[eg]d ?\\d{4}[a-z0-9]{0,4}|${maker('whirlpool', '惠而浦')}`, mtdr: `(?:maytag )?m[eg]d ?[a-z]?\\d{3,4}[a-z0-9]{0,4}|${maker('maytag', '美泰克|美泰')}`, amdr: `(?:amana )?n[eg]d ?\\d{4}[a-z0-9]{0,4}|${maker('amana', '阿曼纳')}`, eldr: `(?:electrolux )?elf[eg] ?\\d{3,4}[a-z0-9]{0,4}|${maker('electrolux', '伊莱克斯')}`,
      frdr: `(?:frigidaire )?ff[rq][eg] ?\\d{4}[a-z0-9]{0,4}|${maker('frigidaire', '富及第')}`, sqdr: `(?:speed ?queen )?dr ?[357](?:00\\d[a-z]{0,2})?(?: (?:or )?dr ?[357])*(?:[, ]+(?:or )?dr ?[357])*(?: ${D})?|${maker('speed ?queen', '速比坤')}`,
      kndr: `kenmore(?: elite)? (?:110|111|796) ?[6-9]\\d{3,4}(?: ?\\d{3})?|${maker('kenmore', 'kenmore')}`, bodr: `(?:bosch )?w(?:t[gvbz]|qb) ?\\d{2,3}[a-z0-9]{2,7}|${maker('bosch', '博世')}`, midr: `(?:miele )?t[a-z]{2} ?\\d{3} ?wp|${maker('miele', '美诺')}` };
    for (const id in NAMED) N.NAMES.push(['dryer', [id], name(NAMED[id])]);
    const NONE = [...['Haier', 'Midea', 'Hisense', 'Hotpoint', 'Roper', 'Fisher Paykel', 'Insignia', 'Magic Chef', 'Black Decker', 'Asko', 'Beko'].map(b => [`${b.toLowerCase()}(?: (?!dish|wash|hair)\\w+){0,3} ${D}`, b]), ['(?:西门子|美的|海尔|小天鹅|松下|小米|海信)(?:的)? ?(?:烘干机|干衣机)', '烘干机']].map(([re, full]) => [name(re), full]);
    const covered = q => N.find(q).some(x => x.cat === 'dryer'), missing = N.missing; N.missing = q => missing(q) || (covered(q) ? null : (NONE.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null);
  }
  if (node) { module.exports = A; require('./dryer-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
