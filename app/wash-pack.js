// The washing machine section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.WashAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.WASH && window.buildWash && K && L && L.LOOKS.wash && window.AtlasLinks.LINKS['lw.kind'])) return;
  // The makers' pages tell what to put right, not how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const wash = {
    api: A, build: window.buildWash, first: ['wadrain', 'wasmell', 'washake', 'waleak', 'wafill', 'wadoor', 'wastart'], ghost: ['wbody'], hidden: ['foamblock', 'laundry', 'draintube', 'inlethose'], far: ['wbody', 'wdrum'], rear: ['shipbolts', 'draintube', 'inlethose'],
    marks: true, worth: true, alias: {}, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['洗衣机 ', 'washing machine '],
    ask: { who: 'You help people troubleshoot a washing machine, front load or top load, from makers such as LG, Samsung, GE, Whirlpool and Maytag.', thing: 'Washing machine', stop: 'Say when to stop using it and contact the maker. Tell the user to wait until the drum stands still before opening the door, and to pull the plug before working at the back. Never tell the user to open the cabinet, or to tilt or move the washer alone.', off: 'If the problem is not about a washing machine, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：洗完筒里还有水', ph2: '例如：洗完筒里还有水', anyt: '洗衣机', sysn: '系统按零件的用途分组，不代表内部接线。', guide: { addph: '例如：屏幕上显示 OE 或 5C', danger: '冒烟、焦味、摸着发麻，或水流到插座旁边？点这里' }, nothingt: '洗衣机目前收了这些问题：排不出水或甩不干，漏水，不进水，有霉味或臭味，脱水时晃动大，门打不开或锁不上，不启动，还有屏幕上的代码。别的问题可以联网查找，或联系厂家。',
        elec: '动手前先按暂停，等滚筒停稳再开门。拧滤网、拆螺栓前先拔插头，插头旁边有水就先关断路器。要挪机器就两个人一起挪，叠放的不要自己挪。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['冒烟、焦味或火花', null], ['碰到机器会发麻', null], ['水流到插座或电线旁边', 'wet']],
        injuries: [['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed'], ['被烫伤', 'burn']],
        danger: '马上停用，先断电', dangert: '不要继续排查，也不要再开机。去电箱关掉它的断路器。脚下有水就不要碰机器和插头。正在冒烟或起火：人先离开，拨打 911。之后联系厂家或持证电工。',
        gen: '通用步骤，型号不同会有差别', gen0: '通用步骤。选了品牌，管子插多深、清洁程序叫什么会更准。', own: '按厂家给这类机器写的资料整理', mixed: '按厂家给这类机器写的资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的厂家资料，用自己的话整理。先拔插头、挪机器要两个人、装好滤网后看漏不漏，是我们统一加的提醒，有的厂家页面没写。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电或拆开机器时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的机器。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: water is left in the drum', ph2: 'For example: water is left in the drum', anyt: 'Any washing machine', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside.', guide: { addph: 'For example: the display shows OE or 5C', danger: 'Smoke, a burning smell, a tingle, or water near an outlet?' }, nothingt: 'Washing machines cover these problems so far: water that stays in or laundry that stays wet, leaks, water that does not come in, a musty or bad smell, shaking in the spin, a door that stays shut or does not lock, a washer that does not start, and the codes on the display. For anything else, search the web or contact the maker.',
        elec: 'Press pause first and open the door only once the drum stands still. Pull the plug before you open the filter or take out any bolts, and with water near the plug switch off the breaker first. Moving the washer takes two people. Do not move a stacked one yourself.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['Smoke, a burning smell or sparks', null], ['Touching it makes your hand tingle', null], ['Water near an outlet or a cord', 'wet']],
        injuries: [['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed'], ['Burned', 'burn']],
        danger: 'Stop using it now and cut its power', dangert: 'Do not troubleshoot and do not switch it on again. Turn off its circuit breaker. If you are standing in water, do not touch the washer or its plug. If it is smoking or burning: get away and call 911. Then contact the maker or a licensed electrician.',
        gen: 'General steps. Details vary by model', gen0: 'General steps. Choose the maker for how deep the hose goes and what the cleaning cycle is called.', own: 'Based on the maker\'s pages for this kind of washer', mixed: 'Based on the maker\'s pages for this kind of washer; general steps are marked',
        srcn: 'We put these steps together in our own words from the makers\' material listed above. Pulling the plug first, moving the washer with two people and looking for drips after the filter are reminders we give everywhere, also where a maker\'s page does not. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the wiring or open the machine.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which washer the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { wash });
})();
