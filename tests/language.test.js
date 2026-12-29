// The page opens in the language of the reader's browser if it is Chinese or English, and in English for everyone else. The other one is one click away, and only a click is remembered.
const fs = require('fs'), p = require('path'), read = f => fs.readFileSync(p.join(__dirname, '../app', f), 'utf8');
const html = read('index.html'), app = read('app.js'), bad = [];
if (!/<html lang="en">/.test(html)) bad.push('index.html is not marked as English');
const body = html.slice(html.indexOf('<body>')).replace(/<script>[^]*?<\/script>/g, '').replace('id="lang">中文<', '');
if (/[\u3400-\u9fff]/.test(body)) bad.push('index.html shows Chinese before the page starts');
if (!/let st = \{[^}]*lang: 'en'/.test(app)) bad.push('starting language is not English');
if ((app.match(/setItem\('atlas-language'/g) || []).length !== 1 || !/\$\('lang'\)\.onclick = .*setItem\('atlas-language'/.test(app)) bad.push('language must be saved only when the reader switches');
// The lines of index.html that pick the language, run with different browsers.
const pick = (html.match(/var kept = null[^]*?window\.atlasLang = [^;]*;/) || [''])[0], as = (languages, kept, one) => { const w = {}; try { new Function('window', 'navigator', 'localStorage', 'var zh; ' + pick)(w, { languages, language: one }, { getItem: k => { if (kept === 'shut') throw new Error('no storage'); return k === 'atlas-language' ? kept : null; } }); } catch (e) { return e.message; } return w.atlasLang; };
for (const [want, ...how] of [['zh', ['zh-CN', 'zh', 'en'], null], ['zh', ['zh-Hant-TW'], null], ['en', ['en-US', 'zh-CN'], null], ['en', ['es-US', 'es'], null], ['en', ['es-MX', 'en-US', 'zh'], null], ['zh', ['ja', 'zh-CN', 'en'], null], ['en', ['fr-FR'], null], ['en', [], null], ['zh', undefined, null, 'zh-CN'], ['en', undefined, null],
  ['en', ['zh-CN'], 'en'], ['zh', ['en-US'], 'zh'], ['zh', ['zh-CN'], 'odd'], ['zh', ['zh-CN'], 'shut'], ['en', ['en-GB'], 'shut']]) if (as(...how) !== want) bad.push('opens in ' + as(...how) + ', not ' + want + ': ' + JSON.stringify(how));
if (!/st\.lang = window\.atlasLang === 'zh' \? 'zh' : 'en'/.test(app)) bad.push('app.js must start in the language index.html picked');
bad.forEach(b => console.log('FAIL', b)); console.log(bad.length ? bad.length + ' failed' : 'language ok'); process.exit(bad.length ? 1 : 0);
