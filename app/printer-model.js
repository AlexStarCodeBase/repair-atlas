// Our own drawing of a 3D printer: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// Two layouts: 'open' (the bed slides back and forth, the tool head hangs on a beam; one column, or two) and 'box' (closed, the bed goes down).
// The tool head is drawn larger than life, because that is where most of the trouble is. Units are roughly centimetres. +Z is the front.
(function () {
  window.buildPrinter = function (THREE, m) {
    m = m || { shape: 'box' };
    const parts = {}, root = new THREE.Group(), keep = window.PrinterAtlas.partsOf(m.id ? m : null), H = Math.PI / 2, boxed = m.shape === 'box';
    const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
    const shell = () => M(0xe9edf0, .05, .5), steel = () => M(0xc9ced2, .85, .28), dark = () => M(0x2b3238, .2, .6), grey = () => M(0x7d8b94, .3, .5), brass = () => M(0xc58a3a, .8, .35), rubber = () => M(0x33302e, 0, .9), plastic = () => M(0x1f7fd1, .05, .45), hose = () => M(0xf2f4f5, 0, .35), clear = o => M(0x9fd3e6, 0, .1, { transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d, r = .5) => {
      r = Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01);
      const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
      s.absarc(a, b, r, 0, H); s.absarc(-a, b, r, H, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
      const bev = Math.min(r * .4, .25), g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
      g.translate(0, 0, -d / 2 + bev); return g;
    };
    const cyl = (r1, r2, h, n = 32, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open), ring = (r, t) => new THREE.TorusGeometry(r, t, 12, 44), tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 44, r, 10);
    let g;

    // Tool head, with the tip of its nozzle at x, y, z. Left open at the front, so that the gear and the hotend can be seen.
    const toolhead = (x, y, z) => {
      g = part('head', boxed ? -13 : 0, boxed ? 7 : 11, 4);
      add(g, box(8.4, 10, .7, .3), shell(), x, y + 7.4, z - 3); for (const s of [-1, 1]) add(g, box(.7, 10, 6, .3), shell(), x + s * 3.9, y + 7.4, z - .2);
      add(g, box(8.4, .8, 6.4, .35), shell(), x, y + 12.6, z - .1); add(g, cyl(.75, .75, .9, 20), dark(), x, y + 13.3, z);
      g = part('extruder', boxed ? -7 : 0, boxed ? 12 : 17, 10);
      add(g, box(5.6, 3.6, 1.6, .4), dark(), x, y + 9.8, z - 1.4); add(g, cyl(1.7, 1.7, 1, 14), steel(), x - 1.75, y + 9.8, z + .1, H); add(g, cyl(1.2, 1.2, 1.1, 12), brass(), x + 1.3, y + 9.8, z + .1, H); for (const s of [-1.75, 1.3]) add(g, cyl(.4, .4, 1.5, 16), dark(), x + s, y + 9.8, z + .2, H);
      g = part('hotend', boxed ? 9 : 10, boxed ? 8 : 9, 9);
      add(g, cyl(.5, .5, 5, 20), steel(), x, y + 5.4, z); for (let i = 0; i < 6; i++) add(g, cyl(1.5, 1.5, .3, 32), steel(), x, y + 4.8 + i * .62, z); add(g, box(3.4, 1.6, 2.4, .25), M(0xb9674a, .6, .4), x, y + 2.7, z); add(g, tube([[x + 1.6, y + 2.8, z - .6], [x + 2.7, y + 4, z - 1], [x + 2.6, y + 8, z - 1.6]], .16), M(0xc23b2a, 0, .5));
      g = part('nozzle', boxed ? 7 : 9, boxed ? 2 : 1, 12);
      add(g, cyl(.85, .85, .9, 6), brass(), x, y + 1.45, z); add(g, cyl(.8, .18, 1.1, 24), brass(), x, y + .5, z);
      g = part('fan', boxed ? -3 : -9, boxed ? 6 : 4, 15);
      add(g, ring(2, .32), dark(), x - 1.2, y + 5.4, z + 2.9); add(g, cyl(.6, .6, .6, 20), dark(), x - 1.2, y + 5.4, z + 2.9, H); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(g, box(1.5, .5, .12, .05), grey(), x - 1.2 + Math.cos(a) * 1.15, y + 5.4 + Math.sin(a) * 1.15, z + 2.9, .5, 0, a); }
      add(g, box(3, 2, .7, .2), dark(), x - 1.4, y + 2.4, z + 2.7, .35);
    };
    const reel = (x, y, z, side) => { const rx = side ? 0 : H, ry = side ? 0 : 0, rz = side ? H : 0; for (const s of [-1, 1]) add(g, cyl(5.4, 5.4, .4, 48), M(0x3a444b, .1, .5), x + (side ? s * 1.9 : 0), y, z + (side ? 0 : s * 1.9), rx, ry, rz); add(g, cyl(4.6, 4.6, 3.4, 48), plastic(), x, y, z, rx, ry, rz); add(g, cyl(1.5, 1.5, 4.4, 32), shell(), x, y, z, rx, ry, rz); };
    const display = (x, y, z, tilt) => { g = part('screen', 6, 3, 12); const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.x = tilt; g.add(o); add(o, box(8, 5, .9, .5), dark()); add(o, box(6.8, 3.9, .2, .2), M(0x9fe3ea, 0, .4, { emissive: 0x2aa7b5, emissiveIntensity: .5 }), 0, 0, .5); add(o, box(2.6, 1.5, .12, .1), M(0xffffff, 0, .4), -1.7, .6, .62); for (let i = 0; i < 3; i++) add(o, box(2.2, .32, .12, .05), M(0x1c5f7a, 0, .4), 1.6, 1.1 - i * .8, .62); };
    // A half-finished print, so that it is plain what the plate is for.
    const plateAt = (y, z, w) => { g = part('plate', 0, boxed ? 1 : 5, boxed ? 15 : 13); add(g, box(w, .35, w, .15), M(0x4b545b, .3, .75), 0, y, z); add(g, box(3.6, .35, 1.5, .1), M(0x4b545b, .3, .75), 0, y, z + w / 2 + .5); };
    const print = (x, y, z, n) => { for (let i = 0; i < n; i++) add(g, box(5.4, .5, 5.4, .12), i % 2 ? plastic() : M(0x3a93df, .05, .45), x, y + .25 + i * .5, z); };
    const cord = (x, y, z) => { g = part('power', 6, -2, -13); add(g, box(4.4, 3, .9, .3), dark(), x, y, z - .3); add(g, box(1.3, 1.9, .5, .15), M(0xb8332a, .1, .45), x - 1.1, y, z - .8).userData.spot = 'mains'; add(g, tube([[x + 1, y, z - .8], [x + 1.6, y - 1, z - 3], [x + .6, .6, z - 5], [x - 5, .45, z - 6]], .38), rubber()); add(g, box(2.6, 1.7, 2.1, .3), rubber(), x - 6, .85, z - 6).userData.spot = 'plug'; for (const s of [-.45, .45]) add(g, box(1.3, .2, .4, .05), brass(), x - 7.8, .85, z - 6 + s); };

    if (!boxed) {
      const one = !!m.arm, W = one ? 24 : 30, D = 26, T = one ? 30 : 33, X = W / 2 - 2.2, bw = one ? 15 : 18, y0 = 7.4, cz = -3, by = y0 + 13.6;
      g = part('frame', 0, -5, 0);
      add(g, box(W, 3.6, D, 1), shell(), 0, 2.4, 0); add(g, box(6, .5, D - 1, .2), grey(), 0, 4.4, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) add(g, cyl(1, 1.1, .7, 20), rubber(), x * (W / 2 - 2.4), .35, z * (D / 2 - 2.4));
      for (const s of one ? [-1] : [-1, 1]) add(g, box(3, T - 4, 3, .5), shell(), s * X, T / 2 + 2, cz - 3.2);
      if (!one) add(g, box(W - 1.4, 2, 3, .5), shell(), 0, T + .6, cz - 3.2);
      g = part('zaxis', one ? -12 : -11, 5, -3);
      for (const s of one ? [-1] : [-1, 1]) { add(g, cyl(.42, .42, T - 6, 16), steel(), s * X, T / 2 + 2.2, cz - 1.2); add(g, box(3.6, 3.4, 3, .5), dark(), s * X, by, cz - 1); add(g, box(2.6, 1.8, 2.4, .3), dark(), s * X, 5, cz - 1.2); }
      g = part('belts', 0, one ? 8 : 9, -6);
      const l = one ? W - 1 : X * 2; add(g, box(l, 1.5, 1.3, .3), steel(), one ? .8 : 0, by, cz - .6); for (const s of [-.5, .5]) add(g, box(l - 1.5, .1, .7, .04), rubber(), one ? .8 : 0, by + s * 1.9, cz + .1); add(g, cyl(.95, .95, .9, 24), dark(), (one ? .8 : 0) + l / 2 - .9, by, cz + .1); add(g, box(.7, .12, D - 3, .05), rubber(), 1.8, 4.85, 0);
      g = part('bed', 0, 0, 9); add(g, box(bw + .6, .9, bw + .6, .3), M(0x9aa5ad, .6, .45), 0, y0 - 1, 2); add(g, box(5, 1, 9, .3), dark(), 0, y0 - 1.9, 2); add(g, tube([[2.6, y0 - 1.2, 2 - bw / 2], [3.4, y0 - 2, -bw / 2 - .6], [3.2, 4.4, -bw / 2 - 1.4]], .3), rubber());
      plateAt(y0 - .3, 2, bw); print(3, y0 - .1, 1.6, 5);
      const hx = one ? 2.4 : 1.6; toolhead(hx, y0 + 2.4, cz + 4);
      g = part('spool', one ? 12 : 0, 11, one ? -2 : -10);
      const sx = one ? -X + .4 : 7, sy = T + (one ? 6 : 7.6), sz = cz - 3.2; add(g, cyl(.8, .8, 5.4, 20), dark(), sx, sy, sz, H); add(g, box(1.2, one ? 5 : 6, 1, .2), dark(), sx, sy - (one ? 2.8 : 3.2), sz - 2.6); reel(sx, sy, sz);
      g = part('tube', one ? 5 : -5, 15, -4); add(g, tube([[sx + 4.4, sy + 1.6, sz + .6], [sx + (one ? 8.5 : 3.6), sy + 3.6, sz + 2], [hx + (one ? 1.6 : -3), y0 + 21, cz + 3.4], [hx, y0 + 16.4, cz + 4]], .36), hose());
      display(one ? 6.4 : 10, 5, D / 2 + .9, -.5);
      cord(one ? 6 : 9, 2.7, -D / 2);
    } else {
      const W = 28, D = 26, T = 35, a = W / 2, d = D / 2, top = T - 5, bw = 18, py = 15.6, dk = m.dark;
      const panel = () => dk ? M(0x59646c, .15, .5) : shell();
      // Closed on the left and at the back, open on the right, so that the inside can be seen.
      g = part('frame', -4, -6, -9);
      add(g, box(W, 3.4, D, .8), panel(), 0, 2.2, 0); add(g, box(W, T - 2, .8, .3), panel(), 0, T / 2 + .6, -d + .4); add(g, box(.8, T - 2, D, .3), panel(), -a + .4, T / 2 + .6, 0);
      for (const [x, z] of [[1, 1], [1, -1], [-1, 1]]) add(g, box(1.5, T - 2, 1.5, .4), panel(), x * (a - .75), T / 2 + .6, z * (d - .75)); add(g, box(W, 1.6, 1.4, .4), panel(), 0, T - .6, d - .7); add(g, box(1.4, 1.6, D, .4), panel(), a - .7, T - .6, 0);
      for (const x of [-1, 1]) for (const z of [-1, 1]) add(g, cyl(1, 1.1, .7, 20), rubber(), x * (a - 2.2), .35, z * (d - 2.2));
      g = part('zaxis', 12, -4, -5); for (const [x, z] of [[-9.6, 7], [9.6, 7], [0, -9.4]]) { add(g, cyl(.42, .42, top - 6, 16), steel(), x, top / 2 + 1.6, z); add(g, cyl(1, 1, 1.4, 20), dark(), x, 4.8, z); }
      g = part('belts', 0, 11, -4); for (const s of [-1, 1]) add(g, cyl(.45, .45, D - 4, 16), steel(), s * (a - 2.6), top, 0, H); add(g, box(W - 6, 1.1, 1.1, .2), steel(), 0, top, -1.4);
      for (const s of [-1, 1]) add(g, box(.7, .1, D - 5, .04), rubber(), s * (a - 3.9), top + 1, 0); for (const z of [-1, 1]) add(g, box(W - 8, .1, .7, .04), rubber(), 0, top + 1, z * (d - 2.6)); for (const x of [-1, 1]) for (const z of [-1, 1]) add(g, cyl(.8, .8, .8, 24), dark(), x * (a - 3.9), top + 1, z * (d - 2.6));
      g = part('bed', 0, -6, 10); add(g, box(bw + .6, 1, bw + .6, .3), M(0x9aa5ad, .6, .45), 0, py - .9, 0); for (const s of [-1, 1]) add(g, box(1.6, 1, bw, .3), dark(), s * 6, py - 1.9, 0);
      plateAt(py - .2, 0, bw); print(-2, py, 1.4, 4);
      toolhead(-2, py + 2.2, 1.6);
      g = part('spool', 0, 4, -14); const sz = -d - 3.6, sy = 21; add(g, cyl(.9, .9, 6, 20), dark(), -4, sy, sz + .4, H); reel(-4, sy, sz);
      g = part('tube', 0, 14, -9); add(g, tube([[-8, sy + 2.6, sz], [-9.4, sy + 9, sz], [-7, T - 1.6, -d + 1.6], [-3.2, T - .6, -3], [-2, py + 16, 1.6]], .36), hose());
      display(-a + 5.4, T + 1.6, d - 1, -.35);
      cord(8, 5.4, -d);
      g = part('door', 0, 0, 20); const w = W - 3.4, h = T - 6.4; add(g, box(w, h, .4, .15), clear(.22), 0, h / 2 + 4.2, d + .3); for (const s of [-1, 1]) add(g, box(.6, h, .7, .2), dark(), s * (w / 2 - .3), h / 2 + 4.2, d + .3); for (const y of [4.5, h + 3.9]) add(g, box(w, .6, .7, .2), dark(), 0, y, d + .3); add(g, box(.9, 4.6, 1.1, .3), steel(), w / 2 - 1.6, h / 2 + 4.2, d + 1);
      g = part('lid', 0, 17, 0); add(g, box(W - 1, .5, D - 1, .2), clear(.26), 0, T + .5, 0); for (const s of [-1, 1]) { add(g, box(W - .6, .7, .8, .2), dark(), 0, T + .5, s * (d - .8)); add(g, box(.8, .7, D - .6, .2), dark(), s * (a - .8), T + .5, 0); }
    }
    for (const id in parts) if (!keep.includes(id)) { root.remove(parts[id]); delete parts[id]; }
    root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
