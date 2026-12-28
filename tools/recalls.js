// Builds app/recalls.js from the US recall file: node tools/recalls.js <FLAT_RCL_POST_2010.txt> <date of the file, YYYY-MM-DD>
// The file: https://static.nhtsa.gov/odi/ffdd/rcl/FLAT_RCL_POST_2010.zip . NHTSA states that what it publishes may be copied (nhtsa.gov/about-nhtsa/terms-use).
// A recall counts for a model only when make and model name are exactly the ones below, so a hybrid never gets the recalls of the
// plain car. Years are the ones in the file. Only recalls that touch the years around the model on the page are kept.
// What a recall is about is written by hand in recall-topics.txt. A new recall without a line there stops the build and is listed.
// --weekly is for .github/workflows/recalls.yml: a new recall without a line is listed on the page as "new", under no problem, until someone has read it, and
// nothing is written while the list is the same and was checked less than four weeks ago. A file that looks cut off is refused either way, so the old list and its date stay.
const fs = require('fs'), path = require('path'), [, , file, date, mode] = process.argv, weekly = mode === '--weekly';
// --names 'BMW|VOLVO' only prints what the file calls the models of these makes since 2018, with the number of recalls for each year. One car can have several names.
if (date === '--names' && mode) {
  const makes = mode.toUpperCase().split('|'), n = {};
  for (const l of fs.readFileSync(file, 'latin1').split('\n')) {
    const f = l.split('\t'), y = +f[4]; if (f[10] !== 'V' || !makes.includes((f[2] || '').toUpperCase()) || !(y >= 2018 && y < 2100)) continue;
    (((n[f[2].toUpperCase() + '|' + f[3].toUpperCase()] ??= {})[y]) ??= new Set()).add(f[1]);
  }
  for (const k of Object.keys(n).sort()) console.log(k, Object.entries(n[k]).map(([y, s]) => y + ':' + s.size).join(' '));
  process.exit(0);
}
if (!file || !/^\d{4}-\d\d-\d\d$/.test(date || '')) { console.error('usage: node tools/recalls.js <FLAT_RCL_POST_2010.txt> <YYYY-MM-DD>'); process.exit(1); }
const NEAR = 2, CARS = `f150|2024|FORD|F-150
silverado|2023|CHEVROLET|SILVERADO 1500
crv|2024|HONDA|CR-V
ram1500|2024|RAM|1500
modely|2024|TESLA|MODEL Y
model3|2021|TESLA|MODEL 3
camry|2024|TOYOTA|CAMRY
sierra|2023|GMC|SIERRA 1500
rav4|2024|TOYOTA|RAV4
tacoma|2024|TOYOTA|TACOMA
rogue|2024|NISSAN|ROGUE
corolla|2023|TOYOTA|COROLLA|COROLLA HATCHBACK
civic|2024|HONDA|CIVIC
accord|2023|HONDA|ACCORD
sentra|2024|NISSAN|SENTRA
explorer|2025|FORD|EXPLORER
nautilus|2025|LINCOLN|NAUTILUS
grandcherokee|2024|JEEP|GRAND CHEROKEE L
durango|2024|DODGE|DURANGO
pacifica|2024|CHRYSLER|PACIFICA
xt5|2023|CADILLAC|XT5
encoregx|2023|BUICK|ENCORE GX
tucson|2025|HYUNDAI|TUCSON
elantra|2025|HYUNDAI|ELANTRA
sportage|2024|KIA|SPORTAGE
gv70|2025|GENESIS|GV70
rx350|2023|LEXUS|RX350
mdx|2023|ACURA|MDX
qx60|2023|INFINITI|QX60
outlander|2024|MITSUBISHI|OUTLANDER
outback|2025|SUBARU|OUTBACK
forester|2024|SUBARU|FORESTER
jetta|2021|VOLKSWAGEN|JETTA
atlas|2021|VOLKSWAGEN|ATLAS
xc90|2021|VOLVO|XC90
tahoe|2024|CHEVROLET|TAHOE
cclass|2022|MERCEDES-BENZ|C 300|C 300 4MATIC
gle|2024|MERCEDES-BENZ|GLE 350|GLE 350 4MATIC|GLE 450 4MATIC|GLE 580 4MATIC
kicks|2024|NISSAN|KICKS
altima|2022|NISSAN|ALTIMA
pathfinder|2024|NISSAN|PATHFINDER
tx350|2025|LEXUS|TX
es350|2025|LEXUS|ES|ES350
rav4h|2024|TOYOTA|RAV4 HYBRID
odyssey|2022|HONDA|ODYSSEY
pilot|2024|HONDA|PILOT
bronco|2024|FORD|BRONCO
broncosport|2024|FORD|BRONCO SPORT
traverse|2023|CHEVROLET|TRAVERSE
nx350|2025|LEXUS|NX350
sienna|2025|TOYOTA|SIENNA HYBRID
tundra|2024|TOYOTA|TUNDRA
grandhighlander|2024|TOYOTA|GRAND HIGHLANDER
fourrunner|2024|TOYOTA|4RUNNER
corollacross|2022|TOYOTA|COROLLA CROSS
cx50|2025|MAZDA|CX-50
palisade|2025|HYUNDAI|PALISADE
k4|2025|KIA|K4
crosstrek|2023|SUBARU|CROSSTREK
hrv|2023|HONDA|HR-V
trax|2024|CHEVROLET|TRAX
equinox|2021|CHEVROLET|EQUINOX
wrangler|2024|JEEP|WRANGLER
maverick|2022|FORD|MAVERICK
x1|2023|BMW|X1
x5|2021|BMW|X5
bmw3|2021|BMW|3 SERIES|330I|330I XDRIVE|340I|340XI|M340I|M340XI
santafe|2024|HYUNDAI|SANTA FE
telluride|2024|KIA|TELLURIDE
glc|2024|MERCEDES-BENZ|GLC 300|GLC 300 4MATIC
x3|2021|BMW|X3
countryman|2024|MINI|COUNTRYMAN|COUNTRYMAN S ALL4
tiguan|2022|VOLKSWAGEN|TIGUAN
q5|2021|AUDI|Q5
cayenne|2020|PORSCHE|CAYENNE
xc60|2021|VOLVO|XC60
defender|2023|LAND ROVER|DEFENDER
r1s|2024|RIVIAN|R1S
ioniq5|2025|HYUNDAI|IONIQ 5
bz4x|2024|TOYOTA|BZ4X
mache|2024|FORD|MUSTANG MACH E|MUSTANG MACH-E
prologue|2024|HONDA|PROLOGUE
camryh|2026|TOYOTA|CAMRY HYBRID
prius|2024|TOYOTA|PRIUS
accordh|2025|HONDA|ACCORD HYBRID
crvh|2025|HONDA|CR-V HYBRID`.split('\n').map(l => l.split('|'));
const by = new Map(CARS.flatMap(([id, y, make, ...names]) => names.map(n => [make + '|' + n, [id, +y]])));
const T = {}, ONLY = [], topic = {}, only = {}, said = {};
for (const l of fs.readFileSync(path.join(__dirname, 'recall-topics.txt'), 'utf8').split('\n')) {
  if (!l.trim() || l[0] === '#') continue;
  const p = l.replace(/^= /, '').split('|').map(s => s.trim()), camps = p.pop().split(' ').filter(Boolean);
  if (l[0] === '=') { ONLY.push(p); camps.forEach(c => { only[c] = ONLY.length; }); } else { const [k, ids, zh, en] = p; T[k] = [zh, en, ids]; camps.forEach(c => { if (topic[c]) throw Error(c + ' has two topics'); topic[c] = k; }); }
}
const years = {}, flag = {};
(async () => {
  for await (const l of require('readline').createInterface({ input: fs.createReadStream(file, 'latin1') })) {
    const f = l.split('\t'), at = f[10] === 'V' && f[3] && by.get(f[2].toUpperCase() + '|' + f[3].toUpperCase()), y = +f[4], c = (f[1] || '').slice(0, 6); if (!at || f.length < 20 || !(y > 1990 && y < 2100)) continue;
    ((years[at[0]] ??= {})[c] ??= new Set()).add(y); said[c] = f[19]; if (f[27] === 'Yes') flag[c] = 2; else if (f[28] === 'Yes') flag[c] = Math.max(flag[c] || 0, 1);
  }
  const out = {}, used = new Set(), lost = new Set();
  const span = ys => { const a = [...ys].sort(), r = []; for (const y of a) { const z = r[r.length - 1]; if (z && z[1] === y - 1) z[1] = y; else r.push([y, y]); } return r.map(([p, q]) => p === q ? p : p + '–' + q).join(', '); };
  for (const [id, y0] of CARS) {
    const list = Object.entries(years[id] || {}).filter(([, ys]) => [...ys].some(y => Math.abs(y - y0) <= NEAR));
    // Newest first: the number begins with the year and then counts up.
    out[id] = list.map(([c, ys]) => { used.add(c); if (!topic[c]) lost.add(c); return c + ':' + span(ys); }).sort().reverse();
  }
  if (weekly) for (const c of lost) topic[c] = 'new';
  else if (lost.size) { console.error('No topic yet. Read these and add them to tools/recall-topics.txt:'); for (const c of lost) console.error(c, said[c]); process.exit(1); }
  const camps = [...used].sort().map(c => [c, topic[c], only[c] || 0, flag[c] || 0].join(':').replace(/(:0)+$/, ''));
  const js = fs.readFileSync(path.join(__dirname, '../app/recalls.js'), 'utf8'), a = '// <data>', b = '// </data>';
  // Recalls are never withdrawn in bulk. Far fewer than before means that the file is not whole.
  const had = require('../app/recalls.js'), count = Object.values(out).reduce((n, v) => n + v.length, 0), before = CARS.reduce((n, [id]) => n + had.all(id).length, 0);
  const gone = CARS.map(c => c[0]).filter(id => had.all(id).length && !out[id].length);
  if (count < before * .9 || gone.length) { console.error(`This file looks incomplete: ${count} lines, ${before} before${gone.length ? ', nothing any more for ' + gone.join(', ') : ''}. Nothing was changed.`); process.exit(1); }
  const near = Object.fromEntries(CARS.map(([id, y]) => [id, [y - NEAR, +y + NEAR]]));
  const data = `${a} made by tools/recalls.js, do not edit\n  const DATE = '${date}', NEAR = ${JSON.stringify(near).replace(/"/g, '')};\n  const T = {\n${Object.entries(T).filter(([k]) => camps.some(c => c.split(':')[1] === k)).map(([k, v]) => `    ${k}: ${JSON.stringify(v)},`).join('\n')}\n  };\n  const ONLY = ${JSON.stringify(ONLY)};\n  const CAMPAIGNS = '${camps.join(' ')}';\n  const CARS = {\n${Object.entries(out).map(([k, v]) => `    ${k}: '${v.join(';')}',`).join('\n')}\n  };\n  `;
  const next = js.slice(0, js.indexOf(a)) + data + js.slice(js.indexOf(b)), dateless = x => x.replace(/DATE = '[^']*'/, '');
  if (weekly && dateless(next) === dateless(js) && (new Date(date) - new Date(had.DATE)) / 864e5 < 28) return console.log(`No change since ${had.DATE}.`);
  fs.writeFileSync(path.join(__dirname, '../app/recalls.js'), next);
  if (weekly) {
    const all = CARS.flatMap(([id]) => out[id].map(x => [id, x])), was = new Set(CARS.flatMap(([id]) => had.all(id).map(r => id + r.no + r.years))), fresh = all.filter(([id, x]) => !was.has(id + x.split(':')[0] + x.split(':')[1]));
    console.log(`NHTSA recall file of ${date}, compared with ${had.DATE}.\n\n${fresh.length ? '**New or changed:**\n' + fresh.map(([id, x]) => `- ${id} ${x.replace(':', ', model years ')}`).join('\n') : 'The list is the same. Only the date is newer.'}\n`);
    if (lost.size) console.log(`**To read and give a topic in tools/recall-topics.txt.** Until then the page lists them as "new", under no problem:\n${[...lost].map(c => `- ${c}: ${String(said[c]).replace(/[<>@\`]/g, ' ').slice(0, 2500)}`).join('\n')}\n`);
  }
  console.log(`${camps.length} recalls, ${Object.values(out).reduce((n, v) => n + v.length, 0)} lines for ${CARS.length} models`);
  for (const c of Object.keys(topic)) if (!used.has(c)) console.log('not used any more:', c);
})();
