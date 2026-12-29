// Our own drawing of a dryer with a vent: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// A model whose record has no vent (lacks) is drawn without the duct, the hood and the gas pipe: it has a condenser behind a flap at the bottom and a container for the water instead.
// The door is open towards the reader (+Z). At the back the vent duct runs to a hood on the outside wall, and beside it are the outlet and the gas pipe. A real dryer has only one of the two ways to heat.
(function () {
  window.buildDryer = function (THREE, m) {
    const dry = !!(m && m.lacks && m.lacks.includes('ventduct'));
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 24, T = 30, Z = 11, Y = 2, DY = 15;   // width, height, half depth, floor of the cabinet, middle of the drum
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xc9ced2, .3, .45), metal = () => M(0x9fb0bb, .5, .35), blue = () => M(0x3d6f9e, .05, .6), white = () => M(0xe6e8ea, .05, .6), black = () => M(0x23282c, .1, .7), brass = () => M(0xb08d3c, .5, .4);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32, open = false) => new THREE.CylinderGeometry(a, a, h, n, 1, open), ring = (a, b) => new THREE.TorusGeometry(a, b, 12, 40), tube = (pts, q) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 48, q, 14, false);
    let g;
    // The drum lies on its side in a frame of its own; the front is left open so that one sees into it.
    g = part('drydrum', 0, 0, 5); const wall = metal(); wall.side = THREE.DoubleSide; add(g, cyl(9.4, 18, 40, true), wall, 0, DY, 0, H); add(g, cyl(9.3, .4), grey(), 0, DY, -9, H); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; add(g, box(1, 1.6, 16), white(), Math.cos(a) * 8.6, DY + Math.sin(a) * 8.6, 0, 0, 0, a + H); }
    for (const x of [-W / 2, W / 2]) add(g, box(.5, T, 2 * Z), light(), x, Y + T / 2, 0); add(g, box(W, .5, 2 * Z), light(), 0, Y + T, 0); add(g, box(W, .5, 2 * Z), grey(), 0, Y, 0); add(g, ring(8.6, .8), light(), 0, DY, Z - .4);
    g = part('drydoor', -7, 0, 9); add(g, cyl(9, 1.4), white(), -W / 2 - 7.5, DY, Z + 5.5, H, 0, 0).rotation.set(H, 0, 1.05); add(g, box(1.2, 5, 1.2), grey(), -W / 2 + .8, DY, Z + .6);
    g = part('drypanel', 0, 7, 3); add(g, box(W, 4.4, 1.6), dark(), 0, Y + T - 2.6, Z + .4); add(g, cyl(1.5, 1), white(), -7.5, Y + T - 2.6, Z + 1.5, H); add(g, box(8, 1.8, .4), blue(), 1.5, Y + T - 2.4, Z + 1.3); for (let i = 0; i < 3; i++) add(g, cyl(.6, .5), white(), 7.4 + i * 1.7, Y + T - 2.6, Z + 1.3, H);
    // Below the opening of the drum: the screen that catches the lint, pulled up to take it out, and above it the two strips that feel the clothes.
    g = part('lintscreen', 3, 9, 7); add(g, box(9, 6, .5), blue(), 0, DY - 9.6, Z - 1.6); for (let i = 0; i < 6; i++) add(g, box(.25, 5, .7), white(), -3.6 + i * 1.44, DY - 9.8, Z - 1.6); add(g, box(4, 1, 1), dark(), 0, DY - 6.4, Z - 1.6);
    g = part('drybars', 0, 0, 10); for (const y of [0, .9]) add(g, box(5.4, .4, .5), brass(), 0, DY - 7 + y * -.1 + y, Z - 3.4);
    g = part('dryfeet', 0, -5, 0); for (const x of [-9.6, 9.6]) for (const z of [-8.6, 8.6]) { add(g, cyl(.6, 2), metal(), x, 1, z); add(g, cyl(1.3, .6), black(), x, .3, z); }
    if (dry) {
      // The condenser with its fins, half pulled out at the bottom, the container at the top left, and the thin hose at the back.
      g = part('drycond', 4, -1, 10); add(g, box(9, 3.6, 7), metal(), 6, Y + 2.4, Z - .5); for (let i = 0; i < 8; i++) add(g, box(.2, 3.2, 6.6), white(), 2.4 + i, Y + 2.6, Z + .1); add(g, box(9.6, 4.2, .5), grey(), 6, Y + 2.4, Z + 3.2);
      g = part('dryhose', -4, 5, 6); add(g, box(7.4, 3.2, 12), blue(), -7.6, Y + T - 6.6, Z - 4.4); add(g, box(7.8, 3.6, .6), white(), -7.6, Y + T - 6.6, Z + 1.8); add(g, tube([[-6, 4, -Z], [-6, 4, -Z - 2.5], [-7, 12, -Z - 3.4], [-7, 24, -Z - 3.4], [-8, 27, -Z - 4.4], [-9, 24, -Z - 5.4]], .5), grey());
    }
    // Behind the machine, on the outer wall.
    if (!dry) { g = part('ventduct', 0, 0, -8); add(g, tube([[-4, 5.5, -Z], [-4, 5.5, -Z - 4], [-4, 9, -Z - 6.5], [-4, 18, -Z - 6.5], [-4, 21, -Z - 8], [-4, 21, -Z - 12]], 1.9), metal()); for (const y of [9.5, 12, 14.5, 17]) add(g, ring(1.95, .16), grey(), -4, y, -Z - 6.5, H);
    g = part('venthood', 0, 2, -16); add(g, box(16, 16, .8), light(), -4, 21, -Z - 12.6); add(g, box(6, 5.4, 2.4), white(), -4, 21.6, -Z - 14.2); add(g, box(5.4, 4.6, .3), blue(), -4, 20.2, -Z - 16, -.6);
    }
    g = part('drypower', 9, 3, -8); add(g, box(5, 5, .8), white(), 14.5, 13, -Z - 7); add(g, cyl(1.7, 1.6), black(), 14.5, 13, -Z - 5.8, H); add(g, tube([[14.5, 13, -Z - 5], [14.5, 11, -Z - 2.5], [12, 6, -Z - 1.4], [8, 5, -Z]], .5), black()); add(g, box(4.4, 6, 1), grey(), 14.5, 23, -Z - 7); for (const x of [13.6, 15.4]) add(g, box(1.1, 2.2, .6), dark(), x, 23.2, -Z - 6.3);
    if (!dry) { g = part('gascock', -9, 2, -7); add(g, cyl(.7, 16), brass(), -15.5, 10, -Z - 5); add(g, cyl(1.3, 2.4), brass(), -15.5, 12, -Z - 5); add(g, box(.7, 4, .7), M(0xc0392b, .1, .6), -15.5, 13.4, -Z - 3.4); add(g, tube([[-15.5, 2.4, -Z - 5], [-13, 2.2, -Z - 4], [-9.5, 4, -Z - 2], [-9, 5, -Z]], .55), brass()); }
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
