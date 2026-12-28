// Our own drawing of a built-in dishwasher: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// The door is open towards the reader (+Z). The pump sits below the floor of the tub, and the hose runs to the sink on the right.
(function () {
  window.buildDish = function (THREE) {
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 22, Y = 3, T = 21, Z = 9;   // half depth Z, floor of the tub at Y, height T
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xc9ced2, .3, .45), wire = () => M(0x9fb0bb, .4, .4), blue = () => M(0x3d6f9e, .05, .6), white = () => M(0xe6e8ea, .05, .6), black = () => M(0x23282c, .1, .7);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 28) => new THREE.CylinderGeometry(a, a, h, n);
    let g;
    g = part('tub', 0, 0, -8); add(g, box(W, .5, 2 * Z), light(), 0, Y, 0); add(g, box(W, T, .5), light(), 0, Y + T / 2, -Z); for (const x of [-W / 2, W / 2]) add(g, box(.5, T, 2 * Z), grey(), x, Y + T / 2, 0); add(g, box(W, .5, 2 * Z), grey(), 0, Y + T, 0);
    // The door lies open. Its buttons are on the edge that is on top when it is closed.
    g = part('frontdoor', 0, -2, 8); add(g, box(W, 1, 18), light(), 0, Y - .8, Z + 9.3); add(g, box(W - 3, .4, 13), grey(), 0, Y - .2, Z + 8.6);
    g = part('keys', 0, 2, 13); add(g, box(W, 1.4, 1.8), dark(), 0, Y - .7, Z + 19.3); for (let i = 0; i < 6; i++) add(g, cyl(.45, .5), i ? white() : blue(), -8.5 + i * 2.2, Y + .1, Z + 19.3); add(g, box(4.5, .3, 1), blue(), 7, Y + .1, Z + 19.3);
    g = part('plate', 6, 4, 6); add(g, box(4.4, .25, 2.4), white(), -7, Y + .2, Z + 13.5); for (const z of [-.6, 0, .6]) add(g, box(3.2, .15, .18), dark(), -7, Y + .36, Z + 13.5 + z);
    const rack = (y, ez) => { for (const z of [-7, -3.5, 0, 3.5, 7]) add(g, box(W - 3, .25, .25), wire(), 0, y, z); for (let i = 0; i < 9; i++) add(g, box(.25, .25, 14), wire(), -8.8 + i * 2.2, y, 0); for (const [w, d, x, z] of [[W - 3, .3, 0, -7], [W - 3, .3, 0, 7], [.3, 14, -9.5, 0], [.3, 14, 9.5, 0]]) add(g, box(w, .3, d), wire(), x, y + 3, z); for (const x of [-9.5, 9.5]) for (const z of [-7, 7]) add(g, box(.3, 3, .3), wire(), x, y + 1.5, z); };
    g = part('racks', 0, 3, 14); rack(Y + 5); rack(Y + 13);
    g = part('sprays', 0, 6, -4); for (const y of [Y + 3.4, Y + 11.4]) { add(g, box(16, .5, 1.6), grey(), 0, y, -1.5, 0, .5); add(g, cyl(1, .9), dark(), 0, y, -1.5); }
    // The filter stands in a well in the floor. Below it, at the side of the well, is the cover of the pump.
    g = part('strainer', 0, 8, 6); add(g, cyl(3.6, .4), wire(), 0, Y + .5, 4); add(g, cyl(1.5, 3.6), blue(), 0, Y + 1, 4); add(g, box(2.4, .5, .5), white(), 0, Y + 3, 4);
    g = part('pumpcover', 5, 3, 8); add(g, box(2.4, 1.6, 1.4), white(), 2.7, Y - 1.2, 4.6); add(g, box(.5, 1.2, 1.8), white(), 2.7, Y + .1, 4.6);
    g = part('drainpump', 7, -5, 4); add(g, cyl(1.7, 3.4), black(), 6.2, Y - 2.2, 3.5, 0, 0, H); add(g, cyl(1, .8), blue(), 4.2, Y - 2.2, 3.5, 0, 0, H); for (let i = 0; i < 4; i++) add(g, box(.5, 1.9, .3), white(), 3.9, Y - 2.2, 3.5, i * H / 2);
    // The hose rises to a loop below the counter before it goes down to the disposal.
    g = part('drainhose', 6, 0, 3); add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[8, .8, 3], [12.5, .8, 1], [14, 6, 0], [14.5, 16, 0], [16.5, 20, 0], [18.5, 16, 0], [20, 12.6, 0]].map(a => new THREE.Vector3(...a))), 48, .6, 10, false), white());
    g = part('disposer', 10, 0, 0); add(g, cyl(2.8, 7.5), dark(), 23, 11, 0); add(g, cyl(1, 2.5), grey(), 23, 16, 0); add(g, box(12, .5, 12), light(), 23, 17.6, 0); for (const [w, d, x, z] of [[12, .5, 23, -6], [12, .5, 23, 6], [.5, 12, 17, 0], [.5, 12, 29, 0]]) add(g, box(w, 5, d), light(), x, 20, z);
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
