// The guided check for vacuum-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// The reasons say what the maker asks for and how often. That a full bin or a dusty filter was the cause is only ever said after the same patch came out clean.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./vacuum-models.js') : root.VacuumAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.VAC) return;
  const D = '2026-12-27', NEW = '2026-12-28', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; }, fresh = (...a) => Object.assign(link(...a), { checked: NEW });
  Object.assign(R.LINKS, {
    'rv.tabs': link('part_of', 'guard', 'brushes', '普通 600 系列的主刷盖板靠两个黄色卡扣固定。', 'On the ordinary 600 series two yellow tabs hold the brush guard.', 'rvcare'),
    'rv.kinds': link('signals', 'brushes', 'guard', '普通 600 系列有毛刷。Plus 615 和 Plus 675 只有一根滚刷。', 'The ordinary 600 series has a bristle brush. The Plus 615 and Plus 675 have a single roller.', 'rvkinds'),
    'rv.spot': link('operates', 'buttons', 'brushes', 'SPOT 只扫眼前这一小圈，适合每次在同一处比较。', 'SPOT cleans only the small circle in front of you, so you can compare the same place each time.', 'rvspot'),
    'rv.err': link('signals', 'buttons', 'brushes', 'Error 2 说的是主刷转不动，要打开盖板清理。', 'Error 2 means that the main brushes cannot turn and have to be cleaned.', 'rverr'),
    'rv.bin': link('operates', 'dustbin', 'brushes', '厂家要求每次用完都倒尘盒。', 'The maker wants the bin emptied after every use.', 'rvoften'),
    'rv.dry': link('operates', 'dustbin', 'filter', '尘盒和滤网都不能水洗，也不能沾水。', 'Neither the bin nor the filter may be washed or get wet.', 'rvbin'),
    'rv.filter': link('operates', 'filter', 'dustbin', '厂家要求每周清一次滤网，有宠物两次，每 2 个月换新。', 'The maker wants the filter cleaned once a week, twice with pets, and replaced every 2 months.', 'rvoften'),
    'rv.hair': link('causes', 'brushes', 'bearings', '毛发缠得太多，会永久损坏机器。少了轴套也不能开机。', 'Too much hair can damage the robot for good. It must not run without the bearings either.', 'rvcare'),
    'rv.caps': link('part_of', 'bearings', 'brushes', '轴套里面和金属轴上也要清。', 'The inside of the bearings and the metal shafts need cleaning too.', 'rvbrush'),
    // The other robots. Pages are given where the manual has them.
    'rv.try': fresh('signals', 'body', 'dustbin', '厂家说，吸不干净，就看尘盒、滤网和主刷。', 'The makers say to look at the bin, the filter and the brush when it picks up poorly.', 'rkq5:12 rks7:41 rks8:13 eu11:24 eu30:29 eu15:30 shiq shai rvpoor'),
    'rv.jam': fresh('signals', 'buttons', 'brushes', '主刷卡住时，它会亮红灯、说出来，或报编号。', 'When the main brush is stuck, it shows a red light, says so or gives a number.', 'rkq5:10 rks7:38 rks8:10 eu11:25 eu30:30 eu15:32 shiq shai rverr2'),
    'rv.full': fresh('operates', 'dustbin', 'brushes', '厂家要求常倒尘盒。', 'The makers want the bin emptied often.', 'rkq5:9 rks7:31 rks8:11 eu11:21 eu30:23 eu15:25 shiq shai rvjoften rvioften'),
    'rv.tap': fresh('operates', 'filter', 'dustbin', '这种滤网不能沾水，磕掉灰就行。', 'This filter must not get wet. Tapping the dust out is enough.', 'shiq rvibin'),
    'rv.rinse': fresh('operates', 'filter', 'dustbin', '这种滤网可以用清水冲，要完全晾干才能装回去。', 'This filter may be rinsed with water and has to be fully dry before it goes back.', 'rks7:33 rks8:11 eu15:25 shai rkq5:9'),
    'rv.hepa': fresh('causes', 'filter', 'dustbin', '高效滤网沾了水会坏，吸力也会变小。', 'Water can damage the high-performance filter and weaken the suction.', 'eu30:24 eu11:21'),
    'rv.wind': fresh('causes', 'brushes', 'dustbin', '毛发缠在主刷两头，它就转不好。', 'With hair wound around its ends the main brush does not turn well.', 'rkq5:9 rks7:28 rks8:10 eu11:21 eu30:25 eu15:26 shiq shai rvibrush')
  });
  const GOOD = { rvdebris: ['这里扫干净了', 'This patch is clean now'] }, BAD = { rvdebris: ['没变化', 'No change'] }, SEEN = { rvdebris: ['brushes', '碎屑从这里扫进去', 'Debris is swept in here'] };
  const FOUND = { 'rv.bin': ['尘盒该倒了', 'a bin that needed emptying'], 'rv.filter': ['滤网上积了灰', 'dust in the filter'], 'rv.hair': ['主刷或轴套上缠了东西', 'something wound around the brushes or bearings'],
    'rv.full': ['尘盒该倒了', 'a bin that needed emptying'], 'rv.tap': ['滤网上积了灰', 'dust in the filter'], 'rv.rinse': ['滤网上积了灰', 'dust in the filter'], 'rv.hepa': ['滤网上积了灰', 'dust in the filter'], 'rv.wind': ['主刷上缠了东西', 'something wound around the main brush'] };
  // Between "clean" and "no change" there is "less". It is kept in the record, and the check goes on.
  // When the brushes did not turn, they are cleaned first, and the bin and the filter still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [, { nodes: n }] of Object.values(all)) {
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, ['less', '少了，但还有', 'Less, but some is left', x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      n.jam = { ...n.brush, to: [n.brush.to[0], ['turns', '能转了，但还有碎屑', 'They turn now, but debris is left', 'bin2', null], ['no', '还是不转，或又报错', 'They still do not turn, or the error is back', 'hand', ['主刷清理后还是不转', 'main brushes that still do not turn after cleaning']]] };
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
