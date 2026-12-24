// Our own drawing of a bean-to-cup machine: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// Positions follow the manuals where they say so (hopper on top, spout in front, grounds container behind the drip tray); pipes inside are only hinted at.
// Units are roughly centimetres. +Z is the front. model.js draws the machines with a handle; this takes over only for the others.
(function () {
  const semi = window.buildMachine;
  window.buildMachine = (THREE, m) => m && m.bean ? build(THREE, m) : semi(THREE, m);

  function build(THREE, m) {
    const parts = {}, root = new THREE.Group(), keep = window.Atlas.partsOf(m), H = Math.PI / 2;
    // Where this machine has the parts people touch (coffee-places.js). With the tank at the front right, what is inside stands further left.
    const spot = part => window.CoffeePlaces ? window.CoffeePlaces.at(m, part) : null, front = spot('tank') === 'right', sw = spot('power'), hand = spot('milk') === 'L' ? -1 : 1, inner = front ? -3.6 : 0;
    const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
    const cream = () => M(0xf3ead9, .05, .5), steel = () => M(0xc9ced2, .85, .28), dark = () => M(0x2a2725, .2, .6), brass = () => M(0xc58a3a, .8, .35), copper = () => M(0xb8623a, .8, .35), rubber = () => M(0x33302e, 0, .9), coffee = () => M(0x4b2a17, 0, .95), red = () => M(0xb8452f, .1, .45), clear = o => M(0x9fd3e6, 0, .1, { transparent: true, opacity: o });
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d, r = .5) => {
      r = Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01);
      const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
      s.absarc(a, b, r, 0, H); s.absarc(-a, b, r, H, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
      const bev = Math.min(r * .4, .25), g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
      g.translate(0, 0, -d / 2 + bev); return g;
    };
    const cyl = (r1, r2, h, n = 36, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
    const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, r, 10), hose = () => M(0xe9e6dd, 0, .4);
    let g;

    // Housing: open on the right, where the service door is, so the brew group can be seen
    g = part('shell', 0, 0, -20);
    add(g, box(26, 2, 40, .8), cream(), 0, 1.8, 0);
    add(g, box(26, 32, .8, .3), cream(), 0, 18.6, -19.4);
    add(g, box(.8, 32, 28, .3), cream(), -12.6, 18.6, -5.4);
    add(g, box(.8, 32, 5, .3), cream(), 12.6, 18.6, -17); add(g, box(.8, 6.5, 23, .3), cream(), 12.6, 31.4, -3);
    add(g, box(26, 1, 28.6, .4), cream(), 0, 35, -5.4);
    for (const [x, z] of [[-11, -17], [11, -17], [-11, 17], [11, 17]]) add(g, cyl(1.1, 1.3, 1, 20), rubber(), x, .4, z);

    // Water tank: lifted out at the left, or pulled out at the front right
    if (front) {
      g = part('tank', 9, 0, 17);
      add(g, box(4.4, 21, 25.6, .8), clear(.42), 10.2, 14.6, -3.8); add(g, box(3.7, 14, 24.8, .6), M(0x3f9fc6, 0, .1, { transparent: true, opacity: .5 }), 10.2, 11.6, -3.8);
      add(g, box(4.8, .9, 26, .4), dark(), 10.2, 25.6, -3.8); add(g, box(4.6, 21.4, .7, .3), cream(), 10.2, 14.6, 9.2); add(g, box(.7, 5, .5, .2), dark(), 8.9, 18, 9.7);
      add(g, cyl(1.4, 1.4, 4.6, 28), M(0x5fb3a6, 0, .5), 10.2, 7, -13);
    } else {
      g = part('tank', -15, 4, 0);
      add(g, box(6.4, 23, 18, .8), clear(.42), -8.6, 15.4, -8.6);
      add(g, box(5.7, 16, 17.2, .6), M(0x3f9fc6, 0, .1, { transparent: true, opacity: .5 }), -8.6, 12, -8.6);
      add(g, box(6.8, .9, 18.4, .4), dark(), -8.6, 27.3, -8.6); add(g, box(1.6, 1, 5, .3), dark(), -8.6, 28.2, -8.6);
      add(g, cyl(1.5, 1.5, 5, 28), M(0x5fb3a6, 0, .5), -8.6, 7, -12);
    }

    // Bean hopper, burrs, and the knob that sets the grind
    g = part('grinder', 0, 13, -3);
    add(g, box(13, 5.4, 11, 1.2), M(0xd9c9b4, 0, .1, { transparent: true, opacity: .4 }), -3.4, 38.2, -8.4).userData.spot = 'hopper';
    add(g, box(11.4, 3, 9.4, 1), coffee(), -3.4, 37.2, -8.4);
    for (let i = 0; i < 26; i++) { const b = add(g, new THREE.SphereGeometry(.62, 12, 8), coffee(), -8.4 + i * 2.7 % 10, 38.9, -12 + i * 1.9 % 7.4, 0, i, .4); b.scale.set(1, .6, 1.5); }
    add(g, box(13.4, .7, 11.4, .5), dark(), -3.4, 41.3, -8.4);
    add(g, cyl(1.5, 1.6, 1.3, 14), red(), -.2, 39.6, -5.4); add(g, box(.3, .3, 1.5, .05), M(0xfffdf6), -.2, 40.35, -5.4);
    add(g, cyl(3.4, 3.4, 1.5, 40), steel(), -1, 33, -8.4); add(g, cyl(3, 3, 1.2, 24), brass(), -1, 31.5, -8.4); add(g, cyl(3, 2, 1.6, 24), steel(), -1, 30, -8.4); add(g, cyl(2, 2, 3.4, 28), dark(), -1, 27.6, -8.4);

    // Opening for ready-ground coffee and the duct that leads to the brew group
    g = part('chute', 11, 10, -2);
    add(g, box(4.6, .8, 5.6, .3), dark(), 7.4, 36, -8.4); add(g, box(3.4, .3, 1, .1), steel(), 7.4, 36.5, -6.4);
    add(g, tube([[7.4, 35, -8.4], [7.2, 31, -8], [6.6, 27.4, -6.6]], 1.25), M(0x55504b, .1, .6));
    add(g, tube([[1.4, 29.6, -8.4], [3.6, 28.6, -8], [6, 27.6, -7]], .95), M(0x55504b, .1, .6));

    // Brew group: frame, piston, filter and grip. On most of these machines it slides out at the side.
    g = part('brewer', front ? 21 : 17, 0, front ? -8 : 2);
    add(g, box(7.6, 14, 1, .5), dark(), 6.6, 18.4, -10.6); add(g, box(7.6, 14, 1, .5), dark(), 6.6, 18.4, -1.8);
    add(g, box(7.6, 1.6, 9.6, .4), dark(), 6.6, 11.6, -6.2);
    add(g, cyl(3.1, 3.1, 6.6, 40, true), M(0xe0b52d, .05, .5, { side: THREE.DoubleSide }), 6.6, 21.6, -6.2);
    add(g, cyl(2.8, 2.8, 1.6, 40), coffee(), 6.6, 20.8, -6.2); add(g, cyl(2.9, 2.9, .5, 40), steel(), 6.6, 25.2, -6.2); add(g, cyl(2.2, 2.2, 2.4, 32), M(0x8c9298, .2, .5), 6.6, 26.4, -6.2);
    add(g, cyl(1.1, 1.1, 6.4, 24), M(0x8c9298, .2, .5), 6.6, 15.8, -6.2);
    if (!m.fixed) { add(g, box(.9, 3.2, 5.4, .4), red(), 11, 21, -6.2); add(g, box(.5, 1.2, 2.6, .2), M(0xfffdf6), 11.5, 21, -6.2); add(g, box(1, .8, 8, .3), steel(), 10.6, 13, -6.2); }

    if (inner) for (const id of ['grinder', 'chute', 'brewer']) parts[id].children.forEach(o => { o.position.x += inner; });

    // Pump
    g = part('pump', 0, -3, -14);
    add(g, box(4.4, 4.4, 4, .4), M(0x4a4d52, .5, .5), 0, 6.2, -14.6); add(g, cyl(1.6, 1.6, 5), M(0xd9d3c4, .05, .6), 0, 6.2, -14.6, 0, 0, H); add(g, cyl(.7, .7, 2.6, 20), brass(), 3.6, 6.2, -14.6, 0, 0, H);
    add(g, tube([[4.8, 6.2, -14.6], [6, 8, -15.6], [4.6, 13, -16], [2.4, 16, -15.4]], .3), hose()); add(g, tube([[-2.6, 6.2, -14.6], [-5, 5, -14], [-7.4, 4, -12.6]], .3), hose());

    // Heater
    g = part('boiler', 0, 8, -14);
    add(g, box(7, 6.4, 4.6, .7), M(0xa9adb1, .7, .45), .4, 19.4, -15.6); for (let i = -2; i <= 2; i++) add(g, box(.3, 5.4, 5, .1), steel(), .4 + i * 1.3, 19.4, -15.6);
    for (const s of [-1.4, 1.4]) { add(g, cyl(.35, .35, 1.4, 12), M(0xf4f1ea, 0, .4), .4 + s, 23.2, -15.6); add(g, box(.5, .9, .15, .05), steel(), .4 + s, 24.2, -15.6); }
    add(g, tube([[4, 20.4, -15.4], [6.4, 24, -14], [6.6, 28.2, -10], [6.6, 28, -6.6]], .32), copper());

    // Control board
    g = part('board', -4, 12, -16);
    add(g, box(8, 6, .4, .1), M(0x2f6b4a, .1, .6), -2.6, 28.4, -17.6);
    for (const [x, y, w, h, c] of [[-4.6, 29.6, 1.6, 1.6, 0x222222], [-1.6, 29.4, 2, 1.2, 0x2b5fa8], [.2, 27.2, 1, 1.4, 0xe9e4d6], [-3.4, 27, 2.2, .9, 0x222222]]) add(g, box(w, h, .9, .08), M(c, .1, .6), x, y, -17);

    // Front: panel with buttons or a screen
    g = part('panel', 0, 7, 14);
    add(g, box(26, 9, 1.4, .6), red(), 0, 30.4, 9.4); add(g, box(26, 1, 5, .4), red(), 0, 34.6, 7);
    const face = 10.25, glass = (x, y, w, h) => { add(g, box(w, h, .4, .3), dark(), x, y, face); add(g, box(w - .8, h - .8, .1, .15), M(0x9fe3ea, 0, .4, { emissive: 0x2aa7b5, emissiveIntensity: .5 }), x, y, face + .22); }, key = (x, y, r = .95) => add(g, cyl(r, r, .5, 28), M(0xf7f1e4, .1, .4), x, y, face, H), lamp = (x, y, on) => add(g, cyl(.3, .3, .3, 16), M(on ? 0xffc65a : 0x5b1b13, 0, .4, on ? { emissive: 0xffa520, emissiveIntensity: .9 } : {}), x, y, face + .05, H);
    if (['dinamica', 'jurae8', 'magenta'].includes(m.specs[0])) { glass(0, 30.6, m.specs[0] === 'dinamica' ? 8 : 10, 5.6); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) key(s * (7.4 + i % 2 * 3), 32.6 - i * 2.2, .85); }
    else { for (let i = 0; i < 5; i++) key(-9.2 + i * 3.2, 31.2, 1.1); for (let i = 0; i < 4; i++) lamp((m.dial ? -4 : -9.2) + i * 1.6, 28.2, i === 1); if (sw !== 'last') key(9.6, 30.4, 1.5); }
    if (m.dial) { add(g, cyl(1.7, 1.8, 1.6, 36), dark(), hand * 10.4, 27.9, 10.6, H); add(g, box(.3, 1.4, .2, .05), M(0xf7f1e4), hand * 10.4, 28.3, 11.5); }
    // The power button is red, where this machine has it.
    const on = (x, y, z, rx) => { add(g, cyl(1.15, 1.15, .7, 28), M(0xc2351f, 0, .4), x, y, z, rx).userData.spot = 'mains'; };
    if (sw === 'first') on(-9.2, 31.2, face + .1, H); else if (sw === 'last') on(9.6, 32.2, face + .1, H); else if (sw === 'topR') on(9.6, 35.3, 5.6, 0); else if (sw === 'both') on(0, 35.3, 7, 0);

    // Coffee spout, sliding up and down on the front
    g = part('spout', 0, 2, 13);
    add(g, box(6, 7.4, 1.4, .4), dark(), 0, 22.6, 9.2); add(g, box(5.4, 4, 4.4, .8), steel(), 0, 20.6, 12);
    for (const s of [-1, 1]) add(g, cyl(.62, .45, 2.2, 20), dark(), s * 1.2, 17.8, 12.4);
    add(g, box(26, 21, .6, .25), cream(), 0, 15.4, 8.2).userData.back = 1;

    // Milk: a frother on a pipe, or a container plugged into the front
    g = part('milk', hand * (m.milk === 'wand' ? 9 : 10), 0, 13);
    if (m.milk === 'wand') { add(g, new THREE.SphereGeometry(1.1, 24, 16), steel(), 9.6, 25, 10.4); add(g, tube([[9.6, 24.8, 10.6], [9.8, 21, 12], [10, 17.4, 12.8]], .42), steel()); add(g, cyl(.95, 1.1, 6, 28), dark(), 10.05, 14.8, 13, -.1); add(g, cyl(1.15, 1.15, .4, 28), steel(), 10.1, 11.7, 13.3, -.1); }
    else if (m.milk === 'pipe') { add(g, box(3.4, 3, 3.4, .5), steel(), 5.4, 21, 12); add(g, cyl(.6, .45, 1.8, 20), dark(), 5.4, 18.8, 12.4); add(g, tube([[7, 21.4, 12], [10, 21.6, 13], [13, 18, 13.4], [15.6, 14, 13], [16, 8, 13]], .28), M(0x55504b, 0, .6)); add(g, cyl(2.7, 2.5, 11, 36), clear(.4), 16, 6.8, 13); add(g, cyl(2.4, 2.2, 7, 36), M(0xfffaf0, 0, .6), 16, 5.2, 13); add(g, cyl(2.8, 2.8, .6, 36), dark(), 16, 12.5, 13); }
    else { add(g, box(5.4, 9.6, 6, .9), clear(.42), 8.6, 16, 13); add(g, box(4.7, 5.6, 5.3, .7), M(0xfffaf0, 0, .6), 8.6, 14.4, 13); add(g, box(5.8, 1.8, 6.4, .5), dark(), 8.6, 21.6, 13); add(g, cyl(1, 1, 3, 24), steel(), 8.6, 22, 9.6, H); add(g, tube([[6.4, 21.6, 13], [4.6, 21.4, 13.6], [3.4, 19.4, 13.8]], .4), dark()); if (m.milk === 'carafe') { add(g, cyl(1.5, 1.6, 1, 28), red(), 8.6, 23, 13.4); add(g, box(.3, .3, 1.4, .05), M(0xfffdf6), 8.6, 23.6, 13.4); } }

    if (hand < 0) g.children.forEach(o => { o.position.x *= -1; o.scale.x *= -1; });

    // Grounds container with used pucks, behind the drip tray
    g = part('pucks', 0, -2, 10); const px = front ? -1.6 : 3;
    add(g, box(front ? 13 : 14, 6, 9, .8), M(0x3b3835, .1, .6, { transparent: true, opacity: .72 }), px, 6.8, 2.4); for (let i = 0; i < 5; i++) add(g, cyl(2.1, 2.1, 1.1, 28), coffee(), px - 4 + i * 2.1, 6.4 + i % 2 * 1.5, 1 + i % 3 * 1.6, .25 * (i % 2), 0, .3 * (i % 3 - 1));
    add(g, box(24.6, 5.4, .8, .3), dark(), 0, 6.6, 8.8);

    // Drip tray with its grille and level marker
    g = part('tray', 0, -4, 16);
    add(g, box(22, 2.2, 9.6, .7), dark(), 0, 4.2, 14.4); add(g, box(20.6, .3, 8.6, .12), steel(), 0, 5.4, 14.4);
    const slot = M(0x1b1918, 0, .9); for (let i = -8; i <= 8; i++) add(g, box(.42, .12, 7, .05), slot, i * 1.15, 5.58, 14.4); add(g, cyl(.6, .6, .6, 20), M(0xc2351f, 0, .4), 9.4, 5.8, 17);

    // Power cord, inlet and switch
    g = part('power', 6, -3, -17);
    add(g, box(4, 3, 1, .3), dark(), 7, 6, -20); if (m.mains) add(g, box(1.8, 1.6, .5, .15), M(0xc2351f, 0, .4), 6.4, 9, -20).userData.spot = 'rear';
    add(g, tube([[7.6, 6, -20.4], [8.4, 4, -22.6], [7.6, .7, -24.4], [3, .5, -25.4], [-2, .5, -24.6]], .4), dark()); add(g, box(2.4, 1.6, 2, .3), dark(), -3, .9, -24.6).userData.spot = 'plug'; for (const s of [-.45, .45]) add(g, box(1.2, .2, .4, .05), brass(), -4.7, .9, -24.6 + s);

    // The front wall behind the spout belongs to the housing.
    parts.spout.children.filter(o => o.userData.back).forEach(o => parts.shell.add(o));
    for (const id in parts) if (!keep.includes(id)) { root.remove(parts[id]); delete parts[id]; }
    root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  }
})();
