// The guided checks for fridge-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That a blocked vent, a loose door or an old filter was the cause is only ever said after the next look found it cold, or found ice.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./fridge-models.js') : root.FridgeAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.COLD) return;
  const link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: '2026-12-28', tech: null, general: own[own.length - 1][0] }; };
  // The last source of a link also stands behind it, marked as general, for a refrigerator whose own pages do not say it.
  Object.assign(R.LINKS, {
    'rf.demo': link('operates', 'fgkeys', 'fgfresh', '在展示模式里，灯和屏幕都亮，但不制冷。', 'In the shop mode the light and the display work, but nothing cools.', 'rfs263:17 rfs25h:20 rfs25j:41 rfl31:48 rfsdb:49 rfbcl:28 rflss:44 rfs55:42 rfs5t:41 rfl27:43 rff23:45 rfl25:37 rfk30:10 rfk70 rfw588 rfm25:10 rfw555 rfgtop:5 rfg25:7 rfs27:33 rflman26:29 rfg28:8 rfs28h:20 rfw535 rflman:53 rflnew rfsman:44 rfscool rfgcodes rfmcool rfkdemo rffcodes rfbman:25 rfnman:16 rfnelite:38 rfaoff rfecodes rfhman:14 rfwcool'),
    'rf.power': link('causes', 'fgpower', 'fgfresh', '插头松了，或断路器跳了，冰箱就停了。', 'With a loose plug or a tripped breaker the refrigerator stops.', 'rfg27:43 rff26:28 rfscool rfmcool rfkcool rfwcool rfbcool rfnelite:38 rfacool rffcool'),
    'rf.set': link('operates', 'fgkeys', 'fgfresh', '调过温度以后，要等一天才看得出来。', 'After a change of the setting it takes a day to show.', 'rfs263:14 rfs25h:18 rfs25j:36 rfl31:48 rfsdb:45 rfbcl:14 rflss:23 rfs55:40 rfs5t:36 rff14:13 rff52:17 rfl27:25 rff23:20 rfl25:25 rfk30:10 rfk70 rfw588 rfm25:10 rfw555:15 rfgtop:5 rfg25:7 rfs27:31 rflman26:27 rfg28:7 rfs28h:19 rfg27:7 rfw325:3 rfw535 rff26:15 rflman:55 rflman30:48 rfscool rfgcool rfmcool rfkcool rffcool rfbman:13 rfnman:36 rfacool rfecold rfwcool'),
    'rf.food': link('signals', 'fgfresh', 'fgseal', '高过 40°F 有 2 小时的肉、奶和剩菜，要扔掉。', 'Meat, milk and leftovers above 40°F for 2 hours have to be thrown out.', 'rffood'),
    'rf.vents': link('causes', 'fgvents', 'fgfresh', '食物挡住出风口，冷气就过不去。', 'When food blocks the vents, the cold air cannot pass.', 'rff23:21 rfl25:38 rfk30:10 rfw588:23 rfm25:15 rfw555:15 rfg27:45 rfw325:3 rfw535 rflman:55 rfscool rfmcool rfkcool rffcool rfbman:16 rfnman:35 rfacool rfecold rfeman:20 rfhman:22 rfwcool'),
    'rf.seal': link('causes', 'fgseal', 'fgfresh', '门没关紧，热的湿气就一直进去。', 'A door that does not close tightly keeps letting warm, moist air in.', 'rflfrost rfscool rfgfrost rfmfrost rfkfrost rffcool rfbman:20 rfnman:35 rfafrost rfefrost rfhman:22 rfwfrost'),
    'rf.round': link('causes', 'fgcoils', 'fgfresh', '四周太挤、太热，或积了灰，热散不出去，里面就不冷。', 'When it is too tight, too hot or too dusty around it, the heat cannot leave and the inside stays warm.', 'rfs263:14 rfs25h:9 rfs25j:19 rfl31:12 rfsdb:84 rfbcl:7 rflss:13 rfs55:66 rfs5t:17 rff14:6 rfgtop:10 rfs27:45 rflman26:12 rfg28:26 rfs28h:36 rff26:7 rflman30:12 rflman:54 rfscool rfgcool rfmcool rfkcool rffman:7 rfbcool rfnman:10 rfacool rfeman:7 rfhman:7 rfwcool'),
    'rf.iceon': link('operates', 'icemaker', 'fgfreezer', '制冰机可以单独关掉，关着就不做冰。', 'The ice maker can be off by itself, and then it makes no ice.', 'rfs263:16 rfs25h:20 rfs25j:37 rfl31:31 rfsdb:46 rfbcl:21 rflss:25 rfs55:41 rfs5t:38 rff14:13 rff52:19 rfl27:33 rff23:20 rfl25:26 rfk30:12 rfk70 rfw588:17 rfm25:11 rfw555:15 rfgtop:8 rfg25:14 rfs27:32 rflman26:34 rfg28:21 rfs28h:20 rfg27:43 rfw325:4 rff26:17 rflice rfsman:42 rfsice rfgnoise rfmice rfkice rffpro:30 rfbman:19 rfnman:17 rfnelite:33 rfaice rfeman:36 rfhman:17 rfwice'),
    'rf.icecold': link('causes', 'fgfreezer', 'icemaker', '冷冻室不够冷，制冰机就做得慢，或不做。', 'When the freezer is too warm, the ice maker gets slow or stops.', 'rfs263:28 rfs25h:29 rfs25j:55 rfl31:34 rfsdb:86 rflss:48 rfs55:68 rfs5t:55 rfs27:47 rfs28h:36 rfg27:43 rff26:27 rflice rfsice rfgice rfmice rfkice rffmore rfbman:26 rfnman rfaice rfemore rfwice'),
    'rf.jam': link('causes', 'icemaker', 'fgfreezer', '冰粘成一团，或冰盒没推到底，它就停下来。', 'Ice that sticks together, or a bin that is not all the way in, makes it stop.', 'rfg25:16 rfg28:11 rfg27:43 rflwater rfgice rffice rfbman:21 rfnman rfeice rfhman:18 rfsice'),
    'rf.flow': link('signals', 'fgspout', 'fgfilter', '出水口水小，制冰机的水也不够。', 'A weak flow at the dispenser means too little water for the ice maker as well.', 'rfg28:42 rflwater rfgslow rfmwater rfkwater rffmore rfwwater rfbman:26 rfnman:38 rfawater rfewater rfhman:23 rfsice'),
    'rf.filter': link('causes', 'fgfilter', 'icemaker', '滤水芯堵了或没装紧，水就少。', 'A clogged or loose water filter lets too little water through.', 'rfs263:12 rfs25h:27 rfs25j:48 rfl31:42 rfsdb:81 rfbcl:30 rflss:50 rfs55:68 rfs5t:51 rfg25:34 rfs27:43 rflman26:47 rfg28:42 rfs28h:19 rfg27:43 rff26:27 rflwater rfsice rfgice rfmice rfkice rffice rfbman:26 rfnman rfaice rfeice rfhman:23 rfwice'),
    'rf.line': link('causes', 'fgline', 'icemaker', '进水管压扁了，或阀门没全开，水就少。', 'A crushed water line or a valve that is not fully open lets too little water through.', 'rflwater rfmice rfkice rffmore rfbman:26 rfnman rfaice rfemore rfhman:23 rfwice'),
    'rf.test': link('signals', 'icemaker', 'fgline', '按 Test，它马上做一遍，看得出转不转、有没有水。', 'The Test button makes it run once, so you can see whether it turns and gets water.', 'rfsdb:66 rfs55:57 rfs5t:44 rfs27:36 rflice rfsice'),
    'rf.recall': link('signals', 'icemaker', 'fgfreezer', '有的窄冰盒会裂，碎片会掉进冰里。', 'Some slim ice buckets can break, and pieces fall into the ice.', 'rfcpsc')
  });
  const GOOD = { rfwarm: ['够冷了', 'It is cold now'], rfice: ['有冰了', 'It makes ice now'] }, BAD = { rfwarm: ['还是不冷', 'Still not cold'], rfice: ['还是没有冰', 'Still no ice'] }, LESS = { rfwarm: ['冷了一点，还不够', 'Colder, but not enough'], rfice: ['有一点，还是少', 'A little, but not enough'] };
  const SEEN = { rfwarm: ['fgfresh', '冷气该到这里', 'The cold air should arrive here'], rfice: ['icemaker', '冰在这里做', 'The ice is made here'] };
  const FOUND = { 'rf.demo': ['冰箱在展示模式里', 'a refrigerator in the shop mode'], 'rf.power': ['插头或断路器断了电', 'a plug or breaker without power'], 'rf.set': ['温度设得不够冷', 'a setting that was not cold enough'], 'rf.vents': ['出风口被挡住了', 'blocked air vents'], 'rf.seal': ['门没关紧', 'a door that did not close tightly'], 'rf.round': ['四周散热不好', 'too little air around it'],
    'rf.iceon': ['制冰机没开', 'an ice maker that was off'], 'rf.icecold': ['冷冻室不够冷', 'a freezer that was too warm'], 'rf.jam': ['冰卡住了，或冰盒没推到底', 'stuck ice, or a bin that was not all the way in'], 'rf.filter': ['滤水芯堵了或没装紧', 'a clogged or loose water filter'], 'rf.line': ['进水管折弯了，或阀门没全开', 'a kinked water line or a valve that was not fully open'], 'rf.test': ['制冰机停住了', 'an ice maker that had stopped'] };
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    // Between "cold" and "not cold" there is "colder, but not enough". It is kept in the record, and the check goes on.
    for (const [key, [, { nodes: n }]] of Object.entries(all)) { const id = key.split('/')[1]; for (const x of Object.values(n)) if (x.kind === 'do' && LESS[id]) x.to.splice(1, 0, ['less', ...LESS[id], x.to.find(o => o[0] === 'no')[3], null]); }
    return all;
  };
  F.add(FLOW(A.COLD.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.COLD.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
