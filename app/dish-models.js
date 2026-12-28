// The dishwashers and their answers. Water left at the bottom is a guided check: one thing is cleared at a time, and after each the shortest cycle is run again,
// so the reader sees which one it was. The other problems are plain lists, worded for each maker from its own pages.
// Never a step here: the panel at the bottom, the wiring, or taking the pump out.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dish-kb.js') : root.DishAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (dish-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'drain', zh: '排水', en: 'Draining', parts: ['strainer', 'pumpcover', 'drainpump', 'drainhose', 'disposer'] }, { id: 'wash', zh: '清洗', en: 'Washing', parts: ['sprays', 'racks', 'tub'] },
    { id: 'front', zh: '门和按键', en: 'Door and buttons', parts: ['frontdoor', 'keys', 'plate'] }
  ];
  // own = the pages of this maker that are about this model or all of its dishwashers. The first one that says it is the source of a step.
  const BSHOP = ['Bosch 客服', 'Bosch Customer Support'], V = {
    bo3: { own: ['dwman', 'dwspec'], shop: BSHOP }, bo1: { own: ['dw1man', 'dwbdrain'], shop: BSHOP }, bo5: { own: ['dw5man', 'dwbdrain'], shop: BSHOP }, bo8: { own: ['dw8man', 'dwbdrain'], shop: BSHOP },
    wh: { own: ['dwwguide', 'dwwhirl'], shop: ['Whirlpool 客服', 'Whirlpool support'] }, ka: { own: ['dwkdrain'], shop: ['KitchenAid 客服', 'KitchenAid support'] },
    ge: { own: ['dwge', 'dwgfilter'], shop: ['GE Appliances 客服', 'GE Appliances service'] }, sa: { own: ['dwsdrain', 'dwscare', 'dwsstart'], shop: ['Samsung 客服', 'Samsung support'] }, lg: { own: ['dwldrain', 'dwlcodes', 'dwlwater'], shop: ['LG 客服', 'LG support'] }, any: { own: [], shop: ['厂家客服', 'the maker'] }
  };

  // Which dishwasher it is comes first, by the plate inside the door: how the filter comes out and which button drains it differ.
  const BOSCH = (v, k) => { const all = [['洗完底部有水', '先看水是不是真的太多，再让它自己排一次。还有水，就依次清滤网、清排水泵、看排水管。每做一样，都再跑一次最短的程序。', 'Water is left at the bottom', 'First see whether it is too much, and let it drain once by itself. Then clean the filter, clear the drain pump and check the hose in turn, and run the shortest cycle after each.', { elec: 1 }], [
      ['kind', 'plate', 'dwplate', ['dw.plate'], '打开门，看门里面的铭牌：是 Bosch，型号里有 53 吗？', '例如 SHE53B75UC、SHE53C85N。', 'Open the door and find the plate inside it. Is it a Bosch with 53 in the model number?', 'For example SHE53B75UC or SHE53C85N.',
        { ask: [['yes', '是 Bosch，型号里有 53', 'Yes, a Bosch with 53 in it', 'much'], ['no', '不是', 'No', 'goto:dwother'], ['unsure', '找不到铭牌', 'Cannot find the plate', 'goto:dwother']], say: ['打开门，看门里面的铭牌。是 Bosch、型号里有 53（例如 SHE53B75UC），才照下面的步骤做。', 'Open the door and find the plate inside it. The steps below are for a Bosch with 53 in the model number, such as SHE53B75UC.'] }],
      ['much', 'tub', 'dwmuch', ['dw.little', 'dw.code'], '程序走完后，底部剩了多少水？', '屏幕上有代码，就先记下来。', 'How much water is left after the cycle has ended?', 'If the display shows a code, write it down first.',
        { ask: [['lots', '超过两杯', 'More than two cups', 'reset'], ['little', '不到两杯，或只有水珠', 'Less than two cups, or just drops', 'goto:dwnormal'], ['code', '屏幕显示 E:61-03', 'The display shows E:61-03', 'hose', ['水排不出去', 'water that cannot drain']], ['unsure', '不确定', 'Not sure', 'reset']], say: ['看程序走完后剩多少水。不到两杯或只有水珠，是正常的。屏幕显示 E:61-03，就先看排水管。', 'See how much water is left after the cycle. Less than two cups, or just drops, is normal. If the display shows E:61-03, check the hose first.'] }],
      ['reset', 'keys', 'dwreset', ['dw.reset'], '关好门，看面板：有标着 Reset 4 sec. 的键，就按住它；没有，就按住开关键。按满约 4 秒，等灯全亮了再松手，再等大约 1 分钟让它排水。然后开门看。', '短按开关键只是暂停或关机，不会排水。按键和这里说的对不上，就照门边铭牌上那个型号的说明书做。开门要慢，里面可能有热水和蒸汽。', 'Close the door and look at the panel. If a button is marked Reset 4 sec., hold that one. If none is, hold the On/Off button. Hold it for about 4 seconds, until all the lights come on, and give it about 1 minute to drain. Then open the door and look.', 'A short press of On/Off only pauses it or switches it off, and drains nothing. If your buttons differ from this, follow the manual for the model on the plate at the door. Open the door slowly, because hot water or steam may come out.'],
      ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.sump'], '等它凉了，取出下碗篮，把滤网逆时针转、提出来，用流水冲干净。装回去，顺时针转到箭头对齐，再跑一次最短的程序。', '别让东西掉进滤网下面的坑里。有 Rinse 程序就选它，大约 9 分钟。', 'Let it cool and take out the lower rack. Turn the filter counterclockwise, lift it out and rinse it under running water. Put it back, turn it clockwise until the arrows line up, and run the shortest cycle again.', 'Do not let anything fall into the well under the filter. If yours has a Rinse cycle, use it. It takes about 9 minutes.'],
      ['pump', 'pumpcover', 'dwpump', ['dw.pump', 'dw.click'], '先断电，关掉它的断路器。取出碗篮和滤网，舀干水，用勺子撬开排水泵盖，拿掉里面小轮子旁的东西。把盖子按到咔哒一声，都装回去，通电，再跑一次最短的程序。', '里面可能有碎玻璃，会割手，要戴手套。盖子没卡紧，水也排不掉。', 'Switch off its circuit breaker first. Take out the racks and the filter and scoop out the water. Pry the pump cover off with a spoon and remove whatever is around the small wheel inside. Press the cover down until it clicks, put everything back, switch the power on and run the shortest cycle again.', 'There may be broken glass inside that can cut you, so wear gloves. A cover that is not clicked in also keeps the water from draining.'],
      ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.loop'], '看水槽下面的排水管，把折弯的地方理直，再跑一次最短的程序。', '管子中间要有一段抬高，离柜底 33 到 43 英寸（84 到 110 厘米）。刚装了厨余处理机，就问安装的人：接口里的塞子拿掉了吗？', 'Look at the drain hose under the sink, straighten any kink and run the shortest cycle again.', 'Part of the hose has to be raised to between 33 and 43 inches (84 to 110 cm) above the cabinet floor. If a garbage disposal was just fitted, ask the installer whether its plug was removed.']
    ], ['还有水：联系 Bosch 客服，把型号、屏幕上的代码和每次试的结果告诉他们。不要拆底部的面板。', 'If water is still left, contact Bosch Customer Support. Tell them the model number, any code on the display and what each try showed. Do not take off the panel at the bottom.']];
    // The series is known when its model was chosen. Only the 300 Series has two kinds, told apart by the 53 in the number.
    if (k !== 'bo3' && k !== 'any') all[1] = all[1].filter(x => x[0] !== 'kind');
    // The manual of the 500 Series lists no codes, and the 100 Series has only lights.
    if (k === 'bo5' || k === 'bo1') { const o = all[1][0][8]; o.ask = o.ask.filter(x => x[0] !== 'code'); all[1][0][3] = ['dw.little']; all[1][0][5] = '不到两杯，或只有水珠，是正常的。'; all[1][0][7] = 'Less than two cups, or just drops, is normal.'; o.say = ['看程序走完后剩多少水。不到两杯或只有水珠，是正常的。', 'See how much water is left after the cycle. Less than two cups, or just drops, is normal.']; }
    if (k === 'bo5' || k === 'bo8') { const h = all[1].find(x => x[0] === 'hose'); h[3] = ['dw.kink', 'dw.high']; h[5] = h[5].replace(/，离柜底[^。]*/, ''); h[7] = h[7].replace(/ to between[^.]*/, ''); }
    return all; };
  // The other makers: the same places in the order of their own pages. Nothing under the filter is taken out, because their pages do not show how.
  const HEAD = ['洗完底部有水', '先看滤网，再看排水管和水槽那一头。每做一样，都再跑一次最短的程序。', 'Water is left at the bottom', 'Look at the filter first, then at the drain hose and the sink end. Run the shortest cycle after each.', { elec: 1 }];
  const PLUGGED = ['刚装了厨余处理机，就问安装的人：接口里的塞子拿掉了吗？', 'If a garbage disposal was just fitted, ask the installer whether its plug was removed.'];
  const HIGH = '管子要有一段抬高，固定在台面底下。' + PLUGGED[0], HIGHE = 'Part of the hose has to be raised and held under the counter. ' + PLUGGED[1];
  const GAP = ['gap', 'disposer', 'dwgap', ['dw.gap'], '水槽边上有个小圆帽（air gap）的，拔下帽子，清掉里面的残渣，再跑一次最短的程序。', '没有这个小圆帽，就跳过这一步。', 'If there is a small round cap beside the faucet (the air gap), pull the cap off, clear out the debris and run the shortest cycle again.', 'If your sink has no such cap, skip this step.'];
  const FULL = (q, z, qe, ze, next, say) => ['much', 'tub', 'dwmuch', ['dw.sumpok'], q, z, qe, ze, { ask: [['lots', '是', 'Yes', next], ['little', '没有，只有一点', 'No, only a little', 'goto:dwnormal'], ['unsure', '不确定', 'Not sure', next]], say }];
  const END = (v, codes) => [`还有水：联系 ${v.shop[0]}，把型号、屏幕上的代码和每次试的结果告诉他们。${codes ? codes[0] : ''}不要拆底部的面板。`, `If water is still left, contact ${v.shop[1]}. Tell them the model number, any code on the display and what each try showed. ${codes ? codes[1] + ' ' : ''}Do not take off the panel at the bottom.`];
  const TWINS = (v, k) => [HEAD, [
    ...(k === 'wh' ? [['reset', 'keys', 'dwreset', ['dw.cancel'], '关好门，按住 Cancel/Drain 键 3 秒，让它排水 2 分钟，再开门看。', 'Clean 灯没亮，就是程序还没走完，水会留在里面。', 'Close the door, hold the Cancel/Drain button for 3 seconds and let it drain for 2 minutes. Then open the door and look.', 'If the Clean light is not on, the cycle has not ended and water stays in.']] : []),
    ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.grit'], '先关掉它的断路器，把水舀干。取出下碗篮，把上滤网逆时针转、提出来，再拿出下面的平滤网，用温水和软刷洗干净。下滤网先放平，上滤网顺时针拧紧，通电，再跑一次最短的程序。', '用手电看滤网下面的坑，里面可能有碎玻璃，要戴手套。不要用钢丝球，会刮坏滤网。', 'Switch off its circuit breaker first and scoop out the water. Take out the lower rack, turn the upper filter counterclockwise, lift it out, take out the flat lower filter and wash both with warm water and a soft brush. Lay the lower filter flat, turn the upper one clockwise until it locks, switch the power on and run the shortest cycle again.', 'Shine a flashlight into the well under the filter. There may be broken glass in it, so wear gloves. Do not use scouring pads, because they damage the filter.'],
    ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.high'], '看水槽下面的排水管，把折弯、压扁的地方理直，再跑一次最短的程序。', HIGH, 'Look at the drain hose under the sink, straighten any kinked or crushed part and run the shortest cycle again.', HIGHE],
    ['flush', 'drainhose', 'dwflush', ['dw.clog'], '先关掉断路器和水槽下面的进水阀，垫好毛巾和浅盘。松开卡箍，把排水管从水槽那头拔下来，用温水冲通，接回去拧紧，打开水阀和电源，再跑一次最短的程序。', '不要用尖的东西捅，会戳破管子。水从水槽边的小圆帽（air gap）冒出来，就是它后面那段或水槽的下水堵了。', 'Switch off the circuit breaker and the water valve under the sink, and put down towels and a shallow pan. Loosen the clamp, pull the drain hose off at the sink end, flush it with warm water, put it back and tighten the clamp. Open the valve, switch the power on and run the shortest cycle again.', 'Do not poke it with anything sharp, because that can pierce the hose. If water comes out of the small cap beside the faucet (the air gap), the clog is behind it or in the sink drain.']
  ], END(v)];
  const GE = v => [HEAD, [
    FULL('程序走完后，水盖住整个底部了吗？', '滤网那个坑里有水是正常的。没有细滤网（Ultra Fine）的款式，底部留 1 到 2 杯清水也正常。', 'Does the water cover the whole bottom after the cycle has ended?', 'Water in the well at the filter is normal. On models without an Ultra Fine filter, 1 to 2 cups of clean water at the bottom are normal too.', 'strainer', ['看程序走完后，水有没有盖住整个底部。只在滤网那个坑里有一点，是正常的。', 'See whether the water covers the whole bottom after the cycle. A little in the well at the filter is normal.']),
    ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.gearrow'], '等它凉了，把水舀干。取出下碗篮，把细滤网逆时针转、提出来，用温的肥皂水和海绵洗干净。对准平滤网上的箭头装回去，顺时针锁紧，再跑一次最短的程序。', '顺便拿掉后面水坑里的面条、菜叶、骨头。不要用钢丝球和硬刷。有的款式没有可拆的滤网。', 'Let it cool and scoop out the water. Take out the lower rack, turn the Ultra Fine filter counterclockwise, lift it out and wash it with warm soapy water and a sponge. Put it back by the arrow on the flat filter, turn it clockwise to lock and run the shortest cycle again.', 'Remove noodles, leaves or bones from the well at the back too. Do not use scouring pads or stiff brushes. Some models have no filter that comes out.'],
    ['sink', 'disposer', 'dwsink', ['dw.sink'], '看水槽自己排不排得掉水。有厨余处理机，就先开它把残渣冲走，再跑一次最短的程序。', '不要把手伸进厨余处理机。刚装过的，问安装的人：里面的塞子拿掉了吗？', 'See whether the sink itself drains. If there is a garbage disposal, run it first to clear it, then run the shortest cycle again.', 'Do not put your hand into the disposal. If it was just fitted, ask the installer whether its plug was removed.'],
    ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.high'], '看水槽下面的排水管，把折弯的地方理直，再跑一次最短的程序。', '管子要有一段抬高，固定在台面底下。换新机器时接着用的旧管子，容易折弯或堵。', 'Look at the drain hose under the sink, straighten any kink and run the shortest cycle again.', 'Part of the hose has to be raised and held under the counter. An old hose kept from the last machine may kink or clog.'], GAP
  ], END(v)];
  const SAMSUNG = v => [HEAD, [
    ['reset', 'keys', 'dwreset', ['dw.sstart'], '关好门，按住 Start 键 3 秒以上，它会取消程序，把水排掉。等它停下，再开门看。', '程序中途停过，水也会留在里面。', 'Close the door and hold Start for more than 3 seconds. It cancels the cycle and drains. When it has stopped, open the door and look.', 'Water also stays in when a cycle was interrupted.'],
    ['sink', 'disposer', 'dwsink', ['dw.sink'], '打开水槽的水龙头放 30 秒，看水槽自己排不排得掉。厨余处理机里有残渣，就先清掉，再跑一次最短的程序。', '水槽也排不掉，就是家里的下水堵了，要找水管工。' + PLUGGED[0], 'Run water in the sink for 30 seconds and see whether the sink itself drains. If there is food in the garbage disposal, clear it first, then run the shortest cycle again.', 'If the sink does not drain either, the clog is in the plumbing of the house and needs a plumber. ' + PLUGGED[1]],
    ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.high'], '看排水管有没有折弯，或被洗碗机自己压住，理直，再跑一次最短的程序。', '刚装好就排不掉，先看有没有被机器压住。管子要有一段抬高。拉不直、破了的，要找人换。', 'See whether the drain hose is kinked or caught under the dishwasher itself, straighten it and run the shortest cycle again.', 'If it never drained since it was installed, look for a hose under the machine first. Part of the hose has to be raised. One that is damaged has to be replaced by a technician.'],
    ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.samfit'], '先关掉它的断路器，把水舀干。取出下碗篮，把滤网逆时针转、提出来，用流水和旧牙刷洗干净。装回去，顺时针锁紧，通电，再跑一次最短的程序。', '排水口那里可能有尖的碎屑，小心割手。不要硬拆：有的款式滤网取不下来，用湿布擦干净就行。', 'Switch off its circuit breaker first and scoop out the water. Take out the lower rack, turn the filter counterclockwise, lift it out and wash it under running water with an old toothbrush. Put it back, turn it clockwise until it locks, switch the power on and run the shortest cycle again.', 'There may be sharp bits at the drain that can cut you. Do not force it: on some models the filter does not come out, and wiping it with a damp cloth is enough.']
  ], END(v, ['5C、5E、OC、OE 都说的是排水。', '5C, 5E, OC and OE are all about draining.'])];
  const LG = v => [HEAD, [
    FULL('程序走完后，水高过滤网了吗？', '滤网下面留 50 到 100 毫升清水，是正常的。', 'Does the water stand higher than the filter after the cycle has ended?', 'Between 50 and 100 ml of clear water below the filter is normal.', 'reset', ['看程序走完后，水有没有高过滤网。滤网下面留一点清水，是正常的。', 'See whether the water stands higher than the filter after the cycle. A little clear water below the filter is normal.']),
    ['reset', 'keys', 'dwreset', ['dw.lgforce'], '开机，按住 Start 键至少 3 秒，让它强制排水 2 到 3 分钟，再开门看。', '停过电，水也会留在里面。这时重新开机，再跑一次就行。', 'Switch it on and hold Start for at least 3 seconds to force it to drain for 2 to 3 minutes. Then open the door and look.', 'Water also stays in after a power cut. Then it is enough to switch it on and start the cycle again.'],
    ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.lgclick'], '程序走完，等 30 分钟放凉。取出下碗篮，把滤网逆时针转、提出来，拆开，用流水和软刷洗干净。装回去，顺时针转到咔哒一声，再跑一次最短的程序。', '不锈钢滤网的边很利，小心割手。', 'Wait 30 minutes after the cycle so that it cools. Take out the lower rack, turn the filter counterclockwise, lift it out, take it apart and wash it under running water with a soft brush. Put it back, turn it clockwise until it clicks and run the shortest cycle again.', 'The steel filter has sharp edges that can cut you.'],
    ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.lgloop'], '看水槽下面的排水管有没有折弯，或被重物压住，理直，再跑一次最短的程序。', '管子末端要离地 12 到 40 英寸（30 到 100 厘米）。' + PLUGGED[0], 'See whether the drain hose under the sink is kinked or crushed by something heavy, straighten it and run the shortest cycle again.', 'The end of the hose has to be 12 to 40 inches (30 to 100 cm) above the floor. ' + PLUGGED[1]], GAP
  ], END(v, ['OE 说的就是排水。', 'OE is the code for draining.'])];
  const ANSWERS = { dwwater: (v, k) => (/^bo|any/.test(k) ? BOSCH : { wh: TWINS, ka: TWINS, ge: GE, sa: SAMSUNG, lg: LG }[k])(v, k) };
  // Another dishwasher: nothing is taken apart here. Only what the makers of others say too.
  const OTHER = [['别的洗碗机，洗完底部有水', '刚才的拆洗步骤只适用于型号里有 53 的 Bosch 300 系列。', ['先在上面的型号里找找：Bosch 100、500、800 系列，Whirlpool、KitchenAid、GE、Samsung、LG 都有自己的步骤。', '不要照 Bosch 300 的步骤拆滤网和排水泵，各家不一样。在门里面或门边找型号，再看那一款的说明书。', '看水槽是不是也堵了，水槽下面的排水管有没有折弯。刚装了厨余处理机，就问安装的人：接口里的塞子拿掉了吗？', '不要往洗碗机里倒管道疏通剂。还是有水，就联系厂家。']],
    ['Another dishwasher with water at the bottom', 'The steps for taking things apart just now fit only a Bosch 300 Series with 53 in its model number.', ['Look for yours among the models above first: the Bosch 100, 500 and 800 Series, Whirlpool, KitchenAid, GE, Samsung and LG have steps of their own.', 'Do not take out the filter or the pump cover by the steps for a Bosch 300, because they differ. Find the model number inside or at the edge of the door and follow the manual for that one.', 'See whether the sink is clogged too, and whether the drain hose under it is kinked. If a garbage disposal was just fitted, ask the installer whether its plug was removed.', 'Do not pour drain cleaner into the dishwasher. If water still stays, contact the maker.']], { info: [] }];
  // A little water is no fault, so there is nothing to clean for it. The first look leads here.
  const LITTLE = [['剩一点水，正常吗？', '洗完剩不到两杯水是正常的，不用修。', ['不到两杯水留在底部，是正常的，不用管。', '内壁上有水珠也正常。它靠水汽凝结来烘干，水珠会留在内壁上。', '每次洗完看一眼滤网，有残渣就冲掉。水比两杯多，再回来查。']],
    ['Is a little water normal?', 'Less than two cups of water after a cycle is normal and needs no repair.', ['Less than two cups of water at the bottom is normal. Leave it.', 'Drops on the walls are normal too. It dries by letting steam condense there.', 'Look at the filter after each cycle and rinse off what is caught in it. If there is more than two cups of water, come back to the check.']], { info: [] }];
  const LITTLEGE = [['剩一点水，正常吗？', '只在滤网那个坑里有一点水，是正常的，不用修。', ['滤网那个坑里有水，是正常的，不用管。', '没有细滤网（Ultra Fine）的款式，底部留 1 到 2 杯清水也正常。', '有细滤网的，水盖住了整个底部，就回来查。']],
    ['Is a little water normal?', 'A little water in the well at the filter is normal and needs no repair.', ['Water in the well at the filter is normal. Leave it.', 'On models without an Ultra Fine filter, 1 to 2 cups of clean water at the bottom are normal too.', 'If yours has an Ultra Fine filter and the water covers the whole bottom, come back to the check.']], { info: [] }];
  const LITTLELG = [['剩一点水，正常吗？', '滤网下面留一点清水，是正常的，不用修。', ['滤网下面留 50 到 100 毫升清水，是正常的，它保护里面的密封件。', '下一次开始洗的时候，它会先把这点水排掉。', '水是脏的，或高过了滤网，就回来查。']],
    ['Is a little water normal?', 'A little clear water below the filter is normal and needs no repair.', ['Between 50 and 100 ml of clear water below the filter is normal. It protects the seals inside.', 'The next cycle begins by draining it.', 'If the water is dirty or stands higher than the filter, come back to the check.']], { info: [] }];

  // --- the other problems, as lists: J([title, in a word, steps], the same in English) ---
  const J = (zh, en, flags = {}) => [zh, en, flags], still = (v, zh, en) => [`${zh}：联系 ${v.shop[0]}，把型号和上面每一步的结果告诉他们。`, `${en}: contact ${v.shop[1]}. Tell them the model number and what each step showed.`];
  const list = (zt, zw, et, ew, steps, flags) => J([zt, zw, steps.map(x => x[0])], [et, ew, steps.map(x => x[1])], flags);

  const CZ = '碗洗不干净', CE = 'Dishes come out dirty', PRE = ['刮掉大块的剩菜就行，不用先冲洗。洗涤剂要靠一点残渣才起作用。', 'Scrape off large bits of food, but there is no need to rinse first. The detergent needs a little food to work on.'];
  const FILM = ['杯子上有白雾：用白醋擦一下。擦得掉的是水垢，擦不掉的是玻璃被腐蚀了，恢复不了，以后少放洗涤剂。', 'White film on glasses: wipe it with white vinegar. If it comes off, it is hard water. If it does not, the glass is etched and cannot be restored, so use less detergent from now on.'];
  const NOSOAP = ['不要用手洗的洗洁精，泡沫会漏出来，也洗不干净。只用洗碗机专用的洗涤剂。', 'Do not use dish soap for washing by hand. The suds leak out and it washes poorly. Use only detergent made for dishwashers.'];
  const clean = {
    bo: v => list(CZ, '先洗滤网，再通喷臂，再看怎么摆。', CE, 'Clean the filter first, then clear the spray arms, then look at how it is loaded.', [
      ['等它凉了，取出下碗篮，把滤网逆时针转、提出来，用流水、洗洁精和软刷洗干净，冲净泡沫。装回去，顺时针转到箭头对齐。', 'Let it cool and take out the lower rack. Turn the filter counterclockwise, lift it out, wash it under running water with soap and a soft brush and rinse off all suds. Put it back and turn it clockwise until the arrows line up.'],
      ['看喷臂上的小孔有没有堵。堵了就取下喷臂：上面那根拧开往下取，下面那根往上提。用牙签挑掉残渣，冲干净再装回。', 'See whether the small holes in the spray arms are blocked. If so, take the arms off: unscrew the upper one and pull it down, and pull the lower one up. Loosen the debris with a toothpick, rinse the arms and put them back.'],
      ['碗盘之间留出空，别让高的东西挡住喷臂。用手转一圈喷臂，碰不到东西才对。', 'Leave space between the dishes and keep tall items away from the spray arms. Turn each arm by hand. It has to go round without touching anything.'],
      PRE, ['加满光亮剂，再选强一点的程序。锅和烤盘用短程序洗不干净。', 'Fill up the rinse aid and choose a stronger cycle. A short cycle does not clean pots and pans.'], still(v, '还是不干净', 'Still dirty')]),
    twins: v => list(CZ, '先看进水和滤网，再看怎么摆、用什么洗涤剂。', CE, 'Check the water supply and the filter first, then the loading and the detergent.', [
      ['看水槽下面的进水阀有没有全部打开。没开到底，水就不够。', 'See whether the water valve under the sink is fully open. If it is not, there is too little water.'],
      ['等它凉了，取出下碗篮，把上滤网逆时针转、提出来，再拿出平滤网，用温水和软刷洗干净。装回去，顺时针拧紧。', 'Let it cool and take out the lower rack. Turn the upper filter counterclockwise, lift it out, take out the flat one and wash both with warm water and a soft brush. Put them back and turn the upper one clockwise until it locks.'],
      ['碗盘的脏面朝下、朝里，对着喷臂，中间留出空。塑料的不要放下层，会变形。', 'Load dishes with the dirty side down and inward, toward the spray arms, with space between them. Keep plastic out of the lower rack, because it can warp.'],
      ['用洗碗块，放进主格，盖好盖子。沾得很牢的，选高温（High Temp）和时间长的程序。', 'Use a detergent pack, put it in the main compartment and close the lid. For baked-on food choose the high temperature option and a longer cycle.'], NOSOAP,
      ['有白点或白雾，是硬水留下的：加满光亮剂，再用洗碗机清洁剂或白醋空跑一次。严重的要多跑几次。', 'White spots or film come from hard water. Fill up the rinse aid and run it empty with dishwasher cleaner or white vinegar. Bad cases need more than one run.'], still(v, '还是不干净', 'Still dirty')]),
    ge: v => list(CZ, '先看水够不够热，再洗滤网、通喷臂。', CE, 'See whether the water is hot enough first, then clean the filters and clear the spray arms.', [
      ['开始前，先放水槽的热水，放到烫为止。进洗碗机的水至少要 120°F（49°C）。', 'Before you start it, run the hot water at the sink until it is hot. The water going in has to be at least 120°F (49°C).'],
      ['等它凉了，取出下碗篮，把细滤网逆时针转、提出来，用温的肥皂水和海绵洗干净。对准箭头装回去，顺时针锁紧。大约每月洗一次。', 'Let it cool and take out the lower rack. Turn the Ultra Fine filter counterclockwise, lift it out and wash it with warm soapy water and a sponge. Put it back by the arrow and turn it clockwise to lock. Do this about once a month.'],
      ['看喷臂上的小孔有没有堵。用回形针或镊子挑掉残渣，小心别弄坏小孔。', 'See whether the small holes in the spray arms are blocked. Pick the debris out with a paper clip or tweezers without damaging the holes.'],
      ['看有没有开着只洗一层的功能（Wash Zones 或 Single Rack）。开着就关掉。', 'See whether a function that washes only one rack is on (Wash Zones or Single Rack). If it is, switch it off.'],
      ['按脏的程度选程序。食物没洗掉，就换时间长的，再加上加热的选项（Wash Heat Boost 这类）。', 'Choose the cycle by how dirty the load is. If food is left, use a longer one and add a heat option such as Wash Heat Boost.'], NOSOAP, still(v, '还是不干净', 'Still dirty')]),
    sa: v => list(CZ, '先分清是白雾还是食物残渣。', CE, 'First tell white film from bits of food.', [FILM,
      ['看洗涤剂盒：洗完还有洗涤剂，就是盖子没弹开，或被碗盘挡住了。把前面的东西挪开，再洗一次。', 'Look at the detergent cup. If detergent is left in it after the cycle, its lid did not open or a dish blocked it. Move what stands in front and wash again.'], PRE,
      ['摆好以后，用手转一圈喷嘴。碰到锅把手这类东西，就挪开。', 'After loading, turn the spray nozzles by hand. If they hit something such as a pot handle, move it.'],
      ['关机，取出下碗篮，把滤网逆时针转、提出来，用流水和旧牙刷洗干净，再装回去、顺时针锁紧。喷嘴的孔堵了，也冲通。', 'Switch it off, take out the lower rack, turn the filter counterclockwise, lift it out and wash it under running water with an old toothbrush. Put it back and turn it clockwise until it locks. Rinse out any blocked nozzle holes too.'],
      ['热水器调到出水 120 到 149°F（49 到 65°C），再用光亮剂。', 'Set the water heater so that the water arrives at 120 to 149°F (49 to 65°C), and use rinse aid.'], still(v, '还是不干净', 'Still dirty')]),
    lg: v => list(CZ, '先看怎么摆，再洗滤网和喷臂。', CE, 'Look at the loading first, then clean the filter and the spray arms.', [
      ['刮掉大块的剩菜。烧焦的锅、粘住的鸡蛋，先泡 1 小时再放进去。', 'Scrape off large bits of food. Soak burnt pots or baked-on egg for 1 hour before you load them.'],
      ['盘子竖着放，碗和杯子倒扣，别叠在一起。下层有高的东西，会挡住上面的喷臂。', 'Stand plates upright, turn bowls and cups upside down and do not stack them. A tall item in the lower rack blocks the spray arm above it.'],
      ['程序走完，等它凉了，取出下碗篮，把滤网逆时针转、提出来，用流水和软刷洗干净，再装回去，顺时针转到咔哒一声。', 'When the cycle has ended and it has cooled, take out the lower rack, turn the filter counterclockwise, lift it out and wash it under running water with a soft brush. Put it back and turn it clockwise until it clicks.'],
      ['看喷臂上的小孔有没有堵，用针挑通。', 'See whether the small holes in the spray arms are blocked and clear them with a pin.'],
      ['用洗碗机专用的洗碗粉或洗碗块。LG 说液体的洗得差一些。', 'Use dishwasher powder or tablets. LG says that liquid detergent cleans less well.'],
      ['开始前先放水槽的热水，放到烫为止。水温最好有 120°F（49°C）。', 'Before you start it, run the hot water at the sink until it is hot. About 120°F (49°C) is best.'], still(v, '还是不干净', 'Still dirty')]),
    any: v => list(CZ, '先洗滤网、通喷臂，再看怎么摆。', CE, 'Clean the filter and clear the spray arms first, then look at the loading.', [
      ['等它凉了，取出下碗篮，看底部的滤网。能拆的，照说明书取出来，用流水和软刷洗干净，再装紧。', 'Let it cool, take out the lower rack and look at the filter at the bottom. If it comes out, take it out as the manual shows, wash it under running water with a soft brush and fit it firmly again.'],
      ['看喷臂上的小孔有没有堵。用牙签挑掉残渣。', 'See whether the small holes in the spray arms are blocked. Loosen the debris with a toothpick.'],
      ['碗盘之间留出空。用手转一圈喷臂，碰不到东西才对。', 'Leave space between the dishes. Turn each spray arm by hand. It has to go round without touching anything.'],
      ['开始前先放水槽的热水，放到烫为止。', 'Before you start it, run the hot water at the sink until it is hot.'], NOSOAP, still(v, '还是不干净', 'Still dirty')])
  };

  const DZ = '洗完碗还是湿的', DE = 'Dishes are still wet after the cycle', RINSE = ['看光亮剂用完了没有，加满。还是湿，就把用量调高一档。', 'See whether the rinse aid has run out and fill it up. If dishes stay wet, set the amount one step higher.'];
  const dry = {
    bo: v => list(DZ, 'Bosch 靠水汽凝结来烘干，光亮剂和等的时间最要紧。', DE, 'A Bosch dries by letting steam condense, so rinse aid and a little patience matter most.', [RINSE,
      ['选带烘干的程序。有 Extra Dry 或 Sanitize，就打开。', 'Choose a cycle with a drying phase. If yours has Extra Dry or Sanitize, turn it on.'],
      ['碗盘斜着放，别碰在一起，让水流走。', 'Load dishes at an angle and keep them from touching, so that water runs off.'],
      ['程序走完，等 30 分钟再拿。先拿下层，上面的水就不会滴到干的碗上。', 'Wait 30 minutes after the cycle before you unload. Empty the lower rack first, so nothing drips onto dry dishes.'],
      ['内壁上有水珠，是正常的，不用修。', 'Drops on the walls inside are normal and need no repair.'], still(v, '碗还是湿的', 'Dishes still wet')]),
    twins: v => list(DZ, '先看有没有开加热烘干，再看光亮剂。', DE, 'See whether heated drying is on first, then look at the rinse aid.', [
      ['打开加热烘干（Heated Dry 或 Extended Heat Dry）。Eco 和 Quick 程序烘得少，会湿一些。', 'Turn on heated drying (Heated Dry or Extended Heat Dry). Eco and Quick cycles dry less and leave more water.'], RINSE,
      ['碗和杯子斜着放，不要套在一起。塑料的放上层，它不容易干。', 'Load bowls and cups at an angle and do not nest them. Put plastic in the top rack. It dries poorly.'],
      ['开始前，先放水槽的热水 30 到 60 秒。水温最好有 120°F（49°C）。', 'Before you start it, run the hot water at the sink for 30 to 60 seconds. About 120°F (49°C) is best.'],
      ['开着加热烘干洗一次，刚结束就开门，小心蒸汽。里面应该是暖的。是凉的，就关掉断路器 1 分钟，再试一次。', 'Run a cycle with heated drying and open the door right after it ends. Watch out for steam. It should feel warm inside. If it is cold, switch the breaker off for 1 minute and try again.'], still(v, '还是不热、不干，或有错误代码', 'Still not warm or dry, or an error code shows')]),
    ge: v => list(DZ, '先看水温和光亮剂，再开加热烘干。', DE, 'Check the water temperature and the rinse aid first, then turn on heated drying.', [
      ['开始前，先放水槽的热水，放到烫为止。进水要有 120 到 140°F（49 到 60°C）。', 'Before you start it, run the hot water at the sink until it is hot. The water going in should be 120 to 140°F (49 to 60°C).'], RINSE,
      ['打开 Heated Dry 或 Power Dry。没有开的，程序一结束就把门打开几英寸，让水汽出去。', 'Turn on Heated Dry or Power Dry. Without it, open the door a few inches as soon as the cycle ends to let the steam out.'],
      ['先拿下层，上面的水就不会滴到干的碗上。', 'Empty the lower rack first, so nothing drips onto dry dishes.'],
      ['碗盘别碰在一起，也别塞太满。杯底的积水，拿的时候抖掉。', 'Keep dishes from touching and do not overload it. Shake off water that sits in the bottoms of cups.'], still(v, '碗还是湿的', 'Dishes still wet')]),
    sa: v => list(DZ, 'Samsung 多数款式靠水汽凝结来烘干，不是坏了。', DE, 'Most Samsung models dry by letting steam condense, so this need not be a fault.', [
      ['加满光亮剂。Samsung 说，没有它碗就干不了。', 'Fill up the rinse aid. Samsung says that dishes will not dry without it.'],
      ['程序结束后 1 小时内，把门打开约 1 英寸，让水汽出去。有 AutoRelease 的，会自己弹开。', 'Open the door about 1 inch within 1 hour after the cycle to let the steam out. Models with AutoRelease do it by themselves.'],
      ['看有没有 Heated Dry。内胆是塑料的款式才有，打开它。', 'See whether yours has Heated Dry. Models with a plastic tub do. Turn it on.'],
      ['碗盘斜着放，让水流走。塑料的凉得快，会比较湿。', 'Load dishes at an angle so that water runs off. Plastic cools quickly and stays wetter.'],
      ['热水器调到出水 120 到 149°F（49 到 65°C）。', 'Set the water heater so that the water arrives at 120 to 149°F (49 to 65°C).'],
      ['看屏幕有没有错误代码，或程序中途停了。有代码，才需要找人修。', 'See whether the display shows an error code or the cycle stopped halfway. Only a code means that it needs a technician.'], still(v, '有代码，或一直不干', 'A code shows, or it never dries')]),
    lg: v => list(DZ, 'LG 多靠水汽凝结来烘干，碗有点潮是正常的。', DE, 'Many LG models dry by letting steam condense, so slightly damp dishes are normal.', [
      ['加满光亮剂。不用它，就容易干不透。', 'Fill up the rinse aid. Without it, dishes dry poorly.'],
      ['屏幕上有 Cd，是在吹风散水汽，大约要 1 小时。这时已经可以拿碗。', 'If the display shows Cd, a fan is clearing the steam for about 1 hour. You can take the dishes out by then.'],
      ['拿碗以前，先把门开一条缝，等几分钟。', 'Leave the door ajar for a few minutes before you unload.'],
      ['不要在里面放过夜。凉下来以后，水汽又会凝在碗上。', 'Do not leave dishes in overnight. As they cool, steam settles on them again.'], still(v, '还是很湿，或屏幕上有代码', 'Still very wet, or a code shows')]),
    any: v => list(DZ, '先看光亮剂和烘干选项。', DE, 'Look at the rinse aid and the drying option first.', [RINSE,
      ['选带烘干的程序，打开加热烘干的选项。快洗和节能程序会湿一些。', 'Choose a cycle with drying and turn on the heated drying option. Quick and eco cycles leave more water.'],
      ['碗盘斜着放，别碰在一起。塑料的不容易干。', 'Load dishes at an angle and keep them from touching. Plastic dries poorly.'],
      ['程序走完，把门开一条缝，等一会儿再拿。先拿下层。', 'When the cycle has ended, leave the door ajar and wait a little. Empty the lower rack first.'], still(v, '碗还是湿的', 'Dishes still wet')])
  };

  const LZ = '洗碗机漏水', LE = 'The dishwasher leaks', OFF = ['先停下来：关掉它的断路器，再关水槽下面的进水阀，把地上的水擦干。找到原因以前，不要再开。', 'Stop it first: switch off its circuit breaker, close the water valve under the sink and dry the floor. Do not run it until the cause is found.'];
  const SEAL = ['从门边漏：用湿布擦干净门封和它压着的那一圈。看有没有裂、压扁、掉出槽。掉出来的，按回去。', 'From the door: wipe the door seal and the edge it presses on with a damp cloth. See whether it is torn, flattened or out of its groove. Push it back in if it came out.'];
  const SUDS = ['开门看有没有很多泡沫。有，就是放错了洗涤剂或放多了。等泡沫自己消掉，以后只用洗碗机专用的。', 'Open the door and look for a lot of suds. They come from the wrong detergent or too much of it. Let them settle, and from now on use only detergent made for dishwashers.'];
  const leak = {
    bo: v => list(LZ, 'Bosch 的网站没有专门讲漏水的页面，这里只列说明书和代码表里写到的。', LE, 'Bosch has no page about leaks. These are the points from its manuals and its list of codes.', [OFF,
      ['看屏幕。E15、E:30-00、E:31-00 或 E:34-00，说的是底盘里有水，或一直在进水。水阀先别开，联系客服。', 'Look at the display. E15, E:30-00, E:31-00 or E:34-00 mean water in the base, or water that keeps running in. Leave the valve closed and contact support.'],
      ['看进水管有没有折弯、破损，接口有没有湿。', 'See whether the water supply hose is kinked or damaged and whether its ends are wet.'],
      ['看门有没有关严。碗盘或上碗篮顶着门，就重新摆。', 'See whether the door closes fully. If a dish or the upper rack pushes against it, load it again.'], still(v, '还在漏，或找不到从哪里漏', 'Still leaking, or you cannot find where')], { elec: 1 }),
    twins: v => list(LZ, '先断电关水，再看是从哪里漏的。', LE, 'Cut the power and the water first, then see where it comes from.', [OFF,
      ['看水在哪里。门前：看门封、泡沫和喷臂。正下方：可能是里面的密封坏了。后面：看进水管和排水管的接口。', 'See where the water is. In front of the door: look at the seal, suds and the spray arms. Under the middle: a seal inside may have failed. At the back: look at the ends of the supply and drain hoses.'], SEAL, SUDS,
      ['看机器放平了没有，左右、前后都要平，门才关得严。', 'See whether it stands level from side to side and from front to back, so that the door closes squarely.'],
      ['看内胆底部的浮子能不能上下活动。卡住了就提起来，洗干净它和下面的坑。', 'See whether the float at the bottom of the tub moves up and down. If it sticks, lift it out and clean it and the well below it.'],
      ['看进水管和排水管的接口有没有湿。松了就拧紧，裂了要换。', 'See whether the ends of the supply and drain hoses are wet. Tighten them if they are loose. A cracked hose has to be replaced.'], still(v, '水从正下方来、内胆裂了，或还在漏', 'Water from under the middle, a cracked tub, or still leaking')], { elec: 1 }),
    ge: v => list(LZ, '先看是不是泡沫太多，再看是不是下水堵了。', LE, 'See whether there are too many suds first, then whether the drain is clogged.', [OFF, SUDS,
      ['看光亮剂有没有洒出来。洒出来的也会起泡，用湿布擦掉。', 'See whether rinse aid was spilled. It makes suds too, so wipe it up with a damp cloth.'],
      ['水从水槽边的小圆帽（air gap）冒出来，不是机器漏，是下水堵了。拔下帽子，清掉残渣。', 'If water comes out of the small cap beside the faucet (the air gap), the machine is not leaking. The drain is clogged. Pull the cap off and clear out the debris.'],
      ['看屏幕。写着 LEAK DETECTED，或有防漏功能的机器显示 999，就不要再开，联系客服。', 'Look at the display. If it says LEAK DETECTED, or 999 on a model with leak protection, do not run it and contact service.'], still(v, '水从机器底下来', 'Water comes from under the machine')], { elec: 1 }),
    sa: v => list(LZ, '先擦干再洗一次，看是真漏，还是洒出来的。', LE, 'Dry the floor and run it once to see whether it really leaks or was only a spill.', [
      ['把水全部擦干，再洗一次。没有再出现，就是洒出来的。', 'Wipe up all the water and run a cycle. If it does not come back, it was a spill.'],
      ['又漏了：关掉它的断路器，再关进水阀。', 'If it leaks again, switch off its circuit breaker and close the water valve.'],
      ['看进水管，从头摸到尾，两头的接口也摸一遍。松了就拧紧，坏了就换。Samsung 建议用不锈钢编织管。', 'Feel along the whole water supply hose and at both ends. Tighten a loose end and replace a damaged hose. Samsung recommends a stainless steel one.'],
      ['看排水管接到水槽的那一头，松了就拧紧。中间漏，要找人修。', 'Look at the end of the drain hose at the sink and tighten it if it is loose. A leak anywhere else along it needs a technician.'], SEAL, SUDS,
      ['看机器放平了没有。前面比后面低，水就从门口流出来。', 'See whether it stands level. If the front is lower than the back, water runs out at the door.'],
      ['屏幕上有 LC 或 LE：底下的感应器湿了，它会自己排水，关不掉。断电晾干。又出现，就找人修。', 'If the display shows LC or LE, the sensor underneath got wet. It keeps draining and cannot be switched off. Cut its power and let it dry. If the code comes back, it needs a technician.'], still(v, '还在漏', 'Still leaking')], { elec: 1 }),
    lg: v => list(LZ, '先断电关水，再看是门边漏，还是底下漏。', LE, 'Cut the power and the water first, then see whether it leaks at the door or underneath.', [OFF,
      ['从门边漏，先看平不平：取出下碗篮，倒进大约 1 加仑（3.8 升）水。水往一边聚，就是没放平。', 'If it leaks at the door, see whether it is level. Take out the lower rack and pour in about 1 gallon (3.8 liters) of water. If it gathers on one side, the machine is not level.'], SEAL,
      ['看喷臂上的孔有没有堵。堵了，水会往门口喷。取下来，用温肥皂水和软刷洗干净，再装回。', 'See whether the holes in the spray arms are blocked. If they are, water can spray at the door. Take the arms off, wash them with warm soapy water and a soft brush and put them back.'],
      ['看洗涤剂放了多少。盒子上有 15 和 25 两条线，不要超过。洗碗块只放一块。', 'Check the amount of detergent. The cup has two lines, 15 and 25. Do not go over them. Use only one tablet.'],
      ['底下漏：用干纸巾按一圈进水管的弯头。纸湿了，就是那里漏。', 'If it leaks underneath, press a dry paper towel around the elbow of the water supply line. If the paper gets wet, it leaks there.'],
      ['屏幕上有 AE、EI 或 FE，说的就是漏水或水太多。地上没有水也不要再开，联系客服。', 'AE, EI or FE on the display mean a leak or too much water. Even with a dry floor, do not run it and contact support.'], still(v, '还在漏，或门封破了', 'Still leaking, or the seal is torn')], { elec: 1 }),
    any: v => list(LZ, '先断电关水，再看是从哪里漏的。', LE, 'Cut the power and the water first, then see where it comes from.', [OFF, SEAL, SUDS,
      ['看机器放平了没有。前面比后面低，水就从门口流出来。', 'See whether it stands level. If the front is lower than the back, water runs out at the door.'],
      ['看进水管和排水管的接口有没有湿。松了就拧紧，裂了要换。', 'See whether the ends of the supply and drain hoses are wet. Tighten them if they are loose. A cracked hose has to be replaced.'], still(v, '水从机器底下来，或还在漏', 'Water comes from under the machine, or it still leaks')], { elec: 1 })
  };

  const SZ = '洗碗机不启动', SE = 'The dishwasher will not start', POWER = ['屏幕不亮：看它的断路器有没有跳、台面旁边有没有开关控制它、水槽下面的插头有没有插紧。', 'If the display stays dark, see whether its circuit breaker has tripped, whether a wall switch near the counter controls it, and whether the plug under the sink is pushed in.'];
  const TRIPS = ['断路器合上又跳，就不要再合，请电工来查。', 'If the breaker trips again, leave it off and have an electrician look at it.'];
  const start = {
    bo: v => list(SZ, '先看门有没有关严，再看电和童锁。', SE, 'See whether the door is fully closed first, then check the power and the child lock.', [
      ['用力把门推到咔哒一声。推不上，就看有没有碗盘、上碗篮或后面的管子顶着它。', 'Push the door firmly until it clicks. If it will not close, see whether a dish, the upper rack or a hose behind the machine is in the way.'], POWER, TRIPS,
      ['屏幕亮，按键没反应：可能开了童锁。按住童锁键，照说明书解开。', 'If the display is lit but no button works, the child lock may be on. Hold its button as the manual shows.'],
      ['屏幕上有 H 加数字，例如 H01，是设了延时，不是坏了。按 + 或 -，调到 h:00。', 'H with a number, such as H01, is a delayed start and not a fault. Press + or - until it shows h:00.'],
      ['关掉它的断路器，等至少 2 分钟，再合上试一次。', 'Switch off its circuit breaker, wait at least 2 minutes, switch it on and try again.'], still(v, '还是不启动', 'Still will not start')]),
    twins: (v, k) => list(SZ, '先看电和门，再看按键锁和延时。', SE, 'Check the power and the door first, then the control lock and the delay.', [POWER, TRIPS,
      ['看门有没有关严。下碗篮装反了，也会顶住门。' + (k === 'wh' ? '按了 Start，要在 4 秒内把门推紧。' : ''), 'See whether the door is fully closed. A lower rack put in backward can block it too.' + (k === 'wh' ? ' After you press Start, push the door shut within 4 seconds.' : '')],
      ['一按键，锁的灯就闪 3 下，是按键锁住了。' + (k === 'wh' ? '按住 Control Lock 键 3 秒解开。' : '怎么解开，照你的说明书。'), 'If the lock light flashes 3 times when you press a button, the buttons are locked. ' + (k === 'wh' ? 'Hold Control Lock for 3 seconds to unlock them.' : 'Your manual shows how to unlock them.')],
      ['看有没有设延时（Delay）。按 Cancel/Drain 取消。', 'See whether a delay is set. Press Cancel/Drain to cancel it.'],
      ['看水槽下面的进水阀开了没有。没有水，程序也不会开始。', 'See whether the water valve under the sink is open. Without water the cycle does not start.'],
      ['按 Cancel，再关掉断路器大约 1 分钟，合上再试。', 'Press Cancel, switch the breaker off for about 1 minute, switch it on and try again.'], still(v, '还是不启动', 'Still will not start')]),
    ge: v => list(SZ, '先分清：屏幕是黑的，还是亮着但不走。', SE, 'First tell a dark display from one that is lit but does nothing.', [POWER,
      ['插座上有 Reset 键的（GFCI），按一下。' + TRIPS[0], 'If the outlet has a Reset button (GFCI), press it. ' + TRIPS[1]],
      ['看门有没有关严。碗篮没推到底、锅把手伸出来，都会顶住门。', 'See whether the door is fully closed. A rack that is not pushed in or a pan handle can block it.'],
      ['屏幕亮，按键没反应：可能锁住了，照说明书解开 Lock。', 'If the display is lit but no button works, the controls may be locked. Your manual shows how to unlock them.'],
      ['屏幕上有数字加 H，例如 2H，是延时 2 小时，不是坏了。取消延时就行。', 'A number with H, such as 2H, is a delay of 2 hours and not a fault. Cancel the delay.'],
      ['型号是 GDF、GDT、PDT、CDT、DDT、ADT 或 ZDT 开头，嗡嗡响却不走：往底部倒 1 品脱（约半升）热的自来水，按 Start，让它走 5 分钟。', 'If the model number begins with GDF, GDT, PDT, CDT, DDT, ADT or ZDT and it hums but does not run, pour 1 pint (about half a liter) of hot tap water into the bottom, press Start and let it run for 5 minutes.'], still(v, '还是不启动', 'Still will not start')]),
    sa: v => list(SZ, '先按电源键看亮不亮，再看童锁和延时。', SE, 'Press Power first to see whether it lights up, then check the child lock and the delay.', [
      ['把手擦干，先按 Power，再选程序。手是湿的，触摸键没反应。', 'Dry your hands, press Power first, then choose a cycle. Touch buttons do not respond to wet hands.'], POWER, TRIPS,
      ['锁的图标亮着，是童锁。按住有锁图标的键 3 秒，多是 Heated Dry、Sanitize 或 Child Lock。', 'If a padlock is lit, the child lock is on. Hold the button with the padlock for 3 seconds. On many models it is Heated Dry, Sanitize or Child Lock.'],
      ['看门有没有关严，有没有设 Delay Start。', 'See whether the door is fully closed and whether Delay Start is set.'],
      ['Start 只按一下。按住超过 3 秒，它会取消程序。', 'Tap Start only once. Holding it for more than 3 seconds cancels the cycle.'],
      ['刚开始的 35 秒只有排水声，没有进水，是正常的。', 'For the first 35 seconds you only hear it drain and no water comes in. That is normal.'],
      ['关掉它的断路器 30 秒，合上再试。', 'Switch off its circuit breaker for 30 seconds, switch it on and try again.'], still(v, '还是不启动', 'Still will not start')]),
    lg: v => list(SZ, '先看是不是开了童锁（CL）。', SE, 'See whether the child lock (CL) is on first.', [
      ['屏幕上有 CL 或锁的图标：开机，按住 Child Lock 键 3 秒，等它消失再选程序。', 'If the display shows CL or a padlock, switch it on and hold Child Lock for 3 seconds. When it disappears, choose a cycle.'],
      ['用软布擦干面板。上面有水或油，按键会没反应。', 'Wipe the panel dry with a soft cloth. Water or grease on it can stop the buttons from responding.'],
      ['屏幕上有 IE，是水没进来：打开水槽下面的进水阀，把进水管理直。', 'If the display shows IE, no water is coming in. Open the water valve under the sink and straighten the supply hose.'],
      ['屏幕不亮：LG 的页面没有写，照通用的做法，看断路器有没有跳、插头有没有插紧、门有没有关严。', 'If the display stays dark: LG\'s pages do not cover this. As with other makers, see whether the breaker has tripped, the plug is in and the door is fully closed.'], TRIPS, still(v, '还是不启动', 'Still will not start')]),
    any: v => list(SZ, '先看电和门，再看按键锁和延时。', SE, 'Check the power and the door first, then the control lock and the delay.', [POWER, TRIPS,
      ['看门有没有关严，有没有碗盘或碗篮顶着它。', 'See whether the door is fully closed and whether a dish or a rack is in the way.'],
      ['屏幕亮，按键没反应：可能开了童锁或按键锁，照说明书解开。', 'If the display is lit but no button works, a child or control lock may be on. Your manual shows how to unlock it.'],
      ['看有没有设延时，有就取消。', 'See whether a delay is set and cancel it.'],
      ['看水槽下面的进水阀开了没有。', 'See whether the water valve under the sink is open.'],
      ['关掉它的断路器几分钟，合上再试。', 'Switch off its circuit breaker for a few minutes, switch it on and try again.'], still(v, '还是不启动', 'Still will not start')])
  };

  const KZ = '屏幕上有错误代码', KE = 'There is an error code', NEXT = v => [`别的代码，或又出现：联系 ${v.shop[0]}，把型号和代码告诉他们。`, `Any other code, or it comes back: contact ${v.shop[1]} with the model number and the code.`];
  const BOFF = ['先按 On/Off 关机，再关掉断路器至少 2 分钟，合上再开。有些代码这样就没了。', 'Press On/Off, switch the circuit breaker off for at least 2 minutes, then switch both on again. Some codes go away with that.'];
  const codes = {
    bo: (v, k) => k === 'bo1' ? list('灯一起亮或一起闪', '100 系列没有屏幕，用灯来说哪里不对。', 'The lights are on or flashing together', 'The 100 Series has no display. Its lights say what is wrong.', [
      ['竖着的 4 个灯一起亮：水排不出去。看排水管有没有折弯，厨余处理机的塞子拿掉了没有。', 'All 4 lights in the column are on: the water cannot drain. See whether the drain hose is kinked and whether the plug of the garbage disposal was removed.'],
      ['也可能是排水泵盖松了，或泵里卡了东西。照“洗完底部有水”一步一步查。', 'The cover of the drain pump may also be loose, or something is stuck in the pump. Follow the check for water left at the bottom.'],
      ['4 个灯一起闪：按 On/Off 关机，关掉断路器至少 2 分钟，合上再开。', 'All 4 lights are flashing: press On/Off, switch the circuit breaker off for at least 2 minutes, then switch both on again.'], NEXT(v)])
      : list(KZ, '先记下代码，再在下面找。同一个毛病，新老款式写法不同。', KE, 'Write the code down, then find it below. Old and new models write the same fault differently.', [
        ['E24 或 E:61-03：水排不出去。看排水管有没有折弯，厨余处理机的塞子拿掉了没有，再看排水泵盖卡紧了没有。', 'E24 or E:61-03: the water cannot drain. See whether the drain hose is kinked, whether the plug of the garbage disposal was removed and whether the pump cover is clicked in.'],
        ['E25 或 E:61-02：排水泵被卡住，或泵盖松了。照“洗完底部有水”一步一步查。', 'E25 or E:61-02: the drain pump is blocked or its cover is loose. Follow the check for water left at the bottom.'],
        ['E22 或 E:92-40：滤网堵了。取出滤网，用流水和软刷洗干净，再装回去。', 'E22 or E:92-40: the filter is blocked. Take it out, wash it under running water with a soft brush and put it back.'],
        ['E18 或 E:32-00：进水不够。打开水槽下面的进水阀，把进水管理直，再重新开始。', 'E18 or E:32-00: too little water comes in. Open the water valve under the sink, straighten the supply hose and start again.'],
        ['E15、E:30-00 或 E:31-00：底盘里有水。关掉进水阀，联系客服。', 'E15, E:30-00 or E:31-00: there is water in the base. Close the water valve and contact support.'],
        ['E12 或 E:20-60：加热的地方结了水垢。用洗碗机专用的除垢剂，照它的说明空跑一次。', 'E12 or E:20-60: limescale at the heater. Run it empty with a descaler made for dishwashers, as its label says.'],
        ['E27 或 E:90-01：家里的电压太低。请电工来查。', 'E27 or E:90-01: the voltage in the house is too low. Have an electrician check it.'], BOFF, NEXT(v)]),
    twins: v => list(KZ, '代码是 F 加一个数、E 加一个数。', KE, 'A code is F with a number and E with a number.', [
      ['没有屏幕，就数灯闪几下：先闪的是 F 后面的数，停 1 到 2 秒，再闪的是 E 后面的数。', 'Without a display, count the flashes. The first group is the number after F. After a pause of 1 to 2 seconds, the second group is the number after E.'],
      ['F9E1：水排不出去。洗滤网，看排水管有没有折弯、堵住，厨余处理机的塞子拿掉了没有。', 'F9E1: the water cannot drain. Clean the filter, see whether the drain hose is kinked or clogged and whether the plug of the garbage disposal was removed.'],
      ['H20：没有水进来。打开进水阀，把进水管理直。', 'H20: no water comes in. Open the water valve and straighten the supply hose.'],
      ['F8E4：底盘里有水，可能在漏。关掉断路器和进水阀，看进水管的接口有没有湿。', 'F8E4: there is water in the tray underneath, so it may be leaking. Switch off the breaker, close the water valve and see whether the ends of the supply hose are wet.'],
      ['F7E2 或 F6E1：电机或控制面板出错。关掉断路器 30 秒，再合上。', 'F7E2 or F6E1: a fault in the motor or the control panel. Switch the breaker off for 30 seconds, then on again.'], NEXT(v)]),
    ge: v => list(KZ, '不是每款都有每个代码。先看是不是延时或停过电。', KE, 'Not every model has every code. First rule out a delay or a power cut.', [
      ['数字加 H，例如 1H：是延时，不是坏了。PF：停过电，重新选程序，按 Start。', 'A number with H, such as 1H: a delay, not a fault. PF: the power went out. Choose the cycle again and press Start.'],
      ['FTD、F56、C1 或 C3：水排不出去。看排水管、水槽边的小圆帽（air gap）和厨余处理机，照“洗完底部有水”查。', 'FTD, F56, C1 or C3: the water cannot drain. Look at the drain hose, the air gap beside the faucet and the disposal, and follow the check for water left at the bottom.'],
      ['H2O：水太少。看进水管有没有折弯。', 'H2O: too little water. See whether the supply hose is kinked.'],
      ['C6：水不够热。开始前先放水槽的热水，水温至少要 120°F（49°C）。', 'C6: the water is not hot enough. Run the hot water at the sink first. It has to be at least 120°F (49°C).'],
      ['C8 或 Cup Open：洗涤剂盒打不开或没关好。把挡住它的碗盘挪开，关好盖子。', 'C8 or Cup Open: the detergent cup cannot open or was not closed. Move the dish that blocks it and close the lid.'],
      ['LEAK DETECTED，或有防漏功能的机器显示 999：可能在漏。不要再开，联系客服。', 'LEAK DETECTED, or 999 on a model with leak protection: it may be leaking. Do not run it and contact service.'],
      ['C7、PrS 或别的：关掉断路器 30 秒，再合上试一次。', 'C7, PrS or any other: switch the breaker off for 30 seconds, then on, and try again.'], NEXT(v)]),
    sa: v => list(KZ, 'Samsung 说：先查原因，不要先重启。', KE, 'Samsung says to look for the cause first and not to reset it right away.', [
      ['5C、SC、5E 或 SE：水排不出去。照“洗完底部有水”查。', '5C, SC, 5E or SE: the water cannot drain. Follow the check for water left at the bottom.'],
      ['OC 或 oE：里面的水太多。照“洗完底部有水”查。', 'OC or oE: there is too much water inside. Follow the check for water left at the bottom.'],
      ['4C 或 4E：进水不对。打开进水阀，把进水管理直。3E：进水太烫，超过 176°F（80°C）。', '4C or 4E: something is wrong with the water supply. Open the water valve and straighten the hose. 3E: the water coming in is hotter than 176°F (80°C).'],
      ['LC 或 LE：底下的感应器碰到水了。关掉断路器和进水阀，找哪里漏。', 'LC or LE: the sensor underneath got wet. Switch off the breaker, close the water valve and look for the leak.'],
      ['1E 或 IE：Waterwall 款式是滤网堵了，洗干净。别的款式是加热出错：关掉断路器 30 秒，放好洗涤剂，空跑一次 Normal。', '1E or IE: on Waterwall models the filter is blocked, so clean it. On others the heater has a fault: switch the breaker off for 30 seconds, add detergent and run Normal empty.'],
      ['bE 或 6E：有个键卡住了。关机，把每个键都按一遍。', 'bE or 6E: a button is stuck. Switch it off and press every button once.'],
      ['AP：在等手机连接，不是坏了。关机再开。', 'AP: it is waiting for a phone to connect and is not broken. Switch it off and on.'],
      ['3C、9E、HE、HC、tE 或 PC：关机再开，空跑一次。又出现，就要修。', '3C, 9E, HE, HC, tE or PC: switch it off and on and run it empty once. If the code comes back, it needs a repair.'], NEXT(v)]),
    lg: v => list(KZ, '先分清哪些能自己处理，哪些要修。', KE, 'First tell the codes you can deal with from the ones that need a repair.', [
      ['Cd：正在吹风散潮气，不是故障。洗完后大约吹 1 小时，这时已经可以拿碗。碗真的还是湿的，再去查烘干。', 'Cd: a fan is clearing the damp air. This is not a fault. It runs for about 1 hour after the cycle, and you can take the dishes out by then. Only if they really are still wet, go on to drying.'],
      ['CL：童锁开着，不是坏了。开机，按住 Child Lock 键 3 秒。有的款式是同时按住 Half Load 和 Energy Saver。', 'CL: the child lock is on. It is not a fault. Switch it on and hold Child Lock for 3 seconds. On some models you hold Half Load and Energy Saver together.'],
      ['OE：水排不出去。洗滤网，把排水管理直，照“洗完底部有水”查。', 'OE: the water cannot drain. Clean the filter, straighten the drain hose and follow the check for water left at the bottom.'],
      ['IE：没有水进来。看家里有没有停水，打开进水阀，把进水管理直。', 'IE: no water comes in. See whether the water in the house is off, open the water valve and straighten the supply hose.'],
      ['AE、EI 或 FE：漏水，或水太多。关掉断路器，照“洗碗机漏水”查。地上没有水也要找人修。', 'AE, EI or FE: a leak or too much water. Switch off the breaker and follow the steps for a leaking dishwasher. Even with a dry floor it needs a technician.'],
      ['bE：泡沫太多。不要用手洗的洗洁精。没有泡沫也显示，就要修。', 'bE: too many suds. Do not use dish soap. If it shows without any suds, it needs a repair.'],
      ['nE：碗盘可能碰到喷臂了。重新摆，再开始。', 'nE: a dish may be touching the spray arm. Load it again and start over.'],
      ['F37：自动开门出错。拿开挡住门的东西。又出现，就要修。', 'F37: the door could not open by itself. Move whatever blocks it. If the code comes back, it needs a repair.'],
      ['tE、HE、LE、PE、F31 或 F35：里面的零件出错，要找人修。', 'tE, HE, LE, PE, F31 or F35: a part inside has failed and needs a technician.'], NEXT(v)]),
    any: () => list(KZ, '每个牌子的代码都不一样。', KE, 'Every maker uses its own codes.', [
      ['在上面选你的品牌和型号，再查这个代码。', 'Choose your brand and model above, then look the code up.'],
      ['没有你的型号，就看说明书里的代码表。', 'If yours is not there, look at the list of codes in its manual.'],
      ['关掉它的断路器几分钟，合上再试。', 'Switch off its circuit breaker for a few minutes, switch it on and try again.'],
      ['又出现：记下代码和型号，联系厂家客服。', 'It comes back: write down the code and the model number and contact the maker.']])
  };

  const KIN = { bo3: 'bo', bo1: 'bo', bo5: 'bo', bo8: 'bo', wh: 'twins', ka: 'twins', ge: 'ge', sa: 'sa', lg: 'lg', any: 'any' }, each = set => Object.fromEntries(Object.keys(KIN).map(k => [k, set[KIN[k]](V[k], k)]));
  const JOBS = { dwclean: each(clean), dwdry: each(dry), dwleak: each(leak), dwstart: each(start), dwcode: each(codes), dwother: { bo3: OTHER, any: OTHER }, dwnormal: { bo3: LITTLE, bo1: LITTLE, bo5: LITTLE, bo8: LITTLE, any: LITTLE, ge: LITTLEGE, lg: LITTLELG } };
  // The pages behind each list, nearest to the model first. A list for any dishwasher names the makers that say the same.
  const own = { bo3: 'dwman', bo1: 'dw1man', bo5: 'dw5man', bo8: 'dw8man' }, bo = (...more) => k => [own[k], ...more], FROM = {
    dwclean: { bo: bo('dwbclean'), wh: ['dwwclean', 'dwwhirl'], ka: ['dwkclean', 'dwkdrain'], ge: ['dwgclean', 'dwgfilter'], sa: ['dwsclean', 'dwscare', 'dwsload'], lg: ['dwlclean', 'dwlcare', 'dwldrain'], any: ['dwgclean', 'dwbclean', 'dwlclean'] },
    dwdry: { bo: bo('dwbdry'), wh: ['dwwdry'], ka: ['dwkdry'], ge: ['dwgdry'], sa: ['dwsdry'], lg: ['dwldry', 'dwlwater'], any: ['dwwdry', 'dwgdry', 'dwbdry'] },
    dwleak: { bo: bo('dwcodes', 'dwbtrouble'), wh: ['dwwleak'], ka: ['dwkleak'], ge: ['dwgleak', 'dwgcodes'], sa: ['dwsleak'], lg: ['dwlleak', 'dwlcodes'], any: ['dwwleak', 'dwsleak', 'dwlleak'] },
    dwstart: { bo: bo('dwbtrouble', 'dwcodes'), wh: ['dwwstart', 'dwwguide'], ka: ['dwkstart'], ge: ['dwgpower', 'dwgrun'], sa: ['dwsstart', 'dwspower'], lg: ['dwllock', 'dwlcodes', 'dwgpower'], any: ['dwgpower', 'dwwstart', 'dwspower'] },
    dwcode: { bo: k => k === 'bo1' ? ['dw1man'] : [own[k], 'dwcodes'], wh: ['dwwcodes'], ka: ['dwkcodes'], ge: ['dwgcodes'], sa: ['dwscodes'], lg: ['dwlcodes', 'dwllock', 'dwldry'], any: ['dwgcodes', 'dwscodes', 'dwlcodes'] },
    dwother: { bo: () => ['dwge', 'dwwhirl'], any: ['dwge', 'dwwhirl'] }, dwnormal: { bo: k => ['dwuk', 'dwman', ...(k === 'bo3' ? ['dwge'] : [])], any: ['dwuk', 'dwman', 'dwge'], ge: ['dwge'], lg: ['dwlwater'] }
  };
  const KEYS = { dwnormal: '正常吗|正常的吗|一点水|一点点水|水珠|少量+水|is it normal|normal to have|little water|bit of water|small amount|droplets|drops+walls', dwwater: '底部+水|底下+水|积水|排不出水|不排水|排不掉|排水+慢|水+排不|剩+水|有水+没排|水+没排干|e:?61|e:?92|standing water|water+bottom|not draining|won\'t drain|doesn\'t drain|does not drain|not drain|drain|pooling|water left|full of water|water+sitting|e61|e92', dwother: '别的牌子|不是博世|疏通剂|哪个系列|什么型号|another brand|not a bosch|drain cleaner|which model|which series|model number',
    dwclean: '洗不干净|没洗干净|不干净|洗+脏|残渣|油渍|油腻|白点|白雾|雾蒙蒙|水垢+杯|沙粒|喷臂|not clean|not cleaning|dirty|food left|residue|gritty|greasy|cloudy|white film|white spots|spots+glass|film+glass|spray arm|does not wash|doesn\'t wash', dwdry: '不干|没干|烘不干|烘干|湿的|湿漉漉|潮|光亮剂|not dry|not drying|won\'t dry|doesn\'t dry|dishes+wet|still wet|damp|drying|rinse aid',
    dwleak: '漏水|漏到|渗水|地上+水|流出来|冒出来|泡沫+出|leak|water+floor|puddle+floor|water under|suds+out|foam+out', dwstart: '不启动|开不了|启动不了|打不开机|没反应|不工作|按键+没|不通电|没电|童锁|锁住|won\'t start|will not start|not start|doesn\'t start|won\'t turn on|not turning on|no power|dead|child lock|control lock|buttons+not|won\'t run|hums', dwcode: '错误代码|故障码|代码|报错|灯+闪|一起闪|error code|fault code|error|code|lights+flash|lights+blink|blinking|flashing' };
  const PART1 = { dwwater: ['strainer', 'pumpcover', 'drainpump', 'drainhose', 'tub', 'keys', 'disposer'], dwclean: ['sprays', 'strainer', 'racks', 'tub'], dwdry: ['racks', 'tub', 'frontdoor', 'keys'], dwleak: ['frontdoor', 'tub', 'drainhose', 'sprays'], dwstart: ['keys', 'frontdoor'], dwcode: ['keys'], dwother: ['plate', 'disposer', 'drainhose'], dwnormal: ['tub', 'strainer'] };

  const MODEL = (id, fam, brand, name, specs, site, zh, en) => ({ id, fam, brand, name, code: '', lacks: [], specs, site, about: [zh, en] });
  const M = [MODEL('bosch300', 'bo3', 'Bosch', '300 Series dishwasher', ['dwman', 'dwspec'], /SHE53B75UC/, '型号里有 53 的 Bosch 300 系列，例如 SHE53B75UC、SHE53C85N。步骤照 SHE53B75UC 的说明书写', 'The Bosch 300 Series with 53 in the model number, such as SHE53B75UC and SHE53C85N. The steps follow the SHE53B75UC manual'),
    MODEL('bosch100', 'bo1', 'Bosch', '100 Series dishwasher', ['dw1man'], /SHX5AEM5N/, 'Bosch 100 系列。步骤照 SHX5AEM5N（100 Series Premium）的说明书写。别的 100 系列可能有小差别，以你的说明书为准', 'The Bosch 100 Series. The steps follow the manual of the SHX5AEM5N (100 Series Premium). Others may differ in small things, so your own manual comes first'),
    MODEL('bosch500', 'bo5', 'Bosch', '500 Series dishwasher', ['dw5man'], /SHP65CM5N/, 'Bosch 500 系列，例如 SHP65CM5N、SHX65CM5N。步骤照 SHP65CM5N 的说明书写，代码照 Bosch 网站的总表', 'The Bosch 500 Series, such as SHP65CM5N and SHX65CM5N. The steps follow the SHP65CM5N manual, and the codes the list on the Bosch site'),
    MODEL('bosch800', 'bo8', 'Bosch', '800 Series dishwasher', ['dw8man'], /SHX78CM5N/, 'Bosch 800 系列，例如 SHX78CM5N。步骤照 SHX78CM5N 的说明书写', 'The Bosch 800 Series, such as SHX78CM5N. The steps follow the SHX78CM5N manual'),
    MODEL('whirldw', 'wh', 'Whirlpool', 'dishwasher', ['dwwguide', 'dwwhirl'], /^Whirlpool: /, 'Whirlpool 内置洗碗机，型号多以 WDT、WDF、WDP 开头。步骤照 Whirlpool 给所有洗碗机写的页面，有的款式按键不同', 'Whirlpool built-in dishwashers, with numbers such as WDT, WDF or WDP. The steps follow the pages Whirlpool wrote for all of them, so the buttons on yours may differ'),
    MODEL('kadw', 'ka', 'KitchenAid', 'dishwasher', ['dwkdrain', 'dwkclean'], /^KitchenAid: /, 'KitchenAid 内置洗碗机，型号多以 KDTM、KDTE、KDFE、KDPM 开头。步骤照 KitchenAid 给所有洗碗机写的页面', 'KitchenAid built-in dishwashers, with numbers such as KDTM, KDTE, KDFE or KDPM. The steps follow the pages KitchenAid wrote for all of them'),
    MODEL('gedw', 'ge', 'GE', 'dishwasher', ['dwge', 'dwgfilter'], /^GE Appliances: /, 'GE 和 GE Profile 内置洗碗机，型号多以 GDF、GDT、GDP、PDT、PDP 开头。步骤照 GE Appliances 给所有洗碗机写的页面', 'GE and GE Profile built-in dishwashers, with numbers such as GDF, GDT, GDP, PDT or PDP. The steps follow the pages GE Appliances wrote for all of them'),
    MODEL('samsungdw', 'sa', 'Samsung', 'dishwasher', ['dwsdrain', 'dwscare'], /^Samsung: /, 'Samsung 内置洗碗机，型号以 DW80 或 DW90 开头。步骤照 Samsung 美国网站给所有洗碗机写的页面', 'Samsung built-in dishwashers, with numbers that begin with DW80 or DW90. The steps follow the pages on the US site of Samsung for all of them'),
    MODEL('lgdw', 'lg', 'LG', 'dishwasher', ['dwldrain', 'dwlcodes'], /^LG(?: Canada)?: /, 'LG 内置洗碗机，型号多以 LDF、LDT、LDP 开头。步骤照 LG 网站给所有洗碗机写的页面，烘干那几条来自 LG 加拿大', 'LG built-in dishwashers, with numbers such as LDF, LDT or LDP. The steps follow the pages LG wrote for all of them, and the ones about drying come from LG Canada')];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'dish', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same check. Its first question finds out whether the steps fit.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: [] }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'dish', PART1, ANSWERS, JOBS, KEYS });
  for (const m of [...M, ...ANY]) for (const e of m.kb) if (FROM[e.id]) { const f = FROM[e.id], s = f[m.fam] || f[KIN[m.fam]]; e.src = typeof s === 'function' ? s(m.fam) : s; }
  // A code opens the check it belongs to, for the maker whose code it is. The rest of them open the list of codes, which says what to do about each.
  // "bE", "HE" and "PE" are ordinary words or letters, so they need the word "code" or "error" beside them.
  const BOE = { dwwater: 'e24|e25|e22|e61-03|e61-02|e92-40|e:61-03|e:61-02|e:92-40', dwleak: 'e15|e30-00|e31-00|e34-00|e:30-00|e:31-00|e:34-00', dwcode: 'e18|e12|e27|e32-00|e20-60|e90-01|e:32-00|e:20-60|e:90-01' }, WHIRL = { dwwater: 'f9e1|f9 e1', dwleak: 'f8e4|f8 e4', dwstart: 'h20|h2o', dwcode: 'f7e2|f6e1|f7 e2|f6 e1' };
  const CODES = { bo3: BOE, bo5: BOE, bo8: BOE, wh: WHIRL, ka: WHIRL,
    ge: { dwwater: 'ftd|f56|c1|c3', dwleak: 'leak detected|999', dwclean: 'c6', dwcode: 'c7|c8|cup open|prs|pf|h2o|h20' },
    sa: { dwwater: '5c|sc|5e|se|oc|oe|0c|0e', dwleak: 'lc|le', dwcode: '4c|4e|3e|1e|ie|6e|ap|3c|9e|hc|error+be|code+be|error+he|code+he|tc1|te' },
    lg: { dwwater: 'oe|0e', dwleak: 'ae|ei|e1|fe', dwstart: 'ie|1e', dwcode: 'cd|cl|ne|te|le|f31|f35|f37|error+be|code+be|error+he|code+he|error+pe|code+pe' },
    any: { dwwater: 'e24|e25|f9e1|ftd|oe|5c', dwleak: 'e15|f8e4', dwcode: 'e18|h20' } };
  for (const m of [...M, ...ANY]) for (const e of m.kb) { const c = (CODES[m.fam] || {})[e.id]; if (c) { e.kw += '|' + (e.id === 'dwcode' ? c : c.split('|').flatMap(x => [x, x + ' error', 'error ' + x, x + ' code', 'code ' + x, x + ' error code', 'error code ' + x, 'shows ' + x, 'dishwasher shows ' + x, '代码 ' + x, '错误 ' + x, '显示 ' + x, '报错 ' + x]).join('|')); e.keys = e.kw.split('|'); } }
  // Other makers' pages stand behind these, so they are not marked as written for this series.
  for (const m of M) for (const e of m.kb) if (e.id === 'dwother' || e.id === 'dwnormal' && KIN[m.fam] === 'bo') e.own = 0;
  for (const e of ANY[0].kb) e.own = 0;
  A.KB.push(...ANY[0].kb);

  const partsOf = () => LIST, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  Object.assign(A, { DISH: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: () => SYSTEMS,
    misfit: q => /洗衣机|\bwashing machines?\b|\b(?:clothes|laundry) washers?\b/i.test(q) ? ['这像是洗衣机的问题', 'This sounds like a washing machine', '这里只查洗碗机。请到“洗衣机”里查。', 'Only dishwashers are covered here. Look under Washing machines.', [], true] : null });

  // A code first says what it means on the chosen maker's machine, and then opens the check for it. A state that is no fault (Cd, CL) opens the list and offers the check below.
  const TOB = { dwwater: 'e24 e6103 e25 e6102 e22 e9240', dwleak: 'e15 e3000 e3100' }, TOW = { dwwater: 'f9e1', dwleak: 'f8e4', dwstart: 'h20' };
  ALL.codesOf(A, { list: 'dwcode', models: M.filter(m => m.fam !== 'bo1'), route: { bo3: TOB, bo5: TOB, bo8: TOB, wh: TOW, ka: TOW, ge: { dwwater: 'ftd f56 c1 c3', dwleak: 'leakdetected', dwclean: 'c6' }, sa: { dwwater: '5c sc 5e se oc oe', dwleak: 'lc le' }, lg: { dwwater: 'oe', dwleak: 'ae ei fe', dwstart: 'ie' } }, see: { lg: { cd: 'dwdry', cl: 'dwstart' } } });

  // The names. Other dishwashers are said to be missing, so nobody gets steps that do not fit.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ', D = '(?:dish ?washer|洗碗机)';
    // The longer and rarer names first: the first match uses up its words.
    const NAMED = { bosch300: `(?:bosch )?s[hg][a-z]53[a-z0-9]*|(?:bosch|博世) ?300 ?(?:series|系列)? ?${D}|(?:bosch|博世) 300 series`, bosch100: `(?:bosch )?sh[a-z][345]ae[a-z0-9]*|(?:bosch|博世) ?100 ?(?:series|系列)? ?${D}|(?:bosch|博世) 100 series`,
      bosch500: `(?:bosch )?sh[a-z]65[a-z0-9]*|(?:bosch|博世) ?500 ?(?:series|系列)? ?${D}|(?:bosch|博世) 500 series`, bosch800: `(?:bosch )?s[hg][a-z]78[a-z0-9]*|(?:bosch|博世) ?800 ?(?:series|系列)? ?${D}|(?:bosch|博世) 800 series`,
      whirldw: `(?:whirlpool )?wd[fpt]\\d{3}[a-z0-9]{2,6}|whirlpool(?: \\w+){0,2} ${D}|惠而浦(?:的)? ?洗碗机`, kadw: `(?:kitchen ?aid )?kd[a-z]{2}\\d{3}[a-z0-9]{2,6}|kitchen ?aid(?: \\w+){0,2} ${D}|凯膳怡(?:的)? ?洗碗机`,
      gedw: `(?:ge (?:profile )?)?[gp]d[fpt]\\d{3}[a-z0-9]{3,7}|ge(?: \\w+){0,2} ${D}|通用电气(?:的)? ?洗碗机`, samsungdw: `(?:samsung )?dw[89]0[a-z0-9]{4,9}|samsung(?: \\w+){0,2} ${D}|三星(?:的)? ?洗碗机`, lgdw: `(?:lg )?ld[a-z]{1,3}\\d{4}[a-z0-9]{0,4}|lg(?: \\w+){0,2} ${D}|lg(?:的)?洗碗机` };
    for (const id in NAMED) N.NAMES.push(['dish', [id], name(NAMED[id])]);
    const OTHER = [[`(?:bosch )?s[hg][a-z]{1,2}(?!53|65|78|[345]ae)\\d[a-z0-9]{3,8}|(?:bosch|博世) ?benchmark(?: series)? ?${D}`, 'Bosch'], ...['Maytag', 'Frigidaire', 'Miele', 'Kenmore', 'Electrolux', 'Fisher & Paykel', 'Haier', 'Midea', 'Asko', 'Thermador', 'Cove', 'Beko', 'Cafe'].map(b => [`${b.toLowerCase().replace('&', '(?:&|and)')}(?: \\w+){0,2} ${D}`, b]), [`(?:西门子|美的|方太|老板|海尔)(?:的)?洗碗机`, '洗碗机']].map(([re, full]) => [name(re), full]);
    const missing = N.missing; N.missing = q => missing(q) || (OTHER.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null;
  }
  if (node) { module.exports = A; require('./dish-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
