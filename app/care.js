// "How do I wash this?", rules only: which question comes next and what the answers add up to. The words are in care-data.js, the page in care-view.js.
// At most four presses, or five with a stain: which clothes or fabric, what the label allows, how dirty, which stain, which washer. The washer is asked once and remembered. An answer that settles it ends the questions early.
// Order of say: a danger (gasoline) > the care label > the washer's own manual > the pages about this kind of clothes. A setting the washer does not offer becomes the next gentler one.
(function (root) {
  const node = typeof module !== 'undefined', D = node ? require('./care-data.js') : root.AtlasCareData, HOT = ['xhot', 'hot', 'warm', 'cold', 'tap'], FAST = ['xhigh', 'high', 'medium', 'low', 'none'];
  const LABEL = ['machine', 'hand', 'no', 'none'], SOIL = ['normal', 'heavy', 'stain', 'fuel'], kindOf = id => D.KINDS.find(k => k.id === id) || null, stainOf = s => s.soil === 'stain' && D.STAINS.find(x => x.id === s.stain) || null;
  // Every washer whose panel is known (PANELS in wash-models.js), otherwise the one read for this page.
  const washers = () => { const W = node ? null : root.WashAtlas, own = ((W && W.PANELS) || []).filter(m => m.cycles.list.normal && W.S[m.cycles.src]); return (own.length ? own : D.OWN).map(m => ({ ...m, src: (own.length ? W.S : D.SRC)[m.cycles.src] })); };
  const washerOf = id => washers().find(m => m.id === id) || null;

  const fresh = () => ({ kind: null, label: null, soil: null, stain: null, washer: null, step: -1, i: 0, done: false });
  // What the label and the kind of clothes leave: machine, hand, clean (a cleaner, or ask the brand), and for gasoline: spot.
  function way(s) {
    const k = kindOf(s.kind); if (!k) return null; if (k.only) return 'clean'; if (!s.label) return null; if (s.label === 'no' || s.label === 'none' && k.none === 'clean') return 'clean'; if (!s.soil || s.soil === 'stain' && !stainOf(s)) return null;
    if (s.soil === 'fuel') return 'spot'; return s.label === 'hand' || s.label === 'none' && k.none === 'hand' ? 'hand' : 'machine';
  }
  // The question on screen, or null when the answers are enough. any = another washer than the ones listed.
  function asks(s) { if (!kindOf(s.kind)) return 'kind'; const w = way(s); if (!w && !LABEL.includes(s.label)) return 'label'; if (!w) return s.soil === 'stain' ? 'stain' : 'soil'; return w === 'machine' && !(s.washer === 'any' || washerOf(s.washer)) ? 'washer' : null; }
  const left = s => ({ kind: s.washer ? 3 : 4, label: s.washer ? 2 : 3, soil: s.washer ? 1 : 2, stain: s.washer ? 1 : 2, washer: 1 })[asks(s)] || 0;

  // The nearest setting the washer offers that is not hotter or faster than wanted. null = it has none.
  const near = (scale, want, has) => has ? scale.slice(scale.indexOf(want)).find(x => has.includes(x)) || null : want;
  function settings(s, k, m) {
    const st = stainOf(s), very = (s.soil === 'heavy' || st && (st.hot || st.id === 'oil')) && k.heavy || {}, plain = s.label === 'none', want = very.want || k.want, list = m && m.cycles.list, put = m && (m.cycles.put || {})[k.id] || null, key = list ? put && put[0] || want.find(x => list[x]) || (plain ? 'normal' : null) : want.find(x => D.CYCLES[x]), c = list && list[key];
    const ask = plain || st && st.cold ? 'cold' : very.temp || k.temp, temp = near(HOT, ask === 'label' ? 'cold' : ask, c && c.temps), spin = k.spin ? near(FAST, k.spin, c && c.spins) : c ? c.spin : null;
    // The reason has to fit the temperature that is shown, not the usual one of this kind of clothes.
    const tempwhy = plain ? null : st && st.cold ? D.S.blood : very.temp && very.temp !== k.temp ? D.S.warmer : k.why.temp;
    return { key, tempwhy, name: c ? c.name : D.CYCLES[key][0], max: c && c.max || null, temp, bylabel: ask === 'label' && !plain, cooler: !!c && ask !== 'label' && temp !== ask, spin, own: !k.spin, c, second: !c && D.CYCLES[key][2] || null, put: put && [...D.S.put, 'own:' + put[1]], mind: put && put[2] || null };
  }
  // The whole plan. stop = nothing goes in the washer, and why. Otherwise the settings and one act per step.
  function plan(s) {
    const k = kindOf(s.kind), w = way(s), S = D.S, m = washerOf(s.washer); if (!w || asks(s)) return null; const b = { way: w, k, m };
    if (w === 'spot') return { ...b, stop: 'fuel', lines: [S.fuelwhy, S.fueldo, S.fuelair] };
    if (k.only) return { ...b, stop: 'only', lines: k.clean };
    if (w === 'clean') return { ...b, stop: s.label === 'no' ? 'no' : 'nolabel', lines: s.label === 'no' ? [S.clean, S.circle, S.tell, ...(k.care || [])] : [S.nolabel, ...(k.clean || [])] };
    if (w === 'machine' && m && (m.cycles.never || {})[k.id]) return { ...b, stop: 'washer', lines: [[...(m.cycles.never.why || S.awaywhy), 'own:' + m.cycles.never[k.id]], S.awaydo, S.awaycare] };
    const spot = stainOf(s), oil = !!spot && spot.id === 'oil', dry = oil && k.dry !== 'flat' ? 'hang' : s.label === 'none' && k.dry !== 'flat' ? 'hang' : k.dry, noheat = dry !== k.dry, steps = [], bans = k.bans || [];
    // One set of words per fabric: delicate fabric, and anything washed by hand, takes `soft` (or its own `spots`), all the rest `do`. The two are never on one page.
    const soft = !!k.mild || w === 'hand' && !k.scrub, theirs = spot && (k.spots || {})[spot.id], first = items => ({ id: 'stain', q: ['先处理这块污渍', 'Treat the stain first'], items, soft, bans: [k.nodry ? S.setno : S.set] });
    const pre = oil ? { id: 'stain', q: ['先用手把油洗掉', 'Wash the oil out by hand first'], soft, items: [soft ? S.oilsoft : S.oil, S.soaked] } : spot && spot.id === 'dye' && (soft || k.nobleach) ? { id: 'stain', q: ['这种布别自己去色', 'Do not strip the dye yourself'], items: [S.nodye] } : spot && k.id === 'shell' ? first([S.shellspot, S.try]) : spot && spot.id === 'ink' && k.id === 'acetate' ? { id: 'stain', q: ['这块污渍先别动', 'Leave this stain alone'], items: [S.noalcohol] }
      : theirs ? { ...first([...theirs, S.try]), alcohol: theirs.some(a => /酒精/.test(a[0])) } : spot ? first(soft ? [...spot.soft, S.try, ...(spot.id === 'ink' ? [] : [S.leave])] : [...spot.do, S.try]) : s.soil === 'heavy' ? { id: 'stain', q: ['先处理脏的地方', 'Treat the dirty spots first'], soft, items: [soft ? S.stainsoft : S.stain] } : null;
    const last = { id: 'dry', q: D.DRY[dry], items: noheat ? [oil ? S.oilno : S.nolabelm, ...(oil ? [S.pile] : [])] : [...(['low', 'medium'].includes(dry) ? [S.dryer] : []), k.why.dry, ...(['low', 'medium'].includes(dry) ? [S.set] : [])], dry };
    if (w === 'hand') {
      if (pre) steps.push(oil ? { ...pre, items: pre.items.slice(0, 1) } : pre);
      steps.push({ id: 'basin', q: ['备一盆凉水', 'Fill a basin with cool water'], items: [spot && spot.cold ? S.basincold : S.basin], bans: [S.mix] }, { id: 'soak', q: ['泡一会儿，轻轻压', 'Let it soak and press it gently'], items: [k.soak || S.soak], ...(k.scrub ? {} : { bans: [S.rub] }) }, { id: 'rinse', q: ['换清水漂干净', 'Rinse it in clean water'], items: [S.clear] }, { id: 'press', q: ['用毛巾把水压出来', 'Press the water out in a towel'], items: [S.press], bans: [S.wring] });
      // Clothes washed by hand are never tumbled here, whatever is usual for the kind.
      const air = dry === 'flat' ? 'flat' : 'hang'; steps.push({ ...last, dry: air, q: D.DRY[air], items: oil ? [S.oilno, S.pile] : ['flat', 'hang'].includes(k.dry) ? [k.why.dry] : [['别用烘干机，除非洗标说可以。', 'Stay away from the dryer unless the label allows it.', 'symbols']] });
      return { ...b, dry: air, steps, bans: bans.slice(0, 1), warn: oil ? S.oilno : k.warn || null, harm: k.harm, never: oil || !!k.nodry };
    }
    const g = settings(s, k, m), rinse = k.rinse;
    if (pre) steps.push(pre);
    steps.push({ id: 'prep', q: ['先收拾好衣服', 'Get the clothes ready'], items: k.prep }, { id: 'load', q: k.alone ? ['单独放进去', 'Put it in by itself'] : ['放进滚筒，别塞满', 'Load the drum, not too full'], items: [k.load, ...(g.max ? [[`这个程序最多洗 ${g.max} 磅（约 ${Math.round(g.max * .4536 * 10) / 10} 公斤）。`, `This cycle takes ${g.max} lb at most.`, 'own:' + m.cycles.page]] : [])] },
      { id: 'soap', q: ['放洗涤剂', 'Add the detergent'], items: [[k.soap[0] + '。', k.soap[1] + '.', ...k.soap.slice(2)], ...(m && m.cycles.he ? [['你这台要用标着 HE 的洗涤剂。', 'Your washer needs detergent marked HE.', 'own:' + m.cycles.he]] : [])], bans: [...bans.filter(x => /柔顺剂|漂白|洗衣粉/.test(x[0])), S.mix].slice(0, 2) },
      { id: 'set', q: null, items: [g.put || k.why.cycle, ...(m && m.cycles.note ? [[m.cycles.note[0], m.cycles.note[1], 'own:' + (m.cycles.note[2] || m.cycles.page), ...m.cycles.note.slice(3)]] : []), ...(g.cooler ? [['这个程序没有更热的一档，用这一档。', 'This cycle has no warmer setting, so use this one.', 'own:' + m.cycles.page]] : []), ...(g.second ? [[`面板上没有这个名字，就选 ${g.second}。`, `If the panel has no such name, use ${g.second}.`, ...(k.id === 'wool' ? ['wool'] : [])]] : []), ...(s.soil === 'heavy' && !k.mild ? [S.level] : []), ...(rinse ? [rinse] : [])] }, last);
    // The one warning that must not be missed comes with the plan. Then where the pages differ.
    const own = k.wet && m && (m.cycles.never || {}).shell ? [...S.downwet.slice(0, 2), 'own:' + m.cycles.never.shell] : null, warn = oil ? S.oilno : own || g.mind || k.warn || null, note = oil ? S.oildiff : s.label === 'none' ? S.nolabelm : k.note || null;
    return { ...b, set: g, dry, steps, warn, note, bans, harm: k.harm, never: oil || !!k.nodry };
  }

  // Which clothes a sentence means. Only used when it asks how to wash something.
  const HOW = /怎么洗|如何洗|咋洗|怎样洗|能(?:不能)?(?:机洗|水洗|放洗衣机)|(?:能|要|可以|必须|只能)(?:不能|不要)?(?:送去?|拿去?)?干洗|用什么(?:程序|水温|模式)|洗.{0,8}(?:用|选)(?:什么|哪个)|\b(?:how (?:do|should|can|to)\b.{0,20}\bwash|can i (?:machine )?wash|(?:what|which) (?:cycle|setting|temperature)|wash(?:ing)? instructions?|(?:do|does|should|can|must)\b.{0,30}\bdry.?clean(?:ed)?)\b/i;
  const WORDS = { swim: /泳衣|泳裤|swim ?(?:suit|wear|trunks)|bathing suit|bikini/i, suit: /西装|西服|\bsuits?\b|blazer/i, fauxfur: /仿皮草|人造毛|假毛|泰迪绒?(?:外套|大衣)|(?:faux|fake) fur|teddy (?:coat|jacket)/i, wax: /油蜡|蜡衣|打蜡.{0,4}外套|barbour|wax(?:ed)? (?:jacket|coat|cotton)/i, fur: /皮草|貂皮|貂毛|狐狸毛|\bfurs?\b|\bmink\b|shearling/i, leather: /皮衣|皮夹克|皮大衣|皮外套|麂皮|皮裙|leather|suede/i, shoes: /鞋|\bshoes?\b|sneakers?/i, cap: /帽|\bcaps?\b|\bhats?\b|beanie/i, toys: /玩偶|毛绒|娃娃|stuffed|plush/i, curtain: /窗帘|浴帘|curtains?|drapes/i, pillow: /枕头|枕芯|\bpillows?\b/i, mat: /地垫|脚垫|bath ?(?:mat|rug)s?/i, micro: /超细纤维|microfiber/i, fleece: /抓绒|摇粒绒|fleece/i,
    shell: /冲锋衣|雨衣|防水|gore.?tex|rain ?(?:jacket|shell|coat)|waterproof/i, quilt: /被子|棉被|羽绒被|毯子|毛毯|comforter|duvet(?! cover)|quilt|blanket/i, down: /羽绒|down (?:jacket|coat|vest)|puffer/i, trench: /(?<!防)风衣|trench/i, padded: /棉服|棉衣|棉袄|棉大衣|棉外套|军大衣|派克|\bparka|(?:padded|insulated|quilted) (?:jacket|coat)/i, coat: /大衣|呢子|毛呢|(?:羊毛|羊绒)外套|overcoat|pea ?coat|(?:wool(?:en)?|cashmere) (?:over)?coat/i, wool: /羊毛|羊绒|毛衣|wool|cashmere|sweater/i, silk: /真丝|丝绸|丝巾|\bsilk/i, linen: /亚麻|\blinen/i, rayon: /人造丝|人棉|粘胶|莫代尔|莱赛尔|天丝|rayon|viscose|\bmodal\b|lyocell|tencel/i, acetate: /醋酸|acetate/i, poly: /涤纶|聚酯|polyester/i, nylon: /尼龙|锦纶|丝袜|nylon|hosiery|tights/i, acrylic: /腈纶|acrylic/i, bras: /文胸|胸罩|内衣(?!裤)|蕾丝|\bbras?\b|\blace\b|lingerie/i, denim: /牛仔|\bjeans?\b|denim/i, sport: /运动|瑜伽|速干|健身|activewear|workout|leggings?|gym clothes|sportswear/i, stretch: /氨纶|弹力|莱卡|spandex|lycra|elastane/i,
    baby: /宝宝|婴儿|孩子的衣服|\bbab(?:y|ies)\b|infant|onesie/i, outer: /外套|防风衣|夹克|\bcoats?\b|\bjackets?\b/i, towels: /毛巾|浴巾|浴袍|towels?/i, sheets: /床单|被套|枕套|床品|sheets?\b|pillow ?cases?|duvet cover/i, under: /内裤|袜子|underwear|socks?\b|boxers|panties/i, shirts: /衬衫|衬衣|西裤|dress shirts?|slacks|blouse/i, daily: /T ?恤|卫衣|衣服|t-?shirts?|\bshirts?\b|\btees?\b|hoodie|clothes|laundry/i, cotton: /纯棉|全棉|棉布|\bcotton\b/i };
  const hear = q => { q = String(q || ''); if (!HOW.test(q)) return null; const id = Object.keys(WORDS).find(k => WORDS[k].test(q)); return id === 'daily' && !/T ?恤|卫衣|shirt|tee|hoodie/i.test(q) ? 'any' : id || null; };
  // The address: #laundry, or #laundry/wool. Nothing else about the answers is put there.
  const AT = '#laundry', read = h => { const m = /^#laundry(?:\/([a-z]+))?$/.exec(String(h || '')); return m ? kindOf(m[1]) ? m[1] : 'any' : null; }, make = id => AT + (kindOf(id) ? '/' + id : '');

  const api = { D, LABEL, SOIL, kindOf, washers, washerOf, fresh, way, asks, left, settings, plan, hear, read, make };
  if (node) module.exports = api; else root.AtlasCare = api;
})(typeof self !== 'undefined' ? self : this);
