// Which models a question names, such as "my Prius won't start" while another car is selected. app.js then offers to switch, so nobody reads
// steps for the wrong machine. Only names that mean one thing are listed: "E8" alone is also an error code and "GO" is an everyday word.
// A close relative that is not covered (Prius Prime, Ioniq 5 N, Dinamica Plus) must not be taken for the one that is.
(function (root) {
  // [section, model ids, pattern]. The first match uses up its words, so the longer name stands before the shorter one.
  const NAMES = [
    ['coffee', 'bes500', 'bambino plus|bes ?500[a-z]{0,6}'], ['coffee', 'bes450', 'bambino|bes ?450[a-z]{0,6}'], ['coffee', 'bes870', 'barista express(?! impress)|bes ?870[a-z]{0,6}'],
    ['coffee', 'bes878', 'barista pro|bes ?878[a-z]{0,6}'], ['coffee', 'bes880', 'barista touch(?! impress)|bes ?880[a-z]{0,6}'], ['coffee', 'bes920', 'breville dual boiler|bes ?920[a-z]{0,6}'],
    ['coffee', 'ec260', 'stilosa|ec ?260[a-z]{0,6}'], ['coffee', 'ec685', 'dedica|ec ?685[a-z]{0,6}'], ['coffee', 'ec9155', 'specialista arte|ec ?9155[a-z]{0,6}'],
    ['coffee', 'e24', 'gaggia classic|gaggia e24'], ['coffee', 'silvia', 'rancilio silvia|silvia'], ['coffee', 'anna', 'lelit anna|pl41tem'], ['coffee', 'marax', 'mara ?x|pl62x'],
    ['coffee', 'bianca', 'lelit bianca|bianca|pl162t'], ['coffee', 'go', 'profitec go'], ['coffee', 'appartamento', 'appartamento'], ['coffee', 'mini', 'linea mini'],
    ['coffee', 'kes6403', 'kes ?6403[a-z]{0,6}'], ['coffee', 'kes6551', 'kes ?6551[a-z]{0,6}'],
    ['coffee', 'ep3241', 'philips 3200|飞利浦 ?3200|3200 lattego|ep ?3241'], ['coffee', 'ep2220', 'philips 2200|飞利浦 ?2200|ep ?2220'], ['coffee', 'ecam29043', 'magnifica evo|ecam ?290 ?43( ?[a-z]{1,3})?'],
    ['coffee', 'ecam35075', 'dinamica(?! plus)|ecam ?350 ?75( ?[a-z]{1,3})?'], ['coffee', 'e8', 'jura e8|优瑞 ?e8'], ['coffee', 'magentaplus', 'magenta plus'],
    ['coffee', 'kminiplus', 'k ?mini plus'], ['coffee', 'kmini', 'k ?mini'], ['coffee', 'kslim', 'k ?slim'], ['coffee', 'kselect', 'k ?select'], ['coffee', 'kelite', 'k ?elite'],
    ['coffee', 'ksupremeplus', 'k ?supreme plus'], ['coffee', 'vertuoplus', 'vertuo ?plus|bnv ?220[a-z]{0,3}'], ['coffee', 'vertuonext', 'vertuo ?next|bnv ?520[a-z]{0,3}'], ['coffee', 'essenzamini', 'essenza mini|en ?85[a-z]{0,2}'],
    ['ebike', 'xp3', '(?:lectric ?)?xp ?3(?: ?0)?(?! ?(?:amp|v|gen))(?: ?(?:step ?thr(?:u|ough)|long range))?'], ['ebike', 'level2', 'aventon level ?2|level ?2 (?:step ?through|step ?thru|commuter|e ?bike)'], ['ebike', 'level3', 'aventon level ?3|level ?3 (?:step ?through|step ?thru|commuter|e ?bike)'],
    ['ebike', 'aventure2', '(?:aventon ?)?aventure ?2(?: step ?thr(?:u|ough))?'], ['ebike', 'aventure3', '(?:aventon ?)?aventure ?3(?: step ?thr(?:u|ough))?'],
    ['ebike', 'xp4', '(?:lectric ?)?xp ?4(?: ?0)?(?: ?(?:750|500|standard|long range))?'],
    ['printer', 'a1mini', 'a1 ?mini'], ['printer', 'p1s', '(?:bambu ?(?:lab )?|拓竹 ?)?p1s'], ['printer', 'centauricarbon', 'centauri carbon(?! 2)'], ['printer', 'a1', '(?:bambu ?(?:lab )?|拓竹 ?)a1'],
    ['car', 'camryh', 'camry (hybrid|hev)|凯美瑞 ?(混动|双擎)|(混动|双擎)版? ?(凯美瑞|camry)'], ['car', 'accordh', 'accord (hybrid|hev)|雅阁 ?(混动|锐 ?混动)|混动版? ?(雅阁|accord)'], ['car', 'crvh', 'cr ?v (e:? ?hev|hybrid)|cr ?v ?(混动|双擎|锐 ?混动)|混动版?的? ?cr ?v'],
    ['car', 'camry camryh', 'camry|凯美瑞'], ['car', 'accord accordh', '(?<!own )accord|雅阁'], ['car', 'crv crvh', 'cr ?v'], ['car', 'prius', 'prius(?! (prime|c|v)\\b)|普锐斯'],
    ['car', 'f150', 'f ?150(?! lightning)'], ['car', 'silverado', 'silverado(?! (ev|2500|3500))|索罗德|西尔维拉多'], ['car', 'ram1500', '(ram|公羊) ?1500'], ['car', 'modely', 'model ?y'],
    ['car', 'sierra', 'gmc sierra(?! (ev|2500|3500))|sierra 1500'], ['car', 'rav4', 'rav ?4( ?荣放)?(?! prime)|荣放'], ['car', 'tacoma', 'tacoma|塔科马'], ['car', 'rogue', 'rogue(?! sport)'], ['car', 'corolla', 'corolla(?! cross)|卡罗拉'],
    ['car', 'civic', 'civic|思域'], ['car', 'sentra', 'sentra'], ['car', 'explorer', 'ford explorer|explorer|探险者'], ['car', 'nautilus', 'nautilus|航海家'], ['car', 'grandcherokee', 'grand cherokee|大切诺基'],
    ['car', 'durango', 'durango|杜兰戈'], ['car', 'pacifica', 'pacifica'], ['car', 'xt5', 'xt5'], ['car', 'encoregx', 'encore gx'], ['car', 'tucson', 'tucson|途胜'], ['car', 'elantra', 'elantra(?! n\\b)|伊兰特'],
    ['car', 'sportage', 'sportage|智跑|狮跑'], ['car', 'gv70', 'gv70'], ['car', 'rx350', 'rx ?350(?!h)'], ['car', 'mdx', 'mdx'], ['car', 'qx60', 'qx60'], ['car', 'outlander', 'outlander(?! phev)|欧蓝德'], ['car', 'cx5', 'cx ?5'],
    ['car', 'outback', 'outback|傲虎'], ['car', 'forester', 'forester|森林人'], ['car', 'odyssey', '(?:honda |本田 ?)?odyssey|奥德赛'], ['car', 'pilot', '(?:honda |本田 ?)?pilot'], ['car', 'bronco', '(?:ford |福特 ?)?bronco(?! ?sport)|福特烈马(?! ?sport)|(?<!小)烈马(?! ?sport)'], ['car', 'broncosport', '(?:ford |福特 ?)?bronco ?sport|烈马 ?sport|小烈马'], ['car', 'traverse', '(?:chevy |chevrolet |雪佛兰 ?)?traverse|探岳者'], ['car', 'nx350', '(?:lexus |雷克萨斯 ?)?nx ?350(?!h)'], ['car', 'sienna', '(?:toyota |丰田 ?)?sienna|塞纳|赛那'], ['car', 'tundra', '(?:toyota |丰田 ?)?tundra|坦途'], ['car', 'grandhighlander', '(?:toyota |丰田 ?)?grand highlander'], ['car', 'fourrunner', '(?:toyota |丰田 ?)?4 ?runner|超霸'], ['car', 'corollacross', '(?:toyota |丰田 ?)?corolla cross|卡罗拉 ?cross|卡罗拉锐放|锐放'], ['car', 'cx50', 'cx ?50'], ['car', 'palisade', 'palisade'], ['car', 'k4', 'k4'], ['car', 'crosstrek', 'crosstrek|旭豹'], ['car', 'hrv', 'hr[ -]?v|缤智'], ['car', 'trax', '(?:chevy |chevrolet |雪佛兰 ?)?trax|创酷'], ['car', 'equinox', '(?:chevy |chevrolet |雪佛兰 ?)?equinox|探界者'], ['car', 'wrangler', 'jeep wrangler|wrangler|牧马人'], ['car', 'maverick', 'ford maverick|maverick'], ['car', 'x1', 'bmw x1|宝马 ?x1'], ['car', 'x5', 'bmw x5|宝马 ?x5'], ['car', 'bmw3', '(?:bmw |宝马 ?)3 ?series|3 series|(?:宝马 ?)?3 ?系|(?:bmw |宝马 ?)?(?:330|m340|320|328|335|340)i(?: xdrive)?'], ['car', 'santafe', 'santa ?fe|胜达'], ['car', 'telluride', 'telluride'], ['car', 'glc', 'glc'], ['car', 'x3', 'bmw x3|宝马 ?x3'], ['car', 'countryman', 'countryman'], ['car', 'tiguan', 'tiguan|途观'], ['car', 'q5', 'audi s?q5|奥迪 ?q5'],
    ['car', 'cayenne', 'cayenne(?! pepper)|卡宴'], ['car', 'xc60', 'xc60'], ['car', 'defender', 'defender|路虎卫士'], ['car', 'r1s', 'r1s'], ['car', 'ioniq5', 'ioniq ?5(?! n\\b)'], ['car', 'bz4x', 'bz4x'],
    ['car', 'mache', 'mach ?e|mustang mach'], ['car', 'prologue', 'prologue']
  ].map(([cat, ids, re]) => [cat, ids.split(' '), new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g')]);
  // Close relatives that are not covered, though the plain name is: [words of the name, its endings, name]. Their steps and numbers differ, most of
  // all on a hybrid, so such a car is never taken for the one in the list. HY = any hybrid or plug-in version.
  const HY = '(?:plug ?in ?)?hybrid|phev|hev|e ?hev|插电?式?混动?|混动|双擎', KIN = [
    ['tucson|途胜', HY, 'Hyundai Tucson Hybrid'], ['elantra|伊兰特', HY, 'Hyundai Elantra Hybrid'], ['elantra|伊兰特', 'n', 'Hyundai Elantra N'], ['ioniq ?5', 'n', 'Hyundai Ioniq 5 N'], ['sportage|智跑', HY, 'Kia Sportage Hybrid'],
    ['pacifica', HY, 'Chrysler Pacifica Hybrid'], ['explorer|探险者', HY, 'Ford Explorer Hybrid'], ['nautilus|航海家', HY, 'Lincoln Nautilus Hybrid'], ['f ?150', 'lightning|闪电', 'Ford F-150 Lightning'], ['f ?150', HY + '|power ?boost', 'Ford F-150 Hybrid'],
    ['corolla cross|锐放', HY, 'Toyota Corolla Cross Hybrid'], ['corolla|卡罗拉', HY, 'Toyota Corolla Hybrid'], ['rav ?4', 'prime|phev|plug ?in(?: hybrid)?', 'Toyota RAV4 Prime'], ['rav ?4|荣放', HY, 'Toyota RAV4 Hybrid'], ['tacoma|塔科马', HY + '|i ?force max', 'Toyota Tacoma Hybrid'],
    ['prius|普锐斯', 'prime|phev|plug ?in(?: hybrid)?|插混|插电', 'Toyota Prius Prime'], ['prius', 'c', 'Toyota Prius c'], ['prius', 'v', 'Toyota Prius v'], ['civic|思域', HY, 'Honda Civic Hybrid'], ['civic|思域', 'type ?r', 'Honda Civic Type R'],
    ['cr ?v', 'phev|plug ?in(?: hybrid)?|e ?fcev', 'Honda CR-V plug-in'], ['silverado', '2500(?: ?hd)?|3500(?: ?hd)?|hd', 'Chevrolet Silverado HD'], ['silverado', 'ev', 'Chevrolet Silverado EV'], ['sierra', '2500(?: ?hd)?|3500(?: ?hd)?|hd', 'GMC Sierra HD'], ['sierra', 'ev', 'GMC Sierra EV'],
    ['ram', '2500|3500', 'Ram HD'], ['grand cherokee|大切诺基', HY + '|4xe', 'Jeep Grand Cherokee 4xe'], ['rogue', 'sport', 'Nissan Rogue Sport'], ['rogue', HY, 'Nissan Rogue Plug-in Hybrid'], ['outlander|欧蓝德', HY, 'Mitsubishi Outlander PHEV'], ['outlander', 'sport', 'Mitsubishi Outlander Sport'],
    ['rx', '350h|450h ?\\+?|500h', 'Lexus RX Hybrid'], ['rx ?350', HY, 'Lexus RX Hybrid'], ['gv70', 'ev|electrified|纯电', 'Genesis Electrified GV70'], ['electrified', 'gv70', 'Genesis Electrified GV70'], ['glc', HY + '|350 ?e', 'Mercedes-Benz GLC plug-in hybrid'], ['x3', HY + '|30 ?e|xdrive ?30e', 'BMW X3 plug-in hybrid'],
    ['countryman', HY + '|se|electric|纯电', 'MINI Countryman plug-in or electric'], ['q5', HY + '|55 ?tfsi ?e|e', 'Audi Q5 plug-in hybrid'], ['cayenne|卡宴', HY + '|e ?hybrid', 'Porsche Cayenne E-Hybrid'], ['xc60', HY + '|recharge|t8', 'Volvo XC60 plug-in hybrid'], ['defender|路虎卫士', HY + '|p400e|p300e', 'Land Rover Defender plug-in hybrid'],
    ['outback', HY, 'Subaru Outback Hybrid'], ['forester', HY, 'Subaru Forester Hybrid'], ['nx ?350', HY, 'Lexus NX Hybrid'], ['nx', '350h|450h ?\\+?', 'Lexus NX Hybrid'], ['tundra|坦途', HY + '|i ?force max', 'Toyota Tundra Hybrid'], ['grand highlander', HY, 'Toyota Grand Highlander Hybrid'], ['4 ?runner', HY + '|i ?force max', 'Toyota 4Runner Hybrid'], ['cx ?50', HY, 'Mazda CX-50 Hybrid'], ['palisade', HY, 'Hyundai Palisade Hybrid'], ['crosstrek', HY, 'Subaru Crosstrek Hybrid'], ['equinox|探界者', 'ev|electric|电动', 'Chevrolet Equinox EV'], ['wrangler|牧马人', HY + '|4 ?xe', 'Jeep Wrangler 4xe'], ['maverick', HY, 'Ford Maverick Hybrid'], ['bmw|宝马', 'i ?x1', 'BMW iX1'], ['x5', 'm', 'BMW X5 M'], ['x5', HY + '|xdrive ?(?:40|45|50) ?e|(?:45|50) ?e', 'BMW X5 plug-in hybrid'], ['bmw|宝马', 'm3', 'BMW M3'], ['bmw|宝马', '330 ?e', 'BMW 330e plug-in hybrid'], ['(?:bmw |宝马 ?)?3 ?(?:series|系)', HY + '|330 ?e', 'BMW 330e plug-in hybrid'], ['santa ?fe', 'sport|xl', 'Hyundai Santa Fe Sport or XL'], ['santa ?fe|胜达', HY, 'Hyundai Santa Fe Hybrid'], ['cx ?5', HY, 'Mazda CX-5 Hybrid'], ['barista express', 'impress', 'Breville Barista Express Impress'], ['barista touch', 'impress', 'Breville Barista Touch Impress'], ['dinamica', 'plus', "De'Longhi Dinamica Plus"], ['magnifica', 's|start|plus', "De'Longhi Magnifica S, Start or Plus"]
  ].map(([name, end, full]) => [new RegExp(`(?<![a-z0-9])(?:(?:${name})(?: (?:19|20)\\d\\d| awd| 4wd| suv)? ?(?:${end})(?![a-z0-9])|(?:${name === 'q5' || /^(c|v|n|s|hd|ev|e)$/.test(end) ? '(?!)' : end})版?的? ?(?:${name})(?![a-z0-9]))`, 'g'), full]);
  // Printers that are not covered. Their layout, error codes and temperatures differ from the four that are.
  const PRINTERS = [['centauri carbon 2(?: combo)?', 'Elegoo Centauri Carbon 2'], ['elegoo centauri(?! carbon)', 'Elegoo Centauri'], ['p1p', 'Bambu Lab P1P'], ['p2s', 'Bambu Lab P2S'], ['bambu ?(?:lab )?x1(?: carbon|c|e)?|x1 carbon|x1c', 'Bambu Lab X1'], ['h2d|h2s', 'Bambu Lab H2'], ['ender ?[35][a-z0-9]{0,3}', 'Creality Ender'], ['creality k[12][a-z]?', 'Creality K series'],
    ['prusa(?: mk ?\\d\\w*| mini| core one)?', 'Prusa'], ['anycubic(?: \\w+)?', 'Anycubic'], ['neptune ?[34]', 'Elegoo Neptune']].map(([re, full]) => [new RegExp('(?<![a-z0-9])(?:' + re + ')(?![a-z0-9])', 'g'), full]);
  // E-bikes that are not covered. Their codes, charging ports and brakes differ, and a few have recalls of their own.
  const BIKES = [['(?:lectric ?)?xp ?2(?: ?0)?(?! ?(?:amp|v|gen))|lectric xp lite(?: ?2)?|xp lite', 'Lectric XP 2.0 or Lite'], ['lectric (?:one|xpress|xpeak|xpedition)|xpedition|xpeak', 'Lectric'], ['(?:aventon ?)?(?:aventure(?! ?[23](?![0-9]))(?: ?[1m])?|level ?[14] (?:step ?through|commuter)|pace ?(?:350|500|3|4)|soltera(?: ?2)?|sinch(?: ?2)?|abound|ramblas)|aventon(?! (?:level|aventure) ?[23](?![0-9]))(?: (?:level|pace|current)(?: ?\\d+)?)?', 'Aventon'],
    ['rad ?(?:runner|rover|wagon|expand|city|mission|kick)[a-z]*(?: ?(?:plus|\\d))?|rad power', 'Rad Power Bikes'], ['velotric(?: \\w+)?', 'Velotric'], ['super ?73', 'Super73'], ['ride1up(?: \\w+)?', 'Ride1Up'], ['himiway', 'Himiway'], ['heybike', 'Heybike'], ['engwe', 'Engwe'], ['juiced', 'Juiced'], ['(?:specialized )?turbo (?:vado|como|levo)', 'Specialized Turbo']].map(([re, full]) => [new RegExp('(?<![a-z0-9])(?:' + re + ')(?![a-z0-9])', 'g'), full]);
  // Other models people ask about under a Chinese name, or by a name that match.js does not know.
  const ELSE = [['汉兰达', 'Toyota Highlander'], ['红杉', 'Toyota Sequoia'], ['奥德赛', 'Honda Odyssey'], ['飞度', 'Honda Fit'], ['天籁', 'Nissan Altima'], ['索纳塔', 'Hyundai Sonata'], ['角斗士', 'Jeep Gladiator'], ['帕萨特', 'Volkswagen Passat'], ['捷达', 'Volkswagen Jetta'], ['野马(?! ?mach)', 'Ford Mustang'],
    ['macan', 'Porsche Macan'], ['id ?4', 'Volkswagen ID.4'], ['nissan leaf', 'Nissan Leaf'], ['bolt (?:ev|euv)', 'Chevrolet Bolt'], ['breville oracle|oracle (?:touch|jet)', 'Breville Oracle'], ['infuser|bes ?840[a-z]{0,6}', 'Breville Infuser']].map(([re, full]) => [new RegExp('(?<![a-z0-9])(?:' + re + ')(?![a-z0-9])', 'g'), full]);
  const flat = q => ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.]+/g, ' ').replace(/ +/g, ' ') + ' ';
  // The model a question names that is not covered, or null.
  const missing = q => { const s = flat(q), hit = [...KIN, ...ELSE, ...PRINTERS, ...BIKES].find(([re]) => s.search(re) >= 0); return hit ? hit[1] : null; };
  function find(q) {
    let s = flat(q); const out = [];
    for (const [re] of KIN) s = s.replace(re, ' | ');
    for (const [cat, ids, re] of NAMES) { const t = s.replace(re, ' | '); if (t !== s) { s = t; for (const id of ids) if (!out.some(x => x.id === id)) out.push({ cat, id }); } }
    return out;
  }
  // The model year a question gives its car: "2015 Honda CR-V", "CR-V, 2015", "'15 CR-V", "2015 款". null = none. An amount, a distance, an engine speed, a fault code
  // or the year it was bought is not one.
  const Y4 = /(?<![\d$€£¥￥.,\/a-z])(19[89]\d|20[0-4]\d)(?![\d%]|[.,]\d)/gi, NOTYEAR = /^\s*(?:miles?|mi\b|k?m\b|k\b|dollars?|bucks|usd|美元|美金|美刀|刀|块|元|加元|人民币|rpm|转|psi|pounds?|lbs?|mah|w\b|英里|公里|年\s*(?:\d|买|换|修|开始|的时候|以后|之后|[初底中]))/i, WHEN = /(?:\b(?:in|since|until|till|by|before|after|during|early|late|mid|end of|summer|winter|spring|fall|january|february|march|april|may|june|july|august|september|october|november|december|(?:bought|got|had|replaced|changed|done)(?: (?:it|her|him|them|new|used))?(?: in)?)|[$€£¥￥]|买于|从|自)\s*$/i;
  const FAR = /^\s*(?:\w+ )?(?:and|my|the|with|when|on|in|at|of)\b/i, ALONE = /^\s*(?:$|[,.;!?)，。；！？）]|(?:and|with|but|front|rear|brakes?|awd|suv|sedan|hybrid|ex|lx)\b|前|后|的|，)/i;
  const BRAND = /^\s*(?:ford|chevy|chevrolet|gmc|honda|toyota|nissan|tesla|lincoln|jeep|dodge|chrysler|cadillac|buick|hyundai|kia|genesis|lexus|acura|infiniti|mitsubishi|mazda|subaru|mercedes|benz|bmw|mini|volkswagen|vw|audi|porsche|volvo|land rover|rivian|ram|pontiac|saturn|scion|丰田|本田|福特|雪佛兰|日产|尼桑|特斯拉|林肯|吉普|道奇|克莱斯勒|凯迪拉克|别克|现代|起亚|捷尼赛思|雷克萨斯|讴歌|英菲尼迪|三菱|马自达|斯巴鲁|奔驰|宝马|大众|奥迪|保时捷|沃尔沃|路虎)/i;
  const names = s => BRAND.test(s) || find(s).length > 0 || !!missing(s);
  function year(q) {
    const s = String(q || ''), short = /(?:['’‘]\s?(\d\d)(?=\s+[a-z\u4e00-\u9fff])|(?<!\d)(\d\d)(?=\s?款))/i.exec(s), weak = [];
    for (const m of s.matchAll(Y4)) {
      const after = s.slice(m.index + 4), before = s.slice(0, m.index); if (NOTYEAR.test(after)) continue;
      if (/^\s*年?\s*款|^\s*年?(?:的|产|式|出厂)|^\s*model\b/i.test(after)) return +m[1]; if (WHEN.test(before)) continue;
      if (!FAR.test(after) && names(after.split(/[,.;!?，。；！？]/)[0].slice(0, 32))) return +m[1];
      // After the name, or on its own: only where the words say "it is a 2015", never "the 2021 battery".
      if (/(?:^|\b(?:is|was|a|an|mine|its|['’]s)|[,(，（是])\s*$/i.test(before) && ALONE.test(after)) weak.push(+m[1]); else if (!/\b(?:had|has|have|the|of|with|my|new)\s*$/i.test(before) && names(before.split(/[.;!?。；！？]/).pop().slice(-28))) return +m[1];
    }
    if (short) { const n = +(short[1] || short[2]); return n + (n < 50 ? 2000 : 1900); }
    return weak.length ? weak[0] : null;
  }
  // The model years a car's figures come from: the year of the manual they were read in. Its neighbours may be the same generation, but nobody has compared them, so
  // they do not count. BOOK = where the line about the manual does not start with that year; none = no year is given for it.
  const BOOK = { tacoma: [], modely: [], r1s: [2024], x5: [2021], x1: [2023] };
  const yearsOf = m => BOOK[m.id] || (m.basis ? [+(m.basis[1].match(/\b20\d\d\b/) || [0])[0]].filter(Boolean) : []), covers = (m, y) => !m.basis || yearsOf(m).includes(y);
  const api = { find, missing, NAMES, year, yearsOf, covers };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasNamed = api;
})(typeof self !== 'undefined' ? self : this);
