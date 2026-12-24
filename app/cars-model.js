// Original procedural car models: a generic pickup, SUV and sedan. They are not copies of any brand's design. ev = electric, hev = hybrid. +Z is the front.
window.buildCar = function (THREE, spec) {
  const kind = spec && spec.body || 'suv', ev = !!(spec && spec.ev), hev = !!(spec && spec.hev), spotOf = id => window.CarPlaces ? window.CarPlaces.of(spec, id).at : null, parts = {}, root = new THREE.Group(), H = Math.PI / 2;
  // z: distance along the car, y: height. W is half the body width.
  const D = {
    sedan: { W: 9.2, front: 24, back: -24, zf: 14.6, zr: -14, r: 3.5, sill: 2.6, nose: 7.9, cowl: 9.6, belt: 9.9, tail: 10.2, roof: 14.9, ws: [9.2, 2.2], rear: [-9.6, -16.5] },
    suv: { W: 9.4, front: 23, back: -23, zf: 14, zr: -13.6, r: 3.9, sill: 3.2, nose: 9.8, cowl: 11.2, belt: 11.4, tail: 11.8, roof: 17.4, ws: [9.4, 3.2], rear: [-18.6, -22] },
    pickup: { W: 10, front: 28, back: -29, zf: 18.6, zr: -18, r: 4.4, sill: 4.4, nose: 11.6, cowl: 13, belt: 13.1, tail: 13.1, roof: 19.6, ws: [11.6, 6.4], rear: [-7.4, -8.6] }
  }[kind];
  if (ev && kind === 'suv') Object.assign(D, { nose: 8.6, cowl: 10.8, roof: 16.6, ws: [11.4, 2.6], rear: [-12.5, -21.6] });
  const { W, front: F, back: B, zf, zr, r: R, sill, nose, cowl, belt, tail, roof, ws, rear } = D, bed = kind === 'pickup';
  const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
  const paint = M({ sedan: 0x2f5fa8, suv: 0xd9dde0, pickup: 0x2c4a3a }[kind], .35, .32), black = M(0x24272b, .1, .7), rubber = M(0x1c1d1f, 0, .92), steel = M(0xc4c9ce, .85, .3),
    iron = M(0x7d848b, .7, .5), alu = M(0xa9b0b6, .75, .4), glass = M(0x9fc4d6, .1, .08, { transparent: true, opacity: .34 }), seat = M(0x4a4440, 0, .85), brass = M(0xc58a3a, .8, .35);
  const part = (id, x, y, z) => { if (parts[id]) return parts[id]; const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(x, y, z) }; parts[id] = g; root.add(g); return g; };
  const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat.clone()); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const box = (w, h, d, r = .3) => {
    r = Math.min(r, w / 2 - .01, h / 2 - .01); const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r, bev = Math.min(r * .5, .2, d / 4);
    s.absarc(a, b, r, 0, H); s.absarc(-a, b, r, H, 2 * H); s.absarc(-a, -b, r, 2 * H, 3 * H); s.absarc(a, -b, r, 3 * H, 4 * H);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, -d / 2 + bev); return g;
  };
  const cyl = (a, b, h, n = 32, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open);
  const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 32, r, 10);
  const label = (g, w, h, x, y, z, color) => add(g, box(w, .08, h, .03), M(color, 0, .5), x, y, z);

  // Bends flat panels into a body: narrower towards the roof and the ends, rounded nose and tail, slightly domed hood and roof.
  const bend = geo => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = Math.min(1.1, Math.abs(x) / W);
      if (y > belt) x *= 1 - (y - belt) / (roof - belt) * (bed ? .13 : .2);
      const end = z > 0 ? z / F : z / B, e = Math.max(0, (end - .62) / .38);
      x *= 1 - e * e * (z > 0 ? .1 : bed ? .02 : .08); z -= Math.sign(z) * k * k * e * (bed ? 1 : 2.1);
      if (y > nose - .4) y += (1 - k * k) * .55;
      if (y < sill + 1.6) x *= .975;
      p.setXYZ(i, x, y, z);
    }
    return smooth(geo);
  };
  // Shares normals between faces that meet at a shallow angle.
  const smooth = geo => {
    if (geo.index) geo = geo.toNonIndexed(); geo.computeVertexNormals();
    const p = geo.attributes.position, n = geo.attributes.normal, map = new Map(), out = new Float32Array(n.count * 3);
    const key = i => Math.round(p.getX(i) * 50) + ',' + Math.round(p.getY(i) * 50) + ',' + Math.round(p.getZ(i) * 50);
    for (let i = 0; i < p.count; i++) { const k = key(i); map.has(k) ? map.get(k).push(i) : map.set(k, [i]); }
    for (const l of map.values()) for (const i of l) { let x = 0, y = 0, z = 0; for (const j of l) { if (n.getX(i) * n.getX(j) + n.getY(i) * n.getY(j) + n.getZ(i) * n.getZ(j) > .72) { x += n.getX(j); y += n.getY(j); z += n.getZ(j); } } const q = Math.hypot(x, y, z) || 1; out.set([x / q, y / q, z / q], i * 3); }
    geo.setAttribute('normal', new THREE.BufferAttribute(out, 3)); return geo;
  };
  // Extrudes a side-view outline ([z, y] points or a Shape) across the car, centred on x.
  const across = (s, w, x = 0, steps = 1, round = true) => {
    if (Array.isArray(s)) s = new THREE.Shape(s.map(q => new THREE.Vector2(q[0], q[1])));
    const b = round ? .14 : 0, g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * b, steps, bevelEnabled: round, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 20 });
    g.translate(0, 0, -w / 2 + b); g.rotateY(-H); g.translate(x, 0, 0); return bend(g);
  };
  const slab = (a, b, t, w, steps = 14) => { const dz = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dz, dy), nz = dy / q * t, ny = -dz / q * t; return across([a, b, [b[0] + nz, b[1] + ny], [a[0] + nz, a[1] + ny]], w, 0, steps, false); };
  const put = (g, geo, mat) => add(g, geo, mat);

  // Body: side panels with wheel arches, nose, tail, roof frame.
  const body = part('body', 0, 0, 0), arch = R + .75;
  const cabBack = bed ? rear[1] - .4 : rear[1], tailTop = bed ? tail : belt;
  const side = new THREE.Shape(); side.moveTo(B + .6, sill + 1.2);
  for (const c of [zr, zf]) { side.lineTo(c - arch, sill); side.lineTo(c - arch, R); side.absarc(c, R, arch, Math.PI, 0, true); side.lineTo(c + arch, sill); }
  side.lineTo(F - .6, sill + .6); side.lineTo(F, sill + 2.4); side.lineTo(F - .5, nose); side.lineTo(ws[0] + .3, cowl); side.lineTo(cabBack, belt); side.lineTo(B + .3, tailTop); side.lineTo(B, sill + 3);
  for (const s of [-1, 1]) put(body, across(side, 1, s * (W - .5)), paint);
  put(body, across([[F - 2, sill + .4], [F - .4, sill + .4], [F + .2, sill + 2.4], [F - .3, nose - 1.2], [F - 1.2, nose - 1.2], [F - 1.2, sill + 1.4]], W * 2 - 1.6, 0, 16), paint);
  put(body, across([[F - .5, sill + 1.6], [F + .45, sill + 1.8], [F + .1, nose - (ev ? 3.4 : 1.7)], [F - .8, nose - (ev ? 3.4 : 1.7)]], W * (bed ? 1.35 : 1.2), 0, 12), black);
  if (!ev) for (let i = 1; i <= (bed ? 4 : 3); i++) { const y = sill + 2 + i * (nose - sill - 4) / (bed ? 5 : 4); put(body, across([[F, y], [F + .55, y], [F + .5, y + .28], [F, y + .28]], W * (bed ? 1.3 : 1.12), 0, 12, false), steel); }
  put(body, across([[B - .2, sill + 1.2], [B + 1.6, sill + .8], [B + 1.6, sill + 2.4], [B + .9, sill + 3], [B + .9, tailTop - .1], [B + .15, tailTop - .1], [B, sill + 3]], W * 2 - 1.6, 0, 16), paint);
  put(body, across([[B - .35, sill + .9], [B + .6, sill + .7], [B + .6, sill + 2.3], [B - .3, sill + 2.3]], W * 1.8, 0, 12), black);
  put(body, across([[zr + arch, sill - .2], [zf - arch, sill - .2], [zf - arch, sill + .5], [zr + arch, sill + .5]], W * 2 - 2.2, 0, 1), black);
  put(body, across([[ws[0] - .2, sill], [ws[0] + .3, sill], [ws[0] + .3, cowl - .3], [ws[0] - .2, cowl - .3]], W * 2 - 2.2, 0, 1), black);
  put(body, across([[ws[1], roof - .5], [rear[0], roof - .5], [rear[0] - .3, roof], [ws[1] + .2, roof]], W * 2 - .5, 0, 14), paint);
  // Window frame and glass
  const g0 = [ws[0], belt], g1 = [ws[1], roof - .3], g2 = [rear[0], roof - .3], g3 = [rear[1], belt], frame = new THREE.Shape([g0, g1, g2, g3].map(q => new THREE.Vector2(...q))), t = .9;
  const at = (y, a, b) => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), lo = belt + .25, hi = roof - 1.1, mid = (ws[0] + rear[1]) / 2 - (bed ? .4 : .2), panes = [];
  const pane = (a, b, c, d) => { if (a - d > .8) panes.push([[a, lo], [b, hi], [c, hi], [d, lo]]); };
  const f0 = at(lo, g0, g1) - t - .4, f1 = at(hi, g0, g1) - t, b0 = at(lo, g3, g2) + t, b1 = at(hi, g3, g2) + t, q3 = kind === 'suv' && !ev ? -12.6 : null;
  pane(f0, f1, mid + .4, mid + .4); if (q3) { pane(mid - .4, mid - .4, q3 + .4, q3 + .4); pane(q3 - .4, q3 - .4, b1, b0); } else pane(mid - .4, mid - .4, Math.min(b1, mid - 1), b0);
  for (const w of panes) frame.holes.push(new THREE.Path(w.map(q => new THREE.Vector2(...q))));
  for (const s of [-1, 1]) { put(body, across(frame, .7, s * (W - .45), 1, false), paint); for (const w of panes) put(body, across(w, .15, s * (W - .45), 1, false), glass); }
  put(body, slab([ws[0], belt - .1], [ws[1], roof - .2], -.18, W * 2 - 1.3), glass);
  put(body, slab([rear[1], belt], [rear[0], roof - .2], .18, W * 2 - 1.5), glass);
  const deck = new THREE.Group();
  if (bed) {
    put(body, across([[B + 1, sill + 2.6], [cabBack, sill + 2.6], [cabBack, sill + 3.1], [B + 1, sill + 3.1]], W * 2 - 2.2, 0, 1), black);
    put(body, across([[cabBack - .3, sill + 3], [cabBack + .3, sill + 3], [cabBack + .3, belt], [cabBack - .3, belt]], W * 2 - 2, 0, 10), paint);
  } else if (rear[1] > B + 2) put(body, across([[B + .4, tailTop - .5], [rear[1], belt - .4], [rear[1], belt], [B + .3, tailTop]], W * 2 - 1.2, 0, 14), paint);
  for (const s of [-1, 1]) {
    for (const z of bed ? [mid + 1.4, cabBack + 2] : [mid + 1.4, mid - (kind === 'sedan' ? 6.6 : 7.2)]) { const h = add(body, box(.35, .4, 2, .15), black, s * (W + .05), belt - 1.7, z); }
    add(body, box(1.6, 1.3, 1, .4), paint, s * (W + .9), belt + 1, ws[0] - 2.6);
    for (const z of [ws[0] - .4, mid, bed ? cabBack + .2 : zr + arch + .5]) add(body, box(.1, belt - sill - 1.2, .12, .03), black, s * (W + .02), (belt + sill) / 2, z);
    for (const z of bed ? [3.6, -4.2] : [3, -7]) { add(body, box(5.4, 1.6, 5, .6), seat, s * 4, sill + 2.4, z); add(body, box(5.2, 7, 1.5, .7), seat, s * 4, sill + 6, z - 2.6, -.16); add(body, box(2.6, 1.7, 1, .4), seat, s * 4, sill + 10, z - 3.2); }
  }

  // Hood, lifted off when taken apart
  let g = part('hood', 0, 17, 5);
  put(g, across([[ws[0] + .5, cowl - .35], [F - .9, nose - .5], [F - .5, nose - .1], [F - 1.4, nose + .25], [ws[0] + .5, cowl + .05]], W * 2 - 2, 0, 16), paint);

  // Lights
  g = part('headlight', 0, 0, 10);
  for (const s of [-1, 1]) { const y = nose - (ev ? 1.4 : 2), z = F - (bed ? 1.35 : 1.95), x = s * W * (bed ? .74 : .68); add(g, box(4, bed ? 2.6 : 1.5, 1.4, .5), M(0xeef4f8, .2, .1, { transparent: true, opacity: .9 }), x, y, z, 0, s * (bed ? .16 : .3)); for (const d of [-.9, .9]) add(g, new THREE.SphereGeometry(.55, 20, 14), M(0xfff6d8, .1, .2, { emissive: 0xfff0c0, emissiveIntensity: .55 }), x + d, y, z + .1); }
  g = part('taillight', 0, 0, -10);
  for (const s of [-1, 1]) add(g, box(bed ? 1.7 : 3.6, bed ? 4.4 : 1.6, 1.1, .4), M(0xb3141a, .1, .2, { emissive: 0x7a0508, emissiveIntensity: .5 }), s * (bed ? W - 1.35 : W * .7), tailTop - (bed ? 3 : 1.8), B + (bed ? .85 : 1.35), 0, -s * (bed ? .05 : .28));

  // Wheels and brakes. Each wheel moves sideways on its own, so the group holds four children with their own direction.
  g = part('tire', 0, 0, 0); const brk = part('brake', 0, 0, 0);
  for (const s of [-1, 1]) for (const z of [zf, zr]) {
    const w = new THREE.Group(); w.position.set(s * (W - 1.1), R, z); w.userData.side = s * 9; g.add(w);
    const tyre = new THREE.LatheGeometry([[R * .66, -1.15], [R * .9, -1.3], [R * .98, -1.05], [R, -.6], [R, .6], [R * .98, 1.05], [R * .9, 1.3], [R * .66, 1.15]].map(q => new THREE.Vector2(...q)), 48);
    add(w, tyre, rubber, 0, 0, 0, 0, 0, H); add(w, cyl(R * .67, R * .67, 2.1, 40, true), M(0xaab0b5, .8, .35, { side: THREE.DoubleSide }), 0, 0, 0, 0, 0, H);
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4, m = add(w, box(.4, R * .6, .75, .15), alu, s * .75, Math.cos(a) * R * .36, Math.sin(a) * R * .36, a); }
    add(w, cyl(.95, .95, .5, 24), alu, s * .85, 0, 0, 0, 0, H); for (let i = 0, n = spec && spec.lugs || 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n; add(w, cyl(.15, .15, .3, 6), steel, s * 1.1, Math.cos(a) * .6, Math.sin(a) * .6, 0, 0, H); }
    const b = new THREE.Group(); b.position.set(s * (W - 2.6), R, z); b.userData.side = s * 4; brk.add(b);
    add(b, cyl(R * .56, R * .56, .35, 40), steel, 0, 0, 0, 0, 0, H); add(b, cyl(R * .24, R * .24, .8, 24), iron, 0, 0, 0, 0, 0, H); add(b, box(1.2, 1.8, 1.1, .3), M(0xb8452f, .2, .5), 0, R * .42, z > 0 ? -.7 : .7, z > 0 ? -.5 : .5);
  }
  add(brk, box(1.3, .9, 2, .3), M(0xe9e4d6, 0, .4, { transparent: true, opacity: .85 }), 5, cowl - 1.9, ws[0] + 2).userData.spot = 'fluid'; add(brk, cyl(.45, .45, .35, 20), black, 5, cowl - 1.3, ws[0] + 2).userData.spot = 'fluid'; add(brk, cyl(.7, .7, 2.4, 20), alu, 5, cowl - 2.8, ws[0] + 2, H);

  // Wipers and washer tank
  g = part('wiper', 0, 9, 6);
  const slope = Math.atan2(ws[0] - ws[1], roof - belt), up = k => [belt + .55 + (roof - belt) * k, ws[0] + .45 - (ws[0] - ws[1]) * k];
  for (const x of [-5.6, 1.6]) { const [y0, z0] = up(.02), [y1, z1] = up(.2); add(g, tube([[x, y0, z0], [x + 2.4, (y0 + y1) / 2 + .2, (z0 + z1) / 2 + .1], [x + 4, y1 + .1, z1 + .1]], .13), black); add(g, tube([[x + .4, y0 + .5, z0 - .15], [x + 3.8, y1 + .1, z1 - .02], [x + 7, y1 + .9, z1 - .75]], .16), rubber); add(g, cyl(.35, .35, .5, 16), black, x, y0, z0); }
  g = part('washer', 9, 8, 5);
  { const x = (spotOf('washer') === 'R' ? -1 : 1) * (W - 3.4), z = F - 4.4; add(g, box(2.4, 3.6, 2.6, .5), M(0xdfe9ee, 0, .3, { transparent: true, opacity: .8 }), x, nose - 3.6, z); add(g, cyl(.5, .5, 1.6, 20), M(0xdfe9ee, 0, .3), x, nose - 1.4, z); add(g, cyl(.8, .8, .35, 24), M(0x2b6fd0, 0, .4), x, nose - .7, z); if (x < 0) g.userData.off.x *= -1; }

  // Under the hood
  const bay = (ws[0] + F) / 2, ey = Math.min(nose - 3.6, 8.6);
  // Battery and fuse box where this car has them (places.js). On one side together, the fuse box stands behind the battery.
  const cell = spotOf('battery'), fuses = spotOf('fuse'), port = cell === 'L' ? 1 : -1, both = fuses === 'LR' ? port : fuses === 'R' ? -1 : 1;
  const [bx, by, bz, off] = { cargo: [0, sill + 2.6, B + 5, [0, 7, -7]], cargoR: [-(W - 3.4), sill + 2.6, B + 5.4, [-12, 5, -5]], spare: [0, sill + 1.7, B + 5.4, [0, -7, -8]], seat: [-(W - 5), sill + 1.4, 3, [-14, -2, 0]], frunk: [0, nose - 2.2, ws[0] + 2.2, [0, 12, 2]] }[cell]
    || [port * (W - 3.6), nose - 2.2, ev ? ws[0] + 2.2 : ws[0] + 6, [port * 8, 12, 2]];
  g = part('battery', ...off);
  { const x = bx, y = by, z = bz; add(g, box(3, 2.5, 4, .25), black, x, y, z); add(g, box(3.1, .5, 4.1, .2), M(0x3b4046, 0, .6), x, y + 1.3, z); add(g, cyl(.35, .4, .6, 16), M(0xc2351f, .3, .4), x - .7, y + 1.75, z + 1.3); add(g, cyl(.35, .4, .6, 16), steel, x - .7, y + 1.75, z - 1.3); add(g, tube([[x - .7, y + 1.9, z + 1.3], [x + 1, y + 2.1, z + 2.2], [x + 2.4, y + .6, z + 2.6]], .2), M(0xc2351f, 0, .5)); add(g, tube([[x - .7, y + 1.9, z - 1.3], [x + 1, y + 2, z - 1.9], [x + 2.4, y, z - 2]], .2), black); }
  g = part('fuse', fuses === 'R' || fuses === 'LR' && port < 0 ? -7 : 7, 13, -2);
  for (const s of fuses === 'LR' ? [1, -1] : [both]) { const x = s * (W - 3.6), y = nose - 1.9, z = ws[0] + 2; add(g, box(2.4, 1.6, 3.2, .25), black, x, y, z); for (let i = 0; i < 9; i++) label(g, .5, .7, x - .7 + (i % 3) * .7, y + .84, z - .95 + (i / 3 | 0) * .95, [0xd8372c, 0x2f6fd0, 0xe5c02c, 0x37a35a, 0xe8e4da][i % 5]); }
  // The posts for jumper cables, on the cars that do not take the clamps on the battery itself: a red one, and a bare bolt for ground.
  if (spotOf('post')) { const at = spotOf('post'), x = at === 'L' ? W - 7.4 : at === 'R' ? 7.4 - W : 0, y = nose - 1.7, z = ws[0] + (ev ? 3 : 4);
    g = part('post', x ? Math.sign(x) * 4 : 0, 14, 5); add(g, box(2.6, .5, 1.6, .15), black, x, y, z); add(g, cyl(.5, .5, 1.1, 18), M(0xc2351f, .1, .4), x - .7, y + .8, z).userData.point = true; add(g, cyl(.3, .3, 1, 14), steel, x + .7, y + .7, z); }
  g = part('coolant', 0, 3, 13);
  add(g, box(W * 1.35, nose - sill - 2.4, .9, .2), alu, 0, (nose + sill) / 2 - .4, F - 2.7); for (let i = -9; i <= 9; i++) add(g, box(.08, nose - sill - 3, .1, .03), black, i * W * .068, (nose + sill) / 2 - .4, F - 2.22);
  // The coolant tank stands on the side this car has it (places.js). C = in the middle, on top of the radiator.
  { const c = spotOf('coolant'), x = c === 'R' ? 6 - W : c === 'C' ? 0 : W - 6, z = c === 'C' ? F - 4.2 : F - 5; add(g, box(1.9, 1.9, 1.9, .4), M(0xf3e7ee, 0, .3, { transparent: true, opacity: .82 }), x, nose - 2.1, z); add(g, box(1.7, .9, 1.7, .35), M(0xe07aa0, 0, .3), x, nose - 2.5, z); add(g, cyl(.6, .6, .4, 20), black, x, nose - 1, z).userData.point = true; }
  if (ev) {
    g = part('motor', 0, 10, 4); for (const z of [zf, zr]) { add(g, cyl(1.9, 1.9, 5, 36), alu, 0, R + .3, z, 0, 0, H); add(g, box(2.2, 2.8, 3, .5), iron, 2.6, R + .4, z); add(g, tube([[-W + 3, R, z], [0, R, z], [W - 3, R, z]], .3), steel); }
    g = part('hv', 0, -9, 0); add(g, box(W * 1.6, 1.2, zf - zr - 2 * arch, .4), M(0x4c545c, .5, .5), 0, sill - .1, (zf + zr) / 2); for (let i = 0; i < 4; i++) add(g, box(W * .36, .3, zf - zr - 2 * arch - 1.4, .1), M(0x5d6770, .5, .5), (i - 1.5) * W * .39, sill + .55, (zf + zr) / 2); add(g, tube([[0, sill, zf - arch], [1.5, sill + .5, zf - arch + 1.5], [2.6, R, zf - 1]], .28), M(0xf08a1d, 0, .5));
    { const c = spotOf('charge'), s = c === 'RR' ? -1 : 1, front = c === 'LF' || c === 'NL', z = c === 'LF' ? zf - arch - 1.3 : c === 'NL' ? zf + arch + 1.3 : zr - arch - 1.6, y = front ? Math.min(belt, nose) - 1.2 : belt - 2; g = part('charge', s * 9, 2, front ? 0 : -5); add(g, box(.3, 1.8, 2.2, .1), black, s * W * .985, y, z); add(g, cyl(.6, .6, .3, 24), steel, s * (W * .985 + .15), y, z, 0, 0, H); }
  } else {
    g = part('engine', 0, 11, 0);
    add(g, box(6.4, 4.2, 5.4, .5), iron, 0, ey - 1.8, bay - .4); add(g, box(5.8, 1.6, 4.6, .4), alu, 0, ey + .9, bay - .4); add(g, box(5, .7, 3.8, .3), black, 0, ey + 1.9, bay - .4);
    for (let i = 0; i < 4; i++) add(g, cyl(.45, .45, .4, 16), M(0x3b4046, 0, .5), -1.8 + i * 1.2, ey + 2.35, bay - .4);
    add(g, cyl(1.3, 1.3, .5, 28), steel, 3.6, ey - 2.6, bay - .2, 0, 0, H); add(g, cyl(.8, .8, .5, 28), steel, 3.6, ey - .2, bay + 1.4, 0, 0, H); add(g, new THREE.TorusGeometry(1.7, .16, 8, 40), rubber, 3.65, ey - 1.5, bay + .5, 0, H, 0);
    add(g, box(5, 1.2, 4.4, .4), black, 0, Math.max(ey - 4.2, sill + .4), bay - .4);
    g = part('oil', 4, 17, 4); add(g, cyl(.85, .85, .5, 24), M(0xe5c02c, 0, .45), 1.6, ey + 2.6, bay + 1.6).userData.spot = 'oilcap'; if (!spec || !['run', 'off'].includes(spec.gauge)) { add(g, new THREE.TorusGeometry(.5, .13, 10, 24), M(0xf08a1d, 0, .4), -2.7, ey + 3, bay + 2.4).userData.spot = 'dipstick'; add(g, cyl(.08, .08, 4, 8), steel, -2.7, ey + .5, bay + 2.4).userData.spot = 'dipstick'; } add(g, cyl(.9, .9, 1.8, 28), M(0x2f6fd0, .2, .4), -2, ey - 1.6, bay + 3);
    // The air filter box, where this car has it (places.js). Next to a fuse box on its own side it stands in front of the battery. Not known: it takes the side that is left free and is called a rough position.
    { const q = spotOf('airfilter'), port2 = fuses === 'R' || fuses === 'LR' && port < 0 ? 1 : -1, a = q === 'L' ? 1 : q === 'R' ? -1 : q === 'C' ? 0 : port2, front = !a || a !== port2, x = a * (W - (front ? 5.6 : 4.2)), z = front ? F - 4.6 : ws[0] + 2.2;
      g = part('airfilter', a * 4, 17, front ? 4 : -2); add(g, box(3.4, 1.8, 3, .4), black, x, nose - 1.6, z); add(g, box(3.1, .4, 2.7, .12), M(0xf1e3b8, 0, .9), x, nose - .5, z); add(g, tube(front ? [[x - (a || 1) * 1.6, nose - 1.6, z - .4], [(a || 1) * -2.6, nose - 1.6, z - 1.6], [(a || 1) * -1.4, ey + 1.2, bay + 1]] : [[a * (W - 5.8), nose - 1.6, z + .4], [a * 2.6, nose - 1.4, z + .8], [a, ey + 1.6, bay - 1.8]], .6), black); }
    g = part('exhaust', 0, -8, -3); add(g, tube([[1.6, ey - 4.4, bay - 2], [2, sill - .3, ws[0] - 2], [2, sill - .5, 0], [2.6, sill - .3, zr + 4], [4.6, sill - .2, zr - arch - 1], [5.4, sill + .1, B + .1]], .38), steel); add(g, cyl(.95, .95, 3.4, 28), steel, 2, sill - .4, ws[0] - 5, H); add(g, box(5, 1.6, 3.4, .7), steel, 3.4, sill + .4, zr - arch - .4);
    { const s = spotOf('fuel') === 'L' ? 1 : -1, z = zr - arch - (bed ? 1.2 : 1.4); g = part('fuel', s * 9, 2, -4); add(g, box(.3, 2, 2.2, .3), paint, s * W * .985, belt - 2.1, z); add(g, cyl(.6, .6, .5, 24), black, s * (W * .985 + .2), belt - 2.1, z, 0, 0, H); }
    if (hev) { // A motor beside the engine, driving the front wheels, and a small battery under the rear seat.
      g = part('motor', -7, 9, 3); add(g, cyl(1.7, 1.7, 2.6, 36), alu, -4.9, ey - 2.2, bay - .4, 0, 0, H); add(g, cyl(1.1, 1.1, .5, 28), iron, -6.4, ey - 2.2, bay - .4, 0, 0, H); add(g, tube([[-W + 3, R, zf], [-4.9, R, zf], [W - 3, R, zf]], .3), steel);
      g = part('hv', 0, -8, -3); add(g, box(W * 1.25, 1.7, 4.6, .4), M(0x4c545c, .5, .5), 0, sill + .5, -6.4); for (let i = 0; i < 4; i++) add(g, box(W * .27, .3, 3.8, .1), M(0x5d6770, .5, .5), (i - 1.5) * W * .3, sill + 1.5, -6.4);
    }
  }

  // Cabin: dashboard with warning lights, cabin filter behind the glove box, key
  g = part('dash', 0, 15, -2);
  const dz = ws[0] - 1.8, dy = belt - 1.6;
  // The pedals: the brake on the driver's left, the accelerator to the right of it. A car with onscreen has no gauges behind the wheel.
  const mark = (name, m) => { m.userData.spot = name; }, gauges = !(spec && spec.onscreen);
  add(g, box(W * 1.72, 2.6, 2.4, .7), M(0x35383d, 0, .75), 0, dy, dz); if (gauges) mark('gauges', add(g, box(4.4, 1.7, .4, .3), M(0x10151b, 0, .3), 4, dy + 1.5, dz - 1.2));
  for (const [name, x, w, h] of [['brakepedal', 4.5, 1.5, .9], ['gaspedal', 2.7, .7, 1.7]]) { mark(name, add(g, box(w, h, .3, .12), black, x, dy - 4.4, dz - 1.2, .35)); mark(name, add(g, tube([[x, dy - 4.3, dz - 1], [x, dy - 2.6, dz - .3], [x, dy - .8, dz]], .16), steel)); }
  if (gauges) for (const [i, c] of [[0, 0xff5a3c], [1, 0xffb52e], [2, 0xffb52e]]) add(g, cyl(.24, .24, .14, 16), M(c, 0, .4, { emissive: c, emissiveIntensity: .8 }), 2.8 + i * 1.2, dy + 1.5, dz - 1.45, H).userData.spot = 'gauges';
  mark('screen', add(g, box(4.4, 2.4, .3, .2), M(0x1d3a52, 0, .2, { emissive: 0x16405f, emissiveIntensity: .6 }), 0, dy + 1.4, dz - 1.4)); mark('wheel', add(g, new THREE.TorusGeometry(1.7, .22, 10, 36), black, 4, dy + .4, dz - 3, .3)); add(g, cyl(.35, .35, 2, 16), black, 4, dy + .3, dz - 2.2, H + .3);
  // The cabin filter: behind the glove box, in the passenger footwell or at the front trunk (places.js).
  { const q = spotOf('cabin'), up = q === 'frunk', x = up ? 0 : q === 'foot' ? -2.6 : -5, y = up ? nose - 1.4 : q === 'foot' ? dy - 5 : dy - 1.9, z = up ? ws[0] + 2.4 : dz + .1; g = part('cabin', up ? 0 : -10, 11, up ? 4 : 0);
    add(g, box(3.8, .7, 2.6, .15), M(0xf4f4ee, 0, .95), x, y, z); for (let i = -5; i <= 5; i++) add(g, box(.08, .1, 2.3, .02), M(0xbfc4bd, 0, .9), x + i * .32, y + .38, z); add(g, box(4.4, 1, .3, .15), M(0x4a4e54, 0, .8), x, y, z - 1.5); }
  g = part('key', 14, 5, 2); { const kx = W + 4.5, kz = ws[0] - 5; add(g, box(1.7, .5, 2.8, .24), M(0x202328, .1, .5), kx, .4, kz); for (const z of [-.7, 0, .7]) add(g, cyl(.32, .32, .12, 18), M(0xcfd4d8, .1, .5), kx, .7, kz + z); add(g, new THREE.TorusGeometry(.5, .1, 8, 24), steel, kx, .4, kz - 1.8, H); }

  root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
  // Wheels and brakes slide outwards instead of moving as one block.
  const slide = ex => { for (const id of ['tire', 'brake']) for (const c of parts[id].children) if (c.userData.side) { if (c.userData.x0 === undefined) c.userData.x0 = c.position.x; c.position.x = c.userData.x0 + c.userData.side * ex; } };
  return { root, parts, slide };
};
