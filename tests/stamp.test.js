// node tests/stamp.test.js — the published copy says which version it is and never mixes files of two versions; the copy on this computer keeps saying "dev".
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
let n = 0, bad = 0; const ok = (c, ...x) => { n++; if (!c) { bad++; console.log('FAIL', ...x); } };
const root = path.join(__dirname, '..'), own = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stamp-')), file = path.join(dir, 'index.html');
const stamp = v => { fs.writeFileSync(file, own); return spawnSync('node', [path.join(root, 'tools/stamp.js'), dir, v], { encoding: 'utf8' }); }, files = s => [...s.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^":#]+\.(?:js|css)[^"]*)"/g)].map(m => m[1]);
ok(/<meta name="version" content="dev">/.test(own) && files(own).length > 20 && files(own).every(f => !/\?/.test(f) && fs.existsSync(path.join(root, 'app', f))), 'the copy on this computer is "dev", and every file it asks for is there', files(own).filter(f => !fs.existsSync(path.join(root, 'app', f))));
const r = stamp('20261223-abc1234'), out = fs.readFileSync(file, 'utf8'); ok(r.status === 0 && /<meta name="version" content="20261223-abc1234">/.test(out) && !/content="dev"/.test(out), 'the published copy carries its version', r.stderr);
ok(files(out).length === files(own).length && files(out).every(f => f.endsWith('?v=20261223-abc1234')), 'every file is asked for in that version', files(out).filter(f => !/\?v=/.test(f)));
ok(out.replaceAll('?v=20261223-abc1234', '').replace('20261223-abc1234', 'dev') === own, 'nothing else changes'); ok(stamp('').status === 1 && stamp('a b').status === 1, 'no version, no publishing');
fs.rmSync(dir, { recursive: true }); console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
