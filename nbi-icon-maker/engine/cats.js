// v0.4 categories: AI, Dashboard, System, Essentials (25 each). Needs the engine from squircle.js.
// Extra primitives: elliptical arcs, the AI sparkle, rotation/mirroring of point lists.
function arcSeg(cx, cy, rx, ry, a0, a1) {
  var t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, n = Math.max(1, Math.ceil(Math.abs(t1 - t0) / (Math.PI / 2) - 1e-9)), dt = (t1 - t0) / n, d = '';
  var E = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)], D = t => [-rx * Math.sin(t), ry * Math.cos(t)], h = 4 / 3 * Math.tan(dt / 4);
  for (var i = 0; i < n; i++) { var s = t0 + i * dt, e = s + dt;
    d += ' C ' + P(add(E(s), mul(D(s), h))) + ' ' + P(sub(E(e), mul(D(e), h))) + ' ' + P(E(e)); }
  return d;
}
var arc = (cx, cy, rx, ry, a0, a1) => 'M ' + P([cx + rx * Math.cos(a0 * Math.PI / 180), cy + ry * Math.sin(a0 * Math.PI / 180)]) + arcSeg(cx, cy, rx, ry, a0, a1);
var ellipse = (cx, cy, rx, ry) => arc(cx, cy, rx, ry, 0, 360) + ' Z';
var rotP = (pts, deg, c) => { c = c || [12, 12]; var t = deg * Math.PI / 180; return pts.map(p => add(c, rot(sub(p, c), t))); };
var mx = pts => pts.map(p => [24 - p[0], p[1]]);
// AI sparkle: 4-point star, soft tips, concave sides
function sp(cx, cy, r) {
  var pts = [], rr = [];
  for (var k = 0; k < 8; k++) { var a = (-90 + k * 45) * Math.PI / 180, rad = k % 2 ? r * 0.3 : r;
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); rr.push(k % 2 ? r * 0.55 : Math.max(0.4, r * 0.1)); }
  return poly(pts, rr, true);
}
// Small sparkles are filled accents (fillIn) in every style.
// badge: object with an open gap for the sparkle; Solid gets a 1px gap band; Duotone tint is cleared around the badge.
var badge = (open, closed, s, clear, x) => Object.assign({ stroke: open, fillIn: [s], addFillIn: [s], fill: closed, tint: closed, tintCut: [clear] }, x || {});
// inner: sparkle inside the object; Solid shows it as a cut-out.
var inner = (obj, fill, s, x) => Object.assign({ stroke: obj, fillIn: [s], fill: fill, holes: [s] }, x || {});
// loose: stroked parts + filled sparkles, no body.
var loose = (lines, sps, x) => Object.assign({ stroke: lines, fillIn: sps, addFillIn: sps, fill: [], add: lines, tint: [] }, x || {});
var KEYS = ['stroke', 'fill', 'under', 'cut', 'halo', 'holes', 'add', 'addFill', 'fillIn', 'addFillIn', 'tint', 'tintCut'];

// Keep every off-family slash centred on its own base, not the combined bounds.
var centeredSlash = base => { var b = bounds(base), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; return line(cx - 8, cy - 8, cx + 8, cy + 8); };
function centerOffSlash(ic) {
  if (!/-off$/.test(ic.name)) return;
  var sl = ic.stroke.find(d => { var t = d.trim().split(/\s+/); return t.length === 6 && t[0] === 'M' && t[3] === 'L' && Math.abs((+t[4] - +t[1]) - (+t[5] - +t[2])) < .05 && +t[4] - +t[1] > 12; });
  if (!sl) return;
  var next = centeredSlash(ic.stroke.filter(d => d !== sl));
  KEYS.forEach(k => ic[k] = ic[k].map(d => d === sl ? next : d));
}

function finalize(I, cat) {
  return Object.keys(I).map(name => {
    var ic = I[name], hadFill = ic.fill !== undefined, hadTint = ic.tint !== undefined; ic.name = name; ic.cat = cat;
    KEYS.forEach(k => ic[k] = ic[k] || []);
    if (!hadFill) ic.fill = ic.stroke.slice();
    if (!hadTint) ic.tint = ic.fill.concat(ic.addFill);
    if (typeof snapJoins === 'function') snapJoins(ic);
    centerOffSlash(ic);
    var sb = bounds(ic.stroke), fb = ic.fillIn.length ? bounds(ic.fillIn) : [1e9, 1e9, -1e9, -1e9];
    var v = [Math.min(sb[0] - 1, fb[0]), Math.min(sb[1] - 1, fb[1]), Math.max(sb[2] + 1, fb[2]), Math.max(sb[3] + 1, fb[3])];
    var dx = fx(12 - (v[0] + v[2]) / 2), dy = fx(12 - (v[1] + v[3]) / 2);
    if (dx || dy) KEYS.forEach(k => ic[k] = ic[k].map(d => shift(d, dx, dy)));
    ic.bb = bounds(ic.stroke).map(fx); ic.vb = v.map((n, i) => fx(n + (i % 2 ? dy : dx))); return ic;
  });
}
var E = 3, F = 21, R5 = 5;
var frame = () => box(E, E, F, F, R5);
var cloudPts = [[E, 19], [E, 12.5], [7.5, 12.5], [7.5, 6.5], [16.5, 6.5], [16.5, 10.5], [F, 10.5], [F, 19]];
var cloud = () => poly(cloudPts, [3.5, 3.5, 1.5, 4.5, 4.5, 1.5, 3.5, 3.5], true);
// Shield: flat top, straight shoulders, round belly coming to a soft point (v1.5; the old one peaked at both ends and read as a gem).
var shieldPts = [[4.5, 3.5], [19.5, 3.5], [19.5, 13], [12, 22.25], [4.5, 13]], shield = () => poly(shieldPts, [3.5, 3.5, 8, 3, 8], true);
var gear6 = () => gear(12, 12, 6, 9, 6.75, 0.24, 0.2, 1.5);
var chev = (pts, r) => poly(pts, [0, r || 1.5, 0]);
// arrowhead chevron with its tip at `tip`, pointing along `dir`
var head = (tip, dir, size) => { var u = unit(dir); return chev([add(tip, mul(rot(u, Math.PI * 0.75), size)), tip, add(tip, mul(rot(u, -Math.PI * 0.75), size))], 1.5); };
var pen = (tip, dir, L, w) => { var u = unit(dir), n = [-u[1], u[0]], b = add(tip, mul(u, 2.75)), e = add(tip, mul(u, L));
  return poly([tip, add(b, mul(n, w / 2)), add(e, mul(n, w / 2)), add(e, mul(n, -w / 2)), add(b, mul(n, -w / 2))], [0.6, 1, 1.5, 1.5, 1], true); };

function AI() {
  var I = {};
  var big = sp(10.25, 13.5, 7.5), sm = sp(18.25, 5.75, 4);
  I['sparkles'] = { stroke: [big], fillIn: [sm], addFillIn: [sm], fill: [big] };
  I['sparkle'] = { stroke: [sp(12, 12, 9.5)] };
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  I['ai-chat'] = badge([poly([[11.5, 4], [E, 4], [E, 20.5], [9.5, 17], [F, 17], [F, 12]], [0, R5, 1, 2, R5, 0])], [bub], sp(18, 5.75, 4), circle(18, 5.75, 6));
  var lens = circle(11, 11, 8), hs = 11 + 8 * 0.7071;
  I['ai-search'] = inner([lens, line(hs, hs, F, F)], [lens], sp(11, 11, 4.25), { add: [line(hs, hs, F, F)] });
  var ml = crossX(frame(), 16.5)[0], mr = crossX(frame(), 17)[1];
  var mount = poly([[ml, 16.5], [8, 11.5], [12, 15], [15.5, 12], [mr, 17]], [0, 2, 2, 2, 0]);
  I['ai-image'] = inner([frame(), mount], [frame()], sp(15.5, 8, 3.25), { cut: [mount] });
  I['magic-wand'] = loose([line(4, 20, 13, 11)], [sp(17.25, 6.75, 4.25), sp(8, 6.5, 2.75), sp(18.5, 16, 2.5)]);
  var lobe = [[12, 3.5], [8, 3.5], [5.5, 5.5], [E, 7.5], [E, 11], [4.5, 12.25], [E, 13.5], [E, 17], [5.5, 18.5], [8, 20.5], [12, 20.5]];
  var lr = [0, 2.5, 1.5, 2.5, 2, 1.25, 2, 2.5, 1.5, 2.5, 0];
  I['brain'] = { stroke: [poly(lobe, lr), poly(mx(lobe), lr), line(12, 3.5, 12, 20.5)],
    fill: [poly(lobe.concat(mx(lobe).reverse().slice(1, -1)), lr.concat(lr.slice(1, -1).reverse()), true)], cut: [line(12, 5.5, 12, 18.5)] };
  var head = box(5.5, 8, 18.5, 20, 4.5), ears = [line(E, 12.5, E, 15.5), line(F, 12.5, F, 15.5)], ant = [line(12, 5.5, 12, 8), circle(12, 4.25, 1.25)];
  I['robot'] = { stroke: [head, dot(9.5, 13.5), dot(14.5, 13.5), line(10.5, 17, 13.5, 17)].concat(ears, ant), fill: [head], add: ears.concat(ant),
    holes: [circle(9.5, 13.5, 1.25), circle(14.5, 13.5, 1.25)], cut: [line(10.5, 17, 13.5, 17)], tint: [head] };
  var chip = box(6, 6, 18, 18, 3.5), pins = [];
  [9, 12, 15].forEach(v => pins.push(line(v, E, v, 6), line(v, 18, v, F), line(E, v, 6, v), line(18, v, F, v)));
  I['ai-chip'] = inner([chip].concat(pins), [chip], sp(12, 12, 4), { add: pins });
  I['ai-voice'] = loose([line(4, 9.5, 4, 14.5), line(8, 5, 8, 19), line(12, 8.5, 12, 15.5), line(16, 3.5, 16, 9)], [sp(17.25, 16, 4.25)]);
  var docL = [line(8.5, 7.5, 15.5, 7.5), line(8.5, 11, 12.5, 11)];
  I['ai-document'] = badge([poly([[19, 12.5], [19, E], [5, E], [5, F], [12.5, F]], [0, 4.5, 4.5, 4.5, 0])].concat(docL), [box(5, E, 19, F, 4.5)], sp(17.75, 17.75, 4), circle(17.75, 17.75, 6), { cut: docL });
  var field = box(E, 6, F, 18, 4.5);
  I['prompt'] = inner([field, line(7.5, 10, 7.5, 14)], [field], sp(15, 12, 3.5), { cut: [line(7.5, 10, 7.5, 14)] });
  I['ai-cloud'] = inner([cloud()], [cloud()], sp(12, 14, 3.5));
  I['ai-code'] = loose([chev([[8, 7], [3.5, 12], [8, 17]]), chev([[16, 7], [20.5, 12], [16, 17]])], [sp(12, 12, 4)]);
  var uh = circle(10, 7, 4);
  I['ai-user'] = badge([uh, poly([[3.5, F], [3.5, 15], [12.5, 15]], [0, R5, 0])], [uh, poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true)],
    sp(17.75, 17.5, 4), circle(17.75, 17.5, 6));
  var bulb = poly([[9, 16], [9, 14.5], [5, 10.5], [5, 3], [19, 3], [19, 10.5], [15, 14.5], [15, 16]], [0, 1.5, 3, 7, 7, 3, 1.5, 0], true);
  I['ai-idea'] = inner([bulb, line(9.5, 19, 14.5, 19)], [bulb], sp(12, 8.5, 3.5), { add: [line(9.5, 19, 14.5, 19)] });
  I['ai-settings'] = inner([gear6()], [gear6()], sp(12, 12, 4));
  I['ai-shield'] = inner([shield()], [shield()], sp(12, 11.5, 4.25));
  var cam = box(E, 6, 15.5, 18, 4), lensV = poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0]);
  I['ai-video'] = inner([cam, lensV], [cam, poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0], true)], sp(9.25, 12, 3.5));
  var nodes = [[5, 5.5], [5, 18.5], [19, 5.5], [19, 18.5]], hub = circle(12, 12, 2.75), links = nodes.map(n => line(...toward(n, [12, 12], 2.25), ...toward([12, 12], n, 2.75)));
  I['neural-network'] = { stroke: [hub].concat(nodes.map(n => circle(n[0], n[1], 2)), links), fill: [hub].concat(nodes.map(n => circle(n[0], n[1], 2))), add: links };
  var hex = poly([[12, E], [19.5, 7.25], [19.5, 16.75], [12, F], [4.5, 16.75], [4.5, 7.25]], [2.5, 2.5, 2.5, 2.5, 2.5, 2.5], true);
  var yl = [poly([toward([4.5, 7.25], [12, 12], 1.5), [12, 11.75], toward([19.5, 7.25], [12, 12], 1.5)], [0, 1.5, 0]), line(12, 11.75, 12, 19.25)];
  I['model'] = { stroke: [hex].concat(yl), fill: [hex], cut: yl };
  I['ai-scan'] = loose([chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)], [sp(12, 12, 5)]);
  var pn = pen([4, 20], [1, -1], 15.5, 3.5), s1 = sp(7, 7, 4), s2 = sp(18, 17, 2.75);
  I['ai-edit'] = { stroke: [pn], fillIn: [s1, s2], addFillIn: [s1, s2], fill: [pn] };
  var fb = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  I['ai-folder'] = inner([fb], [fb], sp(12, 13.5, 3.75));
  I['ai-text'] = loose([line(E, 6, F, 6), line(E, 12, 13, 12), line(E, 18, 10, 18)], [sp(17.75, 16.25, 4.25)]);
  return finalize(I, 'AI');
}

function DASH() {
  var I = {};
  var t4 = [box(E, E, 10.5, 13, 2), box(E, 16, 10.5, F, 1.5), box(13.5, E, F, 8, 1.5), box(13.5, 11, F, F, 2)];
  I['dashboard'] = { stroke: t4 };
  I['grid'] = { stroke: [box(E, E, 10.5, 10.5, 1.75), box(13.5, E, F, 10.5, 1.75), box(E, 13.5, 10.5, F, 1.75), box(13.5, 13.5, F, F, 1.75)] };
  I['chart-bar'] = { stroke: [box(4, 12, 8, F, 1.5), box(10, E, 14, F, 1.5), box(16, 8, 20, F, 1.5)] };
  var ax = chev([[E, E], [E, F], [F, F]], 4), ln = poly([[7.5, 15], [11, 10.5], [14, 13.5], [19, 7.5]], [0, 1.5, 1.5, 0]);
  I['chart-line'] = { stroke: [ax, ln], fill: [], add: [ax, ln], tint: [] };
  var main = 'M 11 13 L 19 13' + arcSeg(11, 13, 8, 8, 0, 270) + ' Z', slice = 'M 13 11 L 13 3' + arcSeg(13, 11, 8, 8, 270, 360) + ' Z';
  I['chart-pie'] = { stroke: [main, slice], tint: [slice] };
  var fr = frame(), ab = [line(8, 16.5, 8, 14), line(12, 16.5, 12, 8.5), line(16, 16.5, 16, 11.5)];
  I['analytics'] = { stroke: [fr].concat(ab), fill: [fr], cut: ab };
  var board = box(E, E, F, 15.5, 3.5), pl = poly([[7, 11.5], [10, 8.5], [13, 10.5], [17, 6.5]], [0, 1.25, 1.25, 0]);
  I['presentation'] = { stroke: [board, pl, line(12, 15.5, 12, F), line(8.5, F, 15.5, F)], fill: [board], cut: [pl], add: [line(12, 15.5, 12, F), line(8.5, F, 15.5, F)] };
  var up = poly([[E, 17], [9, 11], [13, 15], [F, 7]], [0, 1.5, 1.5, 0]), uh = chev([[15.5, 7], [F, 7], [F, 12.5]], 2);
  I['trending-up'] = { stroke: [up, uh], fill: [], add: [up, uh], tint: [] };
  var dn = poly([[E, 7], [9, 13], [13, 9], [F, 17]], [0, 1.5, 1.5, 0]), dh = chev([[15.5, 17], [F, 17], [F, 11.5]], 2);
  I['trending-down'] = { stroke: [dn, dh], fill: [], add: [dn, dh], tint: [] };
  var pulse = poly([[E, 12], [7, 12], [9.5, 5], [14.5, 19], [17, 12], [F, 12]], [0, 1, 1, 1, 1, 0]);
  I['activity'] = { stroke: [pulse], fill: [], add: [pulse], tint: [] };
  var sx = crossY(fr, 9.5);
  I['layout-sidebar'] = { stroke: [fr, line(9.5, sx[0], 9.5, sx[1])], fill: [fr], cut: [line(9.5, sx[0] + 2, 9.5, sx[1] - 2)] };
  I['kanban'] = { stroke: [box(E, E, 10.5, 17.5, 2), box(13.5, E, F, 12, 2)] };
  var ty = crossX(fr, 9), tx = crossY(fr, 9.5);
  I['table'] = { stroke: [fr, line(ty[0], 9, ty[1], 9), line(9.5, 9, 9.5, tx[1])], fill: [fr], cut: [line(ty[0] + 2, 9, ty[1] - 2, 9), line(9.5, 9, 9.5, tx[1] - 2)] };
  var lst = [dot(4.5, 6), dot(4.5, 12), dot(4.5, 18), line(8.5, 6, 20, 6), line(8.5, 12, 20, 12), line(8.5, 18, 20, 18)];
  I['list'] = { stroke: lst, fill: [], add: lst, tint: [] };
  I['filter'] = { stroke: [poly([[E, 4], [F, 4], [14, 12.5], [14, 18.5], [10, F], [10, 12.5]], [2.5, 2.5, 2, 1.5, 1.5, 2], true)] };
  var so = [line(7, 20, 7, 4), chev([[3.5, 7.5], [7, 4], [10.5, 7.5]]), line(17, 4, 17, 20), chev([[13.5, 16.5], [17, 20], [20.5, 16.5]])];
  I['sort'] = { stroke: so, fill: [], add: so, tint: [] };
  var iy = crossX(fr, 13), tray = poly([[iy[0], 13], [7.5, 13], [9, 16], [15, 16], [16.5, 13], [iy[1], 13]], [0, 1.5, 1.5, 1.5, 1.5, 0]);
  I['inbox'] = { stroke: [fr, tray], fill: [fr], cut: [poly([[iy[0] + 2, 13], [7.5, 13], [9, 16], [15, 16], [16.5, 13], [iy[1] - 2, 13]], [0, 1.5, 1.5, 1.5, 1.5, 0])] };
  var doc = box(5, E, 19, F, 4), rb = [line(9, 17, 9, 14), line(12, 17, 12, 9.5), line(15, 17, 15, 12)];
  I['report'] = { stroke: [doc].concat(rb), fill: [doc], cut: rb };
  I['target'] = { stroke: [circle(12, 12, 9), circle(12, 12, 5), dot(12, 12)], fill: [circle(12, 12, 9)], cut: [circle(12, 12, 5)] };
  var wal = box(E, 5.5, F, F, 4.5), wy = crossX(wal, 9.5), wy2 = crossX(wal, 15.5);
  var pocket = poly([[wy[1], 9.5], [15.5, 9.5], [15.5, 15.5], [wy2[1], 15.5]], [0, 2.5, 2.5, 0]);
  I['wallet'] = { stroke: [wal, pocket, dot(18.25, 12.5)], fill: [wal], cut: [poly([[wy[1] - 2, 9.5], [15.5, 9.5], [15.5, 15.5], [wy2[1] - 2, 15.5]], [0, 2.5, 2.5, 0])], holes: [circle(18.25, 12.5, 1.25)] };
  var card = box(E, 5, F, 19, 4), cy = crossX(card, 9.5);
  I['credit-card'] = { stroke: [card, line(cy[0], 9.5, cy[1], 9.5), line(6.5, 15, 10, 15)], fill: [card], cut: [line(cy[0] + 2, 9.5, cy[1] - 2, 9.5), line(6.5, 15, 10, 15)] };
  var rc = poly([[5, F], [5, E], [19, E], [19, F], [16.67, 19.5], [14.33, F], [12, 19.5], [9.67, F], [7.33, 19.5]], [1, 4, 4, 1, 1, 1, 1, 1, 1], true), rl = [line(8.5, 8, 15.5, 8), line(8.5, 12, 15.5, 12), line(8.5, 16, 12, 16)];
  I['receipt'] = { stroke: [rc].concat(rl), fill: [rc], cut: rl };
  var h1 = circle(9, 8.5, 3.5), t1 = c => poly([[E, F], [E, 17.25], [15, 17.25], [15, F]], [0, 4, 4, 0], c), h2 = circle(16.75, 7, 2.75), back = chev([[17.5, 12.5], [F, 12.5], [F, 16.5]], 3.5);
  I['users'] = { stroke: [h1, t1(false), h2, back], fill: [h1, t1(true), h2], add: [back] };
  var bc = box(E, 7, F, F, 4.5), by = crossX(bc, 13), hd = poly([[9, 7], [9, E], [15, E], [15, 7]], [0, 1.5, 1.5, 0]);
  I['briefcase'] = { stroke: [bc, hd, line(by[0], 13, by[1], 13)], fill: [bc], add: [hd], cut: [line(by[0] + 2, 13, by[1] - 2, 13)] };
  var ga = arc(12, 13.5, 9, 9, 150, 390), nd = line(12, 13.5, 15.5, 9.5);
  I['gauge'] = { stroke: [ga, nd, dot(12, 13.5)], fill: [], add: [ga, nd, dot(12, 13.5)], tint: [] };
  return finalize(I, 'Dashboard');
}

function SYS() {
  var I = {}, fr = frame();
  var pw = [arc(12, 13, 8, 8, 300, 600), line(12, E, 12, 11)];
  I['power'] = { stroke: pw, fill: [], add: pw, tint: [] };
  var ra = 330 * Math.PI / 180, rEnd = [12 + 8.5 * Math.cos(ra), 12 + 8.5 * Math.sin(ra)], rt = [-Math.sin(ra), Math.cos(ra)];
  var rf = [arc(12, 12, 8.5, 8.5, 25, 330), head(add(rEnd, mul(rt, 0.75)), rt, 3.75)];
  I['refresh'] = { stroke: rf, fill: [], add: rf, tint: [] };
  I['cloud'] = { stroke: [cloud()] };
  var tray = c => poly([[E, 15], [E, F], [F, F], [F, 15]], [0, 4, 4, 0], c), ua = [line(12, 14, 12, E), chev([[7.5, 7.5], [12, E], [16.5, 7.5]])];
  I['upload'] = { stroke: [tray(false)].concat(ua), fill: [tray(true)], halo: ua, add: ua, tint: [tray(true)] };
  var wf = [arc(12, 19, 4, 4, 225, 315), arc(12, 19, 8.25, 8.25, 225, 315), arc(12, 19, 12.5, 12.5, 225, 315), dot(12, 19)];
  I['wifi'] = { stroke: wf, fill: [], add: wf, tint: [] };
  var bat = box(E, 7, 18.5, 17, 3.5), lv = [line(7, 10.5, 7, 13.5), line(10.5, 10.5, 10.5, 13.5)];
  I['battery'] = { stroke: [bat, line(F, 10.5, F, 13.5)].concat(lv), fill: [bat], add: [line(F, 10.5, F, 13.5)], cut: lv };
  var scr = box(E, E, F, 16, 4), st = [line(12, 16, 12, F), line(8, F, 16, F)];
  I['monitor'] = { stroke: [scr].concat(st), fill: [scr], add: st };
  var lt = box(5, 4, 19, 15.5, 3);
  I['laptop'] = { stroke: [lt, line(E, 19, F, 19)], fill: [lt], add: [line(E, 19, F, 19)] };
  var ph = box(6, E, 18, F, 4);
  I['smartphone'] = { stroke: [ph, line(10.5, 17.5, 13.5, 17.5)], fill: [ph], cut: [line(10.5, 17.5, 13.5, 17.5)] };
  var s1 = box(E, E, F, 10.5, 3.5), s2 = box(E, 13.5, F, F, 3.5), sl = [line(10.5, 6.75, 17, 6.75), line(10.5, 17.25, 17, 17.25)];
  I['server'] = { stroke: [s1, s2, dot(7, 6.75), dot(7, 17.25)].concat(sl), fill: [s1, s2], holes: [circle(7, 6.75, 1.25), circle(7, 17.25, 1.25)], cut: sl };
  var dbs = 'M 4 6 L 4 18' + arcSeg(12, 18, 8, 3, 180, 0) + ' L 20 6' + arcSeg(12, 6, 8, 3, 0, -180) + ' Z';
  I['database'] = { stroke: [ellipse(12, 6, 8, 3), line(4, 6, 4, 18), line(20, 6, 20, 18), arc(12, 18, 8, 3, 0, 180), arc(12, 12, 8, 3, 0, 180)],
    fill: [dbs], cut: [arc(12, 12, 8, 3, 0, 180), arc(12, 6, 8, 3, 0, 180)] };
  var tc = [chev([[7.5, 9], [10.5, 12], [7.5, 15]]), line(12.5, 15, 16.5, 15)];
  I['terminal'] = { stroke: [fr].concat(tc), fill: [fr], cut: tc };
  var cd = [chev([[8, 7], [3.5, 12], [8, 17]]), chev([[16, 7], [20.5, 12], [16, 17]]), line(14, 4.5, 10, 19.5)];
  I['code'] = { stroke: cd, fill: [], add: cd, tint: [] };
  var tk = poly([[8.75, 11.75], [11, 14], [15.25, 9.5]], [0, 1.5, 0]);
  I['shield-check'] = { stroke: [shield(), tk], fill: [shield()], cut: [tk] };
  var kr = circle(8, 16, 4.5), ks = [line(11.2, 12.8, 20, 4), line(17.5, 6.5, 19.5, 8.5), line(15, 9, 16.75, 10.75)];
  I['key'] = { stroke: [kr].concat(ks), fill: [kr], add: ks, holes: [circle(8, 16, 1.75)] };
  var eye = poly([[E - 0.5, 12], [12, 4.5], [F + 0.5, 12], [12, 19.5]], [2, 8, 2, 8], true), pu = circle(12, 12, 3);
  I['eye'] = { stroke: [eye, pu], fill: [eye], cut: [pu] };
  var sl2 = line(4.5, 4.5, 19.5, 19.5);
  I['eye-off'] = { stroke: [eye, pu, sl2], fill: [eye], cut: [pu], halo: [sl2], add: [sl2] };
  var rg = circle(12, 12, 9);
  I['info'] = { stroke: [rg, line(12, 11, 12, 16.5), dot(12, 7.75)], fill: [rg], cut: [line(12, 11, 12, 16.5)], holes: [circle(12, 7.75, 1.25)] };
  var tri = poly([[12, 3.5], [F, 19.5], [E, 19.5]], [1.5, 1.5, 1.5], true);
  I['alert'] = { stroke: [tri, line(12, 9.5, 12, 13.5), dot(12, 16.25)], fill: [tri], cut: [line(12, 9.5, 12, 13.5)], holes: [circle(12, 16.25, 1.25)] };
  var q = poly([[9.25, 9.5], [9.25, 7], [14.75, 7], [14.75, 10], [12, 11.5], [12, 13.25]], [0, 2.5, 2.5, 1.5, 1.5, 0]);
  I['help'] = { stroke: [rg, q, dot(12, 16.5)], fill: [rg], cut: [q], holes: [circle(12, 16.5, 1.25)] };
  var lk = [poly(rotP([[10.5, 8.5], [4, 8.5], [4, 15.5], [10.5, 15.5]], -45), [0, 3.5, 3.5, 0]), poly(rotP([[13.5, 8.5], [20, 8.5], [20, 15.5], [13.5, 15.5]], -45), [0, 3.5, 3.5, 0]), line(...rotP([[9, 12], [15, 12]], -45).flat())];
  I['link'] = { stroke: lk, fill: [], add: lk, tint: [] };
  var n1 = [18, 5.5], n2 = [6, 12], n3 = [18, 18.5], sh = [line(...toward(n2, n1, 2.75), ...toward(n1, n2, 2.75)), line(...toward(n2, n3, 2.75), ...toward(n3, n2, 2.75))];
  var nc = [n1, n2, n3].map(n => circle(n[0], n[1], 2.5));
  I['share'] = { stroke: nc.concat(sh), fill: nc, add: sh };
  var door = poly([[11, E], [E, E], [E, F], [11, F]], [0, 4.5, 4.5, 0]), la = [line(9, 12, F, 12), chev([[17, 8], [F, 12], [17, 16]])];
  I['logout'] = { stroke: [door].concat(la), fill: [], add: [door].concat(la), tint: [] };
  var pill = box(E, 6.5, F, 17.5, 5.5);
  I['toggle'] = { stroke: [pill, circle(15.5, 12, 2.75)], fill: [pill], holes: [circle(15.5, 12, 2.5)] };
  var bd = box(7, 8.5, 17, F, 5), bh = poly([[9, 8.5], [9, 5], [15, 5], [15, 8.5]], [0, 3, 3, 0]);
  var legs = [line(3.5, 13, 7, 13), line(4, 9, 7, 10.5), line(4, 18.5, 7, 17), line(20.5, 13, 17, 13), line(20, 9, 17, 10.5), line(20, 18.5, 17, 17)];
  I['bug'] = { stroke: [bd, bh, line(12, 12, 12, 18.5)].concat(legs), fill: [bd], add: [bh].concat(legs), cut: [line(12, 12, 12, 18.5)] };
  return finalize(I, 'System');
}

function ESS() {
  var I = {}, rg = circle(12, 12, 9);
  var only = (k, ps) => I[k] = { stroke: ps, fill: [], add: ps, tint: [] };
  only('plus', [line(12, 4, 12, 20), line(4, 12, 20, 12)]);
  only('minus', [line(4, 12, 20, 12)]);
  only('close', [line(5.5, 5.5, 18.5, 18.5), line(18.5, 5.5, 5.5, 18.5)]);
  only('check', [poly([[4, 12.5], [9.5, 18], [20, 6.5]], [0, 2, 0])]);
  only('chevron-right', [poly([[9, 4.5], [16.5, 12], [9, 19.5]], [0, 2, 0])]);
  only('chevron-down', [poly([[4.5, 9], [12, 16.5], [19.5, 9]], [0, 2, 0])]);
  only('arrow-right', [line(4, 12, 20, 12), chev([[13.5, 5.5], [20, 12], [13.5, 18.5]])]);
  only('arrow-up-right', [line(5.5, 18.5, 18, 6), chev([[8.5, 5.5], [18.5, 5.5], [18.5, 15.5]], 2)]);
  only('menu', [line(4, 6, 20, 6), line(4, 12, 20, 12), line(4, 18, 20, 18)]);
  only('more', [dot(5, 12), dot(12, 12), dot(19, 12)]);
  var front = box(8.5, 8.5, F, F, 4), back = poly([[5.75, 15.5], [E, 15.5], [E, E], [15.5, E], [15.5, 5.75]], [0, 4, 4, 4, 0]);
  I['copy'] = { stroke: [front, back], fill: [front], add: [back] };
  var clip = box(9, E, 15, 7, 1.5), brd = poly([[9, 5], [5, 5], [5, F], [19, F], [19, 5], [15, 5]], [0, 4, 4, 4, 4, 0]), cl = [line(9, 12, 15, 12), line(9, 16, 13, 16)];
  I['clipboard'] = { stroke: [brd, clip].concat(cl), fill: [box(5, 5, 19, F, 4)], cut: cl, halo: [clip], addFill: [clip] };
  var plane = poly([[3.5, 4], [F, 12], [3.5, 20], [6.5, 12]], [1.5, 1.5, 1.5, 1], true);
  I['send'] = { stroke: [plane, line(6.5, 12, 11.5, 12)], fill: [plane], cut: [line(7.5, 12, 12, 12)] };
  var pin = poly([[12, F], [4.5, 12], [4.5, E], [19.5, E], [19.5, 12]], [1.5, 4, 7.5, 7.5, 4], true);
  I['map-pin'] = { stroke: [pin, circle(12, 9.75, 2.75)], fill: [pin], holes: [circle(12, 9.75, 2.75)] };
  I['globe'] = { stroke: [rg, ellipse(12, 12, 4, 9), line(E, 12, F, 12)], fill: [rg], cut: [ellipse(12, 12, 4, 9), line(5, 12, 19, 12)] };
  I['phone'] = { stroke: [poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true)] };
  var cb = box(E, 6.5, F, 20, 4.5), bump = poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0]), lens = circle(12, 13.25, 3.5);
  I['camera'] = { stroke: [cb, bump, lens], fill: [cb, poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0], true)], cut: [lens] };
  var cap = box(8.5, E, 15.5, 14, 3.5), u = poly([[5, 11], [5, 17.5], [19, 17.5], [19, 11]], [0, 6, 6, 0]);
  I['mic'] = { stroke: [cap, u, line(12, 17.5, 12, F)], fill: [cap], add: [u, line(12, 17.5, 12, F)] };
  I['play'] = { stroke: [poly([[6.5, 4], [20, 12], [6.5, 20]], [1.5, 1.5, 1.5], true)] };
  I['pause'] = { stroke: [box(6, 4.5, 10, 19.5, 2), box(14, 4.5, 18, 19.5, 2)] };
  var spk = poly([[E, 9], [7, 9], [12, 4.5], [12, 19.5], [7, 15], [E, 15]], [1.5, 1, 1.5, 1.5, 1, 1.5], true), waves = [arc(13, 12, 4, 4, -45, 45), arc(13, 12, 8, 8, -45, 45)];
  I['volume'] = { stroke: [spk].concat(waves), fill: [spk], add: waves };
  var doc = poly([[5, E], [14, E], [19, 8], [19, F], [5, F]], [4, 1.5, 1.5, 4, 4], true), fold = poly([[14, E], [14, 8], [19, 8]], [0, 2, 0]);
  I['file'] = { stroke: [doc, fold], fill: [doc], cut: [poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0])] };
  var tg = poly([[3.5, 3.5], [11.5, 3.5], [20.5, 12.5], [12.5, 20.5], [3.5, 11.5]], [3, 2, 2.5, 2, 3], true);
  I['tag'] = { stroke: [tg, circle(8, 8, 1.5)], fill: [tg], holes: [circle(8, 8, 1.75)] };
  var flg = poly([[5, 4], [19.5, 4], [16, 9.25], [19.5, 14.5], [5, 14.5]], [1.5, 1.5, 1.5, 1.5, 1.5], true);
  I['flag'] = { stroke: [flg, line(5, 4, 5, F)], fill: [flg], add: [line(5, 4, 5, F)] };
  var bag = box(4, 7.5, 20, F, 4), hnd = poly([[8.5, 7.5], [8.5, E], [15.5, E], [15.5, 7.5]], [0, 3.5, 3.5, 0]);
  I['shopping-bag'] = { stroke: [bag, hnd], fill: [bag], add: [hnd] };
  return finalize(I, 'Essentials');
}

if (typeof module !== 'undefined') module.exports = { AI, DASH, SYS, ESS };
