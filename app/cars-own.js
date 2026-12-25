// Turns a check every car or espresso machine has (sorts.js, sorts-more.js) into the one for this car, where its own manual says more: which fuse, which button, how many seconds.
// The step keeps its place, its question and its answers. It gets this car's words, and its reason names the page of this car's manual.
(function (root) {
  const node = typeof module !== 'undefined', R = node ? require('./relations.js') : root.AtlasLinks, { FUSES, WHAT, STEP } = node ? require('./cars-fuses.js') : root.CarFuses, { STEPS, WHY, LIMPS, HALTS, EPAS } = node ? require('./cars-steps.js') : root.CarSteps, CUPS = node ? require('./coffee-steps.js') : root.CoffeeSteps;
  const WHO = { L: ['左', 'left'], R: ['右', 'right'], LH: ['左侧', 'left side'], RH: ['右侧', 'right side'], D: ['驾驶座', 'driver'], P: ['副驾', 'passenger'], F: ['前', 'front'], B: ['后', 'rear'], BL: ['左后', 'rear left'], BR: ['右后', 'rear right'] };
  // A fuse as it is printed: "31" is a number, "WIPER1" a name.
  const one = (s, L) => { const [w, label, amps] = s.trim().split('|'), num = /^F?\d+$/.test(label); return [w && WHO[w][L], (num && !L ? label + ' 号' : num ? 'no. ' + label : label) + (amps ? (L ? ` (${amps} A)` : `（${amps} 安）`) : '')].filter(Boolean).join(' '); };
  const all = (s, L) => s.split(';').map(x => one(x, L)).join(L ? ', ' : '、');
  const page = p => Array.isArray(p) && p.length > 1 ? p[0] : p;
  // The reason of a step: one sentence and the page. The same reason is made once for each manual.
  function reason(id, man, part, p, zh, en) { const key = id + '.' + man; R.LINKS[key] = R.LINKS[key] || { type: 'signals', from: part, to: part, zh, en, at: { [man]: page(p) }, checked: true }; return key; }
  function fuse(n, id, man, o) {
    const f = FUSES[man], c = STEP[id], hit = c && f[c], boxes = Object.values(f.box), shop = hit && (f.shop || []).includes(c), what = c ? WHAT[c] : id === 'cruise/blown' ? ['巡航', 'cruise'] : ['这一种灯', 'light'];
    const box = hit ? f.box[hit[0]] : null, join = L => boxes.map(b => b[L]).join(L ? '; or ' : '；或'), hv = o.ev || o.hev ? ['橙色的线是高压，不要碰。', ' Never touch the orange cables: they carry high voltage.'] : ['', ''];
    const off = f.off && (!hit || hit[0] === 'e') ? ['手册要求换大电流的保险丝前先断开电瓶，盖好盒盖再接回；没把握就交给维修店。', ' The manual says to disconnect the battery before changing a high-current fuse and to put the cover back before reconnecting. Leave it to a shop if unsure.'] : ['', ''];
    const more = shop || off[0] ? ['', ''] : f.print ? ['每个孔管什么，印在盒盖背面。', ' What each fuse feeds is printed on the back of the cover.'] : hit ? ['年份和配置不同，先对照盒盖或手册的表。', ' Check the lid or the table in your manual first: years and versions differ.'] : ['', ''];
    n.placed = true; // The step says which box itself, so the page does not name the fuse boxes a second time.
    // The mark goes to the box the step names: under the hood, by the dash, or at the back of the car. An electric car has no part for the first, so its body is marked.
    { const at = hit ? hit[0] : Object.keys(f.box)[0]; n.part = at === 'e' ? o.ev ? 'body' : 'fuse' : at === 'r' ? 'body' : 'dash'; }
    // One fuse is named in the action. Several are listed under it, so that the action itself stays short.
    const many = hit && hit[1].includes(';'), name = L => hit && !many ? (L ? ': ' : '：') + all(hit[1], L) : '', list = L => many ? (L ? `Fuses: ${all(hit[1], 1)}. ` : `保险丝：${all(hit[1], 0)}。`) : '';
    n.zh = [`关掉车，查${what[0]}的保险丝${name(0)}。${shop ? '只看断没断。' : '断了就换同样安培数的。'}`, `${list(0)}在${hit ? box[0] : join(0)}。${more[0]}${off[0]}${shop ? '这一个手册要求由维修店更换。' : '换了又断，就不要再换。'}${hv[0]}`];
    n.en = [`Switch the car off and check the ${what[1]} fuse${name(1)}. ${shop ? 'Only look whether it has blown.' : 'If it has blown, fit one with the same amp rating.'}`, `${list(1)}Where: ${hit ? box[1] : join(1)}.${more[1]}${off[1]} ${shop ? 'The manual leaves changing this one to a shop.' : 'If the new one blows too, stop there.'}${hv[1]}`];
    if (shop) n.to = n.to.filter(a => a[0] !== 'no').map(a => a[0] === 'yes' ? ['yes', '断了', 'It has blown', 'hand', ['保险丝断了，请维修店更换并查原因', 'a blown fuse. Have a shop replace it and find out why']] : a[0] === 'asis' ? ['asis', '保险丝没断', 'The fuse is fine', ...a.slice(3)] : a);
    n.why = [...(hit ? [reason('fuse.' + c, man, n.part, hit[2], `手册的保险丝表里有${what[0]}这一项。`, `The fuse table in this manual lists the ${what[1]} circuit.`)] : []), reason('fuse.box.' + (hit ? hit[0] : 'any'), man, n.part, (box || boxes[0])[2], '电器不工作，先查保险丝。这一页写了盒子在哪里、怎么查。', 'When something electric stops, check its fuse first. This page shows where the box is and how to check.')];
  }
  // f = a check from sorts.js for one car, id = its problem, man = the key of the car's manual, o = the kind of car.
  function apply(f, id, man, o) {
    for (const [k, n] of Object.entries(f.nodes)) { const step = id + '/' + k; if (step in STEP && FUSES[man]) fuse(n, step, man, o);
      const B = CUPS.STEPS[step] && CUPS.STEPS[step][man] ? CUPS : { STEPS, WHY }, own = B.STEPS[step] && B.STEPS[step][man]; if (!own) continue;
      // Only a page: the manual says the same as the general step, so the words stay and the page is named.
      const old = R.LINKS[n.why[0]], why = B.WHY[step] || [old.zh, old.en];
      if (own.length > 1) { n.zh = own.slice(1, 3); n.en = own.slice(3, 5); if (own[5]) n.pic = own[5]; delete n.list; delete n.steps; }
      n.why = [reason(step.replace('/', '.'), man, n.part, own[0], ...why)]; own.slice(6).forEach((w, i) => n.why.push(reason(step.replace('/', '.') + '.' + (i + 2), man, n.part, ...w))); }
    return f;
  }
  // Whether this car's manual gives a step of its own, so that a check can lead there.
  const has = (man, step) => [STEPS, CUPS.STEPS].some(s => s[step] && s[step][man]);
  // limps = the manual lets you take a car with a steering fault to a shop. epas = the page that shows that the steering is electric.
  // halts = the words on the screen that mean "do not drive", or true where the manual names none.
  const limps = man => LIMPS.includes(man) && (HALTS[man] || true), epas = man => EPAS[man] ? reason('steering.epas', man, 'dash', EPAS[man], '这款车是电动助力转向，没有助力油可以查，也不用补。', 'This car has electric power steering, so there is no fluid to check or to top up.') : null;
  const api = { FUSES, apply, has, limps, epas };
  if (node) module.exports = api; else root.CarsOwn = api;
})(typeof self !== 'undefined' ? self : this);
