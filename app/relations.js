// How parts, signals and symptoms are linked. A guided check may only look at a part if a link here says why, and the page shows
// that sentence with its source. This file states facts about machines; what the reader answers never changes it.
(function (root) {
  // type: causes = can lead to the symptom (never the reverse: the symptom does not prove the cause), signals = what a light, sound or
  // reading means, operates = what makes what work, supplies = what feeds what, part_of = what is fitted to what, near = where to find something.
  // from / to are part ids. at = the manual page for each source that says so. general = a source about machines in general, no page.
  // A page is a number or a range. '§10' = a section, for copies without page numbers. 'web' = a web page. ['key'] = the source with that key, a web page of the same manual.
  // checked = the day the sentence was compared with those pages. Without it the link is not shown and no check can use it.
  // tech = the day a technician confirmed it. None so far.
  const D = '2026-12-22', link = (type, from, to, zh, en, at, more) => Object.assign({ type, from, to, zh, en, at, checked: D, tech: null }, more);
  const LINKS = {
    'noflow.tank': link('causes', 'tank', 'group', '水箱空了或没压到底，冲煮头就没有水。', 'An empty or badly seated tank leaves the group head without water.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27, BES920: 27, go: 34, arte: '§10' }),
    'noflow.empty': link('causes', 'tank', 'group', '水箱没水，冲煮头就不出水。', 'With no water in the tank, the group head stays dry.', { e24: 24, anna: 14, stilosaman: 12 }),
    'noflow.air': link('causes', 'pump', 'group', '水泵里有气泡时，可能暂时抽不上水。', 'An air bubble can keep the pump from drawing water for a while.', { e24: 17 }),
    'noflow.boiler': link('causes', 'boiler', 'group', '打完蒸汽，锅炉可能空了，冲煮头就不出水。', 'Steaming can empty the boiler and leave the group head dry.', { go: 34 }),
    'noflow.refill': link('supplies', 'boiler', 'group', '打完蒸汽后要补水，机器里的水路才能恢复。', 'After steaming, the machine needs refilling to get its water path back.', { anna: 12 }),
    'noflow.gauge': link('signals', 'gauge', 'group', '不出咖啡时，压力表在 0，先查水箱和蒸汽开关；超过 14 bar，先查咖啡粉。', 'When no coffee comes out, 0 on the gauge points to the tank or the steam switch, and above 14 bar points to the coffee.', { anna: 14 }),
    'noflow.mode': link('causes', 'panel', 'group', '蒸汽开关还开着，就不出咖啡。', 'No coffee comes out while the steam switch is still on.', { anna: 14 }),
    'noflow.grind': link('causes', 'porta', 'group', '粉太细或压得太紧，水就不容易通过。', 'Coffee ground too fine or pressed too hard holds the water back.', { e24: 24, anna: 14, go: 34, maraxext: 22, biancaext: 28, mini: 27, kes6403: 14 }),
    'noflow.dirty': link('causes', 'gasket', 'group', '分水网脏了，也会让咖啡出不来。', 'A dirty shower screen can also stop the coffee.', { e24: 24 }),
    'noflow.flash': link('signals', 'panel', 'tank', '按键灯快速闪 6 下，表示机器没检测到水箱里的水。', 'Six quick flashes mean the machine detects no water in the tank.', { BES450: 10 }),
    'noflow.heat': link('causes', 'boiler', 'group', '还没热好时，冲煮头可能不出水。', 'Before it has heated up, the group head may stay dry.', { BES870: 28, BES920: 27 }),
    'noflow.coffee': link('causes', 'porta', 'group', '粉太细、太多，或粉碗堵了，水就过不去。', 'Coffee that is too fine or too much, or a blocked basket, holds the water back.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27, BES920: 28, stilosaman: 13, arte: '§10', kes6551: '15–16' }),
    'noflow.split': link('supplies', 'tank', 'group', '热水和冲煮头都用水箱里的水。比较两边能缩小范围，但不能确定是哪个零件坏了。', 'Hot water and the group head both draw on the tank. Comparing them narrows things down but does not prove which part failed.', {}, { general: 'flow' }),
    'noflow.screen': link('part_of', 'gasket', 'group', '分水网装在冲煮头里，会沾上咖啡渣。', 'The shower screen sits in the group head and collects coffee grounds.', { BES450: 16, BES500: 17, BES870: 26, BES878: 22, BES920: 24 }),
    'noflow.scale': link('causes', 'boiler', 'group', '该除垢却没除，也会让冲煮头不出水。', 'Overdue descaling can also stop water at the group head.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27, stilosaman: 12, arte: '§10', kes6403: 14, kes6551: '15–16' }),
    'noflow.light': link('signals', 'panel', 'tank', '水箱灯或缺水灯报警，表示水箱空了或没装好。', 'A tank or no-water light warning means the tank is empty or not fitted properly.', { maraxext: 21, arte: '§2', kes6403: 15, kes6551: 18 }),
    'noflow.low': link('signals', 'panel', 'tank', '缺水提示出现，表示水箱没水了。', 'The low-water warning means the tank is empty.', { biancaext: 29, mini: 20 }),
    'noflow.basket': link('causes', 'porta', 'group', '粉碗脏了或小孔堵了，咖啡就很难流出来。', 'A dirty basket or blocked holes hold the coffee back.', { stilosaman: 12, arte: '§10', kes6403: 14 }),
    'noflow.oils': link('causes', 'group', 'group', '冲煮头堵了，咖啡就出不来，或只滴几滴。', 'A clogged group head stops the coffee or lets only drops through.', { maraxext: 22, biancaext: 28 }),
    'noflow.blind': link('signals', 'gauge', 'group', '装上盲碗后压力能到 9 bar，说明机器工作正常。', 'If the gauge reaches 9 bar with the blind basket in, the machine itself is working.', { maraxext: 22 }),
    'noflow.paddle': link('causes', 'group', 'group', '冲煮头上的木拨片要推到最右，水才能通过。', 'The paddle on the group has to be fully to the right for water to pass.', { biancaext: 26 }),
    'noflow.dry': link('causes', 'pump', 'group', '水泵里没有水，就抽不上水，要先给它灌水。', 'A pump that has run dry cannot draw water until it is primed.', { kes6551: 19 }),
    'noflow.circuit': link('signals', 'panel', 'boiler', '只有 OK 灯亮着，表示机器里的水路空了，要先补水。', 'When OK is the only light on, the water path inside is empty and needs filling.', { arte: '§10' }),
    'noflow.wand': link('causes', 'wand', 'panel', '蒸汽棒堵了，水箱灯也会一直闪。', 'A blocked steam wand can also keep the water light blinking.', { kes6403: 15 }),
    'steam.milk': link('causes', 'wand', 'wand', '蒸汽有力，奶泡也会受牛奶和喷嘴位置影响。', 'Even with strong steam, the milk and the position of the tip affect the foam.', { BES450: 12, BES500: 13, BES870: 20, BES878: 17, BES880: 21, BES920: 21, e24: 24, kes6403: 8 }),
    'steam.tank': link('causes', 'tank', 'wand', '水箱空了或没装到位，蒸汽会变小或没有。', 'An empty or badly seated tank can leave you with little or no steam.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28 }),
    'steam.empty': link('causes', 'tank', 'wand', '水箱没水，就不会有蒸汽。', 'With no water in the tank there is no steam.', { silvia: 15, anna: 14, kes6551: 17 }),
    'steam.boiler': link('causes', 'boiler', 'wand', '打蒸汽会用掉锅炉里的水。锅炉空了，就没有蒸汽。', 'Steaming uses up the water in the boiler. Once it is empty, there is no steam.', { e24: 19, go: 34 }),
    'steam.heat': link('causes', 'boiler', 'wand', '机器没热到位，蒸汽会很小或没有。', 'Until the machine is hot enough, steam is weak or missing.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28, kes6403: 14 }),
    'steam.ready': link('signals', 'boiler', 'wand', '机器要先加热到蒸汽温度，才能打蒸汽。', 'The machine has to reach steam temperature before you use the wand.', { BES920: 27, e24: 19, silvia: 10, anna: 12, go: 29, stilosaman: 9, dedicags: '5–6', kes6551: 10 }),
    'steam.rest': link('causes', 'boiler', 'wand', '连续冲煮或打奶后，蒸汽压力会暂时变低。', 'After a lot of brewing or steaming, steam pressure drops for a while.', { rockettca: 68 }),
    'steam.tip': link('causes', 'wand', 'wand', '喷嘴的小孔堵了，蒸汽就会变弱。', 'Blocked holes in the tip make the steam weak.', { BES450: 16, BES500: 16, BES870: 26, BES878: 22, BES880: 25, BES920: 24, e24: 24, silvia: 15, anna: 14, go: 34, rockettca: 68, maraxext: 23, biancaext: 28, mini: 27, kes6403: 14, kes6551: 17 }),
    'steam.tool': link('near', 'tank', 'wand', '清洁工具放在水箱下面。', 'The cleaning tool is kept under the water tank.', { BES450: 16, BES500: 16 }),
    'steam.scale': link('causes', 'boiler', 'wand', '该除垢却没除，蒸汽也会变弱。', 'Overdue descaling can also weaken the steam.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28, kes6403: 14, kes6551: 17 }),
    'steam.cold': link('causes', 'wand', 'wand', '牛奶不够凉，奶泡就打不好。', 'Milk that is not cold enough will not foam well.', { stilosaman: 13, dedicags: '7–8', kes6551: 17 }),
    'steam.open': link('causes', 'knob', 'wand', '蒸汽旋钮没开到最大，奶就打不起泡。', 'Milk will not froth if the steam dial is not fully open.', { dlfroth: 'web' }),
    'steam.pick': link('causes', 'panel', 'wand', '没有选蒸汽功能，奶就打不起泡。', 'Milk will not froth if the steam function is not selected.', { dlfroth: 'web' }),
    'steam.dirty': link('causes', 'wand', 'wand', '喷嘴上有干掉的牛奶，奶就打不起泡。', 'Dried milk on the nozzle stops the milk from frothing.', { stilosaman: 13, dlfroth: 'web' }),
    'steam.gauge': link('signals', 'gauge', 'wand', '蒸汽压力表没有压力，就没有蒸汽。有压力却没蒸汽，先查喷嘴。', 'No pressure on the steam gauge means no steam. Pressure but no steam points to the tip.', { maraxext: 23 }),
    'steam.press': link('signals', 'gauge', 'wand', '左边的压力表显示蒸汽锅炉的压力，出厂时约 2 bar。', 'The left gauge shows the steam boiler pressure, about 2 bar as set at the factory.', { mini: 24 }),
    'steam.warm': link('signals', 'gauge', 'boiler', '屏幕显示“Ok”，压力表约 1–1.2 bar，才算热好。', 'It is hot once the display says "Ok" and the gauge reads about 1–1.2 bar.', { biancaext: 16 }),
    'steam.lamp': link('signals', 'panel', 'boiler', '红灯一直亮，表示机器热好了。', 'A steady red light means the machine is hot.', { mini: 25 }),
    'steam.off': link('causes', 'panel', 'wand', '蒸汽锅炉可以在设置里关掉。关了就没有蒸汽。', 'The steam boiler can be switched off in the settings. With it off, there is no steam.', { biancaext: 19 }),
    // Leaks. leak.power and leak.inside say why to stop, not what is broken.
    'leak.power': link('signals', 'power', 'power', '电源线和插头不能沾水，否则可能触电。', 'The cord and plug must stay dry, or you could get a shock.', { BES450: 17, BES500: 17, BES870: 27, BES878: 22, BES880: 25, kes6551: 3, rockettca: 44 }),
    'leak.inside': link('signals', 'shell', 'tray', '接水盘外面有水，就要先关机、拔电，再找是哪里漏。', 'Water outside the drip tray means switching off and unplugging before you look for the leak.', {}, { general: 'tray' }),
    'leak.seat': link('causes', 'porta', 'gasket', '手柄没有拧到位，咖啡就会从边上漏出来。', 'If the portafilter is not turned fully into place, coffee leaks out around the edge.', { BES450: 18, BES500: 19, BES870: 29, BES878: 24, BES880: 28, BES920: 30, e24: 24, anna: 14, mini: 27, kes6403: 14, kes6551: 15, dlarteleak: 'web', profcare: 'web' }),
    'leak.rim': link('causes', 'porta', 'gasket', '粉碗边上有咖啡粉，就压不严。', 'Coffee on the rim of the basket keeps it from sealing.', { BES450: 18, BES500: 19, BES870: 29, BES878: 24, BES880: 28, BES920: 30, e24: 24, anna: 14, mini: 27, kes6403: 14 }),
    'leak.dose': link('causes', 'porta', 'gasket', '粉放得太多，咖啡会从手柄边上漏出来。', 'Too much coffee in the basket makes it leak around the edge.', { BES450: 18, BES500: 19, BES870: 29, BES878: 24, BES880: 28, BES920: 30, anna: 14, kes6403: 14, kes6551: 15, dlstileak: 'web', dldedleak: 'web' }),
    'leak.fine': link('causes', 'porta', 'gasket', '咖啡粉太细，也会从手柄边上漏出来。', 'Coffee ground too fine can also leak around the edge.', { kes6551: 15 }),
    'leak.damp': link('causes', 'porta', 'gasket', '粉碗边或手柄的卡脚是湿的，手柄就容易松。', 'A wet basket rim or wet lugs let the portafilter slip loose.', { BES920: 30 }),
    'leak.dirty': link('causes', 'gasket', 'group', '密封圈脏了，手柄边上就会漏。', 'A dirty gasket lets water out around the portafilter.', { e24: 24, anna: 14, mini: 27 }),
    'leak.worn': link('causes', 'gasket', 'group', '密封圈用久了会变硬、磨损，水就从手柄边上漏出来。', 'The gasket hardens and wears with use, and then water leaks around the portafilter.', { BES870: 29, BES880: 28, anna: 14, mini: 27, rockettca: 67, profcare: 'web' }, { general: 'gasket' }),
    'leak.tank': link('causes', 'tank', 'shell', '水箱没压到底，就会漏水。', 'A tank that is not pushed fully into place leaks.', { BES450: 19, BES500: 20, BES870: 32, BES878: 25, BES880: 29, kes6551: 16 }),
    'leak.own': link('signals', 'tray', 'tray', '机器用完会自己往接水盘排水，这是正常的。接水盘满了或没推到底，水就会流到外面。', 'The machine drains some water into the drip tray after use, which is normal. If the tray is full or not pushed in, that water ends up outside.', { BES500: 20, BES870: 32, BES880: 29, kes6551: 16 }),
    'leak.tray': link('causes', 'tray', 'shell', '接水盘没推到底，水会流进底座前面，再流到机器外面。', 'If the drip tray is not pushed fully in, water runs into the front of the base and out of the machine.', { rockettca: 65 }),
    'leak.full': link('supplies', 'group', 'tray', '冲煮和冲洗的水会流进接水盘，所以每天都要倒。', 'Water from brewing and rinsing collects in the drip tray, so it needs emptying every day.', {}, { general: 'tray' }),
    'leak.purge': link('causes', 'wand', 'shell', '手动冲洗蒸汽棒会喷出水。没对准接水盘，水就落在台面上。', 'Flushing the wand by hand lets out water. If it is not over the drip tray, that water lands on the counter.', { BES450: 19 }),
    // Cars that will not start. See cars-flows.js.
    'nostart.turn': link('signals', 'engine', 'battery', '发动机不转或转得很慢，先查钥匙和电瓶。转得动却着不了，先查燃油。', 'If the engine does not turn, or turns slowly, look at the key and the battery first. If it turns but does not start, look at the fuel.', { camry: 557, rav4: 470, corolla: 354, lexrx: 508, tacoma: 602, mdx: 696, crv: ['hcheck'], civic: ['civcheck'], accord: ['acccheck'], sportage: ['kturn'] }),
    'nostart.click': link('signals', 'battery', 'engine', '启动时快速咔哒响，多半是电瓶电量不足。', 'Rapid clicking usually means the battery is low on charge.', {}, { general: 'aaa' }),
    'nostart.park': link('operates', 'dash', 'engine', '挂好挡、踩住刹车，按启动键才会启动。', 'The start button only starts the engine with the right gear selected and the brake pressed.', { camry: 211, rav4: 204, corolla: 133, lexrx: 194, tacoma: 210, elantra: 297, tucson: '4-25', gv70: 312, mdx: 443, crv: ['hstart'], civic: ['civstart'], accord: ['accstart'], sportage: ['kstart'], jeepl: 133, durango: 88, pacifica: 121, ramom: 117, explorer: 172, nautilus: 185, f150om: 246, rogue: '5-17', sentra: '5-14', qx60: '5-16', outlander: '6-12', cx5: '4-9', outback: 311, glc: 170, mini: 105, silvom: 217, sierraom: 221, xt5om: 194, encom: 195 }),
    'nostart.key': link('causes', 'key', 'engine', '车没认出钥匙，发动机就不会启动。这时有备用的启动办法。', 'If the car does not detect the key, the engine will not start. There is a backup way to start it.', { camry: 560, rav4: 473, corolla: 357, lexrx: 511, tacoma: 605, elantra: 155, tucson: '5-12', gv70: 155, mdx: 697, crv: ['hweak'], civic: ['civweak'], accord: ['accweak'], sportage: ['ksmart'], jeepl: 40, durango: 17, pacifica: 23, ramom: 22, explorer: 170, nautilus: 183, f150om: 243, rogue: '5-16', sentra: '5-13', qx60: '5-15', outlander: '6-12', cx5: '4-8', outback: 452, glc: 171, mini: 64, silvom: 15, sierraom: 18, xt5om: 12, encom: 13 }),
    'nostart.lights': link('signals', 'dash', 'battery', '灯很暗，或一启动就变暗，说明 12V 电瓶可能没电。', 'Lights that are dim, or that fade as you try to start, point to a flat 12 V battery.', { camry: 557, rav4: 470, corolla: 354, lexrx: 508, tacoma: 602, elantra: 537, tucson: '8-3', gv70: 595, sportage: ['kturn'] }),
    'nostart.jump': link('causes', 'battery', 'engine', '12V 电瓶没电，车就启动不了，可以用外接电源搭电。', 'With a flat 12 V battery the car will not start, but it can be jump-started from another source.', { camry: 562, rav4: 474, corolla: 359, lexrx: 514, tacoma: 606, elantra: 539, tucson: '8-4', gv70: 597, mdx: 700, crv: ['hdead'], civic: ['civdead'], accord: ['accdead'], sportage: ['kjump'], jeepl: 308, durango: 266, pacifica: 254, ramom: 327, explorer: 330, nautilus: 347, f150om: 481, rogue: '6-11', sentra: '6-9', qx60: '6-12', outlander: '7-10', cx5: '7-13', outback: 443, glc: 399, mini: 298, silvom: 409, sierraom: 411, xt5om: 312, encom: 309 }),
    'nostart.hold': link('operates', 'dash', 'engine', '平时的办法启动不了时，手册给了这个应急步骤。', 'The manual gives this emergency step for when the normal way does not work.', { camry: 558, rav4: 471, corolla: 355, lexrx: 509, tacoma: 603, mdx: 698, civic: ['civforce'], accord: ['accforce'] }),
    'nostart.fuel': link('causes', 'fuel', 'engine', '油箱里油不够，车也会打不着。', 'Too little fuel in the tank can also keep the car from starting.', { camry: 557, rav4: 470, corolla: 354, lexrx: 508, tacoma: 602, elantra: 537, tucson: '8-3', gv70: 595, mdx: 696, crv: ['hcheck'], civic: ['civcheck'], accord: ['acccheck'], sportage: ['kfuel'] }, { general: 'aaa' }),
    'nostart.least': link('causes', 'fuel', 'engine', '油用光以后，要加够最低油量才能再启动。', 'After running dry, the tank needs a minimum amount before the engine starts again.', { f150om: 254, explorer: 182, nautilus: 198 }),
    'nostart.flood': link('causes', 'fuel', 'engine', '发动机里汽油太多（俗称“淹缸”），也会着不了。', 'Too much gasoline in the engine (a "flooded" engine) can also keep it from starting.', { camry: 557, rav4: 470, corolla: 354, lexrx: 508, tacoma: 602, jeepl: 135, durango: 90, pacifica: 121, ramom: 118, rogue: '5-17', sentra: '5-14', qx60: '5-16', outlander: '6-13', cx5: '7-16', silvom: 218, sierraom: 222, xt5om: 195, encom: 195 }),
    'nostart.three': link('operates', 'dash', 'engine', '连试三次都没启动，手册要求换成这套步骤。', 'After three failed tries, the manual switches to this procedure.', { explorer: 172, nautilus: 185, f150om: 246 }),
    'nostart.wait': link('operates', 'dash', 'engine', '没启动时，手册要求先停一会儿，再重新启动。', 'If it does not start, the manual asks you to pause before trying again.', { mdx: 444, crv: ['hstart'], civic: ['civstart'], accord: ['accstart'], outback: 311 })
  };
  // What a link says for one manual, or for the first of several that says it: the sentence, the source key and the page.
  // Null = not checked, or none of them says it.
  function link4(id, manual, links = LINKS) {
    const r = links[id], key = r && [].concat(manual).find(m => r.at[m]); if (!r || !r.checked) return null;
    const at = key && r.at[key], web = Array.isArray(at);
    if (at) return { id, type: r.type, from: r.from, to: r.to, text: [r.zh, r.en], src: web ? at[0] : key, page: web || at === 'web' ? null : at };
    return r.general ? { id, type: r.type, from: r.from, to: r.to, text: [r.zh, r.en], src: r.general, page: null } : null;
  }
  const api = { LINKS, TYPES: ['causes', 'signals', 'supplies', 'part_of', 'near', 'operates'], link4 };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasLinks = api;
})(typeof self !== 'undefined' ? self : this);
