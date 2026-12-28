// Draws "How do I wash this?" over the whole window, like the guided line: the clothes on the left, one card on the right, one main button. The rules are in care.js, the words in care-data.js.
// The rows of buttons stand in the same place on every screen. app.js hands over el, the language and the ways out (setup). Nothing here is sent or uploaded; only the washer is remembered, in this browser.
(function (root) {
  const C = root.AtlasCare, P = root.AtlasCarePics, D = C && C.D; if (!C || !P || !D) return;   // a file did not arrive: the section goes on without this page
  const T = [{
    name: '什么衣服怎么洗', stage: ['选衣服', '问几句', '定洗法', '动手洗', '晾干'], steps: '走到哪一步', lang: 'English', word: '洗衣服', out: '回到首页', back: '上一步', wrong: '内容有错？告诉我们', danger: '冒烟、焦味或触电？',
    most: n => n > 1 ? `最多还有 ${n} 题` : '最后一题', kind: '这次洗什么？', label: '看水盆图案，洗标让怎么洗？', labelt: '洗标一般缝在领口或侧边。', soil: '这次脏成什么样？', soilt: '有几种就选最严重的那种。', washer: '你用的是哪台洗衣机？', washert: '只问这一次，记在你自己的浏览器里。型号写在机器的铭牌上。', any: '别的洗衣机',
    LABEL: { machine: '可以机洗', hand: '只能手洗', no: '水盆打了叉', none: '没有洗标' }, LCHIP: { machine: '洗标：可以机洗', hand: '洗标：只能手洗', no: '洗标：不可水洗', none: '没有洗标' }, SOIL: { normal: '平常脏', heavy: '很脏，汗味重', oil: '沾了食用油', fuel: '沾了汽油、溶剂' },
    best: '照这样洗', byhand: '用手洗', plan: k => `${k}这样洗`, rows: { cycle: '程序', temp: '水温', spin: '脱水', soap: '洗涤剂', dry: '晾干', rinse: '加漂' }, usual: '用程序自带的', bylabel: '照洗标；没写就选冷水', first: '以衣服上的洗标为准。洗标写得更严，就听洗标的。', start: '开始，一步一步来', change: '换一台洗衣机', why: '为什么这样洗', whyshut: '收起', another: '洗别的衣服', yours: '你这台面板上的名字', common: '常见的叫法，你那台可能不同', none: '你这台没有这一档', handrows: { water: ['水', '凉到微温，不超过 30°C'], soap: '洗涤剂', time: ['泡', ''] },
    step: (i, n) => `第 ${i} 步，共 ${n} 步`, ok: { stain: '处理好了', prep: '收拾好了', load: '放好了', soap: '放好了', set: '按下开始了', basin: '水备好了', soak: '泡好了', rinse: '漂干净了', press: '水压出来了', dry: '晾上了' }, tumble: '烘上了', set: (c, t, s) => `选 ${c}${t ? '，水温 ' + t : ''}${s ? '，脱水 ' + s : ''}`, setdef: '脱水不用改，用程序自带的那一档。', setlabel: '洗标写了水温就照洗标。', last: '最后再看一眼，比洗标热就调低一档。',
    done: '这一桶安排好了', donet: k => `${k}就这样洗。下次再来，洗衣机不用重新选。`, donea: k => `${k}就这样洗。`, src: '依据：', ours: '（我们的建议）', page: n => `第 ${n} 页`, note: '示意图，和实物不完全一样。仅供参考，我们不承担法律责任。', stops: { fuel: ['别放进洗衣机，也别烘', '有起火的危险'], no: ['这件别下水', '洗标不让水洗'], nolabel: ['这件先别洗', '先问清楚'], washer: ['这件别放进你这台洗衣机', '你的洗衣机说明书不让洗'] },
    card: '什么衣服怎么洗', cardt: '选好衣服，给你一套照着做的洗法。', cardk: k => `${k}怎么洗？`, temps: '水温 Temp', spins: '脱水 Spin'
  }, {
    name: 'How do I wash this?', stage: ['Clothes', 'Check', 'Plan', 'Wash', 'Dry'], steps: 'Where you are', lang: '中文', word: 'Laundry', out: 'Back to the start', back: 'Back', wrong: 'Something wrong here? Tell us', danger: 'Smoke, burning smell, shock?',
    most: n => n > 1 ? `${n} questions left at most` : 'Last question', kind: 'What are you washing?', label: 'Which tub is on the care label?', labelt: 'The label is usually sewn in at the neck or a side seam.', soil: 'How dirty is it?', soilt: 'If more than one fits, pick the worst.', washer: 'Which washer do you have?', washert: 'Asked only once and kept in your own browser. The model is on the washer\'s rating label.', any: 'Another washer',
    LABEL: { machine: 'Machine wash', hand: 'Hand wash', no: 'Crossed out', none: 'No label' }, LCHIP: { machine: 'Label: machine wash', hand: 'Label: hand wash', no: 'Label: do not wash', none: 'No label' }, SOIL: { normal: 'Normal', heavy: 'Very dirty, sweaty', oil: 'Cooking oil on it', fuel: 'Gasoline, solvent' },
    best: 'Wash it like this', byhand: 'By hand', plan: k => k, rows: { cycle: 'Cycle', temp: 'Water', spin: 'Spin', soap: 'Soap', dry: 'Dry', rinse: 'Rinse' }, usual: 'As the cycle sets it', bylabel: 'As the label says, else cold', first: 'The care label on the garment comes first. If it is stricter, follow it.', start: 'Start, one step at a time', change: 'Change washer', why: 'Why like this', whyshut: 'Hide', another: 'Wash something else', yours: 'the name on your panel', common: 'a common name, yours may differ', none: 'your washer has no such setting', handrows: { water: ['Water', 'Cool to lukewarm, 30°C (86°F) at most'], soap: 'Soap', time: ['Soak', ''] },
    step: (i, n) => `Step ${i} of ${n}`, ok: { stain: 'Done', prep: 'They are ready', load: 'It is loaded', soap: 'It is in', set: 'I pressed start', basin: 'The water is ready', soak: 'It has soaked', rinse: 'The water runs clear', press: 'The water is out', dry: 'It is drying' }, tumble: 'It is in the dryer', set: (c, t, s) => `Choose ${c}${t ? ', ' + t + ' water' : ''}${s ? ', ' + s + ' spin' : ''}`, setdef: 'Leave the spin as the cycle sets it.', setlabel: 'If the label gives a temperature, use that one.', last: 'One last look: if this is hotter than the label allows, go one lower.',
    done: 'This load is taken care of', donet: k => `That is how to wash ${k}. Next time you do not have to choose the washer again.`, donea: k => `That is how to wash ${k}.`, src: 'Based on: ', ours: ' (our own advice)', page: n => `page ${n}`, note: 'A sketch, not exact. For information only, no legal liability.', stops: { fuel: ['Keep it out of the washer and the dryer', 'It can catch fire'], no: ['Do not wash this one', 'The label rules it out'], nolabel: ['Do not wash it yet', 'Find out first'], washer: ['Keep it out of your washer', 'Your washer\'s manual rules it out'] },
    card: 'How do I wash this?', cardt: 'Pick the clothes and get a way to wash them, step by step.', cardk: k => `How to wash: ${k}`, temps: 'Temp', spins: 'Spin'
  }];
  const KEY = 'atlas-washer'; let c = null, on = false, s = C.fresh(), past = [], why = false, moved = 0, last = '', hot = null, before = '';
  const saved = () => { try { const w = localStorage.getItem(KEY); return w === 'any' || C.washerOf(w) ? w : null; } catch (e) { return null; } }, keep = w => { try { localStorage.setItem(KEY, w); } catch (e) { /* asked again next time */ } };
  const host = () => document.getElementById('laundry'), lower = x => x[0].toLowerCase() + x.slice(1);

  function open(kind) { if (!on) before = document.title; on = true; past = []; why = false; hot = null; last = ''; s = { ...C.fresh(), washer: saved(), kind: C.kindOf(kind) ? kind : null }; document.body.classList.add('laundry'); address(true); redraw(); }
  function close() { if (!on) return; on = false; document.body.classList.remove('laundry'); host().replaceChildren(); document.title = before; }
  // One address for the page and one for each kind of clothes. Answers are not in it.
  function address(push) { const to = C.make(s.kind); document.title = T[c.li()].name + ' · Repair Atlas'; if (location.hash === to) return; try { history[push ? 'pushState' : 'replaceState'](null, '', to); } catch (e) { /* a frame may not change its address */ } }
  // The browser's Back button and typed addresses. true = the address belongs to this page.
  function visit() { const k = C.read(location.hash); if (!k) { close(); return false; } if (!on) open(k); else if ((s.kind || 'any') !== k) { s = { ...C.fresh(), washer: s.washer, kind: C.kindOf(k) ? k : null }; past = []; redraw(); } return true; }
  const move = f => { past.push(JSON.stringify(s)); f(); why = false; hot = null; address(); redraw(); }, again = () => move(() => { s = { ...C.fresh(), washer: s.washer }; });
  const back = () => { if (past.length) s = JSON.parse(past.pop()); else s.kind = null; why = false; hot = null; address(); redraw(); };

  function redraw() {
    if (!on || !c) return; const li = c.li(), t = T[li], zh = !li, el = c.el, h = host(), w = a => a[li], q = C.asks(s), k = C.kindOf(s.kind), plan = q ? null : C.plan(s), colon = zh ? '：' : ': ';
    // The second half of a double click must not answer the next screen: the buttons stand in the same place.
    const btn = (text, fn, cls) => el('button', { type: 'button', textContent: text, className: cls || '', onclick: e => { if (e.detail && performance.now() - moved < 250) return; fn(e); } }), main = (x, f) => btn(x, f, 'ca-main'), alt = (x, f) => btn(x, f, 'ca-alt');
    const art = (html, cls) => { const n = el('span', { className: cls, ariaHidden: 'true' }); n.innerHTML = html; return n; };   // only drawings from care-pics.js, never anything typed
    if (!h.querySelector('.ca-stage')) h.replaceChildren(el('header', { className: 'ca-top' }), el('div', { className: 'ca-stage' }), el('div', { className: 'ca-chips' }), el('p', { className: 'ca-note' }), el('section', { className: 'ca-card' }));
    const [top, stage, chips, note, card] = h.children, m = plan && plan.m, atStep = plan && !plan.stop && s.step >= 0 && !s.done ? plan.steps[s.step] : null, screen = q || (plan.stop ? 'stop' : s.done ? 'done' : atStep ? 'step' : 'plan');
    // Sources: a key of SRC, key:page, or own:page for the manual of the washer in use.
    const srcOf = x => { const [a, n] = x.split(':'), z = a === 'own' ? m && m.src : D.SRC[a]; return z && { title: z[0], url: z[1] + (n ? '#page=' + n : ''), n }; };
    const from = keys => { const seen = new Set(), all = keys.map(srcOf).filter(x => x && !seen.has(x.title + x.n) && seen.add(x.title + x.n)); return all.length ? el('p', { className: 'ca-src' }, t.src, ...all.flatMap((x, i) => [i ? (zh ? '；' : '; ') : '', el('a', { href: x.url, target: '_blank', rel: 'noopener', textContent: x.title + (x.n ? (zh ? '，' : ', ') + t.page(x.n) : '') })])) : null; };
    const srcs = a => a.slice(2), said = a => w(a) + (srcs(a).length ? '' : t.ours), line = (a, cls) => el('li', { className: cls || '', textContent: said(a) });

    const now = { kind: 0, label: 1, soil: 1, washer: 1, plan: 2, stop: 2, done: 4 }[screen] ?? (atStep.id === 'dry' ? 4 : 3);
    top.replaceChildren(btn('Repair Atlas', () => c.leave(), 'ca-mark'), el('span', { className: 'ca-model', textContent: t.name }), el('ol', { className: 'ca-way', ariaLabel: t.steps }, ...t.stage.map((x, i) => { const n = el('li', { className: i === now ? 'on' : i < now ? 'was' : '', textContent: x }); if (i === now) n.setAttribute('aria-current', 'step'); return n; })), btn(t.danger, () => c.danger(), 'ca-danger'), btn(t.lang, () => c.lang(), 'ca-lang'));

    let body = [], one = [], sub = [], left = past.length || s.kind ? btn(t.back, back, 'ca-back') : null, right = null, bars = null, view = ['pick', {}];
    const kk = x => el('p', { className: 'ca-k', textContent: x }), head = x => el('h2', { className: 'ca-h', tabIndex: -1 }, ...(zh ? x.split(/(?<=[，。；])/).map(y => el('span', { textContent: y })) : [x])), tip = x => el('p', { className: 'ca-tip', textContent: x });
    // Looking at an answer shows it on the stage; pressing it gives it.
    const peek = (b, scene, args) => { const f = () => { hot = [scene, args]; paint(hot); }, g = () => { hot = null; paint(view); }; b.onmouseenter = b.onfocus = f; b.onmouseleave = b.onblur = g; return b; };
    const choose = (key, v) => () => move(() => { s[key] = v; if (key === 'washer') keep(v); });

    if (screen === 'kind') {
      body = [head(t.kind), el('div', { className: 'ca-grid' }, ...D.KINDS.map(x => { const b = btn('', choose('kind', x.id), 'ca-tile'); b.append(art(P.clothes(x.id), 'ca-pic'), el('b', { textContent: w(x.name) })); b.dataset.a = x.id; b.title = w(x.hint); return peek(b, 'wear', { kind: x.id, hint: w(x.hint) }); }))];
    } else if (screen === 'label') {
      body = [kk(t.most(C.left(s))), head(t.label), tip(t.labelt), from(['symbols'])]; view = ['label', { label: 'machine' }];
      const b = v => { const n = btn('', choose('label', v), v === 'machine' || v === 'hand' ? 'ca-ans' : 'ca-alt'); n.append(art(P.sign(v), 'ca-ico'), el('b', { textContent: t.LABEL[v] })); n.dataset.a = v; return peek(n, 'label', { label: v }); }; one = [b('machine'), b('hand')]; sub = [b('no'), b('none')];
    } else if (screen === 'soil') {
      body = [kk(t.most(C.left(s))), head(t.soil), tip(t.soilt)]; view = ['soil', { kind: s.kind, soil: 'normal' }];
      const b = (v, cls) => { const n = btn(t.SOIL[v], choose('soil', v), cls); n.dataset.a = v; return peek(n, 'soil', { kind: s.kind, soil: v }); }; one = [b('normal', 'ca-ans'), b('heavy', 'ca-ans')]; sub = [b('oil', 'ca-alt'), b('fuel', 'ca-alt')];
    } else if (screen === 'washer') {
      const all = C.washers(); body = [kk(t.most(1)), head(t.washer), tip(t.washert)]; view = ['washer', { kind: s.kind }];
      if (all.length > 3) body.push(el('div', { className: 'ca-list' }, ...all.map(x => { const b = btn(x.full, choose('washer', x.id), 'ca-alt'); b.dataset.a = x.id; return b; }))); else all.forEach((x, i) => { const b = btn(x.full, choose('washer', x.id), i < 1 || all.length === 3 && i < 2 ? 'ca-ans' : 'ca-alt'); b.dataset.a = x.id; (i < 1 || all.length === 3 && i < 2 ? one : sub).push(b); });
      const other = btn(t.any, choose('washer', 'any'), one.length === 1 ? 'ca-ans' : 'ca-alt'); other.dataset.a = 'any'; (one.length === 1 ? one : sub).push(other);
    } else if (screen === 'stop') {
      const x = t.stops[plan.stop]; body = [el('p', { className: 'ca-k red', textContent: x[1] }), head(x[0]), el('ul', { className: 'ca-does' }, ...plan.lines.map(a => line(a))), from(plan.lines.flatMap(srcs))]; view = plan.stop === 'fuel' || plan.stop === 'washer' ? ['stop', { kind: s.kind }] : plan.stop === 'no' ? ['label', { label: 'no' }] : ['label', { label: 'none' }];
      one = [main(t.another, again)]; if (plan.stop === 'washer') sub = [alt(t.change, () => move(() => { s.washer = null; }))]; right = btn(t.out, () => c.leave(), 'ca-out');
    } else if (screen === 'plan') {
      const g = plan.set, row = (key, b, small) => el('div', { className: 'ca-row' }, el('dt', { textContent: t.rows[key] || key }), el('dd', {}, el('b', { textContent: b }), small ? el('small', { textContent: small }) : null)), T1 = x => zh ? D.TEMPS[x][0] + ' ' + D.TEMPS[x][1] : D.TEMPS[x][1], S1 = x => zh ? D.SPINS[x][0] + ' ' + D.SPINS[x][1] : D.SPINS[x][1], dry = D.DRY[plan.dry][li], soap = w(plan.way === 'hand' ? ['温和的洗涤剂', 'A mild detergent'] : k.soap);
      const rows = plan.way === 'hand' ? [row(t.handrows.water[0], t.handrows.water[1]), row('soap', soap), row(t.handrows.time[0], w(plan.steps.find(x => x.id === 'soak').items[0]).replace(/^(泡|Let it soak for |Soak it for )/, '').replace(/[。.]$/, '').replace(/^a/, 'A')), row('dry', dry)]
        : [row('cycle', g.name, m ? t.yours : t.common), g.temp ? row('temp', g.bylabel ? t.bylabel : T1(g.temp), g.bylabel ? '' : D.TEMPS[g.temp][2] || '') : row('temp', t.none), row('spin', g.spin ? S1(g.spin) : t.usual), row('soap', soap), row('dry', dry)];
      const reasons = plan.way === 'hand' ? [s.label === 'none' ? D.S.nolabel && ['没有洗标，这类衣服先当只能手洗的来洗。', 'Without a label, treat this kind of clothes as hand wash only.'] : D.S.handlab, D.S.rub, D.S.wring, ...(s.label === 'hand' && m && m.cycles.list.wool ? [[D.S.handown[0] + m.cycles.list.wool.name + '。' + D.S.handlab[0], D.S.handown[1] + m.cycles.list.wool.name + '. ' + D.S.handlab[1], ...D.S.handown.slice(2)]] : [])]
        : ['cycle', 'temp', 'spin', 'dry'].map(x => x === 'dry' && plan.dry !== k.dry || x === 'temp' && s.label === 'none' ? null : k.why[x]).filter(Boolean);
      body = [kk(plan.way === 'hand' ? t.byhand : t.best), head(t.plan(w(k.name)))];
      if (why) body.push(el('ul', { className: 'ca-does small' }, ...reasons.map(a => line(a))), from(reasons.flatMap(srcs)));
      else body.push(el('dl', { className: 'ca-rows' }, ...rows), plan.warn ? el('p', { className: 'ca-red', role: 'note', textContent: said(plan.warn) }) : null, plan.note ? el('p', { className: 'ca-diff', textContent: said(plan.note) }) : null, el('p', { className: 'ca-first', textContent: t.first }), plan.warn || plan.note ? from([...(plan.warn ? srcs(plan.warn) : []), ...(plan.note ? srcs(plan.note) : [])]) : null);
      view = plan.way === 'hand' ? ['basin', { kind: s.kind, step: 'soak' }] : ['washer', { kind: s.kind }]; one = [main(t.start, () => move(() => { s.step = 0; }))]; sub = [plan.way === 'machine' ? alt(t.change, () => move(() => { s.washer = null; })) : null, alt(t.another, again)]; right = btn(why ? t.whyshut : t.why, () => { why = !why; redraw(); });
    } else if (screen === 'step') {
      const n = plan.steps.length, i = s.step, g = plan.set, x = atStep, list = m && g && g.c; let q1 = x.q && w(x.q), items = x.items;
      if (x.id === 'set') { const T1 = g.bylabel || !g.temp ? '' : D.TEMPS[g.temp][1], S1 = g.own || !g.spin ? '' : D.SPINS[g.spin][1]; q1 = t.set(g.name, T1, S1); items = [...(g.bylabel ? [k.why.temp] : []), ...x.items]; }
      bars = el('div', { className: 'ca-bars', ariaHidden: 'true' }, ...plan.steps.map((_, j) => el('i', { className: j === i ? 'on' : j < i ? 'was' : '' })));
      const extra = x.id === 'set' ? [g.own ? t.setdef : '', t.last].filter(Boolean) : []; body = [kk(t.step(i + 1, n)), head(q1), el('ul', { className: 'ca-does' }, ...items.map(a => line(a)), ...extra.map(a => el('li', { textContent: a })), ...(x.bans || []).map(a => line(a, 'ban'))), from([...items, ...(x.bans || [])].flatMap(srcs))];
      view = { stain: ['stain', { kind: s.kind, soil: s.soil }], prep: ['prep', { kind: s.kind, bag: k.prep.some(a => /洗衣袋/.test(a[0])) }], load: ['load', { kind: s.kind, alone: !!k.alone }], soap: ['soap', { he: !!(m && m.cycles.he), nosoft: (k.bans || []).some(a => /柔顺剂/.test(a[0])) }], dry: [['low', 'medium'].includes(x.dry) ? 'tumble' : x.dry, { kind: s.kind, dry: x.dry }], press: ['press', { kind: s.kind }],
        set: ['set', { name: g && g.name, t: { temp: t.temps, spin: t.spins }, temps: !g || g.bylabel && !list ? [] : list ? list.temps.map(z => D.TEMPS[z][1]) : [D.TEMPS[g.temp][1]], temp: g && g.temp && D.TEMPS[g.temp][1], spins: list ? list.spins.map(z => D.SPINS[z][1]) : g && g.spin ? [D.SPINS[g.spin][1]] : [], spin: g && g.spin && D.SPINS[g.spin][1] }] }[x.id] || ['basin', { kind: s.kind, step: x.id }];
      one = [main(x.id === 'dry' && ['low', 'medium'].includes(x.dry) ? t.tumble : t.ok[x.id], () => move(() => { if (i + 1 < n) s.step++; else s.done = true; }))];
    } else {
      const name = zh ? w(k.name) : lower(w(k.name)); body = [kk(t.stage[4]), head(t.done), tip(plan.way === 'machine' ? t.donet(name) : t.donea(name)), k.tip ? el('ul', { className: 'ca-does' }, line(k.tip)) : null, k.tip ? from(srcs(k.tip)) : null]; view = ['done', { kind: s.kind }]; one = [main(t.another, again)]; sub = [alt(t.out, () => c.leave())];
    }

    // --- what does not change from screen to screen: the picture, the answers so far, the note, the rows of buttons ---
    function paint([key, args]) { const key2 = key + JSON.stringify(args) + li; if (stage.dataset.k === key2) return; stage.dataset.k = key2; stage.replaceChildren(art(P.scene(key, args), 'ca-art'), args.hint ? el('p', { className: 'ca-cap', textContent: args.hint }) : ''); }
    const fresh = [screen, s.kind, s.step, li].join('/') !== last; last = [screen, s.kind, s.step, li].join('/'); if (fresh) moved = performance.now();
    paint(hot || view); chips.replaceChildren(...[k && w(k.name), s.label && t.LCHIP[s.label], s.soil && t.SOIL[s.soil], s.washer && screen !== 'kind' && plan && plan.way === 'machine' && (s.washer === 'any' ? t.any : C.washerOf(s.washer).full)].filter(Boolean).map(x => el('span', { textContent: x })));
    note.replaceChildren(t.note + ' ', btn(t.wrong, () => c.report()));
    const slot = (cls, ...x) => el('div', { className: cls }, ...x.filter(Boolean)), words = el('div', { className: 'ca-body' }, ...body.filter(Boolean)); card.dataset.kind = screen;
    card.replaceChildren(...[bars, words, slot('ca-acts' + (one.length ? '' : ' bare'), ...(one.length ? [slot('ca-one', ...one), slot('ca-sub', ...sub)] : []), slot('ca-links', slot('', left), slot('', right || (screen === 'kind' ? btn(t.out, () => c.leave()) : null))))].filter(Boolean));
    const more = () => words.classList.toggle('ca-more', words.scrollTop + words.clientHeight < words.scrollHeight - 4); words.onscroll = more; more();
    if (fresh) { const x = card.querySelector('.ca-h'); if (x) x.focus({ preventScroll: true }); words.scrollTop = 0; }
  }

  // The way in from the washing machine section. q = what the reader typed, which may already name the clothes.
  function entry(q) { const t = T[c.li()], k = C.hear(q), kind = C.kindOf(k), n = c.el('button', { type: 'button', className: 'ca-entry', onclick: () => open(kind ? k : null) }), a = c.el('span', { ariaHidden: 'true' }); a.innerHTML = [kind ? k : 'daily', 'wool', 'denim'].filter((x, i, z) => z.indexOf(x) === i).map(P.clothes).join(''); n.append(a, c.el('span', {}, c.el('b', { textContent: kind ? t.cardk(kind.name[c.li()]) : t.card }), c.el('small', { textContent: t.cardt }))); return n; }
  root.AtlasCareView = { setup(x) { c = x; }, open, close, visit, redraw, entry, word: () => T[c.li()].word, asked: q => !!C.hear(q), on: () => on, wants: h => !!C.read(h), state: () => structuredClone(s) };
})(self);
