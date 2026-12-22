// Real repair records for coffee machines. Generated file: numbers and cases come from the script kept with our reference notes.
// Adapted from Open Repair Data by the Open Repair Alliance and its partner organisations (July 2025 edition), https://openrepair.org/open-data/
// Changes: coffee machines only, sorted by problem, and each case summarised in our own words in English and Chinese.
// Licence of THIS FILE: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/ (the rest of the project is MIT).
(function (root) {
  const DATA = {
 "source": {
  "name": "Open Repair Alliance",
  "url": "https://openrepair.org/open-data/",
  "data": "https://github.com/openrepair/data",
  "licence": "CC BY-SA 4.0",
  "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "edition": "2025-07",
  "checked": "2026-12-21"
 },
 "all": {
  "fixed": 8884,
  "later": 3475,
  "gave": 5480,
  "unknown": 277,
  "why": { "price": 435, "open": 403, "nopart": 349, "worn": 294, "info": 293, "tools": 142 }
 },
 "read": {
  "fixed": 167,
  "later": 124,
  "gave": 80,
  "unknown": 7,
  "from": 2014,
  "to": 2025
 },
 "groups": {
  "water": { "fixed": 59, "later": 41, "gave": 30, "unknown": 2, "did": { "clean": 28, "none": 8, "pump": 7, "wire": 2, "seal": 1, "part": 1 }, "stuck": { "np": 11, "nf": 8 } },
  "leak": { "fixed": 26, "later": 22, "gave": 8, "unknown": 2, "did": { "seal": 9, "clean": 5, "part": 3, "hose": 3, "pump": 1 }, "stuck": { "np": 16, "nf": 3 } },
  "steam": { "fixed": 8, "later": 5, "gave": 2, "unknown": 0, "did": { "clean": 3, "part": 1, "hose": 1 }, "stuck": { "np": 4 } },
  "heat": { "fixed": 8, "later": 10, "gave": 7, "unknown": 0, "did": { "fuse": 4, "wire": 2, "part": 1 }, "stuck": { "np": 8 } },
  "power": { "fixed": 20, "later": 13, "gave": 15, "unknown": 1, "did": { "wire": 6, "fuse": 1, "part": 1, "none": 1 }, "stuck": { "np": 9, "nf": 4 } },
  "pressure": { "fixed": 3, "later": 2, "gave": 3, "unknown": 1, "did": { "part": 1, "none": 1 }, "stuck": { "np": 1, "nf": 1 } },
  "grinder": { "fixed": 3, "later": 2, "gave": 1, "unknown": 0, "did": { "clean": 2, "wire": 1 }, "stuck": {} },
  "other": { "fixed": 19, "later": 10, "gave": 7, "unknown": 0, "did": { "part": 8, "seal": 1 }, "stuck": { "np": 6 } },
  "unclear": { "fixed": 21, "later": 19, "gave": 7, "unknown": 1, "did": { "none": 4, "wire": 1, "part": 1, "clean": 1 }, "stuck": { "np": 3, "nf": 2 } }
 },
 "cases": [
  { "id": "anstiftung_10806", "g": "water", "r": "fixed", "why": "", "brand": "De'Longhi", "age": 4, "at": "DEU", "y": 2022, "en": "No water ran through the machine. They filled it with water and it worked.", "zh": "没有水流出来。加了水就好了。" },
  { "id": "rcwales_7811", "g": "water", "r": "fixed", "why": "", "brand": "Gaggia Classic", "age": null, "at": "GBR", "y": 2022, "en": "It was not taking up water. The pump only needed priming (filling with water). Nothing had to be repaired.", "zh": "抽不上水。只需要给水泵引水（让水泵重新充满水），没有零件要修。" },
  { "id": "restart_56499", "g": "water", "r": "fixed", "why": "", "brand": "", "age": null, "at": "ITA", "y": 2023, "en": "No water came out. The filter was blocked with old coffee.", "zh": "不出水。滤网被旧咖啡渣堵住了。" },
  { "id": "rcint_85547", "g": "water", "r": "fixed", "why": "", "brand": "Sage", "age": 2, "at": "AUT", "y": 2024, "en": "It had power but no water came. The boiler was full of limescale. They took it out, descaled it, put it back and descaled the whole machine.", "zh": "有电，但不出水。锅炉里全是水垢。拆下来除垢，装回去，再给整台机器除垢。" },
  { "id": "restart_18785", "g": "water", "r": "fixed", "why": "", "brand": "Gaggia", "age": null, "at": "BEL", "y": 2021, "en": "Still no water after descaling. The injector was blocked with limescale, so they took it out and cleaned it.", "zh": "除过垢还是不出水。喷嘴被水垢堵住，拆下来清洗后恢复。" },
  { "id": "rcint_94321", "g": "water", "r": "fixed", "why": "", "brand": "Gaggia", "age": 12, "at": "NLD", "y": 2023, "en": "Water did not come through. A valve in the pump was stuck. They took it apart and freed the small ball inside.", "zh": "水过不来。水泵里的阀门卡住了，拆开后把里面的小球弄松。" },
  { "id": "restart_102723", "g": "water", "r": "fixed", "why": "", "brand": "Sage Barista", "age": 3, "at": "GBR", "y": 2025, "en": "The thin pipes inside had closed up, and some pipe ends were blocked and fitted wrongly. They cleaned and refitted them.", "zh": "机器里的细管堵死了，有的接头也堵了，还装错了。清理并重新装好。" },
  { "id": "rcint_135983", "g": "water", "r": "fixed", "why": "", "brand": "De'Longhi", "age": null, "at": "FRA", "y": 2025, "en": "The pump no longer drew water in. A new pump was fitted.", "zh": "水泵抽不上水，换了新水泵。" },
  { "id": "rcint_115846", "g": "water", "r": "later", "why": "", "brand": "Sage", "age": 4, "at": "GBR", "y": 2024, "en": "No water came out, probably because of the pump. The owner was told where to buy the part and planned to come back.", "zh": "不出水，很可能是水泵的问题。志愿者告诉机主去哪里买零件，等买到再来。" },
  { "id": "rcint_115909", "g": "water", "r": "gave", "why": "", "brand": "Sage", "age": 4, "at": "GBR", "y": 2024, "en": "A new pump did not help. They took more of it apart and still found no fault.", "zh": "换了水泵还是不行。继续拆开检查，也没找到原因。" },
  { "id": "rcint_99320", "g": "water", "r": "gave", "why": "", "brand": "Sage", "age": 1, "at": "NLD", "y": 2024, "en": "The pump had already been replaced, but it still did not work. It was sucking in air.", "zh": "水泵已经换过，还是不能用，水泵吸进的是空气。" },
  { "id": "rcwales_10906", "g": "water", "r": "gave", "why": "info", "brand": "Sage", "age": null, "at": "GBR", "y": 2023, "en": "The pump made a whirring sound but no water came through.", "zh": "水泵有嗡嗡声，但没有水出来。" },
  { "id": "restart_58845", "g": "leak", "r": "fixed", "why": "", "brand": "Gaggia", "age": null, "at": "GBR", "y": 2023, "en": "A rubber sealing ring (O-ring) was leaking.", "zh": "一个橡胶密封圈（O 形圈）漏水。" },
  { "id": "rcint_31748", "g": "leak", "r": "fixed", "why": "", "brand": "Rancilio", "age": 13, "at": "NLD", "y": 2020, "en": "Coffee leaked past the filter. They removed the dirt and polished the surface.", "zh": "咖啡从滤网边上漏出来。清掉污垢并把接触面打磨光滑。" },
  { "id": "restart_84740", "g": "leak", "r": "fixed", "why": "", "brand": "De Longhi", "age": 5, "at": "GBR", "y": 2024, "en": "Water was leaking. They took off the base and replaced a connection.", "zh": "漏水。拆下底板，换了一个接头。" },
  { "id": "rcint_125541", "g": "leak", "r": "fixed", "why": "", "brand": "Sage", "age": 4, "at": "GBR", "y": 2024, "en": "A connector was leaking onto an electric valve. They replaced the connector.", "zh": "一个接头漏水，漏到了电磁阀上。换了接头。" },
  { "id": "restart_126752", "g": "leak", "r": "later", "why": "", "brand": "De'Longhi", "age": null, "at": "BEL", "y": 2025, "en": "The water tank was leaking. The owner needs to replace it.", "zh": "水箱漏水，需要机主换一个新水箱。" },
  { "id": "anstiftung_27048", "g": "leak", "r": "gave", "why": "nopart", "brand": "", "age": null, "at": "DEU", "y": 2025, "en": "The sealing ring for the filter handle had gone porous, and a new one could not be found.", "zh": "手柄处的密封圈老化了，买不到新的。" },
  { "id": "restart_86452", "g": "leak", "r": "gave", "why": "", "brand": "De'Longhi", "age": 5, "at": "BEL", "y": 2024, "en": "The boiler leaked and let electricity escape to earth. A new boiler cost almost as much as a new machine.", "zh": "锅炉漏水，造成漏电。换锅炉的钱几乎够买一台新机器。" },
  { "id": "restart_123133", "g": "leak", "r": "gave", "why": "info", "brand": "", "age": 5, "at": "GBR", "y": 2025, "en": "It leaked from the base. After a lot of testing they still could not find where from.", "zh": "底部漏水。检查了很久，还是没找到漏点。" },
  { "id": "restart_39249", "g": "steam", "r": "fixed", "why": "", "brand": "Gaggia", "age": 7, "at": "GBR", "y": 2023, "en": "The steam wand was blocked. They cleared it.", "zh": "蒸汽棒堵了，疏通后恢复。" },
  { "id": "anstiftung_17520", "g": "steam", "r": "fixed", "why": "", "brand": "Severin", "age": 3, "at": "DEU", "y": 2023, "en": "No steam came out. A hose had slipped off the steam outlet inside. They put it back on.", "zh": "没有蒸汽。机器里面的蒸汽管脱落了，重新装好。" },
  { "id": "restart_133163", "g": "steam", "r": "fixed", "why": "", "brand": "Sage", "age": 10, "at": "GBR", "y": 2025, "en": "Limescale sent all the steam and water out of the coffee outlet. After descaling, each came out of the right place.", "zh": "水垢让蒸汽和热水全从出咖啡的地方跑出来。除垢后都回到正确的出口。" },
  { "id": "rcint_100183", "g": "steam", "r": "later", "why": "", "brand": "Sage", "age": null, "at": "GBR", "y": 2023, "en": "Steam and hot water came out of the wrong outlet, probably because of a faulty valve that was hard to reach. It still made coffee.", "zh": "蒸汽和热水从错误的出口出来，可能是一个很难够到的阀门坏了。还能做咖啡。" },
  { "id": "rcint_91848", "g": "steam", "r": "gave", "why": "", "brand": "Sage", "age": null, "at": "GBR", "y": 2024, "en": "A control switch had failed, so the steam knob did nothing.", "zh": "控制开关坏了，蒸汽旋钮不起作用。" },
  { "id": "rcint_18656", "g": "heat", "r": "fixed", "why": "", "brand": "Rancilio", "age": 10, "at": "NLD", "y": 2019, "en": "The water did not get hot. A small plug inside had come loose. They pushed it back on.", "zh": "水不热。里面一个小插头松了，重新插紧。" },
  { "id": "rcint_83312", "g": "heat", "r": "fixed", "why": "", "brand": "Quick Mill", "age": null, "at": "NLD", "y": 2024, "en": "It no longer warmed up. They replaced a blown thermal fuse (a safety part that cuts the power when it overheats).", "zh": "不再加热。换了烧断的温度保险丝（过热时自动断电的安全零件）。" },
  { "id": "rcint_58600", "g": "heat", "r": "fixed", "why": "", "brand": "Lelit", "age": 5, "at": "NLD", "y": 2023, "en": "The heating element had shorted. They replaced it and its rubber seals.", "zh": "加热元件短路。换了加热元件和橡胶密封圈。" },
  { "id": "rcint_97967", "g": "heat", "r": "gave", "why": "", "brand": "Lelit", "age": null, "at": "FRA", "y": 2023, "en": "It switched on but did not heat. The boiler thermostat had failed.", "zh": "能开机但不加热，锅炉的温控器坏了。" },
  { "id": "restart_122120", "g": "heat", "r": "gave", "why": "nopart", "brand": "Black & Decker", "age": null, "at": "BEL", "y": 2025, "en": "It did not heat because the heating element was broken, and the part was no longer available.", "zh": "加热元件断了，所以不加热，而且买不到这个零件。" },
  { "id": "restart_25085", "g": "heat", "r": "later", "why": "", "brand": "Sage", "age": 2, "at": "GBR", "y": 2022, "en": "The heating element had burnt out. They found the part, but were not sure it was sold one at a time.", "zh": "加热元件烧坏了。找到了零件，但不确定能不能只买一个。" },
  { "id": "anstiftung_21346", "g": "power", "r": "fixed", "why": "", "brand": "Rancilio", "age": 16, "at": "DEU", "y": 2024, "en": "It did not switch on. They replaced the plug.", "zh": "开不了机。换了插头。" },
  { "id": "restart_103578", "g": "power", "r": "fixed", "why": "", "brand": "La Pavoni", "age": 4, "at": "BEL", "y": 2025, "en": "It had no power. They put the electrical connections back in place.", "zh": "没有电。把松脱的电线接头重新接好。" },
  { "id": "rcint_144628", "g": "power", "r": "fixed", "why": "", "brand": "Gaggia Baby", "age": 17, "at": "GBR", "y": 2025, "en": "The power switch was corroded. They cleaned it, and the machine passed a safety test.", "zh": "电源开关锈蚀。清洁后，机器通过了用电安全测试。" },
  { "id": "restart_17580", "g": "power", "r": "gave", "why": "", "brand": "De'Longhi", "age": 10, "at": "GBR", "y": 2020, "en": "It cut the power to the whole house when plugged in.", "zh": "一插电，全家就跳闸。" },
  { "id": "restart_69696", "g": "power", "r": "gave", "why": "info", "brand": "Gaggia", "age": 2, "at": "GBR", "y": 2024, "en": "It tripped the power because of a small water leak inside.", "zh": "里面有一点漏水，造成跳闸。" },
  { "id": "anstiftung_33107", "g": "power", "r": "gave", "why": "nopart", "brand": "Graef", "age": 3, "at": "DEU", "y": 2024, "en": "It was completely dead. The circuit board had failed.", "zh": "完全没反应，电路板坏了。" },
  { "id": "restart_96240", "g": "pressure", "r": "fixed", "why": "", "brand": "Swan", "age": null, "at": "GBR", "y": 2024, "en": "The owner thought the pressure was too low. The machine was fine, and they got advice on making espresso.", "zh": "机主觉得压力不够。机器其实没坏，志愿者教了怎么做浓缩咖啡。" },
  { "id": "anstiftung_17604", "g": "pressure", "r": "gave", "why": "nopart", "brand": "Gastroback", "age": 3, "at": "DEU", "y": 2023, "en": "It did not build enough pressure.", "zh": "压力上不去。" },
  { "id": "rcint_61975", "g": "pressure", "r": "gave", "why": "", "brand": "Sage", "age": 2, "at": "NLD", "y": 2023, "en": "There was no pressure when making coffee.", "zh": "做咖啡时没有压力。" },
  { "id": "rcint_132206", "g": "grinder", "r": "fixed", "why": "", "brand": "Sage", "age": null, "at": "GBR", "y": 2025, "en": "It would not grind. They freed the stuck grinder.", "zh": "磨豆机不转。把卡住的磨豆机弄松后恢复。" },
  { "id": "restart_50069", "g": "grinder", "r": "fixed", "why": "", "brand": "Breville", "age": 2, "at": "GBR", "y": 2024, "en": "The grinder did not work. A wire on its safety switch had broken, and they repaired it.", "zh": "磨豆机不工作。安全开关上的一根线断了，修好后恢复。" },
  { "id": "rcwales_14574", "g": "grinder", "r": "gave", "why": "open", "brand": "Sage", "age": null, "at": "GBR", "y": 2024, "en": "The grinder did not work.", "zh": "磨豆机不工作。" },
  { "id": "restart_31087", "g": "other", "r": "fixed", "why": "", "brand": "Sage", "age": 3, "at": "GBR", "y": 2023, "en": "The selector knob was so stiff that it could hardly be turned.", "zh": "旋钮太紧，几乎转不动。" },
  { "id": "rcint_136637", "g": "other", "r": "fixed", "why": "", "brand": "Sage", "age": 5, "at": "GBR", "y": 2025, "en": "A plastic gear had worn out. The owner bought a new one and a volunteer fitted it.", "zh": "一个塑料齿轮磨损了。机主买来新的，志愿者帮忙装上。" }
 ]
};
  if (typeof module !== 'undefined') module.exports = DATA; else root.AtlasCases = DATA;
})(typeof self !== 'undefined' ? self : this);
