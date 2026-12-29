// Turns the plain sentences of a repair step into something that can be drawn: a headline, short rows,
// a picture of the action and the part to light up in the 3D view. The words themselves are never changed or dropped.
(function (root) {
  // What each part is called inside the steps. Read from the Chinese text, so both languages light up the same part.
  const PART = {
    coffee: { tank: /水箱(?!灯)|滤芯/, pump: /水泵|泵/, boiler: /锅炉|加热器|温控|过热保护/, valve: /电磁阀|三通阀/, group: /冲煮头|放水/, gasket: /密封圈|分水网|旧圈/, porta: /手柄|粉碗(?!大小)|盲碗|粉饼|研磨|压粉|咖啡粉|铺平|粉量|粉要|把粉|取下粉/, wand: /蒸汽棒|喷嘴|(?<!“|\+ )蒸汽(?!旋钮|阀|开关|指示灯|拨杆|灯|温度|模式)/, knob: /蒸汽旋钮|蒸汽阀|蒸汽开关|蒸汽拨杆|旋钮/, panel: /按键|“单杯|“双杯|电源键|面板|指示灯|灯|屏幕|菜单|按住/, board: /控制板|感应器/, power: /插头|插座|(?<!拔掉)电源|断路器|插线板|总开关/, tray: /接水盘/, shell: /机身|台面/, gauge: /压力表|\bbar\b/, grinder: /刀盘|豆仓|磨豆|出粉/, brewer: /冲泡组件|侧门|活塞|导轨/, pucks: /渣盒|咖啡渣/, spout: /咖啡出口/, milk: /奶泡器|奶壶|奶管|LatteGo|牛奶/, chute: /咖啡粉口|粉道/, pod: /胶囊座|(?<!废)胶囊(?!盒)|漏斗/, needle: /刺针/, lever: /把手|机头/, used: /废胶囊盒/, carafe: /咖啡壶|空壶|滤杯(?!的盖子|，要看)|保温盘|CARAFE/, frother: /打奶杯|打奶底座|搅拌头/ },
    car: { tire: /轮胎|胎压|胎面|胎侧|花纹|备胎|车轮|螺母|千斤顶|补胎|换位/, brake: /刹车(?!灯)|制动液|踏板|制动系统/, battery: /电瓶|正极（|负极（|搭电|红线|黑线/, engine: /发动机(?!舱|空气)|皮带/, oil: /机油|油尺|油位/, coolant: /冷却液|副水箱|水箱盖|散热/, airfilter: /空气滤芯/, cabin: /空调滤芯|手套箱/, fuse: /保险丝/, wiper: /雨刮|胶条|摇臂/, washer: /玻璃水|喷嘴/, headlight: /大灯|近光|远光/, taillight: /尾灯|刹车灯|转向灯|倒车灯/, dash: /仪表|挡位|故障灯|内循环|A\/C|除雾|空调|风量|故障码|气囊|屏幕|启动按键/, key: /钥匙|纽扣电池|遥控器/, exhaust: /排气/, fuel: /油箱盖|油表|汽油/, hood: /引擎盖/, charge: /充电口|充电枪|插头/, hv: /高压电池|续航/, motor: /驱动电机/ },
    printer: { spool: /料盘|耗材|这卷|一卷|烘/, tube: /管子|送料管/, head: /喷头|前盖|切刀|摆臂|外墙/, extruder: /挤出机|挤料|挤出/, hotend: /热端|加热|冷拔/, nozzle: /喷嘴|通针|裙边/, fan: /风扇|风口/, plate: /打印板|洗板|洗洁精|丙酮|第一层/, bed: /热床|调平/, belts: /皮带|导轨|错层/, zaxis: /丝杆|升降/, screen: /屏幕|软件|代码|Wi-Fi|路由器|存储卡|U 盘|网络/, power: /插头|插座|电源|关机|拔电|断电|开关/, frame: /机身|桌子|空调|序列号|房间/, door: /前门|关上门|门和/, lid: /顶盖/ },
    ebike: { hinge: /折叠扣|折开|合紧/, battery: /电池|触点/, lock: /钥匙|电池开关|拨到/, port: /充电口/, charger: /充电器|插座|插线板|灯变绿|充满/, sensor: /踏板没力|曲柄|E003/, motor: /电机|E007|HOT/, throttle: /油门|E008/, levers: /刹把|刹车把/, brakes: /刹车|碟片|卡钳/, cables: /快插头|插头/, controller: /控制器|E009/, display: /屏幕|代码|设置/, buttons: /按键|助力/, rear: /后轮|打气|轮胎/, front: /前轮/, chain: /链条|变速/, pedals: /踏板/, seat: /坐垫/, frame: /车架|车店|泡|擦/ },
    vacuum: { guard: /盖板|卡扣/, buttons: /SPOT|CLEAN(?=[ ，])|Reset 键|重置/, dustbin: /尘盒/, filter: /滤网/, brushes: /主刷|毛发/, bearings: /轴套/, body: /客服|底盖/, dock: /充电座(?!上拿开)|(?<!充电)座上/, bumper: /前挡板/, wheels: /侧轮|大轮子/, caster: /前轮|小轮/, side: /边刷/ },
    dish: { pumpcover: /排水泵盖|排水泵/, strainer: /滤网/, drainhose: /排水管/, disposer: /水槽|疏通剂/, keys: /开关键|按住/, plate: /铭牌|53/, tub: /底部|水珠|泡沫|浮子|放平/, frontdoor: /开门|关严|把门|门封|从门边/, racks: /碗篮|碗盘|盘子竖/, sprays: /喷臂|喷嘴/ },
    wash: { pumpfilter: /底部的小盖板|排水泵/, inlethose: /进水(?!多)|水龙头/, draintube: /的排水管|排水口/, gasket: /橡胶圈/, drawer: /洗衣液盒拉|泡沫/, wkeys: /脱水转速|哪个程序|Delay End|Start\/Pause 暂停|Child Lock|电源键|开始键|^拔掉插头，等/, wfeet: /机脚|四只脚|顶板/, shipbolts: /螺栓/, wdrum: /推一推滚筒|开始晃|有没有积水|把筒清空|空筒|平衡环|筒里看得到/, laundry: /衣服抖散|洗衣服|衣服/, wbody: /滚筒洗衣机|客服|机身|运输用的/ },
    dryer: { gascock: /燃气管上的阀门|没有燃气|燃气阀/, dryfeet: /底脚|四只脚/, drybars: /感应条/, drypower: /断路器|插头|插座|电压|电源线|用电还是/, lintscreen: /滤网/, venthood: /屋外/, ventduct: /排气管|管子|金属管|清一次/, drydoor: /推门|把门|关门|门没关|打开门|型号/, drypanel: /按住|屏幕|干度|程序|旋钮|按键|面板/, drydrum: /筒|衣服|几件|转/ },
    fridge: { fgfilter: /滤水芯|滤芯|旁通塞/, fgline: /进水管|进水阀|铜管|水压|反渗透/, fgspout: /出水口|接一杯水|量杯|接水|Lock|锁/, icemaker: /制冰机|冰盒|Ice On|Ice Off|出冰/, fgvents: /出风口/, fgseal: /门封|门能不能|关上门|门都关|门关|开门|门轴/, fgcoils: /四周|散热|压缩机/, fgpower: /插头|断路器|停过电|停电/, fgfeet: /底脚|往后仰|抖动/, fgfreezer: /冷冻|霜/, fgfresh: /冷藏|架子|蔬菜|食物|型号/, fgkeys: /展示模式|屏幕|按住|代码|按/ },
    range: { rggas: /燃气阀门/, rgspark: /点火针/, rgcap: /炉头盖|小孔|盖子|底座|灶面的炉头|炉头和小孔|几个一起响/, rgpower: /断路器|插头|电源线|电压|插座|接错/, rgdoor: /密封条|门锁|开门|硬拉|门会一直|型号/, rgrack: /烤架|烤盘|上下来回/, rgheat: /加热管|用电还是用燃气|取暖|锡纸|隔板/, rgelem: /盘管|玻璃面|一会儿红|电磁炉|灶面上|锅|圈中间/, rgknobs: /旋钮/, rgpanel: /./ }
  };
  // A car has two filters. A bare "滤芯" means the one this answer is about, never the other.
  const FILTERS = ['airfilter', 'cabin'];
  // own: the parts this answer is about, main one first.
  function part(zh, cat, list, own = []) {
    if (cat === 'car' && FILTERS.includes(own[0]) && list.includes(own[0]) && /滤芯/.test(zh)) return own[0];
    if (own[0] === 'grinder' && list.includes('grinder') && /磨/.test(zh)) return 'grinder';
    // Reading the gauge: the eye goes to the needle, not to the pump or boiler whose pressure it shows.
    if (cat === 'coffee' && list.includes('gauge') && /指针|这个表|\bbar\b/.test(zh) && !/水箱|粉碗/.test(zh)) return 'gauge';
    // Washer fluid is what wipes the glass, not what is being worked on.
    if (cat === 'car' && own[0] === 'wiper' && list.includes('wiper') && /玻璃水/.test(zh)) return 'wiper';
    let best = null, at = 1e9, len = 0;
    for (const id of list) { const m = PART[cat][id] && PART[cat][id].exec(zh); if (m && (m.index < at || m.index === at && m[0].length > len)) { best = id; at = m.index; len = m[0].length; } }
    // A step that names no part still says where the hand goes: the plug to cut the power, the keys to change a setting.
    if (!best && cat === 'coffee') best = [['power', /拔掉电源|拔电|断电|插上电|通电/], ['panel', /按一下|按住|长按|按键|设置|菜单|程序|亮起|闪烁|开机|关机/]].map(([id, re]) => list.includes(id) && re.test(zh) ? id : null).find(Boolean) || null;
    return best;
  }

  // Pictures of the action, as single strokes on a 24-unit grid.
  const ICON = {
    call: 'M6.5 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 5.500 5.500l1.500-2 4.500 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z',
    off: 'M12 3v8M7 6.200a8 8 0 1 0 10 0',
    stop: 'M8.300 3h7.400L21 8.300v7.400L15.700 21H8.300L3 15.700V8.300zM8 12h8',
    fill: 'M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3zM12 11v7M8.500 14.500h7',
    clean: 'M4 20h16M6 20l1.500-7h9L18 20M9 13V9.500h6V13M12 9.500V3',
    steam: 'M7 20c-3-4 3-5 0-9s2-5 1-8M12.500 20c-3-4 3-5 0-9s2-5 1-8M18 20c-3-4 3-5 0-9s2-5 1-8',
    wait: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.500 2',
    gauge: 'M4 18a9 9 0 1 1 16 0zM12 15l4-5.500M7 13h.01M12 8.500h.01',
    look: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300L21 21',
    listen: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
    tool: 'M20.500 7.200l-3.300 3.300-3.700-3.700L16.800 3.500a5.200 5.200 0 0 0-6.800 6.800L3.800 16.500a2.600 2.600 0 0 0 3.700 3.700L13.700 14a5.200 5.200 0 0 0 6.800-6.800z',
    adjust: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',
    light: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.5.400.5 1 .5 1.600h6c0-.6 0-1.200.5-1.600A6 6 0 0 0 12 3z',
    note: 'M6 3h9l4 4v14H6zM14.500 3v4.500H19M9 12h7M9 16h7',
    power: 'M13 2.500L5 13.500h6.500L10.500 21.500 19 10h-6.500z',
    dot: 'M9 6l6 6-6 6',
    done: 'M5 12.500l4.500 4.500L19 7.500',
    ok: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.200l3 3 5-6',
    ban: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.800 5.800l12.400 12.400',
    care: 'M12 3L2 21h20L12 3zM12 10v5M12 18v.01',
    back: 'M15 4l-8 8 8 8'
  };
  // Read from the Chinese text; the action named first in the headline wins.
  const ACT = [
    ['ban', /^(不要|不能|绝对不要)|先不要/], ['call', /送修|联系|叫(道路救援|拖车|救援)|请(有资质|经销商|维修|对方)|维修点|预约|送检|求助|经销商处理|去轮胎店|补胎店/], ['stop', /停车|停到|减速|停在|停下|停用|停止|停稳/],
    ['off', /拔掉电源|拔电|关机|熄火|关闭车辆|关闭电源|关掉|拔掉|关闭雨刮/], ['power', /插头|插座|断路器|搭电|红线|黑线|电瓶|充电|启动/], ['fill', /加满|加水|加入|补|倒入|倒进|加清水|充到|水箱换|放入/],
    ['clean', /清洁|清洗|清理|洗净|(?<!摩)擦|泡|刷|冲洗|冲净|除垢|倒空|倒掉|吸净/], ['wait', /等|停放|放凉|先打奶|过夜/], ['listen', /听|声音|异响|录下|敲击|摩擦声|尖锐声|尖叫|咔哒|嗡/],
    ['gauge', /称重|计时|压力表|量四个|量油|胎压计|\bbar\b|油位|液位|再量/], ['light', /灯/], ['steam', /蒸汽|预热|热水|放水|排气/], ['adjust', /调|旋钮|拨|按下?|菜单|研磨|减少|选|打开 A|风量|内循环|除雾/],
    ['tool', /拆|拧|取下|取出|装|换|撬|松开|千斤顶|锁|卡扣|拔出|压粉|铺平|掀|放下/], ['note', /记下|告诉|说明|手册|故障码|代码/], ['ok', /正常(?!.*不要)/], ['look', /看|查|确认|找|试/]
  ];
  function icon(zh) {
    let best = 'look', at = 1e9; const head = cut(zh)[0], s = head.tag && !/线$/.test(head.tag) ? head.text : head.all;
    // Safety comes before whatever else the step says.
    if (/(立即|马上)停用|停止使用|停止研磨|先停用|立即拔电|(立刻|马上)熄火|停车熄火|马上停车|安全的?地方停车|停下来/.test(zh)) return 'stop';
    if (/^[^。]*(关机|拔掉电源|拔电)/.test(zh)) return 'off';
    if (/不要再(通电|开|启动|用)|不要继续用|绝对不要|不要自己|^[^。]*(时|液)不要/.test(zh)) return 'ban';
    if (/(建议|请|尽快)送修|预约|更换或送修|都要送修|叫拖车|叫道路救援/.test(zh)) return 'call';
    if (/^(仍|还|换后|除垢后|补油后|都不|都试过)|仍然?(没|不|很|亮|闪|响|弱)/.test(zh) && /送修|联系|拖车|救援|送检|建议更换/.test(zh)) return 'call';
    for (const [k, re] of ACT) { const m = re.exec(s); if (m && m.index < at) { best = k; at = m.index; } }
    return best;
  }
  // Sentences ("fuse no. 3" is not the end of one), each marked as an ordinary one, something not to do, or something to watch out for.
  // "Light is flashing: slow down" becomes a tag (when) and a text (what to do).
  function cut(s) {
    return s.split(/(?<=。)|(?<=[.!?])(?!(?<=\bno\.)\s+\d)\s+(?=[A-Z“"0-9])/).map(x => x.trim()).filter(Boolean).map(x => {
      const kind = /^(绝对)?(不要|不能|别(?!的))|^(do not|don't|never|no hard)\b/i.test(x) ? 'ban' : /^小心|^(careful|watch out|be careful|take care)\b/i.test(x) ? 'care' : '';
      const m = /^([^：:。]{1,34})(?:：|: )(?=\S)/.exec(x);
      return { kind, tag: m ? m[1] : '', text: m ? x.slice(m[0].length) : x, all: x };
    });
  }
  // Who to turn to when the checks did not help, from an answer's own steps: the step for "it is still not right", or else the sentences that say what to tell the workshop. '' = the answer does not say.
  // zh picks the place, because both languages have the same steps with the same sentences.
  const STILL = /^(仍|还是|还不|还有|还找|还在|都不行|都正常还|补油后仍|换(电池|灯泡)?[后了]?仍|几天内又|除垢后仍|几个星期都没)/, HELP = /联系|客服|送修|送检|拖车|救援|经销商|维修店|维修人员|厂家|配件店/, TELL = /^(送修时)?(请他们|告诉|说明声音)|，告诉维修店/;
  function help(zh, steps) {
    const i = zh.findLastIndex(s => STILL.test(s) && HELP.test(s)); const j = i >= 0 ? i : zh.findLastIndex(s => cut(s).some(r => TELL.test(r.all))); if (j < 0) return '';
    // What it is like once it is right has its own line on the page.
    const a = cut(zh[j]), b = cut(steps[j]), tell = a.findIndex(r => TELL.test(r.all)), at = i >= 0 || /哪一种/.test(a[tell].all) ? 0 : tell;   // "which one you heard" needs the sounds before it
    return a.length === b.length ? b.filter((r, k) => k >= at && !/^(正常时|修好后|修好的样子)/.test(a[k].all)).map(r => r.all).join(/[一-龥]/.test(steps[j]) ? '' : ' ') : steps[j];
  }
  // Amounts worth spotting at a glance: times, pressures, torques, grades.
  const VALUE = /\d[\d,.]*(?:\s?(?:[–-]|到|to)\s?\d[\d,.]*)?\s?(?:分钟|秒|小时|天|英里|毫升|克|升|杯|bar\b|N·m|lb·ft|°C|°F|psi\b|qt\b|mm\b|ml\b|g\b|minutes?\b|seconds?\b|hours?\b|miles\b|rpm\b|转)|\b\d+W-\d+\b|\bDOT \d\b|\bCR\d{4}\b|\d\/32 (?:英寸|inch)/g;
  const api = { PART, ICON, part, icon, cut, help, VALUE };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasSteps = api;
})(typeof self !== 'undefined' ? self : this);
