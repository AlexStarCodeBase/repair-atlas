// The dishwasher section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.DishAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.DISH && window.buildDish && K && L && L.LOOKS.dish && window.AtlasLinks.LINKS['dw.plate'])) return;
  // The manual tells what to clean, not how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const dish = {
    api: A, build: window.buildDish, first: ['dwwater', 'dwclean', 'dwdry', 'dwleak', 'dwstart', 'dwcode'], ghost: ['tub'], hidden: ['pumpcover', 'drainpump'], far: ['tub', 'disposer'], rear: [],
    marks: true, worth: true, alias: { Maytag: '美泰克', Whirlpool: '惠而浦', KitchenAid: '凯膳怡', Bosch: '博世', Samsung: '三星', GE: '通用电气' }, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['洗碗机 ', 'dishwasher '],
    ask: { who: 'You help people troubleshoot a built-in dishwasher, from Bosch, Whirlpool, KitchenAid, Maytag, GE, Samsung, LG, Frigidaire or Miele.', thing: 'Dishwasher', stop: 'Say when to stop using it and contact the maker. Tell the user to switch off its circuit breaker before reaching below the filter. Never tell the user to take off the bottom panel, open the wiring or pour drain cleaner into the dishwasher.', off: 'If the problem is not about a dishwasher, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：洗完底部有水', ph2: '例如：洗完底部有水', anyt: '洗碗机', sysn: '系统按零件的用途分组，不代表内部接线。', guide: { addph: '例如：屏幕上显示 E:61-03', danger: '冒烟、焦味、摸着发麻，或水流到插座旁边？点这里' }, nothingt: '洗碗机目前收了这些问题：洗完底部有水、洗不干净、洗完是湿的、漏水、不启动、错误代码。别的问题可以联网查找，或联系厂家。',
        elec: '伸手到滤网下面，或查漏水以前，要先断电：关掉它的断路器。刚停下时里面很烫，先等它凉。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['冒烟、焦味或火花', null], ['碰到机器会发麻', null], ['水流到插座或电线旁边', 'wet']],
        injuries: [['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed'], ['被烫伤', 'burn']],
        danger: '马上停用，先断电', dangert: '不要继续排查，也不要再开机。去电箱关掉它的断路器。脚下有水就不要碰机器和插头。正在冒烟或起火：人先离开，拨打 911。之后联系厂家或持证电工。',
        gen: '通用步骤，型号不同会有差别', gen0: '先在上面选品牌和型号，步骤才对得上。没选时，拆洗的步骤只适用于型号里有 53 的 Bosch 300 系列。', own: '按这个型号的厂家资料整理', mixed: '按这个型号的厂家资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的资料，用自己的话整理，主要是厂家给这个品牌的洗碗机写的页面。每次都再跑一次最短的程序，是我们加的。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电或拆开机器时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的机器。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: water is left at the bottom', ph2: 'For example: water is left at the bottom', anyt: 'Any dishwasher', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside.', guide: { addph: 'For example: the display shows E:61-03', danger: 'Smoke, a burning smell, a tingle, or water near an outlet?' }, nothingt: 'Dishwashers cover these problems so far: water left at the bottom, dirty dishes, wet dishes, leaks, not starting and error codes. For anything else, search the web or contact the maker.',
        elec: 'Before you reach below the filter or look for a leak, switch off the circuit breaker of the dishwasher. It is hot inside right after a cycle, so let it cool first.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['Smoke, a burning smell or sparks', null], ['Touching it makes your hand tingle', null], ['Water near an outlet or a cord', 'wet']],
        injuries: [['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed'], ['Burned', 'burn']],
        danger: 'Stop using it now and cut its power', dangert: 'Do not troubleshoot and do not switch it on again. Turn off its circuit breaker. If you are standing in water, do not touch the machine or its plug. If it is smoking or burning: get away and call 911. Then contact the maker or a licensed electrician.',
        gen: 'General steps. Details vary by model', gen0: 'Choose the brand and model above so that the steps fit. Without a model, the steps for taking things apart fit only a Bosch 300 Series with 53 in its number.', own: 'Based on the maker\'s pages for this model', mixed: 'Based on the maker\'s pages for this model; general steps are marked',
        srcn: 'We put these steps together in our own words from the sources listed above, mainly the pages each maker wrote for its dishwashers. Running the shortest cycle after each step is our own addition. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the wiring or open the machine.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which dishwasher the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { dish });
})();
