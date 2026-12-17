// 2026-10-07: more options, built on the house containers so every one matches its family.
// Needs squircle.js + cats.js..cats29.js.
function OPTIONS2() {
  var A = {}, M = {}, Fi = {}, S = {}, C = {}, Mo = {}, Cl = {};
  // Arrows in a square (all eight directions) and the missing diagonals in a circle.
  var st = [line(8, 12, 16, 12), chev([[12.5, 8.5], [16, 12], [12.5, 15.5]])], dg = [line(9, 15, 15, 9), chev([[10, 9], [15, 9], [15, 14]])];
  var turn = function (ps, deg) { return ps.map(function (d) { return rotD(d, deg); }); };
  [['right', 0], ['down', 90], ['left', 180], ['up', 270]].forEach(function (d) { A['arrow-square-' + d[0]] = inFrame(turn(st, d[1])); });
  [['down-right', 90], ['down-left', 180], ['up-left', 270]].forEach(function (d) { A['arrow-square-' + d[0]] = inFrame(turn(dg, d[1])); A['arrow-circle-' + d[0]] = inRing(turn(dg, d[1])); });
  // Maths in containers.
  var pc = [line(8.75, 15.25, 15.25, 8.75), dot(9, 9), dot(15, 15)], dv = [line(8.5, 12, 15.5, 12), dot(12, 8.25), dot(12, 15.75)];
  M['percent-circle'] = inRing(pc); M['percent-square'] = inFrame(pc);
  M['divide-circle'] = inRing(dv); M['divide-square'] = inFrame(dv);
  M['equal-circle'] = inRing([line(8.5, 10, 15.5, 10), line(8.5, 14, 15.5, 14)]);
  // Files.
  var fr = [line(9, 14.75, 15, 14.75), chev([[12.75, 12.5], [15, 14.75], [12.75, 17]], 1)];
  Fi['file-upload'] = inDoc([line(12, 11.75, 12, 17.5), chev([[9.5, 14.25], [12, 11.75], [14.5, 14.25]], 1)]);
  Fi['file-warning'] = inDoc([line(12, 11.25, 12, 14.5), dot(12, 17.25)]);
  Fi['file-arrow-right'] = inDoc(fr);
  Fi['file-arrow-left'] = inDoc(fr.map(mirD));
  Fi['file-diff'] = inDoc([line(12, 10.75, 12, 14.25), line(10.25, 12.5, 13.75, 12.5), line(10.25, 17.25, 13.75, 17.25)]);
  Fi['file-type'] = inDoc([line(9.5, 12, 14.5, 12), line(12, 12, 12, 17.5)]);
  Fi['file-terminal'] = inDoc([chev([[9, 12.5], [11, 14.5], [9, 16.5]], 0.75), line(12.5, 16.5, 15, 16.5)]);
  S['shield-minus'] = inShield([line(9, 11.25, 15, 11.25)]);
  // Calendar: next / reschedule.
  var cb = box(E, 5, F, F, R5), c10 = crossX(cb, 10), rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  var ca = [line(8.5, 15.5, 15.5, 15.5), chev([[13, 13], [15.5, 15.5], [13, 18]], 1)];
  C['calendar-arrow-right'] = { stroke: [cb, div].concat(ca, rings), fill: [cb], cut: [divCut].concat(ca), halo: rings, add: rings };
  // Monitors and clipboards.
  var scr = box(E, E, F, 16, 4), stand = [line(12, 16, 12, F), line(8, F, 16, F)];
  var mon = function (m) { return { stroke: [scr].concat(stand, m), fill: [scr], add: stand, cut: m }; };
  Mo['monitor-check'] = mon([poly([[8.75, 9.5], [11, 11.75], [15.25, 7.25]], [0, 1.5, 0])]);
  Mo['monitor-x'] = mon([line(9.75, 7.25, 14.25, 11.75), line(14.25, 7.25, 9.75, 11.75)]);
  var clip = box(9, E, 15, 7, 1.5), brd = poly([[9, 5], [5, 5], [5, F], [19, F], [19, 5], [15, 5]], [0, 4, 4, 4, 4, 0]);
  var board = function (m) { return { stroke: [brd, clip].concat(m), fill: [box(5, 5, 19, F, 4)], cut: m, halo: [clip], addFill: [clip] }; };
  Cl['clipboard-x'] = board([line(9.75, 11.75, 14.25, 16.25), line(14.25, 11.75, 9.75, 16.25)]);
  Cl['clipboard-minus'] = board([line(9, 14, 15, 14)]);
  return [].concat(finalize(A, 'Arrows'), finalize(M, 'Commerce'), finalize(Fi, 'Files & Editing'), finalize(S, 'System'), finalize(C, 'Communication'), finalize(Mo, 'System'), finalize(Cl, 'Essentials'));
}

if (typeof module !== 'undefined') module.exports = { OPTIONS2 };
