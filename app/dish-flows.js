// The guided check for dish-models.js: the reason behind each step and the maker's page for it. relations.js explains what a reason is.
// That a dirty filter, something in the pump or a kinked hose was the cause is only ever said after the next cycle drained.
(function (root) {
  const node = typeof module !== 'undefined', A = node ? require('./dish-models.js') : root.DishAtlas, F = node ? require('./auto-flows.js') : root.AtlasFlows, R = node ? require('./relations.js') : root.AtlasLinks;
  if (!A || !A.DISH) return;
  const D = '2026-12-27', NEW = '2026-12-28', LATE = '2026-12-29', link = (type, from, to, zh, en, at) => { const own = at.split(' ').map(x => x.split(':')); return { type, from, to, zh, en, at: Object.fromEntries(own.map(([k, p]) => [k, p ? +p : 'web'])), checked: D, tech: null, general: own[own.length - 1][0] }; }, fresh = (...a) => Object.assign(link(...a), { checked: NEW }), late = (...a) => Object.assign(link(...a), { checked: LATE });
  // The last source of a link also stands behind it, marked as general, for a dishwasher whose own pages do not say it.
  Object.assign(R.LINKS, {
    'dw.plate': link('part_of', 'plate', 'frontdoor', '型号写在门里面的铭牌上。', 'The model number is on the plate inside the door.', 'dwman'),
    'dw.little': link('signals', 'tub', 'strainer', '洗完剩下不超过两杯水是正常的。', 'Up to two cups of water after a cycle is normal.', 'dwuk'),
    'dw.code': link('signals', 'keys', 'drainhose', 'E:61-03 说的是水排不出去。先看排水管和厨余处理机的塞子，再看排水泵。', 'E:61-03 means that the water is not draining. Check the hose and the disposal plug, then the drain pump.', 'dw8man:28 dwman:42'),
    'dw.reset': link('operates', 'keys', 'drainpump', '按住约 4 秒，程序就取消，剩下的水会被抽走，大约 1 分钟。短按只是暂停或关机。', 'Holding it for about 4 seconds cancels the cycle, and the water that is left is pumped out in about 1 minute. A short press only pauses it or switches it off.', 'dw1man:20 dw5man:20 dw8man:21 dwman:32 dwman2:30'),
    'dw.filter': link('causes', 'strainer', 'tub', '滤网堵了，洗完水就会留在里面。', 'With the filter blocked, water stays in after the cycle.', 'dwf24man:7 dwf44man:7 dwf45man:7 dwf47man:11 dwfdrain dwmdrain dwfi20 dw8man:25 dw5man:24 dw1man:31 dw75man:12 dw52man:12 dw54man:12 dw55man:2 dw71man dwk4man:15 dwk1man dwk3man:12 dwg6man:22 dwg5man:17 dwg7man:18 dwg2man:14 dws54man:48 dws99man:43 dwl45man:35 dwl66man:43 dwl68man:49 dwl56man:47 dwl43man:35 dwm7man:70 dwm5man:64 dwmiwater dwwhirl dwkdrain dwge dwsdrain dwldrain dwman:51'),
    'dw.sump': link('operates', 'strainer', 'pumpcover', '滤网要转到箭头对齐才算装好。', 'The filter is in place only when its arrows line up.', 'dw8man:26 dw5man:25 dw1man:25 dwman:39'),
    'dw.pump': link('causes', 'pumpcover', 'drainpump', '大块的食物残渣或别的东西会卡住排水泵。', 'Large bits of food or other objects can block the drain pump.', 'dw8man:35 dw5man:33 dw1man:32 dwman:54'),
    'dw.click': link('causes', 'pumpcover', 'drainpump', '泵盖松了，水也排不出去。要按到咔哒一声。', 'A loose pump cover also stops the draining. It has to click into place.', 'dw8man:35 dw1man:33 dwman:42'),
    'dw.kink': link('causes', 'drainhose', 'tub', '排水管折弯，或厨余处理机的塞子没拿掉，水就排不出去。', 'Water cannot drain through a kinked hose, or into a disposal that still has its plug.', 'dwm49man dwf42man:16 dwf43man:18 dwf16man:18 dwf24man:19 dwf44man:18 dwf45man:18 dwf47man:26 dwf48man:26 dwmdrain dwfdrain dwfi20 dw8man:28 dw1man:26 dw75man:15 dw52man:14 dw54man:14 dw55man:7 dw71man dwk4man:18 dwk1man dwk3man:15 dwl45man:35 dwl66man:48 dwl68man:54 dwl43man:20 dwl55man:44 dws70man:52 dws99man:51 dws75man:31 dws50man:30 dwwhirl dwkdrain dwge dwsdrain dwldrain dwman:42'),
    'dw.loop': link('part_of', 'drainhose', 'disposer', '排水管要有一段抬高，离柜底 33 到 43 英寸。', 'Part of the drain hose has to sit 33 to 43 inches above the cabinet floor.', 'dwspec'),
    'dw.high': fresh('part_of', 'drainhose', 'disposer', '排水管要有一段抬高，脏水才不会流回来。', 'Part of the drain hose has to be raised, or dirty water can run back.', 'dwmdrain dw8man:28 dwwhirl dwkdrain dwsdrain dwge'),
    'dw.cancel': fresh('operates', 'keys', 'drainpump', '按住 Cancel/Drain 键 3 秒，它会排水 2 分钟。', 'Holding Cancel/Drain for 3 seconds starts a 2-minute drain.', 'dwwguide:5'),
    'dw.grit': fresh('causes', 'strainer', 'drainpump', '滤网下面的坑里有残渣，会堵住或卡住排水泵。', 'Debris in the well under the filter can block or jam the drain pump.', 'dwmdrain dwkdrain dwwhirl'),
    'dw.clog': fresh('causes', 'drainhose', 'disposer', '排水管里、它的接口或水槽的下水堵了，水就排不走。', 'A clog in the drain hose, at its end or in the sink drain keeps the water in.', 'dwm49man dwmdrain dw75man:15 dwk4man:18 dwk1man dwk3man:15 dwkdrain dwwhirl'),
    'dw.sumpok': fresh('signals', 'tub', 'strainer', '滤网那里留一点清水是正常的，盖住底部就太多了。', 'A little clear water at the filter is normal. Covering the bottom is too much.', 'dwlwater dwge'),
    'dw.gearrow': fresh('operates', 'strainer', 'tub', '细滤网要对准平滤网上的箭头，再顺时针锁紧。', 'The Ultra Fine filter goes in by the arrow on the flat filter and locks clockwise.', 'dwgfilter'),
    'dw.sink': fresh('causes', 'disposer', 'tub', '水槽或厨余处理机堵了，洗碗机的水就排不走。', 'With the sink or the disposal clogged, the dishwasher cannot drain.', 'dwm49man dwf42man:16 dwf43man:18 dwf16man:18 dwf24man:19 dwf44man:18 dwf45man:18 dwf47man:26 dwf48man:26 dwg6man:24 dwg5man:21 dwg7man:21 dwg2man:18 dwsdrain dwge'),
    'dw.gap': fresh('causes', 'disposer', 'drainhose', '水槽边那个小圆帽里堵了残渣，水就排不过去。', 'Debris in the air gap beside the faucet keeps the water from passing.', 'dwm49man dwf43man:15 dwf16man:15 dwf24man:16 dwf44man:15 dwf45man:15 dwf47man:19 dwf48man:19 dwffilter dwmdrain dwg6man:21 dwg5man:21 dwg7man:21 dwg2man:17 dwl45man:31 dwl66man:42 dwl68man:48 dwl56man:46 dwl43man:34 dwl79man:51 dwl55man:40 dwldrain dw52man:13 dw54man:13 dw55man:6 dw71man dwk1man dwk3man:13 dwge'),
    'dw.sstart': fresh('operates', 'keys', 'drainpump', '按住 Start 超过 3 秒，程序就取消，并把水排掉。', 'Holding Start for more than 3 seconds cancels the cycle and drains the water.', 'dws54man:30 dws70man:31 dws99man:32 dws75man:11 dws50man:8 dws40man:8 dws20man:8 dws30man:8 dwsstart'),
    'dw.samfit': fresh('causes', 'strainer', 'tub', '滤网或排水口的零件没装对，也会排不出水。', 'Filter or drain parts that are missing or put in wrong also stop the draining.', 'dwsdrain'),
    'dw.lgforce': fresh('operates', 'keys', 'drainpump', '开机后按住 Start 至少 3 秒，它会强制排水 2 到 3 分钟。', 'With the power on, holding Start for at least 3 seconds forces it to drain for 2 to 3 minutes.', 'dwlcodes'),
    'dw.lgclick': fresh('operates', 'strainer', 'tub', '滤网要顺时针转到咔哒一声，才算装好。', 'The filter is in place once it clicks when turned clockwise.', 'dwl45man:32 dwl66man:43 dwl68man:49 dwl56man:47 dwl43man:35 dwl79man:45 dwl55man:41 dwldrain'),
    'dw.w75cancel': fresh('operates', 'keys', 'drainpump', '按 Cancel 再关好门，里面有水就会排 2 分钟。', 'After Cancel and with the door shut it drains for 2 minutes if there is water inside.', 'dw75man:10 dw52man:9 dw54man:10'),
    'dw.w55cancel': fresh('operates', 'keys', 'drainpump', '按 Cancel，里面的水就会排 1 分钟。', 'After Cancel it drains for 1 minute.', 'dw55man:5'),
    'dw.w71cancel': fresh('operates', 'keys', 'drainpump', '按住 Cancel 3 秒再关好门，它就会排 2 分钟。', 'Hold Cancel for 3 seconds and close the door, and it drains for 2 minutes.', 'dw71man'),
    'dw.k4cancel': fresh('operates', 'keys', 'drainpump', '按住 Cancel/Drain 再关好门，它就排水，灯过 2 分钟灭掉。', 'Hold Cancel/Drain and close the door, and it drains. The light goes out after 2 minutes.', 'dwk4man:12 dwk1man dwk3man:10'),
    'dw.g6start': fresh('operates', 'keys', 'drainpump', '按住 Start 3 秒再关好门，程序就取消，并把水排掉。', 'Holding Start for 3 seconds and closing the door cancels the cycle and drains the water.', 'dwg6man:9 dwg5man:7 dwg7man:7 dwg2man:6'),
    'dw.g6fine': fresh('operates', 'strainer', 'tub', '平滤网卡在后面两个卡扣底下，细滤网要顺时针锁紧。', 'The flat filter sits under two tabs at the back, and the Ultra Fine filter locks clockwise.', 'dwg6man:21'),
    'dw.s54lock': fresh('operates', 'strainer', 'tub', '粗滤网没扣紧，残渣就会漏过去。', 'If the coarse filter is not fully closed, debris gets past it.', 'dws54man:44'),
    'dw.s54pump': fresh('causes', 'pumpcover', 'drainpump', '东西掉进排水泵，水就抽不出去。这款的说明书教用户自己清。', 'Something in the drain pump keeps the water from being pumped out. The manual of this one shows the owner how to clear it.', 'dws54man:45 dws70man:46 dws99man:45'),
    'dw.l45cancel': fresh('operates', 'keys', 'drainpump', '按 Cancel，它会排掉水再关机。', 'Cancel drains the tub and then switches it off.', 'dwl45man:24 dwl66man:23 dwl68man:30 dwl56man:28 dwl55man:27'),
    'dw.l79cancel': late('operates', 'keys', 'drainpump', '按住 Start 3 秒，它会取消程序，排掉水再关机。', 'Holding Start for 3 seconds cancels the cycle, drains the tub and switches it off.', 'dwl79man:22 dwl43man:23'),
    'dw.g5fine': late('operates', 'strainer', 'tub', '平滤网靠两个小卡柱固定，顺时针转才锁住。', 'Two small posts hold the flat filter. They lock when turned clockwise.', 'dwg5man:17'),
    'dw.s70lock': late('operates', 'strainer', 'tub', '滤网盖没扣紧，滤网就滤不干净。', 'If the filter cover is not fully closed, the filter works poorly.', 'dws70man:44 dws99man:44'),
    'dw.miflat': late('operates', 'strainer', 'tub', '滤网要平着放在底部，下喷臂拧紧了才压得住它。', 'The filter has to lie flat in the base, and the lower spray arm holds it down once it is locked.', 'dwm5man:57 dwmiwater'),
    'dw.mipump': late('causes', 'pumpcover', 'drainpump', '碎玻璃这类东西卡住排水泵，水就抽不出去。Miele 教用户自己清。', 'Something such as broken glass in the drain pump keeps the water in. Miele shows owners how to clear it.', 'dwm7man:63 dwm5man:58 dwmif11 dwmiwater'),
    'dw.micover': late('causes', 'pumpcover', 'drainpump', '泵盖没卡紧，水也排不掉，还会流回来。', 'With the pump cover not clicked in, the water does not drain either and can run back.', 'dwm7man:64 dwm5man:59 dwmif11'),
    'dw.mihose': late('causes', 'drainhose', 'tub', '排水管折弯了，水就排不出去。', 'Water cannot drain through a kinked hose.', 'dwm7man:70 dwm5man:64 dwmiwater'),
    'dw.m49cancel': late('operates', 'keys', 'drainpump', '关着门按住 Cancel 3 秒，里面有水就会排 2 分钟。', 'With the door closed, holding Cancel for 3 seconds drains it for 2 minutes if there is water inside.', 'dwm49man'),
    'dw.f42cancel': late('operates', 'keys', 'drainpump', '按住 START/CANCEL 3 秒，程序就取消，再排水 90 秒。', 'Holding START/CANCEL for 3 seconds cancels the cycle and starts a 90-second drain.', 'dwf42man:6 dwf43man:6 dwf16man:8'),
    'dw.f47cancel': late('operates', 'keys', 'drainpump', '按 CANCEL 后 4 秒内关门，它会排水大约 1 分钟。', 'If the door is closed within 4 seconds of pressing CANCEL, it drains for about 1 minute.', 'dwf47man:9 dwf48man:9'),
    'dw.f47click': late('operates', 'strainer', 'tub', '细滤网要顺时针转到箭头对齐，咔哒一声才算装好。', 'The fine filter is in place when its arrows line up and it clicks.', 'dwf47man:19 dwf48man:19'),
    'dw.trap': late('causes', 'strainer', 'tub', '喷臂中间的小杯接碎玻璃、骨头这类东西。它堵了或没装好，水就排不走。', 'The cup in the spray arm catches things such as broken glass and bones. With it clogged or not fitted properly, the water cannot drain.', 'dwf42man:16 dwf43man:14 dwf16man:15 dwfdrain'),
    'dw.f32': late('part_of', 'drainhose', 'disposer', '排水管抬高的地方，离地至少要有 32 英寸。', 'The raised part of the drain hose has to be at least 32 inches above the floor.', 'dwfi20'),
    'dw.lgloop': fresh('part_of', 'drainhose', 'disposer', '排水管末端要离地 12 到 40 英寸。', 'The end of the drain hose has to be 12 to 40 inches above the floor.', 'dwl45man:17 dwl43man:16 dwl79man:18 dwl55man:20 dwldrain')
  });
  const GOOD = { dwwater: ['水排掉了', 'The water is gone'] }, BAD = { dwwater: ['没变化', 'No change'] }, SEEN = { dwwater: ['strainer', '水从这里排走', 'The water leaves here'] };
  const FOUND = { 'dw.l79cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.m49cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.f42cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.f47cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.trap': ['接碎渣的小杯堵了', 'a clogged glass trap'], 'dw.reset': ['程序没有走完', 'a cycle that had not ended'], 'dw.filter': ['滤网堵了', 'a blocked filter'], 'dw.pump': ['排水泵卡了东西，或泵盖没卡紧', 'something in the drain pump, or a cover that was not clicked in'], 'dw.kink': ['排水管折弯了', 'a kinked drain hose'],
    'dw.cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.sstart': ['程序没有走完', 'a cycle that had not ended'], 'dw.lgforce': ['程序没有走完', 'a cycle that had not ended'], 'dw.clog': ['排水管或它的接口堵了', 'a clog in the drain hose or at its end'], 'dw.sink': ['水槽或厨余处理机堵了', 'a clogged sink or disposal'], 'dw.w75cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.k4cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.g6start': ['程序没有走完', 'a cycle that had not ended'], 'dw.l45cancel': ['程序没有走完', 'a cycle that had not ended'], 'dw.s54pump': ['排水泵卡了东西', 'something in the drain pump'], 'dw.mipump': ['排水泵卡了东西，或泵盖没卡紧', 'something in the drain pump, or a cover that was not clicked in'], 'dw.mihose': ['排水管折弯了', 'a kinked drain hose'], 'dw.gap': ['水槽边的小圆帽堵了', 'a clogged air gap'] };
  // Between "gone" and "no change" there is "less". It is kept in the record, and the check goes on.
  // With E:61-03 on the display the hose comes first, as in the manual, and the filter and the pump still get their turn afterwards.
  const FLOW = guided => {
    const all = F.fromSteps(guided, { GOOD, BAD, SEEN, FOUND, LEFT: {} });
    for (const [, { nodes: n }] of Object.values(all)) {
      for (const x of Object.values(n)) if (x.kind === 'do') x.to.splice(1, 0, ['less', '少了，但还有', 'Less, but some is left', x.to.find(o => o[0] === 'no')[3], null]);
      const then = (x, next) => ({ ...x, to: x.to.map(o => o[3] === 'solved' ? o : [o[0], o[1], o[2], next, null]) });
const code = n.much && n.much.to.find(o => o[0] === 'code'); if (code) { n.hose2 = then(n.hose, 'strainer2'); n.strainer2 = then(n.strainer, 'pump2'); n.pump2 = then(n.pump, 'hand'); code[3] = 'hose2'; }
    }
    return all;
  };
  F.add(FLOW(A.DISH.GUIDED));
  for (const [key, [, f]] of Object.entries(FLOW(A.DISH.COMMON))) { Object.values(f.nodes).forEach(n => F.own(n, [])); F.COMMON[key.slice(1)] = Object.assign(f, { manual: [] }); }
  for (const m of A.MODELS) for (const e of m.kb) { const f = F.FLOWS[m.id + '/' + e.id]; if (f) e.src = F.sourcesOf(f); }
  for (const e of A.KB) if (F.COMMON[e.id]) e.src = F.sourcesOf(F.COMMON[e.id]);
  if (node) module.exports = F;
})(typeof self !== 'undefined' ? self : this);
