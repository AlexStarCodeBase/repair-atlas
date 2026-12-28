// Our own drawing of a robot vacuum: which parts there are and roughly where, not how any brand looks. No logos, colours or shapes of a maker.
// It stands on its edge, so that the underside, where the work is done, faces the reader (+Z). The buttons are on the far side. Front is up, the bin comes out at the bottom.
(function () {
  window.buildVacuum = function (THREE) {
    const parts = {}, root = new THREE.Group(), H = Math.PI / 2, R = 13;
    const M = (color, metalness = .1, roughness = .55) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const dark = () => M(0x2f373d, .15, .6), grey = () => M(0x7d8b94, .25, .5), light = () => M(0xc9ced2, .3, .45), yellow = () => M(0xe0b52a, .05, .5), rubber = () => M(0x2b2a2a, 0, .9), green = () => M(0x4d7a5a, .05, .7);
    const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y + R, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, h, n = 32) => new THREE.CylinderGeometry(a, a, h, n), 
      // The disc is cut straight across at height y: above it is the body, below it the bin.
      slice = (r, y, above, depth) => { const s = new THREE.Shape(), a = Math.asin(y / r); above ? s.absarc(0, 0, r, a, Math.PI - a) : s.absarc(0, 0, r, Math.PI - a, Math.PI * 2 + a); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 40 }); g.translate(0, 0, -depth / 2); return g; };
    let g;
    g = part('body', 0, 0, -6); add(g, slice(R, -8, true, 5), grey()); add(g, new THREE.TorusGeometry(R - .2, .5, 10, 60, Math.PI), dark());
    g = part('dustbin', 0, -12, 0); add(g, slice(R - .1, -8.2, false, 4.6), light()); add(g, box(5, .8, 1.8), yellow(), 0, -12.4, 0);
    g = part('filter', 0, -6, 7); add(g, box(6.5, .7, 3), light(), 0, -7.6, .2); for (let i = 0; i < 6; i++) add(g, box(.35, .9, 2.8), dark(), -2.5 + i, -7.9, .3); add(g, box(.9, 1, 1.5), yellow(), 3.7, -7.9, .3);
    // Two main brushes side by side: one of rubber, one with bristles. Their yellow bearings sit at one end.
    g = part('brushes', 0, 0, 10); for (const [y, m] of [[1.6, rubber()], [-1.9, green()]]) add(g, cyl(1.150, 12), m, .4, y, 2.7, 0, 0, H); for (let i = 0; i < 11; i++) { add(g, box(.18, 3.1, .5), rubber(), -5 + i, -1.9, 2.7, 0, 0, .3); add(g, box(.5, 2.7, .4), dark(), -5 + i, 1.6, 2.7, 0, 0, -.2); }
    g = part('bearings', -7, 0, 10); for (const y of [1.6, -1.9]) add(g, cyl(1.250, 1.1), yellow(), -6.3, y, 2.7, 0, 0, H);
    g = part('guard', 0, 0, 20); for (const y of [3.7, -4]) add(g, box(15.2, .8, .9), dark(), 0, y, 3.7); for (const x of [-7.4, 7.4]) add(g, box(.7, 8.2, .9), dark(), x, 0, 3.7); for (const x of [-3.5, 0, 3.5]) add(g, box(.3, 7.4, .4), dark(), x, 0, 4.1); for (const x of [-5, 5]) add(g, box(2, 1.3, 1.1), yellow(), x, -4.5, 4);
    g = part('wheels', 0, 0, 9); for (const x of [-9.6, 9.6]) { add(g, cyl(2.9, 1.9), rubber(), x, 0, 2, 0, 0, H); add(g, cyl(1.4, 2.1), light(), x, 0, 2, 0, 0, H); }
    g = part('caster', 0, 8, 8); add(g, cyl(2, 1), dark(), 0, 9, 2.5, H); add(g, cyl(1.2, 1.4), light(), 0, 9, 3.2, 0, 0, H);
    g = part('side', 9, 7, 7); add(g, cyl(.9, 1), dark(), 7.5, 7.5, 3, H); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .5; add(g, box(4.5, .4, .3), green(), 7.5 + Math.cos(a) * 2.6, 7.5 + Math.sin(a) * 2.6, 3.2, 0, 0, a); }
    g = part('buttons', 0, 0, -12); add(g, cyl(8, .7), light(), 0, 0, -2.7, H); add(g, cyl(2.6, 1), dark(), 0, 0, -2.9, H); add(g, cyl(1.1, 1), yellow(), 0, -4.8, -2.9, H).userData.spot = 'spotbutton'; add(g, cyl(1.1, 1), dark(), 0, 4.8, -2.9, H);
    // The rim at the front, and the charging base standing beside the robot.
    g = part('bumper', 0, 9, 0); add(g, new THREE.TorusGeometry(R + .7, .55, 10, 60, Math.PI * .7), dark(), 0, 0, 0, 0, 0, Math.PI * .15);
    g = part('dock', 10, 0, 0); add(g, box(10, 9, 4), grey(), 22, -8.5, -1.5); add(g, box(11, 1.4, 10), dark(), 22, -12.3, 2); for (const x of [19.8, 24.2]) add(g, box(1.6, .5, 2.4), yellow(), x, -11.5, 4);
    root.traverse(o => { if (o.isMesh) { let q = o; while (!q.userData.id) q = q.parent; o.userData.part = q.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
    return { root, parts };
  };
})();
