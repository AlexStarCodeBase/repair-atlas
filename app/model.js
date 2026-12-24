// Original procedural drawing of an espresso machine. It follows the structure of the chosen model (heater type, grinder, gauges,
// controls, group type), not its looks: no brand shapes, colours or logos. Without a model it draws a generic single-boiler machine.
// Units are roughly centimetres. +Z is the front.
window.buildMachine = function (THREE, model) {
  // Where this machine has the parts people touch (coffee-places.js).
  const spot = part => window.CoffeePlaces ? window.CoffeePlaces.at(model, part) : null, tankAt = spot('tank'), sw = spot('power'), turnAt = spot('knob'), left = spot('wand') === 'L';
  const c = model || { heat: 'single', gauge: 1, steam: 'knob', valve: true, ctl: 'buttons' }, keep = window.Atlas.partsOf(model);
  const parts = {}, root = new THREE.Group();
  const M = (color, metalness = .1, roughness = .55, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra));
  const cream = () => M(0xf3ead9, .05, .5), steel = () => M(0xc9ced2, .85, .28), dark = () => M(0x2a2725, .2, .6), brass = () => M(0xc58a3a, .8, .35),
    copper = () => M(0xb8623a, .8, .35), rubber = () => M(0x33302e, 0, .9), wood = () => M(0x7a4526, 0, .6);
  const part = (id, ex, ey, ez) => { const g = new THREE.Group(); g.userData = { id, off: new THREE.Vector3(ex, ey, ez) }; parts[id] = g; root.add(g); return g; };
  const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const box = (w, h, d, r = .5) => {
    r = Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01);
    const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
    s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
    const bev = Math.min(r * .4, .25), g = new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 6 });
    g.translate(0, 0, -d / 2 + bev); return g;
  };
  const cyl = (r1, r2, h, n = 40, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
  const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, r, 10);
  const H = Math.PI / 2;
  let g;

  // Housing: base, back column, top deck with cup rail. Front of the column stays open so the inside can be seen.
  g = part('shell', 0, 0, -20);
  add(g, box(26, 2.4, 30, .8), cream(), 0, 2.2, 0);
  add(g, box(26, 30, .8, .3), cream(), 0, 18, -14.6);
  for (const s of [-1, 1]) add(g, box(.8, 30, 17, .3), cream(), s * 12.6, 18, -6);
  add(g, box(26, 1, 25, .4), cream(), 0, 33.2, -2.4);
  add(g, box(24.4, 14.5, .6, .25), cream(), 0, 11, 2.2);
  for (const [x, z] of [[-11, -12], [11, -12], [-11, 12], [11, 12]]) add(g, cyl(1.1, 1.3, 1, 20), rubber(), x, .5, z);
  const rail = steel();
  add(g, tube([[-12, 35, -13], [-12, 35, 9.4], [12, 35, 9.4], [12, 35, -13]], .28), rail);
  for (const [x, z] of [[-12, -12], [-12, 0], [-12, 8], [12, 8], [12, 0], [12, -12]]) add(g, cyl(.2, .2, 1.8, 10), rail, x, 34.4, z);

  // A power switch on the side stays with the housing
  const rocker = { baseR: [13.2, 3.4, -7], sideR: [13.2, 10, -7], sideL: [-13.2, 15, -3], rearL: [-13.2, 3.4, -10] }[sw];
  if (rocker) add(g, box(.6, 1.7, 2.6, .15), M(0xc2351f, 0, .4), ...rocker).userData.spot = 'mains';

  // Descaling ports behind the drip tray, under a cover
  if (spot('tray') === 'descale') add(g, box(5, 2.6, .5, .2), M(0x8c9298, .2, .5), 7.4, 11, 2.8);

  // Water tank, lifted out of the back. On one kind it lies in the base behind the drip tray and slides out at the front.
  if (tankAt === 'under') {
    g = part('tank', 0, 0, 12);
    add(g, box(20, 4.4, 5, .8), M(0x9fd3e6, 0, .1, { transparent: true, opacity: .42 }), 0, 5.8, -.6);
    add(g, box(19.2, 3, 4.2, .6), M(0x3f9fc6, 0, .1, { transparent: true, opacity: .55 }), 0, 5.2, -.6);
    add(g, box(6, .9, 1, .3), dark(), 0, 7.4, 2);
  } else {
    g = part('tank', -7, 17, -14);
    add(g, box(10.5, 22, 5, .8), M(0x9fd3e6, 0, .1, { transparent: true, opacity: .42 }), -6.4, 16, -11.4);
    add(g, box(9.7, 15, 4.2, .6), M(0x3f9fc6, 0, .1, { transparent: true, opacity: .55 }), -6.4, 12.8, -11.4);
    add(g, box(10.9, .9, 5.4, .4), dark(), -6.4, 27.4, -11.4);
    add(g, box(4, .7, 1.2, .3), dark(), -6.4, 28.1, -11.4);
    add(g, cyl(.9, .7, 1.2, 20), dark(), -6.4, 4.6, -11.4);
  }

  // Vibratory pump: coil, frame, brass outlet, tubing
  g = part('pump', -17, -1, -2);
  add(g, box(5, 5, 4.4, .4), M(0x4a4d52, .5, .5), -7.4, 7.4, -4);
  add(g, cyl(1.7, 1.7, 5.6), M(0xd9d3c4, .05, .6), -7.4, 7.4, -4, 0, 0, H);
  add(g, cyl(.8, .8, 3, 20), brass(), -3.4, 7.4, -4, 0, 0, H);
  add(g, cyl(.75, .75, 2, 20), M(0xe8e4da, 0, .5), -11, 7.4, -4, 0, 0, H);
  add(g, tube([[-2, 7.4, -4], [0, 8, -5], [1.6, 12, -5.4], [2, 17, -5], [2, 20, -4]], .3), M(0xe9e6dd, 0, .4));
  for (const x of [-9.4, -5.4]) add(g, cyl(.6, .7, 1.2, 16), rubber(), x, 4.3, -4);

  if (tankAt === 'under') g.children.forEach(o => { o.position.z -= 3; });

  // Heater, by type
  g = part('boiler', 0, 15, 0);
  const bolts = (x, y, z, r, rx = 0) => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; add(g, cyl(.42, .42, .8, 6), steel(), x + Math.cos(a) * r, rx ? y + Math.sin(a) * r : y, rx ? z : z + Math.sin(a) * r, rx); } };
  const terminals = (x, y, z) => { for (const s of [-1.4, 1.4]) { add(g, cyl(.35, .35, 1.4, 12), M(0xf4f1ea, 0, .4), x + s, y, z); add(g, box(.5, .9, .15, .05), steel(), x + s, y + 1, z); } };
  if (c.heat === 'hx' || c.heat === 'dual') {
    // Lying boiler. A heat exchanger has one with a pipe through it; a dual boiler has a second, smaller one.
    const big = c.heat === 'hx' ? 5 : 4.1, y = c.heat === 'hx' ? 25.4 : 27, z = -4.6;
    add(g, cyl(big, big, 17), copper(), 0, y, z, 0, 0, H);
    for (const s of [-1, 1]) add(g, cyl(big + .5, big + .5, .7), brass(), s * 8.6, y, z, 0, 0, H);
    if (c.heat === 'hx') { add(g, tube([[-10.6, y, z], [-9, y, z], [9, y, z], [10.4, y, z], [10.6, y - 3, z + 3], [4, y - 4.4, z + 7], [2, 22.8, 3]], .55), brass()); terminals(-4, y + big + .5, z); }
    else { terminals(-4, y + big + .5, z); add(g, cyl(2.9, 2.9, 9), steel(), 1.5, 19.4, -3, 0, 0, H); for (const s of [-1, 1]) add(g, cyl(3.3, 3.3, .6), brass(), 1.5 + s * 4.6, 19.4, -3, 0, 0, H); add(g, tube([[1.5, 20, -.4], [1, 21.6, 1.6], [0, 22.6, 3]], .4), copper()); }
  } else if (c.heat === 'coil' || c.heat === 'jet') {
    // Coiled water path: a cast ring for a thermocoil, a flat plate heater for the fast-heating type.
    if (c.heat === 'coil') for (let i = 0; i < 4; i++) add(g, new THREE.TorusGeometry(4.2, .62, 12, 48), i % 2 ? steel() : copper(), 1, 23.6 + i * 1.25, -3, H);
    else { add(g, cyl(4.9, 4.9, 1.5), steel(), 1, 25.4, -3); for (let i = 0; i < 3; i++) add(g, new THREE.TorusGeometry(1.5 + i * 1.3, .32, 10, 48), copper(), 1, 26.3, -3, H); }
    add(g, tube([[5.4, 24, -3], [6.4, 22.6, -1], [4, 22.4, 2]], .35), copper()); terminals(1, 29.6, -3); if (c.heat === 'jet') add(g, cyl(.9, .9, 2.6, 20), dark(), 1, 28, -3);
  } else if (c.heat === 'block' || c.heat === null) {
    add(g, box(9.6, 5.4, 6.6, .7), M(0xa9adb1, .7, .45), 1, 25.6, -3); for (let i = -3; i <= 3; i++) add(g, box(.3, 4.4, 7, .1), steel(), 1 + i * 1.3, 25.6, -3);
    add(g, tube([[5.8, 24, -3], [7, 22.6, -1], [4, 22.4, 2]], .35), copper()); terminals(1, 28.8, -3);
  } else {
    add(g, cyl(4.6, 4.6, 6.4), copper(), 2, 25, -3);
    add(g, new THREE.SphereGeometry(4.6, 40, 16, 0, Math.PI * 2, 0, H), copper(), 2, 28.2, -3).scale.y = .45;
    add(g, cyl(5.5, 5.5, .8), brass(), 2, 21.8, -3); bolts(2, 22.5, -3, 4.95); terminals(2, 30.8, -3); add(g, cyl(.7, .7, .5, 20), dark(), 2, 30.6, -5);
  }

  // Three-way solenoid valve
  g = part('valve', 17, 3, 0);
  add(g, box(3, 3.2, 3, .3), dark(), 9.6, 21.4, -2.6);
  add(g, cyl(.6, .6, 4.6, 20), steel(), 9.6, 22, -2.6);
  add(g, box(2.4, 1.5, 2.4, .2), brass(), 9.6, 18.9, -2.6);
  add(g, tube([[9.6, 18.2, -2.6], [9.6, 14, -2.2], [9.4, 9, -1], [9, 5, 1]], .28), M(0xe9e6dd, 0, .4));
  add(g, tube([[8.4, 18.9, -2.6], [7, 19, -2], [6.2, 20, -1]], .3), copper());

  // Group head
  g = part('group', 0, 5, 10);
  add(g, box(9, 4, 9, 1), steel(), 0, 23.2, 5.4);
  add(g, cyl(4.5, 4.7, 3.4), steel(), 0, 20.6, 8.4);
  add(g, new THREE.TorusGeometry(4.55, .22, 10, 48), dark(), 0, 19, 8.4, H);

  if (c.e61) {
    // Lever group: tall body, cam lever on the side, drain spout below
    add(g, cyl(2.1, 2.6, 5, 32), steel(), 0, 24, 9.6); add(g, cyl(1.5, 1.5, 1.4, 6), steel(), 0, 27, 9.6); add(g, cyl(1, 1, 5, 24), steel(), 4, 22, 10, 0, 0, H);
    add(g, tube([[6.2, 22, 10], [6.8, 24, 11.4], [7, 27, 13]], .4), steel()).userData.spot = 'lever'; add(g, new THREE.SphereGeometry(.95, 20, 14), wood(), 7, 27.6, 13.3).userData.spot = 'lever'; add(g, cyl(.8, .6, 4, 20), steel(), 0, 17.4, 13.6);
  }
  if (c.groupGauge) { add(g, cyl(1.9, 1.9, 1, 36), steel(), 0, 29.6, 11, H - .3); add(g, cyl(1.6, 1.6, .1, 36), M(0xfffdf6, 0, .5), 0, 29.75, 11.52, H - .3); add(g, box(.14, 1.2, .08, .03), M(0xc2351f), 0, 30, 11.6, -.3, 0, .5); add(g, cyl(.4, .4, 2, 12), steel(), 0, 28.2, 10.4); }

  // Gasket and shower screen
  g = part('gasket', 0, 0, 10);
  add(g, new THREE.TorusGeometry(3.7, .42, 12, 48), rubber(), 0, 18.7, 8.4, H);
  add(g, cyl(3.2, 3.2, .3), steel(), 0, 18.4, 8.4);
  const hole = dark();
  for (let r = 1; r <= 3; r++) for (let i = 0; i < r * 7; i++) add(g, cyl(.13, .13, .06, 8), hole, Math.cos(i / (r * 7) * 6.283) * r * .92, 18.23, 8.4 + Math.sin(i / (r * 7) * 6.283) * r * .92);
  add(g, cyl(.4, .4, .2, 6), brass(), 0, 18.2, 8.4);

  // Portafilter, basket, coffee, handle, spouts
  g = part('porta', 0, -5, 12);
  add(g, cyl(4.2, 3.8, 2.3, 48, true), M(0xc9ced2, .85, .28, { side: THREE.DoubleSide }), 0, 16.7, 8.4).userData.spot = 'basket';
  add(g, cyl(3.8, 2.6, 1), steel(), 0, 15.1, 8.4);
  add(g, new THREE.TorusGeometry(4.2, .2, 10, 48), steel(), 0, 17.8, 8.4, H);
  add(g, cyl(3.7, 3.6, .7), M(0x4b2a17, 0, 1), 0, 16.9, 8.4);
  for (const s of [-1, 1]) { add(g, box(1.6, .7, 1.2, .2), steel(), s * 4.6, 17.2, 8.4); add(g, tube([[0, 14.8, 8.4], [s * .8, 14.2, 8.6], [s * 1.3, 13.2, 8.8], [s * 1.35, 12.5, 8.8]], .5), steel()); }
  add(g, cyl(.75, .75, 2.6, 20), steel(), 0, 16.3, 13.2, H);
  add(g, cyl(1.05, 1.35, 9, 28), wood(), 0, 15.9, 18.6, H + .06);
  add(g, new THREE.SphereGeometry(1.35, 24, 16), wood(), 0, 15.6, 23);

  // Steam wand, on the side this machine has it
  const hand = left ? -1 : 1;
  g = part('wand', hand * 15, 0, 9);
  add(g, new THREE.SphereGeometry(1.1, 24, 16), steel(), hand * 10.4, 23.5, 4.2);
  add(g, tube([[hand * 10.4, 23.4, 4.2], [hand * 10.8, 20, 6.4], [hand * 11.3, 14, 8], [hand * 11.7, 8.6, 9.2]], .42), steel());
  add(g, tube([[hand * 10.95, 18, 6.9], [hand * 11.2, 15.5, 7.65], [hand * 11.4, 13, 8.2]], .72), rubber());
  add(g, cyl(.6, .4, 1.1, 20), steel(), hand * 11.75, 8.1, 9.3).userData.spot = 'tip';

  if (c.auto) { add(g, cyl(1.7, 1.7, .5, 32), dark(), 10.2, 6.5, 8.6); add(g, cyl(.8, .8, .3, 24), brass(), 10.2, 6.85, 8.6); }

  // Steam knob, dial or lever and its valve: on the front, or on the right side of the housing
  const aside = turnAt === 'sideR' || turnAt === 'leverR', kx = left ? -9.4 : 9.4;
  g = part('knob', left ? -13 : aside ? 18 : 13, 8, aside ? 2 : 9);
  const cap = c.steam === 'dial' ? dark : wood, flutes = c.steam === 'dial' ? 40 : 12;
  if (aside) {
    if (c.steam === 'lever') { add(g, cyl(.9, .9, 1.6, 20), steel(), 13.8, 29, 0, 0, 0, H); add(g, tube([[14.4, 29, 0], [15.2, 28, 2.4], [15.4, 26, 5]], .5), steel()); }
    else add(g, cyl(1.9, 2.1, 1.7, flutes), cap(), 14, 29, 0, 0, 0, -H);
    add(g, cyl(1.2, 1.2, .3, 24), steel(), 14.95, 29, 0, 0, 0, H); add(g, cyl(.5, .5, 4, 16), brass(), 11.4, 29, 0, 0, 0, H); add(g, box(1.8, 2.4, 1.8, .2), brass(), 9.4, 28.4, 0);
  } else {
    if (c.steam === 'lever') { add(g, cyl(.9, .9, 1.6, 20), steel(), kx, 29, 5.4, H); add(g, tube([[kx, 29, 6], [kx, 27.4, 7.6], [kx, 25.4, 8.4]], .45), steel()); }
    else add(g, cyl(1.9, 2.1, 1.7, flutes), cap(), kx, 29, 5.6, H);
    add(g, cyl(1.2, 1.2, .3, 24), steel(), kx, 29, 6.55, H); add(g, cyl(.5, .5, 5, 16), brass(), kx, 29, 2.4, H); add(g, box(1.8, 2.4, 1.8, .2), brass(), kx, 28.4, 0);
  }

  // Front panel and controls, by type
  g = part('panel', left ? 0 : -9, 9, 13);
  const red = M(0xb8452f, .1, .45), lamp = (x, y, on) => add(g, cyl(.32, .32, .3, 16), M(on ? 0xffc65a : 0x5b1b13, 0, .4, on ? { emissive: 0xffa520, emissiveIntensity: .9 } : {}), x, y, 4.5, H);
  add(g, box(24.4, 7.4, 1, .5), red, 0, 29, 3.9);
  const glass = (x, w, h) => { add(g, box(w, h, .5, .3), dark(), x, 29, 4.5); add(g, box(w - .7, h - .7, .1, .15), M(0x9fe3ea, 0, .4, { emissive: 0x2aa7b5, emissiveIntensity: .5 }), x, 29, 4.8); };
  const held = g.children.length;
  if (c.ctl === 'touch') { glass(-3, 13, 5.4); for (let i = 0; i < 3; i++) add(g, box(2.8, 2.8, .08, .3), dark(), -7 + i * 4, 29, 4.9); }
  else if (c.ctl === 'lcd') { glass(-7, 7.6, 4.2); for (let i = 0; i < 2; i++) add(g, cyl(.8, .8, .8, 24), M(0xf7f1e4, .1, .4), -10 + i * 6, 26.3, 4.6, H); }
  else if (c.ctl === 'pid') { glass(-7.6, 5, 2.4); for (let i = 0; i < 2; i++) add(g, cyl(.8, .8, .8, 24), M(0xf7f1e4, .1, .4), -8.8 + i * 2.4, 26.6, 4.6, H); lamp(-10.8, 31.4, 1); }
  else if (c.ctl === 'lamps') { lamp(-10.6, 29, 1); lamp(-9.2, 29, 0); add(g, box(1.4, 2.2, .7, .2), dark(), -7.2, 29, 4.5); }
  else if (c.ctl === 'switch') for (let i = 0; i < 3; i++) { add(g, box(2.2, 3.4, .7, .3), dark(), -9.8 + i * 3, 28.4, 4.5); lamp(-9.8 + i * 3, 31.4, !i); }
  else if (c.ctl === 'dial') { add(g, cyl(2.2, 2.4, 1.5, 36), dark(), -8, 28.8, 5, H).userData.spot = sw === 'dial' ? 'mains' : ''; add(g, box(.3, 1.8, .2, .05), M(0xf7f1e4), -8, 29.6, 5.85); lamp(-4.6, 29.6, 1); lamp(-4.6, 28, 0); }
  else if (spot('pad')) { // the very keys this machine has, in their own order (coffee-places.js)
    let x = -10; for (const k of spot('pad').split(' ')) { const small = k.includes('/'); if (small) x -= .5; k.split('/').forEach((id, i) => { add(g, cyl(small ? .75 : 1.25, small ? .75 : 1.25, .8, 28), M(0xf7f1e4, .1, .4), x, small ? 30.1 - i * 2.4 : 28.6, 4.7, H).userData.key = id; if (!small) lamp(x, 31.2, id === 'one'); }); x += 3; }
  }
  else for (let i = 0; i < 3; i++) { add(g, cyl(1.05, 1.05, .8, 28), M(0xf7f1e4, .1, .4), -9.6 + i * 3, 28.4, 4.7, H); lamp(-9.6 + i * 3, 30.8, !i); }
  // With the steam knob on the left, the controls stand to the right of it.
  if (left) g.children.slice(held).forEach(o => { o.position.x += 5; });
  // The power switch is red, where this machine has it.
  const key = (x, y, z = 4.8, r = 1) => { add(g, cyl(r, r, .9, 28), M(0xc2351f, 0, .4), x, y, z, H).userData.spot = 'mains'; };
  if (sw === 'first') { if (c.ctl === 'touch') key(-10.9, 29, 4.7, .8); else if (c.ctl === 'lcd') key(-10, 26.3, 4.8, .85); else if (c.ctl === 'switch') add(g, box(2.3, 3.5, .8, .3), M(0xc2351f, 0, .4), -9.8, 28.4, 4.6).userData.spot = 'mains'; else key(-9.6, 28.4, 4.8, 1.1); }
  else if (sw === 'mid') add(g, box(2.2, 3, .8, .3), M(0xc2351f, 0, .4), .4, 30, 4.6).userData.spot = 'mains';
  else if (sw === 'third') key(-8.8, 26.6, 4.8, .85);
  else if (sw === 'lowL') key(-6.4, spot('gauge') === 'groupL' ? 10.4 : 15.6, 2.7); else if (sw === 'cornerL') key(-9.4, 9.4, 2.7, .7);
  // The other knob on machines with two is for hot water.
  if (left || tankAt === 'under') { add(g, cyl(1.9, 2.1, 1.7, 12), dark(), left ? 9.4 : -9.4, 29, 5.6, H).userData.spot = 'water'; add(g, cyl(1.2, 1.2, .3, 24), steel(), left ? 9.4 : -9.4, 29, 6.55, H); } else if (turnAt === 'leverR') add(g, cyl(1.7, 1.9, 1.5, 32), dark(), -13.7, 29, 0, 0, 0, H).userData.spot = 'water';

  // Pressure gauges
  const dial = { midR: [[4, 28]], groupL: [[-6.2, 15.4]], groupLR: [[6.4, 13]], lowL: [[-7.4, 13]], behind: [[4.4, 13]], pair: [[-7.6, 13.4], [7.6, 13.4]] }[spot('gauge')] || (c.gauge === 2 ? [[-3, 29], [2.6, 29]] : [[2.6, 29]]), sunk = dial[0][1] < 20;
  g = part('gauge', sunk ? dial.length > 1 ? 0 : Math.sign(dial[0][0]) * 9 : 0, sunk ? 0 : 13, sunk ? 17 : 15);
  for (const [x, y] of dial) {
    const from = g.children.length;
    add(g, cyl(2.5, 2.5, 1.2, 48), steel(), x, 29, 4.9, H);
    add(g, cyl(2.15, 2.15, .1, 48), M(0xfffdf6, 0, .5), x, 29, 5.52, H);
    for (let i = 0; i <= 10; i++) { const a = Math.PI * 1.25 - i * Math.PI * .15; add(g, box(.12, .5, .06, .02), i > 7 ? M(0xc2351f) : dark(), x + Math.cos(a) * 1.75, 29 + Math.sin(a) * 1.75, 5.6, 0, 0, a - H); }
    add(g, box(.16, 1.6, .08, .03), M(0xc2351f), x - .25, 29.6, 5.68, 0, 0, .45);
    add(g, cyl(.25, .25, .2, 16), dark(), x, 29, 5.7, H);
    // On some machines it sits lower, on the plate behind the drip tray.
    if (y !== 29) g.children.slice(from).forEach(o => { o.position.y += y - 29; if (sunk) o.position.z -= 1.9; });
  }

  // Built-in grinder: hopper with beans, burrs, chute
  g = part('grinder', -13, 10, 6);
  const gx = -8, gz = -1.5;
  add(g, cyl(4.2, 2.8, 6, 40), M(0xd9c9b4, 0, .1, { transparent: true, opacity: .4 }), gx, 38.4, gz).userData.spot = 'hopper';
  add(g, cyl(3.5, 2.5, 3.6, 32), M(0x4b2a17, 0, .9), gx, 36.8, gz);
  add(g, cyl(4.4, 4.4, .7, 40), dark(), gx, 41.7, gz);
  add(g, cyl(3, 3, 1.4, 40), steel(), gx, 34.4, gz);
  add(g, cyl(2.7, 2.7, 1.2, 24), brass(), gx, 32, gz); add(g, cyl(2.7, 1.8, 1.6, 24), steel(), gx, 30.4, gz);
  add(g, cyl(2.2, 2.2, 5, 32), dark(), gx, 27, gz);
  add(g, tube([[gx, 26, gz], [gx, 24.6, 2], [gx, 23.4, 5.4], [gx, 20.6, 6.6]], .95), dark());
  for (const s of [-1, 1]) add(g, box(.6, .7, 5, .2), steel(), gx + s * 2.2, 18.2, 5);
  add(g, box(5, 1.4, .8, .2), steel(), gx, 18.4, 2.8);

  // Control board
  g = part('board', 17, 8, -8);
  add(g, box(.4, 9, 7, .1), M(0x2f6b4a, .1, .6), 11.2, 11.5, -8);
  for (const [y, z, h, d, c] of [[13.5, -9, 2, 2, 0x222222], [9.6, -9.6, 1.6, 2.4, 0x2b5fa8], [9.4, -6.6, 1.4, 1.4, 0xe9e4d6], [13.6, -6, 1.6, 1, 0xe9e4d6], [11.6, -7.6, .8, 1.4, 0x222222]]) add(g, box(1, h, d, .08), M(c, .1, .6), 10.6, y, z);

  // Power cord, inlet and switch
  g = part('power', 8, -4, -21);
  add(g, box(4, 3, 1, .3), dark(), 7.4, 7, -15.2);
  if (!model) add(g, box(1.6, 1.4, .5, .15), M(0xc2351f, 0, .4), 6.6, 7, -15.8);
  add(g, tube([[8.4, 7, -15.6], [8.8, 5, -18], [8, .7, -20], [3, .5, -21], [-2, .5, -20]], .4), dark());
  add(g, box(2.4, 1.6, 2, .3), dark(), -3, .9, -20).userData.spot = 'plug';
  for (const s of [-.45, .45]) add(g, box(1.2, .2, .4, .05), brass(), -4.7, .9, -20 + s);

  // Drip tray
  g = part('tray', 0, -3, 18);
  add(g, box(22, 2.4, 12.4, .7), dark(), 0, 4.6, 8.8);
  add(g, box(20.6, .3, 11, .12), steel(), 0, 5.9, 8.8);
  const slot = M(0x1b1918, 0, .9);
  for (let i = -8; i <= 8; i++) add(g, box(.42, .12, 9, .05), slot, i * 1.15, 6.08, 8.8);

  for (const id in parts) if (!keep.includes(id)) { root.remove(parts[id]); delete parts[id]; }
  root.traverse(o => { if (o.isMesh) { let p = o; while (!p.userData.id) p = p.parent; o.userData.part = p.userData.id; o.material.userData = { o: o.material.opacity, t: o.material.transparent, e: o.material.emissive.getHex(), ei: o.material.emissiveIntensity }; } });
  return { root, parts };
};
