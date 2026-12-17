// Pixel-perfect joins: an open stroke whose end sits near another stroke (caps overlapping, but not on it)
// is moved along its own direction onto that stroke's real (rounded) path, so no round cap pokes out.
var SNAP = true;
var segDist = (p, a, b) => { var ab = sub(b, a), L = ab[0] * ab[0] + ab[1] * ab[1], t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / L)) : 0; return len(sub(p, add(a, mul(ab, t)))); };
var rayHit = (p, u, a, b) => { var e = sub(b, a), den = u[0] * e[1] - u[1] * e[0]; if (Math.abs(den) < 1e-9) return null;
  var w = sub(a, p), t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * u[1] - w[1] * u[0]) / den; return s >= -1e-6 && s <= 1 + 1e-6 ? t : null; };
function snapJoins(ic) {
  if (!SNAP) return;
  var src = ic.stroke, pls = src.map(d => samples(d)), rep = {};
  src.forEach((d, i) => {
    var tk = d.trim().split(/\s+/);
    if (tk[tk.length - 1] === 'Z' || tk.filter(x => x === 'M').length !== 1) return;
    var nums = tk.filter(x => !isNaN(+x)).map(Number), pts = [];
    for (var k = 0; k + 1 < nums.length; k += 2) pts.push([nums[k], nums[k + 1]]);
    var plen = 0; for (var k = 1; k < pts.length; k++) plen += len(sub(pts[k], pts[k - 1]));
    if (pts.length < 2 || plen < 0.5) return;
    var moved = false;
    [[0, 1], [pts.length - 1, -1]].forEach(([e, step]) => {
      var p = pts[e], k = e + step; while (k > 0 && k < pts.length - 1 && len(sub(p, pts[k])) < 1e-6) k += step;
      var join = (ic.joinTargets || []).find(j => j.path === i && j.end === (e === 0 ? 'start' : 'end'));
      var u = join ? unit(join.direction) : unit(sub(p, pts[k])), best = null;
      pls.forEach((pl, j) => { if (j === i || (join && j !== join.target)) return;
        var dm = 1e9; for (var m = 1; m < pl.length; m++) dm = Math.min(dm, segDist(p, pl[m - 1], pl[m]));
        if (dm < 0.05 || (!join && dm > 1.5)) return;
        for (var m = 1; m < pl.length; m++) { var t = rayHit(p, u, pl[m - 1], pl[m]); if (t !== null && Math.abs(t) <= (join ? 3 : 1.5) && (best === null || Math.abs(t) < Math.abs(best))) best = t; }
      });
      if (best !== null && Math.abs(best) > 0.02) { pts[e] = add(p, mul(u, best)); moved = true; }
    });
    if (!moved) return;
    var n = 0, last = nums.length - 2;
    rep[d] = tk.map(x => { if (isNaN(+x)) return x; var v = n === 0 ? pts[0][0] : n === 1 ? pts[0][1] : n === last ? pts[pts.length - 1][0] : n === last + 1 ? pts[pts.length - 1][1] : +x; n++; return String(fx(v)); }).join(' ');
  });
  if (Object.keys(rep).length) KEYS.forEach(k => ic[k] = ic[k].map(d => rep[d] || d));
  ic.snapped = Object.keys(rep).length;
}
