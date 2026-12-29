// The refrigerator section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.FridgeAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.COLD && window.buildFridge && K && L && L.LOOKS.fridge && window.AtlasLinks.LINKS['rf.demo'])) return;
  // The makers' pages tell what to put right, not how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const fridge = {
    api: A, build: window.buildFridge, first: ['rfwarm', 'rfice', 'rfleak', 'rfwater', 'rfnoise', 'rffrost', 'rfcode'], ghost: ['fgseal', 'fgfresh'], hidden: ['fgcoils', 'fgline', 'fgpower'], far: ['fgfresh', 'fgseal'], rear: ['fgcoils', 'fgline', 'fgpower'],
    marks: true, worth: true, alias: {}, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['冰箱 ', 'refrigerator '],
    ask: { who: 'You help people troubleshoot a full size kitchen refrigerator, also its ice maker and water dispenser, from makers such as LG, Samsung, GE, Whirlpool, Frigidaire, Bosch and Kenmore.', thing: 'Refrigerator', stop: 'Say when to stop using it and contact the maker. After every change of the setting tell the user to wait 24 hours. Tell the user to pull the plug before working behind it. Never tell the user to open the sealed cooling system, add refrigerant, take off inner panels, measure voltage, or melt ice with a hair dryer or a sharp tool.', off: 'If the problem is not about a refrigerator, its ice maker or its water dispenser, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：冷藏室不冷', ph2: '例如：冷藏室不冷', anyt: '冰箱', sysn: '系统按零件的用途分组，不代表内部接线。制冰机、滤水芯和出水口的位置，每款不同。', guide: { addph: '例如：屏幕上显示 Er FF 或 OF OF', danger: '冒烟、焦味、火花，或摸着发麻？点这里' }, nothingt: '冰箱目前收了这些问题：不够冷，不出冰，不出水，漏水，有响声，结霜，太冷把菜冻了，还有屏幕上的代码。别的问题可以联网查找，或联系厂家。',
        elec: '到冰箱后面动手前，先拔插头。制冷的管路是封死的，不要自己拆。不要用吹风机或尖的东西化冰。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['冒烟、焦味或火花', null], ['碰到冰箱会发麻', null], ['水流到插座旁边', null]],
        injuries: [['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed'], ['被烫伤', 'burn']],
        danger: '马上停用，先保证安全', dangert: '不要继续排查。正在冒烟或起火：人先离开，关上厨房的门，拨打 911。只是焦味或发麻：去配电箱关掉它的断路器，不要去碰插头，再联系厂家或持证电工。',
        gen: '通用步骤，型号不同会有差别', gen0: '通用步骤。选了品牌，按哪个键、代码是什么意思、四周要空多少会更准。', own: '按厂家给这款或这类冰箱写的资料整理', mixed: '按厂家给这款或这类冰箱写的资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的厂家资料，用自己的话整理。先擦干、先拔插头、食物放多久要扔，是我们统一加的提醒，有的厂家页面没写。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电、制冷管路或拆开冰箱时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的冰箱。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: the fridge section is warm', ph2: 'For example: the fridge section is warm', anyt: 'Any refrigerator', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside. Where the ice maker, the water filter and the dispenser sit differs from model to model.', guide: { addph: 'For example: the display shows Er FF or OF OF', danger: 'Smoke, a burning smell, sparks, or a tingle when you touch it?' }, nothingt: 'Refrigerators cover these problems so far: not cold enough, no ice, no water, leaks, noises, frost, food that freezes, and the codes on the display. For anything else, search the web or contact the maker.',
        elec: 'Pull the plug before you work behind it. The cooling system is sealed, so do not open it. Never melt ice with a hair dryer or a sharp tool.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['Smoke, a burning smell or sparks', null], ['Touching it makes your hand tingle', null], ['Water has reached the outlet', null]],
        injuries: [['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed'], ['Burned', 'burn']],
        danger: 'Stop using it now and get safe first', dangert: 'Do not troubleshoot. If it is smoking or burning: get away, shut the kitchen door and call 911. If it only smells burnt or tingles: switch off its circuit breaker without touching the plug, then contact the maker or a licensed electrician.',
        gen: 'General steps. Details vary by model', gen0: 'General steps. Choose the maker for which button to hold, what a code means and how much space it needs.', own: 'Based on the maker\'s pages for this refrigerator or this kind of refrigerator', mixed: 'Based on the maker\'s pages for this refrigerator or this kind of refrigerator; general steps are marked',
        srcn: 'We put these steps together in our own words from the makers\' material listed above. Wiping it dry first, pulling the plug first and when to throw food out are reminders we give everywhere, also where a maker\'s page does not. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the wiring or the cooling system, or take the refrigerator apart.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which refrigerator the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { fridge });
})();
