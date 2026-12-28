// Our own drawing of a refrigerator: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// The two upper doors stand open towards the reader (+Z), and the freezer drawer below is pulled out a little. At the back are the plug, the water line and the place where the heat leaves.
// Where the ice maker, the water filter and the dispenser sit differs from model to model.
(function () {
  window.buildFridge = function (THREE) {
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 26, T = 46, Z = 9, Y = 2, F = Y + 17;   // width, height, half depth, floor of the cabinet, floor of the fridge section
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xc9ced2, .3, .45), metal = () => M(0x9fb0bb, .5, .35), blue = () => M(0x3d6f9e, .05, .6), white = () => M(0xe6e8ea, .05, .6), black = () => M(0x23282c, .1, .7), ice = () => M(0xb9d8ea, .05, .3), green = () => M(0x5b8f4e, .05, .7), copper = () => M(0xb0703c, .5, .4);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32) => new THREE.CylinderGeometry(a, a, h, n), tube = (pts, q) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 48, q, 14, false);
    let g;
    // The cabinet above, with its shelves and food. The front is open so that one sees into it.
    g = part('fgfresh', 0, 3, 3); for (const x of [-W / 2, W / 2]) add(g, box(.7, T - 17, 2 * Z), light(), x, F + (T - 17) / 2, 0); add(g, box(W, .7, 2 * Z), light(), 0, Y + T, 0); add(g, box(W, .7, 2 * Z), grey(), 0, F, 0); add(g, box(W - .6, T - 17, .5), white(), 0, F + (T - 17) / 2, -Z + .3);
    for (const y of [8, 15.5, 22]) add(g, box(W - 1.6, .35, 2 * Z - 3), ice(), 0, F + y, -.8); add(g, box(W / 2 - 1.4, 5.6, 2 * Z - 4), white(), -W / 4 + .2, F + 3.6, 0); add(g, box(W / 2 - 1.4, 5.6, 2 * Z - 4), white(), W / 4 - .2, F + 3.6, 0);
    add(g, box(4.4, 5, 4), green(), -7.4, F + 10.8, 2); add(g, cyl(1.7, 6), white(), -1.4, F + 11.3, 1); add(g, box(6, 2.6, 5), M(0xc98a3c, .05, .7), 6.6, F + 9.6, 1.5); add(g, cyl(2.6, 2.4), M(0xb5523c, .05, .7), 5.6, F + 17, 1);
    // Below it the freezer: a drawer, a little open, with frozen things in it.
    g = part('fgfreezer', 0, -2, 9); for (const x of [-W / 2, W / 2]) add(g, box(.7, 16.4, 2 * Z), light(), x, Y + 8.4, 0); add(g, box(W, .7, 2 * Z), light(), 0, Y, 0); add(g, box(W - 2, 9, .5), white(), 0, Y + 6.5, -Z + 3); for (const x of [-W / 2 + 1.2, W / 2 - 1.2]) add(g, box(.5, 9, 2 * Z), white(), x, Y + 6.5, 4); add(g, box(W - 2, .5, 2 * Z), white(), 0, Y + 2, 4); add(g, box(W, 15.6, 1.8), light(), 0, Y + 8.4, Z + 5); add(g, box(15, .9, .9), grey(), 0, Y + 13.6, Z + 6.7);
    for (const [x, z] of [[-7, 3], [-1, 7], [6, 4]]) add(g, box(4.6, 4, 4), ice(), x, Y + 4.6, z);
    // The two doors, open, each with its soft seal.
    g = part('fgseal', 0, 0, 10); for (const s of [-1, 1]) { const x = s * (W / 2 + .8), z = Z + 6.6; add(g, box(1.8, T - 18, 12.6), light(), x + s * .6, F + (T - 17) / 2, z); add(g, box(.5, T - 19.4, .7), dark(), x - s * .5, F + (T - 17) / 2, Z + .9); add(g, box(.5, T - 19.4, .7), dark(), x - s * .5, F + (T - 17) / 2, Z + 12.2); for (const y of [F + .9, Y + T - .9]) add(g, box(.5, .7, 11.4), dark(), x - s * .5, y, z); add(g, box(.8, 14, .8), grey(), x + s * 1.9, F + 14, Z + 11.4); }
    g = part('fgspout', -9, 0, 6); add(g, box(.8, 10, 6.4), black(), -W / 2 - 2.6, F + 14.6, Z + 6); add(g, box(.7, 1.2, 2), grey(), -W / 2 - 3.1, F + 18, Z + 6); add(g, box(1.1, .5, 5), metal(), -W / 2 - 3.1, F + 10, Z + 6);
    g = part('fgkeys', 0, 7, 5); add(g, box(13, 2.6, .8), dark(), 0, Y + T - 2, Z - .2); add(g, box(6, 1.4, .3), blue(), -1.6, Y + T - 2, Z + .3); for (let i = 0; i < 3; i++) add(g, cyl(.42, .3), white(), 2.8 + i * 1.3, Y + T - 2, Z + .3, H);
    g = part('fgvents', 0, 2, 5); add(g, box(9, 3, .7), grey(), 0, F + 25.6, -Z + 1); for (let i = 0; i < 6; i++) add(g, box(.5, 2.2, .3), black(), -3.4 + i * 1.36, F + 25.6, -Z + 1.45);
    g = part('icemaker', -6, 3, 9); add(g, box(6.4, 3, 6), white(), -8.6, F + 25.4, 2); add(g, cyl(.5, 5.6), grey(), -8.6, F + 25.6, 5.4, 0, 0, H); add(g, box(6.4, .3, 6), grey(), -8.6, F + 18.7, 2); for (const x of [-11.7, -5.5]) add(g, box(.3, 4, 6), grey(), x, F + 20.6, 2); for (const [x, y, z] of [[-10, 19.7, 3.5], [-8.4, 19.7, 1.5], [-7, 19.7, 3.8], [-9.2, 21.2, 2.6], [-7.6, 21.2, 2.2]]) add(g, box(1.4, 1.4, 1.4), ice(), x, F + y, z);
    g = part('fgfilter', 7, 4, 7); add(g, cyl(1.25, 9), blue(), 10.6, F + 25.2, 1.6, H); add(g, cyl(1.5, 1.2), dark(), 10.6, F + 25.2, 6.4, H);
    g = part('fgfeet', 0, -5, 3); for (const x of [-11, 11]) { add(g, cyl(.6, 1.9), metal(), x, 1, Z - 1.4); add(g, cyl(1.3, .6), black(), x, .3, Z - 1.4); add(g, cyl(.9, 1), black(), x, .9, -Z + 1.6, 0, 0, H); }
    // Behind it, and the wall it is connected to.
    g = part('fgcoils', 0, -1, -7); add(g, box(17, 9, .5), dark(), 1.6, Y + 5.6, -Z - .4); for (let i = 0; i < 7; i++) add(g, box(15, .45, .5), metal(), 1.6, Y + 2.4 + i * 1.08, -Z - .8);
    g = part('fgline', -8, 0, -8); add(g, tube([[-10, Y + 3, -Z], [-10.4, Y + 3, -Z - 2.6], [-9, Y + 7, -Z - 4], [-11.6, Y + 9, -Z - 5], [-10.4, Y + 12, -Z - 6.4]], .38), copper()); add(g, box(4, 4, .6), white(), -10.4, Y + 12.4, -Z - 7.2); add(g, cyl(.8, 1.8), metal(), -10.4, Y + 12.4, -Z - 6.2, H); add(g, box(2.6, .6, .5), M(0x3d6f9e, .2, .5), -10.4, Y + 12.4, -Z - 5.1);
    g = part('fgpower', 8, 3, -8); add(g, box(4.4, 5, .7), white(), 9.4, Y + 22, -Z - 7); add(g, cyl(1.3, 1.4), black(), 9.4, Y + 21, -Z - 6, H); add(g, tube([[9.4, Y + 21, -Z - 5.4], [9.6, Y + 17, -Z - 3], [11, Y + 9, -Z - 1.4], [10.6, Y + 4, -Z]], .36), black());
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
