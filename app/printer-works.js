// How a printer turns filament into a part and how it keeps its temperature, and what changes when one thing goes wrong. The logic is in works.js,
// the drawing in works-view.js. What happens inside partly comes from a general source, and the page then says so.
(function (root) {
  const node = typeof module !== 'undefined', K = node ? require('./works.js') : root.AtlasWorks, A = node ? require('./printer-models.js') : root.PrinterAtlas;
  if (!A || !A.PRINT) return;
  if (node) require('./printer-flows.js');   // brings in the reasons the simulations rest on
  const fact = (part, zh, en, at, general) => ({ type: 'works', from: part, to: part, part, head: [zh[0], en[0]], zh: zh[1], en: en[1], at: Object.fromEntries((at || '').split(' ').filter(Boolean).map(k => [k, 'web'])), checked: '2026-12-25', general: general || 'fdmhow' });
  const MANUAL = Object.fromEntries(A.MODELS.map(m => [m.id, A.PRINT.V[m.fam].own]));

  const FACTS = {
    'fw.pull': fact('extruder', ['挤出机把料拉进来', '电机带着齿轮咬住料，从料盘上拉下来，再往下推。'], ['The extruder pulls the filament in', 'A motor turns a gear that grips the filament, draws it off the spool and pushes it down.'], ''),
    'fw.melt': fact('hotend', ['热端把料融化', '料走到这里才变软。不同的料要的温度不同。'], ['The hotend melts it', 'Only here does the filament turn soft. Each kind needs its own temperature.'], ''),
    'fw.lay': fact('nozzle', ['喷嘴画出一条细线', '融化的料从小孔出来，贴着下面那一层走。'], ['The nozzle draws a thin line', 'Melted plastic comes out of a small hole and is laid on the layer below.'], ''),
    'fw.first': fact('plate', ['第一层粘在打印板上', '后面每一层都站在它上面。它没粘牢，整个零件都会掉。'], ['The first layer sticks to the plate', 'Every later layer stands on it. If it lets go, the whole part comes off.'], 'bbstick ccblob e3first', 'bbstick'),
    'fw.cool': fact('fan', ['风扇把新的一层吹凉', '塑料变硬，才撑得住上面那一层。'], ['A fan cools the new layer', 'The plastic hardens, so that it can carry the next one.'], ''),
    'fw.up': fact('zaxis', ['升高一层，再来一遍', '电机精确地移动喷头和热床，一层一层叠成零件。'], ['Up one layer, and again', 'Motors move the tool head and the bed precisely, and layer upon layer the part grows.'], ''),
    'fh.power': fact('power', ['电源把墙上的电变成低压电', '机器里的加热、电机和屏幕都用它。'], ['The power supply turns wall power into low voltage', 'Heaters, motors and the screen all run on it.'], ''),
    'fh.set': fact('screen', ['主板知道要多热', '温度跟着你在软件里选的耗材走。'], ['The mainboard knows how hot to go', 'The temperature follows the filament you chose in the slicer.'], ''),
    'fh.heat': fact('hotend', ['喷头里的加热棒发热', '它通电就热，把旁边的金属块烤热。'], ['A heater in the tool head warms up', 'Power makes it hot, and it heats the metal block around it.'], ''),
    'fh.read': fact('hotend', ['测温头一直在量', '它把温度报给主板。不够热就加热，够了就停。'], ['A sensor keeps measuring', 'It reports to the mainboard, which adds heat or stops.'], ''),
    'fh.bed': fact('bed', ['热床也在加热', '零件底下保持温热，边角才不容易翘。'], ['The bed heats too', 'A warm base keeps the corners from lifting.'], ''),
    'fh.fan': fact('fan', ['另一个风扇吹凉热端上半截', '上半截要凉，不然料还没到喷嘴就软了，会卡住。'], ['A second fan cools the top of the hotend', 'It has to stay cool, or the filament softens before the nozzle and jams.'], '')
  };
  const MODES = {
    print: { steps: [['fw.pull'], ['fw.melt'], ['fw.lay'], ['fw.first'], ['fw.cool'], ['fw.up']], box: ['extruder', 'hotend', 'nozzle', 'plate', 'fan', 'move'], lit: [['feed'], ['feed', 'push'], ['feed', 'push', 'melt'], ['feed', 'push', 'melt', 'lay'], ['blow'], ['step']], end: 'plate',
      order: ['spool', 'extruder', 'hotend', 'nozzle', 'plate', 'fan', 'move'], always: ['spool', 'extruder', 'hotend', 'nozzle', 'plate'], flows: { feed: ['spool', 'extruder'], push: ['extruder', 'hotend'], melt: ['hotend', 'nozzle'], lay: ['nozzle', 'plate'], blow: ['fan', 'plate'], step: ['move', 'plate'] } },
    heat: { steps: [['fh.power'], ['fh.set'], ['fh.heat'], ['fh.read'], ['fh.bed'], ['fh.fan']], box: ['power', 'board', 'hotend', 'sensor', 'bed', 'fan'], lit: [['in'], ['in'], ['in', 'warm'], ['in', 'warm', 'sense', 'tell'], ['in', 'plate'], ['cool']], end: 'hotend',
      order: ['power', 'board', 'hotend', 'fan', 'bed', 'sensor'], always: ['power', 'board', 'hotend', 'bed', 'sensor'], flows: { in: ['power', 'board'], warm: ['board', 'hotend'], cool: ['fan', 'hotend'], sense: ['hotend', 'sensor'], tell: ['sensor', 'board'], plate: ['board', 'bed'] } }
  };
  const f = (mode, see, entry) => (box, zh, en, then) => ({ mode, box, name: [zh, en], then: then || {}, signs: [], entry, see });
  const none = f('print', 'none', 'noflow3d'), loose = f('print', 'loose', 'nostick'), thin = f('print', 'thin', 'gaps'), hairs = f('print', 'hairs', 'stringing'), skew = f('print', 'skew', 'layershift'), cold = f('heat', 'cold', 'noheat3d');
  const DRY = ['没有料', 'No filament'], LITTLE = ['料不够', 'Too little'], OFF = ['掉下来', 'Comes loose'], NOT = ['不热', 'Stays cold'];
  const FAULTS = {
    'fd.tangle': none('spool', '料盘打结', 'Tangled spool', { extruder: ['拉不动', 'Held back'], nozzle: DRY }), 'fd.creep': none('hotend', '箱子里太热', 'Chamber too hot', { nozzle: DRY }),
    'fd.grease': loose('plate', '板上有油', 'Grease on the plate', { plate: OFF }), 'fd.plate': loose('plate', '软件里选错了板', 'Wrong plate chosen', { plate: OFF }), 'fd.profile': loose('hotend', '耗材选错了', 'Wrong filament chosen', { plate: OFF }),
    'fd.halfclog': thin('nozzle', '喷嘴堵了一半', 'Half-blocked nozzle', { plate: LITTLE }), 'fd.thin': thin('hotend', '温度低或太快', 'Too cool or too fast', { plate: LITTLE }),
    'fd.damp': hairs('spool', '耗材受潮', 'Damp filament', { nozzle: ['冒泡', 'Bubbles'] }), 'fd.hotstring': hairs('hotend', '喷嘴太热', 'Nozzle too hot', { nozzle: ['往下流', 'Oozes'] }),
    'fd.shifthit': skew('plate', '零件翘起来了', 'Part has lifted', { move: ['撞歪', 'Knocked off'] }), 'fd.shiftspeed': skew('move', '中途突然调快', 'Speed changed midway', { plate: ['歪了', 'Offset'] }),
    'fd.heatwire': cold('hotend', '热端没插好或线坏了', 'Hotend loose or wire broken', { hotend: NOT }), 'fd.bedwire': f('heat', 'coldbed', 'noheat3d')('bed', '热床的线坏了', 'Broken bed wire', { bed: NOT }),
    'fd.outlet': f('heat', 'dead', 'nopower3d')('power', '插座没电', 'Dead outlet', { board: ['没反应', 'Nothing'] })
  };
  const T1 = 8, T2 = 92, C = [2, 130, 258, 386];
  const SCENES = {
    print: { box: { spool: [C[0], T1], extruder: [C[1], T1], hotend: [C[2], T1], nozzle: [C[3], T1], plate: [C[3], T2], fan: [C[2], T2], move: [C[1], T2] },
      flow: { feed: ['cold', 'M76 33H127'], push: ['cold', 'M204 33H255'], melt: ['hot', 'M332 33H383'], lay: ['hot', 'M422 60V89'], blow: ['air', 'M332 117H383'], step: ['signal', 'M166 90V76H398V89'] } },
    heat: { box: { power: [C[0], T1], board: [C[1], T1], hotend: [C[2], T1], fan: [C[3], T1], bed: [C[1], T2], sensor: [C[2], T2] },
      flow: { in: ['power', 'M76 33H127'], warm: ['hot', 'M204 33H255'], cool: ['air', 'M384 33H333'], sense: ['signal', 'M294 60V89'], tell: ['signal', 'M256 104L205 56'], plate: ['hot', 'M150 60V89'] } }
  };
  const SHOW = { spool: 'spool', extruder: 'extruder', hotend: 'hotend', nozzle: 'nozzle', plate: 'plate', fan: 'fan', move: 'belts', power: 'power', board: 'screen', sensor: 'hotend', bed: 'bed' };
  const T = {
    zh: { modes: { print: '怎么打出零件', heat: '温度怎么控制' }, flows: { cold: '硬的料', hot: '热', air: '风', signal: '控制', power: '电' }, box: { spool: '料盘', extruder: '挤出机', hotend: '热端', nozzle: '喷嘴', plate: '打印板', fan: '风扇', move: '移动', power: '电源', board: '主板', sensor: '测温头', bed: '热床' },
      result: { none: '料出不来，或挤出机咔咔响。', loose: '第一层粘不住，零件会掉。', thin: '表面有缝，线条忽粗忽细。', hairs: '零件之间拉出细丝。', skew: '上半截歪到一边。', cold: '喷头不热，屏幕报温度错误。', coldbed: '热床不热，第一层粘不住。', dead: '屏幕不亮，一点反应都没有。' } },
    en: { modes: { print: 'How it prints a part', heat: 'How it keeps its temperature' }, flows: { cold: 'Solid filament', hot: 'Heat', air: 'Air', signal: 'Control', power: 'Power' }, box: { spool: 'Spool', extruder: 'Extruder', hotend: 'Hotend', nozzle: 'Nozzle', plate: 'Plate', fan: 'Fan', move: 'Motion', power: 'Power', board: 'Mainboard', sensor: 'Sensor', bed: 'Heated bed' },
      result: { none: 'No filament comes out, or the extruder clicks.', loose: 'The first layer does not stick and the part comes off.', thin: 'There are gaps, and the lines vary in width.', hairs: 'Thin strings hang between the parts.', skew: 'The top half is offset to one side.', cold: 'The nozzle stays cold and the screen shows a temperature error.', coldbed: 'The bed stays cold and the first layer does not stick.', dead: 'The screen stays dark and nothing happens.' } }
  };
  const api = K.make({ FACTS, MODES, FAULTS, MANUAL, SCENES, SHOW, T, general: true });
  if (node) module.exports = api; else root.PrinterWorks = api;
})(typeof self !== 'undefined' ? self : this);
