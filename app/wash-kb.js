// Washing machines: parts, sources, what counts as a danger here, and the search. The answers are in wash-models.js.
// Front load and top load washers of LG, Samsung, GE Appliances, Whirlpool, Maytag and Amana. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const LG = 'https://www.lg.com/us/support/help-library/', SAM = 'https://www.samsung.com/us/support/', GE = 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=', WP = 'https://producthelp.whirlpool.com/Laundry/Washers/';
  const PARTS = {
    wdrum: ['滚筒', 'Drum'], laundry: ['衣服', 'Laundry'], wfeet: ['机脚', 'Leveling feet'], shipbolts: ['运输螺栓', 'Shipping bolts'], foamblock: ['泡沫托', 'Foam block'],
    wkeys: ['按键和屏幕', 'Buttons and display'], wdoor: ['门', 'Door'], wbody: ['机身', 'Body'],
    wlid: ['盖子', 'Lid'], gasket: ['门口的橡胶圈', 'Door gasket'], drawer: ['洗衣液盒', 'Detergent dispenser'], pumpfilter: ['排水泵滤网', 'Drain pump filter'], draintube: ['排水管', 'Drain hose']
  };
  const S = {
    lwshake: ['LG: vibration of a washing machine', LG + 'lg-washer-troubleshooting-vibration-issues-CT10000010-1366656981583'], lwtest: ['LG: vibration of a washing machine, with a test run', LG + 'lg-washer-troubleshooting-vibration-issues-on-an-lg-washing-machine-CT10000010-1400517829363'],
    lwue: ['LG: front load washer with a UE (unbalanced) error', LG + 'lg-front-load-washer-how-to-resolve-a-ue-error--20154453962404'], lwcodes: ['LG: washer error codes', LG + 'lg-washer-error-code-list--20150140270078'],
    lwwhirl: ['Whirlpool: a front load washer that vibrates or walks', 'https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Noise_and_Vibration/Vibration/Vibration,_Walking_or_Off_Balance_-_Front_Load_Washer'], lwsam: ['Samsung: a washing machine that shakes too much', SAM + 'troubleshoot/TSG10007111'],
    // Water that stays in, and laundry that stays wet.
    lgdrain: ['LG: water not draining (OE)', LG + 'lg-washing-machine-water-not-draining--20154726902590'], lgremain: ['LG: front load washer with water left in the drum', LG + 'lg-front-load-washer-water-remains-in-the-drum--20154274615549'], lgtopoe: ['LG: top load washer with an OE error', LG + 'lg-top-load-washer-troubleshooting-an-oe-error-code--1425330996723'], lgtopwet: ['LG: top load washer, laundry still wet after the spin', LG + 'lg-top-load-washing-machine-the-spin-cycle-is-completed-but-water-still-remains-in-the-laundry--20153067257876'],
    samdrain: ['Samsung: a washing machine that will not drain', SAM + 'troubleshoot/TSG10007110/'], samspin: ['Samsung: a washing machine that spins poorly', SAM + 'troubleshoot/TSG10003485/'], samcodes: ['Samsung: washing machine codes', SAM + 'troubleshoot/TSG10000997/'],
    gefman: ['GE Appliances: front load washer manual 49-3000368, pages 20, 21 and 31 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/GFW655SSVWW_Owners-Manual_01.pdf'], gefdrain: ['GE Appliances: front load washer that will not drain', GE + '23081'], gefilter: ['GE Appliances: front load washer, cleaning the pump filter', GE + '16687'],
    getdrain: ['GE Appliances: top load washer that will not drain', GE + '23080'], getspin: ['GE Appliances: top load washer that does not spin', GE + '23082'], getman: ['GE Appliances: GTW680 and GTW580 manual 49-3000346, pages 24 to 28', 'https://products-salsify.geappliances.com/image/upload/s--Oo5WgtXj--/bp1mjtmv6vaa0zz812ww.pdf'],
    wpdrain: ['Whirlpool: a top load washer that does not drain', WP + 'Top_Load_Washer/Cycle_Concerns/Not_Draining_-_Washer'], wpspin: ['Whirlpool: a top load washer that does not spin', WP + 'Top_Load_Washer/Cycle_Concerns/Not_Spinning_-_Washer'], wpboth: ['Whirlpool: a washer that does not drain or spin', WP + 'Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide'],
    wpf9: ['Whirlpool: front load washer with F9 E1', WP + 'Front_Load_Washers/Error_Codes/%22F%22_Error_Codes/F9_E1_-_Front_Load_Washer'], wpfilter: ['Whirlpool: cleaning the pump filter of a front load washer', WP + 'Product_Info/Washer_Cleaning_and_Care/Cleaning_the_Pump_Filter_-_Front_Load_Washer'],
    mtman: ['Maytag: top load washer guide W10845225, pages 10 to 15', 'https://www.maytag.com/content/dam/global/documents/201512/owners-manual-W10845225-RevA.pdf'], amman: ['Amana: top load washer guide W11578293, pages 11 to 17', 'https://www.whirlpool.com/content/dam/global/documents/202301/owners-manual-w11578293-revB.pdf'],
    lg43man: ['LG: WM4370H manual MFL68005550, pages 23 to 37 (copy hosted by The Home Depot)', 'https://images.thdstatic.com/catalog/pdfImages/8b/8bd06817-cb3e-4721-8b17-b2196d231e9f.pdf'],
    // Smells.
    lgodor: ['LG: washer odor and buildup', LG + 'lg-washer-troubleshooting-odor-buildup--1337716047757'], lgtub: ['LG: cleaning the tub, the gasket and the pump filter', LG + '--20150635948425'], samodor: ['Samsung: a washing machine or laundry that smells', SAM + 'troubleshoot/TSG10007246/'], samclean: ['Samsung: cleaning your washer', SAM + 'answer/ANS10003197/'],
    gefodor: ['GE Appliances: front load washer, odor in the tub', GE + '22820'], getodor: ['GE Appliances: top load washer, odor in the tub', GE + '16972'], getbasket: ['GE Appliances: top load washer, cleaning the wash basket', GE + '35915'],
    wpodor: ['Whirlpool: removing odors from inside a washer', WP + 'Product_Info/Washer_Cleaning_and_Care/Removing_Odors_from_the_Interior_of_a_Washer'], wpfodor: ['Whirlpool: front load washer, odors', WP + 'Front_Load_Washers/Wash_Performance_or_Clothing_Results/Cleaning_and_Maintenance/Removing_Odors_or_Smells_-_Front_Load_Washer'], wpseal: ['Whirlpool: cleaning the door seal of a front load washer', WP + 'Product_Info/Washer_Cleaning_and_Care/Cleaning_a_Front_Load_Washer_Door_Seal']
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
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:(?:lg|ge|三星|惠而浦|美泰克|通用电气) ?)?(?:滚筒|波轮|上开盖)?洗衣机的?|\b(?:my |our |the |this |a |an )?(?:(?:lg|samsung|ge|whirlpool|maytag|amana) )?(?:(?:front|top)[- ]?load(?:er|ing)? ?)?(?:washing machine|washer)(?:'s)?\b|\b(?:wm|wt) ?\d{4}\w*\b|\bw[af]\d{2}[a-z]\w+\b|\b(?:gfw|pfw|gtw|ptw)\d{3}\w*\b|\b(?:wfw|wtw|mhw|mvw|ntw)\d{4}\w*\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /洗衣机|滚筒|脱水|\b(?:washing machines?|laundry|spin cycle|front[- ]?load(?:er|ing)?|shipping bolts?)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-27', risk, calm, search };
  if (node) module.exports = api; else root.WashAtlas = api;
})(typeof self !== 'undefined' ? self : this);
