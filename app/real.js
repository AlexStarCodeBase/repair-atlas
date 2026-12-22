// "Real repairs": what happened when machines with this problem were taken to repair events. Data and its licence are in cases.js.
// Only counts are shown, never percentages or brand rankings: the records are too few and too uneven for that.
(function (root) {
  const D = typeof module !== 'undefined' ? require('./cases.js') : root.AtlasCases;
  // Which record group belongs to which answer. Answers that no group fits show nothing.
  const GROUP = { noflow: 'water', airlock: 'water', slow: 'water', gasketleak: 'leak', under: 'leak', steam: 'steam', noheat: 'heat', nopower: 'power', trip: 'power', lowp: 'pressure', anocoffee: 'water', awater: 'water', aleak: 'leak', amilk: 'steam', apower: 'power' };
  const ORDER = ['fixed', 'later', 'gave', 'unknown'], FEW = 20;
  const T = {
    en: {
      head: 'Real repairs', groups: { water: 'No water, or very little', leak: 'Leaks', steam: 'Steam or milk frother', heat: 'Does not heat', power: 'No power, or trips the power', pressure: 'Not enough pressure', grinder: 'Grinder', other: 'Another problem', unclear: 'Problem not clear from the record' },
      r: { fixed: 'Fixed', later: 'Not fixed yet, but could be', gave: 'Given up', unknown: 'Result not recorded' },
      sum: (n, g) => `Volunteers at repair events looked at ${n} home espresso machines with this problem: ${g}.`, few: 'These are only a few records, so do not read much into the numbers.',
      did: 'What fixed it', didn: (k, n) => `${k} of the ${n} fixed records say how`, stuck: 'Why it was not fixed', stuckn: (k, n) => `${k} of the ${n} unfixed records clearly say one of these`,
      d: { clean: 'Cleaned or descaled', none: 'Nothing broken: refilled, restarted or explained', pump: 'New pump', seal: 'Seal replaced or cleaned', part: 'Another part repaired or replaced', hose: 'Hose or pipe joint refitted', wire: 'Wire, plug or switch repaired', fuse: 'Thermal fuse replaced', np: 'A part was needed', nf: 'Cause not found, or no time left' },
      ex: 'Examples', open: 'See real repairs', opent: n => `What happened to ${n} home espresso machines at repair events`, back: 'Back',
      intro: (n, a, b, c) => `We read ${n} records of home espresso machines taken to community repair events from ${a} to ${b}, and sorted them by problem. The failures are included. The numbers cover all of them; ${c} are written out below as examples.`,
      which: 'Problem', result: 'Result', every: 'All', shown: n => `${n} of ${D.cases.length} written examples`, nothing: 'We have no written example for this choice. The counts above still include it.',
      all: 'All kinds of coffee maker', allt: n => `The same data holds ${n} coffee maker records of every kind, including pod and filter machines.`, why: 'Why machines were given up', whyn: (k, n) => `${k} of the ${n} given-up records state a reason`,
      w: { nopart: 'Part not available', price: 'Part too expensive', open: 'No way to open it', info: 'No repair information', tools: 'Missing tools', worn: 'Too worn out' },
      care: 'These are records, not instructions. Some repairers opened the machine. For what you can safely do yourself, follow the steps on this site.',
      limit: 'Most records come from volunteer events in Europe. They rarely name the exact model and may include a few fully automatic machines. They cannot tell you how reliable a brand is.',
      age: n => n === 1 ? '1 year old' : `${n} years old`, src: 'Source', srct: 'and its partner organisations, July 2025 edition', chg: 'Sorted and summarised by us, licence', rec: 'record', nobrand: 'Brand not recorded'
    },
    zh: {
      head: '真实维修记录', groups: { water: '不出水或出水很少', leak: '漏水', steam: '蒸汽或打奶泡的问题', heat: '不加热', power: '开不了机或跳闸', pressure: '压力不够', grinder: '磨豆机的问题', other: '其他问题', unclear: '记录没写清是什么问题' },
      r: { fixed: '修好了', later: '当时没修好，但还能修', gave: '放弃维修', unknown: '没有记录结果' },
      sum: (n, g) => `有 ${n} 台家用意式咖啡机因为这类问题被送到维修活动，由志愿者检查：${g}。`, few: '记录很少，这些数字只能当个参考。',
      did: '怎么修好的', didn: (k, n) => `修好的 ${n} 条里，${k} 条写了方法`, stuck: '为什么没修好', stuckn: (k, n) => `没修好的 ${n} 条里，${k} 条明确写了下面的原因`,
      d: { clean: '清洗或除垢', none: '没有坏：加水、重启或讲解用法就好了', pump: '换水泵', seal: '更换或清洁密封圈', part: '修理或更换其他零件', hose: '重新接好水管或接头', wire: '修好电线、插头或开关', fuse: '换温度保险丝', np: '需要零件', nf: '没找到原因，或时间不够' },
      ex: '例子', open: '看真实维修记录', opent: n => `${n} 台家用意式咖啡机送去维修活动后，结果怎么样`, back: '返回',
      intro: (n, a, b, c) => `我们读了 ${n} 条家用意式咖啡机的记录，按问题分好类。这些机器在 ${a} 到 ${b} 年间被送到社区维修活动。没修好的也都算在内。数量按全部记录统计，下面写出其中 ${c} 条作例子。`,
      which: '问题', result: '结果', every: '全部', shown: n => `写出的 ${D.cases.length} 个例子中的 ${n} 个`, nothing: '这个选择下没有写好的例子，上面的数量仍然包含它们。',
      all: '所有种类的咖啡机', allt: n => `同一份数据里共有 ${n} 条各类咖啡机的记录，包括胶囊机和滴滤机。`, why: '为什么放弃维修', whyn: (k, n) => `放弃维修的 ${n} 条里，${k} 条写了原因`,
      w: { nopart: '买不到零件', price: '零件太贵', open: '机器拆不开', info: '找不到维修资料', tools: '缺少工具', worn: '磨损太严重' },
      care: '这些是记录，不是操作步骤。有些维修的人打开了机器。你自己能安全做什么，请按本站的步骤来。',
      limit: '记录大多来自欧洲的志愿者维修活动，很少写明具体型号，也可能混有少量全自动机。不能用来判断哪个品牌更可靠。',
      age: n => `用了 ${n} 年`, src: '来源', srct: '及其合作组织，2025 年 7 月版', chg: '由我们分类并改写，许可', rec: '记录', nobrand: '没写品牌'
    }
  };
  const total = c => ORDER.reduce((n, k) => n + c[k], 0), sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(k => k != null)); return n; };
  const link = (text, href) => Object.assign(el('a', '', text), { href, target: '_blank', rel: 'noopener' });
  const num = (n, lang) => n.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
  const place = (code, lang) => { const two = { NLD: 'NL', BEL: 'BE', DEU: 'DE', FRA: 'FR', DNK: 'DK', GBR: 'GB', CAN: 'CA', NZL: 'NZ', AUT: 'AT', ITA: 'IT', AUS: 'AU', ESP: 'ES', USA: 'US' }[code]; try { return two ? new Intl.DisplayNames([lang === 'zh' ? 'zh-CN' : 'en'], { type: 'region' }).of(two) : code; } catch (x) { return code; } };
  // One bar per result, each with its name and count beside it, so colour is never the only sign.
  function results(c, lang) {
    const n = total(c);
    return el('ul', 'rr-res', ...ORDER.filter(k => c[k]).map(k => { const b = el('i', 'rr-' + k); b.style.width = Math.max(1.5, c[k] / n * 100) + '%'; b.setAttribute('aria-hidden', 'true'); return el('li', '', el('span', '', T[lang].r[k]), el('b', '', num(c[k], lang)), el('span', 'rr-track', b)); }));
  }
  const tops = (o, names, lang) => el('ul', 'rr-tops', ...Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => el('li', '', el('b', '', num(n, lang)), el('span', '', names[k]))));
  function reasons(c, lang) {
    const t = T[lang], box = el('div', 'rr-two'), miss = c.later + c.gave;
    if (sum(c.did)) box.append(el('div', '', el('h3', '', t.did), el('p', 'soft', t.didn(sum(c.did), c.fixed)), tops(c.did, t.d, lang)));
    if (sum(c.stuck)) box.append(el('div', '', el('h3', '', t.stuck), el('p', 'soft', t.stuckn(sum(c.stuck), miss)), tops(c.stuck, t.d, lang)));
    return box;
  }
  function card(x, lang) {
    const t = T[lang], dot = lang === 'zh' ? '，' : ', ';
    return el('li', 'rr-case', el('p', 'rr-tag rr-t-' + x.r, t.r[x.r]), el('p', '', x[lang]), x.why ? el('p', '', t.stuck + (lang === 'zh' ? '：' : ': ') + t.w[x.why]) : null,
      el('p', 'soft', [x.brand || t.nobrand, x.age ? t.age(x.age) : null, place(x.at, lang), x.y].filter(Boolean).join(dot) + ' · ' + t.rec + ' ' + x.id));
  }
  function source(lang) {
    const t = T[lang], s = D.source, c = lang === 'zh' ? '：' : ': ';
    return el('div', 'src', el('p', '', el('b', '', t.src + c), link(s.name, s.url), ' ' + t.srct + (lang === 'zh' ? '（' : ' ('), link('GitHub', s.data), lang === 'zh' ? '）。' : '). ', t.chg + ' ', link(s.licence, s.licenceUrl), lang === 'zh' ? '。' : '.'), el('p', 'soft', t.limit));
  }
  // Under an answer: this problem only, one repaired and one that was not.
  function brief(id, lang, more) {
    const g = GROUP[id], c = g && D.groups[g]; if (!c) return null;
    const t = T[lang], n = total(c), of = D.cases.filter(x => x.g === g), two = [of.find(x => x.r === 'fixed'), of.find(x => x.r !== 'fixed')].filter(Boolean);
    const b = el('button', '', t.open); b.type = 'button'; b.onclick = () => more(g);
    const box = el('details', 'all rest rr', el('summary', '', t.head + (lang === 'zh' ? `（${n} 条）` : ` (${n})`)), el('p', '', t.sum(num(n, lang), t.groups[g].toLowerCase())), n < FEW ? el('p', 'soft', t.few) : null, results(c, lang), reasons(c, lang), el('h3', '', t.ex), el('ul', 'rr-list', ...two.map(x => card(x, lang))), el('p', 'soft', t.care), b, source(lang));
    return box;
  }
  // The way in from the list of common problems.
  function entry(lang, open) {
    const t = T[lang], b = el('button', '', el('span', 'name', el('b', '', t.open), el('span', 'soft', t.opent(total(D.read))))); b.type = 'button'; b.onclick = () => open('');
    return el('div', 'rr-in', b);
  }
  // The full page. at = { g, r }, kept by the caller so that a language switch keeps the choice.
  function page(lang, at, back) {
    const t = T[lang], out = el('div', 'rr'), body = el('div'), b = el('button', 'text', '‹ ' + t.back); b.type = 'button'; b.id = 'back'; b.onclick = back;
    const pick = (label, key, names) => { const s = el('select', '', new Option(t.every, ''), ...Object.entries(names).map(([k, v]) => new Option(v, k))); s.value = at[key]; s.onchange = () => { at[key] = s.value; fill(); }; return el('label', '', el('span', '', label), s); };
    const fill = () => {
      const c = at.g ? D.groups[at.g] : D.read, list = D.cases.filter(x => (!at.g || x.g === at.g) && (!at.r || x.r === at.r));
      body.replaceChildren(...[results(c, lang), total(c) < FEW ? el('p', 'soft', t.few) : null, at.g ? reasons(c, lang) : null, el('h3', '', t.shown(list.length)), list.length ? el('ul', 'rr-list', ...list.map(x => card(x, lang))) : el('p', 'soft', t.nothing)].filter(Boolean));
    };
    fill();
    const a = D.all, h = el('h2', 'big', t.head); h.tabIndex = -1;
    out.append(b, h, el('p', '', t.intro(num(total(D.read), lang), D.read.from, D.read.to, D.cases.length)), el('p', 'rr-care', t.care), el('div', 'rr-pick', pick(t.which, 'g', t.groups), pick(t.result, 'r', t.r)), body,
      el('details', 'all rest', el('summary', '', t.all), el('p', '', t.allt(num(total(a), lang))), results(a, lang), el('h3', '', t.why), el('p', 'soft', t.whyn(num(sum(a.why), lang), num(a.gave, lang))), tops(a.why, t.w, lang)), source(lang));
    return out;
  }
  const api = { GROUP, T, brief, entry, page };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasReal = api;
})(typeof self !== 'undefined' ? self : this);
