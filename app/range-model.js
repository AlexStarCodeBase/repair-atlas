// Our own drawing of a freestanding range: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// A model whose record says so (lacks) is drawn with its own kind only, and an oven in the wall without a cooktop, inside a cabinet. With no model chosen, on top the left half has gas burners and the right half electric ones, so that both kinds can be shown. A real range has only one kind. The oven door is open a little towards the reader (+Z).
(function () {
  window.buildRange = function (THREE, m) {
    const no = p => !!(m && m.lacks && m.lacks.includes(p)), hob = no('rgheat'), wall = no('rgcap') && no('rgelem'), BOTH = [-7, 7], gasAt = no('rgelem') ? BOTH : [-7], elAt = no('rgcap') ? BOTH : [7];
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, W = 28, T = 30, Z = 11;   // width, height of the cooktop, half depth
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xc9ced2, .3, .45), metal = () => M(0x9fb0bb, .5, .35), blue = () => M(0x3d6f9e, .05, .6), white = () => M(0xe6e8ea, .05, .6), black = () => M(0x23282c, .1, .7), brass = () => M(0xb08d3c, .5, .4), red = () => M(0xc0392b, .1, .6);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32) => new THREE.CylinderGeometry(a, a, h, n), ring = (a, b) => new THREE.TorusGeometry(a, b, 10, 40), tube = (pts, q) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 48, q, 12, false);
    let g;
    // A cooktop on its own lies in a counter, with a cabinet under it instead of an oven.
    if (!hob) {
    // The oven: its floor with the heat source carries the box around it, left open in front.
    g = part('rgheat', 0, -3, 4); for (const x of [-W / 2, W / 2]) add(g, box(.6, T - 2, 2 * Z), light(), x, T / 2 + 1, 0); add(g, box(W, T - 2, .5), grey(), 0, T / 2 + 1, -Z); add(g, box(W, .6, 2 * Z), light(), 0, T, 0); add(g, box(W, .6, 2 * Z), grey(), 0, 7.4, 0); add(g, box(W, 5.4, 1), light(), 0, 4.4, Z);
    // A gas oven has a straight burner with small flames and an igniter beside it, an electric one a heating element.
    if (m && m.flame) { add(g, cyl(.8, 17), metal(), 0, 8.8, 0, H); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) add(g, new THREE.ConeGeometry(.35, 1.3, 10), blue(), s * 1.1, 9.4, -7.2 + i * 1.8); add(g, box(.7, .7, 5), brass(), 3, 9, -4); }
    else add(g, tube([[-9, 9, -8], [-9, 9, 6], [-3, 9, 6], [-3, 9, -5], [3, 9, -5], [3, 9, 6], [9, 9, 6], [9, 9, -8]], .5), red());
    g = part('rgrack', 0, 0, 14); for (const y of [13, 19]) { for (let i = 0; i < 9; i++) add(g, cyl(.18, 19, 10), metal(), -10.4 + i * 2.6, y, 0, H); for (const z of [-9, 9]) add(g, cyl(.26, 25, 10), metal(), 0, y, z, 0, 0, H); }
    g = part('rgdoor', 0, -2, 12); const d = new THREE.Group(); d.position.set(0, 8, Z + .8); d.rotation.x = .95; g.add(d); add(d, box(W - 1, 17, 1.2), white(), 0, 8.5, 0); add(d, box(W - 9, 9, .4), dark(), 0, 8.5, .7); add(d, cyl(.6, W - 6, 16), metal(), 0, 15.4, 1.8, 0, 0, H);
    for (const y of [1.4, 15.6]) add(d, box(W - 5, .5, .5), black(), 0, y, -.8); for (const x of [-11.2, 11.2]) add(d, box(.5, 14.4, .5), black(), x, 8.5, -.8);
    }
    // The front with the knobs, and the raised back with the display.
    if (hob) {
      g = part('rgpower', 0, 0, 0); add(g, box(W, .6, 2 * Z), dark(), 0, T, 0); add(g, box(W + 12, 1.6, 2 * Z + 5), white(), 0, T - 1.1, 0); add(g, box(W + 8, T - 4, 2 * Z + 1), light(), 0, T / 2 - .4, 0); for (const x of [-8.6, 8.6]) add(g, box(16, T - 8, .6), white(), x, T / 2 - .6, Z + .7);
      if (!no('rgknobs')) { g = part('rgknobs', 0, 7, 5); for (const x of [-4.8, -1.6, 1.6, 4.8]) { add(g, cyl(1.1, 1.4), white(), x, T + 1, 9.2); add(g, box(.3, .4, 1.4), red(), x, T + 1.8, 9.2); } }
      if (!no('rgpanel')) { g = part('rgpanel', 0, 9, 3); add(g, box(12, .3, 2.2), black(), 0, T + .5, 6.4); add(g, box(5, .2, 1.4), blue(), 0, T + .7, 6.4); for (const x of [-5, -4, 4, 5]) add(g, cyl(.35, .2), white(), x, T + .7, 6.4); }
    } else if (wall) {
      // The buttons sit above the door, and a cabinet goes around the oven.
      g = part('rgpanel', 0, 3, 8); add(g, box(W, 4.6, 1.2), dark(), 0, T - 1.9, Z + .3); add(g, box(9, 2.4, .4), blue(), 0, T - 1.9, Z + 1); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) add(g, cyl(.6, .5), white(), s * (7 + i * 1.8), T - 1.9, Z + 1, H);
      g = parts.rgheat; for (const x of [-W / 2 - 2, W / 2 + 2]) add(g, box(3, T + 9, 2 * Z), white(), x, T / 2 + 1, 0); add(g, box(W + 7, 4, 2 * Z), white(), 0, T + 3.4, 0); add(g, box(W + 7, 3, 2 * Z), white(), 0, -.5, 0);
    } else {
      g = part('rgknobs', 0, 0, 8); add(g, box(W, 3.6, 1.2), dark(), 0, T - 2.2, Z + .3); for (const x of [-10.5, -6, 6, 10.5]) { add(g, cyl(1.25, 1.6), white(), x, T - 2.2, Z + 1.6, H); add(g, box(.3, 1.6, .4), red(), x, T - 2, Z + 2.5); }
      g = part('rgpanel', 0, 7, -3); add(g, box(W, 6, 1.6), dark(), 0, T + 3.4, -Z + .8); add(g, box(9, 2.6, .4), blue(), 0, T + 3.8, -Z + 1.8); for (let i = 0; i < 4; i++) add(g, cyl(.6, .5), white(), 6.4 + i * 1.7, T + 3.6, -Z + 1.8, H); for (let i = 0; i < 4; i++) add(g, cyl(.6, .5), white(), -11.5 + i * 1.7, T + 3.6, -Z + 1.8, H);
    }
    // Gas on the left, electric on the right, or one kind on both sides.
    if (!no('rgcap')) {
      g = part('rgcap', -6, 6, 0); for (const x of gasAt) for (const z of [-4.6, 5]) { add(g, cyl(2.7, .9), metal(), x, T + .7, z); add(g, cyl(2.2, .5), black(), x, T + 1.4, z); for (let i = 0; i < 10; i++) { const a = i * .628; add(g, box(.25, .5, .25), blue(), x + Math.cos(a) * 2.8, T + .7, z + Math.sin(a) * 2.8); } }
      g = part('rgspark', -10, 5, 3); for (const x of gasAt) for (const z of [-4.6, 5]) { add(g, cyl(.38, 1.5, 14), white(), x + 3.6, T + 1, z); add(g, cyl(.14, .5, 10), brass(), x + 3.6, T + 1.9, z); }
    }
    if (!no('rgelem')) { g = part('rgelem', 7, 6, 0); for (const x of elAt) for (const z of [-4.6, 5]) { for (const q of [1, 2, 3]) add(g, ring(q, .32), q === 2 ? red() : black(), x, T + .7, z, H); add(g, box(2, .4, .8), metal(), x + 4, T + .6, z); } }
    // Behind it on the wall. Nobody has to move the range for the checks.
    const px = hob ? 25 : 17.5; g = hob ? parts.rgpower : part('rgpower', 9, 3, -8); if (hob ? no('rgelem') : !wall) { add(g, box(5.4, 5.4, .8), white(), px, 12, -Z - 4); add(g, cyl(1.8, 1.6), black(), px, 12, -Z - 2.8, H); add(g, tube([[px, 12, -Z - 2], [px - 1, 8, -Z - 1.4], [13, 5, -Z - 1], [9, 5, -Z]], .55), black()); } const at = add(g, box(4.6, 6.4, 1), grey(), px, 22, -Z - 4); for (const x of [px - .9, px + .9]) add(g, box(1.1, 2.3, .6), dark(), x, 22.2, -Z - 3.3); if (hob) at.userData.point = 1;
    if (!no('rggas')) { g = part('rggas', -9, 2, -7); add(g, cyl(.7, 18), brass(), -17.5, 11, -Z - 3); add(g, cyl(1.3, 2.4), brass(), -17.5, 13, -Z - 3); add(g, box(.7, 4.2, .7), red(), -17.5, 14.4, -Z - 1.5); add(g, tube([[-17.5, 2.4, -Z - 3], [-15, 2.2, -Z - 2.4], [-11, 4, -Z - 1], [-10, 5, -Z]], .55), brass()); }
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
