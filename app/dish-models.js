// The Bosch 300 Series and its one answer so far, written like vacuum-models.js. One thing is cleared at a time, and after each the shortest cycle is run again,
// so the reader sees which one it was. Never a step here: the panel at the bottom, the wiring, or taking the pump out.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dish-kb.js') : root.DishAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (dish-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'drain', zh: '排水', en: 'Draining', parts: ['strainer', 'pumpcover', 'drainpump', 'drainhose', 'disposer'] }, { id: 'wash', zh: '清洗', en: 'Washing', parts: ['sprays', 'racks', 'tub'] },
    { id: 'front', zh: '门和按键', en: 'Door and buttons', parts: ['frontdoor', 'keys', 'plate'] }
  ];
  const V = { bo3: { own: ['dwman', 'dwspec'], shop: ['Bosch 客服', 'Bosch Customer Support'] }, any: { own: [], shop: ['厂家客服', 'the maker'] } };

  // Which dishwasher it is comes first, by the plate inside the door: how the filter comes out and which button drains it differ.
  const ANSWERS = {
    dwwater: () => [['洗完底部有水', '先看水是不是真的太多，再让它自己排一次。还有水，就依次清滤网、清排水泵、看排水管。每做一样，都再跑一次最短的程序。', 'Water is left at the bottom', 'First see whether it is too much, and let it drain once by itself. Then clean the filter, clear the drain pump and check the hose in turn, and run the shortest cycle after each.', { elec: 1 }], [
      ['kind', 'plate', 'dwplate', ['dw.plate'], '打开门，看门里面的铭牌：是 Bosch，型号里有 53 吗？', '例如 SHE53B75UC、SHE53C85N。', 'Open the door and find the plate inside it. Is it a Bosch with 53 in the model number?', 'For example SHE53B75UC or SHE53C85N.',
        { ask: [['yes', '是 Bosch，型号里有 53', 'Yes, a Bosch with 53 in it', 'much'], ['no', '不是', 'No', 'goto:dwother'], ['unsure', '找不到铭牌', 'Cannot find the plate', 'goto:dwother']], say: ['打开门，看门里面的铭牌。是 Bosch、型号里有 53（例如 SHE53B75UC），才照下面的步骤做。', 'Open the door and find the plate inside it. The steps below are for a Bosch with 53 in the model number, such as SHE53B75UC.'] }],
      ['much', 'tub', 'dwmuch', ['dw.little', 'dw.code'], '程序走完后，底部剩了多少水？', '屏幕上有代码，就先记下来。', 'How much water is left after the cycle has ended?', 'If the display shows a code, write it down first.',
        { ask: [['lots', '超过两杯', 'More than two cups', 'reset'], ['little', '不到两杯，或只有水珠', 'Less than two cups, or just drops', 'goto:dwnormal'], ['code', '屏幕显示 E:61-03', 'The display shows E:61-03', 'hose', ['水排不出去', 'water that cannot drain']], ['unsure', '不确定', 'Not sure', 'reset']], say: ['看程序走完后剩多少水。不到两杯或只有水珠，是正常的。屏幕显示 E:61-03，就先看排水管。', 'See how much water is left after the cycle. Less than two cups, or just drops, is normal. If the display shows E:61-03, check the hose first.'] }],
      ['reset', 'keys', 'dwreset', ['dw.reset'], '关好门，按住开关键约 4 秒，等大约 1 分钟，让它把水排掉。再开门看。', '程序没走完，水也会留在里面。开门要慢，里面可能有热水和蒸汽。', 'Close the door, hold the On/Off button for about 4 seconds and give it about 1 minute to drain. Then open the door and look.', 'Water also stays in when a cycle has not ended. Open the door slowly, because hot water or steam may come out.'],
      ['strainer', 'strainer', 'dwfilter', ['dw.filter', 'dw.sump'], '等它凉了，取出下碗篮，把滤网逆时针转、提出来，用流水冲干净。装回去，顺时针转到箭头对齐，再跑一次最短的程序。', '别让东西掉进滤网下面的坑里。有 Rinse 程序就选它，大约 9 分钟。', 'Let it cool and take out the lower rack. Turn the filter counterclockwise, lift it out and rinse it under running water. Put it back, turn it clockwise until the arrows line up, and run the shortest cycle again.', 'Let nothing fall into the well under the filter. If yours has a Rinse cycle, use it. It takes about 9 minutes.'],
      ['pump', 'pumpcover', 'dwpump', ['dw.pump', 'dw.click'], '先断电，关掉它的断路器。取出碗篮和滤网，舀干水，用勺子撬开排水泵盖，拿掉叶轮旁的东西。把盖子按到咔哒一声，都装回去，通电，再跑一次最短的程序。', '里面可能有碎玻璃，会割手，要戴手套。盖子没卡紧，水也排不掉。', 'Switch off its circuit breaker first. Take out the racks and the filter and scoop out the water. Pry the pump cover off with a spoon and remove whatever is around the impeller. Press the cover down until it clicks, put everything back, switch the power on and run the shortest cycle again.', 'There may be broken glass inside that can cut you, so wear gloves. A cover that is not clicked in also keeps the water from draining.'],
      ['hose', 'drainhose', 'dwhose', ['dw.kink', 'dw.loop'], '看水槽下面的排水管，把折弯的地方理直，再跑一次最短的程序。', '管子中间要有一段抬高，离柜底 33 到 43 英寸（84 到 110 厘米）。刚装了厨余处理机，就问安装的人：接口里的塞子拿掉了吗？', 'Look at the drain hose under the sink, straighten any kink and run the shortest cycle again.', 'Part of the hose has to be raised to between 33 and 43 inches (84 to 110 cm) above the cabinet floor. If a garbage disposal was just fitted, ask the installer whether its plug was removed.']
    ], ['还有水：联系 Bosch 客服，把型号、屏幕上的代码和每次试的结果告诉他们。不要拆底部的面板。', 'If water is still left, contact Bosch Customer Support. Tell them the model number, any code on the display and what each try showed. Do not take off the panel at the bottom.']]
  };
  // Another dishwasher: nothing is taken apart here. Only what the makers of others say too.
  const OTHER = [['别的洗碗机，洗完底部有水', '这里的步骤只适用于型号里有 53 的 Bosch 300 系列。别的机器，先看这几处。', ['不要照这里的步骤拆滤网和排水泵，各家不一样。在门里面或门边找型号，再看那一款的说明书。', '看水槽是不是也堵了，水槽下面的排水管有没有折弯。刚装了厨余处理机，就问安装的人：接口里的塞子拿掉了吗？', '不要往洗碗机里倒管道疏通剂。还是有水，就联系厂家。']],
    ['Another dishwasher with water at the bottom', 'The steps here fit only a Bosch 300 Series with 53 in its model number. On any other, look at these places first.', ['Do not take out the filter or the pump cover by the steps here, because they differ. Find the model number inside or at the edge of the door and follow the manual for that one.', 'See whether the sink is clogged too, and whether the drain hose under it is kinked. If a garbage disposal was just fitted, ask the installer whether its plug was removed.', 'Do not pour drain cleaner into the dishwasher. If water still stays, contact the maker.']], { info: [] }];
  // A little water is no fault, so there is nothing to clean for it. The first look leads here.
  const LITTLE = [['剩一点水，正常吗？', '洗完剩不到两杯水是正常的，不用修。', ['不到两杯水留在底部，是正常的，不用管。', '内壁上有水珠也正常。它靠水汽凝结来烘干，水珠会留在内壁上。', '每次洗完看一眼滤网，有残渣就冲掉。水比两杯多，再回来查。']],
    ['Is a little water normal?', 'Less than two cups of water after a cycle is normal and needs no repair.', ['Less than two cups of water at the bottom is normal. Leave it.', 'Drops on the walls are normal too. It dries by letting steam condense there.', 'Look at the filter after each cycle and rinse off what is caught in it. If there is more than two cups of water, come back to the check.']], { info: [] }];
  const JOBS = { dwother: { bo3: OTHER, any: OTHER }, dwnormal: { bo3: LITTLE, any: LITTLE } };
  const KEYS = { dwnormal: '正常吗|正常的吗|一点水|一点点水|水珠|少量+水|is it normal|normal to have|little water|bit of water|small amount|droplets|drops+walls', dwwater: '底部+水|底下+水|积水|排不出水|不排水|排不掉|排水+慢|水+排不|剩+水|有水+没排|水+没排干|e:?61|e:?92|standing water|water+bottom|not draining|won\'t drain|doesn\'t drain|does not drain|not drain|drain|pooling|water left|full of water|water+sitting|e61|e92', dwother: '别的牌子|不是博世|疏通剂|哪个系列|什么型号|another brand|not a bosch|drain cleaner|which model|which series|model number' };
  const PART1 = { dwwater: ['strainer', 'pumpcover', 'drainpump', 'drainhose', 'tub', 'keys', 'disposer'], dwother: ['plate', 'disposer', 'drainhose'], dwnormal: ['tub', 'strainer'] };

  const M = [{ id: 'bosch300', fam: 'bo3', brand: 'Bosch', name: '300 Series dishwasher', code: '', lacks: [], specs: ['dwman', 'dwspec'], site: /SHE53B75UC/, about: ['型号里有 53 的 Bosch 300 系列，例如 SHE53B75UC、SHE53C85N。步骤照 SHE53B75UC 的说明书写。目前只收了“洗完底部有水”', 'The Bosch 300 Series with 53 in the model number, such as SHE53B75UC and SHE53C85N. The steps follow the SHE53B75UC manual. So far it covers water left at the bottom'] }];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'dish', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same check. Its first question finds out whether the steps fit.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: [] }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'dish', PART1, ANSWERS, JOBS, KEYS });
  for (const e of [...M[0].kb, ...ANY[0].kb]) { if (e.id === 'dwother') Object.assign(e, { src: ['dwge', 'dwwhirl'], own: 0 }); if (e.id === 'dwnormal') Object.assign(e, { src: ['dwuk', 'dwman', 'dwge'], own: 0 }); }   // other makers' pages, so not marked as written for this series
  for (const e of ANY[0].kb) e.own = 0;
  A.KB.push(...ANY[0].kb);

  const partsOf = () => LIST, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  Object.assign(A, { DISH: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: () => SYSTEMS,
    misfit: q => /洗衣机|\bwashing machines?\b|\b(?:clothes|laundry) washers?\b/i.test(q) ? ['这像是洗衣机的问题', 'This sounds like a washing machine', '这里只查洗碗机。洗衣机请看它自己的说明书。', 'Only dishwashers are covered here. For a washing machine, follow its own manual.', [], true] : null });

  // The names. A number with 53 opens this series. Other dishwashers are said to be missing, so nobody gets steps that do not fit.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ', D = '(?:dish ?washer|洗碗机)';
    N.NAMES.push(['dish', ['bosch300'], name(`(?:bosch )?s[hg][a-z]53[a-z0-9]*|(?:bosch|博世) ?300 ?(?:series|系列)? ?${D}|(?:bosch|博世) 300 series`)]);
    const OTHER = [[`(?:bosch )?s[hg][a-z]{1,2}(?!53)\\d[a-z0-9]{3,8}|(?:bosch|博世) ?(?:100|500|800|benchmark)(?: series| 系列|系列)?(?: plus)? ?${D}`, 'Bosch'], ...['Whirlpool', 'KitchenAid', 'Maytag', 'GE', 'Frigidaire', 'Samsung', 'LG', 'Miele', 'Kenmore', 'Electrolux', 'Fisher & Paykel', 'Haier', 'Midea', 'Asko', 'Thermador', 'Cove', 'Beko'].map(b => [`${b.toLowerCase().replace('&', '(?:&|and)')}(?: \\w+){0,2} ${D}`, b]), [`(?:西门子|美的|方太|老板|海尔)(?:的)?洗碗机`, '洗碗机']].map(([re, full]) => [name(re), full]);
    const missing = N.missing; N.missing = q => missing(q) || (OTHER.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null;
  }
  if (node) { module.exports = A; require('./dish-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
