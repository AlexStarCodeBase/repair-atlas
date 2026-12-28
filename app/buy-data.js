// "What do I buy?", words only: one entry for every kind of supply the pages name, written once and used wherever it comes up. buy.js shows it.
// These are the names the trade and the shops use. No shop, no brand to prefer and no link that pays anybody. A figure, a part number or a word about safety needs a source; without one it is left out.
// A section may keep entries of its own in its own file:  (root.AtlasBuys = root.AtlasBuys || []).push({ S: { key: [title, address] }, items: { id: { ... } } })
//   name  [中文, English]  short, as on a shelf                       say   [中文, English]  what gets copied: it must make sense by itself, 30 English words at most
//   find  the English words for a shop search                         not   [中文, English]  what is easily bought by mistake (may be left out)
//   mind  [中文, English]  what to know before using it (may be left out)   src   keys of S (may be left out)
//   fit   true: the model on the page is added to the description and to the search       on   { section: pattern }  shown at every step of that section whose English words match
(function (root) {
  const S = {
    b_he: ['American Cleaning Institute: HE detergents', 'https://www.cleaninginstitute.org/sites/default/files/documents/HE.pdf'], b_whe: ['Whirlpool: HE detergent', 'https://www.whirlpool.com/blog/washers-and-dryers/what-is-he-detergent.html'],
    b_wool: ['Woolmark: the best detergent for wool', 'https://www.woolmark.com/care/best-detergent-when-washing-wool/'], b_wdry: ['Woolmark: drying wool sweaters', 'https://www.woolmark.com/care/how-to-dry-wool-sweater/'], b_uk: ['University of Kentucky: stain removal', 'https://publications.mgcafe.uky.edu/files/fcs2840.pdf'],
    b_silk: ['Tide: silk', 'https://tide.com/en-us/how-to-wash-clothes/washing-different-fabrics-and-colors/how-to-wash-and-care-for-silk-clothes'], b_bra: ['Whirlpool: bras', 'https://www.whirlpool.com/blog/washers-and-dryers/how-to-wash-bras.html'], b_levi: ['Levi\'s: denim care', 'https://www.levi.com/US/en_US/blog/article/the-definitive-guide-to-denim'],
    b_rei: ['REI: down jackets', 'https://www.rei.com/learn/expert-advice/how-to-wash-down-jacket.html'], b_pata: ['Patagonia: down clothing', 'https://eu.patagonia.com/gb/en/stories/culture/worn-wear/from-the-trenches-caring-for-your-down-clothing/story-18839.html'], b_gore: ['GORE-TEX: outerwear care', 'https://www.gore-tex.com/support/care/outerwear'],
    b_baby: ['Whirlpool: baby clothes', 'https://www.whirlpool.com/blog/washers-and-dryers/how-to-wash-baby-clothes.html'], b_epa: ['EPA: fragrance-free products', 'https://www.epa.gov/sites/default/files/2016-10/documents/saferchoice-factsheet-fragrancefree_0.pdf'], b_spots: ['American Cleaning Institute: stain removers', 'https://www.cleaninginstitute.org/sites/default/files/assets/1/Page/soilandstainremovers.pdf'],
    b_stain: ['American Cleaning Institute: stain guide', 'https://www.cleaninginstitute.org/cleaning-tips/clothes/stain-removal-guide'], b_bleach: ['American Cleaning Institute: using bleach', 'https://cleaninginstitute.org/cleaning-tips/clothes/detergents/using-bleach-laundry'], b_rit: ['Rit: color remover', 'https://www.ritdye.com/instructions/how-to-use-rit-color-remover/sink-or-bucket/'],
    b_mesh: ['Maytag: mesh laundry bags', 'https://www.maytag.com/blog/washers-and-dryers/what-is-a-mesh-laundry-bag.html'], b_suit: ['Whirlpool: suits', 'https://www.whirlpool.com/blog/washers-and-dryers/how-to-wash-a-suit.html'], b_suede: ['Aritzia: leather and suede', 'https://www.aritzia.com/en/fabric-care-guide-leather-and-suede']
  };
  const items = {
    // --- detergents ---
    he: { name: ['低泡洗衣液（HE）', 'HE detergent'], say: ['标着 HE 的低泡洗衣液，滚筒和波轮洗衣机都能用，洗日常的棉和混纺衣服。', 'HE (high efficiency) liquid laundry detergent, low sudsing, for front load and top load washers, for everyday cotton and blends.'], find: 'HE liquid laundry detergent low sudsing',
      not: ['只写着“HE Compatible”的。里面很多还是泡沫多的普通洗涤剂。', 'One that only says “HE Compatible”. Many of those are ordinary, sudsy detergents.'], src: ['b_he', 'b_whe'] },
    gentle: { name: ['温和洗衣液', 'Gentle detergent'], say: ['洗娇嫩衣物的温和洗衣液，不含漂白剂，冷水手洗和轻柔程序都能用。', 'Gentle liquid laundry detergent for delicates, mild, no bleach, for hand washing in cold water and for the delicate cycle.'], find: 'gentle liquid laundry detergent for delicates', src: ['b_bra', 'b_silk'] },
    wool: { name: ['羊毛洗衣液', 'Wool detergent'], say: ['洗羊毛、羊绒的中性温和洗衣液，不含酶，不含漂白剂，最好有 Woolmark 标志，手洗机洗都能用。', 'Wool and cashmere detergent, pH neutral, mild, enzyme free, no bleach, preferably Woolmark approved, for hand and machine washing.'], find: 'wool cashmere detergent pH neutral enzyme free',
      not: ['强力去渍的，写着含酶（enzymes）的，还有带漂白剂的。', 'Heavy-duty ones, ones with enzymes, and ones with any kind of bleach.'], src: ['b_wool', 'b_uk'] },
    silk: { name: ['真丝洗衣液', 'Silk detergent'], say: ['洗真丝和娇嫩衣物的温和洗衣液，不含酶，不含氯漂白剂，手洗和轻柔程序都能用。', 'Gentle liquid detergent for silk and delicates, enzyme free, no chlorine bleach, for hand washing and the delicate cycle.'], find: 'silk detergent delicates enzyme free',
      not: ['含酶（enzymes）的去渍型洗衣液。酶会分解丝和毛。', 'Stain-fighting ones with enzymes. Enzymes break down silk and wool.'], src: ['b_silk', 'b_uk'] },
    dark: { name: ['深色洗衣液', 'Dark detergent'], say: ['给深色衣服和黑色牛仔裤用的温和洗衣液，帮助少褪色，适合冷水。', 'Mild laundry detergent for dark colors and black jeans, helps prevent fading, for cold water.'], find: 'mild laundry detergent for dark clothes and jeans prevent fading', src: ['b_levi'] },
    free: { name: ['无香洗衣液', 'Fragrance-free'], say: ['无香精、无染料的温和洗衣液，适合敏感皮肤和宝宝衣服。', 'Gentle liquid laundry detergent, fragrance free and dye free, for sensitive skin and baby clothes.'], find: 'fragrance free dye free liquid laundry detergent sensitive skin',
      not: ['只写着“Unscented”的。它可能加了东西把气味盖住。', 'One that only says “Unscented”. It may hold something that masks the smell.'], src: ['b_baby', 'b_epa'] },
    down: { name: ['羽绒清洗液', 'Down wash'], say: ['羽绒服专用清洗液（down wash），给羽绒服、羽绒背心机洗用，容易漂干净。', 'Down wash, a liquid cleaner made for down jackets and vests, rinses out clean, for machine washing.'], find: 'down wash cleaner for down jackets',
      not: ['普通洗衣液。它会带走羽绒的天然油分，也不容易漂干净。', 'Regular detergent. It can strip the natural oils from down and is harder to rinse out.'], src: ['b_pata', 'b_rei'] },
    shell: { name: ['冲锋衣洗衣液', 'Rain shell wash'], say: ['洗 GORE-TEX 这类防水透气外套的液体洗衣液，不含柔顺剂，不含漂白剂。', 'Liquid wash for waterproof breathable jackets such as GORE-TEX, no fabric softener, no bleach.'], find: 'liquid wash for waterproof breathable jackets',
      not: ['洗衣粉、柔顺剂、去渍剂和漂白剂。', 'Powder, fabric softener, stain remover or bleach.'], src: ['b_gore'] },
    // --- stains ---
    enzyme: { name: ['含酶洗衣液', 'Enzyme detergent'], say: ['含酶（protease 蛋白酶）的洗衣液或预处理剂，去棉和混纺衣服上的血渍、草渍。', 'Laundry detergent or stain pretreater with enzymes (protease), for blood and grass stains on cotton and blends.'], find: 'enzyme laundry detergent protease blood grass stains',
      mind: ['不要用在羊毛和真丝上，酶会分解它们。', 'Keep it off wool and silk. Enzymes break them down.'], src: ['b_spots', 'b_uk'] },
    stain: { name: ['衣物去渍剂', 'Stain remover'], say: ['洗衣服前用的去渍剂，喷雾或凝胶，去咖啡、红酒、巧克力、汗渍和化妆品。', 'Prewash laundry stain remover, spray or gel, for coffee, wine, chocolate, sweat and makeup stains on washable fabric.'], find: 'prewash laundry stain remover spray',
      mind: ['先在看不见的地方试一下。', 'Try it on a hidden spot first.'], src: ['b_stain', 'b_spots'] },
    alcohol: { name: ['外用酒精', 'Rubbing alcohol'], say: ['外用异丙醇酒精，浓度 70%，不加颜色和香味，用来点圆珠笔印和口红印。', 'Isopropyl rubbing alcohol, 70 percent, no added color or fragrance, for dabbing ink and lipstick stains.'], find: 'isopropyl rubbing alcohol 70 percent',
      mind: ['会让有些染料褪色，先在看不见的地方试。不要用在醋酸布上。', 'It fades some dyes, so try a hidden spot first. Keep it off acetate.'], src: ['b_uk', 'b_stain'] },
    remover: { name: ['去色剂', 'Color remover'], say: ['衣物去色剂（color remover），成分是 sodium hydrosulfite，去掉白衣服上串染的颜色。', 'Laundry color remover with sodium hydrosulfite, for white fabric stained by dye from other clothes.'], find: 'laundry color remover white clothes dye transfer',
      mind: ['只给白色的用。彩色衣服原来的颜色也会被去掉。', 'For white fabric only. It takes the color out of colored clothes too.'], src: ['b_uk', 'b_rit'] },
    oxy: { name: ['含氧漂白剂', 'Oxygen bleach'], say: ['洗衣用的含氧漂白剂，不含氯，彩色衣服能用，用来浸泡串色和顽固污渍。', 'Oxygen bleach for laundry, chlorine free, color safe, for soaking out dye transfer and stubborn stains.'], find: 'oxygen bleach laundry color safe chlorine free',
      not: ['普通漂白水（chlorine bleach，sodium hypochlorite）。', 'Chlorine bleach (sodium hypochlorite).'], mind: ['不要用在羊毛上。', 'Keep it off wool.'], src: ['b_stain', 'b_bleach', 'b_wool'] },
    // --- things to wash and dry with ---
    bag: { name: ['洗衣网袋', 'Mesh laundry bag'], say: ['带拉链的网眼洗衣袋，大小几个一套，机洗内衣、毛衣和娇嫩衣物用。', 'Mesh laundry bags with zipper, set of several sizes, for washing bras, sweaters and delicates in the machine.'], find: 'mesh laundry bags zipper delicates set',
      not: ['布做的洗衣袋。水不容易流过去。', 'A bag made of solid fabric. Water does not flow through it as well.'], src: ['b_mesh'] },
    balls: { name: ['网球', 'Tennis balls'], say: ['干净的新网球，两三个，烘羽绒服时放进烘干机，把结团打散。', 'New, clean tennis balls, pack of 2 or 3, to tumble with a down jacket in the dryer and break up clumps.'], find: 'tennis balls 3 pack', src: ['b_rei', 'b_pata'] },
    rack: { name: ['平铺晾衣网', 'Flat drying rack'], say: ['平铺晾毛衣用的网面晾衣架，可以折叠，透气，衣服不会拉长。', 'Flat mesh drying rack for sweaters, foldable, lets air through, keeps knitwear from stretching.'], find: 'flat mesh sweater drying rack foldable', src: ['b_wdry'] },
    hanger: { name: ['宽肩衣架', 'Wide hanger'], say: ['挂西装用的宽肩衣架，肩部厚，能撑住形状。', 'Suit hanger with wide shoulders, holds the shape of a jacket while it dries.'], find: 'wide shoulder suit hanger', src: ['b_suit'] },
    suede: { name: ['麂皮刷', 'Suede brush'], say: ['清洁麂皮衣服的专用刷子，干刷，用来刷掉灰和脏。', 'Suede brush for clothes and jackets, for brushing off dirt and dust dry.'], find: 'suede brush for jackets', src: ['b_suede'] }
  };

  // Which of them a kind of clothes needs, for "How do I wash this?" (ids of care-data.js). What is not listed takes the ordinary detergent.
  const SOAP = { denim: 'dark', bras: 'gentle', linen: 'gentle', rayon: 'gentle', acetate: 'gentle', swim: 'gentle', quilt: 'gentle', suit: 'gentle', toys: 'gentle', curtain: 'gentle', poly: 'gentle', cap: 'gentle', silk: 'silk', wool: 'wool', down: 'down', shell: 'shell', baby: 'free', micro: 'free', fleece: 'free' };
  const STAIN = { blood: ['enzyme'], grass: ['enzyme'], coffee: ['stain'], wine: ['stain'], choc: ['stain'], sweat: ['stain'], makeup: ['stain', 'alcohol'], ink: ['alcohol'], dye: ['remover', 'oxy'] };
  const DRY = { down: 'balls', suit: 'hanger' };

  const pack = { S, items }, api = { pack, SOAP, STAIN, DRY };
  if (typeof module !== 'undefined') module.exports = api; else { root.AtlasBuyData = api; (root.AtlasBuys = root.AtlasBuys || []).push(pack); }
})(typeof self !== 'undefined' ? self : this);
