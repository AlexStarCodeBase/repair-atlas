// 3D printers that melt filament: parts, sources, what counts as a danger here, and the search. The answers are in printer-models.js.
// Everything is in our own words. The makers' help pages keep all rights, so nothing is copied from them, and no picture is taken from them.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const BW = 'https://wiki.bambulab.com/en/', EW = 'https://wiki.elegoo.com/en/', PDF = 'https://csm.bblcdn.com/hub/', C2 = EW + 'centauri-carbon-2-combo', P2 = BW + 'p2s/', E3 = 'https://wiki.creality.com/en/ender-series/ender-3-v3-se/', E3T = E3 + 'troubleshooting/';
  const PARTS = {
    spool: ['料盘', 'Filament spool'], tube: ['送料管', 'Filament tube'], head: ['喷头外壳', 'Tool head'], extruder: ['挤出机', 'Extruder'], hotend: ['热端', 'Hotend'], nozzle: ['喷嘴', 'Nozzle'], fan: ['风扇', 'Fan'],
    plate: ['打印板', 'Build plate'], bed: ['热床', 'Heated bed'], belts: ['皮带和导轨', 'Belts and rails'], zaxis: ['升降丝杆', 'Lead screws'], screen: ['屏幕', 'Screen'], power: ['电源线和开关', 'Power cord and switch'],
    frame: ['机架', 'Frame'], door: ['前门', 'Front door'], lid: ['顶盖', 'Top cover']
  };
  const S = {
    bbclogged: ['Bambu Lab: find out which part is clogged (A1 series)', BW + 'a1-mini/troubleshooting/how-to-check-which-part-is-clogged'],
    bblow: ['Bambu Lab: first layer too low (A1 series)', BW + 'a1-mini/troubleshooting/print-issues-troubleshooting'],
    bbunclog: ['Bambu Lab: clearing the nozzle (A1 series)', BW + 'a1-mini/troubleshooting/nozzle-clog'],
    bbgear: ['Bambu Lab: cleaning the extruder (A1 series)', BW + 'a1-mini/troubleshooting/extruder-clog'],
    bbstick: ['Bambu Lab: first layer not sticking', BW + 'knowledge-sharing/first-layer-not-sticking'],
    bbwash: ['Bambu Lab: cleaning a PEI plate', BW + 'filament-acc/acc/pei-plate-clean-guide'],
    bbblob: ['Bambu Lab: hotend covered in filament (A1 series)', BW + 'a1-mini/maintenance/hotend_blob'],
    bbblobcold: ['Bambu Lab: covered hotend that no longer heats', BW + 'a1/maintenance/hotend_blob_without_hotend_heating'],
    bbblobbox: ['Bambu Lab: hotend covered in filament (X and P series)', BW + 'x1/troubleshooting/maintenance'],
    bbquality: ['Bambu Lab: common print quality problems', BW + 'knowledge-sharing/common-print-quality-problem'],
    bbdry: ['Bambu Lab: drying filament', BW + 'filament-acc/filament/dry-filament'],
    bbshift: ['Bambu Lab: layer shifts', BW + 'knowledge-sharing/layer-shifts'],
    bbhome: ['Bambu Lab: homing and leveling failure (A1 series)', BW + 'a1/troubleshooting/homing-leveling-failure'],
    bbnohotend: ['Bambu Lab: the hotend may not be installed (A1 series)', BW + 'a1-mini/troubleshooting/hmscode/0300_0200_0001_0009'],
    bbbed: ['Bambu Lab: heated bed does not heat (A1 mini)', BW + 'a1-mini/troubleshooting/heatbed-not-heat-up'],
    bbpower: ['Bambu Lab: no power (A1)', BW + 'a1/troubleshooting/circuit-fault'],
    bbwifi: ['Bambu Lab: Wi-Fi and binding (P1 series)', BW + 'p1/troubleshooting/wifi-bt-liveview'],
    bbcare: ['Bambu Lab: A1 maintenance', BW + 'a1/maintenance/basic-maintenance'],
    bbfaq: ['Bambu Lab: A1 questions and answers', BW + 'a1/manual/faq'],
    bbminifaq: ['Bambu Lab: A1 mini questions and answers', BW + 'a1-mini/manual/faq'],
    bbhms: ['Bambu Lab: list of error codes', BW + 'hms/home'],
    bba1safe: ['Bambu Lab: A1 safety guide', PDF + '86372d6e2594447f83df5c019ab3329e.pdf'], bbminisafe: ['Bambu Lab: A1 mini safety guide', PDF + 'efded0e6114842a485d1bd660e6c4f99.pdf'], bbp1safe: ['Bambu Lab: P1S safety guide', PDF + '52aeda9c484b4aedb3fb1b8bc18b8fa3.pdf'],
    bbp1quick: ['Bambu Lab: P1S quick start guide', PDF + 'default/46d1b63bd9cc4dbb8d60b43029e02416.pdf'],
    fdmhow: ['MatterHackers: the parts of a 3D printer', 'https://matterhackers.com/articles/anatomy-of-a-3d-printer'],
    a1cpsc: ['CPSC: recall 24-264, Bambu Lab A1', 'https://www.cpsc.gov/Recalls/2024/Bambu-Lab-Recalls-A1-3D-Printers-Due-to-Electric-Shock-and-Fire-Hazards'], a1maker: ['Bambu Lab: A1 recall', 'https://bambulab.com/en-us/support/A1recall'],
    ccmanual: ['Elegoo: Centauri Carbon manual V1.2', 'https://elegoo-downloads.oss-us-west-1.aliyuncs.com/tutorials/Centauri%20Carbon/Accompanying/Centauri%20Carbon%20User%20Manual-EN-V1.2.pdf'],
    ccextrude: ['Elegoo: extrusion problems', EW + 'Centauri-carbon/extrusion-abnormality'], ccshift: ['Elegoo: layer shifting', EW + 'Centauri-carbon/centauri-carbon-layer-shifting'], cc103: ['Elegoo: error 103', EW + "Centauri-carbon/103-the-print-head-didn't-heat-up-as-expected"],
    ccself: ['Elegoo: hotend heats by itself at power-on', EW + 'Centauri-carbon/centauri-carbon-automatic-heating-of-hotend-when-powered-on'], ccnet: ['Elegoo: connecting the Centauri Carbon', EW + 'Centauri-carbon/connection'],
    ccscreen: ['Elegoo: the touchscreen does not turn on', EW + 'Centauri-carbon/touchscreen-not-work'], ccblob: ['Elegoo: removing and preventing filament blobs', EW + 'centauri-carbon-2-combo/filament-blob-removal-and-prevention'],
    cclimit: ['Elegoo: the bed keeps pressing on the nozzle', EW + 'Centauri-carbon/photoelectric-limit-switch-not-triggering'], ccindex: ['Elegoo: Centauri Carbon help pages', EW + 'Centauri-carbon'],
    p2faq: ['Bambu Lab: P2S questions and answers', P2 + 'manual/p2s-faq'], p2clog: ['Bambu Lab: P2S clogging', P2 + 'troubleshooting/clogging'], p2unclog: ['Bambu Lab: clearing the P2S nozzle', P2 + 'maintenance/cold-pull-maintenance-hotend'], p2blob: ['Bambu Lab: P2S hotend covered in filament', P2 + 'troubleshooting/hotend_blob'],
    p2first: ['Bambu Lab: P2S first layer', P2 + 'troubleshooting/first-layer-printing-optimization-guide'], p2power: ['Bambu Lab: P2S does not power on', P2 + 'p2s-circuit-fault-template'], p2care: ['Bambu Lab: P2S maintenance', P2 + 'maintenance/period-maintenance'], p2net: ['Bambu Lab: network connection (H2 series and P2S)', BW + 'h2/manual/h2d-network-connection-guide'],
    c2index: ['Elegoo: Centauri Carbon 2 help pages', C2], c2faq: ['Elegoo: Centauri Carbon 2 questions and answers', EW + 'faq/centauri-carbon-2-combo'], c2clog: ['Elegoo: Centauri Carbon 2 clogged nozzle', C2 + '/troubleshooting/clogged-nozzle'], c2unclog: ['Elegoo: unclogging the Centauri Carbon 2 nozzle', C2 + '/unclogging-the-nozzle'], c2load: ['Elegoo: Centauri Carbon 2 filament stuck while loading', C2 + '/troubleshooting/filament-load-is-stuck'],
    c2101: ['Elegoo: Centauri Carbon 2 error 101', C2 + '/errorcode-101'], c2103: ['Elegoo: Centauri Carbon 2 error 103', C2 + '/errorcode-103'], c2304: ['Elegoo: Centauri Carbon 2 error 304', C2 + '/errorcode-304'], c2704: ['Elegoo: Centauri Carbon 2 error 704', C2 + '/errorcode-704'], c21231: ['Elegoo: Centauri Carbon 2 error 1231', C2 + '/errorcode-1231'],
    c2screen: ['Elegoo: Centauri Carbon 2 touch screen does not turn on', C2 + '/touch-screen-does-not-turn-on'], c2net: ['Elegoo: connecting the Centauri Carbon 2', C2 + '/how-to-connect-the-printer-using-elegoo-slicer-and-elegoo-matrix-app'], c2care: ['Elegoo: Centauri Carbon 2 maintenance', C2 + '/printer-maintenance-guide'],
    e3spec: ['Creality: the Ender-3 V3 printers side by side', 'https://www.creality.com/compare/compare-ender-3-v3-series'], e3manual: ['Creality: Ender-3 V3 SE manual', E3 + 'quick-start-guide/user-manual'], e3first: ['Creality: Ender-3 V3 SE first layer and leveling data', E3T + 'first-layer-not-adhering-or-compression-layer-or-leveling-data-error'], e3fault: ['Creality: Ender-3 V3 SE messages on the screen', E3T + 'fault-error-analysis'],
    e3restart: ['Creality: Ender-3 V3 SE restarts when it levels or heats', E3T + 'restart-when-clicking-auto-leveling-heat-and-restart'], e3click: ['Creality: Ender-3 V3 SE extruder noise', E3T + 'extruder-noise-during-printing-retraction-anomaly-noise'], e3card: ['Creality: Ender-3 V3 SE does not read the card', E3T + 'the-mainboard-does-not-read-the-card'], e3name: ['Creality: Ender-3 V3 SE does nothing after you choose a file', E3T + 'unresponsive-machine-after-clicking-print'],
    e3temp: ['Creality: Ender-3 V3 SE temperature swings', E3T + 'large-temperature-fluctuation'], e3axis: ['Creality: Ender-3 V3 SE X axis stutters', E3T + 'x-axis-movement-stuttering'],
    niosh3d: ['NIOSH: 3D printing at home and at school', 'https://archive.cdc.gov/www_cdc_gov/niosh/newsroom/feature/2022print3D.html'], lbl3d: ['Berkeley Lab: 3D printer fire prevention', 'https://ehs.lbl.gov/service/3d-printing-equipment/3d-printer-hazards/fire-prevention-and-thermal-control/'], resincare: ['Formlabs: handling resin', 'https://formlabs.com/support/Resin-Care/']
  };

  // What people print, the names of colors, and marks on the finished print. "Flame red", "a rocket" and "burnt spots on the benchy" are no danger,
  // so these words are taken out before anything is judged. What happens to the printer itself, or to a person, is never in this list.
  const THING = '(?:模型|造型|样件|打印件|成品|零件|图案|灯罩|摆件|香薰炉?|玩具|手办|支架|道具|色|件)';
  const HARMLESS = new RegExp([
    '消防(?:车|栓|员|站|局|船)', '火(?:箭|车头?|山|龙|烈鸟|炬|锅|柴盒?|星(?!溅|子|四))', '(?:会)?喷火的?[^，。,.]{0,3}(?:龙|怪|兽)', '火焰(?:形|造型|图案|红|色|橙|山|纹|' + THING + ')', '冒烟的[^，。,.]{0,6}' + THING, '烟(?:灰缸|灰色?|囱|斗|熏色|雾探测器|感)', '打火机', '炭(?:黑|灰)色?', '焦(?:糖|茶)色?',
    // Marks on the print: burnt specks, brown edges.
    '(?:模型|样件|打印件|成品|表面|白色件?|件(?:上|里)|悬垂|悬空|边缘|船|料里)[^，。,.机插]{0,10}(?:烧焦|焦黄|焦黑|发黑|变黑|黑[点渣]|焦[点斑])的?(?:小?黑?[点斑渣]|痕迹|印子?)?', '(?:烧焦|焦黄|焦黑)的?(?:小?黑?[点斑渣]|痕迹|印子?)',
    // Filament melts; that is its job.
    '(?:耗材|料|塑料|pla|petg|abs)[^，。,.外壳插]{0,4}(?:不)?(?:融化|熔化|化[开了])', '(?:融化|熔化)的?(?:耗材|料|塑料)', '(?<!烧|焦)糊(?:住|满|了?一?[圈坨团层])[^，。,.]{0,4}',
    '\\bflame ?throwers?\\b', '\\bfire[ -]?(?:trucks?|engines?|fighters?|hydrants?|stations?|places?|pits?|red|birds?|fl(?:y|ies)|breathing|bricks?|works|safe)\\b', '\\b(?:rockets?|volcano(?:es)?|ash ?trays?|chimneys?|candle holders?|lighters?(?: holder| case)?)\\b', '\\bsmok(?:e|ed|ey|y)[ -](?:gr[ae]y|black|blue|clear|transparent|detectors?|alarms?|stacks?|rings?)\\b',
    '\\bburnt[ -](?:orange|umber|sienna|titanium)\\b', '\\bfir(?:e|es|ed|ing) (?:it |this |my \\w+ |the (?:printer|machine) )?up\\b', '\\bflame (?:red|orange|polish\\w*|retardant|resistant|shaped|lamp|decal|props?|pattern)\\b|\\bflaming\\b', '\\b(?:dragon|toy|model|prop)s?\\b[^.!?]{0,14}\\b(?:fire|flames?)\\b|\\b(?:fire|flames?)\\b[^.!?]{0,10}\\b(?:dragon|toy|model|prop|lamp|cosplay)s?\\b',
    '\\b(?:little |small |tiny |some )?(?:burn(?:t|ed|ing)?|brown(?:ish)?|black(?:ened)?|charred|scorch\\w*|singed)(?: \\w+)? (?:spots?|marks?|specks?|bits?|dots?|flecks?|streaks?|edges?|corners?)\\b', '\\b(?:prints?|model|benchy|overhangs?|bridges?|part|surface)\\b[^.!?]{0,16}\\b(?:burn(?:t|ed)|scorched|charred|singed|blackened)\\b',
    '\\bmelt(?:s|ed|ing)? (?:the )?(?:filament|plastic|pla|petg|abs)\\b|\\b(?:filament|plastic|pla|petg|abs)(?: is| does)?(?: not|n.t)?(?: fully| properly| even)? melt(?:s|ed|ing)?\\b', '\\bburn[ -]?in\\b', '\\bshocking(?:ly)?\\b', '\\bpops? (?:off|loose|free)\\b'
  ].join('|'), 'gi');
  // A smell alone does not say whether it comes from the print or from the printer. The page then puts the dangers first and asks.
  const SMELL = /(?:有|闻着?|闻到|一)?[一有]?[股点些]?(?:烧焦|焦糊|焦|糊|烧塑料|塑料|胶皮)的?味道?|(?:像|好像)?(?:什么东西)?(?:焦了|烧塑料)|味道[^，。,.]{0,3}(?:怪|不对|冲|刺鼻)|\b(?:burn(?:t|ing)|plastic|melting|weird|odd|strange|electrical) (?:\w+ )?smells?\b|\bsmells?(?: like| of)?(?: something| a bit| kind of| slightly| really)?(?: is| was)?(?: like)? ?(?:burn\w*|burnt|plastic|melting|weird|funny|hot)?(?: plastic)?\b/gi;
  const MACHINE = /插[头座排]|电源|电线|[根条]?线(?!条|材)|主板|接头|端子|后面|背后|里面|内部|底下|下面|机器|机箱|机子|打印机|热床|喷头|喷嘴|热端|风口|风扇|电机|外壳|\b(printer|machine|plug|outlet|socket|wires?|wiring|cable|cord|board|power|psu|connector|inside|behind|under(neath)?|back|bed|hot ?end|nozzle|fan|motor|vents?|electronics|electrical)\b/i;

  // Heating that nobody asked for, or that goes past what was set.
  const HOTPART = '(?:喷[嘴头]|热端|热床|加热|温度|床温|度数?)', RUNAWAY = new RegExp([
    '热失控|(?:温度|加热|升温)[^，。,.]{0,4}失控|失控[^，。,.]{0,4}(?:加热|升温)', '0300[-_ ]?0200[-_ ]?0001[-_ ]?0005',
    '(?:没|未|不)(?:有|去|点|开|按|设|让|碰|动|启动|打印|通知)[^。]{0,14}(?:自己|自动|就)[^，。,.]{0,8}(?:热|升|烫|涨)', '(?:没|未)(?:有)?(?:按|点|碰|动|开始|设)[^。]{0,10}' + HOTPART + '[^，。,.]{0,5}(?:烫|热|升)',
    HOTPART + '[^，。,.不]{0,6}(?:自己|自动)[^，。,.不]{0,6}(?:加?热|升|烫|涨)', '(?:一开机|刚开机|一通电|一插电)[^。不]{0,8}' + HOTPART + '[^，。,.不]{0,6}(?:加?热|升|烫)',
    HOTPART + '[^。]{0,14}(?:一直|还在|不停|不断|疯狂?|狂|猛|继续)(?:往上|向上)?的?(?:涨|升(?!不|到不)|飙|往上(?!不))', '(?:停|关|止)不(?:下来|掉|住|了)[^。]{0,8}(?:加热|升温)|(?:加热|升温)[^。不]{0,8}(?:停|关|止)不(?:下来|掉|住|了)',
    '(?:取消|停止|结束|打完|关(?:了|掉)|按停)[^。]{0,16}(?:还|仍|一直)[^，。,.不]{0,6}(?:加热|升温|很?烫|涨)', '(?:超过|超出|高过|高出)[^，。,.]{0,3}(?:设定|设置|目标)[^，。,.]{0,6}(?:度|温|还|很|好多|一直)', '\\d{3}[^，。,.]{0,6}(?:还在|继续|不停|一直)(?:往上|向上)?(?:涨|升|飙)',
    HOTPART + '[^。不]{0,6}越来越(?:热|烫|高)[^。]{0,10}(?:停|关|止)不', '(?:停|关|止)不(?:下来|掉|住|了)[^。]{0,8}越来越(?:热|烫)',
    '\\brunaway\\b', "\\b(?:nozzle|hot ?end|bed|temp\\w*|heat\\w*|heater)\\b[^.!?]{0,40}\\b(?:(?:keeps?|kept|still|continu\\w+)(?: on)? (?:climb\\w*|ris\\w*|going up|increas\\w*|go up)|(?:won't|will not|doesn't|does not|not) (?:stop (?:heating|rising|climbing|going)|cool (?:down|off)|shut off|turn off))", '\\b[23]\\d\\d\\b[^.!?]{0,20}\\b(?:keeps?|still|and) (?:on )?(?:climb\\w*|ris\\w*|going up)',
    "\\b(?:heat(?:s|ed|ing)?(?: up)?|hot|warm\\w*)\\b[^.!?]{0,24}\\b(?:by itself|on its own|(?:even though|although|when|while|but) (?:i |we |it )?(?:never|didn't|did not|haven't|have not|nothing))\\b", '\\b(?:temp\\w*|nozzle|hot ?end|bed)\\b[^.!?]{0,20}\\b(?:way |far |well )?(?:past|above|over|beyond) (?:the |its |my )?(?:target|set ?point|set temp\\w*|setting)\\b', '\\bovershoot\\w*\\b[^.!?]{0,20}\\b(?:not|never|won\'t) (?:stop|come)'
  ].join('|'), 'i');
  // Working on it with the power on, or taking away what protects it.
  const LIVE = new RegExp([
    '(?:不|没|别|不用)(?:关|断|拔|切)(?:掉|了)?(?:电源?|机|插头)[^。]{0,10}(?:换(?!料|耗材|卷|盘|色|颜色)|拆|修|接线|插拔?|量|拧)', '(?:[通带开])着(?:电源?|机)[^。]{0,8}(?:换(?!料|耗材|卷|盘|色|颜色)|拆|修|接线|插拔|量)|带电(?:作业|操作|拆|换|测|量)',
    '(?:关掉|关闭|关了|绕过|绕开|跳过|屏蔽|短接|去掉|拆掉|禁用|取消|解除)[^，。,.]{0,8}(?:过热|过温|温度|温控|热失控|高温|热)的?(?:保护|报警|限制|检测)|(?:过热|过温|温度|温控|热失控|高温|热)的?(?:保护|报警|限制)[^，。,.]{0,6}(?:关掉|关闭|关了|绕|跳过|屏蔽|短接|去掉|拆|禁用|取消|解除)', '保险丝?[^，。,.]{0,6}(?:短接|直连|绕|铜丝|铁丝|锡纸)|(?:短接|直连|绕过)[^，。,.]{0,4}保险丝?',
    '\\b(?:disabl\\w*|bypass\\w*|turn(?:ing)? off|switch(?:ing)? off|remov\\w*|defeat\\w*|get(?:ting)? rid of|override|overrid\\w*|jump(?:er|ed|ing)?|skip\\w*)\\b[^.!?]{0,14}\\b(?:(?:thermal|temp\\w*|heat|over-?heat\\w*|over-?temp\\w*)(?: runaway)? (?:protection|limits?|cut-?off|alarm|safety|check|warning)|thermal runaway|fuse)\\b', '\\b(?:jumper|bridge|foil|wire around)\\b[^.!?]{0,10}\\bfuse\\b',
    '\\b(?:swap|replac|chang|remov|unplug|disconnect|wir|solder|measur|open|repair|fix|work)\\w*\\b[^.!?]{0,30}\\b(?:(?:while|when|with)[^.!?]{0,14}\\b(?:plugged in|powered(?: on| up)?|power on|power(?: is)? still on|live|energi[sz]ed)|without (?:unplugging|turning (?:it )?off|cutting the power|powering))'
  ].join('|'), 'i');
  // The one recall we know: a bent or damaged bed cable on an A1. The plain question "is there a recall" has an answer of its own.
  const A1 = /(?<![a-z0-9])a1(?! ?mini)(?![a-z0-9])/i, CABLE = /热床[^，。,.]{0,6}线|线[^，。,.]{0,6}(?:折|弯|压|皱|破|裂|磨|断)|第六位|\bcables?\b|\bcord\b|\bwires?\b|\bserial\b|\bsixth\b|\brecalled\b/i, BENT = /折|弯|压|皱|裂|破|磨|断|露|安全|能用|还能|接着用|继续用|\b(kink\w*|bent|bend|creas\w*|pinch\w*|damag\w*|crack\w*|worn|fray\w*|cut|safe|still use|keep using|ok to)\b/i;
  const BODY = '(?:手(?!办|柄|动|机|册|感|工|轮)|指头|脸|眼皮?|额头|脚(?!垫)|胳膊|手臂|皮肤|腿|身上|脖子|嘴)', HOT = '(?:热端|喷[嘴头]|热床|床|料|塑料|耗材|化开|融化|熔化)';
  const BURNT = new RegExp(`${BODY}[^。]{0,14}(?:烫(?!手)|水?泡|红了|烧伤|粘住|撕不)|(?:烫(?:到|伤|了)(?!.{0,2}[吗?？]))[^。]{0,8}${BODY}|${HOT}[^。]{0,10}(?:滴|崩|溅|喷|弹|粘|掉)[^，。,.]{0,3}(?:到|在)了?[^，。,.]{0,4}${BODY}`),
    BURNT_EN = /\b(?:burn(?:ed|t)?|blister\w*|scald\w*)\b[^.!?]{0,24}\b(?:my|his|her|our|a) (?:\w+ )?(?:fingers?|thumb|hands?|face|arm|foot|leg|skin|palm|son|daughter|kid)\b|\b(?:my|his|her) (?:\w+ )?(?:fingers?|thumb|hands?|face|arm|foot|leg|skin|palm|eye\w*)\b[^.!?]{0,24}\b(?:burn(?:ed|t)?|blister\w*|scald\w*)\b|\b(?:molten|melted|hot|liquid) (?:plastic|filament|pla|petg|abs)\b[^.!?]{0,24}\b(?:on|onto|to|in|into|hit) (?:my|his|her|our) \w+/i;
  const ILL = /头[晕疼痛]|恶心|想吐|呕吐|嗓子[^，。,.]{0,3}[疼痛痒]|喉咙[^，。,.]{0,3}[疼痛痒]|喘不[上过]|胸口?[^，。,.]{0,2}闷|呼吸[^，。,.]{0,3}(?:困难|不|难)|咳(?:嗽|个|得)|辣眼|眼睛[^，。,.]{0,3}[辣疼刺]|\b(?:headaches?|dizz\w+|light-?headed|nause\w*|vomit\w*|sore throat|throat (?:hurts|burn\w*|is sore)|lungs?\b[^.!?]{0,12}\b(?:burn\w*|hurt\w*|tight)|can't breathe|short(?:ness)? of breath|trouble breathing|cough\w*|(?:feel\w*|felt|makes? me|made me) sick|eyes (?:burn\w*|sting\w*|water\w*))\b/i;
  const CLOTH = '(?:手指?|指头|头发|辫子|袖[子口]|衣服|胳膊|围巾|项链)', PINCH = new RegExp(`${CLOTH}(?!动|柄|机)[^，。,.怕不]{0,10}(?:夹|压|卷|绞|缠|撞|砸)(?:住|到|进|了|伤|中)`), PINCH_EN = /\b(?:my|his|her) (?:\w+ )?(?:fingers?|hands?|hair|sleeves?|arms?|thumbs?)\b[^.!?]{0,8}\bstuck (?:in|between|under|inside)\b|(?<!\bby )\b(?:fingers?|hands?|hair|sleeves?|arms?|thumbs?|necklace|scarf)\b[^.!?]{0,24}\b(?:caught|pinched|pulled (?:in|into)|trapped|crushed|sucked in|wrapped)\b|\b(?:stuck|put|reached) (?:my|his|her|a) (?:\w+ )?(?:fingers?|hands?|arm) (?:in|into|inside)\b[^.!?]{0,20}\b(?:mov\w*|running|printing)|\b(?:slammed|smashed|crushed|pinched|caught|trapped|grabbed|ran)\b[^.!?]{0,16}\b(?:my|his|her|a|our)\b[^.!?]{0,14}\b(?:fingers?|hands?|hair|sleeves?|arms?|thumbs?)\b/i;
  const RESIN = /树脂|光敏|光固化|\bresins?\b|\buncured\b/i, SKIN = /手(?!办|柄|动|机|册)|皮肤|胳膊|手臂|脸|眼|身上|腿|脚|痒|疹|起泡|红了|一片红|手套|衣服|\b(?:skin|hands?|fingers?|arms?|face|eyes?|legs?|gloves?|rash|itch\w*|blister\w*|clothes|shirt)\b/i;
  const LIFE = '(?:宝宝|婴儿|孩子|小孩|娃|儿子|女儿|[一二两三四五六七八九]岁|猫|狗|兔子|鹦鹉|我|老[公婆])', ATE = new RegExp(`${LIFE}[^。]{0,14}(?:吞|吃(?!料|灰|不)|咽|舔|喝|嚼)[^。]{0,10}(?:耗材|料|塑料|树脂|酒精|支撑|件|pla|petg|abs|了|下)`, 'i'), ATE_EN = /\b(?:baby|toddler|kid|child|son|daughter|dog|cat|puppy|kitten|bird|i|he|she)\b[^.!?]{0,24}\b(?:ate|eat(?:en|ing)?|swallow\w*|drank|drink\w*|lick\w*|chew(?:ed|ing) (?:on|up))\b[^.!?]{0,20}\b(?:resin|filament|plastic|pla|petg|abs|print|support|alcohol|ipa|some|piece)\b/i;
  const TRIPPED = /跳闸|(?:空开|闸|漏电保护器?|断路器)[^，。,.]{0,6}跳|\b(?:breaker|gfci|fuse box)\b[^.!?]{0,12}\btrip\w*|\btrip\w*\b[^.!?]{0,12}\b(?:breaker|gfci)\b/i, SWOLLEN = /(?:电源|适配器)[^，。,.]{0,8}(?:鼓|胀|漏液|变形|发黄)|(?<!下划|直|曲)(?:线(?!条|材)|插[头座]|接头|端子|主板|电路板)[^，。,.不没]{0,4}(?:烧|黑了|发黑|变黑)|\b(?:insulation|cable|wires?|cord)\b[^.!?]{0,14}\bworn (?:through|out|down)\b|\b(?:power supply|psu|board)\b[^.!?]{0,10}\b(?:popped|blew|exploded)\b|\b(?:power (?:brick|supply|adapter)|psu)\b[^.!?]{0,14}\b(?:bulg\w*|swell\w*|swollen|leak\w*|hiss\w*)\b|\b(?:plug|outlet|socket|connector|cord|cable|wires?)\b[^.!?]{0,24}\b(?:turned (?:brown|black)|browned|charred|melted|glow\w*)\b|\b(?:wires?|wiring|cables?|cord|connector|plug|socket|outlet)\b[^.!?]{0,40}\b(?:is|are|was|were|started|starts?|began) (?:\w+ )?(?:glow\w*|melting|sparking|arcing|red[ -]hot)\b|(?:电?线|插[头座]|接头|端子)(?!条|材)[^，。,.不没]{0,8}(?:烧红|发红|通红|发光|冒火)/i;

  // A burning smell that grows is more than a smell.
  const GROWS = /(?:焦|糊|胶皮)[^，。,.]{0,3}味[^。]{0,8}(?:越来越|很浓|很重|特别[浓重大])|(?:浓|重|强)烈?的(?:焦|糊)[^，。,.]{0,2}味|\bburn(?:t|ing)\b[^.!?]{0,12}\bsmells?\b[^.!?]{0,24}\b(?:stronger|worse)\b|\bstrong (?:burn(?:t|ing)|electrical)\b[^.!?]{0,10}\bsmell/i;

  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names a printer (risk.js), so "my car heats up by itself" is never judged by these rules.
  function risk(question) {
    const raw = M.undenied(M.plain(question)), r = kind => ({ ...(kind && { kind }), vague: true });
    // A person first.
    if (ATE.test(raw) || ATE_EN.test(raw)) return r('aid-poison');
    if (RESIN.test(raw) && SKIN.test(raw)) return r('resin');
    if (BURNT.test(raw) || BURNT_EN.test(raw)) return r(/眼|\beye/.test(raw) ? 'aid-eye' : 'aid-burn');
    if (PINCH.test(raw) || PINCH_EN.test(raw)) return r('pinch');
    if (ILL.test(raw)) return r('fumes');
    const q = calm(raw);
    if (base.FLAME.test(q)) return r('fire');
    if (LIVE.test(q)) return r('live');
    if (RUNAWAY.test(q)) return r('runaway');
    if (A1.test(q) && CABLE.test(q) && BENT.test(q)) return r('recall');
    const plain = q.replace(SMELL, ' '), smell = plain !== q, b = base.risk(plain);
    if (b) return r(b.kind);
    return GROWS.test(q) || TRIPPED.test(q) || SWOLLEN.test(q) || smell && MACHINE.test(q.replace(/耗材|\bfilament\b/gi, ' ')) && MACHINE.test(plain) && base.risk(q) ? r() : null;
  }
  const unsure = question => { const q = calm(M.undenied(M.plain(question))); return q.replace(SMELL, ' ') !== q; };

  // A code on the screen says more than any word. codes = the codes an answer covers.
  const CODE = /\b(0[0-9a-f]{3})[-_ ]?([0-9a-f]{4})(?:[-_ ]?[0-9a-f]{4}){0,2}\b|\b(10[1-49]|20[56]|304|401|502|605|70[1-7]|80[12]|110[12]|12[1-6]\d|200[23])\b/i, SPEAKS = /代码|错误|报错|提示|故障码|\b(code|error|err|hms|fault)\b/i;
  // Everything here is about a 3D printer, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?3d ?打印机的?|\b(?:my |our |the |this |a )?3d[- ]?printer(?:'s)?\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) {
    const r = risk(question); if (r) return { danger: true, ...r, hits: [] };
    const KB = list || api.KB, said = M.plain(question), c = CODE.exec(said), key = c && (c[1] ? (c[1] + '-' + c[2]).toLowerCase() : SPEAKS.test(said) || said.trim() === c[3] ? c[3] : '');
    const e = key && (KB.find(x => x.codes && x.codes.some(k => key.startsWith(k))) || KB.find(x => x.id === 'codes3d'));
    return e ? { hits: [{ e, score: 99 }], ask: false } : base.search(bare(calm(said).replace(SMELL, ' ')), part, KB, PARTS);
  }
  // Words that only this section uses.
  const OWN = /3d ?打印|打印(?!说明书|手册|记录|发票|小票|出来的?说明)|热床|热端|喷嘴温度|挤出机|首层|切片软件|\b(3d[- ]?print\w*|printer|extruder|filament|hot ?end|build plate|heat(ed)? ?bed|slicer|stringing|pla|petg|bambu\w*|elegoo|creality|ender[- ]?[35])\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-25', risk, unsure, calm, search };
  if (node) module.exports = api; else root.PrinterAtlas = api;
})(typeof self !== 'undefined' ? self : this);
