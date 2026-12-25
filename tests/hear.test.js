// node tests/hear.test.js — the small model: its files are whole, it reads a question as it was taught, it helps to rank answers, and it never touches a danger.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto'), at = f => path.join(__dirname, '..', f);
const M = require('../app/match.js'), API = { car: require('../app/cars-models.js'), coffee: require('../app/models.js') }, PARTS = { car: require('../app/cars-kb.js').PARTS, coffee: require('../app/kb.js').PARTS };
let n = 0, bad = 0; const ok = (v, ...a) => { n++; if (!v) { bad++; console.log('FAIL', ...a); } };
(async () => {
  const src = fs.readFileSync(at('app/hear.js'), 'utf8'), FILES = Object.fromEntries([.../const FILES = \{([^}]*)\}/.exec(src)[1].matchAll(/(\w+): '([^']+)'/g)].map(m => [m[1], m[2]]));
  ok(Object.keys(FILES).join() === 'engine,model,words', 'three files', FILES); let size = 0; const raw = {};
  for (const k in FILES) { const b = fs.readFileSync(at('app/small/' + FILES[k])); size += b.length; raw[k] = zlib.gunzipSync(b); ok(FILES[k].includes(crypto.createHash('sha256').update(b).digest('hex').slice(0, 10)), 'the name fits what is in it', FILES[k]); }
  ok(size < 40e6, 'the reader waits for less than 40 MB', size); ok(fs.readdirSync(at('app/small')).filter(f => f.endsWith('.gz')).length === 3, 'no old model left behind');
  const list = JSON.parse(raw.words), { words } = await import('data:text/javascript;base64,' + fs.readFileSync(at('app/small/words.js')).toString('base64')), cut = words(list.words);
  for (const c in API) { const miss = API[c].kbFor('').filter(e => !list.ids[c].includes(e.id)).map(e => e.id); if (miss.length) console.log('note: written after the model was trained, the search ranks these by itself:', c, miss.join()); ok(list.ids[c].at(-1) === '-', c, 'the last one is none of these'); }
  // The real engine and the real model, as in the browser.
  const ort = await import('file://' + at('app/small/onnxruntime.js')).catch(() => import('data:text/javascript;base64,' + fs.readFileSync(at('app/small/onnxruntime.js')).toString('base64')));
  Object.assign(ort.env.wasm, { wasmBinary: raw.engine.buffer.slice(raw.engine.byteOffset, raw.engine.byteOffset + raw.engine.length), numThreads: 1 });
  const run = await ort.InferenceSession.create(new Uint8Array(raw.model), { executionProviders: ['wasm'] });
  const read = async q => { const t = cut(M.unnamed(M.plain(M.meant(q)))), o = (await run.run({ ids: new ort.Tensor('int64', BigInt64Array.from(t, BigInt), [1, t.length]), mask: new ort.Tensor('int64', new BigInt64Array(t.length).fill(1n), [1, t.length]) })).out.data, z = {}; let i = 0; for (const c in list.ids) z[c] = o.slice(i, i += list.ids[c].length); return { ids: list.ids, z }; };
  const score = async (file, heard) => { let one = 0, three = 0, open = 0, all = 0; for (const l of fs.readFileSync(at(file), 'utf8').split('\n')) { if (!l || l[0] === '#') continue; const [c, id, q] = l.split('|'), hit = x => id.split('/').includes(x); if (id === '-') continue; all++;
    M.hear(heard ? await read(q) : null); const r = API[c].search(q, null, API[c].kbFor('')), got = (r.hits.length ? r.hits : r.guess || []).map(h => h.e.id); M.hear(null); if (hit(got[0])) one++; if (got.slice(0, 3).some(hit)) three++; if (r.hits.length && !r.ask && !hit(got[0])) open++; } return { one, three, open, all }; };
  for (const [f, gain] of [['tests/says-hard.txt', .04], ['tests/says-check.txt', -.01]]) { const a = await score(f, false), b = await score(f, true); console.log(f, 'without', JSON.stringify(a), 'with', JSON.stringify(b)); ok(b.one >= a.one + gain * a.all && b.three >= a.three - .01 * a.all && b.open <= a.open + .01 * a.all, f, 'the model must earn its place'); }
  // Whatever the model says, a danger stays a danger and what it hears for one question is not kept for the next.
  const loud = c => ({ ids: list.ids, z: Object.fromEntries(Object.keys(list.ids).map(k => [k, list.ids[k].map(id => id === (k === 'car' ? 'wipers' : 'froth') ? 30 : 0)])) });
  for (const [c, q] of [['car', '刹车踩到底也停不下来'], ['car', 'smoke is coming from under the hood'], ['car', '孩子被锁在车里了'], ['coffee', '机器冒烟了'], ['coffee', 'I got a shock from the machine'], ['car', 'gas smell inside the car']]) { const s = () => { const r = API[c].search(q, null, API[c].kbFor('')); return JSON.stringify([!!r.danger, !!r.hurt, r.kind || '']); }, a = s(); M.hear(loud()); const b = s(); M.hear(null); ok(a === b && /true/.test(a), q, a, b); }
  ok(M.fitting(API.car.kbFor(''), PARTS.car, new Map()) === null, 'nothing heard, nothing used');
  M.hear({ ids: { car: ['-'], coffee: ['-'] }, z: { car: [0], coffee: [0] } }); ok(M.fitting([{ id: 'new' }], PARTS.car, new Map([[{ id: 'new' }, .5]])).none > 0, 'an answer the model does not know'); M.hear(null);
  console.log(`${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
