// Proves that a model of a known kind needs data only. In a copy of the site one existing model is taken out completely, then its data is put back file by
// file, the way a new model is added (docs/STRUCTURE.md), and in the end everything the page shows for it has to be exactly what it was.
// node tools/replay.js sentra      one model, step by step
// node tools/replay.js --all       every model, only the first half: is the rest of the site the same without it? (about a minute)
// A name means one thing: a source key belongs to one source in the whole site, cars and coffee together, and a general answer that quotes the manual of one
// model names it with cite('camry tucson'), not in a list that looks like a list of models. The manual is a source in the library and stays when the model goes.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), ROOT = path.join(__dirname, '..');
// Files that hold data, in the order in which a new model fills them. Anything else that had to be touched would be page logic.
const DATA = { car: ['cars-models.js', 'cars-more.js', 'cars-ask.js', 'cars-road.js', 'cars-keep.js', 'cars-fit.js', 'named.js', 'relations.js', 'cars-flows.js', 'cars-fuses.js', 'cars-steps.js', 'cars-works.js', 'places.js', 'recalls.js', 'bulletins.js'], semi: ['models.js', 'coffee-ask.js', 'named.js', 'relations.js', 'flows.js', 'coffee-steps.js', 'brew-flows.js', 'works.js', 'decide.js'], bean: ['auto-models.js', 'coffee-ask.js', 'named.js', 'relations.js', 'auto-flows.js', 'auto-works.js', 'decide.js'], pod: ['pod-models.js', 'coffee-ask.js', 'named.js', 'relations.js', 'pod-flows.js', 'pod-works.js', 'decide.js'] };

// The end of the value that starts at i: a bracket is followed to its partner, everything else to the next comma or closing bracket.
function end(s, i) { let deep = 0; for (; i < s.length; i++) { const c = s[i]; if (c === "'" || c === '"' || c === '`') { for (i++; s[i] !== c; i++) if (s[i] === '\\') i++; } else if (c === '/' && s[i + 1] === '/') { i = s.indexOf('\n', i); } else if ('([{'.includes(c)) deep++; else if (')]}'.includes(c)) { if (!deep) return i; if (!--deep && !/[.?]/.test(s[i + 1])) return i + 1; } else if (c === ',' && !deep) return i; } return i; }
const IDS = new Set([...require('../app/cars-models.js').MODELS, ...require('../app/pod-models.js').MODELS].map(m => m.id));
// Takes out every entry that belongs to the model: its object, "id/problem" and "id" entries, the pages of its manual, and its place in lists of ids.
// A list that also names something else is a list of sources: a shared answer may quote the manual of this model, and keeps doing so.
function strip(s, id, man) {
  const cut = (from, to) => { let b = to; if (s[b] === ',') b++; else while (/[\s,]/.test(s[from - 1])) from--; while (s[b] === ' ') b++; s = s.slice(0, from) + s.slice(b); };
  const all = (re, val) => { for (;;) { const m = re.exec(s); if (!m) return; const at = m.index + m[1].length; cut(at, val ? end(s, m.index + m[0].length) : end(s, at)); } };
  all(new RegExp(`(\\n\\s*)(?=\\{ id: '${id}')`)); all(new RegExp(`(\\[|, |,\\n\\s*)(?=\\['(?:car|coffee)', '${id}',)`));
  all(new RegExp(`([{,]\\s*)'${id}/\\w+': `), 1); for (const k of new Set([id, man])) all(new RegExp(`([{,]\\s*)${k}: (?!\\['[^']*manual', )`), 1);
  s = s.replace(/\['\w+'(?:, ?'\w+')*\]/g, t => { const x = t.match(/\w+/g); return x.includes(id) && x.every(y => IDS.has(y)) ? '[' + x.filter(y => y !== id).map(y => `'${y}'`).join(', ') + ']' : t; }); return s;
}
// Page logic that knows a model by name. A quoted source is no such thing, and "go" is also the name of a style, so there only a comparison counts.
const knows = (s, id) => (id === 'go' ? /m(od\(\))?\.id === 'go'|st\.model === 'go'/ : new RegExp(`(?<!cite\\()'${id}'`)).test(s);
// All that the page can show for one model, read by a fresh process so that nothing is remembered.
const SHOW = `const T=require('./app/trace.js'),A=require('./app/pod-models.js'),C=require('./app/cars-models.js'),N=require('./app/named.js'),D=require('./app/decide.js'),F=require('./app/cars-flows.js');
const W=[require('./app/works.js'),require('./app/cars-works.js'),require('./app/auto-works.js'),require('./app/pod-works.js')],out={};for(const [i,a] of [A,C].entries())for(const m of a.MODELS){const w=m.bean?W[2]:m.pod?W[3]:W[i];out[m.id]=[m,a.partsOf(m),a.systemsOf(m),a.kbFor(m.id),T.flowsOf(m.id).map(e=>[e,F.flowOf(m.id,e),T.check(m.id,e),T.basis(m.id,e)]),N.find('my '+m.full).map(x=>x.id),w.modesOf(m.id).map(k=>[w.modeOf(m.id,k),w.faultsOf(m.id,k).map(f=>w.simulate(m.id,f))]),D.BRAND[m.brand],D.warrantyOf(i?'car':'coffee',m)]}
const h=o=>require('crypto').createHash('sha1').update(JSON.stringify(o)).digest('hex');console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,h(v)]))))`;
function replay(id, log = () => {}, quick) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'replay-')); try {
    for (const d of ['app', 'tools', 'tests']) fs.cpSync(path.join(ROOT, d), path.join(dir, d), { recursive: true, filter: f => !/vendor/.test(f) });
    const node = (...a) => { try { return [0, execFileSync('node', a, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1e8 })]; } catch (e) { return [1, (e.stdout || '') + (e.stderr || '')]; } };
    const show = () => { const [bad, t] = node('-e', SHOW); if (bad) throw new Error(t.slice(0, 600)); return JSON.parse(t); }, gaps = () => node('tools/model.js', id)[1].split('\n').filter(l => /^TODO|^No model|Error/.test(l));
    const file = f => path.join(dir, 'app', f), M = [...require('../app/cars-models.js').MODELS, ...require('../app/pod-models.js').MODELS].find(m => m.id === id); if (!M) throw new Error('No model is called ' + id);
    const own = m => m.body ? m.man : [].concat(m.specs)[0], shared = [...require('../app/cars-models.js').MODELS, ...require('../app/pod-models.js').MODELS].some(m => m !== M && own(m) === own(M)), man = shared ? id : own(M), files = DATA[M.body ? 'car' : M.bean ? 'bean' : M.pod ? 'pod' : 'semi'], before = show(), was = {}, touched = [];
    for (const f of fs.readdirSync(path.join(dir, 'app')).filter(f => /\.(js|html)$/.test(f))) { const t = fs.readFileSync(file(f), 'utf8'), u = files.includes(f) ? strip(t, id, man) : t; if (u !== t) { was[f] = t; fs.writeFileSync(file(f), u); touched.push(f); } }
    const without = show(), others = Object.keys(before).filter(k => k !== id), out = { id, touched, changed: others.filter(k => before[k] !== without[k]), gone: !(id in without), steps: [] };
    // Names of the model outside the data files: the page would know it by name.
    out.known = fs.readdirSync(path.join(dir, 'app')).filter(f => f.endsWith('.js') && !files.includes(f) && !/-kb\.js$/.test(f) && knows(fs.readFileSync(file(f), 'utf8'), id));
    if (quick) return out;
    log(M.full + ' taken out of ' + touched.join(', ') + '. ' + others.length + ' other models: ' + (out.changed.length ? 'CHANGED ' + out.changed : 'unchanged')); log('without it: ' + gaps().join(' | '));
    for (const f of files.filter(f => f in was)) { fs.writeFileSync(file(f), was[f]); const g = gaps(); out.steps.push([f, g]); log('+ ' + f + ': ' + (g.length ? g.length + ' gaps\n    ' + g.join('\n    ').slice(0, 900) : 'nothing missing')); }
    const after = show(); out.same = Object.keys(before).every(k => before[k] === after[k]) && Object.keys(after).length === Object.keys(before).length; log(out.same ? 'Exactly as before.' : 'NOT the same.'); return out;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
// The files of page logic that name the model, without taking anything out: quick enough to run for every model.
const named = id => { const M = [...require('../app/cars-models.js').MODELS, ...require('../app/pod-models.js').MODELS].find(m => m.id === id), files = DATA[M.body ? 'car' : M.bean ? 'bean' : M.pod ? 'pod' : 'semi'], app = path.join(ROOT, 'app'); return fs.readdirSync(app).filter(f => f.endsWith('.js') && !files.includes(f) && !/-kb\.js$/.test(f) && knows(fs.readFileSync(path.join(app, f), 'utf8'), id)); };
module.exports = { replay, named, DATA, strip };
if (process.argv[2] === '--one') { const r = replay(process.argv[3], undefined, true); if (!r.gone || r.changed.length || r.known.length) { console.log(r.id + ': ' + (r.gone ? '' : 'still there. ') + (r.changed.length ? r.changed.length + ' other models change (' + r.changed.slice(0, 5) + ' ...). ' : '') + (r.known.length ? 'page logic names it: ' + r.known : '')); process.exit(1); } }
else if (process.argv[2] === '--all') {
  const { spawn } = require('child_process'), todo = [...require('../app/cars-models.js').MODELS, ...require('../app/pod-models.js').MODELS].map(m => m.id), n = todo.length; let bad = 0;
  const next = () => { const id = todo.shift(); if (!id) return; const c = spawn(process.execPath, [__filename, '--one', id], { stdio: ['ignore', 'inherit', 'inherit'] }); c.on('close', code => { if (code) bad++, process.exitCode = 1; if (!todo.length) process.stdout.write(''); next(); }); };
  process.on('exit', () => console.log(`${n - bad} of ${n} models can be taken out without touching another one`)); os.cpus().forEach(next);
} else if (require.main === module) { const r = replay(process.argv[2] || 'sentra', console.log); process.exit(r.same && r.gone && !r.changed.length && !r.known.length ? 0 : 1); }
