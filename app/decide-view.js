// Draws "Repair or replace?" and the repair record in the answer panel, from the rules in decide.js. app.js hands over what it needs:
// c = { lang, cat, machine, model, title, d (the answers, kept by app.js), facts, el, svg, back, steps, box(alarm), risk(text), save }
(function (root) {
  const X = root.AtlasPics, { p, c: dot, r, t: word, arrow, yes, bad, g, cup, car, plug, wheel } = X.H;
  const paper = more => r(34, 6, 52, 84, 3) + p('M43 20h34M43 32h34M43 44h22', 'th') + more, wrench = p('M34 82L70 46M66 50a17 17 0 1 0 18-32l-3 13-11 3-8-9a17 17 0 0 0 4 25', 'thick');
  const box = p('M22 40L60 26L98 40V82L60 94L22 82z', 'mid') + p('M22 40L60 54L98 40M60 54V94');
  const PIC = {
    safe: () => p('M60 8L96 20V48Q96 78 60 94Q24 78 24 48V20z', 'b') + p('M42 50l13 14 24-30', 'go'), danger: () => p('M60 10L108 90H12z', 'lit') + word(60, 78, '!', 48),
    yes: () => paper(yes(80, 80)), no: () => paper(bad(80, 80)), unsure: () => paper(dot(80, 78, 13, 'lit') + word(80, 84, '?', 17)),
    self: () => wrench, send: k => k === 'car' ? car(8, 46, .8) + wrench.replace(/<path /g, '<path transform="translate(62 0) scale(.6)" ') : box + arrow(60, 4, 60, 24),
    fresh: k => (k === 'car' ? car(12, 40, 1) : k === 'ebike' ? wheel(34, 72, 15) + wheel(86, 72, 15) + p('M34 72L56 70L48 46M34 72L50 52M56 70L80 48M50 52L78 44M86 72L76 34h-9', 'thick') + p('M40 44h16', 'thick') : k === 'vacuum' ? dot(60, 52, 38, 'mid') + dot(60, 52, 27) + dot(60, 52, 9, 'dark') + dot(60, 70, 5, 'lit') : k === 'dish' ? r(28, 10, 64, 80, 5) + r(28, 10, 64, 13, 5, 'dark') + r(34, 14, 14, 5, 2, 'lit') + r(48, 30, 24, 5, 2, 'mid') + r(28, 82, 64, 8, 2, 'dark') : k === 'printer' ? r(28, 78, 62, 11, 3, 'dark') + r(34, 24, 7, 54, 2) + r(34, 40, 50, 7, 2) + r(56, 34, 17, 20, 3, 'mid') + p('M60 54h9l-3 7h-3z', 'dark') + r(46, 70, 36, 5, 2, 'dark') : r(30, 26, 60, 16, 4) + dot(40, 34, 2.500, 'dark') + dot(49, 34, 2.500, 'dark') + r(66, 42, 24, 42, 2) + r(38, 42, 20, 7, 2, 'mid') + g(48, 72, cup(0, 0), .8) + r(30, 84, 60, 8, 2, 'dark')) + p('M106 10v14M99 17h14M16 14v10M11 19h10', 'go'), cover: () => p('M60 8L96 20V48Q96 78 60 94Q24 78 24 48V20z', 'b') + p('M44 34h32M44 46h32M44 58h20', 'th') + yes(84, 78),
    ask: () => dot(60, 50, 38) + word(60, 68, '?', 50), stop: () => plug(24, 50) + g(88, 50, bad(0, 0), 1.700), steps: () => r(26, 8, 68, 84, 5) + [26, 48, 70].map((y, i) => (i < 2 ? yes(42, y) : dot(42, y, 9)) + p(`M58 ${y}h26`, 'th')).join('')
  };
  const FACE = { start: 'ask', start2: 'ask', stop: 'stop', stopcover: 'stop', cover: 'cover', find: 'unsure', pick: 'steps', steps: 'steps', quote: 'send', price: 'fresh', ship: 'send', repair: 'send', replace: 'fresh' };
  const T = {
    zh: { title: '修，还是换？', tabs: { compare: '该怎么办', record: '维修记录' }, back: '返回', next: '现在该做的',
      q1: '有这些情况吗？', danger: { coffee: '冒烟、焦味、火花、触电，或电线破损', car: '刹车、转向、气囊、汽油味、冒烟或高压电的问题', printer: '冒烟、焦味、火花、摸着发麻、电线破损，或温度停不下来', ebike: '电池鼓、裂、发烫、泡过水或摔过，刹车不灵，或车架有裂缝', vacuum: '冒烟、焦味、火花，或电池鼓、漏、发烫', dish: '冒烟、焦味、火花、摸着发麻，或水流到插座旁边' }, yes: '有', none: '都没有',
      q2: '还在保修期吗？', cover: { yes: '还在保', no: '过期了', unsure: '不确定' }, bought: '什么时候买的？', y: '年', m: '月', until: s => '大约保到 ' + s, was: s => '大约 ' + s + ' 到期', maybe: s => '部分用户可到 ' + s, today: '今天',
      len: n => `美国保修 ${n / 12} 年`, nolen: { maker: '厂家页面没写统一的年限，要按型号问。', seller: '厂家没有公布统一年限，保修找卖家。', none: '没有查到厂家的保修页面，先问卖家。', car: '看车里的保修手册，或带车架号问经销商。' }, from: { 0: '从购买日算', 1: '从送货日算' }, receipt: '要有购买凭证', open: '自己或非授权的人拆修造成的损坏不保', alter: '改动机器造成的损坏不保', dealer: '在别家买的，先找原卖家', gdealer: '有的美国卖家写 2 年，也问一下卖家。', place: '以上是美国的条款。其他国家不同，问卖家。', recall: '查有没有召回', free: '召回的零件，经销商免费修。', ftc: '在美国，不在经销商那里保养或维修，保修不会因此自动失效。', src: '来源', chk: '查阅于',
      q3: '各要花多少钱？', q3t: '知道多少填多少。空着就是“未知”，不会当成 0。', cur: '货币', opt: { self: '自己修', send: { coffee: '送修', car: '去修车店', printer: '寄给厂家修', ebike: '送车店修', vacuum: '联系厂家修', dish: '找人上门修' }, fresh: { coffee: '买新的', car: '换一辆' } },
      f: { part: '零件和工具', fix: '维修费', ship: { coffee: '运费和检测费', car: '拖车和检测费' }, price: '价格' }, unknown: '未知', bad: '请只填数字', guess: '估计', quote: '报价', who: '谁报的，哪天', shut: { danger: '有危险，不要自己修', pro: '这一项要专业人员修', done: '能自己做的检查都做完了' }, onlystep: '只买步骤里说到的零件。', plus: '＋未知', anyway: '还是想先比较费用',
      tips: ['以前花的钱不用算进来，只比接下来要花的。', '修之前问清：修好后保多久？修不好还收费吗？'], old: '旧机器：拔掉电源，查当地怎么回收。',
      say: {
        start: ['先回答两个小问题', '答完就告诉你下一步。'], start2: ['再看保修', '还在保修期，可能不用花钱。'],
        stop: ['停用，找专业人员', '不要自己修。先保证安全，再比较费用。'], stopcover: ['停用，马上联系{call}', '还在保修期。告诉他们看到了什么，不要自己修。'],
        cover: ['先找{call}保修', '先别自己拆，也别先花钱修。'], find: ['先找购买凭证', '翻一下邮箱或订单，看是哪天买的，再问{call}。'],
        pick: ['先选出问题', '很多问题自己几步就能解决，不花钱。'], steps: ['先做完免费的检查', '还有步骤没做，可能不用花钱就能好。'],
        quote: ['先要一个维修报价', '把维修记录发给维修店，问清总价。'], price: ['查一下新的要多少钱', '有了这个数，才能比较。'], ship: ['修可能更便宜，还差一项', '问清运费和检测费，再决定。'],
        repair: ['送修更省钱', '比买新的少花约 {gap}。'], replace: ['买新的更划算', '修理不比买新的便宜。'] }, soft: '数字里有你的估计，先拿到报价再决定。', gosteps: '去做检查', gopick: '选问题', gorec: '做维修记录', call: '打电话 ',
      rec: { oneof: '有，至少一种：', intro: '发给卖家、厂家或维修店，不用从头解释。', only: '只在你的浏览器里，不会上传。', add: '加回：', drop: '去掉这一项', see: '看看发出去的样子', copy: '复制', copied: '已复制', copyno: '无法自动复制，请打开下面的文字，选中复制。', file: '下载', goon: '还没好？接着查', save: '存在这个浏览器', savedok: '已存好。清除浏览器数据会一起删掉。', saveno: '这个浏览器不让保存，请改用下载。', priv: '这里像是电话、邮箱或序列号。分享前最好去掉。', strip: '去掉它', gone: '［已去掉］', head: '维修记录', foot: '由用户用 Repair Atlas 整理。这些是用户看到的情况，不是诊断结论。', serial: '不要写姓名、地址、电话或序列号。维修店需要时，再当面告诉他们。' },
      k: { machine: '机器', problem: '问题', where: '看到问题的位置', seen: '看到的情况', unsure: '没看清，或不确定的', tried: '试过的', skipped: '没做的检查', result: '结果', stop: '停下的原因', maybe: '可能的方向（未确认）', by: '依据', ask: '想请师傅确认', goal: '修好的样子', until: '没查完之前', when: '什么时候开始的', safe: '危险情况', cover: '保修', cost: '费用', status: '现在怎样', src: '参考资料' }, whencar: '年份、公里数；', whenph: '例如：上周开始，每次都这样',
      st: { open: '还没解决', fixed: '修好了', sent: '已送修', replaced: '换新了', paused: '先放着' }, whyq: '卡在哪里？', why: { part: '买不到零件', info: '找不到资料', shut: '打不开', tool: '缺工具', cost: '太贵', time: '没时间', dunno: '不清楚' },
      list: '保存的维修记录', del: '删除', deleted: '已删除', undo: '撤销', openit: '修，还是换？帮我决定' },
    en: { title: 'Repair or replace?', tabs: { compare: 'What should I do?', record: 'Repair record' }, back: 'Back', next: 'Do this next',
      q1: 'Any of these?', danger: { coffee: 'Smoke, burning smell, sparks, a shock or a damaged cord', car: 'Brakes, steering, airbags, a fuel smell, smoke or high voltage', printer: 'Smoke, burning smell, sparks, a tingle, a damaged wire, or heating that will not stop', ebike: 'A battery that is swollen, cracked, hot, soaked or was dropped, weak brakes, or a crack in the frame', vacuum: 'Smoke, burning smell, sparks, or a battery that is swollen, leaking or hot', dish: 'Smoke, burning smell, sparks, a tingle, or water near an outlet' }, yes: 'Yes', none: 'None of these',
      q2: 'Is it still under warranty?', cover: { yes: 'Yes', no: 'No, it ended', unsure: 'Not sure' }, bought: 'When was it bought?', y: 'Year', m: 'Month', until: s => 'Covered until about ' + s, was: s => 'Ended about ' + s, maybe: s => 'Some owners: until ' + s, today: 'Today',
      len: n => `US warranty: ${n / 12} year${n > 12 ? 's' : ''}`, nolen: { maker: 'The maker\'s page gives no single length. Ask about your model.', seller: 'The maker publishes no single length. The seller handles the warranty.', none: 'We found no warranty page from this maker. Ask the seller first.', car: 'See the warranty booklet in the car, or ask a dealer with your VIN.' }, from: { 0: 'from the day it was bought', 1: 'from the day it was delivered' }, receipt: 'You need proof of purchase', open: 'Damage from repairs by you or an unauthorized shop is not covered', alter: 'Damage from altering the machine is not covered', dealer: 'Bought elsewhere? Ask that seller first', gdealer: 'Some US sellers list 2 years, so ask the seller too.', place: 'These are US terms. Other countries differ, so ask the seller.', recall: 'Check for a recall', free: 'Dealers fix recalled parts for free.', ftc: 'In the US, having service or repairs done outside the dealer does not by itself end the warranty.', src: 'Source', chk: 'checked',
      q3: 'What would each one cost?', q3t: 'Fill in what you know. Empty means unknown, never zero.', cur: 'Currency', opt: { self: 'Fix it yourself', send: { coffee: 'Send it in', car: 'Repair shop', printer: 'Send it to the maker', ebike: 'Bike shop', vacuum: 'Repair by the maker', dish: 'Repair at home' }, fresh: { coffee: 'Buy a new one', car: 'Change the car' } },
      f: { part: 'Parts and tools', fix: 'Repair', ship: { coffee: 'Shipping and inspection', car: 'Towing and inspection' }, price: 'Price' }, unknown: 'Unknown', bad: 'Numbers only', guess: 'Guess', quote: 'Quote', who: 'Who, when', shut: { danger: 'Not safe to fix yourself', pro: 'This job needs a professional', done: 'You have done every check an owner can do' }, onlystep: 'Only buy a part that a step names.', plus: ' + unknown', anyway: 'Compare costs anyway',
      tips: ['Leave out money already spent. Compare only what comes next.', 'Before a repair, ask: how long is it guaranteed, and what if it fails?'], old: 'The old machine: unplug it and look up local recycling.',
      say: {
        start: ['Answer two quick questions', 'Then you will see what to do next.'], start2: ['Now check the warranty', 'If it is still covered, the repair may cost nothing.'],
        stop: ['Stop using it and get a professional', 'Do not repair it yourself. Safety first, then cost.'], stopcover: ['Stop using it and contact {call} now', 'It is still under warranty. Say what you saw, and do not repair it yourself.'],
        cover: ['Ask {call} for a warranty repair', 'Do not open it or pay for a repair first.'], find: ['Find the proof of purchase', 'Search your e-mail or orders for the date, then ask {call}.'],
        pick: ['Pick the problem first', 'Many problems take a few free steps to solve.'], steps: ['Finish the free checks first', 'Some steps are left. One of them may solve it for nothing.'],
        quote: ['Get a repair quote', 'Send the repair record to a shop and ask for the full price.'], price: ['Look up the price of a new one', 'You need that number to compare.'], ship: ['Repair may cost less, but one number is missing', 'Ask about shipping and inspection before you decide.'],
        repair: ['Repairing costs less', 'About {gap} less than buying a new one.'], replace: ['A new one is the better deal', 'Repairing it would not cost less.'] }, soft: 'Some numbers are your guesses, so get real quotes before you decide.', gosteps: 'Go to the checks', gopick: 'Pick the problem', gorec: 'Make a repair record', call: 'Call ',
      rec: { oneof: 'Yes, at least one of: ', intro: 'Send it to the seller, the maker or a shop, so you do not have to explain everything again.', only: 'It stays in your browser. Nothing is uploaded.', add: 'Add back: ', drop: 'Leave this out', see: 'See it as it will be sent', copy: 'Copy', copied: 'Copied', copyno: 'Could not copy automatically. Open the text below, select it and copy.', file: 'Download', goon: 'Still not fixed? Go on checking', save: 'Keep in this browser', savedok: 'Saved. Clearing your browser data deletes it too.', saveno: 'This browser does not allow saving. Use Download instead.', priv: 'This looks like a phone number, e-mail address or serial number. Best taken out before sharing.', strip: 'Take it out', gone: '[removed]', head: 'Repair record', foot: 'Put together by the owner with Repair Atlas. These are the owner\'s observations, not a diagnosis.', serial: 'Leave out names, addresses, phone and serial numbers. Give them to the shop directly if it asks.' },
      k: { machine: 'Machine', problem: 'Problem', where: 'Where it shows', seen: 'What was seen', unsure: 'Looked at, but not sure', tried: 'Already tried', skipped: 'Checks not done', result: 'Result', stop: 'Why it stopped', maybe: 'May point to (not confirmed)', by: 'Because of this answer', ask: 'Please check', goal: 'When it is fixed', until: 'Until it is checked', when: 'When it started', safe: 'Danger signs', cover: 'Warranty', cost: 'Costs', status: 'Where it stands', src: 'Sources used' }, whencar: 'Year and mileage; ', whenph: 'For example: since last week, every time',
      st: { open: 'Not fixed yet', fixed: 'Fixed', sent: 'Sent for repair', replaced: 'Replaced', paused: 'On hold' }, whyq: 'What is in the way?', why: { part: 'Cannot get the part', info: 'No instructions', shut: 'Cannot open it', tool: 'Missing a tool', cost: 'Too expensive', time: 'No time', dunno: 'Not sure' },
      list: 'Saved repair records', del: 'Delete', deleted: 'Deleted', undo: 'Undo', openit: 'Repair or replace? Help me decide' }
  };
  const KEYS = ['machine', 'problem', 'where', 'seen', 'unsure', 'tried', 'skipped', 'result', 'stop', 'maybe', 'by', 'until', 'ask', 'goal', 'when', 'safe', 'cover', 'cost', 'status', 'src'];
  const now = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }, day = () => now() + '-' + String(new Date().getDate()).padStart(2, '0');

  function draw(host, c) {
    const K = root.AtlasDecide, t = T[c.lang], li = c.lang === 'zh' ? 0 : 1, zh = !li, { el, d } = c, f = c.facts, w = K.warrantyOf(c.cat, c.model), colon = zh ? '：' : ': ', of = v => typeof v === 'string' ? v : v[c.cat] || v.coffee;   // a section without wording of its own takes the first one's
    const btn = (text, fn, cls, k) => { const b = el('button', { type: 'button', textContent: text, onclick: fn, className: cls || '' }); if (k) b.dataset.k = k; return b; };
    const pic = (name, cls = 'shot') => { const s = el('span', { className: cls, ariaHidden: 'true' }); s.innerHTML = `<svg viewBox="0 0 120 100" aria-hidden="true">${PIC[name](c.cat)}</svg>`; return s; };
    const link = k => el('a', { href: K.S[k][1], target: '_blank', rel: 'noopener', textContent: K.S[k][0] }), cite = k => el('span', { className: 'soft' }, zh ? '（' : ' (', link(k), zh ? '）' : ')');
    const money = n => d.cur + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2 })), month = s => { const [y, m] = s.split('-'); return zh ? y + ' 年 ' + +m + ' 月' : new Date(y, m - 1, 1).toLocaleString('en-US', { month: 'short', year: 'numeric' }); };
    // Draws the page again and keeps the keyboard where it was.
    const again = k => { host.textContent = ''; draw(host, c); const n = k && host.querySelector(`[data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); };
    // Anything typed is read for danger first. A new danger puts the warning on top and closes "fix it yourself".
    const typed = s => { const a = s.trim() && c.risk(s); if (!a || d.danger === 'yes' && !a.kind && !a.hurt) return false; d.danger = 'yes'; d.alarm = a; again(); const n = host.querySelector('.warn'); if (n) { n.tabIndex = -1; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'center' }); } return true; };

    const back = btn(t.back, c.back, 'text'); back.id = 'back'; back.prepend(c.svg('M10 3L5 8l5 5', 16));
    const page = d.page === 'record' ? 'record' : 'compare', go = k => { d.page = k; again('tab-' + k); const s = document.getElementById('scroll'); if (s) s.scrollTop = 0; };
    host.append(back, el('h2', { className: 'big', textContent: t.title }), el('p', { className: 'basis', textContent: [c.machine, c.title].filter(Boolean).join(' · ') }),
      el('div', { className: 'chips wk-tabs', role: 'group' }, ...['compare', 'record'].map(k => { const b = btn(t.tabs[k], () => go(k), '', 'tab-' + k); b.setAttribute('aria-pressed', k === page); return b; })));
    if (d.danger === 'yes') host.append(c.box(d.alarm));

    // One question with picture buttons.
    const ask = (key, opts) => el('div', { className: 'dc-pick', role: 'group' }, ...opts.map(([v, face, text]) => { const b = btn('', () => { d[key] = d[key] === v ? null : v; if (key === 'danger') d.alarm = null; if (key === 'cover') d.byDate = false; again(key + '-' + v); }, '', key + '-' + v); b.append(pic(face), el('span', { textContent: text })); b.setAttribute('aria-pressed', d[key] === v); return b; }));
    const head = (n, text) => el('h2', { className: 'dc-h' }, el('span', { className: 'no', textContent: n, ariaHidden: 'true' }), text);

    function verdict() {
      const a = K.advise(d, f), s = t.say[a.key], put = x => x.replace('{call}', w.call[li]).replace('{gap}', a.gap === undefined ? '' : money(a.gap)), acts = [];
      if (/cover|find/.test(a.key) && w.phone) acts.push(el('a', { className: 'dc-call', href: 'tel:' + w.phone, textContent: t.call + w.phone }));
      if (a.key === 'steps') acts.push(btn(t.gosteps, c.steps, 'go')); if (a.key === 'pick') acts.push(btn(t.gopick, c.steps, 'go'));
      if (/cover|stop|quote|ship|repair/.test(a.key)) acts.push(btn(t.gorec, () => go('record'), 'go'));
      return [pic(FACE[a.key], 'dc-face'), el('div', {}, el('p', { className: 'soft', textContent: t.next }), el('p', { className: 'head', textContent: put(s[0]) }), el('p', { textContent: put(s[1]) + (a.firm === false ? (zh ? '' : ' ') + t.soft : '') }), acts.length ? el('div', { className: 'chips' }, ...acts) : '')];
    }
    function warranty() {
      const [by, bm] = (d.bought || '-').split('-'), y0 = new Date().getFullYear(), sel = (k, name, val, list) => { const s = el('select', { ariaLabel: name, onchange: () => { const y = k === 'by' ? s.value : d.y ?? by, m = k === 'bm' ? s.value : d.m ?? bm; d.y = y; d.m = m; d.bought = y && m ? y + '-' + m : ''; const v = K.covered(w, d.bought, now()); if (v) { d.cover = v.cover; d.byDate = true; } else if (d.byDate) { d.cover = null; d.byDate = false; } again(k); } }, new Option(name, ''), ...list); s.value = val; s.dataset.k = k; return s; };
      const v = K.covered(w, d.bought, now()), when = [sel('by', t.y, d.y ?? by, Array.from({ length: 20 }, (_, i) => new Option(y0 - i, y0 - i))), sel('bm', t.m, d.m ?? bm, Array.from({ length: 12 }, (_, i) => new Option(zh ? i + 1 + ' 月' : new Date(2000, i, 1).toLocaleString('en-US', { month: 'long' }), String(i + 1).padStart(2, '0'))))];
      const facts = [[w.months ? t.len(w.months) + (zh ? '，' : ', ') + t.from[w.from || 0] : t.nolen[c.cat === 'car' ? 'car' : !w.src ? 'none' : w.call[1] === 'the seller' ? 'seller' : 'maker'], w.src], w.note && [w.note[li], w.src], w.more && [w.more[1 + li], w.moreSrc || w.src], w.src === 'gaggia' && [t.gdealer], w.src === 'lm' && [t.dealer], w.receipt && [t.receipt], w.open && [t.open], w.alter && [t.alter], c.cat === 'car' && [t.ftc, 'ftc'], c.cat === 'car' && [t.free, 'nhtsarecalls']].filter(Boolean);
      return [ask('cover', ['yes', 'no', 'unsure'].map(k => [k, k, t.cover[k]])),
        el('div', { className: 'dc-when' }, el('b', { textContent: t.bought }), ...when),
        v ? el('div', { className: 'dc-line ' + v.cover }, el('div', { className: 'track' }, el('i', { style: `width:${v.part * 100}%` }), el('b', { style: `left:${v.part * 100}%`, title: t.today })), el('p', {}, el('span', { textContent: month(d.bought) }), el('span', { textContent: v.cover === 'no' ? t.was(month(v.late || v.end)) : t.until(month(v.end)) + (v.late ? (zh ? '；' : '. ') + t.maybe(month(v.late)) : '') }))) : '',
        el('ul', { className: 'dc-facts' }, ...facts.map(([s, k]) => el('li', {}, s, k ? cite(k) : ''))),
        el('p', { className: 'soft' }, c.cat === 'car' ? '' : t.place + ' ', el('a', { href: K.S[c.cat === 'car' ? 'nhtsarecalls' : 'cpsc'][1], target: '_blank', rel: 'noopener', textContent: t.recall }), (zh ? '。' : '. ') + t.chk + ' ' + (w.checked || K.CHECKED))];
    }
    const bars = el('div', { className: 'dc-bars' }), out = el('div', { className: 'dc-next', role: 'status' });
    const name = o => of(t.opt[o]), text = o => { const x = K.total(d.cost, o); return x.sum === null ? t.unknown : money(x.sum) + (x.missing.length ? t.plus : ''); };
    function sums() {
      const list = ['self', 'send', 'fresh'].filter(o => o !== 'self' || !K.shut(d, f)), x = list.map(o => K.total(d.cost, o)), max = Math.max(...x.map(v => v.sum || 0)) || 1;
      bars.replaceChildren(...x.some(v => v.sum !== null) ? list.map((o, i) => el('div', { className: 'dc-bar' }, el('span', { textContent: name(o) }), el('div', { className: 'track', ariaHidden: 'true' }, x[i].sum === null ? '' : el('i', { style: `width:${Math.max(1, x[i].sum / max * 78)}%` }), x[i].missing.length ? el('em', { textContent: '?' }) : ''), el('b', { textContent: text(o) }))) : []);
    }
    const fresh = () => { out.replaceChildren(...verdict()); sums(); };
    function costs() {
      const field = (o, k) => { const v = (d.cost[o][k] || ''), n = el('input', { type: 'text', inputMode: 'decimal', maxLength: 12, autocomplete: 'off', placeholder: t.unknown, value: v }), err = el('span', { className: 'dc-err', role: 'alert' }), chk = () => { const wrong = !!n.value.trim() && K.amount(n.value) === null; err.textContent = wrong ? t.bad : ''; n.setAttribute('aria-invalid', wrong); }; n.dataset.k = o + '-' + k; n.oninput = () => { d.cost[o][k] = n.value; chk(); fresh(); }; chk(); return el('label', {}, el('span', { textContent: of(t.f[k]) }), el('span', { className: 'dc-money' }, el('i', { textContent: d.cur }), n), err); };
      const card = o => { const no = o === 'self' && K.shut(d, f), firm = !!d.quote[o], q = o !== 'self' && el('div', { className: 'dc-firm', role: 'group' }, ...[[false, 'guess'], [true, 'quote']].map(([v, k]) => { const b = btn(t[k], () => { d.quote[o] = v; again(o + '-' + k); }, '', o + '-' + k); b.setAttribute('aria-pressed', firm === v); return b; }));
        const who = firm && el('input', { type: 'text', maxLength: 80, className: 'dc-who', placeholder: t.who, ariaLabel: t.who, value: d.who[o] || '' }); if (who) { who.oninput = () => { d.who[o] = who.value; }; who.onchange = () => typed(who.value); }
        return el('div', { className: 'dc-card' + (no ? ' off' : '') }, pic(o), el('h3', { textContent: name(o) }), ...no ? [el('p', { className: 'soft', textContent: t.shut[no] })] : [...K.FIELDS[o].map(k => field(o, k)), q || el('p', { className: 'soft', textContent: t.onlystep }), who || '']); };
      const cur = el('select', { ariaLabel: t.cur, onchange: () => { d.cur = cur.value; again('cur'); } }, ...['$', 'C$', 'A$', '€', '£', '¥'].map(x => new Option(x, x))); cur.value = d.cur; cur.dataset.k = 'cur';
      return [el('p', { className: 'dc-top' }, el('span', { textContent: t.q3t }), cur), el('div', { className: 'dc-cards' }, ...['self', 'send', 'fresh'].map(card)), bars,
        el('ul', { className: 'dc-facts' }, ...t.tips.map(s => el('li', { textContent: s })), c.cat === 'car' ? '' : el('li', {}, t.old, cite('epa')))];
    }
    if (page === 'compare') {
      host.append(out, head(1, t.q1), el('p', { className: 'dc-list', textContent: of(t.danger) }), ask('danger', [['no', 'safe', t.none], ['yes', 'danger', t.yes]]), head(2, t.q2), ...warranty());
      // Covered by the warranty: the claim comes first, so the costs are folded away.
      const part = [head(3, t.q3), ...costs()]; host.append(...d.cover === 'yes' ? [(() => { const x = el('details', { className: 'every', open: !!d.all }, el('summary', { textContent: t.anyway }), ...part); x.ontoggle = () => { d.all = x.open; }; return x; })()] : part); fresh(); return;
    }

    // --- The record. Lines start from what the reader did here; they can change or drop any of them. ---
    const R = t.rec, list = x => x.map(s => '- ' + s).join('\n');
    const costText = ['send', 'fresh'].filter(o => K.total(d.cost, o).sum !== null).map(o => name(o) + colon + text(o) + (zh ? '（' : ' (') + t[d.quote[o] ? 'quote' : 'guess'] + (d.quote[o] && d.who[o] ? ', ' + d.who[o] : '') + (zh ? '）' : ')')).join('\n');
    const safe = s => K.clean(s || '', R.gone);
    const auto = { machine: c.machine, problem: safe(f.problem || c.title), skipped: list(f.skipped || []), result: f.result || '', stop: f.stop || '', where: f.where || '', seen: safe(list(f.seen)), unsure: list(f.unsure || []), tried: list(f.tried), maybe: f.maybe || '', by: safe(f.by), ask: list(f.ask || []), goal: f.goal || '', until: f.until || '', when: '', safe: d.danger === 'yes' ? R.oneof + of(t.danger) : d.danger === 'no' ? t.none : '',
      cover: [d.cover && t.cover[d.cover], d.bought && t.bought.replace(/[？?]$/, '') + colon + month(d.bought)].filter(Boolean).join(zh ? '；' : '; '), cost: costText, status: d.status ? t.st[d.status] + (d.status === 'open' && d.why ? (zh ? '；' : '; ') + t.why[d.why] : '') : '', src: f.src.map(s => s[0] + ' ' + s[1]).join('\n') + (f.checked ? '\n' + t.chk + ' ' + f.checked : '') };
    const val = k => d.over[k] ?? auto[k], used = () => KEYS.filter(k => !d.gone.includes(k) && val(k).trim());
    const whole = () => [R.head + ' · ' + day(), '', ...used().map(k => t.k[k] + colon + (val(k).includes('\n') ? '\n' : '') + val(k).trim()), '', R.foot].join('\n');
    const see = el('div', { className: 'ans' }), say = el('span', { className: 'soft', role: 'status' }), show = () => { see.textContent = whole(); };
    const row = k => {
      const box = el('textarea', { rows: 1, value: val(k), maxLength: 2000, placeholder: k === 'when' ? (c.cat === 'car' ? t.whencar : '') + t.whenph : '', ariaLabel: t.k[k] }), warn = el('div', { className: 'dc-priv' }), fit = () => { box.style.height = 'auto'; box.style.height = box.scrollHeight + 2 + 'px'; };
      const look = () => { const hit = k !== 'src' && k !== 'machine' && K.personal(box.value).length; warn.replaceChildren(...hit ? [el('span', { textContent: R.priv }), btn(R.strip, () => { d.over[k] = K.clean(box.value, R.gone); again('row-' + k); })] : []); };
      box.dataset.k = 'row-' + k; box.oninput = () => { d.over[k] = box.value; fit(); look(); show(); }; box.onchange = () => { if (k !== 'safe' && k !== 'src') typed(box.value); }; look(); requestAnimationFrame(fit);
      const x = btn('×', () => { d.gone.push(k); again('add-' + k); }, 'text', 'x-' + k); x.setAttribute('aria-label', R.drop + colon + t.k[k]);
      return el('div', { className: 'dc-row' }, el('b', { textContent: t.k[k] }), box, x, warn);
    };
    const chips = (key, map) => el('div', { className: 'chips dc-chips', role: 'group' }, ...Object.keys(map).map(k => { const b = btn(map[k], () => { d[key] = d[key] === k ? '' : k; delete d.over.status; d.gone = d.gone.filter(x => x !== 'status'); again(key + '-' + k); }, '', key + '-' + k); b.setAttribute('aria-pressed', d[key] === k); return b; }));
    const file = () => { const a = el('a', { href: URL.createObjectURL(new Blob(['\ufeff' + whole()], { type: 'text/plain;charset=utf-8' })), download: 'repair-record-' + day() + '.txt' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    const copy = () => { const no = () => { say.textContent = R.copyno; }; try { navigator.clipboard.writeText(whole()).then(() => { say.textContent = R.copied; }, no); } catch (x) { no(); } };
    const shown = KEYS.filter(k => !d.gone.includes(k) && (val(k).trim() || k === 'when' || d.over[k] !== undefined)), out2 = d.gone.filter(k => k === 'when' || val(k).trim());
    host.append(...(c.goOn && d.danger !== 'yes' ? [el('div', { className: 'chips' }, btn(R.goon, c.goOn, 'go', 'goon'))] : []), el('p', { textContent: R.intro }), el('p', { className: 'dc-lock' }, c.svg('M6 11V8a6 6 0 0 1 12 0v3M4 11h16v10H4zM12 15v3', 24), el('span', {}, el('b', { textContent: R.only }), ' ' + R.serial)),
      el('h2', { className: 'dc-h', textContent: t.k.status }), chips('status', t.st), ...d.status === 'open' ? [el('p', { textContent: t.whyq }), chips('why', t.why)] : [],
      el('div', { className: 'dc-doc' }, ...shown.map(row)), out2.length ? el('div', { className: 'chips dc-chips' }, el('span', { className: 'soft', textContent: R.add }), ...out2.map(k => btn('+ ' + t.k[k], () => { d.gone = d.gone.filter(x => x !== k); again('row-' + k); }, '', 'add-' + k))) : '',
      el('div', { className: 'chips dc-out' }, btn(R.copy, copy, 'go', 'copy'), btn(R.file, file, '', 'file'), btn(R.save, () => { say.textContent = c.save() ? R.savedok : R.saveno; }, '', 'save')), say,
      el('details', { className: 'every' }, el('summary', { textContent: R.see }), see)); show();
  }
  root.AtlasDecideView = { T, draw };
})(self);
