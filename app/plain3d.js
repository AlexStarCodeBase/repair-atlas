// Draws the 3D model without the graphics card, for browsers that have WebGL turned off or lost it.
// It stands in for THREE.WebGLRenderer: same scene, same camera, a plain 2D canvas, no shadows or reflections.
(function () {
  const top = 4, STEPS = 2048, curve = new Uint8ClampedArray(STEPS + 1); // light to screen value: the same soft shoulder as the full drawing
  for (let i = 0; i <= STEPS; i++) { const x = i / STEPS * top * .6, y = Math.min(1, x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14)); curve[i] = 255 * (y <= .0031308 ? y * 12.92 : 1.055 * y ** (1 / 2.4) - .055); }
  const lit = v => curve[v <= 0 ? 0 : v >= top ? STEPS : v / top * STEPS | 0];
  const KEY = [-28, 60, 45].map(v => v / Math.hypot(28, 60, 45));

  function PlainRenderer(THREE) {
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d'); if (!ctx) throw new Error('no 2D canvas');
    const info = { render: { frame: 0, triangles: 0 } }, mvp = new THREE.Matrix4(), nm = new THREE.Matrix3(), eye = new THREE.Vector3(), at = new THREE.Vector3();
    let cw = 1, ch = 1, W = 0, H = 0, img, px, depth, late = 0, last = null, V = new Float32Array(0);
    function sizeTo(ratio) {
      const w = Math.max(1, Math.round(cw * ratio)), h = Math.max(1, Math.round(ch * ratio)); if (w === W && h === H) return;
      W = canvas.width = w; H = canvas.height = h; img = ctx.createImageData(W, H); px = img.data; depth = new Float32Array(W * H);
    }
    function mesh(m) {
      const g = m.geometry, mat = m.material, P = g.attributes.position, N = g.attributes.normal, n = P.count, p = P.array, q = N.array, e = mvp.elements, w = m.matrixWorld.elements, k = nm.getNormalMatrix(m.matrixWorld).elements;
      if (V.length < n * 6) V = new Float32Array(n * 6);
      const metal = mat.metalness || 0, c = mat.color, em = mat.emissive, ei = mat.emissiveIntensity, both = mat.side === THREE.DoubleSide, gloss = 1 - (mat.roughness === undefined ? 1 : mat.roughness), er = em ? em.r * ei : 0, eg = em ? em.g * ei : 0, eb = em ? em.b * ei : 0;
      for (let i = 0, o = 0; i < n; i++, o += 6) {
        const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], cwz = e[3] * x + e[7] * y + e[11] * z + e[15];
        if (cwz < 1) { V[o + 2] = 9; continue; } // behind the reader
        V[o] = ((e[0] * x + e[4] * y + e[8] * z + e[12]) / cwz + 1) / 2 * W; V[o + 1] = (1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / cwz) / 2 * H; V[o + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) / cwz;
        const a = q[i * 3], b = q[i * 3 + 1], d = q[i * 3 + 2]; let nx = k[0] * a + k[3] * b + k[6] * d, ny = k[1] * a + k[4] * b + k[7] * d, nz = k[2] * a + k[5] * b + k[8] * d, l = Math.hypot(nx, ny, nz) || 1;
        let ex = eye.x - (w[0] * x + w[4] * y + w[8] * z + w[12]), ey = eye.y - (w[1] * x + w[5] * y + w[9] * z + w[13]), ez = eye.z - (w[2] * x + w[6] * y + w[10] * z + w[14]), r = Math.hypot(ex, ey, ez) || 1; ex /= r; ey /= r; ez /= r;
        let nv = (nx * ex + ny * ey + nz * ez) / l; if (nv < 0 && both) { l = -l; nv = -nv; } nx /= l; ny /= l; nz /= l;
        // Direct light and light from the room; metal shows the room in the direction it reflects.
        const rx = 2 * nv * nx - ex, ry = 2 * nv * ny - ey, rz = 2 * nv * nz - ez, soft = .5 + .28 * ny + 1.1 * Math.max(0, nx * KEY[0] + ny * KEY[1] + nz * KEY[2]);
        const room = .42 + .5 * Math.max(0, ry) + .35 * Math.max(0, -rx) ** 3, shine = gloss * .9 * Math.max(0, rx * KEY[0] + ry * KEY[1] + rz * KEY[2]) ** (4 + 40 * gloss), f = soft * (1 - metal) + (room + .35 * soft) * metal, s = shine * (1 - metal) * .4 + .03;
        V[o + 3] = lit(c.r * (f + shine * metal) + s + er); V[o + 4] = lit(c.g * (f + shine * metal) + s + eg); V[o + 5] = lit(c.b * (f + shine * metal) + s + eb);
      }
      const ix = g.index && g.index.array, count = ix ? ix.length : n, op = mat.transparent ? mat.opacity : 1, keep = mat.depthWrite, front = mat.side === THREE.FrontSide;
      for (let i = 0; i < count; i += 3) {
        const A = (ix ? ix[i] : i) * 6, B = (ix ? ix[i + 1] : i + 1) * 6, C = (ix ? ix[i + 2] : i + 2) * 6, az = V[A + 2], bz = V[B + 2], cz = V[C + 2]; if (az > 1 || bz > 1 || cz > 1) continue;
        const ax = V[A], ay = V[A + 1], bx = V[B], by = V[B + 1], cx = V[C], cy = V[C + 1], area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); if (!area || front && area > 0) continue;
        const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx) - .5)), x1 = Math.min(W - 1, Math.floor(Math.max(ax, bx, cx) - .5)), y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy) - .5)), y1 = Math.min(H - 1, Math.floor(Math.max(ay, by, cy) - .5)); if (x0 > x1 || y0 > y1) continue;
        info.render.triangles++;
        const ub = (cy - ay) / area, uc = (ax - cx) / area, vb = (ay - by) / area, vc = (bx - ax) / area; // how the share of corners B and C changes per pixel
        for (let y = y0; y <= y1; y++) {
          let u = (x0 + .5 - ax) * ub + (y + .5 - ay) * uc, v = (x0 + .5 - ax) * vb + (y + .5 - ay) * vc, j = y * W + x0;
          for (let x = x0; x <= x1; x++, j++, u += ub, v += vb) {
            if (u < -1e-6 || v < -1e-6 || u + v > 1.000001) continue;
            const t = 1 - u - v, z = az * t + bz * u + cz * v; if (z >= depth[j]) continue; if (keep) depth[j] = z;
            const R = V[A + 3] * t + V[B + 3] * u + V[C + 3] * v, G = V[A + 4] * t + V[B + 4] * u + V[C + 4] * v, L = V[A + 5] * t + V[B + 5] * u + V[C + 5] * v, o = j * 4;
            if (op >= 1) { px[o] = R; px[o + 1] = G; px[o + 2] = L; px[o + 3] = 255; continue; }
            const under = px[o + 3] / 255 * (1 - op), sum = op + under; px[o] = (R * op + px[o] * under) / sum; px[o + 1] = (G * op + px[o + 1] * under) / sum; px[o + 2] = (L * op + px[o + 2] * under) / sum; px[o + 3] = sum * 255;
          }
        }
      }
    }
    function paint(scene, cam, ratio) {
      sizeTo(ratio); scene.updateMatrixWorld(); cam.updateMatrixWorld(); eye.setFromMatrixPosition(cam.matrixWorld); px.fill(0); depth.fill(2); info.render.frame++; info.render.triangles = 0;
      const solid = [], clear = [], both = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      scene.traverseVisible(o => { if (!o.isMesh || !o.material.isMeshStandardMaterial) return; (o.material.transparent ? clear : solid).push([o, at.setFromMatrixPosition(o.matrixWorld).distanceTo(eye)]); });
      solid.sort((a, b) => a[1] - b[1]); clear.sort((a, b) => b[1] - a[1]); // near first saves work; see-through parts need far first
      for (const [o] of [...solid, ...clear]) { mvp.multiplyMatrices(both, o.matrixWorld); mesh(o); }
      ctx.putImageData(img, 0, 0);
    }
    return {
      plain: true, domElement: canvas, info, shadowMap: {}, setPixelRatio() { }, getContext: () => ({ isContextLost: () => false }),
      setSize(w, h) { cw = w; ch = h; },
      // Coarse while it moves, sharp once it stands still.
      render(scene, cam) { last = [scene, cam]; paint(scene, cam, Math.min(1, 900 / cw)); clearTimeout(late); late = setTimeout(() => last && paint(...last, 2), 140); },
      dispose() { clearTimeout(late); last = null; },
    };
  }
  window.AtlasPlain = PlainRenderer;
})();
