// The page opens in English; Chinese is one click away and only a click is remembered.
const fs = require('fs'), p = require('path'), read = f => fs.readFileSync(p.join(__dirname, '../app', f), 'utf8');
const html = read('index.html'), app = read('app.js'), bad = [];
if (!/<html lang="en">/.test(html)) bad.push('index.html is not marked as English');
const body = html.slice(html.indexOf('<body>')).replace(/<script>[^]*?<\/script>/g, '').replace('id="lang">中文<', '');
if (/[\u3400-\u9fff]/.test(body)) bad.push('index.html shows Chinese before the page starts');
if (!/let st = \{[^}]*lang: 'en'/.test(app)) bad.push('starting language is not English');
if ((app.match(/setItem\('atlas-language'/g) || []).length !== 1 || !/\$\('lang'\)\.onclick = .*setItem\('atlas-language'/.test(app)) bad.push('language must be saved only when the reader switches');
bad.forEach(b => console.log('FAIL', b)); console.log(bad.length ? bad.length + ' failed' : 'language ok'); process.exit(bad.length ? 1 : 0);
