// Repair it, send it in, claim on the warranty, or replace it: the facts and the rules, with no page code. See decide-view.js for the drawing.
// Order of the rules: danger, then warranty, then the free checks, then money. An amount nobody filled in is unknown, never zero.
(function (root) {
  const CHECKED = '2026-12-22';
  const S = {
    breville: ['Breville: US warranty', 'https://www.breville.com/en-us/support/warranty'],
    dlfaq: ['De\'Longhi: warranty length', 'https://www.delonghi.com/en-us/faqs/How-long-my-warranty-is-on-my-De-Longhi-product/a/26390'],
    dlevo: ['De\'Longhi: Magnifica Evo US quick guide, p. 2', 'https://dls.delonghigroup.com/files/pdfmanuals/EN-57132C7700.pdf'],
    dl260: ['De\'Longhi: EC260BK', 'https://www.delonghi.com/en-us/p/stilosa-stilosa-espresso-machine/EC260BK.html?pid=0132104209'],
    ka6403: ['KitchenAid: KES6403 manual, p. 16', 'https://www.kitchenaid.com/content/dam/global/documents/202102/owners-manual-w11312156-revD.pdf'],
    ka6551: ['KitchenAid: KES6551 manual, p. 19', 'https://www.kitchenaid.com/content/dam/global/documents/202409/owners-manual-w11556263-revc.pdf'],
    gaggia: ['Gaggia: warranty booklet', 'https://www.gaggia.com/app/uploads/2023/11/4219-466-00221-WARRANTY-ASSIST.-CENTERS-GAGGIA-V5-Rev-00.pdf'],
    lelit: ['Lelit: US warranty', 'https://lelit.com/en-us/support/warranty'],
    rocketshop: ['Rocket: dealers', 'https://rocket-espresso.com/dealers'],
    lm: ['La Marzocco Home: US warranty', 'https://home.lamarzoccousa.com/warranty/'],
    ph5544: ['Philips: EP5544 support page (Canada)', 'https://www.philips.ca/c-p/EP5544_50/series-5500-fully-automatic-espresso-machine/support'],
    ph4347: ['Philips: EP4347 support page (Canada)', 'https://www.philips.ca/c-p/EP4347_94/philips-4300-series-fully-automatic-espresso-machines/support'], ph5447: ['Philips: EP5447 data sheet', 'https://cdn.shopify.com/s/files/1/1204/5544/files/EP5447_specsheet.pdf'],
    ph3241: ['Philips: EP3241 data sheet', 'https://www.documents.philips.com/assets/20211008/b2b38fa4a6e1419dbaafadbb008db560.pdf'], ph2200: ['Philips: EP2220 data sheet', 'https://cdn.shopify.com/s/files/1/0080/8727/3524/files/ep2220_14_pss_aenca.pdf'],
    jura: ['Jura: US warranty', 'https://us.jura.com/en/customer-care/terms-conditions/warranty'],
    keurig: ['Keurig: K-Elite guide, p. 6', 'https://m.media-amazon.com/images/I/916mxT1UYVL.pdf'], kmini: ['Keurig: K-Mini guide, p. 22', 'https://m.media-amazon.com/images/I/B1BMG5daFnL.pdf'], kminiplus: ['Keurig: K-Mini Plus guide, p. 5', 'https://m.media-amazon.com/images/I/A1+j4AUPIJL.pdf'], kslim: ['Keurig: K-Slim guide, p. 6', 'https://m.media-amazon.com/images/I/B143uHEv3-L.pdf'], kselect: ['Keurig: K-Select guide, p. 6', 'https://m.media-amazon.com/images/I/A1rhDadKd9L.pdf'], ksupreme: ['Keurig: K-Supreme Plus Smart guide, p. 8', 'https://m.media-amazon.com/images/I/A1L3dAS8qCL.pdf'],
    kclassic: ['Keurig: K-Classic guide', 'https://hallaweb.jlab.org/tech/Detectors/public_html/manuals/data_sheets-manuals/J-L/K/keurig/K55-User-Care-Guide.pdf'], kexpress: ['Keurig: K-Express guide', 'https://dam.keurig.com/content/dam/public-assets/kcom_support/KExpressUCG.pdf'], ksup: ['Keurig: K-Supreme guide', 'https://www.qvc.com/footers/cd/pdf/K98773_Use_Care_Guide.pdf'], kduo: ['Keurig: K-Duo guide', 'https://dam.keurig.com/content/dam/public-assets/kcom_support/10272_K-Duo_U%26CG_Digital_RevC.pdf'], kcafe: ['Keurig: K-Café guide (Canadian edition)', 'https://dam.keurig.com/content/dam/public-assets/support/kca/pdf/KCafe_UCG_401.pdf'],
    vpopwar: ['Nespresso: Vertuo Pop warranty for the US and Canada', 'https://www.nespresso.com/shared_res/manuals/vertuo-pop/warranty/19252_MA_QSG_WARRANTY_WEB-ACCES_2025_04_10.pdf'], citiz: ['Nespresso: CitiZ manual, p. 20', 'https://www.nespresso.com/shared_res/manuals/citiz/2011/www_CitiZ_D111_Z1_NESPRESSO(EN_FR).pdf'], pixie: ['Nespresso: Pixie manual, p. 16', 'https://www.nespresso.com/shared_res/manuals/pixie/2019/UM_PIXIE_Z1_PROD_2019_07_03.pdf'],
    vertuoplus: ['Nespresso: VertuoPlus manual, p. 25', 'https://assets.breville.com/BNV220/BNV220_IB.pdf'], vertuonext: ['Nespresso: Vertuo Next manual, p. 33', 'https://assets.breville.com/BNV520/US_VERTUO_NEXT_USER_MANUAL.pdf'], essenza: ['Nespresso: Essenza Mini manual, p. 17', 'https://cdn.shopify.com/s/files/1/0099/2251/0926/files/en85b-manual_Home_Outlet_Direct.pdf'],
    bambu: ['Bambu Lab: announcement of the longer US warranty', 'https://forum.bambulab.com/t/buy-more-save-more-on-filaments-plus-new-30-day-return-window-now-available/258287'],
    lectric: ['Lectric: XP4 manual, p. 68', 'https://cdn.shopify.com/s/files/1/0229/0735/5214/files/XP4-Manual-v1.3.pdf?v=1763584969'],
    lectric3: ['Lectric: XP 3.0 manual, p. 61', 'https://cdn.shopify.com/s/files/1/0229/0735/5214/files/3.0-Manual-Hydraulic-v1.5.pdf?v=1762459148'], aventon: ['Aventon: warranty', 'https://www.aventon.com/pages/warranty'],
    rbwar: ['Roborock: US warranty', 'https://us.roborock.com/pages/service-warranty'], euwar: ['eufy: how the warranty works', 'https://service.eufy.com/article-description/How-Your-eufy-Warranty-Service-Works'],
    shiqwar: ["Shark: IQ Robot RV1000AE owner's guide (copy at Home Depot)", 'https://images.thdstatic.com/catalog/pdfImages/68/68efd634-26b0-4b2c-9fa3-234d70635918.pdf'], shaiwar: ["Shark: AI Robot RV2000 owner's guide (copy at Lowe's)", 'https://pdf.lowes.com/productdocuments/41151fa7-48cb-49d0-bb46-c746dd965366/84270957.pdf'],
    irobot: ['iRobot: limited warranty', 'https://homesupport.irobot.com/articles/en_US/Knowledge/3096'],
    bosch: ['Bosch: SHE53B75UC manual, p. 57', 'https://media3.bosch-home.com/Documents/9001964589_A.pdf'],
    dwwarwh: ['Whirlpool: dishwasher user guide, p. 8', 'https://www.whirlpool.com/content/dam/global/documents/201707/UserGuide-W10901523-RevA(ECO).pdf'], dwwarka: ['KitchenAid: major appliance warranty', 'https://www.whirlpool.com/content/dam/global/documents/201609/warranty-W10896670-W.pdf'], dwwarge: ['GE Appliances: dishwasher manual, p. 24', 'https://images.salsify.com/image/upload/s--is-cXSHS--/da518f9c79ea9964e31d77b9507d3da12a3db05f.pdf'],
    dwwar75: ['Whirlpool: dishwasher guide W10903644A, p. 17 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/b7e21d65-733c-4872-8a4f-da30f0a64589/08155147.pdf'], dwwarg6: ['GE Appliances: dishwasher manual 49-4000214, p. 25 (copy hosted by Home Depot)', 'https://images.homedepot-static.com/catalog/pdfImages/ac/ac61df4b-18ad-4b26-a18b-22988687506c.pdf'],
    dwwark4: ['KitchenAid: dishwasher guide W10751712C (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/da177be1-1dcf-443d-9982-496cfaa40e29/07977537.pdf'], dwwars54: ['Samsung: DW80CG54 manual, p. 60 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/DW80CG5450MT_Owners-Manual_01.pdf'], dwwarl45: ['LG: LDFN454 manual, p. 37 (copy hosted by Canadian Appliance)', 'https://www.canadianappliance.ca/pdf/lg/built-in-dishwasher/LDFN4542W-owners-manual-english-9-851k-10-14-2022-canada.pdf'],
    dwwarm49: ['Maytag: MDB4949SH dishwasher guide W11174461A, warranty (copy hosted by Canadian Appliance)', 'https://www.canadianappliance.ca/pdf/maytag/lave-vaisselle/MDB4949SHB-care-guide-canada.pdf'], dwwarf42: ['Frigidaire: FDPC4221 dishwasher guide A17894301C, p. 18', 'https://frigidaire.bynder.com/asset/a0ac249c-1c71-49e5-aef9-df369e480000/A17894301Cen-pdf.pdf'], dwwarf44: ['Frigidaire: FDSP4401 dishwasher guide 117833040, warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/FDSP4401AS_Owners-Manual_01.pdf'], dwwarf47: ['Frigidaire: GDSH4715 dishwasher guide 117839870, warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/GDSH4715AF_Owners-Manual_01.pdf'],
    dwwarsa: ['Samsung: warranty summary', 'https://image-us.samsung.com/SamsungUS/samsungbusiness/pdfs/Samsung_Warranty_Summary.pdf'], dwwarlg: ['LG: dishwasher warranty', 'https://www.lg.com/us/PDF/warranty/ha/LG_Dishwasher_Warranty_22.pdf'],
    sa63war: ['Samsung: WF45B6300A manual, warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/WF45B6300AP_Owners-Manual_01.pdf'], ge58war: ['GE Appliances: GTW585 manual, p. 25 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/GTW585BPVDG_Owners-Manual_01.pdf'], mh66war: ['Maytag: front load washer guide W11156983, warranty', 'https://www.maytag.com/content/dam/global/documents/201809/use-and-care-w11156983-revB.pdf'],
    lgwash: ['LG: washing machine warranty', 'https://www.lg.com/us/PDF/warranty/ha/WM/WM_1.pdf'],
    samwash: ['Samsung: WA55CG7100 manual, p. 67 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/WA55CG7100AW_Owners-Manual_01.pdf'], gewash: ['GE Appliances: front load washer manual, p. 35 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/GFW655SSVWW_Owners-Manual_01.pdf'],
    wpwash: ['Whirlpool: top load washer guide W11099680, p. 16', 'https://www.maytag.com/content/dam/global/documents/201706/useandcareguide-w11099680-reva.pdf'], mtwash: ['Maytag: top load washer guide W10845225, p. 16', 'https://www.maytag.com/content/dam/global/documents/201512/owners-manual-W10845225-RevA.pdf'], amwash: ['Amana: top load washer guide W11578293, p. 18', 'https://www.whirlpool.com/content/dam/global/documents/202301/owners-manual-w11578293-revB.pdf'],
    lgdrwar: ['LG: DLE3400 manual, p. 47 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/DLE3400W_Owners-Manual_01.pdf'], samdrwar: ['Samsung: DVE47CG3500 manual, p. 52 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/DVE47CG3500W_Owners-Manual_01.pdf'], samdrwar50: ['Samsung: DVE50R5400 manual, p. 53 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/82c0e0fd-b7fa-4fed-a8ce-d95a5480bdcc/43204256.pdf'], samdrwar45: ['Samsung: DVE45T6000 manual, p. 54 (copy hosted by Canadian Appliance)', 'https://www.canadianappliance.ca/pdf/samsung/dryer/DVE45T6005W_user-manual---en.pdf'],
    gedrwar58: ['GE Appliances: GTD58EBSVWS manual, p. 15', 'https://images.salsify.com/image/upload/s--U8h21IVx--/80509adbcc4074029478592026bc8b47388dd5a6.pdf'], gedrwar42: ['GE Appliances: GTD42EASJWW manual, p. 11', 'https://images.salsify.com/image/upload/s--7_TYuLsN--/95fb91043308444903c480d5555172fc56f6725f.pdf'], gedrwar: ['GE Appliances: GTD65 manual, p. 15 (copy hosted by AJ Madison)', 'https://assets.ajmadison.com/ajmadison/itemdocs/GTD65EBSJWS_owners.pdf'], wpdrwar: ['Whirlpool: dryer guide W10557652, p. 23', 'https://www.whirlpool.com/content/dam/global/documents/201310/owners-manual-W10557652-RevB.pdf'], mtdrwar: ['Maytag: MED6230 dryer warranty W11530225 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/MED6230RHW_Warranty_01.pdf'],
    amdrwar: ['Amana: NED4655 dryer warranty W11655305 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/NED4655EW_Warranty_01.pdf'], eldrwar: ['Electrolux: ELFE743 guide A20448901, p. 46', 'https://cdn.shopify.com/s/files/1/2660/5202/files/ELFE743W.pdf'], frdrwar: ['Frigidaire: dryer guide A29259201, p. 16', 'https://pdf.lowes.com/productdocuments/612a10c4-91dc-4a96-8853-242677e42ab8/68698487.pdf'], sqdrwar: ['Speed Queen: warranty bond 204435', 'https://docs.alliancelaundry.com/tech_pdf/Production/204435en.pdf'],
    lgdrwar72: ['LG: DLE7200 dryer manual, pp. 56-57 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/b9f6a036-1be1-4788-a790-7be4035f074b/08015488.pdf'],
    lgfrwar: ['LG: LFXS26596 refrigerator manual, p. 64 (copy hosted by ManualsLib)', 'https://www.manualslib.com/manual/2713588/Lg-Lfxs26596d.html?page=64'], samfrwar27: ['Samsung: RS27T5200 manual, p. 51 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/RS27T5200SG_Owners-Manual_01.pdf'], samfrwar28: ['Samsung: RF28HF refrigerator manual, warranty pages after p. 37 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/ef3daec6-5960-4817-bdba-ae9d982e7d1c/05371143.pdf'], samfrwar: ['Samsung: RF70F23 refrigerator warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/RF70F23DER_Warranty_01.pdf'], gefrwartop: ['GE Appliances: top freezer manual, p. 21', 'https://images.salsify.com/image/upload/s--0j8yuJ-7--/9d64b914d369ae774d43b31d073291dc27bd6812.pdf'], gefrwar25: ['GE Appliances: GSS25GYPFS manual, p. 36', 'https://images.salsify.com/image/upload/s--8dIvBZh4--/uri5uzsb1hmc2cqgkont.pdf'], gefrwar28: ['GE Appliances: bottom freezer refrigerator manual 49-60748, p. 48 (copy hosted by Lowe\'s)', 'https://pdf.lowes.com/productdocuments/256a3539-df63-46db-8c91-d9dda86c0db9/64772343.pdf'], gefrwar: ['GE Appliances: PAE28 refrigerator warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/PAE28BYTFS_Warranty_01.pdf'],
    wpfrwar: ['Whirlpool: WRFF3136 refrigerator warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/WRFF3136SB_Warranty_01.pdf'], mtfrwar: ['Maytag: appliance warranty W11706280', 'https://www.whirlpool.com/content/dam/global/documents/202609/warranty-w11706280-revb.pdf'], kafrwar: ['KitchenAid: KRSC703 refrigerator warranty (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/KRSC703HPS_Warranty_01.pdf'],
    fdfrwar: ['Frigidaire: refrigerator guide A28067201, p. 18 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/FRTE1622AS_Owners-Manual_01.pdf'],
    bofrwar: ['Bosch: warranty information', 'https://www.bosch-home.com/us/owner-support/warranty-information'], knfrwar: ['Kenmore: Elite 795.7106 refrigerator manual (copy hosted by Sears Parts Direct)', 'https://c.searspartsdirect.com/doc/L1004026'], amfrwar: ['Amana: ASI2175 refrigerator warranty (copy hosted by AJ Madison)', 'https://assets.ajmadison.com/ajmadison/itemdocs/ASI2175GR-warranty.pdf'],
    elfrwar: ['Electrolux: ERFG2393AS refrigerator guide, p. 41 (copy hosted by ManualMachine)', 'https://manualmachine.com/electrolux/erfg2393as/27331106-user-guide'], cafrwar: ['GE Appliances: Café CVE28 refrigerator manual, p. 40 (copy hosted by P.C. Richard)', 'https://static.pcrichard.com/docs/CVE28DP2NS1_Owners-Manual_01.pdf'], hifrwar: ['Hisense: warranty of a full size refrigerator sold at Costco', 'https://files.hisense-usa.com/download/f266e2f9271fbc1'],
    kndrwar: ['Kenmore: 111.6914 dryer manual, p. 32 (copy hosted by Sears Parts Direct)', 'https://c.searspartsdirect.com/doc/2203006L'], bodrwar: ['Bosch: warranty information', 'https://www.bosch-home.com/us/owner-support/warranty-information'], midrwar: ['Miele: US warranties', 'https://www.mieleusa.com/cs/legal/miele-warranties-131'],
    sqwash: ['Speed Queen: limited warranty for home laundry', 'https://speedqueen.com/wp-content/uploads/2021/03/speedqueenwarrantyboundnew.pdf'], elwash: ['Electrolux: ELFW7537AW guide A20448601, p. 51 (copy hosted by ManualOwl)', 'https://www.manualowl.com/m/Electrolux/ELFW7537AW/Manual/653519?page=51'],
    elegoo: ['Elegoo: Centauri Carbon manual, p. 18', 'https://elegoo-downloads.oss-us-west-1.aliyuncs.com/tutorials/Centauri%20Carbon/Accompanying/Centauri%20Carbon%20User%20Manual-EN-V1.2.pdf'],
    radcpsc: ['CPSC: warning about Rad Power Bikes batteries', 'https://www.cpsc.gov/Warnings/2026/CPSC-Warns-Consumers-to-Immediately-Stop-Using-Batteries-for-E-Bikes-from-Rad-Power-Bikes-Due-to-Fire-Hazard-Risk-of-Serious-Injury-or-Death'],
    creality: ['Creality: after-sales policies', 'https://www.creality.com/pages/after-sales-policies'],
    nhtsarecalls: ['NHTSA: recalls', 'https://www.nhtsa.gov/recalls'], cpsc: ['CPSC: recalls', 'https://www.cpsc.gov/Recalls'],
    ftc: ['FTC: auto warranties', 'https://www.ftc.gov/news-events/news/press-releases/2011/01/ftc-offers-tips-making-most-your-auto-warranty'],
    epa: ['EPA: electronics recycling', 'https://www.epa.gov/recycle/electronics-donation-and-recycling']
  };
  // US terms, in our own words. months: null = the maker's page we read does not give a length. more = extra months some buyers have.
  // call = who to contact first. open = the maker says repairs by others are not covered; alter = damage from changing it is not. receipt = it asks for one.
  const MAKER = ['厂家', 'the maker'], SELLER = ['卖家', 'the seller'];
  const BRAND = {
    Breville: { src: 'breville', months: null, call: MAKER, phone: '1-866-273-8455', open: 1, receipt: 1 },
    "De'Longhi": { src: 'dlfaq', months: 12, call: MAKER },
    KitchenAid: { src: 'ka6403', months: 12, call: MAKER, phone: '1-800-541-6390', alter: 1 },
    Gaggia: { src: 'gaggia', months: 12, call: MAKER, phone: '1-888-389-4123', alter: 1, receipt: 1 },
    Lelit: { src: 'lelit', months: 12, call: MAKER, open: 1, receipt: 1 },
    Rocket: { src: 'rocketshop', months: null, call: SELLER },
    'La Marzocco': { src: 'lm', months: 24, call: SELLER, open: 1 },
    Philips: { src: 'ph3241', months: 24, call: MAKER },
    Keurig: { src: 'keurig', months: 12, call: MAKER, phone: '1-866-901-2739', open: 1, receipt: 1, note: ['寄回以前，要先打电话拿退货编号。用非 Keurig 胶囊弄坏的，可能不保。', 'Call for a return number before you send it back. Damage from pods that are not Keurig may not be covered.'] },
    Nespresso: { src: 'vertuoplus', months: 12, call: ['Nespresso', 'Nespresso'], phone: '1-877-964-6299' },
    Jura: { src: 'jura', months: 24, call: MAKER, phone: '1-800-220-5701', open: 1, note: ['做满 6,000 杯，保修也会提前结束。只在美国有效。', 'It ends sooner if the machine reaches 6,000 brews. Valid in the USA only.'] },
    // Announced by the maker. The full terms could not be read, and an owner's copy of them speaks only of printers from the maker's own US and Canada shops.
    'Bambu Lab': { src: 'bambu', months: 24, call: MAKER, checked: '2026-12-25', note: ['这是厂家公告里说的，只算在 Bambu Lab 美国官网买的。在别处买的，先问卖家。', 'This is what the maker announced, for printers from its own US store. Bought elsewhere? Ask that seller first.'] },
    Elegoo: { src: 'elegoo', months: null, call: MAKER, open: 1, checked: '2026-12-25' },
    Creality: { src: 'creality', months: null, call: MAKER, alter: 1, checked: '2026-12-29' },
    Lectric: { src: 'lectric', months: 12, call: MAKER, checked: '2026-12-25', note: ['从送到那天算起，只保第一个登记的买主。二手的不在内。', 'It starts on the day of delivery and covers only the first registered buyer, so a used bike is not included.'] },
    // The terms changed for bikes bought from January 1, 2026. The parts differ, so no single length is claimed.
    Aventon: { src: 'aventon', months: null, call: MAKER, receipt: 1, checked: '2026-12-25', note: ['2026 年 1 月 1 日起在美国或加拿大买的：电机、电子件保 2 年，电池保 2 年或 300 次充电，先到为准，别的零件多半 1 年。更早买的，按当时的条款。', 'Bought in the US or Canada from January 1, 2026: 2 years for the motor and electrical parts, 2 years or 300 charges for the battery, whichever comes first, and mostly 1 year for other parts. Earlier purchases follow the terms of their time.'] },
    // No current terms could be read. What the maker told the safety agency about its money matters more here than a length.
    'Rad Power Bikes': { src: 'radcpsc', months: null, call: MAKER, checked: '2026-12-29', note: ['保多久没查到。厂家告诉过 CPSC，它没有钱给所有人换电池或退款。花钱修以前，先问清楚现在还保什么。', 'We could not find how long it lasts. The maker told the CPSC that it cannot afford new batteries or refunds for everyone. Before you pay for a repair, ask what is still covered.'] },
    iRobot: { src: 'irobot', months: 12, call: MAKER, receipt: 1, alter: 1, checked: '2026-12-27', note: ['包括电池，但正常变旧不算。滤网和主刷是消耗品，不保。在未经授权的卖家那里买的，也不保。', 'It includes the battery, but not normal wear. Filters and brushes are consumables and are not covered, and neither is a robot from an unauthorized seller.'] },
    Bosch: { src: 'bosch', months: 12, call: MAKER, receipt: 1, open: 1, from: 1, checked: '2026-12-27', note: ['整机保 365 天，从送到那天算起。装错造成的问题和正常变旧不算。', 'The whole machine is covered for 365 days from delivery. Faults from a wrong installation and normal wear are not covered.'] },
    // LG has two versions of the terms for washers. Both give one year for parts and labor and differ in what they add for single parts.
    LG: { src: 'lgwash', months: 12, call: MAKER, receipt: 1, alter: 1, checked: '2026-12-27', note: ['零件和人工保 1 年，滚筒电机的零件保 10 年。装错造成的问题，和上门教怎么用、装机，不算在内。', 'Parts and labor are covered for 1 year, and the parts of the drum motor for 10. Faults from a wrong installation, and visits to install it or explain it, are not included.'] },
    // Read in one manual of each maker. The year for parts and labor is the same in all of them; what single parts get on top differs by model, so the note sends the reader to their own booklet.
    Samsung: { src: 'samwash', months: 12, call: MAKER, phone: '1-800-726-7864', receipt: 1, alter: 1, checked: '2026-12-28', note: ['零件和人工保 1 年。电机和不锈钢筒只保零件，时间更长，各款不同，看你的说明书。', 'Parts and labor are covered for 1 year. The motor and the steel tub have a longer cover for the part only, which differs by model, so see your manual.'] },
    GE: { src: 'gewash', months: 12, call: MAKER, phone: '1-833-426-3393', receipt: 1, checked: '2026-12-28', note: ['零件和人工保 1 年。有些型号的电机保 10 年，但只保零件。装错造成的问题不算。', 'Parts and labor are covered for 1 year. On some models the motor is covered for 10, for the part only. Faults from a wrong installation are not included.'] },
    Whirlpool: { src: 'wpwash', months: 12, call: MAKER, phone: '1-800-253-1301', receipt: 1, open: 1, checked: '2026-12-28', note: ['零件和人工保 1 年，只算家里自用。装错造成的问题不算。', 'Parts and labor are covered for 1 year, for use at home only. Faults from a wrong installation are not included.'] },
    Maytag: { src: 'mtwash', months: 12, call: MAKER, phone: '1-800-688-9900', receipt: 1, alter: 1, checked: '2026-12-28', note: ['零件和人工保 1 年。第 2 到 10 年，只保驱动电机和筒壁的零件，不含人工。', 'Parts and labor are covered for 1 year. In years 2 to 10 only the drive motor and the basket walls are covered, for the part and not the labor.'] },
    Amana: { src: 'amwash', months: 12, call: MAKER, phone: '1-800-843-0304', receipt: 1, alter: 1, checked: '2026-12-28', note: ['零件和人工保 1 年，只算家里自用。装错造成的问题不算。', 'Parts and labor are covered for 1 year, for use at home only. Faults from a wrong installation are not included.'] },
    // Its length differs by model, so no single one is claimed.
    'Speed Queen': { src: 'sqwash', months: null, call: MAKER, phone: '1-800-552-5475', receipt: 1, open: 1, checked: '2026-12-28', note: ['零件和人工：TR3 保 3 年，TR5 保 5 年，TR7 保 7 年。TC5 看序列号，以 2102 或更大的数开头的保 5 年，更早的保 3 年。', 'Parts and labor: 3 years for a TR3, 5 for a TR5 and 7 for a TR7. A TC5 goes by its serial number: 5 years if it begins with 2102 or higher, 3 if it is older.'] },
    Electrolux: { src: 'elwash', months: 12, call: MAKER, phone: '1-877-435-3287', receipt: 1, open: 1, checked: '2026-12-28', note: ['零件和人工保 1 年，第 2 年只保零件。只算家里自用。装错造成的问题不算。', 'Parts and labor are covered for 1 year, and in year 2 the parts only. For use at home only. Faults from a wrong installation are not included.'] }
  };
  // Makers that also sell other things: their terms are written for the robot vacuums only, never for the brand.
  const RBVAC = { src: 'rbwar', months: 12, call: MAKER, receipt: 1, alter: 1, checked: '2026-12-28', note: ['没有收据的，从出厂后 3 个月算起。刷子这类消耗品不保，官方店的翻新机保 6 个月。', 'Without a receipt it starts 3 months after the robot left the factory. Consumables such as brushes are not covered, and refurbished ones from the official store have 6 months.'] };
  const SHVAC = (src, phone) => ({ src, months: 12, call: MAKER, phone, receipt: 1, checked: '2026-12-28', note: ['只保第一个买主，要在授权的店买。电池正常变旧不算。', 'Only the first buyer is covered, and only from an authorized shop. Normal wear of the battery is not included.'] });
  // The eufy page names no length, so none is claimed.
  const EUVAC = { src: 'euwar', months: null, call: MAKER, receipt: 1, checked: '2026-12-28' };
  // Dryers bring their own terms too. Nothing is left over from the washers of the same maker: every field that BRAND may hold is set here.
  const DRY = (src, months, phone, note, more) => ({ src, months, call: MAKER, phone, receipt: undefined, open: undefined, alter: undefined, from: undefined, checked: '2026-12-28', note, ...more }), ASK = (zh, en) => [`${zh}的说明书写零件和人工保 1 年。别的款可能不同，看你的说明书。`, `The manual of the ${en} gives 1 year for parts and labor. Others may differ, so see your own.`];
  const FDLIFE = ['保 1 年。碗篮和电子控制部分在第 2 到 5 年还有保修。不锈钢内胆和内门漏水，终身保。', 'Covered for 1 year. The racks and the electronic controls are also covered in years 2 to 5, and the steel tub and door liner against leaks for life.'];
  const MODEL = {
    lg7200dr: DRY('lgdrwar72', 12, undefined, ['零件和人工保 1 年，滚筒保 10 年。', 'Parts and labor are covered for 1 year, and the drum for 10.']),
    lg3400dr: DRY('lgdrwar', 12, undefined, ['零件和人工保 1 年。滚筒的零件保 10 年，人工要自己付。', 'Parts and labor are covered for 1 year. The drum itself is covered for 10, but you pay the labor.']), lgdr: DRY('lgdrwar', null, undefined, ASK(' DLE3400', 'DLE3400')),
    sam50dr: DRY('samdrwar50', 12, '1-800-726-7864', undefined), sam45dr: DRY('samdrwar45', 12, '1-800-726-7864', undefined), sam47dr: DRY('samdrwar', 12, '1-800-726-7864', undefined), samdr: DRY('samdrwar', null, '1-800-726-7864', ASK(' DVE47CG3500', 'DVE47CG3500')),
    ge58dr: DRY('gedrwar58', 12, undefined, undefined), ge42dr: DRY('gedrwar42', 12, undefined, undefined), ge65dr: DRY('gedrwar', 12, undefined, undefined), gefdr: DRY('gedrwar', null, undefined, ASK(' GTD65', 'GTD65')), gedr: DRY('gedrwar', null, undefined, ASK(' GTD65', 'GTD65')),
    whdr: DRY('wpdrwar', 12, '1-866-698-2538', undefined), mtdr: DRY('mtdrwar', null, '1-800-344-1274', ['MED6230 这一款保 5 年，第 6 到 10 年只保一部分零件。更早的款式更短，看你的保修单。', 'The MED6230 is covered for 5 years, and in years 6 to 10 only for some parts. Older models have less, so see your warranty sheet.'], { receipt: 1 }),
    amdr: DRY('amdrwar', 12, '1-866-616-2664', ['从送到那天算起，零件和人工保 1 年，只算家里自用。装错造成的问题不算。', 'Parts and labor are covered for 1 year from delivery, for use at home only. Faults from a wrong installation are not included.'], { receipt: 1, from: 1 }),
    eldr: DRY('eldrwar', 12, '1-877-435-3287', ['零件和人工保 1 年，第 2 年只保零件。', 'Parts and labor are covered for 1 year, and in year 2 the parts only.']), frdr: DRY('frdrwar', 12, '1-800-374-4432', undefined),
    sqdr: DRY('sqdrwar', null, undefined, ['零件和人工：DR3 保 3 年，DR5 保 5 年，DR7 保 7 年。', 'Parts and labor: 3 years for a DR3, 5 for a DR5 and 7 for a DR7.']),
    kndr: DRY('kndrwar', 12, '1-844-553-6667', ['两份说明书都写从买的那天算起保 1 年。', 'Both manuals give 1 year from the day you bought it.']), bodr: DRY('bodrwar', 12, '1-800-944-2904', ['零件和人工保 1 年。', 'Parts and labor are covered for 1 year.']),
    midr: DRY('midrwar', 24, '1-888-996-4353', ['从买的那天算起，零件和人工保 2 年。要在美国、从 Miele 授权的店买，只算家里自用，要有收据。', 'Parts and labor are covered for 2 years from the day you bought it. It has to come from an authorized Miele dealer in the US, for use at home, and you need the receipt.'], { receipt: 1 }),
    // Refrigerators: the first year covers everything, and the sealed cooling system has terms of its own.
    lg28fr: DRY('lgfrwar', null, '1-800-243-0000', ['LFXS26596 的保修单写零件和人工保 1 年，制冷系统和压缩机 5 年。更早买的不同，看你的保修单。', 'The terms of the LFXS26596 give 1 year for parts and labor, and 5 for the cooling system and compressor. Older ones differ, so see your own.'], { receipt: 1 }), lgfr: DRY('lgfrwar', null, '1-800-243-0000', ['LFXS26596 的保修单写零件和人工保 1 年，制冷系统和压缩机 5 年。别的款可能不同，看你的保修单。', 'The terms of the LFXS26596 give 1 year for parts and labor, and 5 for the cooling system and compressor. Others may differ, so see your own.'], { receipt: 1 }),
    sam27fr: DRY('samfrwar27', 12, '1-800-726-7864', ['零件和人工保 1 年，制冷系统 5 年。变频压缩机的零件保 10 年，人工 5 年。', 'Parts and labor are covered for 1 year and the cooling system for 5. For the digital inverter compressor, parts are covered for 10 years and labor for 5.'], { from: 1 }),
    sam28hfr: DRY('samfrwar28', 12, '1-800-726-7864', ['零件和人工保 1 年，制冷系统 5 年，变频压缩机 10 年。', 'Parts and labor are covered for 1 year, the cooling system for 5 and the digital inverter compressor for 10.'], { from: 1 }), sam28fr: DRY('samfrwar', null, '1-800-726-7864', ['RF70F23 的保修单写零件和人工保 1 年，制冷系统 5 年。你的款可能不同，看你的保修单。', 'The terms of the RF70F23 give 1 year for parts and labor, and 5 for the cooling system. Yours may differ, so see your own.'], { from: 1 }), samfr: DRY('samfrwar', null, '1-800-726-7864', ['RF70F23 的保修单写零件和人工保 1 年，制冷系统 5 年。别的款可能不同，看你的保修单。', 'The terms of the RF70F23 give 1 year for parts and labor, and 5 for the cooling system. Others may differ, so see your own.'], { from: 1 }),
    ge27fr: DRY('gefrwar', 12, '1-800-432-2737', ['零件和人工保 1 年，滤水芯 30 天。GE Profile 的制冷系统保 5 年。', 'Parts and labor are covered for 1 year and the water filter for 30 days. On GE Profile the cooling system is covered for 5 years.']),
    getpfr: DRY('gefrwartop', 12, undefined, ['零件和人工保 1 年。', 'Parts and labor are covered for 1 year.'], { from: 1 }), ge25fr: DRY('gefrwar25', 12, undefined, ['零件保 1 年，滤水芯 30 天。', 'Parts are covered for 1 year and the water filter for 30 days.'], { from: 1 }), ge28fr: DRY('gefrwar28', 12, undefined, ['零件和人工保 1 年。GE Profile（PFE、PYE、PFH、PWE 开头）的制冷系统保 5 年。', 'Parts and labor are covered for 1 year. On GE Profile models (PFE, PYE, PFH or PWE) the cooling system is covered for 5.'], { from: 1 }), gefr: DRY('gefrwar', 12, '1-800-432-2737', ['零件和人工保 1 年，滤水芯 30 天。GE Profile 的制冷系统保 5 年。', 'Parts and labor are covered for 1 year and the water filter for 30 days. On GE Profile the cooling system is covered for 5 years.']),
    wrs325fr: DRY('wpfrwar', 12, '1-866-698-2538', ['从送到那天算起，零件和人工保 1 年。双开门和对开门的，制冷系统保到第 5 年。', 'Parts and labor are covered for 1 year from delivery. On French door and side by side models the cooling system is covered through year 5.'], { receipt: 1, from: 1 }),
    wrf535fr: DRY('wpfrwar', 12, '1-866-698-2538', ['从送到那天算起，零件和人工保 1 年。双开门和对开门的，制冷系统保到第 5 年。', 'Parts and labor are covered for 1 year from delivery. On French door and side by side models the cooling system is covered through year 5.'], { receipt: 1, from: 1 }),
    whfr: DRY('wpfrwar', 12, '1-866-698-2538', ['从送到那天算起，零件和人工保 1 年。双开门和对开门的，制冷系统保到第 5 年。', 'Parts and labor are covered for 1 year from delivery. On French door and side by side models the cooling system is covered through year 5.'], { receipt: 1, from: 1 }),
    mtfr: DRY('mtfrwar', 12, '1-800-344-1274', ['从送到那天算起，零件和人工保 1 年。第 2 到 10 年只保压缩机的零件，人工要自己付。', 'Parts and labor are covered for 1 year from delivery. In years 2 to 10 only the compressor part is covered, and you pay the labor.'], { receipt: 1, from: 1 }),
    kafr: DRY('kafrwar', 12, '1-800-422-1230', ['从送到那天算起，零件和人工保 1 年，制冷系统保到第 5 年。嵌入式的不同。', 'Parts and labor are covered for 1 year from delivery, and the cooling system through year 5. Built-in ones differ.'], { receipt: 1, from: 1 }),
    grsn26fr: DRY('fdfrwar', null, '1-800-374-4432', ['这份说明书写从送到那天算起保 1 年。Professional 系列的说明书写 2 年。看你自己的那份。', 'This guide gives 1 year from delivery. The guide of a Professional model gives 2, so see your own.'], { from: 1 }),
    fdfr: DRY('fdfrwar', null, '1-800-374-4432', ['这份说明书写从送到那天算起保 1 年。Professional 系列的说明书写 2 年。看你自己的那份。', 'This guide gives 1 year from delivery. The guide of a Professional model gives 2, so see your own.'], { from: 1 }),
    bofr: DRY('bofrwar', 12, '1-800-944-2904', ['零件和人工保 1 年。嵌入式的更长。', 'Parts and labor are covered for 1 year. Built-in ones have longer.']), knfr: DRY('knfrwar', 12, undefined, ['两份说明书都写保 1 年，只算家里自用。Elite 795.7106 的制冷系统保 5 年。', 'Both manuals give 1 year, for use at home only. On the Elite 795.7106 the cooling system is covered for 5.']),
    amfr: DRY('amfrwar', 12, '1-800-843-0304', ['从买的那天算起保 1 年，要有收据。', 'One year from the day you bought it, with the receipt.'], { receipt: 1 }), elfr: DRY('elfrwar', 12, '1-877-435-3287', ['零件和人工保 1 年。内胆和制冷系统在第 2 到 5 年还有保修。', 'Parts and labor are covered for 1 year. The liner and the cooling system are also covered in years 2 to 5.']),
    cafr: DRY('cafrwar', 12, '1-800-432-2737', ['零件和人工保 1 年，制冷系统 5 年，滤水芯 30 天。', 'Parts and labor are covered for 1 year, the cooling system for 5 and the water filter for 30 days.']),
    hifr: DRY('hifrwar', null, '1-877-465-3566', ['说明书没写保多久。在 Costco 卖的那种大冰箱，保修单写零件和人工 2 年，制冷系统的零件 5 年。看你自己的那份。', 'The manual does not say how long. The sheet for a full size one sold at Costco gives 2 years for parts and labor, and 5 for the parts of the cooling system, so see your own.'], { receipt: 1 }),
    roborockq5: RBVAC, roborocks7: RBVAC, roborocks8: RBVAC, sharkiq: SHVAC('shiqwar', '1-888-228-5531'), sharkai: SHVAC('shaiwar', '1-888-668-9600'), eufy11s: EUVAC, eufy30c: EUVAC, eufy15cmax: EUVAC,
    // A maker of both dishwashers and washers has its washer terms in BRAND, so its dishwashers bring their own here, with nothing left over from the washers.
    whirldw: { src: 'dwwarwh', months: 12, phone: undefined, receipt: 1, open: 1, alter: undefined, checked: '2026-12-28', note: undefined }, samsungdw: { src: 'dwwarsa', months: 12, phone: undefined, receipt: undefined, open: undefined, alter: undefined, checked: '2026-12-28', note: undefined },
    // Models with a manual of their own bring its terms.
    wdt750: DRY('dwwar75', 12, undefined, undefined), gdt645: DRY('dwwarg6', 12, undefined, ['从买的那天算起，零件和人工保 1 年。', 'Parts and labor are covered for 1 year from the day you bought it.']),
    kdtm404: DRY('dwwark4', 12, '1-800-422-1230', ['零件和人工保 1 年。第 2 到 5 年只保碗篮和电路板的零件，人工要自己付。不锈钢内胆和内门终身保。', 'Parts and labor are covered for 1 year. In years 2 to 5 only the racks and the electronic controls are covered, and you pay the labor. The steel tub and inner door are covered for life.']),
    dw80cg54: DRY('dwwars54', 12, '1-800-726-7864', ['零件和人工保 1 年。主控板、碗篮，和内胆、内门漏水，零件保 5 年。', 'Parts and labor are covered for 1 year. Parts are covered for 5 years for the circuit board, the racks and a leaking tub or door liner.']),
    ldfn454: DRY('dwwarl45', 12, '1-800-243-0000', ['零件和人工保 1 年。主控板、碗篮和内胆保 2 年，直驱电机 10 年。', 'Parts and labor are covered for 1 year. The control board, racks and tub are covered for 2 years and the direct drive motor for 10.']),
    mdb4949: DRY('dwwarm49', 12, '1-800-688-9900', ['零件和人工保 1 年。第 2 到 10 年只保碗篮、打碎残渣的刀片、不锈钢内胆和内门的零件，人工要自己付。', 'Parts and labor are covered for 1 year. In years 2 to 10 only the racks, the chopper blade and the steel tub and inner door are covered, and you pay the labor.']), maytagdw: DRY('dwwarm49', null, '1-800-344-1274', ASK(' MDB4949SH', 'MDB4949SH')),
    fdpc4221: DRY('dwwarf42', 12, '1-800-374-4432', FDLIFE), fdsp4401: DRY('dwwarf44', 12, '1-800-374-4432', FDLIFE), gdsh4715: DRY('dwwarf47', 12, '1-800-374-4432', undefined), frigdw: DRY('dwwarf44', null, '1-800-374-4432', ASK(' FDSP4401', 'FDSP4401')),
    sam63: DRY('sa63war', 12, '1-800-726-7864', ['零件和人工保 1 年。不锈钢筒的零件保 3 年，直驱电机的零件保 10 年。', 'Parts and labor are covered for 1 year. The steel tub is covered for 3 years and the direct drive motor for 10, for the part only.'], { receipt: 1 }),
    gtw585: DRY('ge58war', 12, '1-800-432-2737', ['零件和人工保 1 年。电机保 10 年，只保零件。', 'Parts and labor are covered for 1 year. The motor is covered for 10, for the part only.'], { receipt: 1 }),
    mhw6630: DRY('mh66war', 12, '1-800-688-9900', ['零件和人工保 1 年。第 2 到 10 年，只保驱动电机和不锈钢筒的零件，不含人工。', 'Parts and labor are covered for 1 year. In years 2 to 10 only the drive motor and the steel basket are covered, for the part and not the labor.'], { receipt: 1 }),
    // The part of its manual for the US names no length, so none is claimed.
    gedw: { src: 'dwwarge', months: null, phone: undefined, receipt: undefined, open: undefined, alter: undefined, checked: '2026-12-28', note: undefined },
    kadw: { src: 'dwwarka', phone: '1-800-422-1230', receipt: 1, open: 1, checked: '2026-12-28', note: ['从买的那天算起保 1 年。外观的毛病要在 30 天内说。', 'One year from the day you bought it. Report faults in its looks within 30 days.'] },
    lgdw: { src: 'dwwarlg', checked: '2026-12-28', note: ['零件和人工保 1 年。主控板、碗篮和内胆的零件保 2 年，直驱电机的零件保 10 年，这两样的人工要自己付。', 'Parts and labor are covered for 1 year. Parts of the control board, racks and tub are covered for 2 years and the direct drive motor for 10, but you pay the labor for those.'] },
    xp3: { src: 'lectric3' },
    ec260: { src: 'dl260', more: [12, '在厂家网站登记过，会再多 1 年。', 'Registering it with the maker adds 1 year.'] },
    kes6551: { src: 'ka6551', months: 24, from: 1 },
    ep2220: { src: 'ph2200' }, ep4347: { src: 'ph4347', checked: '2026-12-28' }, ep5447: { src: 'ph5447', checked: '2026-12-28' }, ep5544: { src: 'ph5544', checked: '2026-12-28' }, ecam35075: { months: 24 },
    kmini: { src: 'kmini' }, kminiplus: { src: 'kminiplus' }, kslim: { src: 'kslim' }, kselect: { src: 'kselect' }, ksupremeplus: { src: 'ksupreme' }, vertuoplus: { receipt: 1 }, vertuonext: { src: 'vertuonext', receipt: 1, open: 1 }, essenzamini: { src: 'essenza', phone: '1-800-562-1465' },
    kclassic: { src: 'kclassic' }, kexpress: { src: 'kexpress' }, ksupreme: { src: 'ksup' }, kduo: { src: 'kduo' }, kcafe: { src: 'kcafe' }, vertuopop: { src: 'vpopwar', receipt: 1 }, citiz: { src: 'citiz', phone: '1-800-562-1465', receipt: 1 }, pixie: { src: 'pixie', phone: '1-800-562-1465', receipt: 1 },
    ecam29043: { months: 24, more: [12, '在厂家网站登记过，会再多 1 年。', 'Registering it with the maker adds 1 year.'], moreSrc: 'dlevo' }
  };
  // Every machine gets an answer. With nothing read for its maker, only the seller is named and no length is claimed.
  function warrantyOf(cat, m) {
    if (cat === 'car') return { months: null, call: ['经销商', 'the dealer'], src: null };
    return { months: null, call: SELLER, src: null, ...(m && BRAND[m.brand]), ...(m && MODEL[m.id]) };
  }
  // bought and now: 'YYYY-MM'. Only the month is known, so the last month counts as "check the receipt".
  const num = s => { const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; }, ym = n => Math.floor(n / 12) + '-' + String(n % 12 + 1).padStart(2, '0');
  function covered(w, bought, now) {
    if (!w.months || !/^\d{4}-\d{2}$/.test(bought || '')) return null;
    const a = num(bought), n = num(now), end = a + w.months, late = w.more ? end + w.more[0] : end;
    return { end: ym(end), late: w.more ? ym(late) : null, cover: n < end ? 'yes' : n <= late ? 'unsure' : 'no', part: Math.max(0, Math.min(1, (n - a) / (late - a))) };
  }

  // '' or anything that is not an amount = null. 0 is an amount.
  function amount(s) {
    let v = String(s ?? '').trim().replace(/\s/g, ''); if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(v)) v = v.replace(/,/g, ''); else v = v.replace(',', '.');
    return /^\d{1,7}(\.\d{1,2})?$/.test(v) ? +v : null;
  }
  const FIELDS = { self: ['part'], send: ['fix', 'ship'], fresh: ['price'] };
  // cost.send.inc: does the quote cover inspection and shipping? 'all' = nothing more to pay for them, 'unsure' = unknown, whatever stood in that field before.
  function total(cost, opt) {
    const c = cost[opt] || {}, v = FIELDS[opt].map(f => f === 'ship' && c.inc === 'all' ? (amount(c.fix) === null ? null : 0) : f === 'ship' && c.inc === 'unsure' ? null : amount(c[f])), known = v.filter(x => x !== null);
    return { sum: known.length ? Math.round(known.reduce((a, b) => a + b, 0) * 100) / 100 : null, missing: FIELDS[opt].filter((f, i) => v[i] === null) };
  }
  const blank = () => ({ danger: null, alarm: null, cover: null, bought: '', cur: '$', cost: { self: {}, send: {}, fresh: {} }, quote: {}, who: {}, over: {}, gone: [], status: '', why: '' });
  // Which of the ways are open, and why one is not.
  const shut = (d, f) => d.danger === 'yes' ? 'danger' : f.pro ? 'pro' : f.done ? 'done' : null;
  // d = the answers, f = { pro: needs a professional, done: every check is finished, entry: a problem was picked }. Returns the one next step.
  function advise(d, f) {
    if (!d.danger) return { key: 'start' };
    if (d.danger === 'yes') return { key: d.cover === 'yes' ? 'stopcover' : 'stop' };
    if (!d.cover) return { key: 'start2' };
    if (d.cover === 'yes') return { key: 'cover' };
    if (d.cover === 'unsure') return { key: 'find' };
    // A shop has looked at it and named its price (said, see shopnote.js): the comparison goes on, and free = the checks an owner can do are still open.
    const free = !!d.said && !f.pro && !f.done, open = k => ({ ...k, ...(free ? { free } : {}) });
    if (!d.said && !f.entry) return { key: 'pick' };
    if (!d.said && !f.pro && !f.done) return { key: 'steps' };
    const a = total(d.cost, 'send'), b = total(d.cost, 'fresh'), firm = !!(d.quote.send && d.quote.fresh);
    if (a.missing.includes('fix')) return open({ key: 'quote' });
    const ask = !!d.said && a.missing.length && !d.cost.send.inc;
    if (b.sum === null) return open({ key: ask ? 'inc' : 'price' });
    if (a.sum >= b.sum) return open({ key: 'replace', gap: Math.round((a.sum - b.sum) * 100) / 100, firm });
    if (a.missing.length) return open({ key: ask ? 'inc' : 'ship' });
    return open({ key: 'repair', gap: Math.round((b.sum - a.sum) * 100) / 100, firm });
  }

  // Things that should not travel with a shared record: e-mail addresses, phone numbers, long numbers and codes such as serial numbers or a VIN.
  // A short code counts too when the words before it say what it is.
  // A street address, read with its capitals, so "5 miles down the road" is not one.
  const ADDRESS = /\b\d{1,5} (?:[NSEW]\.? )?(?:[A-Z][\w']+ ){1,3}(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Dr|Ln|Lane|Ct|Court|Pl|Place)\b\.?|(?:[\u4e00-\u9fff]{1,8}(?:路|街|道|巷|弄|小区|花园))\s?\d+\s?(?:号|弄|栋|幢|室)(?:\s?\d+\s?(?:号|楼|单元|室|栋))*/g;
  const PRIVATE = /(?:\b(?:serial(?: ?(?:number|no\.?))?|s\/n|sn|vin|licen[cs]e plate|plate (?:number|no\.?))|序列号|机身号|机身编号|出厂编号|车牌号?|车架号)\s*(?:is|是|为|[:：#])?\s*(?=[\u4e00-\u9fff]?[A-Z0-9-]*\d)[\u4e00-\u9fff]?[A-Z0-9][A-Z0-9-]{3,}|[\w.+-]+@[\w-]+\.[\w.]+|\+?\(?\d[\d ().-]{7,}\d|\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9][A-Z0-9-]{8,}[A-Z0-9]\b/gi;
  // A date stays, and so does the model number of a dishwasher or a washing machine: it is as long as a serial number, but it is what a service needs first.
  const secret = s => !/^\d{4}[-./ ]\d{1,2}[-./ ]\d{1,2}$|^S[GHP][A-Z]\d\d[A-Z]{1,2}\d{1,2}[A-Z]{1,2}$|^W[KM][A-Z]{0,3}\d{3,4}[A-Z]{2,3}$|^W[AF]\d\d[A-Z]{1,2}\d{4}[A-Z]{1,3}$|^[GP][FT]W\d{3}[A-Z\d]{4,6}$|^[WMN][TFHV]W\d{4}[A-Z]{1,3}\d?$|^(?:WD[FPT]|KD[A-Z]{2}|[GP]D[FPT])\d{3}[A-Z]{3,6}\d?$|^DW[89]0[A-Z]{1,2}\d{4}[A-Z]{1,3}$|^LD[A-Z]{1,3}\d{4}[A-Z]{1,3}$/i.test(s.trim());
  const personal = s => [...String(s).match(ADDRESS) || [], ...(String(s).match(PRIVATE) || []).filter(secret)], clean = (s, w) => String(s).replace(ADDRESS, w).replace(PRIVATE, m => secret(m) ? w : m);

  const api = { CHECKED, S, BRAND, MODEL, FIELDS, warrantyOf, covered, amount, total, blank, shut, advise, personal, clean };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasDecide = api;
})(typeof self !== 'undefined' ? self : this);
