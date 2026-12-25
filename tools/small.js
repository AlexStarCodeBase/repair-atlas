// Puts a newly trained small model into the app: node tools/small.js <folder with names.json and the packed files>
// The files' names hold a hash, so a reader's browser fetches a new model once and drops the old one. The training itself is not in this repository.
const fs = require('fs'), path = require('path'), from = process.argv[2], to = path.join(__dirname, '../app/small'), hear = path.join(__dirname, '../app/hear.js');
if (!from) { console.error('usage: node tools/small.js <folder>'); process.exit(1); }
const names = JSON.parse(fs.readFileSync(path.join(from, 'names.json'), 'utf8')); let sum = 0;
for (const f of fs.readdirSync(to)) if (f.endsWith('.gz') && !Object.values(names).includes(f)) fs.unlinkSync(path.join(to, f));
for (const f of Object.values(names)) { fs.copyFileSync(path.join(from, f), path.join(to, f)); sum += fs.statSync(path.join(to, f)).size; }
const s = fs.readFileSync(hear, 'utf8'), n = s.replace(/const FILES = \{[^}]*\}/, `const FILES = { ${Object.entries(names).map(([k, v]) => `${k}: '${v}'`).join(', ')} }`);
if (!n.includes(names.model)) { console.error('hear.js has no FILES line'); process.exit(1); } fs.writeFileSync(hear, n); console.log((sum / 1e6).toFixed(1) + ' MB');
