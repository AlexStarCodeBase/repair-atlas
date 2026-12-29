// Electric bicycles: parts, sources, what counts as a danger here, and the search. The answers are in ebike-models.js.
// Everything is in our own words. The makers' manuals and help pages keep all rights, so nothing is copied from them, and no picture is taken from them.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const AF = 'https://cdn.shopify.com/s/files/1/1520/2468/files/', AH = 'https://rideaventon.zendesk.com/hc/en-us/articles/';   // Aventon's manuals are numbered one page behind the file. Pages here are pages of the file.
  const LH = 'https://help.lectricebikes.com/l/en/article/', LF = 'https://cdn.shopify.com/s/files/1/0229/0735/5214/files/', RF = 'https://cdn.shopify.com/s/files/1/0799/9645/files/';
  const PARTS = {
    battery: ['电池', 'Battery'], lock: ['电池锁和开关', 'Battery lock and switch'], port: ['充电口', 'Charging port'], charger: ['充电器', 'Charger'], motor: ['后轮电机', 'Hub motor'], sensor: ['踏板感应器', 'Pedal sensor'], cables: ['快插头和电线', 'Quick plugs and cables'], controller: ['控制器', 'Controller'],
    display: ['屏幕', 'Display'], buttons: ['按键', 'Button pad'], throttle: ['油门', 'Throttle'], lights: ['车灯', 'Lights'], levers: ['刹车把', 'Brake levers'], brakes: ['碟刹', 'Disc brakes'], front: ['前轮', 'Front wheel'], rear: ['后轮', 'Rear wheel'],
    pedals: ['脚踏和曲柄', 'Pedals and cranks'], chain: ['链条和变速', 'Chain and gears'], frame: ['车架', 'Frame'], hinge: ['折叠扣', 'Folding latch'], fork: ['前叉', 'Fork'], seat: ['坐垫', 'Seat']
  };
  const S = {
    ebxp4: ['Lectric: XP4 manual V1.3', LF + 'XP4-Manual-v1.3.pdf?v=1763584969'],
    ebxp3h: ['Lectric: XP 3.0 manual V1.5, hydraulic brakes', LF + '3.0-Manual-Hydraulic-v1.5.pdf?v=1762459148'], ebxp3m: ['Lectric: XP 3.0 manual V1.4, mechanical brakes', LF + '3.0-Manual-Mechnical-V1.4.pdf?v=1762459182'],
    eblv2: ['Aventon: Aventon Level.2 manual', 'https://aventon-manuals.s3.us-west-1.amazonaws.com/LEVEL.2+Manual+.pdf'], eblv3: ['Aventon: Aventon Level 3 manual', AF + 'V2_LEVEL.3-_English_comp_manual.pdf?v=1756859215'],
    ebav2: ['Aventon: Aventure.2 manual', AF + 'Aventure.2-013123_Manual-compressed.pdf?v=1675181893'], ebav3: ['Aventon: Aventure 3 manual', AF + 'Aventure_3-_English_comp_manual.pdf?v=1756859212'],
    eba21: ['Aventon: error 21', AH + '28563882446107-E21-Current-Error'], eba22: ['Aventon: error 22', AH + '28563900704283-E22-Throttle-Error'], eba23: ['Aventon: errors 23 and 24', AH + '28563901284123-E23-Motor-Phase-Error-E24-Motor-Hall-Error'],
    ebach: ['Aventon: battery and charger checks', AH + '22772965826843-Battery-and-Charger-Troubleshooting'], eba25: ['Aventon: error 25', AH + '28563879756443-E25-Brake-Sensor-Error'], eba26: ['Aventon: error 26', AH + '29506207079835-E26-Overheat-Protection'], eba27: ['Aventon: error 27', AH + '28563902194843-E27-Motor-Lock-Protection'],
    eba28: ['Aventon: error 28', AH + '28563902515227-E28-Low-Voltage-Protection'], eba30: ['Aventon: error 30', AH + '28563897623067-E30-Controller-Communication-Error'],
    ebsinch: ['CPSC: recall 24-075, Aventon Sinch.2', 'https://www.cpsc.gov/Recalls/2024/Ride-Aventon-Recalls-Sinch2-Folding-E-Bicycles-Due-to-Crash-and-Injury-Hazards'],
    // Rad's pages are pages of the file, one more than the number printed on them (four more in the two older manuals).
    ebrr1: ['Rad Power Bikes: RadRunner manual, first version', RF + 'om_run20s1_usa_en_cb_v1-005_up0.pdf'], ebrrp: ['Rad Power Bikes: RadRunner Plus manual', RF + 'om_run20s1p_usa_en_cb_v1-004_up0.pdf'],
    ebrr2: ['Rad Power Bikes: RadRunner 2 manual', RF + 'om_702-00014_runner2_usa_en_V3.pdf'], ebrw5: ['Rad Power Bikes: RadWagon 5 manual', RF + 'om_702-00023_radwagon5_usa_en_V4.pdf'],
    ebtips: ['Lectric: battery safety tips', LF + 'Essential_eBike_Battery_Safety_Tips.pdf'],
    ebplugs: ['Lectric: checking the quick plugs', LH + 'j8zl0qjlvs-connector-quick-plug-check'], eblank: ['Lectric: the bike will not turn on', LH + 'p4m3dwx0ax-bike-won-t-turn-on-display-is-blank'],
    ebe7: ['Lectric: error E007', LH + 'biybr119bt-error-code-e-007'], ebe8: ['Lectric: error E008', LH + 'wrrkrc0cp8-error-code-e-008'],
    ebsqueal: ['Lectric: noisy brakes on a new bike', LH + 'px1bt7iogk-new-bike-brakes-are-rubbing-squealing'], ebrub: ['Lectric: brakes that rub or make noise', LH + '8hp2ye6bjl-old-bike-brakes-are-rubbing-squealing'], ebgear: ['Lectric: gears that do not shift', LH + 'vy34n41noy-derailleur-gears-not-shifting'],
    ebrec: ['CPSC: recall 23-789, Lectric XP 3.0 brake calipers', 'https://www.cpsc.gov/Recalls/2023/Lectric-Ebikes-Recalls-Disc-Brake-Calipers-Sold-on-Lectric-E-Bicycles-Due-to-Crash-and-Injury-Hazards-Recall-Alert'],
    ebrad: ['CPSC: warning about Rad Power Bikes batteries', 'https://www.cpsc.gov/Warnings/2026/CPSC-Warns-Consumers-to-Immediately-Stop-Using-Batteries-for-E-Bikes-from-Rad-Power-Bikes-Due-to-Fire-Hazard-Risk-of-Serious-Injury-or-Death'],
    ebfdny: ['FDNY: dangers of lithium-ion batteries', 'https://www.nyc.gov/assets/fdny/downloads/pdf/codes/dangers-of-lithium-ion-batteries.pdf'],
    ebhead: ['CDC: danger signs after a blow to the head', 'https://www.cdc.gov/heads-up/signs-symptoms/'],
    ebparts: ['Velotric: guide to e-bike components', 'https://www.velotricbike.com/blogs/story-landing/guide-to-e-bike-components'],
    ebvelo: ['Velotric: e-bike troubleshooting guide', 'https://www.velotricbike.com/blogs/story-landing/electric-bike-troubleshooting-guide']
  };

  // Everyday words that sound like danger: a dead battery, a tire that hisses, a shock absorber, the code HOT, a color, the 20 mph limit.
  // They are taken out before anything is judged. What happens to the battery, the charger or a person is never in this list.
  const HARMLESS = new RegExp([
    '(?:火焰|烟灰|烟熏|火)(?:红|灰|橙)?色?(?=的?(?:款|车|版|漆|贴纸|那款))|(?:火焰|火)红色?|烟灰色?|(?<![起着失冒点燃上])火了|(?:很|太|真|超)火(?!花|星|苗)|(?:烧|费)(?:脂|钱|卡路里|大腿)|大腿[^，。,.]{0,3}烧', '前?后?(?:减震|避震)[^，。,.]{0,6}', '打火机|灭火器', '防火(?:袋|包|毯|箱)',
    '(?:车?胎|轮胎|内胎|气门嘴?)[^，。,.]{0,6}(?:嘶嘶|滋滋|咝咝|砰|爆|炸|瘪|啪)[^，。,.]{0,6}|(?:嘶嘶|滋滋|咝咝|砰|啪)[^，。,.]{0,6}(?:车?胎|轮胎|内胎|漏气|撒气)|爆了?胎', '(?:电池|电瓶)(?:又|就|已经|彻底|完全)?(?:死|挂)了?',
    '(?:屏幕?|显示屏?|仪表)[^。]{0,8}(?:hot|过热|高温)[^，。,.]{0,4}', '刹车灯|刹车断电(?:开关|线|感应器)?', '(?:天气?|外面|太阳|夏天|晒得?)[^，。,.]{0,4}(?:热|烫)', '(?:手|屁股|脚|腿)[^，。,.]{0,6}(?:发?麻)',
    '\\b(?:flame|fire)[ -](?:red|orange|sale)\\b|\\bfire ?(?:extinguishers?|proof|works|safe)\\b|\\bis (?:so |pure |straight )?fire\\b|\\bsmok(?:e|ed|ey|y)[ -](?:gr[ae]y|black|blue)\\b|\\bburn(?:s|ing|t|ed)?(?: \\w+){0,3} (?:calories|fat|rubber)\\b|\\b(?:legs?|thighs?|quads?)\\b[^.!?]{0,8}\\bburn\\w*', "\\b(?:front |rear |back )?(?:shocks?|suspension)\\b(?! (?:me|you|him|her|my|when i touch))|\\bshock (?:absorbers?|pump|fork)\\b|\\bshocking(?:ly)?\\b", '\\bkill switch\\b|\\bcut-?off (?:switch|sensor)\\b',
    '\\b(?:t[iy]res?|tubes?|valve)\\b[^.!?]{0,16}\\b(?:hiss\\w*|popp\\w*|pops?|burst|blew|exploded)\\b[^.!?,]{0,12}|\\b(?:hiss\\w*|popp\\w*|burst|blew out)\\b[^.!?]{0,14}\\b(?:t[iy]res?|tubes?|valve|air)\\b', '\\bbatter(?:y|ies)\\b(?: is| are| was| just| totally| completely|\'s)* (?:dead|died|dying)\\b|\\bdead batter\\w+',
    '\\b(?:display|screen|it)\\b[^.!?]{0,10}\\b(?:says?|shows?|reads?)\\b[^.!?]{0,6}\\b(?:hot|overheat\\w*)\\b', '\\bbrake ?lights?\\b', '\\bfir(?:e|ed|es|ing) (?:it |this |the bike )?up\\b', '\\bhot (?:day|weather|sun|summer|pink|deal|garage|outside)s?\\b', '\\bpops? (?:off|open|out)\\b(?=[^.!?]{0,10}\\b(?:cover|cap|fender)\\b)', "\\b(?:won'?t|doesn'?t|never|not) stop (?:squeal|squeak|rubb|mak|beep|blink|flash|click|charg|rattl)\\w*"
  ].join('|'), 'gi');
  const PACK = '(?:电池|电瓶|电芯|充电器|充电头|适配器)', PACK_EN = '\\b(?:batter(?:y|ies)|(?:battery )?packs?|cells?|chargers?|charging brick)\\b', CHARGING = '(?:充电|充着|在充|charging)';

  // 1. Fire, or a battery that is on its way there. Everybody goes out, nobody touches it.
  const FIRE = new RegExp([
    '(?<!有没有?)(?:冒|有|出|飘)[^，。,.没不]{0,4}烟(?!灰)|[白黑浓]烟', '火花|火星|电弧|打火(?!机)', '自燃|要炸|会炸|爆炸|炸了|炸开', `${PACK}[^。]{0,14}(?:嘶|滋|咝|噼|啪|爆|砰|嘭|咕噜)|(?:嘶嘶|滋滋|咝咝|噼里?啪啦?|噼啪|砰|嘭)[^。]{0,8}${PACK}|${CHARGING}[^。]{0,10}(?:嘶嘶|滋滋|咝咝|噼|啪)`,
    `(?:电池|电瓶|电芯)[^。]{0,14}(?:很|好|太|巨|特别|非常|发|超级?|越来越|一直|还在|不停|变得?)[^，。,.不没]{0,4}(?:烫|热)|(?:电池|电瓶)[^，。,.不没]{0,4}(?:滚烫|烫手|烫得|高温)|${PACK}[^。]{0,8}(?:烫|热)[^，。,.]{0,4}(?:没法|不敢|不能)[^，。,.]{0,3}(?:碰|摸|拿)`,
    '(?:鼓|胀|膨)[^。]{0,14}(?:烫|发?热|味|烟)|(?:烫|发热)[^。]{0,10}(?:鼓|胀|膨)', `${CHARGING}[^。]{0,8}(?:鼓|胀)`, `(?:${PACK}|${CHARGING})[^。]{0,12}(?:焦|糊|烧|甜|化学|塑料|刺鼻)[^，。,.]{0,4}味|(?:焦|糊|甜|化学|刺鼻)[^，。,.]{0,4}味[^。]{0,8}${PACK}`,
    '\\bsmok(?:e|es|ing|ey|y)\\b|\\bfumes\\b', '\\bspark(?:s|ed|ing)?\\b', '\\b(?:explod\\w*|explosion|blew up|thermal runaway)\\b', `(?:${PACK_EN}|\\bcharging\\b)[^.!?]{0,40}\\b(?:hiss\\w*|sizzl\\w*|crackl\\w*|popp(?:ing|ed)|pops|fizz\\w*|bubbling|bang)\\b|\\b(?:hiss\\w*|sizzl\\w*|crackl\\w*|popping|fizz\\w*)\\b[^.!?]{0,30}(?:${PACK_EN}|\\bcharg\\w+)`,
    '\\bbatter(?:y|ies)\\b[^.!?]{0,40}\\b(?:(?:really|very|super|so|too|extremely|burning|scorching|scalding|insanely|crazy) hot|hott?er|keeps? (?:getting |on )?(?:hot\\w*|heating)|red hot|overheat\\w*|heating up|hot to (?:the )?touch|(?:gets?|got|getting|is|was|feels?) hot(?! weather))', '\\b(?:swoll?en|swell\\w*|bulg\\w*|puff\\w*|bloat\\w*|expand\\w*)\\b[^.!?]{0,30}\\b(?:hot|warm|smell\\w*|heat\\w*|charging)\\b|\\b(?:hot|warm)\\b[^.!?]{0,16}\\b(?:swoll?en|bulg\\w*|puffy|bloated)\\b',
    `${PACK_EN}[^.!?]{0,30}\\bsmells?\\b[^.!?]{0,16}\\b(?:burn\\w*|chemical\\w*|sweet|plastic|solvent|acrid)|\\b(?:burn\\w*|chemical|sweet|acrid|solvent)\\b[^.!?]{0,8}\\b(?:smell|odou?r|scent)\\b[^.!?]{0,30}(?:${PACK_EN}|\\bcharg\\w*)`
  ].join('|'), 'i');
  // 2. A battery or charger that must not be used again: swollen, cracked, wet inside, leaking, scorched, charged with something else, or about to be opened.
  const CELL = new RegExp([
    '(?:电池|电瓶)[^，。,.没不]{0,8}(?:怪味|异味|臭味|酸味|甜味|化学味|刺鼻|味道(?:怪|不对|很重))',
    '(?:电池|电瓶|电芯)[^，。,.没不]{0,8}(?:鼓|胀|膨|变形|裂|破了|摔|磕|撞|压扁|砸)|(?:摔|磕|砸)[^，。,.没]{0,4}(?:了|到|坏)[^，。,.]{0,3}(?:电池|电瓶)(?!锁|钥匙)', '(?:电池|电瓶)[^，。,.没不]{0,6}(?:漏(?!电)|渗|流)[^，。,.]{0,4}|(?:电池|电瓶)[^，。,.没不]{0,6}有(?:液体|水)|电解液',
    '(?:电池|电瓶|整辆?车|车子?|控制器|充电器)[^，。,.没不]{0,6}(?:掉|泡|淹|沉|浸|进)[^，。,.]{0,4}(?:水|河|湖|池|海)|(?:泡|淹|浸)[^，。,.]{0,2}(?:了|过|在)?[^，。,.]{0,3}(?:水|一?夜|一晚)|水淹|被淹|发大水',
    '(?:用|拿|插|借)了?[^，。,.]{0,10}(?:别的|别人|另一|其他|其它|朋友|邻居|旧车|滑板车|万能|通用|便宜|杂牌|非原装|不是原装|网上买)[^，。,.]{0,8}充电器[^。]{0,14}(?:充|插|用)[^，。,.]{0,3}(?:了|过|一)|(?:别的|别人的|另一辆|通用|万能|杂牌)[^，。,.]{0,6}充电器[^。]{0,4}(?:充了|充过|用了)',
    '(?:接口|插口|触点|触片|端子|插头|插针|充电口|针脚|底座|接头)[^，。,.没不]{0,10}(?:烧|焦|糊|化了|熔|融|发?黑)|(?:烧黑|烧焦|烧化|熔化|融化)[^，。,.]{0,6}(?:接口|插口|触点|端子|插头|充电口|接头)', '充电器[^，。,.没不]{0,10}(?:变形|化了|融|熔|裂|破|烫(?:手|得)|进水)|充电器?(?:的|那根)?线[^，。,.没不]{0,4}(?:破|断|裂|露|咬)',
    '(?:拆开?|撬开?|打开|剖开|切开)[^，。,.锁盖仓钥]{0,4}(?:电池|电瓶)(?!锁|仓|盖|开关|盒盖)(?!之前|以前|前)|(?:换|修|焊|拆|加|并)[^，。,.]{0,5}(?:电芯|保护板|bms)|(?:电芯|保护板|bms)[^，。,.]{0,6}(?:怎么|自己|能不能|可以)?[^，。,.]{0,3}(?:换|修|焊|绕|短接|跳过)|(?:绕过|短接|跳过)[^，。,.]{0,4}(?:保护|bms)',
    '\\bbatter(?:y|ies)\\b[^.!?]{0,30}\\b(?:swoll?en|swell\\w*|bulg\\w*|puff\\w*|bloat\\w*|deform\\w*|crack\\w*|split open|leak\\w*|punctur\\w*|dented|submerged|soaked|under ?water|flooded|fell|dropped|smashed|crushed)\\b|\\b(?:swoll?en|bulging|puffy|bloated|cracked|leaking|leaky|punctured|dented|dropped|submerged|flooded)\\b[^.!?]{0,20}\\bbatter(?:y|ies)\\b|\\bdrop(?:ped)? (?:it|my|the)\\b[^.!?]{0,16}\\bbatter',
    '\\b(?:bike|it|e-?bike|charger)\\b[^.!?]{0,24}\\b(?:under ?water|submerged|flooded|fell in(?:to)? (?:a |the )?(?:water|river|lake|pool|pond|ocean|sea)|in the flood|got soaked in)\\b', '\\bleak\\w*\\b[^.!?]{0,20}\\b(?:from|out of) (?:the |my )?(?:battery|pack|charger)\\b|\\belectrolyte\\b',
    "\\b(?:used|charged|charging|plugged in|using|tried)\\b[^.!?]{0,30}\\b(?:different|another|other|wrong|universal|generic|cheap|aftermarket|third[- ]party|knock-?off|scooter(?:'s)?|friend(?:'s)?|neighbor(?:'s)?|old bike(?:'s)?) (?:\\w+ ){0,3}charger\\b", '\\b(?:terminals?|contacts?|connectors?|pins?|charg\\w+ (?:port|plug)|plug|socket|port)\\b[^.!?]{0,20}\\b(?:burn(?:t|ed)|melt\\w*|scorch\\w*|char(?:red)|black(?:ened)?|singed)\\b|\\b(?:burn(?:t|ed)|melted|scorched|charred|blackened)\\b[^.!?]{0,12}\\b(?:terminals?|contacts?|connectors?|pins?|plug|socket|port)\\b',
    '\\bcharger\\b[^.!?]{0,24}\\b(?:melt\\w*|deform\\w*|crack\\w*|too hot to touch|burning hot|buzz\\w* loud\\w*|soaked)\\b|\\bcharger (?:cord|cable|wire)\\b[^.!?]{0,16}\\b(?:fray\\w*|cut|exposed|chewed|damaged|broken)\\b|\\b(?:frayed|exposed|chewed|damaged) (?:charger|charging) (?:cord|cable|wire)',
    '\\b(?:open(?:ing)?|crack(?:ing)? open|take apart|taking apart|disassembl\\w*|rebuild\\w*|cut(?:ting)? (?:open|into))\\b(?: up)?(?: (?:the|my|a|this|an))?(?: e-?bike)? battery(?: pack)?\\b(?! (?:lock|compartment|cover|door|switch))|\\b(?:swap\\w*|replac\\w*|chang\\w*|solder\\w*|repair\\w*|fix\\w*|weld\\w*)\\b[^.!?]{0,20}\\b(?:cells|bms|dead cell)\\b|\\b(?:bypass\\w*|jump\\w*|disabl\\w*)\\b[^.!?]{0,12}\\b(?:bms|battery protection|protection board)\\b'
  ].join('|'), 'i');
  // 3. What came out of a battery is on somebody.
  const ACID = /(?:电池|电瓶|电解液|漏(?:出来)?的?(?:水|液))[^。]{0,16}(?:手|皮肤|脸|眼|胳膊|腿|嘴|衣服)(?!机|柄|册|动)|(?:手|皮肤|脸|眼睛?|胳膊|腿)(?!机|柄|册|动)[^。]{0,10}(?:沾|碰|溅)[^。]{0,8}(?:电池|电瓶)(?:液|漏|里)|\b(?:battery (?:fluid|acid|juice|liquid|leak\w*)|electrolyte)\b[^.!?]{0,24}\b(?:on|in|into|onto|to) (?:my|his|her|our|the) (?:\w+ )?(?:hands?|skin|eyes?|face|arms?|legs?|fingers?|mouth)\b/i, LEAKY = /液|漏|水|渗|流|溅|fluid|acid|juice|liquid|leak|electrolyte/i;
  // 4. The three batteries the US safety agency told people to stop using. The number is on the back of the battery.
  const RAD = /\brp-?1304\b|\brad-?s1304y?\b|\bhl-?rp-?s1304\b/i;
  // 5. Brakes that do not stop the bike.
  const STOPPER = '(?:刹车|前刹|后刹|刹|闸|制动)', BRAKE = new RegExp([
    '刹不(?:住|了|停|下来)|(?<![声响叫][^，。,.]{0,3})停不(?:住|了|下来)(?![^，。,.]{0,4}(?:响|叫|闪))', `${STOPPER}[^，。,.响声叫灯]{0,8}(?:失灵|失效|失控|没反应|反应都?没有|不起作用|不管用|没用|不灵|断了|到底|没有?了|没了|没感觉|空的)|(?:没有?|没了)(?:前|后)?刹车(?!声|灯|异|响|油|片|的问题)`, '捏(?:到底|死|空)|(?:碰|贴|顶)(?:到|着|住)了?(?:车把|把手|握把)', `${STOPPER}[^，。,.没不]{0,8}(?:漏|滴|渗)[^，。,.]{0,3}(?:油|液|水)?|油[^，。,.]{0,6}从?[^，。,.]{0,4}刹车`,
    "\\b(?:brakes?|braking)\\b[^.!?]{0,24}\\b(?:fail\\w*|gave out|give out|gone|go(?:es)? out|useless|barely|hardly|(?:don'?t|doesn'?t|won'?t|not|didn'?t|stopped|quit|can'?t) (?:\\w+ )?(?:work\\w*|stop\\w*|grab\\w*|bit(?:e|ing)|hold\\w*|engag\\w*))\\b", '\\b(?:barely|hardly) (?:\\w+ )?stop(?:s|ping)?\\b|\\bno (?:front |rear |back )?brak(?:es?|ing)\\b(?! (?:light|noise|pads?|issue|problem))|\\b(?:lost|lose|losing) (?:my |the |all )?(?:front |rear )?brak(?:es?|ing)\\b',
    '\\blevers?\\b[^.!?]{0,30}\\b(?:to|touch\\w*|hits?|against|reach\\w*|into) (?:the |my )?(?:handle ?bars?|grips?|bars?)\\b|\\bbottoms? out\\b[^.!?]{0,14}\\blever|\\blever\\b[^.!?]{0,14}\\bbottoms? out', "\\b(?:can'?t|cannot|won'?t|couldn'?t|unable to) (?:\\w+ )?stop\\b(?! (?:the |it |this |that )?(?:noise|squeal\\w*|squeak\\w*|sound|leak|beep\\w*|from))", '\\b(?:oil|fluid)\\b[^.!?]{0,20}\\b(?:brakes?|caliper|lever)\\b(?=.*\\b(?:leak\\w*|drip\\w*|com\\w+ out|seep\\w*))|\\b(?:leak\\w*|drip\\w*|seep\\w*)\\b[^.!?]{0,24}\\b(?:brakes?|caliper|levers?)\\b|\\b(?:brakes?|caliper|levers?)\\b[^.!?]{0,14}\\b(?:leak\\w*|drip\\w*|seep\\w*)\\b'
  ].join('|'), 'i');
  // 6. A motor that goes on by itself.
  const RUNAWAY = new RegExp([
    '(?:(?:松|放)(?:开|掉|了|手)|停(?:下来?|了|车|踩))[^。]{0,14}(?:还|仍|照样|继续|一直)[^。不响叫]{0,4}(?:走|跑|冲|加速|转|推|给力|窜)', '油门[^，。,.]{0,6}(?:卡|回不|弹不|粘|按下去不)', '(?:自己|自动|突然|莫名其妙|无缘无故)(?:就|会|往|又)*[^，。,.关断停熄]{0,3}(?:加速|往前|窜|冲|开走|走起来|跑起来|动起来|跑了|猛蹿)|(?:没|不)(?:踩|按|碰|动)[^。]{0,10}(?:自己|就|还|一直)[^，。,.不]{0,4}(?:加速|走|跑|冲|动|转)', '(?:捏|按|踩|拉)[^。]{0,6}(?:刹|闸)[^。]{0,8}(?:电机|马达|车)?[^。不]{0,3}(?:还|仍|照样|继续)[^，。,.响叫不]{0,4}(?:转|走|推|冲|跑|动|给力)', '(?:电机|马达|(?<!刹)车)[^，。,.]{0,4}(?:失控|停不(?:下来|了|住))|飞车(?!党)',
    "\\b(?:let(?:ting)? go|releas\\w*|off|stop(?:ped)? (?:pedal\\w*|pressing)|(?:no|not) (?:pedal\\w*|touch\\w*|press\\w*)|pull(?:ing)? (?:on )?the brakes?|hit(?:ting)? the brakes?|brak(?:e|ing)|squeez\\w*)\\b[^.!?]{0,40}\\b(?:keeps? (?:on )?(?:go\\w*|run\\w*|push\\w*|mov\\w*|accelerat\\w*|pull\\w*|spin\\w*)|still (?:go\\w*|run\\w*|push\\w*|mov\\w*|accelerat\\w*|pull\\w*|spin\\w*))", "\\b(?:keeps? (?:on )?|still |continu\\w+ (?:to )?)(?:go\\w*|run\\w*|push\\w*|mov\\w*|accelerat\\w*|pull\\w*|spin\\w*)\\b[^.!?]{0,40}\\b(?:let(?:ting)? go|releas\\w*|without (?:pedal\\w*|touch\\w*)|stop(?:ped)? pedal\\w*|(?:pull|hit|squeeze|apply|press)\\w* (?:on )?the brakes?|i brake)\\b",
    "\\bthrottle\\b[^.!?]{0,20}\\b(?:stuck|sticks|sticking|jammed|(?:won'?t|doesn'?t|not) (?:return|spring|snap|go) back|(?:won'?t|doesn'?t) release)\\b|\\bstuck throttle\\b", "\\b(?:accelerat\\w*|tak(?:es?|ing) off|took off|lurch\\w*|surg\\w*|shoots?|jumps?|speeds? up|mov\\w*|goes forward|starts? (?:moving|rolling|going)|launch\\w*)\\b[^.!?]{0,20}\\b(?:by itself|on its own|by its own|unexpectedly|without (?:me |any )?(?:touch|pedal|press)\\w*)", "\\bmotor\\b[^.!?]{0,16}\\b(?:won'?t|doesn'?t|does not|will not|never|not) (?:stop|shut off|cut (?:off|out)|turn off|disengage)\\b|\\brunaway\\b"
  ].join('|'), 'i');
  // 7. Something that holds the bike together is cracked or loose.
  const LOOSE = new RegExp([
    '(?:车架|大梁|车身|焊缝|前叉|把立|立管|车把|铰链|折叠(?:处|扣|的地方)?|轮圈|曲柄)[^，。,.漆贴]{0,8}(?:裂|断|弯了|折了|变形)|裂(?:缝|纹|了|开)[^，。,.]{0,6}(?:车架|焊|前叉|把立)', '(?:折叠|卡扣|锁扣|铰链)[^，。,.]{0,8}(?:扣不|锁不|弹开|松开|松了|自己开|关不)', '(?:前轮|后轮|轮子|轮轴|车把|把立|前叉)[^，。,.气漆胎]{0,8}(?:松了|松动|很松|要掉|快掉|掉了|晃|脱落)',
    '\\b(?:crack\\w*|snapped|broken|broke|bent|fractur\\w*)\\b[^.!?]{0,20}\\b(?:frame|forks?|weld\\w*|stem|steerer|handle ?bars?|hinge|down ?tube|dropout|crank arm)\\b|\\b(?:frame|forks?|weld\\w*|stem|steerer|handle ?bars?|hinge|down ?tube|dropout)\\b[^.!?]{0,16}\\b(?:crack\\w*|snapped|broke|broken|bent|fractur\\w*)\\b', "\\b(?:latch|hinge|fold\\w*)\\b[^.!?]{0,20}\\b(?:loose|pops? open|popped open|opens? (?:up )?(?:while|by itself|on its own)|comes? (?:open|undone|loose)|(?:won'?t|doesn'?t|not|can'?t) (?:lock|latch|clos|stay|tighten)\\w*)\\b",
    '\\b(?:(?:front|rear|back) wheel|axle|handle ?bars?|stem|forks?)\\b[^.!?]{0,14}\\b(?:loose|wobbl\\w*|coming off|fell off|falling off|came off|about to (?:fall|come) off)\\b|\\bloose (?:(?:front|rear|back) wheel|axle|handle ?bars?|stem|fork)\\b'
  ].join('|'), 'i'), NOTRIDE = /training wheel|辅助轮/i;
  // 8. People. A fall is what happens most; then fingers in the hinge, the chain or the spokes.
  const FELL = /摔(?!了?下?电池|了?手机)|撞(?:到|上|车|了|飞)|车祸|被车|飞出去|\b(?:crash\w*|fell (?:off|over|down|hard)|fall(?:en)? off|wreck\w*|wiped out|hit by|thrown|flew over|went over the (?:handle ?)?bars)\b/i, BODY = /头|脸|脖子|手腕|手臂|胳膊|肩|膝|腿|脚踝|锁骨|肋|胸|背|腰|骨|晕|吐|昏|疼|痛|肿|流血|出血|动不了|站不起|\b(?:head|face|neck|wrist|arm|elbow|shoulder|knee|leg|ankle|collar ?bone|ribs?|chest|back hurts|bone|dizzy|vomit\w*|unconscious|hurts?|pain\w*|swollen|bleed\w*|can'?t move|concussion|injur\w*)\b/i;
  const PINCH = /(?:手指?|指头|头发|裤[腿脚管]|鞋带|衣服|围巾|脚)(?!机|柄|踏|刹)[^，。,.怕不]{0,10}(?:夹|压|卷|绞|缠)(?:住|到|进|了|伤|在)|\b(?:my|his|her) (?:\w+ )?(?:fingers?|thumb|hand|hair|pants|pant leg|shoelaces?|foot|toes?|scarf|dress)\b[^.!?]{0,24}\b(?:caught|pinched|stuck|trapped|crushed|smashed|wrapped|pulled into)\b|\b(?:pinched|smashed|crushed|caught) (?:my|his|her) (?:\w+ )?(?:fingers?|thumb|hand|hair|pants|foot|toes?)\b/i;

  // No danger named, but close enough that the page puts the dangers first and asks.
  const SMELL = /怪味|异味|味道[^，。,.]{0,3}(?:怪|不对)|闻到|\b(?:weird|strange|odd|funny|bad|burn\w*|plastic) smell|smells? (?:weird|strange|odd|funny|bad|off|burn\w*|like)\b/i, NOISY = /嘶嘶|滋滋|咝咝|噼啪|噼里啪啦|砰的?一|嘭|\b(?:hiss\w*|sizzl\w*|crackl\w*|loud (?:pop|bang)|popping)\b/i,
    WARMISH = /(?:电池|电瓶|充电器|控制器|电机|充电口)[^，。,.不没]{0,8}(?:烫|热)|\b(?:battery|charger|motor|controller|port)\b[^.!?]{0,20}\b(?:hot|warm|heats?)\b/i, SOFTBRAKE = /(?:刹车|刹把|闸)[^，。,.]{0,8}(?:软|松|深|行程|没劲|无力|变弱|不太灵|不够)|\bbrakes?\b[^.!?]{0,20}\b(?:soft|spongy|mushy|weak\w*|loose|fad(?:e|ing))\b|\b(?:soft|spongy|mushy|weak) (?:front |rear )?brake/i;
  const NORMAL = /温温|有点温|微热|有点热|正常吗|\b(?:a (?:bit|little)|slightly|gets) warm\b|\bnormal\b/i;

  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names an e-bike (risk.js), so "it keeps going" in the car
  // section is never judged by these rules.
  function risk(question) {
    const raw = M.undenied(M.plain(question)), r = kind => ({ ...(kind && { kind }), vague: true });
    if (ACID.test(raw) && LEAKY.test(raw)) return r('acid');
    const q = calm(raw);
    if (base.FLAME.test(q) || FIRE.test(q)) return r('fire');
    if (RAD.test(raw)) return r('radbat');
    // Somebody is hurt. Heavy bleeding, an electric shock and someone who does not wake up have pages of their own, shared by all sections.
    if (FELL.test(raw) && BODY.test(raw) && !/(?:电池|电瓶)[^，。,.]{0,6}(?:摔|撞)|\bbattery\b/i.test(raw)) { const h = M.hurt(raw); return ['shock', 'out', 'outgas', 'sink'].includes(h) || h === 'bleed' && /血|\bbleed|\bblood/i.test(raw) ? null : r('fall'); }
    if (PINCH.test(raw)) return r('pinch');
    if (CELL.test(q)) return r('cell');
    if (RUNAWAY.test(q)) return r('runaway');
    if (BRAKE.test(q)) return r('brake');
    if (LOOSE.test(q) && !NOTRIDE.test(q)) return r('frame');
    const b = base.risk(q); return b ? r(b.kind) : null;
  }
  const unsure = question => { const q = calm(M.undenied(M.plain(question))); return SMELL.test(q) || NOISY.test(q) || WARMISH.test(q) && !NORMAL.test(q) || SOFTBRAKE.test(q) && !/新车|刚买|\bnew (?:bike|brakes)\b|break(?:ing)? in/i.test(q); };

  // A code on the screen says more than any word. codes = the codes an answer covers.
  const CODE = /(?<![a-z0-9])(?:e ?-?0{0,2}|w ?-?0?)([1-9]|1[01]|[2-4][0-9]|1[0-4][0-9]|17[0-9])(?![0-9])|(?<![a-z0-9])0?(1[0-4][0-9]|2[0-9]|3[0-4]|4[1-9]|17[89])(?![0-9])/i, SPEAKS = /代码|错误|报错|提示|故障码|显示|警告|\b(code|error|err|fault|warning|display|shows?)\b/i;
  // Everything here is about an e-bike, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这辆|那辆|这台)?(?:电动?(?:自行|单|助力)车|电单车)的?|\b(?:my |our |the |this |a |an )?(?:e-?bike|electric (?:bike|bicycle))(?:'s)?\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) {
    const r = risk(question); if (r) return { danger: true, ...r, hits: [] };
    const KB = list || api.KB, said = M.plain(question), c = CODE.exec(said), sure = c && (c[1] || SPEAKS.test(said) || said.trim() === c[2]) || /(?:显示|屏幕|says?|shows?|code)[^。.!?]{0,8}\bhot\b/i.test(said);
    const e = sure && KB.find(x => x.id === 'ebcode'); return e ? { hits: [{ e, score: 99 }], ask: false } : base.search(bare(calm(said)), part, KB, PARTS);
  }
  // Words that only this section uses.
  const OWN = /电动(?:自行|单|助力)车|助力|脚踏|踏板感应|快插头|\b(?:e-?bikes?|bikes?|bicycles?|pedal assist|pas|lectric|aventon|derailleur|hub motor)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-25', risk, unsure, calm, search };
  if (node) module.exports = api; else root.EbikeAtlas = api;
})(typeof self !== 'undefined' ? self : this);
