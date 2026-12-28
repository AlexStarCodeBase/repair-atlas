// The robot vacuum section as app.js needs it: its data, its drawing and the wording that differs from the shared text there. See docs/STRUCTURE.md, "A new section".
// The section appears only when every file it cannot do without has arrived. Without them the site goes on with the sections it has.
(function () {
  const A = window.VacuumAtlas, L = window.AtlasLooks, K = window.AtlasWorks;
  if (!(A && A.MODELS && A.VAC && window.buildVacuum && K && L && L.LOOKS.vacuum && window.AtlasLinks.LINKS['rv.tabs'])) return;
  // iRobot's pages do not say how the parts work together inside, so there is no "how it works" here.
  const NONE = { ...K, modesOf: () => [], none: true };
  const vacuum = {
    api: A, build: window.buildVacuum, first: ['rvdebris', 'rvcharge', 'rvdock', 'rvjam', 'rvcode', 'rvwifi'], ghost: ['body'], hidden: ['filter', 'bearings'], far: ['body', 'dustbin'], rear: ['buttons'],
    marks: true, worth: true, alias: { iRobot: ['roomba', '艾罗伯特'], Roborock: ['石头'], eufy: ['robovac', 'anker'] }, kinds: [], kind: () => '', works: () => NONE, usual: m => m.kb.map(e => e.id),
    query: ['扫地机器人 ', 'robot vacuum '],
    ask: { who: 'You help people troubleshoot a robot vacuum, such as a Roomba, a Roborock, a Shark or an eufy.', thing: 'Robot vacuum', stop: 'Say when to stop using it and contact the maker. Never tell the user to open the battery, the charging base or the bottom cover, or to wash a part that the maker says must stay dry.', off: 'If the problem is not about a robot vacuum, say this tool cannot help with it.' },
    text: {
      zh: {
        ph: '例如：扫完地上还有碎屑', ph2: '例如：扫完地上还有碎屑', anyt: '扫地机器人', sysn: '系统按零件的用途分组，不代表内部接线。', guide: { addph: '例如：只有墙边留着碎屑', danger: '冒烟、焦味，或电池发烫、鼓起来？点这里' }, nothingt: '扫地机器人目前收了六类问题：扫不干净、充不上电、回不到充电座、刷子或轮子卡住、报错、连不上 Wi-Fi。别的问题可以联网查找，或联系厂家。',
        elec: '清理前先让机器停下，从充电座上拿开。步骤里没说能水洗的，就不要沾水。', pro: '这一项请交给厂家。', hand: '转给厂家客服', handt: '这里的检查没有解决问题。把下面的记录发给厂家客服或维修店。',
        first: [['冒烟、焦味或火花', null], ['电池鼓起来、漏液，或电池、充电座烫得不能碰', null], ['充电座的插头或电线湿了', 'wet']],
        injuries: [['触电，手松不开', 'shock'], ['叫不醒、没有呼吸、触电倒下', 'out'], ['在流血', 'bleed'], ['被烫伤', 'burn']],
        danger: '马上停用，不要再充电', dangert: '不要继续排查，也不要再开机。机器和插头都不烫、没有烟时，才从墙上拔掉充电座。正在冒烟、起火或嘶嘶响：不要碰它，人先离开，拨打 911。不要拆电池，也不要扔进垃圾桶。之后联系厂家。',
        gen: '通用步骤，型号不同会有差别', gen0: '没有选型号时，清理的步骤只适用于普通 Roomba 600 系列，第一问会帮你认出来。先在上面选你的机器。', own: '按这一款的厂家资料整理', mixed: '按这一款的厂家资料整理；通用做法会注明',
        srcn: '步骤由我们根据上面列出的厂家页面和说明书，用自己的话整理。让机器先停下、先从墙上拔掉充电座，是我们加的提醒。以你的说明书为准。', webn: '由 Claude 联网整理，未经核实。涉及电池或充电时，请先问厂家。',
        note: '3D 图由我们自行绘制，只示意零件的大致位置，不代表真实外观和尺寸。品牌和型号名称归各自权利人所有，这里只用来说明适用的机器。我们与这些品牌没有合作或授权关系。',
        x: { to: { solved: '看原来的问题还在不在', hand: '停下来，转给厂家', stop: '马上停下，先处理触电危险', danger: '马上停用，先保证安全' } }
      },
      en: {
        ph: 'For example: crumbs are left after it cleans', ph2: 'For example: crumbs are left after it cleans', anyt: 'Any robot vacuum', sysn: 'Systems group parts by what they do. They do not show how wiring runs inside.', guide: { addph: 'For example: debris is left only along the walls', danger: 'Smoke, a burning smell, or a hot or swollen battery?' }, nothingt: 'Robot vacuums cover six kinds of problems so far: debris left behind, not charging, not finding the base, a brush or wheel that is stuck, errors and Wi-Fi. For anything else, search the web or contact the maker.',
        elec: 'Before you clean anything, stop the robot and take it off its base. Keep every part dry unless a step says that it may be washed.', pro: 'Leave this one to the maker.', hand: 'Hand it to the maker\'s support', handt: 'The checks here did not solve it. Send this record to the maker\'s support or a repair shop.',
        first: [['Smoke, a burning smell or sparks', null], ['Battery swollen or leaking, or battery or base too hot to touch', null], ['The plug or cord of the base is wet', 'wet']],
        injuries: [['Being shocked and cannot let go', 'shock'], ['Will not wake up, not breathing, or collapsed after a shock', 'out'], ['Bleeding', 'bleed'], ['Burned', 'burn']],
        danger: 'Stop using it now and do not charge it', dangert: 'Do not troubleshoot and do not switch it on again. Unplug the base from the wall only if the robot and the plug are not hot and there is no smoke. If it is smoking, burning or hissing: do not touch it, get away and call 911. Do not open the battery and do not put it in the trash. Then contact the maker.',
        gen: 'General steps. Details vary by model', gen0: 'With no model chosen, the cleaning steps fit only the ordinary Roomba 600 series, and the first question helps you tell. Choose your robot above first.', own: 'Based on the maker\'s pages for this robot', mixed: 'Based on the maker\'s pages for this robot; general steps are marked',
        srcn: 'We put these steps together in our own words from the pages and manuals of the makers listed above. Stopping the robot first and unplugging the base first are our own reminders. Your manual comes first.', webn: 'Put together by Claude from the web and not verified. Ask the maker before you do anything to the battery or the charging.',
        note: 'The 3D drawing is our own. It shows roughly where the parts are, not the real look or size. Brand and model names belong to their owners and are used only to say which robot the steps are for. We are not affiliated with or endorsed by these brands.',
        x: { to: { solved: 'see whether the original problem is gone', hand: 'stop and hand it to the maker', stop: 'stop now and deal with the shock hazard first', danger: 'stop using it now and get safe first' } }
      }
    }
  };
  window.AtlasPacks = Object.assign(window.AtlasPacks || {}, { vacuum });
})();
