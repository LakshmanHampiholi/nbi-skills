// v0.5 batch I/J: Development, Math, Health, UI & Text. Needs squircle.js + cats.js..cats5.js.
// Catmull-Rom through points -> closed cubic path (organic shapes like the lemniscate)
function smoothClosed(pts) {
  var n = pts.length, d = 'M ' + P(pts[0]);
  for (var i = 0; i < n; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ' C ' + P(add(p1, mul(sub(p2, p0), 1 / 6))) + ' ' + P(sub(p2, mul(sub(p3, p1), 1 / 6))) + ' ' + P(p2); }
  return d + ' Z';
}
var heartP = () => poly([[12, 20.5], [E, 11.5], [E, 4], [9.5, 4], [12, 6.5], [14.5, 4], [F, 4], [F, 11.5]], [1.5, 3, 4.5, 3, 1.5, 3, 4.5, 3], true);
var node = (x, y) => circle(x, y, 2.25);
var vline = x => { var h = crossY(frame(), x); return line(x, h[0], x, h[1]); };
var hline = y => { var h = crossX(frame(), y); return line(h[0], y, h[1], y); };
var vcut = x => { var h = crossY(frame(), x); return line(x, h[0] + 2, x, h[1] - 2); };
var hcut = y => { var h = crossX(frame(), y); return line(h[0] + 2, y, h[1] - 2, y); };

function DEV() {
  var I = {};
  var gb = [node(6, 5.5), node(6, 18.5), node(18, 8)], gbl = [line(6, 7.75, 6, 16.25), poly([[18, 10.25], [18, 14], [6, 14]], [0, 4, 0])];
  I['git-branch'] = { stroke: gb.concat(gbl), fill: gb, add: gbl };
  I['git-commit'] = { stroke: [circle(12, 12, 3.5), line(E, 12, 8.5, 12), line(15.5, 12, F, 12)], fill: [circle(12, 12, 3.5)], add: [line(E, 12, 8.5, 12), line(15.5, 12, F, 12)] };
  var gm = [node(6, 5.5), node(18, 18)], gml = [line(6, 7.75, 6, F), poly([[6, 10], [6, 18], [15.75, 18]], [0, 6, 0])];
  I['git-merge'] = { stroke: gm.concat(gml), fill: gm, add: gml };
  var gp = [node(6, 5.5), node(6, 18.5), node(18, 18.5)], gpl = [line(6, 7.75, 6, 16.25), poly([[18, 16.25], [18, 7], [12, 7]], [0, 3, 0]), chev([[14.5, 4.5], [12, 7], [14.5, 9.5]])];
  I['git-pull-request'] = { stroke: gp.concat(gpl), fill: gp, add: gpl };
  var br = poly([[8.5, 4], [6.5, 4], [6.5, 10], [4, 12], [6.5, 14], [6.5, 20], [8.5, 20]], [0, 2, 1.5, 1, 1.5, 2, 0]);
  I['braces'] = lines([br, mirD(br)]);
  var hex = poly([[12, E], [19.5, 7.25], [19.5, 16.75], [12, F], [4.5, 16.75], [4.5, 7.25]], [2.5, 2.5, 2.5, 2.5, 2.5, 2.5], true);
  var yl = [poly([toward([4.5, 7.25], [12, 12], 1.5), [12, 11.75], toward([19.5, 7.25], [12, 12], 1.5)], [0, 1.5, 0]), line(12, 11.75, 12, 19.25), line(8.25, 5.25, 15.75, 9.5)];
  I['package'] = { stroke: [hex].concat(yl), fill: [hex], cut: yl };
  var cu = cloudAt(0, -0.5, 1), upA = [line(12, 17, 12, 11.5), chev([[9.5, 14], [12, 11.5], [14.5, 14]])], dnA = [line(12, 11, 12, 16.5), chev([[9.5, 14], [12, 16.5], [14.5, 14]])];
  I['cloud-upload'] = { stroke: [cu].concat(upA), fill: [cu], cut: upA };
  I['cloud-download'] = { stroke: [cu].concat(dnA), fill: [cu], cut: dnA };
  I['cloud-check'] = { stroke: [cu, poly([[9, 14], [11, 16], [15, 12]], [0, 1, 0])], fill: [cu], cut: [poly([[9, 14], [11, 16], [15, 12]], [0, 1, 0])] };
  var w1 = box(E, E, 10, 10, 2.5), w2 = box(14, 14, F, F, 2.5), wl = poly([[6.5, 10], [6.5, 17.5], [14, 17.5]], [0, 3.5, 0]);
  I['workflow'] = { stroke: [w1, w2, wl], fill: [w1, w2], add: [wl] };
  var dm = (cx, cy) => poly([[cx, cy - 3], [cx + 3, cy], [cx, cy + 3], [cx - 3, cy]], [1, 1, 1, 1], true);
  var dms = [dm(12, 6), dm(18, 12), dm(12, 18), dm(6, 12)];
  I['component'] = { stroke: dms };
  var bl = [box(E, E, 10, 10, 2), box(E, 14, 10, F, 2), box(14, 14, F, F, 2), rotD(box(14.5, 3.5, 20.5, 9.5, 2), 45, [17.5, 6.5])];
  I['blocks'] = { stroke: bl };
  var hd = poly([[E, 13], [6.5, 5], [17.5, 5], [F, 13], [F, F], [E, F]], [1.5, 2, 2, 1.5, 3, 3], true);
  I['hard-drive'] = { stroke: [hd, line(E, 13, F, 13), dot(7.5, 17)], fill: [hd], cut: [line(5, 13, 19, 13)], holes: [circle(7.5, 17, 1.25)] };
  return finalize(I, 'Development');
}

function MATH() {
  var I = {};
  I['divide'] = { stroke: [line(4, 12, 20, 12), dot(12, 6.5), dot(12, 17.5)], fill: [], add: [line(4, 12, 20, 12)], addFill: [circle(12, 6.5, 1), circle(12, 17.5, 1)], tint: [] };
  I['equal'] = lines([line(5, 9, 19, 9), line(5, 15, 19, 15)]);
  I['not-equal'] = lines([line(5, 9, 19, 9), line(5, 15, 19, 15), line(15.5, 4.5, 8.5, 19.5)]);
  var lem = []; for (var k = 0; k < 40; k++) { var t = k / 40 * 2 * Math.PI, den = 1 + Math.sin(t) ** 2; lem.push([12 + 9 * Math.cos(t) / den, 12 + 9 * Math.sin(t) * Math.cos(t) / den]); }
  I['infinity'] = lines([smoothClosed(lem)]);
  I['sigma'] = lines([poly([[18, 4], [6, 4], [12.5, 12], [6, 20], [18, 20]], [0, 1.5, 1.5, 1.5, 0])]);
  I['pi'] = lines([line(4.5, 7, 19.5, 7), line(9, 7, 8, 19.5), poly([[15, 7], [15, 17], [17.5, 19.5]], [0, 2.5, 0])]);
  I['plus-minus'] = lines([line(12, 4, 12, 12), line(8, 8, 16, 8), line(8, 17.5, 16, 17.5)]);
  I['asterisk'] = lines([90, 30, 150].map(a => line(...polar([12, 12], 8.5, a), ...polar([12, 12], 8.5, a + 180))));
  I['square-root'] = lines([poly([[3.5, 13], [6, 13], [9.5, 20], [13.5, 4], [F, 4]], [0, 1, 1.5, 1.5, 0])]);
  var bk = poly([[8.5, 4], [5, 4], [5, 20], [8.5, 20]], [0, 2, 2, 0]);
  I['brackets'] = lines([bk, mirD(bk)]);
  return finalize(I, 'Math');
}

function HEALTH() {
  var I = {};
  var pulse = poly([[6.5, 11.5], [9, 11.5], [10.5, 9], [13, 14], [14.5, 11.5], [17.5, 11.5]], [0, 0.75, 0.75, 0.75, 0.75, 0]);
  I['heart-pulse'] = { stroke: [heartP(), pulse], fill: [heartP()], cut: [pulse] };
  I['heart-plus'] = { stroke: [heartP()].concat(MK.plus(12, 11)), fill: [heartP()], cut: MK.plus(12, 11) };
  var cap = rotD(box(4, 8.5, 20, 15.5, 3.5), -45), div = rotD(line(12, 8.5, 12, 15.5), -45);
  I['pill'] = { stroke: [cap, div], fill: [cap], cut: [div] };
  var kit = box(E, 6.5, F, F, 4), hdl = poly([[9, 6.5], [9, E], [15, E], [15, 6.5]], [0, 1.5, 1.5, 0]);
  I['first-aid'] = { stroke: [kit, hdl].concat(MK.plus(12, 13.75)), fill: [kit], add: [hdl], cut: MK.plus(12, 13.75) };
  var hb = box(5, E, 19, F, 3), hdr = poly([[10.5, F], [10.5, 17], [13.5, 17], [13.5, F]], [0, 1.25, 1.25, 0]);
  I['hospital'] = { stroke: [hb, hdr].concat(MK.plus(12, 9.5)), fill: [hb], cut: MK.plus(12, 9.5), holes: [poly([[10.5, F + 3], [10.5, 17], [13.5, 17], [13.5, F + 3]], [0, 1.25, 1.25, 0], true)] };
  var band = rotD(box(2.5, 8, 21.5, 16, 4), -45), pad = rotD(box(9.5, 9.5, 14.5, 14.5, 1.5), -45);
  I['bandage'] = { stroke: [band, pad], fill: [band], cut: [pad] };
  var cr = poly([[9, E], [15, E], [15, 9], [F, 9], [F, 15], [15, 15], [15, F], [9, F], [9, 15], [E, 15], [E, 9], [9, 9]], [1.5, 1.5, 1, 1.5, 1.5, 1, 1.5, 1.5, 1, 1.5, 1.5, 1], true);
  I['medical-cross'] = { stroke: [cr] };
  var vc = circle(12, 12, 5.25), spikes = [0, 45, 90, 135, 180, 225, 270, 315].map(a => ray([12, 12], 5.25, 7, a)), knobs = [0, 45, 90, 135, 180, 225, 270, 315].map(a => polar([12, 12], 8.75, a));
  I['virus'] = { stroke: [vc].concat(spikes, knobs.map(p => dot(p[0], p[1]))), fill: [vc], add: spikes, addFill: knobs.map(p => circle(p[0], p[1], 1)) };
  var plates = [box(4.5, 7, 8, 17, 1.5), box(16, 7, 19.5, 17, 1.5)], ends = [line(E, 10, E, 14), line(F, 10, F, 14)];
  I['dumbbell'] = { stroke: plates.concat(ends, [line(8, 12, 16, 12)]), fill: plates, add: ends.concat([line(8, 12, 16, 12)]) };
  var sy = [box(9, 6, 15, 16, 1.5), line(12, 6, 12, 3.5), line(9.5, 3.5, 14.5, 3.5), line(12, 16, 12, 20.5), line(9, 10, 11, 10), line(9, 13, 11, 13)].map(d => rotD(d, 45));
  I['syringe'] = { stroke: sy, fill: [sy[0]], add: sy.slice(1, 4), cut: sy.slice(4) };
  return finalize(I, 'Health');
}

function UI() {
  var I = {};
  I['bold'] = lines([line(6.5, 4, 6.5, 20), poly([[6.5, 4], [16, 4], [16, 12], [6.5, 12]], [0, 4, 4, 0]), poly([[6.5, 12], [17.5, 12], [17.5, 20], [6.5, 20]], [0, 4, 4, 0])]);
  I['italic'] = lines([line(10, 4, 19, 4), line(5, 20, 14, 20), line(14.5, 4, 9.5, 20)]);
  I['underline'] = lines([poly([[7, 4], [7, 15], [17, 15], [17, 4]], [0, 5, 5, 0]), line(5, 20, 19, 20)]);
  I['strikethrough'] = lines([poly([[17, 4.5], [7, 4.5], [7, 12], [17, 12], [17, 19.5], [7, 19.5]], [0, 4, 4, 4, 4, 0]), line(4, 12, 20, 12)]);
  I['heading'] = lines([line(6, 4, 6, 20), line(18, 4, 18, 20), line(6, 12, 18, 12)]);
  var qm = dx => [poly([[4 + dx, 10], [10 + dx, 10], [10 + dx, 16], [4 + dx, 16]], [2, 2, 2, 2], true), poly([[10 + dx, 13], [10 + dx, 7.5], [7 + dx, 5]], [0, 2, 0])];
  I['quote'] = { stroke: qm(0).concat(qm(10)), fill: [qm(0)[0], qm(10)[0]], add: [qm(0)[1], qm(10)[1]] };
  I['sidebar-right'] = { stroke: [frame(), vline(14.5)], fill: [frame()], cut: [vcut(14.5)] };
  I['panel-bottom'] = { stroke: [frame(), hline(15)], fill: [frame()], cut: [hcut(15)] };
  I['columns'] = { stroke: [frame(), vline(9), vline(15)], fill: [frame()], cut: [vcut(9), vcut(15)] };
  I['rows'] = { stroke: [frame(), hline(9), hline(15)], fill: [frame()], cut: [hcut(9), hcut(15)] };
  I['square'] = { stroke: [frame()] };
  I['circle'] = { stroke: [ring9()] };
  I['triangle'] = { stroke: [poly([[12, 3.5], [F, 19.5], [E, 19.5]], [1.5, 1.5, 1.5], true)] };
  I['cursor'] = { stroke: [poly([[4.5, 3.5], [19.5, 10.5], [12.5, 12.75], [10, 19.5]], [1, 1, 0.75, 1], true)] };
  var gd = [[9, 6], [15, 6], [9, 12], [15, 12], [9, 18], [15, 18]];
  I['grip-vertical'] = { stroke: gd.map(p => dot(p[0], p[1])), fill: [], addFill: gd.map(p => circle(p[0], p[1], 1)), tint: [] };
  I['loader'] = lines([0, 45, 90, 135, 180, 225, 270, 315].map(a => ray([12, 12], 4.5, 8.5, a)));
  I['more-vertical'] = { stroke: [dot(12, 5), dot(12, 12), dot(12, 19)], fill: [], addFill: [circle(12, 5, 1), circle(12, 12, 1), circle(12, 19, 1)], tint: [] };
  var pill = box(E, 6.5, F, 17.5, 5.5);
  I['toggle-left'] = { stroke: [pill, circle(8.5, 12, 2.75)], fill: [pill], holes: [circle(8.5, 12, 2.5)] };
  var cmd = 'M 15 9 L 15 6.5' + arcSeg(17.5, 6.5, 2.5, 2.5, 180, 450) + ' L 6.5 9' + arcSeg(6.5, 6.5, 2.5, 2.5, 90, 360) + ' L 9 17.5' + arcSeg(6.5, 17.5, 2.5, 2.5, 0, 270) + ' L 17.5 15' + arcSeg(17.5, 17.5, 2.5, 2.5, 270, 540) + ' Z';
  I['command'] = lines([cmd]);
  return finalize(I, 'UI & Text');
}

if (typeof module !== 'undefined') module.exports = { DEV, MATH, HEALTH, UI };
