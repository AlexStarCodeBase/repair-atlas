// Opens every source link the site shows and says which ones are gone. Run: node tools/links.js (needs an open network connection).
// Dead = the page answers 404 or 410, the address no longer exists, or a deep link now lands on the site's front page. Those make the run fail.
// Many makers turn robots away (403, 429, time-outs). That says nothing about what a reader sees, so it is listed but does not fail the run.
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '..', 'app');

// Address -> where it is used.
function collect() {
  const out = new Map(), add = (url, where) => { url = url.split('#')[0]; out.set(url, [...(out.get(url) || []), where]); };
  // The other machines keep their addresses as a beginning plus a page number, so read the finished list, not the source text.
  for (const [file, more] of [['kb.js', 'pod-models.js'], ['cars-kb.js', 'cars-models.js'], ...['dish', 'ebike', 'printer', 'vacuum', 'wash', 'dryer', 'fridge', 'range'].map(k => [k + '-kb.js', k + '-models.js'])]) {
    const api = require(path.join(APP, file)); require(path.join(APP, more));
    for (const [key, [title, url]] of Object.entries(api.S)) add(url, `${file} ${key}: ${title}`);
  }
  // Links written straight into a page or a warning. An address that code continues with "+" is only a beginning, and w3.org names are not links.
  for (const file of fs.readdirSync(APP).filter(f => /\.(js|html)$/.test(f)))
    for (const m of fs.readFileSync(path.join(APP, file), 'utf8').matchAll(/(['"`])(https?:\/\/[^'"`\s<>$]+)\1(?!\s*\+)/g))
      if (!/^https?:\/\/www\.w3\.org\//.test(m[2]) && !/[-=]$/.test(m[2]) && ![...out.keys()].some(u => u !== m[2] && u.startsWith(m[2]) && /[/]$/.test(m[2]))) if (!out.has(m[2].split('#')[0])) add(m[2], file);
  return out;
}

// What an answer means: 'ok', 'dead' or 'unsure'.
function verdict(url, { status, final, code }) {
  if (code) return /ENOTFOUND/.test(code) ? 'dead' : 'unsure';
  if (status === 404 || status === 410) return 'dead';
  if (status >= 400) return 'unsure';
  const from = new URL(url), to = new URL(final || url);
  return from.pathname.length > 1 && to.pathname === '/' && !to.search ? 'dead' : 'ok';
}

async function open(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; link check)', accept: '*/*', range: 'bytes=0-1023' } });
    if (r.body) r.body.cancel().catch(() => {});
    return { status: r.status, final: r.url };
  } catch (e) { return { code: String(e.cause && e.cause.code || e.name) }; }
}

async function main() {
  const links = [...collect()], found = { ok: [], dead: [], unsure: [] };
  const work = async () => {
    for (let next; (next = links.shift());) {
      const [url, where] = next; let r = await open(url), v = verdict(url, r);
      // A site can be down for a moment. Only what fails twice counts.
      if (v !== 'ok') { await new Promise(done => setTimeout(done, 5000)); r = await open(url); v = verdict(url, r); }
      found[v].push({ url, where, why: r.code || (r.status < 400 ? 'now opens ' + r.final : r.status) });
    }
  };
  await Promise.all(Array.from({ length: 8 }, work));
  const list = (title, rows) => rows.length ? [`### ${title} (${rows.length})`, ...rows.sort((a, b) => a.url < b.url ? -1 : 1).map(x => `- ${x.why}: ${x.url}\n  - ${x.where.join('; ')}`), ''] : [];
  const text = [`${found.ok.length} links open, ${found.dead.length} dead, ${found.unsure.length} could not be checked.`, '', ...list('Dead', found.dead), ...list('Could not be checked: open these by hand', found.unsure)].join('\n');
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
  process.exitCode = found.dead.length ? 1 : 0;
}

if (require.main === module) main(); else module.exports = { collect, verdict };
