// The range section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.RangeAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.RG && window.buildRange && K && L && L.LOOKS.range && window.AtlasLinks.LINKS['rg.cap'])) return;
  // The makers' pages tell what to put right, not how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const range = {
    api: A, build: window.buildRange, first: ['rgburn', 'rgoven', 'rgtemp', 'rgclick', 'rgsurf', 'rgcode', 'rglock'], ghost: ['rgdoor'], hidden: ['rgheat', 'rgpower', 'rggas'], far: ['rgpower', 'rggas'], rear: ['rgpower', 'rggas'],
    marks: true, worth: true, alias: {}, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['炉灶烤箱 ', 'range oven '],
    ask: { who: 'You help people troubleshoot a kitchen range or oven, gas or electric, from makers such as GE, Café, Whirlpool, Maytag, KitchenAid, Samsung, LG, Frigidaire, Electrolux, Bosch and Kenmore.', thing: 'Range', stop: 'Say when to stop using it and contact the maker. If the user smells gas, tell them only to touch no switch, get everyone out and call the gas company or 911 from outside. Ask whether it is gas or electric when that changes the steps. Never tell the user to work on a gas pipe or regulator, pull the range out, open a panel, measure voltage, or heat a room with the oven.', off: 'If the problem is not about a kitchen range or oven, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：燃气灶点不着火', ph2: '例如：烤箱不热', anyt: '炉灶和烤箱', sysn: '系统按零件的用途分组，不代表内部接线。图上左边画燃气炉头，右边画电炉头，真的机器只有一种。', guide: { addph: '例如：屏幕上显示 F9 或 LOC', danger: '闻到燃气味，冒烟、焦味或火花？点这里' }, nothingt: '炉灶和烤箱目前收了这些问题：燃气炉头点不着，烤箱不热，温度不准，一直咔哒响，电炉头不热，屏幕上的代码，门锁住了，还有旋钮召回。别的问题可以联网查找，或联系厂家。',
        elec: '动手前关掉旋钮，等它放凉。不要拆燃气零件，也不要自己拖动炉灶。闻到燃气味，别碰开关，马上出去，到外面给燃气公司或 911 打电话。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['闻到燃气味', null], ['冒烟、焦味，或插头、加热管冒火花', null], ['碰到机器会发麻', null]],
        injuries: [['被烫伤', 'burn'], ['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed']],
        danger: '马上停用，先保证安全', dangert: '不要继续排查，也不要再点火或开机。闻到燃气味，或一氧化碳警报响：别碰任何开关，叫大家都出去，到外面给燃气公司或 911 打电话。正在冒烟或起火：人先离开，拨打 911。只是焦味或发麻：去配电箱关掉它的断路器，再联系厂家或持证电工。',
        gen: '通用步骤，型号不同会有差别', gen0: '通用步骤。选了品牌，按哪个键、代码是什么意思会更准。', own: '按厂家给这类机器写的资料整理', mixed: '按厂家给这类机器写的资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的厂家资料，用自己的话整理。先放凉、闻到燃气味怎么办、每一步后再试一次来看，是我们统一加的提醒，有的厂家页面没写。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电、燃气或拆开机器时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的机器。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: a gas burner will not light', ph2: 'For example: the oven does not heat', anyt: 'Any range or oven', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside. The drawing shows gas burners on the left and electric ones on the right, but a real range has only one kind.', guide: { addph: 'For example: the display shows F9 or LOC', danger: 'The smell of gas, smoke, a burning smell or sparks?' }, nothingt: 'Ranges and ovens cover these problems so far: a gas burner that will not light, an oven that stays cold, a temperature that is off, clicking, an electric burner that stays cold, the codes on the display, a locked door, and the recalls over knobs. For anything else, search the web or contact the maker.',
        elec: 'Turn the knobs off and let it cool before you touch anything. Do not take gas parts apart and do not pull the range out yourself. If you smell gas, touch no switch, go outside and call the gas company or 911 from there.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['The smell of gas', null], ['Smoke, a burning smell, or sparks at the plug or heating element', null], ['Touching it makes your hand tingle', null]],
        injuries: [['Burned', 'burn'], ['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed']],
        danger: 'Stop using it now and get safe first', dangert: 'Do not troubleshoot, light it or switch it on again. If you smell gas or a carbon monoxide alarm sounds: touch no switch, get everyone out and call the gas company or 911 from outside. If it is smoking or burning: get away and call 911. If it only smells burnt or tingles: switch off its circuit breaker, then contact the maker or a licensed electrician.',
        gen: 'General steps. Details vary by model', gen0: 'General steps. Choose the maker for which button to hold and what a code means.', own: 'Based on the maker\'s pages for this kind of range', mixed: 'Based on the maker\'s pages for this kind of range; general steps are marked',
        srcn: 'We put these steps together in our own words from the makers\' material listed above. Letting it cool, what to do about a smell of gas, and trying again after each step are reminders we give everywhere, also where a maker\'s page does not. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the wiring or the gas, or open the machine.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which range the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { range });
})();
