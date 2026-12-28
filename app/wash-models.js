// LG front load washers and their one answer so far, written like dish-models.js. One thing is put right at a time, and after each the washer spins again,
// so the reader sees which one it was. Never a step here: opening the cabinet, the springs, the dampers or the motor.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./wash-kb.js') : root.WashAtlas, ALL = node ? require('./auto-models.js') : root.Atlas, H = node ? require('./held.js') : root.AtlasHeld, N = node ? require('./named.js') : root.AtlasNamed;
  if (!A) return;   // the file before this one did not arrive: the site goes on without this section (wash-pack.js)
  const { PARTS } = A;
  const SYSTEMS = [
    { id: 'spin', zh: '洗涤和脱水', en: 'Washing and spinning', parts: ['wdrum', 'laundry'] }, { id: 'stand', zh: '放置和运输', en: 'Standing and shipping', parts: ['wfeet', 'shipbolts', 'foamblock'] },
    { id: 'front', zh: '门、按键和机身', en: 'Door, buttons and body', parts: ['wdoor', 'wkeys', 'wbody'] }
  ];
  const V = { lgf: { own: ['lwshake', 'lwtest', 'lwue', 'lwcodes'], shop: ['LG 客服', 'LG support'] }, any: { own: [], shop: ['厂家客服', 'the maker'] } };

  // Which washer it is comes first. Then when it began: a washer that was just installed or moved is checked for its shipping bolts before anything else.
  const ANSWERS = {
    washake: () => [['脱水时晃动大', '先看衣服是不是缠在一边，再看机器放没放平，最后看运输螺栓。每做一样，都再脱水一次。刚装好或刚搬过的，先看螺栓。', 'It shakes hard in the spin', 'First see whether the laundry sits on one side, then whether the washer is level, then the shipping bolts. Let it spin again after each. If it was just installed or moved, the bolts come first.', { elec: 1 }], [
      ['kind', 'wbody', 'waface', ['lw.kind'], '是 LG 的滚筒洗衣机，门在正面，单独立在地上吗？', '例如 WM4000HWA、WM3600HWA。和烘干机连成一体的 WashTower 不算。', 'Is it an LG washer with the door in front, standing on the floor by itself?', 'For example WM4000HWA or WM3600HWA. A WashTower, which is one piece with its dryer, does not count.',
        { ask: [['yes', '是', 'Yes', 'when'], ['no', '不是，或是上开盖、WashTower', 'No, or a top loader or a WashTower', 'goto:waother'], ['unsure', '不确定', 'Not sure', 'goto:waother']], say: ['看它是不是 LG 的滚筒洗衣机，门在正面，单独立在地上。是，才照下面的步骤做。', 'See whether it is an LG washer with the door in front, standing on the floor by itself. The steps below are only for that kind.'] }],
      ['when', 'wdrum', 'wawhen', ['lw.some', 'lw.new'], '什么时候开始晃的？', '脱水时有一点抖是正常的。晃得走动或撞出响声，就先按暂停。', 'When did the shaking begin?', 'A little shaking in the spin is normal. If it walks or bangs, press pause first.',
        { ask: [['new', '刚装好，或刚搬过', 'It was just installed or moved', 'drum'], ['once', '平时不晃，这次才晃', 'It is usually fine, but not this time', 'load'], ['always', '每次脱水都晃', 'In every spin', 'load'], ['unsure', '不确定', 'Not sure', 'load']], say: ['想一想什么时候开始晃的。刚装好或刚搬过，就先看运输螺栓。脱水时有一点抖是正常的。', 'Think about when it began. If the washer was just installed or moved, look at the shipping bolts first. A little shaking in the spin is normal.'] }],
      ['load', 'laundry', 'waload', ['lw.load', 'lw.fill'], '按暂停，等滚筒停稳、水排掉。打开门，把衣服抖散、铺匀，再脱水一次。', '装到大约三分之二满最好。只有一两件，就加几件差不多的。毯子脱水选中速。', 'Press pause and wait until the drum stands still and the water is gone. Open the door, loosen the laundry, spread it evenly and let it spin again.', 'About two thirds full is best. If there are only one or two items, add a few similar ones. For a blanket choose the medium spin speed.'],
      ['level', 'wfeet', 'walevel', ['lw.level', 'lw.nuts'], '让它停下，按住顶板的对角轻轻推。哪边晃，就用扳手调那边的机脚，直到四只脚都踩实，再把锁紧螺母都拧紧。放几件衣服，按 Rinse + Spin 再脱水一次。', '有水平尺，就放在顶板上看。手不要伸到机器底下。', 'Stop it and push gently on opposite corners of the top. Where it rocks, adjust that foot with a wrench until all four stand firmly, then tighten all the lock nuts. Put in a few clothes, press Rinse + Spin and let it spin again.', 'If you have a level, put it on the top. Keep your hands out from under the washer.'],
      ['drum', 'wdrum', 'wadrum', ['lw.push'], '等它停稳，打开门，用手前后推一推滚筒。它动吗？', '推不动，就是背后的运输螺栓还没拆。', 'Wait until it stands still, open the door and push the drum forward and back by hand. Does it move?', 'If it does not move, the shipping bolts are still in the back.',
        { ask: [['moves', '能动', 'Yes, it moves', 'hand'], ['stuck', '推不动', 'No, it does not move', 'bolts', ['背后的运输螺栓还没拆', 'shipping bolts that are still in the back']], ['unsure', '不确定', 'Not sure', 'hand']], say: ['等它停稳，打开门，用手前后推一推滚筒。推不动，就是背后的运输螺栓还没拆。', 'Wait until it stands still, open the door and push the drum forward and back by hand. If it does not move, the shipping bolts are still in the back.'] }],
      ['bolts', 'shipbolts', 'wabolts', ['lw.bolts', 'lw.foam'], '先拔掉插头。到机器背后，用扳手逆时针把运输螺栓全部拧下来，用孔盖盖住孔。插回插头，放几件衣服，按 Rinse + Spin 再脱水一次。', '螺栓留着，以后搬机器要用。底下可能还卡着一块泡沫托，也要拿走。往后倾斜机器要两个人。', 'Pull the plug first. At the back of the washer, turn all the shipping bolts counterclockwise with a wrench, take them out and close the holes with the caps. Plug it in again, put in a few clothes, press Rinse + Spin and let it spin again.', 'Keep the bolts for the next move. A foam block may still be stuck underneath and has to come out too. Tilting the washer back takes two people.']
    ], ['还是晃：停用脱水，联系 LG 客服，把型号、屏幕上的代码和每次试的结果告诉他们。不要拆开机身。', 'If it still shakes, stop using the spin and contact LG support. Tell them the model number, any code on the display and what each try showed. Do not open the cabinet.']]
  };
  // Another washer: only what several makers say alike. How its feet and bolts come undone is left to its own manual.
  const OTHER = [['别的洗衣机，脱水时晃动大', '这里的步骤只适用于单独立在地上的 LG 滚筒洗衣机。别的机器，先看这几处。', ['按暂停，等滚筒停稳，把衣服抖散、铺匀，别塞太满。单独洗一件大的，就加几件一起洗。', '刚装好的滚筒洗衣机，问安装的人：背后的运输螺栓拆了吗？', '看四只脚是不是都踩实了，怎么调照它的说明书。不要自己挪叠放的，或 WashTower 这类连体的洗衣机。还是晃，就联系厂家。']],
    ['Another washing machine that shakes in the spin', 'The steps here fit only an LG front load washer that stands on the floor by itself. On any other, look at these places first.', ['Press pause and wait until the drum stands still. Loosen the laundry, spread it evenly and do not pack it full. Add a few items when you wash one bulky thing.', 'If a front load washer was just installed, ask the installer whether the shipping bolts at the back were removed.', 'See whether all four feet stand firmly, and adjust them by its own manual. Do not move a stacked washer or a one-piece tower such as a WashTower yourself. If it still shakes, contact the maker.']], { info: [] }];
  const JOBS = { waother: { lgf: OTHER, any: OTHER } };
  const KEYS = { washake: '脱水+晃|脱水+抖|脱水+震|脱水+振|脱水+响|甩干+晃|甩干+抖|晃动|晃得|抖动|震动|振动|走动|会走|移位|跳+脱水|撞+响|不平衡|ue|shak|vibrat|wobbl|walk|jump|bang|thump|off balance|unbalanced|out of balance|moves+spin|rattl|rock|dances', waother: '别的牌子|不是lg|上开盖|波轮|连体|叠放|washtower|top load|toploader|another brand|not an lg|stacked|which washer' };
  const PART1 = { washake: ['wdrum', 'laundry', 'wfeet', 'shipbolts', 'foamblock', 'wbody', 'wkeys'], waother: ['wbody', 'wfeet'] };

  const M = [{ id: 'lgfront', fam: 'lgf', brand: 'LG', name: 'front load washer', code: '', lacks: [], specs: ['lwshake', 'lwtest', 'lwue'], site: /^LG: /, about: ['门在正面、单独立在地上的 LG 滚筒洗衣机，例如 WM4000HWA。步骤照 LG 给所有这类机器写的页面。不包括 WashTower 和上开盖。目前只收了“脱水时晃动大”', 'LG washers with the door in front that stand on the floor by themselves, such as WM4000HWA. The steps follow the pages LG wrote for all of them. Not the WashTower or top loaders. So far it covers shaking in the spin'] }];
  const LIST = Object.keys(PARTS), GUIDED = ALL.answersOf({ M, V, KIND: 'wash', PART1, ANSWERS, JOBS, KEYS });
  // No model chosen: the same check. Its first question finds out whether the steps fit.
  const ANY = [{ id: '', fam: 'any', brand: '', name: '', lacks: [] }], COMMON = ALL.answersOf({ M: ANY, V, KIND: 'wash', PART1, ANSWERS, JOBS, KEYS });
  for (const e of [...M[0].kb, ...ANY[0].kb]) if (e.id === 'waother') Object.assign(e, { src: ['lwwhirl', 'lwsam'], own: 0 });   // other makers' pages, so not marked as written for this kind
  for (const e of ANY[0].kb) e.own = 0;
  A.KB.push(...ANY[0].kb);

  const partsOf = () => LIST, kbFor = id => { const m = M.find(m => m.id === id); return m ? m.kb.filter(e => H.keeps(e, true)) : A.KB.filter(e => H.keeps(e, false)); };
  Object.assign(A, { WASH: { GUIDED, COMMON, V }, MODELS: M, modelOf: id => M.find(m => m.id === id) || null, partsOf, kbFor, GIVEN: {}, FIGURES: [], figure: () => null, systemsOf: () => SYSTEMS,
    misfit: q => /洗碗机|\bdish ?washers?\b/i.test(q) ? ['这像是洗碗机的问题', 'This sounds like a dishwasher', '这里只查洗衣机。请到“洗碗机”里查。', 'Only washing machines are covered here. Look under Dishwashers.', [], true] : /(?<!洗)烘干机|干衣机|\b(?:tumble |clothes |my )dryers?\b/i.test(q) && !/洗衣机|\bwash/i.test(q) ? ['这像是烘干机的问题', 'This sounds like a dryer', '这里只查洗衣机。烘干机请看它自己的说明书。', 'Only washing machines are covered here. For a dryer, follow its own manual.', [], true] : null });

  // The names. LG's front loaders have numbers that begin with WM. Others are said to be missing, so nobody gets steps that do not fit.
  if (N) {
    const name = re => new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g'), flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.®]+/g, ' ').replace(/ +/g, ' ') + ' ', W = '(?:washing machine|washer|洗衣机)';
    N.NAMES.push(['wash', ['lgfront'], name(`(?:lg )?wm ?\\d{4}[ch][a-z0-9]{0,4}|lg (?:front ?load(?:er|ing)?)(?: ${W})?|lg ?滚筒洗衣机`)]);
    const OTHER = [['(?:lg )?wash ?tower|wkex\\w+|wkg\\w+', 'LG WashTower'], [`(?:lg )?wt\\d{4}[a-z0-9]{0,4}|lg top ?load(?:er|ing)?(?: ${W})?`, 'LG top load washer'], ...['Whirlpool', 'Maytag', 'GE', 'Samsung', 'Electrolux', 'Speed Queen', 'Kenmore', 'Miele', 'Bosch', 'Frigidaire', 'Amana', 'Haier', 'Midea', 'Hisense'].map(b => [`${b.toLowerCase()}(?: \\w+){0,3} ${W}`, b]), ['(?:西门子|美的|海尔|小天鹅|三星|松下|博世)(?:的)?(?:滚筒|波轮)?洗衣机', '洗衣机']].map(([re, full]) => [name(re), full]);
    const missing = N.missing; N.missing = q => missing(q) || (OTHER.find(([re]) => flat(q).search(re) >= 0) || [])[1] || null;
  }
  if (node) { module.exports = A; require('./wash-flows.js'); }
})(typeof self !== 'undefined' ? self : this);
