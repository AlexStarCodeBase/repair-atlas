// Dryers: parts, sources, what counts as a danger here, and the search. The answers are in dryer-models.js.
// LG, Samsung, GE, Whirlpool, Maytag, Amana, Electrolux, Frigidaire, Speed Queen and Kenmore, and the ventless ones of Bosch and Miele. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const PH = '/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/', WP = 'https://producthelp.whirlpool.com' + PH, MP = 'https://producthelp.maytag.com' + PH, AP = 'https://producthelp.amana.com' + PH, ODOR = '/Laundry/Dryers/Dryer/Cleaning_and_Maintenance/Removing_Odors_or_Smells_-_Dryer',
    LP = 'https://www.lg.com/us/support/help-library/', LC = 'https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/', SP = 'https://www.samsung.com/us/support/', GP = 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=',
    EP = 'https://owner.electrolux.com/support-articles/article/', FP = 'https://owner.frigidaire.com/support-articles/article/', PCR = 'https://static.pcrichard.com/docs/', QP = 'https://docs.alliancelaundry.com/tech_pdf/Production/';
  const PARTS = {
    lintscreen: ['毛絮滤网', 'Lint screen'], ventduct: ['排气管', 'Vent duct'], venthood: ['屋外的排气口', 'Outside vent hood'], drydrum: ['滚筒', 'Drum'], drybars: ['湿度感应条', 'Moisture sensor bars'],
    drypanel: ['按键和屏幕', 'Buttons and display'], drydoor: ['门', 'Door'], drypower: ['插头和断路器', 'Plug and breakers'], gascock: ['燃气阀门', 'Gas shutoff valve'], dryfeet: ['底脚', 'Leveling legs'],
    drycond: ['冷凝器和底部滤网', 'Condenser and lower filter'], dryhose: ['水盒和排水管', 'Water container and drain hose']   // only in a dryer without a vent
  };
  const S = {
    drwheat: ['Whirlpool: dryer is not heating', WP + 'Dryer_is_Not_Heating'], drwslow: ['Whirlpool: dryer with long dry times', WP + 'Dryer_is_not_Drying_or_Experiencing_Long_Dry_Times'], drwstart: ['Whirlpool: dryer not starting', WP + 'Dryer_Not_Starting_or_No_Operation'], drwcodes: ['Whirlpool: error codes in dryers', WP + 'Error_Codes_in_Dryers'],
    drwnoise: ['Whirlpool: sounds or noises in a dryer', WP + 'Sounds_or_Noises_in_a_Dryer'], drwsmell: ['Whirlpool: odor or smell from a dryer', WP + 'Odor_or_Smell_from_a_Dryer'], drwvent: ['Whirlpool: AF or Check Vent on a dryer', 'https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Error_Codes/AF_or_%22Check_Vent%22/AF_or_%22Check_Vent%22_-_Dryer'],
    drwguide: ['Whirlpool: dryer use and care guide W10557652', 'https://www.whirlpool.com/content/dam/global/documents/201310/owners-manual-W10557652-RevB.pdf'],
    drmheat: ['Maytag: dryer is not heating', MP + 'Dryer_is_Not_Heating'], drmslow: ['Maytag: dryer with long dry times', MP + 'Dryer_is_not_Drying_or_Experiencing_Long_Dry_Times'], drmstart: ['Maytag: dryer not starting', MP + 'Dryer_Not_Starting_or_No_Operation'], drmcodes: ['Maytag: error codes in dryers', MP + 'Error_Codes_in_Dryers'],
    drmvent: ['Maytag: Check Vent light on a dryer', MP + 'Check_Vent_Light_on_Dryer'], drmnoise: ['Maytag: dryer sounds and noises', MP + 'Dryer_Sounds_and_Noises'], drmsmell: ['Maytag: removing odors or smells from a dryer', 'https://producthelp.maytag.com' + ODOR],
    draheat: ['Amana: dryer is not heating', AP + 'Dryer_is_Not_Heating'], draslow: ['Amana: dryer with long dry times', AP + 'Dryer_is_not_Drying_or_Experiencing_Long_Dry_Times'], drastart: ['Amana: dryer not starting', AP + 'Dryer_Not_Starting_or_No_Operation'], dracodes: ['Amana: error codes in dryers', AP + 'Error_Codes_in_Dryers'],
    dranoise: ['Amana: sounds or noises in a dryer', AP + 'Sounds_or_Noises_in_a_Dryer'], drasmell: ['Amana: removing odors or smells from a dryer', 'https://producthelp.amana.com' + ODOR],
    drlcodes: ['LG: dryer error codes', LP + 'lg-dryer-error-codes-CT10000011-20152310891742'], drlpower: ['LG: power issues with a laundry dryer', LP + 'power-issues-laundry-dryer--20150394890820'], drlnoise: ['LG: noise from the dryer', LP + 'lg-dryer-noise-from-the-dryer--20154774023458'], drlthump: ['LG: dryer thumping noise', 'https://www.lg.com/us/support/video-tutorials/lg-dryer-thumping-noise-CT10000011-1374594363515'],
    drlgas: ['LG: gas smell around a dryer', LP + 'lg-dryer-what-to-do-if-you-smell-gas-around-your-lg-dryer--20152469716816'], drlheat: ['LG Canada: dryer with no heat', LC + 'cs-CT52001644-20150194349611/'], drlflow: ['LG Canada: Flow Sense on a dryer', LC + 'cs-CT20098071-1417122570588/'], drlburn: ['LG Canada: dryer not heating, thumping or a burnt smell', LC + 'cs-CT20098071-20151121507793/'],
    drl72: ['LG: DLE7200 and DLG7201 dryer manual (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/b9f6a036-1be1-4788-a790-7be4035f074b/08015488.pdf'],
    drlman: ['LG: DLE3400 and DLG3401 manual MFL70442642', PCR + 'DLE3400W_Owners-Manual_01.pdf'],
    drsdry: ['Samsung: dryer does not dry', SP + 'troubleshoot/TSG10001001/'], drscodes: ['Samsung: dryer codes', SP + 'troubleshoot/TSG10001006/'], drstest: ['Samsung: vent blockage test on a dryer', SP + 'answer/ANS10004809/'], drsclean: ['Samsung: cleaning the dryer', SP + 'answer/ANS10001019/'], drspower: ['Samsung: dryer has no power', SP + 'troubleshoot/TSG10000730/'],
    drsspin: ['Samsung: dryer turns on but will not spin', SP + 'troubleshoot/TSG10007168/'], drsnoise: ['Samsung: dryer makes noise', SP + 'troubleshoot/TSG10007109/'], drssmell: ['Samsung: dryer smells or smokes', SP + 'troubleshoot/TSG10007108/'],
    drs50: ['Samsung: DVE50R5400 and DVE50R5200 manual DC68-03784D (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/82c0e0fd-b7fa-4fed-a8ce-d95a5480bdcc/43204256.pdf'], drs45: ['Samsung: DVE45T6000 and DVG45T6000 manual DC68-03381W', 'https://www.canadianappliance.ca/pdf/samsung/dryer/DVE45T6005W_user-manual---en.pdf'], drs47: ['Samsung: DVE47CG3500 and DVG47CG3500 manual', PCR + 'DVE47CG3500W_Owners-Manual_01.pdf'],
    drgslow: ['GE Appliances: dryer dries slowly', GP + '18058'], drgelec: ['GE Appliances: electric dryer with no heat', GP + '16921'], drggas: ['GE Appliances: gas dryer with no heat', GP + '16922'], drgvent: ['GE Appliances: checking the dryer venting', GP + '21557'], drgduct: ['GE Appliances: ducting for a dryer', GP + '21080'], drgstart: ['GE Appliances: dryer will not start', GP + '17381'],
    drgnoise: ['GE Appliances: dryer noises', GP + '17411'], drgsmell: ['GE Appliances: dryer odor', GP + '18962'], drglock: ['GE Appliances: control lock on a dryer', GP + '36372'],
    drw49: ['Whirlpool: WED4950HW and WGD4950HW guide W11185731A (copy on ManualsLib)', 'https://manualslib.com/manual/2692791/Whirlpool-Wgd4950hw.html?page=11'],
    drm62: ['Maytag: quick guide W11175228B for the 6230, 7230 and 8230 dryers (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/MGD6230HC_Quick-Reference-Guide_01.pdf'], drm62i: ['Maytag: MED6230HW installation and care guide (copy on Notice Facile)', 'https://www.notice-facile.com/en/manual/574965/maytag+med6230hw'],
    drm66: ['Maytag: YMED6630HW, MGD6630HW and MGD5630HW manual W11184905A, first pages (copy on ManualMachine)', 'https://manualmachine.com/maytag/ymed6630hc0/6345288-owners-manual'], drm66x: ['Maytag: manual W11307141C of the 8TMGD6630HW, the export version of the MGD6630HW (copy hosted by Sears Parts Direct)', 'https://c.searspartsdirect.com/doc/2111063L'],
    drg58: ['GE Appliances: GTD58EBSVWS manual 49-3000344', 'https://images.salsify.com/image/upload/s--U8h21IVx--/80509adbcc4074029478592026bc8b47388dd5a6.pdf'], drg72: ['GE Appliances: GTD72EBSNWS manual 49-3000198', 'https://images.salsify.com/image/upload/s--nx5jV-bc--/8722233cc509d7125da38cbf984fa7622ad1ad42.pdf'],
    drg42: ['GE Appliances: GTD42EASJWW manual 234D2431P002', 'https://images.salsify.com/image/upload/s--7_TYuLsN--/95fb91043308444903c480d5555172fc56f6725f.pdf'], drg33: ['GE Appliances: GTD33EASKWW manual 49-90550', 'https://images.salsify.com/image/upload/s--9VnfsWXi--/a6fae941c8ebd3924f25e236b092000342b7d28a.pdf'], drg65: ['GE Appliances: GTD65 manual 49-90536', 'https://assets.ajmadison.com/ajmadison/itemdocs/GTD65EBSJWS_owners.pdf'], drgfront: ['GE Appliances: front load dryer manual 49-3000386', 'https://www.canadianappliance.ca/pdf/ge/dryer/PFD87ESMVRS-owners-manual-canada.pdf'],
    dreheat: ['Electrolux: dryer runs but does not heat', EP + '1853007-my-dryer-is-running-but-does-not-seem-to-be-heating-what-should-i-do-'], dreslow: ['Electrolux: dryer takes too long', EP + '1853008-my-dryer-takes-a-long-time-to-dry-a-load-of-clothes-can-i-do-anything-about-this-'], drestart: ['Electrolux: dryer does not start', EP + '1853009-what-should-i-do-if-my-dryer-does-not-start-'], drestop: ['Electrolux: dryer stops running', EP + '1853011-what-should-i-do-if-my-dryer-stops-operating-'], drecodes: ['Electrolux: dryer error codes', EP + '1820071-laundry-dryer-error-code-guide'], drenoise: ['Electrolux: dryer noises', EP + '1841859-laundry-dryer-noises'],
    dreman: ['Electrolux: ELFE743 guide A20448901', 'https://cdn.shopify.com/s/files/1/2660/5202/files/ELFE743W.pdf'],
    drfheat: ['Frigidaire: dryer runs but does not heat', FP + '1853007-my-dryer-is-running-but-does-not-seem-to-be-heating-what-should-i-do-'], drfslow: ['Frigidaire: dryer takes too long', FP + '1853008-my-dryer-takes-a-long-time-to-dry-a-load-of-clothes-can-i-do-anything-about-this-'], drfstart: ['Frigidaire: dryer does not start', FP + '1853009-what-should-i-do-if-my-dryer-does-not-start-'], drfnoise: ['Frigidaire: dryer noises', FP + '1841859-laundry-dryer-noises'],
    drfman: ['Frigidaire: dryer guide A29259201', 'https://pdf.lowes.com/productdocuments/612a10c4-91dc-4a96-8853-242677e42ab8/68698487.pdf'],
    drqman: ['Speed Queen: dryer user guide D518541', QP + 'D518541en.pdf'], drqinst: ['Speed Queen: dryer installation guide D518518', QP + 'D518518en.pdf'],
    drkman: ['Kenmore: manual for dryers such as 60222, 70222 and 72332 (copy hosted by Sears Parts Direct)', 'https://c.searspartsdirect.com/doc/1701247L'], drkman69: ['Kenmore: 111.6914 and 111.7914 dryer manual (copy hosted by Sears Parts Direct)', 'https://c.searspartsdirect.com/doc/2203006L'],
    drbwtg: ['Bosch: WTG86403UC condensation dryer manual', 'https://media3.bosch-home.com/Documents/9001883723_A.pdf'], drbwqb: ['Bosch: WQB245AXUC heat pump dryer manual', 'https://media3.bosch-home.com/Documents/9001914004_B.pdf'], drbcodes: ['Bosch: dryer error codes', 'https://www.bosch-home.com/us/en/c/spotlight/blt56ded3b491bda225/owner-support/dryers/error-codes'], drbdry: ['Bosch: dryer is not drying', 'https://www.bosch-home.com/us/owner-support/dryers/troubleshooting/not-drying'],
    drimtwi: ['Miele: TWI180 WP heat pump dryer manual', 'https://us.mieleusa.com/MieleMedia/docs/products/OpIn/manuals_pdf/Dryers/TWI180%20WP-US-en%20Manual.pdf'], drimt1: ['Miele: T1 heat pump dryer manual 11 677 050', 'https://media.miele.com/downloads/5a/3d/02_F6154D09FD0B1EECA4E21B346ACE5A3D.pdf'],
    drcpsc: ['CPSC: Frigidaire gas laundry centers recalled', 'https://www.cpsc.gov/Recalls/2023/Electrolux-Group-Recalls-Frigidaire-Gas-Laundry-Centers-Due-to-Fire-Hazard']
  };

  // Everyday words that sound like danger and are not: warm clothes, steam out of the hood, static from fabrics, a new machine that smells of its oil.
  const HARMLESS = new RegExp([
    '(?:衣服|床单|毛巾)(?:都|又|很)?(?:烫|热)', '静电', '\\bstatic(?: \\w+)?\\b', '\\bsteam (?:comes|coming) out of the (?:vent|hood)\\b', '\\bburn(?:t|ed) out\\b', '\\bhot (?:clothes|towels|sheets)\\b'
  ].join('|'), 'gi');
  const calm = q => q.replace(HARMLESS, ' ');
  // Every finding here is marked vague: typed in another section it counts only when the question names a dryer (risk.js).
  function risk(question) {
    const q = calm(M.undenied(M.plain(question))), r = kind => ({ ...(kind && { kind }), vague: true });
    if (base.FLAME.test(q)) return r('fire');
    if (/(?:燃气|煤气|天然气)(?:的)?(?:味|泄漏|漏)|(?:闻到|有股?)(?:\S{0,4})(?:燃气|煤气|天然气)|漏(?:燃气|煤气|天然气)|\b(?:smell(?:s|ing)?(?: \w+){0,3} (?:natural |propane )?gas|gas (?:smell|odor|leak\w*)|leaking gas)\b/i.test(q)) return r();
    const b = base.risk(q); return b ? r(b.kind) : null;
  }
  const unsure = question => base.unsure ? base.unsure(calm(question)) : false;

  // Everything here is about a dryer, so naming it says nothing about the problem.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:三星|惠而浦|美泰克?|伊莱克斯|速比坤|博世|美诺)?(?:热泵|冷凝)?(?:烘干机|干衣机|烘衣机)的?|\b(?:my |our |the |this |a |an )?(?:lg |samsung |ge |whirlpool |maytag |amana |electrolux |frigidaire |speed ?queen |bosch |miele |kenmore (?:elite )?)?(?:gas |electric |ventless |heat pump )*(?:clothes |tumble |laundry )?dryer(?:'s)?\b|\b(?:dl[eg]x?|dv[eg]|[gp][ft]d|w[eg]d|m[eg]d|n[eg]d|elf[eg]|ffr[eg])\d\w*\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question))), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /烘干机|干衣机|烘衣机|毛絮滤网|\b(?:clothes dryers?|tumble dryers?|lint (?:screen|trap|filter)|dryer vents?)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-28', risk, unsure, calm, search };
  // Supplies that the steps name, for "What to buy" (buy.js).
  (root.AtlasBuys = root.AtlasBuys || []).push({ S: { b_drduct: ['GE Appliances: ducting for a dryer', S.drgduct[1]] }, items: {
    ventpipe: { name: ['金属排气管', 'Metal vent duct'], say: ['烘干机排气用的金属管，4 英寸口径，硬管或半硬的都行。', 'Metal dryer vent duct, 4 inch, rigid or semi-rigid.'], find: '4 inch semi-rigid metal dryer vent duct', not: ['白色的塑料软管。转弯处会积毛絮，有的因此起过火。', 'White plastic hose. Lint builds up at its bends and has caused fires.'], src: ['b_drduct'], on: { dryer: /\breplace plastic or foil duct|\buse metal duct/i } },
    lintbrush: { name: ['毛絮软刷', 'Lint screen brush'], say: ['刷洗毛絮滤网用的软毛刷，不会划破网面。', 'Soft bristle brush for washing a dryer lint screen, gentle on the mesh.'], find: 'soft brush dryer lint screen', on: { dryer: /\bsoft brush\b/i } },
    drylevel: { name: ['水平尺', 'Bubble level'], say: ['放在烘干机顶上看平不平的小水平尺。', 'Small bubble level for leveling a dryer.'], find: 'small bubble level', on: { dryer: /\bput a level on top\b/i } }
  } });
  if (node) module.exports = api; else root.DryerAtlas = api;
})(typeof self !== 'undefined' ? self : this);
