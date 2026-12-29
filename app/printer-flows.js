// Guided checks for the 3D printers in printer-models.js: the reason behind each step and the page it comes from.
// auto-flows.js turns the steps into questions; relations.js explains what a reason is. A reason whose page is about another printer, or about
// printers in general, stands as general, and the page says so.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./printer-models.js') : root.PrinterAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.PRINT) return;
  // at = 'key' or 'key:page', several with a space between. The last one also stands for printers it was not written for.
  const D = '2026-12-25', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; };
  Object.assign(R.LINKS, {
    'fd.stick': link('causes', 'plate', 'nozzle', '第一层没粘牢，后面会整个掉下来。', 'If the first layer does not hold, the whole part comes off later.', 'ccblob p2first e3first bbstick'),
    'fd.low': link('causes', 'nozzle', 'plate', '喷嘴离板太近，料被压扁，甚至刮到板。', 'Too close to the plate, the nozzle squashes the plastic or scrapes the plate.', 'ccblob bblow'),
    'fd.plate': link('causes', 'plate', 'bed', '每种板要的温度和高度不同，软件里选错，就粘不住。', 'Each plate needs its own temperature and height. With the wrong one chosen, nothing sticks.', 'bbstick'),
    'fd.profile': link('causes', 'spool', 'nozzle', '耗材选错，温度就不对，第一层粘不牢。', 'With the wrong filament chosen, the temperature is wrong and the first layer does not hold.', 'ccblob'),
    'fd.grease': link('causes', 'plate', 'plate', '手上的油留在板上，料就抓不住。', 'Grease from your fingers keeps the plastic from gripping.', 'ccblob e3first bbwash'),
    'fd.zoff': link('causes', 'screen', 'nozzle', '补偿差一点点，第一层就会粘不牢，或被压扁。', 'If the compensation is slightly off, the first layer lets go or gets squashed.', 'e3first'),
    'fd.retract': link('causes', 'extruder', 'extruder', '回抽太快，齿轮会打滑，发出咔咔声。', 'If retraction is too fast, the gear slips and clicks.', 'e3click'),
    'fd.probe': link('signals', 'head', 'zaxis', '探针不弹出来，就量不到板的高度。', 'If the probe does not come out, the printer cannot measure the bed.', 'e3fault'),
    'fd.pid': link('causes', 'screen', 'hotend', '加热的参数没校准，温度就会忽高忽低。', 'Heating that is not calibrated makes the temperature swing.', 'e3temp'),
    'fd.volt': link('causes', 'power', 'power', '电压开关和墙上的电不一样，一加热就会重启。', 'If the switch does not match the wall power, the printer restarts as soon as it heats.', 'e3restart'),
    'fd.cardonly': link('operates', 'screen', 'nozzle', '这台只从存储卡读文件，卡没插到底就读不到。', 'This printer reads files only from its card, and a loose card is not read.', 'e3fault e3spec'),
    'fd.filename': link('causes', 'screen', 'nozzle', '文件名里有特殊符号，它打不开。', 'It cannot open a file whose name has special characters.', 'e3name e3manual'),
    'fd.fat': link('causes', 'screen', 'screen', '卡的格式不对，或卡坏了，主板就读不到。', 'The board cannot read a card that is worn out or formatted the wrong way.', 'e3card'),
    'fd.guest': link('causes', 'screen', 'screen', '访客网络和设备隔离会挡住打印机。', 'Guest networks and device isolation shut the printer out.', 'p2net'),
    'fd.level': link('causes', 'bed', 'nozzle', '调平不准，喷嘴离板忽远忽近。', 'If leveling is off, the gap between nozzle and plate varies.', 'ccblob p2first e3first bblow bbstick'),
    'fd.brim': link('operates', 'plate', 'plate', '底面小的零件，加裙边才抓得住。', 'A part with a small base needs a brim to hold on.', 'ccblob bbstick'),
    'fd.glue': link('operates', 'plate', 'plate', '板用久了会变滑，薄薄一层固体胶能补回来。', 'A plate gets slippery with use. A thin layer of glue stick makes up for it.', 'ccblob'),
    'fd.scrape': link('causes', 'nozzle', 'plate', '喷嘴贴着板走，会划伤板面。', 'A nozzle dragged along the plate scratches it.', 'ccblob bblow'),
    'fd.debris': link('causes', 'nozzle', 'bed', '喷嘴尖上有残料，量出来的高度就不准。', 'Plastic on the nozzle tip spoils the height measurement.', 'e3first bblow bbhome'),
    'fd.latch': link('causes', 'hotend', 'nozzle', '热端没扣紧，喷嘴的位置就会变。', 'If the hotend is not latched, the nozzle changes its position.', 'p2first bblow'),
    'fd.tangle': link('causes', 'spool', 'extruder', '料盘打结，或管子折得太弯，料就拉不动。', 'A tangled spool or a sharply bent tube holds the filament back.', 'ccextrude c2load bbclogged'),
    'fd.lowblock': link('causes', 'plate', 'nozzle', '喷嘴贴得太紧，料没有地方出来。', 'Pressed tight against the plate, the nozzle has nowhere to put the plastic.', 'bblow'),
    'fd.creep': link('causes', 'lid', 'hotend', '箱子里太热，料在喷嘴上面就软了，会卡住。', 'In a hot chamber the filament softens above the nozzle and jams.', 'c2clog ccextrude'),
    'fd.purge': link('signals', 'extruder', 'nozzle', '手动挤一次，就知道是堵了，还是喷嘴太低。', 'Extruding by hand shows whether it is blocked or the nozzle is only too low.', 'ccextrude c2unclog p2clog bbunclog'),
    'fd.needle': link('operates', 'nozzle', 'nozzle', '热的时候用通针，能把孔里的残料顶开。', 'A needle pushed through while hot clears what is stuck in the hole.', 'ccextrude c2unclog p2unclog bbunclog'),
    'fd.cold': link('operates', 'hotend', 'nozzle', '料半软时拉出来，会把脏东西一起带走。', 'Pulled out while half soft, the filament takes the dirt with it.', 'c2unclog p2unclog bbunclog'),
    'fd.damp': link('causes', 'spool', 'nozzle', '受潮的料一加热就冒水汽，会拉丝、起泡、挤不匀。', 'Damp filament gives off steam when heated, which causes strings, bubbles and uneven lines.', 'bbdry bbquality'),
    'fd.hotstring': link('causes', 'nozzle', 'nozzle', '喷嘴太热，料会自己往下流，拉出丝来。', 'Too hot, the plastic runs out by itself and leaves strings.', 'bbquality'),
    'fd.travel': link('causes', 'head', 'nozzle', '喷头空走的路太长，路上就会挂丝。', 'Long moves through the air leave strings on the way.', 'bbquality'),
    'fd.blobcause': link('causes', 'plate', 'head', '零件掉了，机器还在挤，料就裹到喷头上。', 'The part comes off, the printer goes on extruding, and the plastic wraps around the tool head.', 'ccblob p2blob bbblob'),
    'fd.blobcold': link('signals', 'hotend', 'head', '裹料后不能加热，多半是里面的细线断了。', 'If it no longer heats after a blob, a thin wire inside is probably broken.', 'ccblob p2blob bbblobcold'),
    'fd.blobheat': link('operates', 'hotend', 'nozzle', '加热到比平时高一点，塑料变软才取得下来。', 'Heated a little above normal, the plastic softens enough to come off.', 'bbblobbox ccblob p2blob bbblob'),
    'fd.blobwire': link('causes', 'head', 'hotend', '硬扯会扯断加热线和测温线。', 'Pulling hard tears the heater and sensor wires.', 'bbblobbox ccblob p2blob bbblob'),
    'fd.shifthit': link('causes', 'nozzle', 'head', '零件翘起来，喷头撞上去，后面就全歪了。', 'When a part curls up, the nozzle hits it and everything above is offset.', 'bbshift'),
    'fd.shiftspeed': link('causes', 'screen', 'belts', '中途突然调快，移动跟不上，就会错层。', 'A sudden jump in speed can be too fast for the motors, and the layers shift.', 'bbshift'),
    'fd.shiftpath': link('causes', 'frame', 'head', '路上有碎料挡着，喷头会被卡偏。', 'Scraps in the way push the tool head off course.', 'ccshift e3axis bbcare'),
    'fd.shiftrail': link('causes', 'belts', 'head', '导轨上有料渣，移动就不顺。', 'Bits of plastic on the rails make the movement rough.', 'e3axis bbcare'),
    'fd.cutter': link('causes', 'head', 'head', '切刀不回弹，或擦嘴的摆臂卡住，喷头会撞上去。', 'If the cutter does not spring back or the wiper arm is stuck, the tool head runs into it.', 'c21231 ccshift'),
    'fd.draft': link('causes', 'frame', 'plate', '冷风一吹，边角先凉先缩，就翘起来。', 'A draft cools and shrinks the corners first, so they lift.', 'bbquality'),
    'fd.brimwarp': link('operates', 'plate', 'plate', '裙边把边角按在板上。', 'A brim holds the corners down.', 'ccblob bbquality'),
    'fd.shrink': link('causes', 'spool', 'plate', 'ABS、ASA、PC 和尼龙冷却时收缩大，大件最容易翘。', 'ABS, ASA, PC and nylon shrink a lot as they cool, and large parts lift most.', 'e3spec bbquality'),
    'fd.halfclog': link('causes', 'nozzle', 'nozzle', '喷嘴堵了一半，料会偏向一边，也不匀。', 'A partly blocked nozzle pushes the filament to one side and unevenly.', 'ccextrude bbunclog'),
    'fd.thin': link('causes', 'nozzle', 'nozzle', '温度低或速度太快，料来不及化开，就挤得少。', 'Too cool or too fast, the filament cannot melt in time and too little comes out.', 'bbquality'),
    'fd.profilethin': link('causes', 'spool', 'nozzle', '耗材或喷嘴大小选错，挤出来的量就不对。', 'With the wrong filament or nozzle size chosen, the amount is wrong.', 'ccextrude bbquality'),
    'fd.homehot': link('causes', 'nozzle', 'zaxis', '喷嘴高于 140°C 时，机器会等它降温才归零。', 'Above 140°C at the nozzle, the printer waits for it to cool before homing.', 'bbhome'),
    'fd.homeplate': link('causes', 'plate', 'zaxis', '板没放平，或下面有碎料，测出来的高度就不对。', 'If the plate is not flat, or something lies under it, the height comes out wrong.', 'e3first bbhome'),
    'fd.hometable': link('causes', 'frame', 'zaxis', '桌子晃，或管子拽着喷头，会让它误以为碰到了板。', 'A shaky table, or a tube pulling on the tool head, makes it think it has touched the plate.', 'c2704 bbhome'),
    'fd.homelatch': link('causes', 'hotend', 'zaxis', '热端没装紧，或不是原厂的，调平会失败。', 'Leveling fails with a loose hotend, or one that is not original.', 'bbhome'),
    'fd.limit': link('signals', 'zaxis', 'bed', '热床停不下来，是限位开关没有起作用。', 'A bed that does not stop means the limit switch is not working.', 'c2304 cclimit'),
    'fd.heatwire': link('causes', 'hotend', 'screen', '热端没插好，或加热线坏了，喷头就不热。', 'If the hotend is not seated or its heater wire is broken, the nozzle stays cold.', 'cc103 c2103 e3fault bbnohotend'),
    'fd.bedwire': link('causes', 'bed', 'screen', '热床不热，多半是它的加热线或测温线，要拆开才能查。', 'A cold bed usually means its heater or sensor cable, which can only be checked with the base open.', 'ccindex c2101 e3fault bbbed'),
    'fd.notseated': link('causes', 'hotend', 'nozzle', '机器认不到热端，就不让它加热。', 'If the printer does not detect a hotend, it refuses to heat.', 'bbnohotend'),
    'fd.headcable': link('causes', 'head', 'hotend', '一动才报错，是喷头的连接线里面断了。', 'An error only while moving points to a broken cable to the tool head.', 'c2103 cc103'),
    'fd.room': link('causes', 'frame', 'bed', '房间太冷，热床和喷头都热得慢。', 'In a cold room the bed and nozzle heat slowly.', 'bbminisafe:3 bba1safe:3 bbp1safe:3 ccmanual:5 c2clog bbfaq'),
    'fd.heatstop': link('signals', 'power', 'bed', '加热有问题的打印机，查清楚之前要断电。', 'A printer with a heating fault should stay unplugged until it is checked.', 'bbbed cc103 c2103 e3fault lbl3d'),
    'fd.light': link('signals', 'power', 'power', '开关上的灯不亮，是电没有进来。', 'If the light in the switch is off, no power is coming in.', 'ccscreen c2screen p2power bbpower'),
    'fd.outlet': link('causes', 'power', 'screen', '插座没电，机器就一点反应都没有。', 'With no power at the outlet, nothing happens at all.', 'c2screen e3fault bbpower'),
    'fd.cord': link('causes', 'power', 'power', '电源线坏了也会开不了机，换一根就知道。', 'A bad power cord has the same effect, and swapping it settles that.', 'p2power c2screen bbpower'),
    'fd.inside': link('causes', 'power', 'screen', '里面的电源和主板带电，不能自己开着机查。', 'The power supply and board inside carry mains voltage and must not be checked while on.', 'ccscreen c2screen p2power e3restart bbpower'),
    'fd.band': link('causes', 'screen', 'screen', '这台打印机只收得到 2.4 GHz 的 Wi-Fi。', 'The printer only receives 2.4 GHz Wi-Fi.', 'bbp1quick:14 bbwifi'),
    'fd.lan': link('causes', 'screen', 'screen', '打印机和电脑不在同一个网络里，软件就找不到它。', 'If printer and computer are on different networks, the app cannot find it.', 'ccnet c2net p2net bbwifi'),
    'fd.range': link('causes', 'frame', 'screen', '离路由器太远，信号不够。', 'Too far from the router, the signal is too weak.', 'p2net bbwifi'),
    'fd.card': link('operates', 'screen', 'nozzle', '文件放在存储卡或 U 盘上，不联网也能打。', 'With the file on a card or USB drive, it prints without a network.', 'ccscreen p2faq c2clog bbminifaq bbfaq')
  });

  const GOOD = { nostick: ['粘住了', 'It sticks now'], squish: ['高度正常了', 'The height is right now'], noflow3d: ['出料正常了', 'Filament flows now'], stringing: ['没有丝了', 'No more strings'], blob: ['好了，正常打印', 'It prints normally'], layershift: ['不错层了', 'No more shift'], warp: ['不翘了', 'It stays flat now'], gaps: ['没有缝了', 'No more gaps'], homing: ['能归零了', 'It homes now'], noheat3d: ['能加热了', 'It heats now'], nopower3d: ['能开机了', 'It turns on now'], offline: ['连上了', 'It is connected'] };
  const BAD = { nostick: ['还是粘不住', 'Still loose'], squish: ['还是太低', 'Still too low'], noflow3d: ['还是不出料', 'Still nothing'], stringing: ['还有丝', 'Still strings'], blob: ['又裹料了', 'It happened again'], layershift: ['还是错层', 'Still shifts'], warp: ['还是翘', 'Still lifts'], gaps: ['还有缝', 'Still gaps'], homing: ['还是失败', 'Still fails'], noheat3d: ['还是不热', 'Still cold'], nopower3d: ['还是没反应', 'Still nothing'], offline: ['还是连不上', 'Still not connected'] };
  const PLATE = ['plate', '问题在这里', 'The problem shows here'], TIP = ['nozzle', '看喷嘴这里', 'Look at the nozzle'];
  const SEEN = { nostick: PLATE, squish: TIP, noflow3d: TIP, stringing: TIP, blob: ['head', '料裹在这里', 'The plastic is here'], layershift: ['belts', '这里带着喷头移动', 'This moves the tool head'], warp: PLATE, gaps: TIP, homing: ['zaxis', '这里管上下', 'This sets the height'], noheat3d: ['screen', '温度显示在这里', 'The temperatures show here'], nopower3d: ['screen', '没有反应', 'No response here'], offline: ['screen', '在这里看', 'Look here'] };
  // What was behind the problem when a step solves it.
  const FOUND = {
    'fd.plate': ['软件里选错了打印板', 'the wrong plate chosen in the slicer'], 'fd.profile': ['软件里选错了耗材', 'the wrong filament chosen in the slicer'], 'fd.grease': ['板上有油', 'grease on the plate'], 'fd.level': ['调平不准', 'leveling that was off'], 'fd.brim': ['底面太小，抓不住', 'a base too small to hold on'], 'fd.glue': ['板用久了，不够粘', 'a worn plate'],
    'fd.debris': ['喷嘴尖上有残料', 'plastic on the nozzle tip'], 'fd.latch': ['热端没扣紧', 'a hotend that was not latched'], 'fd.tangle': ['料盘打结，或管子太弯', 'a tangled spool or a bent tube'], 'fd.creep': ['箱子里太热', 'a chamber that was too hot'], 'fd.needle': ['喷嘴里有残料', 'residue in the nozzle'], 'fd.cold': ['喷嘴里有残料', 'residue in the nozzle'],
    'fd.damp': ['耗材受潮', 'damp filament'], 'fd.hotstring': ['喷嘴太热', 'a nozzle that was too hot'], 'fd.travel': ['喷头空走太长', 'long moves through the air'], 'fd.blobcause': ['零件没粘牢，掉了下来', 'a part that came off the plate'],
    'fd.shiftspeed': ['速度变得太快', 'a speed that was too high'], 'fd.shiftpath': ['移动的路被挡住', 'something in the way of the movement'], 'fd.cutter': ['切刀或摆臂卡住了', 'a stuck cutter or wiper arm'], 'fd.draft': ['风吹凉了边角', 'a draft on the corners'], 'fd.brimwarp': ['边角抓不住板', 'corners that could not hold on'], 'fd.shrink': ['这种料收缩太大', 'a filament that shrinks a lot'],
    'fd.thin': ['温度太低，或速度太快', 'too little heat or too much speed'], 'fd.profilethin': ['软件里选错了耗材或喷嘴', 'the wrong filament or nozzle chosen in the slicer'], 'fd.homehot': ['喷嘴还太热，在等降温', 'a nozzle that was still too hot'], 'fd.homeplate': ['板没放平，或有碎料', 'a plate that was not flat, or scraps on it'], 'fd.hometable': ['桌子在晃，或管子拽着喷头', 'a shaky table or a tight tube'], 'fd.homelatch': ['热端没装到位', 'a hotend that was not fully in'],
    'fd.notseated': ['热端没装到位', 'a hotend that was not fully in'], 'fd.room': ['房间太冷', 'a cold room'], 'fd.outlet': ['插座没有电', 'an outlet without power'], 'fd.cord': ['电源线坏了', 'a bad power cord'], 'fd.band': ['连到了 5 GHz 的网络', 'a 5 GHz network'], 'fd.lan': ['不在同一个网络里', 'devices on different networks'], 'fd.range': ['离路由器太远', 'a router too far away'], 'fd.card': ['先用存储卡打印', 'printing from a card for now'], 'fd.zoff': ['Z 轴补偿差了一点', 'a Z compensation that was slightly off'], 'fd.retract': ['回抽太快', 'retraction that was too fast'], 'fd.probe': ['探针卡了一下', 'a probe that had stuck'], 'fd.pid': ['温度没有校准', 'heating that was not calibrated'], 'fd.volt': ['电压开关拨错了', 'a voltage switch in the wrong position'], 'fd.cardonly': ['卡没插到底', 'a card that was not fully in'], 'fd.filename': ['文件名里有特殊符号', 'special characters in the file name'], 'fd.fat': ['存储卡的格式不对，或卡坏了', 'a card that was worn out or in the wrong format'], 'fd.guest': ['路由器挡住了打印机', 'a router that shut the printer out']
  };
  const LEFT = { nostick: ['打印板用坏了，或这卷料有问题', 'a worn plate or a bad spool'], squish: ['喷头或热床的位置', 'the position of the tool head or the bed'], noflow3d: ['喷嘴堵死，或挤出机里有断料', 'a fully blocked nozzle, or broken filament in the extruder'], layershift: ['皮带、电机或轴承', 'a belt, a motor or a bearing'], homing: ['喷头里的感应器', 'the sensor in the tool head'] };
  const FLOW = guided => F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT });
  F.add(FLOW(A.PRINT.GUIDED));
  // No model chosen: the same checks, resting on general reasons only. manual is empty, because no maker's page is this printer's own.
  for (const [key, [, f]] of Object.entries(FLOW(A.PRINT.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  // An answer names the pages its own steps rest on.
  const pages = f => F.sourcesOf(f);
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = pages(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = pages(F.COMMON[e.id]);
  // An answer counts as this printer's own only when one of those pages is about it.
  for (const m of A.MODELS) for (const e of m.kb) if (!e.src.some(k => A.PRINT.V[m.fam].own.includes(k))) e.own = 0;
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
