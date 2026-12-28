// Our own drawing of a front load washer: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// The door is in front (+Z). The shipping bolts are at the back, and the foam block sits under the drum.
(function () {
  window.buildWash = function (THREE) {
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 24, T = 32, Z = 11, Y = 2;   // half depth Z, the cabinet from Y up to Y + T
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xd5dade, .1, .6), steel = () => M(0xb4bec5, .5, .35), blue = () => M(0x3d6f9e, .05, .8), red = () => M(0xb5523d, .05, .8), yellow = () => M(0xe0b52a, .05, .5), foam = () => M(0xf0ede2, 0, .95), glass = () => M(0x6d8796, .1, .2);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32, open = false) => new THREE.CylinderGeometry(a, a, h, n, 1, open), ring = (a, b, n = 48) => new THREE.TorusGeometry(a, b, 10, n), C = Y + 15;   // C = middle of the drum
    let g;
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
    g = part('wfeet', 0, -5, 0); for (const x of [-W / 2 + 2.2, W / 2 - 2.2]) for (const z of [-Z + 2.2, Z - 2.2]) { add(g, cyl(.5, 2.2, 16), steel(), x, Y - 1, z); add(g, cyl(1.1, .6, 6), yellow(), x, Y - .6, z); add(g, cyl(1.5, .5, 20), dark(), x, Y - 1.9, z); }
    g = part('shipbolts', 0, 0, -16); for (const x of [-6.5, 6.5]) for (const y of [C - 6, C + 6]) { add(g, cyl(.6, 4, 16), yellow(), x, y, -Z, H); add(g, cyl(1.2, .8, 6), yellow(), x, y, -Z - 1.4, H); }
    g = part('foamblock', 0, -4, 14); add(g, box(13, 2, 9), foam(), 0, Y + 1.4, 0); add(g, box(3, 1.6, 9), foam(), -5, Y + 3, 0); add(g, box(3, 1.6, 9), foam(), 5, Y + 3, 0);
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
