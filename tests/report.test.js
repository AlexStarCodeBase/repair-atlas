// "This is wrong": the report says which answer it is about, leaves out personal details and fits in a link.
const assert = require('assert'), R = require('../app/report.js'), K = require('../app/decide.js');
const at = { machine: 'Breville BES450', title: 'No water comes out', id: 'noflow', step: 'Is the tank seated?', q: 'no water, call 555-123-4567', lang: 'en' }, d = { why: 'number', more: 'The manual says 2 minutes. me@example.com', from: 'https://example.com/a?b=1&c=2', asked: true }, clean = s => K.clean(s, '[removed]');
const body = R.text(at, d, clean);
for (const s of ['Breville BES450', '[noflow]', 'Is the tank seated?', 'A number is wrong', '2 minutes', 'https://example.com/a?b=1&c=2', 'no water']) assert(body.includes(s), s);
assert(!/555|me@/.test(body), body);
assert(!R.text(at, { ...d, asked: false }, clean).includes('Reader typed'));
const u = new URL(R.issue(at, d, clean));
assert.strictEqual(u.origin + u.pathname, 'https://github.com/AlexStarCodeBase/repair-atlas/issues/new'); assert.strictEqual(u.searchParams.get('body'), body);
assert(R.subject(at, { ...d, why: 'harm' }).startsWith('[Safety]'));
// Reports go to the Google Form first: its link has to stay the public one, ready to be filled in.
assert(/^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform\?usp=pp_url&entry\.\d+=$/.test(R.FORM), R.FORM);
R.FORM = 'https://docs.google.com/forms/d/e/x/viewform?usp=pp_url&entry.1=';
assert.strictEqual(new URL(R.form(at, d, clean)).searchParams.get('entry.1'), body);
const long = R.issue({ ...at, q: '水'.repeat(400) }, { ...d, more: '水😀'.repeat(170), from: '页'.repeat(200) }, clean);
assert(long.length <= 7000 && decodeURIComponent(long).endsWith('[cut]'));
// Both languages say the same things.
const keys = o => Object.entries(o).flatMap(([k, v]) => typeof v === 'object' ? Object.keys(v).map(x => k + '.' + x) : k).sort();
assert.deepStrictEqual(keys(R.T.zh), keys(R.T.en)); for (const l of ['zh', 'en']) assert.deepStrictEqual(Object.keys(R.T[l].why), R.WHY);
console.log('report ok');
