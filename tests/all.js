// Runs every tests/*.test.js, as many side by side as the computer has processors. Every file runs, so one push shows everything that is wrong.
// node tests/all.js            all of them
// node tests/all.js cars says  only these
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
// Files that take long are shared out: each part asks the questions of its own models (PART=1/4 ...), and all parts together ask all of them.
const SPLIT = { cars: 4, replay: 2 };
const only = process.argv.slice(2), files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).map(f => f.slice(0, -8)).sort(), wrong = only.filter(f => !files.includes(f));
if (wrong.length || !files.length) { console.error('No such test: ' + wrong); process.exit(1); }
// The long ones first, so that none of them is left over at the end.
const FIRST = ['replay', 'cars', 'risk', 'hear', 'learned'], rank = f => (FIRST.indexOf(f) + 1) || 99;
const jobs = files.filter(f => !only.length || only.includes(f)).sort((a, b) => rank(a) - rank(b)).flatMap(f => Array.from({ length: SPLIT[f] || 1 }, (_, i) => ({ f, part: SPLIT[f] ? `${i + 1}/${SPLIT[f]}` : '' })));
const total = jobs.length, failed = [], t0 = Date.now(); let done = 0;
const run = ({ f, part }) => new Promise(end => {
  const at = Date.now(), out = [], env = { ...process.env }; delete env.PART; if (part) env.PART = part;
  const c = spawn(process.execPath, [path.join(__dirname, f + '.test.js')], { env, stdio: ['ignore', 'pipe', 'pipe'] }); c.stdout.on('data', d => out.push(d)); c.stderr.on('data', d => out.push(d));
  c.on('error', e => out.push(Buffer.from(String(e))));
  c.on('close', code => { done++; if (code !== 0) failed.push(f + (part && ' ' + part)); console.log(`== ${f}${part && ' ' + part}  ${Math.round((Date.now() - at) / 1000)} s${code === 0 ? '' : '  FAILED'}\n` + Buffer.concat(out).toString().trimEnd()); end(); });
});
(async () => {
  await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, async () => { while (jobs.length) await run(jobs.shift()); }));
  console.log(`${done} of ${total} runs, ${failed.length} failed, ${Math.round((Date.now() - t0) / 1000)} s`); if (failed.length) console.error('Failed: ' + failed.join(', ')); process.exitCode = failed.length || done !== total ? 1 : 0;
})();
