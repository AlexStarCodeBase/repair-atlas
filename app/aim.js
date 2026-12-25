// Steps whose hand or eye goes to something that is not part of the machine: a grinder of one's own, the cup, the wall socket. The drawing must not
// point at a machine part for these. It keeps the mark on the place where the problem was seen, and the card names the thing instead.
(function (root) {
  const THING = {
    opener: ['车库里的开门机', 'the opener in the garage'], remote: ['原来的遥控器', 'the original remote'],
    mill: ['你的磨豆机', 'your grinder'], beans: ['咖啡豆', 'the coffee beans'], cup: ['杯子', 'the cup'], milk: ['牛奶', 'the milk'], socket: ['墙上的插座', 'the wall outlet'], breaker: ['配电箱里的断路器', 'the breaker in the home panel'], plug: ['插座、充电线或充电桩', 'the outlet, cable, or charger']
  };
  // By the step's own drawing. A machine with a built-in grinder has its own part for it, and then the drawing does point there.
  const BY = { finer: 'mill', coarser: 'mill', beans: 'beans', warmcup: 'cup', autocup: 'cup', automilk: 'milk', testlamp: 'socket', replug: 'socket', strip: 'socket', breaker: 'breaker', garagelearn: 'opener' };
  function off(id, key, n) {
    if (id === 'charging' && key === 'swap') return THING.plug;
    if (id === 'garage' && key === 'cell') return THING.remote;
    const t = BY[n.pic]; if (!t || n.kind === 'ask' && t !== 'socket' || n.part === 'grinder') return null; // a built-in grinder and its hopper are on the drawing
    return id === 'noflow' && key === 'coffee' ? null : THING[t]; // that step also changes the dose and the tamp, which is done at the portafilter
  }
  // Which part a step is about, by its own drawing: the drawing shows what the hand does, so the mark has to stand where that is done. The words alone
  // mislead: "reset the oil life in the menu" names the oil and is done at the dash. A part, or the first of several that this model has, or a function
  // of the Chinese text. '' = done with nothing on the machine (a call, a photo): the mark stays where the problem shows. Not listed = read from the words (steps.js).
  const list = (part, pics) => Object.fromEntries(pics.split(/\s+/).map(p => [p, part]));
  const HOOD = ['hood', 'body'], WHERE = {
    car: Object.assign(
      // At the driver's seat: pedals, shifter, parking brake, stalks, switches, screen, the lever that opens the hood
      list('dash', `startpress startdial startknob starthold gaspedal fuelgauge tripmeter coldgauge warnlamp millamp milonly milred obd brakeamber brakered absonly redoil tempgauge tirelamp smogready padlife twolamps readylamp
        brakeoff handbrake pbdown pbpull pbutton pbtoggle pbpedal softpedal gear gearmsg shiftrel parkfoot steerkey steerstop keyblow stalk allout lightswitch lever ac acoff defrost heatset nocold fresh mirrorswitch dimmer domeswitch
        oilreset oilscreen tpmsset screen wheels battlamp ignition fastdrive hazardbtn rearbtn seatwarm cruisebtn skidlamp skidbtn skidoff btpair usbphone keywarn speedphone rssetting rshazard glovelap gloveempty glovelatch glovesides glovestuck`),
      list('battery', 'twocars jumpred jumprun jumpoff batttest posts clamps gloves battbrush battwipe battswap'), list('tire', 'flat tgauge tirecheck inflate sealant chock loosen jack swap star spare penny treadbar sidewall dot rotate align nail wheelbent mudwheel flatspot hotwheel windspeed'),
      list('fuel', 'refuel gascap capseal capless fueldoor funnel nozzlestop nozzleslow nozzleturn fuelpump2'), list('body', 'glassin glassout glasswater glasspolish glasspits sheet sensorwipe photocar flatbed doorkey hanger roofload lookunder towport'),
      list('wiper', 'wiperclean wiperfit wiperban wiperup wiperswap armdown wiperdown wiperice'), list('washer', 'washerfill cold noneedle nospill'), list('coolant', 'reserve refill markok mix'), list('airfilter', 'airbox boxwipe boxshut'), list('cabin', 'glove glovefilter'),
      list(HOOD, 'steamhood standback latch shut lift press lookengine chewed'), list('taillight', 'behind'), list('oil', 'oiladd'), list('key', 'fobstart'), list(['exhaust', 'body'], 'catmark'), list('', 'call note tow record belt recall quotetwo napcoffee lockkey outside'),
      {
        // The black clamp goes to bare metal away from the battery. On the battery itself a spark can set off its gas.
        jumpblack: z => /保险丝盒/.test(z) ? 'fuse' : /正极端子旁/.test(z) ? 'battery' : ['engine', 'body'], fan: z => /压缩机/.test(z) ? 'engine' : ['coolant', 'dash'], grille: ['coolant', 'body'], hotcap: ['coolant', 'hv'], roadside: z => /离开车/.test(z) ? '' : /双闪|熄火|减速|停到|靠边|停车|开得动|空调/.test(z) ? 'dash' : '',
        vent: z => /滤芯/.test(z) ? 'cabin' : 'dash', puddle: z => /冷凝水|关掉空调/.test(z) ? 'body' : undefined, mats: 'body', shake: z => /什么时候/.test(z) ? undefined : 'tire', softbrake: z => /应该是硬/.test(z) ? 'dash' : 'brake', throttle: ['engine', 'dash']
      }),
    coffee: Object.assign(
      list('panel', 'temp autotriangle podon podpress askoff nolock'), list('tank', 'seat podtank tankwipe tankfilter autofilter'), list('porta', 'dose tamp holes lock basket'), list('grinder', 'hopper burr stone autohopper'), list('brewer', 'brewpull brewrinse autogrease brewin'), list(['needle', 'lever'], 'podenter'),
      {
        beans: '', off: z => /拔|通电/.test(z) ? 'power' : 'panel', hold: z => /拔掉插头/.test(z) ? 'power' : 'panel', screen: z => /加满水箱|水箱加满/.test(z) ? 'tank' : 'panel',
        // On lever machines the lever sits on the group head.
        lever: ['group', 'wand'], lamps: z => /拨杆(完全)?抬起|抬起.*拨杆/.test(z) ? 'group' : /加水|水箱/.test(z) ? undefined : 'panel', flush: z => /拨杆抬起/.test(z) ? 'group' : undefined,
        // "The dial" without "steam" is the main one on the front, and the second knob on lever machines is for hot water: both belong to the front panel.
        knob: z => /^旋钮|功能旋钮|按 OK|按咖啡键，让它|慢慢打开热水旋钮/.test(z) ? 'panel' : /蒸汽旋钮|打开旋钮/.test(z) ? ['knob', 'wand'] : undefined,
        knoboff: z => /蒸汽开关|回咖啡位置/.test(z) ? 'panel' : ['knob', 'panel'], wait: z => /蒸汽开关|马上(停止|再按)/.test(z) ? 'panel' : undefined
      })
  };
  // A mark on something that must be left alone for now says so, instead of "check now".
  const tell = (say, pics) => Object.fromEntries(pics.split(' ').map(p => [p, say])), CARE = { ...tell('shut', 'standback hotcap steamhood'), ...tell('look', 'hotwheel chewed plugfine wetplug beltnoise batttest noneedle podstuck nail drip puddle nohv rearbreak') };
  const LEAVE = /(不要|不能|别|勿)[^，。；]*(碰|摸|伸手|伸进|打开|开盖|开引擎盖|拆|拧开|捅|拔|拉线)|只看|先不要开|离[^，。；]*远/;
  // undefined = no opinion. has = the parts this model has.
  function part(cat, pic, zh, has) {
    let w = (WHERE[cat] || {})[pic]; if (typeof w === 'function') w = w(zh); if (w === undefined || w === '') return w;
    return [].concat(w).find(p => has.includes(p));
  }
  // One step of a plain list. words = part() of steps.js, jump = jump() of places.js: where the clamps go on a car whose battery is out of reach.
  function step(cat, e, i, pic, m, has, words, jump) {
    const zh = e.zh[2][i], w = part(cat, pic, zh, has), id = w !== undefined ? w : words(zh, cat, has, e.parts) || (e.id === 'jump' ? 'battery' : null), j = e.id === 'jump' && jump && jump(m, 'battery');
    // Testing the battery afterwards is about the battery itself. Where the jump points are not under the hood, the black clamp goes there too.
    return j && (id === 'battery' && pic !== 'batttest' || pic === 'jumpblack' && j[0] === 'body') ? j[0] : id || null;
  }
  // The exact place inside a part, for steps whose hand or eye goes to one small thing there: the pedal and not the dashboard, the lever and not
  // the whole group head. The drawings carry the same names (userData.spot). Only what is drawn where this model has it, or where every one has it.
  const SPOT = {
    brakepedal: ['刹车踏板', 'Brake pedal'], gaspedal: ['油门踏板', 'Gas pedal'], wheel: ['方向盘', 'Steering wheel'], gauges: ['仪表', 'Gauges'], screen: ['中控屏', 'Center screen'],
    fluid: ['制动液壶', 'Brake fluid reservoir'], dipstick: ['机油尺', 'Oil dipstick'], oilcap: ['机油盖', 'Oil filler cap'],
    lever: ['拨杆', 'Lever'], mains: ['电源开关', 'Power switch'], rear: ['背后的总开关', 'Main switch at the back'], plug: ['插头', 'Plug'], water: ['热水旋钮', 'Hot water knob'], hopper: ['豆仓', 'Bean hopper'], basket: ['粉碗', 'Basket'], tip: ['蒸汽喷嘴', 'Steam tip']
  };
  const set = s => new Set(s.split(' ')), LAMPS = set('fuelgauge tempgauge coldgauge tripmeter warnlamp brakered brakeamber absonly redoil millamp milred tirelamp skidlamp twolamps alllamps keywarn padlife'),
    READ = set('screen oilscreen tpmsset oilreset skidoff app roadside gearmsg beepdash stopstart battlamp rssetting wheels'), KEYS = set('switch podon heatup wait autooff');
  const DRAWN = set('first mid third lowL cornerL baseR sideR sideL rearL dial last topR both lidR stripR lid');
  // zh = the step's Chinese text, part = the part it marks, at(part) = where this machine has that part (coffee-places.js).
  function spot(cat, pic, zh, id, m, at) {
    const first = zh.split(/[，。：]/)[0];
    if (cat === 'coffee') {
      if (id === 'power' && pic !== 'breaker' && /拔|插头|插紧|插座/.test(zh)) return 'plug';
      if (pic === 'autoswitch') return m && m.mains ? 'rear' : null;
      if (['panel', 'power', 'shell'].includes(id) && (KEYS.has(pic) && /电源键|电源开关|总开关/.test(first) || /^按住电源键/.test(zh))) return DRAWN.has(at('power')) ? 'mains' : null;
      if (id === 'group') return m && m.e61 && /拨杆/.test(first) ? 'lever' : null;
      if (id === 'panel') return /热水旋钮/.test(first) && ['frontL', 'leverR'].includes(at('knob')) ? 'water' : null;
      if (id === 'grinder') return /豆仓/.test(first) || ['hopper', 'autohopper'].includes(pic) && /豆仓|倒出|锁紧/.test(zh) ? 'hopper' : null;
      if (id === 'porta') return ['basket', 'holes', 'rimwipe'].includes(pic) && /粉碗/.test(zh) ? 'basket' : null;
      return id === 'wand' && pic === 'nozzle' && /喷嘴/.test(zh) ? 'tip' : null;
    }
    if (cat !== 'car') return null;
    if (id === 'brake') return pic === 'fluid' ? 'fluid' : null;
    if (id === 'oil') return pic === 'oiladd' ? 'oilcap' : ['dip', 'level'].includes(pic) && !(m && ['run', 'off'].includes(m.gauge)) ? 'dipstick' : null;
    if (id !== 'dash') return null;
    if (pic === 'gaspedal') return 'gaspedal'; if (['softpedal', 'softbrake'].includes(pic)) return 'brakepedal';
    if (pic === 'steerkey' || /^(挂 P，|挂 P 停稳。)?(同时)?按住方向盘/.test(zh)) return 'wheel';
    const gauges = m && m.onscreen ? 'screen' : 'gauges', dials = /仪表(?!台|旁|亮度|或|的保险)/.test(zh), centre = /中控屏|中间的?屏幕/.test(zh);
    if (LAMPS.has(pic)) return /灯|表|亮|屏/.test(zh) ? gauges : null;
    return !READ.has(pic) || dials && centre || /仪表或/.test(zh) ? null : centre || gauges === 'screen' && /屏幕/.test(zh) ? 'screen' : dials ? gauges : null;
  }
  const care = (pic, zh) => LEAVE.test(zh) && CARE[pic] || null;
  // The fan and the air intake carry the number of the radiator. The line that says where the coolant tank stands would only confuse there.
  const AIRY = ['fan', 'grille'];
  const API = { off, THING, part, step, care, spot, SPOT, WHERE, CARE, AIRY };
  if (typeof module !== 'undefined') module.exports = API; else root.AtlasAim = API;
})(typeof window !== 'undefined' ? window : globalThis);
