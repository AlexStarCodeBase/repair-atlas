// Where the parts people touch sit on each coffee machine: water tank, power switch, steam control and steam wand. Read from the overview drawing in the
// maker's own manual; only the place is taken from it. Left and right are as seen when you stand in front of the machine. The drawings (model.js,
// auto-model.js, pod-model.js) follow this list, and what a manual does not show is called a rough position. Never fill one in from memory.
(function (root) {
  // tank: back = behind the machine, lifted up; top = inside, reached from the top; left = on the left; right = front right, pulled out; under = in the base behind the drip tray.
  // power: where the switch is. knob: sideR, frontR, frontL, leverR. wand (and milk on the automatic ones): R or L. gauge: mid / midR on the panel, the rest lower down. null = the manual does not show it.
  // pad: the keys on the front panel from left to right, a/b = two small ones above each other (nothing before or after the slash = a key no step names).
  // A place read on another page carries that page: ['keysA', 10].
  // [page of the PDF, source key when it is not the model's first one] stands first and covers the whole row.
  const P = {
    bes450: { on: [7], tank: 'back', power: ['keysA', 10], wand: 'R', pad: ['one two water/steam', 10] }, bes500: { on: [6], tank: 'back', power: ['keysB', 9], wand: 'R', pad: 'one two steam /' },
    bes870: { on: [8], tank: 'back', power: 'first', knob: 'sideR', wand: 'R', gauge: 'mid' }, bes878: { on: [7], tank: 'back', power: 'first', knob: 'sideR', wand: 'R' }, bes880: { on: [8], tank: 'back', power: 'first', wand: 'R' },
    bes920: { on: [7], tank: 'back', power: 'first', knob: 'leverR', wand: 'R', tray: 'descale', gauge: 'mid' },
    ec260: { on: [5, 'stilosaman'], tank: 'top', power: 'dial', knob: 'sideR', wand: 'R' }, ec685: { on: [3, 'ec685man'], tank: 'back', power: 'baseR', knob: 'sideR', wand: 'R' }, ec9155: { on: [3], tank: 'back', power: 'sideL', wand: 'R', gauge: 'mid' },
    e24: { on: [2], tank: 'top', power: 'first', knob: 'sideR', wand: 'R' }, silvia: { on: [6], tank: 'top', power: 'mid', knob: 'frontR', wand: 'R' }, anna: { on: [1], tank: 'top', power: 'sideR', knob: 'sideR', wand: 'R', gauge: 'midR' },
    marax: { on: [7], tank: 'top', power: 'lowL', knob: 'frontL', wand: 'L', gauge: 'groupL' }, bianca: { on: [7], tank: 'top', power: 'lowL', knob: 'frontL', wand: 'L', gauge: 'groupLR' },
    go: { on: [23], tank: 'top', power: 'third', knob: 'frontR', wand: 'R', gauge: 'lowL' }, appartamento: { on: [15, 'rockettca'], tank: 'top', power: 'cornerL', knob: 'frontL', wand: 'L', gauge: 'behind' }, mini: { on: [8], tank: ['under', 9], power: 'rearL', knob: 'frontR', wand: 'R', gauge: 'pair' },
    kes6403: { on: [0], tank: null, power: null, wand: null }, kes6551: { on: [5], tank: 'back', power: ['panel', 6], wand: null, gauge: null },
    ep3241: { on: [3], tank: 'right', power: 'first', milk: 'L' }, ep2220: { on: [3], tank: 'right', power: 'first', milk: 'L' }, ep4347: { on: [7], tank: null, power: null, milk: null }, ep5447: { on: [7], tank: null, power: null, milk: null }, ep5544: { on: [4], tank: null, power: null, milk: null }, ecam29043: { on: [3], tank: 'right', power: ['last', 5], milk: 'L' },
    ecam35075: { on: [2], tank: 'right', power: 'both', milk: 'L' }, e8: { on: [8], tank: 'left', power: 'topR', milk: 'R' }, magentaplus: { on: [2], tank: 'topL', power: ['maybe', 6], milk: 'L' },
    kmini: { on: [19], tank: 'fixed', power: 'lidR' }, kminiplus: { on: [2], tank: 'back', power: 'lidR' }, kslim: { on: [3], tank: 'back', power: 'lidR' }, kselect: { on: [3], tank: 'left', power: 'stripR' }, kelite: { on: [2], tank: 'left', power: 'lid' },
    ksupremeplus: { on: [4], tank: 'left', power: 'any' }, vertuoplus: { on: [9], tank: 'back', power: 'head' }, kclassic: { on: [0], tank: null, power: null }, kexpress: { on: [0], tank: null, power: null }, ksupreme: { on: [0], tank: null, power: null }, kduo: { on: [0], tank: null, power: null }, kcafe: { on: [0], tank: null, power: null },
    vertuopop: { on: [6], tank: null, power: 'head' }, citiz: { on: [8], tank: null, power: 'two' }, pixie: { on: [9], tank: null, power: 'two' }, vertuonext: { on: [13], tank: 'back', power: 'head' }, essenzamini: { on: [9], tank: 'back', power: ['two', 10] }
  };
  const WAND = { L: ['在正面左边', 'at the front, on the left'], R: ['在正面右边', 'at the front, on the right'] };
  const WORDS = {
    tank: {
      back: ['在机器背后，往上提出来', 'at the back of the machine; lift it up and out'], top: ['在机器里面靠后，打开顶上的盖子就看到', 'inside, towards the back; open the lid on top to reach it'], topL: ['在左后方，打开顶上左边的盖子往上提', 'at the back left; open the lid on top and lift it out'],
      left: ['在机器左边，往上提出来', 'on the left of the machine; lift it up and out'], right: ['在机器右前方，朝自己拉出来', 'at the front right; pull it out towards you'], under: ['在接水盘后面的底座里。先取下接水盘，再把它往外拉', 'in the base behind the drip tray. Take the drip tray off first, then slide it out'], fixed: ['在机器背后，打开顶上靠后的盖子加水，不能取下', 'at the back; fill it through the lid at the back of the top. It does not come off']
    },
    power: {
      keysA: ['没有单独的开关。同时按“单杯”和“热水”键半秒就是关机', 'There is no separate switch. Press 1 CUP and hot water together for half a second to turn it off'], keysB: ['没有单独的开关。同时按“单杯”和“蒸汽”键就是关机', 'There is no separate switch. Press 1 CUP and STEAM together to turn it off'],
      first: ['开关在正面面板的最左边', 'The switch is at the far left of the front panel'], last: ['开关在面板右上角', 'The switch is at the top right of the panel'], mid: ['开关在正面上方中间，单独一个', 'The switch is on its own at the top middle of the front'], third: ['开关在正面左边一排键的最下面', 'The switch is the lowest of the buttons on the left of the front'],
      dial: ['开关就是正面的大旋钮，转到 ON 是开机', 'The big dial on the front is the switch; turn it to ON'], baseR: ['开关在右侧面靠近底座的地方', 'The switch is on the right side, low down by the base'], sideR: ['开关在右侧面的下半部', 'The switch is on the right side, in the lower half'], sideL: ['开关在左侧面', 'The switch is on the left side'], rearL: ['开关在左侧面最底下，靠后', 'The switch is on the left side, at the bottom towards the back'],
      lowL: ['开关在正面，冲煮头的左下方', 'The switch is on the front, below and left of the group head'], cornerL: ['开关在正面左下角，接水盘上方', 'The switch is at the lower left of the front, just above the drip tray'], panel: ['开关是正面面板上的电源键', 'The switch is the power button on the front panel'],
      both: ['电源键在机器顶上靠前；背后还有一个总开关，要先打开', 'The power button is on top, near the front. There is also a main switch at the back, which has to be on first'], topR: ['电源键在机器顶上靠右', 'The power button is on top, on the right'], maybe: ['电源键在正面面板上；有的机器背后还有一个总开关', 'The power button is on the front panel. Some machines also have a main switch at the back'],
      lidR: ['电源键在机器顶上靠右', 'The power button is on top, on the right'], stripR: ['电源键在机器顶上，把手右边那排键的最上面', 'The power button is on top, first in the row of buttons to the right of the handle'], lid: ['电源键在机器顶上，屏幕上方', 'The power button is on top, above the screen'], any: ['没有单独的电源键，按顶上任意一个键就开机', 'There is no separate power button. Press any button on top to turn it on'],
      head: ['电源键就是机头顶上那个圆键，也是做咖啡的键', 'The round button on top of the head is both the power and the coffee button'], two: ['没有单独的电源键，按顶上两个咖啡键中的任意一个就开机', 'There is no separate power button. Press either coffee button on top to turn it on']
    },
    knob: { sideR: ['在机器右侧面，靠上', 'on the right side of the machine, near the top'], frontR: ['在正面右上方', 'at the upper right of the front'], frontL: ['在正面左上方。右边那个是热水', 'at the upper left of the front. The one on the right is for hot water'], leverR: ['在机器右侧面，是一根拨杆。左侧面的旋钮是热水', 'on the right side, as a lever. The dial on the left side is for hot water'] },
    wand: WAND, milk: WAND,
    gauge: {
      mid: ['在正面面板中间', 'in the middle of the front panel'], midR: ['在正面，冲煮头的右上方', 'on the front, above and right of the group head'], groupL: ['在正面，冲煮头左边。一个表里有两根针：水泵和蒸汽', 'on the front, left of the group head. One dial has two needles: pump and steam'],
      groupLR: ['大表在正面，冲煮头的右下方，两根针是水泵和蒸汽锅炉。冲煮头上的小表是冲咖啡的压力', 'on the front, below and right of the group head, with two needles for pump and steam boiler. The small gauge on the group itself shows the brewing pressure'],
      lowL: ['在正面左下方，接水盘上方', 'at the lower left of the front, above the drip tray'], behind: ['在冲煮头后面靠下的地方，接水盘上方。它量的是锅炉', 'low down behind the group head, above the drip tray. It shows the boiler'], pair: ['冲煮头下方左右各一个：左边是蒸汽锅炉，右边是冲咖啡的压力', 'two of them below the group head: steam boiler on the left, brewing pressure on the right']
    },
    tray: { descale: ['在正面最下面。除垢口在它后面的墙上，灰色盖子，写着 DESCALE ACCESS', 'at the bottom of the front. The descaling ports are on the wall behind it, under a grey cover marked DESCALE ACCESS'] }
  };
  const ROUGH = {
    tank: ['手册的文字没写在哪一侧', 'the text of the manual does not say which side it is on'], power: ['手册的文字没写开关在哪一侧，找标着电源符号的键', 'the text of the manual does not say where the switch is. Look for the power symbol'], wand: ['手册的文字没写在左边还是右边', 'the text of the manual does not say left or right'], milk: ['手册的文字没写在左边还是右边', 'the text of the manual does not say left or right'], gauge: ['手册的文字没写在哪一侧', 'the text of the manual does not say which side it is on']
  };
  const KINDS = Object.keys(WORDS), held = () => typeof module !== 'undefined' ? require('./held.js') : root.AtlasHeld, gone = (m, r) => !!r && !!held() && held().WITHDRAWN.has(r.on[1] || (m.specs0 || m.specs)[0]), row = m => m && P[m.id] && !gone(m, P[m.id]) ? P[m.id] : null, at = (m, part) => { const r = row(m); return r && [].concat(r[part])[0] || null; };
  // One line for the reader, or null when there is nothing to say about this part.
  function say(m, part, li) {
    if (m && P[m.id] && gone(m, P[m.id]) && part in P[m.id] && WORDS[part]) return { text: (li ? 'See the overview drawing in your own manual' : '看你自己手册里的机器总图') + (li ? '.' : '。'), sure: false };   // its manual was withdrawn
    const r = row(m); if (!r || !(part in r) || !WORDS[part]) return null; const [place, page] = [].concat(r[part]), w = WORDS[part][place], end = li ? '.' : '。';
    return w ? { text: w[li] + end, src: r.on[1] || m.specs[0], page: page || r.on[0], sure: true } : { text: ROUGH[part][li] + end, sure: false };
  }
  // Keys that a step can name. Where the drawing has that very key, it is the key that lights up and gets the line, not the whole panel.
  const KEYS = { one: [/“单杯”|“1 杯”/, '“单杯”键', '1 CUP button'], two: [/“双杯”|“2 杯”/, '“双杯”键', '2 CUP button'], water: [/“热水”/, '“热水”键', 'HOT WATER button'], steam: [/“蒸汽”/, '“蒸汽”键', 'STEAM button'], power: [/电源键|电源开关|总开关|开到 ON/, '电源开关', 'Power switch'] };
  const keysOf = m => { const pad = at(m, 'pad'), sw = at(m, 'power'); return !m || m.bean || m.pod ? [] : [...(pad ? pad.split(/[ /]/).filter(k => KEYS[k]) : []), ...(['first', 'mid', 'third', 'lowL', 'cornerL', 'dial'].includes(sw) ? ['power'] : [])]; };
  // The keys a step names, by its Chinese wording: [] = it is about the panel as a whole.
  const named = (m, text) => { const s = text.replace(/[^，。]*除外/g, ''); return keysOf(m).filter(k => KEYS[k][0].test(s)); };
  // How the drawing has to be turned to show it. null = as the drawing stands.
  const view = (m, part) => part === 'power' && ['sideL', 'rearL'].includes(at(m, part)) ? { rear: true, right: true } : null;
  const API = { P, KINDS, WORDS, ROUGH, KEYS, at, say, view, keysOf, named };
  if (typeof module !== 'undefined') module.exports = API; else root.CoffeePlaces = API;
})(typeof window !== 'undefined' ? window : globalThis);
