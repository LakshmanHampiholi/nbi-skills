// Squircle icons: geometry engine + icon definitions (24px grid).
// Every corner uses Figma-style corner smoothing generalised to any angle:
// transition cubic (G2 with the edge) -> circular arc -> transition cubic.
// RULE maps a designed radius to [radius, smoothing]; "hybrid" = small corners pronounced, big corners calm.
var S = 0.8, RULE = null;

var add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
var mul = (a, k) => [a[0] * k, a[1] * k], len = a => Math.hypot(a[0], a[1]);
var unit = a => mul(a, 1 / len(a));
var rot = (a, t) => [a[0] * Math.cos(t) - a[1] * Math.sin(t), a[0] * Math.sin(t) + a[1] * Math.cos(t)];
var fx = n => +n.toFixed(3), P = p => fx(p[0]) + ' ' + fx(p[1]);
var turn = (prev, c, next) => { var u = unit(sub(c, prev)), v = unit(sub(next, c));
  return { u, v, th: Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))), sg: Math.sign(u[0] * v[1] - u[1] * v[0]) }; };

function corner(prev, c, next, R, s, budget) {
  var { u, v, th, sg } = turn(prev, c, next);
  var T = R * Math.tan(th / 2);
  if (T > budget) { R = budget / Math.tan(th / 2); T = budget; s = 0; }
  var al = th * s / 2, q = T - R * Math.tan(al / 2);
  var p = Math.min((1 + s) * T, budget), ab = p - q;
  var b = Math.min(((1 + s) * T - q) / 3, ab * 5 / 6), a = ab - b;
  var n = mul([-u[1], u[0]], sg), O = add(sub(c, mul(u, T)), mul(n, R)), r0 = mul(n, -R);
  var at = t => add(O, rot(r0, sg * t)), tan = t => rot(u, sg * t);
  var d = ' C ' + P(sub(c, mul(u, p - a))) + ' ' + P(sub(c, mul(u, q))) + ' ' + P(at(al));
  var phi = th - 2 * al, k = Math.max(1, Math.ceil(phi / (Math.PI / 2) - 1e-9)), dp = phi / k, h = 4 / 3 * Math.tan(dp / 4) * R;
  if (phi > 1e-4) for (var i = 0; i < k; i++) { var t0 = al + i * dp, t1 = t0 + dp;
    d += ' C ' + P(add(at(t0), mul(tan(t0), h))) + ' ' + P(sub(at(t1), mul(tan(t1), h))) + ' ' + P(at(t1)); }
  var end = add(c, mul(v, p));
  d += ' C ' + P(add(c, mul(v, q))) + ' ' + P(add(c, mul(v, p - a))) + ' ' + P(end);
  return { start: sub(c, mul(u, p)), end, d };
}

// Polygon / polyline with smoothed corners. r: designed radius (number or per-vertex). s given = raw radius at that smoothing.
function poly(pts, r, closed, s) {
  var N = pts.length, rr = Array.isArray(r) ? r : pts.map(() => r);
  var rs = rr.map(x => s === undefined && RULE ? RULE(x) : [x, s === undefined ? S : s]);
  var nb = i => [pts[(i - 1 + N) % N], pts[(i + 1) % N]];
  var live = i => rr[i] > 0 && (closed || (i > 0 && i < N - 1));
  var want = pts.map((c, i) => live(i) ? (1 + rs[i][1]) * rs[i][0] * Math.tan(turn(nb(i)[0], c, nb(i)[1]).th / 2) : 0);
  var share = (i, j) => { var L = len(sub(pts[j], pts[i])), w = want[i] + want[j]; return w <= L ? L - want[j] : L * want[i] / w; };
  var cs = pts.map((c, i) => live(i) ? corner(nb(i)[0], c, nb(i)[1], rs[i][0], rs[i][1], Math.min(share(i, (i - 1 + N) % N), share(i, (i + 1) % N))) : null);
  var d = 'M ' + P(cs[0] ? cs[0].start : pts[0]) + (cs[0] ? cs[0].d : ''), last = cs[0] ? cs[0].end : pts[0];
  var to = q => { if (len(sub(q, last)) > 1e-3) d += ' L ' + P(q); last = q; }; // zero-length segments break round caps
  for (var i = 1; i < N; i++) { if (cs[i]) { to(cs[i].start); d += cs[i].d; last = cs[i].end; } else to(pts[i]); }
  return d + (closed ? ' Z' : '');
}
var rect = (x1, y1, x2, y2) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
var box = (x1, y1, x2, y2, r, s) => poly(rect(x1, y1, x2, y2), r, true, s);
var line = (x1, y1, x2, y2) => 'M ' + P([x1, y1]) + ' L ' + P([x2, y2]);
function circle(cx, cy, r) { var k = 0.5523 * r;
  return 'M ' + P([cx + r, cy]) + ' C ' + P([cx + r, cy + k]) + ' ' + P([cx + k, cy + r]) + ' ' + P([cx, cy + r]) +
    ' C ' + P([cx - k, cy + r]) + ' ' + P([cx - r, cy + k]) + ' ' + P([cx - r, cy]) +
    ' C ' + P([cx - r, cy - k]) + ' ' + P([cx - k, cy - r]) + ' ' + P([cx, cy - r]) +
    ' C ' + P([cx + k, cy - r]) + ' ' + P([cx + r, cy - k]) + ' ' + P([cx + r, cy]) + ' Z'; }
var dot = (x, y) => line(x - 0.01, y, x + 0.01, y); // round caps -> 2 px dot (Figma strokes tiny circles as hairline rings)

// Path sampling (M/L/C/Z) for bounds and for landing lines exactly on a curved wall.
function samples(d) {
  var t = d.split(' '), i = 0, cur = null, start = null, out = [];
  while (i < t.length) { var c = t[i++];
    if (c === 'M') { cur = start = [+t[i++], +t[i++]]; out.push(cur); }
    else if (c === 'L') { cur = [+t[i++], +t[i++]]; out.push(cur); }
    else if (c === 'Z') { out.push(start); cur = start; }
    else if (c === 'C') { var p1 = [+t[i++], +t[i++]], p2 = [+t[i++], +t[i++]], p3 = [+t[i++], +t[i++]], c0 = cur;
      for (var k = 1; k <= 48; k++) { var s = k / 48, m = 1 - s; out.push([0, 1].map(j => m*m*m*c0[j] + 3*m*m*s*p1[j] + 3*m*s*s*p2[j] + s*s*s*p3[j])); }
      cur = p3; } }
  return out;
}
function cross(d, axis, v) { // crossings of the line {axis = v}; returns sorted other-axis values
  var pts = samples(d), o = 1 - axis, hits = [];
  for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i];
    if ((a[axis] - v) * (b[axis] - v) <= 0 && a[axis] !== b[axis]) hits.push(a[o] + (b[o] - a[o]) * (v - a[axis]) / (b[axis] - a[axis])); }
  return hits.sort((x, y) => x - y);
}
var crossX = (d, y) => { var h = cross(d, 1, y); return [h[0], h[h.length - 1]]; };
var crossY = (d, x) => { var h = cross(d, 0, x); return [h[0], h[h.length - 1]]; };
function bounds(ds) { var b = [1e9, 1e9, -1e9, -1e9];
  ds.forEach(d => samples(d).forEach(p => { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }));
  return b; }
var shift = (d, dx, dy) => { var i = 0; return d.replace(/-?\d*\.?\d+/g, n => String(fx(+n + (i++ % 2 ? dy : dx)))); };
var toward = (p, q, dist) => add(p, mul(unit(sub(q, p)), dist));

function gear(cx, cy, teeth, ro, ri, tipHalf, rootHalf, r) {
  var pts = [], step = 2 * Math.PI / teeth, at = (a, rad) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  for (var k = 0; k < teeth; k++) { var a = -Math.PI / 2 + k * step;
    pts.push(at(a - tipHalf, ro), at(a + tipHalf, ro), at(a + step / 2 - rootHalf, ri), at(a + step / 2 + rootHalf, ri)); }
  return poly(pts, r, true);
}
function star(cx, cy, n, ro, ri, rTip, rIn) {
  var pts = [], rr = [];
  for (var k = 0; k < 2 * n; k++) { var a = -Math.PI / 2 + k * Math.PI / n, rad = k % 2 ? ri : ro;
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); rr.push(k % 2 ? rIn : rTip); }
  return poly(pts, rr, true);
}

var RULES = {
  flat: (k, s) => x => [x * k, s],
  // Optical corners: <= 2.5 px designed radius -> 1.3x at 100%; >= 4 px -> 1.0x at 80%; linear blend between.
  hybrid: () => x => { var t = Math.max(0, Math.min(1, (x - 2.5) / 1.5)); return [x * (1.3 - 0.3 * t), 1 - 0.2 * t]; },
};

// Layers per icon:
//   stroke  – stroked paths (Stroke + Duotone)
//   fill    – filled bodies (Solid base; Duotone tint unless `tint` given). Defaults to `stroke`.
//   under   – stroked parts that belong to the Solid base (get cut like the body)
//   cut     – stroke outlines knocked out of the Solid base
//   halo    – knocked out at sw+2 so a top part gets a 1 px gap
//   holes   – filled knockouts
//   add     – stroked parts unioned on top after cuts
//   addFill – filled parts unioned on top after cuts
function build(cfg) {
  RULE = cfg.rule; var sw = cfg.sw, e = 2 + sw / 2, f = 22 - sw / 2, R5 = 5;
  var I = {};
  // home
  var house = poly([[4, f], [4, 10], [12, 2], [20, 10], [20, f]], [3.5, 2, 2.5, 2, 3.5], true);
  var door = poly([[9, f], [9, 15], [15, 15], [15, f]], [0, 2, 2, 0]);
  I['home-01'] = { stroke: [house, door], fill: [house], holes: [poly([[9, f + 3], [9, 15], [15, 15], [15, f + 3]], [0, 2, 2, 0], true)] };
  I['home-02'] = { stroke: [house, line(10, 16.5, 14, 16.5)], fill: [house], cut: [line(10, 16.5, 14, 16.5)] };
  I['home-03'] = { stroke: [poly([[4, f], [9, f], [9, 15], [15, 15], [15, f], [20, f], [20, 10], [12, 2], [4, 10]], [3.5, 1, 2, 2, 1, 3.5, 2, 2.5, 2], true)] };
  // search
  var rl = 11 - e, hs = 11 + rl * 0.7071, lens = circle(11, 11, rl), glint = poly([[7, 11], [7, 7], [11, 7]], [0, 4, 0]);
  var sq = box(e, e, 17.5, 17.5, 5.5), sqHit = samples(sq).reduce((b, p) => Math.abs(p[0] - p[1]) < 0.3 && p[0] > b[0] ? p : b, [0, 0]);
  I['search-01'] = { stroke: [lens, line(hs, hs, f, f)], fill: [lens], add: [line(hs, hs, f, f)], cut: [glint] };
  I['search-02'] = { stroke: [sq, line(sqHit[0], sqHit[1], f, f)], fill: [sq], add: [line(sqHit[0], sqHit[1], f, f)], cut: [poly([[6.5, 10], [6.5, 6.5], [10, 6.5]], [0, 3, 0])] };
  I['search-03'] = { stroke: [lens, line(hs, hs, f, f), glint], fill: [lens], add: [line(hs, hs, f, f)], cut: [glint] };
  // folder
  var fb = poly([[e, 20], [e, 4], [8.75, 4], [10.75, 6.5], [f, 6.5], [f, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true), fx9 = crossX(fb, 9.5);
  I['folder-01'] = { stroke: [fb] };
  I['folder-02'] = { stroke: [fb, line(fx9[0], 9.5, fx9[1], 9.5)], fill: [fb], cut: [line(fx9[0] + sw, 9.5, fx9[1] - sw, 9.5)] };
  var front = poly([[6.5, 10], [f, 10], [18, 20], [e, 20]], [1.5, 1.5, 2.5, 3], true);
  I['folder-03'] = { joinTargets: [{ path: 0, end: 'start', target: 1, direction: [1, 0] }, { path: 0, end: 'end', target: 1, direction: [0, 1] }], stroke: [poly([[e, 17], [e, 4], [8.75, 4], [10.75, 6.5], [17, 6.5], [17, 9]], [0, 3, 1.5, 1.5, 2.5, 0]), front],
    fill: [poly([[e, 20], [e, 4], [8.75, 4], [10.75, 6.5], [17, 6.5], [17, 20]], [3, 3, 1.5, 1.5, 2.5, 0], true)], halo: [front], addFill: [front] };
  // mail
  var mb = box(e, 5, f, 19, R5), v1 = poly([[7, 9.5], [12, 13], [17, 9.5]], [0, 2.5, 0]);
  var m8 = crossX(mb, 8.5), L = [m8[0], 8.5], C = [12, 13.5], R = [m8[1], 8.5];
  var u3 = poly([[6.5, 9], [9, 12.5], [15, 12.5], [17.5, 9]], [0, 2, 2, 0]);
  I['mail-01'] = { stroke: [mb, v1], fill: [mb], cut: [v1] };
  I['mail-02'] = { stroke: [mb, poly([L, C, R], [0, 2.5, 0])], fill: [mb], cut: [poly([toward(L, C, sw), C, toward(R, C, sw)], [0, 2.5, 0])] };
  I['mail-03'] = { stroke: [mb, u3], fill: [mb], cut: [u3] };
  // calendar
  var cb = box(e, 5, f, f, R5), c10 = crossX(cb, 10), rings = [line(8, e, 8, 7), line(16, e, 16, 7)];
  var div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + sw, 10, c10[1] - sw, 10), dateB = box(12.5, 13, 17.5, 18, 1.5);
  I['calendar-01'] = { stroke: [cb, div].concat(rings), fill: [cb], cut: [divCut], halo: rings, add: rings };
  I['calendar-02'] = { stroke: [cb, div, dateB].concat(rings), fill: [cb], cut: [divCut, dateB], halo: rings, add: rings };
  I['calendar-03'] = { stroke: [cb, line(7.5, 12, 16.5, 12), line(7.5, 16, 12.5, 16)].concat(rings), fill: [cb],
    cut: [line(7.5, 12, 16.5, 12), line(7.5, 16, 12.5, 16)], halo: rings, add: rings };
  // message
  var bub = poly([[e, 4], [f, 4], [f, 17], [9.5, 17], [e, 20.5]], [R5, R5, R5, 2, 1], true);
  I['message-01'] = { stroke: [bub] };
  I['message-02'] = { stroke: [bub, line(7.5, 9, 16.5, 9), line(7.5, 12.5, 13, 12.5)], fill: [bub], cut: [line(7.5, 9, 16.5, 9), line(7.5, 12.5, 13, 12.5)] };
  I['message-03'] = { stroke: [bub, dot(8, 10.5), dot(12, 10.5), dot(16, 10.5)], fill: [bub], holes: [circle(8, 10.5, 1.25), circle(12, 10.5, 1.25), circle(16, 10.5, 1.25)] };
  // bell
  var bell = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), clap = line(10, 20.5, 14, 20.5);
  var bell2 = poly([[4, 18], [6, 15.5], [6, 6], [18, 6], [18, 15.5], [20, 18]], [1.25, 2.5, 6, 6, 2.5, 1.25], true);
  var clap2 = poly([[9.75, 20.25], [12, 21.5], [14.25, 20.25]], [0, 2.5, 0]), stem = line(12, 3.25, 12, 6);
  var dome = c => poly([[6, 17], [6, 3.5], [18, 3.5], [18, 17]], [0, 6, 6, 0], c);
  I['bell-01'] = { stroke: [bell, clap], fill: [bell], add: [clap] };
  I['bell-02'] = { stroke: [bell2, stem, clap2], fill: [bell2], add: [stem, clap2] };
  I['bell-03'] = { stroke: [dome(false), line(3.5, 17, 20.5, 17), clap], fill: [dome(true)], add: [line(3.5, 17, 20.5, 17), clap] };
  // lock
  var lb = box(4, 10, 20, f, 4), shk = poly([[8, 10], [8, e], [16, e], [16, 10]], [0, 3.5, 3.5, 0]), key = line(12, 14.5, 12, 16.5);
  var lb2 = box(3.5, 11, 20.5, f, 4.5), shk2 = poly([[7.5, 11], [7.5, e], [16.5, e], [16.5, 11]], [0, 4, 4, 0]);
  var lb3 = box(5, 9.5, 19, f, R5), shk3 = poly([[8.5, 9.5], [8.5, e], [15.5, e], [15.5, 9.5]], [0, 2, 2, 0]);
  I['lock-01'] = { stroke: [lb, shk, key], fill: [lb], add: [shk], cut: [key] };
  I['lock-02'] = { stroke: [lb2, shk2, circle(12, 16, 1.5)], fill: [lb2], add: [shk2], holes: [circle(12, 16, 1.75)] };
  I['lock-03'] = { stroke: [lb3, shk3, dot(12, 15.25)], fill: [lb3], add: [shk3], holes: [circle(12, 15.25, 1.5)] };
  // settings
  var hub = circle(12, 12, 3);
  var g6 = gear(12, 12, 6, 9.25 - (sw - 1.5) / 2, 7 - (sw - 1.5) / 2, 0.24, 0.2, 1.5), g8 = gear(12, 12, 8, 9, 7.1, 0.17, 0.14, 1.1);
  var sl = [line(e, 7, 12.5, 7), line(17.5, 7, f, 7), line(e, 17, 6.5, 17), line(11.5, 17, f, 17)], kn = [circle(15, 7, 2.5), circle(9, 17, 2.5)];
  I['settings-01'] = { stroke: [g6, hub], fill: [g6], holes: [hub] };
  I['settings-02'] = { stroke: [g8, hub], fill: [g8], holes: [hub] };
  I['settings-03'] = { stroke: sl.concat(kn), fill: kn, add: sl };
  // user
  var head = circle(12, 7, 7 - e), torso = c => poly([[4.5, f], [4.5, 15], [19.5, 15], [19.5, f]], [0, R5, R5, 0], c);
  var uf = box(e, e, f, f, R5), legY = crossY(uf, 6.75)[1];
  var bust = c => poly([[6.75, c ? f + 3 : legY], [6.75, 16.25], [17.25, 16.25], [17.25, c ? f + 3 : legY]], [0, 3.5, 3.5, 0], c);
  I['user-01'] = { stroke: [head, torso(false)], fill: [head, torso(true)] };
  I['user-02'] = { stroke: [uf, circle(12, 9.5, 3), bust(false)], fill: [uf], holes: [circle(12, 9.5, 3), bust(true)], tint: [uf] };
  I['user-03'] = { stroke: [box(8, e, 16, 11, 2), torso(false)], fill: [box(8, e, 16, 11, 2), torso(true)] };
  // new icons
  var frame = box(e, e, f, f, R5), plus = [line(12, 8, 12, 16), line(8, 12, 16, 12)];
  I['add-square'] = { stroke: [frame].concat(plus), fill: [frame], cut: plus };
  var ring = circle(12, 12, 12 - e), tick = poly([[8, 12.25], [10.75, 15], [16, 9.25]], [0, 1.5, 0]);
  I['check-circle'] = { stroke: [ring, tick], fill: [ring], cut: [tick] };
  var bin = c => poly([[5.5, 6], [6.5, f], [17.5, f], [18.5, 6]], [0, 3, 3, 0], c), lid = line(e + 0.5, 6, f - 0.5, 6), handle = poly([[9, 6], [9, e], [15, e], [15, 6]], [0, 1.5, 1.5, 0]);
  var bl = [line(10, 10.5, 10, 16.5), line(14, 10.5, 14, 16.5)];
  I['trash'] = { stroke: [bin(false), lid, handle].concat(bl), fill: [bin(true)], add: [lid, handle], cut: bl };
  var pu = unit([1, -1]), pn = unit([1, 1]), tip = [8.75, 15.25], pb = add(tip, mul(pu, 2.75)), pe = add(tip, mul(pu, 13));
  var pen = poly([tip, add(pb, mul(pn, -1.75)), add(pe, mul(pn, -1.75)), add(pe, mul(pn, 1.75)), add(pb, mul(pn, 1.75))], [0.6, 1, 1.5, 1.5, 1], true);
  var openFrame = poly([[11, e], [e, e], [e, f], [f, f], [f, 13]], [0, R5, R5, R5, 0]);
  I['edit'] = { stroke: [openFrame, pen], fill: [], under: [openFrame], halo: [pen], addFill: [pen] };
  I['heart'] = { stroke: [poly([[12, 20.5], [e, 11.5], [e, 4], [9.5, 4], [12, 6.5], [14.5, 4], [f, 4], [f, 11.5]], [1.5, 3, 4.5, 3, 1.5, 3, 4.5, 3], true)] };
  I['star'] = { stroke: [star(12, 12.5, 5, 10, 5.25, 1.25, 1)] };
  I['bookmark'] = { stroke: [poly([[5.5, f], [5.5, e], [18.5, e], [18.5, f], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true)] };
  var hands = poly([[12, 7], [12, 12], [15.5, 14]], [0, 1.5, 0]);
  I['clock'] = { stroke: [ring, hands], fill: [ring], cut: [hands] };
  var ml = crossX(frame, 16.5)[0], mr = crossX(frame, 17)[1], mount = poly([[ml, 16.5], [8, 11.5], [12, 15], [15.5, 12], [mr, 17]], [0, 2, 2, 2, 0]);
  I['image'] = { stroke: [frame, mount, circle(15.5, 7.75, 1.75)], fill: [frame], cut: [mount], holes: [circle(15.5, 7.75, 2)] };
  var arrow = [line(12, e, 12, 14), poly([[7.5, 9.75], [12, 14.25], [16.5, 9.75]], [0, 1.5, 0])];
  var tray = c => poly([[e, 15], [e, f], [f, f], [f, 15]], [0, 4, 4, 0], c);
  I['download'] = { stroke: [tray(false)].concat(arrow), fill: [tray(true)], halo: arrow, add: arrow, tint: [tray(true)] };

  return Object.keys(I).map(name => {
    var ic = I[name], hadFill = ic.fill !== undefined; ic.name = name;
    ['under', 'cut', 'halo', 'holes', 'add', 'addFill'].forEach(k => ic[k] = ic[k] || []);
    if (!hadFill) ic.fill = ic.stroke.slice();
    ic.tint = ic.tint || ic.fill.concat(ic.addFill);
    var b = bounds(ic.stroke), dx = fx(12 - (b[0] + b[2]) / 2), dy = fx(12 - (b[1] + b[3]) / 2);
    if (dx || dy) ['stroke', 'fill', 'under', 'cut', 'halo', 'holes', 'add', 'addFill', 'tint'].forEach(k => ic[k] = ic[k].map(d => shift(d, dx, dy)));
    ic.bb = bounds(ic.stroke).map(fx); return ic;
  });
}

var VARIANTS = {
  A: { sw: 1.5, rule: RULES.flat(1, 0.8), title: 'Current', note: '1.5 px · 80% · 1.0×' },
  B: { sw: 2, rule: RULES.flat(1, 0.8), title: 'Bold', note: '2 px · 80% · 1.0×' },
  C: { sw: 2, rule: RULES.flat(1.3, 1), title: 'Bold, pronounced', note: '2 px · 100% · 1.3×' },
  D: { sw: 2, rule: RULES.flat(1.6, 1), title: 'Bold, max squircle', note: '2 px · 100% · 1.6×' },
  E: { sw: 2, rule: RULES.hybrid(), title: 'Hybrid (optical corners)', note: '2 px · small corners 1.3× 100% → big corners 1.0× 80%', chosen: true },
};

if (typeof module !== 'undefined') module.exports = { build, VARIANTS, bounds, RULES };
