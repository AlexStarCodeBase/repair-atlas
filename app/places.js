// Where a few parts really sit on each car. Makers put the battery, the filler door, the charge port, the fuse box and the washer tank in different
// places, so the drawing follows the maker's own manual where we have read it, and says "rough position" where we have not.
// Read from the location drawings in the manuals; only the place is taken from them, never the drawing.
(function (root) {
  // L = driver's side and R = passenger side on a left-hand-drive car. battery: L, R = under the hood on that side; hood = under the hood, side not stated;
  // frunk = in the front trunk; seat = under the front passenger seat; cargo = under the cargo floor; cargoR = right side of the trunk; spare = under the spare tire.
  // charge: LF = left, behind the front wheel; NL = left, ahead of the front wheel; LR, RR = left and right rear. [place, page of the PDF, source key when it is not the model's usual one, a note in Chinese, the same in English].
  // fuse: brake = next to the brake fluid reservoir (side not stated), glove = in the glove box.
  const DASH = ['车里仪表台下方还有一个。', 'There is another one under the dashboard inside.'], KIA = ['车里驾驶员侧的侧板里还有一个，先看那个。', 'There is another one in the side panel by the driver. Look there first.'];
  const P = {
    // Honda, Kia: the drawing is seen from the front of the car, so its left is the passenger side. The fuse box is the one next to the battery.
    civic: { battery: ['L', 0, 'cvhood'], fuse: ['L', 0, 'cvfuse', ...DASH], washer: ['R', 0, 'cvhood'], fuel: ['L', 0, 'cvgas'] }, accord: { battery: ['L', 0, 'achood'], fuse: ['L', 0, 'acfuse', ...DASH], washer: ['R', 0, 'achood'], fuel: ['L', 0, 'acgas'] },
    crv: { battery: ['L', 0, 'hhood'], fuse: ['L', 0, 'hfuse', ...DASH], washer: ['R', 0, 'hhood'], fuel: ['L', 0, 'hgas'] }, crvh: { battery: ['L', 0, 'chhood'], fuse: ['L', 0, 'chfuse', ...DASH], washer: ['R', 0, 'chhood'], fuel: ['L', 0, 'chgas'] },
    sportage: { battery: ['L', 0, 'khood'], fuse: ['L', 0, 'khood', ...KIA], washer: ['R', 0, 'khood'], fuel: ['L', 0, 'kout'] },
    xc60: { battery: ['cargo', 0, 'vocell', '引擎盖下还有一个小的辅助电瓶，不是启动用的。', 'The small one under the hood is a support battery, not the one that starts the engine.'], fuse: ['hood', 0, 'vobox', '另外还有两个：手套箱下面，后备箱右侧。', 'There are two more: below the glove box and on the right side of the cargo area.'] },
    f150: { battery: ['R', 506], fuse: ['R', 506], washer: ['R', 506] }, silverado: { battery: ['R', 344], fuse: ['R', 344], washer: ['L', 344] }, sierra: { battery: ['R', 347], fuse: ['R', 347], washer: ['L', 347] },
    ram1500: { battery: ['L', 60, 'ram'], fuse: ['L', 60, 'ram'], washer: ['L', 60, 'ram'], fuel: ['L', 175] }, tacoma: { battery: ['R', 530], fuse: ['LR', 530], washer: ['L', 530], fuel: ['L', 18] },
    camry: { battery: ['L', 462], fuse: ['LR', 462], washer: ['R', 462], fuel: ['L', 18] }, rav4: { battery: ['L', 396], fuse: ['LR', 396], washer: ['R', 396], fuel: ['L', 14] }, corolla: { battery: ['L', 275], fuse: ['LR', 275], washer: ['R', 275], fuel: ['L', 13] },
    camryh: { battery: ['cargoR', 392], fuse: ['L', 386], washer: ['R', 386], fuel: ['L', 19] }, prius: { battery: ['cargoR', 422], fuse: ['L', 415], washer: ['L', 415], fuel: ['L', 16] }, rx350: { battery: ['L', 439], fuse: ['LR', 439], washer: ['L', 439], fuel: ['L', 15] },
    rogue: { battery: ['L', 24], fuse: ['L', 24], washer: ['R', 24], fuel: ['R', 18] }, sentra: { battery: ['L', 18], fuse: ['L', 18], washer: ['R', 18], fuel: ['R', 14] }, qx60: { battery: ['L', 31], fuse: ['L', 31], washer: ['R', 31], fuel: ['L', 119] },
    explorer: { battery: ['R', 354], fuse: ['L', 354], washer: ['R', 354], fuel: ['L', 29] }, mache: { battery: ['hood', 309], washer: ['L', 326], charge: ['LF', 174] },
    nautilus: { battery: ['L', 376, 0, '混动版的在后备箱备胎下面（第 397 页）。', 'On the hybrid it is under the spare tire at the back (page 397).'], fuse: ['L', 376], washer: ['R', 376], fuel: ['L', 37] },
    grandcherokee: { battery: ['spare', 411], fuse: ['R', 328], washer: ['R', 328], fuel: ['L', 190] }, durango: { battery: ['seat', 268], fuse: ['R', 283], washer: ['L', 283] }, pacifica: { battery: ['L', 268], fuse: ['L', 268], washer: ['R', 268], fuel: ['L', 36] },
    xt5: { battery: ['L', 261], fuse: ['L', 261], washer: ['L', 261], fuel: ['L', 245] }, encoregx: { battery: ['L', 254], fuse: ['L', 254], washer: ['R', 254], fuel: ['L', 239] },
    tucson: { battery: ['L', 23], fuse: ['L', 23], washer: ['R', 23], fuel: ['L', 15] }, elantra: { battery: ['L', 24], fuse: ['L', 24], washer: ['R', 24], fuel: ['L', 17] }, gv70: { battery: ['cargo', 608], fuse: ['R', 631], washer: ['R', 631], fuel: ['L', 24] },
    mdx: { battery: ['L', 613, 0, '3.0L（Type S）的在后备箱（第 648 页）。', 'On the 3.0L (Type S) it is in the cargo area (page 648).'], fuse: ['brake', 716, 0, '车里还有两个：仪表台下方，副驾那边的下侧板里。', 'There are two more inside: under the dashboard and in the lower side panel on the passenger side.'], washer: ['R', 613], fuel: ['L', 25] },
    outlander: { battery: ['L', 412], fuse: ['L', 412], washer: ['R', 412], fuel: ['R', 4] }, cx5: { battery: ['L', 504], fuse: ['L', 504], washer: ['R', 504], fuel: ['L', 181] }, outback: { battery: ['L', 479], fuse: ['L', 479], washer: ['L', 479], fuel: ['R', 164] },
    glc: { fuse: ['L', 411, 0, '车里还有三个：仪表台驾驶员一侧、副驾驶脚下、后备箱。', 'There are three more: at the driver\'s side of the dash, in the front passenger footwell and in the cargo area.'], washer: ['L', 379], fuel: ['R', 20] }, countryman: { fuse: ['glove', 294], washer: ['R', 280], fuel: ['R', 29] }, accordh: { battery: ['L', 320], fuse: ['L', 374, 0, ...DASH], washer: ['R', 320], fuel: ['L', 10] },
    modely: { battery: ['frunk', 0, 'tjump'], washer: ['L', 0, 'twash', '盖子在前备箱后面。约 2025 年 2 月以后造的，在前备箱前面的边上。', 'The cap is behind the front trunk. On cars built from about February 2025 it is on the front edge of the trunk.'], charge: ['LR', 0, 'tport', '它藏在尾灯旁的小门里。', 'It is behind a small door that is part of the tail light.'] }, r1s: { battery: ['frunk', 442], washer: ['hood', 404], charge: ['NL', 16] }, ioniq5: { battery: ['L', 561], washer: ['R', 561], charge: ['RR', 83] }, bz4x: { battery: ['L', 468], washer: ['R', 468], charge: ['LF', 20] },
    prologue: { battery: ['L', 234], washer: ['R', 234], charge: ['LF', 214] }
  };
  // The key in S when the manual with the drawing is not the one the model's figures come from.
  const BOOK = { f150: 'f150om', ram1500: 'ramom', encoregx: 'encom' };
  const KINDS = ['battery', 'fuse', 'washer', 'fuel', 'charge'], side = { L: ['驾驶员一侧', "on the driver's side"], R: ['副驾驶一侧', 'on the passenger side'], LR: ['左右两边各有一个', 'one on each side'] };
  const under = s => ['在引擎盖下面，' + side[s][0], 'under the hood, ' + side[s][1]];
  const WORDS = {
    battery: { L: under('L'), R: under('R'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'], frunk: ['在前备箱里的盖板下面', 'under a panel in the front trunk'], seat: ['在副驾驶座椅下面，不在引擎盖下', 'under the front passenger seat, not under the hood'],
      cargo: ['在后备箱，不在引擎盖下', 'in the cargo area, not under the hood'], cargoR: ['在后备箱右侧，不在引擎盖下', 'on the right side of the trunk, not under the hood'], spare: ['在车尾备胎下面，不在引擎盖下', 'at the back under the spare tire, not under the hood'] },
    fuse: { L: under('L'), R: under('R'), LR: under('LR'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'], brake: ['在引擎盖下面，刹车油壶旁边', 'under the hood, next to the brake fluid reservoir'], glove: ['在手套箱里，拉下里面的盖子', 'in the glove box, behind the cover that swings down'] }, washer: { L: under('L'), R: under('R'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'] },
    fuel: { L: ['在车尾驾驶员一侧', "at the rear on the driver's side"], R: ['在车尾副驾驶一侧', 'at the rear on the passenger side'] },
    charge: { LF: ['在驾驶员一侧，前轮和车门之间', "on the driver's side, between the front wheel and the door"], NL: ['在驾驶员一侧，前轮前面', "on the driver's side, ahead of the front wheel"], LR: ['在车尾驾驶员一侧', "at the rear on the driver's side"], RR: ['在车尾副驾驶一侧', 'at the rear on the passenger side'] }
  };
  // What to do when the place is not known for this car.
  const ROUGH = {
    battery: ['有的车在后备箱或座椅下面。看手册里“12V 电瓶”那一节', 'some cars have it in the trunk or under a seat. See "12-volt battery" in the manual'], fuse: ['很多车不止一个。看手册里“保险丝”那一节', 'many cars have more than one. See "Fuses" in the manual'],
    washer: ['找带挡风玻璃喷水标志的盖子', 'look for the cap with the windshield spray symbol'], fuel: ['看仪表盘油量表旁的小箭头，它指向油箱盖那一侧', 'the small arrow by the fuel gauge points to the filler side'], charge: ['看手册里“充电口”那一节', 'see "Charge port" in the manual']
  };
  // Cars whose battery is out of reach are jump-started somewhere else, so the drawing must not send the clamps to the battery. [part to point at, words].
  const BOX = ['fuse', ['搭电接引擎盖下保险丝盒里的端子，不是接电瓶。', 'To jump-start, use the terminal inside the fuse box under the hood, not the battery.']], POST = ['fuse', ['搭电接引擎盖下保险丝盒附近的专用接线柱，不是接电瓶。', 'To jump-start, use the posts near the fuse box under the hood, not the battery.']];
  const HOOD = ['engine', ['搭电接引擎盖下专用的跨接点，不是接电瓶。', 'To jump-start, use the jump points under the hood, not the battery.']];
  const JUMP = { prius: BOX, camryh: BOX, gv70: BOX, durango: POST, grandcherokee: POST, r1s: ['body', ['搭电接车尾拖车钩旁边的接线，不是接电瓶。', 'To jump-start, use the leads beside the tow hitch at the back, not the battery.']],
    xc60: ['engine', ['搭电接引擎盖下专用的正极接线柱和搭铁点，不是接电瓶。', 'To jump-start, use the positive terminal and ground point under the hood, not the battery.']],
    x3: HOOD, q5: HOOD, cayenne: HOOD, defender: ['body', ['搭电接车上专用的跨接点，不是接电瓶。它在哪里还没查到，看手册“车辆电瓶”那一节的图。', 'To jump-start, use the car\'s own jump points, not the battery. We have not confirmed where they are: see the picture under "Vehicle battery" in the manual.']],
    ioniq5: ['battery', ['搭电接前舱里的红色跨接端子，不要直接夹在电瓶上。先取下电瓶盖板和前舱保险丝盒的盖子才看得到。', 'To jump-start, use the red jumper terminal in the front compartment, not the battery itself. It shows once the battery cover and the fuse box cover there are off.']],
    mache: ['battery', ['搭电接前备箱后面和左边盖板下的专用接点，不要直接夹在电瓶上。', 'To jump-start, use the jump points under the rear and left covers of the front trunk, not the battery itself.']],
    countryman: ['engine', ['搭电接引擎盖下驾驶员一侧的专用接线柱，不是接电瓶。', 'To jump-start, use the posts under the hood on the driver\'s side, not the battery.']],
    glc: ['engine', ['搭电接引擎盖下专用的接线点，不是接电瓶。', 'To jump-start, use the connection point under the hood, not the battery.']] };
  const jump = (m, part) => m && part === 'battery' && JUMP[m.id] || null;
  const REAR = ['cargo', 'cargoR', 'spare'];
  const has = part => KINDS.includes(part);
  // Most cars have more fuse boxes than the one under the hood, and the fuses for windows and seats are often in the other. They are listed in cars-fuses.js.
  const bare = t => t.replace(/（手册[^）]*）| \(the manual[^)]*\)/, '');
  function inside(m) {
    const F = typeof module !== 'undefined' ? require('./cars-fuses.js').FUSES : root.CarFuses.FUSES, f = F[BOOK[m.id] || m.man]; if (!f) return null;
    const b = ['i', 'j', 'r'].map(k => f.box[k]).filter(Boolean); return b.length ? ['另外还有：' + b.map(x => bare(x[0])).join('；') + '。', 'Also: ' + b.map(x => bare(x[1])).join('; and ') + '.'] : null;
  }
  // Where a part is drawn on a model: { at, page, src, sure }. at = null when we do not know.
  function of(m, part) {
    const p = m && P[m.id] && P[m.id][part]; if (!p) return { at: null, sure: false };
    return { at: p[0], page: p[1], src: p[2] || BOOK[m.id] || m.man, sure: !['hood', 'brake', 'glove'].includes(p[0]), note: p[3] ? [p[3], p[4]] : part === 'fuse' ? inside(m) : null };
  }
  // One line for the reader, or null for a part that sits in the same place on every car.
  function say(m, part, li) {
    if (!has(part)) return null; const o = of(m, part), w = o.at && WORDS[part][o.at];
    return w ? { text: w[li] + (li ? '.' : '。') + (o.note ? (li ? ' ' : '') + o.note[li] : ''), src: o.src, page: o.page, sure: o.sure } : { text: ROUGH[part][li] + (li ? '.' : '。'), sure: false };
  }
  // How the drawing has to be turned: seen from behind or not, and which side the part is on. null = as the drawing stands.
  function view(m, part) {
    const at = of(m, part).at; if (part === 'fuel') return { rear: true, right: at !== 'L' }; if (part === 'charge') return { rear: !['LF', 'NL'].includes(at), right: at === 'RR' };
    return part === 'battery' && REAR.includes(at) ? { rear: true, right: at === 'cargoR' } : null;
  }
  const API = { P, BOOK, KINDS, WORDS, ROUGH, of, say, view, has, jump, JUMP };
  if (typeof module !== 'undefined') module.exports = API; else root.CarPlaces = API;
})(typeof window !== 'undefined' ? window : globalThis);
