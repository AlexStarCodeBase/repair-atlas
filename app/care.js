// "How do I wash this?", rules only: which question comes next and what the answers add up to. The words are in care-data.js, the page in care-view.js.
// At most four presses: which clothes, what the label allows, how dirty, which washer. The washer is asked once and remembered. An answer that settles it ends the questions early.
// Order of say: a danger (gasoline) > the care label > the washer's own manual > the pages about this kind of clothes. A setting the washer does not offer becomes the next gentler one.
(function (root) {
  const node = typeof module !== 'undefined', D = node ? require('./care-data.js') : root.AtlasCareData, HOT = ['xhot', 'hot', 'warm', 'cold', 'tap'], FAST = ['xhigh', 'high', 'medium', 'low', 'none'];
  const LABEL = ['machine', 'hand', 'no', 'none'], SOIL = ['normal', 'heavy', 'oil', 'fuel'], kindOf = id => D.KINDS.find(k => k.id === id) || null;
  // Every washer that brings its panel (`cycles` in wash-models.js), otherwise the one read for this page.
  const washers = () => { const W = node ? null : root.WashAtlas, own = ((W && W.MODELS) || []).filter(m => m.cycles && m.cycles.list && m.cycles.list.normal); return own.length ? own.map(m => ({ id: m.id, full: m.full || [m.brand, m.name].join(' '), cycles: m.cycles, src: W.S[m.cycles.src] })) : D.OWN.map(m => ({ ...m, src: D.SRC[m.cycles.src] })); };
  const washerOf = id => washers().find(m => m.id === id) || null;

  const fresh = () => ({ kind: null, label: null, soil: null, washer: null, step: -1, i: 0, done: false });
  // What the label and the kind of clothes leave: machine, hand, clean (a cleaner, or ask the brand), and for gasoline: spot.
  function way(s) {
    const k = kindOf(s.kind); if (!k || !s.label) return null; if (s.label === 'no' || s.label === 'none' && k.none === 'clean') return 'clean'; if (!s.soil) return null;
    if (s.soil === 'fuel') return 'spot'; return s.label === 'hand' || s.label === 'none' && k.none === 'hand' ? 'hand' : 'machine';
  }
  // The question on screen, or null when the answers are enough. any = another washer than the ones listed.
  function asks(s) { if (!kindOf(s.kind)) return 'kind'; if (!LABEL.includes(s.label)) return 'label'; const w = way(s); if (!w) return 'soil'; return w === 'machine' && !(s.washer === 'any' || washerOf(s.washer)) ? 'washer' : null; }
  const left = s => ({ kind: s.washer ? 3 : 4, label: s.washer ? 2 : 3, soil: s.washer ? 1 : 2, washer: 1 })[asks(s)] || 0;

  // The nearest setting the washer offers that is not hotter or faster than wanted. null = it has none.
  const near = (scale, want, has) => has ? scale.slice(scale.indexOf(want)).find(x => has.includes(x)) || null : want;
  function settings(s, k, m) {
    const very = s.soil === 'heavy' && k.heavy || {}, plain = s.label === 'none', want = very.want || k.want, list = m && m.cycles.list, key = list ? want.find(x => list[x]) || (plain ? 'normal' : null) : want.find(x => D.CYCLES[x]), c = list && list[key];
    const ask = plain ? 'cold' : very.temp || k.temp, temp = near(HOT, ask === 'label' ? 'cold' : ask, c && c.temps), spin = k.spin ? near(FAST, k.spin, c && c.spins) : c ? c.spin : null;
    return { key, name: c ? c.name : D.CYCLES[key][0], max: c && c.max || null, temp, bylabel: ask === 'label' && !plain, cooler: !!c && ask !== 'label' && temp !== ask, spin, own: !k.spin, c, second: !c && D.CYCLES[key][2] || null };
  }
  // The whole plan. stop = nothing goes in the washer, and why. Otherwise the settings and one act per step.
  function plan(s) {
    const k = kindOf(s.kind), w = way(s), S = D.S, m = washerOf(s.washer); if (!w || asks(s)) return null; const b = { way: w, k, m };
    if (w === 'spot') return { ...b, stop: 'fuel', lines: [S.fuelwhy, S.fueldo, S.fuelair] };
    if (w === 'clean') return { ...b, stop: s.label === 'no' ? 'no' : 'nolabel', lines: s.label === 'no' ? [S.clean, S.circle, S.tell] : [S.nolabel, ...(k.clean || [])] };
    if (w === 'machine' && m && (m.cycles.never || {})[k.id]) return { ...b, stop: 'washer', lines: [[...S.awaywhy, 'own:' + m.cycles.never[k.id]], S.awaydo, S.awaycare] };
    const oil = s.soil === 'oil', dry = oil && k.dry !== 'flat' ? 'hang' : s.label === 'none' && k.dry !== 'flat' ? 'hang' : k.dry, noheat = dry !== k.dry, steps = [];
    const pre = oil ? { id: 'stain', q: ['先用手把油洗掉', 'Wash the oil out by hand first'], items: [S.oil, S.soaked] } : s.soil === 'heavy' ? { id: 'stain', q: ['先处理脏的地方', 'Treat the dirty spots first'], items: [S.stain] } : null, bans = k.bans || [];
    const last = { id: 'dry', q: D.DRY[dry], items: noheat ? [oil ? S.oilno : S.nolabelm, ...(oil ? [S.pile] : [])] : [k.why.dry, ...(['low', 'medium'].includes(dry) ? [S.set] : [])], dry };
    if (w === 'hand') {
      if (pre) steps.push({ ...pre, items: pre.items.slice(0, 1) });
      steps.push({ id: 'basin', q: ['备一盆凉水', 'Fill a basin with cool water'], items: [S.basin], bans: [S.mix] }, { id: 'soak', q: ['泡一会儿，轻轻压', 'Let it soak and press it gently'], items: [k.soak || S.soak], bans: [S.rub] }, { id: 'rinse', q: ['换清水漂干净', 'Rinse it in clean water'], items: [S.clear] }, { id: 'press', q: ['用毛巾把水压出来', 'Press the water out in a towel'], items: [S.press], bans: [S.wring] });
      // Clothes washed by hand are never tumbled here, whatever is usual for the kind.
      const air = dry === 'flat' ? 'flat' : 'hang'; steps.push({ ...last, dry: air, q: D.DRY[air], items: oil ? [S.oilno, S.pile] : ['flat', 'hang'].includes(k.dry) ? [k.why.dry] : [['别用烘干机，除非洗标说可以。', 'Stay away from the dryer unless the label allows it.', 'symbols']] });
      return { ...b, dry: air, steps, bans: bans.slice(0, 1) };
    }
    const g = settings(s, k, m), rinse = k.rinse;
    if (pre) steps.push(pre);
    steps.push({ id: 'prep', q: ['先收拾好衣服', 'Get the clothes ready'], items: k.prep }, { id: 'load', q: k.alone ? ['单独放进去', 'Put it in by itself'] : ['放进滚筒，别塞满', 'Load the drum, not too full'], items: [k.load, ...(g.max ? [[`这个程序最多洗 ${g.max} 磅（约 ${Math.round(g.max * .4536 * 10) / 10} 公斤）。`, `This cycle takes ${g.max} lb at most.`, 'own:' + m.cycles.page]] : [])] },
      { id: 'soap', q: ['放洗涤剂', 'Add the detergent'], items: [[k.soap[0] + '。', k.soap[1] + '.', ...k.soap.slice(2)], ...(m && m.cycles.he ? [['你这台要用标着 HE 的洗涤剂。', 'Your washer needs detergent marked HE.', 'own:' + m.cycles.he]] : [])], bans: [...bans.filter(x => /柔顺剂|漂白剂/.test(x[0])), S.mix].slice(0, 2) },
      { id: 'set', q: null, items: [k.why.cycle, ...(g.cooler ? [['这个程序没有更热的一档，用这一档。', 'This cycle has no warmer setting, so use this one.', 'own:' + m.cycles.page]] : []), ...(g.second ? [[`面板上没有这个名字，就选 ${g.second}。`, `If the panel has no such name, use ${g.second}.`, ...(k.id === 'wool' ? ['wool'] : [])]] : []), ...(s.soil === 'heavy' ? [S.level] : []), ...(rinse ? [rinse] : [])] }, last);
    // The one warning that must not be missed comes with the plan. Then where the pages differ.
    const own = k.id === 'down' && m && (m.cycles.never || {}).shell ? S.downwet : null, warn = oil ? S.oilno : own || k.warn || (s.label === 'none' ? null : bans[0] || null), note = oil ? S.oildiff : s.label === 'none' ? S.nolabelm : k.note || null;
    return { ...b, set: g, dry, steps, warn, note, bans };
  }

  // Which clothes a sentence means. Only used when it asks how to wash something.
  const HOW = /怎么洗|如何洗|咋洗|怎样洗|能(?:不能)?(?:机洗|水洗|放洗衣机)|用什么(?:程序|水温|模式)|洗.{0,8}(?:用|选)(?:什么|哪个)|\b(?:how (?:do|should|can|to)\b.{0,20}\bwash|can i (?:machine )?wash|(?:what|which) (?:cycle|setting|temperature)|wash(?:ing)? instructions?)\b/i;
  const WORDS = { suit: /西装|西服|\bsuits?\b|blazer/i, shell: /冲锋衣|雨衣|防水|gore.?tex|rain (?:jacket|shell|coat)|waterproof/i, quilt: /被子|棉被|羽绒被|毯子|毛毯|comforter|duvet(?! cover)|quilt|blanket/i, down: /羽绒|down (?:jacket|coat|vest)|puffer/i, wool: /羊毛|羊绒|毛衣|wool|cashmere|sweater/i, silk: /真丝|丝绸|丝巾|\bsilk/i, bras: /文胸|胸罩|内衣(?!裤)|蕾丝|\bbras?\b|lace|lingerie/i, denim: /牛仔|\bjeans?\b|denim/i, sport: /运动|瑜伽|速干|健身|activewear|workout|leggings?|gym clothes|sportswear/i, baby: /宝宝|婴儿|孩子的衣服|\bbab(?:y|ies)\b|infant|onesie/i, towels: /毛巾|浴巾|浴袍|towels?/i, sheets: /床单|被套|枕套|床品|sheets?\b|pillow ?cases?|duvet cover/i, under: /内裤|袜子|underwear|socks?\b|boxers|panties/i, shirts: /衬衫|衬衣|西裤|dress shirts?|slacks|blouse/i, daily: /T ?恤|卫衣|衣服|t-?shirts?|\bshirts?\b|\btees?\b|hoodie|clothes|laundry/i };
  const hear = q => { q = String(q || ''); if (!HOW.test(q)) return null; const id = Object.keys(WORDS).find(k => WORDS[k].test(q)); return id === 'daily' && !/T ?恤|卫衣|shirt|tee|hoodie/i.test(q) ? 'any' : id || null; };
  // The address: #washers/care, or #washers/care/wool. Nothing else about the answers is put there.
  const AT = '#washers/care', read = h => { const m = /^#washers\/care(?:\/([a-z]+))?$/.exec(String(h || '')); return m ? kindOf(m[1]) ? m[1] : 'any' : null; }, make = id => AT + (kindOf(id) ? '/' + id : '');

  const api = { D, LABEL, SOIL, kindOf, washers, washerOf, fresh, way, asks, left, settings, plan, hear, read, make };
  if (node) module.exports = api; else root.AtlasCare = api;
})(typeof self !== 'undefined' ? self : this);
