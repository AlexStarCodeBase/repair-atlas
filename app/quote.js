// "Is this quote fair?", for brakes (front, rear with discs or drums, or both axles at once: r.side), and with cars-quote.js for a 12-volt battery, the air conditioning, the alternator, the starter, tires and shocks (r.kind): what the reader's words already say (amount, parts, what the shop showed), what is still missing, and the
// words to ask the shop for it in English, Spanish and Chinese. read, asks and message are the rules, with no page code; draw() is the card in the answer panel.
// No verdict on the price and none on the parts: a total alone cannot carry one. An amount nobody gave is unknown, never zero, and two amounts are never added up.
(function (root) {
  const node = typeof module !== 'undefined', M = node ? require('./match.js') : root.AtlasMatch, N = node ? require('./named.js') : root.AtlasNamed, K = node ? require('./decide.js') : root.AtlasDecide, J = node ? require('./cars-quote.js') : root.AtlasCarsQuote;

  // --- the job ---
  const PADS = /\b(brake )?pads?\b|刹车片|刹车皮|煞车皮|来令片|制动片|前片(?=[和跟与加连带、+\/ ]*前?[盘碟])|(?<=(?<!方向|离合|仪表|[底光键硬托压转罗])[盘碟](?:和|跟|与|加|连|带|、|\+|\/| )*)[前后]?片(?![子刻段区])/i, ROTORS = /\b(rotors?|dis[ck]s?)\b|(刹车|煞车|制动)(盘|碟)|碟盘|碟片|片(和|跟|与|加|连|带|、|\+|\/| )*(刹车|前)?(盘|碟)|(?<!方向|离合|仪表|[底光键硬托压转罗])[盘碟](?:和|跟|与|加|连|带|、|\+|\/| )*[前后]?片(?![子刻段区])/i, BRAKES = /\bbrakes?\b|刹车|煞车|制动|[前后]刹/i;
  const FRONT = /\bfronts?\b|前(轮|面|边|轴|桥|刹|煞|制动|片|盘|碟|后|左|右)|左右前/i, REAR = /\brears?\b|\bback (brakes?|pads?|rotors?|axle|wheels?|ones)\b|\b(all (four|4)|both axles|four wheels)\b|后(轮|面|边|轴|桥|刹|煞|制动|片|盘|碟)|前后|四个?轮|四个都/i;
  const SHOP = /\b(quot\w+|estimates?|wants?|charg(e|es|ing)|ask(s|ing)|shops?|mechanics?|dealers?(hips?)?|garage|they (say|said)|says? i need|told me)\b|报价|要价|开价|修理店|修车店|店里|这家店|师傅|4s|车行|他们(说|要)|收我|让我(换|花)|要我(换|花)|报(?=\s*[$￥¥]?\d)/i;
  const OWN = /\b(myself|diy|install(ing)?|how (do i|to)(?! (?:stop|tell|know|ask|say|talk|avoid|negotiate|decide|respond|judge|make sure|push back|get (?:them|a)))|(bought|ordered)\b[^.,;]{0,20}\b(pads?|rotors?|shoes|drums?|parts)|paid|already (replaced|changed|done))\b|自己(换|装|动手)|怎么换|买了[^，。]{0,8}(片|盘|零件|配件)|已经?(付|换|修)|换过|刚换/i, FIRM = /\b(quot\w+|estimates?|wants?|asking)\b|报价|要价|开价|让我|要我|报(?=\s*[$￥¥]?\d)/i;

  // Rear drums have shoes. "Drum" alone may be a dryer's, so it counts only beside brakes, pads or the word rear shoes.
  const SHOES = /\bshoes?\b|\bdrums?\b|(刹车|制动)(蹄|鼓)|蹄片|鼓刹|鼓式/i, SHOEBOX = /\bbrake shoes?\b|\b(rear|back) (shoes?|drums)\b|\bshoes (and|&) drums?\b|(刹车|制动)(蹄|鼓)|蹄片|鼓刹|鼓式刹/i;
  const PAIR = /\bfronts? ?(?:and|&|\+|\/) ?(?:the )?(?:rears?|backs?)\b|\b(?:rears?|back) ?(?:and|&|\+|\/) ?(?:the )?fronts?\b|\bboth axles\b|\ball (?:four|4)\b(?! (?:front|rear))|\bfour wheels\b|\ball (?:the way )?around\b|前后|四个?轮|四个都/i;
  // An axle that the words leave out of the job: "the rear is fine", "后面不用换". It is not what is quoted.
  const SPARED = /\b(?:the |my )?(?:front|rear|back)s?(?: (?:brake|pads?|rotors?|brakes?|ones|shoes|drums))*(?: (?:are|is|were|was|look\w*|still|all|have|has|can|just))+ (?:fine|ok(?:ay)?|good(?! quality)|great|wait|plenty)\b|\b(?:front|rear|back)s?(?: (?:brake|pads?|rotors?|brakes?|ones))* (?:don'?t|doesn'?t|do not|does not) need\b[^.,;]*|\bnot (?:the )?(?:front|rear|back)s?\b(?: (?:brake|pads?|rotors?|brakes?|ones))*|(?:前|后)(?:面|轮|边|刹车?|片|盘|的)*(?:还|都|也|暂时|目前|先)*(?:没问题|正常|还好|挺好|很好|不用|不换|没事|够厚|以后再说)(?:换|动|修)?|(?:不用|不需要|不|没说要?)换(?:前|后)(?:面|轮|边|刹车?|片|盘|的)*/gi;
  const spare = s => s.replace(SPARED, ' ');

  // "换盘" and "换片" on their own name the part only in a sentence that is about brakes anyway.
  const DISC = /换(?:掉|了|前|左右|左|右|两个?|两边|新|的)*(?:盘(?!子)|碟)|(?:盘|碟)(?:也|都)*要换|片和?盘/, PADONLY = /换(?:掉|了|前|左右|新|的)*(?:片|皮)|(?:片|皮)(?:也|都)*要换/;
  const parts = s => { const zh = PADS.test(s) || ROTORS.test(s) || BRAKES.test(s); return [PADS.test(s) || zh && PADONLY.test(s), ROTORS.test(s) || zh && DISC.test(s)]; };

  // --- the amounts ---
  const NUM = '(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:\\.\\d{1,2})?)', UNIT = '(?!\\s*(?:mm|cm|毫米|厘米|miles?|mi\\b|k?m\\b|英里|公里|年|月|天|号|款|%|percent|psi|years?|months?|weeks?|days?|hours?|小时|个|片|pads?|rotors?|/\\s?\\d))';
  const CUR = [[/mx/i, 'MX$'], [/^(c|ca|cad)\s?\$?$|加元|加币/i, 'C$'], [/^(a|au|aud)\s?\$?$|澳元/i, 'A$'], [/€|eur/i, '€'], [/£|gbp/i, '£'], [/[¥￥]|rmb|人民币/i, '¥'], [/\$|usd|dollars?|bucks|美元|美金|美刀|刀/i, '$']], curOf = s => { const x = s && CUR.find(([re]) => re.test(s.trim())); return x ? x[1] : null; };
  const SIGN = '((?:us|ca?|au?)?\\$|[€£¥￥])', WORD = '(us dollars?|dollars?|bucks|usd|cad|aud|eur|gbp|rmb|美元|美金|美刀|刀|加元|加币|澳元|人民币|块钱?|元|mxn|pesos)';
  const TO = '(?:\\s?(?:-|–|—|~|to|到|至)\\s?(?:' + SIGN + ')?\\s?' + NUM + ')?';
  // [pattern, where the sign stands, the number, a second number of a range]
  const FORMS = [[new RegExp('(?<![a-z])' + SIGN + '\\s?' + NUM + '(k\\b)?' + TO, 'gi'), 1, 2, 3, 5], [new RegExp('(?<![\\d$€£¥￥a-z-])(?<!\\d[.,])' + NUM + '(k)?' + TO.replace(SIGN, '(x{0})') + '\\s?' + WORD, 'gi'), 5, 1, 2, 4],
    [new RegExp('(?:\\bquot\\w+(?: me)?|\\bwants?|\\basking(?: for)?|\\bcharg\\w+(?: me)?|\\bestimate(?: is| of)?|\\bprice(?: is)?|\\bcosts?|\\bfor|\\btotal(?: is| of)?|报价(?:是|为)?|开价|要价|价格是?|总共|一共|合计|要我?|收我?)\\s*(?:about |around |大概|大约|差不多|约)?' + NUM + '(?![\\d,.]*\\d)' + UNIT + '(k\\b)?', 'gi'), 0, 1, 2, 0]];
  // The amounts in the order they stand, each once: { n, cur }. cur = null when the words do not say which money it is ("950 块").
  function amounts(q) {
    let s = String(q || '').replace(/[，]/g, ',').replace(/\s+/g, ' '); const year = N.year(q), out = [];
    for (const [re, sign, at, k, to] of FORMS) s = s.replace(re, (...a) => {
      const all = a[0], n = x => K.amount(x), v = n(a[at]), at0 = a.find((x, i) => i && typeof x === 'number'), cur = sign ? curOf(a[sign]) : null; if (v === null || !sign && (v < 20 || v === year || /^(19|20)\d\d$/.test(a[at]) && N.year('a ' + a[at] + s.slice(at0 + all.length, at0 + all.length + 30)))) return all;
      out.push({ n: k && a[k] ? v * 1000 : v, cur, at: at0 }); if (to && a[to]) out.push({ n: n(a[to]), cur, at: at0 + 1 }); return ' '.repeat(all.length);
    });
    return out.sort((a, b) => a.at - b.at).filter((x, i, l) => l.findIndex(y => y.n === x.n) === i).map(({ n, cur }) => ({ n, cur }));
  }

  // --- what the shop already gave, as the reader tells it: in whole sentences or in the short words of a work order ("front pads 4 mm, labor $300, parts $650") ---
  const NOT = /\b(no|not|never|without|didn'?t|did not|doesn'?t|won'?t|wouldn'?t|haven'?t|hasn'?t|isn'?t|refus\w+|don'?t|can'?t)\b|没|未|不(肯|说|给|告诉|清楚|知道)|拒绝/i, GAVE = /\b(gave|given|provided|showed|shown|sent|have|has|got|told|says?|said|includes?|with|measured|listed|are|is|at)\b|给了?|提供|写了|列了|说|有|是|剩|还有|只有/i;
  const THICK = /\b(thickness|measure\w*)\b|厚度|厚/i, WHY = /\b(why|reasons?|warped|scored|grooves?|grooved|lip|below (the )?(minimum|min|spec)|under (the )?(minimum|min|spec)|rusted|cracked|(rotor|disc) (measurements?|results?|test|inspection))\b|理由|原因|依据|为什么|为何|有沟|沟槽|变形|翘曲|低于|最小厚度|检测结果|锈(蚀|了)/i, ITEMS = /\b(itemi[sz]ed|breakdown|broken? (it |this |them )?down|(listed|separate[ds]?|split|lists|showed|shows) (the |out )*parts and labou?r)\b|明细|分项|分开(列|写)|拆分/i;
  const FOUND = /\b(warped|scored|grooved|cracked|rusted|(below|under) (the )?(minimum|min|spec))\b|有沟|沟槽|变形|翘曲|低于(最小|标准|极限)|锈(蚀|了)|开裂/i;   // what was seen on the rotor, even in the two words of a work order
  // Every measurement with the part and the wheel it belongs to: the nearest name in its own clause, or else the one spoken of last. A figure for new parts or for the
  // limit is not what was measured. { part: 'pads', 'shoes', 'rotors' or null, side: 'front', 'rear', 'all' or null, text }
  const MM = /(不到|不足|低于|大约|大概|约|只剩|只有|剩下?|under|below|about|around|only|less than|barely)?\s*(\d+(?:\.\d+)?\s?(?:mm|毫米|millimet(?:er|re)s?)\b|\d+(?:\.\d+)?\s?毫米|\d{1,2}\/32(?:nds?|"|\s?inch)?)/gi, SPEC = /\b(min(imum)?|spec\w*|limit|new|brand.new|discard|should|at least|supposed|recommend\w*|how (thin|thick)|when|until)\b|最小|最低|极限|标准|规定|规格|要求|全新|新的?(刹车)?[片盘]|应该|至少|多厚|到了?多少/i;
  function measures(q) {
    const out = []; let part = null, side = null;
    for (const c of String(q || '').split(/[;!?。；！？\n，、]|[.,](?!\d)|\b(?:but|while)\b|但是?|不过/i)) {
      const names = [...c.matchAll(/\b(?:pads?)\b|刹车片|刹车皮|制动片|[前后]片|\bshoes?\b|(?:刹车|制动)蹄片?|蹄片|\bdrums?\b|(?:刹车|制动)鼓|\b(?:rotors?|dis[ck]s?)\b|(?:刹车|制动)[盘碟]|碟[盘片]|[前后]盘|\b(?:tires?|tyres?|treads?|belts?)\b|胎|花纹|皮带/gi)].map(m => ({ at: m.index, end: m.index + m[0].length, part: /tire|tyre|tread|belt|胎|花纹|皮带/i.test(m[0]) ? 'other' : /shoe|蹄/i.test(m[0]) ? 'shoes' : /drum|鼓/i.test(m[0]) ? 'drums' : /pad|片(?!盘)|皮/i.test(m[0]) && !/碟/.test(m[0]) ? 'pads' : 'rotors' })), sides = [...c.matchAll(/\bfronts? ?(?:and|&|\+|\/) ?(?:the )?(?:rears?|back)\b|\bboth axles\b|\ball (?:four|4)\b|前后|四个?轮|四个都|\bfronts?\b|\brears?\b|\bback\b|\b[fr][lr]?(?= ?(?:brake )?(?:pads?|rotors?|brakes?)\b)|前|后(?!来)/gi)].map(m => ({ at: m.index, end: m.index + m[0].length, side: PAIR.test(m[0]) ? 'all' : /^r|back|后/i.test(m[0]) ? 'rear' : 'front' }));
      const near = (list, at, end) => list.map(x => [x.end <= at ? at - x.end : (x.at - end) * 1.5 + 2, x]).sort((a, b) => a[0] - b[0]).map(x => x[1])[0];
      for (const m of c.matchAll(MM)) {
        const at = m.index, end = at + m[0].length, p = near(names, at, end), w = near(sides, at, end), before = c.slice(0, at);
        if (/(?:\bnot|n't|不是|并非)\s*$/i.test(before) || SPEC.test(c.slice(Math.max(0, at - 26), at)) || SPEC.test(c.slice(end, end + 12))) continue;
        const hand = /(\bleft|\bright|\binner|\bouter|左|右|内侧?|外侧?)[^\d，。,]{0,8}$/i.exec(before), how = m[1] && !/^(只剩|只有|剩|only|barely)/i.test(m[1]) ? m[1] + (/[a-z]/i.test(m[1]) ? ' ' : '') : '';
        out.push({ part: p ? p.part : part, side: w ? w.side : side, text: (hand ? hand[1] + ' ' : '') + how + m[2].trim() });
      }
      if (names.length) part = names.at(-1).part; if (sides.length) side = sides.at(-1).side;
    }
    return out;
  }
  // Labor and parts, each with an amount of its own: { labor, parts } (null = that one was not given) or null. "$950 for parts and labor" is one total and no breakdown.
  function split(q) {
    const s = String(q || '').replace(/，/g, ',').replace(/\s+/g, ' '), A = '(?:us)?[$€£¥￥]?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:\\.\\d{1,2})?)(?![\\d%]|\\s?(?:mm|毫米|hours?|hrs?|小时|个))', MID = '\\s*(?:cost|costs|is|are|was|were|at|of|for|:|：|=|-|费|费用|是|为|要|收|合计|共)?\\s*(?:is |was |about |约)?', L = '(?:labou?r|人工|工时|工钱|手工)', P = '(?:(?<!brake )parts|materials?|零件|配件|材料)';
    const one = w => { const a = new RegExp(w + MID + A, 'i').exec(s), b = new RegExp(A + '\\s*(?:dollars?|美元|美金|块钱?|元)?\\s*(?:in |for |of |的)?\\s*(?:the )?' + w, 'i').exec(s); return a && b ? (a.index <= b.index && !/^[^,.;]*\d/.test(s.slice(0, a.index).split(/[.;。；]/).pop()) ? a[1] : b.index < a.index ? b[1] : a[1]) : a ? a[1] : b ? b[1] : null; };
    const labor = K.amount(one(L) || ''), part = K.amount(one(P) || ''); return /(?:parts|materials?|零件|配件|材料)费?\s*(?:and|&|\+|和|加|跟|、)\s*(?:labou?r|人工|工时)|(?:labou?r|人工|工时)费?\s*(?:and|&|\+|和|加|跟|、)\s*(?:parts|materials?|零件|配件|材料)/i.test(s) && (labor === null || part === null) || labor === null && part === null ? null : labor === part && amounts(q).length < 2 ? { labor, parts: null } : { labor, parts: part };
  }
  // side = the axle the quote is for (nothing = the front). A quote for both has a thickness for each: thick is the front, thickr the rear. What is said of the other axle does not count,
  // and on a quote for both, a figure or a reason that names one axle leaves the other one open.
  function told(q, job, side, axle) {
    if (J && J.ITEM[job]) return J.told(q, job, amounts);
    const both = side === 'all', at = side || 'front', of = axle || { front: job, rear: job }, r = both ? { thick: null, thickr: null, why: null, items: null } : { thick: null, why: null, items: null }, all = String(q || ''), half = {}; let on = null;
    for (const c of all.split(/[.;!?。；！？\n]+(?!\d)|,(?!\d)|，|\bbut\b|\band (?=didn|no |not |never)|但是?|不过/i)) {
      const f = FRONT.test(c), b = REAR.test(c); if (f || b) on = f && b || PAIR.test(c) ? 'all' : b ? 'rear' : 'front'; const mine = both || !on || on === 'all' || on === at;
      const no = NOT.test(c), yes = !no && GAVE.test(c), rot = ROTORS.test(c.replace(/刹车片|pads?/gi, ' ')) || DISC.test(c);
      if (mine && WHY.test(c) && (rot || !THICK.test(c)) && (no || yes || rot && FOUND.test(c)) && !(/为什么|\bwhy\b/i.test(c) && !no)) { const w = no ? false : (/(理由|原因|依据|reasons?|results?|检测结果|inspection|test)/i.test(c) ? '' : (c.split(/\band\b/i).find(x => WHY.test(x)) || c).trim().slice(0, 80)); if (both && w !== false && (on === 'front' || on === 'rear')) half[on] = w; else r.why = w; }
      if (mine && THICK.test(c) && !(rot && !PADS.test(c) && job !== 'rotors') && (no || yes)) { const v = no ? false : ''; if (!both || on !== 'rear') r.thick = v; if (both && on !== 'front') r.thickr = v; }
      if (ITEMS.test(c) && (no || yes)) r.items = no ? false : '';
    }
    if (r.why === null && half.front !== undefined && half.rear !== undefined) r.why = [half.front, half.rear].filter(Boolean).join('; ').slice(0, 80);
    // A figure that was read off the part counts as given, however short the note is. On a quote for rotors alone it is the rotors' own thickness that is asked for, and on drums that of the shoes.
    const list = measures(all), got = s => { const want = of[s] === 'rotors' ? 'rotors' : of[s] === 'drum' ? 'shoes' : 'pads'; return [...new Set(list.filter(m => (both ? m.side === s || m.side === 'all' : !m.side || m.side === s || m.side === 'all') && (m.part || want) === want).map(m => m.text))].slice(0, 4); };
    for (const [k, g] of both ? [['thick', got('front')], ['thickr', got('rear')]] : [['thick', got(at)]]) if (g.length) r[k] = g.join(/[\u4e00-\u9fff]/.test(g.join()) ? '，' : ', ');
    const w = split(all); if (w && w.labor !== null && w.parts !== null) r.items = ''; return r;
  }

  // --- signs that the brakes may not hold. Then the car should not be driven, and the price can wait. ---
  const WORN = /\bgrind(s|ing)?\b(?! (the |down )?(rotors?|dis[ck]s?))|\bmetal[- ]?(on|to|against)[- ]?metal\b|\b(metal\w*|scraping) (noise|sound|scrap\w*|grind\w*)|\bscraping\b|\b(worn|down) (down )?to (the )?(metal|backing)|\b(pedal|brakes?)\b[^.,;]{0,24}\b(soft|spongy|mushy|squishy|sinks?|sinking|fad(es?|ing)|weak)\b|\b(soft|spongy|mushy|sinking|low) (brake )?(pedal|brakes)\b|\b(longer|more distance|farther|further) to stop\b|\b(barely|hardly|won'?t|doesn'?t|does not|will not|can'?t|cannot) (really |even )?(stop|brake|slow)(s|ing)?\b(?! (calling|texting|push\w*|ask\w*|talk\w*))|\b(forever|ages|a long time|so long) to (stop|slow)\b|\bred (brake )?(warning )?light\b|\bbrake (warning )?light (is |came |stays |just came )*on\b|\bbrake fluid (is )?(leak\w*|low)|\bleak\w* brake fluid|踏板[^，。,.]{0,8}(软|下沉|沉下去|到底|没力|变低)|刹车[^，。,.]{0,8}(发软|变软|太软|越来越软|没劲|没力|变弱|不灵|失灵)|金属[^，。,.]{0,4}(声|响)|磨金属|铁磨铁|磨到(底|铁|金属)|(刹车|制动)(警告|故障)?灯[^，。,.]{0,5}亮|红灯[^，。,.]{0,4}亮|(刹车|制动)距离[^，。,.]{0,5}(长|远)|(漏|少)(了)?(刹车油|制动液)|(刹车油|制动液)[^，。,.]{0,4}(漏|少)/gi;
  const DENY = /\b(no|not|without|never|isn'?t|aren'?t|don'?t|doesn'?t|didn'?t|nothing)( (any|really|hear|heard|hearing|feel|have|a|the|is|are|it|there|brake|signs? of|ever))*\s*$|(没有?|不|无|未|并没)(听到|听见|任何|什么|出现|觉得|有|感觉)*$/i;
  const UNLIKE = /(?<!有)(?:没有?|未|不)(?:会|觉得|感觉|感到)*(?:失灵|不灵|变弱|[变发偏]?软|下沉|变低|亮)$|(?:\bnot|n't)(?: really| too| at all)? (?:soft|spongy|mushy|squishy|weak|sinking|fading)$/i;   // the sign itself is denied inside the words that name it
  const signs = s => { const q = M.plain(String(s || '')); for (const m of q.matchAll(WORN)) if (!UNLIKE.test(m[0]) && !DENY.test(q.slice(0, m.index)) && !/^[^，。,.;]{0,24}(正常|没问题|\bfine\b|\bnormal\b)/i.test(q.slice(m.index).replace(/^.*?(软|soft)/i, ''))) return true; return false; };

  // Nobody can list every way of saying that a car does not stop. So it is read the other way round: from a quote are taken the words that say all is well (sound, in cars-kb.js),
  // the noises, and the ordinary ways to name brakes as a job, a part or a check. If what is left still speaks of the brakes, the pedal, the speed or stopping, or calls for
  // help, the page asks whether it is dangerous before it shows any price. A new figure of speech for a failure therefore ends in that question, never on the card.
  const EARLY = /\bstop(ped|ping|s)? (calling|texting|emailing|pushing|pressuring|asking|bugging|by|at the (shop|dealer\w*|garage)|in|them|him|her|the shop|overpaying|paying|getting)\b|\b(one|full|non)[- ]stop\b|\bstop[- ]and[- ]go\b|\bpedal (covers?|rubbers?)\b|\b(rolled|roll|rolling) (into|in with) (the |another )?(price|quote|bill|total)\b|\b(move|moving|go|going) (forward|ahead|with)\b|踩(坑|雷|空的?价)|停车[场位]|停[在放着]|停业|脚垫|踏板(套|垫|胶)|润滑|滑块|滑动销|滑轨|速度(快|慢)?(换|修|出)|冲(着|洗|高|突)|往前(推|约|排)/gi;
  const NOISE = /\b(squeak\w*|squeal\w*|squ\w+ (noise|sound)|nois\w*|chirp\w*|click\w*|vibrat\w*|shak\w*|shudder\w*|puls\w*|judder\w*|wobbl\w*|hum\w*)\b|响|声|吱|叫|抖|震|振|晃/i, LOSS = /\b(no|not|never|barely|hardly|longer|farther|soft|spongy|floor|sink\w*|fail\w*|weak\w*|slid\w*|skid\w*|gone|nothing)\b|n't\b|不|没|软|到底|沉|空|溜|滑|失|冲/i;
  const END = '(?=\\s*(?:$|[.,;:!?()/&+-]|\\$|\\d|(?:on|for|in|at|and|or|from|with|of|only|this|today|too|please|plus|as|by|before|after|around|about|now|soon|done|quote\\w*|is it|is that|is this)\\b))', SIDE = '(?:the|my|our|your|these|new|both|and|front|rear|back|all|four|4|disc|drum|full|complete|some|just|only|car(?:\'s)?|vehicle(?:\'s)?)';
  const JOBS = [
    // brakes as part of a longer name: "brake job", "brake inspection", "刹车油", "刹车检查"
    new RegExp('\\b(?:' + SIDE + ' )*brakes? (?:pads?|rotors?|dis[ck]s?|jobs?|work|services?|servicing|quotes?|estimates?|pric\\w+|costs?|repairs?|replace\\w*|kits?|sets?|parts?|shops?|places?|fluid|flush|inspections?|checks?|check-?up|lines?|hoses?|calipers?|dust|shoes?|cleaner|hardware|upgrades?|bills?|invoices?|specialists?|center|components?|maintenance|package|special|deal|coupon|wear|life|thickness|measurements?)\\b', 'gi'),
    /(刹车|制动|脚刹|煞车)(系统)?(片|盘|碟|皮|油|液|灯|管路?|线|卡钳|分泵|总泵|配件|零件|报价|保养|检查|检测|维修|费用|价格|套装|磨损|厚度|项目|工时|套餐|店|这块|方面|部分|活儿?)(?!.{0,3}(失|没用|没反应|不行|漏))/g,
    /(前|后|轮)*鼓(式)?(刹车?|制动)(片|器)?|(刹车|制动)?蹄片?|(刹车|制动)鼓/g,
    /\b(?:(?:the|my|all|front|rear|back|four|4|both|and|drum|disc) )+brakes?(?=,? ?(?:quot\w+|estimates?|\$ ?\d|for \$|the shop (?:says|wants|quoted)))/gi,
    // what one does to them or pays for them, up to the end of the phrase: "replace the front brakes", "换前刹车", "检查刹车"
    new RegExp('\\b(?:for|replac\\w+|chang\\w+|do|doing|did|done|redo\\w*|fix\\w*|install\\w*|need\\w*|get\\w*|want\\w*|check\\w*|inspect\\w*|measur\\w+|test\\w*|servic\\w+|look\\w* (?:at|over)|quot\\w+(?: \\w+)?(?: for| on)?|about|of) (?:' + SIDE + ' )*brakes?' + END, 'gi'),
    /(换|修|做|检查|检测|看看?|弄|更换|保养|测|报|问)(了|过|一下|一?下|前|后|左右|新|的|整套|全套|两个|四个|副|套|我的?|车的?)*(刹车|制动|脚刹|煞车)(?=[，。,.？?！!、\s]|$|的?(时候)?(报价|多少|要|吗|么|呢|吧|花|大概|需要|费|贵|值|和|跟|加))/g,
    // brakes named beside another job in the same price: "new tires and front brakes", "轮胎和刹车"
    new RegExp('(?<=\\b(?:t[iy]res?|struts?|shocks?|alternator|starter|battery|a\\/?c|plugs|pump|bearings?|fluid|flush|converter|axles?|belt|radiator|gasket|joints?|arms?|transmission|alignment|cleaning)\\s*(?:, and|,|and|&|\\+|plus|with)\\s*(?:' + SIDE + ' )*)\\bbrakes?' + END, 'gi'),
    /(?<=(轮胎|车胎|减震器?|减振器?|避震器?|电瓶|电池|发电机|[起启]动机|空调|火花塞|水泵|轴承|变速箱油|三元|催化器|半轴|皮带|水箱|缸垫|变速箱|油泵|球头|摆臂|冷却液|防冻液|喷油嘴|定位)(和|跟|与|加|、|以及|还有|带)(前|后|四轮|四个)*)(刹车|制动|煞车)(?=[，。,.？?！!、\s]|$|的?报价|一共|总共|总价|[\d$￥¥])/g,
    // what the shop or the reader says of their state, when it is about wear and age: "brakes are at 20%", "front brakes are worn", "were replaced 3 years ago"
    /\b(front |rear |my |the |all )*brakes? (are|is|were|was|look\w*|have|has|had|got)( (been|a bit|little|getting|pretty|quite|almost|about|only|really|also|still|just|down to|at|last|recently|both|all))* (worn( down| out)?|thin(ning)?|due|low|old|original|new|rusty|dusty|dirty|replaced|changed|checked|inspected|measured|serviced|done|next|\d+ ?(%|percent|mm|\/32)|(\d+|three|two|four|five) (years?|months?|miles?))(?!\w)/gi,
    /(前|后|前后|四轮)(刹车|制动|煞车|刹)(?=[，。,.？?！!、\s]|$|报价|总价|多少|要(?!命)|[\d$￥¥一两三四五六七八九]|需要|大概|花|费|贵|值|都?该换|都?要换|薄|磨|旧)/g, /(刹车|制动|煞车)(都|也|已经|有点|比较|快)*(薄|磨损|磨薄|旧|老|该换|要换|到期|到寿命|换过|检查过|保养过|是(原厂|新|去年|前年)[^，。,.]{0,3})(了|的)?/g
  ];
  const QUIETER = /(刹车|制动)?(也|都|从来|完全)*(不|没有?)(响|叫|抖|吱|跑偏|异响|声音|噪音|抖动)(了)?([，,、]?(也|都)?(不|没有?)(响|叫|抖|吱|跑偏|异响|声音|噪音|抖动))*|\b(the |my )?brakes? (don't|do not|doesn't|never|aren't|are not) (squeak|squeal|shake|vibrate|grind|noisy|make (any )?noise)\w*(,? (or|and|nor) (squeak|squeal|shake|vibrate|grind|noisy)\w*)*/gi;
  const LEFT = /\b(brak(e|es|ed|ing)|pedal|foot|feet|decelerat\w*|accelerat\w*|slow(s|ed|ing|er)?|stop(s|ped|ping)?|speed(s|ing)?|speedometer|momentum|downhill|skid\w*|slid\w*|glid\w*|coast(s|ed|ing)?|(still|keeps?|just|already) (going|moving|rolling|sailing|flying)|roll(s|ed|ing)?|lurch\w*|surg(e|es|ing)|faster|crash\w*|(almost|nearly) (hit|rear)|911)\b|\b(come|came|coming|comes) to (rest|a (halt|stop))\b|\b(curb|ditch|guard ?rail|garage door|wall)\b|\bhelp\s*!|刹|制动|煞|踏板|踩|脚|[车时]速|速度|[减加]速|停|溜|滑|下坡|失控|失灵|往前|[直乱猛还]冲|冲[过向出下]|追尾|撞|救命/i;
  // The question without what is ordinary in a quote.
  const bared = sound => { const s = (J ? J.calm(String(sound || '')) : String(sound || '')).replace(EARLY, ' ').replace(QUIETER, ' ').split(/(?<=[.;!?。；！？，,](?!\d))/).filter(c => !(NOISE.test(c) && !LOSS.test(c))).join(' '); return JOBS.reduce((t, re) => t.replace(re, ' '), s); };
  const drift = sound => LEFT.test(bared(sound));

  // What is quoted, without the notes beside it: a measurement of another wheel, or work done long ago, says nothing about which brakes this quote is for.
  const PAST = /换过|去年|前年|上次|之前换|\b(last (year|time)|(years?|months?) ago|already (replaced|changed|did|done)|previously)\b/i, jobOf = s => { const all = s.split(/[;!?。；！？\n，]|[.,](?!\d)/), on = all.filter(c => !((/\d\s?(mm|毫米)|\d\/32/i.test(c) || PAST.test(c)) && !amounts(c).length && !FIRM.test(c))); return on.length ? on.join(' ; ') : s; };
  // A quote for one of the other jobs (kind: 'battery' or 'ac'), or else for brakes, or null.
  const read = q => J && J.read(q, M.plain(String(q || '')), SHOP, amounts) || brakes(q);
  // Which axle: 'front', 'rear', 'all' or null (not said). A note about a wheel counts only where the quote itself names none.
  function sideOf(s) { const on = jobOf(s), of = x => PAIR.test(x) || FRONT.test(x) && REAR.test(x) ? 'all' : REAR.test(x) ? 'rear' : FRONT.test(x) ? 'front' : null, a = of(on), b = a || of(s); return a || (b === 'all' ? null : b); }
  // The parts of each axle on a quote for both. A part goes with the axle named before it ("front pads and rotors, rear pads"), or after it where the words end in an axle ("pads front, rotors rear").
  const TOKEN = new RegExp('(' + PAIR.source + ')|(\\bfronts?\\b|前)|(\\b(?:rears?|back)\\b|(?<![以之然最])后(?!来))|(\\bshoes?\\b|\\bdrums?\\b|蹄片?|鼓)|(\\bpads?\\b|(?<![底名照卡])片|刹车皮)|(\\b(?:rotors?|dis[ck]s?)\\b|(?<![底向表键光轮])盘|碟)|(\\bbrakes?\\b|刹|制动|煞车)', 'gi');
  function axles(s, same) {
    const t = [...jobOf(s).matchAll(TOKEN)].map(m => m[1] ? 'all' : m[2] ? 'front' : m[3] ? 'rear' : m[4] ? 'D' : m[5] ? 'P' : m[6] ? 'R' : 'B'), side = x => x.length > 1, core = t.filter(x => x !== 'B'), out = { front: new Set(), rear: new Set() }, late = core.length && !side(core[0]) && side(core.at(-1)); let on = 'all';
    for (const x of late ? [...t].reverse() : t) { if (side(x)) on = x; else for (const k of on === 'all' ? ['front', 'rear'] : [on]) out[k].add(x); }
    const name = (x, k) => x.has('P') && x.has('R') ? 'both' : x.has('P') ? 'pads' : x.has('R') ? 'rotors' : x.has('D') && k === 'rear' ? 'drum' : x.has('B') || x.has('D') ? 'brakes' : null, f = name(out.front, 'front'), r = name(out.rear, 'rear'); return { front: f || r && r !== 'drum' && r || same, rear: r || f || same };
  }
  // null = not a quote for brakes. { front: true or null (the axle was not said), side, parts: 'both', 'pads', 'rotors', 'drum' (rear shoes and drums) or 'brakes', axle: { front, rear } on both axles,
  // amounts, told, by: what the shop gave for each axle that may still be picked }.
  function brakes(q) {
    const s = spare(M.plain(String(q || ''))), [pads, rotors] = parts(s), shoes = SHOES.test(s) && (BRAKES.test(s) || pads || SHOEBOX.test(s)); if (!pads && !rotors && !shoes && !BRAKES.test(s)) return null;
    const sums = amounts(q); if (!SHOP.test(s) && !(sums.length && !OWN.test(s)) || OWN.test(s) && !FIRM.test(s) || STILL.test(s) && NOISE.test(s)) return null;
    const said = sideOf(s), side = said || (shoes && !pads && !rotors ? 'rear' : null); if (!pads && !rotors && !(side && (sums.length || shoes))) return null;
    const job = pads && rotors ? 'both' : pads ? 'pads' : rotors ? 'rotors' : shoes && side === 'rear' ? 'drum' : 'brakes', axle = side === 'all' ? axles(s, job) : null;
    return { front: side ? true : null, side, parts: job, ...(axle ? { axle } : {}), amounts: sums, told: told(q, job, side, axle), ...(side ? {} : { by: Object.fromEntries(['front', 'rear', 'all'].map(k => [k, told(q, job, k)])) }), work: split(q) };
  }
  const STILL = /(?:[换修做][了好完过]|花了)[^。.]{0,16}(?:还是|仍|又)/;   // done, and the noise is still there: that is a fault to look for, not a quote
  // Who quoted: a letter, a number, a well-known name or the kind of shop. null = not said. 'other' = said to be another one.
  const WHO = [[/\b(another|other|different|second|third|next) (shop|place|dealer\w*|garage|mechanic|quote|estimate|store)\b|\b(shop|place|garage|quote|estimate) (two|three|2|3)\b|另外?(的)?一?(家|个|份|间)|第[二三]\s?(家|份|个)|别的店|换(了)?一家|[乙丙]店/i, () => 'other'], [/\b(?:shop|garage|dealer|place|quote) ([a-e]|\d)\b(?! ?(?:mm|%))/i, m => m[1].toLowerCase()], [/([A-Ea-e甲])\s?(?:店|家|厂)/, m => m[1].toLowerCase()],
    [/\b(midas|firestone|pep ?boys|jiffy lube|meineke|monro|goodyear|walmart|costco|sears|les schwab|ntb|valvoline|mavis|just brakes|brakes plus|big o|discount tire|autozone)\b/i, m => m[1].toLowerCase().replace(/\s/g, '')], [/\bdealer(ship)?s?\b|4s店?|经销商/i, () => 'dealer'], [/\b(independent|local) (shop|garage|mechanic)\b|路边店|私人店/i, () => 'independent']];
  // A shop by its own name: "松林店报价", "Pine Grove Auto wants". Words for any shop, such as "修理店" or "the garage", name none.
  const NAMED = /(?:^|[^\u4e00-\u9fff]|[去在到是给问从找让被说和跟与])([\u4e00-\u9fff]{2,6}?)的?(?:修理|修车|汽修|维修|快修|汽车)?店(?!里)/, ANYSHOP = /[家个们到去在回进送来说]$|^(?:这|那|该|本|原|同|别|其他|另|哪|某)|修理|修车|维修|汽修|快修|汽车|轮胎|零件|配件|专卖|直营|连锁|旗舰|路边|私人|独立|附近|便宜|刹车|电瓶|空调|保养|美容|小|大|新|老|旧/, SIGNED = /\b([A-Z][\w'’&]+(?: [A-Z][\w'’&]+){0,2}) (?:Auto(?:motive)?|Garage|Motors|Tires?)\b/, ANYNAME = /^(?:the|my|our|a|an|this|that|another|other|local|front|rear|new|all|any|your)$/i;
  const named = q => { const z = NAMED.exec(q), e = SIGNED.exec(q), zh = z && z[1].replace(/^.*[片盘碟去在到是给问从找让被说](?=[\u4e00-\u9fff]{2})/, ''), en = e && e[1].replace(/^(?:the|at|my|our) /i, ''); return zh && zh.length > 1 && !ANYSHOP.test(zh) ? zh : en && !ANYNAME.test(en) ? en.toLowerCase() : null; };
  const who = q => { for (const [re, f] of WHO) { const m = re.exec(q); if (m) return f(m); } return named(String(q || '')); };
  // Two shops, by what the words call them. A longer form of one name ("去松林" and "松林") is no second shop.
  const apart = (a, b) => a === 'other' || !!a && !!b && a !== b && !(a.length > 1 && b.length > 1 && (a.endsWith(b) || b.endsWith(a)));
  // The amounts that are neither the labor nor the parts of the same words.
  const totals = (q, w = split(q)) => amounts(q).filter(a => !w || a.n !== w.labor && a.n !== w.parts);
  // Two quotes in one question, each with a total of its own and told apart by the shop: the words of each, or null. What stands before the first one (the car) goes with both.
  function quotes(q) {
    const out = [], whole = x => { const p = parts(x), y = totals(x).length; return y === 1 && p[0] && p[1] && SHOP.test(x); }; let lead = '';
    for (const c of String(q || '').match(/[^.;!?。；！？\n]+(?:[.](?=\d)[^.;!?。；！？\n]+)*[.;!?。；！？\n]*/g) || []) for (const x of c.split(/(?<=[,，]\s?)(?=[^,，]*(?:\bshop [a-e]\b|\banother\b|\bthe (?:other|second)\b|\bdealer|另|第二|[A-Ea-e乙]\s?店))/i)) {
      const id = who(x), last = out.at(-1); if (id && totals(x).length && (!last || last.id !== id && last.sum)) out.push({ id, sum: true, text: x }); else if (last && whole(x) && whole(last.text) && !totals(x).some(a => totals(last.text).some(b => a.n === b.n))) out.push({ id, sum: true, text: x }); else if (!last && totals(x).length && SHOP.test(x)) out.push({ id: '', sum: true, text: x }); else if (last) last.text += x; else lead += x;
    }
    return out.length > 1 ? out.map(o => (lead.trim() + ' ' + o.text.trim()).trim()) : null;
  }
  // How words typed after "edit" stand to the quote that was on the page (was = read of it, d = its answers, its words): 'adds' = they only add to it; 'own' = a whole quote,
  // which the page asks about unless it is the same one told again (again); 'ask' = they bring an amount, a breakdown or a shop that does not go with it, and only the reader can say; null = something else.
  const ELSEWISE = /\b(tires?|tyres?|tread|engine|battery|alternator|coolant|radiator|transmission|wipers?|headlights?|start(s|ed|ing)?|leak\w*|suspension|struts?|shocks?|a\/?c)\b|胎|机油|电瓶|发动机|变速箱|雨刮|空调|打不着|启动|漏|减震/i;
  function relate(more, was, d, words) {
    if (was.kind) return J.relate(more, was, d, words, { plain: x => M.plain(String(x || '')), amounts, amount: K.amount, who, apart, shop: SHOP });
    const s = M.plain(String(more || '')), w = split(more), full = w && w.labor !== null && w.parts !== null, on1 = d.side || was.side, L = itemsOf({ side: on1 }), t = told(more, was.parts, on1, was.axle), sum = totals(more, w), names = parts(s).some(Boolean), kept = K.amount(d.n), a = who(more), b = who(words);
    if (on1 === 'rear' ? FRONT.test(jobOf(s)) && !REAR.test(s) : on1 !== 'all' && REAR.test(jobOf(s)) && !FRONT.test(s)) return null; if (!s || OWN.test(s) && !FIRM.test(s)) return null;
    if (sum.length && names || apart(a, b) && full && names) return 'own';
    const says = L.some(k => t[k] !== null), on = t.thick !== null || L.length > 3 && t.thickr !== null || t.items !== null || names || /\breplac\w*|\bneed\w*|换/i.test(s) || s.length < 40;
    if (ELSEWISE.test(s) || !(says && on || sum.length && (SHOP.test(s) || s.length < 40))) return null;
    if (apart(a, b) || sum.length && !(kept !== null && sum.some(x => x.n === kept)) && (kept !== null || d.split)) return 'ask';
    if (full && kept !== null && (w.labor + w.parts > kept * 1.005 || w.labor + w.parts < kept * .8)) return 'ask';
    if (full && was.work && was.work.labor !== null && was.work.parts !== null && (w.labor !== was.work.labor || w.parts !== was.work.parts)) return 'ask';
    return 'adds';
  }
  // A whole quote ('own') that is the one before, told again: no other shop, and no total that was not there already. Its answers stay. Any other whole quote is asked about.
  const again = (more, was, d, words) => { const s = was.kind && J.sums(more, amounts), now = s ? s.sum ? [s.sum] : s.rest : totals(more), old = [K.amount(d.n), ...was.amounts.map(a => a.n)]; return !apart(who(more), who(words)) && now.length > 0 && now.every(a => old.includes(a.n)); };
  const burst = (s, parts) => !!J && [['tires', 'tires '], ['bearing', 'wheel bearing: '], ['axle', 'CV axle: '], ['pump', 'water pump: '], ['radiator', 'radiator: '], ['head', 'head gasket: '], ['arms', 'control arm: '], ['cooling', 'coolant flush: '], ['aligning', 'wheel alignment: ']].some(([k, w]) => (parts === 'pack' || String(parts).split('+').includes(k)) && J.unsafe(w + M.plain(String(s || ''))));   // a note on the card of a quote for tires or a wheel bearing
  // A quote for brakes, on any wheel, told together with a sign that they may not hold.
  const unsafe = (q, sound = q) => { const s = M.plain(String(q || '')); if (J && J.unsafe(s) && (SHOP.test(s) || amounts(q).length)) return true; return BRAKES.test(s.replace(PADS, '刹车')) && (SHOP.test(s) || !!amounts(q).length) && signs(sound); };

  // --- the answers on the card. d = { n (as typed), cur, split, side, proof: null, 'yes', 'no' or 'unsure', has: { thick, why, items }, note: { thick, why } } ---
  const ITEM = ['thick', 'why', 'items'], TWO = ['thick', 'thickr', 'why', 'items'], itemsOf = x => x.kind ? J.ITEM[x.parts] : x.side === 'all' ? TWO : ITEM;
  const given = (t, l) => ({ proof: l.some(k => t[k] !== null && t[k] !== false) ? 'yes' : l.some(k => t[k] === false) ? 'no' : null, has: Object.fromEntries(l.map(k => [k, t[k] !== null && t[k] !== false])), note: Object.fromEntries(l.filter(k => k !== 'items').map(k => [k, t[k] || ''])) });
  // The reader says which axle it is: what the shop gave is read again for that one.
  const pick = (d, r, side) => Object.assign(d, { front: true, side }, given(r.by ? r.by[side] : r.told, itemsOf({ side })));
  // The one amount that is neither labor nor parts and is what the two come to: the total, as the reader wrote it.
  const total = r => { if (r.kind) return r.sum; const w = r.work, rest = w && w.labor !== null && w.parts !== null ? r.amounts.filter(a => a.n !== w.labor && a.n !== w.parts) : []; return rest.length === 1 && Math.abs(rest[0].n - w.labor - w.parts) < .01 ? rest[0] : null; };
  function start(r) {
    if (r.kind) { const l = itemsOf(r), t = r.told, one = r.sum, all = new Set(r.amounts.map(a => a.cur)), of = f => Object.fromEntries(l.map(k => [k, f(t[k])])); return { kind: r.kind, parts: r.parts, sees: r.sees, n: one ? String(one.n) : '', cur: one ? one.cur : r.amounts.length ? (all.size === 1 ? [...all][0] : null) : '$', split: r.apart, front: r.front, proof: l.some(k => t[k] !== null && t[k] !== false) ? 'yes' : l.some(k => t[k] === false) ? 'no' : null, has: of(x => x !== null && x !== false), note: of(x => x || ''), to: 'en' }; }
    // Labor and parts with a total beside them: the total is the one that is neither. Without a total the two stay apart, and are never added up.
    const half = r.work && (r.work.labor === null || r.work.parts === null), w = half ? null : r.work, rest = w ? r.amounts.filter(a => a.n !== w.labor && a.n !== w.parts) : [], both = !!w && !rest.length && r.amounts.length === 2, one = r.amounts.length === 1 ? (half && [r.work.labor, r.work.parts].includes(r.amounts[0].n) ? null : r.amounts[0]) : total(r);
    return { n: one ? String(one.n) : '', cur: one ? one.cur : r.amounts.length ? (new Set(r.amounts.map(a => a.cur)).size === 1 ? r.amounts[0].cur : null) : '$', split: both, front: r.front, side: r.side, ...given(r.told, itemsOf(r)), to: 'en' };
  }
  const join = (was, more) => was.trim().replace(/[，,、;；]$/, '') + (/[.!?。！？]$/.test(was.trim()) ? ' ' : /[\u4e00-\u9fff]/.test(more) ? '。' : '. ') + more.trim();
  // The answers given so far, carried over to the longer question. d = those answers, r = read(the longer one), t = told(what was added): only what it speaks of changes.
  function carry(d, r, t, more = '') {
    if (r.kind) {
      const l = itemsOf(r), s = start(r), n = { ...s, n: d.n, cur: d.cur, split: d.split && r.amounts.length > 1, front: d.front === null ? r.front : d.front, to: d.to, sees: J.seen(r.kind, M.plain(more)) || d.sees }, sum = J.sums(more, amounts);
      for (const k of l) { const said = t[k] !== undefined && t[k] !== null; n.has[k] = said ? t[k] !== false : d.proof === 'yes' && !!d.has[k]; n.note[k] = said ? t[k] || (t[k] === '' && d.note[k] || '') : d.note[k] || ''; } n.proof = l.some(k => t[k] !== undefined && t[k] !== null) ? l.some(k => n.has[k]) ? 'yes' : 'no' : d.proof;
      const now = sum.lines.length ? sum.rest.length === 1 && sum.sum : sum.sum; if (now) { n.n = String(now.n); n.cur = now.cur || d.cur; n.split = false; } else if (!d.n && !d.split) { n.n = s.n; n.cur = s.cur || d.cur; n.split = s.split; } return n;
    }
    const n = { ...start(r), n: d.n, cur: d.cur, split: d.split && r.amounts.length > 1, front: d.front === null ? r.front : d.front, side: d.side || r.side, to: d.to, has: { ...d.has }, note: { ...d.note }, proof: d.proof }, L = itemsOf(n); if (d.proof !== 'yes') n.has = Object.fromEntries(L.map(k => [k, false]));
    for (const k of L) if (t[k] !== null && t[k] !== undefined) { n.has[k] = t[k] !== false; if (k !== 'items') n.note[k] = t[k] || (t[k] === '' ? d.note[k] || '' : ''); }
    if (L.some(k => t[k] !== null && t[k] !== undefined)) n.proof = L.some(k => n.has[k]) ? 'yes' : 'no'; if (!d.n && !d.split) { const s = start(r); n.n = s.n; n.cur = s.cur || d.cur; n.split = s.split; } const sum = totals(more); if (sum.length === 1) { n.n = String(sum[0].n); n.cur = sum[0].cur || d.cur; n.split = false; } const w = split(more); if (w && w.labor !== null && w.parts !== null) r.work = w; return n;
  }
  const missing = d => itemsOf(d).filter(k => !(d.proof === 'yes' && d.has[k]));
  const figure = n => Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2 });
  // '' = unknown. The same figure stands in every language.
  const money = (d, r) => { const n = K.amount(d.n); return d.split ? r.amounts.map(a => (a.cur || d.cur || '') + figure(a.n)).join(' + ') : n === null ? '' : (d.cur || '') + figure(n); };

  // "labor $300, parts $650", as the reader gave them.
  const works = (lang, r, d) => { if (r.kind) return J.works(lang, r, n => (d.cur || '') + figure(n)); if (!r.work || r.work.labor === null || r.work.parts === null) return ''; const m = n => (d.cur || '') + figure(n); return lang === 'zh' ? `人工 ${m(r.work.labor)}，零件 ${m(r.work.parts)}` : lang === 'es' ? `mano de obra ${m(r.work.labor)}, piezas ${m(r.work.parts)}` : `labor ${m(r.work.labor)}, parts ${m(r.work.parts)}`; };

  // What is asked for, for each kind of job. [share the thickness, explain why, the same alone as a question]
  const ASK = {
    en: { both: ['share the front brake pad thickness', 'explain why both front rotors need replacing', 'What did you find on each front rotor that makes replacement necessary?'], pads: ['share the front brake pad thickness', 'explain why the front pads need replacing now', 'What did you find that makes new front pads necessary now?'], rotors: ['share the measured thickness of each front rotor', 'explain why both front rotors need replacing', 'What did you find on each front rotor that makes replacement necessary?'], brakes: ['share the front brake pad thickness', 'explain which parts need replacing and why', 'Which front brake parts need replacing, and what did you find on each?'], drum: ['share the rear brake shoe thickness', 'explain why the rear shoes or drums need replacing now', 'What did you find on the rear shoes and drums that makes this work necessary now?'], all: ['', 'explain what you found at the front and at the rear that makes replacing each part necessary', 'What did you find at the front and at the rear that makes replacing each part necessary?', 'send an itemized estimate that prices the front and the rear separately'] },
    es: { both: ['indicar el grosor de las pastillas delanteras', 'explicar por qué hay que cambiar ambos discos delanteros', '¿Qué encontraron en cada disco delantero que haga necesario cambiarlo?'], pads: ['indicar el grosor de las pastillas delanteras', 'explicar por qué hay que cambiar ya las pastillas delanteras', '¿Qué encontraron que haga necesario cambiar ya las pastillas delanteras?'], rotors: ['indicar el grosor medido de cada disco delantero', 'explicar por qué hay que cambiar ambos discos delanteros', '¿Qué encontraron en cada disco delantero que haga necesario cambiarlo?'], brakes: ['indicar el grosor de las pastillas delanteras', 'explicar qué piezas hay que cambiar y por qué', '¿Qué piezas de los frenos delanteros hay que cambiar y qué encontraron en cada una?'], drum: ['indicar el grosor de las zapatas traseras', 'explicar por qué hay que cambiar ya las zapatas o los tambores traseros', '¿Qué encontraron en las zapatas y los tambores traseros que haga necesario este trabajo ahora?'], all: ['', 'explicar qué encontraron adelante y atrás que haga necesario cambiar cada pieza', '¿Qué encontraron adelante y atrás que haga necesario cambiar cada pieza?', 'enviar un presupuesto desglosado, con los frenos delanteros y los traseros por separado'] },
    zh: { both: ['提供前刹车片剩余厚度', '说明为什么左右前刹车盘都要换', '左右两个前刹车盘分别查到了什么，为什么必须换？'], pads: ['提供前刹车片剩余厚度', '说明为什么现在就要换前刹车片', '查到了什么，为什么现在就要换前刹车片？'], rotors: ['提供左右前刹车盘量到的厚度', '说明为什么左右前刹车盘都要换', '左右两个前刹车盘分别查到了什么，为什么必须换？'], brakes: ['提供前刹车片剩余厚度', '说明要换哪些零件、为什么要换', '前刹车要换哪些零件，每一样查到了什么？'], drum: ['提供后刹车蹄片剩余厚度', '说明为什么现在就要换后刹车蹄片或刹车鼓', '后刹车蹄片和刹车鼓查到了什么，为什么现在必须换？'], all: ['', '说明前轮和后轮分别查到了什么、每样零件为什么要换', '前轮和后轮分别查到了什么，每样零件为什么必须换？', '把前轮和后轮的零件、人工分开列出'] }
  };
  const JOB = { en: { both: 'front brake pads and rotors', pads: 'front brake pads', rotors: 'front brake rotors', brakes: 'front brakes', drum: 'rear drum brakes' }, es: { both: 'las pastillas y los discos delanteros', pads: 'las pastillas delanteras', rotors: 'los discos delanteros', brakes: 'los frenos delanteros', drum: 'los frenos de tambor traseros' }, zh: { both: '前刹车片和刹车盘', pads: '前刹车片', rotors: '前刹车盘', brakes: '前刹车', drum: '后鼓刹' } };
  // The texts are written for the front. The same ones for the rear, and for both axles.
  const REARED = { en: s => s.replace(/front/g, 'rear').replace(/Front/g, 'Rear'), es: s => s.replace(/delanter/g, 'traser'), zh: s => s.replace(/前/g, '后') }, PAIRED = { en: s => s.replace(/front/g, 'front and rear'), es: s => s.replace(/delanter(\w*)/g, 'delanter$1 y traser$1'), zh: s => s.replace(/左右前/g, '前后左右').replace(/(?<!左右)前(?!后)/g, '前后') };
  const axleOf = r => r.axle || { front: r.parts, rear: r.parts }, sideIn = (r, d) => d && d.side || r.side || 'front';
  // What the quote is for, in words. d = the answers, where the axle may have been picked.
  function jobName(lang, r, d) {
    const j = JOB[lang], a = axleOf(r), side = sideIn(r, d); if (r.kind || side === 'front') return j[r.parts]; if (side === 'rear') return REARED[lang](j[r.parts]);
    return a.front === a.rear ? PAIRED[lang](j[a.front]) : j[a.front] + { en: ' plus ', es: ' y ', zh: '加' }[lang] + REARED[lang](j[a.rear]);
  }
  // car = { year, name }, both optional. The text holds only these facts, never the reader's own sentence, so no name, phone number or VIN can slip in.
  function message(lang, r, d, car) {
    if (r.kind) return J.message(lang, r, d, car, money(d, r), missing(d));
    const gap = missing(d), side = sideIn(r, d), two = side === 'all', ax = axleOf(r), turn = side === 'rear' ? REARED[lang] : x => x, a = two ? ASK[lang].all : ASK[lang][r.parts].map(turn), job = jobName(lang, r, d), sum = money(d, r), y = car && car.year || '', name = car && car.name || '';
    const what = { en: `About ${sum ? 'the ' + sum : 'your'} quote for ${job}${name ? ' on my ' + (y ? y + ' ' : '') + name : y ? ' on my ' + y + ' car' : ''}:`, es: `Sobre el presupuesto${sum ? ' de ' + sum : ''} para ${job}${name ? ' de mi ' + name + (y ? ' ' + y : '') : y ? ' de mi auto ' + y : ''}:`, zh: `关于${name || y ? '我的 ' + (y ? y + (name ? ' ' : ' 款车') : '') + name + ' ' : ''}更换${job}${sum ? '、报价 ' + sum : '的报价'}：` }[lang];
    const items = { en: 'send an itemized estimate', es: gap.length > 1 ? 'enviarme un presupuesto desglosado' : 'enviar un presupuesto desglosado', zh: '列出零件和人工明细' }[lang];
    // Both axles: one request for the two thicknesses where the parts are the same, or one for each.
    const size = p => ASK[lang][p][0], one = two && gap.includes('thick') && gap.includes('thickr') && size(ax.front) === size(ax.rear), list = gap.filter(k => !(one && k === 'thickr')).map(k => k === 'thick' ? two ? (one ? PAIRED[lang] : x => x)(size(ax.front)) : a[0] : k === 'thickr' ? REARED[lang](size(ax.rear)) : k === 'why' ? a[1] : two ? a[3] : items);
    const ask = !gap.length ? { en: 'Thank you for the details. Before I approve it, could you keep the old parts for me to see and put the parts and labor warranty in writing?', es: 'Gracias por los datos. Antes de autorizarlo, ¿me puede guardar las piezas viejas para verlas y poner por escrito la garantía de piezas y mano de obra?', zh: '谢谢说明。我同意之前，能否把换下来的旧零件留给我看，并把零件和人工的保修写在单子上？' }[lang]
      : gap.length === 1 && gap[0] === 'why' ? a[2]
        : { en: () => 'Could you ' + (list.length > 2 ? list.slice(0, -1).join(', ') + ', and ' + list.at(-1) : list.join(' and ')) + '?', es: () => '¿Me puede ' + (list.length > 1 ? list.slice(0, -1).join(', ') + (/^i/.test(list.at(-1)) ? ' e ' : ' y ') + list.at(-1) : list[0]) + '?', zh: () => '能否' + (list.length > 1 ? list.slice(0, -1).join('，') + '，并' + list.at(-1) : list[0]) + '？' }[lang]();
    return what + (lang === 'zh' ? '' : ' ') + ask;
  }

  const T = {
    zh: { quote: '报价', unknown: '未知', bad: '请只填数字', cur: '货币', curq: '是哪种钱？选一下。', nocar: '车型没写，或不在我们的资料里。复制后自己加上车型，店里好核对。', noyear: '年份没写。在上面的问题里补上，店里好核对。', open: v => `车身或版本还没确认（${v}）。发之前补上，规格才对得上。`,
      joined: '这句话已经接在刚才那份报价后面。', own: '这是另一份报价', same: a => `这和刚才那份${a ? ' ' + a + ' ' : ''}报价是同一份吗？`, samet: '里面的金额、明细或店家和刚才的对不上。选好之前，不会生成发给店里的话。', yes2: '是同一份，更新它', no2: '是另一份，单独看', later: a => `把这句话接到刚才那份${a ? ' ' + a + ' ' : ''}报价后面`, two: n => `你写了 ${n} 份报价。先看哪一份？`, twot: '一次看一份，两家的金额和依据不会混在一起。', many: n => `你写了 ${n} 个金额。哪一个是这次的总价？`, split: '都是分项，没写总价', where: '是前面还是后面的刹车？', front: '前面', rear: '后面', all: '前后都换', note: { wear: '前刹车片通常比后刹车片磨得快。如果后面还很厚，就问清楚为什么现在也要换。', park: '电子手刹的车，换后刹车前要先进维修模式。问一下工钱包不包这一步。', drum: '鼓刹用的是蹄片，不是刹车片。要问蹄片还剩多厚，刹车鼓有没有裂或变形。' },
      say: { both: '单看总价还不能判断。先弄清楚为什么刹车片和刹车盘都要换。', pads: '单看总价还不能判断。先弄清楚刹车片还剩多厚。', rotors: '单看总价还不能判断。先弄清楚刹车盘为什么要换。', brakes: '单看总价还不能判断。先弄清楚要换哪些零件、为什么。', drum: '单看总价还不能判断。先弄清楚蹄片还剩多厚，刹车鼓要不要换。', all: '单看总价还不能判断。前轮和后轮要分开看：各剩多厚，各换什么。' }, nosum: '还不知道报价。空着就是未知，不会当成 0。', whole: '店里该给的说法都有了，但这是店里说的，没有独立核实。不放心，就请另一家也写一张报价单。',
      q: { both: '店里提供了刹车片厚度，或换刹车盘的理由吗？', pads: '店里提供了刹车片厚度，或更换的理由吗？', rotors: '店里提供了刹车盘厚度，或更换的理由吗？', brakes: '店里提供了刹车片厚度，或更换的理由吗？', drum: '店里提供了蹄片厚度，或更换的理由吗？', all: '店里说过前后各剩多厚，或更换的理由吗？' }, proof: { yes: '有，填一下', no: '没有，帮我问', unsure: '不确定' }, tick: '店里给了哪几样？点一下，内容可填可不填。',
      item: { thick: r => r === 'rotors' ? '前刹车盘厚度' : r === 'drum' ? '后刹车蹄片厚度' : '前刹车片厚度', why: r => ({ pads: '换刹车片的理由', brakes: '换哪些零件和理由', drum: '换蹄片或刹车鼓的理由', all: '前后各为什么要换' })[r] || '换刹车盘的理由', items: () => '零件和人工明细' }, ph: { thick: '例如：2 mm', why: '例如：低于最小厚度' },
      have: '店里说过的', havet: '（店里的说法，没有核实）', gap: '还缺的依据', send: '发给店里的话', only: '只复制，不会自动发送。', to: { en: 'English', es: 'Español', zh: '中文' }, copy: '复制这段话', copied: '已复制', copyno: '无法自动复制，请选中文字复制。', danger: '刹不住、踏板发软、磨金属声或刹车灯亮？点这里', rec: '放进维修记录', more: '看报价的一般方法', thickq: '刹车片剩多厚该换',
      line: { sum: s => '店里报价：' + s, thick: '店里说的厚度', why: '店里说的更换理由', items: '店里给了零件和人工明细', none: '店里还没给：' } },
    en: { quote: 'Quote', unknown: 'Unknown', bad: 'Numbers only', cur: 'Currency', curq: 'Which currency is it? Please pick one.', nocar: 'No car given, or not one we know. Add it to the message yourself, so the shop can match it.', noyear: 'No year given. Add it to your question above, so the shop can match it.', open: v => `Which version it is has not been settled (${v}). Add it to the message, so that the parts match.`,
      joined: 'Added to the quote you were looking at.', own: 'This is a different quote', same: a => `Is this the same quote as the ${a ? a + ' ' : ''}one before?`, samet: 'The amount, the breakdown or the shop does not match it. Until you choose, there is no message to send.', yes2: 'Same quote, update it', no2: 'Another quote, on its own', later: a => `Add this to the ${a ? a + ' ' : ''}quote before`, two: n => `You gave ${n} quotes. Which one first?`, twot: 'One at a time, so that the amounts and reasons of two shops do not mix.', many: n => `You gave ${n} amounts. Which one is the total for this job?`, split: 'These are separate items, no total', where: 'Is it for the front or the rear brakes?', front: 'Front', rear: 'Rear', all: 'Front and rear', note: { wear: 'Front pads usually wear faster than rear ones. If the rear ones are still thick, ask why they need replacing now.', park: 'A car with an electric parking brake has to be put in service mode before work on the rear brakes. Ask whether the labor price covers it.', drum: 'Drum brakes have shoes instead of pads. Ask how thick the shoes still are, and whether the drum is cracked or warped.' },
      say: { both: 'The total alone cannot tell you. First find out why both the pads and the rotors need replacing.', pads: 'The total alone cannot tell you. First find out how thick the pads still are.', rotors: 'The total alone cannot tell you. First find out why the rotors need replacing.', brakes: 'The total alone cannot tell you. First find out which parts need replacing, and why.', drum: 'The total alone cannot tell you. First find out how thick the shoes still are, and whether the drums need replacing.', all: 'The total alone cannot tell you. Look at the front and the rear separately: how thick each one still is, and what each one needs.' }, nosum: 'The price is not known yet. Empty means unknown, never zero.', whole: 'The shop has given its reasons for everything. They are the shop\'s words and nobody else has checked them. If you are not sure, get a written estimate from a second shop.',
      q: { both: 'Did the shop give you the pad thickness, or a reason to replace the rotors?', pads: 'Did the shop give you the pad thickness, or a reason to replace them?', rotors: 'Did the shop give you the rotor thickness, or a reason to replace them?', brakes: 'Did the shop give you the pad thickness, or a reason for the work?', drum: 'Did the shop give you the shoe thickness, or a reason for the work?', all: 'Did the shop give you the thickness front and rear, or a reason for the work?' }, proof: { yes: 'Yes, add it', no: 'No, help me ask', unsure: 'Not sure' }, tick: 'What did the shop give you? Tap each one. The details are optional.',
      item: { thick: r => r === 'rotors' ? 'Front rotor thickness' : r === 'drum' ? 'Rear shoe thickness' : 'Front pad thickness', why: r => ({ pads: 'Reason to replace the pads', brakes: 'Which parts, and why', drum: 'Reason to replace the shoes or drums', all: 'Reason for the front and for the rear' })[r] || 'Reason to replace the rotors', items: () => 'Parts and labor listed' }, ph: { thick: 'For example: 2 mm', why: 'For example: below minimum thickness' },
      have: 'The shop has told you', havet: ' (the shop\'s words, not checked)', gap: 'Still missing', send: 'What to send the shop', only: 'Copy only. Nothing is sent for you.', to: { en: 'English', es: 'Español', zh: '中文' }, copy: 'Copy this message', copied: 'Copied', copyno: 'Could not copy automatically. Select the text and copy it.', danger: 'Car will not stop well, soft pedal, metal grinding or brake light on?', rec: 'Put it in a repair record', more: 'How to judge any quote', thickq: 'How thin is too thin for pads',
      line: { sum: s => 'The shop\'s quote: ' + s, thick: 'Thickness, as the shop said', why: 'Reason to replace, as the shop said', items: 'The shop listed parts and labor', none: 'Not given by the shop yet: ' } }
  };
  // The wording of the other jobs, put beside that of the brakes. Without their file only brakes are checked.
  if (J) for (const l of ['zh', 'en']) {
    const t = T[l], x = J.T[l], why = t.item.why, items = t.item.items; Object.assign(t.say, x.say); Object.assign(t.q, x.q); Object.assign(t.item, x.item, { why: r => x.why[r] || why(r), items: r => J.ITEM[r] ? x.items[J.kindOf(r)] : items(r) }); Object.assign(t.ph, x.ph); Object.assign(t.note, x.note); t.extra = x;
  }
  if (J) for (const l of ['en', 'es', 'zh']) Object.assign(JOB[l], J.JOB[l]);
  // The name of one thing the shop can give, for the axle of this quote.
  function label(lang, k, r, d) { const f = T[lang].item, side = sideIn(r, d), a = axleOf(r); return r.kind || k === 'items' ? f[k](r.parts) : k === 'thickr' ? REARED[lang](f.thick(a.rear)) : k === 'why' ? f.why(side === 'all' ? 'all' : r.parts) : side === 'rear' ? REARED[lang](f.thick(r.parts)) : f.thick(side === 'all' ? a.front : r.parts); }
  const keyOf = (r, d) => !r.kind && sideIn(r, d) === 'all' ? 'all' : r.parts;
  // What is worth knowing about rear brakes, each with where it comes from.
  const FROM = { wear: ['Les Schwab', 'https://www.lesschwab.com/article/brakes/should-you-replace-all-four-brakes.html'], park: ['Vehicle Service Pros', 'https://www.vehicleservicepros.com/industry-news/article/53089883/theres-no-stopping-the-electric-parking-brake-2018-02-16'], drum: ['Haynes', 'https://us.haynes.com/blogs/tips-tutorials/rear-drum-brake-shoe-replacement'], ...(J ? J.FROM : {}) };
  const notes = (r, d) => { const side = sideIn(r, d), drum = (side === 'all' ? axleOf(r).rear : r.parts) === 'drum'; return r.kind ? J.NOTES[r.kind] || [] : side === 'front' ? [] : [...(side === 'all' ? ['wear'] : []), drum ? 'drum' : 'park']; };
  // The same facts as lines for the repair record (decide-view.js). They are marked as the shop's words.
  function lines(lang, r, d) {
    if (d.front !== true) return []; const t = T[lang], sum = money(d, r), c = lang === 'zh' ? '：' : ': ', gap = d.proof ? missing(d) : [];
    return [t.line.sum((sum || t.unknown) + (lang === 'zh' ? '（' : ' (') + jobName(lang, r, d) + (lang === 'zh' ? '）' : ')')), ...(r.kind && d.sees ? [t.extra.see.line + c + t.extra.see[r.kind][d.sees]] : []), ...itemsOf(d).filter(k => d.proof === 'yes' && d.has[k]).map(k => (r.kind || k === 'thickr' || k === 'thick' && d.side === 'all') && k !== 'items' ? label(lang, k, r, d) + t.havet + (d.note[k].trim() ? c + d.note[k].trim() : '') : k === 'items' ? t.line.items + (works(lang, r, d) ? c + works(lang, r, d) : '') : t.line[k] + (d.note[k].trim() ? c + d.note[k].trim() : '')), ...(gap.length ? [t.line.none + gap.map(k => label(lang, k, r, d)).join(lang === 'zh' ? '、' : ', ')] : [])];
  }

  // c = { lang, r (read), d (the answers, kept by app.js), car: { year, name }, own (what to do when words that were joined are a quote of their own, or null), el, again (draw the page anew and put the keyboard back on a data-k), danger (what was typed, or nothing = the button), open, record }
  function draw(c) {
    const { el, r, d, lang } = c, t = T[lang], zh = lang === 'zh', name = [c.car.year, c.car.name].filter(Boolean).join(' '), x = r.kind ? t.extra : null, box = el('section', { className: 'step-card full qt', tabIndex: -1 });
    const btn = (text, k, fn, on, cls) => { const b = el('button', { type: 'button', textContent: text, className: cls || '', onclick: fn }); b.dataset.k = k; if (on !== undefined) b.setAttribute('aria-pressed', !!on); return b; }, set = (k, f) => () => { f(); c.again(k); };
    // Which quote is it? Nothing else stands on the card until that is settled.
    if (c.two) { box.append(el('p', { className: 'head', textContent: t.two(c.two.length) }), el('div', { className: 'chips dc-chips', role: 'group' }, ...c.two.map((x, i) => btn(x.label, 'q-two' + i, x.go))), el('p', { className: 'soft', textContent: t.twot })); return box; }
    if (c.ask) { box.append(el('p', { className: 'head', textContent: t.same(c.ask.sum) }), el('p', { className: 'soft', textContent: t.samet }), el('div', { className: 'chips dc-chips', role: 'group' }, btn(t.yes2, 'q-same', c.ask.yes), btn(t.no2, 'q-own', c.ask.no))); return box; }
    if (c.later) box.append(el('p', { className: 'soft' }, btn(t.later(c.later.sum), 'q-later', c.later.go, undefined, 'text')));
    if (c.own) box.append(el('p', { className: 'soft' }, t.joined + ' ', btn(t.own, 'q-own', c.own, undefined, 'text')));
    if (d.front !== true && !x) { const go = side => () => { pick(d, r, side); c.again('q-yes'); }; box.append(el('p', { className: 'head', textContent: t.where }), el('div', { className: 'chips dc-chips', role: 'group' }, btn(t.front, 'q-front', go('front')), btn(t.rear, 'q-rear', go('rear')), btn(t.all, 'q-all', go('all')))); return box; }
    if (d.front !== true) { box.append(el('p', { className: 'head', textContent: x.where }), el('div', { className: 'chips dc-chips', role: 'group' }, btn(x.front, 'q-front', () => { d.front = true; c.again('q-yes'); }), btn(x.rear, 'q-rear', set('q-rear', () => { d.front = false; }), d.front === false))); return box; }
    const text = el('p', { className: 'qt-text' }), say = el('span', { className: 'soft', role: 'status' }), verdict = el('p', {}), fresh = () => { text.textContent = message(d.to, r, d, c.car); text.lang = d.to; say.textContent = ''; verdict.textContent = d.proof === 'yes' && !missing(d).length ? t.whole : !money(d, r) && !r.amounts.length ? t.nosum + (zh ? '' : ' ') + t.say[keyOf(r, d)] : t.say[keyOf(r, d)]; };
    const err = el('span', { className: 'dc-err', role: 'alert' }), sum = el('input', { type: 'text', inputMode: 'decimal', maxLength: 12, autocomplete: 'off', placeholder: t.unknown, value: d.split ? '' : d.n, ariaLabel: t.quote }), check = () => { const bad = !!sum.value.trim() && K.amount(sum.value) === null; err.textContent = bad ? t.bad : ''; sum.setAttribute('aria-invalid', bad); };
    sum.dataset.k = 'q-sum'; const picks = []; sum.oninput = () => { d.n = sum.value; if (d.split) { d.split = false; return c.again('q-sum'); } check(); fresh(); for (const [b, n] of picks) b.setAttribute('aria-pressed', K.amount(d.n) === n); }; check();
    const cur = el('select', { ariaLabel: t.cur, onchange: () => { d.cur = cur.value || null; c.again('q-cur'); } }, ...(d.cur ? [] : [new Option('?', '')]), ...['$', 'C$', 'A$', '€', '£', '¥', ...(lang === 'es' || d.cur === 'MX$' ? ['MX$'] : [])].map(x => new Option(x, x))); cur.value = d.cur || ''; cur.dataset.k = 'q-cur';
    box.append(el('p', { className: 'head' }, [name, (lang === 'es' ? jobName('es', r, d).replace(/\bl[ao]s /g, '') : jobName(lang, r, d)).replace(/^./, x => x.toUpperCase())].filter(Boolean).join(' · ')),
      el('div', { className: 'qt-sum' }, el('label', {}, el('b', { textContent: t.quote }), el('span', { className: 'dc-money' }, cur, sum)), err, d.split ? el('span', { textContent: money(d, r) }) : null));
    if (r.amounts.length > 1 && !total(r) && !(r.kind && r.apart && r.bill.length > 1 && d.split)) box.append(el('p', { textContent: t.many(r.amounts.length) }), el('div', { className: 'chips dc-chips', role: 'group' }, ...r.amounts.map((a, i) => { const b = btn((a.cur || '') + figure(a.n), 'q-n' + i, set('q-n' + i, () => { d.n = String(a.n); d.cur = a.cur || d.cur; d.split = false; }), !d.split && K.amount(d.n) === a.n); picks.push([b, a.n]); return b; }), btn(t.split, 'q-split', set('q-split', () => { d.split = true; d.n = ''; }), d.split)));
    if (!d.cur && (d.n || d.split)) box.append(el('p', { className: 'soft', textContent: t.curq }));
    if (!c.car.name || !c.car.year) box.append(el('p', { className: 'soft', textContent: c.car.name ? t.noyear : t.nocar })); if (c.car.open) box.append(el('p', { className: 'soft', textContent: t.open(c.car.open) }));
    if (x && J.perOne(r, d)) box.append(el('p', { className: 'soft', textContent: x.each[r.kind] })); if (r.odd) box.append(el('p', { textContent: x.odd }));
    box.append(verdict, btn(x ? x.danger[r.parts] || x.danger[r.kind] : t.danger, 'q-danger', () => c.danger(), undefined, 'text qt-danger'));
    // What the reader sees decides what is worth asking first. It goes into the message as a fact, and a second press takes it out again.
    if (x && x.see[r.kind]) box.append(...[el('p', { className: 'head', textContent: x.see.q[r.kind] }), el('div', { className: 'chips dc-chips qt-see', role: 'group' }, ...Object.entries(x.see[r.kind]).map(([k, s]) => btn(s, 'q-see-' + k, set('q-see-' + k, () => { d.sees = d.sees === k ? null : k; }), d.sees === k))), d.sees ? el('p', { className: 'qt-mean' }, x.see.mean[r.kind][d.sees], ...(d.sees === 'light' && c.light ? [' ', btn(x.light, 'q-light', c.light, undefined, 'text')] : [])) : null].filter(Boolean));
    box.append(el('p', { className: 'head' }, t.q[keyOf(r, d)]), el('div', { className: 'chips dc-chips qt-gave', role: 'group' }, ...['yes', 'no', 'unsure'].map(k => btn(t.proof[k], 'q-' + k, set('q-' + k, () => { d.proof = k; }), d.proof === k))));
    for (const k of notes(r, d)) box.append(el('p', { className: 'soft' }, t.note[k] + ' ', el('a', { href: FROM[k][1], target: '_blank', rel: 'noopener', lang: 'en', textContent: FROM[k][0] })));
    if (x && c.before) box.append(el('p', { className: 'soft' }, btn(x.before, 'q-before', c.before, undefined, 'text')));
    if (d.proof) {
      // What was typed shows up in the list at once. The page is not drawn anew for it, or the next click would be lost.
      const note = k => k === 'items' ? works(lang, r, d) : (d.note[k] || '').trim(), kinds = itemsOf(d).map(k => [k, label(lang, k, r, d)]), told1 = el('ul'), list = () => told1.replaceChildren(...kinds.filter(([k]) => d.has[k]).map(([k, s]) => el('li', { textContent: s + (note(k) ? (zh ? '：' : ': ') + note(k) : '') })));
      if (d.proof === 'yes') box.append(el('p', { className: 'soft', textContent: t.tick }), el('div', { className: 'qt-items' }, ...kinds.map(([k, label]) => {
        const row = el('div', {}, btn((d.has[k] ? '✓ ' : '') + label, 'q-has-' + k, set('q-has-' + k, () => { d.has[k] = !d.has[k]; }), d.has[k]));
        if (d.has[k] && k !== 'items') { const n = el('input', { type: 'text', maxLength: 120, autocomplete: 'off', placeholder: r.kind === 'two' ? '' : x && x.hint[r.kind] ? x.hint[r.kind][k] : x && k === 'why' ? x.phwhy : t.ph[k === 'thickr' ? 'thick' : k], ariaLabel: label, value: d.note[k] || '' }); n.dataset.k = 'q-note-' + k; n.oninput = () => { d.note[k] = n.value; list(); }; n.onchange = () => { c.danger(n.value); }; row.append(n); } return row; })));
      const gap = missing(d), part = (head, ul, cls) => el('div', { className: 'qt-list ' + cls }, el('b', { textContent: head }), ul); list();
      box.append(...[d.proof === 'yes' && gap.length < kinds.length ? part(t.have + t.havet, told1, 'have') : null, gap.length ? part(t.gap, el('ul', {}, ...kinds.filter(([k]) => gap.includes(k)).map(x => el('li', { textContent: x[1] }))), 'gap') : null].filter(Boolean),
        el('p', { className: 'head', textContent: t.send }), el('div', { className: 'chips dc-chips', role: 'group' }, ...['en', 'es', 'zh'].map(k => { const b = btn(t.to[k], 'q-to-' + k, set('q-to-' + k, () => { d.to = k; }), d.to === k); b.lang = k; return b; })), el('div', { className: 'ans' }, text),
        el('div', { className: 'chips' }, btn(t.copy, 'q-copy', () => { const no = () => { say.textContent = t.copyno; }; try { navigator.clipboard.writeText(text.textContent).then(() => { say.textContent = t.copied; }, no); } catch (x) { no(); } }, undefined, 'go'), say), el('p', { className: 'soft', textContent: t.only }),
        el('div', { className: 'chips' }, c.record ? btn(t.rec, 'q-rec', c.record) : null, r.parts === 'rotors' || r.parts === 'drum' || !c.open ? null : btn(x ? x.link[r.kind] : t.thickq, 'q-thick', c.open, undefined, 'text')));
    }
    fresh(); return box;
  }
  const api = { read, jobName, label, notes, pick, amounts, told, measures, split, who, quotes, relate, again, join, carry, drift, bared, signs, unsafe, burst, start, missing, money, message, lines, draw, T, ITEM, JOB, PART: J && J.OF, OPEN: J && J.OPEN, STOP: J ? J.STOP : {}, kindOf: J && J.kindOf, merge: J && J.merge, combine: J && J.combine, later: J && J.later };
  if (node) module.exports = api; else if (M && N && K) root.AtlasQuote = api;
})(typeof self !== 'undefined' ? self : this);
