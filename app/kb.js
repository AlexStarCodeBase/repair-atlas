// Repair Atlas knowledge base + local search. Steps are written in our own words; each entry links its source.
(function (root) {
  const ASK = typeof module !== 'undefined' ? require('./coffee-ask.js') : root.AtlasCoffeeAsk;   // everyday questions, not faults
  const G = 'https://www.seattlecoffeegear.com/blogs/learning-center/', W = 'https://wiki.wholelattelove.com/Gaggia%20Classic%20Pro/troubleshooting';
  const K = 'https://producthelp.kitchenaid.com/Countertop_Appliances/Coffee_and_Espresso/Espresso/Semi-Automatic_with_Burr_Grinder/Operation/';
  const S = {
    flow: ['Seattle Coffee Gear: No water flow', G + 'espresso-machine-no-water-flow'],
    bflow: ['Breville: No or little water from brew head', 'https://www.breville.com/en-au/support/article/ka0QU000002koGnYAI'],
    prime: ['Clive Coffee: Vibratory pump re-priming', 'https://support.clivecoffee.com/en/articles/16427374-espresso-tech-101-vibratory-pump-re-priming?hsLang=en'],
    noise: ['Seattle Coffee Gear: Loud pump', G + 'espresso-machine-pump-loud-noisy'],
    milkhot: ['Clive Coffee: Milk not hot enough', 'https://clivecoffee.com/blogs/learn/milk-not-hot-enough-when-steaming-how-to-fix-it'],
    hotter: ['Seattle Coffee Gear: Keeping espresso hot', 'https://www.seattlecoffeegear.com/blogs/scg-blog/brew-tip-some-like-it-hot'],
    leak: ['Seattle Coffee Gear: Group head leaks', G + 'espresso-machine-leaking-from-group-head'],
    bottom: ['Seattle Coffee Gear: Leaks from the bottom', G + 'espresso-machine-leaking-from-bottom'],
    gasket: ['Seattle Coffee Gear: Gasket and shower screen', G + 'replacing-group-gasket-shower-screen'],
    steam: ['Seattle Coffee Gear: Poor steam', G + 'why-is-my-espresso-machine-steaming-poorly'],
    kwand: ['KitchenAid: Steam wand concerns', 'https://producthelp.kitchenaid.com/Countertop_Appliances/Coffee_and_Espresso/Espresso/Semi-Automatic/Steam_Wand/Steam_Wand_Concerns_-_Espresso_Machine'],
    brev: ['Breville: Espresso machine problems', 'https://www.breville.com/en-us/blog/coffee-and-espresso/espresso-machine-problems'],
    trip: ['Seattle Coffee Gear: Tripping the breaker', G + 'espresso-machine-tripping-breaker'],
    tray: ['Seattle Coffee Gear: Water in the drip tray', G + 'water-in-drip-tray'],
    valve: ['Whole Latte Love: 3-way solenoid valve', 'https://www.wholelattelove.com/blogs/tech-tips/3-way-solenoid-valve'],
    wll: ['Whole Latte Love: Gaggia Classic Pro troubleshooting', W],
    low: ['KitchenAid: Not building pressure', K + 'Not_Building_Pressure'],
    high: ['KitchenAid: Too much pressure', K + 'Too_Much_Pressure'],
    shots: ['Clive Coffee: Fix bad shots', 'https://clivecoffee.com/blogs/learn/espresso-troubleshooting-guide-fix-bad-shots-clive-coffee'],
    brevman: ['Breville: BES870 manual, beans and storage', 'https://assets.breville.com/BES870/BES870_USCM_IB_O21.pdf'], gagman: ['Gaggia: Classic E24 manual, long breaks and frost', 'https://www.gaggia.com/app/uploads/2023/10/6420-010-43466-MANUAL-GAG.-CLASSIC-E24-USA-Rev-00-6.pdf'],
    cupgr: ['Seattle Coffee Gear: Grounds in the cup', G + 'grounds-in-coffee-or-espresso-cup'], dialin: ['Breville: How to dial in espresso', 'https://www.breville.com/en-us/blog/coffee-and-espresso/how-to-dial-in-espresso'], milkhow: ['Seattle Coffee Gear: How to steam milk', G + 'how-to-steam-milk-for-espresso'], hardwater: ['Seattle Coffee Gear: Water for espresso machines', G + 'hard-water-espresso-machine'], moldtank: ['Reviewed: Mold in a coffee maker', 'https://www.reviewed.com/cooking/features/your-coffee-maker-is-full-of-mold-heres-how-to-clean-it'],
    sourbit: ['Seattle Coffee Gear: Sour or bitter espresso', G + 'why-does-my-espresso-taste-sour-or-bitter'], ksour: ['KitchenAid: Sour espresso', K.replace('Operation/', 'Brew_Performance/') + 'Sour_Tasting_Espresso'],
    chan: ['Niche Coffee: Channelling', 'https://www.nichecoffee.co.uk/blogs/exploring-coffee/why-are-your-shots-channelling'],
    spray: ['Clive Coffee: Portafilter leaks or sprays', 'https://clivecoffee.com/blogs/learn/how-to-fix-a-portafilter-that-leaks-or-sprays-the-right-parts'],
    bslip: ['Breville: Why a portafilter slips out', 'https://www.breville.com/en-au/support/article/ka0QU000002knkXYAQ'],
    bvent: ['Breville: Portafilter stuck or hard to remove', 'https://www.breville.com/en-au/support/article/ka0QU000002kn6DYAQ'],
    heat: ['Seattle Coffee Gear: Not heating up', G + 'espresso-machine-not-heating-up'],
    on: ['Seattle Coffee Gear: Won\'t turn on', G + 'espresso-machine-wont-turn-on'],
    scale: ['Seattle Coffee Gear: How to descale', G + 'how-to-descale-espresso-machine'],
    sensor: ['Seattle Coffee Gear: Water detection sensors', 'https://www.seattlecoffeegear.com/blogs/scg-blog/ask-gail-troubleshooting-water-detection-sensors']
  };
  const CHECKED = '2026-12-21';

  const PARTS = {
    tank:   ['水箱', 'Water tank'],
    pump:   ['水泵', 'Pump'],
    boiler: ['锅炉与加热器', 'Boiler and heater'],
    valve:  ['三通电磁阀', 'Three-way solenoid valve'],
    group:  ['冲煮头', 'Group head'],
    gasket: ['密封圈与分水网', 'Group gasket and shower screen'],
    porta:  ['手柄与粉碗', 'Portafilter and basket'],
    wand:   ['蒸汽棒', 'Steam wand'],
    knob:   ['蒸汽旋钮与阀', 'Steam knob and valve'],
    gauge:  ['压力表', 'Pressure gauge'],
    panel:  ['按键面板', 'Control buttons'],
    board:  ['控制板', 'Control board'],
    power:  ['电源线与开关', 'Power cord and switch'],
    tray:   ['接水盘', 'Drip tray'],
    shell:  ['机身外壳', 'Housing']
  };

  // kw: symptom phrases, split by |. "a+b" means both must appear, in any order.
  const KB = [
    { id: 'noflow', parts: ['group', 'valve', 'pump', 'gasket'], src: ['flow', 'bflow', 'bvent'], hot: 1,
      kw: '没有咖啡出来|没咖啡出来|咖啡+出不来|nothing happens+no coffee|不出水|水+没有出来|水+没出来|水+不出来|没有水出来|没水出来|出不了水|不出咖啡|出水很小|出水小|出水+少|水流很小|水+出不来|no water|not brewing|won\'t brew|doesn\'t brew|little water|no coffee+come|nothing+come+out|water+won\'t come|weak flow|water+barely|出不来+咖啡|不出东西|comes out+is dry|coffee+not coming|coffee+won\'t come',
      zh: ['不出水，也不出咖啡', '常见原因是水箱没装好、管路里有空气，或水路被水垢、咖啡渣堵住。', [
        '把水箱加满，用力装到位。带滤芯的，先取下滤芯试一次。',
        '打开蒸汽棒或热水。它有水而冲煮头没水，问题在冲煮水路；两边都没水，先看水泵和空气堵塞。',
        '先停止出水，等 1–2 分钟让压力放掉，再慢慢取下手柄，空放一次水。水流正常，说明是粉太细、太多或粉碗堵了。',
        '用湿布或软刷清洁分水网，再空放热水冲洗。手册写明可以自己拆，才放凉、拔电后拆下来洗。',
        '仍然没水，可能是电磁阀或内部管路堵塞。请按机型手册处理，或送修。告诉他们水泵有没有声音、热水口出不出水、上次除垢是什么时候。']],
      en: ['No water or coffee comes out', 'Usually a badly seated tank, trapped air, or a water path blocked by scale or coffee.', [
        'Fill the tank and push it in firmly. If it has a filter, try once without it.',
        'Open the steam wand or hot water. If that flows but the group does not, the brew path is blocked. If neither flows, look at the pump and trapped air.',
        'Stop the water, wait 1–2 minutes for the pressure to drop, ease the handle (portafilter) off and run water. If it flows normally now, the coffee is too fine, there is too much of it, or the basket is clogged.',
        'Clean the shower screen with a damp cloth or soft brush, then flush with hot water. Take it out only if your manual says owners can, with the machine cool and unplugged.',
        'Still dry: the solenoid valve or an internal passage may be blocked. Follow your model\'s service manual or have it repaired. Tell them whether the pump makes a sound, whether hot water still comes out and when you last descaled.']] },
    { id: 'airlock', parts: ['pump', 'tank'], src: ['prime', 'flow'], hot: 1,
      kw: '气堵|空气堵|有空气|进了空气|抽不上水|抽不到水|吸不上水|不抽水|空转|水箱的水不减少|水箱+没少|airlock|air lock|air in|prime|priming|pump+no water|pump+not pulling|pump+dry|ran dry|run dry|not drawing water',
      zh: ['水泵在响，却抽不上水', '水箱用干、机器久放后，水泵里会留有空气。声音很大，但水箱里的水不减少。', [
        '加满水箱并装紧。',
        '打开蒸汽旋钮或热水出口，让水泵把空气排出来，直到水流稳定。小心热水和蒸汽。',
        '还是不出水，就短暂开关水泵几次，中间停几秒。每次干转不要超过几秒。',
        '压力表能到 9–10 bar，说明水泵是好的，堵塞在别处。',
        '水泵只有轻微嗡嗡声、不振动，可能已损坏，需要更换或送修。']],
      en: ['Pump runs but draws no water', 'Air gets trapped after the tank runs dry or the machine sits unused. The pump is loud but the tank level does not drop.', [
        'Fill the tank and seat it firmly.',
        'Open the steam knob or hot water outlet and let the pump push the air out until the flow is steady. Watch out for hot water and steam.',
        'Still nothing: switch the pump on and off a few times with short pauses. Never run it dry for more than a few seconds.',
        'If the gauge reaches 9–10 bar, the pump works and the blockage is elsewhere.',
        'A pump that only hums quietly without vibrating may have failed and needs replacing or service.']] },
    { id: 'noise', parts: ['pump', 'shell'], src: ['noise', 'wll'],
      kw: '噪音|声音很大|声音大|声音变大|异响|很吵|敲击声|咔咔|嗡嗡响|震动|振动|抖得|loud|noise|noisy|rattl|knocking|banging|grinding sound|vibrat|buzzing',
      zh: ['水泵声音突然变大', '振动泵本来就有嗡嗡声。突然变响、有敲击声或越来越吵，才需要检查。', [
        '看水箱水位，低了就加满。',
        '打开蒸汽或热水出口排气，直到水流稳定，再听声音。',
        '很久没除垢，而且手册允许自行除垢，就除垢一次再试。',
        '有金属敲击声，多半是水泵从减震座上松脱。需要拆机，建议送修。',
        '声音继续变大，或同时水流、压力下降，停止使用并送修。用手机录下声音给他们听。']],
      en: ['Pump suddenly louder', 'Vibratory pumps always buzz. A sudden change, a knock, or noise that keeps growing needs a check.', [
        'Check the tank level and top it up.',
        'Open the steam or hot water to let trapped air out until the flow is steady, then listen again.',
        'If descaling is overdue and your manual allows it at home, descale and try again.',
        'A metallic knock usually means the pump has come off its mount. That needs opening the machine, so consider service.',
        'If it keeps getting louder, or flow and pressure drop too, stop and have it serviced. Play them a phone recording of the sound.']] },
    { id: 'gasketleak', parts: ['gasket', 'porta', 'group'], src: ['leak', 'gasket'], hot: 1,
      kw: '手柄漏水|手柄边|手柄旁边漏|手柄周围|手柄+漏|冲煮头漏水|冲煮头+漏|密封圈|垫圈|胶圈|边缘漏|portafilter+leak|leak+around the handle|leak+group|leaks from the group|gasket|water+around the rim|drips down the handle|leak+sides',
      zh: ['手柄周围漏水', '最常见的是密封圈老化变硬，其次是分水网脏了或粉碗边缘变形。', [
        '清洁冲煮头和分水网，擦掉密封圈上的咖啡渣，再试一次。',
        '看手柄锁紧的位置。比以前转得更靠右，说明密封圈可能磨损了。',
        '关机、拔电并完全放凉，再检查密封圈。发硬、发亮或有裂纹就更换，一般约一年换一次。',
        '更换时一点点撬出旧圈，工具不要划到金属面，碎屑要清干净。',
        '检查粉碗边缘有没有凹陷，有就换粉碗。']],
      en: ['Water leaks around the handle', 'Most often a hardened group gasket, then a dirty shower screen or a dented basket rim.', [
        'Clean the group head and shower screen, wipe coffee off the gasket, and try again.',
        'Look at where the handle locks. If it now turns further right than before, the gasket is probably worn.',
        'Switch off, unplug and let it cool fully, then inspect the gasket. Replace it if it is hard, shiny or cracked. About once a year is typical.',
        'Ease the old gasket out a little at a time. Do not scratch the metal, and remove every fragment.',
        'Check the basket rim for dents and replace the basket if it is damaged.']] },
    // watch = this answer can be the wrong one for something dangerous, so the danger choices always stand above it (see untold() in match.js).
    { id: 'slip', parts: ['porta', 'gasket', 'group'], src: ['bslip', 'bvent'], hot: 1, watch: 1,
      kw: '手柄+顶松|手柄+顶开|手柄+顶出|手柄+顶掉|手柄+顶下|手柄+松开|手柄+松了|手柄+松动|手柄+松脱|手柄+变松|手柄+脱落|手柄+脱开|手柄+掉下|手柄+掉了|手柄+滑|手柄+自己转|手柄+往左转|手柄+往外|手柄+移位|手柄+推开|手柄+转开|手柄+一打就松|手柄+有压力|手柄+泄压|把手+顶松|把手+顶开|把手+松开|把手+松动|把手+掉下|portafilter+loose|portafilter+slip|portafilter+comes off|portafilter+came off|portafilter+coming off|portafilter+fell off|portafilter+falls off|portafilter+slides|portafilter+unlocks|twists loose|portafilter+pushed|portafilter+pushes|portafilter+forced|portafilter+moves|portafilter+turns by itself|portafilter+under pressure|portafilter+works its way|handle+comes loose|handle+came loose|handle+coming loose|handle+works loose|handle+slips|handle+slipped|handle+pushed',
      zh: ['做咖啡时手柄松动或被顶开', '里面有压力和很烫的水，先停机。常见原因是手柄没拧到位、粉太多，或密封圈磨损了。', [
        '不要伸手去扶或拧手柄。脸和手离远，马上停止做咖啡，再关机。够不到开关就拔电。',
        '等水完全停下，再等 1–2 分钟让压力放掉，然后慢慢取下手柄。有嘶嘶声或转不动，就停手再等。',
        '下次做咖啡前，擦干净粉碗边缘，把手柄装正、拧到位。只拧一半，水压会把它顶松。',
        '减少粉量。粉太满，遇水膨胀后会顶住分水网。',
        '放凉后检查密封圈，磨薄、发硬或有裂纹就更换。手柄和密封圈要用适合这台机器的。',
        '拧到位、粉也不多，还是会松，就不要再用，送修。']],
      en: ['Portafilter comes loose while brewing', 'There is pressure and very hot water behind it, so stop the machine first. Usual causes: not locked in far enough, too much coffee, or a worn gasket.', [
        'Do not hold or tighten the handle. Keep your face and hands away, stop the coffee at once, then switch off. If you cannot reach the switch, unplug.',
        'Wait until the water has stopped, then 1–2 minutes more for the pressure to drop. Ease the portafilter off slowly. If it hisses or will not turn, stop and wait longer.',
        'Before the next cup, wipe the basket rim, seat the portafilter squarely and lock it fully. Locked only halfway, the water pressure can work it loose.',
        'Use less coffee. An overfilled basket swells when wet and pushes against the shower screen.',
        'Once cool, check the gasket and replace it if it is thin, hard or cracked. Use only a portafilter and gasket made to fit this machine.',
        'If it still comes loose when fully locked and not overfilled, stop using it and have it repaired.']] },
    { id: 'lock', parts: ['porta', 'gasket'], src: ['wll', 'gasket'],
      kw: '手柄+装不上|手柄+锁不|手柄+拧不|手柄+很紧|手柄+扣不|装不上手柄|锁不紧|拧不动|卡不进|portafilter+won\'t fit|portafilter+won\'t lock|portafilter+doesn\'t fit|hard to lock|can\'t lock|portafilter+stuck|handle+won\'t turn|handle+too tight|won\'t go in|把手+拧不|把手+卡',
      zh: ['手柄装不上或锁不到位', '可能是新密封圈还硬、粉太多，或粉碗变形。', [
        '取下粉，用空手柄试。空的能装上，就减少粉量。',
        '刚换过密封圈时稍紧是正常的。能用手拧紧且不漏水，就不要硬拧。',
        '检查粉碗有没有凹陷，换一个粉碗对比。',
        '确认密封圈平整、厚度正确，没有旧碎屑垫在下面。']],
      en: ['Handle will not fit or lock', 'A new gasket may still be stiff, the basket overfilled, or the basket bent.', [
        'Try it empty. If that fits, use less coffee.',
        'A slight tightness is normal after a new gasket. If it is hand-tight and does not leak, do not force it further.',
        'Check the basket for dents and compare with another one.',
        'Make sure the gasket sits flat, is the right thickness and has no old fragments under it.']] },
    { id: 'fast', parts: ['porta', 'gauge'], src: ['shots', 'low', 'brev'],
      kw: '流得太快|流太快|出得太快|太快|流速快|很稀|太稀|水一样|没有油脂|没油脂|没有crema|没有 crema|too fast|runs fast|gushes|gushing|watery|thin coffee|no crema|under 20 seconds|finishes in',
      zh: ['咖啡流得太快、太稀', '水太容易穿过咖啡粉，通常是磨得太粗。', [
        '先称重计时。常用起点是 18 克粉出 36 克咖啡，用时 25–35 秒。',
        '把研磨调细一点。每次只改一个变量。',
        '粉要铺平，压粉要平。压得更用力，不能代替调细研磨。',
        '看豆子的烘焙日期。超过 3–4 周的豆子容易流得快、味道淡。']],
      en: ['Coffee pours out too fast and thin', 'Water passes through too easily, usually because the grind is too coarse.', [
        'Weigh and time it. A common starting point is 18 g of ground coffee giving 36 g of drink in 25–35 seconds.',
        'Grind a little finer. Change one thing at a time.',
        'Level the grounds and tamp flat. Tamping harder does not replace a finer grind.',
        'Check the roast date. Beans more than 3–4 weeks old tend to run fast and taste dull.']] },
    { id: 'slow', parts: ['porta', 'gauge'], src: ['shots', 'high', 'bflow', 'bvent'], hot: 1, watch: 1,
      kw: '流得很慢|流得好慢|流得慢|出得很慢|出得慢|coffee+really slow|coffee+very slow|coffee+so slow|流得太慢|流太慢|太慢|一滴一滴|滴几滴|滴得很慢|压力太高|压力过高|压力爆表|粉太细|too slow|drips slowly|dripping slowly|only drips|choking|choked|pressure too high|too much pressure|over-extract|takes forever|few drops|coffee+slowly|out slowly|gauge+high|gauge+max|pressure+high|压力表+高|指针+到顶|压力+太高',
      zh: ['咖啡流得太慢或压力过高', '粉太细、太多，或粉碗堵住，水很难通过。', [
        '先停止出水，等 1–2 分钟让压力放掉，再慢慢取下手柄，空放水。水流正常，问题就在咖啡粉或粉碗。',
        '把研磨调粗一点，再计时。目标是 25–35 秒。',
        '减少一点粉量，压平即可，不要过度用力。',
        '清洗粉碗，对着光看小孔有没有堵。',
        '空放水也很慢，就按“不出水，也不出咖啡”检查。']],
      en: ['Coffee comes out too slowly, or pressure is too high', 'The grind is too fine, the dose too big or the basket clogged, so water struggles through.', [
        'Stop the water, wait 1–2 minutes for the pressure to drop, ease the portafilter off, then run water. If it flows normally, the coffee or basket is the cause.',
        'Grind a little coarser and time it again. Aim for 25–35 seconds.',
        'Use slightly less coffee and tamp level without excess force.',
        'Wash the basket and hold it to the light to find blocked holes.',
        'If the empty group is slow too, follow "No water or coffee comes out".']] },
    { id: 'channel', parts: ['porta', 'gasket'], src: ['chan', 'spray', 'gasket'],
      kw: 'one spout|spout only|喷溅|乱喷|四处喷|喷射|通道|穿孔|不均匀|一边流|偏流|channel|spray|squirt|spurting|uneven extraction|uneven flow|one side|jets',
      zh: ['咖啡乱喷，或流得不均匀', '水从粉饼的薄弱处冲过去，叫作通道效应。', [
        '压粉前把粉打散、铺平，结块要弄开。',
        '压粉要水平，锁手柄时动作轻，不要磕碰。',
        '减少一点粉量，避免粉饼碰到分水网。',
        '不装手柄放水，看分水网水流是否均匀。偏向一边就清洗，变形就更换。',
        '总在同一处喷，换一个粉碗对比。']],
      en: ['Coffee sprays or pours unevenly', 'Water breaks through a weak spot in the puck. This is called channeling.', [
        'Break up clumps and spread the grounds evenly before tamping.',
        'Tamp level and lock the portafilter in gently, without knocking it.',
        'Use slightly less coffee so the puck does not touch the screen.',
        'Run water without the portafilter and watch the screen. Clean it if the flow is lopsided, or replace it if bent.',
        'If it always sprays from the same spot, compare with another basket.']] },
    { id: 'dial', parts: ['porta', 'group'], src: ['dialin', 'sourbit'], sure: /怎么做|第一次|多细|多粗|多少粉|几克|粗细|\b(how|dial|first time)\b/i,
      kw: '怎么做一杯|怎么做咖啡|怎么操作|新手|磨多细|磨多粗|研磨+合适|研磨度|粉+粗细|怎么调磨|放多少粉|多少粉|几克粉|粉量|萃取时间|粉水比|dial in|dialing in|how fine|how coarse|grind size|grind setting|how much coffee|how many grams|coffee dose|brew ratio|first time|how+make espresso|how+pull a shot|how+good shot|beginner',
      zh: ['怎么调出一杯好咖啡：粉量、粗细、时间', '先固定粉量和出量，只调研磨粗细。每次只改一样，两三杯就能调好。', [
        '预热机器和手柄，用干的粉碗。',
        '用双份粉碗称 18 克左右的粉，像细盐那么细。粉碗小就少放，锁上手柄后粉面不能碰到分水网。',
        '把粉铺平，垂直压实。压平比压重更重要。',
        '按开始的同时计时，接到 36 克左右（粉的两倍）就停。',
        '看时间：25–35 秒就对了。不到 20 秒、像水一样：调细一格。超过 40 秒、一滴一滴：调粗一格。',
        '时间对了再尝：发酸就再细一点，发苦就再粗一点。记下这个刻度。换豆子要重新调。']],
      en: ['How to dial in a good shot: dose, grind and time', 'Fix the dose and the amount in the cup, then change only the grind. One change at a time usually gets you there in two or three shots.', [
        'Warm up the machine and the portafilter, and start with a dry basket.',
        'Weigh about 18 g into the double basket, ground like fine table salt. Use less in a small basket: once locked in, the coffee must not touch the shower screen.',
        'Spread it level and tamp straight down. Level matters more than hard.',
        'Start a timer as you start the shot, and stop at about 36 g in the cup, twice the dose.',
        'Read the time. 25–35 seconds is right. Under 20 and watery: one step finer. Over 40 and dripping: one step coarser.',
        'Once the time is right, taste. Sour: a little finer. Bitter: a little coarser. Note the setting, and dial in again for new beans.']] },
    { id: 'cupgrounds', parts: ['porta', 'gasket', 'group'], src: ['cupgr'],
      kw: '杯+渣|杯子里+渣|杯底+渣|杯底+粉|咖啡里+渣|咖啡里+粉|喝到渣|有渣|有粉末|沉淀|grounds in|grounds+cup|coffee grounds+cup|sediment|sludge|gritty|grit in',
      zh: ['杯子里有咖啡渣', '杯底有一点点细粉是正常的。能看到颗粒，就按下面查。', [
        '不装手柄，放水几秒，把冲煮头上的旧渣冲掉。再用小刷子刷密封圈和分水网。',
        '擦净粉碗边缘，再锁手柄。边上有粉，会漏进杯子。',
        '粉放少一点。粉面碰到分水网，渣会被带到出水口。',
        '把粉碗对着灯看。小孔变大、有裂口或凹痕，就换新的。',
        '还有渣，研磨调粗一格。刀片式磨豆机会打出很多粉末，换用锥刀或平刀的。修好的样子：杯底干净，最多一层很细的粉。']],
      en: ['Coffee grounds in the cup', 'A trace of fine powder at the bottom is normal. If you can see grains, check these.', [
        'Run water for a few seconds without the portafilter to flush old grounds off the group. Then brush the gasket and shower screen.',
        'Wipe the rim of the basket before locking in. Coffee on the rim slips past into the cup.',
        'Use a little less coffee. If it touches the shower screen, grounds get carried to the spouts.',
        'Hold the basket up to a light. Replace it if the holes look enlarged, or if it is cracked or dented.',
        'Still there: go one step coarser. Blade grinders make a lot of dust, so use a burr grinder. What fixed looks like: a clean cup with at most a thin layer of very fine powder.']] },
    { id: 'froth', parts: ['wand'], src: ['milkhow'], hot: 1, sure: /粗|大泡|怎么|\b(how|big|large|bubbl\w*)\b/i,
      kw: 'how to froth milk|how to steam milk|奶泡+粗|奶泡+大|泡泡+大|大泡|奶泡+不细|怎么打奶|奶泡怎么|怎么打奶泡|打奶泡+怎么|拉花|奶泡+分层|bubbles+big|bubbles+large|big bubbles|bubbly milk|how+froth|how+steam milk|how+foam|latte art|microfoam|silky milk',
      zh: ['怎么打出细腻的奶泡', '大泡泡多半是喷嘴放得太浅，或进气太久。先进气，再打旋。', [
        '奶缸倒冷牛奶，到壶嘴下面。先对着接水盘喷一下蒸汽，放掉里面的水。',
        '喷嘴刚好没入奶面，偏离中心，蒸汽开到最大。听到轻轻的“嘶嘶”声就对了。尖叫是太浅，没声音是太深。',
        '奶涨起来一点、缸还没变热，就把奶缸抬高，让喷嘴再深一点。奶要一直转圈，不再有嘶嘶声。',
        '缸底烫手、快拿不住时，关掉蒸汽，约 60–68 ℃。太烫会有煮过的味道。',
        '在桌上轻敲一两下，把大泡震破，再转圈摇到表面发亮，马上倒。',
        '立刻用湿布擦净蒸汽棒，再喷一下。奶干了会堵住小孔。']],
      en: ['How to get smooth milk foam', 'Big bubbles usually mean the tip sits too high, or air went in for too long. Air first, then spin.', [
        'Fill the pitcher with cold milk to just below the spout. Purge a little steam into the drip tray first to clear the water.',
        'Put the tip just under the surface, off-center, and open the steam fully. A gentle hiss is right. Screaming is too shallow, silence is too deep.',
        'Once the milk has grown a little and before the pitcher feels warm, raise the pitcher so the tip sits deeper. The milk should spin without hissing.',
        'Stop when the pitcher is almost too hot to hold, about 140–155 °F. Hotter milk tastes cooked.',
        'Tap the pitcher once or twice to break big bubbles, swirl until glossy, and pour at once.',
        'Wipe the wand with a damp cloth right away and purge again. Dried milk blocks the holes.']] },
    { id: 'water', parts: ['tank'], src: ['hardwater', 'moldtank'],
      kw: 'metallic|metal taste|taste+metal|金属味|铁锈味|用什么水|哪种水|什么水+好|纯净水|蒸馏水|自来水|矿泉水|过滤水|滤芯|滤水器|水箱+霉|水箱+发霉|水箱+绿|水箱+黏|水箱+臭|水箱+味|发霉|霉味|水+有味|which water|what water|what kind of water|distilled|bottled water|tap water|water filter|filter+replace|filter+change|mold|mould|mildew|slime|algae|musty|tank+smell|reservoir+smell|reservoir+clean',
      zh: ['水有异味、水箱发霉，或不知道用什么水', '咖啡大部分是水。水不对，味道会怪，机器也容易结垢。', [
        '关机拔电，倒掉剩水，取下水箱和滤芯。',
        '用温水加洗洁精刷水箱、盖子和角落，冲到没有泡沫，晾干再装回。机身里面不要泼水。',
        '滤芯到期、发黏或有霉味就换同型号的新滤芯，按包装上的说明先泡或先冲。',
        '用过滤后的自来水，或矿物质适中的瓶装水。不要用蒸馏水或纯净水：味道发淡，有的机器还感应不到水位。',
        '不装咖啡放掉一整箱水，再尝一口白水。没有怪味就好了。新机器的塑料味，也是这样多冲几次。',
        '以后每天换新水，几天不用就倒空，盖子打开晾着。水硬的地方要更常除垢。']],
      en: ['Odd smell, mold in the tank, or which water to use', 'Coffee is mostly water. The wrong water tastes odd and builds scale.', [
        'Switch off and unplug. Empty the tank and take out the tank and its filter.',
        'Scrub the tank, lid and corners with warm water and dish soap, rinse until no suds are left, and let it dry. Do not splash water into the machine.',
        'If the filter is due, slimy or musty, fit a new one of the same type, soaked or rinsed as its package says.',
        'Use filtered tap water or bottled water with moderate minerals. Avoid distilled or purified water: it tastes flat, and some machines cannot sense it in the tank.',
        'Run a full tank through without coffee, then taste the plain water. No odd taste means it is done. A new machine that tastes of plastic needs the same rinse a few times.',
        'From now on use fresh water daily. If it will sit for days, empty it and leave the lid open. Hard water means descaling more often.']] },
    { id: 'beans', info: [], parts: ['porta'], src: ['brevman', 'dialin'], sure: /豆|\b(beans?|roast\w*|inconsistent|every day|different each)\b/i,
      kw: '买什么豆|选什么豆|什么豆子|哪种豆|咖啡豆+选|咖啡豆+买|豆子+新鲜|豆子+放多久|咖啡豆+保存|豆子+保存|烘焙日期|每天+不一样|每天做出来|每天+味道|味道+不一样|每次+不一样|味道不稳定|不稳定|时好时坏|which beans|what beans|best beans|beans+buy|buy beans|good beans|store beans|beans+fresh|old beans|beans+last|roast date|dark roast|light roast|inconsistent|different every|every day+different|sometimes good',
      zh: ['选什么豆子，为什么每天做出来不一样', '机器没变，变的多半是豆子。豆子一天天变老，同样的刻度会流得越来越快。', [
        '买袋子上印着“烘焙日期”的豆子，不要只看保质期。烘好后 5–20 天最好用，超过 4 周就难做出油脂。',
        '一次只买两周左右喝得完的量，密封、避光、常温放。',
        '每次称同样重的粉，每次都热好机器和手柄。先让这两样不变，再看味道。',
        '同一袋豆子，过几天流得变快、发酸：把研磨调细一格就回来了，不是机器坏了。',
        '换了一袋豆子，要重新调一次。先记下旧刻度，从那里开始。',
        '新鲜豆子、同样粉量，时间还是忽快忽慢：看磨豆机里有没有堵住的旧粉，再查分水网。']],
      en: ['Which beans to buy, and why every day tastes different', 'The machine did not change. The beans did. They age day by day, so the same setting pours faster and faster.', [
        'Buy a bag with a roast date printed on it, not just a best-before date. Beans are at their best 5–20 days after roasting. After 4 weeks, crema is hard to get.',
        'Buy only what you drink in about two weeks. Keep it sealed, dark and at room temperature.',
        'Weigh the same dose every time and always warm up the machine and portafilter. Keep those two fixed before you judge the taste.',
        'The same bag starts to pour faster and taste sour after some days: one step finer brings it back. Nothing is broken.',
        'A new bag means dialing in again. Note the old setting and start from there.',
        'Fresh beans, same dose, and the time still jumps around: look for old coffee packed in the grinder, then check the shower screen.']] },
    { id: 'store', topic: 1, parts: ['tank', 'tray'], src: ['brevman', 'gagman'], sure: /收起来|存放|过冬|冻坏|\b(stor(e|ing|age)|put it away|winteri\w+|vacation)\b/i,
      kw: '停用+月|停用一个月|长期不用|很久不用|一段时间不用|几个月不用|月不用|月+不用|周不用|怎么收|going away|收起来|存放|出远门|度假|过冬|结冰|冻坏|搬家|store it|store my|storing|storage|put it away|not using it for|for months|vacation|on holiday|winterize|freez|frozen|moving house|drain the machine',
      zh: ['长期不用，怎么收起来', '最怕两件事：旧水和咖啡渣发霉，或水在里面结冰冻坏机器。', [
        '先放一杯清水冲干净，再擦净冲煮头、分水网和蒸汽棒。',
        '关机，拔掉插头，等它完全放凉。',
        '倒空水箱和接水盘，擦干。带磨豆机的，把剩下的豆子倒出来，清干净。',
        '直立放在不会结冰的房间，上面不要压东西。车库冬天不行：里面的锅炉和水管还有水，结冰会撑裂。要放在冷的地方或寄运，先按手册排空锅炉。',
        '再用时，换新水，不装咖啡放掉一整箱水，再做第一杯。']],
      en: ['Putting the machine away for a while', 'Two things do the damage: old water and coffee going moldy, or water freezing inside and breaking it.', [
        'Run a cup of plain water through it, then wipe the group head, shower screen and steam wand.',
        'Switch it off, unplug it and let it cool completely.',
        'Empty the water tank and drip tray and wipe them dry. With a built-in grinder, take out the leftover beans and clean it.',
        'Stand it upright in a room that never freezes, with nothing on top. A garage is no good in winter: the boiler and hoses still hold water, and ice splits them. For a cold place or shipping, first empty the boiler as your manual says.',
        'Using it again: fill it with fresh water and run a whole tank through without coffee before the first cup.']] },
    { id: 'taste', parts: ['porta', 'group'], src: ['shots', 'wll'],
      kw: 'tastes weird|tastes strange|味道奇怪|酸|苦|很酸|太酸|发酸|酸味|很苦|太苦|发苦|咖啡+焦味|咖啡+糊|喝起来+焦|尝起来+焦|苦味|味道不对|难喝|味道怪|sour|bitter|tastes bad|taste+off|taste+wrong|tastes burnt|taste+burnt|burnt+flavor|burnt+flavour|coffee+burnt|espresso+burnt|weird taste|flat taste',
      zh: ['咖啡太酸或太苦', '多数是冲煮参数问题，不是机器坏了。太酸多半是咖啡没冲够（萃取不足），太苦多半是冲过头（萃取过度）。', [
        '先称重计时，用 18 克粉、36 克咖啡、25–35 秒作对照。',
        '太酸：研磨调细一点，或多出一点咖啡。',
        '太苦：研磨调粗一点，或少出一点咖啡。',
        '换新鲜的豆子，再清洁冲煮头和粉碗后对比。']],
      en: ['Coffee tastes sour or bitter', 'Usually the recipe, not a broken machine. Sour means the water took too little from the coffee (under-extracted). Bitter means it took too much (over-extracted).', [
        'Weigh and time one cup. Compare it with 18 g of ground coffee giving 36 g of drink in 25–35 seconds.',
        'Sour: grind a little finer or let the shot run longer.',
        'Bitter: grind a little coarser or stop the shot sooner.',
        'Try fresh beans, then clean the group and basket and compare.']] },
    { id: 'lowp', parts: ['gauge', 'porta', 'pump'], src: ['low', 'brev', 'prime'],
      kw: 'gauge+move|gauge+not|压力表不动|压力低|压力不够|压力不足|没有压力|没压力|压力上不去|压力+起不来|指针不动|指针+不动|low pressure|no pressure|pressure+low|not building pressure|pressure+won\'t|needle+not moving|needle+doesn\'t move|not enough pressure',
      zh: ['压力上不去', '最常见的是粉太粗或太少。排除咖啡粉以后，再看水垢和水泵。', [
        '研磨调细一点，把粉铺平压平，再看压力表。',
        '确认用的粉碗和粉量匹配。',
        '加满水箱并排气，避免水泵吸入空气。',
        '很久没除垢，就按手册除垢。',
        '换了细粉仍没有压力，水泵或内部阀门可能有问题，建议送修。告诉他们换过什么粉、流一杯要多少秒。']],
      en: ['Pressure stays low', 'Most often the grind is too coarse or the dose too small. After that, look at scale and the pump.', [
        'Grind finer, level and tamp evenly, then watch the gauge.',
        'Check that the dose suits the basket you are using.',
        'Fill the tank and let trapped air out through the steam or hot water, so the pump is not sucking bubbles.',
        'If descaling is overdue, descale as your manual describes.',
        'Still no pressure with a fine grind: the pump or an internal valve may be faulty. Have it serviced. Tell them which coffee you tried and how many seconds a cup takes.']] },
    { id: 'steam', parts: ['wand', 'knob', 'boiler'], src: ['steam', 'kwand'], hot: 1,
      kw: 'steam+won\'t turn on|steam+doesn\'t turn on|steam+won\'t come on|蒸汽+弱|蒸汽+小|蒸汽小|蒸汽很小|蒸汽弱|没蒸汽|没有蒸汽|不出蒸汽|蒸汽不足|蒸汽+堵|蒸汽棒堵|打不出奶泡|奶泡|weak steam|no steam|steam+weak|steam+clog|steam+block|won\'t steam|doesn\'t steam|can\'t froth|won\'t froth|milk+froth|not enough steam|没有泡|打不出泡|出不了泡|不起泡|no foam|foamy|won\'t foam|milk+foam|stick+milk',
      zh: ['蒸汽很小或没有蒸汽', '多数是干掉的牛奶堵住喷嘴，或锅炉还没到蒸汽温度。', [
        '等蒸汽指示灯显示就绪。单锅炉机器从冲煮温度升到蒸汽温度需要时间。',
        '对着接水盘放 1–2 秒蒸汽，排掉冷凝水。小心烫伤。',
        '关机放凉后拆下喷嘴，用奶渍清洁剂泡 15–20 分钟，再用细针通每个小孔。',
        '蒸汽是慢慢变弱的，而且很久没除垢，就按手册除垢。',
        '仍然很弱，可能是蒸汽阀或温控故障，建议送修。告诉他们热水口出水正不正常、蒸汽一直弱还是越来越弱。']],
      en: ['Weak or no steam', 'Usually dried milk in the tip, or a boiler that has not reached steam temperature.', [
        'Wait for the steam-ready light. A single-boiler machine needs time to climb from brew to steam temperature.',
        'Point the wand into the drip tray and open the steam for 1–2 seconds to clear the water inside. Mind the heat.',
        'Switch off and let it cool. Remove the tip, soak it in milk cleaner for 15–20 minutes, then clear each hole with a fine pin.',
        'If steam faded gradually and descaling is overdue, descale as your manual describes.',
        'Still weak: the steam valve or temperature control may be faulty. Have it serviced. Tell them whether hot water still flows normally, and whether the steam was always weak or got worse.']] },
    { id: 'wanddrip', parts: ['knob', 'wand'], src: ['wll'], hot: 1,
      kw: '蒸汽棒+一直滴|蒸汽棒+还在滴|wand+keeps dripping|wand+still drip|wand+won\'t stop dripping|蒸汽棒滴水|蒸汽棒漏|蒸汽棒+滴|蒸汽棒+漏|蒸汽关不|旋钮+漏|关不紧|wand+drip|wand+leak|steam+leak|won\'t shut off|doesn\'t close|knob+leak',
      zh: ['蒸汽棒一直滴水', '关掉蒸汽后还在滴，通常是蒸汽阀关不严。', [
        '确认旋钮已完全关紧，但不要用力过猛。',
        '用完后放一下蒸汽，再用湿布擦净。观察是残留的冷凝水，还是一直滴。',
        '一直滴，而且手册允许自行除垢，就除垢一次，水垢会让阀门关不严。',
        '除垢后仍然滴水，蒸汽阀可能需要更换，建议送修。']],
      en: ['Steam wand keeps dripping', 'Dripping after the knob is closed usually means the steam valve is not sealing.', [
        'Check that the knob is fully closed, without forcing it.',
        'Let out a short burst of steam and wipe the wand. Then watch whether it was only leftover water or keeps dripping.',
        'If it is constant and your manual allows home descaling, descale once. Scale can stop the valve from sealing.',
        'Still dripping: the steam valve may need replacing. Have it serviced.']] },
    { id: 'noheat', parts: ['boiler', 'board'], src: ['heat', 'wll'], elec: 1, pro: 1, hot: 1,
      kw: '不加热|不热|没有热水|冷水|加热不了|加热慢|升温慢|凉的水|水是凉的|not heating|won\'t heat|doesn\'t heat|no heat|cold water|stays cold|heats slowly|water is cold|water+cold',
      zh: ['机器不加热', '可能是供电、水垢，或温控器、过热保护出了问题。', [
        '确认插座有电、电源开关打开，断路器没有跳闸。',
        '看有没有错误代码，按机型手册查。',
        '很久没除垢，而且手册允许自行除垢，就完整除垢一次。',
        '仍然不热就送修。过热保护断开后不会自动恢复，锅炉和温控部分不要自己拆。告诉他们灯亮不亮、水泵响不响、上次除垢是什么时候。']],
      en: ['Machine is not heating', 'It may be power, scale, or a failed thermostat or tripped thermal cutoff.', [
        'Check that the outlet works, the power switch is on and the breaker has not tripped.',
        'Look for an error code and check it in your manual.',
        'If descaling is overdue and your manual allows it at home, run a full descale.',
        'Still cold: have it serviced. A tripped thermal cutoff does not reset itself, and the boiler area is not safe to open at home. Tell them whether the lights come on, whether the pump runs and when you last descaled.']] },
    { id: 'lukewarm', parts: ['boiler', 'group'], src: ['wll', 'brev'],
      kw: '不够热|不够烫|温的|有点凉|温度低|温度不够|偏凉|lukewarm|not hot enough|coffee+cold|too cold|warm not hot|isn\'t hot|not very hot',
      zh: ['咖啡不够热', '如果出水本身是热的，多半是杯子和手柄太凉。', [
        '装上空手柄一起预热，用热水烫杯子。',
        '空放一次热水再冲煮。',
        '先打奶再冲咖啡，或缩短中间等待的时间。',
        '出水只是温的，先除垢；仍不改善，可能是温控器或加热器故障，需要送修。']],
      en: ['Coffee is not hot enough', 'If the water itself is hot, a cold cup and portafilter are the likely cause.', [
        'Preheat with the empty portafilter locked in, and warm the cup with hot water.',
        'Flush some hot water through before brewing.',
        'Froth the milk first, or shorten the wait between steps.',
        'If the water is only lukewarm, descale. If that does not help, the thermostat or heater may be faulty and needs service.']] },
    { id: 'nopower', sure: /开不了机|不开机|无法开机|(电源|开关)[^，。,.]{0,3}没(有)?反应|\b(won't|doesn't|does not|will not|not|can't) (turn|turning|power|powering|switch|switching) (it )?on\b/, parts: ['power', 'panel', 'board'], src: ['on', 'brev'], elec: 1, pro: 1,
      kw: '开不了机|不开机|无法开机|自己关机|自动关机|shutting itself off|shuts itself off|turns itself off|switches itself off|shuts off by itself|没反应|没电|不通电|灯不亮|打不开|won\'t turn on|doesn\'t turn on|not turning on|no power|dead|won\'t start|doesn\'t power|no lights',
      zh: ['咖啡机开不了机', '先查插座和水箱这些简单原因。不要为了找保险丝自己拆机。', [
        '插头插紧，直接插墙上的插座，不用插线板。再用别的电器确认插座有电。',
        '看漏电保护插座和断路器有没有跳闸。',
        '找到机身后面或侧面的总开关，确认已打开。有的机器待机时屏幕是黑的。',
        '重新装好水箱、接水盘和盖子，有的机器缺一个就不启动。',
        '仍然没反应，或闻到焦味、电线发热，立即拔电并送修。']],
      en: ['Machine will not turn on', 'Rule out the outlet and tank first. Do not open the machine to look for a fuse.', [
        'Push the plug in firmly, straight into a wall outlet rather than a power strip. Test the outlet with another device.',
        'Check whether a GFCI outlet or the breaker has tripped.',
        'Find the main switch on the back or side and make sure it is on. Some machines go dark in standby.',
        'Take the tank, drip tray and lids off and fit them again. Some machines will not start if one is missing.',
        'Still dead, or you notice a burning smell or a warm cord: unplug at once and have it serviced.']] },
    { id: 'trip', parts: ['power', 'boiler'], src: ['trip'], elec: 1, pro: 1,
      kw: '跳闸|断路器|空开|漏保|保险丝烧|trip|breaker|gfci|gfi|blows the fuse|blown fuse|fuse box|knocks out the power',
      zh: ['一开机就跳闸', '可能是同一线路用电太多，也可能是加热器漏电。反复跳闸时不要继续使用。', [
        '拔掉同一线路上的其他电器，再试一次。不跳了，就是线路过载。',
        '直接插墙上的插座，不用延长线或插线板。',
        '一开机就跳、每次都跳，或换一个漏电保护插座也跳，立即停用。机器内部可能漏电。',
        '不要换到没有漏电保护的插座上继续用。把以上现象告诉维修人员。']],
      en: ['It trips the breaker and the power cuts out', 'The circuit may be overloaded, or the heater may be leaking current. Do not keep using it if it trips repeatedly.', [
        'Unplug everything else on that circuit and try once more. If it holds, the circuit was overloaded.',
        'Plug straight into the wall, not an extension cord or power strip.',
        'If it trips at once, every time, or on a second GFCI outlet, stop using it. Current may be leaking inside.',
        'Do not move it to an outlet without GFCI protection. Pass these findings to a technician.']] },
    { id: 'traywater', parts: ['tray', 'valve'], src: ['tray'],
      kw: '接水盘+水|接水盘+满|接水盘很快|盘里有水|托盘+水|drip tray+water|drip tray+full|drip tray+fill|water+in the tray|tray+fills',
      zh: ['接水盘里总有水', '每次冲煮后，三通阀会把余压和水排进接水盘，这通常是正常的。', [
        '倒空接水盘，正常做一杯，看水是在哪一步出现的。',
        '冲煮结束、放蒸汽或冲洗时出现，属于正常。每天倒掉并清洗。',
        '机器闲着也一直滴，可能是阀门有水垢或杂质关不严。按手册除垢。',
        '水量突然变多，或水出现在接水盘外面，关机拔电后再检查。']],
      en: ['Water in the drip tray', 'After each shot the three-way valve releases pressure and water into the tray. That is usually normal.', [
        'Empty the tray, make one coffee as usual and note when the water appears.',
        'Water at the end of a shot, or from purging and rinsing, is normal. Empty and rinse the tray daily.',
        'A steady drip while idle suggests scale or debris keeping a valve open. Descale as your manual describes.',
        'If the amount suddenly grows, or water appears outside the tray, switch off and unplug before you investigate.']] },
    { id: 'groupdrip', parts: ['valve', 'group'], src: ['leak', 'tray'], hot: 1,
      kw: '停了还滴|一直滴|不停滴|还在滴|关了还滴|闲着也滴|冲煮头滴水|冲煮头+滴|电磁阀|keeps dripping|still drip|constant drip|drips after|drip+idle|dripping when off|group+drip|solenoid|pressure+when I remove|portafilter+burst|sneeze|won\'t stop dripping',
      zh: ['不做咖啡时，冲煮头还在滴水', '持续滴水，可能是三通电磁阀关不严。取手柄时喷水，则可能是它没有泄压。', [
        '刚冲完滴几滴是正常的。擦干后等几分钟，看是否一直滴。',
        '清洁分水网和冲煮头，排除咖啡渣。',
        '手册允许自行除垢的话，除垢一次，让阀门关严。',
        '取手柄时有压力喷出，先停用。下次等压力完全释放后再慢慢取下。',
        '仍有问题，电磁阀需要专业清洁或更换。']],
      en: ['Keeps dripping when you are not brewing', 'A constant drip can mean the solenoid valve is stuck open. A burst when you remove the portafilter can mean it is stuck closed.', [
        'A few drops right after a shot are normal. Wipe it dry, wait a few minutes and see if it continues.',
        'Clean the shower screen and group head to rule out coffee residue.',
        'If your manual allows home descaling, descale once so the valve can seal.',
        'If pressure bursts out when you remove the portafilter, stop using it. Let the pressure drop fully before easing it off.',
        'Still a problem: the solenoid valve needs professional cleaning or replacement.']] },
    { id: 'wetpuck', parts: ['valve', 'porta', 'group'], src: ['valve'],
      kw: '粉饼湿|粉饼很湿|粉饼+湿|粉饼+稀|粉饼+泥|粉渣+湿|咖啡渣+湿|咖啡渣+水|wet puck|puck+wet|soggy|muddy|puck+watery|grounds+wet|sloppy puck',
      zh: ['做完后，咖啡渣又湿又稀', '有三通阀的机器会在结束时吸走余水。入门机型通常没有这个阀，粉饼偏湿是正常的。', [
        '查手册，看你的机器有没有三通阀。没有的话，偏湿属于正常。',
        '有三通阀，就先清洁冲煮头和分水网。',
        '冲煮后等几秒再取手柄，听有没有泄压声，看接水盘有没有排水。',
        '没有泄压，电磁阀可能堵了，按手册清洁或送修。只是粉饼湿、味道正常，可以不用管。']],
      en: ['Used coffee is wet and muddy', 'A three-way valve draws leftover water away after the shot. Entry-level machines often lack one, so a wet puck is normal there.', [
        'Check your manual for a three-way valve. Without one, a wet puck is expected.',
        'If you have one, clean the group head and shower screen first.',
        'Wait a few seconds after the shot. Listen for the release and look for water draining to the tray.',
        'No release: the solenoid may be clogged, so clean it as your manual describes or have it serviced. If only the puck is wet and the coffee tastes fine, you can ignore it.']] },
    { id: 'under', parts: ['shell', 'tray', 'tank'], src: ['wll', 'tray'], elec: 1,
      kw: '机器下面|机身下面|底部漏|底下漏|底下有水|漏到台面|台面上+水|桌上+水|机器漏水|漏水|水箱漏|leaking underneath|under the machine|underneath|leak+bottom|water on the counter|counter+water|puddle|tank+leak|machine is leaking|leaks water|桌子+水|台面+水|water+counter|puddle',
      zh: ['机器底部漏水', '先分清是接水盘、水箱还是机器内部在漏。内部漏水会碰到电路。', [
        '关机、拔掉电源，擦干台面和机身。',
        '倒空接水盘并装到位，看是不是只是满了或没放好。',
        '取下水箱，单独放在纸巾上，检查裂缝和底部阀门。有水管的机型，确认水管都放回水箱里。',
        '水箱和接水盘都没问题，就是内部漏水。不要再通电，请送修。机器受过冻的话要一并说明，锅炉可能裂了。']],
      en: ['Water under the machine', 'Work out whether it is the tray, the tank or the inside. An internal leak can reach the electronics.', [
        'Switch off, unplug, and dry the counter and housing.',
        'Empty the drip tray and seat it properly. It may just be full or out of place.',
        'Stand the tank on a paper towel and check for cracks and a leaking base valve. If your model uses tubes, make sure they are back inside the tank.',
        'If the tank and tray are fine, the leak is internal. Do not power it on again; have it serviced. Mention it if the machine was ever left in freezing conditions, because the boiler may have cracked.']] },
    { id: 'sensor', parts: ['tank', 'board'], src: ['sensor', 'on', 'bflow'],
      kw: '缺水灯|缺水|提示加水|一直提示加|有水+提示|水箱+识别|水箱+检测|水箱+没水|加水灯|add water|refill|water+detect|tank+detect|tank+empty|says+empty|no water light|water light|fill tank',
      zh: ['有水却提示缺水', '水箱没装到位，或感应器检测不到水。有的感应器靠水的导电性工作。', [
        '加水到最高线，取下水箱再用力装回。',
        '擦净水箱底部和机身的接触处。',
        '如果用的是蒸馏水或反渗透纯水，换成含少量矿物质的过滤水。这类水几乎不导电，可能检测不到。',
        '仍然提示，感应器或接线可能有问题，请联系厂家。告诉他们型号，以及水箱已经装满、擦干、重新放过。']],
      en: ['Says the tank is empty when it is full', 'The tank is not seated, or the sensor cannot detect the water. Some sensors rely on the water conducting electricity.', [
        'Fill to the max line, remove the tank and push it firmly back in.',
        'Wipe the base of the tank and the contact area on the machine.',
        'If you use distilled or reverse-osmosis water, switch to filtered water with some minerals. Very pure water barely conducts and may go undetected.',
        'Still showing: the sensor or its wiring may be faulty. Contact the manufacturer. Give them the model and say that the tank is full, dry and reseated.']] },
    { id: 'descale', parts: ['boiler', 'tank'], src: ['scale'],
      kw: '一次垢|除垢|水垢|结垢|多久清洁|白色沉淀|除钙|descal|limescale|scale build|scale+remove|white deposits|calcium|mineral build|白色的东西|白色+壳|白垢|white crust|white stuff|vinegar|白醋|用醋|能用醋',
      zh: ['怎么除垢，多久一次', '每天使用的家用机器，通常 2–3 个月一次；水硬可能要每月一次。有除垢提示灯就按提示做。', [
        '先看手册。热交换或双锅炉机器不适合在家除垢，应送专业人员处理。',
        '按说明稀释咖啡机专用除垢剂，倒进水箱。不要用醋或普通除垢剂。',
        '运行除垢程序；没有程序，就分几次让溶液流过冲煮头和蒸汽棒，中间按说明浸泡。',
        '洗净水箱，用 2–3 箱清水冲洗机器。',
        '做一两杯咖啡倒掉，再正常饮用。']],
      en: ['How to descale, and how often', 'With daily home use, every 2–3 months; hard water may need it monthly. Follow the descale light if you have one.', [
        'Check your manual first. Heat-exchanger and dual-boiler machines should be descaled by a professional.',
        'Mix an espresso machine descaler as directed and pour it into the tank. Avoid vinegar and general household descalers.',
        'Run the descale program. Without one, run the solution through the group and wand in stages, letting it soak as directed.',
        'Rinse the tank and run 2–3 full tanks of fresh water through.',
        'Make one or two shots and throw them away before drinking.']] },
    { id: 'buttons', parts: ['panel', 'board'], src: ['brev', 'heat'], elec: 1,
      kw: '按键|按钮|按了没|按不动|触摸|面板|失灵|错误代码|报错|闪烁|一直闪|灯闪|button|touchpad|touch pad|unresponsive|not responding|panel|error code|flashing|blinking',
      zh: ['按键没反应或指示灯闪烁', '可能是临时死机，也可能是机器在报错。', [
        '拔掉电源，等一分钟后再插上开机。',
        '擦干面板和双手，再试一次。',
        '记下闪烁的灯和次数，或错误代码，到机型手册里查。不同品牌含义不同，不要猜。',
        '仍然没反应，联系厂家或维修人员检查按键和控制板。']],
      en: ['Buttons do not respond or lights flash', 'It may be a temporary lock-up, or the machine reporting a fault.', [
        'Unplug it, wait a minute, then plug in and switch on.',
        'Dry the panel and your hands and try again.',
        'Note which lights flash and how often, or the error code, and look it up in your manual. Meanings differ by brand, so do not guess.',
        'Still nothing: ask the manufacturer or a technician to check the buttons and control board.']] },
    { id: 'screen', parts: ['gasket', 'group'], src: ['gasket', 'leak'], hot: 1,
      kw: '粉饼粘|粉饼+粘|puck+stick|分水网|花洒|滤网脏|水流+歪|水流偏|冲煮头+堵|group+clog|怎么清洁冲煮头|清洁冲煮头|清洗冲煮头|shower screen|clean+group|dirty screen|dispersion|怎么清洗|多久+清洗|how+clean',
      zh: ['分水网脏了或水流偏向一边', '咖啡油脂和细粉会堵住小孔。一般每月清洁一次。', [
        '不装手柄放水，看水流是否均匀，有没有不出水的区域。',
        '用湿布或软刷清掉分水网上的咖啡渣，再空放热水冲洗。',
        '手册写明可以自己拆，才关机、拔电、放凉后拆下。记住零件的顺序和朝向。',
        '按手册的方法清洗，冲净后按原顺序装回，螺丝拧到贴合即可，不要过紧。',
        '仍然堵、网面破损或手册没写怎么拆，联系厂家或送修。']],
      en: ['Dirty shower screen or lopsided flow', 'Coffee oils and fines block the holes. Cleaning it about once a month is typical.', [
        'Run water without the portafilter and look for dry patches or an angled stream.',
        'Clear coffee off the screen with a damp cloth or soft brush, then flush with hot water.',
        'Take it out only if your manual says owners can. Switch off, unplug and let it cool first, and note the order and facing of the parts.',
        'Clean it the way your manual describes, rinse, refit in the same order and tighten the screw until snug, not hard.',
        'Still blocked, torn, or no removal steps in the manual: contact the maker or have it serviced.']] }
  ];

  // Words that mean "stop and unplug". A false alarm costs little and a miss can hurt someone, so white smoke counts too.
  const DANGER = new RegExp([
    '(机器|机子|咖啡机|后背|外壳|机身)[^，。,.不没]{0,6}烫得(?!好)', '一激灵|(摸|碰)[^。]{0,8}静电|静电[^。]{0,8}(摸|碰)', '(接头|管子?|缝|侧面|边上)[^，。,.不没]{0,6}(喷|冒)[^，。,.]{0,3}(热气|蒸汽)|(喷|冒)[^，。,.]{0,4}(热气|蒸汽)[^。]{0,8}(不敢|没法|靠近)', '(?<!压力|温度|水位)线[^，。,.]{0,8}夹[断坏破]', '焦臭|臭[^，。,.]{0,2}焦', '(过热保护|温控|热保险|安全阀|泄压阀)[^。]{0,16}(短接|绕过|跳过|拆|堵|封)', '(手柄|把手|盖子?)[^。]{0,10}(飞|崩|弹|炸)了?(出|开)',
    '\\b(went|goes|big|huge) (bang|boom|pop)\\b|\\bbang and\\b', '\\bcrackl\\w*\\b.{0,24}\\b(stink|smell|inside)|\\b(stink|smell)\\w*.{0,24}\\bcrackl', '\\b(safety|relief|opv|overpressure) valve\\b.{0,40}\\b(plug|tap|block|cap|seal|glu|remov|bypass|disabl)(g?ing|p?ing|e?d|e)?\\b(?! (parts?|kit|leak))', '\\bsteam (is |keeps |comes |coming )*(leaking|escaping|shooting|spraying|hissing)( out)?( of| from)? (the )?(side|back|top|seam|inside|under|boiler|body|behind)\\b', '\\bstatic shock',
    '(胶皮|塑料|橡胶|电线|电路板|线路板?|皮子)[^，。,.]{0,6}(烤|化了|烧|糊|焦)', '(插头|插座|插排|插板|插线板|开关)[^。]{0,12}(蓝光|色的光|闪光|光闪|亮光|电光|弧)', '(插头|插座|插排|插板|插线板|台面|桌面|墙)[^，。,.不没]{0,6}(烤|发黄|变黄|变色|熏黑|焦)', '(胳膊|手臂|手(?!套箱|柄)|全身|整个人)[^，。,.]{0,6}(抖了一下|弹开|震了一下|抽了一下|缩回来)', '电得(厉害|慌|手|人|很|我)',
    '线[^，。,.不没]{0,6}咬|咬[^，。,.]{0,4}线', '(底下|下面|后面|里面|里头|机器|机子)[^，。,.]{0,3}在烧(?!水)', '(都|全|满)[^，。,.]{0,3}是?烟(?!灰)', '(?<!油|酥)炸(?!鸡|薯|酱|物|弹)', '里[面头]?[^，。,.]{0,4}(发红|红光|通红)',
    '蒸汽[^。]{0,8}(猛|狂|不停|往外|拼命)[^，。,.]{0,3}[喷冒]', '地线[^。]{0,8}(剪|拆|拔|不接|断)|(剪|拆|拔)[^。]{0,4}地线', '锅炉[^。]{0,10}(打到头|到头|爆表|到顶|红区|超压|压力过高)',
    '\\b(chew|bit|bite|gnaw|nibbl)\\w*\\b.{0,14}\\b(cord|cable|wires?)\\b', '\\bboiler\\b.{0,20}\\b(maxed|pegged|off the (scale|chart)|red zone|overpressur\\w*|over pressure)', '\\bglow(ing|s)?\\b.{0,20}\\b(inside|behind|back|plug|outlet|wires?|vents?)\\b|\\bred hot\\b', '\\b(?<!water |spark )(plug|outlet|socket)\\b.{0,16}\\b(brown|yellow|discolou?red|smells?|burnt|charred|singed)\\b', '\\bbuzz(es|ed)? (me|my (hand|fingers?|arm))\\b',
    // Burning without the word for fire, a damaged cord, pressure that has nowhere to go, steam that cannot be shut off, a handle that blew out.
    '(自己|突然|已经|机器|机子|后面|里面|底下|都|整个)[^,，。.]{0,3}着(起来)?了(?!急|凉)|着起来',
    '(电源线|电线|线缆|插头线|充电线|机器的?线|机的?线|(?<!压力)线)[^，。,.不没]{0,4}(破了|破皮|破损|皮破|裂开|裂了|咬[破断坏]|磨[破断]|断了一?半|老化|露铜|露芯)', '\\b(cord|cable|wires?|wiring|insulation|plug)\\b[^.!?]{0,14}\\b(fray\\w*|cracked|chewed|cut|torn|split|damaged|stripped|exposed|broken open|nicked)\\b', '\\b(fray\\w*|cracked|chewed|torn|damaged|exposed|stripped) (power )?(cord|cable|wires?|wiring|insulation|plug)\\b', '\\b(see|seeing|showing|touch) (the |some )?(bare )?copper\\b(?! (boiler|pipe|tube))',
    '(锅炉|炉子|罐|机身|外壳|机器)[^，。,.不没]{0,4}(鼓起|鼓了|鼓包|胀|变形|膨胀)', '(要|会|快|怕|像是?)[^，。,.不]{0,2}(爆(?!米|款|珠)|炸)', '\\b(boiler|tank|machine)\\b.{0,14}\\b(bulg\\w*|swell\\w*|swollen|deformed|about to (blow|burst|go))\\b', '\\b(going|about|gonna|ready) (to )?(blow|burst|explode)\\b',
    '(安全阀|泄压阀|保险阀|溢流安全)[^。]{0,16}(堵(?!了吗|没)|封|拆掉|拆了|去掉|短接|不要|拧死|关掉|焊|塞)|(堵|封|塞|拆掉|去掉|短接|绕过|跳过)[^，。,.]{0,6}(安全阀|泄压阀|保险阀|温控器|热保险|过热保护|接地)', "\\b(tape|plug|block|cap|seal|glue|remove|bypass|disable|jam|defeat|cut|stop up|wire around|jump)(ing|ed|s)?\\b.{0,14}\\b(safety|relief|pressure release|overpressure) valve", '\\b(bypass|disable|defeat|jump|remove|cut)(ing|ed|s)?( off)?\\b.{0,14}\\b(thermal fuse|thermostat|safety (switch|cutoff|cut-off)|ground(ing)? (pin|prong|wire))\\b',
    '(蒸汽|热气)[^。]{0,14}(关不(掉|上|了|住)|停不(下来?|住|了)|止不住)|(关不(掉|上|了|住)|停不下来?)[^，。,.]{0,6}蒸汽', "\\bsteam\\b[^.!?]{0,14}\\b(won't|will not|doesn't|can't|cannot|not|never) (stop|shut|turn off|close)(?! (heating|frothing|drip\\w*|leak\\w*))", "\\b(can't|cannot|won't|unable to|couldn't) (stop|shut off|turn off|close|shut) (the |my )?steam", '\\bsteam\\b[^.!?]{0,20}\\b(uncontroll\\w*|nonstop|non-stop)\\b|\\bsteam (is |keeps |just |keeps on )*(blasting|shooting|spraying|gushing|pouring)( out)?\\b(?! (of|from) the (wand|tip))',
    '(手柄|把手|冲煮头|盖子?|锅炉盖)[^，。,.不没]{0,8}(崩|弹|炸|飞|喷)(了?出|开|飞|了|掉)', '\\b(portafilter|handle|lid|cap)\\b.{0,14}\\b(flew|blew|shot|popped|exploded|launched|burst) (off|out|across|at|open|away)\\b',
    '(?<!接)(摸|碰|挨|触)[^。]{0,14}(弹开|弹了?回来|弹手|打回来|打了?一下|缩回来)', "(?<!spark )\\b(plug|outlet|socket|power strip|prongs?)\\b[^.!?]{0,20}\\b(crackl\\w*|fizz\\w*|sizzl\\w*|arc(s|ing)|flash(es|ing)|lighting up|gone soft|softened|glow\\w*|blue glow|bubbl\\w*|melt\\w*|blacken\\w*|turn(s|ed|ing) (black|brown))\\b", '(插头|插座|插排|插线板)[^。]{0,8}(噼里啪啦|噼啪|滋滋|滋啦|起泡|发黑|变黑)', '\\b(orange|blue|yellow) (light|glow|flicker|flash)\\b[^.!?]{0,14}\\b(inside|under|behind)\\b|\\b(popp|crackl)ing\\b[^.!?]{0,20}\\binside\\b[^.!?]{0,30}\\b(light|glow|flash)', '\\b(bit|bites?|biting) my (\\w+ )?(fingers?|hand|arm)\\b[^.!?]{0,16}\\btouch', '\\b(arm|hand|whole body) (jerked|flew|snapped|jumped)( back)?\\b.{0,20}\\btouch',
    // The copper of a cord can be touched.
    '电(到)?我(?!们)', '一股烟', '(机器|机子|里头|里面)[^,，。.]{0,4}糊了',
    '(电源线|电线|线皮|外皮|绝缘)[^，。,.]{0,6}(破了?|裂|露)[^，。,.]{0,4}(铜|线芯|芯)|露出?(来)?了?[^，。,.]{0,3}(铜线|铜丝|铜芯)|(bare|exposed) (wires?|copper)|(wires?|copper) (is |are )?(exposed|showing)',
    '冒.{0,3}烟', '有(一?股|一?点|些)?烟', '出烟', '[白黑浓]烟', '烟味', '烧焦', '焦味', '糊味', '焦糊', '烧糊', '烧东西', '起火', '着火', '失火', '火花', '火苗', '明火', '打火', '烧起来', '烧了',
    '触电', '漏电(?!保护|断路|开关)', '电到', '被电', '电了(我|一下)', '(摸|碰|触|手|指)[^,，。.不没喝舌嘴]{0,20}((?<!芝)麻(?!烦|利|辣)|刺痛|针扎|有电流)', '麻酥酥|酥麻|(摸|碰|触|手|指)[^,，。.]{0,12}酥酥', '(摸|碰|触)[^,，。.]{0,8}(被打了?一?下|打手)', '橡胶[^,，。.]{0,4}(烧|焦|糊)', '烧着', '(出|喷|有)火(?!车|候|力|花塞)', '冒火|火光|电弧|放电', '(感觉|感到|摸|碰)[^,，。.不没]{0,8}有电(?!源)', '过电(?![压流源器])', '电人(?!员)', '麻麻', '发麻', '麻了', '手麻', '麻手', '带电', '(外壳|机身|金属|碰|摸)[^,，。.]{0,6}有电',
    '(插电|通电|开机|插上|插头|开关|机器)[^,，。.]{0,8}(砰|嘭)', '(插电|插上|插头|插座)[^,，。.]{0,8}啪[的地]?一?[声下]', '爆炸', '炸了', '炸开', '炸裂', '爆开', '爆了', '爆裂', '熔化', '熔了', '(机器|塑料|外壳|零件|按键)[^,，。.]{0,4}融化', '烧(塑料|电线|橡胶|胶皮)', '(摸|碰)[^,，。.不没]{0,12}手[^,，。.不没]{0,3}弹[开了]', '塑料.{0,2}[烧焦糊]', '闻到.{0,4}塑料',
    '(插头|插座|插排|插线板|电源线|电线|线缆)[^,，。.!！?？不没]{0,6}(烫|发热|很热|好热|过热|热的|熔|融|化了|烧|焦|变黑|发黑|黑了|冒)',
    '\\bsmok(e|es|ed|ing)\\b', '\\bburn(s|t|ed|ing)?\\b', '\\bfire\\b', '\\bflames?\\b', '\\bspark(s|ed|ing)?\\b', '\\bscorch', '\\bsing(ed|eing)\\b',
    '\\bshock(s|ed|ing)?\\b', '\\belectrocut', '\\bjolt', '\\b(loud |a )bang\\b', '\\bpop(s|ped|ping)?\\b.{0,25}\\bsmell', '\\b(buzz|buzzing)\\b.{0,30}\\btouch', '\\b(boiler|tank|machine|pipe|hose)( has| just)? burst', '\\bzap(s|ped|ping)?\\b', '\\btingl(e|es|ed|ing|y)\\b', '\\btouch(es|ed|ing)? (it|metal|the (metal|case|body|housing|machine|handle|portafilter|tap))\\b.{0,30}\\b(buzz|numb|prickl|sting)', '\\b(bites?|bit|stings?|stung) me\\b.{0,20}\\btouch', '\\b(feel|felt|feeling|get|got|getting)\\b.{0,14}\\b(electricity|electric current|current|electrified)\\b', '\\b(a|bright|big|blue) flash\\b(?!ing)', '\\blive (metal|casing|housing|chassis)\\b|\\b(metal|casing|housing|body) is (live|electrified)\\b', '\\b(numb|prickl|sting)\\w*.{0,30}\\btouch(?! ?(screen|panel|button))', '\\bexplo(de|des|ding|sion)\\b', '\\bexploded(?! view)', '\\b(blew|blown|blow) up\\b', '\\bmelt(s|ed|ing)?\\b',
    '\\bsmell(s|ed|ing)?\\b.{0,20}\\b(plastic|rubber|electrical)\\b', '\\b(plastic|rubber|electrical) smell',
    '\\b(plug|cord|cable|wire|wires|power strip|wall outlet|wall socket)( is| are| was| were| gets?| got| getting| feels?| felt| seems?| becomes?| became| runs?|\'s)+( (very|really|too|so|super|extremely|quite|pretty|getting|burning))* (hot|warm|overheat|black)', '(?<!water )\\b(outlet|socket)( is| was| gets?| got| feels?| turned| looks?)( (very|really|too|so))* (hot|warm|black)', '\\b(very |really )?hot (plug|cord|cable|wir(e|es|ing)|power strip)\\b'
  ].join('|'), 'i');
  const LIVE = '(拖线板|插头|插座|插孔|插排|排插|插线板|接线板|电源线|电线|线缆)', CORD = "((?<!spark |drain |spark-)plugs?|(power )?cords?|power strips?|(?<!water |steam |drain )outlets?(?! (pipe|tube|hose))|(?<!bulb )sockets?|wall sockets?|wir(es|ing))";
  const WET = new RegExp([
    '\\b(plug|cord|cable|power strip)( is|\'s)? (sitting|lying|standing) in (it|water|a puddle)\\b',
    LIVE + '[^,，。.!！?？不没插好接]{0,4}(湿|潮了|进了?水|有水|沾到?了?水|泡了?水|(都|全)是水|滴到?了?水|[泡浸掉]在?[^,，。.不没]{0,3}水)', '水[^,，。.!！?？不没]{0,3}[往朝][^,，。.!！?？不没]{0,3}' + LIVE + '[^,，。.]{0,3}[里灌流淌滴]', '\\b(water|coffee|milk)\\b[^,.!?]{0,14}\\b(pour|runn?|flow|gush|spray|splash|spill)\\w*\\b[^,.!?]{0,14}\\b(on|in|into|onto|over)( to)? (the |my |an? )?(\\w+ )?(' + CORD + '|extension (lead|cord))\\b', '(水|漏|滴|流|溅|洒)[^,，。.!！?？不没]{0,8}(到|进|在|湿了?)[^,，。.!！?？不没]{0,4}' + LIVE,
    '\\b' + CORD + "( is| are| was| were| got| gets| getting| has gotten|'s)?( (all|very|really|soaking|completely|a bit|a little))* (wet|soaked|damp|dripping)\\b", '\\bwet ' + CORD + '\\b',
    '\\b(water|wet|leak(s|ed|ing)?|drip(s|ped|ping)?|puddle|spill(s|ed|ing)?|pool(s|ed|ing)?)\\b[^,.!?]{0,25}\\b(on|onto|into|in|inside|near|over|at|by|around|under|reach(es|ed|ing)?|touch(es|ed|ing)?|next to|close to|toward|towards)( to)? (the |my |an? )?((wall|power|electrical) )?' + CORD + '\\b'
  ].join('|'), 'i');
  // "Burnt" as a flavour is a brewing question, not a fire. Removed before the check above.
  const FLAVOUR = /(?<![做煮冲泡打])咖啡(的?味道|喝起来|尝起来|口感)?(有一?股|有一?点|有|是|带着?|很|太)*(焦味|糊味|焦糊的?味?道?|烧焦的?味?道?)|(喝起来|尝起来|口感)[^,，。.]{0,4}(焦味|糊味|焦糊味?|烧焦味?)|\b(tast(e|es|ed|ing)|flavou?rs?)\b( \w+){0,3} (burnt|burned)\b|\b(burnt|burned)[ -](taste|tasting|flavou?r)|\b(coffee|espresso|shots?) (is|are|comes out|came out) (\w+ )?(burnt|burned)\b|\b(burnt|burned),? (and )?(bitter|sour|acidic|harsh)( tast\w*| flavou?r\w*)?\b|\bburn(s|t|ed|ing)? (my|the) (tongue|mouth)\b/gi;

  const norm = s => (s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // English phrases must begin at a word boundary, so "dead" does not match inside other words.
  const made = new Map();   // the pattern of each phrase, made once; null = Chinese, found as it is
  const has = (q, k) => { let re = made.get(k); if (re === undefined) made.set(k, re = /^[\x00-\x7f]+$/.test(k) ? new RegExp('(^|[^a-z0-9])' + esc(k)) : null); return re ? re.test(q) : q.includes(k); };
  Object.assign(S, ASK.S); KB.push(...ASK.SEMI); KB.find(e => e.id === 'store').by = ASK.storeBy;
  KB.forEach(e => { e.keys = e.kw.split('|'); });

  // Something is burning with a flame. Nobody should then reach for the plug first, as the general warning says.
  const FLAME = /(?<!没)着火|起火|失火|火苗|明火|火焰|烧起来|(?<!没)着(起来|了火)|(?<!没|别|会|怕|灯)[烧燃]着了|(冒|喷|窜|蹿|有|出)[^，。,.]{0,2}火(?!车|候|力|花|星|灾|警|锅|气|险|烧)|火(在|正)?[^，。,.]{0,3}(窜|蹿|往外|越烧|往上)|\b(flames?|ablaze|on fire|(caught|catch(es|ing)?|catches) (on )?fire|(small|little|big|a|the) fire(?! (extinguisher|alarm|station|department|truck|hazard|risk|safety|engine|wall|pit|place|drill))|fire (under|inside|in|behind|beneath|around|coming|from) (the|my|our|his|her|it|here)|burst into)\b/i;
  const M = typeof module !== 'undefined' ? require('./match.js') : root.AtlasMatch;
  // null, or an object when the question describes a danger. Every section has one, and risk.js asks all of them.
  // kind 'wet' = water has reached a plug, outlet or cord. It has its own warning, because pulling a wet plug is the wrong first move.
  const risk = question => { const q = M.tasted(M.undenied(M.plain(question))).replace(M.SMOKY, ' ').replace(FLAVOUR, ' '); return FLAME.test(q) ? { kind: 'fire' } : DANGER.test(q) ? {} : WET.test(q) ? { kind: 'wet' } : null; };
  // Returns {danger} or {hits:[{e,score}], ask}. An empty list means "no basis", and the app must not guess.
  // guess = with no hits, the closest entries. They are never an answer, only a list the app labels as guesses.
  // ask = the words fit more than one answer, or only fit by meaning, so the reader picks instead of being sent to the first one.
  // Three readings of the question, put together: `find` below goes by keywords and meaning, M.said by the closest everyday sentence, and
  // M.likely by what it learned from all of them. An answer opens
  // without asking when both agree, or when the sentences leave no doubt. Otherwise the reader picks, the likeliest first.
  const CLEAR = .55, APART = .15, NEAR = .36, DOUBT = .3;
  // A price, a size or a count is a fact about the product, not a fault. Sharing a few words with a fault is not enough for these.
  const FACT = /多少(钱|升|$)|多[大重长高宽]|价格|价钱|平均油耗|\bhow (much|many|fast|big|heavy|tall|wide)\b|\b(price|capacity|worth|cost)\b|\bwhich \w+ should i (get|buy)\b/i;
  // The small model (hear.js), when it is here: how much its reading counts beside the other two; below FAR it does not believe in the first answer, so
  // the reader picks; at SURE it settles it, if what the page learned by itself does not speak against it. Measured with tests/hear.test.js.
  const EAR = .5, FAR = .2, SURE = .9, BACKED = .1;
  // like = how close the best answer is to a whole sentence, so that the page can tell which section a question belongs to.
  function search(question, part, list, names) {
    const r = sort(question, part, list, names), first = r.hits[0] && r.hits[0].e;
    if (!first || r.ask || part || r.danger || r.hurt || r.like >= .9 || M.wordy(question) < 3) return r;
    // An answer is about to open. Is it really about this? When little speaks for it, or the question wants something this answer never mentions, the
    // reader picks among the closest three instead, under a line that says no exact match was found. An unrelated page is worse than one more press.
    const parts = names || PARTS, all = list || api.KB, odds = M.likely(question, all, parts), { cover, stray } = M.speaks(question, first, all, parts);
    // A long question thins out every chance. Keywords that name the whole complaint ("tire pressure light") then settle it, if nothing else comes near.
    const second = Math.max(0, ...[...odds].filter(x => x[0].id && x[0] !== first).map(x => x[1])), outright = !r.told && !r.loose && r.hits[0].score >= 10 && odds.get(first) >= .4 && odds.get(first) >= 3 * second;
    const ear = M.fitting(all, parts, odds), far = ear && ear.get(first) < FAR, near = ear && ear.get(first) >= SURE && odds.get(first) >= BACKED;
    if (!far && !stray && odds.none < odds.get(first) && (near || (outright || odds.get(first) >= .85 || (cover >= .5 || first.sure && first.sure.test(norm(question))) && odds.get(first) >= .4))) return r;
    const rest = [...odds].filter(x => x[0].id && x[0] !== first).sort((a, b) => b[1] - a[1]).map(x => ({ e: x[0], score: r.hits[0].score * .9 })), named = r.hits.slice(1);
    return { ...r, hits: [r.hits[0], ...named, ...rest.filter(h => !named.some(n => n.e === h.e))].slice(0, 3), ask: true, loose: true, told: false };
  }
  function sort(question, part, list, names) {
    let r = find(question, part, list, names); if (r.danger || r.hurt || !norm(question)) return r;
    const now = M.meant(question); if (now !== question && Math.max(...[...M.likely(now, list || api.KB, names || PARTS)].filter(x => x[0].id).map(x => x[1])) >= .2) { question = now; r = find(question, part, list, names); }
    const parts = names || PARTS, said = M.said(question, list || api.KB, parts), odds = M.likely(question, list || api.KB, parts), ear = M.fitting(list || api.KB, parts, odds), sum = new Map(said.map(h => [h.e, .5 * Math.log(odds.get(h.e) + 1e-4) + h.score + (ear ? EAR * Math.log(ear.get(h.e) + 1e-3) : 0) + (part && h.e.parts.includes(part) ? .4 : 0)]));
    if (!said.length || odds.none > .5 && said[0].score < .75 && !(ear && ear.none < .5) || FACT.test(question) && (said[0].score < .75 || M.wordy(question) < 3)) return { ...r, like: said.length ? said[0].score * .3 : 0 };
    // What was learned from all the sentences and the closest single sentence decide the order. Single keywords do not: "the battery light" is about
    // the light. Measured on sentences taken out of the learning first, adding the keywords' order made it worse.
    const rank = [...sum].map(([e, score]) => ({ e, score })).sort((a, b) => b.score - a.score), top = rank[0], like = e => said.find(h => h.e === e).score;
    const near = like(top.e), told = said.find(h => h.e === top.e).told, sure = odds.get(top.e), clear = told >= .5 && (near >= CLEAR && said.every(h => h.e === top.e || h.score <= near - APART) || near >= NEAR && sure >= .7);
    // One word ("leaking"), or a part already picked: the answers that fit it are better than one that happens to be near.
    if ((near < .9 || r.hits.length) && M.wordy(question) < 2 || part && r.hits.length && r.hits[0].e.parts.includes(part)) return { ...r, like: near };
    // What was learned leaves one answer far ahead of all others: open it, with the next ones named below it. The bars here and in search() belong to
    // the learning in match.js: if its rounds change, measure again how many wrong answers open (tests/says.test.js, says-hard.txt).
    const next = Math.max(0, ...rank.slice(1).map(h => odds.get(h.e))), others = r.hits.filter(h => h.e !== top.e).slice(0, 2);
    if (!part && (sure >= .85 && sure >= 5 * next || ear && ear.get(top.e) >= SURE && sure >= BACKED) && M.wordy(question) > 2 && (r.ask || r.loose || !r.hits.length || r.hits[0].e !== top.e)) return { hits: [{ e: top.e, score: 10 * sure + 5 * near }, ...others], ask: false, like: near, told: true };
    if (r.hits.length && !r.loose) {
      const first = r.hits[0].e;
      // The keywords found one answer, but nothing learned from whole sentences supports it: show it among the closest three instead of opening it.
      if (!r.ask && !part && odds.get(first) < DOUBT && like(first) < .6 && M.wordy(question) > 1) { const two = rank.filter(h => h.e !== first).slice(0, 2).map(h => h.e); return { hits: (first === top.e || odds.get(first) >= odds.get(two[0]) ? [first, ...two] : [two[0], first, two[1]]).filter(Boolean).map(e => ({ e, score: r.hits[0].score })), ask: true, loose: true, like: near }; }
      if (first === top.e || like(first) >= .75 && odds.get(first) > .2 || top.score < sum.get(first) + .1) return { ...r, like: near };
      return { hits: [{ e: top.e, score: r.hits[0].score }, ...r.hits.filter(h => h.e !== top.e)].slice(0, 4), ask: true, like: near };
    }
    const rest = rank.filter(h => h.score >= top.score - 1.2), as = l => l.map(h => ({ e: h.e, score: 10 * odds.get(h.e) + 5 * like(h.e) }));
    // Two words, such as "brake stuck", can mean several things: only a guess, unless a sentence says exactly that.
    const few = near < .9 && M.wordy(question) < 3 && !r.hits.length;
    if (clear && !few) return { hits: as([top]), ask: false, like: near, told: true };
    if (!few && near >= NEAR && told >= .5) return { hits: as(rest.slice(0, 3)), ask: true, loose: true, like: near };
    // Nothing close enough: what was found before, in the new order.
    return r.hits.length ? { ...r, like: near, hits: as(rank.slice(0, 3)) } : { hits: [], like: near, guess: r.guess.length || near >= .12 ? as(rank.filter((h, i) => i < 3 || h.score >= top.score - 1.2).slice(0, 5)) : [] };
  }
  function find(question, part, list, names) {
    const KB = list || api.KB;
    const q = norm(question);
    if (risk(question)) return { danger: true, hits: [] };
    if (M.hurt(M.plain(question))) return { hits: [], hurt: true };
    if (!q) return { hits: part ? KB.filter(e => e.parts.includes(part)).sort((a, b) => a.parts.indexOf(part) - b.parts.indexOf(part)).map(e => ({ e, score: 0 })) : [] };
    const near = e => { const at = part ? e.parts.indexOf(part) : -1; return at === 0 ? 4 : at > 0 ? 2 : 0; };
    const exact = text => {
      const hits = [];
      for (const e of KB) {
        let s = 0;
        for (const k of e.keys) if (k.split('+').every(p => has(text, p))) s += /[^\x00-\x7f]/.test(k) ? k.length * 2 : Math.max(3, k.length * .8);
        if (s) hits.push({ e, score: s + near(e) });
      }
      hits.sort((a, b) => b.score - a.score);
      return hits.filter(h => h.score >= hits[0].score * .4).slice(0, 3);
    };
    const fixed = M.tidy(q); let hits = exact(q); if (!hits.length && fixed !== q) hits = exact(fixed);
    const m = M.meaning(fixed, KB, names || PARTS), rank = m.hits.map(h => ({ e: h.e, score: h.score + near(h.e) })).sort((a, b) => b.score - a.score);
    if (hits.length) {
      if (!m.broad) return { hits, ask: false };
      // The words name one problem outright ("won't turn on"): no list to choose from.
      if (hits[0].e.sure && hits[0].e.sure.test(fixed)) return { hits: [hits[0]], ask: false };
      // Only a symptom was named. A selected part settles it; otherwise offer every answer that fits.
      if (part && hits[0].e.parts.includes(part)) return { hits, ask: false };
      const here = part ? rank.filter(h => h.e.parts.includes(part)) : [];
      if (here.length) return { hits: here.slice(0, 3), ask: here.length > 1 };
      const all = [...hits, ...rank.filter(r => !hits.some(h => h.e === r.e))].slice(0, 6);
      return { hits: all, ask: all.length > 1 };
    }
    const top = part && m.broad && rank.some(h => h.e.parts.includes(part)) ? rank.filter(h => h.e.parts.includes(part)) : rank;
    const guess = M.guess(q, KB, names || PARTS, part);
    if (!top.length) return { hits: [], guess };
    // Words the meaning match does not know, such as "horn" in "horn broken", still decide the order.
    for (const g of guess) { const h = top.find(x => x.e === g.e); if (h) h.near = g.score; }
    top.forEach(h => { h.score = h.score * .3 + (h.near || 0); });
    top.sort((a, b) => b.score - a.score);
    return { hits: top.slice(0, m.broad ? 6 : 4), ask: true, loose: true };
  }
  const api = { KB, PARTS, S, CHECKED, FLAVOUR, FLAME, risk, search };
  if (typeof module !== 'undefined') module.exports = api; else root.Atlas = api;
})(typeof self !== 'undefined' ? self : this);
