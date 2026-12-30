// The guided checks for range-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That a breaker, a cap or a clogged port was the cause is only ever said after the next try lit or came out right.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./range-models.js') : root.RangeAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.RG) return;
  const link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: '2026-12-29', tech: null, general: own[own.length - 1][0] }; };
  // The last source of a link also stands behind it, marked as general, for a range whose own pages do not say it.
  Object.assign(R.LINKS, {
    'rg.click': link('signals', 'rgknobs', 'rgspark', '转到 Lite，点火针打出火花，会咔哒响。没有声音，就先看电。', 'On Lite the igniter sparks and clicks. If nothing clicks, look at the power first.', 'rgl58:19 rggman:7 rgsburn rglman:19 rgfman:9 rggburn'),
    'rg.sparkpower': link('causes', 'rgpower', 'rgspark', '点火要用电。没插好或断路器跳了，就打不出火花。', 'The igniters need power. With a loose plug or a tripped breaker nothing sparks.', 'rgmg66:14 rggman:25 rgmnone rgknone rgbgas:36 rgcman:28 rgwnone rgsburn rglburn rggburn'),
    'rg.valve': link('causes', 'rggas', 'rgcap', '有火花却都没有火，可能是没有燃气过来。', 'Sparks on every burner but no flame can mean that no gas arrives.', 'rgmnone rgknone rgbgas:36 rgcman:28 rgsburn rgllight rggman:25 rgwnone'),
    'rg.cap': link('causes', 'rgcap', 'rgspark', '炉头盖放歪了，燃气就到不了点火针旁边。', 'With a crooked cap the gas does not reach the igniter.', 'rgkg7 rgkg5 rgw25:14 rgmg66:14 rggman:25 rgw55:13 rgmsome rgksome rgbgas:36 rgeburn rgcman:28 rggburn rgsburn rgllight rgfburn rgwsome'),
    'rg.ports': link('causes', 'rgcap', 'rgspark', '小孔堵了，燃气出不来，这个炉头就点不着。', 'With clogged holes too little gas comes out, and the burner does not light.', 'rgfg83 rgkg7 rgkg5 rgw25:14 rgmg66:14 rggman:25 rgw55:13 rgmsome rgksome rgbgas:36 rgeburn rgcman:28 rggburn rgsburn rgllight rgfburn rgwsome'),
    'rg.tip': link('causes', 'rgspark', 'rgcap', '点火针脏了或湿了，火花就打不到燃气上。', 'A dirty or wet igniter does not spark where the gas is.', 'rggman:25 rgbgas:36 rgcman:28 rgsburn rgllight rglburn rggburn'),
    'rg.locked': link('causes', 'rgpanel', 'rgheat', '锁住、演示模式或延时开始，都会让它亮着却不热。', 'A lock, demo mode or a delayed start can keep it cold although it lights up.', 'rgowg3 rgowg5 rgowf rgowk rgows5 rgows6 rgowb rgowl rgfc6 rgff52 rgfg83 rgfg54 rgkg7 rgkg5 rgw25:14 rgwe25:16 rgmg66:14 rgme66:14 rgkf5:18 rgk90:30 rgs81:28 rgl23:27 rggman:25 rggb60:25 rggb55:24 rggs45:23 rggs86:24 rgl58:29 rgl63:23 rgw55:13 rgsman:41 rgmelec rgkelec rgbgas:37 rgbel:33 rgecodes rgelock rgcman:27 rgstemp rglheat rgfcodes rgfman:23 rgggas2 rgwelec'),
    'rg.fuel': link('part_of', 'rgheat', 'rgpower', '用电的烤箱靠加热管，用燃气的靠底部的火。要查的地方不一样。', 'An electric oven heats with elements and a gas one with a flame at the bottom. What to check differs.', 'rgmelec rgkelec rggelec rgggas rgwelec rgstemp rglheat'),
    'rg.elem': link('causes', 'rgheat', 'rgrack', '底部的加热管断了，烤箱就不热。', 'With a broken element at the bottom the oven stays cold.', 'rggfaq rggelec'),
    'rg.burnerfirst': link('signals', 'rgcap', 'rggas', '灶面点得着，就说明燃气到了灶上。', 'If a burner on top lights, gas reaches the range.', 'rgmgas rgkgas rgggas rgwgas rgstemp'),
    'rg.power': link('causes', 'rgpower', 'rgheat', '断路器跳了，或控制的部分卡住了，关掉再合上就可能恢复。', 'A tripped breaker or a stuck control may recover once the power is switched off and on.', 'rgowg3 rgowg5 rgowf rgows5 rgfc6 rgff52 rgfg83 rgkg5 rgwe25:16 rgmg66:14 rgme66:14 rgkf5:17 rggman:24 rggb60:25 rggb55:24 rggs45:23 rggs86:24 rgbel:33 rgef10 rgcman:27 rgmcodes rgkcodes rgstemp rglcodes rgfheat rgwcodes rgggas2'),
    'rg.swing': link('signals', 'rgheat', 'rgpanel', '烤箱一开一停地加热，温度会在设定的上下来回。', 'An oven heats in turns, so its temperature swings around the setting.', 'rgmtemp rgktemp rggtemp rgstemp rglman:51 rgwtemp'),
    'rg.pre': link('causes', 'rgpanel', 'rgrack', '没预热够，或中间开门，东西就烤不熟。', 'Too little preheating or an opened door leaves food underdone.', 'rgowf rgowk rgows5 rgows6 rgowb rgowl rgfc6 rgff52 rgfg83 rgfg54 rgkg7 rgkg5 rgw25:11 rgwe25:12 rgmg66:10 rgme66:10 rgkf5:12 rgk90:21 rgs81:33 rgl23:35 rggb60:15 rggb55:13 rggs45:14 rggs86:15 rgl58:28 rgl63:23 rgw55:10 rgsman:29 rgmtemp rgktemp rgcman:27 rggtemp rgstemp rgfhot rgwtemp'),
    'rg.pans': link('causes', 'rgrack', 'rgheat', '烤盘挨着墙，或铺了锡纸，热气就转不开。', 'Pans close to the walls, or foil, keep the hot air from moving.', 'rgmtemp rgktemp rggtemp rgstemp rgfhot rgwtemp'),
    'rg.seal': link('causes', 'rgdoor', 'rgrack', '门边的密封条坏了，热气会从那里跑掉。', 'A damaged door gasket lets the heat out.', 'rgfcool'),
    'rg.adj': link('operates', 'rgpanel', 'rgheat', '还差一截，自己就能把温度调高或调低。', 'If it is still off, the owner can set it higher or lower.', 'rgowg3 rgowg5 rgowf rgowk rgows5 rgows6 rgowb rgowl rgfc6 rgff52 rgfg83 rgfg54 rgkg7 rgkg5 rgw25:9 rgwe25:10 rgmg66:8 rgme66:8 rgkf5:11 rgk90:17 rgs81:38 rgl23:26 rggb60:12 rggb55:11 rggs45:11 rggs86:12 rgl58:28 rgl63:22 rgw55:8 rgmtemp rgktemp rgbgas:19 rgbel:21 rgcman:12 rggcal rggman:11 rgsman:41 rglman:29 rglelec:27 rgfman:15 rgfelec:32 rgwtemp')
  });
  const GOOD = { rgburn: ['点着了', 'It lights now'], rgoven: ['热了', 'It is hot now'], rgtemp: ['这次烤得正好', 'It came out right'] }, BAD = { rgburn: ['还是点不着', 'Still no flame'], rgoven: ['还是不热', 'Still cold'], rgtemp: ['还是不准', 'Still off'] };
  const SEEN = { rgburn: ['rgcap', '火苗该在这里', 'The flame should be here'], rgoven: ['rgheat', '热从这里来', 'The heat comes from here'], rgtemp: ['rgrack', '东西在这里烤', 'Food bakes here'] };
  const FOUND = { 'rg.sparkpower': ['点火没有电', 'no power for the igniters'], 'rg.valve': ['第一次要多等几秒', 'air in the gas pipe'], 'rg.cap': ['炉头盖放歪了', 'a crooked burner cap'], 'rg.ports': ['炉头的小孔堵了', 'clogged burner holes'], 'rg.tip': ['点火针脏了或湿了', 'a dirty or wet igniter'], 'rg.locked': ['锁住了，或开着演示或延时', 'a lock, demo mode or a delayed start'], 'rg.power': ['断路器跳了，或控制的部分卡住了', 'a tripped breaker or a stuck control'], 'rg.pre': ['没有预热够', 'too little preheating'], 'rg.pans': ['烤盘的放法', 'how the pans stood'], 'rg.seal': ['门没有关严', 'a door that was not fully shut'], 'rg.adj': ['温度要校准', 'a temperature that needed setting'] };
  const FLOW = guided => F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
  F.add(FLOW(A.RG.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.RG.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
