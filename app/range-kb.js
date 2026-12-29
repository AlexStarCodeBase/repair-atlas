// Ranges and ovens: parts, sources, what counts as a danger here, and the search. The answers are in range-models.js.
// GE, Whirlpool, Samsung, LG and Frigidaire, gas and electric. Everything is in our own words; nothing is copied from the makers' pages.
(function (root) {
  const node = typeof module !== 'undefined', base = node ? require('./kb.js') : root.Atlas, M = node ? require('./match.js') : root.AtlasMatch;
  const GP = 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=', WC = 'https://producthelp.whirlpool.com/Cooking/', WR = WC + 'Wall_Ovens_and_Ranges/', WA = WR + 'Product_Info/Oven_Product_Assistance/', SU = 'https://www.samsung.com/us/support/troubleshoot/', SC = 'https://www.samsung.com/ca/support/home-appliances/',
    LP = 'https://www.lg.com/us/support/help-library/', FP = 'https://owner.frigidaire.com/support-articles/article/', PCR = 'https://static.pcrichard.com/docs/';
  const PARTS = {
    rgcap: ['燃气炉头和炉头盖', 'Gas burner head and cap'], rgspark: ['点火针', 'Igniter'], rgelem: ['电炉头', 'Electric burner'], rgknobs: ['旋钮', 'Knobs'], rgpanel: ['按键和屏幕', 'Buttons and display'],
    rgdoor: ['烤箱门和密封条', 'Oven door and gasket'], rgrack: ['烤架', 'Oven racks'], rgheat: ['烤箱底部的加热处', 'Heat source at the oven floor'], rgpower: ['插头和断路器', 'Plug and breakers'], rggas: ['燃气阀门', 'Gas shutoff valve']
  };
  const S = {
    rggburn: ['GE Appliances: gas burners will not light', GP + '17361'], rggslow: ['GE Appliances: gas burners light slowly or click', GP + '17827'], rggclick: ['GE Appliances: clicking from a gas cooktop', GP + '16936'], rggtemp: ['GE Appliances: oven temperature', GP + '19172'], rggcal: ['GE Appliances: calibrating an oven', GP + '37806'],
    rgggas: ['GE Appliances: gas range oven does not heat, burners do', GP + '38007'], rgggas2: ['GE Appliances: gas oven does not come on', GP + '17376'], rggelec: ['GE Appliances: electric oven does not heat', GP + '16242'], rggsurf: ['GE Appliances: electric burners do not heat', GP + '19175'], rggcodes: ['GE Appliances: oven error codes', GP + '16238'],
    rgglock: ['GE Appliances: oven door locked while baking', GP + '17097'], rggfaq: ['GE Appliances: questions about ranges and ovens', 'https://www.geappliances.com/ge/service-and-support/faq-ranges-ovens.htm'], rggman: ['GE Appliances: gas range manual 49-2000316 (copy hosted by P.C. Richard)', PCR + 'JGBS66REKSS_Owners-Manual_02.pdf'],
    rgwnone: ['Whirlpool: none of the gas burners light', WR + 'Ranges/Cooktop_Concerns/Gas_Cooktop/Not_Lighting/None_of_the_Burners_are_Lighting'], rgwsome: ['Whirlpool: some of the gas burners do not light', WR + 'Ranges/Cooktop_Concerns/Gas_Cooktop/Not_Lighting/Only_One_or_Some_of_the_Burners_are_Lighting'],
    rgwclick: ['Whirlpool: clicking from a gas range', WR + 'Ranges/Noise/Cooktop/Gas_Cooktop/Clicking_or_Ticking_-_Gas_Range'], rgwtemp: ['Whirlpool: oven too hot or too cold', WA + 'Oven_Temperature_Incorrect_(Too_Hot_or_Too_Cold)'], rgwelec: ['Whirlpool: electric oven does not heat', WR + 'Ranges/Oven_Concerns/Oven_Not_Working/Electric_Oven/Oven_Not_Heating_-_Powering_On_-_Electric_Range'],
    rgwgas: ['Whirlpool: gas oven does not work', WR + 'Ranges/Oven_Concerns/Oven_Not_Working/Gas_Oven/Oven_Not_Working_-_Gas_and_Dual_Fuel_Range'], rgwreg: ['Whirlpool: gas regulator lever behind a range', WR + 'Product_Info/Oven_Installation_Support/How_to_Check_the_Gas_Regulator_Shut-Off_Valve_on_an_Oven'], rgwlock: ['Whirlpool: oven is locked', WA + 'Oven_is_Locked_-_What_to_Do'],
    rgwcodes: ['Whirlpool: error codes on cooking appliances', WA + 'Error_Codes_for_Cooking_Appliances'], rgwcoil: ['Whirlpool: coil burner does not work', WR + 'Ranges/Cooktop_Concerns/Coil_Element/Coil_Element_Not_Working'], rgwglass: ['Whirlpool: electric cooktop does not work', WC + 'Cooktops/Electric_Cooktop/Operation/Smoothtop/Cooktop_Not_Working_-_Electric_Cooktop'],
    rgsburn: ['Samsung Canada: gas burner does not ignite', SC + 'samsung-gas-cooktop-burner-does-not-ignite/'], rgstemp: ['Samsung: oven temperature', SU + 'TSG10001298/'], rgssurf: ['Samsung: one burner does not work', SU + 'TSG10007170/'], rgscodes: ['Samsung Canada: range and oven codes', SC + 'samsung-range-or-wall-oven-error-codes/'],
    rgsman: ['Samsung: NX60A6751 gas range manual (copy hosted by P.C. Richard)', PCR + 'NX60A6751SS_Owners-Manual_01.pdf'],
    rglburn: ['LG: a burner does not ignite', LP + 'lg-range-troubleshooting-a-burner-not-igniting-on-my-lg-range--20153104542345'], rgllight: ['LG: why a burner will not light', LP + 'lg-range-why-wont-my-burner-light--20153104499826'], rglheat: ['LG: gas oven does not heat', LP + 'oven-not-heating-gas-ranges--20150331140211'], rglcodes: ['LG: range error codes', LP + 'lg-range-error-codes-list--20150154166283'],
    rglman: ['LG: gas range manual MFL68920504', 'https://www.lg.com/us/support/products/documents/MFL68920504_EN_ES_1_161005.pdf'], rglelec: ['LG: LSEL6335 and LSEL6337 electric range manual MFL68920573 (copy hosted by P.C. Richard)', PCR + 'LSEL6335ZE_Owners-Manual_01.pdf'],
    rgfheat: ['Frigidaire: range does not heat', FP + '1819544-ranges-no-heating'], rgfburn: ['Frigidaire: gas burners are not lighting', FP + '1847383-gas-range-cooktops-burners-are-not-lighting'], rgfcodes: ['Frigidaire: range error codes', FP + '1846380-ranges-error-code-guide'], rgfcool: ['Frigidaire: oven is not hot enough', FP + '1847086-oven-is-not-hot-enough'],
    rgfhot: ['Frigidaire: oven is too hot', FP + '1846593-oven-is-too-hot'], rgfman: ['Frigidaire: gas range manual 139901500 (copy hosted by AJ Madison)', 'https://assets.ajmadison.com/ajmadison/itemdocs/FFGS3025P_manual.pdf'], rgfelec: ['Frigidaire: electric range manual 808527608 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/f3bc3743-0e12-493d-81c9-f829f61adb2c/08142824.pdf'],
    rgcpscs: ['CPSC: Samsung slide-in electric ranges recalled', 'https://www.cpsc.gov/Recalls/2024/Samsung-Recalls-Slide-In-Electric-Ranges-Due-to-Fire-Hazard'], rgcpscl: ['CPSC: LG electric ranges recalled', 'https://www.cpsc.gov/Recalls/2025/LG-Recalls-Electric-Ranges-Due-to-Fire-Hazard'],
    rgco: ['CPSC: questions about carbon monoxide', 'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Carbon-Monoxide-Questions-and-Answers'], rgaga: ['American Gas Association: using natural gas safely', 'https://www.aga.org/natural-gas/safety/using-natural-gas-safely/']
  };

  // Everyday words that sound like danger and are not: the spark of an igniter, the flame of a burner, food that burned.
  // A spark at an outlet, a plug or the oven's own heater stays a danger, and so does a flame anywhere but on a burner.
  const HARMLESS = new RegExp([
    '(?<!(?:插头|插座|电线|断路器|加热管|盘管|电炉|炉圈|里面)[^，。,.]{0,6})(?:只是?|光|一直在?|不停地?|老是?)打火花?', '打火(?:机|那里|的?位置|挡)', '\\bigniters?(?: \\w+){0,2} spark(?:s|ing)?\\b',
    '(?:点|打)不着火?', '(?:能|会|有|在|一直|不停地?)?打火花?(?:但|却|可是|就是)', '(?:只有|只|有)火花(?:但|却|，|, ?)?(?:可是|就是)?(?:点不着|没有?火苗)', '(?:没有?|不出)火苗', '火(?:苗|焰)(?:很|太|有点|特别)?(?:小|弱|不匀|不稳|一跳一跳)',
    '(?:蛋糕|饼干|面包|披萨|肉|菜|食物|底部|底下|边上|外面|表面)[^，。,.]{0,4}(?:烤|烧)?(?:焦|糊|煳)了?', '烤(?:焦|糊|煳)了?',
    '\\b(?:it |igniters? |burners? |they )?(?:just |only |keeps? |still )?spark(?:s|ing)?(?=,? (?:but|and) (?:it |there is |the burner |they )?(?:won\'t|will not|doesn\'t|does not|do not|don\'t|never|no)\\b)', '\\bno (?:flames?|sparks?)\\b', '\\b(?:small|weak|low|uneven) flames?\\b',
    '\\bburn(?:s|ed|t|ing)? (?:my |the |on the )?(?:cookies|cake|bread|pizza|food|bottom|edges|everything|dinner)\\b', '\\b(?:cookies|cakes?|bread|pizza|food|bottoms?|edges|everything|dinner)(?: \\w+){0,2} burn(?:s|ed|t|ing)?\\b', '\\bburn(?:t|ed) out\\b'
  ].join('|'), 'gi');
  const calm = q => q.replace(HARMLESS, ' ');
  const GAS = /(?:燃气|煤气|天然气|液化气)(?:的)?(?:味|泄漏|漏)|(?:闻到|有股?)(?:\S{0,4})(?:燃气|煤气|天然气|液化气)|漏(?:燃气|煤气|天然气|液化气|气)|一氧化碳|\b(?:smell(?:s|ing)?(?: \w+){0,3} (?:natural |propane )?gas|gas (?:smell|odor|leak\w*)|leaking gas|carbon monoxide|co alarm)\b/i;
  // Every finding here is marked vague: typed in another section it counts only when the question names a range or an oven (risk.js).
  function risk(question) {
    const whole = M.undenied(M.plain(question)), q = calm(whole), r = kind => ({ ...(kind && { kind }), vague: true });
    if (GAS.test(whole)) return r();
    if (base.FLAME.test(q)) return r('fire');
    const b = base.risk(q); return b ? r(b.kind) : null;
  }
  const unsure = question => base.unsure ? base.unsure(calm(question)) : false;

  // Everything here is about a range, so naming it says nothing about the problem. "Oven" and "burner" do say something and stay.
  const bare = q => { const r = q.replace(/(?:我的?|我家的?|这台|那台)?(?:三星|惠而浦|通用电气|富及第)(?:的)?|(?:我家的?|这台|那台)|\b(?:my |our |the |this |a |an )?(?:lg |samsung |ge |whirlpool |frigidaire )?(?:gas |electric |induction |slide-in )*(?:kitchen )?(?:range|stove)(?:'s)?\b|\b(?:my )?(?:lg|samsung|ge|whirlpool|frigidaire)\b/gi, ' '); return r.trim().length > 1 ? r : q; };
  function search(question, part, list) { const r = risk(question); return r ? { danger: true, ...r, hits: [] } : base.search(bare(calm(M.plain(question)).trim() ? M.plain(question) : question), part, list || api.KB, PARTS); }
  // Words that only this section uses.
  const OWN = /炉灶|灶台|灶头|燃气灶|炉头|烤箱|\b(?:stovetop|cooktop|burner cap|oven door|bake element|gas range|gas stove)\b/i;
  const api = { covers: ['coffee', 'car'], OWN, KB: [], PARTS, S, CHECKED: '2026-12-29', risk, unsure, calm, search };
  if (node) module.exports = api; else root.RangeAtlas = api;
})(typeof self !== 'undefined' ? self : this);
