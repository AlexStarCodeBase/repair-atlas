// Our own drawings of a front load and a top load washer: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// The front is +Z. On a front load washer the shipping bolts are at the back, and the foam block sits under the drum. A model whose record has no door in front (lacks) is drawn with a lid.
(function () {
  window.buildWash = function (THREE, m) {
    const lid = !!(m && m.lacks && m.lacks.includes('wdoor'));
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 24, T = 32, Z = 11, Y = 2;   // half depth Z, the cabinet from Y up to Y + T
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xd5dade, .1, .6), steel = () => M(0xb4bec5, .5, .35), blue = () => M(0x3d6f9e, .05, .8), red = () => M(0xb5523d, .05, .8), yellow = () => M(0xe0b52a, .05, .5), foam = () => M(0xf0ede2, 0, .95), glass = () => M(0x6d8796, .1, .2);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32, open = false) => new THREE.CylinderGeometry(a, a, h, n, 1, open), ring = (a, b, n = 48) => new THREE.TorusGeometry(a, b, 10, n), C = Y + 15;   // C = middle of the drum
    let g;
    const done = () => { root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } }); return { root, parts }; };
    // The same on both kinds: four feet, and the drain hose that leaves low at the back, climbs and goes into the pipe in the wall.
    const feet = () => { g = part('wfeet', 0, -5, 0); for (const x of [-W / 2 + 2.2, W / 2 - 2.2]) for (const z of [-Z + 2.2, Z - 2.2]) { add(g, cyl(.5, 2.2, 16), steel(), x, Y - 1, z); add(g, cyl(1.1, .6, 6), yellow(), x, Y - .6, z); add(g, cyl(1.5, .5, 20), dark(), x, Y - 1.9, z); } };
    const hose = () => { g = part('draintube', 6, 0, -10); const line = new THREE.CatmullRomCurve3([[W / 2 - 4, Y + 4, -Z], [W / 2 - 3, Y + 4, -Z - 3], [W / 2 + 1, Y + 10, -Z - 4], [W / 2 + 2, Y + 30, -Z - 4], [W / 2 + 4, Y + 34, -Z - 4], [W / 2 + 6, Y + 31, -Z - 4], [W / 2 + 6, Y + 26, -Z - 4]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(line, 60, .9, 12), dark()); add(g, cyl(1.7, 16, 24, true), light(), W / 2 + 6, Y + 20, -Z - 4); };
    // Two supply hoses from the faucets in the wall to the ports high at the back: hot is red, cold is blue.
    const inlet = () => { g = part('inlethose', -6, 4, -10); for (const [x, k] of [[-7, red], [-3, blue]]) { const line = new THREE.CatmullRomCurve3([[x, Y + T - 3, -Z], [x, Y + T - 3, -Z - 2.6], [x - 1, Y + T - 9, -Z - 3.4], [x - 1, Y + T + 2, -Z - 4], [x, Y + T + 7, -Z - 4]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(line, 48, .5, 10), k()); add(g, cyl(.9, 1.2, 12), steel(), x, Y + T - 3, -Z - .6, H); add(g, cyl(.8, 2.4, 16), steel(), x, Y + T + 7.6, -Z - 4); add(g, box(2.4, .5, .7), k(), x, Y + T + 9, -Z - 4); } };
    if (lid) {
      // Top load: the drum stands upright and opens at the top, the lid is folded back against the panel.
      g = part('wbody', 0, 0, -10); for (const x of [-W / 2, W / 2]) add(g, box(.5, T, 2 * Z), light(), x, Y + T / 2, 0); add(g, box(W, T, .5), grey(), 0, Y + T / 2, -Z); add(g, box(W, T, .5), light(), 0, Y + T / 2, Z); add(g, box(W, .5, 2 * Z), grey(), 0, Y, 0);
      const f = new THREE.Shape(); f.moveTo(-W / 2, -Z); f.lineTo(W / 2, -Z); f.lineTo(W / 2, Z); f.lineTo(-W / 2, Z); f.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 9, 0, Math.PI * 2, true); f.holes.push(hole); add(g, new THREE.ExtrudeGeometry(f, { depth: .5, bevelEnabled: false, curveSegments: 36 }), light(), 0, Y + T, 0, -H);
      g = part('wkeys', 0, 4, -6); add(g, box(W, 6, 3), dark(), 0, Y + T + 3.4, -Z + 1.6); add(g, cyl(1.5, 1), steel(), 0, Y + T + 3.6, -Z + 3.4, H); add(g, box(5, 1.8, .3), glass(), 7, Y + T + 3.6, -Z + 3.3); for (let i = 0; i < 4; i++) add(g, box(1.2, .7, .3), i ? grey() : yellow(), -10 + i * 1.8, Y + T + 3.6, -Z + 3.3);
      g = part('wdrum', 0, 6, 0); add(g, new THREE.CylinderGeometry(9.2, 9.2, 20, 40, 1, true), steel(), 0, Y + 19, 0); add(g, cyl(9.2, .5, 40), grey(), 0, Y + 9, 0); add(g, ring(9.1, .6), grey(), 0, Y + 29, 0, H); add(g, cyl(1.7, 13, 24), light(), 0, Y + 16, 0); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; add(g, box(4, 2, .7), light(), Math.cos(a) * 3, Y + 11, Math.sin(a) * 3, 0, -a, 0); }
      g = part('laundry', 0, 14, 6); for (const [x, y, z, r, k] of [[-5, 14, 2, 2.6, blue()], [3, 13.4, 5, 2.4, light()], [5.4, 14, -1, 2.6, red()], [-2, 13.6, -5, 2.4, light()]]) add(g, new THREE.SphereGeometry(r, 14, 10), k, x, Y + y, z).scale.set(1.2, .75, 1);
      g = part('wlid', 0, 6, -4); add(g, box(19, .7, 17), light(), 0, Y + T + 9.4, -Z + 5.4, -1.25); add(g, box(13, .5, 11), glass(), 0, Y + T + 9.5, -Z + 5.7, -1.25);
      g = part('drawer', -4, 4, 6); add(g, box(6, 2.4, 3.4), blue(), -7.4, Y + T - .4, Z - 2.4); add(g, box(6.6, .5, 4), light(), -7.4, Y + T + 1, Z - 2.4);
      feet(); hose(); inlet(); return done();
    }
    // The cabinet: sides, top and back as plates, the front as a frame around the opening.
    g = part('wbody', 0, 0, -10); for (const x of [-W / 2, W / 2]) add(g, box(.5, T, 2 * Z), light(), x, Y + T / 2, 0); add(g, box(W, .6, 2 * Z), light(), 0, Y + T, 0); add(g, box(W, T, .5), grey(), 0, Y + T / 2, -Z); add(g, box(W, .5, 2 * Z), grey(), 0, Y, 0);
    const f = new THREE.Shape(); f.moveTo(-W / 2, -15); f.lineTo(W / 2, -15); f.lineTo(W / 2, 12); f.lineTo(-W / 2, 12); f.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 8.4, 0, Math.PI * 2, true); f.holes.push(hole);
    add(g, new THREE.ExtrudeGeometry(f, { depth: .5, bevelEnabled: false, curveSegments: 36 }), light(), 0, C, Z - .3);
    g = part('wkeys', 0, 3, 6); add(g, box(W, 4.6, .8), dark(), 0, Y + T - 2.6, Z); add(g, cyl(1.5, 1), steel(), 0, Y + T - 2.6, Z + .7, H); add(g, box(6, 1.8, .3), glass(), 6.8, Y + T - 2.6, Z + .5); for (let i = 0; i < 4; i++) add(g, box(1.2, .7, .3), i ? grey() : yellow(), -10 + i * 1.8, Y + T - 2.6, Z + .5);
    // The drum lies on its back wall, open to the front, with a few clothes in it.
    g = part('wdrum', 0, 0, 5); add(g, new THREE.CylinderGeometry(9.2, 9.2, 15, 40, 1, true), steel(), 0, C, 0, H); add(g, cyl(9.2, .5, 40), grey(), 0, C, -7.5, H); add(g, ring(9.1, .45), grey(), 0, C, 7.5); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .5; add(g, box(1.4, 1.2, 13), grey(), Math.cos(a) * 8.2, C + Math.sin(a) * 8.2, 0, 0, 0, a + H); }
    g = part('laundry', 0, 0, 20); for (const [x, y, z, r, m] of [[-3.6, -5.2, 2, 2.6, blue()], [0, -6, 3, 2.4, light()], [3.2, -5.4, 1.5, 2.6, red()], [-1.4, -3.8, .5, 2.2, light()]]) add(g, new THREE.SphereGeometry(r, 14, 10), m, x, C + y, z).scale.set(1.25, .75, 1);
    // The door stands open to the left.
    g = part('wdoor', -6, 0, 8); add(g, ring(6.6, 1.4), dark(), -11.6, C, Z + 8.4, 0, H); add(g, cyl(5.8, .8), glass(), -11.6, C, Z + 8.4, 0, 0, H);
    feet(); hose(); inlet();
    g = part('shipbolts', 0, 0, -16); for (const x of [-6.5, 6.5]) for (const y of [C - 6, C + 6]) { add(g, cyl(.6, 4, 16), yellow(), x, y, -Z, H); add(g, cyl(1.2, .8, 6), yellow(), x, y, -Z - 1.4, H); }
    g = part('foamblock', 0, -4, 14); add(g, box(13, 2, 9), foam(), 0, Y + 1.4, 0); add(g, box(3, 1.6, 9), foam(), -5, Y + 3, 0); add(g, box(3, 1.6, 9), foam(), 5, Y + 3, 0);
    // The rubber ring at the opening, the dispenser at the upper left, and the pump filter behind its small cover at the bottom right.
    g = part('gasket', 0, 0, 12); add(g, ring(8.3, .9), dark(), 0, C, Z - .6);
    g = part('drawer', -3, 2, 10); add(g, box(6.4, 3, 9), grey(), -7.6, Y + T - 6.4, Z - 3.4); add(g, box(6.8, 3.2, .6), light(), -7.6, Y + T - 6.4, Z + 1.3); add(g, box(3, .6, .5), dark(), -7.6, Y + T - 7, Z + 1.8);
    g = part('pumpfilter', 2, -2, 12); add(g, box(4.6, 3.4, .5), light(), 8.6, Y + 2.6, Z + .4); add(g, cyl(1.3, 5, 24), blue(), 8.6, Y + 2.6, Z - 2.2, H); add(g, box(2, .6, .6), yellow(), 8.6, Y + 2.6, Z + .9);
    return done();
  };
})();
