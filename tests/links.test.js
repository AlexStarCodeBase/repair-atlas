// The link check itself, without the network: it finds the addresses, and only a page that is really gone counts as dead.
const { collect, verdict } = require('../tools/links.js'); let n = 0, bad = 0;
const ok = (x, ...say) => { n++; if (!x) { bad++; console.log('FAIL', ...say); } };
const all = collect(), urls = [...all.keys()], A = require('../app/cars-kb.js'), C = require('../app/kb.js');
for (const api of [A, C]) for (const [k, [, url]] of Object.entries(api.S)) ok(all.has(url.split('#')[0]), 'source not checked', k);
ok(all.has('https://www.poison.org/battery') && all.has('https://dor.mo.gov/pdf/Chapter9.pdf'), 'links inside warnings are left out');
for (const u of urls) { let good = true; try { new URL(u); } catch (e) { good = false; } ok(good && !/GUID-$|131240047-$|[?&]q=$/.test(u), 'not a whole address', u); }
const at = 'https://a.com/page';
for (const [r, want] of [[{ status: 200, final: at }, 'ok'], [{ status: 206, final: 'https://a.com/en/page' }, 'ok'], [{ status: 200, final: 'https://a.com/' }, 'dead'], [{ status: 404 }, 'dead'], [{ status: 410 }, 'dead'], [{ status: 403 }, 'unsure'], [{ status: 429 }, 'unsure'], [{ status: 503 }, 'unsure'], [{ code: 'ENOTFOUND' }, 'dead'], [{ code: 'TimeoutError' }, 'unsure']]) ok(verdict(at, r) === want, 'verdict', JSON.stringify(r), want);
ok(verdict('https://a.com/', { status: 200, final: 'https://a.com/' }) === 'ok', 'a front page is fine when it was the source');
console.log(n + ' checks, ' + urls.length + ' addresses, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
