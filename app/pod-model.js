// Our own drawing of a pod machine: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// Positions follow the manuals where they show them; pump, heater and board inside are only hinted at. Units are roughly centimetres. +Z is the front.
(function () {
  const others = window.buildMachine;
  window.buildMachine = (THREE, m) => m && m.pod ? build(THREE, m) : others(THREE, m);

  function build(THREE, m) {
    const parts = {}, root = new THREE.Group(), keep = window.Atlas.partsOf(m), H = Math.PI / 2;
    const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
    const cream = () => M(0xf3ead9, .05, .5), steel = () => M(0xc9ced2, .85, .28), dark = () => M(0x2a2725, .2, .6), brass = () => M(0xc58a3a, .8, .35), copper = () => M(0xb8623a, .8, .35), rubber = () => M(0x33302e, 0, .9), coffee = () => M(0x4b2a17, 0, .95), red = () => M(0xb8452f, .1, .45), hose = () => M(0xe9e6dd, 0, .4), clear = o => M(0x9fd3e6, 0, .1, { transparent: true, opacity: o }), water = () => M(0x3f9fc6, 0, .1, { transparent: true, opacity: .5 });
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d, r = .5) => {
      r = Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01);
      const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
      s.absarc(a, b, r, 0, H); s.absarc(-a, b, r, H, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
      const bev = Math.min(r * .4, .25), g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
      g.translate(0, 0, -d / 2 + bev); return g;
    };
    const cyl = (r1, r2, h, n = 36, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open), cone = (r, h) => new THREE.ConeGeometry(r, h, 20), half = r => new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, H, H);
    const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, r, 10);
    // W wide, deep to -B at the back and +F at the front, T tall. The head hangs over the mug from y = L up.
    const [W, B, F, T, L] = { k: m.tank ? [11.5, 14, 13, 29, 19] : m.slim ? [12, 18, 14, 30, 19.5] : [16, 14, 15, 31, 20], v: [14.5, 17, 15, 28, 17], o: [8.8, 16, 14, 20.5, 12] }[m.kind], x1 = W / 2, side = !!m.side, top = F - 6.4, sw = window.CoffeePlaces ? window.CoffeePlaces.at(m, 'power') : null;
    let g;

    // Housing: open on the right, so the inside can be seen
    g = part('shell', 0, 0, -18);
    add(g, box(W, 1.8, B + F, .8), cream(), 0, 1.6, (F - B) / 2);
    add(g, box(W, T - 4, .8, .3), cream(), 0, T / 2 + .4, -B + .4);
    add(g, box(.8, T - 4, B - 1, .3), cream(), -x1 + .4, T / 2 + .4, -B / 2 - .2);
    add(g, box(W, L - 3, .8, .3), cream(), 0, L / 2 + 1, 0);
    add(g, box(W, .8, F, .3), cream(), 0, L, F / 2); add(g, box(.8, T - L - 3, F - .4, .3), cream(), -x1 + .4, (T + L) / 2 - 1, F / 2);
    if (m.kind !== 'v') add(g, box(W, .8, B - 6.8, .3), cream(), 0, T - 1.6, -(B - 6.8) / 2);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, cyl(.9, 1, .9, 20), rubber(), x * (x1 - 1.6), .45, z > 0 ? F - 2 : -B + 2);

    // Water tank: at the back, or on the left of the larger machines
    g = part('tank', side ? -12 : 0, side ? 3 : 7, side ? 0 : -13);
    const tw = side ? 6 : W - 1.8, th = T - (side ? 6 : 8), td = side ? 17 : 5.4, tx = side ? -x1 - 3.4 : 0, tz = side ? -3 : -B + 3.7, ty = T - th / 2 - (side ? 1.5 : 0);
    if (m.kind === 'v') { add(g, cyl(4.8, 4.8, 21, 40), clear(.42), 0, 13.6, -B - 3.6); add(g, cyl(4.4, 4.4, 15, 40), water(), 0, 11, -B - 3.6); add(g, cyl(5, 5, .9, 40), dark(), 0, 24.4, -B - 3.6); add(g, cyl(5, 5, 1.4, 40), dark(), 0, 2.4, -B - 3.6); }
    else { add(g, box(tw, th, td, .8), clear(.42), tx, ty, tz); add(g, box(tw - .7, th * .68, td - .7, .6), water(), tx, ty - th * .14, tz); add(g, box(tw + .4, .9, td + .4, .4), dark(), tx, ty + th / 2 + .5, tz); add(g, box(tw * .45, .5, 1.2, .2), steel(), tx, ty + th / 2 + 1.1, tz); }

    // Pump and heater
    const iz = m.kind === 'v' ? -B + 6 : -B / 2 + 1.6;
    g = part('pump', 10, -2, -2);
    add(g, box(3.8, 3.8, 3.6, .4), M(0x4a4d52, .5, .5), .4, 5, iz); add(g, cyl(1.3, 1.3, 4.4), M(0xd9d3c4, .05, .6), .4, 5, iz, 0, 0, H); add(g, cyl(.6, .6, 2, 20), brass(), 3.4, 5, iz, 0, 0, H);
    add(g, tube([[-1.6, 5, iz], [-2.8, 4, iz - 1.4], [-1.8, 3.6, -B + 5]], .3), hose()); add(g, tube([[4.2, 5, iz], [4.6, 7, iz], [2, 9, iz]], .3), hose());
    g = part('boiler', 12, 5, -2);
    const hy = m.kind === 'o' ? 11.5 : 14;
    add(g, cyl(2.7, 2.7, m.kind === 'o' ? 5 : 8, 36), M(0xa9adb1, .7, .45), .6, hy, iz); for (const s of [-1, 1]) add(g, cyl(2.9, 2.9, .4, 36), steel(), .6, hy + s * 1.8, iz);
    for (const s of [-1, 1]) add(g, box(.5, 1, .15, .05), brass(), .6 + s, hy + (m.kind === 'o' ? 3 : 4.6), iz);
    add(g, tube([[.6, hy + 2, iz + 2.4], [1.2, T - 6, 0], [.4, T - 4.2, top - 3]], .32), copper());
    g = part('board', -9, 6, -4); add(g, box(.4, 6, 5, .1), M(0x2f6b4a, .1, .6), -x1 + 1.5, L - 3, -3.4); for (const [y, z, c] of [[1.4, -1.2, 0x222222], [-1.2, .8, 0x2b5fa8], [1.2, 1.2, 0xe9e4d6]]) add(g, box(.8, 1.4, 1.4, .08), M(c, .1, .6), -x1 + 2, L - 3 + y, -3.4 + z);

    // Pod holder, needles, handle, outlet
    if (m.kind === 'k') {
      const y = T - 6.4;
      g = part('pod', 0, -4, 13); add(g, cyl(3.5, 2.7, 5.4, 40, true), M(0x3b3835, .1, .6, { side: THREE.DoubleSide, transparent: true, opacity: .8 }), 0, y - .4, top); add(g, cyl(3.9, 3.9, .6, 40), dark(), 0, y + 2.2, top);
      add(g, cyl(2.7, 2, 4.4, 36), M(0xfffdf6, 0, .6), 0, y + .4, top); add(g, cyl(2.95, 2.95, .25, 36), steel(), 0, y + 2.75, top); add(g, cyl(2.3, .7, 2.6, 32), M(0x55504b, .1, .6), 0, y - 4.4, top); add(g, cyl(.6, .6, 1.6, 20), dark(), 0, y - 6.2, top);
      g = part('needle', 9, 0, 14); add(g, cone(.42, 2), steel(), 0, y + 4, top, Math.PI); add(g, cyl(1.1, 1.1, .5, 24), red(), 0, y + 5.1, top); add(g, cone(.42, 1.7), steel(), 1.1, y - 2, top); add(g, cyl(.9, .9, .4, 24), red(), 1.1, y - 2.9, top);
      g = part('lever', 0, 12, 4); add(g, box(W - 1, 2.4, F - .6, 1), dark(), 0, T - .4, F / 2 + .2); add(g, box(W - 3, 1, F - 3, .5), M(0x55504b, .1, .6), 0, T + 1.1, F / 2 - .4); if (sw === 'stripR') g.children.forEach(o => { o.scale.x = .72; o.position.x = -1.8; }); add(g, tube([[-x1 + 1, T - .2, F - 3], [-x1 + 1, T, F + 1.4], [0, T, F + 2.8], [x1 - 1, T, F + 1.4], [x1 - 1, T - .2, F - 3]], .75), steel());
    } else if (m.kind === 'v') {
      g = part('pod', 0, 3, 14); add(g, cyl(5, 4.6, 4.4, 44, true), M(0x3b3835, .1, .6, { side: THREE.DoubleSide, transparent: true, opacity: .75 }), 0, 22.4, 6); add(g, half(3.7), M(0xb97a3e, .5, .4), 0, 23.4, 6).scale.set(1, .85, 1); add(g, cyl(4.1, 4.1, .3, 44), steel(), 0, 23.5, 6); add(g, cyl(1.1, 1.1, 2, 24), dark(), 0, 18.9, 6);
      g = part('lever', 0, 13, 4); add(g, cyl(6.9, 7.2, 3.2, 48), cream(), 0, 27.2, 6); add(g, new THREE.SphereGeometry(6.9, 40, 12, 0, Math.PI * 2, 0, H), cream(), 0, 28.7, 6).scale.set(1, .3, 1); add(g, box(2.2, 1.5, 6, .6), steel(), 0, 30.6, 11); add(g, cyl(2.4, 2.4, .9, 36), dark(), 0, 30.8, 6);
      g = part('spout', 0, -3, 15); add(g, box(4, 3, 4, .8), dark(), 0, 17.6, F - 2.6); add(g, cyl(.8, .6, 2, 20), steel(), 0, 15.2, F - 2.4);
      g = part('used', 0, -2, 12); add(g, box(W - 2.6, 9.4, 6.4, .8), M(0x3b3835, .1, .6, { transparent: true, opacity: .6 }), 0, 8, 3.6); for (let i = 0; i < 4; i++) add(g, half(2.2), M(0xb97a3e, .5, .4), -2.4 + i % 2 * 4.8, 6 + (i >> 1) * 3.4, 3.8, .3 * i, 0, .2).scale.set(1, .8, 1);
    } else {
      const y = T - 5.2;
      g = part('pod', 0, 5, 8); add(g, cyl(2.4, 2.4, 6.4, 36, true), M(0x3b3835, .1, .6, { side: THREE.DoubleSide, transparent: true, opacity: .7 }), 0, y, 2.6, H); add(g, cyl(1.9, 1.2, 3.4, 36), M(0xb97a3e, .5, .4), 0, y, 2.4, -H); add(g, cyl(2.2, 2.2, .2, 36), steel(), 0, y, 4.1, H);
      g = part('lever', 0, 11, 3); add(g, box(W - .4, 1.4, 15, .6), dark(), 0, T - .3, 1.4); add(g, box(W - 3, .7, 6, .3), steel(), 0, T + .6, F - 7); for (const s of [-1, 1]) add(g, cyl(.8, .8, 1, 24), steel(), s * (x1 - .6), T - 1.4, -3.6, 0, 0, H);
      g = part('spout', 0, 0, 13); add(g, box(3.4, 3, 4.6, .7), dark(), 0, y - 2.4, F - 4); add(g, cyl(.7, .5, 1.6, 20), steel(), 0, y - 4.6, F - 3);
      g = part('used', 0, -3, 11); add(g, box(W - 1.8, 6.6, 6, .6), M(0x3b3835, .1, .6, { transparent: true, opacity: .6 }), 0, 6.4, 3.6); for (let i = 0; i < 5; i++) add(g, cyl(1.5, 1, 2.2, 28), M([0xb97a3e, 0x8d4e2a, 0x5f7d62][i % 3], .5, .4), -1.8 + i % 3 * 1.8, 4.7 + (i / 3 | 0) * 2.4, 2.4 + i % 2 * 2, .5 * i, 0, .4);
    }

    // Buttons, lights or a screen
    g = part('panel', 0, m.kind === 'k' ? 19 : m.kind === 'v' ? 20 : 9, m.kind === 'k' ? 4 : m.kind === 'v' ? 6 : 14);
    const key = (x, y, z, r = .75, rx = H, on) => add(g, cyl(r, r, .5, 28), on ? M(0xffc65a, 0, .4, { emissive: 0xffa520, emissiveIntensity: .9 }) : M(0xf7f1e4, .1, .4), x, y, z, rx);
    if (m.kind === 'k') {
      // All controls are on top: a row beside the handle, or on the lid itself.
      const y = T + 1.9, on = (x, z, r = .8) => { add(g, cyl(r, r, .6, 28), M(0xc2351f, 0, .4), x, y + .4, z).userData.spot = 'mains'; };
      if (sw === 'stripR') { add(g, box(3, .7, 12, .3), red(), x1 - 1.6, y - .2, F / 2 - .4); on(x1 - 1.6, 2); for (let i = 0; i < 4; i++) key(x1 - 1.6, y + .3, 4.6 + i * 2.1, .8, 0); }
      else {
        add(g, box(W - 3.4, .7, 9.6, .3), red(), 0, y - .2, 5.8);
        if (m.screen || sw === 'lid') { add(g, box(6, .4, 2.6, .2), dark(), 0, y + .2, 4); add(g, box(5.2, .1, 1.9, .05), M(0x9fe3ea, 0, .4, { emissive: 0x2aa7b5, emissiveIntensity: .5 }), 0, y + .45, 4); }
        if (sw === 'lid') { on(0, 1.8, .7); for (let i = 0; i < 6; i++) key(-3 + i % 3 * 3, y + .3, 7 + (i / 3 | 0) * 2.1, .85, 0); }
        else { key(0, y + .3, m.screen ? 8 : 6.4, 1.9, 0); if (sw === 'lidR') on(W / 2 - 2.9, 2.1, .65); if (!m.screen) for (let i = 0; i < (m.keys || 2) - 2; i++) key(-2.4 + i * 2.4, y + .3, 9.6, .6, 0); }
      }
    } else if (m.kind === 'v') { add(g, cyl(1.9, 1.9, .5, 36), red(), 0, 31.4, 5.2); key(0, 31.8, 5.2, 1.3, 0); }
    else { add(g, box(6.4, .7, 3.6, .3), red(), 0, T + .3, -8); key(-1.5, T + .8, -8, 1, 0, true); key(1.5, T + .8, -8, 1.3, 0); }

    // The jug side of the K-Duo and the separate milk frother of the K-Café stand to the right of the machine. Our own simple shapes.
    if (keep.includes('carafe')) {
      const X = x1 + 9; g = part('carafe', 12, 0, 6);
      add(g, box(15, 2, 17, .6), dark(), X, 1.4, 4); add(g, cyl(6, 6, .5, 40), steel(), X, 2.7, 4); add(g, cyl(5.4, 6.2, 11, 40, true), clear(.35), X, 8.6, 4); add(g, cyl(5.8, 6, 6, 40), coffee(), X, 6.2, 4); add(g, cyl(4.6, 5.2, 1, 40), dark(), X, 14.6, 4);
      add(g, tube([[X + 5.4, 13, 4], [X + 9, 12, 4], [X + 8.6, 6, 4], [X + 5.9, 5, 4]], .5), dark()); add(g, box(14, 6, 15, .8), cream(), X, 21, 4); add(g, cyl(4.8, 3, 4, 36), dark(), X, 17.2, 4);
    }
    if (keep.includes('frother')) {
      const X = x1 + 7.5; g = part('frother', 12, 2, 6);
      add(g, cyl(5.4, 5.8, 1.8, 40), dark(), X, 1.2, 5); add(g, cyl(4.4, 4.4, 12, 40, true), steel(), X, 8.2, 5); add(g, cyl(4.1, 4.1, 5, 40), M(0xfffdf6, 0, .6), X, 5.4, 5); add(g, cyl(4.6, 4.6, .8, 40), clear(.5), X, 14.6, 5); add(g, cyl(.2, .2, 8, 12), steel(), X, 7.5, 5); add(g, cyl(1.5, 1.5, .4, 24), steel(), X, 8.6, 5);
      add(g, tube([[X + 4.4, 12, 5], [X + 7.4, 11, 5], [X + 7.2, 6, 5], [X + 4.4, 5, 5]], .45), dark());
    }

    // Drip tray, cord
    g = part('tray', 0, -4, 13); const tl = F - 1.6;
    add(g, box(W - 1.6, 1.8, tl, .6), dark(), 0, 3.4, F / 2 + .8); add(g, box(W - 2.6, .3, tl - 1, .12), steel(), 0, 4.4, F / 2 + .8);
    const slot = M(0x1b1918, 0, .9), ns = Math.floor((W - 4) / 2 / 1.1); for (let i = -ns; i <= ns; i++) add(g, box(.42, .12, tl - 2.4, .05), slot, i * 1.1, 4.58, F / 2 + .8);
    g = part('power', 7, -3, -15); const px = x1 - 2, pz = m.kind === 'v' ? -B - 1 : -B;
    add(g, box(2.6, 2.2, .9, .3), dark(), px, 4.4, pz - .4); add(g, tube([[px, 4.4, pz - .8], [px + 2.4, 3, pz - 3], [px + 3, .7, pz - 6], [px - 2, .5, pz - 8], [px - 6, .5, pz - 8]], .35), dark()); add(g, box(2.4, 1.6, 2, .3), dark(), px - 7, .9, pz - 8).userData.spot = 'plug'; for (const s of [-.45, .45]) add(g, box(1.2, .2, .4, .05), brass(), px - 8.7, .9, pz - 8 + s);

    for (const id in parts) if (!keep.includes(id)) { root.remove(parts[id]); delete parts[id]; }
    root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  }
})();
