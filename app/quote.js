// "Is this quote fair?", for front brake pads and rotors: what the reader's words already say (amount, parts, what the shop showed), what is still missing, and the
// words to ask the shop for it in English, Spanish and Chinese. read, asks and message are the rules, with no page code; draw() is the card in the answer panel.
// No verdict on the price and none on the parts: a total alone cannot carry one. An amount nobody gave is unknown, never zero, and two amounts are never added up.
(function (root) {
  const node = typeof module !== 'undefined', M = node ? require('./match.js') : root.AtlasMatch, N = node ? require('./named.js') : root.AtlasNamed, K = node ? require('./decide.js') : root.AtlasDecide;

  // --- the job ---
  const PADS = /\b(brake )?pads?\b|刹车片|刹车皮|煞车皮|来令片|制动片/i, ROTORS = /\b(rotors?|dis[ck]s?)\b|(刹车|煞车|制动)(盘|碟)|碟盘|碟片|片(和|跟|与|加|连|带|、|\+|\/| )*(刹车)?(盘|碟)/i, BRAKES = /\bbrakes?\b|刹车|煞车|制动/i;
  const FRONT = /\bfronts?\b|前(轮|面|边|轴|桥|刹|煞|制动|片|盘|碟|后|左|右)|左右前/i, REAR = /\brears?\b|\bback (brakes?|pads?|rotors?|axle|wheels?|ones)\b|\b(all (four|4)|both axles|four wheels)\b|后(轮|面|边|轴|桥|刹|煞|制动|片|盘|碟)|前后|四个?轮|四个都/i;
  const SHOP = /\b(quot\w+|estimates?|wants?|charg(e|es|ing)|ask(s|ing)|shops?|mechanics?|dealers?(hips?)?|garage|they (say|said)|says? i need|told me)\b|报价|要价|开价|修理店|修车店|店里|这家店|师傅|4s|车行|他们(说|要)|收我|让我(换|花)|要我(换|花)/i;
  const OWN = /\b(myself|diy|install(ing)?|how (do i|to)|(bought|ordered)\b[^.,;]{0,20}\b(pads?|rotors?|parts)|paid|already (replaced|changed|done))\b|自己(换|装|动手)|怎么换|买了[^，。]{0,8}(片|盘|零件|配件)|已经?(付|换|修)|换过|刚换/i, FIRM = /\b(quot\w+|estimates?|wants?|asking)\b|报价|要价|开价|让我|要我/i;

  // --- the amounts ---
  const NUM = '(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:\\.\\d{1,2})?)', UNIT = '(?!\\s*(?:mm|cm|毫米|厘米|miles?|mi\\b|k?m\\b|英里|公里|年|月|天|号|款|%|percent|psi|years?|months?|weeks?|days?|hours?|小时|个|片|pads?|rotors?|/\\s?\\d))';
  const CUR = [[/^(c|ca|cad)\s?\$?$|加元|加币/i, 'C$'], [/^(a|au|aud)\s?\$?$|澳元/i, 'A$'], [/€|eur/i, '€'], [/£|gbp/i, '£'], [/[¥￥]|rmb|人民币/i, '¥'], [/\$|usd|dollars?|bucks|美元|美金|美刀|刀/i, '$']], curOf = s => { const x = s && CUR.find(([re]) => re.test(s.trim())); return x ? x[1] : null; };
  const SIGN = '((?:us|ca?|au?)?\\$|[€£¥￥])', WORD = '(us dollars?|dollars?|bucks|usd|cad|aud|eur|gbp|rmb|美元|美金|美刀|刀|加元|加币|澳元|人民币|块钱?|元)';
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

  // --- what the shop already gave, as the reader tells it ---
  const NOT = /\b(no|not|never|without|didn'?t|did not|doesn'?t|won'?t|wouldn'?t|haven'?t|hasn'?t|isn'?t|refus\w+|don'?t|can'?t)\b|没|未|不(肯|说|给|告诉|清楚|知道)|拒绝/i, GAVE = /\b(gave|given|provided|showed|shown|sent|have|has|got|told|says?|said|includes?|with|measured|are|is|at)\b|给了?|提供|写了|列了|说|有|是|剩|还有|只有/i;
  const THICK = /\b(thickness|measure\w*|\d+(\.\d+)? ?mm|\d+\/32)|厚度|厚|\d+(\.\d+)?\s?(毫米|mm)/i, WHY = /\b(why|reasons?|warped|scored|grooves?|grooved|lip|below (the )?(minimum|min|spec)|under (the )?(minimum|min|spec)|rusted|cracked|(rotor|disc) (measurements?|results?|test|inspection))\b|理由|原因|依据|为什么|有沟|沟槽|变形|翘曲|低于|最小厚度|检测结果|锈(蚀|了)/i, ITEMS = /\b(itemi[sz]ed|breakdown|broken down|parts and labou?r)\b|明细|分项|分开(列|写)|拆分/i;
  function told(q) {
    const r = { thick: null, why: null, items: null };
    for (const c of String(q || '').split(/[.;!?。；！？\n]+(?!\d)|,(?!\d)|，|\bbut\b|\band (?=didn|no |not |never)|但是?|不过/i)) {
      const no = NOT.test(c), yes = !no && GAVE.test(c), rot = ROTORS.test(c.replace(/刹车片|pads?/gi, ' ')), mm = c.match(/\d+(?:\.\d+)?\s?(?:mm|毫米)|\d+\/32/i);
      if (WHY.test(c) && (rot || !THICK.test(c)) && (no || yes) && !(/为什么|\bwhy\b/i.test(c) && !no)) r.why = no ? false : (/(理由|原因|依据|reasons?|results?|检测结果|inspection|test)/i.test(c) ? '' : (c.split(/\band\b/i).find(x => WHY.test(x)) || c).trim().slice(0, 80));
      if (THICK.test(c) && !(rot && !PADS.test(c)) && (no || yes)) r.thick = no ? false : mm ? mm[0] : '';
      if (ITEMS.test(c) && (no || yes)) r.items = no ? false : '';
    }
    return r;
  }

  // --- signs that the brakes may not hold. Then the car should not be driven, and the price can wait. ---
  const WORN = /\bgrind(s|ing)?\b(?! (the |down )?(rotors?|dis[ck]s?))|\bmetal[- ]?(on|to|against)[- ]?metal\b|\b(metal\w*|scraping) (noise|sound|scrap\w*|grind\w*)|\bscraping\b|\b(worn|down) (down )?to (the )?(metal|backing)|\b(pedal|brakes?)\b[^.,;]{0,24}\b(soft|spongy|mushy|squishy|sinks?|sinking|fad(es?|ing)|weak)\b|\b(soft|spongy|mushy|sinking|low) (brake )?(pedal|brakes)\b|\b(longer|more distance|farther|further) to stop\b|\b(barely|hardly|won'?t|doesn'?t|does not|will not|can'?t|cannot) (really |even )?(stop|brake|slow)(s|ing)?\b(?! (calling|texting|push\w*|ask\w*|talk\w*))|\b(forever|a long time|so long) to stop\b|\bred (brake )?(warning )?light\b|\bbrake (warning )?light (is |came |stays |just came )*on\b|\bbrake fluid (is )?(leak\w*|low)|\bleak\w* brake fluid|踏板[^，。,.]{0,8}(软|下沉|沉下去|到底|没力|变低)|刹车[^，。,.]{0,8}(发软|变软|太软|没劲|没力|变弱|不灵|失灵)|金属[^，。,.]{0,4}(声|响)|磨金属|铁磨铁|磨到(底|铁|金属)|(刹车|制动)(警告|故障)?灯[^，。,.]{0,5}亮|红灯[^，。,.]{0,4}亮|(刹车|制动)距离[^，。,.]{0,5}(长|远)|(漏|少)(了)?(刹车油|制动液)|(刹车油|制动液)[^，。,.]{0,4}(漏|少)/gi;
  const DENY = /\b(no|not|without|never|isn'?t|aren'?t|don'?t|doesn'?t|didn'?t|nothing)( (any|really|hear|heard|hearing|feel|have|a|the|is|are|it|there|brake|signs? of|ever))*\s*$|(没有?|不|无|未|并没)(听到|听见|任何|什么|出现|觉得|有|感觉)*$/i;
  const signs = s => { const q = M.plain(String(s || '')); for (const m of q.matchAll(WORN)) if (!DENY.test(q.slice(0, m.index)) && !/^[^，。,.;]{0,24}(正常|没问题|\bfine\b|\bnormal\b)/i.test(q.slice(m.index).replace(/^.*?(软|soft)/i, ''))) return true; return false; };

  // null = not a quote for brakes. { front: true, false (rear, or front and rear) or null (not said), parts: 'both', 'pads', 'rotors' or 'brakes', amounts, told }.
  function read(q) {
    const s = M.plain(String(q || '')), pads = PADS.test(s), rotors = ROTORS.test(s); if (!pads && !rotors && !BRAKES.test(s)) return null;
    const sums = amounts(q); if (!SHOP.test(s) && !(sums.length && !OWN.test(s)) || OWN.test(s) && !FIRM.test(s)) return null;
    const front = REAR.test(s) ? false : FRONT.test(s) ? true : null; if (!pads && !rotors && !(front && sums.length)) return null;
    return { front, parts: pads && rotors ? 'both' : pads ? 'pads' : rotors ? 'rotors' : 'brakes', amounts: sums, told: told(q) };
  }
  // A quote for brakes, on any wheel, told together with a sign that they may not hold.
  const unsafe = q => { const s = M.plain(String(q || '')); return BRAKES.test(s.replace(PADS, '刹车')) && (SHOP.test(s) || !!amounts(q).length) && signs(q); };

  // --- the answers on the card. d = { n (as typed), cur, split, proof: null, 'yes', 'no' or 'unsure', has: { thick, why, items }, note: { thick, why } } ---
  const ITEM = ['thick', 'why', 'items'];
  function start(r) {
    const one = r.amounts.length === 1 ? r.amounts[0] : null, t = r.told, some = ITEM.some(k => t[k] !== null && t[k] !== false);
    return { n: one ? String(one.n) : '', cur: one ? one.cur : r.amounts.length ? (new Set(r.amounts.map(a => a.cur)).size === 1 ? r.amounts[0].cur : null) : '$', split: false, front: r.front, proof: some ? 'yes' : ITEM.some(k => t[k] === false) ? 'no' : null, has: Object.fromEntries(ITEM.map(k => [k, t[k] !== null && t[k] !== false])), note: { thick: t.thick || '', why: t.why || '' }, to: 'en' };
  }
  const missing = d => ITEM.filter(k => !(d.proof === 'yes' && d.has[k]));
  const figure = n => Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2 });
  // '' = unknown. The same figure stands in every language.
  const money = (d, r) => { const n = K.amount(d.n); return d.split ? r.amounts.map(a => (a.cur || d.cur || '') + figure(a.n)).join(' + ') : n === null ? '' : (d.cur || '') + figure(n); };

  // What is asked for, for each kind of job. [share the thickness, explain why, the same alone as a question]
  const ASK = {
    en: { both: ['share the front brake pad thickness', 'explain why both front rotors need replacing', 'What did you find on each front rotor that makes replacement necessary?'], pads: ['share the front brake pad thickness', 'explain why the front pads need replacing now', 'What did you find that makes new front pads necessary now?'], rotors: ['share the measured thickness of each front rotor', 'explain why both front rotors need replacing', 'What did you find on each front rotor that makes replacement necessary?'], brakes: ['share the front brake pad thickness', 'explain which parts need replacing and why', 'Which front brake parts need replacing, and what did you find on each?'] },
    es: { both: ['indicar el grosor de las pastillas delanteras', 'explicar por qué hay que cambiar ambos discos delanteros', '¿Qué encontraron en cada disco delantero que haga necesario cambiarlo?'], pads: ['indicar el grosor de las pastillas delanteras', 'explicar por qué hay que cambiar ya las pastillas delanteras', '¿Qué encontraron que haga necesario cambiar ya las pastillas delanteras?'], rotors: ['indicar el grosor medido de cada disco delantero', 'explicar por qué hay que cambiar ambos discos delanteros', '¿Qué encontraron en cada disco delantero que haga necesario cambiarlo?'], brakes: ['indicar el grosor de las pastillas delanteras', 'explicar qué piezas hay que cambiar y por qué', '¿Qué piezas de los frenos delanteros hay que cambiar y qué encontraron en cada una?'] },
    zh: { both: ['提供前刹车片剩余厚度', '说明为什么左右前刹车盘都要换', '左右两个前刹车盘分别查到了什么，为什么必须换？'], pads: ['提供前刹车片剩余厚度', '说明为什么现在就要换前刹车片', '查到了什么，为什么现在就要换前刹车片？'], rotors: ['提供左右前刹车盘量到的厚度', '说明为什么左右前刹车盘都要换', '左右两个前刹车盘分别查到了什么，为什么必须换？'], brakes: ['提供前刹车片剩余厚度', '说明要换哪些零件、为什么要换', '前刹车要换哪些零件，每一样查到了什么？'] }
  };
  const JOB = { en: { both: 'front brake pads and rotors', pads: 'front brake pads', rotors: 'front brake rotors', brakes: 'front brakes' }, es: { both: 'las pastillas y los discos delanteros', pads: 'las pastillas delanteras', rotors: 'los discos delanteros', brakes: 'los frenos delanteros' }, zh: { both: '前刹车片和刹车盘', pads: '前刹车片', rotors: '前刹车盘', brakes: '前刹车' } };
  // car = { year, name }, both optional. The text holds only these facts, never the reader's own sentence, so no name, phone number or VIN can slip in.
  function message(lang, r, d, car) {
    const gap = missing(d), a = ASK[lang][r.parts], job = JOB[lang][r.parts], sum = money(d, r), y = car && car.year || '', name = car && car.name || '';
    const what = { en: `About ${sum ? 'the ' + sum : 'your'} quote for ${job}${name ? ' on my ' + (y ? y + ' ' : '') + name : y ? ' on my ' + y + ' car' : ''}:`, es: `Sobre el presupuesto${sum ? ' de ' + sum : ''} para ${job}${name ? ' de mi ' + name + (y ? ' ' + y : '') : y ? ' de mi auto ' + y : ''}:`, zh: `关于${name || y ? '我的 ' + (y ? y + (name ? ' ' : ' 款车') : '') + name + ' ' : ''}更换${job}${sum ? '、报价 ' + sum : '的报价'}：` }[lang];
    const items = { en: 'send an itemized estimate', es: gap.length > 1 ? 'enviarme un presupuesto desglosado' : 'enviar un presupuesto desglosado', zh: '列出零件和人工明细' }[lang], list = gap.map(k => k === 'thick' ? a[0] : k === 'why' ? a[1] : items);
    const ask = !gap.length ? { en: 'Thank you for the details. Before I approve it, could you keep the old parts for me to see and put the parts and labor warranty in writing?', es: 'Gracias por los datos. Antes de autorizarlo, ¿me puede guardar las piezas viejas para verlas y poner por escrito la garantía de piezas y mano de obra?', zh: '谢谢说明。我同意之前，能否把换下来的旧零件留给我看，并把零件和人工的保修写在单子上？' }[lang]
      : gap.length === 1 && gap[0] === 'why' ? a[2]
        : { en: () => 'Could you ' + (list.length > 2 ? list.slice(0, -1).join(', ') + ', and ' + list.at(-1) : list.join(' and ')) + '?', es: () => '¿Me puede ' + (list.length > 1 ? list.slice(0, -1).join(', ') + ' y ' + list.at(-1) : list[0]) + '?', zh: () => '能否' + (list.length > 1 ? list.slice(0, -1).join('，') + '，并' + list.at(-1) : list[0]) + '？' }[lang]();
    return what + (lang === 'zh' ? '' : ' ') + ask;
  }

  const T = {
    zh: { quote: '报价', unknown: '未知', bad: '请只填数字', cur: '货币', curq: '是哪种钱？选一下。', nocar: '车型没写，或不在我们的资料里。复制后自己加上车型，店里好核对。', noyear: '年份没写。在上面的问题里补上，店里好核对。',
      many: n => `你写了 ${n} 个金额。哪一个是这次的总价？`, split: '都是分项，没写总价', where: '是前面的刹车吗？', front: '前面', rear: '后面，或前后都换',
      say: { both: '单看总价还不能判断。先弄清楚为什么刹车片和刹车盘都要换。', pads: '单看总价还不能判断。先弄清楚刹车片还剩多厚。', rotors: '单看总价还不能判断。先弄清楚刹车盘为什么要换。', brakes: '单看总价还不能判断。先弄清楚要换哪些零件、为什么。' }, nosum: '还不知道报价。空着就是未知，不会当成 0。', whole: '店里该给的说法都有了，但这是店里说的，没有独立核实。不放心，就请另一家也写一张报价单。',
      q: { both: '店里提供了刹车片厚度，或换刹车盘的理由吗？', pads: '店里提供了刹车片厚度，或更换的理由吗？', rotors: '店里提供了刹车盘厚度，或更换的理由吗？', brakes: '店里提供了刹车片厚度，或更换的理由吗？' }, proof: { yes: '有，填一下', no: '没有，帮我问', unsure: '不确定' }, tick: '店里给了哪几样？点一下，内容可填可不填。',
      item: { thick: r => r === 'rotors' ? '前刹车盘厚度' : '前刹车片厚度', why: r => ({ pads: '换刹车片的理由', brakes: '换哪些零件和理由' })[r] || '换刹车盘的理由', items: () => '零件和人工明细' }, ph: { thick: '例如：2 mm', why: '例如：低于最小厚度' },
      have: '店里说过的', havet: '（店里的说法，没有核实）', gap: '还缺的依据', send: '发给店里的话', only: '只复制，不会自动发送。', to: { en: 'English', es: 'Español', zh: '中文' }, copy: '复制这段话', copied: '已复制', copyno: '无法自动复制，请选中文字复制。', danger: '刹不住、踏板发软、磨金属声或刹车灯亮？点这里', rec: '放进维修记录', more: '看报价的一般方法', thickq: '刹车片剩多厚该换',
      line: { sum: s => '店里报价：' + s, thick: '店里说的厚度', why: '店里说的更换理由', items: '店里给了零件和人工明细', none: '店里还没给：' } },
    en: { quote: 'Quote', unknown: 'Unknown', bad: 'Numbers only', cur: 'Currency', curq: 'Which currency is it? Please pick one.', nocar: 'No car given, or not one we know. Add it to the message yourself, so the shop can match it.', noyear: 'No year given. Add it to your question above, so the shop can match it.',
      many: n => `You gave ${n} amounts. Which one is the total for this job?`, split: 'These are separate items, no total', where: 'Is it for the front brakes?', front: 'Front', rear: 'Rear, or front and rear',
      say: { both: 'The total alone cannot tell you. First find out why both the pads and the rotors need replacing.', pads: 'The total alone cannot tell you. First find out how thick the pads still are.', rotors: 'The total alone cannot tell you. First find out why the rotors need replacing.', brakes: 'The total alone cannot tell you. First find out which parts need replacing, and why.' }, nosum: 'The price is not known yet. Empty means unknown, never zero.', whole: 'The shop has given its reasons for everything. They are the shop\'s words and nobody else has checked them. If you are not sure, get a written estimate from a second shop.',
      q: { both: 'Did the shop give you the pad thickness, or a reason to replace the rotors?', pads: 'Did the shop give you the pad thickness, or a reason to replace them?', rotors: 'Did the shop give you the rotor thickness, or a reason to replace them?', brakes: 'Did the shop give you the pad thickness, or a reason for the work?' }, proof: { yes: 'Yes, add it', no: 'No, help me ask', unsure: 'Not sure' }, tick: 'What did the shop give you? Tap each one. The details are optional.',
      item: { thick: r => r === 'rotors' ? 'Front rotor thickness' : 'Front pad thickness', why: r => ({ pads: 'Reason to replace the pads', brakes: 'Which parts, and why' })[r] || 'Reason to replace the rotors', items: () => 'Parts and labor listed' }, ph: { thick: 'For example: 2 mm', why: 'For example: below minimum thickness' },
      have: 'The shop has told you', havet: ' (the shop\'s words, not checked)', gap: 'Still missing', send: 'What to send the shop', only: 'Copy only. Nothing is sent for you.', to: { en: 'English', es: 'Español', zh: '中文' }, copy: 'Copy this message', copied: 'Copied', copyno: 'Could not copy automatically. Select the text and copy it.', danger: 'Car will not stop well, soft pedal, metal grinding or brake light on?', rec: 'Put it in a repair record', more: 'How to judge any quote', thickq: 'How thin is too thin for pads',
      line: { sum: s => 'The shop\'s quote: ' + s, thick: 'Thickness, as the shop said', why: 'Reason to replace, as the shop said', items: 'The shop listed parts and labor', none: 'Not given by the shop yet: ' } }
  };
  // The same facts as lines for the repair record (decide-view.js). They are marked as the shop's words.
  function lines(lang, r, d) {
    if (d.front !== true) return []; const t = T[lang], sum = money(d, r), c = lang === 'zh' ? '：' : ': ', gap = d.proof ? missing(d) : [];
    return [t.line.sum((sum || t.unknown) + (lang === 'zh' ? '（' : ' (') + JOB[lang][r.parts] + (lang === 'zh' ? '）' : ')')), ...ITEM.filter(k => d.proof === 'yes' && d.has[k]).map(k => k === 'items' ? t.line.items : t.line[k] + (d.note[k].trim() ? c + d.note[k].trim() : '')), ...(gap.length ? [t.line.none + gap.map(k => t.item[k](r.parts)).join(lang === 'zh' ? '、' : ', ')] : [])];
  }

  // c = { lang, r (read), d (the answers, kept by app.js), car: { year, name }, el, again (draw the page anew and put the keyboard back on a data-k), danger (what was typed, or nothing = the button), open, record }
  function draw(c) {
    const { el, r, d, lang } = c, t = T[lang], zh = lang === 'zh', name = [c.car.year, c.car.name].filter(Boolean).join(' '), box = el('section', { className: 'step-card full qt', tabIndex: -1 });
    const btn = (text, k, fn, on, cls) => { const b = el('button', { type: 'button', textContent: text, className: cls || '', onclick: fn }); b.dataset.k = k; if (on !== undefined) b.setAttribute('aria-pressed', !!on); return b; }, set = (k, f) => () => { f(); c.again(k); };
    if (d.front !== true) { box.append(el('p', { className: 'head', textContent: t.where }), el('div', { className: 'chips dc-chips', role: 'group' }, btn(t.front, 'q-front', () => { d.front = true; c.again('q-yes'); }), btn(t.rear, 'q-rear', set('q-rear', () => { d.front = false; })))); return box; }
    const text = el('p', { className: 'qt-text' }), say = el('span', { className: 'soft', role: 'status' }), verdict = el('p', {}), fresh = () => { text.textContent = message(d.to, r, d, c.car); text.lang = d.to; say.textContent = ''; verdict.textContent = d.proof === 'yes' && !missing(d).length ? t.whole : !money(d, r) && !r.amounts.length ? t.nosum + (zh ? '' : ' ') + t.say[r.parts] : t.say[r.parts]; };
    const err = el('span', { className: 'dc-err', role: 'alert' }), sum = el('input', { type: 'text', inputMode: 'decimal', maxLength: 12, autocomplete: 'off', placeholder: t.unknown, value: d.split ? '' : d.n, ariaLabel: t.quote }), check = () => { const bad = !!sum.value.trim() && K.amount(sum.value) === null; err.textContent = bad ? t.bad : ''; sum.setAttribute('aria-invalid', bad); };
    sum.dataset.k = 'q-sum'; const picks = []; sum.oninput = () => { d.n = sum.value; if (d.split) { d.split = false; return c.again('q-sum'); } check(); fresh(); for (const [b, n] of picks) b.setAttribute('aria-pressed', K.amount(d.n) === n); }; check();
    const cur = el('select', { ariaLabel: t.cur, onchange: () => { d.cur = cur.value || null; c.again('q-cur'); } }, ...(d.cur ? [] : [new Option('?', '')]), ...['$', 'C$', 'A$', '€', '£', '¥'].map(x => new Option(x, x))); cur.value = d.cur || ''; cur.dataset.k = 'q-cur';
    box.append(el('p', { className: 'head' }, [name, JOB[lang][r.parts].replace(/^./, x => x.toUpperCase())].filter(Boolean).join(' · ')),
      el('div', { className: 'qt-sum' }, el('label', {}, el('b', { textContent: t.quote }), el('span', { className: 'dc-money' }, cur, sum)), err, d.split ? el('span', { textContent: money(d, r) }) : null));
    if (r.amounts.length > 1) box.append(el('p', { textContent: t.many(r.amounts.length) }), el('div', { className: 'chips dc-chips', role: 'group' }, ...r.amounts.map((a, i) => { const b = btn((a.cur || '') + figure(a.n), 'q-n' + i, set('q-n' + i, () => { d.n = String(a.n); d.cur = a.cur || d.cur; d.split = false; }), !d.split && K.amount(d.n) === a.n); picks.push([b, a.n]); return b; }), btn(t.split, 'q-split', set('q-split', () => { d.split = true; d.n = ''; }), d.split)));
    if (!d.cur && (d.n || d.split)) box.append(el('p', { className: 'soft', textContent: t.curq }));
    if (!c.car.name || !c.car.year) box.append(el('p', { className: 'soft', textContent: c.car.name ? t.noyear : t.nocar }));
    box.append(verdict, btn(t.danger, 'q-danger', () => c.danger(), undefined, 'text qt-danger'), el('p', { className: 'head' }, t.q[r.parts]), el('div', { className: 'chips dc-chips', role: 'group' }, ...['yes', 'no', 'unsure'].map(k => btn(t.proof[k], 'q-' + k, set('q-' + k, () => { d.proof = k; }), d.proof === k))));
    if (d.proof) {
      // What was typed shows up in the list at once. The page is not drawn anew for it, or the next click would be lost.
      const kinds = ITEM.map(k => [k, t.item[k](r.parts)]), told1 = el('ul'), list = () => told1.replaceChildren(...kinds.filter(([k]) => d.has[k]).map(([k, s]) => el('li', { textContent: s + (d.note[k] && d.note[k].trim() ? (zh ? '：' : ': ') + d.note[k].trim() : '') })));
      if (d.proof === 'yes') box.append(el('p', { className: 'soft', textContent: t.tick }), el('div', { className: 'qt-items' }, ...kinds.map(([k, label]) => {
        const row = el('div', {}, btn((d.has[k] ? '✓ ' : '') + label, 'q-has-' + k, set('q-has-' + k, () => { d.has[k] = !d.has[k]; }), d.has[k]));
        if (d.has[k] && k !== 'items') { const n = el('input', { type: 'text', maxLength: 120, autocomplete: 'off', placeholder: t.ph[k], ariaLabel: label, value: d.note[k] }); n.dataset.k = 'q-note-' + k; n.oninput = () => { d.note[k] = n.value; list(); }; n.onchange = () => { c.danger(n.value); }; row.append(n); } return row; })));
      const gap = missing(d), part = (head, ul, cls) => el('div', { className: 'qt-list ' + cls }, el('b', { textContent: head }), ul); list();
      box.append(...[d.proof === 'yes' && gap.length < 3 ? part(t.have + t.havet, told1, 'have') : null, gap.length ? part(t.gap, el('ul', {}, ...kinds.filter(([k]) => gap.includes(k)).map(x => el('li', { textContent: x[1] }))), 'gap') : null].filter(Boolean),
        el('p', { className: 'head', textContent: t.send }), el('div', { className: 'chips dc-chips', role: 'group' }, ...['en', 'es', 'zh'].map(k => { const b = btn(t.to[k], 'q-to-' + k, set('q-to-' + k, () => { d.to = k; }), d.to === k); b.lang = k; return b; })), el('div', { className: 'ans' }, text),
        el('div', { className: 'chips' }, btn(t.copy, 'q-copy', () => { const no = () => { say.textContent = t.copyno; }; try { navigator.clipboard.writeText(text.textContent).then(() => { say.textContent = t.copied; }, no); } catch (x) { no(); } }, undefined, 'go'), say), el('p', { className: 'soft', textContent: t.only }),
        el('div', { className: 'chips' }, btn(t.rec, 'q-rec', c.record), r.parts === 'rotors' ? null : btn(t.thickq, 'q-thick', c.open, undefined, 'text')));
    }
    fresh(); return box;
  }
  const api = { read, amounts, told, signs, unsafe, start, missing, money, message, lines, draw, T, ITEM, JOB };
  if (node) module.exports = api; else if (M && N && K) root.AtlasQuote = api;
})(typeof self !== 'undefined' ? self : this);
