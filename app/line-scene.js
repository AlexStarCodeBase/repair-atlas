// The picture beside the card of the guided line: the site's own 3D drawing of the machine, put together, in plain materials, with only the part in hand coloured.
// It draws one still per screen and moves the camera between them. Without a graphics card plain3d.js draws the same scene. What to show comes from line-data.js:
// view = { cam, lit: parts, keys: buttons, off: parts left out, lift: parts lifted out, low: parts on their way down, drop: 1 (handle taken off), prop: things on the tray, pins: names }.
(function (root) {
  const TEAL = 0x0e93a8, CAMS = {
    // [where it is seen from, what it looks at, how much room around it]
    front: [[-.30, .20, 1], null, 1.04], hero: [[-.52, .26, 1], null, 1.04], rear: [[-.75, .55, .62], null, 1.0],
    panel: [[-.06, .02, 1], 'keys', 1], group: [[-.42, .06, 1], ['group', 'porta', 'tray'], 1.12], under: [[-.28, -.42, 1], ['group', 'gasket'], 1.7]
  };
  function mount(host, { THREE, build, inner, reduced }) {
    let renderer, plain = false;
    const start = p => { const r = p ? root.AtlasPlain(THREE) : new THREE.WebGLRenderer({ antialias: true, alpha: true }); return r; };
    try { renderer = start(false); } catch (e) { renderer = start(true); plain = true; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
    if (renderer.shadowMap) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
    host.prepend(renderer.domElement); renderer.domElement.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 1000), v = new THREE.Vector3(), M = (color, o) => new THREE.MeshStandardMaterial({ color, metalness: 0, roughness: .5, ...o });
    const key = new THREE.DirectionalLight(0xffffff, 1.25); key.position.set(-30, 62, 48); key.castShadow = true; if (key.shadow) { key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .06; key.shadow.radius = 6; Object.assign(key.shadow.camera, { left: -50, right: 50, top: 60, bottom: -40, near: 10, far: 170 }); }
    scene.add(key, new THREE.HemisphereLight(0xffffff, 0xcfd8dd, .75));
    if (!plain) { const env = new THREE.Scene(); env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), new THREE.MeshBasicMaterial({ color: 0xb9c3c8, side: THREE.BackSide }))); for (const [x, y, z, w, h] of [[0, 35, 0, 50, 50], [-35, 10, 15, 14, 40], [35, 5, 10, 8, 40]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); } scene.environment = new THREE.PMREMGenerator(renderer).fromScene(env, .03).texture; }
    const floor = new THREE.Mesh(new THREE.CircleGeometry(120, 48), new THREE.ShadowMaterial({ opacity: .16 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.02; floor.receiveShadow = true; scene.add(floor);
    const { root: machine, parts } = build(THREE), meshes = []; scene.add(machine);
    // Calm colours: a light body, a dark front, steel. What is sealed inside is not drawn, since no step touches it.
    machine.traverse(o => {
      if (!o.isMesh) return; const id = o.userData.part, m = o.material, hex = m.color.getHex(); meshes.push(o); if (inner.includes(id)) { o.visible = false; return; }
      if (id === 'shell' && m.metalness < .5 && o.userData.spot !== 'mains') { m.color.setHex(hex === 0x33302e ? 0x1b2024 : 0xf3f5f6); m.roughness = .42; } else if (id === 'panel' && hex === 0xb8452f) { m.color.setHex(0x151b20); m.roughness = .35; m.metalness = .2; } else if (id === 'porta' && hex === 0x7a4526) { m.color.setHex(0x232b31); m.roughness = .4; }
      m.userData.line = { c: m.color.getHex(), e: m.emissive.getHex(), ei: m.emissiveIntensity };
    });
    const props = new THREE.Group(); scene.add(props);
    const put = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = !mat.transparent; m.receiveShadow = true; props.add(m); return m; }, cyl = (a, b, h, n = 36, open) => new THREE.CylinderGeometry(a, b, h, n, 1, !!open);
    const box3 = new THREE.Box3(), centre = o => new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
    const PROP = {
      cup: () => { const c = centre(parts.gasket || parts.group), w = M(0xffffff, { roughness: .25, side: THREE.DoubleSide }); put(cyl(3, 2.1, 5.2, 48, true), w, c.x, 8.9, c.z); put(cyl(2.1, 2.1, .3), w, c.x, 6.5, c.z); const h = put(new THREE.TorusGeometry(1.4, .36, 12, 32), w, c.x - 3.3, 9.1, c.z); h.scale.x = .9; },
      water: () => { const c = centre(parts.gasket || parts.group), w = M(0x58bfe0, { transparent: true, opacity: .8, roughness: .1 }); for (const [x, z] of [[-.7, 0], [.1, .5], [.8, -.1], [0, -.6]]) put(cyl(.2, .2, 9.4, 12), w, c.x + x, 13.4, c.z + z); put(cyl(2.7, 2.5, .2), w, c.x, 9.6, c.z); },
      brew: () => { const c = centre(parts.gasket || parts.group), w = M(0x6b3d1e, { roughness: .3 }); for (const s of [-1, 1]) put(cyl(.16, .16, 4, 10), w, c.x + s * 1.35, 10.6, c.z + .4); },
      tub: () => { const g = centre(parts.gasket || parts.group), w = parts.wand ? new THREE.Box3().setFromObject(parts.wand).max.x : 8, x0 = g.x - 5.5, x1 = w + 1.6, mx = (x0 + x1) / 2, wd = x1 - x0, m = M(0x9fd6e2, { transparent: true, opacity: .34, roughness: .1, side: THREE.DoubleSide }), y = 9.1, z = g.z + .6, d = 10.5, h = 5.6; for (const [a, b, c, x, zz] of [[wd, h, .25, mx, z + d / 2], [wd, h, .25, mx, z - d / 2], [.25, h, d, x0, z], [.25, h, d, x1, z]]) put(new THREE.BoxGeometry(a, b, c), m, x, y, zz); put(new THREE.BoxGeometry(wd, .25, d), m, mx, y - h / 2, z); }
    };
    let W = 1, H = 1, view = {}, from = null, to = null, t0 = 0, dead = false, raf = 0, pins = [], safe = { l: 0, r: 0, t: 0, b: 0 };
    const keyMesh = k => meshes.find(m => m.userData.key === k);
    // Where a name points: a button, the middle of a part, or the water that should be there.
    const spot = p => p === 'goal' ? (parts.gasket || parts.group) && centre(parts.gasket || parts.group).add(v.set(-1.6, -4, 0)).clone() : keyMesh(p) ? centre(keyMesh(p)) : p === 'wand' ? new THREE.Box3().setFromObject(parts.wand).getCenter(new THREE.Vector3()).setY(15) : parts[p] ? centre(parts[p]) : null;
    function pose() {
      const [dir, on, room] = CAMS[view.cam] || CAMS.front, d = new THREE.Vector3(...dir).normalize(); box3.makeEmpty();
      if (on === 'keys') { const all = meshes.filter(m => m.userData.key); (all.length ? all : meshes.filter(m => m.userData.part === 'panel')).forEach(m => box3.expandByObject(m)); box3.min.x -= 5; box3.max.x += 9; box3.min.y -= 9; box3.max.y += 5; }
      else if (on) on.filter(p => parts[p] && parts[p].visible).forEach(p => box3.expandByObject(parts[p])); else { for (const p in parts) if (parts[p].visible && !inner.includes(p) && p !== 'power') box3.expandByObject(parts[p]); }
      const c = box3.getCenter(new THREE.Vector3()), x = new THREE.Vector3(0, 1, 0).cross(d).normalize(), y = d.clone().cross(x), t = Math.tan(cam.fov * Math.PI / 360), a = Math.max(.2, (W - safe.l - safe.r) / H), th = t * Math.max(.3, (H - safe.t - safe.b) / H); let far = 0;
      for (let i = 0; i < 8; i++) { const p = new THREE.Vector3(i & 1 ? box3.max.x : box3.min.x, i & 2 ? box3.max.y : box3.min.y, i & 4 ? box3.max.z : box3.min.z).sub(c), z = p.dot(d); far = Math.max(far, z + Math.abs(p.dot(x)) * room / (t * a), z + Math.abs(p.dot(y)) * room / th); }
      return { p: c.clone().addScaledVector(d, far), c };
    }
    function paint() {
      const k = to ? reduced() ? 1 : Math.min(1, (performance.now() - t0) / 620) : 1, e = 1 - (1 - k) ** 3; if (to) { cam.position.lerpVectors(from.p, to.p, e); v.lerpVectors(from.c, to.c, e); cam.lookAt(v); cam.userData.c = v.clone(); }
      cam.updateMatrixWorld(true); renderer.render(scene, cam); names(); if (k < 1) kick(); else to = null;
    }
    const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(() => { raf = 0; if (!dead) paint(); }); };
    function names() {
      const seen = []; for (const p of pins) {
        const a = p.at.clone().project(cam), x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H, w = p.el.offsetWidth, h = p.el.offsetHeight; let py = y - h - 26; if (py < safe.t) py = y + 30; let px = Math.max(16, Math.min(W - w - 16, x - w / 2));
        for (const s of seen) if (px < s.x + s.w + 10 && s.x < px + w + 10 && py < s.y + s.h + 6 && s.y < py + h + 6) py = s.y > y - h ? s.y + s.h + 8 : y + 30;
        seen.push({ x: px, y: py, w, h }); p.el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`; const up = py < y, y1 = up ? py + h : py; p.dot.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; p.line.style.cssText += `;transform:translate(${x.toFixed(1)}px,${Math.min(y1, y).toFixed(1)}px);height:${Math.max(0, Math.abs(y - y1)).toFixed(1)}px`; p.el.parentNode.hidden = false;
      }
    }
    function size() { const r = host.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; renderer.setSize(W, H, false); cam.aspect = W / H; frame(true); }
    function frame(now) { const g = pose(); cam.clearViewOffset(); const sx = (safe.l - safe.r) / 2, sy = (safe.t - safe.b) / 2; cam.setViewOffset(W, H, -sx, -sy, W, H); cam.updateProjectionMatrix(); if (now || !cam.userData.c) { cam.position.copy(g.p); cam.lookAt(g.c); cam.userData.c = g.c; to = null; } else { from = { p: cam.position.clone(), c: cam.userData.c.clone() }; to = g; t0 = performance.now(); } kick(); }
    // pinsOf(name) = the words of a pin. layer = the element that holds them.
    function show(next, layer, words) {
      view = next || {}; const lit = view.lit || [], keys = view.keys || [], off = view.off || [];
      for (const p in parts) { parts[p].visible = !off.includes(p); parts[p].position.set(0, 0, 0); } for (const p of view.lift || []) if (parts[p]) parts[p].position.set(0, 13, -3); for (const p of view.low || []) if (parts[p]) parts[p].position.set(0, 7, -3); if (view.drop && parts.porta) parts.porta.position.set(0, -4.6, 5);
      for (const m of meshes) { const l = m.material.userData.line; if (!l) continue; const pick = keys.includes(m.userData.key), on = pick || lit.includes(m.userData.part) && !(m.userData.part === 'tank' && m.material.transparent && m.material.opacity > .5); m.material.color.setHex(on ? pick ? 0x37bccd : TEAL : l.c); m.material.emissive.setHex(on ? pick ? 0x1aa6ba : 0x06606e : l.e); m.material.emissiveIntensity = on ? pick ? .7 : .35 : l.ei; }
      props.children.slice().forEach(o => { props.remove(o); o.geometry.dispose(); o.material.dispose(); }); scene.updateMatrixWorld(true); (view.prop || []).forEach(p => PROP[p] && PROP[p]()); scene.updateMatrixWorld(true);
      layer.replaceChildren(); pins = (view.pins || []).map(p => { const at = spot(p), text = at && words(p); if (!text) return null; const wrap = document.createElement('div'), el = document.createElement('span'), dot = document.createElement('i'), line = document.createElement('b'); wrap.className = 'ln-pin'; wrap.hidden = true; el.textContent = text; wrap.append(line, dot, el); layer.append(wrap); return { at, el, dot, line }; }).filter(Boolean);
      layer.querySelectorAll('.ln-pin').forEach(w => { w.hidden = false; }); frame();
    }
    const watch = new ResizeObserver(size); watch.observe(host);
    renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); });
    return { plain, show, room(s) { safe = s; }, idle: () => !raf && !to, dispose() { dead = true; cancelAnimationFrame(raf); watch.disconnect(); renderer.dispose(); renderer.domElement.remove(); scene.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); } };
  }
  root.AtlasLineScene = { mount };
})(self);
