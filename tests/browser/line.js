// The guided line (app/line.js) in a real browser, offline: every way through the Bambino, in Chinese and English, at five window sizes. On every screen the question and the
// main button must be in full view without scrolling, and nothing may cover them. The buttons must stand in the same place
// on every screen of a window size, whatever the language, the length of the words, or whether the question has drawings. Needs what run.js needs.
// node tests/browser/line.js          all of it
// OUT=folder keeps a picture of every different screen, with the drawing.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const APP = process.env.APP || path.join(__dirname, '../../app'), OUT = process.env.OUT || ''; if (OUT) fs.mkdirSync(OUT, { recursive: true });
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => { const f = path.join(APP, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let checks = 0; const failed = [], ok = (v, what, got) => { checks++; if (!v) { failed.push(what); console.log('FAIL', what, got === undefined ? '' : JSON.stringify(got).slice(0, 400)); } };

// What to press, by the start of the button's words. `*` is the main button, `+` the one under it.
const WAYS = {
  zh: {
    say: '按了键没有水出来',
    full: ['是', '不是', '等过了', '手柄取下来了', '很少或没有', '为什么查这里', '不是', '东西齐了', '加满了', '放好了', '机器忽然没反应', '冲过几次了', '还是不出水', '东西齐了', '倒空了', '加好了', '两边都接得住', '灯没有闪', '“双杯”的灯在闪了', '一直没有流出来', '上一步', '“双杯”的灯在闪了', '全部步骤', '下一步做不成', '全部步骤', '5', '6', '7', '8', '都做完了', '还是不出水', 'Español', '中文', '联系前准备什么', '关上', '记录', '关上', '上一步', '出水了'],
    tank: ['不是', '全部步骤', '上一步', '*', '*', '出水了'], seat: ['是', '是'], coffee: ['是', '不是', '手柄本来就没装', '正常'], wipe: ['是', '不是', '手柄本来就没装', '很少或没有', '是', '东西齐了'], repair: ['是', '不是', '手柄本来就没装', '很少或没有', '不是', '不想自己做']
  },
  en: {
    say: 'I press the button and no water comes out',
    full: ['Yes', 'No', 'I have waited', 'It is off', 'Little or none', 'Why check this', 'No', 'I have everything', '*', '*', 'The machine went dead', '*', 'Still nothing', 'I have everything', '*', '*', '*', '+', '*', 'Nothing comes out', 'Back', '*', 'All steps', 'The next step will not work', 'All steps', '5', '6', '7', '8', 'All done', 'Still nothing', 'Español', 'English', 'What to have ready', 'Close', 'Record', 'Close', 'Back', 'It flows now'],
    tank: ['No', 'All steps', 'Back', '*', '*', 'It flows now'], seat: ['Yes', 'Yes'], coffee: ['Yes', 'No', 'The portafilter is already off', 'Yes, normally'], wipe: ['Yes', 'No', 'The portafilter is already off', 'Little or none', 'Yes', 'I have everything'], repair: ['Yes', 'No', 'The portafilter is already off', 'Little or none', 'No', 'Send it for repair']
  }
};
const SIZES = [[1280, 720], [1440, 900], [1024, 700], [1280, 650], [1920, 1080]];

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const url = 'http://127.0.0.1:' + server.address().port + '/', home = new URL(url).origin, browser = await chromium.launch();
  const start = async (lang, [w, h], o = {}) => {
    const c = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', locale: 'en-US', permissions: ['clipboard-read', 'clipboard-write'] }), g = await c.newPage(); g.setDefaultTimeout(20000); g.errs = [];
    await c.route(u => u.origin !== home || !o.draw && /\/vendor\//.test(u.pathname), r => r.abort()); g.on('pageerror', e => { if (!/THREE/.test(e.message)) g.errs.push(e.message); });
    await g.addInitScript(l => { try { localStorage.setItem('atlas-language', l); } catch (x) { } }, lang);
    await g.goto(url + (o.q || '') + '#coffee/bes450'); await g.waitForSelector('#out .pick button'); await g.fill('#q', WAYS[lang].say); await g.click('#find'); return g;
  };
  const where = {};
  // Is the question whole, is the main button whole, and is either under something else?
  const look = (g, at) => g.evaluate(() => {
    const W = innerWidth, H = innerHeight, bad = [], see = (e, name) => { if (!e) return bad.push(name + ' missing'); const r = e.getBoundingClientRect(); if (r.top < 0 || r.left < 0 || r.bottom > H + .5 || r.right > W + .5) bad.push(name + ' cut off ' + [r.top, r.bottom].map(Math.round)); const body = e.closest('.ln-body'); if (body) { const b = body.getBoundingClientRect(); if (r.bottom > b.bottom + 1 || r.top < b.top - 1) bad.push(name + ' needs scrolling'); }
      for (const [x, y] of [[r.left + 6, r.top + 5], [r.left + r.width / 2, r.top + r.height / 2], [r.right - 6, r.bottom - 5]]) { const p = document.elementFromPoint(x, y); if (!p || !(e.contains(p) || p.contains(e))) { bad.push(name + ' covered by ' + (p && (p.className || p.tagName))); break; } } };
    const card = document.querySelector('.ln-card'), body = card.querySelector('.ln-body'); see(card.querySelector('.ln-h'), 'question'); for (const [q, name] of [['.ln-tip', 'the advice'], ['.ln-help', 'the help'], ['.ln-general', 'the general note']]) if (card.querySelector(q)) see(card.querySelector(q), name); see(card.querySelector('.ln-one button'), 'main button'); for (const b of card.querySelectorAll('.ln-acts button')) see(b, 'button ' + b.textContent.slice(0, 20));
    for (const e of document.querySelectorAll('#line button, #line h2, #line p, #line span, #line li')) if (e.clientWidth && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') bad.push('text cut: ' + e.textContent.slice(0, 30));
    const c = card.getBoundingClientRect(), pins = [...document.querySelectorAll('.ln-pins > *')].filter(p => p.getBoundingClientRect().width), under = pins.filter(p => { const r = p.getBoundingClientRect(); return r.right > c.left && r.bottom > c.top && r.top < c.bottom || r.left < 0; }); if (under.length) bad.push('pin under the card: ' + under.map(p => p.textContent));
    for (const s of ['.ln-chips span', '.ln-top button', '.ln-note']) for (const e of document.querySelectorAll(s)) { const r = e.getBoundingClientRect(); if (r.width && (r.right > W || r.bottom > H + .5)) bad.push(s + ' off the window'); if (s !== '.ln-top button' && r.width && r.right > c.left && r.bottom > c.top) bad.push(s + ' runs under the card'); }
    const chips = [...document.querySelectorAll('.ln-chips span')].map(e => e.getBoundingClientRect()), note = document.querySelector('.ln-note').getBoundingClientRect(); if (chips.some(r => r.bottom > note.top + 2)) bad.push('the chips cover the note');
    const box = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(v => Math.round(v * 2) / 2).join(','); }, one = [...card.querySelectorAll('.ln-one button')], sub = [...card.querySelectorAll('.ln-sub button')], links = [...card.querySelectorAll('.ln-links > div')], at = {};
    if (one.length === 1) at.main = box(one[0]); if (one.length === 2) { at.yes = box(one[0]); at.no = box(one[1]); const a = one[0].getBoundingClientRect(), b = one[1].getBoundingClientRect(); at.main = [a.left, a.top, b.right - a.left, a.height].map(v => Math.round(v * 2) / 2).join(','); } if (one.length > 2) bad.push('more than two answers side by side');
    if (sub.length === 1) at.sub = box(sub[0]); if (sub.length === 2) { at.sub1 = box(sub[0]); at.sub2 = box(sub[1]); } if (sub.length > 2) bad.push('more than two lesser buttons'); links.forEach((d, i) => { const b = d.querySelector('button'); if (b) { const r = b.getBoundingClientRect(); at[i ? 'right link' : 'back'] = [i ? r.right : r.left, r.top, r.height].map(Math.round).join(','); } });
    const pics = card.querySelectorAll('.ln-pics > div'); if (pics.length) { at.pic1 = box(pics[0]); at.pic2 = box(pics[1]); } at.kicker = Math.round(card.querySelector('.ln-k').getBoundingClientRect().top); at.stages = Math.round(document.querySelector('.ln-way').getBoundingClientRect().top);
    for (const b of [...one, ...sub]) if (b.scrollHeight > b.clientHeight + 1) bad.push('words too long for the button: ' + b.textContent);
    return { bad, at, kind: card.dataset.kind, head: card.querySelector('.ln-h').textContent, extra: body.scrollHeight - body.clientHeight };
  }).then(x => { ok(!x.bad.length, at + ' "' + x.head + '"', x.bad); const size = at.match(/\d+x\d+/); if (size) for (const k in x.at) { const m = where[size[0]] = where[size[0]] || {}; m[k] = m[k] || [x.at[k], at + ' "' + x.head + '"']; ok(m[k][0] === x.at[k], at + ' "' + x.head + '": ' + k + ' stands where it stood', [x.at[k], ...m[k]]); } return x; });
  const press = async (g, s, at) => {
    const done = await g.evaluate(s => {
      const all = [...document.querySelectorAll('#line button')], card = [...document.querySelectorAll('.ln-card button')]; let b;
      if (s === '*') b = document.querySelector('.ln-one .ln-main'); else if (s === '+') b = document.querySelector('.ln-sub .ln-alt'); else { const at = b => b.textContent.trim(); b = card.find(b => at(b) === s) || card.find(b => at(b).startsWith(s)) || all.find(b => at(b).startsWith(s)); }
      if (!b || b.disabled) return card.map(b => b.textContent); b.click(); return true;
    }, s); ok(done === true, at + ' finds the button ' + s, done); return done === true;
  };
  const jobs = []; for (const lang of ['zh', 'en']) for (const size of SIZES) for (const way of Object.keys(WAYS[lang]).filter(k => k !== 'say')) jobs.push([lang, size, way]);
  const run = async ([lang, size, way]) => {
    const at = [lang, size.join('x'), way].join(' '), g = await start(lang, size);
    try { await g.waitForSelector('.ln-card .ln-h'); let x = await look(g, at), seen = 0; for (const s of WAYS[lang][way]) { if (!await press(g, s, at + ' at "' + x.head + '"')) break; seen++; x = await look(g, at); } ok(seen === WAYS[lang][way].length, at + ' goes to its end', seen); ok(!g.errs.length, at + ' has no page error', g.errs); }
    catch (e) { ok(false, at, e.message); } await g.context().close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await run(jobs.shift()); }));

  // A real mouse: a double click answers one question, a drawing is its answer, and a hand that stays where it is can go on.
  { const g = await start('en', [1280, 720]); await g.waitForSelector('.ln-one button'); await g.waitForTimeout(400); const h = () => g.evaluate(() => document.querySelector('.ln-h').textContent), b = await g.locator('.ln-one button').nth(1).boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; await g.mouse.dblclick(x, y, { delay: 10 }); const a = await h(); await g.waitForTimeout(400); ok(a === await h() && /tank/i.test(a), 'a double click answers one question', a);
    await g.mouse.click(x, y); await g.waitForTimeout(300); const c = await h(); ok(c !== a, 'the next press in the same place goes on', c); await g.mouse.click(x, y); await g.waitForTimeout(300); ok(await g.evaluate(() => document.querySelector('.ln-way .on').textContent) === 'Try', 'and on to the try-out', await h()); await g.context().close(); }
  { const g = await start('en', [1280, 720]); await g.waitForSelector('.ln-pics > div'); await g.waitForTimeout(400); await g.locator('.ln-pics > div').first().click(); ok(/flash/.test(await g.evaluate(() => document.querySelector('.ln-h').textContent)), 'a drawing counts as its answer'); await g.context().close(); }

  // Where the line must not open, and the ways out of it.
  { const g = await start('en', [390, 844]); await g.waitForSelector('#out .guide, #out h2'); ok(await g.evaluate(() => !document.querySelector('.ln-card')), 'a phone keeps the ordinary page'); await g.context().close(); }
  { const g = await start('en', [1280, 720], { q: '?line=off' }); await g.waitForSelector('#out h2'); await g.waitForTimeout(300); ok(await g.evaluate(() => !document.querySelector('.ln-card')), '?line=off keeps the ordinary page'); await g.context().close(); }
  { const g = await start('en', [1280, 720]); await g.waitForSelector('.ln-card'); await press(g, 'Smoke', 'danger'); ok(await g.evaluate(() => !document.querySelector('.ln-card') && /unplug/i.test(document.querySelector('#out').innerText)), 'the danger button leads to the ordinary danger page'); await g.context().close(); }
  { const g = await start('en', [1280, 720]); await g.waitForSelector('.ln-card'); await press(g, 'No', 'language'); await press(g, '中文', 'language'); const x = await look(g, 'after changing the language'); ok(/[一-龥]/.test(x.head) && x.kind !== 'ask', 'changing the language keeps the place', x);
    const f = () => g.evaluate(() => document.activeElement && document.activeElement.className); await press(g, '全部步骤', 'keys'); await g.keyboard.press('Tab'); ok(/ln-tick/.test(await f()), 'Tab goes from the heading to the first step', await f()); await g.keyboard.press('Enter'); ok(await g.evaluate(() => document.querySelector('.ln-tick').getAttribute('aria-checked') === 'true' && document.activeElement === document.querySelector('.ln-tick')), 'a step can be ticked from the keyboard'); await g.context().close(); }

  // Pictures of the full way with the drawing on, for somebody to look at.
  if (OUT) for (const [lang, size, way] of [['zh', [1280, 720], 'full'], ['en', [1280, 720], 'full'], ['zh', [1440, 900], 'wipe'], ['zh', [1280, 720], 'tank'], ['zh', [1280, 720], 'coffee'], ['zh', [1280, 720], 'seat'], ['zh', [1920, 1080], 'full']]) {
    const g = await start(lang, size, { draw: 1 }); g.setDefaultTimeout(60000); let i = 0; const shot = async () => { await g.waitForFunction(() => window.AtlasLineView.idle(), null, { timeout: 60000 }).catch(() => ok(false, 'the drawing comes to rest ' + lang + ' ' + way + ' ' + i)); await g.screenshot({ path: path.join(OUT, [lang, size[0], way, String(i++).padStart(2, '0')].join('-') + '.jpg'), type: 'jpeg', quality: 55 }); };
    try { await g.waitForSelector('.ln-card .ln-h'); await shot(); for (const s of WAYS[lang][way]) { if (!await press(g, s, 'picture')) break; await look(g, 'drawn ' + lang + ' ' + way); await shot(); } ok(!g.errs.length, 'drawn ' + way + ' has no page error', g.errs); } catch (e) { ok(false, 'drawn ' + lang + ' ' + way, e.message); } await g.context().close();
  }
  await browser.close(); server.close(); for (const k in where) console.log('PLACE ' + k + ' ' + Object.entries(where[k]).map(([a, b]) => a + ' ' + b[0]).join(' | ')); console.log(checks + ' checks, ' + failed.length + ' failed'); process.exit(failed.length ? 1 : 0);
})();
