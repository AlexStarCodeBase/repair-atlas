// The guided check for wash-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That the laundry, the feet or the bolts were the cause is only ever said after the next spin was calm.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./wash-models.js') : root.WashAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.WASH) return;
  const D = '2026-12-27', link = (type, from, to, zh, en, at) => { const own = at.split(' '); return { type, from, to, zh, en, at: Object.fromEntries(own.map(k => [k, 'web'])), checked: D, tech: null, general: own[own.length - 1] }; };
  Object.assign(R.LINKS, {
    'lw.kind': link('part_of', 'wdoor', 'wbody', '这里的步骤来自 LG 给滚筒洗衣机写的页面。', 'The steps here come from pages that LG wrote for its front load washers.', 'lwue'),
    'lw.some': link('signals', 'wdrum', 'wbody', '滚筒转得快，脱水时机器会有一点抖。', 'The drum turns fast, so some vibration in the spin is normal.', 'lwue'),
    'lw.new': link('signals', 'shipbolts', 'wdrum', '安装时没拆运输螺栓，滚筒就会很响、抖得厉害。', 'If the shipping bolts were not removed at installation, the drum is loud and shakes hard.', 'lwtest'),
    'lw.load': link('causes', 'laundry', 'wdrum', '衣服缠在一边，重量就偏了。', 'Laundry that is tangled on one side puts the weight there.', 'lwtest'),
    'lw.fill': link('operates', 'laundry', 'wdrum', '装到大约三分之二时转得最好。太多、太少都会偏。', 'It works best about two thirds full. Too much and too little both unbalance it.', 'lwue'),
    'lw.level': link('causes', 'wfeet', 'wbody', '机器没放平，脱水时就会晃。', 'A washer that is not level shakes in the spin.', 'lwshake'),
    'lw.nuts': link('operates', 'wfeet', 'wbody', '调平以后，四只脚的锁紧螺母都要拧紧。', 'Once it is level, the lock nuts of all four feet have to be tight.', 'lwshake'),
    'lw.push': link('signals', 'wdrum', 'shipbolts', '滚筒能前后动，说明螺栓已经拆了。推不动，说明还在。', 'If the drum moves forward and back, the bolts are out. If it does not, they are still in.', 'lwshake'),
    'lw.bolts': link('causes', 'shipbolts', 'wdrum', '运输螺栓没拆就用，会剧烈抖动，还可能永久损坏机器。', 'Running it with the shipping bolts in causes hard shaking and can damage it for good.', 'lwshake'),
    'lw.foam': link('causes', 'foamblock', 'wdrum', '运输时垫在底下的泡沫托也可能还卡着。', 'The foam block that held the drum in transport may still be stuck underneath.', 'lwshake')
  });
  const GOOD = { washake: ['不晃了', 'It is calm now'] }, BAD = { washake: ['没变化', 'No change'] }, SEEN = { washake: ['wdrum', '脱水时它转得最快', 'It turns fastest in the spin'] };
  const FOUND = { 'lw.load': ['衣服缠在了一边', 'laundry that sat on one side'], 'lw.level': ['机器没放平', 'a washer that was not level'], 'lw.bolts': ['运输螺栓没拆', 'shipping bolts that were still in'] };
  // Between "calm" and "no change" there is "less". It is kept in the record, and the check goes on.
  // A washer that was just installed or moved starts with the bolts, and the feet and the laundry still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [, { nodes: n }] of Object.values(all)) {
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, ['less', '好一些，但还晃', 'Better, but it still shakes', x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      n.drum2 = { ...n.drum, to: n.drum.to.map(o => o[0] === 'stuck' ? [o[0], o[1], o[2], 'bolts2', o[4]] : [o[0], o[1], o[2], 'level2']) };
      n.bolts2 = then(n.bolts, 'level2'); n.level2 = then(n.level, 'load2'); n.load2 = then(n.load, 'hand'); n.when.to.find(o => o[0] === 'new')[3] = 'drum2';
    }
    return all;
  };
  F.add(FLOW(A.WASH.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.WASH.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
