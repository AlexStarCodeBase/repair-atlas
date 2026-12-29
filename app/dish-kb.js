// Dishwashers: parts, sources, what counts as a danger here, and the search. The answers are in dish-models.js.
// Bosch, Whirlpool, KitchenAid, GE, Samsung and LG. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const BM = 'https://media3.bosch-home.com/Documents/', BH = 'https://www.bosch-home.com/us/owner-support/', PH = 'Dishwashers/Product_Info/Dishwasher_Product_Assistance/', WP = 'https://producthelp.whirlpool.com/' + PH, KP = 'https://producthelp.kitchenaid.com/' + PH,
    GP = 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=', SP = 'https://www.samsung.com/us/support/', LP = 'https://www.lg.com/us/support/help-library/';
  const PARTS = {
    strainer: ['滤网', 'Filter'], pumpcover: ['排水泵盖', 'Pump cover'], drainpump: ['排水泵', 'Drain pump'], drainhose: ['排水管', 'Drain hose'], disposer: ['水槽和厨余处理机', 'Sink and disposal'],
    keys: ['按键和屏幕', 'Buttons and display'], plate: ['铭牌', 'Rating plate'], racks: ['碗篮', 'Racks'], sprays: ['喷臂', 'Spray arms'], frontdoor: ['门', 'Door'], tub: ['内胆', 'Tub']
  };
  const S = {
    dwman: ['Bosch: SHE53B75UC manual', BM + '9001964589_A.pdf'], dwman2: ['Bosch: SHE53B75UC manual, another edition', BM + '9001798974_A.pdf'], dwspec: ['Bosch: SHE53B75UC spec sheet', 'https://media3.bsh-group.com/Documents/20744728_SHE53B75UC%20Spec%20Sheet.pdf'],
    dwcodes: ['Bosch: dishwasher error codes', 'https://bosch-home.com/us/owner-support/error-codes/dishwashers'], dwuk: ['Bosch UK: water at the bottom of a dishwasher', 'https://www.bosch-home.co.uk/customer-service/get-support/dishwashers/water-in-tub'],
    dwge: ['GE Appliances: dishwasher not draining', 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=16240'], dwwhirl: ['Whirlpool: dishwasher not draining', 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Not_Draining'],
    dw1man: ['Bosch: SHX5AEM5N manual', BM + '9001831766_A.pdf'], dw5man: ['Bosch: SHP65CM5N manual', BM + '9001638568_B.pdf'], dw8man: ['Bosch: SHX78CM5N manual', BM + '9001642005_B.pdf'],
    dwbtrouble: ['Bosch: dishwasher troubleshooting', BH + 'dishwashers/troubleshooting'], dwbclean: ['Bosch: dishwasher not cleaning', BH + 'get-support/support-selfhelp-dishwasher-not-cleaning-dishes'], dwbdrain: ['Bosch: dishwasher not draining', BH + 'get-support/support-selfhelp-dishwasher-not-drain'], dwbdry: ['Bosch: dishwasher not drying', BH + 'get-support/support-selfhelp-dishwasher-not-drying'],
    dwwguide: ['Whirlpool: dishwasher user guide W10901523', 'https://www.whirlpool.com/content/dam/global/documents/201707/UserGuide-W10901523-RevA(ECO).pdf'], dwwclean: ['Whirlpool: dishes are not clean', 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Wash_Performance/None_of_the_Dishes_are_Clean/Dishes_are_not_Clean'], dwwdry: ['Whirlpool: dishes not drying', WP + 'Dishes_Not_Drying:_Quick_Fix_Guide'],
    dwwstart: ['Whirlpool: dishwasher not starting', WP + 'Dishwasher_Not_Starting_or_Not_Operating'], dwwleak: ['Whirlpool: dishwasher leaking', WP + 'Dishwasher_Leaking_Troubleshooting_Guide'], dwwcodes: ['Whirlpool: dishwasher error codes', WP + 'Dishwasher_Error_Codes_-_Reading'],
    dwkdrain: ['KitchenAid: dishwasher not draining', KP + 'Dishwasher_Not_Draining'], dwkclean: ['KitchenAid: dishes are not clean', 'https://producthelp.kitchenaid.com/Dishwashers/Dishwasher/Wash_Performance/None_of_the_Dishes_are_Clean/Dishes_are_not_Clean'], dwkdry: ['KitchenAid: dishes not drying', KP + 'Dishes_Not_Drying:_Quick_Fix_Guide'],
    dwkstart: ['KitchenAid: dishwasher not starting', KP + 'Dishwasher_Not_Starting_or_Not_Operating'], dwkleak: ['KitchenAid: dishwasher leaking', KP + 'Dishwasher_Leaking_Troubleshooting_Guide'], dwkcodes: ['KitchenAid: dishwasher error codes', KP + 'Dishwasher_Error_Codes_-_Reading'],
    dwgfilter: ['GE Appliances: cleaning the dishwasher filters', GP + '35611'], dwgclean: ['GE Appliances: poor wash performance', GP + '17452'], dwgdry: ['GE Appliances: poor drying', GP + '17451'], dwgleak: ['GE Appliances: dishwasher leaking or flooding', GP + '38911'], dwgrun: ['GE Appliances: dishwasher has power but will not run', GP + '17397'], dwgpower: ['GE Appliances: dishwasher has no power', GP + '17396'], dwgcodes: ['GE Appliances: dishwasher error codes', GP + '16673'],
    dwsdrain: ['Samsung: dishwasher is not draining', SP + 'troubleshoot/TSG10004498/'], dwsclean: ['Samsung: dishes are not clean', SP + 'troubleshoot/TSG10000118/'], dwscare: ['Samsung: cleaning the dishwasher', SP + 'answer/ANS00076793/'], dwsload: ['Samsung: loading the dishwasher', SP + 'answer/ANS10004786/'], dwsdry: ['Samsung: dishwasher does not dry', SP + 'troubleshoot/TSG10007201/'], dwsleak: ['Samsung: dishwasher is leaking', SP + 'troubleshoot/TSG10010593/'],
    dwsstart: ['Samsung: dishwasher does not start', SP + 'troubleshoot/TSG10013655/'], dwspower: ['Samsung: dishwasher will not turn on', SP + 'troubleshoot/TSG10007200/'], dwscodes: ['Samsung: dishwasher error codes', SP + 'troubleshoot/TSG10004499/'],
    // Manuals of single models. Where the maker keeps no open copy, the one a shop hosts is named as such.
    dw75man: ['Whirlpool: WDT750SAH, WDTA50SAH and WDT970SAH dishwasher guide W10903644A (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/b7e21d65-733c-4872-8a4f-da30f0a64589/08155147.pdf'], dwk4man: ['KitchenAid: KDTM404E and similar dishwasher guide W10751712C (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/da177be1-1dcf-443d-9982-496cfaa40e29/07977537.pdf'],
    dwg6man: ['GE Appliances: GDF, GDT, GDP and PDT dishwasher manual 49-4000214 (copy hosted by Home Depot)', 'https://images.homedepot-static.com/catalog/pdfImages/ac/ac61df4b-18ad-4b26-a18b-22988687506c.pdf'], dws54man: ['Samsung: DW80CG54 and DW80CB54 dishwasher manual (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/DW80CG5450MT_Owners-Manual_01.pdf'],
    dwl45man: ['LG: LDFN454 and LDF554 dishwasher manual MFL69261732 (copy hosted by Canadian Appliance)', 'https://www.canadianappliance.ca/pdf/lg/built-in-dishwasher/LDFN4542W-owners-manual-english-9-851k-10-14-2022-canada.pdf'],
    dwldrain: ['LG: dishwasher that is not draining', LP + 'how-to-fix-an-lg-dishwasher-that-is-not-draining--20155352254013'], dwlcodes: ['LG: guide to dishwasher error codes', LP + 'lg-dishwasher-guide-to-error-codes--20154464775480'], dwlclean: ['LG: dishwasher is not cleaning well', LP + 'why-your-lg-dishwasher-isnt-cleaning-dishes-well-and-how-to-fix-it--20155370301554'], dwlcare: ['LG: dishwasher maintenance', LP + 'lg-dishwasher-maintenance--1433962981524'],
    dwlleak: ['LG: dishwasher leaking', LP + 'lg-dishwasher-troubleshooting-leaking-issues--1390840766052'], dwllock: ['LG: CL on the display', LP + 'lg-dishwasher-why-is-cl-showing-on-the-display-and-buttons-not-responding--20155118238912'], dwlwater: ['LG Canada: water remaining inside the dishwasher', 'https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT20098058-1430396982376/'], dwldry: ['LG Canada: dishes still wet after the cycle', 'https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52001644-1430390545817/']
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
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:博世|惠而浦|三星)?洗碗机的?|\b(?:my |our |the |this |a |an )?(?:bosch |whirlpool |kitchen ?aid |ge |samsung |lg )?(?:\d00 series )?dish ?washer(?:'s)?\b|\b(?:s[hg][a-z]p?|wd[fpt]|kd[a-z]{2}|[gpc]d[ftp]|dw[89]0|ld[a-z]{1,3})\d\w*\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /洗碗机|碗篮|喷臂|\b(?:dish ?washers?|spray arms?|dish racks?)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-27', risk, unsure, calm, search };
  if (node) module.exports = api; else root.DishAtlas = api;
})(typeof self !== 'undefined' ? self : this);
