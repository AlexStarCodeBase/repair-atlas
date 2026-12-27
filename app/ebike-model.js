// Our own drawing of an e-bike: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// Three layouts: 'fold' (small wheels, a frame that folds in the middle, the battery inside its front half), 'city' (big wheels, the battery on the lower tube) and 'fat' (the same with very wide tires).
// The bike points to +X and shows its chain side (+Z). One unit is roughly four centimetres. The charger stands beside it.
(function () {
  window.buildEbike = function (THREE, m) {
    m = m || { shape: 'city' };
    const parts = {}, root = new THREE.Group(), keep = window.EbikeAtlas.partsOf(m.id ? m : null), H = Math.PI / 2, fold = m.shape === 'fold', fat = m.shape === 'fat', V3 = p => new THREE.Vector3(...p);
    const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
    const paint = () => M(fold ? 0xa9b39a : fat ? 0xb59a7a : 0x8a9aa3, .2, .42), steel = () => M(0xc9ced2, .85, .28), dark = () => M(0x2b3238, .2, .6), grey = () => M(0x7d8b94, .35, .45), rubber = () => M(0x2b2a2a, 0, .92), brass = () => M(0xc58a3a, .8, .35), cell = () => M(0x3c7d46, .1, .5);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d, r = .4) => {
      r = Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01);
      const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
      s.absarc(a, b, r, 0, H); s.absarc(-a, b, r, H, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
      const bev = Math.min(r * .4, .25), g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
      g.translate(0, 0, -d / 2 + bev); return g;
    };
    const cyl = (r1, r2, h, n = 28) => new THREE.CylinderGeometry(r1, r2, h, n), ring = (r, t, n = 56) => new THREE.TorusGeometry(r, t, 12, n), tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V3)), 40, r, 8);
    // A straight bar from a to b: round, or square with a height and a width.
    const bar = (g, a, b, mat, r, w) => { const A = V3(a), B = V3(b), o = add(g, w ? box(A.distanceTo(B), r * 2, w, .5) : cyl(r, r, A.distanceTo(B), 24), mat); o.position.copy(A).add(B).multiplyScalar(.5); w ? o.rotation.set(0, 0, Math.atan2(B.y - A.y, B.x - A.x)) : o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return o; };
    const at = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
    let g;

    const R = fold ? 6.9 : 8.8, T = fold ? 1.15 : fat ? 1.5 : .85, back = [-15, R, 0], front = [15, R, 0], crank = [-2.6, 7.4, 0], head = fold ? [11.4, 19.4, 0] : [10.6, 21.4, 0], neck = fold ? [12.2, 16.2, 0] : [11.6, 17.6, 0], bars = [9.6, 30.4, 0], saddle = [-8.2, 27.4, 0], post = [-6, fold ? 17.6 : 19.4, 0], joint = [2.2, 11.4, 0];

    // Wheels: tire, rim, spokes and hub. The motor is the thick hub of the rear one.
    const wheel = (x, hub) => { add(g, ring(R - T, T), rubber(), x, R, 0); add(g, ring(R - T * 2 - .1, .32), steel(), x, R, 0); const n = 18, r1 = hub, r2 = R - T * 2 - .2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, s = i % 2 ? .75 : -.75; bar(g, [x + Math.cos(a) * r1, R + Math.sin(a) * r1, s], [x + Math.cos(a + .16) * r2, R + Math.sin(a + .16) * r2, 0], steel(), .06); } };
    g = part('front', 13, 0, 0); wheel(front[0], .8); add(g, cyl(.8, .8, 2.2), grey(), front[0], R, 0, H); add(g, cyl(.3, .3, 5), steel(), front[0], R, 0, H);
    g = part('rear', -11, 0, -4); wheel(back[0], 2.3); add(g, cyl(.35, .35, 5.6), steel(), back[0], R, 0, H);
    g = part('motor', -11, 0, 12); add(g, cyl(2.35, 2.35, 2.3, 40), dark(), back[0], R, 0, H); add(g, cyl(1.7, 1.7, 2.7, 40), grey(), back[0], R, 0, H); add(g, tube([[back[0], R, 1.7], [back[0] + 1.6, R + .4, 2], [back[0] + 5, R + .3, 1.7]], .24), rubber()); add(g, box(2, .8, .8, .3), rubber(), back[0] + 5.6, R + .3, 1.7).userData.spot = 'motorplug';

    // Frame
    g = part('frame', 0, 9, -10); const p = paint;
    bar(g, head, neck, p(), 1.05); bar(g, post, crank, p(), .85); add(g, cyl(1.15, 1.15, 3.2), p(), crank[0], crank[1], 0, H);
    if (fold) { bar(g, joint, at(neck, head, .5), p(), 1.55, 2.7); bar(g, joint, [post[0] + .4, 13.6, 0], p(), 1.35, 2.3); bar(g, joint, crank, p(), 1.1, 2); } else { bar(g, crank, neck, p(), 1, 2); bar(g, [post[0] + .5, 15.8, 0], head, p(), .85); }
    for (const s of [-1, 1]) { bar(g, [crank[0], crank[1], s * 1], [back[0], R, s * 2.2], p(), .42); bar(g, [post[0] + .6, fold ? 13.6 : 17.2, s * .7], [back[0], R, s * 2.2], p(), .38); }
    // Rack and mudguard over the rear wheel
    for (const s of [-1, 1]) { bar(g, [back[0] - 6, R * 2 + 2, s * 1.7], [back[0] + 7, R * 2 + 2, s * 1.7], dark(), .24); bar(g, [back[0] - 3, R * 2 + 2, s * 1.7], [back[0] - .4, R + .4, s * 2.4], dark(), .2); } for (const x of [-6, -2, 2, 6]) add(g, cyl(.2, .2, 3.4), dark(), back[0] + x, R * 2 + 2, 0, H);
    if (fold) { g = part('hinge', 3, -7, 10); add(g, box(.9, 4.6, 3.1, .3), steel(), joint[0], joint[1] + .4, 0, 0, 0, .3); add(g, cyl(.4, .4, 4.6), dark(), joint[0] + .1, joint[1] + .4, -1.8, 0, 0, .3); add(g, box(.9, 3.6, .7, .3), dark(), joint[0] + .4, joint[1] + .5, 1.9, 0, 0, .3); add(g, box(1.6, .7, .7, .2), M(0xb8332a, .1, .45), joint[0] - .1, joint[1] + 2.3, 1.9, 0, 0, .3); }
    g = part('fork', 8, 7, 0); bar(g, [neck[0] + .1, neck[1] - .8, -1.9], [neck[0] + .1, neck[1] - .8, 1.9], dark(), .6); for (const s of [-1, 1]) { bar(g, [neck[0] + .1, neck[1] - .4, s * 1.8], at([neck[0], neck[1], s * 1.8], [front[0], R, s * 1.8], .55), steel(), .42); bar(g, at([neck[0], neck[1], s * 1.8], [front[0], R, s * 1.8], .4), [front[0], R - .3, s * 1.8], dark(), .62); }
    g = part('seat', -4, 9, 0); bar(g, [post[0], post[1] - 1, 0], [saddle[0] + .4, saddle[1] - .8, 0], steel(), .5); add(g, cyl(1, 1, 1.1), dark(), post[0] - .1, post[1], 0, 0, 0, .2); add(g, box(4.2, 1.5, 5.2, .7), rubber(), saddle[0] - 1.4, saddle[1], 0); add(g, box(4.6, 1.3, 2.4, .6), rubber(), saddle[0] + 2, saddle[1] - .05, 0);

    // Battery, its lock, the port. Inside the front half of the frame on a folding bike, on the lower tube on the others.
    const a0 = fold ? at(joint, at(neck, head, .5), .08) : at(crank, neck, .24), a1 = fold ? at(joint, at(neck, head, .5), .82) : at(crank, neck, .8), tilt = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), up = fold ? 0 : 1.9, mid = at(a0, a1, .5), nx = -Math.sin(tilt), ny = Math.cos(tilt), L = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]);
    const on = (k, h, z) => [a0[0] + (a1[0] - a0[0]) * k + nx * (up + h), a0[1] + (a1[1] - a0[1]) * k + ny * (up + h), z];
    g = part('battery', fold ? 5 : 4, fold ? 16 : 15, 8);
    add(g, box(L, fold ? 2.1 : 2.7, fold ? 1.9 : 2.5, .4), M(0x3a444b, .15, .5), mid[0] + nx * up, mid[1] + ny * up, 0, 0, 0, tilt); for (const k of [.25, .5, .75]) { const [x, y] = on(k, 0, 0); add(g, box(.9, fold ? 2.2 : 2.8, fold ? 2 : 2.6, .3), cell(), x, y, 0, 0, 0, tilt); } { const [x, y] = on(-.03, 0, 0); for (const s of [-.45, .45]) add(g, box(.7, .5, .3, .05), brass(), x, y, s, 0, 0, tilt).userData.spot = 'contacts'; }
    const side = fold ? 1.5 : 1.45;
    g = part('lock', 6, 3, 13); { const [x, y] = on(fold ? .1 : .82, -.3, side); add(g, cyl(.55, .55, .5), steel(), x, y, side, H); add(g, box(.18, .7, .5, .05), dark(), x, y, side + .3); if (fold) { const [u, v] = on(.24, .5, side); add(g, box(1, 1.5, .5, .2), dark(), u, v, side, 0, 0, tilt); add(g, box(.6, .9, .3, .1), M(0xb8332a, .1, .45), u, v, side + .3, 0, 0, tilt).userData.spot = 'rocker'; } }
    g = part('port', fold ? 10 : 9, -2, 13); { const [x, y] = on(fold ? .38 : .2, fold ? .5 : -.5, side); add(g, cyl(.75, .75, .5), dark(), x, y, side, H); add(g, cyl(.35, .35, .3), brass(), x, y, side + .22, H); add(g, box(1, 1.3, .25, .3), rubber(), x + 1.1, y + .9, side + .1, 0, 0, .6); }

    // The controller and the pedal sensor
    g = part('controller', -3, 6, 13); add(g, box(3, 1.6, 1.2, .3), grey(), post[0] + 1.9, 12, fold ? 1.6 : 1.4); for (let i = 0; i < 4; i++) add(g, box(.25, 1.8, 1.3, .08), steel(), post[0] + 1 + i * .6, 12, fold ? 1.7 : 1.5);
    g = part('sensor', -2, -6, 6); add(g, ring(1.35, .28), M(0xe0a83a, .1, .5), crank[0], crank[1], 1.75); add(g, box(.9, .7, .7, .2), dark(), crank[0] + 1.1, crank[1] + 1.4, 1.75); add(g, tube([[crank[0] + 1.3, crank[1] + 1.7, 1.75], [crank[0] + 1.2, crank[1] + 3, 1.7], [post[0] + 3, 11.2, 1.6]], .16), rubber());

    // Cranks, pedals, chain and gears
    g = part('pedals', 2, -7, 12); for (const [s, a] of [[1, -.5], [-1, Math.PI - .5]]) { const e = [crank[0] + Math.cos(a) * 4.2, crank[1] + Math.sin(a) * 4.2, s * 3.1]; bar(g, [crank[0], crank[1], s * 3.1], e, steel(), .38); add(g, box(2.6, .8, 2.6, .2), dark(), e[0], e[1], s * 4.8); } add(g, cyl(.45, .45, 6.6), steel(), crank[0], crank[1], 0, H);
    g = part('chain', -5, -5, 9); add(g, ring(2.5, .28), dark(), crank[0], crank[1], 2.5); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; bar(g, [crank[0], crank[1], 2.5], [crank[0] + Math.cos(a) * 2.4, crank[1] + Math.sin(a) * 2.4, 2.5], dark(), .2); }
    for (const [r, z] of [[1.7, 1.75], [1.35, 2.05], [1, 2.35]]) add(g, cyl(r, r, .22, 30), steel(), back[0], R, z, H); bar(g, [crank[0], crank[1] + 2.6, 2.5], [back[0], R + 1.4, 2.2], brass(), .16); bar(g, [crank[0], crank[1] - 2.6, 2.5], [back[0] + 1, R - 3.6, 2.2], brass(), .16);
    add(g, box(.9, 2.8, .7, .3), dark(), back[0] + .6, R - 2.6, 2.6, 0, 0, .3); for (const y of [-1.7, -3.7]) add(g, cyl(.5, .5, .4), grey(), back[0] + .7 + (y < -2 ? .5 : 0), R + y, 2.6, H);

    // Brakes: a disc and a caliper at each wheel, on the side away from the chain, and the hoses
    g = part('brakes', 0, -3, -15); for (const [x, q] of [[front[0], -1], [back[0], 1]]) { add(g, ring(2.5, .3), steel(), x, R, -1.75); add(g, ring(2.1, .12), steel(), x, R, -1.75); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; bar(g, [x, R, -1.75], [x + Math.cos(a) * 2.3, R + Math.sin(a) * 2.3, -1.75], steel(), .12); } add(g, box(1.5, 1.9, 1.3, .3), dark(), x + q * 1.9, R + 1.9, -1.9, 0, 0, q * .7).userData.spot = 'caliper'; }
    // Handlebar with all that sits on it. The rider's left is -Z.
    g = parts.frame; bar(g, [head[0], head[1], 0], [bars[0] + .2, bars[1] - .4, 0], dark(), .62); if (fold) add(g, box(1.7, 1.2, 1.8, .4), steel(), head[0] - .1, head[1] + .8, 0); for (const s of [-1, 1]) { bar(g, [bars[0], bars[1], 0], [bars[0] - .4, bars[1] + .7, s * 4.4], dark(), .42); bar(g, [bars[0] - .4, bars[1] + .7, s * 4.4], [bars[0] - 1.8, bars[1] + .8, s * 8.4], dark(), .42); add(g, cyl(.68, .68, 3.4), rubber(), bars[0] - 1.8, bars[1] + .8, s * 8.2, H, 0, 0).rotation.set(H, 0, s * .33); }
    g = part('levers', 9, 5, 0); for (const s of [-1, 1]) { add(g, box(1, .9, 1.2, .25), dark(), bars[0] - .5, bars[1] + .7, s * 5.6); bar(g, [bars[0] + .1, bars[1] + .6, s * 5.6], [bars[0] + .5, bars[1] + .1, s * 8.8], steel(), .24); }
    g = part('throttle', -6, 6, -9); add(g, cyl(.72, .72, .7), dark(), bars[0] - .9, bars[1] + .75, -6.5, H); add(g, box(.7, .4, 1.3, .15), M(0xb8332a, .1, .45), bars[0] - 1.5, bars[1] + .1, -6.3);
    g = part('buttons', -7, 9, -4); add(g, box(1.4, 1.1, 1.6, .3), dark(), bars[0] - .9, bars[1] + 1.1, -4.4); for (const [y, k] of [[.35, 0xffffff], [-.05, 0x9fe3ea], [-.45, 0xffffff]]) add(g, box(.18, .3, .8, .06), M(k, 0, .4), bars[0] - 1.65, bars[1] + 1.1 + y, -4.4);
    g = part('display', -4, 12, 3); { const o = new THREE.Group(); o.position.set(bars[0] - .3, bars[1] + 1.4, 0); o.rotation.z = .75; g.add(o); add(o, box(.7, 3, 3.8, .2), dark()); add(o, box(.2, 2.3, 3.1, .08), M(0x9fe3ea, 0, .4, { emissive: 0x2aa7b5, emissiveIntensity: .5 }), -.36, 0, 0); for (let i = 0; i < 3; i++) add(o, box(.1, .25, 1.2, .04), M(0x1c5f7a, 0, .4), -.5, .6 - i * .6, .6); add(o, box(.1, 1, .9, .04), M(0xffffff, 0, .4), -.5, .2, -.8); }
    g = part('cables', 3, 11, -8); add(g, tube([[bars[0], bars[1] + .4, -1.4], [bars[0] + 3.2, bars[1] - 2.4, -1.8], [head[0] + 2.2, head[1] + 1.4, -1.6], [neck[0] + .4, neck[1] - .4, -1.5], fold ? [joint[0] + 1.6, joint[1] - 1.4, -1.8] : [crank[0] + 4, crank[1] + 1, -1.5], [post[0] + 3, 11.4, -1.4]], .2), rubber());
    add(g, tube([[bars[0], bars[1] + .2, 1.2], [bars[0] + 3.6, bars[1] - 2.6, 1.4], [head[0] + 2.4, head[1] + 1, 1.3], [neck[0] + .2, neck[1], 1.4]], .18), rubber()); for (const [x, y, z, k] of [[bars[0] + 3, bars[1] - 2.6, -1.8, 0x3f8f4f], [bars[0] + 3.3, bars[1] - 3, 1.4, 0x2b2a2a]]) { add(g, cyl(.42, .42, 1.6), M(k, .05, .6), x, y, z, 0, 0, .5).userData.spot = 'quickplug'; add(g, cyl(.5, .5, .25), steel(), x, y, z, 0, 0, .5); }
    g = part('lights', 12, 6, 0); add(g, box(1.6, 1.8, 1.8, .4), dark(), neck[0] + 2, neck[1] + 1.8, 0); add(g, cyl(.75, .75, .3), M(0xfff3c4, 0, .3, { emissive: 0xffd564, emissiveIntensity: .35 }), neck[0] + 2.9, neck[1] + 1.8, 0, 0, 0, H); add(g, box(.7, 1.1, 2, .25), M(0xc23b2a, 0, .4, { emissive: 0x8a1f12, emissiveIntensity: .4 }), back[0] - 6.4, R * 2 + 1.7, 0);
    // The charger, on the floor beside the bike
    g = part('charger', 6, 0, 8); const cx = 7, cz = 12; add(g, box(5.4, 1.7, 2.8, .4), dark(), cx, .95, cz); for (let i = 0; i < 4; i++) add(g, box(.3, .1, 1.8, .04), grey(), cx - 1.6 + i * .7, 1.84, cz); add(g, cyl(.24, .24, .2), M(0x46b257, 0, .4, { emissive: 0x2e9a3f, emissiveIntensity: .7 }), cx + 2, 1.86, cz).userData.spot = 'chargelight';
    add(g, tube([[cx - 2.6, 1, cz], [cx - 5, .4, cz + .6], [cx - 7, .35, cz - 1.4], [cx - 8.4, .5, cz - .6]], .2), rubber()); add(g, cyl(.42, .42, 1.4), brass(), cx - 9, .5, cz - .4, 0, 0, H); add(g, tube([[cx + 2.6, 1, cz], [cx + 5, .4, cz - .4], [cx + 7, .5, cz + .6]], .24), rubber()); add(g, box(1.4, 1.2, 1.5, .25), rubber(), cx + 7.7, .65, cz + .8); for (const s of [-.35, .35]) add(g, box(.9, .15, .35, .04), brass(), cx + 8.7, .65, cz + .8 + s);

    for (const id in parts) if (!keep.includes(id)) { root.remove(parts[id]); delete parts[id]; }
    root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
