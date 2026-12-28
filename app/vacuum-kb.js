// Robot vacuums: parts, sources, what counts as a danger here, and the search. The answers are in vacuum-models.js.
// One series and one problem so far: the ordinary Roomba 600 series that leaves debris behind. Everything is in our own words; nothing is copied from iRobot's pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const KN = 'https://homesupport.irobot.com/articles/en_US/Knowledge/';
  const PARTS = {
    dustbin: ['尘盒', 'Bin'], filter: ['滤网', 'Filter'], brushes: ['主刷', 'Main brushes'], bearings: ['黄色轴套', 'Yellow brush bearings'], guard: ['主刷盖板', 'Brush guard'],
    buttons: ['顶部按键', 'Buttons on top'], side: ['边刷', 'Edge brush'], caster: ['前轮', 'Front caster wheel'], wheels: ['侧轮', 'Side wheels'], body: ['机身', 'Body']
  };
  const S = {
    rvcare: ['iRobot: care of the Roomba 600 series', KN + '8247'], rvbin: ['iRobot: cleaning the Roomba 600 series bin and filter', KN + '5972'], rvbrush: ['iRobot: cleaning the Roomba 600 and 700 series brushes', KN + '2077'],
    rvspot: ['iRobot: Roomba cleaning modes', KN + '7270'], rvoften: ['iRobot: how often to clean and replace each part', KN + '11179'], rverr: ['iRobot: Roomba 600 series error messages', KN + '641'], rvkinds: ['iRobot: Roomba features and parts by series', KN + '163']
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
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:扫地|扫拖|吸尘)(?:机器人|机)的?|\b(?:my |our |the |this |a |an )?(?:irobot |i robot )?(?:roomba|robot vac(?:uum)?(?: cleaner)?|robotic vacuum)(?: 6\d\d| 600)?(?: series)?(?:'s)?\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /扫地机|扫拖|吸尘机器人|尘盒|主刷|边刷|\b(?:roomba|irobot|robot vac(?:uum)?s?|robotic vacuums?|home base)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-27', risk, unsure, calm, search };
  if (node) module.exports = api; else root.VacuumAtlas = api;
})(typeof self !== 'undefined' ? self : this);
