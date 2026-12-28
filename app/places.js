// Where a few parts really sit on each car. Makers put the battery, the filler door, the charge port, the fuse box, the filters and the tanks in different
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
    palisade: { battery: ['L', 0, 'pabay'], fuse: ['L', 0, 'pabay', ...KIA], washer: ['R', 0, 'pabay'], fuel: ['L', 0, 'paout'] }, 
    k4: { battery: ['L', 0, 'k4bay'], fuse: ['L', 0, 'k4bay', ...KIA], washer: ['R', 0, 'k4bay'], fuel: ['L', 0, 'k4out'] }, 
    telluride: { battery: ['L', 0, 'tubay'], fuse: ['L', 0, 'tubay', ...KIA], washer: ['R', 0, 'tubay'], fuel: ['L', 0, 'tuout'] }, trax: {}, equinox: {}, wrangler: { battery: ['R', 0, 'wrbatt'], fuel: ['L', 0, 'wrfuel'] }, maverick: {}, 
    santafe: { battery: ['L', 0, 'sfbay'], fuse: ['L', 0, 'sfbay', ...KIA], washer: ['R', 0, 'sfbay'], fuel: ['L', 0, 'sfout'] },
    atlas: { fuse: ['hood', 0, 'vtfuse', '车里还有一个：方向盘左边的储物盒后面。', 'There is one more inside: behind the storage box left of the steering wheel.'] },
    jetta: { fuse: ['hood', 0, 'vjfuse', '车里还有一个：仪表台上，方向盘左边的盖板后面。', 'There is one more inside: behind the cover in the dash, left of the steering wheel.'] },
    xc60: { battery: ['cargo', 0, 'vocell', '引擎盖下还有一个小的辅助电瓶，不是启动用的。', 'The small one under the hood is a support battery, not the one that starts the engine.'], fuse: ['hood', 0, 'vobox', '另外还有两个：手套箱下面，后备箱右侧。', 'There are two more: below the glove box and on the right side of the cargo area.'] },
    xc90: { battery: ['cargo', 0, 'vxcell', '引擎盖下还有一个小的辅助电瓶，不是启动用的。', 'The small one under the hood is a support battery, not the one that starts the engine.'], fuse: ['hood', 0, 'vxbox', '另外还有两个：手套箱下面，后备箱右侧的储物格下面。', 'There are two more: below the glove box and under the storage space on the right side of the cargo area.'] },
    f150: { battery: ['R', 506], fuse: ['R', 506], washer: ['R', 506] }, silverado: { battery: ['R', 344], fuse: ['R', 344], washer: ['L', 344] }, sierra: { battery: ['R', 347], fuse: ['R', 347], washer: ['L', 347] },
    ram1500: { battery: ['L', 60, 'ram'], fuse: ['L', 60, 'ram'], washer: ['L', 60, 'ram'], fuel: ['L', 175] }, tacoma: { battery: ['R', 530], fuse: ['LR', 530], washer: ['L', 530], fuel: ['L', 18] }, 
    rav4h: { battery: ['cargoR', 406], fuse: ['LR', 400], washer: ['R', 400], fuel: ['L', 14] }, 
    sienna: { battery: ['cargoR', 558], fuse: ['L', 549], washer: ['L', 549], fuel: ['L', 17] }, 
    tundra: { battery: ['R', 383], fuse: ['LR', 383], washer: ['L', 383], fuel: ['L', 173] }, 
    grandhighlander: { battery: ['L', 437], fuse: ['LR', 437], washer: ['L', 437], fuel: ['L', 17] }, 
    fourrunner: { battery: ['L', 421], fuse: ['L', 421, 0, ...DASH], washer: ['R', 421], fuel: ['L', 16] }, 
    corollacross: { battery: ['L', 461], fuse: ['L', 461, 0, ...DASH], washer: ['R', 461], fuel: ['L', 14] },
    camry: { battery: ['L', 462], fuse: ['LR', 462], washer: ['R', 462], fuel: ['L', 18] }, rav4: { battery: ['L', 396], fuse: ['LR', 396], washer: ['R', 396], fuel: ['L', 14] }, corolla: { battery: ['L', 275], fuse: ['LR', 275], washer: ['R', 275], fuel: ['L', 13] },
    camryh: { battery: ['cargoR', 392], fuse: ['L', 386], washer: ['R', 386], fuel: ['L', 19] }, prius: { battery: ['cargoR', 422], fuse: ['L', 415], washer: ['L', 415], fuel: ['L', 16] }, rx350: { battery: ['L', 439], fuse: ['LR', 439], washer: ['L', 439], fuel: ['L', 15] }, 
    tx350: { battery: ['L', ['txbay']], fuse: ['LR', ['txbay']], washer: ['L', ['txbay']] }, 
    es350: { battery: ['L', ['esbay']], fuse: ['LR', ['esbay']], washer: ['R', ['esbay']] }, 
    nx350: { battery: ['L', 553], fuse: ['LR', 553], washer: ['R', 553], fuel: ['L', 14] },
    rogue: { battery: ['L', 24], fuse: ['L', 24], washer: ['R', 24], fuel: ['R', 18] }, sentra: { battery: ['L', 18], fuse: ['L', 18], washer: ['R', 18], fuel: ['R', 14] }, kicks: { battery: ['L', 18], fuse: ['L', 18], washer: ['R', 18] }, altima: { battery: ['L', 520], fuse: ['L', 520, 0, ...DASH], washer: ['R', 520] }, qx60: { battery: ['L', 31], fuse: ['L', 31], washer: ['R', 31], fuel: ['L', 119] }, pathfinder: { battery: ['L', 552], fuse: ['L', 552, 0, ...DASH], washer: ['R', 552], fuel: ['L', 115] },
    explorer: { battery: ['R', 354], fuse: ['L', 354], washer: ['R', 354], fuel: ['L', 29] }, bronco: { battery: ['L', 358], fuse: ['L', 358], washer: ['R', 358], fuel: ['L', 190] }, broncosport: { battery: ['L', 295], fuse: ['L', 295], washer: ['R', 295], fuel: ['L', 27] }, mache: { battery: ['hood', 309], washer: ['L', 326], charge: ['LF', 174] },
    nautilus: { battery: ['L', 376, 0, '混动版的在后备箱备胎下面（第 397 页）。', 'On the hybrid it is under the spare tire at the back (page 397).'], fuse: ['L', 376], washer: ['R', 376], fuel: ['L', 37] },
    grandcherokee: { battery: ['spare', 411], fuse: ['R', 328], washer: ['R', 328], fuel: ['L', 190] }, durango: { battery: ['seat', 268], fuse: ['R', 283], washer: ['L', 283] }, pacifica: { battery: ['L', 268], fuse: ['L', 268], washer: ['R', 268], fuel: ['L', 36] },
    xt5: { battery: ['L', 261], fuse: ['L', 261], washer: ['L', 261], fuel: ['L', 245] }, encoregx: { battery: ['L', 254], fuse: ['L', 254], washer: ['R', 254], fuel: ['L', 239] }, tahoe: { battery: ['R', 333], fuse: ['R', 333], washer: ['L', 333] }, traverse: { battery: ['L', 259], fuse: ['L', 259], washer: ['L', 259], fuel: ['L', 116] },
    tucson: { battery: ['L', 23], fuse: ['L', 23], washer: ['R', 23], fuel: ['L', 15] }, elantra: { battery: ['L', 24], fuse: ['L', 24], washer: ['R', 24], fuel: ['L', 17] }, gv70: { battery: ['cargo', 608], fuse: ['R', 631], washer: ['R', 631], fuel: ['L', 24] },
    mdx: { battery: ['L', 613, 0, '3.0L（Type S）的在后备箱（第 648 页）。', 'On the 3.0L (Type S) it is in the cargo area (page 648).'], fuse: ['brake', 716, 0, '车里还有两个：仪表台下方，副驾那边的下侧板里。', 'There are two more inside: under the dashboard and in the lower side panel on the passenger side.'], washer: ['R', 613], fuel: ['L', 25] }, odyssey: { battery: ['L', 673], fuse: ['R', 745, 0, '车里还有：仪表台下方驾驶座那边，后备箱左侧的盖板里。', 'There are more inside: under the dashboard on the driver side, and behind the cover on the left of the cargo area.'], washer: ['R', 673], fuel: ['L', 660] }, pilot: { battery: ['L', 693], fuse: ['brake', 766, 0, '车里还有两个：仪表台下方驾驶座那边，副驾那边的下侧板里。', 'There are two more inside: under the dashboard on the driver side and in the lower side panel on the passenger side.'], washer: ['R', 693], fuel: ['L', 676] }, hrv: { battery: ['L', 563], fuse: ['L', 628, 0, ...DASH], washer: ['R', 563], fuel: ['L', 25] },
    outlander: { battery: ['L', 412], fuse: ['L', 412], washer: ['R', 412], fuel: ['R', 4] }, cx5: { battery: ['L', 504], fuse: ['L', 504], washer: ['R', 504], fuel: ['L', 181] }, cx50: { battery: ['L', 0, 'mxbay'], fuse: ['L', 0, 'mxbay'], washer: ['R', 0, 'mxbay'] }, outback: { battery: ['L', 479], fuse: ['L', 479], washer: ['L', 479], fuel: ['R', 164] }, forester: { battery: ['L', 461], fuse: ['L', 461], washer: ['L', 461], fuel: ['R', 304] }, crosstrek: { battery: ['L', 419], fuse: ['L', 419], washer: ['L', 419], fuel: ['R', 277] },
    glc: { fuse: ['L', 411, 0, '车里还有三个：仪表台驾驶员一侧、副驾驶脚下、后备箱。', 'There are three more: at the driver\'s side of the dash, in the front passenger footwell and in the cargo area.'], washer: ['L', 379], fuel: ['R', 20] }, cclass: { fuse: ['L', 337, 0, '车里还有三个：仪表台驾驶员一侧、副驾驶脚下、后备箱。', 'There are three more: at the driver\'s side of the dash, in the front passenger footwell and in the trunk.'], washer: ['L', 309], fuel: ['R', 170] }, gle: { fuse: ['L', 415, 0, '车里还有三个：仪表台驾驶员一侧、副驾驶脚下、后备箱。', 'There are three more: at the driver\'s side of the dash, in the front passenger footwell and in the cargo area.'], washer: ['L', 381], fuel: ['R', 204] }, countryman: { fuse: ['glove', 294], washer: ['R', 280], fuel: ['R', 29] }, accordh: { battery: ['L', 320], fuse: ['L', 374, 0, ...DASH], washer: ['R', 320], fuel: ['L', 10] },
    model3: { battery: ['frunk', 0, 'm3jump'], washer: ['hood', 0, 'm3wash', '盖子在前备箱后面。', 'The cap is behind the front trunk.'], charge: ['LR', 0, 'm3port', '它藏在尾灯旁的小门里。', 'It is behind a small door that is part of the tail light.'] },
    modely: { battery: ['frunk', 0, 'tjump'], washer: ['L', 0, 'twash', '盖子在前备箱后面。约 2025 年 2 月以后造的，在前备箱前面的边上。', 'The cap is behind the front trunk. On cars built from about February 2025 it is on the front edge of the trunk.'], charge: ['LR', 0, 'tport', '它藏在尾灯旁的小门里。', 'It is behind a small door that is part of the tail light.'] }, r1s: { battery: ['frunk', 442], washer: ['hood', 404], charge: ['NL', 16] }, ioniq5: { battery: ['L', 561], washer: ['R', 561], charge: ['RR', 83] }, bz4x: { battery: ['L', 468], washer: ['R', 468], charge: ['LF', 20] },
    prologue: { battery: ['L', 234], washer: ['R', 234], charge: ['LF', 214] }
  };
  // The coolant tank next to the engine, the engine air filter box and the cabin filter, from the same drawings. C = in the middle at the front.
  // Many cars have more than one coolant tank, and the note says which one is meant. Toyota, Lexus, Honda and Acura do not mark the air filter box in their drawings.
  const COOLER = ['另一个壶是中冷器用的，别看错。', 'The other tank is for the intercooler. Do not mix them up.'], PCU = ['旁边另一个是混动系统用的，别看错。', 'The other one there is for the hybrid system. Do not mix them up.'];
  const COOLANT = {
    f150: ['C', 506, 0, '混动版旁边还有一个副冷却液壶。', 'The hybrid has a second, smaller coolant tank next to it.'], silverado: ['L', 344], sierra: ['L', 347], ram1500: ['R', 342], tacoma: ['C', 530], rav4h: ['R', 400, 0, ...PCU], sienna: ['R', 549, 0, ...PCU], tundra: ['C', 383, 0, ...COOLER], grandhighlander: ['R', 437, 0, ...COOLER], fourrunner: ['R', 421], corollacross: ['R', 461], camry: ['R', 462],
    rav4: ['R', 396], corolla: ['R', 275], camryh: ['R', 386, 0, ...PCU], prius: ['R', 415, 0, ...PCU], rx350: ['R', 439, 0, ...COOLER], tx350: ['R', ['txbay'], 0, ...COOLER], es350: ['R', ['esbay'], 0], nx350: ['R', 553, 0, ...COOLER], rogue: ['R', 24, 0, ...COOLER],
    sentra: ['R', 18], cclass: ['R', 308, 0, '另一侧还有一个，两个都看一下。', 'There is a second one on the other side. Look at both.'], gle: ['R', 380], kicks: ['R', 18], altima: ['R', 520], qx60: ['R', 31], pathfinder: ['R', 552], explorer: ['L', 354], bronco: ['R', 358], broncosport: ['R', 295], nautilus: ['R', 376], grandcherokee: ['R', 328, 0, '2.0T 发动机的还有一个中冷器冷却液壶，别看错。', 'The 2.0 L turbo also has a separate intercooler coolant tank. Do not mix them up.'], durango: ['R', 283],
    pacifica: ['R', 268], xt5: ['L', 261], encoregx: ['R', 254], tahoe: ['L', 333], traverse: ['L', 259], tucson: ['R', 23], elantra: ['C', 24, 0, '1.6T 的在副驾驶一侧。', 'On the 1.6 L turbo it is on the passenger side.'], gv70: ['L', 631, 0, ...COOLER],
    mdx: ['L', 613], odyssey: ['R', 673], pilot: ['L', 693], hrv: ['R', 563], outlander: ['R', 412], cx5: ['C', 504], cx50: ['R', 0, 'mxbay'], outback: ['C', 479], forester: ['C', 461], crosstrek: ['C', 419], accordh: ['R', 320, 0, '驾驶员一侧的那个是高压系统的冷却液壶。', 'The one on the driver\'s side is for the high-voltage system.'], countryman: ['L', 280],
    civic: ['R', 0, 'cvhood'], accord: ['R', 0, 'achood'], crv: ['R', 0, 'hhood'], crvh: ['R', 0, 'chhood'], sportage: ['R', 0, 'khood']
  , palisade: ['R', 0, 'pabay'], k4: ['R', 0, 'k4bay'], telluride: ['R', 0, 'tubay'], trax: ['R', 214], equinox: ['L', 0, 'eqcool'], santafe: ['R', 0, 'sfbay']};
  const AIR = {
    f150: ['L', 506], silverado: ['L', 344], sierra: ['L', 347], ram1500: ['R', 342], rogue: ['L', 24], sentra: ['L', 18], kicks: ['L', 18], altima: ['L', 520], qx60: ['L', 31], pathfinder: ['L', 552], explorer: ['C', 354], bronco: ['R', 358], broncosport: ['C', 295], nautilus: ['C', 376],
    grandcherokee: ['L', 328], durango: ['L', 283], pacifica: ['L', 268], xt5: ['R', 261], encoregx: ['L', 254], tahoe: ['L', 333], traverse: ['R', 259], tucson: ['L', 23], elantra: ['L', 24], gv70: ['C', 631, 0, '3.5T 有两个，在后面。', 'The 3.5 L turbo has two, further back.'], outlander: ['L', 412],
    outback: ['R', 479], forester: ['R', 461], crosstrek: ['R', 425], countryman: ['C', 280], sportage: ['L', 0, 'khood']
  , palisade: ['L', 0, 'pabay'], k4: ['L', 0, 'k4bay'], telluride: ['L', 0, 'tubay'], santafe: ['L', 0, 'sfbay']};
  const CABIN = {
    f150: ['glove', 198], tahoe: ['glove', 197], ram1500: ['glove', 353], explorer: ['glove', 140], broncosport: ['glove', 119], equinox: ['glove', 0, 'eqcabin'], wrangler: ['glove', 0, 'wrac'], maverick: ['glove', 0, 'mvcabin'], nautilus: ['glove', 147], mache: ['glove', 129], prologue: ['glove', 149], qx60: ['glove', 544], grandcherokee: ['glove', 335], durango: ['glove', 291],
    pacifica: ['glove', 273], tucson: ['glove', 540], elantra: ['glove', 626], gv70: ['glove', 658], rx350: ['glove', 461], es350: ['glove', ['escabin']], nx350: ['glove', 565], camry: ['glove', 494], camryh: ['glove', 411], corolla: ['glove', 303], prius: ['glove', 441],
    rav4: ['glove', 418], tacoma: ['glove', 555], rav4h: ['glove', 423], sienna: ['glove', 588], grandhighlander: ['glove', 461], fourrunner: ['glove', 453], corollacross: ['glove', 482], outback: ['glove', 269], forester: ['glove', 273], crosstrek: ['glove', 247], sportage: ['glove', 0, 'kcab'], palisade: ['glove', 0, 'pacab'], k4: ['glove', 0, 'k4cab'], telluride: ['glove', 0, 'tucab'], santafe: ['glove', 0, 'sfcab'], sentra: ['dash', 469], modely: ['foot', 0, 'tcab'], model3: ['foot', 0, 'm3cab'], bz4x: ['foot', 499], r1s: ['frunk', 409], ioniq5: ['frunk', 576]
  };
  for (const [part, list] of [['coolant', COOLANT], ['airfilter', AIR], ['cabin', CABIN]]) for (const id of Object.keys(list)) if (P[id]) P[id][part] = list[id];
  // The key in S when the manual with the drawing is not the one the model's figures come from.
  const BOOK = { f150: 'f150om', ram1500: 'ramom', encoregx: 'encom' };
  const KINDS = ['battery', 'fuse', 'washer', 'fuel', 'charge', 'coolant', 'airfilter', 'cabin', 'post'], side = { L: ['驾驶员一侧', "on the driver's side"], R: ['副驾驶一侧', 'on the passenger side'], LR: ['左右两边各有一个', 'one on each side'] };
  const under = s => ['在引擎盖下面，' + side[s][0], 'under the hood, ' + side[s][1]];
  const tank = s => ['副水箱在引擎盖下面，' + side[s][0], 'the coolant tank is under the hood, ' + side[s][1]];
  const WORDS = {
    post: { L: under('L'), R: under('R'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'] },
    battery: { L: under('L'), R: under('R'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'], frunk: ['在前备箱里的盖板下面', 'under a panel in the front trunk'], seat: ['在副驾驶座椅下面，不在引擎盖下', 'under the front passenger seat, not under the hood'],
      cargo: ['在后备箱，不在引擎盖下', 'in the cargo area, not under the hood'], cargoR: ['在后备箱右侧，不在引擎盖下', 'on the right side of the trunk, not under the hood'], spare: ['在车尾备胎下面，不在引擎盖下', 'at the back under the spare tire, not under the hood'] },
    fuse: { L: under('L'), R: under('R'), LR: under('LR'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'], brake: ['在引擎盖下面，刹车油壶旁边', 'under the hood, next to the brake fluid reservoir'], glove: ['在手套箱里，拉下里面的盖子', 'in the glove box, behind the cover that swings down'] }, washer: { L: under('L'), R: under('R'), hood: ['在引擎盖下面，哪一侧还没查到', 'under the hood; which side is not confirmed yet'] },
    fuel: { L: ['在车尾驾驶员一侧', "at the rear on the driver's side"], R: ['在车尾副驾驶一侧', 'at the rear on the passenger side'] },
    charge: { LF: ['在驾驶员一侧，前轮和车门之间', "on the driver's side, between the front wheel and the door"], NL: ['在驾驶员一侧，前轮前面', "on the driver's side, ahead of the front wheel"], LR: ['在车尾驾驶员一侧', "at the rear on the driver's side"], RR: ['在车尾副驾驶一侧', 'at the rear on the passenger side'] },
    coolant: { L: tank('L'), R: tank('R'), C: ['副水箱在引擎盖下面，中间靠前', 'the coolant tank is under the hood, in the middle at the front'] }, airfilter: { L: under('L'), R: under('R'), C: ['在引擎盖下面，中间靠前', 'under the hood, in the middle at the front'] },
    cabin: { glove: ['在手套箱后面', 'behind the glove box'], dash: ['在仪表台里面，手册让经销商更换', 'inside the dashboard. The manual leaves the change to a dealer'], foot: ['在副驾驶脚部的面板后面，不在手套箱后面', 'behind a panel in the passenger footwell, not behind the glove box'], frunk: ['在车头的前备箱那里，不在手套箱后面', 'at the front trunk, not behind the glove box'] }
  };
  // What to do when the place is not known for this car.
  const ROUGH = {
    post: ['看手册里“搭电启动”那一节', 'see "Jump starting" in the manual'],
    battery: ['有的车在后备箱或座椅下面。看手册里“12V 电瓶”那一节', 'some cars have it in the trunk or under a seat. See "12-volt battery" in the manual'], fuse: ['很多车不止一个。看手册里“保险丝”那一节', 'many cars have more than one. See "Fuses" in the manual'],
    washer: ['找带挡风玻璃喷水标志的盖子', 'look for the cap with the windshield spray symbol'], fuel: ['看仪表盘油量表旁的小箭头，它指向油箱盖那一侧', 'the small arrow by the fuel gauge points to the filler side'], charge: ['看手册里“充电口”那一节', 'see "Charge port" in the manual'],
    coolant: ['副水箱是半透明的，壶身有上下标记。有的车不止一个。看手册里“冷却液”那一节', 'the tank is see-through with level marks on its side, and some cars have more than one. See "Coolant" in the manual'], airfilter: ['找粗进气管连着的那个盒子', 'look for the box that the wide air duct runs into'],
    cabin: ['很多车在手套箱后面，有的在副驾驶脚部或引擎盖下面。看手册里“空调滤芯”那一节', 'on many cars behind the glove box, on some in the passenger footwell or under the hood. See "Cabin air filter" in the manual']
  };
  // Washer fluid and coolant are poured into tanks that often stand side by side. Pouring one into the other harms the engine, so both are told apart when they share a side.
  const PAIR = { coolant: ['washer', ['玻璃水壶也在这一侧，盖上是挡风玻璃喷水标志，别加错。', 'The washer tank is on this side too. Its cap shows a windshield spray. Do not mix them up.']], washer: ['coolant', ['冷却液壶也在这一侧，壶身有液位标记，别加错。', 'The coolant tank, with level marks on its side, is here too. Do not mix them up.']] };
  const EVTANK = { ioniq5: ['R', 89], bz4x: ['R', 468] };   // an electric car has no coolant part on the drawing, but its tank can still stand next to the washer tank
  function beside(m, part, at) { const q = PAIR[part], o = q && (P[m.id][q[0]] || part === 'washer' && EVTANK[m.id]); return o && ['L', 'R'].includes(at) && o[0] === at ? q[1] : null; }
  // Cars whose battery is out of reach are jump-started somewhere else, so the drawing must not send the clamps to the battery. [part to point at, words].
  const BOX = ['fuse', ['搭电接引擎盖下保险丝盒里的端子，不是接电瓶。', 'To jump-start, use the terminal inside the fuse box under the hood, not the battery.']], BESIDE = ['fuse', ['搭电接引擎盖下保险丝盒附近的专用接线柱，不是接电瓶。', 'To jump-start, use the posts near the fuse box under the hood, not the battery.']];
  const HOOD = ['post', ['搭电接引擎盖下专用的跨接点，不是接电瓶。', 'To jump-start, use the jump points under the hood, not the battery.']];
  const JUMP = { prius: BOX, rav4h: BOX, sienna: BOX, camryh: BOX, gv70: BOX, durango: BESIDE, grandcherokee: BESIDE, r1s: ['body', ['搭电接车尾拖车钩旁边的接线，不是接电瓶。', 'To jump-start, use the leads beside the tow hitch at the back, not the battery.']],
    xc60: ['post', ['搭电接引擎盖下专用的正极接线柱和搭铁点，不是接电瓶。', 'To jump-start, use the positive terminal and ground point under the hood, not the battery.']],
    xc90: ['post', ['搭电接引擎盖下专用的正极接线柱和搭铁点，不是接电瓶。', 'To jump-start, use the positive terminal and ground point under the hood, not the battery.']],
    x3: HOOD, tahoe: HOOD, traverse: HOOD, equinox: HOOD, x1: HOOD, x5: HOOD, bmw3: HOOD, q5: HOOD, cayenne: HOOD, defender: ['body', ['搭电接车上专用的跨接点，不是接电瓶。它在哪里还没查到，看手册“车辆电瓶”那一节的图。', 'To jump-start, use the car\'s own jump points, not the battery. We have not confirmed where they are: see the picture under "Vehicle battery" in the manual.']],
    ioniq5: ['post', ['搭电接前舱驾驶员一侧的红色跨接端子，不要直接夹在电瓶上。先取下电瓶盖板和前舱保险丝盒的盖子才看得到。', 'To jump-start, use the red jumper terminal in the front compartment, on the driver\'s side, not the battery itself. It shows once the battery cover and the fuse box cover there are off.']],
    mache: ['post', ['搭电接前备箱后面和左边盖板下的专用接点，不要直接夹在电瓶上。', 'To jump-start, use the jump points under the rear and left covers of the front trunk, not the battery itself.']],
    countryman: ['post', ['搭电接引擎盖下驾驶员一侧的专用接线柱，不是接电瓶。', 'To jump-start, use the posts under the hood on the driver\'s side, not the battery.']],
    glc: ['post', ['搭电接引擎盖下专用的接线点，不是接电瓶。', 'To jump-start, use the connection point under the hood, not the battery.']] , cclass: ['post', ['搭电接引擎盖下专用的接线点，不是接电瓶。', 'To jump-start, use the connection point under the hood, not the battery.']], gle: ['post', ['搭电接引擎盖下专用的接线点，不是接电瓶。', 'To jump-start, use the connection point under the hood, not the battery.']]};
  // Those jump points are a part of their own on the drawing, so that the line does not end at the battery. hood = the side is not confirmed: called a rough position.
  const POST = { ioniq5: ['L', 543], mache: ['L', 311], countryman: ['L', 280], glc: ['hood', 403], cclass: ['hood', 330], gle: ['hood', 405], x3: ['hood', 0, 'x3jump'], tahoe: ['R', 398], traverse: ['L', 310], equinox: ['L', 0, 'eqjump'], maverick: ['hood', 0, 'mvjump'], x1: ['hood', 0, 'x1jump'], x5: ['hood', 0, 'x5jump'], bmw3: ['hood', 0, 'b3jump'], q5: ['hood', 0, 'q5jump'], cayenne: ['hood', 0, 'cyjump'], xc60: ['hood', 0, 'vojump'], xc90: ['hood', 0, 'vxjump'] }, posts = m => !!(m && JUMP[m.id] && JUMP[m.id][0] === 'post');
  for (const id of Object.keys(JUMP)) if (JUMP[id][0] === 'post') (P[id] ??= {}).post = POST[id];
  const jump = (m, part) => m && part === 'battery' && JUMP[m.id] || null;
  const REAR = ['cargo', 'cargoR', 'spare'];
  const has = part => KINDS.includes(part);
  // Most cars have more fuse boxes than the one under the hood, and the fuses for windows and seats are often in the other. They are listed in cars-fuses.js.
  const bare = t => t.replace(/（手册[^）]*）| \(the manual[^)]*\)/, '');
  function inside(m) {
    const F = typeof module !== 'undefined' ? require('./cars-fuses.js').FUSES : root.CarFuses.FUSES, f = F[BOOK[m.id] || m.man]; if (!f) return null;
    const b = ['i', 'j', 'r'].map(k => f.box[k]).filter(Boolean); return b.length ? ['另外还有：' + b.map(x => bare(x[0])).join('；') + '。', 'Also: ' + b.map(x => bare(x[1])).join('; and ') + '.'] : null;
  }
  const both = (a, b) => a && b ? [a[0] + b[0], a[1] + ' ' + b[1]] : a || b;
  // Where a part is drawn on a model: { at, page, src, sure }. at = null when we do not know.
  function of(m, part) {
    const p = m && P[m.id] && P[m.id][part], H = typeof module !== 'undefined' ? require('./held.js') : root.AtlasHeld; if (!p || H && H.WITHDRAWN.has(p[2] || BOOK[m.id] || m.man)) return { at: null, sure: false };   // not known, or known only from a withdrawn manual
    return { at: p[0], page: p[1], src: p[2] || BOOK[m.id] || m.man, sure: !['hood', 'brake'].includes(p[0]) && !(part === 'fuse' && p[0] === 'glove'), note: both(p[3] ? [p[3], p[4]] : part === 'fuse' ? inside(m) : null, beside(m, part, p[0])) };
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
  const API = { P, BOOK, KINDS, WORDS, ROUGH, of, say, view, has, jump, JUMP, posts };
  if (typeof module !== 'undefined') module.exports = API; else root.CarPlaces = API;
})(typeof window !== 'undefined' ? window : globalThis);
