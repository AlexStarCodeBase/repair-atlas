// Guided checks: one question at a time, instead of a fixed list of steps. app.js draws them; this file only holds the
// questions and works out where the answers lead. Answers are kept as a trail of [node, answer], so going back or
// changing an answer drops everything that depended on it.
(function (root) {
  const YES = ['yes', '是', 'Yes'], NO = ['no', '不是', 'No'], DUNNO = ['unsure', '不确定', 'Not sure'], WORKS = ['yes', '出水了', 'It flows now'], STILL = ['no', '还是不出水', 'Still nothing'];
  // ask = something to look at, do = something to try. An answer is [name, 中文, English, where it leads].
  // from = where the check comes from. note = what an answer suggests; always shown as a possibility, never as a finding.
  // null = the thing it pointed to has been tried and did not help.
  // seen = where the symptom shows, used until the reader points at a place: part, 中文, English. It is never called the cause.
  const FLOWS = {
    'bes450/noflow': {
      start: 'tank', seen: ['group', '不出水的位置', 'No water here'],
      nodes: {
        tank: { kind: 'ask', part: 'tank', pic: 'seat', from: 'BES450', zh: ['水箱里有水，而且压到底了吗？', '水箱要向下压到底，贴紧机身后面。'], en: ['Is there water in the tank, and is it pushed all the way down?', 'It should sit flush against the back of the machine.'],
          to: [[...YES, 'blink'], [...NO, 'fill'], [...DUNNO, 'fill']] },
        fill: { kind: 'do', part: 'tank', pic: 'tank', from: 'BES450', zh: ['把水箱加满，压到底，再按“单杯”键。', '不装手柄，下面放一个杯子。出来的水很烫。'], en: ['Fill the tank, push it all the way down, then press 1 CUP.', 'Leave the portafilter off and put a cup underneath. The water is very hot.'],
          to: [[...WORKS, 'solved'], [...STILL, 'blink']] },
        blink: { kind: 'ask', part: 'panel', pic: 'lamps', from: 'BES450', zh: ['按“单杯”键时，按键灯快速闪 6 下吗？', '闪 6 下表示机器没检测到水。'], en: ['When you press 1 CUP, do the lights flash quickly 6 times?', 'Six flashes mean the machine detects no water.'],
          to: [[...YES, 'reseat', ['机器没检测到水箱里的水', 'the machine not detecting water in the tank']], [...NO, 'bare'], [...DUNNO, 'bare']] },
        reseat: { kind: 'do', part: 'tank', pic: 'seat', from: 'BES450', zh: ['取下水箱，重新装回，压到底，再按“单杯”键。', '装回前确认水箱里有水。'], en: ['Take the tank off, refit it, push it all the way down and press 1 CUP again.', 'Check there is water in it before you refit it.'],
          to: [[...WORKS, 'solved'], ['flash', '还是闪 6 下', 'Still 6 flashes', 'hand'], ['no', '不闪了，但不出水', 'No flashes, no water', 'bare']] },
        bare: { kind: 'ask', part: 'group', pic: 'flush', from: 'BES450', zh: ['取下手柄，按“单杯”键。冲煮头出水正常吗？', '下面放一个杯子。水很烫，手不要靠近。'], en: ['Take the portafilter off and press 1 CUP. Does water flow normally from the group head?', 'Put a cup underneath. The water is very hot, so keep your hands clear.'],
          to: [['yes', '正常', 'Yes, normally', 'coffee', ['咖啡粉太细、太多，或粉碗堵了', 'coffee too fine, too much of it, or a blocked basket']], ['no', '很少或没有', 'Little or none', 'hot'], [...DUNNO, 'hot']] },
        coffee: { kind: 'do', part: 'porta', pic: 'coarser', from: 'BES450', zh: ['研磨调粗一点，少放粉，再做一杯。', '先用清洁工具上的针通开粉碗小孔。'], en: ['Grind a little coarser, use less coffee and make another cup.', 'First clear the basket holes with the pin on the cleaning tool.'],
          to: [['yes', '出咖啡了', 'Coffee flows now', 'solved'], ['no', '还是不出', 'Still nothing', 'clean', null]] },
        hot: { kind: 'ask', part: 'wand', pic: 'knob', from: 'flow', zh: ['按“热水”键，蒸汽棒出热水吗？', '蒸汽棒对着接水盘或杯子，小心烫伤。'], en: ['Press HOT WATER. Does hot water come out of the steam wand?', 'Point the wand into the drip tray or a cup and mind the heat.'],
          to: [[...YES, 'wipe', ['冲煮头这一侧的水路堵了', 'a blockage on the group head side']], [...NO, 'clean', ['水泵或共用的水路有问题', 'the pump or the shared water path']], [...DUNNO, 'clean']] },
        wipe: { kind: 'do', part: 'gasket', pic: 'groupwipe', from: 'BES450', zh: ['放凉后用湿布擦净冲煮头和分水网，再按“单杯”键。', '不要自己拆分水网。'], en: ['Let it cool, wipe the group head and shower screen with a damp cloth, then press 1 CUP.', 'Do not take the shower screen out.'],
          to: [[...WORKS, 'solved'], [...STILL, 'clean']] },
        clean: { kind: 'do', part: 'boiler', pic: 'descale', from: 'BES450', list: 'descale', zh: ['运行一次清洁除垢程序。', '下面有完整步骤。完全不出水时程序可能走不完，就选“还是不出水”。'], en: ['Run the clean and descale cycle once.', 'The full steps are below. If no water moves at all, the cycle may not finish. Choose "Still nothing".'],
          to: [[...WORKS, 'solved'], [...STILL, 'hand']] }
      }
    }
  };
  const flowOf = (model, id) => FLOWS[model + '/' + id] || null;
  // Where the trail leads: a node name, 'solved' or 'hand'. A trail that no longer fits is cut at the first answer that does not.
  function walk(f, trail) {
    let at = f.start; const good = [];
    for (const [id, a] of trail || []) { const o = id === at && f.nodes[id] && f.nodes[id].to.find(o => o[0] === a); if (!o) break; good.push([id, a]); at = o[3]; }
    return { at, trail: good };
  }
  // What the person saw, what they tried, and what it may point to. L: 0 = 中文, 1 = English.
  function facts(f, trail, L) {
    const out = { seen: [], tried: [], maybe: null };
    for (const [id, a] of walk(f, trail).trail) {
      const n = f.nodes[id], o = n.to.find(o => o[0] === a);
      (n.kind === 'ask' ? out.seen : out.tried).push([(L ? n.en : n.zh)[0], o[1 + L]]);
      if (o.length > 4) out.maybe = o[4] && o[4][L];
    }
    return out;
  }
  const api = { FLOWS, flowOf, walk, facts };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasFlows = api;
})(typeof self !== 'undefined' ? self : this);
