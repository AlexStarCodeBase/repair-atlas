// Every statement can be followed back to its source, and a broken one is caught: each kind of damage is made on purpose here.
const assert = require('assert'), fs = require('fs'), T = require('../app/trace.js'), F = require('../app/cars-flows.js'), L = require('../app/relations.js'), D = require('../app/cases.js'), C = require('../tools/coverage.js');
const coffee = require('../app/models.js'), car = require('../app/cars-models.js'), REAL = require('../app/real.js'); let n = 0; const ok = (v, m) => { n++; assert(v, m); };
const now = C.count(); assert.deepStrictEqual(now.faults, [], 'broken links'); assert.deepStrictEqual(now.circles, []); ok(now.totals.guided > 190); ok(!now.noPicture.length, now.noPicture.join());

// Damage made on purpose, on a copy.
const key = 'bes450/noflow', flow = F.FLOWS[key], clone = () => structuredClone(flow), codes = (f, links) => T.faults(coffee, 'bes450', 'noflow', f, links).map(x => x[0]);
const first = flow.nodes[flow.start], hurt = (what, code, fn) => { const f = clone(), links = structuredClone(L.LINKS); fn(f, links); ok(codes(f, links).includes(code), what + ' is not caught: ' + codes(f, links)); };
hurt('an unknown reason', 'source', f => { f.nodes[f.start].why = ['no.such.link']; });
hurt('no reason at all', 'source', f => { f.nodes[f.start].why = []; });
hurt('a part this model does not have', 'part', f => { f.nodes[f.start].part = 'grinder'; });
hurt('a link to a part this model does not have', 'link-part', (f, l) => { l[first.why[0]].from = 'grinder'; });
hurt('a missing translation', 'translation', f => { f.nodes[f.start].en = ['', '']; });
hurt('Chinese left in the English', 'translation', f => { f.nodes[f.start].en = ['水箱', 'x']; });
hurt('an answer that leads nowhere', 'target', f => { f.nodes[f.start].to[0][3] = 'nowhere'; });
hurt('an answer that leads back', 'loop', f => { const o = Object.values(f.nodes).find((x, i) => i && x.to.length); o.to[0][3] = f.start; });
hurt('a question without "not sure"', 'no-unsure', f => { const q = Object.values(f.nodes).find(x => x.kind === 'ask'); q.to = q.to.filter(o => o[0] !== 'unsure'); });
hurt('a missing first question', 'start', f => { f.start = 'gone'; });
hurt('a question nobody reaches', 'unreachable', f => { f.nodes.lost = structuredClone(first); });
ok(T.faults(coffee, 'silvia', 'noflow', { ...clone(), manual: 'NOPE' }).length, 'a check of another model is not accepted');

// Parts fitted to each other in a circle are caught; neighbours that carry water both ways, or a part named in its own link, are not.
const link = (type, from, to) => ({ type, from, to });
assert.deepStrictEqual(T.circles({ a: link('part_of', 'x', 'y'), b: link('part_of', 'y', 'z'), c: link('part_of', 'z', 'x') }).sort(), ['x', 'y', 'z']);
assert.deepStrictEqual(T.circles({ a: link('feeds', 'x', 'y'), b: link('feeds', 'y', 'x'), c: link('part_of', 'x', 'x'), d: link('part_of', 'x', 'y') }), []);

// A withdrawn source takes down every check that rests on it, and only those. Nothing half-supported stays on offer.
const users = src => Object.entries(F.FLOWS).filter(([k]) => { const [m, e] = [k.slice(0, k.indexOf('/')), k.slice(k.indexOf('/') + 1)], f = F.flowOf(m, e); return f && Object.keys(f.nodes).some(x => F.whyOf(f, x).some(w => w.src === src)); }).map(([k]) => k);
for (const src of ['BES450', 'flow']) { const hit = users(src), before = T.flowsOf('silvia').length; ok(hit.length || src !== 'BES450', src); L.WITHDRAWN.add(src); try { for (const k of Object.keys(F.FLOWS)) { const i = k.indexOf('/'), gone = !F.flowOf(k.slice(0, i), k.slice(i + 1)); ok(gone === hit.includes(k), k + ' after withdrawing ' + src); if (gone) ok(T.basis(k.slice(0, i), k.slice(i + 1)) === 'off', k); } if (src === 'BES450') ok(T.flowsOf('silvia').length === before); } finally { L.WITHDRAWN.delete(src); } ok(users(src).length === hit.length, 'comes back'); }

// Gasoline and electric cars never share what only one of them has.
const has = (m, id) => now.combos[m + '/' + id] !== 'none';
for (const m of car.MODELS) { ok(has(m.id, 'flat') || m.ev, m.id); if (m.ev) { ok(!has(m.id, 'mil') && has(m.id, 'coolantlow'), m.id); const text = T.flowsOf(m.id).flatMap(e => T.check(m.id, e).steps.map(s => s.ask.en)).join(' '); ok(!/jump.?start the engine|fuel gauge|gas tank|engine oil/i.test(text), m.id + ' ' + text); } else ok(!T.flowsOf(m.id).includes('nocharge'), m.id); }

// Counts: shown figures are the sums of the records behind them, and nothing covered goes missing without being named.
const sum = o => ['fixed', 'later', 'gave', 'unknown'].reduce((a, k) => a + o[k], 0); ok(sum(D.read) === Object.values(D.groups).reduce((a, g) => a + sum(g), 0)); ok(D.cases.length < sum(D.read)); for (const l of ['en', 'zh']) { ok(REAL.T[l].shown(3).includes(String(D.cases.length)), 'the examples name their total'); ok(!/%|％/.test(JSON.stringify(REAL.T[l]))); }
const diff = C.compare(JSON.parse(fs.readFileSync(C.FILE)), now); if (diff.added.length) console.log('added:\n  ' + diff.added.join('\n  ')); if (diff.changed.length) console.log('changed:\n  ' + diff.changed.join('\n  '));
assert.deepStrictEqual(diff.removed, [], 'no longer covered (if meant: node tools/coverage.js --write)'); const probe = structuredClone(now); delete probe.combos['bes450/noflow']; assert.deepStrictEqual(C.compare(now, probe).removed, ['bes450/noflow']); assert.deepStrictEqual(C.compare(probe, now).added, ['bes450/noflow']);
console.log(n + ' checks, ' + now.totals.guided + ' guided checks followed to their sources, 0 failed');
