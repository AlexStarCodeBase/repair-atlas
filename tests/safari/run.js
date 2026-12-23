// Walks the main paths in the real Safari on a Mac. Needs Node.js 18+ and nothing else: no driver, no setting to change.
// node tests/safari/run.js               the published site
// APP=app node tests/safari/run.js       the files in this folder
// NOOPEN=1 only prints the address, to open in any browser by hand.
// It serves the site through this computer with a test page around it, opens that page in Safari and prints what the page reports. Keep the window in front until it ends.
const http = require('http'), fs = require('fs'), path = require('path'), { execFile } = require('child_process');
const APP = process.env.APP, LIVE = 'https://alexstarcodebase.github.io/repair-atlas/', type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg' };
// The drawing is kept readable so that the page can tell whether something was drawn. Copied text is noted, because a browser only allows copying after a real click.
const HOOK = `<script>(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,o){return g.call(this,k,/webgl/.test(k)?{...o,preserveDrawingBuffer:true}:o)};window.errs=[];addEventListener('error',e=>errs.push(e.message||'did not load: '+(e.target.src||e.target.href)),true);addEventListener('unhandledrejection',e=>errs.push(String(e.reason)));window.copied=[];try{navigator.clipboard.writeText=t=>(copied.push(t),Promise.resolve())}catch(x){}})()</script>`;
const site = async f => APP ? fs.promises.readFile(path.join(APP, f)) : fetch(LIVE + f).then(async r => { if (!r.ok) throw r.status; return Buffer.from(await r.arrayBuffer()); });
const kept = {};
const server = http.createServer(async (q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  if (q.method === 'POST') { let b = ''; for await (const c of q) b += c; r.end(); const m = JSON.parse(b); if (m.line) return console.log(m.line); console.log(`\n${m.checks} checks, ${m.failed} failed. ${m.version}\n${m.agent}\n${m.size}`); if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(m, null, 1)); server.close(); server.closeAllConnections(); process.exitCode = m.failed ? 1 : 0; clearTimeout(late); return; }
  try {
    if (p === '/') { r.writeHead(200, { 'content-type': type['.html'] }); return r.end(fs.readFileSync(path.join(__dirname, 'page.html'))); }
    if (!p.startsWith('/site/') || p.includes('..')) throw 404;
    const f = p.slice(6) || 'index.html'; let d = kept[f] = kept[f] || await site(f); if (f === 'index.html') d = String(d).replace('<head>', '<head>' + HOOK);
    r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); r.end(d);
  } catch (x) { r.writeHead(404); r.end(); }
});
const late = setTimeout(() => { console.log('No result after 10 minutes. Was the window covered or closed?'); process.exit(1); }, 6e5);
server.listen(process.env.PORT || 0, '127.0.0.1', () => { const u = `http://127.0.0.1:${server.address().port}/`; console.log(u); if (!process.env.NOOPEN) execFile('open', ['-a', 'Safari', u], e => e && console.log('Could not open Safari: ' + e.message)); });
