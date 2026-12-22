// How parts, signals and symptoms are linked. A guided check may only look at a part if a link here says why, and the page shows
// that sentence with its source. This file states facts about machines; what the reader answers never changes it.
(function (root) {
  // type: causes = can lead to the symptom (never the reverse: the symptom does not prove the cause), signals = what a light or
  // reading means, supplies = what feeds what, part_of = what is fitted to what, near = where to find something.
  // from / to are part ids. at = the manual page for each source that says so. general = a source about machines in general, no page.
  // checked = the day the sentence was compared with those pages. Without it the link is not shown and no check can use it.
  // tech = the day a technician confirmed it. None so far.
  const D = '2026-12-22', link = (type, from, to, zh, en, at, more) => Object.assign({ type, from, to, zh, en, at, checked: D, tech: null }, more);
  const LINKS = {
    'noflow.tank': link('causes', 'tank', 'group', '水箱空了或没压到底，冲煮头就没有水。', 'An empty or badly seated tank leaves the group head without water.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27, BES920: 27, go: 34 }),
    'noflow.empty': link('causes', 'tank', 'group', '水箱没水，冲煮头就不出水。', 'With no water in the tank, the group head stays dry.', { e24: 24, anna: 14 }),
    'noflow.air': link('causes', 'pump', 'group', '水泵里有气泡时，可能暂时抽不上水。', 'An air bubble can keep the pump from drawing water for a while.', { e24: 17 }),
    'noflow.boiler': link('causes', 'boiler', 'group', '打完蒸汽，锅炉可能空了，冲煮头就不出水。', 'Steaming can empty the boiler and leave the group head dry.', { go: 34 }),
    'noflow.refill': link('supplies', 'boiler', 'group', '打完蒸汽后要补水，机器里的水路才能恢复。', 'After steaming, the machine needs refilling to get its water path back.', { anna: 12 }),
    'noflow.gauge': link('signals', 'gauge', 'group', '不出咖啡时，压力表在 0，先查水箱和蒸汽开关；超过 14 bar，先查咖啡粉。', 'When no coffee comes out, 0 on the gauge points to the tank or the steam switch, and above 14 bar points to the coffee.', { anna: 14 }),
    'noflow.mode': link('causes', 'panel', 'group', '蒸汽开关还开着，就不出咖啡。', 'No coffee comes out while the steam switch is still on.', { anna: 14 }),
    'noflow.grind': link('causes', 'porta', 'group', '粉太细或压得太紧，水就不容易通过。', 'Coffee ground too fine or pressed too hard holds the water back.', { e24: 24, anna: 14, go: 34 }),
    'noflow.dirty': link('causes', 'gasket', 'group', '分水网脏了，也会让咖啡出不来。', 'A dirty shower screen can also stop the coffee.', { e24: 24 }),
    'noflow.flash': link('signals', 'panel', 'tank', '按键灯快速闪 6 下，表示机器没检测到水箱里的水。', 'Six quick flashes mean the machine detects no water in the tank.', { BES450: 10 }),
    'noflow.heat': link('causes', 'boiler', 'group', '还没热好时，冲煮头可能不出水。', 'Before it has heated up, the group head may stay dry.', { BES870: 28, BES920: 27 }),
    'noflow.coffee': link('causes', 'porta', 'group', '粉太细、太多，或粉碗堵了，水就过不去。', 'Coffee that is too fine or too much, or a blocked basket, holds the water back.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27, BES920: 28 }),
    'noflow.split': link('supplies', 'tank', 'group', '热水和冲煮头都用水箱里的水。比较两边能缩小范围，但不能确定是哪个零件坏了。', 'Hot water and the group head both draw on the tank. Comparing them narrows things down but does not prove which part failed.', {}, { general: 'flow' }),
    'noflow.screen': link('part_of', 'gasket', 'group', '分水网装在冲煮头里，会沾上咖啡渣。', 'The shower screen sits in the group head and collects coffee grounds.', { BES450: 16, BES500: 17, BES870: 26, BES878: 22, BES920: 24 }),
    'noflow.scale': link('causes', 'boiler', 'group', '该除垢却没除，也会让冲煮头不出水。', 'Overdue descaling can also stop water at the group head.', { BES450: 18, BES500: 18, BES870: 28, BES878: 23, BES880: 27 }),
    'steam.milk': link('causes', 'wand', 'wand', '蒸汽有力，奶泡也会受牛奶和喷嘴位置影响。', 'Even with strong steam, the milk and the position of the tip affect the foam.', { BES450: 12, BES500: 13, BES870: 20, BES878: 17, BES880: 21, BES920: 21, e24: 24 }),
    'steam.tank': link('causes', 'tank', 'wand', '水箱空了或没装到位，蒸汽会变小或没有。', 'An empty or badly seated tank can leave you with little or no steam.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28 }),
    'steam.empty': link('causes', 'tank', 'wand', '水箱没水，就不会有蒸汽。', 'With no water in the tank there is no steam.', { silvia: 15, anna: 14 }),
    'steam.boiler': link('causes', 'boiler', 'wand', '打蒸汽会用掉锅炉里的水。锅炉空了，就没有蒸汽。', 'Steaming uses up the water in the boiler. Once it is empty, there is no steam.', { e24: 19, go: 34 }),
    'steam.heat': link('causes', 'boiler', 'wand', '机器没热到位，蒸汽会很小或没有。', 'Until the machine is hot enough, steam is weak or missing.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28 }),
    'steam.ready': link('signals', 'boiler', 'wand', '机器要先加热到蒸汽温度，才能打蒸汽。', 'The machine has to reach steam temperature before you use the wand.', { BES920: 27, e24: 19, silvia: 10, anna: 12, go: 29 }),
    'steam.rest': link('causes', 'boiler', 'wand', '连续冲煮或打奶后，蒸汽压力会暂时变低。', 'After a lot of brewing or steaming, steam pressure drops for a while.', { rockettca: 68 }),
    'steam.tip': link('causes', 'wand', 'wand', '喷嘴的小孔堵了，蒸汽就会变弱。', 'Blocked holes in the tip make the steam weak.', { BES450: 16, BES500: 16, BES870: 26, BES878: 22, BES880: 25, BES920: 24, e24: 24, silvia: 15, anna: 14, go: 34, rockettca: 68 }),
    'steam.tool': link('near', 'tank', 'wand', '清洁工具放在水箱下面。', 'The cleaning tool is kept under the water tank.', { BES450: 16, BES500: 16 }),
    'steam.scale': link('causes', 'boiler', 'wand', '该除垢却没除，蒸汽也会变弱。', 'Overdue descaling can also weaken the steam.', { BES450: 19, BES500: 19, BES870: 30, BES878: 24, BES880: 28 })
  };
  // What a link says for one manual: the sentence, the source key and the page. Null = not checked, or that manual does not say it.
  function link4(id, manual, links = LINKS) {
    const r = links[id]; if (!r || !r.checked) return null;
    if (r.at[manual]) return { id, type: r.type, from: r.from, to: r.to, text: [r.zh, r.en], src: manual, page: r.at[manual] };
    return r.general ? { id, type: r.type, from: r.from, to: r.to, text: [r.zh, r.en], src: r.general, page: null } : null;
  }
  const api = { LINKS, TYPES: ['causes', 'signals', 'supplies', 'part_of', 'near'], link4 };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasLinks = api;
})(typeof self !== 'undefined' ? self : this);
