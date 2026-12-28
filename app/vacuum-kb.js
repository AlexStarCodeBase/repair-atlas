// Robot vacuums: parts, sources, what counts as a danger here, and the search. The answers are in vacuum-models.js.
// Everything is in our own words; nothing is copied from a maker's page or manual.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const KN = 'https://homesupport.irobot.com/articles/en_US/Knowledge/', RB = 'https://support.roborock.com/hc/en-us/article_attachments/', CF = 'https://d2211byn0pk9fi.cloudfront.net/spree/accessories/attachments/';
  const PARTS = {
    dustbin: ['尘盒', 'Bin'], filter: ['滤网', 'Filter'], brushes: ['主刷', 'Main brushes'], bearings: ['黄色轴套', 'Yellow brush bearings'], guard: ['主刷盖板', 'Brush guard'],
    buttons: ['顶部按键', 'Buttons on top'], side: ['边刷', 'Edge brush'], caster: ['前轮', 'Front caster wheel'], wheels: ['侧轮', 'Side wheels'], body: ['机身', 'Body'],
    bumper: ['前挡板', 'Front bumper'], dock: ['充电座', 'Charging base']
  };
  const S = {
    rvcare: ['iRobot: care of the Roomba 600 series', KN + '8247'], rvbin: ['iRobot: cleaning the Roomba 600 series bin and filter', KN + '5972'], rvbrush: ['iRobot: cleaning the Roomba 600 and 700 series brushes', KN + '2077'],
    rvspot: ['iRobot: Roomba cleaning modes', KN + '7270'], rvoften: ['iRobot: how often to clean and replace each part', KN + '11179'], rverr: ['iRobot: Roomba 600 series error messages', KN + '641'], rvkinds: ['iRobot: Roomba features and parts by series', KN + '163'],
    // iRobot, for the newer series and for problems that every series shares.
    rvibin: ['iRobot: cleaning the bin and filter, Roomba e, i and j Series', KN + '2449'], rvibrush: ['iRobot: cleaning the main brushes, all Roomba models', KN + '2451'], rvpoor: ['iRobot: poor pickup, Roomba e, i and j Series', KN + '19596'],
    rvioften: ['iRobot: how often to care for a Roomba i Series', KN + '2454'], rvjoften: ['iRobot: how often to care for a Roomba j Series', KN + '31042'], rvierr: ['iRobot: Roomba i Series error messages', KN + '19553'], rverr2: ['iRobot: Roomba Error 2', KN + '8957'],
    rvchg: ['iRobot: a Roomba that does not turn on or charge', KN + '19952'], rvchgerr: ['iRobot: charging errors, all Roomba models', KN + '19598'], rvdockerr: ['iRobot: Error 18, the robot cannot return to its dock', KN + '31099'], rvhome: ['iRobot: a Roomba with Wi-Fi that does not return to its Home Base', KN + '9067'],
    rvwifi: ['iRobot: setting up Wi-Fi in the iRobot Home app', KN + '17734'], rvconn: ['iRobot: a robot that lost its connection', KN + '17735'], rvreboot: ['iRobot: restarting a Roomba, by series', KN + '9087'], rvlight: ['iRobot: what the light ring means', KN + '19505'],
    // Roborock's manuals are on its own support site, with page numbers.
    rkq5: ['Roborock: Q5 manual', RB + '6681935586073'], rkq5p: ['Roborock: Q5+ manual', RB + '5983654392089'], rks7: ['Roborock: S7 manual', RB + '900008254623'], rks8: ['Roborock: S8 manual', RB + '17818535855641'],
    // Shark's support site does not open for us. These are its own owner's guides, as two shops keep them.
    shiq: ["Shark: IQ Robot RV1000AE owner's guide (copy at Home Depot)", 'https://images.thdstatic.com/catalog/pdfImages/68/68efd634-26b0-4b2c-9fa3-234d70635918.pdf'], shai: ["Shark: AI Robot RV2000 owner's guide (copy at Lowe's)", 'https://pdf.lowes.com/productdocuments/41151fa7-48cb-49d0-bb46-c746dd965366/84270957.pdf'],
    eu11: ['eufy: RoboVac 11S manual', 'https://cdn.shopify.com/s/files/1/1353/9755/files/T2108_Manual_51005000959_20180525_148x210mm_V02_EN.pdf'], eu30: ['eufy: RoboVac 30C manual', CF + '73864/T2118_Manual_51005001159_20180809_148x210mm_V01_EN.pdf'], eu15: ['eufy: RoboVac 15C Max manual', CF + '84690/T2128_RoboVac_15C_Max_Manual.pdf?1600929161='],
    euchg: ['eufy: a RoboVac that cannot be charged at all', 'https://service.eufy.com/article-description/What-if-RoboVac-can-t-be-charged-at-all-no-beep-when-placing-it-onto-the-base'], eubeep: ['eufy: RoboVac stops with four beeps', 'https://support.nz.eufy.com/support/solutions/articles/154000244308-what-if-my-robovac-stops-in-the-middle-of-cleaning-with-four-beep-error-'],
    euoff: ['eufy: a RoboVac that is offline', 'https://support.nz.eufy.com/support/solutions/articles/154000240468-what-should-i-do-if-my-robovac-is-offline-'], eureset: ['eufy: resetting the Wi-Fi of a RoboVac', 'https://support.au.eufy.com/support/solutions/articles/154000201619-how-to-factory-reset-my-robovac-s-wifi-']
  };

  // Everyday words that sound like danger and are not: a dead battery, dust that looks like smoke, a floor that sparkles.
  const HARMLESS = new RegExp([
    '(?:电池|电量)(?:又|就|已经|彻底|完全)?(?:死|挂|没电)了?', '烟灰(?:色)?|炉灰|香灰|烟头|烟丝', '\\bbatter(?:y|ies)\\b(?: is| was| just| totally| completely|\'s)* (?:dead|died|dying)\\b|\\bdead batter\\w+', '\\bsparkl\\w*\\b|\\bsparkling clean\\b', '\\b(?:cigarette |fireplace )?ash(?:es)?\\b', '\\bfir(?:e|es|ed|ing) (?:it |this |the \\w+ )?up\\b', '\\bshocking(?:ly)?\\b', '\\bsmok(?:e|ed|ey|y)[ -](?:gr[ae]y|black|detectors?|alarms?)\\b'
  ].join('|'), 'gi');
  // What the older sections do not know: the battery and the charging base of a robot.
  const PACK = '(?:电池|电瓶|充电座|充电器|基座)', PACK_EN = '\\b(?:batter(?:y|ies)|dock|home base|charging base|base|charger)\\b';
  const CELL = new RegExp([
    `${PACK}[^，。,.没不]{0,10}(?:鼓|胀|漏液|变形|熔|化了|很烫|好烫|太烫|特别烫|烫手|发烫|嘶嘶|滋滋)`, `${PACK_EN}[^.!?]{0,24}\\b(?:swoll?en|swell\\w*|bulg\\w*|puffy|leak\\w*|melt\\w*|hiss\\w*|(?:very|too|really|burning|scorching) hot|hot to (?:the )?touch)\\b`, `\\b(?:swoll?en|bulging|puffy|leaking|melted)\\b[^.!?]{0,14}${PACK_EN}`
  ].join('|'), 'i');
  const WARMISH = new RegExp(`${PACK}[^，。,.不没]{0,8}(?:热|烫)|${PACK_EN}[^.!?]{0,20}\\b(?:hot|warm)\\b`, 'i'), SMELL = /怪味|异味|\b(?:weird|strange|odd|funny|plastic) smell/i;

  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names a robot vacuum (risk.js).
  function risk(question) {
    const q = calm(M.undenied(M.plain(question))), r = kind => ({ ...(kind && { kind }), vague: true });
    if (base.FLAME.test(q)) return r('fire');
    if (CELL.test(q)) return r();
    const b = base.risk(q); return b ? r(b.kind) : null;
  }
  const unsure = question => { const q = calm(M.undenied(M.plain(question))); return WARMISH.test(q) || SMELL.test(q); };

  // Everything here is about a robot vacuum, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:扫地|扫拖|吸尘)(?:机器人|机)的?|\b(?:my |our |the |this |a |an )?(?:(?:irobot |i robot )?(?:roomba|robot vac(?:uum)?(?: cleaner)?|robotic vacuum)(?: 6\d\d| [ij]\d?)?|roborock(?: [qs]\d)?|(?:eufy )?robo ?vac(?: \d\dc?s?)?|eufy(?: \d\d[cs])?|shark(?: iq| ai)?(?: robot)?)(?: series)?(?:'s)?\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /扫地机|扫拖|吸尘机器人|尘盒|主刷|边刷|\b(?:roomba|irobot|roborock|robo ?vac|robot vac(?:uum)?s?|robotic vacuums?|home base)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-28', risk, unsure, calm, search };
  if (node) module.exports = api; else root.VacuumAtlas = api;
})(typeof self !== 'undefined' ? self : this);
