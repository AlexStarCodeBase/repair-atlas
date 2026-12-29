// The guided checks for dryer-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That a tripped breaker, a closed valve or a blocked vent was the cause is only ever said after the next try was warm or the load came out dry.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dryer-models.js') : root.DryerAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.DRY) return;
  const link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: '2026-12-28', tech: null, general: own[own.length - 1][0] }; };
  // The last source of a link also stands behind it, marked as general, for a dryer whose own pages do not say it.
  Object.assign(R.LINKS, {
    'dr.cold': link('operates', 'drypanel', 'drydrum', '有的程序或选项本来就只吹凉风。空筒开着加热跑几分钟，用手一摸就知道。', 'Some cycles and options blow only cool air. Run it empty with heat for a few minutes and your hand can tell.', 'drbv5 drl39:47 drg14:5 dre77:35 drg70:7 drl40:52 drs61:55 drw56x drm62:2 drw49:11 drg58:7 drg72:7 drg33:9 drg42:4 drs50:45 drl72:48 drmheat draheat drlheat drsdry drgelec dreheat drfheat drqman:12 drkman drbwtg drwheat'),
    'dr.fuel': link('part_of', 'drypower', 'drydrum', '用电的要专门的 240 伏插座。用燃气的插普通插座，另接燃气管。', 'An electric dryer needs its own 240 volt outlet. A gas dryer uses an ordinary outlet and a gas pipe.', 'drqinst drlheat drwheat drkman drspower'),
    'dr.two': link('causes', 'drypower', 'drydrum', '用电的有两个断路器，一个管转，一个管热。只跳一个，就转而不热。', 'An electric dryer has two breakers, one for turning and one for heat. With one tripped it turns but stays cold.', 'drbv8:30 drl39:47 drg14:25 dre77:45 drs41:44 drg70:15 drl40:52 drs61:55 drw56x drm62i drw49:11 drm66x:18 drg58:13 drg72:13 drg42:9 drg33:9 drs50:45 drl72:48 drmheat draheat drlpower drsdry drgelec dreheat drfheat drqman:18 drkman drwheat'),
    'dr.gas': link('causes', 'gascock', 'drydrum', '燃气阀门关着，滚筒照样转，但不热。', 'With the gas valve closed the drum still turns but stays cold.', 'drbv8:30 drl39:47 dre77:45 drs41:44 drl40:52 drs61:55 drw56x drw49:11 drg58:13 drg72:13 drg42:9 drg33:9 drs50:45 drl72:48 drmheat draheat drlcodes drggas dreheat drfheat drqman:18 drkman69:31 drwheat'),
    'dr.trap': link('causes', 'lintscreen', 'drydrum', '滤网或排气管堵了，风过不去，就不热或烘不干。', 'With the lint screen or the vent blocked, too little air passes, so it stays cool or clothes stay damp.', 'drgv14:9 drl80:34 drs85:40 drs7k:36 drbv8:27 drl39:47 dre77:46 drs86:38 drs41:35 drg70:14 drl40:52 drs61:55 drw56x drm62:3 drw49:11 drm66x:9 drg58:12 drg72:12 drg42:9 drg33:8 drs50:31 drl72:48 drmslow draslow drlflow drsdry drggas drgslow dreslow drfslow drqman:18 drkman69:31 drwslow'),
    'dr.warm': link('signals', 'drydrum', 'ventduct', '摸着是热的，加热就没坏，接着看风路和衣服。', 'If it feels warm, the heat works, so look at the airflow and the load.', 'drmheat draheat drlheat drsdry drqinst:22 drkman drwheat'),
    'dr.film': link('causes', 'lintscreen', 'drydrum', '烘干纸在滤网上留下的膜会挡住风。要用水洗掉。', 'Dryer sheets leave a film on the screen that blocks the air. It has to be washed off.', 'drbv8:29 drl39:45 dre77:42 drl40:50 drl72:46 drmslow draslow dreslow drfman:13 drkman drwslow'),
    'dr.load': link('causes', 'drydrum', 'drybars', '装太多、厚薄混在一起，或开着节能，都会烘得更久。', 'Too much in it, thick and thin things together, or an eco option all make it take longer.', 'drgv14:28 drl80:42 drl81:42 drs85:58 drs7k:57 drbv8:30 drl39:48 dre77:39 drs86:51 drs41:39 drg70:15 drl40:52 drs61:56 drw56x drw66:5 drw49:11 drm66:7 drg58:12 drg72:12 drg42:10 drg33:9 drs50:45 drl72:49 drmslow draslow drlheat drsdry drgslow dreslow drfslow drqman:18 drkman drwslow'),
    'dr.hood': link('signals', 'venthood', 'ventduct', '机器转着，屋外的盖板要被风吹开。风弱，就是管子里堵了。', 'With the dryer running, the air has to push the outside flap open. Weak air means a blocked vent.', 'drmslow draslow drlflow drsdry drgvent dreslow drqman:18 drkman69 drwvent'),
    'dr.duct': link('causes', 'ventduct', 'drydrum', '排气管压扁、折弯或积了毛絮，湿气就出不去。', 'A crushed or kinked duct, or one full of lint, keeps the moist air in.', 'drgv14:28 drl80:43 drs85:58 drs7k:57 drbv8:29 drl39:47 dre77:46 drs86:18 drs41:45 drg70:15 drl40:52 drs61:56 drw56x drm62i drw49:11 drm66x:18 drg58:12 drg72:12 drg42:10 drg33:9 drs50:45 drl72:49 drmvent draslow drlcodes drsdry drgvent dreslow drfslow drqman:18 drkman69 drwslow'),
    'dr.metal': link('part_of', 'ventduct', 'venthood', '排气管要用 4 英寸的金属管，不要用塑料或铝箔的软管。', 'The vent should be 4 inch metal duct, not a plastic or foil hose.', 'drgv14:19 drl80:21 drl81:21 drs85:18 drs7k:14 drbv8:17 drl39:18 dre77:12 drs86:18 drs41:15 drs32:31 drg70:12 drl40:20 drs63:19 drw56x drw66:5 drm62i drw49:4 drm66:5 drg58:10 drg72:10 drg42:8 drg33:7 drs50:12 drl72:24 drmvent draslow drlman:18 drsdry drgduct dreman:13 drqinst:13 drkman drwslow'),
    'dr.bars': link('causes', 'drybars', 'drydrum', '感应条上有膜，它就看不准衣服干了没有。', 'With a film on the sensor bars the dryer cannot tell whether clothes are dry.', 'drbw87:40 drg14:24 drlhp14:40 drlcodes dreslow drfman:13 drkman69:31 drbwtg:33 drbwqb:29 drsdry'),
    'dr.level': link('causes', 'dryfeet', 'drybars', '机器要放平，衣服才碰得到感应条。', 'Clothes touch the sensor only when the dryer stands level.', 'drwhp:21 drw56x drw49:12 drg58:12 drg72:12 drgslow dranoise'),
    // Without a vent.
    'dr.mild': link('operates', 'drycond', 'drydrum', '没有排气管的烘干机温度低，烘得慢一些。', 'A dryer without a vent runs at a lower heat and takes longer.', 'drbw87:27 drlhp55:49 drwhp:4 dreslow'),
    'dr.reset': link('operates', 'drypower', 'drypanel', '断一会儿电，机器会重新来过。', 'Without power for a while the dryer starts afresh.', 'drimtwi:58 drbcodes'),
    'dr.rinse': link('causes', 'lintscreen', 'drydrum', '滤网堵了，风过不去，就烘得慢，或热过头自己停。', 'With clogged filters too little air passes, so it dries slowly or gets too hot and stops.', 'drbw87:39 drg14:9 drlhp14:38 drlhp55:42 drwhp:11 drimtwi:60 drbwqb:21 drbwtg drbcodes'),
    'dr.spin': link('causes', 'drydrum', 'drybars', '衣服进来时太湿，或装得太多，就烘得久。', 'Clothes that come in too wet, or too many of them, take longer.', 'drbw87:43 drg14:24 drlhp14:23 drlhp55:49 drwhp:20 drimtwi:60 drbwtg'),
    'dr.cond': link('causes', 'drycond', 'drydrum', '水汽在冷凝器上变成水。毛絮盖住它，衣服就干得慢。', 'The moisture turns to water at the condenser. When lint covers it, clothes dry slowly.', 'drbw87:9 drg14:10 drlhp14:42 drlhp55:44 drwhp:12 drimtwi:55 drbwqb:27 drbwtg:32'),
    'dr.water': link('causes', 'dryhose', 'drydrum', '烘出来的水要进水盒或从管子排走。满了或堵了，它就停。', 'The water has to go into the container or down the hose. When that is full or blocked, the dryer stops.', 'drbw87:41 drg14:10 drlhp14:39 drlhp55:48 drwhp:21 drimtwi:57 drbwqb drbcodes'),
    'dr.room': link('causes', 'drycond', 'drydrum', '房间太热、太冷或太闷，或进风口挡住了，就烘得久。', 'A room that is too hot, too cold or stale, or a covered air inlet, makes it take longer.', 'drbw87:43 drg14:24 drlhp14:45 drlhp55:48 drwhp:20 drimtwi:60 drbwqb drbwtg')
  });
  const GOOD = { drheat: ['热了', 'It is warm now'], drslow: ['烘干了', 'The load is dry'] }, BAD = { drheat: ['还是凉的', 'Still cold'], drslow: ['没变化', 'No change'] }, LESS = { drslow: ['快了一点，还不够', 'Faster, but not enough'] };
  const SEEN = { drheat: ['drydrum', '热风该到这里', 'The warm air should arrive here'], drslow: ['drydrum', '衣服在这里烘', 'The load dries here'] };
  const FOUND = { 'dr.two': ['有一个断路器跳了', 'a breaker that had tripped'], 'dr.gas': ['燃气阀门没开', 'a gas valve that was closed'], 'dr.film': ['毛絮滤网堵了', 'a clogged lint screen'], 'dr.trap': ['风路堵了', 'a blocked airflow'], 'dr.load': ['装得太多，或开着节能', 'too much in the drum, or an eco option'], 'dr.duct': ['排气管堵了或压扁了', 'a blocked or crushed vent duct'], 'dr.bars': ['感应条脏了', 'dirty sensor bars'], 'dr.level': ['机器没放平', 'a dryer that was not level'],
    'dr.reset': ['机器卡住了，断电重来就好', 'a dryer that needed a fresh start'], 'dr.rinse': ['滤网堵了', 'clogged filters'], 'dr.spin': ['衣服太湿，或装得太多', 'a load that was too wet or too big'], 'dr.cond': ['冷凝器上有毛絮', 'lint on the condenser'], 'dr.water': ['水排不走', 'water that could not drain'], 'dr.room': ['房间太热、太冷或太闷', 'a room that was too hot, too cold or stale'] };
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    // Between "dry" and "no change" there is "faster, but not enough". It is kept in the record, and the check goes on.
    for (const [key, [, { nodes: n }]] of Object.entries(all)) { const id = key.split('/')[1]; for (const x of Object.values(n)) if (x.kind === 'do' && LESS[id]) x.to.splice(1, 0, ['less', ...LESS[id], x.to.find(o => o[0] === 'no')[3], null]); }
    return all;
  };
  F.add(FLOW(A.DRY.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.DRY.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
