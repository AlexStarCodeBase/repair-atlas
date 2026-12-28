// The guided check for vacuum-models.js: the reason behind each step and iRobot's page for it. relations.js explains what a reason is.
// The reasons say what the maker asks for and how often. That a full bin or a dusty filter was the cause is only ever said after the same patch came out clean.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./vacuum-models.js') : root.VacuumAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.VAC) return;
  const D = '2026-12-27', link = (type, from, to, zh, en, at) => { const own = at.split(' '); return { type, from, to, zh, en, at: Object.fromEntries(own.map(k => [k, 'web'])), checked: D, tech: null, general: own[own.length - 1] }; };
  Object.assign(R.LINKS, {
    'rv.tabs': link('part_of', 'guard', 'brushes', '普通 600 系列的主刷盖板靠两个黄色卡扣固定。', 'On the ordinary 600 series two yellow tabs hold the brush guard.', 'rvcare'),
    'rv.kinds': link('signals', 'brushes', 'guard', '普通 600 系列有毛刷。Plus 615 和 Plus 675 只有一根滚刷。', 'The ordinary 600 series has a bristle brush. The Plus 615 and Plus 675 have a single roller.', 'rvkinds'),
    'rv.spot': link('operates', 'buttons', 'brushes', 'SPOT 只扫眼前这一小圈，适合每次在同一处比较。', 'SPOT cleans only the small circle in front of you, so you can compare the same place each time.', 'rvspot'),
    'rv.err': link('signals', 'buttons', 'brushes', 'Error 2 说的是主刷转不动，要打开盖板清理。', 'Error 2 means that the main brushes cannot turn and have to be cleaned.', 'rverr'),
    'rv.bin': link('operates', 'dustbin', 'brushes', '厂家要求每次用完都倒尘盒。', 'The maker wants the bin emptied after every use.', 'rvoften'),
    'rv.dry': link('operates', 'dustbin', 'filter', '尘盒和滤网都不能水洗，也不能沾水。', 'Neither the bin nor the filter may be washed or get wet.', 'rvbin'),
    'rv.filter': link('operates', 'filter', 'dustbin', '厂家要求每周清一次滤网，有宠物两次，每 2 个月换新。', 'The maker wants the filter cleaned once a week, twice with pets, and replaced every 2 months.', 'rvoften'),
    'rv.hair': link('causes', 'brushes', 'bearings', '毛发缠得太多，会永久损坏机器。少了轴套也不能开机。', 'Too much hair can damage the robot for good. It must not run without the bearings either.', 'rvcare'),
    'rv.caps': link('part_of', 'bearings', 'brushes', '轴套里面和金属轴上也要清。', 'The inside of the bearings and the metal shafts need cleaning too.', 'rvbrush')
  });
  const GOOD = { rvdebris: ['这里扫干净了', 'This patch is clean now'] }, BAD = { rvdebris: ['没变化', 'No change'] }, SEEN = { rvdebris: ['brushes', '碎屑从这里扫进去', 'Debris is swept in here'] };
  const FOUND = { 'rv.bin': ['尘盒该倒了', 'a bin that needed emptying'], 'rv.filter': ['滤网上积了灰', 'dust in the filter'], 'rv.hair': ['主刷或轴套上缠了东西', 'something wound around the brushes or bearings'] };
  // Between "clean" and "no change" there is "less". It is kept in the record, and the check goes on.
  // When the brushes did not turn, they are cleaned first, and the bin and the filter still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [, { nodes: n }] of Object.values(all)) {
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, ['less', '少了，但还有', 'Less, but some is left', x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      n.jam = { ...n.brush, to: [n.brush.to[0], ['turns', '能转了，但还有碎屑', 'They turn now, but debris is left', 'bin2', null], ['no', '还是不转，或又报 Error 2', 'They still do not turn, or Error 2 is back', 'hand', ['主刷清理后还是不转', 'main brushes that still do not turn after cleaning']]] };
      n.bin2 = then(n.bin, 'filter2'); n.filter2 = then(n.filter, 'hand'); n.spot.to.find(o => o[0] === 'error')[3] = 'jam';
    }
    return all;
  };
  F.add(FLOW(A.VAC.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.VAC.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
