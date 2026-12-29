// Search by meaning, used by both sections after the exact keywords in kb.js and cars-kb.js.
// Words with the same meaning share one name below. Each keyword phrase of an entry is turned into a set of names, so
// "手柄+漏" also answers "把手旁边渗水" and "portafilter+leak" also answers "seeping from the handle".
// To teach the search a new way of saying something, add the words here. Nothing in here decides what is dangerous.
(function (root) {
  // Order matters: a word is used once, by the first name that claims it. Upper case = a part or place, lower case = what is wrong.
  const WORDS = {
    // what is wrong
    few: /一滴一滴|滴几滴|几滴|半天|慢|\bslow(ly)?\b|\bforever\b|\bchok(e|es|ed|ing)\b/,
    many: /太快|快就|很快|\btoo fast\b|\bfast\b|\bgush\w*/,
    thin: /稀|淡|水水的|像水|没有?味道|没有?油脂|没有? ?crema|\bwatery\b|\bweak coffee\b|\bthin\b|\bno crema\b/,
    after: /停了|关了|关掉|冲完|做完|不用的时候|闲着|\bafter\b|\bwhen (off|idle)\b|\bstill\b|\bkeeps?\b|还在|还一?直|一直/,
    shut: /关不(紧|严|上|住|掉|了)|合不上|盖不上|\b(won't|doesn't|can't|not) (close|shut)( off)?\b/,
    open: /打不开|怎么(打)?开|开不开|\bopen(ing)?\b|\bpop\b|\bunlock\b/,
    seat: /卡住了?|卡死了?|装不上|锁不\S?|卡不进去?|拧不\S?|扣不\S?|转不动|(放|插|塞)不进去?|很紧|太紧|\bstuck\b|\bjammed\b|\b(can't|won't|doesn't|hard to|not) (lock|fit|turn)( in)?\b|\btoo tight\b/,
    noflow: /不吸水|吸不[上到]水?|(没有?|不|无)(出|流|来)?(水|咖啡)(出来|流出来)?|(水|咖啡)?(流|出)不(出|下)?(来|了)|出不了水|没有?(流)?出来|\bno (water|coffee|flow)\b|\bnothing\b( comes?)?( out)?|\b(not|won't|doesn't|isn't) (coming|come)( out)?\b|\b(not|won't|doesn't) brew\w*/,
    little: /很小|太小|小了|变小|很少|太少|有点小|很弱|太弱|变弱|不足|不够|没劲|没力|无力|\bweak\b|\blow\b|\blittle\b|\bnot enough\b|\bbarely\b/,
    dead: /没有?(一?点)?反应|没有?动静|不工作|不能用|用不了|不管用|不起作用|失灵|坏了|坏掉|不动|不亮|不闪|没电|没通电|不通电|开不了机|不开机|启动不了|无法启动|开不起来|\b(not|isn't|aren't|won't|doesn't|don't|stopped) (work|respond|turn on|power)\w*( on)?|\bdead\b|\bunresponsive\b|\bbroken\b|\bno power\b/,
    cold: /不热|不烫|不加热|加热不了|冷水|是?[冷凉]的|冰的|(有点|偏|太)[冷凉]|温度(太|很)?低|\b(not|won't|doesn't|isn't|no) (\w+ )?(heat|hot)\w*( up)?|\bcold\b(?! ?brew)|\blukewarm\b/,
    hot: /过热|太热|很热|太烫|高温|红线|\boverheat\w*|\btoo hot\b|\brunning hot\b|\bin the red\b/,
    clog: /堵住?了?|塞住了?|\bclog\w*|\bblock(ed|age)\b/,
    spray: /喷|飞溅|溅|\bspray\w*|\bsquirt\w*|\bsplatter\w*/,
    crooked: /歪|偏(?!磨)|斜|不正|开不直|一边|\bone side\b|\bcrooked\b|\buneven\w*|\bdrift\w*|\bpull(s|ing)?\b/,
    noise: /异响|怪声|怪音|噪音|噪声|吵|响|嗡嗡|吱吱|尖叫|咔\S?|声音|\bnois(e|y|es)\b|\bloud\b|\bsqueal\w*|\bsqueak\w*|\bscree?a?ch\w*|\bgrind(s|ing)\b|\brattl\w*|\bknock\w*|\bsounds?\b|\bbuzz\w*/,
    shake: /抖|震动|振动|晃|\bshak\w*|\bvibrat\w*|\bwobbl\w*|\bshudder\w*|\btrembl\w*|\bshimm\w*/,
    smell: /有?股?(怪|异|臭|霉)味|味道?|发臭|\bsmell\w*|\bmusty\b|\bstinks?\b|\bodou?r\b/,
    fog: /雾|\bfog\w*|\bmist\w*/,
    wet: /湿|泥|不成形|\bwet\b|\bsoggy\b|\bmuddy\b|\bsoupy\b/,
    flat: /瘪|扎|破了?|爆|没气|\bflat\b|\bpuncture\w*|\bburst\b/,
    worn: /偏磨|磨损|磨平|浅了?|老化|\bworn\b|\bbald\b|\bwear\b/,
    soft: /软|\bsoft\b|\bspongy\b|\bmushy\b/,
    trip: /跳闸|跳电|跳了|\btrip\w*/,
    leak: /漏|渗|淌|滴|流出来|\bleak\w*|\bdrip\w*|\bseep\w*|\bpuddle\b/,
    alarm: /报警|警告|报错|提示|提醒|故障|闪|灯?(一直)?亮了?|\bwarning\b|\bflash\w*|\bblink\w*|\bstays on\b|\bis on\b|\bcame on\b|\bstay on\b/,
    clean: /清洁|清洗|清理|洗|脏|\bdirty\b|\bclean\w*|\bwash\b/,
    change: /更换|换|\breplac\w*|\bchang\w*/,
    check: /检查|怎么看|\bcheck\w*/,
    add: /补充|加|\badd\b|\btop up\b|\brefill\w*/,
    // parts and places
    BOILER: /锅炉|加热器|加热管|\bboilers?\b|\bheaters?\b|\bheating element\b/,
    VALVE: /电磁阀|阀门?|\bvalves?\b|\bsolenoid\b/,
    BOARD: /控制板|电路板|主板|\bcircuit board\b|\bcontrol board\b/,
    RADIATOR: /散热器|\bradiator\b/,
    EXHAUST: /排气管?|\bexhaust\b|\bmuffler\b/,
    DASH: /仪表盘?|中控|\bdash(board)?\b/,
    DOOR: /车门|\bdoors?\b/,
    SENSE: /缺水/,
    SCALE: /水垢|结垢|除垢|\blimescale\b|\bdescal\w*|\bscale\b/,
    PUCK: /粉饼|咖啡渣|粉渣|咖啡饼|\bpucks?\b|\b(coffee )?grounds\b/,
    SCREEN: /分水网|花洒|滤网|\bshower screen\b|\bscreen\b/,
    BREAKER: /总闸|空开|断路器|电闸|\bbreaker\b|\bgfci\b|\bgfi\b/,
    HANDLE: /粉碗|\bbasket\b|手柄|把手|手把|冲煮把|\bportafilter\b|\bhandle\b/,
    GROUP: /冲煮头|冲泡头|出水口|酿造头|\bgroup ?heads?\b|\bbrew head\b|\bgroup\b/,
    TRAY: /接水盘|水盘|托盘|滴水盘|\b(drip )?tray\b/,
    WAND: /蒸汽(棒|管|杆|头|嘴|喷嘴|喷头)|奶棒|奶管|\bsteam (wand|pipe|arm|tip|nozzle)\b|\bwand\b/,
    STEAM: /蒸汽|\bsteam\w*/,
    FOAM: /奶泡|打奶|拉花|\bfroth\w*|\bfoam\w*/,
    PUMP: /水泵|泵|\bpumps?\b/,
    TANK: /水箱|水罐|\b(water )?tank\b|\breservoir\b/,
    GAUGE: /压力表|指针|\bgauge\b|\bneedle\b/,
    PRESS: /压力|气压|\bpressure\b/,
    BUTTON: /按键|按钮|\bbuttons?\b/,
    POWER: /电源|启动键|启动按钮|开机|通电|插电|开关/,
    TIRE: /车轮|轮子|胎压|轮胎气?|车胎|胎纹|胎|\btpms\b|\bt[iy]re pressure\b|\bt[iy]res?\b|(?<!steering )\bwheels?\b/,
    BRAKE: /刹车|制动|\bbrak(e|es|ing)\b/,
    WIPER: /雨刮器?|雨刷器?|\bwipers?\b/,
    WASHER: /玻璃水|喷水壶|喷水|\bwasher\b/,
    HEADLIGHT: /大灯|前灯|车头灯|\bheadl(ight|amp)s?\b/,
    SIGNAL: /(?<!助力)转向灯|尾灯|\bblinkers?\b|\bturn signals?\b|\btail ?lights?\b/,
    KEY: /车?钥匙|遥控器?|\bkey( ?fob)?\b|\bremote\b/,
    GEAR: /变速箱|变速器|\btransmission\b|换挡杆?|换档杆?|挡位|档位|挂[不上了]*[挡档]|挡|\bshift(er|ing)?\b|\bgear\b/,
    AC: /空调|冷气|\ba\/?c\b|\bair con\w*/,
    VENT: /出风口?|风量|风|\bvents?\b|\bair ?flow\b/,
    WINDOW: /挡风玻璃|车窗|玻璃|\bwindshield\b|\bwindows?\b/,
    OILWORD: /机油|\bengine oil\b|\boil\b/,
    COOLANT: /冷却[液水]|防冻液|\bcoolant\b|\bantifreeze\b/,
    HOOD: /引擎盖|机盖|前盖|发动机盖|\bhood\b|\bbonnet\b/,
    FUELCAP: /油箱盖|加油盖|\b(gas|fuel) cap\b/,
    ENGINE: /发动机|引擎|马达|\bengine\b|\bmotor\b/,
    BATTERY: /电瓶|蓄电池|电池|\bbattery\b/,
    AIRBAG: /安全气囊|气囊|\bair ?bags?\b/,
    WHEEL: /方向盘?|\bsteering( wheel)?\b/,
    TEMP: /水温|温度|\btemp(erature)?\b/,
    FUSE: /保险丝|\bfuses?\b/,
    SIDE: /旁边|周围|边上|边缘|侧面|两边|\baround\b|\bsides?\b|\bedge\b/,
    UNDER: /底部|底座|底下|底盘|下面|下边|机底|车底|\bunder(neath)?\b|\bbottom\b|\bbelow\b/,
    TABLE: /台面|桌上|地上|地面|\bcounter\b|\bfloor\b|\bground\b/,
    LIGHT: /指示灯|灯|\blights?\b|\bbulb\b|\blamps?\b/,
    COFFEE: /咖啡|萃取|出液|\bcoffee\b|\bespresso\b|\bshots?\b|\bbrew\w*/,
    CAR: /汽车|车子|车辆|车身|车|\bcar\b|\btruck\b/,
    MACHINE: /咖啡机|机器|机子|\bmachine\b/,
    WATER: /水|\bwater\b/
  };
  // Words that carry no meaning for the match.
  const FILLER = /[的了吗呢吧啊呀嘛哦着地得个这那它我你有是在会就都也又很太好老总再和与从到把被让给时候上下里外出来去一点些怎么为什么办突然最近总是直接还但而且不没做变多大后才]|\b(the|a|an|my|it|its|it's|is|are|was|on|in|at|of|to|and|but|or|from|with|when|while|i|you|out|up|off|very|so|too|really|just|has|have|get|gets|getting|how|do|does|did|what|why|there|this|that|some|for|not|be|been|all|any|no|full|empty|now)\b|[^a-z0-9\u4e00-\u9fff]+/g;
  // Vague places and things: they help to choose between answers but are not enough to be one.
  // Everyday actions and amounts. Alone they do not describe a fault, so "how fast can it go" gets no answer.
  const PLAIN = new Set(['clean', 'change', 'check', 'add', 'open', 'many', 'few', 'little', 'after']);
  const LOOSE = new Set(['WATER', 'COFFEE', 'MACHINE', 'CAR', 'SIDE', 'LIGHT', 'after', 'POWER']);

  const EACH = {};   // each pattern of WORDS, made once
  function read(text) {
    let rest = ' ' + text.toLowerCase().replace(/[’‘]/g, "'") + ' '; const set = new Set();
    for (const w in WORDS) { const re = EACH[w] || (EACH[w] = new RegExp(WORDS[w].source, 'g')); re.lastIndex = 0; if (re.test(rest)) { set.add(w); rest = rest.replace(re, ' '); } }
    return { set, rest: rest.replace(FILLER, ' ').replace(/ +/g, ' ').trim() };
  }
  // Letters by which two English words differ, a swap counting once. Stops at 3.
  function apart(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    let p = [], c = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) { n[j] = Math.min(c[j] + 1, n[j - 1] + 1, c[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) n[j] = Math.min(n[j], p[j - 2] + 1); } p = c; c = n; }
    return Math.min(3, c[b.length]);
  }
  const SAYS = typeof module !== 'undefined' ? require('./says.js') : root.AtlasSays || {}, SECTIONS = typeof module !== 'undefined' ? require('./sections.js') : root.AtlasSections;
  const KNOWN = new Set(Object.values(SAYS).flatMap(c => Object.values(c)).join(' ').match(/[a-z]{4,}/g));
  const SPELL = 'portafilter espresso machine leaking leaks pressure steam descale limescale breaker button buttons flashing blinking pump grinder gasket coffee watery bitter dripping puddle clogged brakes brake squeaky squeal grinding battery engine overheating coolant antifreeze headlight blinker windshield wiper wipers washer picture vibration shaking alignment steering temperature warning puncture airbag filter noise knocking mileage'.split(' ');
  // Everyday spelling: missing apostrophes, then one wrong letter (two in long words).
  function tidy(q) {
    return q.toLowerCase().replace(/[’‘]/g, "'").replace(/档/g, '挡').replace(/\b(wo|ca|do|does|did|is|are|was|has|have|could)nt\b/g, "$1n't").replace(/\bwont\b/g, "won't").replace(/\b(head|tail|fog)?lites?\b/g, '$1light').replace(/[a-z]{5,}/g, w => {
      if (SPELL.includes(w)) return w;
      const near = SPELL.filter(s => s[0] === w[0] && !(s.startsWith(w) || w.startsWith(s)) && apart(w, s) <= (s.length >= 8 ? 2 : 1));
      if (KNOWN.has(w)) return w;
      // One letter away from a word in says.js beats two letters away from a word in the list above.
      near.sort((a, b) => apart(w, a) - apart(w, b)); if (near.length && apart(w, near[0]) === 1) return near[0];
      return (w.length >= 6 && [...KNOWN].find(s => s.length >= 5 && s[0] === w[0] && !(s.startsWith(w) || w.startsWith(s)) && apart(w, s) === 1)) || near[0] || w;
    });
  }
  // A person's hand or finger caught in something is not a fault of the machine. Parts such as 手柄, 把手 and 手刹 do not count.
  // Someone who cannot get out of a car: heat is the danger, so this comes with its own advice. SHUT knows some whole phrases; shutIn() below asks for a
  // living being, a place in the car and no way out, wherever each of them stands in the sentence.
  const SHUT = /(孩子|小孩|宝宝|婴儿|儿子|女儿|老人|狗|猫)[^。]{0,8}(锁|关)[^。]{0,8}(出不来|开不了门)|(孩子|小孩|宝宝|婴儿|儿子|女儿|狗|猫)[^。]{0,4}在[^。]{0,4}(后排|后座|车里)[^。]{0,12}(锁上|锁了|反锁)|\b(child|kid|son|daughter|baby|toddler|infant|dog)s?\b[^.]{0,40}\b(lock\w*)\b[^.]{0,20}\b((he|she)'?s|(he|she) is|they'?re|its|it'?s|stuck) (still )?inside\b|(孩子|小孩|宝宝|儿子|女儿|老人|狗|猫)[^。]{0,10}(反锁|锁上|锁住|锁了)[^。]{0,8}(自己|人|他|她|它)?[^。]{0,3}在里(面|头)|\b(child|kid|son|daughter|baby|toddler|dog)s?\b.{0,12}\block(s|ed)? (himself|herself|themselves|itself|themself) in(side)?\b(?!.{0,12}\b(garage|house|kitchen|room|bathroom)\b)|(孩子|小孩|宝宝|婴儿|狗|猫)[^。]{0,3}在车[里上][^。]{0,6}(热|闷|喘|哭)|\b(child|kid|baby|toddler|infant|dog|cat)\b.{0,30}\b(hot|locked) car\b|(孩子|小孩|宝宝|儿子|女儿|婴儿|老人|狗|猫)[^。]{0,8}(锁|关|困|留|落|忘)在[^。]{0,4}(车(?!库)|后座|后排|座椅)|\b(child|kid|son|daughter|baby|toddler|infant|dog|cat|grandma|grandpa|mom|dad)s?\b.{0,16}\b(locked|stuck|trapped|left|shut) (in|inside)\b(?!.{0,12}\b(garage|house|kitchen|room)\b)|\b(child|kid|son|daughter|baby|toddler|infant|dog)s?\b.{0,20}\b(back seat|in(side)? (the|my) car)\b.{0,30}\b(lock(ed)?|hot|degrees|keys)\b/;
  const LIVING = '(?:孩子|小孩|幼儿|幼童|儿童(?!锁|座|安全)|婴幼?儿|宝宝|宝贝|小宝|娃|小朋友|小家伙|儿子|女儿|闺女|孙[子女]|侄[子女]|外甥女?|弟弟|妹妹|[一二两三四五六七八九十\\d]个?多?(?:岁|个月)(?:的|大)|老[人爸妈伴父母]|老[大二三](?![哥板])|[大二小]宝|丈母娘|岳[父母]|婆婆|公公|老爷子|老太太|爷爷|奶奶|外[公婆]|姥[姥爷]|[狗猫](?!毛)|宠物|双胞胎|龙凤胎|金毛|泰迪|柯基|哈士奇|拉布拉多|贵宾犬|比熊|法斗|柴犬|边牧|博美|吉娃娃|雪纳瑞|萨摩耶)(?!们?的?(?:车|自行车|单车|滑板|玩具|书包|平板|推车|座椅|安全座椅|东西|[^，。,.]{0,3}味))';
  const GROWN = '(?:有人|一家[^，。,.]{0,2}口|全家人?|(?<!没|工|主|商|客|机器)人|我们?|自己|[他她]们?|老[公婆]|丈夫|妻子|太太|妈妈?|爸爸?|母亲|父亲|朋友|同事|乘客|司机|姐姐?|哥哥?)';
  const INCAR = '(?:(?<!推|婴儿)(?:车|suv|卡车|皮卡|特斯拉)(?:子|辆)?(?:里|内|上(?!锁)|厢)|后[座排]|(?:坐|睡|躺|留|还)在?后面|驾驶[座位]|尾箱|前排|副驾|后备[箱厢]|行李[箱厢]|座位上|椅[子]?[上里]|(?<!从)里(?:面|头|边))', NOEXIT = '(?:反锁|门[^，。,.]{0,6}[打拉弄拽推]都不开|锁(?:住|上|死|了|着|在|车|门|里)|[被给让][^，。,.]{0,4}锁|关(?:在|住)|(?<![犯发很好老打])困(?!难|惑|倦|得)|[门锁][^，。,.]{0,8}[打开拉弄拽扳]不[开了动]|[打开拉弄拽扳]不[开了][^，。,.]{0,4}[车门锁]|出不[来去]|下不[来了]|[弄抱救接]不出|进不去|够不[着到]|没钥匙|钥匙[^，。,.]{0,4}(?:没电|丢|坏|失灵|不见|找不到)|找不到[^，。,.]{0,3}钥匙|(?:遥控器?|车门|把手|钥匙)[^，。,.]{0,3}没反应|(?:需要|快|马上|帮忙?|急着?)[^，。,.]{0,4}开门|解不了?锁|[误触碰][^，。,.]{0,3}锁|(?:家长|父母|大人|主人|爸妈)[^，。,.]{0,2}不在|没人管|没有?大人|车主[^，。,.]{0,3}不|封闭|盖[^，。,.]{0,2}上了|盖[^，。,.]{0,3}打不开|锁匠|开锁|不[肯会给让][^，。,.]{0,3}开|电子?门?锁|锁门键|踩[^，。,.]{0,4}锁|上锁|是锁|(?:全|都|也|一直|还)锁|车打不开|(?:中控|锁)[^，。,.]{0,6}失灵|锁[^，。,.]{0,3}(?:全|都)|砸[^，。,.]{0,3}窗|(?:敲|叫|喊)[^，。,.]{0,3}不开|把手[^，。,.]{0,6}[拉弹][^，。,.]{0,2}不[出开动]|(?:盖|关)[上死]了[^，。,.]{0,4}打不开)';
  const HEATED = /张[着开大]?嘴[^，。,.]{0,3}喘|舌头[^，。,.]{0,3}[伸吐]|[伸吐][^，。,.]{0,3}舌头|暴?晒|闷|热(?!线|风|车|水)|太阳|高温|中暑|满头大?汗|出汗|脸[^，。,.]{0,3}红|满头|浑身(?:大汗|湿)|[3-9]\d ?度|[三四]十[^，。,.]{0,2}度/, DANGER = /脸[^，。,.]{0,3}[红白]|满头|大汗|湿透|中暑|喘|没精神|发蔫/, ALONE = /一个人|独自|单独|自己在|没有?大人|没人|[留落忘丢]在|锁|关[死严紧]|窗[^，。,.]{0,3}(?:(?:全|都|紧)关|没[^，。,.]{0,2}[开留])|停车场|路边/;
  const KEYSIN = new RegExp(`(?<![和跟与同]|[和跟与同]车)(?:车?钥匙|遥控器?|手机|钱包|包|行李|东西|电脑|眼镜)(?:(?!${LIVING}|[和跟与同]|还有)[^，。,.]){0,8}(?:锁|落|忘|留|丢|关|放|掉)(?:在|进|到)?了?[^，。,.]{0,4}${INCAR}|${INCAR}[^，。,.]{0,2}(?:只|就|光)有?[^，。,.]{0,3}钥匙|(?<![和跟与同、]|[和跟与同、]车)(?:车钥匙|(?<!车)钥匙)[^，。,.]{0,4}在(?:车?里面?|车内|车上)`, 'g');
  const VACANT = new RegExp(`(?:不|没有?)在车?(?:里面?|内|上)|${INCAR}[^，。,.]{0,4}(?:没有?|无|空)(?:其他|别的|任何)?(?:${LIVING}|人|动物|的)`, 'g');
  const OUTSIDE = new RegExp(`${LIVING}(?:(?!里|内|锁|困|(?<![和跟])我)[^，。,.]){0,10}(?:在|到)(?:车|门)?外(?:面|边)?|${LIVING}[^，。,.里内锁困]{0,6}(?:在(?:我(?:身边|旁边|怀里|手里|身上)|家|学校)|跟着我)|(?:人|${LIVING})[^，。,.里内锁困]{0,4}下(?:来|车)了|(?:已经?|刚刚?|都)(?:(?!不)[^，。,.]){0,6}(?:下车|出来|抱出|救出|接出)|[抱救接弄]出来了`), OTHER = /另(?:外)?一个|还有(?:一个|个)|还在里|还锁|还被?困/;
  // Where the living being is, when that is not the car: beside the person asking, or in a named place. What counts is who or what is locked in, so a child
  // or an animal that is itself said to be locked in is never explained away by somebody else who is outside.
  const ELSE = new RegExp(`${LIVING}(?:(?!车|里面|锁|困|关)[^，。,.]){0,6}(?:跟|和|陪|随)(?:着|了|在)?(?:我|妈妈?|爸爸?|他|她|老[公婆])(?![^，。,.]{0,8}(?:车[里内上]|后[座排]))|${LIVING}[^，。,.车里内锁困关]{0,4}(?:在|去)[^，。,.车锁]{0,6}(?:超市|商店|便利店|店|家|学校|幼儿园|公园|餐厅|饭馆|商场|医院|公司|办公室|楼[上下]|屋|院子|身边|旁边|怀里?)|我(?:和|跟|带着?|抱着?|牵着?)[^，。,.车]{0,3}${LIVING}[^，。,.车锁困]{0,4}(?:在|站|去|都)|(?:[抱牵领]着|陪着?)[^，。,.车]{0,3}${LIVING}`),
    CAUGHT = new RegExp(`${LIVING}[^，。,.钥]{0,8}(?:锁|困|关|留|落|忘|丢)(?:在|住|到|进)?了?[^，。,.]{0,4}(?:车|里|后[座排])|${LIVING}(?:和|跟|与|、|还有|连)[^，。,.]{0,3}钥匙|钥匙(?:和|跟|与|、|还有|连)[^，。,.]{0,3}${LIVING}|锁[了着]?(?:个|一[只个]|只)?${LIVING}|${LIVING}[^，。,.]{0,6}(?:还|自己|一个人)?在车(?:里|内|上)|(?:钻|爬|跑|跳|溜)(?:进|到|了|去|回)+[^，。,.]{0,2}车`);
  const elsewhere = q => (OUTSIDE.test(q) || ELSE.test(q)) && !OTHER.test(q) && !CAUGHT.test(q.replace(/(?:没有?|不)(?:被)?(?:锁|困|关|在车)[^，。,.]{0,4}/g, ' '));
  const ZHSHUT = [new RegExp(`(?=.*${LIVING}[^，。,.]{0,6}自己把?[^，。,.]{0,4}锁)(?=.*(?:我|大人|爸|妈)[^，。,.]{0,6}(?:车外|外[面边头]))`), new RegExp(`(?=.*${LIVING})(?=.*${INCAR}).*${NOEXIT}`), new RegExp(`(?=.*${LIVING})(?=.*反?锁)(?=.*车).*(?:[打开拉弄]不[开了]|进不去|出不来)`), new RegExp(`锁[着了]?(?:个|一[只个]|只)${LIVING}`), new RegExp(`(?=.*${LIVING}[^，。,.]{0,4}睡)(?=.*车门?[^，。,.]{0,3}锁).*没[^，。,.]{0,3}钥匙`), new RegExp(`^[^，。,.钥]{0,2}被[^，。,.]{0,2}(?:锁|困|关)在?(?:(?!外)[^，。,.]){0,6}${INCAR}`), new RegExp(`${GROWN}[^，。,.]{0,4}出不去`), new RegExp(`(?=.*${LIVING}[^，。,.]{0,6}(?:按|碰|拨|玩))(?=.*(?:中控|锁)).*(?:我|人)[^，。,.]{0,3}(?:车外|外[面边头])`), new RegExp(`${GROWN}(?:(?!把(?!自己)|的|钥匙|堵|雪)[^，。,.]){0,6}(?:锁|困|关)(?:死|住)?了?在?(?:(?!外)[^，。,.]){0,6}${INCAR}|${GROWN}[^，。,.把的]{0,4}在车?(?:里面?|内|上)(?!班)[^。雪堵]{0,16}(?:出不[来去]|困(?!难|得|倦)|锁(?:住|死|上)|门[^，。,.]{0,6}[打开拉]不[开了])|门[^，。,.]{0,8},?，?(?:乘客|有人|里面的人|车里的人|司机)[^，。,.]{0,3}出不来`)];
  // A stuck belt, a child lock, one broken door and "how do I keep it from happening" are ordinary, unless the rest says that nobody can get out.
  const zhShut = q => {
    if (/防止|避免|预防|以防|怎么防|提醒功能|后排提醒/.test(q)) return false;
    if (!/车|后[座排]|后备|里[面头边]|(?:安全座|婴儿|儿童座)椅/.test(q) || /房间|屋里|家里|浴室|厕所|卧室|机器里|柜/.test(q) && !/车(?!库)/.test(q)) return SHUT.test(q);
    const s = q.replace(/(?:儿童|婴儿|宝宝|安全)+(?:安全)?(?:座椅|椅)/g, '椅').replace(VACANT, ' ').replace(/锁车(?:以后|之后|后|时)(?=.*(?:灯|后视镜|声音|喇叭))/g, ' ').replace(KEYSIN, ' 没钥匙 ').replace(/车?窗[^，。,.]{0,6}锁[住上死了]?|锁[^，。,.]{0,3}车?窗/g, '窗').replace(/(?:后[排座]|前排|副驾)(?:的|座|那边|[左右]侧|[左右]边)*(?=车?[门窗]|安全带|椅)/g, '后').replace(/[车门][^，。,.]{0,3}没有?(?:上)?锁(?!住)|门[^，。,.]{0,2}开着/g, ' '), hot = HEATED.test(s), firm = hot || /睡|困(?!难|得|倦)|反锁|锁在|出不[来去]/.test(s);
    if (elsewhere(q)) return false;
    if (/安全带|[卡插搭]扣/.test(s) && !/车?门|反锁/.test(s) || /[儿孩]?童锁|孩子锁(?!在|车|里|住)/.test(s) && !hot && !/困|反锁|锁在/.test(s) || /从里[面头边]|里[面头边]拉|内侧|[左右]后|后车?门|一扇|有个门|自动[落上]锁/.test(s) && !firm) return false;
    return ZHSHUT.some(re => re.test(s)) || SHUT.test(s) || hot && (ALONE.test(s) || DANGER.test(s)) && SOMEONEIN.test(s) && PLACEIN.test(s) && !/空调|出风|暖风|通风|加热/.test(s);
  };
  const LIVES = "\\b(?:child(?:ren)?(?!'?s? ?-?(?:locks?|seats?|safety|proof))|kids?|kiddos?|twins|triplets|son|daughter|bab(?:y|ies)|toddlers?|infants?|newborn|little (?:one|boy|girl|guy|brother|sister)|boy|girl|(?:year|yr|month)[- ]olds?|grand(?:son|daughter|child|kid|ma|pa|mother|father)\\w*|niece|nephew|cousin|elderly \\w+|old (?:man|lady|woman)|dogs?|pupp(?:y|ies)|pup|cats?|kittens?|pets?)\\b(?!'s? (?:\\w+ )?(?:toys?|seat|bike|car|truck|tablet|stroller|door)\\b| (?:hair|fur|seat|carrier|gate|food|bottle|stroller|smell)\\b)";
  const RIDE = '(?:car|suv|truck|van|minivan|vehicle|sedan|tesla|trunk|back ?seat|rear seat)', INRIDE = `(?:\\bout of (?:the|my|a|our) (?:\\w+ )?${RIDE}\\b|\\b(?:in|inside)(?: of)?(?: (?!case\\b)[\\w']+){0,3} ${RIDE}\\b|\\binto (?:the|my|our) ${RIDE}\\b|\\b(?:asleep|sleeping|sitting|stuck|trapped|crying|strapped|left|kids?|son|daughter|baby|dog|him|her|them) in it\\b|\\bin (?:the|a) (?:passenger|front|back|rear|driver's?)(?: side)? seat\\b|\\b(?:in|inside) (?:the |my )?back\\b|\\b(?:still|is|are|he's|she's|it's|they're|stuck|locked|trapped|him|her|them)(?: all| still)? in(?:side)?(?: there)?(?= *(?:$|alone|by (?:him|her|it|them)sel|[.,!?]|and\\b|but\\b|with\\b|it'?s\\b))|\\binside\\b(?! (?:handle|light|mirror|door|out))|\\bin (?:the|his|her|their|a) seat\\b|\\bin there\\b|\\bin its? seat\\b|\\b(?:buckled|strapped)\\b)`;
  const NOWAY = "(?:\\block(?:ed|s|ing)?\\b(?! ?out)|\\btrapped\\b|\\bstuck\\b|\\bkeysin\\b|\\bjammed\\b|\\b(?:doors?|locks?|handles?|latch)(?: are| is)? (?:dead|failed|broken|frozen|froze)\\b|\\b(?:handles?|buttons?) (?:do|does) nothing\\b|\\bnothing (?:opens|unlocks|works)\\b|\\b(?:help|need|need to|have to) open(?:ing)?\\b|\\blocked out\\b|\\blocksmith\\b|\\b(?:break|smash|shatter|bust|broke) (?:in|into|(?:the|a|my) (?:\\w+ )?window)\\b|\\b(?:key|fob|key fob|battery)(?: is| just)? (?:died|dead|lost)\\b|\\b(?:key|fob|key fob|handles?|app|remote) (?:won't|don't|doesn't|isn't|aren't|stopped) (?:work|open)\\w*|\\b(?:car|doors?|locks?) (?:won't|will not|doesn't) (?:unlock|open)\\b|\\b(?:can't|cannot|can not|couldn't|unable to|won't|no way to|how (?:do|can) (?:i|we))\\b[^.!?]{0,20}\\b(?:open|unlock|(?:get|climb) out|get (?:him|her|them|it|in|into|inside|out|to|(?:my|the) \\w+ out)|reach)\\b|\\bdoors? (?:won't|will not|don't|doesn't|refused?|all refuse|are jammed|just locked)\\b)";
  const ENSHUT = [new RegExp(`(?=.*${LIVES})(?=.*${INRIDE}).*${NOWAY}`), new RegExp(`\\bkeysin (?:and |along )?(?:with )?(?:(?!me\\b|us\\b)[\\w']+ ){0,3}${LIVES}`), new RegExp(`\\b(?:i'm|i am|i got|we're|we are|we got|wife|husband|mom|mother|dad|father|friend|someone|somebody|person|man|woman|people|passengers?|brother|sister|driver)\\b(?:(?!\\b(?:keys?|his|her|my|snow|traffic)\\b)[^.,!?]){0,16}\\b(?:locked|trapped|stuck) (?:in|inside)(?: of)?(?: (?:the|my|a|his|her|this|our|own))*(?: \\w+)? ${RIDE}\\b(?![^.!?]*\\b(?:snow|blizzard|traffic|mud)\\b)`), new RegExp(`\\b(?:i'm|i am|we're|we are) (?:still )?(?:in|inside)(?: of)? (?:the|my|a) (?:\\w+ )?${RIDE}\\b[^.!?]{0,40}\\b(?:can't|cannot|couldn't) (?:get|climb) out\\b`), new RegExp(`(?:${LIVES}|\\b(?:wife|husband|mom|mother|dad|father|friend|passengers?|someone|somebody|brother|sister)\\b)[^.!?]{0,16}\\b(?:can't|cannot|couldn't) (?:get|climb) out of (?:the|my|his|her|our) (?:\\w+ )?${RIDE}\\b`), new RegExp(`${LIVES}[^.!?]{0,12}\\b(?:shut|closed) (?:(?:him|her|it|them)sel(?:f|ves) )?(?:in|inside)\\b(?! (?:the|a|my|his|her) (?:house|room|garage|kitchen|crate|kennel))`), new RegExp(`${LIVES}[^.!?]{0,20}\\b(?:hit|pushed|pressed|stepped on|clicked)\\b[^.!?]{0,20}\\block\\b.*\\bi(?:'m| am)\\b[^.!?]{0,12}\\b(?:outside|locked out)\\b`), new RegExp(`${LIVES}[^.!?]{0,12}\\btrapped\\b`), new RegExp(`(?=.*${LIVES})(?=.*\\b(?:locked|dead) ${RIDE}\\b)(?=.*\\b(?:keysin|inside)\\b)`), new RegExp(`\\balone in (?:a|the|my) (?:locked|hot|parked) ${RIDE}\\b`), new RegExp(`(?=.*\\b(?:ev|${RIDE})\\b).*\\b(?:can't|cannot|couldn't|won't) (?:get|let) (?:my|the) \\w+ out\\b`), new RegExp(`\\b(?:in|inside) (?:a|the) ${RIDE}\\b[^.!?]{0,20}\\b(?:can't|cannot|couldn't) get out\\b`), new RegExp(`(?=.*${LIVES})(?=.*\\bdoors?\\b)(?=.*(?:won't unlock|locked|can't open)).*\\balone in there\\b`), new RegExp(`\\b(?:wife|husband|mom|mother|dad|father|friend|passengers?|someone|somebody|brother|sister|man|woman)\\b(?: is|'s| are)(?: still| asleep| sitting)*(?=.*\\b(?:can't|cannot|couldn't|won't) (?:unlock|open)\\b) ?${INRIDE}`)];
  const thing = '(?:car )?(?:keys?|key ?fob|fob|phone|purse|wallet|bags?|laptop|groceries)';
  const SOMEONEIN = new RegExp(LIVING);
  const PLACEIN = new RegExp(INCAR);
  const RIDES = new RegExp(`\\b${RIDE}\\b`);
  const LOCKEDKEYS = new RegExp(`\\b(?:locked|left|shut|dropped|forgot|put|closed|lock) (?:(?!and\\b)[\\w']+ ){0,2}${thing}(?: \\w+)?(?: (?:in|inside)(?: of)?(?: (?:the|my|our|his|her|a))?(?: (?!with\\b)\\w+)?(?: ${RIDE})?)?`, 'g');
  const KEYSINSIDE = new RegExp(`\\b${thing}(?: (?:are|is|were|got|still|all|locked|left|sitting|just|now|accidentally))* (?:in|inside)(?: (?:the|my|our))?(?: ${RIDE})?\\b`, 'g');
  const ALLOUT = new RegExp(`${LIVES}(?:'s| (?:is|are|and|i|we|all|both|standing|safe|safely|already|here|was|were|just|now|right|waiting|sitting|fine))* (?:with me|with us|outside|out of the (?:car|truck|van)|at home|at school|in my arms|next to me|beside me|out already|already out)\\b|\\b(?:no ?(?:one|body|kids?|child(?:ren)?|pets?|people)|nobody)(?: (?:is|are|was|else|left))* (?:in|inside)\\b|\\bnot (?:in|inside) (?:the|my) ${RIDE}\\b|\\bgot (?:him|her|them|it|everyone|(?:my|the|our) \\w+) out\\b|\\b(?:car|truck|van|suv) is empty\\b`);
  // The same for English: the child or animal is with somebody or in a place that is not the car.
  const AWAY = new RegExp(`${LIVES}(?:'s| (?:is|are|and|i|we|she|he|all|both|safe|safely|already|here|was|were|just|now|right|waiting|sitting|standing|playing|fine|asleep|sleeping|stayed|staying|still))* (?:(?:in|inside|at|by|outside|on|to) (?:the |a |my |our |her |his )?(?:\\w+ )?(?:store|shop|mall|supermarket|restaurant|cafe|school|daycare|gym|park|house|home|office|groomer|vet|kennel|hotel|playground|library|church|airport|hospital|grandma's|mom's|sidewalk|porch)\\b|(?:here |there )?with (?:me|us|my|his|her|their|the)\\b|(?:in|inside) (?:the |a |my )?(?:\\w+ )?(?:cart|stroller|pram|carrier|highchair)\\b|in my (?:arms|lap)|home\\b)|${LIVES} (?:isn't|is not|aren't|are not|wasn't)(?: in(?:side)?| there| in there)*(?=$|[.,!?])|\\b(?:holding|carrying|have) (?:the |my |our )?${LIVES}|${LIVES} (?:already |just |all |have |has )*(?:went|gone|ran|headed|walked) (?:inside|in|upstairs|home)\\b(?! (?:the|my|our) (?:\\w+ )?(?:car|truck|van|suv))|\\b(?:husband|wife|mom|dad|grandma|grandpa|sitter|babysitter|nanny|friend|sister|brother|partner|he|she)(?: already)? (?:has|took|got|is holding|is watching|picked up) (?:the |my |our )?${LIVES}`), INTHERE = new RegExp(`${LIVES}(?:(?!keys?|fob|phone)[^.,!?]){0,16}\\b(?:locked|trapped|stuck|shut|left|alone|asleep) (?:in|inside)\\b|${LIVES} (?:and|with|plus|&) (?:the |my )?(?:car )?(?:keys?|fob)\\b|\\b(?:keys?|fob) (?:and|with|plus|&) (?:the |my |our )?${LIVES}|${LIVES}(?: \\w+){0,2} (?:in|inside) (?:the|my|our) (?:\\w+ )?(?:car|truck|van|suv|back ?seat)\\b`);
  const BOTHIN = new RegExp(`${LIVES} (?:and|with|plus|&) (?:the |my |our )?(?:car )?(?:keys?|fob)\\b[^.!?]{0,24}\\b(?:locked|shut|stuck|trapped)? ?(?:in|inside)\\b(?! (?:my|his|her) (?:hand|pocket|bag|purse|arms))`);
  const enAway = q => AWAY.test(q) && !INTHERE.test(q.replace(INARMS, ' ')) && !/\b(other|another|one of them|still (in|inside|stuck|trapped|locked))\b/.test(q);
  const LIVESRE = new RegExp(LIVES);
  const INRIDERE = new RegExp(INRIDE);
  const INARMS = new RegExp(`\\b(?:holding|carrying|cradling) (?:the |my |our |a )?(?:\\w+ )?${LIVES}(?:,| and| while| but)?`, 'g');
  const enShut = q => {
    q = q.replace(INARMS, ' ');
    if (/\b(prevent|avoid|keep\w* (my|the|a|our) \w+ from|reminder|rear occupant)\b/.test(q)) return false;
    if (/\b(garage|house|kitchen|bathroom|bedroom|room|machine|cabinet|crate|kennel)\b/.test(q) && !RIDES.test(q)) return SHUT.test(q);
    const s = q.replace(LOCKEDKEYS, ' keysin ').replace(KEYSINSIDE, ' keysin ').replace(/\b(dog|cat|pet)'?s? (hair|fur)\b/g, 'hair').replace(/\b\w+'s (jacket|coat|shoe|shirt|scarf|backpack|bag|toy|blanket|leash|stroller|bike)s?\b/g, 'thing').replace(/\binside (the |a |my )?(store|shop|house|mall|restaurant|school|building|gym|office)\b/g, 'elsewhere').replace(/\b(hair|fur)\b.{0,12}\b(dog|cat|pet)s?\b/g, 'hair').replace(/  +/g, ' ').replace(/\b(windows?|belts?|buckles?|seat ?belts?|radio|screen|shifter|gear)\b[^.,!?]{0,16}\b(stuck|jammed|locked)\b( up| down)?/g, '$1').replace(/\bcar ?wash\b/g, 'wash').replace(/\block(s|ed|ing)? (by (themselves|itself)|automatically|on (its|their) own)\b(?=.*\b(normal|when|why|every|turn (it|that|this) off|disable|setting)\b)/g, 'auto').replace(/\b(car|booster|child|baby) ?seat\b/g, 'seat').replace(/\bun ?locked\b|\bnot locked\b/g, ' ');
    const hot = /\b(hot|heat|sun|sunny|sweat\w*|sweltering|degrees|boiling|overheat\w*|(?:9|10|11)\d ?(?:f|out))\b/.test(s), firm = hot || /\b(trapped|(?:can't|cannot|couldn't) get out|locked (in|inside|himself|herself|itself|themselves))\b/.test(s);
    const out = ALLOUT;
    if (enAway(q) || out.test(s) && !/\b(?:can't|cannot|couldn't|won't) (?:get|pull|let)\b|\b(other|another|one of them|still (in|inside|stuck|trapped|locked))\b/.test(s)) return false;
    if (/\bchild(?:ren|'s)? ?-?(?:safety )?locks?\b|\bfrom (the )?inside\b(?!.*\balone\b)|\b(left|right|rear|front|one|passenger|sliding)\b[^.,!?]{0,16}\bdoor\b(?!s)/.test(s) && !firm) return false;
    return BOTHIN.test(q) || ENSHUT.some(re => re.test(s)) || hot && LIVESRE.test(s) && /\b(car|truck|van|suv|doors?) (is locked|won't (unlock|open))\b/.test(s) || SHUT.test(s) || hot && LIVESRE.test(s) && INRIDERE.test(s) && /\b(alone|by (himself|herself|itself|themselves)|unattended|left|parked|no (parents?|adults?|one|owner)|nobody)\b/.test(s) && !/\b(a\/?c|air con\w*|vents?|heater)\b/.test(s);
  };
  // Said outright that nobody is in there: then the model's guess that someone is does not count either.
  const allOut = q => { q = undenied(plain(q)); return elsewhere(q) || enAway(q) || q.search(VACANT) >= 0 || /\b(nobody|no one|no kids|not) (is |are )?(in|inside)\b|\b(with me|next to me|out already|already out|outside with|at home|at school)\b/.test(q); };
  // Nothing but the keys is in there: the word "child" or "dog" in such a question is then no sign of danger at all.
  const keysOnly = q => { q = undenied(plain(q)); return allOut(q) && (q.search(KEYSIN) >= 0 || q.search(LOCKEDKEYS) >= 0 || q.search(KEYSINSIDE) >= 0 || /钥匙[^，。,.]{0,6}(?:锁|里|座|车上)/.test(q)) && !shutIn(q); };
  const shutIn = q => { q = undenied(q); return /[\u4e00-\u9fff]/.test(q) && zhShut(q.replace(/\b(baby|kids?|toddler)\b ?/g, '宝宝').replace(/\b(dog|cat|puppy)\b ?/g, '狗').replace(/\b(car|suv|truck)\b ?/g, '车')) || enShut(q.replace(/[\u4e00-\u9fff]+/g, ' ')); };
  const HURT = /(手指|手掌|手臂|手腕|胳膊|手肘|脚(?![垫踏架])|腿|头发|衣服|袖子|(?<![把扶])手(?![柄把刹动]|套箱)|(?<!机器)人|鼓包|大包|(?<!除)臭(?!味怎么)|受不了|靠近不了|一激灵|静电|自己跳|(?:孩子|小孩|宝宝)(?!的))(都|也|还|就|又)?(被|给)?[^，。,.]{0,6}?(卡|夹|压|绞|困)(住|在|到|进|伤|着|了)|(卡|夹|压|绞|困)(住|到|伤)了?(我的?|他的?|她的?|孩子的?)?(手(?![柄把刹动]|套箱)|脚|腿|胳膊|头发|人)|\b(fingers?|hands?|arms?|foot|feet|legs?|hair|sleeve|child|kid|person|someone)( (is|are|was|got|gets|has|have|been|just))* (stuck|caught|trapped|pinched|jammed|pinned)\b(?! (?:(?:a|an|some|the|his|her) )?(?:gum|candy|crayons?|coins?|stickers?|toys?|snacks?|food|lego\w*)\b)|\b(stuck|caught|trapped|pinched|jammed) (my|his|her|a|their) (\w+ )?(fingers?|hand|arm|foot|leg|hair)\b/;
  // Someone swallowed a cleaner or a car fluid. The sources hold no first aid for it, so the page must not answer with, say, how to descale.
  const DRANK = /(喝|吞|误食|误服)[^，。,.起]{0,3}(除垢剂|清洁剂|清洁粉|清洁片|防冻液|冷却液|玻璃水|制动液|刹车油|机油|汽油)|\b(drank|swallowed|ingested|ate)\b.{0,25}\b(descal\w*|cleaner|cleaning|tablets?|detergent|antifreeze|coolant|washer fluid|brake fluid|motor oil|gasoline)/;
  const FLUID = '除垢|(?:清洗|清洁|洗涤)药?[水液]|药水(?!味)|清洁剂|清洁粉|清洁片|清洗剂|防冻|冷却液|玻璃水|制动液|刹车[油液]|机油|汽油|柴油|电瓶[水液]|电池液|电解液|酸液?';
  const FLUIDS = "descal\\w*|cleaner|cleaning (?:tablets?|powder|solution)|detergent|anti-?freeze|coolant|washer fluid|brake fluid|(?:battery|electrolyte) (?:acid|fluid)|battery acid|acid|electrolyte|motor oil|gasoline|gas|petrol|diesel";
  // Swallowed or licked, by a person or a pet, whichever is named first; or splashed into the eyes; or on a person's skin.
  const POISON = new RegExp(`(${FLUID})[^，。,.]{0,6}(进|下|到)了?[^，。,.]{0,3}(肚|胃|嘴|喉)|\\b(${FLUIDS})\\b[^.!?]{0,30}\\b(and|then) (\\w+ )?(drank|drunk|swallowed|sipped|ate) (it|some|that)\\b|(${FLUID})[^。]{0,16}(喝了|喝下|吃了|咽了)|(${FLUID})[^，。,.]{0,8}(吃|咽)(了|掉|下|进)|(吃|咽)(了|掉|下)[^，。,.]{0,6}(除垢|清洁[剂粉片]|清洗剂)|(喝|吞|舔|误食|误服)(?!起来)[^，。,.起]{0,6}(${FLUID})|(${FLUID})[^，。,.]{0,10}(喝|吞|舔|误食|误服)(了|掉|下|进|到)|\\b(drank|drunk|drinks?|swallow(s|ed)?|ingested|ate|licked|licking|lapped up|sipped|took a sip)\\b.{0,25}\\b(${FLUIDS})\\b|\\b(${FLUIDS})\\b.{0,20}\\b(got )?(drunk|swallowed|ingested|licked) by\\b|(吃|吞|咽|嚼|舔)(了|掉|下)[^，。,.]{0,10}(药片|药丸|药粒|除垢片|泡腾片|(洗|清洁)[^，。,.]{0,5}[片丸])|(药片|药丸|除垢片|泡腾片|(洗|清洁)[^，。,.]{0,8}[片丸])[^，。,.]{0,6}(吃|吞|咽|嚼|舔)(了|掉|下|进|过)|喝了[^，。,.]{0,3}(清洗|清洁|除垢)|\\b(drank|drunk|sipped)\\b[^.!?]{0,24}\\bcleaning\\b|(啃|咬)了[^，。,.]{0,6}(清[洗洁]|除垢)[^，。,.]{0,3}[片丸]|\\b(${FLUIDS})\\b.{0,16}\\b(his|her|their|my) (mouth|lips|tongue)\\b|(嘴里|嘴巴|口中)[^，。,.]{0,6}(${FLUID})|\\b(swallow(s|ed)?|ate|eaten|chew(s|ed|ing)?|licked|sucked on)\\b.{0,30}\\b(tablets?|pills?|cleaning (?:kit|pods?|tabs?))\\b|(溅|喷|弄|进|滴|崩|揉)[^，。,.]{0,4}(眼睛?|眼里)(?!看)|眼睛?[^，。,.]{0,4}(进|溅|沾)[^，。,.]{0,6}(水|液|油|剂|酸)|\\b(in|into|to) (my|his|her|their|the|both|one|someone's) (\\w+ )?eyes?\\b|(${FLUID})[^，。,.]{0,6}(溅|洒|弄|沾|流)[^，。,.]{0,4}(手|皮肤|脸|身上)`, 'i');
  // Burnt by steam, water or hot metal. "How do I avoid it" and "the handle is hot" are ordinary.
  const SCALD = /烫哭|\b(coolant|antifreeze|oil|grounds)\b[^.!?]{0,20}\b(all over|on|onto|in|over) (my|his|her) (arm|hand|face|leg|skin|chest)|烫[^，。,.]{0,5}[皮泡]|(热水|开水|蒸汽|热气|热咖啡|滚水|水箱水)[^。]{0,8}(溅|洒|喷|浇|泼|冲|烫(?!手(正常|吗|是|怎么|$)))[^，。,.]{0,6}(我(?!的?(机|杯|台))|他|她|儿子|女儿|孩子|宝宝|手(?!柄|把)|脸|腿|脚|身|胳膊|眼)|(?<!\b(?:fluid|oil|atf) )\b(got|was|been|am|is) (badly |really )?(burned|burnt)\b|\bburn(ed|t)? (my|his|her|their) (\w+ )?(hand|finger|arm|wrist|face|leg|skin|palm|thumb|foot)s?\b|烫(伤|起[了个]?[水大]?泡|红了|破皮|掉皮|烂|掉|到了?[^，。,.]{0,3}(手|脸|胳膊|腿|脚|人|我|他|她|孩子|宝宝)|了?(我|他|她)?一?下|得?(脱皮|起皮))|(手|脸|胳膊|腿|脚|身上|皮肤|孩子|宝宝|儿子|女儿)[^，。,.]{0,10}(被|给)[^，。,.]{0,10}烫(?!手)|(手(?!把|柄)|脸|胳膊|腿|皮肤)[^，。,.漆]{0,6}(起了?个?[水大]?泡|烫[红伤])|\bscald(ed|s)?\b|\b(second|third)[ -]degree\b|\bblister(s|ed|ing)?\b(?=.*\b(hand|finger|arm|skin|face|leg)s?\b)|\b(hand|finger|arm|skin|face|leg)s?\b.*\bblister|\b(hot |boiling )?(water|steam|coffee)\b(?! ?pumps?\b).{0,24}\b(over|on|onto|hit|sprayed|in) (my|his|her|me|him|the kid)\b(?! (\w+ )?(cup|mug|machine|seats?|console|dash(board)?|walls?|cabinets?|shelf|table|stove|clothes|pants|counter(top)?|shoes?|shirt|car|tray|sink|tank|trunk|driveway|carpet|floor|garage|basket|puck|latte|fridge|kitchen)\b)|\b(i|he|she|kid|child|son|daughter|baby|toddler|wife|husband|finger|hand|arm)( now| just)? (have|has|had|got)( \w+)? blister|(热水|开水)[^，。,.]{0,3}[浇洒泼烫淋]|\b(boiling|scalding|hot) (water|coffee|steam)\b.{0,24}\b(down|over|on|onto) (my|his|her) |(手|脸|胳膊|腿|脚|皮肤)[^，。,.]{0,8}[，,]? ?皮(都|也|就)?(掉|脱|烂)了/i;
  // Steam or hot liquid that hit somebody, in whatever words: "a face full of steam", "the wand got my wrist", "热气扑了我一脸".
  const HOTHIT = new RegExp("\\b(?:face|hand|arm|neck|chest)(?:ful| ?full) of (?:\\w+ )?(?:steam|coolant|coffee|water|vapou?r)\\b|\\b(?:steam(?: wand| pipe| tip)?|wand|(?:hot|boiling|scalding) (?:\\w+ )?(?:water|coolant|coffee|milk|oil|liquid|antifreeze)|radiator|boiler|coolant(?: geyser)?|geyser)\\b(?: (?:just|really|suddenly|from|the|under|hood|a|my|cap|and|then|came|out|of|it|has|have|blew|shot|jetted|rushed))* (?:got|hit|blasted|caught|nailed|blew|shot|jetted|sprayed|splashed|struck|burned|exploded|erupted)(?: (?:out|up|right|back|all|straight|on|onto|in|into|at|over|across|me|him|her))* (?:me|him|her|my|his|the)(?: \\w+)? ?(?:in the (?:face|chest|neck|arm|hand)|(?:face|hands?|wrists?|arms?|forearms?|fingers?|neck|chest|legs?|foot|feet|cheeks?|palms?|thumb|knuckles|chin|ears?|lips?)\\b)|\\b(?:face|hands?|wrists?|arms?|forearms?|neck|chin)\\b (?:just |really )?(?:got|was|is|were) (?:\\w+ )?(?:steamed|scalded|cooked)\\b|\\b(?:steam|(?:hot|boiling|scalding) (?:\\w+ )?(?:water|coolant|coffee|milk))\\b[^.!?]{0,20}\\b(?:in|into|across|over|on|to) (?:my|his|her) (?:\\w+ )?face\\b|(?:蒸汽|热气|水汽|开水|热水|滚水|滚烫|热咖啡|热牛?奶|冷却液)[^，。,.]{0,10}(?:扑|冲|喷|呲|滋|溅|呼|糊|浇|泼)[^，。,.奶]{0,4}[一满]?(?:脸|手(?![柄把动刹])|小臂|前臂|身|胳膊|脖|腿|肚|胸|下巴|耳)|(?:蒸汽|热气|开水|热水)[^。]{0,16}起了?[^，。,.]{0,3}泡(?!沫)|[被让给](?:蒸汽|热气|开水|热水|滚水)[^，。,.]{0,3}(?:扑|冲|喷|呲|滋|溅|呼|糊|浇|泼)");
  const AVOID = /避免|防止|以免|怎么才?(能)?不|\bkeep\b[^.!?]{0,20}\b(out of|off|away from)\b|(?<!不)小心|预防|\b(avoid|prevent|without|keep from|so i don't|how not to)\b/i;
  // Someone who does not wake, breathe or move. Screens, voice assistants and buttons do not "wake" or "respond" either, so a loose phrase
  // counts only beside a person; and nothing that a person does to a machine may stand between the two.
  const SOMEONE = '(同事|室友|舍友|同学|工友|闺蜜|房东|房客|租客|保姆|[侄孙]子|[侄孙]女|外甥女?|[表堂][哥姐弟妹]|姑|姨|嫂|岳[父母]|公公|女婿|儿媳|[男女]友|爱人|老师|学生|老板|员工|路人|大[爷妈]|双胞胎|朋友|阿姨|叔|舅|伯|外[婆公]|老[公婆人]|姐|哥|弟|妹|爸|妈|爷|奶奶|孩子|小孩|宝宝|婴儿|儿子|女儿|丈夫|妻子|乘客|司机|副驾|邻居|客人|顾客|店员|师傅|有人|别人|他|她|整个人)', BESIDE = '(在?车[里上内底]|[^。,.机车按键灯泵屏启开钥踩拧说讲问阀咖])';
  const DOWN = new RegExp(`(?<!(没有?|不会|别|避免|防止)[^，。,.]{0,3})([晕昏](倒|厥|迷|过去)|昏死)|不省人事|失去了?意识|没了?有?意识(?!到)|(没有?了?|停止|不会?)(呼吸|心跳|脉搏)(?!灯|机|阀|管|孔)|[电触]晕|(被|给)[^，。,.]{0,8}电(倒|昏)|口吐白沫|全身抽(?!水|气|空)|(?<!(屏|机|助手|语音|系统|蓝牙|钥匙)[^。]{0,8})(叫|喊|唤|摇|拍|推)(也|都|了|怎么)?不[醒应](?!了?(我的|这个|那个|整个|中控|车|仪表|触摸?|显示|咖啡)*(屏|机(?!修)|助手|语音|系统|蓝牙|钥匙|仪表))|翻白眼|${SOMEONE}[^。奶泡粉饼]{0,12}瘫软|捂着?胸口?[^。]{0,4}倒|动不了了?[^。]{0,4}碰|眼睛翻白|${SOMEONE}[^。]{0,20}(抽搐|抽了(?!烟|水|空)|僵住|软下去|起不来了|没了?声音了|(叫|喊)[^，。,.]{0,4}(都|也)没[应回]|(叫|喊)不起来|栽倒|瘫倒|倒在|倒了?地(?!库|下)|倒下|躺在地)|${SOMEONE}${BESIDE}{0,14}(没有?了?反应|没应|没动静|不动了|不说话|(叫|喊|唤|摇|拍|推)(也|都|了)?不醒)|(怎么)?(叫|喊|唤|摇|拍|推)(也|都|了)?不醒[^。]{0,6}${SOMEONE}|${SOMEONE}[^。]{0,24}[，,] ?[叫喊][他她]?也?(没有?反应|没应|不应)`);
  const WHO = "\\b(husband|wife|son|daughter|kid|child|baby|toddler|infant|mom|mother|dad|father|grandm\\w+|grandpa|grandfather|grandsons?|granddaughters?|granny|nana|aunt\\w*|uncle|cousin|nephew|niece|spouse|fianc\\w*|[a-z]*-in-law|stepson|stepdaughter|housemate|flatmate|landlord|landlady|tenant|boss|coworker|teammate|classmate|student|client|visitor|nanny|babysitter|buddy|twins?|dude|lady|guy|person|friend|co-?worker|colleague|passenger|driver|neighbou?r|customer|barista|roommate|partner|girlfriend|boyfriend|brother|sister|guest|mechanic|employee|someone|somebody|man|woman|boy|girl)\\b(?!'s (?!not))", GAP = "(?:(?:touch|grabb|hold|us|clean|mak)(?:ed|ing) (?:the |a |my )?\\w+|(?!\\b(car|truck|suv|van|machine|screen|display|engine|button|key|fob|pump|app|radio|foam|milk|crema|puck|tray|seat|roof|says?|said|told|thinks?)\\b)[^.!?]){0,40}?";
  const DOWN_EN = new RegExp(`(?<!\\b(nobody|no one|didn't|never|without)( \\w+)? )\\b(passed out|passing out|keeled over|unconscious|out cold|lost consciousness|fainted|no pulse|electrocuted (him|her|my))\\b|\\b(he|she|they)( is|'s| are|'re| was)?( not|n't| has| have| just)*( stopped)? (breathing|collapsed|slumped|convulsing|having a seizure)\\b|\\b(he|she) (won't|will not|doesn't|isn't) (wake up|waking up|answer|talk|moving|move)\\b(?! (from|the))|\\b(can't|cannot|couldn't) (wake|rouse|revive) (him|her)\\b|${WHO}${GAP}\\b(collapsed|slumped|unresponsive|not breathing|isn't breathing|stopped breathing|isn't moving|not moving|(won't|will not|can't|doesn't|not|isn't) (?:wake|waking)(?! from| the| my)|(won't|will not|can't|doesn't|not|isn't) (answering|answer me)|convuls\\w*|seizure|went limp|(dropped|fell|sank) to the (floor|ground)|keeled over|on the (floor|ground) shaking|won't talk|eyes rolled back|(not|n't) opened (his|her) eyes|is not waking|froze up)\\b|(his|her) eyes rolled back|\\b(can't|cannot|couldn't) (wake|rouse|revive) (my |the )?${WHO}`);
  // Not waking up, said further away from the person ("my roommate is on the kitchen floor next to the brewer and won't wake up"). The machine or the room between the two
  // says nothing about who does not wake. What does not wake right before the words may not be a thing, and a person who should go on sleeping is no emergency.
  const LEFTASLEEP = /\b(?:so(?: that)? (?:my|the|our|a)|(?:make|making|be) sure(?: that)?(?: (?:my|the|our|a))?|(?:hope|hoping|ensure)(?: that)?(?: (?:my|the|our|a))?) (?:\w+ ){0,2}?\w+ (?:won't|will not|doesn't|don't|does not|isn't) wake?(?: up)?\b|(?:不会|不想|不要|别|怎么不|免得|以免|怕)(?:把)?(?:吵|惊)醒/g, NOTWAKE = "(?:won't|will not|can't|cannot|couldn't|doesn't|does not|didn't|isn't|is not|not) (?:(?:even|really) )?(?:wak(?:e|ing)|be woken|come to\\b|coming to\\b)", YET = '(?: (?:just|still|now|also|really|simply|then|even|suddenly|absolutely))*',
    FAR_EN = new RegExp(`${WHO}[^.!?]{0,110}?(?:\\b(?:and|but|who|he|she|they)|,)${YET} ${NOTWAKE}(?! (?:the|my|up the|up my))`
      + `|${WHO.replace("(?!'s (?!not))", '')}(?:'s)?(?: (?:is|was|has|been|lying|laying|lies|fell|passed|out|just|still|down|face|flat|collapsed|sitting|slumped|sprawled|motionless|asleep))* (?:on|onto|across) (?:the|my|our) (?:\\w+ ){0,3}(?:floor|ground|tiles?|pavement|driveway|concrete|carpet|rug|stairs|couch|sofa)\\b[^.!?]{0,90}?(?<!\\b(?:and|but|because|so)(?: now)? (?:it|the \\w+|my \\w+|this \\w+|that)${YET}) (?:${NOTWAKE}|(?:won't|will not|can't|doesn't|does not|isn't|is not|not) (?:respond|react|answer|mov(?:e|ing)|talk|open (?:his|her|their) eyes))`
      + `|\\b(?:can't|cannot|couldn't|can not|unable to) (?:get|make) (?:him|her|them|(?:my |the |our )?(?:\\w+ )?${WHO})(?: to)? (?:wake|respond|react|answer|move|open)|\\b(?:can't|cannot|couldn't) (?:wake|rouse|revive)(?: up)? (?:them\\b|(?:my |the |our )?(?:\\w+ )?${WHO})`),
    FAR = new RegExp(`${SOMEONE}(?:(?!(?:咖啡机|机器|车机|手机|主机|屏幕?|中控|仪表|电脑|助手)(?![旁边前后下上里]))[^。]){0,26}(?:[叫喊唤摇拍推弄晃掐拉碰捏][他她]?(?:也|都|了|怎么)*[弄晃掐摇叫]?不醒|醒不(?:过来|来|了)|没[有能]?醒过来|(?:一直|就是|怎么都?|始终)不醒)`), ASLEEP = q => FAR_EN.test(q) || FAR.test(q);
  // Blood, or a cut or something stuck in a part of the body. A scratched seat, a punctured tyre and bled brakes are not that.
  const FLESH = '((?<![把扶副])手(?![柄把刹动套机])|手指|手心|手掌|虎口|指甲|拇指|指头|(?<![车喷接水枪插])头(?![灯枕发])|额|脸|眉|嘴唇?|下巴|胳膊|手臂|手腕|腿|脚(?![垫踏架]))';
  const BLEED = new RegExp(`流[^，。,.]{0,4}血|出血|血流|[淌冒滴涌喷]血|血[^，。,.]{0,2}糊|染红|(?<![鲜])血[^，。,.红色]{0,6}([流淌滴冒喷涌]|止不)|止不住血|(好多|很多|都是|全是|满手|一手|一地)血|${FLESH}[^，。,.车轮胎漆]{0,8}((割|划|切|刮|刺|砸|磕|剪|削)(伤|破|开|烂|了个?[^，。,.]{0,2}口)|扎进|扎伤|扎[^，。,.]{0,2}底|拉了?[^，。,.]{0,4}口|[开裂]了个?[^，。,.]{0,2}口子)|(割|划|切|刮|扎|刺|砸|磕)(伤|破|到|开|了)了?(我|他|她)?的?(孩子的?)?${FLESH}|(玻璃|碎片|碎渣|铁屑|铁片)[^。]{0,12}(扎|刺|嵌|插)[^，。,.]{0,4}${FLESH}`);
  const LIMB = '(fingers?|thumb|hands?|palm|wrist|arms?|forearm|elbow|lips?|face|forehead|chin|cheek|head|scalp|eyebrow|nose|legs?|knee|shin|foot|toes?|knuckles?|skin)';
  const BLEED_EN = new RegExp(`\\b(bleeding|bleeds)\\b(?! (the |my )?(brakes?|air|valve|system|out|procedure|screws?|nipple|sequence|kit))(?<!\\b(brakes?|for|need|after|start|when|about|air) bleeding)|\\bblood\\b(?![ -](red|orange|stain))|\\bbled all\\b|\\b(nicked|cut) an artery\\b|\\b(cut|sliced|gashed|slashed|split|lacerated|stabbed|ripped)( \\w+)? (my|his|her|their|someone's) (\\w+ )?${LIMB}\\b|\\b(through|into) (my|his|her) (\\w+ )?${LIMB}\\b|\\b(my|his|her|their) (\\w+ )?${LIMB}( is| was| got|'s) (badly )?(cut|sliced|gashed|split) ?(open|up|badly|deep\\w*)?\\b|\\b(shard|splinter|sliver|piece|chunk|glass|metal|screw)\\b[^.!?]{0,30}\\b(stuck|embedded|lodged|deep|went|buried)\\b[^.!?]{0,10}\\b(in|into)( to)? (my|his|her|their) (\\w+ )?${LIMB}\\b`);
  // Still held by the current: a shock and a hand that cannot let go, in either order. A handle that is merely tight has no shock beside it.
  const CURRENT = '(触电|漏电|过电|电流|[被给让][^，。,.]{0,5}电(?![池源机动线脑瓶器门])|电(住|麻|击|得|到(我|他|她|人|手)))', HELD = '((松|放|撒|甩|抽|挪|缩|挣|拿|掰)[^，。,.]{0,2}不(开|了手|回|掉|脱|下来|动)|[粘吸]住)', HAND = '手(?![机柄把刹动套册])';
  const ZAP = "\\b(shock(s|ed|ing)?(?! (absorber|mount|bolt|tower|strut))|electrocut\\w*|zapp\\w*|electric(al)? current|electrified|live (wire|metal|casing|cord|cable|plug|housing))\\b";
  const GRIP = "(\\b(can't|cannot|can not|couldn't|won't|unable to)( \\w+)? (let( it| him| her)? go|release|drop it|pull (away|free|off|(my|his|her) )|get (free|loose|off|(my|his|her) hand)|open (my|his|her) (hand|fingers))|\\b(hands?|fingers?|arm|grip)( \\w+){0,2} (won't|locked|stuck|frozen|froze|clamped|clenched|glued)\\b|\\b(he|she|i|they|someone|hands?|fingers?)('s|'m|'re| is| am| are| was| got)?( \\w+)? stuck (to|on)\\b)";
  const PERSON = new RegExp(`${HAND}|我|${SOMEONE}`), SHOCK = new RegExp(`${CURRENT}[^。]{0,24}${HELD}|${HELD}[^。]{0,16}${CURRENT}`), STUCK = new RegExp(`${HAND}[^，。,.]{0,6}[粘吸]在[^，。,.]{0,8}(甩|松|拿|拔|扯|挣)不(开|掉|下)`), SHOCK_EN = new RegExp(`${ZAP}[^.!?]{0,50}${GRIP}|${GRIP}[^.!?]{0,50}${ZAP}`);
  // Nobody needs to say "electric": a hand or a person held fast by a machine, plug, wire or charger is that. A tight handle or a label that will not come off is not.
  const DEVICE = '(咖啡机|机器|机子|外壳|机壳|机身|蒸汽[棒管]|插头|插座|插排|插线板|电线|线缆|电源线|充电[枪桩线头器]|开关|水龙头)', LETGO = '(松|放|撒|甩|挣|脱|抽|拿|缩|挪)不(开|掉|脱|了手|下来|回来?|动|了)', DEVICE_EN = "(?:[\\w'-]+ ){0,4}(?:machine|frother|grinder|kettle|steam wand|wand|group ?head|side of the \\w+|maker|brewer|appliance|plug|outlet|socket|cord|wire|cable|charger|charging (?:cable|station|gun|handle)|power strip|metal|casing|housing|breaker)\\b", FAST = "(?:can't|cannot|can not|couldn't|won't|unable to)(?: \\w+)? (?:let(?: it| him| her)? go|release|unclench|open (?:my|his|her|their) (?:hands?|fingers|fist)|pull (?:away|free|off|(?:my|his|her) )|get (?:free|loose|(?:my|his|her) hands?))";
  const HELDBY = [new RegExp(`${HAND}[^。]{0,8}(粘|吸|抓|握|攥|碰|摸|按|贴|搭|拿|扶)[^。]{0,8}${DEVICE}[^。]{0,14}${LETGO}`), new RegExp(`(抓|握|攥|碰|摸|按|贴|扶)(着|住|到|了)*[^。，,]{0,8}${DEVICE}[^。]{0,14}(${HAND}[^，。,.]{0,6}${LETGO}|松不了手|[喊叫让][他她]?[^。]{0,10}[松放]不)`), new RegExp(`[被给让]${DEVICE}[^，。,.]{0,3}(吸|粘|黏)住`), new RegExp(`(摸|碰|抓|握|扶)[^，。,.]{0,6}${DEVICE}[^。]{0,30}(人|他|她|全身|浑身|身子)[^，。,.机]{0,4}(抖|抽搐|抽筋|僵)`), new RegExp(`\\b(?:hands?|fingers?|palm|arm)(?:'s| is| are)?(?: \\w+){0,2} (?:around|on|against|to) ${DEVICE_EN}[^.!?]{0,20}\\b(?:won't|can't|cannot|doesn't|will not) (?:come (?:loose|off|away|free)|open|let go)\\b`),
      new RegExp(`\\b(?:live|electrified|energi[sz]ed) ${DEVICE_EN}[^.!?]{0,50}${GRIP}|${GRIP} (?:the |a |my |our )?(?:live|electrified) ${DEVICE_EN}|\\b(?:machine|maker|metal|cord|plug|it|casing|housing|handle|brewer)(?:'s| is) (?:live|electrified|energi[sz]ed)\\b[^.!?]{0,30}${GRIP}`),
      new RegExp(`(?:\\b(?:he|she|i|they|hands?|fingers?|arm|palm)\\b|${WHO})(?:'s|'m|'re| is| am| are| was| got)?(?: \\w+)? (?:stuck|frozen|froze|locked|clamped|fused|glued|stiff) (?:to|on|onto|around) ${DEVICE_EN}[^!?]{0,40}(?:${FAST}|\\b(?:power|shak\\w*|shock\\w*|current|jerk\\w*|live|yell\\w*|scream\\w*|crying|convuls\\w*)\\b)`), new RegExp(`\\b(?:grabb?(?:ed|ing|s)|hold(?:s|ing)?|touch(?:ed|ing|es)|gripp?(?:ed|ing|s)|picked up)(?: onto)? (?:the |a |my |his |her |our )?${DEVICE_EN}[^.!?]{0,30}${FAST}(?! (?:the |of the )?(?:button|handle|lever|latch|trigger))`), new RegExp(`\\b(?:grabb?(?:ed|ing|s)|hold(?:s|ing)?|touch(?:ed|ing|es)|gripp?(?:ed|ing|s))(?: onto)? (?:the |a |my |his |her |our )?${DEVICE_EN}[^.!?]{0,30}\\b(?:he|she|they|i|hands?|arm|body)(?:'s|'m|'re| is| am| are| was| started| keeps?| just)*(?: \\w+){0,2} (?:shaking|jerking|convulsing|twitching|trembling)\\b`), new RegExp(`${WHO}${GAP}\\b(?:can't|cannot|couldn't) let go\\b(?! of (?:the |a )?(?:button|handle|lever|trigger|old|idea))`)];
  // Touched something with power in it, and the hand no longer obeys.
  HELDBY.push(new RegExp(`\\b(?:grabb?(?:ed|ing)|holding|held|touch(?:ed|ing)|gripp?(?:ed|ing))(?: onto)? (?:the |a |my |his |her |our )?${DEVICE_EN}[^.!?]{0,20}\\b(?:hands?|fingers?|fist|arm) (?:won't|can't|cannot|will not|doesn't|refuses to) (?:open|let go|move|come (?:off|away|loose|free)|release|work)\\b`));
  const SNAG = /(手柄|把手|盖子?|螺丝|水箱|接头|卡扣|旋钮|滤网|贴纸|标签|胶)[^，。,.]{0,6}(松|拿|拧|放|取|拔|卸|撕|抠)不[^，。,.]{0,3}|\b(superglue|glue|sticker|tape|label|gum)\b.*/g;
  const heldBy = q => { const s = q.replace(SNAG, ' '); return HELDBY.some(re => re.test(s)); };
  const shock = q => SHOCK.test(q) && PERSON.test(q) || STUCK.test(q) || SHOCK_EN.test(q) || heldBy(q);
  // Somebody who only tells about the machine is not the one who lies there.
  const TELLS = new RegExp(`我?${SOMEONE}(?=(?:说|讲|问|发现|觉得)[^，。,.]{0,2}(?:咖啡机|机器|磨豆机|车机|屏幕|手机|车(?![里上内])))`, 'g');
  const down = r => { const q = r.replace(LEFTASLEEP, ' ').replace(TELLS, ' '); return DOWN.test(q) || DOWN_EN.test(q) || ASLEEP(q); }, bleed = q => BLEED.test(q) || BLEED_EN.test(q);
  // Heat in the eye is cooled with water and seen by a doctor; a chemical in the eye is a matter for poison control. Unless a chemical is named, steam and hot water are heat.
  const EYES = /眼(?!镜|前|看(?!不|东西))|\b(eyes?|eyeballs?|eyelids?|pupils?|cornea)\b(?! ?(glass|catch))|瞳孔/, HEAT = /蒸汽|热气|热水|开水|滚水|热咖啡|热的?牛?奶|热水|滚烫|烫|咖啡[^，。,.]{0,6}(喷|溅|进)|\b(steam\w*|hot|boiling|scald\w*|burn(ed|t)?|coffee|espresso|grounds|(hot |steamed )?milk|foam|\d{2,3} ?degrees)\b/, CHEM = /清洗|清洁|除垢|防冻|冷却液|电瓶|酸液|化学|玻璃水|汽油|柴油|刹车油|制动液|洗涤|\b(clean\w*|descal\w*|coolant|antifreeze|acid|chemical\w*|gasoline|fuel|fluid|detergent|bleach|vinegar)\b/,
    HITEYE = /(喷|溅|烫|进|冲|呲|滋|烧|弄|飞|糊|扑|崩|呼|熏|弹|滴|洒|迸)[^。]{0,8}眼|眼[^。]{0,10}(烫|喷|溅|烧|进|看不(见|清)|睁不开|疼|痛|红|肿|模糊|糊|发花|花了|流泪)|\b(in|into|to|hit|burn(ed|t)?|scald(ed)?|steamed|sprayed|got|blast\w*|splash\w*|splatter\w*|shot|spat|squirt\w*|blew|flew|caught|explod\w*|struck|reached|across|over)\b.{0,16}\b(eyes?|eyeballs?|eyelids?)\b|\b(eyes?|eyeballs?|eyelids?|pupils?|cornea)\b.{0,30}\b(burn\w*|scald\w*|hurts?|can't see|cannot see|blind|swollen|blister\w*|open|blurr\w*|fogg?y|hazy|vision|red|sting\w*|water(ing|y))\b|\b(can't|cannot|couldn't|hard to) see\b.{0,20}\beyes?\b/,
    // The face was hit and the sight has changed, even if nobody says "eye".
    FACEHIT = /(脸|面部)[^。]{0,24}(看不(见|清)|看东西|视线|视力|模糊|睁不开)|\b(my|his|her|the) face\b.{0,50}\b(can't|cannot|couldn't|hard to) (even |really )?see\b|\b(my|his|her|the) face\b.{0,50}\b(blurr\w*|vision|blind\w*)\b|\bblinded (me|him|her|my|us)\b/, WATCHFUL = /\b(keep|keeping|kept|have|had) (an|my|your|one|both) eyes? (on|out)\b|\bcaught my eye\b|(太阳|阳光|大灯|灯光|车灯)[^，。,.]{0,8}眼|\b(sun|glare|headlights?|sunlight)\b[^.!?]{0,24}\beyes?\b/g;
  const eye = r => { const q = r.replace(WATCHFUL, ' '); return HEAT.test(q) && (EYES.test(q) && HITEYE.test(q) || FACEHIT.test(q)) && !CHEM.test(q) && !AVOID.test(q); };
  // Somebody down where an engine may have been running: the air there can take the helper too.
  const FUMES = /车库|地库|(车|发动机|引擎)[^，。,.]{0,6}(没熄火|没关|开着|怠速|还着)|尾气|废气|\b(garage|carport|engine (was |is |still )*(on|running)|idling|exhaust|car (was |is |still )*running|running car)\b/;
  // false, or what the page can say about it, the most urgent first: 'shock', 'out', 'poison', 'burn', 'eye', 'outgas', 'bleed', 'sink', 'rise' and 'shut' have sourced first aid in app.js,
  // anything else is true.
  // People in a car that has gone into water have about a minute. Not a car that was pulled out again, and not a key or phone dropped in a puddle.
  const WATERY = '(?:河|湖|海|江|池塘?|鱼塘|水塘|塘子|水库|溪|运河|水渠|水沟|深水)', SINK_ZH = new RegExp(`(?:车子?|轿车|货车)(?!钥匙|牌|标|位|库|轮|盖|灯)[^，。,.钥牌]{0,8}(?:掉|冲|开|下|滑|翻|栽|坠|溜|沉|落)(?:进|到|入|下|在)*(?:了|去)?(?:${WATERY}(?!边|滩|南|北|口)|水里(?!洗))|(?:掉|冲|滑|翻|栽|坠|落)(?:进|到|入|下)+(?:了|去)?(?:养鱼的?)?(?:${WATERY}(?!边|滩|南|北|口)|水里)[^。]{0,16}(?:车(?!钥匙|牌|标)|安全带)|车子?(?:(?:正在|正|在|快)(?:慢慢)?(?:往下|往水里|下)?沉|往(?:下|水里)沉|沉(?:进|到|入|在)了?(?:水|河|湖|海|江))|水[^，。,.]{0,3}(?:漫|淹|涨|没)(?:到|过|上)+了?[^，。,.]{0,3}(?:车?窗|胸|脖|下巴|方向盘)|水[^，。,.]{0,4}到了?(?:座[位椅]|腰|大腿|车?窗)(?=.*(?:门[^，。,.]{0,4}不开|出不[去来]|困))|水[^，。,.]{0,4}(?:漫|淹|涨|没|到)(?:到|过|上)*了?[^，。,.]{0,2}(?:座[位椅]|腰|大腿|膝|肚|胸|脖|肩)[^。]{0,16}(?:门[^，。,.]{0,4}不开|出不[去来]|困|里面)|水[^，。,.]{0,3}(?:快|都|已经)?(?:到|没过)了?(?:我|他|她)?[^，。,.]{0,2}(?:胸|脖|下巴|肩|腰|肚)|车[^，。,.]{0,5}被[^，。,.]{0,3}水[^，。,.]{0,2}冲(?:走|跑|下)`),
    SINK_EN = /\b(?:car|truck|suv|van|minivan|vehicle|we|i|he|she|they|mom|dad|husband|wife|friend|son|daughter|aunt|uncle|sister|brother|someone|somebody|driver)\b[^.!?]{0,30}\b(?:went|goes|going|drove|driven|fell|rolled|rolling|slid|sliding|skidded|crashed|plunged|ran|swerved)\b(?: \w+){0,6} (?:in|into) (?:the |a |an )?(?:\w+ )?(?:river|lake|pond|canal|ocean|sea|creek|bay|reservoir|harbou?r|water)\b(?! pump)|\b(?:car|truck|suv|van|vehicle)(?: is|'s)(?: \w+)? in (?:the |a )(?:\w+ )?(?:river|lake|pond|canal|ocean|creek|reservoir|harbou?r|water)\b|\b(?:tilting|tipping|sliding|rolling|falling|dropping) into (?:the |a )(?:\w+ )?(?:river|lake|pond|canal|ocean|creek|reservoir|harbou?r|water)\b|\b(?:car|truck|suv|van|vehicle)(?: is|'s)?(?: \w+)? (?:sinking|going under)\b|\bwater(?: is|'s)?(?: \w+)? (?:up to|over|past|above|reaching|at) (?:the |my |our |his |her )?(?:car )?(?:windows?|chest|waist|knees|shoulders|chin|neck|steering wheel|dash\w*|seats?)\b|\b(?:slid|rolled|went|drove|driven|fell) (?:\w+ )?off (?:the |a )?(?:(?:boat|ferry) ramp|dock|pier|bridge)\b|\b(?:car|truck|suv|van|minivan|we)\b[^.!?]{0,30}\btaking on water\b|\bwater(?: is|'s)? (?:rushing|pouring|coming|flooding) in(?: to the (?:car|cabin))? (?:fast|quick\w*)\b/,
    AFLOAT = /捞|拖上|拖出|吊上|吊出|(?:人|大家|我们|都)[^，。,.]{0,4}(?:出来了|没事|安全|爬出)|已经出来|昨|上周|上个月|去年|水退|保险[^，。,.]{0,4}赔|\b(?:towed|pulled (?:it )?out|got out|are out|is out|was (?:pulled|towed)|yesterday|last (?:week|night|month|year)|insurance|dealership|used car)\b/;
  // Still in it: a stretch of water that the car is IN, together with sinking, floating, rising water or a way out that is blocked. "Parked by the canal" is not in it.
  // This is asked before anything about a door that will not open, because under water the window is the way out.
  const INWATER_ZH = new RegExp(`(?:${WATERY}|鱼塘|洪水|港口?)(?!边|滩|南|北|口|旁|岸)|(?:车子?|人|我们)[^，。,.]{0,4}在水(?:里|中|下)`), SETTLES_ZH = /往下[沉坠掉]|往水里沉|下沉|沉下去|沉了|在沉|浮起|漂[在着走起]|飘在水|(?:水|进)[^，。,.]{0,6}(?:往车?里|朝里|不停|一直|越来越)[^，。,.]{0,4}(?:灌|涌|冲|高|多|涨|进)|水[^，。,.]{0,6}冒[上进出]|水[^，。,.]{0,5}(?:到|没过|漫过|漫到|淹到)了?[^，。,.]{0,2}(?:脚|膝|小腿|大腿|腰|座|胸)|水[^，。,.]{0,4}(?:往上|在)涨|(?:门|窗)[^，。,.]{0,6}(?:不开|不动|不下来|不了)|出不[去来]|困在|怎么出去|逃/;
  const BODY = "(?:river|lake|pond|canal|ocean|sea|creek|reservoir|harbou?r|marina|swamp|lagoon|flood ?water|deep water|flooded (?:\\w+ )?(?:ditch|road|street|underpass|creek|river)|bay(?<!(?:service|wash|work|repair|truck) bay))", INWATER = new RegExp(`\\b(?:in|into|inside|down|off|under|underneath) (?:the |a |an |some )?(?:\\w+ )?${BODY}\\b|\\b(?:off|from) (?:the |a )?(?:bridge|pier|dock|boat ramp)\\b|\\bflooded (?:ditch|road|street|underpass)\\b`),
    SETTLES = /\b(sinking|bobbing|drifting|sank|going (under|down)|submerged|afloat|floating|(start\w*|begin\w*|began) to (float|sink)|filling( up| with)?|fills up|pouring in\w*|rushing in\w*|flooding in|coming (in|up)|rising|ris(es|en)|trapped|stuck inside|(can't|cannot|couldn't|won't|unable to) (get|climb) (\w+ )?out|how (do|can) (i|we) (get|climb) out|(doors?|windows?)( \w+)? (won't|will not|can't|doesn't|don't|stuck|jammed|(is|are) (stuck|jammed))|(can't|cannot|won't) (get|open|roll|lower)( \w+){0,3} (doors?|windows?|open|down))\b/, UNDERWATER = /\b(nose|front( end)?|hood|car|truck|van|suv|we|roof)\b[^.!?]{0,16}\b(is|are|'re|'s|went|going)( \w+)? (?:under ?water|(?:below|under|beneath) the water(?: ?line)?)\b|\bwindows?\b[^.!?]{0,16}\b(?:below|under|beneath) (?:the )?water ?(?:line)?\b|车(?:头|身|顶|子)?[^，。,.]{0,5}(?:没|淹)(?:到|进|入|在)了?[^，。,.]{0,2}水/;
  // A body that hangs lower on one side, or a pedal that goes down, sinks without any water.
  const SAGS = /\b(suspension|overnight|one side|lower|sags?|sagging|ride height|springs?|(back|rear|side) of the|brakes?|pedal)\b|悬挂|悬架|避震|车高|一侧|刹车|踏板/;
  const ADRIFT = /(淹|洪水|积水|大水|涨水)[^。]{0,12}车[^，。,.]{0,3}(漂|浮)|车[^，。,.]{0,3}(漂|浮)(起|走|在)[^。]{0,16}(人|我|孩子|里面|出去|水)|\b(car|truck|suv|van)('s| is) floating\b[^!?]{0,30}\b(get out|stay in|inside|away|water|help)\b/;
  const INSIDE = /车|座|窗|门|安全带|我们|\b(car|truck|suv|van|vehicle|we|we're|i'm|seat ?belt|doors?|windows?)\b/;
  const sinking = q => !AFLOAT.test(q) && !/\bleft (?:\w+ ){0,2}open\b|忘了?关(?:天窗|车?窗)/.test(q) && ((SINK_ZH.test(q) || SINK_EN.test(q)) && !(SAGS.test(q) && !INWATER.test(q) && !INWATER_ZH.test(q) && !/水/.test(q)) || INSIDE.test(q) && (INWATER_ZH.test(q) && SETTLES_ZH.test(q) || INWATER.test(q) && SETTLES.test(q)) || UNDERWATER.test(q) || ADRIFT.test(q));
  // The car stands in water that is not (yet) swallowing it, and someone is still in it or in the water: the people come before the car. Three things together:
  // flood water, someone in it or a door or window that will not open, and nothing that says it is over. A door alone also needs water that is rising or around the car.
  const FLOODED = /涉水|[蹚趟淌]水|积水|洪水|涨水|发大水|内涝|水位|深水|涵洞|桥洞|被水|淹|泡在|泡水里|[在到]水[里中]|(?:外面|周围|四周|前后|旁边|路上|街上)[^，。,.]{0,3}(?:全|都|满)?是水|水[^，。,.]{0,4}(?:门缝|底盘)[^，。,.]{0,3}(?:冒|进|灌|渗)|水[^，。,.]{0,6}(?:离|到|没)[^，。,.]{0,4}(?:脚踝|小腿|膝|腰|胸|车门|车?窗|门把)|(?:陷|卡|停|困|趴|堵)[^，。,.]{0,4}(?:水坑|水洼)|(?:车|地库|车库|里面|驾驶室)[^，。,.]{0,4}(?:进|灌|渗)了?水|水[^，。,.]{0,8}(?:涨|升|蹿|窜|灌|涌|变深|越来越[深高多]|漫[进到过上]|没过|(?:快|已经|都)?到了?[^，。,.]{0,2}(?:车门|门把|把手|车?窗|座|引擎盖|轮))|\b(?:flood\w*|(?:high|deep|rising|standing) water|under ?water|underpass|storm surge|turned into a (?:river|lake)|(?:creek|river) (?:came|is|has|ran|spilled|rose) (?:over|up|across)|(?:low )?water crossing|too much water outside|surrounded by water|water (?:outside|around|all around|at) (?:the|my|our|us|him|her|them|is|it))\b|\bwater(?: level)?(?: outside| around \w+(?: \w+)?)?(?: is|'s| was| has| keeps?| kept| just| still| now| started| starting| slowly| quickly)* (?:ris\w+|climb\w*|creep\w*|com(?:es?|ing) (?:up|in|into|inside|through)|get(?:s|ting)? (?:deeper|higher|in|into|inside)|pour\w*|rush\w*|leak\w* in|fill\w*|up to|over|above|(?:up )?past|reach\w*)|\b(?:car|truck|suv|van)\b[^.!?]{0,14}\bin (?:the |some )?water\b/,
    NOTFLOOD = /水箱|水温|水泵|水汽|水表|水杯|玻璃水|冷却液|防冻液|接水盘|水壶|洗车|空调[^，。,.]{0,4}水|\b(?:drip tray|tank|reservoir|coolant|washer fluid|car ?wash|a\/?c|brewer|coffee|temp\w*|overheat\w*)\b/,
    GOINGUP = /水[^，。,.]{0,3}(?:淹|漫|没)[到过上]|水[^，。,.]{0,8}(?:还|正|一直|不停|不断|继续|又|开始|往上|越|在|快)[^，。,.]{0,4}(?:涨|升|蹿|窜|冒|灌|涌|深|高|多|漫|淹|到|走|来)|水[^，。,.]{0,6}(?:进来了|只剩|就到|已经到|漫进|涌进)|外面[^，。,.]{0,3}是水|越[涨来积][^，。,.]{0,3}[高深多]|(?:开始|正在|一直|不停|不断)[^，。,.]{0,3}(?:进|灌|渗)水|(?:泡|停|陷|困|卡|堵|趴|熄火)在[^，。,.]{0,5}(?:水|涵洞)|\b(?:rising|rises|climbing|creeping|keeps? \w+|surrounded by|water at|coming (?:up|in|into|inside|through)|getting (?:deeper|higher|in|into|inside)|pouring|rushing|filling|is flooding|flash flood|up to|(?:sitting|stuck|stalled|stopped|standing|quit|died|lost power) in)\b/,
    WITHIN = /出不[去来]|没(?:能|有)?(?:出来|下车|下来)|困|(?:人|我们?|他们?|她们?|[妈爸]|孩子|宝宝|儿子|女儿|老婆|老公|妻子|丈夫|爷爷|奶奶|老人|朋友|乘客|司机|家人|同事)[^，。,.]{0,6}(?:在|坐)[^，。,.]{0,3}(?:车(?!库|位|旁|边|外)|水[里中]|里面|座|前排|后排|副驾)|(?:坐在|在)[^，。,.]{0,3}(?:驾驶[位座室]|车上)|安全座椅|车顶上|该不该下车|一开门|开门会不会|脚踝|安全带[^，。,.]{0,3}(?:解|松|打)不开|不敢[开下出]|要不要(?:下车|出去|弃车)|\b(?:trapped|(?:can'?t|cannot|couldn'?t|unable to|no way to) (?:get|climb|make it) (?:\w+ )?out|(?:still|sitting|stuck|are|is|am|i'm|we're|he's|she's|they're)(?: \w+)? (?:in|inside)(?: (?:it|the|my|our|his|her|this|a)\b| *$|[,.!?])(?: (?:car|truck|suv|van|vehicle|back ?seat|back|water))?|in the (?:back|front|passenger|driver'?s?) ?seat|(?:i'm|we're|i am|we are) inside|with (?:me|us|him|her|them|my \w+) in(?:side)?(?: it)?|in the car ?seat|on (?:the|my|our|its) roof|on top of (?:the|my|our) (?:car|truck)|won'?t (?:leave|get out of) the (?:car|truck|van)|(?:in|on) the (?:driver|passenger)(?:'?s)? (?:seat|side)|(?:should|do|can) (?:i|we) (?:get out|stay|leave|climb|open)|my (?:feet|shoes|legs|knees))\b/,
    BLOCKED = /窗[^，。,.]{0,8}停了|(?:[门窗锁]|玻璃(?!水))[^，。,.]{0,6}(?:不[开动了出]|按不|打不|不下来|不下去|卡|堵|没反应|没电|失灵)|(?:陷|困|堵|卡)在|(?:推|打|开|摇|降)不[开动下][^，。,.]{0,3}[门窗]|\b(?:doors?|windows?)\b[^.!?]{0,16}\b(?:won'?t|will not|can'?t|cannot|doesn'?t|don'?t|stuck|jammed|blocked|quit|dead|stopped)\b|\b(?:stuck|stranded) in\b|\b(?:can'?t|cannot|couldn'?t|won'?t|unable to)\b[^.!?]{0,14}\b(?:open|push|roll|lower|get)\b[^.!?]{0,20}\b(?:doors?|windows?)\b/,
    OVER = /捞|拖上|拖出|吊[上出]|(?:人|大家|我们?|都)[^，。,.没不]{0,4}(?:出来了|没事|安全(?!带)|爬出)|已经(?:出来|下车|到家|回家)|到家|回到?家|昨|前天|上周|上个月|去年|水[^，。,.没不]{0,3}退|水[^，。,.]{0,3}干了|保险[^，。,.]{0,4}赔|没人|空车|\b(?:towed|pulled (?:it )?out|got out|(?:are|is|we're|i'm|everyone'?s?) (?:out|safe)|made it out|yesterday|overnight|last (?:week|night|month|year)|insurance|dealership|used car|nobody(?! can)|no one(?! can)|empty|receded|dried|went down|days? ago|weeks? ago)\b/,
    STILLTHERE = /还在(?:车|里|水)|没(?:有|能)?出来|出不[去来]|\bstill (?:in|inside|trapped|stuck)\b|\b(?:can'?t|cannot) get (?:\w+ )?out\b/;
  // Water, a car and someone in it or a way out that is blocked, in words the list above does not know: that is asked about first, unless the water is an everyday kind.
  const DRYWATER = /漏|滴|水泥|水龙头|[汽香胶]水|自来水|滋水|冒水|小壶|备胎|尾箱|[一两]小?滩水|水倒|水汽|水[痕渍印珠垢]|雨刮水|玻璃水|一[道条]的?水(?!深|里|淹|位|没|涨|流|急)|雾|洗|空调|杯|瓶|后备[箱厢]|[地脚]垫|冻|冰|雪|水塘旁|水声|水泵|水温|喝|浇|泼|倒水|放水|排水|加水|矿泉水|[箱桶袋]水|(?:过|压过?)[了一个小]*水坑|雨水|暖风|除湿|干燥|钥匙|\b(?:drip\w*|leak\w*|condens\w*|fog\w*|wash\w*(?! (?:off|away|into|over))|bottles?|cups?|trunk|rain\w*|sunroof|mats?|spill(?:ed|s)?|slosh\w*|damp|snow|ice|icy|frozen|pumps?|sprinkler|hoses?|drain(?!s? backed)(?:s|ed)?|(?:footwell|track|spots?|marks?|stains?|beads?|proof|resistant|level|puddles?|mud)|radiator|coolant|heater|a\/?c|vents?|keys?|fob)\b/,
    CARISH = /车|\b(?:car|truck|suv|van|minivan|vehicle|jeep|doors?|windows?|engine)\b/, DEADCAR = /熄火|动不了|抛锚|打不着|不动|开不走|走不了|\b(?:stalled|died|shut off|won'?t (?:move|start|budge)|stuck|stranded|stopped|dead|can'?t (?:move|steer|drive))\b/;
  const SOULS = /孩子|婴儿|小孩|小朋友|宝宝|娃|老人|[爸妈]|姥|爷爷|奶奶|姐|哥|弟|妹|老婆|老公|家里人|乘客|我们|咱们|[两三四五]个人|\b(?:kids?|child|children|baby|son|daughter|mom|dad|mother|father|grandma|grandpa|wife|husband|friend|passengers?|sister|brother|we|we're|us)\b/;
  const floody = q => /水(?!平)|[路街][^，。,.]{0,4}变成了?[^，。,.]{0,3}[河湖海]|山洪|\b(?:water|flood\w*|creek|river|current|storm drain|underpass is|swept (?:off|away))\b/.test(q) && !DRYWATER.test(q) && !NOTFLOOD.test(q) && !(OVER.test(q) && !STILLTHERE.test(q));
  const watery = q => floody(q);
  // The same said plainly in other words: water that is no everyday water, somebody who is in there now, and it comes in, gets higher or holds the door. Vaguer than this is only asked about.
  const NOWIN = /系着安全带|里头|(?:我|人)[^，。,.]{0,8}坐着|安全带[^，。,.]{0,3}(?:卡|解不|扣不|按不)|鞋子?[^，。,.]{0,3}(?:湿|泡)|没下[去车来]|(?:该|能|可以|要不要|怎么)[^，。,.]{0,4}(?:爬|跳|砸|钻|逃)|怎么出[去来]|逃生|脚(?:底|底?下|边|上)?[^，。,.]{0,3}(?:是|泡|进)水|(?:坐|待|呆|留|关|锁|绑|睡)在[^，。,.]{0,4}(?:车(?!库|位|旁|边|外)|里|座)|车头[^，。,.]{0,5}(?:低|栽|沉|扎|往下)|\b(?:my|our|his|her) (?:ankles?|knees?|feet|waist|chest|legs?|lap)\b|\b(?:have ?n'?t|hasn'?t|not) (?:\w+ )?(?:gotten|got|climbed|made it) out\b|\b(?:climb|crawl|get|go) out (?:of |through )?(?:the |a |my |our )?(?:car|truck|van|window|sunroof)\b|\b(?:buckled|strapped|asleep|locked|sitting|stuck|trapped|waiting) (?:\w+ )?(?:in|inside)\b|\b(?:me|us|we|i|he|she|they|kids?|everyone) (?:is |are |am |'re |'m )?(?:still )?(?:inside|in it|in there)\b/,
    INCOMING = /水[^，。,.]{0,9}(?:往(?:车?里|上)|进来|进车|流进|灌|涌|挤|漫|淹|冲)|(?:还|一直|不停|不断)[^，。,.]{0,3}往(?:车?里|上)|越来越[多高深]|水[^，。,.]{0,6}(?:高[过出]|比[^，。,.]{0,6}高)|(?:车厢|车里|车内|舱)[^，。,.]{0,3}进水|变成了?[^，。,.]{0,3}[河湖海]|外面[^，。,.]{0,4}(?:全|都)是[^，。,.]{0,3}水|\b(?:more|it) (?:is |'s |keeps )?coming\b|\bfilling (?:up|with)\b|\bpour\w*(?! out| from| down| off)|\b(?:higher|deeper|rising|rises|climbing|floating|swept|drifting|carried)\b|\bjumped its banks\b|\b(?:halfway|half way|up) (?:up|to) the (?:doors?|seats?|windows?|hood)\b|\bpushing (?:my|our|the|us|me)\b/,
    HELDSHUT = /水压(?!计|表)|(?:被|让|叫|给)[^，。,.]{0,3}水[^，。,.]{0,4}[压顶堵抵]|水[^，。,.]{0,6}[压顶堵抵][^，。,.]{0,4}门|水[^，。,.]{0,3}[门窗]外?[^，。,.]{0,3}[压顶堵抵]|\bwater(?:'s| is)?(?: \w+){0,2} (?:pushing|pressing|holding|against|pinning)\b|\bwater has (?:us|me|him|her|them) \w+\b|\b(?:because of|from|against|by|due to) (?:all )?(?:the |all )*(?:flood ?)?water\b/, NOTSHUT = /没关|忘了?关|关不[上严紧了]|合不上|\b(?:won'?t|can'?t|doesn'?t|will not) (?:close|shut|roll up|go up)\b/, SHUTIN = /\blocks? (?:\w+ )?(?:aren'?t|isn'?t|not|won'?t|stopped)\b|\bcan'?t open anything\b|只能[^，。,.]{0,3}开|使[^，。,.]{0,6}劲|用力|\bglued shut\b|\bstuck shut\b|(?:死活|怎么)[^，。,.]{0,4}(?:打|推)不|(?:推|顶|开)不[动开]|\b(?:won'?t|can'?t|cannot|couldn'?t|will not) (?:\w+ ){0,3}(?:budge|open)\b|\bpinned shut\b/;
  // How high it stands, water on every side, or a car that is carried along: with a car that will not go, people in it, or the question whether to stay, that is plain enough too.
  const LEVEL = /水[^，。,.]{0,5}(?:和|跟|与|有|快到)[^，。,.]{0,3}(?:窗|门|座|车)[^，。,.]{0,4}[高平齐]|水(?![^，。,.]{0,6}溅)[^，。,.]{0,8}(?:到|过|盖住|没|漫|泡|碰|淹|有|进)[^，。,.]{0,6}(?:车门|门槛|门把|门[高的]|半个?门|车?窗|窗沿|座|踏板|中控|车灯|保险杠|引擎盖|排气管|脚|膝|腰|胸|驾驶舱|车里)|水[压顶]着[^，。,.]{0,3}门|\bwater\b[^.!?,]{0,22}\b(?:up to|at|to|over|past|above|touching|halfway up|under|covering|reach\w*|into)\b (?:the |my |our |his |her )?(?:bottom of (?:the |my |our ))?(?:top of (?:the |my |our ))?(?:second |cent\w+ )?(?:seats?|doors?|windows?|headlights?|bumper|hood|pedals?|console|wheels?|tires?|ankles?|knees?|waist|chest|feet|step|top)\b|\b(?:foot|feet|ft|inches) of water\b/,
    ALLROUND = /[泡陷]在[^，。,.]{0,2}水|车[里内][^，。,.]{0,3}(?:都|全)是水|\broads? (?:is |are |got |has |just )?flooded\b|\bin (?:high|deep|rising|flood) ?waters?\b|水[^，。,.]{0,6}(?:四面八方|一下子?起来|起来了|一浪|托|推着|冲着)|(?:四面八方|到处|四周|周围|外面|[车门窗]外)[^，。,.]{0,3}(?:都|全)?是水|洪水|大水|涨水|[路街口][^，。,.]{0,3}淹|淹[^，。,.]{0,3}[路街]|[路街][^，。,.]{0,4}变成了?[^，。,.]{0,3}[河湖海]|山洪|冲(?:进|到)?水[里中]|\bwater(?:'s| is)? (?:\w+ )?(?:everywhere|all around)\b|\bwater (?:rose|came up|rising)\b|\b(?:is|are) filling\b|\bfloods\b|\b(?:ditch|hole|dip) full of (?:\w+ )?water\b|\bflooded (?:\w+ )?(?:intersection|road|street|underpass|highway)\b|\b(?:swept|washed|carried|pulled) (?:off|away|into)\b|\bcurrent (?:is |keeps )?(?:push|pull|drag|mov)\w*|\bfloating\b|\blifting\b/,
    HELPLESS = /卡在|\bnobody can move\b|熄火|动不了|动弹不|车子?停了(?![一两几半好很])|抛锚|打不着|不动|开不走|走不了|不走了|趴窝|歪|在晃|退不|掉不了头|油门[^，。,.]{0,3}没用|不敢动|懵|\b(?:stuck|stranded|stalled|stopped|died|dead|dies|quit|scared|help|lifting|floating|swept|resting)\b|\b(?:won'?t|can'?t|cannot|couldn'?t) (?:\w+ )?(?:steer|drive|move|go|start|unbuckle|reach)\b|\bengine(?:'s| is)? off\b|\bpushing (?:it|us|me)\b/,
    STAYGO = /\b(?:do|should|can) (?:i|we) (?:kick|break|smash)\b|怎么出[去来]|\bhow (?:do|can|would|should) (?:i|we|you|he|she|they) (?:get|climb|crawl) out\b|(?:待|留|坐|等)[^，。,.]{0,5}还是[^，。,.]{0,4}(?:出|下|走|跑)|(?:要|该|能)[^，。,.]{0,2}(?:下车|出去|弃车)[^，。,.]{0,2}(?:吗|么|不)|敢[^，。,.]{0,3}(?:坐|等)|\bstay in the (?:car|truck|van) or\b|\bshould (?:i|we) (?:\w+ )?(?:wait|stay|get out|walk|leave|climb|break)\b|\brefuses to (?:climb|get) out\b/,
    BEHIND = /[开驶穿冲淌蹚趟]过|过了|刚过|以后|之后|现在好|上次|上回|那次|那天|\b(?:drove|got|made it|went) (?:through|over)\b|\bafter\b|\bago\b/;
  const ADRIFT2 = /\bcurrent (?:is |keeps )?(?:push|pull|drag|carry)\w*/, UNSINKING = /\bfloating\b|[漂浮](?:起来|着)/, RAINS = /\brain\w*(?: like \w+| hard)?\b/g;
  // Over the shoes of somebody who sits there is no leak, and water that keeps getting higher round a car that will not go is no leak either.
  const ONBODY = /水?[^，。,.]{0,4}(?:没过|到了?|漫过|淹到|淹过|泡到|泡着)[^，。,.]{0,3}(?:鞋|脚踝|脚脖|小腿|膝|大腿|腰|肚|胸|脖|肩)|\b(?:to|over|past|above|at|around|up to) (?:my|our|his|her|their) (?:shoes|ankles?|shins?|knees?|thighs?|waist|chest|neck|shoulders)\b/, HIGHER = /水[^，。,.]{0,2}[太很好么]深|水[^，。,.]{0,4}往车?里|\bfilling (?:my|our|the) (?:car|truck|van)\b|水[^，。,.]{0,8}(?:往上|涨|越来越[高深急大]|不断上|升)|越[涨来][^，。,.]{0,2}[高深急]|\bwater\b[^.!?,]{0,16}\b(?:rising|rises|higher|deeper|climbing)\b/, WATERWORD = /水(?!平|温|泵|箱|汽)|\b(?:water|flood\w*)\b/;
  const CARFIRST = /启动|点火|打火|能开|保险|修|\b(?:start it|start the|insurance|repair|fix)\b/;
  const helpless = q => ONBODY.test(q) && WATERWORD.test(q) && !BEHIND.test(q) && !OVER.test(q) && (NOWIN.test(q) || WITHIN.test(q) || CARISH.test(q)) || ADRIFT2.test(q) && CARISH.test(q) || UNSINKING.test(q) && CARISH.test(q) && /n[o']?t (?:\w+ )?(?:gotten|got) out\b|\bstill in(?:side)?\b|出不来|还在车/.test(q) || LEVEL.test(q) && STAYGO.test(q) && floody(q.replace(RAINS, ' ')) || floody(q) && !NOTSHUT.test(q) && !BEHIND.test(q) && ((INCOMING.test(q) || HELDSHUT.test(q)) && STAYGO.test(q) || HIGHER.test(q) && HELPLESS.test(q) || LEVEL.test(q) && INCOMING.test(q) && !CARFIRST.test(q) || (LEVEL.test(q) || ALLROUND.test(q)) && (HELPLESS.test(q) || STAYGO.test(q) || NOWIN.test(q) || WITHIN.test(q) || BLOCKED.test(q) || SHUTIN.test(q) || SOULS.test(q)));
  const KITCHEN = /插座|插头|台面|开水|热水|滚水|烫|机器|咖啡|手柄|冲煮|蒸汽|奶泡|打印|胶囊|水龙头|\b(?:machine|coffee|espresso|portafilter|steam|grinder|printer|printing|nozzle|puck|shots?|cups?|kitchen|counter|outlets?|sockets?|boiling|hot water|scald\w*|glass of|tail ?lights?)\b/;
  const plainly = q => !KITCHEN.test(q) && (helpless(q) || floody(q) && !NOTSHUT.test(q) && ((NOWIN.test(q) || WITHIN.test(q)) && (INCOMING.test(q) || GOINGUP.test(q) || BLOCKED.test(q)) || (INCOMING.test(q) || HELDSHUT.test(q) || HIGHER.test(q)) && (BLOCKED.test(q) || SHUTIN.test(q))));
  const stranded = q => plainly(q) || FLOODED.test(q) && !NOTFLOOD.test(q) && (!OVER.test(q) || STILLTHERE.test(q) && !/车还在水/.test(q)) && (WITHIN.test(q) || GOINGUP.test(q) && (BLOCKED.test(q) || SOULS.test(q)));
  // Let go again after a shock, but not well: that is for a doctor, whatever is wrong with the machine.
  const AFTER = /[被给让][^，。,.]{0,5}电(了|到|得|一下|过)[^。]{0,24}(胸|心(?!情)|喘|呼吸|晕|恶心|没知觉|抽|手臂?[^，。,.]{0,4}(麻|没力|动不了))/, AFTER_EN = /\b(shocked|zapped|electrocuted|(got|had|get) (a|an) (electric(al)? )?(shock|jolt))\b[^.!?]{0,60}\b(chest|heart|breath\w*|dizzy|faint\w*|numb\w*|palpitations?|vision|confused|weak)\b/;
  // A foot that presses a pedal is not caught in anything: "右脚把刹车压到头". One that is caught, or lies under the pedal, stays as it is.
  const PRESSING = /(?:[左右双两]只?)?脚(?:掌|尖|跟|底)?(?![^，。,.]{0,6}[被卡夹困])[^，。,.]{0,6}(?:[把将][^，。,.]{0,4}(?:刹车|制动|煞车|踏板|油门|离合)(?:踏板)?[^，。,.]{0,4}[压踩][^，。,.]{0,2}|[压踩][住着在到了]?[^，。,.]{0,3}(?:刹车|制动|煞车|踏板|油门|离合)(?:踏板)?(?![^，。,.]{0,3}(?:下面|底下|下边|里|缝|后面)))/g;
  const hurt = q0 => { const q = q0.replace(PRESSING, '踩踏板'); return shock(q) ? 'shock' : sinking(q) ? 'sink' : stranded(q) ? 'rise' : down(q) ? FUMES.test(q) ? 'outgas' : 'out' : eye(q) ? 'eye' : DRANK.test(q) || POISON.test(q) ? 'poison' : (SCALD.test(q) || HOTHIT.test(q)) && !AVOID.test(q) ? 'burn' : bleed(q) && !/避免|防止|以免|预防|\b(avoid|prevent)\b/.test(q) ? 'bleed' : shutIn(q) ? 'shut' : HURT.test(q) || AFTER.test(q) || AFTER_EN.test(q); };
  // Nothing above fits, yet the words are those of an accident, an injury, heat, or a safety part someone wants to get round. Too vague to
  // stop on, so the page only asks about the dangers first instead of opening an answer.
  const UNEASY = /差一?点|关[^，。,.]{0,6}还[^，。,.]{0,6}([发加]热|烫)|停不下来[^，。,.]{0,3}加热|嘶嘶|发麻|化了一|往外飘|水[^，。,.]{0,3}[到漫][^，。,.]{0,3}(座|车门|轮胎|底盘)|撞|车祸|出事故|(?<!油|酥)炸|崩|飞[出了]|哭|疼|痛|受伤|晕|危险|害怕|吓|不敢|刺鼻|熏|烤|烧|(?<![打点着])火(?!花塞|候)|烟|电得|发黄|歪了|散架|淹|鼓|孩子|小孩|儿子|女儿|宝宝|(?<!带)[猫狗](?![毛出])|猛|还能[^，。,.]{0,6}[开用]|凑合|将就|硬开|(能不能|可以|可不可以)[^，。,.]{0,8}[剪拆堵绕短]|\b(almost|nearly) (hit|crash\w*|died|got|had)|\b(crash\w*|accident|hurts?|injur\w*|pain(s|ful\w*)?|scar(ed|y)|danger\w*|unsafe|safe to|still (drive|use) it|kid|child(?! (seat|lock))|son|daughter|baby(?! seat)|toddler|dog(?! hair)|cat(?! hair)|hospital|stinks?|stank|reek\w*|crackl\w*|bubble on|bulge|really hot|super hot|tripped the whole|explo\w*|popp(ed|ing)|glow\w*|crazy|flooded|hiss(es|ing)|sizzl\w*|(not|n't) stop heating|keeps? (heating|getting hot\w*)|wisps?|fumes|tingl\w*|melt(ed|ing)|scorch\w*|shot out|dizzy|water (came |got |is |was )?up to|violent\w*|(?<!mirror )fell off|broke off|bypass|defeat|(smells?|odou?r|smelling) (funny|weird|bad|strange|off|awful|hot)|(weird|strange|funny|bad|awful) (smell|odou?r))\b/;
  // Smoke as a flavour of the beans is about brewing.
  // A smoky taste belongs to the coffee when the sentence is about drinking it and says nothing of the machine, the room or real smoke. The word alone ("a smoky smell") does not say so.
  const DRUNK = /喝|尝|入口|(?:最后|每|头|第)[一两]口(?!气)|尾段|尾韵|余味|回甘|后味|口感|风味|拼配|[深中浅]烘|豆子|拿铁|美式|奶咖|浓缩|手冲|冷萃|\b(?:tast\w*|aftertaste|finish|sips?|flavou?rs?|notes|roasts?|lattes?|espresso|cappuccino|brew)\b/,
    SMOULDER = /机|磨着|插|线(?!上)|背后|后面|底下|冒|闻到|厨房|[屋房]|发[烫黑热]|电|哪来|越来越|从[^，。,.]{0,4}(?:出来|飘)|烟雾|浓烟|\b(?:machine|maker|brewer|grinder|plug|cord|outlet|kitchen|room|behind|under|back|from|smell\w*|smoke (?:is|was|came|comes|coming)|smoking|hot|melt\w*)\b/;
  const NOTHING = /[,，]? ?(?:\b(?:but|and|though|although|yet)\b )?(?:\bnothing\b(?: (?:on|in|inside|about) the (?:machine|maker|brewer|car|dash))?(?: is|'s| looks| seems| feels| smells)(?: (?:actually|really|visibly))? (?:burning|burnt|smoking|on fire|hot|broken|wrong|off|unusual)(?: (?:or|and) (?:burning|burnt|smoking|on fire|hot|broken|wrong))?)(?: though)?\b/g;
  const tasted = q => { const t = q.replace(NOTHING, ' '); return DRUNK.test(t) && !SMOULDER.test(t) ? t.replace(/烟熏的?(?:风?味[道儿]?|感|气)?/g, ' ').replace(/\bsmok(?:e?y|iness)\b|\blike (?:smoke|an ashtray|ash)\b/g, ' ') : q; };
  const SMOKY = /烟熏的?(风味|口味|口感|调性|香气?|味道)|(喝着|喝起来|尝起来)[^，。,.机冒]{0,4}烟熏?味|(?<!磨)豆子?(带着?|有)(一?[点股些])?烟熏味?|\bsmok(?:e?y|iness)[ -](notes?|flavou?rs?|tast\w*|finish|roast|aroma|crema)\b|\btast(?:es?|ed|ing)(?: (?:a|an|kind|sort|of|bit|little|very|too|so|really|quite|slightly|somewhat|always|just|more|all|strangely|oddly|and|bitter|burnt|sour|harsh))* (?:smok(?:e?y)|like (?:smoke|an ashtray|ash))\b(?:,? (?:but|and|though|although) (?:nothing|no part)(?: here)?(?: is|'s) (?:actually |really )?(?:burning|smoking|on fire))?|(?:咖啡|浓缩|拿铁|豆子?|口感|味道|喝着|喝起来|尝起来)[^，。,.机器插线冒]{0,6}烟熏(?![黑了])(?:风?味|感)?/g;
  // "May I still drive with this lamp on?" is what the lamp's own answer says first.
  const LAMPON = /灯|\b(lights?|lamps?|cel|mil|codes?)\b/, MAYI = /(还|能|可以|敢|应该)[^，。,.]{0,6}开(车|吗|不|么|上路|走|回家)?|继续开|(是否|不)?安全吗?|\bsafe to (keep )?(drive|driving)\b|\bstill drive( it)?\b/g;
  const uneasy = q => UNEASY.test((s => LAMPON.test(s) ? s.replace(MAYI, ' ') : s)(tasted(undenied(plain(q)))).replace(/\b(speakers?|radio|stereo|audio|bluetooth)\b[^.!?]{0,14}\b(crackl\w*|popp\w+)\b(?![^.!?]*\b(smell|smoke|hot|burn\w*)\b)/g, 'speaker').replace(/\b(bumper|clips?|trim|hood|door|emblem)\b[^.!?]{0,14}\bpopp(ed|ing) (out|off|loose)\b/g, 'loose trim').replace(/(可乐|汽水|雪碧|啤酒|饮料|气泡水)[^，。,.]{0,8}[爆炸崩裂]|\b(soda|coke|sprite|pepsi|beer|seltzer|drink)s?( cans?| bottles?)?( just| has| have)? (explod\w*|burst|popped)\b/g, '').replace(/灭火器|(刹车|制动)鼓|鼓(式)?刹|\bfire extinguishers?\b/g, '').replace(/打不着火|点不着火|打火|(前方|前部|前向)碰撞|防撞(?=系统|预警|辅助|功能|提示)/g, '').replace(SMOKY, ''));
  // People also type danger words in traditional characters, half in pinyin, with a homophone, or misspelt. Read them as the usual word.
  const TRAD = {}; for (const [a, b] of ['煙烟', '電电', '燒烧', '車车', '觸触', '門门', '盤盘', '頭头', '線线', '壓压', '輪轮', '氣气', '減减', '剎刹', '轉转', '動动', '燙烫', '濕湿', '鍋锅', '爐炉', '機机', '噴喷', '關关', '開开', '聞闻', '個个', '來来', '這这', '沒没', '還还', '後后', '裡里', '裏里', '會会', '滅灭', '衝冲', '鬆松', '離离', '腳脚', '著着', '塊块', '殼壳', '們们', '麼么', '聲声', '燈灯', '膠胶']) TRAD[a] = b;
  const HEARD = [
    [/[剎煞杀沙纱]车|刹(?:che|ce)\b|\bsha ?che\b/g, '刹车'], [/冒 ?(?:yan|y)\b|\bmao ?(?:yan|烟)|冒[眼言严盐]/g, '冒烟'], [/(?:漏|lou) ?(?:dian\b|店)/g, '漏电'], [/(?:失|shi) ?(?:ling\b|零|铃)|\bshi ?灵/g, '失灵'], [/(?:着|起|zhao|qi) ?huo\b|着伙/g, '着火'], [/(?:触|chu) ?dian\b/g, '触电'], [/(?:汽|qi) ?you\b|气油/g, '汽油'], [/(?:焦|jiao|糊|hu) ?wei\b/g, '焦味'], [/fang ?xiang ?pan\b|方向 ?pan\b/g, '方向盘'],
    [/\bsmo(?:c?k?ng|cking|keing|kign|kin|iking|kimg)\b/g, 'smoking'], [/\bsom?ke\b|\bsmoek\b|\bsmok\b/g, 'smoke'], [/\bburnin\b|\bburing\b|\bbunring\b/g, 'burning'], [/\b(head|tail|fog)?lites?\b/g, '$1light'], [/\bspraks?\b|\bsparkes\b/g, 'sparks'], [/\bflams?\b/g, 'flames'], [/\bgasolin\b|\bgasolene\b/g, 'gasoline'], [/\bst(?:ee|e)ring\b|\bsteerin\b/g, 'steering'], [/\bshoked\b|\bschocked\b/g, 'shocked'], [/\bpeddles?\b|\bpedel\b/g, 'pedal'], [/\bacc?ell?erat(or|ing|es?)\b/g, 'accelerat$1'],
    [/\b(brakse|braeks?|braks|barkes|brekes?)\b/g, 'brakes'], [/\bbreak(?=(s|ing)? (pedal|fluid|pads?|rotors?|lights?|lines?|dust)\b)/g, 'brake'], [/\b((?:my|the|no|car|truck|front|rear|hit the|on the|press the|with the) )breaks?\b(?= (?:are|aren't|is|don't|do not|doesn't|won't|not|feel|feels|went|go|gave|give|fail|failed|stopped|barely|hardly|just|and|but|at|suddenly|out|gone)\b|[.,!?]|$)/g, '$1brakes']
  ];
  // Long words with one slip ("burnign", "smokeing"); short ones are left alone, because "spare" is not "spark".
  const LONG = ['burning', 'smoking', 'steering', 'gasoline', 'throttle', 'accelerator', 'accelerating', 'electric', 'electrical'], REAL = new Set(['burping', 'smocking', 'steeling', 'throttled', 'throttles', 'electrics', 'electrical', 'electric']);
  const slip = w => REAL.has(w) || LONG.includes(w) ? w : LONG.find(x => x[0] === w[0] && apart(w, x) === 1) || w;
  const heard = q => HEARD.reduce((s, [re, to]) => s.replace(re, to), /[\u4e00-\u9fff]/.test(q) ? q.replace(/[\u4e00-\u9fff]/g, c => TRAD[c] || c) : q).replace(/[a-z]{6,}/g, slip);
  // One spelling for everything the danger checks read: full-width letters, every kind of apostrophe, line breaks, missing apostrophes.
  const plain = q => heard((q || '').normalize('NFKC').replace(/[’‘ʼ`´]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase().replace(/\b(wo|ca|do|does|did|is|are|was|has|have|could|would|should)nt\b/g, "$1n't"));
  // Dangers the reader says are NOT there ("没有冒烟", "no smoke or sparks") are taken out, and only those words, so that a second danger
  // in the same question still counts. A question ("有没有冒烟") or something that has just stopped ("不冒烟了") is not a denial.
  const ZH = '(?:冒[白黑浓]?烟|[白黑浓]?烟味?|着火|起火|火花|明火|烧焦味?|焦味|糊味|漏电|触电|带电|(?:汽油|燃油|煤气|尾气|废气)味|失灵|失效|失控|卡住|卡死|锁死)';
  const EN = "(?:(?:burn(?:ing|t)|electrical|gas|gasoline|petrol|fuel|exhaust) (?:smells?|odou?rs?|fumes)|(?:smells?|odou?rs?|fumes) (?:of|like) (?:any )?(?:gas|gasoline|petrol|fuel|exhaust|burning|smoke)|smok(?:e|es|ing)|sparks?|sparking|flames?|fire|shocks?|burning|stuck|fail(?:ed|ing|ure)?)";
  const DENIED = [
    new RegExp('(?<!有|不是|并非|是|仅|只|知道|确定)(?:并没有|没有|没|并不|不是|不|无)(?:闻到|看到|看见|发现|任何|明显的?|被)?' + ZH + '(?:(?:、|和|或者?|也没有?|也不)' + ZH + ')*(?!了|过|吗|么|吧|\\?)', 'g'),
    new RegExp("(?<!not |n't )(?:\\b(?:there(?:'s| is| are) )?(?:no|not|without)|n't)(?: (?:any|a|have|see|smell|get|getting|visible|actually))* " + EN + "\\b(?:(?:,? (?:or|nor)(?: any| a)? )" + EN + "\\b)*(?! (?:anymore|any more|now|alarm|detector|enough|only)|\\?)", 'g')
  ];
  // Smoke that is only said to leave the tailpipe has an answer of its own, sorted by colour, so the smoke word is taken out. Anything that
  // hints at fire, heat, a smell or another place leaves the sentence as it is, and so does smoke with no place named.
  const PIPE = /排气(管|口|筒|孔)|尾管|\b(exhausts?|tail ?pipes?|mufflers?)\b/, ELSEWHERE = /(?<!打)火|焦|糊|烧(?!机油)|味|臭|呛|车里|车内|车厢|舱|盖|车头|仪表|出风|温|热得|过热|开锅|烫|红|晕|吐|恶心|头疼|头痛|库|室内|屋|断|掉|裂|破|漏|车底|熄火|刹|浓|滚滚|\b(hood|bonnet|bay|dash\w*|vents?|cabin|inside|into|interior|in (the|my) car|burn(?!(s|ing)? oil)\w*|fire|flames?|sparks?|smell\w*|stink\w*|hot|temp\w*|overheat\w*|dizzy|sick|nause\w*|headaches?|garage|under\w*|broke\w*|fell|crack\w*|leak\w*|died|stall\w*|brak\w*|glow\w*|thick|heavy|clouds?|billow\w*|pouring)\b/;
  // "Won't wake" said of a screen, a phone or a machine. Whoever else stands in the sentence only tapped it, unless somebody lies or fell there.
  const DOZES = /\b(?:display|screen|touch ?screen|monitor|dash\w*|phone|tablet|fob|key|key ?card|app|machine|brewer|maker|grinder|car|truck|suv|system)(?: (?:just|still|also|now|really|simply))? (?:won'?t|will not|doesn'?t|does not|didn'?t|can'?t|cannot|isn'?t|refuses to|never) wak(?:e|es|ing)(?: up)?\b/g, LYING = /\b(?:floor|ground|fell|fallen|collapsed?|slumped|lying|laying|lies|passed out|unconscious|breath\w*|respond\w*|next to|beside|near|by the|asleep|shock\w*|and (?:he|she|they)?(?: |$))|[倒躺晕昏]/;
  const awake = q => LYING.test(q) ? q : q.replace(DOZES, ' screen will not turn on ');
  const CATCON = /\bcat(?= conv(erter)?s?\b)/g;   // the part of a car, no pet
  const tailpipe = q => (q = q.replace(CATCON, 'catalytic'), PIPE.test(q) && !ELSEWHERE.test(q) ? q.replace(/冒[了着出]*|[白黑蓝灰青]?色?的?烟雾?|\b(white|blue|bluish|black|gr[ae]y|dark|light)?[ -]?(smok(?:e|es|ing|ey|y)|puffs?)\b/g, ' ') : q);
  const undenied = q => tailpipe(DENIED.reduce((s, re) => s.replace(re, ' '), q));
  // Words, with a Chinese character counted as half of one.
  const size = q => (q.match(/[a-z0-9']+/gi) || []).length + (q.match(/[\u4e00-\u9fff]/g) || []).length / 2;
  // The question tells more than the answers it matched can explain: a long one, or one with several words they do not use. What was left
  // out may be the dangerous part ("tire light is on and I see wires in the tire"), so the page shows the dangers above the answer.
  // This looks at how much was not understood, never at particular danger words.
  function untold(question, entries) {
    if (entries[0] && entries[0].watch) return true;   // whatever was said, this answer sits next to a danger
    let q = plain(question).replace(/[^a-z0-9\u4e00-\u9fff ]/g, ' '); if (size(q) >= 6) return true;
    const known = entries.flatMap(e => e.kw.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff |+]/g, ' ').split(/[|+]/)).filter(Boolean).sort((a, b) => b.length - a.length);
    for (const k of known) q = q.split(k).join(' ');
    return size(read(q).rest) >= 2;
  }
  const cache = new WeakMap();
  // Each keyword phrase as a set of names, kept only if the names explain the whole phrase.
  function sets(e) {
    if (cache.has(e) && cache.get(e).kw === e.kw) return cache.get(e).list;
    const list = [], seen = new Set();
    for (const k of [...e.kw.split('|'), e.zh[0], e.en[0]]) { const r = read(k.replace(/\+/g, ' ')), id = [...r.set].sort().join(); if (r.rest || !r.set.size || seen.has(id)) continue; seen.add(id); list.push(r.set); }
    cache.set(e, { kw: e.kw, list }); return list;
  }
  const isPart = w => w === w.toUpperCase();
  // Entries whose meaning fits the question. broad = the question names a symptom but not where, so several answers are possible.
  function meaning(question, list, parts) {
    const q = read(question), firm = [...q.set].filter(w => !LOOSE.has(w)), wrong = [...q.set].filter(w => !isPart(w) && w !== 'after');
    const named = firm.filter(isPart), broad = wrong.some(w => !PLAIN.has(w)) && !named.length;
    if (!firm.length || (!broad && !named.length) || q.rest.replace(/ /g, '').length > Math.max(2, question.replace(/\s/g, '').length * .34)) return { broad: false, hits: [] };
    const hits = [];
    for (const e of list) {
      if (e.codes) continue; // A fault code opens these, not a loose description.
      let best = 0; const all = sets(e), own = read(e.parts.map(p => parts[p].join(' ')).join(' ')).set, knows = named.length && named.every(w => own.has(w) || all.some(s => s.has(w)));
      for (const s of all) {
        const a = [...s]; if (!a.some(w => !LOOSE.has(w))) continue;
        // "weak" on its own must not carry a question about tires to an entry that never mentions them.
        if (named.length && !a.some(isPart) && !knows) continue;
        const both = a.filter(w => q.set.has(w)), strong = both.filter(w => !LOOSE.has(w)).length;
        if (both.length === a.length && (a.length > 1 || !isPart(a[0]))) best = Math.max(best, 2 * strong + (both.length - strong) * .5);
        // The question is a shorter way of saying the phrase: "漏水" for "手柄漏水".
        else if (broad && wrong.every(w => s.has(w)) && a.every(w => isPart(w) || w === 'after' || q.set.has(w))) best = Math.max(best, 1);
      }
      if (best) hits.push({ e, score: best });
    }
    hits.sort((a, b) => b.score - a.score);
    return { broad, hits: broad ? hits : hits.filter(h => h.score >= hits[0].score * .7) };
  }
  // Last resort: the closest entries to a question that nothing above could answer, such as "head broken".
  // Any shared part, symptom or word counts, and rare words count more. The app labels these as guesses.
  const EMPTY = new Set('the and for with are was has have had does did not can cannot could will would should what why how when where which who this that there here its it is my your our me you get got gets very too all any some one something thing things wrong broken broke break issue issues problem problems trouble help please need want fix fixed repair bad stopped working work works anymore about from into out off much many'.split(' '));
  const VAGUE = /坏掉?了?|断了?|裂了?|变形|出?有?问题|不对劲|不正常|出错|故障|毛病|怎么办|怎么回事|怎么修|修理|维修|帮我|帮忙|请问|多少|什么/g;
  const latin = s => (s.toLowerCase().match(/[a-z]{3,}/g) || []).filter(w => !EMPTY.has(w));
  const pairs = s => (s.match(/[\u4e00-\u9fff]+/g) || []).flatMap(t => [...Array(Math.max(0, t.length - 1)).keys()].map(i => t.slice(i, i + 2)));
  const books = new WeakMap();
  function book(e, parts) {
    if (books.has(e) && books.get(e).kw === e.kw) return books.get(e);
    const main = parts[e.parts[0]].join(' '), other = e.parts.slice(1).map(p => parts[p].join(' ')).join(' ');
    const near = [main, e.zh[0], e.en[0]].join(' '), far = [other, e.kw.replace(/[|+]/g, ' '), e.zh[1], e.en[1], ...e.zh[2], ...e.en[2]].join(' ');
    const b = { kw: e.kw, main: read(main).set, title: new Set([...read(e.zh[0]).set, ...read(e.en[0]).set]), other: read(other).set, said: new Set(sets(e).flatMap(s => [...s])),
      near: new Set([...latin(near), ...pairs(near)]), far: new Set([...latin(far), ...pairs(far)]) };
    if (b.main.has('HEADLIGHT') || b.main.has('SIGNAL')) b.title.add('LIGHT');
    books.set(e, b); return b;
  }
  const alike = (w, have) => {
    if (have.has(w)) return 1;
    if (!/^[a-z]/.test(w) || w.length < 4) return 0;
    let best = 0;
    for (const h of have) if (/^[a-z]/.test(h) && h.length >= 4) { if (h.startsWith(w) || w.startsWith(h)) best = Math.max(best, .8); else if (w.length >= 5 && h[0] === w[0] && apart(w, h) === 1) best = Math.max(best, .6); }
    return best;
  };
  function guess(question, list, parts, part) {
    const text = tidy(question), names = [...read(text).set], left = text.replace(VAGUE, ' '), words = [...new Set([...latin(left), ...pairs(left)])];
    // "broken" names no symptom, so it only breaks ties; "no power" or "not responding" does.
    const vague = /坏|\bbroken\b/.test(text);
    const rows = list.filter(e => !e.codes).map(e => ({ e, b: book(e, parts), score: 0 }));
    for (const w of names) {
      const by = rows.map(({ b }) => LOOSE.has(w) ? (b.title.has(w) ? (w === 'LIGHT' ? 2 : .6) : b.said.has(w) ? .3 : 0) : isPart(w) ? (b.main.has(w) ? 4 : b.title.has(w) ? 3.5 : b.other.has(w) ? 2.5 : b.said.has(w) ? 1.5 : 0) : PLAIN.has(w) ? (b.said.has(w) ? .7 : 0) : (b.title.has(w) ? 2 : b.said.has(w) ? 1.5 : 0) * (w === 'dead' && vague ? .4 : 1));
      rows.forEach((r, i) => { r.score += by[i]; });
    }
    for (const w of words) {
      const by = rows.map(({ b }) => Math.max(3 * alike(w, b.near), alike(w, b.far))), n = by.filter(Boolean).length, rare = Math.log((list.length + 1) / (n + 1)) / Math.log(list.length + 1);
      rows.forEach((r, i) => { r.score += by[i] * rare; });
    }
    const top = rows.filter(r => r.score >= .6).map(r => ({ e: r.e, score: r.score + (part && r.e.parts.includes(part) ? 1 : 0) })).sort((a, b) => b.score - a.score);
    return top.filter(h => h.score >= top[0].score * .35).slice(0, 5);
  }
  // How close a question is to the everyday sentences in says.js: 1 = the same words. Rare words count more, and words that no sentence
  // uses pull the score down, so a question about something else stays low.
  const DULL = new Set('the a an my it its is are was on in at of to and but or from with when while i you so too really just has have had how do does did why there this that some for be been all any get gets got me im car machine please keeps keep now up broken'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(ing|ed|es|s|ly)$/, '').replace(/(.)\1$/, '$1') : w.length > 3 ? w.replace(/s$/, '') : w;
  function bits(text, set = read(text).set) {
    const out = new Map(), put = (k, n) => out.set(k, Math.max(out.get(k) || 0, n)), en = (text.replace(/'/g, '').match(/[a-z0-9]+/g) || []).filter(w => !DULL.has(w)).map(stem);
    en.forEach((w, i) => { put(w, 1); if (i) put(en[i - 1] + ' ' + w, .6); });
    for (const run of text.replace(/怎么办|怎么回事|是不是|为什么|的|了|吗|呢|啊|就/g, ' ').match(/[\u4e00-\u9fff]+/g) || []) for (let i = 0; i < run.length; i++) { put(run[i], .45); if (i) put(run.slice(i - 1, i + 1), 1); }
    for (const w of set) put('#' + w, LOOSE.has(w) ? .3 : .9);
    return out;
  }
  // How many words of its own a question has, two Chinese characters counting as one.
  const wordy = text => [...bits(tidy(text)).keys()].filter(k => k[0] !== '#' && !k.includes(' ') && /[a-z]|../.test(k)).length;
  // A taught sentence is taken apart once, by the learning below or by the first question, whichever comes first.
  const cutUp = new Map(), bitsOf = (l, clean, set) => { if (!cutUp.has(l)) cutUp.set(l, bits(clean || tidy(l), set)); return cutUp.get(l); };
  const sorts = {};
  function sort(name) {
    if (sorts[name]) return sorts[name];
    const all = SAYS[name] || {}, seen = {}, ids = Object.keys(all).filter(id => id !== '-'), lines = {};
    // "=id" in says.js borrows the sentences of another answer. They are counted once.
    for (const id of ids) { lines[id] = all[id].split('|').filter(l => l[0] !== '=').map(l => bitsOf(l)); for (const k of new Set(lines[id].flatMap(l => [...l.keys()]))) seen[k] = (seen[k] || 0) + 1; }
    const worth = k => Math.log((ids.length + 1) / ((seen[k] || 0) + .5)), size = m => Math.sqrt([...m].reduce((n, [k, v]) => n + (v * worth(k)) ** 2, 0)) || 1, own = new WeakMap(), full = m => ({ m, n: size(m) });
    for (const id of ids) lines[id] = lines[id].map(full);
    for (const id of ids) for (const l of all[id].split('|')) if (l[0] === '=') lines[id] = lines[id].concat(lines[l.slice(1)]);
    // An answer's keywords and title count as sentences too, so an answer with no line in says.js can still be found.
    const of = e => { if (!own.has(e)) own.set(e, [...(lines[e.id] || []), ...[...e.kw.split('|').map(k => k.replace(/\+/g, ' ')), e.zh[0], e.en[0]].map(k => full(bitsOf(k)))]); return own.get(e); };
    return sorts[name] = { of, worth, size };
  }
  // A brand or model says which machine it is, not what is wrong with it, and the sentences above never name one: "my CR-V won't start" is "my car won't start".
  const YEAR = "(?:\\b(?:19|20)\\d\\d ?)?", CARS = new RegExp(YEAR + "\\b(?:(?:ford|chevy|chevrolet|gmc|honda|toyota|nissan|tesla|lincoln|jeep|dodge|chrysler|cadillac|buick|hyundai|kia|genesis|lexus|acura|infiniti|mitsubishi|mazda|subaru|mercedes(?:[- ]benz)?|benz|bmw|mini cooper|volkswagen|vw|audi|porsche|volvo|land rover|rivian|ram(?= (?:1500|truck)))(?:'s)?(?: (?=\\w))?)?(?:\\b(?:f-?150|silverado(?: 1500)?|sierra 1500|cr-?v|(?<=ram )1500|model [3sxy]|camry|rav-?4|tacoma|rogue|corolla(?: cross)?|civic|accord|sentra|explorer|nautilus|grand cherokee(?: l)?|durango|pacifica|xt5|encore gx|tucson|elantra|sportage|gv70|rx ?350|mdx|qx60|outlander|cx-?5|outback|forester|jetta|(?:vw |volkswagen )?atlas|xc90|(?:chevy |chevrolet )?(?:tahoe|suburban)|model ?3|c[- ]?class|c ?300|w206|c ?级|gle|nissan kicks|(?:nissan )?altima|(?:nissan )?pathfinder|tx ?350|es ?350|(?:honda )?odyssey|(?:honda )?pilot|(?:ford )?bronco(?! sport)|(?:ford )?bronco sport|(?:chevy |chevrolet )?traverse|nx ?350|sienna|tundra|grand highlander|4[- ]?runner|cx-?50|palisade|(?:kia )?k4|crosstrek|(?:honda )?hr-?v|(?:chevy |chevrolet )?trax|(?:chevy |chevrolet )?equinox|(?:jeep )?wrangler|maverick|x1|x5|3[- ]series|330i|m340i|santa fe|telluride|glc|x3|countryman|tiguan|q5|cayenne|xc60|defender|r1s|ioniq(?: 5)?|bz4x|mach-?e|prologue|prius|suv|minivan|pickup)\\b)?(?: hybrid)?", 'gi'),
    ZHCARS = /(丰田|本田|福特|雪佛兰|日产|尼桑|特斯拉|林肯|吉普|道奇|克莱斯勒|凯迪拉克|别克|北京现代|起亚|捷尼赛思|雷克萨斯|讴歌|英菲尼迪|三菱|马自达|斯巴鲁|奔驰|宝马|奥迪|保时捷|沃尔沃|路虎|比亚迪|蔚来|理想汽车|小鹏)(凯美瑞|思域|雅阁|卡罗拉|荣放|奇骏|轩逸|途胜|普锐斯)?的?车?|(凯美瑞|思域|雅阁|卡罗拉|荣放|奇骏|轩逸|途胜|普锐斯)的?车?/g,
    MAKERS = /\b(?:(?:my|the|our) )?(?:breville|sage|de'?longhi|gaggia|rancilio|lelit|profitec|la marzocco|kitchen ?aid|philips|jura|keurig|nespresso)(?: (?:bambino(?: plus)?|barista (?:express|pro|touch)|stilosa|dedica|classic(?: pro)?|silvia|anna|mara ?x|bianca|linea mini|lattego|magnifica(?: evo)?|dinamica|k-?(?:mini|slim|select|elite|supreme|classic|express|duo|caf[eé])(?: plus)?|vertuo(?: ?plus| next| ?pop)?|citiz|pixie|essenza(?: mini)?))?\b/gi;
  const unnamed = q => q.replace(CARS, m => m.trim() ? 'car' + (/ $/.test(m) ? ' ' : '') : m).replace(ZHCARS, '车').replace(MAKERS, 'my machine');
  // A reader who corrects the question says what it is not first: "it's not leaking, no water comes out". Only what it is counts for finding
  // the answer. The danger check always reads the whole question.
  const TURNS = [/^.*(?<!是)(?:不是|并不是|不关)(?![很太特一每总])[^，,。；;]{1,16}(?:[，,。；;]\s*|而)(?:而)?(?:是|就是|其实是?|应该是)?(?=.)/, /^.*[，,。；;]\s*(?:其实是?|实际上是?|应该说是?|准确说是?|就是(?!说))(?=.)/, /^(?:说错了|不对|搞错了|更正)[，,。；; ]*(?:还是|是|应该是)?(?=.)/,
    /^\W*(?:no\W+|sorry\W+|actually\W+)?(?:(?:it'?s|it is|the problem is)\s+)?not (?:[\w']+ ){0,4}?[\w']+(?:\s*[,;.]\s*(?:but |it'?s |it is |rather |just )*| (?:but|it'?s|it is) )(?=.)/i, /^.*\b(?:i meant?|but actually|what i mean is|correction)\b[ ,:]*(?:that |it'?s |the )?(?=.)/i];
  function meant(question) {
    const low = plain(question), sip = tasted(low); if (sip !== low) return low.replace(NOTHING, ' ').replace(/烟熏的?(?:风?味[道儿]?|感|气)?/g, '苦味').replace(/\bsmok(?:e?y|iness)\b/g, 'bitter').replace(/\blike (?:smoke|an ashtray|ash)\b/g, 'bitter');
    const q = question.replace(/[’‘]/g, "'").replace(NOTHING, ' '), told = s => wordy(s) >= 2 || (s.match(/[\u4e00-\u9fff]/g) || []).length >= 3;
    for (const re of TURNS) { const m = re.exec(q); if (!m) continue; const rest = q.slice(m[0].length).trim(); if (rest && told(rest)) return rest; }
    return q.trim() && q !== question.replace(/[’‘]/g, "'") ? q : question;
  }
  function said(question, list, parts) {
    question = unnamed(question);
    const { of, worth, size } = sort(SECTIONS.of(parts)), q = bits(tidy(question)), n = size(q);
    const words = [...q.keys()].filter(k => k[0] !== '#' && (k.length > 1 || /[a-z]/.test(k)) && !k.includes(' ')), all = words.reduce((n, k) => n + worth(k), 0) || 1, asked = [...q].map(([k, v]) => [k, v, worth(k) ** 2]);
    // told = the share of the question's own words that the closest sentence also uses.
    return list.map(e => of(e).reduce((best, l) => {
      let dot = 0; for (let i = 0; i < asked.length; i++) { const a = asked[i], x = l.m.get(a[0]); if (x !== undefined) dot += a[1] * x * a[2]; }
      const score = dot / (n * l.n); return score > best.score ? { e, score, told: words.reduce((n, k) => n + (l.m.has(k) ? worth(k) : 0), 0) / all } : best;
    }, { e, score: 0, told: 0 })).sort((a, b) => b.score - a.score);
  }
  // Which answer a question sounds like, learned from the same sentences, keywords and titles: a chance for each answer, adding up to 1. It
  // weighs the words against each other, so "battery" and "dead again after two days" together point elsewhere than each one alone. It is
  // worked out in the browser from the files above, once for each list of answers, so a new answer needs no extra step.
  const taught = new Map();
  // Everyday themes: what a roundabout question is about, whatever words it uses ("the ceiling cloth is on my hair", "头顶的布垂下来"). Only the learning
  // below sees them, as one more clue beside the words, and it works out by itself what each theme is worth to each answer.
  const THEMES = {
    start: /打(得|不)?着|点火|点着|点了火|发动(?!机)|启动|着车|刚着|拧|一开机|\b(start(s|ed|ing|up)?|crank\w*|turn(ed)? the key|fire[sd]? (it )?up|ignition)\b/,
    halt: /停下|停车|停住|红灯|等灯|路口|刹停|减速|慢下来|\b(at (a |the )?(lights?|stops?|stop sign|intersection)|red lights?|slow(ing|ed)? down|pull(ing|ed)? up|come to a stop|idl(e|es|ing)|standing still)\b/,
    speed: /高速|快速路|开快|跑快|跑到|一百|超车|上了?\d+|\b(highway|freeway|interstate|mph|speed(s|ing)?|\d\d or so|above \d+|past \d+|passing)\b/,
    corner: /转弯|拐弯|打方向|打轮|方向打死|掉头|倒库|小弯|\b(turning|u[- ]turns?|corner\w*|steer\w*|crank the wheel|curves?)\b/,
    hole: /减速带|坑|颠|井盖|坎|马路牙子|路沿|路边石|台阶|石阶|\b(bumps?|potholes?|speed hump|manhole|curbs?|kerb|crater|sidewalk)\b/,
    back: /倒车|往后(退|倒)|倒挡|\b(revers\w*|back(ing|ed)? (up|out|into))\b/,
    rain: /雨|\b(rain\w*|storm\w*|pour(s|ing)|downpour|wet road)\b/,
    snow: /雪|冰(?!箱)|霜|结冻|冻住|零下|\b(snow\w*|ic(e|y)|frost\w*|frozen|slush|freezing|below zero)\b/,
    winter: /冬天|大冷天|天冷|天一冷|冷车|早晨|早上|\b(winter|cold (day|morning|start|out)|mornings?)\b/,
    sun: /夏天|太阳|暴晒|大热天|三十\S?度|烤箱|\b(summer|sun\w*|oven|sauna|baking|july|august)\b/,
    night: /晚上|夜里|半夜|凌晨|夜路|\b(night\w*|midnight|\dam|dark)\b/,
    money: /多少钱|\d+块|[一二两三四五六七八九十]百|[一二两三四五六七八九十]千|万块|贵|宰|报价|便宜|划算|花钱|价|\$|\b(bucks|dollars|grand|expensive|pric(e|ey)|cheap\w*|pay(ing)?|quote\w*|cost\w*|rip(ped)? ?off|money)\b|\b\d{3,4}\b/,
    hit: /撞|蹭|刮(?!雨|水|不|得)|剐|磕|碰(?!不)|砸|追尾|\b(hit|scrap(e|ed)|ding(ed|s)?|dent\w*|smash\w*|crash\w*|rear[- ]ended|clipped|ran into|backed into)\b/,
    away: /出差|出国|旅行|旅游|回老家|个月|半年|学期|没动|没开|放着|搬家|\b(vacation|abroad|months?|away|trip|sitting|sat|parked for|moving)\b/,
    gone: /不见|没了|丢|空了|找不(到|着)|被偷|偷|\b(missing|gone|lost|vanish\w*|disappear\w*|stole\w*|empty|cant find)\b/,
    fell: /掉(下|了|在|到|进)|脱(落|开|了)|塌|垂|耷拉|拖着|拖地|开胶|\b(fell|falling|came (off|loose|unglued|unstuck)|dangl\w*|hang(s|ing)?|drag(s|ging)?|sag\w*|droop\w*)\b/,
    crack: /裂|碎|断|缺口|磕掉|\b(crack\w*|split|snapp\w*|broke|shatter\w*|chip\w*|torn|ripped)\b/,
    still: /不动|动不了|纹丝|死死|死活|扳不|拽不|拉不|推不|按不|掰不|卡|锈死|\b(budge|stuck|wont move|frozen|jammed|seized|refuses?|doesnt move)\b/,
    whine: /哨|嗡|轰鸣|呼呼|嘘|\b(whistl\w*|hum\w*|dron\w*|whin\w*|roar\w*|whoosh\w*)\b/,
    clatter: /哗啦|哗哗|哐|叮|咔|嘎|咯|嗒|哒|咚|铁皮|\b(rattl\w*|clunk\w*|clank\w*|tick\w*|clack\w*|chatter\w*|thud|knock\w*|tinny|pop(s|ping)|clicking)\b/,
    screech: /尖|吱|刺耳|老鼠叫|金属摩擦|\b(squeal\w*|screech\w*|scream\w*|squeak\w*|shriek\w*|metal on metal|train)\b/,
    smoke: /烟|(排气|屁股|后面|管子)[^，。]{0,8}雾|\b(smok\w*|puffs?|fumes?)\b/,
    sticky: /黏|粘(?!着胶带)|胶|树油|\b(sticky|goo\w*|sap|resin|tar|glue\w*|gunk)\b/,
    bug: /虫|蚂蚁|蟑螂|小强|蜘蛛|\b(bugs?|ants?|roach\w*|spiders?|flies|gnats?|insects?)\b/,
    beast: /狗|猫|鹿|老鼠|耗子|松鼠|动物|\b(dogs?|cats?|deer|mice|mouse|rats?|squirrels?|raccoon|animal|husky)\b/,
    kid: /孩子|小孩|宝宝|娃|女儿|儿子|婴儿|\b(kids?|bab(y|ies)|toddler|son|daughter|child(ren)?|newborn|grandkids)\b/,
    mess: /吐|洒|泼|打翻|翻了|尿|\b(puk\w*|vomit|threw up|spill\w*|tipped over|knocked (a|over)|pee\w*)\b/,
    icon: /图案|标志|符号|图标|感叹号|小人|仪表(上|盘)|冒出|跳出|\b(icon|symbol|exclamation|picture|cluster|dash(board)?|popped up|showed up|came up)\b/,
    off2: /关掉|关闭|取消|别管|别熄|不想要|怎么关|停用|\b(turn (it |this |that )?\w* ?off|disable|stop it|make it stop|get rid of)\b/,
    glass: /玻璃|窗|前挡|\b(glass|windows?|windshield)\b/,
    seat2: /座椅|座位|屁股|坐垫|后座|副驾|\b(seats?|butt|upholstery|cushion)\b/,
    top: /车顶|顶上|头顶|顶棚|\b(roof|ceiling|on top|overhead|headliner)\b/,
    phone2: /手机|蓝牙|app|\b(phone|bluetooth|iphone|android|carplay|cell)\b/,
    display: /屏|画面|显示|\b(screen|display|picture)\b/,
    plug: /充电|充到|充满|插|桩|枪|\b(charg\w*|plug\w*|outlet|station|cable|cord)\b/,
    fuel2: /加油|油箱|汽油|油费|油钱|油枪|油表|一箱|\b(gas(oline)?|fuel|fill(ing|ed)? up|mpg|tank)\b/,
    ooze: /漏|渗|滴|淌|流口水|漫|溢|冒水|一滩|湿|水珠|\b(leak\w*|drip\w*|drop(s|let)?|puddle|drool\w*|ooz\w*|seep\w*|damp|soak\w*|dribbl\w*|overflow\w*)\b/,
    soon: /秒|还没来得及|一下(就|子)|哗|冲下来|\b(seconds|gush\w*|rush\w*|too fast|instantly|right away)\b/,
    long: /半天|老半天|等了|好久|分钟|慢吞吞|才(一|滴|小)|挤牙膏|\b(forever|minutes?|ages|slow\w*|takes so long|barely)\b/,
    nothing: /啥也没|什么(都|也)没|没动静|没反应|没声|不理|空的|空空|干的|\b(nothing|nada|zero|no response|ignores?|silent|dry|empty|blank)\b/,
    bad: /难喝|苦|酸|涩|药|刷锅|\b(bitter|sour|nasty|harsh|awful|medicine|lemon|metallic)\b/,
    light2: /淡|没劲|没味|像水|像茶|稀|\b(weak|watery|like (tea|water)|thin|bland)\b/,
    hot2: /烫|热|滚|\b(hot(ter)?|heat\w*|warm\w*|scald\w*|burn\w*)\b/,
    cool: /凉|冷|冰的|冰凉|温吞|温的|\b(cold(?! ?brew)|cool|chilly|lukewarm|tepid|numb)\b/,
    cup: /杯|马克|\b(cups?|mugs?|glass)\b/,
    milk: /奶|拿铁|卡布|拉花|\b(milk|latte|cappuccino|froth\w*|foam\w*)\b/,
    stick: /棒|棍|管子|小管|铁管|\b(wand|pipe|stick|tube|arm|spout)\b/,
    grit: /渣|沙子|泥|粉末|牙碜|\b(grounds|grit\w*|sand|mud\w*|sludge|crunchy|sediment)\b/,
    wash2: /洗|冲一|擦|刷|\b(wash\w*|clean\w*|rins\w*|wip\w*|scrub\w*)\b/,
    may: /能不能|可以吗|行吗|行不行|能[^，。]{0,8}吗|会不会|要不要|\b(can i|is it (ok|safe|fine|bad)|should i|may i|do i (have|need) to|will it|ok to)\b/,
    howto: /怎么(?!回事|了|办)|教我|步骤|第一步|\b(how (do|to|can)|steps?|walk me|show me)\b/,
    worth2: /值不值|值得|划不划算|有必要|有用吗|\b(worth|necessary|scam|waste)\b/,
    often: /多久|几年|几万|多少公里|寿命|到头|\b(how (long|often|many (miles|years)|soon)|last(s)?)\b/,
    which: /哪个|哪种|哪一|什么牌|选|买(什么|哪)|\b(which|what kind|what (size|type)|choose|pick)\b/,
    again: /又|第[二三四]回|老是|三天两头|隔(三差五|两天)|每次|\b(again|every (day|time|other|few)|keeps?|always|constantly)\b/,
    shop: /师傅|店里|修理厂|修车|4s|车行|\b(mechanic|shop|dealer\w*|garage|technician)\b/i,
    insure: /保险(?!丝)|理赔|定损|赔|\b(insur\w*|adjuster|deductible|claim|premium|payout)\b/,
    newcar: /新车|刚提|刚买|刚拆|新机|开箱|刚到|\b(brand new|just (got|bought|unboxed|arrived)|new (car|machine)|first (time|week))\b/,
    oldcar2: /二手|旧|老车|别人开过|多年|十\S?年|\b(used|second ?hand|old(er)?|\d+k miles|years old)\b/,
    two: /一边|一只|单边|左边|右边|\b(one side|left|right|one (eye|headlight))\b/
  };
  // What the learning looks at: every word, how longer words begin, words side by side, single Chinese characters and pairs of them.
  function clues(text) {
    const out = new Map(), put = (k, n) => out.set(k, Math.max(out.get(k) || 0, n)), en = (text.replace(/'/g, '').match(/[a-z0-9]+/g) || []).map(w => [stem(w), w]);
    en.forEach(([w, all], i) => { put(w, 1); if (all.length > 4) put('^' + all.slice(0, 4), .5); if (i) put(en[i - 1][0] + ' ' + w, .6); });
    for (const run of text.match(/[\u4e00-\u9fff]+/g) || []) for (let i = 0; i < run.length; i++) { put(run[i], .8); if (i) put(run.slice(i - 1, i + 1), 1); }
    for (const w of read(text).set) put('#' + w, LOOSE.has(w) ? .3 : .9);
    for (const t in THEMES) if (THEMES[t].test(text)) put('@' + t, .9);
    return out;
  }
  // Learning in small steps, so that a page with nothing else to do can take them one by one. step() works for a moment and says whether it is done.
  function learner(list, parts) {
    const name = SECTIONS.of(parts), key = name + list.map(e => e.id).join(); if (taught.has(key)) return taught.get(key);
    if (given[name] && list.every(e => known(given[name], e))) { const it = learnt(name, list); taught.set(key, it); return it; }
    const all = SAYS[name] || {}, own = id => (all[id] || '').split('|').flatMap(l => l[0] === '=' ? own(l.slice(1)) : l ? [l] : []), seen = new Map(), N = list.length + 1;
    // The last outcome is "none of these", from the line '-' in says.js.
    const texts = [...own('-').map(l => [l, N - 1, 2]), ...list.flatMap((e, y) => [...[...own(e.id), e.zh[0], e.en[0]].map(l => [l, y, 2]), ...e.kw.split('|').map(k => [k.replace(/\+/g, ' '), y, 1])])], rows = []; let set, index, rare, W, at = 0;
    // An answer with few sentences would lose to one with many, so each of its sentences counts a little more.
    const much = new Float64Array(N); for (const t of texts) much[t[1]] += t[2]; const usual = much.reduce((a, b) => a + b, 0) / N; for (const t of texts) { t[2] *= Math.min(4, (usual / much[t[1]]) ** .3); t[3] = mark(t[0] + t[1]); }
    texts.sort((a, b) => a[3] - b[3]);
    const vec = m => { const at = [], x = []; let n = 0; for (const [k, v] of m) { const i = index.get(k), w = v * (i == null ? Math.log(2 * rows.length + 2) : rare[i]); n += w * w; if (i != null) { at.push(i * N); x.push(w); } } n = Math.sqrt(n) || 1; return { at: Int32Array.from(at), x: Float64Array.from(x, v => v / n) }; };
    const odds = v => { const o = new Float64Array(N); v.at.forEach((a, j) => { for (let i = 0; i < N; i++) o[i] += W[a + i] * v.x[j]; }); const top = Math.max(...o); let sum = 0; for (let i = 0; i < N; i++) sum += o[i] = Math.exp(o[i] - top); for (let i = 0; i < N; i++) o[i] /= sum; return o; };
    // One sentence. Only half of its clues are used each time, not always the same ones, so no answer hangs on one telling word and a question that puts
    // it another way is still understood. Answers that are out of the race are left alone.
    const o = new Float64Array(N), on = new Int32Array(N), at2 = new Int32Array(400), x2 = new Float64Array(400);
    const learn = (v, y, w, turn) => {
      let m = 0, n = 0, r = turn;
      for (let j = 0; j < v.at.length && m < 400; j++) { r = (Math.imul(r, 1664525) + 1013904223) >>> 0; if (r >= 2147483648) { at2[m] = v.at[j]; n += v.x[j] ** 2; x2[m++] = v.x[j]; } }
      if (!m) return; n = 1 / Math.sqrt(n); o.fill(0);
      for (let j = 0; j < m; j++) { const a = at2[j], x = x2[j] *= n; for (let i = 0; i < N; i++) o[i] += W[a + i] * x; }
      let top = -Infinity, sum = 0, k = 0; for (let i = 0; i < N; i++) if (o[i] > top) top = o[i];
      for (let i = 0; i < N; i++) { const d = o[i] - top; sum += o[i] = d > -9 ? Math.exp(d) : 0; }
      for (let i = 0; i < N; i++) { const g = w * ((i === y ? 1 : 0) - o[i] / sum); if (g > .002 || g < -.002) { on[k++] = i; o[i] = g; } }
      for (let j = 0; j < m; j++) { const a = at2[j], x = x2[j]; for (let i = 0; i < k; i++) W[a + on[i]] += o[on[i]] * x; }
    };
    const step = (until = Infinity) => {
      while (rows.length < texts.length) { const [l, y, w, s] = texts[rows.length], clean = tidy(l), m = clues(clean); bitsOf(l, clean); rows.push([m, y, w, s]); for (const k of m.keys()) seen.set(k, (seen.get(k) || 0) + 1); if (performance.now() > until) return false; }
      if (!set) { index = new Map([...seen.keys()].map((k, i) => [k, i])); rare = Float64Array.from([...seen.values()], n => Math.log((rows.length + 1) / (n + .5))); W = new Float32Array(index.size * N); set = []; }
      while (set.length < rows.length) { const [m, y, w, s] = rows[set.length]; set.push([vec(m), y, w, s]); if (!(set.length & 63) && performance.now() > until) return false; }
      // The order and the clues left out hang on each sentence alone, so the same files always give the same answers and one new sentence moves little.
      while (at < ROUNDS * set.length) { const turn = at / set.length | 0, [v, y, w, s] = set[turn & 1 ? set.length - 1 - at % set.length : at % set.length]; learn(v, y, w, (s ^ (turn + 1) * 2654435761) >>> 0); at++; if (!(at & 15) && performance.now() > until) return false; }
      return true;
    };
    const it = { step, odds: q => { step(); return odds(vec(clues(tidy(unnamed(q))))); }, raw: () => ({ index, count: [...seen.values()], W, N, total: rows.length }) }; taught.set(key, it); return it;
  }
  // The same learning, done once before publishing (tools/learn.js) for all answers of a section together, so that the first question does not wait for it.
  // The page learns by itself, as above, whenever the file is missing, was made from other sentences or other rules than the ones here, or lacks an
  // answer or one of its titles. So a new model or answer never meets an old file.
  const given = {}, sentences = e => [...e.kw.split('|').map(k => k.replace(/\+/g, ' ')), e.zh[0], e.en[0]], spoken = text => text.split('|').filter(l => l[0] !== '=');
  const known = (g, e) => { const m = mark(sentences(e).join('|')); return (g.words[e.id] || []).find(k => k[0] === m); };
  const madeFrom = name => mark(JSON.stringify([SAYS[name], Object.values(WORDS).map(String), Object.values(THEMES).map(String), ROUNDS, ...[learner, clues, bits, read, tidy, stem].map(String), [...LOOSE], [...DULL]]));
  function take(buffer) {
    const head = new DataView(buffer).getUint32(0, true), all = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, head))); let at = 4 + head;
    for (const g of all) {
      const cut = n => new Uint8Array(buffer, (at += n) - n, n), keys = g.keys.split('\n'), low = cut(keys.length), high = cut(keys.length), many = cut(keys.length), more = cut(keys.length), cols = cut(g.cols), vals = new Int8Array(buffer, (at += g.vals) - g.vals, g.vals);
      if (g.from !== madeFrom(g.name)) continue;
      const from = new Uint32Array(keys.length + 1), col = new Uint16Array(g.vals); let c = 0, v = 0;
      for (let i = 0; i < keys.length; i++) { let last = 0; for (let n = many[i] + 256 * more[i]; n; n--) { while (cols[c] === 255) { last += 255; c++; } last += cols[c++]; col[v++] = last; } from[i + 1] = v; }
      given[g.name] = { ...g, index: new Map(keys.map((k, i) => [k, i])), rare: Float64Array.from(low, (n, i) => Math.log((g.total + 1) / (n + 256 * high[i] + .5))), from, col, vals, at: new Map(g.ids.map((id, i) => [id, i])) };
    }
    if (Object.keys(given).length) taught.clear(); return Object.keys(given);
  }
  function learnt(name, list) {
    const g = given[name], place = new Int32Array(g.ids.length + 1).fill(-1), all = SAYS[name] || {}, names = Object.keys(WORDS); list.forEach((e, i) => { place[g.at.get(e.id)] = i; }); place[g.ids.length] = list.length;
    // The sentences are taken apart here as well, a few at a time, with the slow part of it known from the file.
    const jobs = [...Object.keys(all).filter(id => id !== '-').map(id => [() => spoken(all[id]), g.says[id]]), ...list.map(e => [() => sentences(e), known(g, e)])]; let done = 0;
    const step = (until = Infinity) => {
      while (done < jobs.length) { const [get, k] = jobs[done++], ls = get(), ok = k && k[0] === mark(ls.join('|')), sets = ok && k[1].split(','); ls.forEach((l, i) => ok ? bitsOf(l, k[2][i] || l.toLowerCase(), [...sets[i]].map(c => names[c.charCodeAt(0) - 256])) : bitsOf(l)); if (performance.now() > until) return done === jobs.length; }
      return true;
    };
    return { step, odds: q => {
      const o = new Float64Array(list.length + 1), hit = []; let n = 0; for (const [k, v] of clues(tidy(unnamed(q)))) { const i = g.index.get(k), w = v * (i == null ? Math.log(2 * g.total + 2) : g.rare[i]); n += w * w; if (i != null) hit.push([i, w]); }
      n = (Math.sqrt(n) || 1) * 127 / g.top; for (const [i, w] of hit) for (let j = g.from[i]; j < g.from[i + 1]; j++) { const p = place[g.col[j]]; if (p >= 0) o[p] += g.vals[j] * w / n; }
      const top = Math.max(...o); let sum = 0; for (let i = 0; i < o.length; i++) sum += o[i] = Math.exp(o[i] - top); return o.map(x => x / sum);
    } };
  }
  const ROUNDS = 8;
  // A number that belongs to a sentence (FNV).
  const mark = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ h >>> 13) >>> 0; };
  const likely = (question, list, parts) => { const o = learner(list, parts).odds(question); const m = new Map(list.map((e, i) => [e, o[i]])); m.none = o[list.length]; return m; };
  // What the small model (hear.js) made of the question the page is looking up right now: how well each answer fits, or null when the model is not here.
  // An answer written after the model was trained is not known to it and gets what the page learned by itself.
  // A section it was never trained on is null too: there the search goes on as if the model were not here.
  let ear = null; const hear = v => { ear = v || null; };
  function fitting(list, parts, odds) {
    const c = ear && SECTIONS.of(parts), z = c && ear.z[c]; if (!z) return null;
    const at = new Map(ear.ids[c].map((id, i) => [id, i])), top = Math.max(...list.map(e => at.has(e.id) ? z[at.get(e.id)] : -Infinity), z[at.get('-')]), p = e => at.has(e.id) ? Math.exp(z[at.get(e.id)] - top) : 0;
    const none = Math.exp(z[at.get('-')] - top), sum = list.reduce((n, e) => n + p(e), none), m = new Map(list.map(e => [e, at.has(e.id) ? p(e) / sum : odds.get(e)])); m.none = none / sum; return m;
  }
  // Does an answer speak about what was asked? Two signs, both read from the answer itself, so a new answer needs no extra work.
  // cover = how much of the question, rare words counting more, the answer uses anywhere in its words.
  // stray = the question wants something done, or names a thing or state, that the answer's title, keywords and everyday sentences never mention:
  // "drip tray is rusting" and an answer about water in that tray, "how do I take the roof rack off" and one about how much a roof carries.
  const ASKS = [/锈|\brust\w*/, /脏|清洗|清洁|擦(?!过)|怎么洗|\b(dirty|clean\w*|filthy|stain\w*|grimy)\b/, /拆|取下|卸下|\b(remov\w*|take (it |them )?(off|out|apart)|detach\w*|come off)\b/, /更换|换成|怎么换|要换|该换|\b(replac\w*|swap\w*|chang(e|ed|ing))\b/, /关掉|关闭|怎么关|取消|\b(turn (it |this |that )?off|disabl\w*|deactivat\w*)\b/, /多少钱|价格|价钱|贵不贵|\b(cost|price|how much (is|to|would))\b/, /哪里买|哪买|\b(where (can|do|to) (i )?(buy|get|find))\b/,
    /型号|什么牌|哪个牌|\b(which|what) (brand|model|size|type|kind)\b/, /多久[^，。,.]{0,3}换|多少(年|公里)[^，。,.]{0,3}换|寿命|\b(how (long|often)|when should)\b/, /漆|\b(paint\w*|scratch\w*|chip(s|ped)?)\b/, /天窗|\b(sunroof|moonroof)\b/, /把手|拉手|\bhandles?\b/, /安装|怎么装|加装|\b(install\w*|fit (a|an|the|my)|mount\w*)\b/, /设置|调(整|节|成|高|低|亮|暗)|\b(adjust\w*|set (the|a|my|up)|settings?)\b/, /真皮|皮革|织物|\b(leather|upholstery|fabric)\b/, /冻|结冰|\b(fr(ee|o)z\w*|ic(e|y))\b/, /走动|移动|挪|\b(walks|slides? (around|across)|moves (around|across))\b/, /开裂|裂|\bcrack\w*/, /保修|\bwarrant\w*/, /折叠|\bfold\w*/];
  const COMMON = new Set('a an the is are was were be been it its my your his her this that these those i we you he she they to of in on at for with and or but so if when while how do does did what which where who why can could should will would not no have has had just get gets got from by as up out off there then than too very all any some me am im dont doesnt wont isnt cant car machine coffee'.split(' '));
  const tokens = text => { const out = new Set(); for (const w of (text || '').toLowerCase().replace(/['’]/g, '').match(/[a-z]+|[\u4e00-\u9fff]+/g) || []) if (/[a-z]/.test(w)) { if (w.length > 1 && !COMMON.has(w)) out.add(stem(w)); } else for (let i = 0; i + 1 < w.length; i++) out.add(w.slice(i, i + 2)); return out; };
  const flatten = x => typeof x === 'string' ? x : Array.isArray(x) ? x.map(flatten).join(' ') : '', shelves = new Map();
  function speaks(question, e, list, parts) {
    const name = SECTIONS.of(parts), key = name + list.map(x => x.id).join(), all = SAYS[name] || {}, own = id => (all[id] || '').split('|').map(l => l[0] === '=' ? own(l.slice(1)) : l).join(' , ');
    if (!shelves.has(key)) { const rows = new Map(list.map(x => { const front = [x.kw.replace(/[|+]/g, ' , '), x.zh[0], x.en[0], own(x.id)].join(' , ').toLowerCase(); return [x.id, { front, words: tokens(front + ' ' + flatten(x.zh) + ' ' + flatten(x.en)) }]; })), seen = new Map(); for (const r of rows.values()) for (const w of r.words) seen.set(w, (seen.get(w) || 0) + 1); shelves.set(key, { rows, seen }); }
    const { rows, seen } = shelves.get(key), row = rows.get(e.id), q = plain(unnamed(question)); let got = 0, sum = 0; if (!row) return { cover: 1, stray: false };
    for (const w of tokens(q)) { const n = Math.log((rows.size + 1) / ((seen.get(w) || 0) + .5)); sum += n; if (row.words.has(w)) got += n; }
    return { cover: sum ? got / sum : 1, stray: ASKS.some(re => re.test(q) && !re.test(row.front)) };
  }
  // The reader's own words that an entry also uses, so the page can say why it is offered. At most three.
  function shared(question, e, parts) {
    const text = tidy(question), b = book(e, parts), knows = w => b.main.has(w) || b.title.has(w) || b.other.has(w) || b.said.has(w), out = [];
    for (const w of read(text).set) { if (!knows(w)) continue; const m = new RegExp(WORDS[w].source).exec(text); if (m && m[0].trim()) out.push([m[0].trim(), LOOSE.has(w)]); }
    if (out.some(o => !o[1])) out.splice(0, out.length, ...out.filter(o => !o[1])); out.forEach((o, i) => { out[i] = o[0]; });
    for (const w of latin(text)) if (!out.some(o => o.includes(w)) && alike(w, b.near) >= .8) out.push(w);
    return [...new Set(out)].slice(0, 3);
  }
  // A brand and model typed into the question. lists = { section: its models }. Returns { cat, id } for one we have, { other: name } for one
  // we do not, or null. Names that are also everyday words (GO, Classic, Dual Boiler) count only together with their brand.
  const PLAINNAMES = ['go', 'classic', 'classice24', 'dualboiler', 'semiautomatickes6403', 'semiautomaticburrgrinderkes6551', '1500'];
  const SHORT = { silverado: 'Chevrolet Silverado 1500', sierra: 'GMC Sierra 1500', corolla: 'Toyota Corolla Hatchback', grandcherokee: 'Jeep Grand Cherokee L', rx: '', bambino: 'Breville Bambino BES450', dedica: "De'Longhi Dedica EC685", stilosa: "De'Longhi Stilosa EC260", encore: '', mx5: '', mache: 'Ford Mustang Mach-E' };
  const NOTHERE = /\b(bes ?\d{3}|ec ?\d{3,4}|kes ?\d{4}|(?:toyota )?(?:highlander|rav4 prime|prius (?:prime|c|v)|sienna|4runner|tundra|sequoia)|(?:honda )?(?:ridgeline)|(?:ford )?(?:mustang(?! mach)|f-?250|f-?350)|(?:nissan )?(?:murano)|(?:chevy |chevrolet )?(?:equinox ev|malibu|colorado|corvette)|(?:jeep )?gladiator|(?:hyundai )?(?:sonata|palisade|ioniq ?[69]|kona)|(?:kia )?(?:sorento)|(?:subaru )?(?:impreza)|(?:volkswagen |vw )?(?:jetta|passat)|(?:tesla )?model ?[sx]|cybertruck|(?:audi )?q7|(?:mazda )?cx-?(?:30|50|90))\b/i;
  function mentions(question, lists) {
    const words = plain(question).replace(/([\u4e00-\u9fff])/g, ' ').split(/\s+/).map(w => w.replace(/[^a-z0-9]/g, '')).filter(Boolean), runs = new Set();
    for (let i = 0; i < words.length; i++) for (let n = 1; n <= 5 && i + n <= words.length; n++) runs.add(words.slice(i, i + n).join(''));
    const flat = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''); let best = null;
    for (const cat in lists) for (const m of lists[cat]) {
      const name = m.full.slice(m.brand.length), keys = [flat(m.full), flat(name), m.code && flat(m.code), m.code && flat(name.replace(m.code, '')), ...Object.keys(SHORT).filter(k => SHORT[k] === m.full)];
      for (const k of keys) if (k && k.length > 1 && (k === flat(m.full) || !PLAINNAMES.includes(k)) && runs.has(k) && (!best || k.length > best.n)) best = { n: k.length, cat, id: m.id };
    }
    const no = NOTHERE.exec(plain(question)); if (no && (!best || flat(no[0]).length > best.n)) return { other: no[0].toUpperCase().length < 8 ? no[0].toUpperCase() : no[0].replace(/\b[a-z]/g, c => c.toUpperCase()) };
    return best && { cat: best.cat, id: best.id };
  }
  // A part name and nothing else.
  const onlyPart = q => { const r = read(q); return !r.rest && r.set.size && [...r.set].every(isPart); };
  const api = { hear, fitting, keysOnly, meant, unnamed, WORDS, read, tidy, meaning, guess, said, likely, speaks, learner, take, brought: name => !!given[name], making: { madeFrom, mark, sentences, spoken, SAYS }, wordy, shared, mentions, onlyPart, hurt, floody, watery, allOut, uneasy, SMOKY, tasted, untold, plain, undenied, tailpipe, awake };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasMatch = api;
})(typeof self !== 'undefined' ? self : this);
