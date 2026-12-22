// Draws "How it works" and "What if" in the answer panel, from the facts in works.js. app.js hands over what it needs:
// c = { works (works.js or cars-works.js), lang, model, mode, at, fault, el, no(part), sources, show(part), save(state), open(entry), has(entry), back, svg }
(function (root) {
  const T = {
    zh: { modes: { brew: '怎么做出咖啡', steam: '怎么打奶泡' }, open: '看看它怎么工作', pick: '选好型号，看它怎么工作', normal: '正常的时候', play: '播放', pause: '暂停', prev: '上一步', next: '下一步', step: (i, n) => `第 ${i} 步，共 ${n} 步`, legend: '图例', all: '全部步骤（文字）',
      flows: { cold: '冷水', hot: '热水', steam: '蒸汽', signal: '控制' }, box: { control: '开关', tank: '水箱', pump: '水泵', boiler: '加热', group: '冲煮头', porta: '咖啡粉', wand: '蒸汽棒', milk: '牛奶' }, inside: '机器内部：管路走向未知',
      note: '这是简化示意图，只说明每个部分做什么。说明书没有画内部管路，所以这里也不画。', page: n => `，第 ${n} 页`, general: '；通用资料，不是本型号手册', src: '依据：',
      what: '如果出了问题呢？', whatt: '选一个假设，看看会有什么变化。', sim: '模拟', simt: '这是假设，不是在检测你的机器。', assumed: '假设这里有问题', sup: '假设', unknown: '说明书没说', result: { noflow: '咖啡出不来，或只有几滴。', steam: '蒸汽很弱，或者没有。', fast: '咖啡流得太快，又稀又淡。', foam: '打不出奶泡。' }, see: '你会看到', why: '为什么', sames: '上面的现象能帮你分辨；没看到就一项一项查。', also: '还可能注意到', same: '这些原因看起来也一样', samet: '光看现象分不出是哪一个，要一项一项查。', stop: '标“？”的地方，说明书没说会怎样，模拟就停在那里。', real: '我的机器就是这样，开始检查', end: '结束模拟', back: '返回' },
    en: { modes: { brew: 'How it makes coffee', steam: 'How it steams milk' }, open: 'See how it works', pick: 'Choose a model to see how it works', normal: 'When all is well', play: 'Play', pause: 'Pause', prev: 'Previous', next: 'Next', step: (i, n) => `Step ${i} of ${n}`, legend: 'Key', all: 'All steps in words',
      flows: { cold: 'Cold water', hot: 'Hot water', steam: 'Steam', signal: 'Control' }, box: { control: 'Controls', tank: 'Tank', pump: 'Pump', boiler: 'Heater', group: 'Group head', porta: 'Coffee', wand: 'Wand', milk: 'Milk' }, inside: 'Inside: pipe route not known',
      note: 'A simplified drawing of what each part does. The manual does not show the pipes inside, so neither do we.', page: n => `, p. ${n}`, general: '; general source, not this model\'s manual', src: 'Source: ',
      what: 'What if something goes wrong?', whatt: 'Pick one and see what would change.', sim: 'Simulation', simt: 'This is a made-up case. It is not checking your machine.', assumed: 'Assumed problem', sup: 'Assumed', unknown: 'Not stated', result: { noflow: 'No coffee comes out, or only a few drops.', steam: 'Steam is weak or missing.', fast: 'Coffee runs out too fast and tastes thin.', foam: 'The milk does not foam.' }, see: 'What you would see', why: 'Why', sames: 'The signs above can help. If you did not notice them, check one by one.', also: 'You might also notice', same: 'These look the same from outside', samet: 'You cannot tell them apart by looking, so check them one by one.', stop: 'At each "?" the manual does not say what happens, so the simulation stops there.', real: 'My machine does this. Start checking', end: 'End simulation', back: 'Back' }
  };
  const X = { tank: 2, pump: 104, boiler: 182, group: 284, wand: 284, porta: 388, milk: 388 }, W = 70;
  const esc = s => String(s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
  // Two short lines at most, so a word such as "Little or none" fits its box.
  const lines = s => { if (s.length <= 9 || !s.includes(' ')) return [s]; const w = s.split(' '); let a = w.shift(); while (w.length > 1 && (a + ' ' + w[0]).length <= 9) a += ' ' + w.shift(); return [a, w.join(' ')]; };
  // m = the mode, on = { box, lit } for one step or null for everything at once, sim = a simulation or null.
  function coffee(m, on, sim, t, li) {
    const L = t.box, out = [], hot = m.mode === 'steam' ? 'steam' : 'hot', has = b => m.boxes.includes(b), st = b => sim && sim.state[b];
    const known = b => !sim || st(b) && st(b).kind !== 'unknown', lit = f => sim ? false : on ? on.lit.includes(f) : true;
    const flow = (f, kind, d) => out.push(`<path class="wk-f wk-${kind}${lit(f) ? ' run' : ' idle'}" d="${d}" marker-end="url(#wk-${lit(f) ? kind : 'idle'})"/>`);
    out.push(`<rect class="wk-in" x="96" y="52" width="164" height="92" rx="10"/><text class="wk-s" x="178" y="138">${esc(t.inside)}</text>`);
    if (has('control')) flow('signal', 'signal', 'M178 34V50');
    if (has('tank')) flow('in', 'cold', 'M74 92H94');
    flow('out', hot, 'M262 92H281'); flow('end', hot, 'M356 92H385');
    const box = (b, x, y, w, h) => { const s = st(b), now = on && on.box === b, name = L[b], sub = s ? (s.kind === 'unknown' ? ['?', t.unknown] : s.text ? lines(s.text[li]) : [t.sup]) : [], one = b === 'control' && s, n = one ? [name + (li ? ': ' : '：') + (s.kind === 'unknown' ? '? ' + t.unknown : t.sup)] : [...lines(name), ...sub], bold = one ? 1 : n.length - sub.length, top = y + h / 2 - (n.length - 1) * 7 + 4;
      out.push(`<g class="wk-b${now ? ' now' : ''}${s ? ' ' + s.kind : ''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${n.map((v, i) => `<text${i >= bold ? ' class="wk-s"' : ''} x="${x + w / 2}" y="${top + i * 14}">${esc(v)}</text>`).join('')}</g>`); };
    if (has('control')) sim ? box('control', 93, 4, 170, 30) : box('control', 128, 4, 100, 30);
    for (const b of m.boxes) if (b !== 'control') box(b, X[b], 64, W, 58);
    return svgOf(m, sim, t, li, b => L[b], ['cold', 'hot', 'steam', 'signal'], out);
  }
  // Drawings that bring their own layout (SCENES in cars-works.js): boxes at given places and arrows with given paths.
  function scene(K, m, on, sim, t, li) {
    const S = K.SCENES[m.mode], flows = K.MODES[m.mode].flows, w = 72, h = 50, out = [];
    for (const [f, [kind, d]] of Object.entries(S.flow)) if (flows[f].every(b => m.boxes.includes(b))) { const run = !sim && (!on || on.lit.includes(f)); out.push(`<path class="wk-f wk-${kind}${run ? ' run' : ' idle'}" d="${d}" marker-end="url(#wk-${run ? kind : 'idle'})"/>`); }
    const name = b => nameOf(m, b, t, li);
    for (const b of m.boxes) { const [x, y] = S.box[b], s = sim && sim.state[b], sub = s ? (s.kind === 'unknown' ? ['?'] : s.text ? lines(s.text[li]) : [t.sup]) : [], n = [...lines(name(b)), ...sub], top = y + h / 2 - (n.length - 1) * 6.5 + 4;
      out.push(`<g class="wk-b${on && on.box === b ? ' now' : ''}${s ? ' ' + s.kind : ''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${n.map((v, i) => `<text${i >= n.length - sub.length ? ' class="wk-s"' : ''} x="${x + w / 2}" y="${top + i * 13}">${esc(v)}</text>`).join('')}</g>`); }
    return svgOf(m, sim, t, li, name, [...new Set(Object.values(S.flow).map(f => f[0]))], out);
  }
  const nameOf = (m, b, t, li) => m.names[b] ? m.names[b][li] : (t.boxes && t.boxes[m.mode] || {})[b] || t.box[b];
  function svgOf(m, sim, t, li, name, kinds, out) {
    const tip = k => `<marker id="wk-${k}" class="wk-m-${k}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z"/></marker>`, st = b => sim && sim.state[b];
    const text = [sim ? t.sim + ': ' + sim.name[li] : t.normal, ...m.boxes.map(b => name(b) + (st(b) ? ': ' + (st(b).kind === 'unknown' ? t.unknown : [st(b).kind === 'assumed' && t.assumed, st(b).text && st(b).text[li]].filter(Boolean).join(', ')) : ''))].join('. ');
    return `<svg class="wk" viewBox="0 0 460 148" role="img" aria-label="${esc(text)}"><defs>${[...kinds, 'idle'].map(tip).join('')}</defs>${out.join('')}</svg>`;
  }
  let timer = null; const stop = () => { clearInterval(timer); timer = null; };
  function draw(host, c) {
    stop(); const K = c.works, t = Object.assign({}, T[c.lang], K.T && K.T[c.lang]), drawing = K.SCENES ? (...x) => scene(K, ...x) : coffee, li = c.lang === 'zh' ? 0 : 1, { el } = c, m = K.modeOf(c.model, c.mode), n = m.steps.length;
    const s = { at: Math.min(c.at || 0, n - 1), fault: c.fault || null }, btn = (text, fn, cls) => el('button', { type: 'button', textContent: text, onclick: fn, className: cls || '' });
    const cite = x => el('span', { className: 'soft' }, (li ? ' (' : '（'), el('a', { href: c.sources[x.src][1], target: '_blank', rel: 'noopener', textContent: c.sources[x.src][0] + (x.page ? t.page(x.page) : '') }), x.general ? t.general : '', li ? ')' : '）');
    const back = btn(t.back, () => { stop(); c.back(); }, 'text'); back.id = 'back'; back.prepend(c.svg('M10 3L5 8l5 5', 16));
    const tabs = el('div', { className: 'chips wk-tabs', role: 'group' }, ...K.modesOf(c.model).map(k => { const b = btn(t.modes[k], () => { stop(); c.save({ mode: k, at: 0, fault: null }, true); }); b.dataset.mode = k; b.setAttribute('aria-pressed', k === c.mode); return b; }));
    const pic = el('div', { className: 'wk-pic' }), word = el('div', { className: 'wk-word', id: 'wk-word' }), play = btn(t.play, () => timer ? pause() : run(), 'go'), prev = btn(t.prev, () => { pause(); go(s.at - 1); }), next = btn(t.next, () => { pause(); go(s.at + 1); });
    play.id = 'wk-play'; prev.id = 'wk-prev'; next.id = 'wk-next'; word.setAttribute('aria-live', 'polite');
    const kinds = K.SCENES ? [...new Set(m.steps.flatMap(x => x.lit).map(f => K.SCENES[m.mode].flow[f][0]))] : [m.boxes.includes('control') && 'signal', m.steps.some(x => x.lit.includes('in')) && 'cold', c.mode === 'steam' ? 'steam' : 'hot'].filter(Boolean);
    const key = el('ul', { className: 'wk-key', ariaLabel: t.legend }); key.innerHTML = kinds.map(k => `<li><svg width="34" height="10" aria-hidden="true"><path class="wk-f wk-${k}" d="M1 5H33"/></svg>${esc(t.flows[k])}</li>`).join('');
    const sim = el('div', { id: 'wk-sim' }), faults = K.faultsOf(c.model, c.mode), chips = el('div', { className: 'chips wk-faults', role: 'group' }, ...faults.map(id => { const b = btn(K.FAULTS[id].name[li], () => { pause(); s.fault = s.fault === id ? null : id; paint(); sim.scrollIntoView({ block: 'nearest' }); }); b.dataset.fault = id; return b; }));
    function pause() { stop(); play.textContent = t.play; word.setAttribute('aria-live', 'polite'); }
    function run() { if (s.fault || s.at === n - 1) { s.fault = null; s.at = 0; } word.setAttribute('aria-live', 'off'); play.textContent = t.pause; paint(); timer = setInterval(() => { if (!host.contains(pic)) return stop(); if (s.at < n - 1) go(s.at + 1); if (s.at >= n - 1) pause(); }, 3200); }
    function go(i) { s.fault = null; s.at = Math.max(0, Math.min(n - 1, i)); paint(); }
    function paint() {
      const x = m.steps[s.at], v = s.fault && K.simulate(c.model, s.fault); c.save({ mode: c.mode, at: s.at, fault: s.fault });
      pic.innerHTML = drawing(m, x, null, t, li); pic.classList.toggle('playing', !!timer);
      word.replaceChildren(...[el('p', { className: 'count', textContent: t.step(s.at + 1, n) }), el('p', { className: 'head', textContent: x.head[li] }), el('p', {}, x.text[li], cite(x))]);
      prev.disabled = !s.at; next.disabled = s.at === n - 1; chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.fault === s.fault));
      sim.replaceChildren(); if (v) {
        // The normal drawing stands right above the changed one, box over box, with everything running.
        const p = el('div', { className: 'wk-pic' }), q = p.cloneNode(); q.innerHTML = drawing(m, null, null, t, li); p.innerHTML = drawing(m, null, v, t, li);
        sim.append(el('div', { className: 'wk-simbox', role: 'group', ariaLabel: t.sim }, el('p', { className: 'wk-badge' }, el('b', { textContent: t.sim }), ' ' + t.simt), el('p', { className: 'wk-cap', textContent: t.normal }), q, el('p', { className: 'wk-cap', textContent: v.name[li] }), p,
          el('p', {}, el('b', { textContent: t.see + (li ? ': ' : '：') }), t.result[v.see]),
          el('p', {}, el('b', { textContent: t.why + (li ? ': ' : '：') }), v.why.text[li], cite(v.why)),
          ...v.signs.map(g => el('p', {}, el('b', { textContent: t.also + (li ? ': ' : '：') }), g.text[li], cite(g))),
          el('p', { className: 'soft', textContent: t.stop }),
          ...v.same.length ? [el('p', {}, el('b', { textContent: t.same + (li ? ': ' : '：') }), v.same.map(i => K.FAULTS[i].name[li]).join(li ? '; ' : '；') + (li ? '. ' : '。') + (v.signs.length ? t.sames : t.samet))] : [],
          el('div', { className: 'chips' }, c.has(v.entry) ? btn(t.real, () => { stop(); c.open(v.entry); }, 'go') : '', btn(t.end, () => { s.fault = null; paint(); play.focus(); }))));
      }
      c.show(v ? (K.SHOW || { tank: 'tank', pump: 'pump', boiler: 'boiler', group: 'group', porta: 'porta', wand: 'wand', milk: 'wand', control: 'panel' })[v.box] : x.part);
    }
    host.append(back, tabs, el('div', { className: 'wk-top' }, el('h2', { textContent: t.normal }), key), pic, el('div', { className: 'chips wk-ctl' }, play, prev, next), word,
      ...faults.length ? [el('h2', { className: 'wk-h', textContent: t.what }), el('p', { textContent: t.whatt }), chips, sim] : [],
      el('details', { className: 'all rest' }, el('summary', { textContent: t.all }), el('ol', {}, ...m.steps.map((x, i) => el('li', {}, el('b', { textContent: i + 1 }), el('span', {}, el('b', { className: 'wk-t', textContent: x.head[li] }), x.text[li], cite(x)))))),
      el('p', { className: 'soft', textContent: typeof t.note === 'function' ? t.note(m.mode) : t.note }));
    paint();
  }
  root.AtlasWorksView = { T, draw, stop };
})(self);
