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
    'lw.foam': link('causes', 'foamblock', 'wdrum', '运输时垫在底下的泡沫托也可能还卡着。', 'The foam block that held the drum in transport may still be stuck underneath.', 'lwshake'),
    // Water that stays in, and wet laundry. The keys name every maker's page that says it; the last one is shown as general where a maker's own pages do not.
    'wd.two': link('signals', 'draintube', 'wdrum', '水排不掉，筒里就有积水，也转不快。', 'When the water cannot leave, it stands in the drum and the washer cannot spin properly.', 'lgdrain samspin gefman getdrain wpboth'),
    'wd.code': link('signals', 'wkeys', 'draintube', '这个代码说的是水没有排掉。', 'This code means that the water did not drain.', 'lgdrain lgtopoe samcodes getdrain wpf9'),
    'wd.speed': link('operates', 'wkeys', 'wdrum', '脱水转速低，甩掉的水就少。', 'A lower spin speed takes out less water.', 'lgtopwet getman wpspin wpboth'),
    'wd.even': link('causes', 'laundry', 'wdrum', '衣服缠在一边、塞得太满或太少，就转不快，甩不干。', 'Laundry on one side, or too much or too little of it, keeps the drum from spinning fast enough.', 'lwue lgtopwet samspin gefman getspin wpspin wpboth'),
    'wd.suds': link('causes', 'drawer', 'wdrum', '洗衣液放多了，泡沫会让排水和脱水变慢。', 'Too much detergent makes foam that slows the draining and the spin.', 'samcodes wpdrain mtman amman wpboth'),
    'wd.kink': link('causes', 'draintube', 'wdrum', '排水管折弯、压扁或堵了，水就排不出去。', 'Water cannot get out through a drain hose that is kinked, flattened or clogged.', 'lgdrain lgtopoe samdrain gefdrain getdrain wpdrain wpboth'),
    'wd.deep': link('causes', 'draintube', 'wdrum', '管子插得太深或封死，水会倒流回筒里。', 'If the hose goes in too deep or is sealed in, water flows back into the drum.', 'lgremain samspin gefman getodor wpspin wpf9'),
    'wd.filter': link('causes', 'pumpfilter', 'wdrum', '硬币、发夹和线头堵住滤网，水就排得慢或排不掉。', 'Coins, hairpins and lint in the filter slow the draining or stop it.', 'lgdrain samspin gefilter wpf9 wpboth'),
    'wd.pipe': link('causes', 'draintube', 'wdrum', '家里的排水口堵了，洗衣机的水也排不出去。', 'With a clogged household drain the washer cannot drain either.', 'lgdrain gefdrain getdrain'),
    'wd.calib': link('operates', 'wkeys', 'wdrum', '校准以后，三星洗衣机有时就能重新脱水。', 'After a calibration a Samsung washer can sometimes spin again.', 'samspin'),
    // Smells.
    'ws.kind': link('signals', 'draintube', 'wdrum', '下水道味是脏水从排水管倒流回来，霉味是潮气和残留的洗衣液。', 'A sewer smell comes from drain water flowing back. A musty one comes from damp and leftover detergent.', 'samodor gefodor getodor lgodor samodor'),
    'ws.seal': link('causes', 'gasket', 'wdrum', '头发、线头和水积在橡胶圈的褶里，就会发霉发臭。', 'Hair, lint and water in the folds of the gasket turn moldy and smell.', 'lgodor samodor gefodor wpseal'),
    'ws.drawer': link('causes', 'drawer', 'wdrum', '没化开的洗衣液结在盒子里，也会有味道。', 'Detergent that did not dissolve cakes in the dispenser and smells too.', 'lgodor samodor gefodor wpfodor'),
    'ws.tub': link('causes', 'wdrum', 'wdrum', '洗衣液和污垢残留在筒里，时间长了就有味道。', 'Detergent and soil that stay in the drum begin to smell over time.', 'lgodor samodor gefodor getbasket wpodor'),
    'ws.mix': link('operates', 'wdrum', 'wdrum', '漂白水不要和醋混，也不要再加别的清洁剂。', 'Do not mix bleach with vinegar or add another cleaner to it.', 'lgtub wpodor lgtub'),
    'ws.filter': link('causes', 'pumpfilter', 'wdrum', '滤网里积的线头和脏水也会发臭。', 'Lint and dirty water in the filter smell too.', 'lgodor samodor gefodor'),
    'ws.siphon': link('causes', 'draintube', 'wdrum', '排水管插得太深，脏水会倒流回来，带来臭味。', 'If the drain hose goes in too deep, dirty water flows back and brings the smell.', 'samodor gefodor getodor')
  });
  const GOOD = { washake: ['不晃了', 'It is calm now'], wadrain: ['水排掉了，也甩干了', 'It drains and spins now'], wasmell: ['没味道了', 'The smell is gone'] }, NOCHANGE = ['没变化', 'No change'], BAD = { washake: NOCHANGE, wadrain: NOCHANGE, wasmell: NOCHANGE }, SEEN = { washake: ['wdrum', '脱水时它转得最快', 'It turns fastest in the spin'], wadrain: ['wdrum', '水留在这里', 'The water stays in here'], wasmell: ['wdrum', '先闻这里', 'Smell in here first'] };
  const LESS = { washake: ['less', '好一些，但还晃', 'Better, but it still shakes'], wadrain: ['less', '好一些，但还没好', 'Better, but not right yet'], wasmell: ['less', '淡了，但还有', 'Weaker, but still there'] };
  const FOUND = { 'lw.load': ['衣服缠在了一边', 'laundry that sat on one side'], 'lw.level': ['机器没放平', 'a washer that was not level'], 'lw.bolts': ['运输螺栓没拆', 'shipping bolts that were still in'],
    'wd.speed': ['脱水转速选低了', 'a spin speed that was set too low'], 'wd.even': ['衣服没有铺匀，或放得太多、太少', 'a load that was uneven, too big or too small'], 'wd.suds': ['泡沫太多', 'too much foam'], 'wd.kink': ['排水管折弯或压住了', 'a kinked or pinched drain hose'], 'wd.filter': ['排水泵滤网堵了', 'a clogged pump filter'], 'wd.calib': ['机器需要校准', 'a washer that needed calibration'],
    'ws.seal': ['橡胶圈里积了脏东西', 'dirt in the folds of the gasket'], 'ws.drawer': ['洗衣液盒里结了块', 'residue in the dispenser'], 'ws.tub': ['筒里有残留', 'residue in the drum'], 'ws.filter': ['排水泵滤网脏了', 'a dirty pump filter'], 'ws.siphon': ['排水管插得太深', 'a drain hose that went in too deep'] };
  // Between "calm" and "no change" there is "less". It is kept in the record, and the check goes on.
  // Shaking: a washer that was just installed or moved starts with the bolts, and the feet and the laundry still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [key, [, { nodes: n }]] of Object.entries(all)) {
      const id = key.split('/')[1];
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, [...LESS[id], x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      // A sewer smell starts at the hose, and the drum still gets its turn afterwards.
      if (id === 'wasmell') { n.siphon2 = then(n.siphon, 'tub2'); n.tub2 = then(n.tub, 'hand'); }
      if (id !== 'washake') continue;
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
