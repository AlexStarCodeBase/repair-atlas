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
    'lw.level': link('causes', 'wfeet', 'wbody', '机器没放平，脱水时就会晃。', 'A washer that is not level shakes in the spin.', 'lg55man lg67man lg89man lg36man lwshake'),
    'lw.nuts': link('operates', 'wfeet', 'wbody', '调平以后，四只脚的锁紧螺母都要拧紧。', 'Once it is level, the lock nuts of all four feet have to be tight.', 'lg55man lg67man lg89man lwshake'),
    'lw.push': link('signals', 'wdrum', 'shipbolts', '滚筒能前后动，说明螺栓已经拆了。推不动，说明可能还在，要到背后看。', 'If the drum moves forward and back, the bolts are out. If it does not, they may still be in. Look at the back.', 'lwshake'),
    'lw.bolts': link('causes', 'shipbolts', 'wdrum', '运输螺栓没拆就用，会剧烈抖动，还可能永久损坏机器。', 'Running it with the shipping bolts in causes hard shaking and can damage it for good.', 'lwshake'),
    'lw.foam': link('causes', 'foamblock', 'wdrum', '运输时垫在底下的泡沫托也可能还卡着。', 'The foam block that held the drum in transport may still be stuck underneath.', 'lwshake'),
    // Water that stays in, and wet laundry. The keys name every maker's page that says it; the last one is shown as general where a maker's own pages do not.
    'wd.two': link('signals', 'draintube', 'wdrum', '水排不掉，筒里就有积水，也转不快。', 'When the water cannot leave, it stands in the drum and the washer cannot spin properly.', 'eldrain sq7 lgdrain samspin gefman getdrain wpboth'),
    'wd.code': link('signals', 'wkeys', 'draintube', '这个代码说的是水没有排掉。', 'This code means that the water did not drain.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man lg55man lg67man lg89man wh56man wh86man sam63man mh66man lg36man sa55man eldrain sq7 lgdrain lgtopoe samcodes getdrain wpf9'),
    'wd.speed': link('operates', 'wkeys', 'wdrum', '脱水转速低，甩掉的水就少。', 'A lower spin speed takes out less water.', 'lgtopwet getman wpspin wpboth'),
    'wd.even': link('causes', 'laundry', 'wdrum', '衣服缠在一边、塞得太满或太少，就转不快，甩不干。', 'Laundry on one side, or too much or too little of it, keeps the drum from spinning fast enough.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man sam63man ge72man ge585man lg36man elman sq7 lwue lgtopwet samspin gefman getspin wpspin wpboth'),
    'wd.suds': link('causes', 'drawer', 'wdrum', '洗衣液放多了，泡沫会让排水和脱水变慢。', 'Too much detergent makes foam that slows the draining and the spin.', 'sa90man wtman sa64man bwaw bwat0 wh56man wh86man sam63man mh66man lg36man elslow sq7 samcodes wpdrain mtman amman wpboth'),
    'wd.kink': link('causes', 'draintube', 'wdrum', '排水管折弯、压扁或堵了，水就排不出去。', 'Water cannot get out through a drain hose that is kinked, flattened or clogged.', 'ge148man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man lg36man sa55man elslow sq7 sq5 lgdrain lgtopoe samdrain gefdrain getdrain wpdrain wpboth'),
    'wd.deep': link('causes', 'draintube', 'wdrum', '管子插得太深或封死，水会倒流回筒里。', 'If the hose goes in too deep or is sealed in, water flows back into the drum.', 'ge148man sa64man lg71man ge46man wh56man wh86man sam63man ge72man ge585man mh66man elslow sqinst lgremain lgtopie samspin gefman getodor wpspin wpf9'),
    'wd.filter': link('causes', 'pumpfilter', 'wdrum', '硬币、发夹和线头堵住滤网，水就排得慢或排不掉。', 'Coins, hairpins and lint in the filter slow the draining or stop it.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg55man lg67man lg89man wh56man wh86man sam63man lg36man elguide lgdrain samspin gefilter wpf9 wpboth'),
    'wd.pipe': link('causes', 'draintube', 'wdrum', '家里的排水口堵了，洗衣机的水也排不出去。', 'With a clogged household drain the washer cannot drain either.', 'ge72man ge148man wtman bwaw bwat0 lg71man lg55man lg67man lg89man sam63man elleak sq7 lgdrain gefdrain getdrain'),
    'wd.calib': link('operates', 'wkeys', 'wdrum', '校准以后，三星洗衣机有时就能重新脱水。', 'After a calibration a Samsung washer can sometimes spin again.', 'samspin'),
    // Smells.
    'ws.kind': link('signals', 'draintube', 'wdrum', '下水道味是脏水从排水管倒流回来，霉味是潮气和残留的洗衣液。', 'A sewer smell comes from drain water flowing back. A musty one comes from damp and leftover detergent.', 'samodor gefodor getodor lgodor samodor'),
    'ws.seal': link('causes', 'gasket', 'wdrum', '头发、线头和水积在橡胶圈的褶里，就会发霉发臭。', 'Hair, lint and water in the folds of the gasket turn moldy and smell.', 'ge148man wtman sa64man wh56man wh86man sam63man mh66man lg36man elguide lgodor samodor gefodor wpseal'),
    'ws.drawer': link('causes', 'drawer', 'wdrum', '没化开的洗衣液结在盒子里，也会有味道。', 'Detergent that did not dissolve cakes in the dispenser and smells too.', 'miman lg67man elman lgodor samodor gefodor wpfodor'),
    'ws.tub': link('causes', 'wdrum', 'wdrum', '洗衣液和污垢残留在筒里，时间长了就有味道。', 'Detergent and soil that stay in the drum begin to smell over time.', 'bwaw ge148man sa90man wtman miman sa64man bwga lg71man sa52man sa73man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man lg36man sa55man elguide elman sq5 lgodor samodor gefodor getbasket wpodor'),
    'ws.mix': link('operates', 'wdrum', 'wdrum', '漂白水不要和醋混，也不要再加别的清洁剂。', 'Do not mix bleach with vinegar or add another cleaner to it.', 'elman lgtub wpodor lgtub'),
    'ws.filter': link('causes', 'pumpfilter', 'wdrum', '滤网里积的线头和脏水也会发臭。', 'Lint and dirty water in the filter smell too.', 'sa90man wtman sa64man lg55man lg67man lg89man sam63man lgodor samodor gefodor'),
    'ws.siphon': link('causes', 'draintube', 'wdrum', '排水管插得太深，脏水会倒流回来，带来臭味。', 'If the drain hose goes in too deep, dirty water flows back and brings the smell.', 'samodor gefodor getodor'),
    // Shaking on the washers of the other makers, and on LG top load washers.
    'wv.recall': link('signals', 'wlid', 'wdrum', '三星召回过一批上开盖洗衣机，脱水时晃得厉害，顶盖可能脱落。', 'Samsung recalled some top load washers whose top can come off when they shake hard in the spin.', 'cpsc17'),
    'wv.some': link('signals', 'wdrum', 'wbody', '脱水加速和减速时，有一点抖是正常的。', 'Some vibration while the spin speeds up and slows down is normal.', 'lgtopue lwsam gefshake lwue'),
    'wv.load': link('causes', 'laundry', 'wdrum', '衣服缠在一边，或只洗一件大的，重量就偏了。', 'Laundry on one side, or a single bulky item, puts the weight there.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man sam63man elnoise sq7 lgtopue lwsam gefshake lwwhirl wptshake'),
    'wv.level': link('causes', 'wfeet', 'wbody', '四只脚没有都踩实，脱水时就会晃。', 'A washer that does not stand on all four feet shakes in the spin.', 'ge148man sa90man wtman miman sa64man bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man sam63man ge72man ge585man mh66man sa55man elnoise sq7 sqinst lgtopue lwsam gefshake gelevel lwwhirl wptshake'),
    'wv.push': link('signals', 'wdrum', 'shipbolts', '滚筒推得动，说明螺栓已经拆了。推不动，说明可能还在，要到背后看。', 'If the drum gives when you push it, the bolts are out. If it does not, they may still be in. Look at the back.', 'lwsam gefshake lwshake'),
    'wv.bolts': link('causes', 'shipbolts', 'wdrum', '运输螺栓没拆，滚筒就动不了，脱水时整台机器跟着抖。', 'With the shipping bolts in, the drum cannot move, and the whole washer shakes in the spin.', 'ge148man sa90man miman sa64man bwaw bwat0 sam63man mh66man elnoise lwsam gefshake lwwhirl'),
    'wv.pack': link('causes', 'wbody', 'wdrum', '运输用的长杆没拿掉，机器会又抖又响。', 'If the shipping rod was not removed, the washer vibrates and is noisy.', 'getrod'),
    'wv.foam': link('causes', 'wbody', 'wdrum', '厂家要求，用之前先拿掉筒里的运输泡沫和纸板。', 'The maker wants the shipping foam and cardboard out of the basket before the washer is used.', 'ge46man ge72man ge585man'),
    'wv.brace': link('part_of', 'wbody', 'wdrum', '厂家要求，用之前先拆掉运输支架和塞子。', 'The maker wants the shipping brace and the plug out before the washer is used.', 'sqinst2 sqinst'),
    'wv.calib': link('operates', 'wkeys', 'wdrum', '三星建议调平以后再校准一次。', 'Samsung suggests a calibration after leveling.', 'sa90man sa64man sa52man sa73man sam63man sa55man lwsam'),
    // The door or lid, and a washer that does not start.
    'dl.which': link('signals', 'wkeys', 'wbody', '打不开，是机器在等。锁不上，是有东西挡着。', 'One that stays shut is waiting for something. One that does not lock has something in its way.', 'sa64man bwaw bwat0 sam63man eldoor sq7 lgopen lgde samdoor wpfdoor wptlatch'),
    'dl.wait': link('operates', 'wkeys', 'wbody', '洗的时候会锁住，暂停并等一等才会开。', 'It is locked during the wash and opens after a pause and a short wait.', 'ge72man ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man wh56man wh86man sam63man mh66man sa55man elguide sq7 lgopen samdoor gefdoor wpfopen wptlid'),
    'dl.child': link('causes', 'wkeys', 'wbody', '童锁开着，按键就没有反应，有的连门也锁住。', 'With the child lock on, the buttons do not respond, and on some the door stays locked.', 'ge148man sa90man wtman sa64man bwga bwaw bwat0 lg71man sa52man sa73man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man lg36man sa55man ellock sq7 lgchild samdoor sambutton gelock wpfstart wptpower samdoor'),
    'dl.water': link('causes', 'draintube', 'wdrum', '筒里还有水，门就不会开。', 'As long as there is water in the drum, the door does not open.', 'ge148man sa90man sa64man bwga bwaw bwat0 wh56man wh86man sam63man elguide lgopen samdoor wpfopen'),
    'dl.clear': link('causes', 'laundry', 'wbody', '有衣服夹住，或锁孔边有洗衣液渍，就锁不上。', 'Laundry in the way or detergent on the lock keeps it from locking.', 'wtman miman bwga bwaw bwat0 mh66man eldoor lgde samcodes wpfdoor wptlatch'),
    'dl.power': link('operates', 'wkeys', 'wbody', '断一会儿电，控制就会重新开始。', 'A short time without power lets the control start afresh.', 'miman bcodes ge46man sq7 lgde sampower getfill sambutton wpfopen wpfstart wptlid wptstart lgpower'),
    'st.lit': link('signals', 'wkeys', 'wbody', '什么都不亮，说明没有电进来。亮了，说明电没问题。', 'If nothing lights up, no power comes in. If something does, the power is there.', 'lgpower sampower wptpower'),
    'st.outlet': link('causes', 'wbody', 'wkeys', '插座跳了，或断路器跳了，洗衣机就没有电。', 'If the outlet or the breaker has tripped, the washer has no power.', 'ge148man wtman miman bwga bwaw bwat0 sam63man ge72man ge585man elstart sq7 lgpower sampower getfill wptpower'),
    'st.shut': link('causes', 'wbody', 'wkeys', '门没关紧，或没选好程序，就不会启动。', 'It does not start with the door not quite closed or without a cycle.', 'miman bwga bwaw bwat0 sam63man ge72man ge585man elstart sq7 wpfstart wptstart gehelp sampower'),
    // Leaks.
    'wl.where': link('signals', 'wbody', 'inlethose', '水出现的位置，说明该先查哪里。', 'Where the water shows tells what to check first.', 'sam63man elleak lgleak lgfloor lgtopleak gefleak gerear wptback samleak'),
    'wl.seal': link('causes', 'gasket', 'wdoor', '头发、线头或衣服夹在橡胶圈里，门就封不严。', 'Hair, lint or clothing in the gasket keeps the door from sealing.', 'ge148man sam63man elleak lgleak samleak gefleak wpfleak'),
    'wl.tray': link('causes', 'drawer', 'wbody', '洗衣液结块堵住水路，或盒子没推到底，水就从那里漏出来。', 'Residue that blocks the water, or a dispenser that is not closed, lets water out there.', 'ge148man elleak lgleak gefleak wpfleak'),
    'wl.fill': link('causes', 'laundry', 'wbody', '放得太满，或有会浮起来的大件，水就会溅出来。', 'An overfull load, or a large item that floats, makes water splash out.', 'sam63man ge585man sq7 lgtopleak getleak wptleak samleak'),
    'wl.level': link('causes', 'wfeet', 'wbody', '机器没放平，水会从筒边晃出来。', 'In a washer that is not level, water slops over the edge.', 'lgtopleak getleak samleak wptleak'),
    'wl.suds': link('causes', 'drawer', 'wbody', '泡沫太多，会从缝里挤出来，变成漏水。', 'Too much foam pushes out and shows up as a leak.', 'ge148man wtman sam63man ge72man ge585man sq7 lgleak lgtopleak samleak gefleak getleak wpfleak'),
    'wl.inlet': link('causes', 'inlethose', 'wbody', '进水管的垫圈缺了、裂了，或没拧紧，接口就漏。', 'A supply hose drips where its rubber washer is missing or cracked, or where it is loose.', 'ge148man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man sam63man lg36man sa55man elleak sq7 lgtopleak lgleak samleak gefleak gerear wpfback wptback'),
    'wl.drain': link('causes', 'draintube', 'wbody', '排水管松脱或裂了，排水时就漏。', 'A drain hose that is loose or cracked leaks while the washer drains.', 'ge72man ge148man wtman bwga bwaw bwat0 sam63man elleak lgleak lgtopleak samleak gefleak gerear wpfback wptback'),
    'wl.cap': link('causes', 'pumpfilter', 'wbody', '滤网或旁边的出水口没关紧，水就从正面底部漏出来。', 'If the filter or the spout beside it is not closed tight, water comes out low in front.', 'miman lgleak samleak'),
    'wl.pipe': link('causes', 'draintube', 'wbody', '家里的排水口堵了，水会往回冒，看起来像洗衣机漏水。', 'A clogged household drain sends water back up, and it looks as if the washer leaked.', 'ge148man wtman elleak sq7 lgleak lgtopleak gefleak gerear wpfback wptback'),
    // Water that does not come in.
    'wf.how': link('signals', 'inlethose', 'wdrum', '不进水和停不下来，是两回事。停不下来要先关水。', 'No water and water that does not stop are two different things. For the second, the water has to be turned off first.', 'elover samfill geover samfill'),
    'wf.code': link('signals', 'wkeys', 'inlethose', '这个代码说的是没有进够水。', 'This code means that not enough water came in.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man lg36man sa55man elfill sq7 lgie lgtopie samcodes getfill wplf'),
    'wf.taps': link('causes', 'inlethose', 'wdrum', '水龙头没开到底，或只接了一根管子，水就进不够。', 'With a faucet only partly open, or one hose missing, too little water comes in.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man elfill sq7 sq5 lgie lgtopie samfill getfill wpffill wptfill'),
    'wf.bend': link('causes', 'inlethose', 'wdrum', '进水管折弯，水就过不去。', 'A kinked supply hose holds the water back.', 'ge148man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man lg55man lg67man lg89man wh56man wh86man sam63man mh66man elman sq7 lgie lgtopie samfill wpffill wptfill'),
    'wf.flow': link('signals', 'inlethose', 'wbody', '管子里的水就很小，问题在水龙头、管子或家里的水压。', 'If the hose itself gives little, the faucet, the hose or the water pressure is at fault.', 'sam63man elman lgie gethow geslow wpffill'),
    'wf.screen': link('causes', 'inlethose', 'wdrum', '进水口的滤网积了泥沙和铁锈，水就进得慢。', 'Sediment and rust in the inlet screens slow the water down.', 'ge148man sa90man wtman miman sa64man bwga bwaw bwat0 lg71man sa52man sa73man ge46man lg55man lg67man lg89man wh56man wh86man sam63man ge72man ge585man mh66man lg36man sa55man elman sq7 sq5 lgie lgtopie samcodes geslow gescreen wphoses'),
    'wf.siphon': link('causes', 'draintube', 'wdrum', '排水管插得太深，机器一边进水一边流走。', 'With the drain hose in too deep, the water runs out while the washer fills.', 'mh66man elman sq7 lgtopie samfill wplf'),
    'wf.reset': link('operates', 'wkeys', 'wdrum', '断一会儿电，能清掉卡住的状态。', 'A short time without power clears a control that is stuck.', 'miman ge72man ge585man samfill getfill')
  });
  const GOOD = { washake: ['不晃了', 'It is calm now'], wadrain: ['水排掉了，也甩干了', 'It drains and spins now'], wasmell: ['没味道了', 'The smell is gone'], waleak: ['不漏了', 'It no longer leaks'], wafill: ['进水正常了', 'It fills normally now'], wadoor: ['好了', 'It works now'], wastart: ['启动了', 'It starts now'] }, NOCHANGE = ['没变化', 'No change'], BAD = { washake: NOCHANGE, wadrain: NOCHANGE, wasmell: NOCHANGE, waleak: NOCHANGE, wafill: NOCHANGE, wadoor: ['还是不行', 'Still not'], wastart: ['还是不行', 'Still not'] }, SEEN = { washake: ['wdrum', '脱水时它转得最快', 'It turns fastest in the spin'], wadrain: ['wdrum', '水留在这里', 'The water stays in here'], wasmell: ['wdrum', '先闻这里', 'Smell in here first'], waleak: ['wbody', '先擦干地面再看', 'Dry the floor and look'], wafill: ['inlethose', '水从这里进来', 'The water comes in here'], wadoor: ['wkeys', '看这里的锁灯', 'See the lock light here'], wastart: ['wkeys', '看这里亮不亮', 'See whether this lights up'] };
  const LESS = { washake: ['less', '好一些，但还晃', 'Better, but it still shakes'], wadrain: ['less', '好一些，但还没好', 'Better, but not right yet'], wasmell: ['less', '淡了，但还有', 'Weaker, but still there'], waleak: ['less', '漏得少了，但还漏', 'It leaks less, but still leaks'], wafill: ['less', '快一些，但还是慢', 'Faster, but still slow'] };
  const FOUND = { 'lw.load': ['衣服缠在了一边', 'laundry that sat on one side'], 'lw.level': ['机器没放平', 'a washer that was not level'], 'lw.bolts': ['运输螺栓没拆', 'shipping bolts that were still in'],
    'wd.speed': ['脱水转速选低了', 'a spin speed that was set too low'], 'wd.even': ['衣服没有铺匀，或放得太多、太少', 'a load that was uneven, too big or too small'], 'wd.suds': ['泡沫太多', 'too much foam'], 'wd.kink': ['排水管折弯或压住了', 'a kinked or pinched drain hose'], 'wd.filter': ['排水泵滤网堵了', 'a clogged pump filter'], 'wd.calib': ['机器需要校准', 'a washer that needed calibration'],
    'ws.seal': ['橡胶圈里积了脏东西', 'dirt in the folds of the gasket'], 'ws.drawer': ['洗衣液盒里结了块', 'residue in the dispenser'], 'ws.tub': ['筒里有残留', 'residue in the drum'], 'ws.filter': ['排水泵滤网脏了', 'a dirty pump filter'], 'ws.siphon': ['排水管插得太深', 'a drain hose that went in too deep'],
    'wv.load': ['衣服缠在了一边', 'laundry that sat on one side'], 'wv.level': ['机器没放平', 'a washer that was not level'], 'wv.bolts': ['运输螺栓没拆', 'shipping bolts that were still in'], 'wv.pack': ['运输用的东西没拿走', 'shipping material that was still in place'], 'wv.foam': ['运输用的东西没拿走', 'shipping material that was still in place'], 'wv.brace': ['运输用的东西没拿走', 'shipping material that was still in place'], 'wv.calib': ['机器需要校准', 'a washer that needed calibration'],
    'wl.seal': ['橡胶圈里夹了东西', 'something caught in the door gasket'], 'wl.tray': ['洗衣液盒堵了或没推到底', 'a dispenser that was clogged or not closed'], 'wl.fill': ['放得太满，水溅了出来', 'an overfull load that splashed'], 'wl.level': ['机器没放平', 'a washer that was not level'], 'wl.suds': ['泡沫太多', 'too much foam'], 'wl.inlet': ['进水管接口漏水', 'a supply hose that dripped at its joint'], 'wl.drain': ['排水管松了', 'a loose drain hose'], 'wl.cap': ['底部滤网没关紧', 'a pump filter that was not closed tight'],
    'dl.child': ['童锁开着', 'a child lock that was on'], 'dl.clear': ['锁那里有东西挡着', 'something in the way of the lock'], 'dl.power': ['控制卡住了，断电后恢复', 'a stuck control that power off cleared'], 'st.outlet': ['插座或断路器跳了', 'a tripped outlet or breaker'], 'st.shut': ['门没关紧，或没选好程序', 'a door that was not quite closed or no cycle chosen'],
    'wf.taps': ['水龙头没开到底，或管子没接好', 'a faucet that was not fully open or a hose that was not connected'], 'wf.bend': ['进水管折弯了', 'a kinked supply hose'], 'wf.screen': ['进水口的滤网脏了', 'dirty inlet screens'], 'wf.siphon': ['排水管插得太深', 'a drain hose that went in too deep'], 'wf.reset': ['控制卡住了，断电后恢复', 'a stuck control that power off cleared'] };
  // Between "calm" and "no change" there is "less". It is kept in the record, and the check goes on.
  // Shaking: a washer that was just installed or moved starts with the bolts, and the feet and the laundry still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [key, [, { nodes: n }]] of Object.entries(all)) {
      const id = key.split('/')[1];
      for (const x of Object.values(n)) if (x.kind === 'do') if (LESS[id]) x.to.splice(1, 0, [...LESS[id], x.to.find(o => o[0] === 'no')[3], null]);   // a door opens or it does not: nothing in between
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      // A sewer smell starts at the hose, and the drum still gets its turn afterwards.
      if (id === 'wasmell') { n.siphon2 = then(n.siphon, 'tub2'); n.tub2 = then(n.tub, 'hand'); }
      const skip = (x, next) => { x.to = then(x, next).to; };   // the way without a light or a door that opens leaves out the steps for the other case
      if (id === 'wadoor' && !n.water) skip(n.child || n.wait, 'power');
      if (id === 'wastart') skip(n.outlet, 'power');
      if (id !== 'washake') continue;
      if (n.drum) { n.drum2 = { ...n.drum, to: n.drum.to.map(o => o[0] === 'stuck' ? [o[0], o[1], o[2], 'back2', o[4]] : [o[0], o[1], o[2], 'level2']) }; n.back2 = { ...n.back, to: n.back.to.map(o => [o[0], o[1], o[2], { there: 'bolts2', gone: 'level2' }[o[0]] || 'hand', ...o.slice(4)]) }; n.bolts2 = then(n.bolts, 'level2'); }
      if (n.pack) n.pack2 = then(n.pack, 'level2');
      n.level2 = then(n.level, 'load2'); n.load2 = then(n.load, n.calib ? 'calib' : 'hand'); n.when.to.find(o => o[0] === 'new')[3] = n.drum ? 'drum2' : n.pack ? 'pack2' : 'level2';
    }
    return all;
  };
  F.add(FLOW(A.WASH.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.WASH.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
