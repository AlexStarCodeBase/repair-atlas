// node tests/models.test.js — every model: data is complete, answers match the machine, and search stays reliable.
const A = require('../app/models.js'), { cases } = require('./search.test.js');
let bad = 0, n = 0; const no = (...x) => { bad++; console.log('FAIL', ...x); };
const Q = [ // [model, question, part, expected entry id, text the first answer must contain]
  ['bes870', 'CLEAN 灯一直亮着', 'panel', 'buttons', '除垢'], ['bes870', 'How do I descale it?', 'boiler', 'descale', 'BES870'], ['bes870', '磨豆机不出粉了', 'grinder', 'nogrounds', '豆仓'], ['bes870', 'The grinder is really loud', 'grinder', 'grindnoise', 'Grinder'],
  ['bes450', '双杯键一直闪', 'panel', 'buttons', '除垢'], ['bes500', '牛奶太烫', 'wand', 'milk', '奶'], ['bes878', 'The screen says FLUSH, which cleaning cycle is that?', 'group', 'clean', 'FLUSH'], ['bes880', '怎么除垢', 'boiler', 'descale', '设置'], ['bes920', 'pressure is low', 'gauge', 'lowp', '9 bar'],
  ['ec685', '怎么除垢', 'boiler', 'descale', 'Dedica'], ['ec9155', '红灯一直闪', 'panel', 'buttons', '10 分钟'], ['ec260', '多久除垢', 'boiler', 'descale', '200'],
  ['e24', '打完奶之后不出水了', 'group', 'refill', '锅炉'], ['e24', 'coffee squirts everywhere', 'porta', 'channel', 'basket'], ['silvia', '不加热', 'boiler', 'noheat', '技术人员'], ['anna', '压力不够', 'gauge', 'lowp', '8'],
  ['marax', '怎么除垢', 'boiler', 'descale', '每年除垢一次，由技术人员做'], ['bianca', 'how do I descale', 'boiler', 'descale', 'every year, by a technician'], ['go', '屏幕显示字母，灯闪', 'panel', 'buttons', 'CLn'], ['go', '冲煮头太烫', 'group', 'coolflush', '蒸汽开关'],
  ['appartamento', '放了一会儿第一杯太烫', 'group', 'coolflush', '热交换'], ['appartamento', 'the light is flashing', 'panel', 'buttons', 'tank'], ['mini', '蓝灯闪', 'panel', 'buttons', '水箱'], ['kes6403', '灯都在闪', 'panel', 'buttons', '7.5'], ['kes6551', "grinder won't run", 'grinder', 'nogrounds', 'hopper']];
for (const [m, q, p, id, txt] of Q) { n++; const h = A.search(q, p, A.kbFor(m)).hits[0]; if (!h || h.e.id !== id) no(m, q, 'got', h && h.e.id); else if (!JSON.stringify([h.e.zh, h.e.en]).includes(txt)) no(m, q, 'missing', txt); }
// Taking the shower screen out: only where that maker's manual shows owners how, and never as a plain instruction elsewhere.
const OUT = ['bes870', 'bes880'], step = (m, id) => { const e = A.kbFor(m).find(e => e.id === id); return e.zh[2].concat(e.en[2]).join('\n'); };
for (const m of ['', ...A.MODELS.map(m => m.id)]) {
  const all = step(m, 'noflow') + step(m, 'screen'); n++;
  if (/拆下分水网，用|泡 ?15|[Ss]oak it in/.test(all)) no(m, 'tells owners to soak the screen');
  if (OUT.includes(m) !== /取下分水网|take the screen out\. Note/.test(all)) no(m, 'screen removal does not match the manual');
  const M = A.modelOf(m); if (M && !M.valve && /电磁阀|solenoid/.test(all + step(m, 'groupdrip'))) no(m, 'names a solenoid valve the sources do not list');
}
n++; if (!/清洁除垢程序/.test(step('bes450', 'noflow')) || !/clean and descale cycle/.test(step('bes450', 'noflow'))) no('bes450', 'noflow misses the clean and descale cycle');
for (const m of A.MODELS) {
  const kb = A.kbFor(m.id), parts = A.partsOf(m); m.specs.forEach(k => A.S[k] || no(m.id, 'spec source', k));
  for (const e of kb) {
    const all = JSON.stringify([e.zh, e.en]); n++;
    if (e.zh[2].length !== e.en[2].length || !e.zh[2].length) no(m.id, e.id, 'step count');
    if (!e.src.length || e.src.some(k => !A.S[k])) no(m.id, e.id, 'source'); if (e.parts.some(p => !parts.includes(p))) no(m.id, e.id, 'part not on machine');
    if (/undefined|null|false/.test(all)) no(m.id, e.id, 'bad text'); if (!m.gauge && e.id !== 'gauge' && /压力表|gauge/.test(all)) no(m.id, e.id, 'mentions a gauge');
    if (!m.home && e.id !== 'descale' && /就除垢|就按手册除垢|先除垢|运行除垢|descale once|run a full descale|descale as/.test(all)) no(m.id, e.id, 'tells owner to descale');
    if (!m.grinder && /豆仓|hopper/.test(all)) no(m.id, e.id, 'mentions a hopper');
  }
  // The general question set must hold for every model: no guessing, danger always stops.
  for (const [q, p, w] of cases) { n++; const r = A.search(q, parts.includes(p) ? p : null, kb), got = r.danger ? 'DANGER' : r.hits[0]?.e.id ?? null; if (w === null || w === 'DANGER' ? got !== w : got === null) no(m.id, q, 'want', w, 'got', got); }
}
// Every part belongs to exactly one system, on every machine and on the generic one.
for (const m of [null, ...A.MODELS]) { n++; const got = A.systemsOf(m).flatMap(s => s.parts), want = A.partsOf(m); if (got.length !== want.length || want.some(p => !got.includes(p)) || A.systemsOf(m).some(s => !s.zh || !s.en || !s.parts.length)) no(m && m.id, 'systems', got); }
console.log(A.MODELS.length + ' models, ' + n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
