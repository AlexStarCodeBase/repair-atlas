// Cuts a question into the pieces the small model knows: of all ways to cut a word, the one whose pieces are the most common.
export function words(list) {
  const id = new Map(), worth = []; let long = 1; list.forEach(([w, s], i) => { id.set(w, i); worth.push(s); if (i > 3) long = Math.max(long, w.length); });
  const least = Math.min(...worth) - 10, NONE = 3;
  const clean = q => q.replace(/[‘’]/g, "'").replace(/[\u0000-\u0008\u000b\u000e-\u001f\u007f\u200b-\u200f\ufeff]/g, '').normalize('NFKC').toLowerCase();
  function piece(w) {
    const s = [...('▁' + w)], n = s.length, best = new Float64Array(n + 1).fill(-Infinity), from = new Int32Array(n + 1), what = new Int32Array(n + 1); best[0] = 0;
    for (let i = 0; i < n; i++) { let t = '', one = false;
      for (let j = i; j < n && j - i < long; j++) { t += s[j]; const k = id.get(t); if (k > 3) { const v = best[i] + worth[k]; if (v > best[j + 1]) { best[j + 1] = v; from[j + 1] = i; what[j + 1] = k; } if (j === i) one = true; } }
      if (!one) { const v = best[i] + least; if (v > best[i + 1]) { best[i + 1] = v; from[i + 1] = i; what[i + 1] = NONE; } } }
    const out = []; for (let i = n; i; i = from[i]) if (!(what[i] === NONE && out[0] === NONE)) out.unshift(what[i]); return out;
  }
  return (q, most = 64) => [0, ...clean(q).split(/\s+/).filter(Boolean).flatMap(piece).slice(0, most - 2), 2];
}
