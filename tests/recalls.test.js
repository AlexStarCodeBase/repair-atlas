// node tests/recalls.test.js — recalls (app/recalls.js): each belongs to a model on the page, has years, words in both languages and a problem that exists.
const fs = require('fs'), path = require('path'), R = require('../app/recalls.js'), C = require('../app/cars-models.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const ids = new Set(C.MODELS.flatMap(m => C.kbFor(m.id).map(e => e.id))), models = new Set(C.MODELS.map(m => m.id));
for (const [k, [zh, en, on]] of Object.entries(R.T)) {
  ok(/[一-龥]/.test(zh) && !/[一-龥]/.test(en) && zh.length < 40 && en.length < 110, k, 'words'); ok(on.split(' ').every(i => !i || ids.has(i)), k, 'unknown problem', on);
  // A recall says what may happen to some cars of a model, never what is wrong with the reader's.
  ok(/可能/.test(zh) && /\bmay\b/.test(en), k, 'must say "may"');
}
ok(R.ONLY.every(o => o.length === 2 && /[一-龥\d]/.test(o[0]) && /only$/.test(o[1])), 'versions');
for (const id of Object.keys(R.NEAR)) {
  const [a, b] = R.NEAR[id], list = R.all(id); ok(models.has(id) && list.length, id, 'model');
  ok(new Set(list.map(r => r.no)).size === list.length, id, 'twice');
  for (const r of list) {
    ok(/^\d\dV\d{3}$/.test(r.no) && /^\d{4}([–, \d])*$/.test(r.years), id, r.no, r.years);
    const ys = r.years.split(', ').map(x => x.split('–').map(Number)); ok(ys.some(([p, q = p]) => p <= b && q >= a), id, r.no, 'none of the years on the page');
  }
  ok(list.every((r, i) => !i || list[i - 1].flag >= r.flag), id, 'urgent ones first');
}
// Spot checks against the official file, and a hybrid never gets the recalls of the plain car.
const has = (id, no) => R.all(id).find(r => r.no === no);
ok(has('crv', '23V858') && has('crv', '23V858').years === '2013–2023' && R.about('crv', 'stall').some(r => r.no === '23V858'), 'CR-V fuel pump');
ok(has('ioniq5', '26V432').flag === 1 && has('camry', '23V432').flag === 2, 'park outside, do not drive');
ok(has('bmw3', '25V636').flag === 1 && has('bmw3', '19V912') && has('maverick', '26V340').flag === 2 && has('wrangler', '25V741').only, 'a 3 Series is filed under its engine names; the plug-in Wrangler is named');
ok(has('camryh', '25V869') && !has('camry', '25V869'), 'the hybrid Camry is a model of its own'); ok(!R.all('cx5').length && !R.all('').length, 'no model, no recalls');
// The weekly update: a file that is cut off changes nothing, and a list that is the same and recent is left alone.
{ const cp = require('child_process'), tmp = path.join(require('os').tmpdir(), 'rcl-' + process.pid + '.txt'), at = path.join(__dirname, '../app/recalls.js'), old = fs.readFileSync(at, 'utf8'); fs.writeFileSync(tmp, 'cut off\n');
  const r = cp.spawnSync(process.execPath, [path.join(__dirname, '../tools/recalls.js'), tmp, '2030-01-01', '--weekly'], { encoding: 'utf8' }); fs.unlinkSync(tmp);
  ok(r.status === 1 && /looks incomplete/.test(r.stderr) && fs.readFileSync(at, 'utf8') === old, 'a cut-off file must change nothing', r.stderr); }
ok(/^\d{4}-\d\d-\d\d$/.test(R.DATE), 'the day it was checked');
// The page's words.
const app = fs.readFileSync(path.join(__dirname, '../app/app.js'), 'utf8'), words = app.slice(app.indexOf('RECALL = {'), app.indexOf('const recallsFor'));
ok(/每个召回只涉及一部分车/.test(words) && /Each recall covers only some cars/.test(words) && !/你的车有召回|Your car has a recall/.test(words), 'only the VIN tells');
ok(/没有载入，不代表这款车没有召回/.test(words) && /did not load\. That does not mean/.test(words) && /\$\{d\} 核对/.test(words) && /checked \$\{d\}/.test(words), 'missing data is not "no recalls", and the day is named');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
