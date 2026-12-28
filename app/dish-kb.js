// Dishwashers: parts, sources, what counts as a danger here, and the search. The answers are in dish-models.js.
// One series and one problem so far: a Bosch 300 Series with water left at the bottom. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const BM = 'https://media3.bosch-home.com/Documents/';
  const PARTS = {
    strainer: ['滤网', 'Filter'], pumpcover: ['排水泵盖', 'Pump cover'], drainpump: ['排水泵', 'Drain pump'], drainhose: ['排水管', 'Drain hose'], disposer: ['水槽和厨余处理机', 'Sink and disposal'],
    keys: ['按键和屏幕', 'Buttons and display'], plate: ['铭牌', 'Rating plate'], racks: ['碗篮', 'Racks'], sprays: ['喷臂', 'Spray arms'], frontdoor: ['门', 'Door'], tub: ['内胆', 'Tub']
  };
  const S = {
    dwman: ['Bosch: SHE53B75UC manual', BM + '9001964589_A.pdf'], dwspec: ['Bosch: SHE53B75UC spec sheet', 'https://media3.bsh-group.com/Documents/20744728_SHE53B75UC%20Spec%20Sheet.pdf'],
    dwcodes: ['Bosch: dishwasher error codes', 'https://bosch-home.com/us/owner-support/error-codes/dishwashers'], dwuk: ['Bosch UK: water at the bottom of a dishwasher', 'https://www.bosch-home.co.uk/customer-service/get-support/dishwashers/water-in-tub'],
    dwge: ['GE Appliances: dishwasher not draining', 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=16240'], dwwhirl: ['Whirlpool: dishwasher not draining', 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Not_Draining']
  };

  // Everyday words that sound like danger and are not: food that is burnt on, steam while it dries, a broken glass among the dishes.
  const HARMLESS = new RegExp([
    '(?:烧|烤|煮)(?:焦|糊)(?:了)?的?(?:锅|盘|碗|饭|菜|东西|食物)', '(?:锅|盘子?|碗)(?:底)?(?:烧|烤|煮)?(?:焦|糊)了?', '\\bburn(?:t|ed)[- ](?:on|food|pans?|pots?|rice|cheese)\\b', '\\bsmoked (?:salmon|fish|meat|glass(?:es)?)\\b', '\\bsparkl\\w*\\b', '(?:玻璃|杯子?|碗|盘子?)(?:都|又|被)?(?:碎|裂|破)了?', '\\b(?:glass|cup|plate|bowl|dish)(?:es|s)? (?:is |was |got |are )?(?:broken|broke|shattered|cracked|chipped)\\b', '\\bbroken (?:glass(?:es)?|cups?|plates?|dish(?:es)?)\\b'
  ].join('|'), 'gi');
  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names a dishwasher (risk.js).
  function risk(question) {
    const q = calm(M.undenied(M.plain(question))), r = kind => ({ ...(kind && { kind }), vague: true });
    if (base.FLAME.test(q)) return r('fire');
    const b = base.risk(q); return b ? r(b.kind) : null;
  }
  const unsure = question => base.unsure ? base.unsure(calm(question)) : false;

  // Everything here is about a dishwasher, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:博世)?洗碗机的?|\b(?:my |our |the |this |a |an )?(?:bosch )?(?:300 series )?dish ?washer(?:'s)?\b|\bs[hg][a-z]53\w*\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /洗碗机|碗篮|喷臂|\b(?:dish ?washers?|spray arms?|dish racks?)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-27', risk, unsure, calm, search };
  if (node) module.exports = api; else root.DishAtlas = api;
})(typeof self !== 'undefined' ? self : this);
