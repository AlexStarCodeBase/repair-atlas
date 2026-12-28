// node tests/bulletins.test.js — maker bulletins (app/bulletins.js): models, years and problems exist, both languages say the same things, and nothing promises more than a bulletin can.
const fs = require('fs'), path = require('path'), B = require('../app/bulletins.js'), C = require('../app/cars-models.js');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const kb = Object.fromEntries(C.MODELS.map(m => [m.id, new Set(C.kbFor(m.id).map(e => e.id))]));
ok(new Set(B.LIST.map(x => x[0])).size === B.LIST.length && new Set(B.LIST.map(x => x[1])).size === B.LIST.length, 'a bulletin twice');
for (const [no, file, cars, on, only, zh, en, flag = 0] of B.LIST) {
  ok(/^20\d\d\/1\d{7}(-\d{4})?$/.test(file) && [0, 1, 2].includes(flag), no, 'file or flag');
  ok(Object.keys(cars).length, no, 'no model');
  for (const id in cars) { const [a, b = a] = cars[id].split('–').map(Number); ok(kb[id] && a <= b && a > 2010 && b < 2030, no, id, cars[id]); ok(kb[id] && on.split(' ').some(p => kb[id].has(p)), no, id, 'no problem of this car'); }
  // An electric car has pages a gasoline car lacks, so a bulletin for both may name a page that only one of them has.
  on.split(' ').forEach(p => ok(Object.keys(cars).some(id => kb[id] && kb[id].has(p)), no, 'unknown problem', p));
  ok(!only || only.length === 2 && /[一-龥\d、]/.test(only[0]) && !/[一-龥]/.test(only[1]), no, 'which cars');
  ok(zh.length === 3 && en.length === 3 && zh.every(s => /[一-龥]/.test(s) && s.length < 80) && en.every(s => s && !/[一-龥]/.test(s) && s.length < 260), no, 'words');
  // It says what may happen, never what is wrong with the reader's car, and nothing about who pays.
  ok(/可能|正常/.test(zh[0]) && /\bmay\b|\bnormal\b/.test(en[0]), no, 'must say "may"');
  ok(!/免费|保修|你的车(就|一定)是/.test(zh.join()) && !/\bfree\b|warrant|your car has/i.test(en.join()), no, 'no promise');
}
const has = (id, p) => B.about(id, p).map(b => b.no);
ok(has('crv', 'steering').includes('Honda 24-052') && has('crvh', 'camera').includes('Honda 25-071') && !has('crvh', 'overheat').length, 'a gas-only bulletin is not shown for the hybrid');
ok(!has('camryh', 'leaks').length && !B.all('').length && !B.all('bes870').length, 'none without a match');
ok(C.MODELS.every(m => B.all(m.id).length), 'every car has at least one');
ok(/MC-10238072-9999\.pdf$/.test(B.link('2023/10238072-9999')), 'an older file keeps its own ending');
ok(B.all('crv')[0].years && /^https:\/\/static\.nhtsa\.gov\/odi\/tsbs\/20\d\d\/MC-1\d{7}-0001\.pdf$/.test(B.link(B.LIST[0][1])), 'link');
const app = fs.readFileSync(path.join(__dirname, '../app/app.js'), 'utf8'), words = app.slice(app.indexOf('BULL = {'), app.indexOf('const bulletinsFor'));
ok(/不是召回/.test(words) && /不代表你的车一定是这个毛病，也不代表免费修/.test(words) && /They are not recalls/.test(words) && /do not mean your car has this fault, or that the repair is free/.test(words), 'what a bulletin is not');
console.log(bad ? `${bad} of ${n} failed` : `bulletins ok (${B.LIST.length} bulletins, ${n} checks)`); process.exit(bad ? 1 : 0);
