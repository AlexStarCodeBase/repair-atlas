// "What do I buy?": press a supply and a small card opens with a description to copy, for a shop search or an AI tool, and a way to look it up on Google.
// The words are in buy-data.js, or in a section's own file. Nothing is made up on the spot and nothing is sent: Google opens only when the reader presses it.
(function (root) {
  const node = typeof module !== 'undefined', packs = () => node ? [require('./buy-data.js').pack] : root.AtlasBuys || [], D = node ? require('./buy-data.js') : root.AtlasBuyData;
  const find = id => { for (const p of packs()) if (p.items[id]) return { id, S: p.S, ...p.items[id] }; return null; };
  // What a step of a section names. words = the step in English.
  const named = (cat, words) => packs().flatMap(p => Object.keys(p.items).filter(id => { const on = p.items[id].on; return on && on[cat] && on[cat].test(words); }));
  // The description, and the address of the search. at = { model, car, words }: the full name of the machine, added only to what has to fit it, whether it is a car (then the year counts too),
  // and the English words of the step, from which the figure is taken (spec).
  const figure = (x, at) => { const all = x.spec && at && at.words ? [...new Set([...at.words.matchAll(x.spec)].map(m => m[1]))] : []; return all.length === 1 ? all[0] : ''; }, fits = (x, at) => x.fit && at && at.model || '';
  const text = (x, li, at) => { const f = figure(x, at), m = fits(x, at), car = at && at.car; return x.say[li] + (f ? li ? ` Spec: ${f}.` : `规格：${f}。` : '') + (m ? li ? ` To fit: ${m}${car ? ', add your model year' : ''}.` : `要适合 ${m}${car ? '，加上你的年份' : ''}。` : ''); };
  const link = (x, at) => 'https://www.google.com/search?q=' + encodeURIComponent([x.find, figure(x, at), fits(x, at)].filter(Boolean).join(' '));

  // What the laundry guide needs, for the whole plan or for one of its steps. s = the answers, plan = the plan of care.js, k = the kind of clothes.
  function laundry(s, plan, k, step) {
    if (!D || !plan) return []; if (plan.stop) return k.id === 'leather' ? ['suede'] : []; const S = node ? require('./care-data.js').S : root.AtlasCareData.S, soap = D.SOAP[k.id] || (plan.way === 'hand' ? 'gentle' : 'he');
    const of = x => {
      if (x.id === 'soap' || x.id === 'basin') return [soap];
      if (x.id === 'stain') { if (x.items.some(a => a === S.nodye || a === S.noalcohol)) return []; const list = D.STAIN[s.stain] || [soap]; return k.id === 'shell' ? [soap] : k.mild ? [soap, ...list.filter(y => y === 'alcohol')] : list; }
      if (x.id === 'prep') return x.items.some(a => /洗衣袋/.test(a[0])) ? ['bag'] : [];
      if (x.id === 'dry') return k.id === 'down' && ['low', 'medium'].includes(x.dry) ? ['balls'] : k.id === 'suit' && x.dry === 'hang' ? ['hanger'] : x.dry === 'flat' ? ['rack'] : [];
      return [];
    };
    return [...new Set(step ? of(step) : [soap, ...plan.steps.flatMap(of)])];
  }

  const T = [{ open: '该买什么', head: '要买的东西', close: '关闭', lead: '复制下面的描述，贴到购物网站、Google 或 AI 工具里搜。', copy: ['复制中文', '复制英文'], done: '已复制', no: '没能自动复制，请选中上面的文字复制。', go: '用 Google 搜', not: '别买成：', mind: '留意：', src: '依据：', new: '在新页面打开' },
    { open: 'What to buy', head: 'What to buy', close: 'Close', lead: 'Copy the description and paste it into a shop, Google or an AI tool.', copy: ['Copy Chinese', 'Copy'], done: 'Copied', no: 'Could not copy automatically. Select the text above and copy it.', go: 'Search Google', not: 'Do not buy: ', mind: 'Keep in mind: ', src: 'Based on: ', new: 'opens in a new page' }];
  // c = { el, li, ids, at, for }: at = the supply that was pressed, for = the machine and the step (see text). The card closes with Escape, the cross or a press beside it, and the reader is back where they were.
  function open(c) {
    const { el, li } = c, on = c.for, t = T[li], all = c.ids.map(find).filter(Boolean), was = document.activeElement; if (!all.length) return; let x = all.find(y => y.id === c.at) || all[0], timer = 0;
    const btn = (s, fn, cls) => el('button', { type: 'button', textContent: s, onclick: fn, className: cls || '' }), say = el('p', { className: 'by-say', role: 'status' }), body = el('div', { className: 'by-body', tabIndex: -1 }), name = el('h2', { id: 'by-t' }), langs = li ? [1] : [1, 0];
    const words = i => { const p = el('p', { textContent: text(x, i, on) }); p.lang = i ? 'en' : 'zh'; return p; };
    const copies = langs.map(i => { const b = btn(t.copy[i], () => { const no = () => { say.textContent = t.no; }; try { navigator.clipboard.writeText(text(x, i, on)).then(() => { reset(); b.textContent = t.done + ' ✓'; b.classList.add('ok'); say.textContent = t.done; timer = setTimeout(reset, 2200); }, no); } catch (e) { no(); } }, i ? 'by-main' : 'by-alt'); return b; });
    const reset = () => { clearTimeout(timer); say.textContent = ''; copies.forEach((b, j) => { b.textContent = t.copy[langs[j]]; b.classList.remove('ok'); }); };
    const go = el('a', { className: 'by-alt', target: '_blank', rel: 'noopener noreferrer', textContent: t.go + ' ↗', title: t.new }), line = (head, a, cls) => a ? el('p', { className: cls }, el('b', { textContent: head }), a[li]) : null;
    const show = () => { reset(); name.textContent = x.name[li]; go.href = link(x, on); tabs.forEach((b, i) => b.setAttribute('aria-pressed', all[i] === x)); const src = (x.src || []).map(k => x.S[k]).filter(Boolean);
      body.replaceChildren(...[el('div', { className: 'by-text' }, ...(li ? [1] : [0, 1]).map(words)), line(t.not, x.not, 'by-not'), line(t.mind, x.mind, 'by-mind'), src.length ? el('p', { className: 'by-src' }, t.src, ...src.flatMap(([n, u], i) => [i ? (li ? '; ' : '；') : '', el('a', { href: u, target: '_blank', rel: 'noopener', textContent: n })])) : null].filter(Boolean)); body.scrollTop = 0; };
    const tabs = all.length > 1 ? all.map(y => btn(y.name[li], () => { x = y; show(); })) : [], cross = btn('×', () => page.close(), 'by-x'); cross.setAttribute('aria-label', t.close);
    const page = el('dialog', { className: 'by', onclose: () => { clearTimeout(timer); page.remove(); if (was && was.isConnected) was.focus({ preventScroll: true }); }, onclick: e => { if (e.target === page) page.close(); } },
      el('div', { className: 'by-in' }, el('div', { className: 'by-top' }, el('p', { textContent: t.head }), cross), tabs.length ? el('div', { className: 'by-tabs', role: 'group', ariaLabel: t.head }, ...tabs) : '', name, el('p', { className: 'by-lead', textContent: t.lead }), body, el('div', { className: 'by-acts' }, ...copies, go), say));
    page.setAttribute('aria-labelledby', 'by-t'); show(); document.body.append(page); page.showModal(); copies[0].focus({ preventScroll: true });
  }

  const api = { T, packs, find, named, text, link, laundry, open };
  if (node) module.exports = api; else root.AtlasBuy = api;
})(typeof self !== 'undefined' ? self : this);
