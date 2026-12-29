// One question for when a search is not sure: what kind of trouble is it? The kinds are what people notice first, not which part is to
// blame, and an answer may stand under more than one. After a kind is picked, only its answers are left, the closest first.
(function (root) {
  const KINDS = {
    car: [
      ['start', '打不着火、没电或停在半路', 'Will not start, or stopped', 'nostart jump drain stall nofuel key keyturn towcar remotestart wrongfuel sat shift lockedin battclean startstop charging range hvinfo batage evlimit evrain snowstuck blownworth longpark lostkey watergas iceglass battswap startsort'],
      ['light', '仪表亮了灯或跳出提示', 'Dash light or message', 'battlight mil oillight tpms brakelight srs overheat coolantlow slip service assist alllights steering codes startstop belt gascap parkbrake gauges screen lightgone drovebrake autohold gpsmap'],
      ['drive', '开起来不对劲', 'It drives differently', 'vibration pull floaty weak gearbox steering bump flat thirsty brakelight brakenoise slip stall tread cruise parkbrake brakerust shift turnnoise winter octane snowstuck watergas canttow modes downhill rain drovebrake donut wrongcool acshake autohold highidle breakin evbreakin'],
      ['noise', '有响声', 'Noise', 'brakenoise enginenoise windnoise beep alarm squeak revgrind bump catgone gearbox pumpclick belt turnnoise shieldrattle rattle highidle'],
      ['leak', '漏水、漏油、有怪味或冒烟', 'Leak, smell or smoke', 'leaks wetfloor smell exhaustsmoke cabinfilter coolantlow overheat oilcheck foggy mice gascap oilmuch wrongcool sleepcar'],
      ['inside', '车里的东西不好用', 'Something inside is broken', 'acwarm heater cabinfilter window phone camera fuse seatheat glovebox domelight belt garage cruise gauges foggy reardefrost mirror screen spillseat carbugs childseat seatstuck modes autohold rattle acshake gpsmap dashcam pethair'],
      ['outside', '车灯、玻璃、雨刮、门锁或外观', 'Lights, glass, doors, paint', 'headlight taillight lens wipers wiperdead washer chip glare foggy reardefrost doors doorclose squeak window mirror paint hazards hoodopen catgone lockedin brakerust wheellock gascap parkhit crash deer hail rust washcar iceglass lostkey roofmax sap bumperoff smashed tint washbay beamaim lugstuck curbrash'],
      ['cost', '保养、轮胎、花钱或买卖', 'Service, tires, cost', 'quote due service e15 newtires patch tread flat usedcar recall smog oilcheck airfilter cabinfilter warmup sat codes wheellock range hvinfo octane oilmuch winter batage parkhit evlife evlimit blownworth outwarranty oilwhich longpark crash tiresize dealeronly additive canttow roofmax servicecontract wearlife towedaway childseat washcar lostkey rust findshop cameback claim roadtrip wrongcool battswap oldcar sellcar donut rain breakin evbreakin dashcam savegas tint washbay lugstuck curbrash evsmog']
    ],
    coffee: [
      ['none', '不出咖啡，或出得不对', 'No coffee, or it flows wrong', 'noflow airlock slow fast channel lowp screen stops cupgrounds wetpuck sensor nogrounds anocoffee aweak abeans awater pnocoffee ppartial poverflow pneedle pwater pstuck pgrounds pcarafe agrit tall ptall atall pair apair dryrun adryrun pdryrun volume avolume pvolume gauge tankmix atankmix ptankmix'],
      ['taste', '味道、浓淡或温度不对', 'Taste, strength or temperature', 'taste dial lukewarm noheat fast slow water beans basket cupgrounds coolflush warm aweak acold ataste ahopper pweak pcold ptaste pfit pgrounds akind agrit pkind strong hard ahard phard odor aodor podor crema acrema grinder volume avolume pvolume'],
      ['milk', '蒸汽或奶泡', 'Steam or milk foam', 'steam froth wanddrip milk refill amilk pfroth drinks adrinks piced milkpick amilkpick'],
      ['leak', '漏水、滴水或溅出来', 'Leaking, dripping or spraying', 'gasketleak under groupdrip wanddrip traywater slip channel seal wetpuck aleak awetpucks pleak poverflow spill aspill pspill tall ptall atall dropped'],
      ['power', '没电、亮灯、提示或响声', 'Power, lights, messages or noise', 'nopower trip buttons sensor noise noheat beeps grindnoise airlock apower alights apucks awater anoise abeans aidle arinse ppower plights pnoise pwater pclock pnoclock volts spill avolts aspill pvolts pspill reset areset preset watt awatt dryrun adryrun pdryrun blackout ablackout pblackout gauge dropped'],
      ['stuck', '手柄或零件卡住、装不上', 'A handle or part is stuck', 'lock slip seal screen basket astuck abrewer pstuck part apart ppart pull dropped'],
      ['care', '清洁、怎么用或买卖', 'Cleaning, how to use it, or buying', 'descale clean store water warm basket beans dial froth usedbuy seal aclean adescale astore aidle aused ahopper abrewer pclean pdescale pstore pidle pused pfit phot pclock pneedle first drinks wash spill volts bugs afirst adrinks awash akind aspill avolts abugs pfirst piced pwash pkind pspill pvolts pbugs reset move support sink areset amove asupport asink preset pmove psupport caff acaff pcaff shine ashine pshine part apart ppart tall atall ptall hard ahard phard milkpick amilkpick feed afeed pair apair watt awatt odor aodor podor volume avolume pvolume gauge tankmix atankmix ptankmix kids akids pkids grinder place aplace pplace precycle pull']
    ],
    printer: [
      ['stick', '粘不住，或翘起来', 'It does not stick, or it lifts', 'nostick squish warp wash3d'],
      ['flow', '不出料、堵了，或裹成一团', 'No filament, a clog or a blob', 'noflow3d gaps blob dry3d'],
      ['look', '打出来不好看', 'The print looks wrong', 'stringing gaps layershift warp squish dry3d'],
      ['stop', '开不了机、报错或停下来', 'It will not start, or stops with an error', 'nopower3d noheat3d homing codes3d blob recall3d'],
      ['net', '连不上网，或收不到文件', 'It will not connect or receive files', 'offline'],
      ['care', '保养、召回和怎么用', 'Care, recalls and how to use it', 'care3d recall3d wash3d dry3d codes3d']
    ],
    ebike: [
      ['power', '开不了机，或骑着突然没电', 'It will not turn on, or cuts out', 'ebdead ebcut ebcode ebcharge ebunlock'],
      ['push', '电机没力，或到一定速度就没力', 'The motor does not push, or stops at a certain speed', 'ebnomotor ebspeed ebcode ebrange ebunlock'],
      ['charge', '充电、续航和存放', 'Charging, range and storage', 'ebcharge ebrange ebcharger ebstore ebout ebwet'],
      ['brake', '刹车软，或有响声', 'Soft or noisy brakes', 'ebsoft ebnoise ebrecall'],
      ['wheel', '轮胎、链条和变速', 'Tires, chain and gears', 'ebflat ebgears ebcare'],
      ['care', '保养、召回和怎么用', 'Care, recalls and how to use it', 'ebcare ebrecall ebwet ebstore ebout']
    ],
    vacuum: [
      ['pickup', '扫不干净', 'It does not pick up well', 'rvdebris'],
      ['charge', '充不上电，开不了机', 'It will not charge or switch on', 'rvcharge'],
      ['dock', '回不到充电座', 'It cannot get back to its base', 'rvdock'],
      ['jam', '刷子或轮子卡住', 'A brush or a wheel is stuck', 'rvjam'],
      ['code', '亮红灯，报错误', 'A red light or an error', 'rvcode'],
      ['wifi', '连不上 Wi-Fi', 'No Wi-Fi', 'rvwifi'],
      ['which', '是哪个系列', 'Which series it is', 'rvother']
    ],
    dish: [
      ['drain', '底部有水，排不掉', 'Water stays at the bottom', 'dwwater dwnormal'],
      ['clean', '洗不干净', 'Dishes come out dirty', 'dwclean'],
      ['dry', '洗完是湿的', 'Dishes stay wet', 'dwdry'],
      ['leak', '漏水', 'It leaks', 'dwleak'],
      ['start', '不启动', 'It will not start', 'dwstart'],
      ['code', '错误代码', 'An error code', 'dwcode'],
      ['which', '别的洗碗机', 'Another dishwasher', 'dwother']
    ],
    wash: [
      ['drain', '排不出水，或甩不干', 'It does not drain or spin dry', 'wadrain waring wapipe'],
      ['leak', '漏水', 'It leaks', 'waleak'],
      ['fill', '不进水，或进水停不下来', 'It does not fill, or does not stop', 'wafill waover wasupply'],
      ['door', '门或盖子的问题，开不了机，有代码', 'The door or lid, not starting, or a code', 'wadoor wastart wacode'],
      ['smell', '有味道', 'It smells', 'wasmell'],
      ['shake', '脱水时晃', 'It shakes in the spin', 'washake waother warecall']
    ],
    dryer: [
      ['heat', '不热', 'It does not heat', 'drheat'],
      ['damp', '烘不干，或没干就停', 'Clothes stay damp, or it stops early', 'drslow drshort'],
      ['start', '不启动，或有代码', 'It will not start, or shows a code', 'drstart drcode'],
      ['noise', '声音不对', 'A strange noise', 'drnoise'],
      ['smell', '有味道', 'It smells', 'drsmell'],
      ['vent', '清排气管，或没有排气管的', 'Cleaning the vent, or a dryer without one', 'drvent drother']
    ],
    fridge: [
      ['cold', '不够冷', 'It is not cold enough', 'rfwarm'],
      ['ice', '不出冰，或不出水', 'No ice, or no water', 'rfice rfwater'],
      ['wet', '漏水，或结霜', 'It leaks, or has frost', 'rfleak rffrost'],
      ['noise', '有响声', 'It makes noises', 'rfnoise'],
      ['froze', '太冷，菜冻了', 'Too cold, food freezes', 'rfcold'],
      ['code', '有代码，或是小冰箱、查召回', 'A code, a minifridge or a recall', 'rfcode rfother']
    ],
    range: [
      ['gas', '燃气炉头点不着，或一直咔哒响', 'A gas burner will not light, or keeps clicking', 'rgburn rgclick'],
      ['oven', '烤箱不热，或温度不准', 'The oven stays cold, or the temperature is off', 'rgoven rgtemp'],
      ['elec', '电炉头不热', 'An electric burner does not heat', 'rgsurf'],
      ['door', '门锁住了，或有代码', 'The door is locked, or there is a code', 'rglock rgcode'],
      ['safe', '旋钮会被碰开、召回、取暖', 'Knobs bumped on, recalls, heating the room', 'rgsafe']
    ]
  };
  const sorts = Object.fromEntries(Object.entries(KINDS).map(([c, l]) => [c, l.map(([key, zh, en, ids]) => ({ key, zh, en, ids: ids.split(' ') }))]));
  // An answer nobody has given a kind yet stands under the last one, which holds upkeep and general questions, so it can always be reached.
  const listed = Object.fromEntries(Object.entries(sorts).map(([c, l]) => [c, new Set(l.flatMap(k => k.ids))])), fits = (cat, k, e) => k.ids.includes(e.id) || !e.sub && !listed[cat].has(e.id) && k === sorts[cat][sorts[cat].length - 1];
  // The kinds that still have something to offer: at least one answer of this machine that is not on the screen already.
  const kinds = (cat, kb, shown = []) => (sorts[cat] || []).filter(k => kb.some(e => fits(cat, k, e) && !shown.includes(e.id)));
  // The answers of one kind, best first. score(e) says how well an answer fits the question.
  const within = (cat, key, kb, score, shown = []) => { const k = (sorts[cat] || []).find(x => x.key === key); return k ? kb.filter(e => fits(cat, k, e) && !shown.includes(e.id)).map(e => [score(e), e.id]).sort((a, b) => b[0] - a[0]).map(x => x[1]) : []; };
  const api = { sorts, kinds, within };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasNarrow = api;
})(typeof self !== 'undefined' ? self : this);
