// Washing machines: parts, sources, what counts as a danger here, and the search. The answers are in wash-models.js.
// One kind and one problem so far: an LG front load washer that shakes in the spin. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const LG = 'https://www.lg.com/us/support/help-library/';
  const PARTS = {
    wdrum: ['滚筒', 'Drum'], laundry: ['衣服', 'Laundry'], wfeet: ['机脚', 'Leveling feet'], shipbolts: ['运输螺栓', 'Shipping bolts'], foamblock: ['泡沫托', 'Foam block'],
    wkeys: ['按键和屏幕', 'Buttons and display'], wdoor: ['门', 'Door'], wbody: ['机身', 'Body']
  };
  const S = {
    lwshake: ['LG: vibration of a washing machine', LG + 'lg-washer-troubleshooting-vibration-issues-CT10000010-1366656981583'], lwtest: ['LG: vibration of a washing machine, with a test run', LG + 'lg-washer-troubleshooting-vibration-issues-on-an-lg-washing-machine-CT10000010-1400517829363'],
    lwue: ['LG: front load washer with a UE (unbalanced) error', LG + 'lg-front-load-washer-how-to-resolve-a-ue-error--20154453962404'], lwcodes: ['LG: washer error codes', LG + 'lg-washer-error-code-list--20150140270078'],
    lwwhirl: ['Whirlpool: a front load washer that vibrates or walks', 'https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Noise_and_Vibration/Vibration/Vibration,_Walking_or_Off_Balance_-_Front_Load_Washer'], lwsam: ['Samsung: a washing machine that shakes too much', 'https://www.samsung.com/us/support/troubleshoot/TSG10007111']
  };

  // Everyday words that sound like danger and are not: burnt or smoky clothes, a shock absorber, static in the laundry.
  const HARMLESS = new RegExp([
    '(?:衣服|裤子|毛衣|裙子)[^，。,.]{0,6}(?:烟味|焦味|静电)', '减震器?', '(?:像|跟|快)要?(?:爆炸|炸)(?:了|开)?(?:一样|似的)?', '\\bshock absorbers?\\b', '\\b(?:clothes|laundry|shirts?|jeans)\\b[^.!?]{0,20}\\b(?:smell of smoke|smell like smoke|smoky|static)\\b', '\\bsmoky (?:clothes|laundry|shirts?)\\b', '\\bstatic (?:cling|electricity|shocks?)\\b', '\\bfir(?:e|es|ed|ing) (?:it |this )?up\\b'
  ].join('|'), 'gi');
  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names a washing machine (risk.js).
  function risk(question) {
    const q = calm(M.undenied(M.plain(question))), r = kind => ({ ...(kind && { kind }), vague: true });
    if (base.FLAME.test(q)) return r('fire');
    const b = base.risk(q); return b ? r(b.kind) : null;
  }

  // Everything here is about a washing machine, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:lg ?)?(?:滚筒)?洗衣机的?|\b(?:my |our |the |this |a |an )?(?:lg )?(?:front[- ]?load(?:er|ing)? )?(?:washing machine|washer)(?:'s)?\b|\bwm ?\d{4}\w*\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /洗衣机|滚筒|脱水|\b(?:washing machines?|laundry|spin cycle|front[- ]?load(?:er|ing)?|shipping bolts?)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-27', risk, calm, search };
  if (node) module.exports = api; else root.WashAtlas = api;
})(typeof self !== 'undefined' ? self : this);
