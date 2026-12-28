// Draws the guided line (line.js) over the whole window: the machine on the left, one card on the right, one main button. app.js hands over its state and the moves that change answers.
// c = { st, li, el, host, name, word, title, q, node text (ask), answer(a), back(), leave(edit), danger(), lang(), redraw(), record(), decide(page), restart(), src(key), page(n), shots(node), part(id), key(k), help, phone, scene }
(function (root) {
  const G = root.AtlasLine, T = [{
    stage: ['说', '查', '定', '做', '验'], steps: '走到哪一步', danger: '冒烟、焦味或触电？', rec: '记录', lang: 'English', home: '换一个问题', back: '上一步', why: '为什么查这里', whyshut: '收起',
    most: n => n > 1 ? `最多还有 ${n} 项` : '最后一项', prep: '先准备一下', best: '推荐你这样做', next: '没好，换下一个办法', ready: '先准备好', facts: n => `一共 ${n} 步，不拆机器。`, begin: '东西齐了，开始', on: n => `接着做，还有 ${n} 步`, send: '不想自己做，送修', swap: '修，还是换', general: '通用办法',
    step: (i, n) => `第 ${i} 步，共 ${n} 步`, then: '接下来：', tryit: '试一次', still: '还是不行，换下一个办法', all: '全部步骤', one: '一步一步看', stuck: '下一步做不成', allk: n => `共 ${n} 步，做完一步勾一步`, done: '都做完了，试一次', left: n => `还有 ${n} 步没勾`,
    test: '都做完了，试一次', testk: '试一次', little: '只有一点点', src: '依据：', good: '好了的样子', note: '示意图，和真机不完全一样。仅供参考，我们不承担法律责任。',
    ok: '修好了', okby: s => `这次是${s}解决的。`, save: '存一份检查记录', finish: '回到首页', notyet: '其实还没好', keep: '记录只存在你自己的浏览器里，不会上传。',
    sendk: '自己能做的都做完了', sendgap: '有一步没做完，先问问厂家', sendearly: '不自己做也可以', sendh: s => `把这段话发给 ${s}`, copy: '复制这段话', copied: '复制好了', copyno: '没能自动复制，请选中文字复制', own: '这段话由你自己发，网站不会替你发。', call: s => `也可以打美国客服：${s}`, prepcall: '联系前准备什么', anyhelp: '这几条对各种咖啡机通用。', shut: '关上', rect: '到现在为止的记录', copyrec: '复制记录', wrong: '内容有错？告诉我们', lost: '图没能画出来，照文字做就行。'
  }, {
    stage: ['Tell', 'Check', 'Decide', 'Do', 'Try'], steps: 'Where you are', danger: 'Smoke, burning smell, shock?', rec: 'Record', lang: '中文', home: 'Different problem', back: 'Back', why: 'Why check this', whyshut: 'Hide',
    most: n => n > 1 ? `${n} checks left at most` : 'Last check', prep: 'Get ready first', best: 'What we recommend', next: 'Not fixed. Try this next', ready: 'Have ready', facts: n => `${n} steps. Nothing to take apart.`, begin: 'I have everything, start', on: n => `Carry on, ${n} to go`, send: 'Send it for repair instead', swap: 'Repair or replace', general: 'General advice',
    step: (i, n) => `Step ${i} of ${n}`, then: 'Next: ', tryit: 'try it', still: 'Still not right, try the next thing', all: 'All steps', one: 'One at a time', stuck: 'The next step will not work', allk: n => `${n} steps. Tick each one when it is done`, done: 'All done, try it', left: n => n > 1 ? `${n} steps not ticked yet` : '1 step not ticked yet',
    test: 'All done. Try it', testk: 'Try it', little: 'Only a little', src: 'Based on: ', good: 'What it should look like', note: 'A sketch, not exact. For information only, no legal liability.',
    ok: 'Fixed', okby: s => `This time it was ${s}.`, save: 'Keep a record', finish: 'Back to the start', notyet: 'It is not fixed after all', keep: 'The record stays in your own browser. Nothing is uploaded.',
    sendk: 'You have done all you can do yourself', sendgap: 'One step is not finished. Ask the maker first', sendearly: 'You do not have to do it yourself', sendh: s => `Send this to ${s}`, copy: 'Copy this message', copied: 'Copied', copyno: 'Could not copy it. Select the text instead', own: 'You send it yourself. This site sends nothing.', call: s => `Or call support in the US: ${s}`, prepcall: 'What to have ready', anyhelp: 'This list is general, for any coffee machine.', shut: 'Close', rect: 'The record so far', copyrec: 'Copy record', wrong: 'Something wrong here? Tell us', lost: 'The drawing could not load. The words are enough.'
  }], LANGS = [['English', 'en'], ['Español', 'es'], ['中文', 'zh-CN']];
  let scene = null, made = '', moved = 0, ui = { why: '', panel: '', tongue: 0 }, last = '';

  // Leaving the line: the picture gives the graphics card back.
  function close(host) { if (scene) { scene.dispose(); scene = null; made = ''; } last = ''; ui = { why: '', panel: '', tongue: 0 }; host.replaceChildren(); }

  function draw(c) {
    const { st, li, el, host } = c, t = T[li], zh = !li, x = G.screen(st), w = a => a[li], act = G.act, colon = zh ? '：' : ': ';
    // The buttons of one screen stand where those of the last one stood. So the second half of a double click must not answer the next question.
    const btn = (text, fn, cls) => el('button', { type: 'button', textContent: text, onclick: e => { if (e.detail && performance.now() - moved < 250) return; fn(e); }, className: cls || '' }), go = f => () => { f(); c.redraw(); }, step = x.step;
    if (!host.querySelector('.ln-stage')) host.replaceChildren(el('header', { className: 'ln-top' }), el('div', { className: 'ln-stage' }, el('div', { className: 'ln-pins' })), el('div', { className: 'ln-chips' }), el('p', { className: 'ln-note' }), el('section', { className: 'ln-card' }), el('div', { className: 'ln-over', hidden: true }));
    const [top, stage, chips, note, card, over] = host.children;

    // --- the bar: where the reader is, and the way out for danger, always in the same place ---
    const now = G.stage(x);
    top.replaceChildren(btn('Repair Atlas', () => c.leave(), 'ln-mark'), el('span', { className: 'ln-model', textContent: c.name }), el('ol', { className: 'ln-way', ariaLabel: t.steps }, ...t.stage.map((s, i) => { const n = el('li', { className: i === now ? 'on' : i < now ? 'was' : '', textContent: s }); if (i === now) n.setAttribute('aria-current', 'step'); return n; })),
      btn(t.danger, () => c.danger(), 'ln-danger'), btn(t.rec, go(() => { ui.panel = ui.panel === 'rec' ? '' : 'rec'; }), 'ln-rec'), btn(t.lang, () => c.lang(), 'ln-lang'));

    // --- the card ---
    // A source in one line: the maker's page behind this very screen.
    const from = s => s && el('p', { className: 'ln-src' }, t.src, el('a', { href: c.src(s[0])[1] + (s[1] ? '#page=' + String(s[1]).split('–')[0] : ''), target: '_blank', rel: 'noopener', textContent: c.src(s[0])[0] + (s[1] ? c.page(s[1]) : '') }));
    const kk = (s, more) => el('p', { className: 'ln-k' }, s, more || null), head = s => el('h2', { className: 'ln-h', tabIndex: -1 }, ...(zh ? s.split(/(?<=[，。；])/).map(x => el('span', { textContent: x })) : [s])), tip = s => s && el('p', { className: 'ln-tip', textContent: s }), main = (s, f) => btn(s, f, 'ln-main'), alt = (s, f) => btn(s, f, 'ln-alt');
    const back = () => btn(t.back, () => { if (act.back(x)) c.redraw(); else c.back(); }, 'ln-back'), can = st.trail.length || x.kind !== 'ask' && x.kind !== 'prep' || x.s && x.s.i || x.kind === 'ask' && (x.ask.prep || []).length;
    const list = () => btn(t.all, go(() => act.list(x))), exit = () => btn(t.send, go(() => act.out(x)));
    // Every screen has the same rows in the same place: one = the main button, or two answers side by side with the good or "yes" one on the left; sub = up to two lesser
    // buttons, left empty when there are none; left and right = the two links. pics = drawings over the two answers, a help to read them: pressing one is pressing its button.
    let body = [], one = [], sub = [], left = can && back(), right = null, pics = null, bars = null, view = null;
    const pair = (shots, map) => {
      const [a, b, ...more] = map; one = [a, b].map(x => { const e = btn(x[1 + li], () => c.answer(x[0]), 'ln-ans'); e.dataset.a = x[0]; return e; });
      sub = more.map(x => { const e = alt(x[1 + li], () => c.answer(x[0])); e.dataset.a = x[0]; return e; });
      const got = shots && [a, b].map(x => shots[x[0]] && c.shot(shots[x[0]])); if (got && got.every(Boolean)) pics = got.map((g, i) => el('div', { ariaHidden: 'true', onclick: e => one[i].onclick(e) }, g));
    };

    if (x.kind === 'prep') {
      body = [kk(t.prep), head(w(step.q)), tip(w(step.tip)), from(step.src)]; view = step.view;
      one = [main(w(step.ok), go(() => act.prepOk(x)))]; sub = [step.skip && alt(w(step.skip), go(() => act.prepOk(x, true)))];
    } else if (x.kind === 'ask') {
      const n = c.ask(x.n), d = n[zh ? 'zh' : 'en'], shots = c.shots(x.n), reasons = c.why(x.k); view = x.ask.view;
      body = [kk(t.most(G.most(x.f, x.k))), head(x.ask.q ? w(x.ask.q) : d[0]), tip(x.ask.tip ? w(x.ask.tip) : d[1]), ui.why === x.k ? el('div', { className: 'ln-why' }, ...reasons.map(r => el('p', {}, r.text[li] + ' ', el('a', { href: c.src(r.src)[1], target: '_blank', rel: 'noopener', textContent: c.src(r.src)[0] + (r.page ? c.page(r.page) : '') })))) : from(x.ask.src)];
      pair(shots, [...n.to.filter(a => a[0] !== 'unsure'), ...n.to.filter(a => a[0] === 'unsure')]);
      right = btn(ui.why === x.k ? t.whyshut : t.why, go(() => { ui.why = ui.why === x.k ? '' : x.k; }));
    } else if (x.kind === 'plan') {
      const p = x.job.plan, n = x.job.steps.length, todo = G.left(x); view = x.job.steps[0].view && { cam: 'hero' };
      body = [kk(G.again(x) ? t.next : t.best), head(w(p.q)), el('ul', { className: 'ln-whys' }, ...G.reasons(x).slice(0, 2).map(r => el('li', { textContent: r[1 + li] }))), p.general && el('p', { className: 'ln-general' }, el('b', { textContent: t.general + colon }), w(p.general)),
        el('p', { className: 'ln-lb', textContent: t.ready }), el('div', { className: 'ln-need' }, ...p.need.map(s => el('span', { textContent: w(s) }))), el('p', { className: 'ln-facts', textContent: t.facts(n) + (p.time ? (zh ? '' : ' ') + w(p.time) : '') }), from(p.src)];
      one = [main(todo < n && todo ? t.on(todo) : t.begin, go(() => act.begin(x)))]; sub = [alt(t.send, go(() => act.out(x))), alt(t.swap, () => c.decide('compare'))]; right = list();
    } else if (x.kind === 'step') {
      const n = x.job.steps.length, i = x.s.i, nxt = x.job.steps.findIndex((_, j) => j !== i && !x.s.done[j]), help = x.s.help && step.no, end = help && step.no[2]; view = step.view;
      bars = el('div', { className: 'ln-bars', ariaHidden: 'true' }, ...x.job.steps.map((_, j) => el('i', { className: j === i ? 'on' : x.s.done[j] ? 'was' : '' })));
      body = [kk(t.step(i + 1, n)), head(w(step.q)), tip(w(step.tip)), help ? el('div', { className: 'ln-help', role: 'status' }, el('b', { textContent: w(step.no[0]) }), el('p', { textContent: w(step.no[1]) }), from(step.no[1][2])) : null,
        help ? null : from(step.src), help ? null : el('p', { className: 'ln-then' }, el('b', { textContent: t.then }), nxt < 0 ? t.tryit : x.job.steps[nxt].s[li])];
      // gap: the job counts as not finished, and the message says how far it got.
      const quit = end && (end.out && !end.gap ? go(() => act.out(x, end.out)) : () => { x.line.note = end.out || null; c.answer('skip'); });
      one = [end && end.stop ? main(w(end.b), quit) : main(w(step.ok), go(() => act.stepOk(x)))]; sub = [step.no && !help ? alt(w(step.no[0]), go(() => act.help(x))) : end && !end.stop ? alt(end.b ? w(end.b) : t.still, quit) : null]; if (n > 1) right = list();
    } else if (x.kind === 'all') {
      const n = x.job.steps.length, todo = G.left(x), lit = Math.max(0, x.s.done.indexOf(false)); view = x.job.steps[lit].view;
      const box = (s, i) => { const b = el('button', { type: 'button', className: 'ln-tick' + (x.s.done[i] ? ' was' : '') , onclick: () => { act.tick(x, i); c.redraw(); const a = host.querySelectorAll('.ln-tick')[i]; a && a.focus({ preventScroll: true }); } }, el('i', { ariaHidden: 'true' }), el('span', {}, el('b', { textContent: `${i + 1}  ${s.s[li]}` }), el('small', { textContent: s.s[2 + li] }))); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', !!x.s.done[i]); return b; };
      body = [kk(t.allk(n)), head(x.job.plan ? w(x.job.plan.q) : t.all), el('div', { className: 'ln-list' }, ...x.job.steps.map(box))];
      const b = main(todo ? t.left(todo) : t.done, go(() => act.test(x))); b.disabled = !!todo; one = [b]; sub = [todo && x.job.steps[lit].no && alt(t.stuck, go(() => act.stuck(x)))]; right = btn(t.one, go(() => act.begin(x)));
    } else if (x.kind === 'test') {
      const good = x.n.to.find(a => a[3] === 'solved'), rest = x.n.to.filter(a => a !== good), keep = x.job.test.keep; view = { cam: 'front', off: keep ? [] : ['porta'], prop: x.job.test.prop || ['cup', 'water'], keys: ['one'], pins: ['one', 'goal'] };
      body = [kk(t.test), head(w(x.job.test.q)), tip(w(x.job.test.tip))];
      // Water or no water looks the same here as in the check with the handle off. Coffee does not, so that try-out has no drawings.
      const [no] = rest, bare = !keep && rest.length === 1 && x.f.nodes.bare && c.shots(x.f.nodes.bare); pair(bare && { [good[0]]: bare.yes, [no[0]]: bare.no }, [good, no, ...(rest.length === 1 ? [[no[0], T[0].little, T[1].little]] : rest.slice(1))]);
    } else if (x.kind === 'ok') {
      const [k] = x.trail[x.trail.length - 1], job = x.d.jobs[k]; view = x.d.goal;
      body = [kk(t.testk), head(t.ok), tip(t.okby(w(job.name))), job.after && el('p', { className: 'ln-then', textContent: w(job.after) }), el('p', { className: 'ln-src', textContent: t.keep })];
      one = [main(t.save, () => c.decide('record'))]; sub = [alt(t.finish, () => c.restart())]; left = btn(t.notyet, () => c.back(), 'ln-back');
    } else {
      const to = w(x.d.send.to), text = G.message(x, ui.tongue), gap = G.skipped(x); view = { cam: 'hero' };
      const msg = el('p', { className: 'ln-msg', lang: LANGS[ui.tongue][1], textContent: text }), said = el('p', { className: 'ln-src', role: 'status', textContent: t.own });
      body = [kk(x.line.note || gap ? t.sendgap : x.line.out ? t.sendearly : t.sendk), head(t.sendh(to)), el('div', { className: 'ln-langs', role: 'group' }, ...LANGS.map(([s, l], i) => { const b = btn(s, go(() => { ui.tongue = i; }), 'ln-tongue'); b.lang = l; b.setAttribute('aria-pressed', i === ui.tongue); return b; })), msg, said, c.phone && el('p', { className: 'ln-src', textContent: t.call(c.phone) })];
      const no = () => { said.textContent = t.copyno; }; one = [main(t.copy, () => { try { navigator.clipboard.writeText(text).then(() => { said.textContent = t.copied + (zh ? '。' : '. ') + t.own; }, no); } catch (e) { no(); } })]; sub = [c.help && alt(t.prepcall, go(() => { ui.panel = 'help'; })), alt(t.swap, () => c.decide('compare'))];
    }
    const key = [x.kind, x.k, x.s && x.s.i, st.view, x.line.out].join('/'), fresh = key !== last; last = key; if (fresh) { moved = performance.now(); ui.panel = ''; }
    card.dataset.kind = x.kind; const words = el('div', { className: 'ln-body' }, ...body.filter(Boolean)), slot = (cls, ...k) => el('div', { className: cls }, ...k.filter(Boolean));
    card.replaceChildren(...[bars, words, pics && slot('ln-pics', ...pics), slot('ln-acts', slot('ln-one', ...one), slot('ln-sub', ...sub), slot('ln-links', slot('', left), slot('', right)))].filter(Boolean));
    // When the words do not fit they scroll, never the buttons; the last lines fade so that it shows.
    const more = () => words.classList.toggle('ln-more', words.scrollTop + words.clientHeight < words.scrollHeight - 4); words.onscroll = more; more();
    chips.replaceChildren(...G.chips(x).slice(-4).map(k => el('span', { className: k[0] === 'y' ? 'yes' : 'no', textContent: k[1 + li] })));
    note.replaceChildren(t.note + ' ', btn(t.wrong, () => c.report()));

    // --- the record so far, or what to have ready before a call: over the picture, never over the card ---
    over.hidden = !ui.panel; if (ui.panel === 'rec') { const text = c.record(), said = el('span', { role: 'status', className: 'ln-src' }), no = () => { said.textContent = t.copyno; }; over.replaceChildren(el('h3', { textContent: t.rect }), el('pre', { textContent: text }), el('div', { className: 'ln-pair' }, alt(t.shut, go(() => { ui.panel = ''; })), alt(t.copyrec, () => { try { navigator.clipboard.writeText(text).then(() => { said.textContent = t.copied; }, no); } catch (e) { no(); } })), said); }
    else if (ui.panel === 'help' && c.help) over.replaceChildren(el('h3', { textContent: c.help.title }), el('ol', {}, ...c.help.steps.map(s => el('li', { textContent: s }))), el('p', { className: 'ln-src', textContent: t.anyhelp }), from([c.help.src]), el('div', { className: 'ln-pair' }, alt(t.shut, go(() => { ui.panel = ''; }))));

    // --- the picture ---
    if (made !== c.scene.key || !scene) { if (scene) scene.dispose(); scene = null; made = c.scene.key; try { scene = root.AtlasLineScene.mount(stage, c.scene); } catch (e) { stage.classList.add('none'); note.prepend(t.lost + ' '); } if (scene) scene.room({ l: 24, r: 24, t: 76, b: 96 }); }
    if (scene) scene.show(view, stage.querySelector('.ln-pins'), p => p === 'goal' ? t.good : c.key(p) || c.part(p));
    if (fresh) { const h = card.querySelector('.ln-h'); if (h) h.focus({ preventScroll: true }); card.querySelector('.ln-body').scrollTop = 0; }
  }
  root.AtlasLineView = { draw, close, idle: () => !scene || scene.idle(), plain: () => !!scene && scene.plain };
})(self);
