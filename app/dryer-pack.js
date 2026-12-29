// The dryer section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.DryerAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.DRY && window.buildDryer && K && L && L.LOOKS.dryer && window.AtlasLinks.LINKS['dr.cold'])) return;
  // The makers' pages tell what to put right, not how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const dryer = {
    api: A, build: window.buildDryer, first: ['drslow', 'drheat', 'drstart', 'drshort', 'drnoise', 'drsmell', 'drcode'], ghost: ['drydrum'], hidden: ['drybars', 'venthood', 'gascock'], far: ['drydrum', 'ventduct'], rear: ['ventduct', 'venthood', 'drypower', 'gascock', 'dryhose'],
    marks: true, worth: true, alias: {}, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['烘干机 ', 'dryer '],
    ask: { who: 'You help people troubleshoot a clothes dryer, electric or gas with a vent, or a ventless condenser or heat pump dryer, from makers such as LG, Samsung, GE, Whirlpool, Maytag, Kenmore, Bosch and Miele.', thing: 'Dryer', stop: 'Say when to stop using it and contact the maker. Ask whether it is electric or gas when that changes the steps. Tell the user to pull the plug before working at the back. Never tell the user to open the cabinet, measure voltage, take a gas part apart, or vent a dryer indoors.', off: 'If the problem is not about a clothes dryer, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：转，但是不热', ph2: '例如：转，但是不热', anyt: '烘干机', sysn: '系统按零件的用途分组，不代表内部接线。有排气管的图上同时画了插座和燃气管，真的机器只用一种来加热。', guide: { addph: '例如：屏幕上显示 d80 或 HE', danger: '冒烟、焦味、火花，或闻到燃气味？点这里' }, nothingt: '烘干机目前收了这些问题：转但是不热，烘很久还是潮的，没干就停了，不启动，声音不对，有味道，屏幕上的代码，还有排气管怎么清。别的问题可以联网查找，或联系厂家。',
        elec: '到机器后面动手前，先拔插头。用燃气的不要自己拖动，也不要拆燃气零件。闻到燃气味，别碰开关，马上出去再打电话。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['冒烟、焦味或火花', null], ['闻到燃气味', null], ['碰到机器会发麻', null]],
        injuries: [['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed'], ['被烫伤', 'burn']],
        danger: '马上停用，先保证安全', dangert: '不要继续排查，也不要再开机。闻到燃气味：别碰任何开关，叫大家都出去，到外面给燃气公司或 911 打电话。正在冒烟或起火：关着门，人先离开，拨打 911。只是焦味或发麻：去配电箱关掉它的断路器，再联系厂家或持证电工。',
        gen: '通用步骤，型号不同会有差别', gen0: '通用步骤。选了品牌，按哪个键、代码是什么意思、管子能接多长会更准。', own: '按厂家给这款或这类机器写的资料整理', mixed: '按厂家给这款或这类机器写的资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的厂家资料，用自己的话整理。先拔插头、闻到燃气味或焦味怎么办、每一步后再烘一次来看，是我们统一加的提醒，有的厂家页面没写。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电、燃气或拆开机器时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的机器。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: it turns but does not heat', ph2: 'For example: it turns but does not heat', anyt: 'Any dryer', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside. The drawing of a dryer with a vent shows an outlet and a gas pipe, but a real one heats with only one of them.', guide: { addph: 'For example: the display shows d80 or HE', danger: 'Smoke, a burning smell, sparks, or the smell of gas?' }, nothingt: 'Dryers cover these problems so far: turning without heat, clothes that stay damp, stopping too early, not starting, strange noises, smells, the codes on the display, how to clean the vent, and water from a dryer without a vent. For anything else, search the web or contact the maker.',
        elec: 'Pull the plug before you work behind the dryer. Do not pull out a gas dryer yourself and do not take gas parts apart. If you smell gas, touch no switch, go outside and call from there.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['Smoke, a burning smell or sparks', null], ['The smell of gas', null], ['Touching it makes your hand tingle', null]],
        injuries: [['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed'], ['Burned', 'burn']],
        danger: 'Stop using it now and get safe first', dangert: 'Do not troubleshoot and do not switch it on again. If you smell gas: touch no switch, get everyone out and call the gas company or 911 from outside. If it is smoking or burning: keep its door shut, get away and call 911. If it only smells burnt or tingles: switch off its circuit breaker, then contact the maker or a licensed electrician.',
        gen: 'General steps. Details vary by model', gen0: 'General steps. Choose the maker for which button to hold, what a code means and how long the vent may be.', own: 'Based on the maker\'s pages for this dryer or this kind of dryer', mixed: 'Based on the maker\'s pages for this dryer or this kind of dryer; general steps are marked',
        srcn: 'We put these steps together in our own words from the makers\' material listed above. Pulling the plug first, what to do about a smell of gas or burning, and drying again after each step are reminders we give everywhere, also where a maker\'s page does not. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the wiring or the gas, or open the machine.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which dryer the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { dryer });
})();
