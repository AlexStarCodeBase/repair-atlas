// The sections of the site, one entry each. A new kind of thing is added here first; every file that has to know which sections there are asks this one.
// id = its name inside the code, at = its address (#cars), name = what its button says, cross and near = the heading above answers found there while another
// section is open, word = a question that names this kind of thing, mark = a part that only this section has, by which match.js knows whose list it was given.
// own = the section is offered from another one only when the question names it, and offers the others only when they are named. Coffee machines and cars, whose
// everyday words hardly overlap, go without; every section added later has it, so that a new one never changes what the older ones answer.
(function (root) {
  const LIST = [
    { id: 'coffee', at: 'coffee', name: ['咖啡机', 'Coffee machines'], cross: ['这像是咖啡机的问题', 'This sounds like a coffee machine problem'], near: ['“咖啡机”里也有接近的', 'Close matches in Coffee machines'],
      word: /咖啡|意式|蒸汽(棒|管)|奶泡|手柄|冲煮|磨豆|水箱盖?漏|\bespresso\b|\bcoffee\b|\bportafilter\b|\bsteam wand\b|\bgroup ?head\b|\bbrew/i },
    { id: 'car', at: 'cars', mark: 'engine', name: ['汽车', 'Cars'], cross: ['这像是汽车的问题', 'This sounds like a car problem'], near: ['“汽车”里也有接近的', 'Close matches in Cars'],
      word: /车|发动机|引擎|油门|方向盘|轮胎|变速箱|汽油|排气管|\b(car|truck|suv|van|vehicle|engine|hood|bonnet|t[iy]res?|dashboard|brakes?|steering|gasoline)\b/i },
    // Only words that mean nothing else: a nozzle, a bed or an error code belong to other things too.
    { id: 'printer', at: 'printers', mark: 'nozzle', own: true, name: ['3D 打印机', '3D printers'], cross: ['这像是 3D 打印机的问题', 'This sounds like a 3D printer problem'], near: ['“3D 打印机”里也有接近的', 'Close matches in 3D printers'],
      word: /3d ?打印|打印(?!说明书|手册|记录|发票|小票|出来的?(说明|资料|清单))|热床|热端|挤出机|首层|切片|光固化|耗材(丝|盘|卷|断|受潮|打结|潮了)|\b(3d[- ]?print\w*|printers?|hot ?end|extruder|(?<!bulb )filament|(print|heated) ?bed|build plate|slicer|pla|petg|bambu\w*|elegoo|centauri|creality|ender[- ]?[35]|(uncured|liquid|printer) resin|resin (printer|print|vat)s?)\b/i },
    // A bike has brakes, tires and a throttle too, so while a bike is named, or this section is open, only the words in over mean a car.
    { id: 'ebike', at: 'ebikes', mark: 'pedals', own: true, name: ['电动自行车', 'E-bikes'], cross: ['这像是电动自行车的问题', 'This sounds like an e-bike problem'], near: ['“电动自行车”里也有接近的', 'Close matches in E-bikes'],
      over: { car: /(?<!被)汽车(?!撞)|轿车|卡车|皮卡|越野车|发动机|引擎|变速箱|方向盘|汽油|排气管|\b((?<!by an? )(cars?|trucks?|suv|van)(?! (hit|clipped|cut|door|turned|pulled|behind))|engine|hood|bonnet|dashboard|steering|gasoline)\b/i },
      word: /电动?(自行|单|助力|踏板助力)车|电自行车|(?<!放|装|带|载|拉|辆)自行车(?!架|托架|支架)|折叠车|\b(e-?bikes?|electric (bikes?|bicycles?)|(?<!(dirt|motor|exercise|stationary) |on an? )bikes?(?! ?(racks?|carriers?|hitch|mounts?|knocked|hit|scraped|scratched|ran))|bicycles?(?! ?(racks?|carriers?|hitch|mounts?))|pedal[- ]assist|lectric|aventon|velotric|rad ?(?:runner|wagon|rover)|radcity|radexpand|rad power)\b/i },
    // A bare "vacuum" is left out: cars have vacuum hoses, and people vacuum coffee grounds.
    { id: 'vacuum', at: 'vacuums', mark: 'dustbin', own: true, name: ['扫地机器人', 'Robot vacuums'], cross: ['这像是扫地机器人的问题', 'This sounds like a robot vacuum problem'], near: ['“扫地机器人”里也有接近的', 'Close matches in Robot vacuums'],
      word: /扫地(机|机器人)|扫拖|吸尘机器人|\b(roombas?|irobot|roborock|robo ?vac|robot(ic)? vac(uum)?s?)\b/i },
    // Parts of coffee machines go into a dishwasher, so one that something is put into, or safe for, is not meant. One that does not drain always is.
    { id: 'dish', at: 'dishwashers', mark: 'strainer', own: true, name: ['洗碗机', 'Dishwashers'], cross: ['这像是洗碗机的问题', 'This sounds like a dishwasher problem'], near: ['“洗碗机”里也有接近的', 'Close matches in Dishwashers'],
      word: /(?<!(?:放|进|扔|丢|用|塞|能|可以)[^，。,.]{0,2})洗碗机(?!洗|上层|安全)|洗碗机[^，。,.]{0,12}(?:排水|积水|有水|剩水|没排|排不)|(?<!\b(?:go|goes|going|went|put|puts|throw|toss|stick|wash|washed|clean|cleaned|run|ran|like)\b[^.?!]{0,40}(?:in|into|through|of) (?:the |a |my |our )?)\bdish ?washers?\b(?![- ]?safe)|\bdish ?washer\b(?=[^.?!]*\b(?:drain\w*|standing water|water (?:left|at|in|stays?|sits?)))/i },
    // "Washer" alone is also the windshield washer of a car and a ring under a bolt, so it counts only with laundry or the spin beside it.
    { id: 'wash', at: 'washers', mark: 'wdrum', own: true, name: ['洗衣机', 'Washing machines'], tab: ['洗衣机', 'Washers'], cross: ['这像是洗衣机的问题', 'This sounds like a washing machine problem'], near: ['“洗衣机”里也有接近的', 'Close matches in Washing machines'],
      word: /(?<!(?:放|进|扔|丢|用|塞|跟|像|和)[^，。,.]{0,2})洗衣机|(?<!\blike (?:a |the |my )?)(?<!\b(?:go|goes|going|put|puts|throw|toss|stick|wash|washed|run|ran|like)\b[^.?!]{0,40}(?:in|into|through) (?:the |a |my |our )?)\bwashing machines?\b|\b(?:front|top)[- ]?load(?:er|ing)?\b(?: washers?)?|\bwash ?tower\b|(?<!\b(?:windshield|windscreen|wiper|pressure|power|crush|seal|sealing|drain|plug|bolt|rubber|metal|copper) )\bwasher\b(?! ?(?:fluid|nozzle|jet|pump|bottle|tank|reservoir|spray|hose))(?=[^.?!]*\b(?:spin\w*|laundry|clothes|shak\w*|walk\w*|vibrat\w*|loads?)\b)/i },
    // Clothes are put into a dryer, and hair, hands and paint have dryers too, so those are not meant.
    { id: 'dryer', at: 'dryers', mark: 'drydrum', own: true, name: ['烘干机', 'Dryers'], cross: ['这像是烘干机的问题', 'This sounds like a dryer problem'], near: ['“烘干机”里也有接近的', 'Close matches in Dryers'],
      word: /(?<!(?:放|进|扔|丢|用|塞|跟|像|和|能|可以|洗)[^，。,.]{0,2})(?:烘干机|干衣机|烘衣机)|(?<!\b(?:hair|hand|blow|air|paint|grain|salad|desiccant|like a) )(?<!\b(?:go|goes|going|put|puts|throw|toss|stick|dry|dried|run|ran)\b[^.?!]{0,40}(?:in|into|through) (?:the |a |my |our )?)\b(?:clothes |tumble |gas |electric )?dryers?\b(?![- ]?(?:safe|sheets?|balls?))/i },
    // Beans, tapes and leftovers are put into a refrigerator, and cars and coffee machines have small ones, so those are not meant.
    { id: 'fridge', at: 'refrigerators', mark: 'fgfresh', own: true, name: ['冰箱', 'Refrigerators'], cross: ['这像是冰箱的问题', 'This sounds like a refrigerator problem'], near: ['“冰箱”里也有接近的', 'Close matches in Refrigerators'],
      word: /(?<!(?:放|进|扔|丢|用|塞|跟|像|和|能|可以|存|车载|从|在)[^，。,.]{0,3})(?:电?冰箱(?!贴|也|都)|雪柜)|制冰机|(?<!\b(?:car|truck|portable|milk|still|even the) )(?<!\b(?:milk|cream|water|beans) (?:from|in) (?:the|my) )(?<!\b(?:go|goes|going|put|puts|store|stored|storing|keep|kept|stick|from|out of|chill|chilled|cool|leave|left)\b[^.?!]{0,40}(?:in|into|from|of) (?:the |a |my |our )?)\b(?:refrigerators?|fridges?|ice ?makers?)\b(?![- ]?(?:magnets?|temperature milk)| [a-z ]{2,12} too\b)/i },
    // An electric car has a range, filament is dried in an oven and a microwave is another thing, so a bare "range" and an oven that something is put into are not meant.
    { id: 'range', at: 'ranges', mark: 'rgcap', own: true, name: ['炉灶和烤箱', 'Ranges and ovens'], tab: ['炉灶和烤箱', 'Ranges'], cross: ['这像是炉灶或烤箱的问题', 'This sounds like a range or oven problem'], near: ['“炉灶和烤箱”里也有接近的', 'Close matches in Ranges and ovens'],
      word: /(?<!(?:放|进|扔|用|塞|跟|像|和|能|可以|拿)[^，。,.]{0,2})(?:(?<!小)烤箱|燃气灶|煤气灶)|炉灶|灶台|灶头|灶具|炉头|电磁炉|电陶炉|\b(?:gas|kitchen|induction|slide[- ]in|freestanding) (?:range|stove)s?\b|\belectric (?:range|stove)s?\b(?=[^.?!]*\b(?:oven|burners?|cook\w*|stove|coil|bake|broil|knobs?)\b)|\b(?:stove ?tops?|cook ?tops?)\b|(?<!\b(?:camp|camping|wood|pellet) )\bstoves?\b(?! top espresso)|(?<!\b(?:toaster|microwave|pizza|like an?|(?:car|cabin|inside|it) is an?) )(?<!\b(?:go|goes|put|puts|dry|dried|drying|bake|baked|baking|stick|run|warm)\b[^.?!]{0,40}(?:in|into) (?:the |a |an |my |our )?)\bovens?\b(?![- ]?(?:safe|mitts?|cleaner|dried))(?! (?:to|for) (?:dry|drying|bake|heat|anneal))/i }
  ];
  const get = id => LIST.find(s => s.id === id);
  // Does the question name this section? open = the section it was typed in. over = the words that still mean an older section where a newer one shares the rest.
  const names = (id, q, open) => { const near = LIST.find(s => s.id !== id && s.over && s.over[id] && (s.id === open || s.word.test(q))); return (near ? near.over[id] : get(id).word).test(q); };
  const api = { LIST, get,
    // Whose list of parts this is. The first section is the one without a mark.
    of: parts => (LIST.find(s => s.mark && parts[s.mark]) || LIST[0]).id,
    // One wording of every section, such as { coffee: 'Coffee machines', car: 'Cars' }.
    // The button at the top. A long name has a short one there, so that every button fits a small laptop whatever font it has.
    tab: (id, li) => { const s = LIST.find(s => s.id === id); return (s.tab || s.name)[li]; },
    say: (what, li) => Object.fromEntries(LIST.map(s => [s.id, s[what][li]])),
    names,
    // May a question asked in section a be answered from section b?
    meet: (a, b, q) => !(get(a).own || get(b).own) || names(b, q, a) };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasSections = api;
})(typeof self !== 'undefined' ? self : this);
