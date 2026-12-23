// Which models a question names, such as "my Prius won't start" while another car is selected. app.js then offers to switch, so nobody reads
// steps for the wrong machine. Only names that mean one thing are listed: "E8" alone is also an error code and "GO" is an everyday word.
// A close relative that is not covered (Prius Prime, Ioniq 5 N, Dinamica Plus) must not be taken for the one that is.
(function (root) {
  // [section, model ids, pattern]. The first match uses up its words, so the longer name stands before the shorter one.
  const NAMES = [
    ['coffee', 'bes500', 'bambino plus|bes ?500'], ['coffee', 'bes450', 'bambino|bes ?450'], ['coffee', 'bes870', 'barista express(?! impress)|bes ?870'],
    ['coffee', 'bes878', 'barista pro|bes ?878'], ['coffee', 'bes880', 'barista touch(?! impress)|bes ?880'], ['coffee', 'bes920', 'breville dual boiler|bes ?920'],
    ['coffee', 'ec260', 'stilosa|ec ?260'], ['coffee', 'ec685', 'dedica|ec ?685'], ['coffee', 'ec9155', 'specialista arte|ec ?9155'],
    ['coffee', 'e24', 'gaggia classic|gaggia e24'], ['coffee', 'silvia', 'rancilio silvia|silvia'], ['coffee', 'anna', 'lelit anna|pl41tem'], ['coffee', 'marax', 'mara ?x|pl62x'],
    ['coffee', 'bianca', 'lelit bianca|bianca|pl162t'], ['coffee', 'go', 'profitec go'], ['coffee', 'appartamento', 'appartamento'], ['coffee', 'mini', 'linea mini'],
    ['coffee', 'kes6403', 'kes ?6403'], ['coffee', 'kes6551', 'kes ?6551'],
    ['coffee', 'ep3241', 'philips 3200|飞利浦 ?3200|3200 lattego|ep ?3241'], ['coffee', 'ep2220', 'philips 2200|飞利浦 ?2200|ep ?2220'], ['coffee', 'ecam29043', 'magnifica evo|ecam ?29043'],
    ['coffee', 'ecam35075', 'dinamica(?! plus)|ecam ?35075'], ['coffee', 'e8', 'jura e8|优瑞 ?e8'], ['coffee', 'magentaplus', 'magenta plus'],
    ['coffee', 'kminiplus', 'k ?mini plus'], ['coffee', 'kmini', 'k ?mini'], ['coffee', 'kslim', 'k ?slim'], ['coffee', 'kselect', 'k ?select'], ['coffee', 'kelite', 'k ?elite'],
    ['coffee', 'ksupremeplus', 'k ?supreme plus'], ['coffee', 'vertuoplus', 'vertuo ?plus'], ['coffee', 'vertuonext', 'vertuo ?next'], ['coffee', 'essenzamini', 'essenza mini'],
    ['car', 'camryh', 'camry hybrid|凯美瑞(混动|双擎)|混动凯美瑞'], ['car', 'accordh', 'accord hybrid|雅阁混动|混动雅阁'], ['car', 'crvh', 'cr ?v hybrid|cr ?v ?混动|混动 ?cr ?v'],
    ['car', 'camry camryh', 'camry|凯美瑞'], ['car', 'accord accordh', '(?<!own )accord|雅阁'], ['car', 'crv crvh', 'cr ?v'], ['car', 'prius', 'prius(?! (prime|c|v)\\b)|普锐斯'],
    ['car', 'f150', 'f ?150(?! lightning)'], ['car', 'silverado', 'silverado(?! (ev|2500|3500))|索罗德'], ['car', 'ram1500', 'ram ?1500'], ['car', 'modely', 'model ?y'],
    ['car', 'sierra', 'gmc sierra(?! (ev|2500|3500))|sierra 1500'], ['car', 'rav4', 'rav ?4(?! prime)'], ['car', 'tacoma', 'tacoma|塔科马'], ['car', 'rogue', 'rogue(?! sport)'], ['car', 'corolla', 'corolla(?! cross)|卡罗拉'],
    ['car', 'civic', 'civic|思域'], ['car', 'sentra', 'sentra'], ['car', 'explorer', 'ford explorer|explorer|探险者'], ['car', 'nautilus', 'nautilus|航海家'], ['car', 'grandcherokee', 'grand cherokee|大切诺基'],
    ['car', 'durango', 'durango'], ['car', 'pacifica', 'pacifica'], ['car', 'xt5', 'xt5'], ['car', 'encoregx', 'encore gx'], ['car', 'tucson', 'tucson|途胜'], ['car', 'elantra', 'elantra(?! n\\b)|伊兰特'],
    ['car', 'sportage', 'sportage'], ['car', 'gv70', 'gv70'], ['car', 'rx350', 'rx ?350(?!h)'], ['car', 'mdx', 'mdx'], ['car', 'qx60', 'qx60'], ['car', 'outlander', 'outlander(?! phev)|欧蓝德'], ['car', 'cx5', 'cx ?5'],
    ['car', 'outback', 'outback|傲虎'], ['car', 'glc', 'glc'], ['car', 'x3', 'bmw x3|宝马 ?x3'], ['car', 'countryman', 'countryman'], ['car', 'tiguan', 'tiguan|途观'], ['car', 'q5', 'audi s?q5|奥迪 ?q5'],
    ['car', 'cayenne', 'cayenne(?! pepper)|卡宴'], ['car', 'xc60', 'xc60'], ['car', 'defender', 'defender|路虎卫士'], ['car', 'r1s', 'r1s'], ['car', 'ioniq5', 'ioniq ?5(?! n\\b)'], ['car', 'bz4x', 'bz4x'],
    ['car', 'mache', 'mach ?e|mustang mach'], ['car', 'prologue', 'prologue']
  ].map(([cat, ids, re]) => [cat, ids.split(' '), new RegExp('(?<![a-z0-9])(' + re + ')(?![a-z0-9])', 'g')]);
  function find(q) {
    let s = ' ' + String(q || '').toLowerCase().replace(/[-‐-―_.]+/g, ' ').replace(/ +/g, ' ') + ' '; const out = [];
    for (const [cat, ids, re] of NAMES) { const t = s.replace(re, ' | '); if (t !== s) { s = t; for (const id of ids) if (!out.some(x => x.id === id)) out.push({ cat, id }); } }
    return out;
  }
  const api = { find, NAMES };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasNamed = api;
})(typeof self !== 'undefined' ? self : this);
