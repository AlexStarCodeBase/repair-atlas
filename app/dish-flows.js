// The guided check for dish-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That a dirty filter, something in the pump or a kinked hose was the cause is only ever said after the next cycle drained.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dish-models.js') : root.DishAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.DISH) return;
  const D = '2026-12-27', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; };
  Object.assign(R.LINKS, {
    'dw.plate': link('part_of', 'plate', 'frontdoor', '型号写在门里面的铭牌上。', 'The model number is on the plate inside the door.', 'dwman'),
    'dw.little': link('signals', 'tub', 'strainer', '洗完剩下不超过两杯水是正常的。', 'Up to two cups of water after a cycle is normal.', 'dwuk'),
    'dw.code': link('signals', 'keys', 'drainhose', 'E:61-03 说的是水排不出去。先看排水管和厨余处理机的塞子，再看排水泵。', 'E:61-03 means that the water is not draining. Check the hose and the disposal plug, then the drain pump.', 'dwman:42'),
    'dw.reset': link('operates', 'keys', 'drainpump', '按住约 4 秒，程序就取消，剩下的水会被抽走，大约 1 分钟。', 'Holding it for about 4 seconds cancels the cycle, and the water that is left is pumped out in about 1 minute.', 'dwman:32'),
    'dw.filter': link('causes', 'strainer', 'tub', '滤网堵了，洗完水就会留在里面。', 'With the filter blocked, water stays in after the cycle.', 'dwman:51'),
    'dw.sump': link('operates', 'strainer', 'pumpcover', '滤网要转到箭头对齐才算装好。', 'The filter is in place only when its arrows line up.', 'dwman:39'),
    'dw.pump': link('causes', 'pumpcover', 'drainpump', '大块的食物残渣或别的东西会卡住排水泵。', 'Large bits of food or other objects can block the drain pump.', 'dwman:54'),
    'dw.click': link('causes', 'pumpcover', 'drainpump', '泵盖松了，水也排不出去。要按到咔哒一声。', 'A loose pump cover also stops the draining. It has to click into place.', 'dwman:42'),
    'dw.kink': link('causes', 'drainhose', 'tub', '排水管折弯，或厨余处理机的塞子没拿掉，水就排不出去。', 'Water cannot drain through a kinked hose, or into a disposal that still has its plug.', 'dwman:42'),
    'dw.loop': link('part_of', 'drainhose', 'disposer', '排水管要有一段抬高，离柜底 33 到 43 英寸。', 'Part of the drain hose has to sit 33 to 43 inches above the cabinet floor.', 'dwspec')
  });
  const GOOD = { dwwater: ['水排掉了', 'The water is gone'] }, BAD = { dwwater: ['没变化', 'No change'] }, SEEN = { dwwater: ['strainer', '水从这里排走', 'The water leaves here'] };
  const FOUND = { 'dw.reset': ['程序没有走完', 'a cycle that had not ended'], 'dw.filter': ['滤网堵了', 'a blocked filter'], 'dw.pump': ['排水泵卡了东西，或泵盖没卡紧', 'something in the drain pump, or a cover that was not clicked in'], 'dw.kink': ['排水管折弯了', 'a kinked drain hose'] };
  // Between "gone" and "no change" there is "less". It is kept in the record, and the check goes on.
  // With E:61-03 on the display the hose comes first, as in the manual, and the filter and the pump still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [, { nodes: n }] of Object.values(all)) {
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, ['less', '少了，但还有', 'Less, but some is left', x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
      n.hose2 = then(n.hose, 'strainer2'); n.strainer2 = then(n.strainer, 'pump2'); n.pump2 = then(n.pump, 'hand'); n.much.to.find(o => o[0] === 'code')[3] = 'hose2';
    }
    return all;
  };
  F.add(FLOW(A.DISH.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.DISH.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
