// "This is wrong": a small form over the page. It fills in the machine, the answer and the step, so the reader only says what is wrong.
// Nothing is sent from here: the report opens, filled in, in a Google Form (no account needed) or on GitHub, and the reader submits it there.
// FORM is the form's own "pre-filled link" up to and including "entry.<number>=". While it is empty, only GitHub is offered.
(function (root) {
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdPIGjROrWUHGVPj16Tjvl-2oZRtSwnsRAgb-s1i8n_JHCa6Q/viewform?usp=pp_url&entry.573462994=', ISSUE = 'https://github.com/AlexStarCodeBase/repair-atlas/issues/new';
  const WHY = ['harm', 'step', 'number', 'model', 'picture', 'source', 'search', 'other'];
  const T = {
    zh: { open: '网站内容有错？告诉我们', title: '哪里不对？', about: '关于', whole: '整个网站', close: '关闭', pick: '选最接近的一项',
      why: { harm: '照做会有危险', step: '步骤不对', number: '数字不对', model: '和我的机型不符', picture: '图不对或看不懂', source: '来源打不开或不对', search: '搜不到，或答非所问', other: '其他' },
      more: '应该是怎样的？', moreph: '例如：我的机器没有这个按钮', from: '在哪里看到的？（可不填）', fromph: '网址，或说明书第几页', asked: '附上我输入的问题', see: '看看会发出去的内容', need: '请先选一项，或写一句话。',
      priv: '像是电话、邮箱或序列号的内容会自动去掉。', gone: '［已去掉］', form: '下一步会打开 Google 表单，内容已经填好，在那里点“提交”就行。不用登录。', git: '下一步会打开 GitHub，内容已经填好，在那里提交就行。目前需要登录 GitHub，提交后所有人都能看到。', alt: '打不开 Google？也可以在 GitHub 提交，需要登录，提交后所有人都能看到。', toform: '下一步：去提交', togit: '去 GitHub 提交', opened: '已在新页面打开。在那里提交后才算发出。我们会核对来源再改；核对之前，请以你的手册为准。', copy: '复制内容', copied: '已复制', copyno: '无法自动复制，请打开上面的内容，选中复制。' },
    en: { open: 'Something wrong on this site? Tell us', title: 'What is wrong?', about: 'About', whole: 'The whole site', close: 'Close', pick: 'Pick the closest one',
      why: { harm: 'Following it could be dangerous', step: 'A step is wrong', number: 'A number is wrong', model: 'It does not match my model', picture: 'The picture is wrong or unclear', source: 'A source is broken or wrong', search: 'The search missed my problem', other: 'Something else' },
      more: 'What should it say?', moreph: 'For example: my machine has no such button', from: 'Where did you see that? (optional)', fromph: 'A link, or a page in the manual', asked: 'Include the problem I typed', see: 'See what will be sent', need: 'Pick one, or write a few words first.',
      priv: 'Anything that looks like a phone number, e-mail address or serial number is taken out.', gone: '[removed]', form: 'Next, a Google Form opens with the report filled in. Press Submit there. No sign-in needed.', git: 'Next, GitHub opens with the report filled in, and you submit it there. For now this needs a GitHub account, and everyone can see the report.', alt: 'Google does not open? You can use GitHub instead. It needs an account, and everyone can see the report.', toform: 'Next: submit it', togit: 'Submit on GitHub', opened: 'Opened in a new page. The report is sent once you submit it there. We check the sources before changing anything. Until then, go by your manual.', copy: 'Copy the report', copied: 'Copied', copyno: 'Could not copy automatically. Open the text above, select it and copy.' }
  };
  // The report itself. Labels stay in English so that every report reads the same; `clean` takes out personal details.
  // at = { machine, title, id, step, q, lang }, d = { why, more, from, asked }
  function text(at, d, clean = s => s) {
    const one = s => clean(String(s || '').trim());
    return [['Machine', at.machine], ['Answer', at.title && at.title + (at.id ? ' [' + at.id + ']' : '')], ['Step', at.step], ['Problem', d.why && T.en.why[d.why]], ['Should be', one(d.more)], ['Seen in', one(d.from)], ['Reader typed', d.asked ? one(at.q) : ''], ['Language', at.lang]]
      .filter(x => x[1]).map(([k, v]) => k + ': ' + v).join('\n');
  }
  const subject = (at, d) => [d.why === 'harm' ? '[Safety]' : '', at.machine, at.title && '- ' + at.title].filter(Boolean).join(' ').slice(0, 150);
  // Very long addresses are refused, and one Chinese character takes nine places, so a long report is cut there and says so.
  function fill(head, full) {
    const all = [...full], fits = n => encodeURIComponent(all.slice(0, n).join('') + (n < all.length ? '\n[cut]' : ''));
    let n = all.length; while (head.length + fits(n).length > 7000) n = Math.floor(n * .9); return head + fits(n);
  }
  const issue = (at, d, clean) => fill(ISSUE + '?title=' + encodeURIComponent(subject(at, d)) + '&body=', text(at, d, clean)), form = (at, d, clean) => fill(api.FORM, text(at, d, clean));

  // c = { lang, at, el, risk(text) -> warning box or null, clean }. What was written stays while the page is open, one draft per answer.
  const drafts = {};
  function open(c) {
    const { el, at } = c, t = T[c.lang], key = [at.machine, at.id, at.step].join('/'), d = drafts[key] = drafts[key] || { why: '', more: '', from: '', asked: true }, was = document.activeElement;
    const btn = (s, fn, cls) => el('button', { type: 'button', textContent: s, onclick: fn, className: cls || '' }), say = el('p', { className: 'soft', role: 'status' }), pre = el('div', { className: 'ans' }), alarm = el('div');
    const see = () => { pre.textContent = text(at, d, c.clean); }, look = () => { const w = c.risk([d.more, d.from].join('\n')); alarm.replaceChildren(...w ? [w] : []); };
    const picks = WHY.map(k => { const b = btn(t.why[k], () => { d.why = d.why === k ? '' : k; picks.forEach((p, i) => p.setAttribute('aria-pressed', WHY[i] === d.why)); say.textContent = ''; see(); }); b.dataset.why = k; b.setAttribute('aria-pressed', d.why === k); return b; });
    const box = (tag, k, max, label, ph) => { const n = el(tag, { maxLength: max, value: d[k], placeholder: ph, oninput: () => { d[k] = n.value; see(); }, onchange: look }); n.name = k; return el('label', {}, label, n); };
    const ready = () => { if (d.why || d.more.trim()) return true; say.textContent = t.need; picks[0].focus(); return false; };
    const go = to => () => { if (!ready()) return; window.open(to(at, d, c.clean), '_blank', 'noopener'); say.textContent = t.opened; };
    const copy = () => { const no = () => { say.textContent = t.copyno; }; try { navigator.clipboard.writeText(pre.textContent).then(() => { say.textContent = t.copied; }, no); } catch (x) { no(); } };
    const body = el('div', {}, el('p', { className: 'soft', textContent: t.about + (c.lang === 'zh' ? '：' : ': ') + ([at.machine, at.title, at.step].filter(Boolean).join(' · ') || t.whole) }),
      el('p', { className: 'rp-h', textContent: t.pick }), el('div', { className: 'chips', role: 'group', ariaLabel: t.pick }, ...picks),
      box('textarea', 'more', 500, t.more, t.moreph), box('input', 'from', 200, t.from, t.fromph), alarm);
    if (at.q) { const tick = el('input', { type: 'checkbox', checked: d.asked, onchange: () => { d.asked = tick.checked; see(); } }); body.append(el('label', { className: 'rp-tick' }, tick, t.asked)); }
    const note = s => el('p', { className: 'soft', textContent: s });
    body.append(el('details', {}, el('summary', { textContent: t.see }), pre), note((api.FORM ? t.form : t.git) + (c.lang === 'zh' ? '' : ' ') + t.priv));
    if (api.FORM) body.append(el('div', { className: 'chips' }, btn(t.toform, go(form), 'go'), btn(t.copy, copy)), say, note(t.alt), btn(t.togit, go(issue), 'text'));
    else body.append(el('div', { className: 'chips' }, btn(t.togit, go(issue), 'go'), btn(t.copy, copy)), say);
    const x = btn(t.close, () => page.close(), 'text'), page = el('dialog', { className: 'rp', onclose: () => { page.remove(); was && was.isConnected && was.focus({ preventScroll: true }); } }, el('div', { className: 'rp-top' }, el('h2', { id: 'rp-t', textContent: t.title }), x), body);
    page.setAttribute('aria-labelledby', 'rp-t'); see(); look(); document.body.append(page); page.showModal();
  }
  const api = { FORM, T, WHY, text, subject, issue, form, open };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasReport = api;
})(typeof window !== 'undefined' ? window : globalThis);
