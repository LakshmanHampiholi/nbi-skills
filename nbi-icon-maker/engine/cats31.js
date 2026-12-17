// 2026-10-07: 50 more, all built on house containers and families so each one matches its siblings.
// Needs squircle.js + cats.js..cats30.js.
function FAMILIES31() {
  var U = {}, Ar = {}, Sy = {}, Fi = {}, Co = {}, Se = {}, Es = {};
  var dots3 = function (y) { return [dot(8, y), dot(12, y), dot(16, y)]; };
  var ast = [90, 30, 150].map(function (a) { return line.apply(null, polar([12, 12], 3.75, a).concat(polar([12, 12], 3.75, a + 180))); });
  var code = [chev([[10, 8.75], [7.25, 12], [10, 15.25]], 1), chev([[14, 8.75], [16.75, 12], [14, 15.25]], 1)];
  var pwr = [arc(12, 12.75, 4.5, 4.5, 305, 595), line(12, 7, 12, 11)];

  // Squares.
  U['square-ellipsis'] = inFrame(dots3(12));
  U['square-dot'] = { stroke: [frame(), dot(12, 12)], fill: [frame()], holes: [circle(12, 12, 1.5)], addFill: [] };
  U['square-slash'] = inFrame([line(9, 15, 15, 9)]);
  U['square-asterisk'] = inFrame(ast);
  U['square-code'] = inFrame(code);
  U['square-menu'] = inFrame([line(8, 8, 16, 8), line(8, 12, 16, 12), line(8, 16, 16, 16)]);
  U['square-power'] = inFrame(pwr);
  // Circles.
  U['circle-ellipsis'] = inRing(dots3(12));
  U['circle-asterisk'] = inRing(ast);
  U['circle-code'] = inRing(code);
  U['circle-power'] = inRing(pwr);
  U['circle-slash'] = inRing([line(9, 15, 15, 9)]);
  // Plain shapes.
  U['rectangle-horizontal'] = { stroke: [box(E, 6, F, 18, 4)] };
  U['rectangle-vertical'] = { stroke: [box(6, E, 18, F, 4)] };
  // Lists with a modifier at the end of the short line.
  var lb = [line(4, 6, 20, 6), line(4, 12, 12, 12), line(4, 18, 10, 18)];
  U['list-plus'] = lines(lb.concat(MK.plus(17.5, 16)));
  U['list-minus'] = lines(lb.concat(MK.minus(17.5, 16)));
  U['list-x'] = lines(lb.concat(MK.x(17.5, 16)));

  // Arrows leaving a line (the *-to-line family reversed).
  var ufl = [line(12, 16, 12, E), chev([[7.5, 7.5], [12, E], [16.5, 7.5]]), line(5, F, 19, F)];
  Ar['arrow-up-from-line'] = lines(ufl);
  Ar['arrow-down-from-line'] = lines(ufl.map(flipD));
  Ar['arrow-right-from-line'] = lines(ufl.map(function (d) { return rotD(d, 90); }));
  Ar['arrow-left-from-line'] = lines(ufl.map(function (d) { return rotD(d, -90); }));
  var cf = [poly([[17, 5], [10, 12], [17, 19]], [0, 2, 0]), line(6, 5, 6, 19)];
  Ar['chevron-first'] = lines(cf);
  Ar['chevron-last'] = lines(cf.map(mirD));
  var co = [chev([[9.5, 6], [4, 12], [9.5, 18]], 2)];
  Ar['chevrons-left-right'] = lines(co.concat(co.map(mirD)));
  var ci = [chev([[4.5, 6], [10, 12], [4.5, 18]], 2)];
  Ar['chevrons-right-left'] = lines(ci.concat(ci.map(mirD)));
  var cdu = [chev([[6, 4.5], [12, 10], [18, 4.5]], 2)];
  Ar['chevrons-down-up'] = lines(cdu.concat(cdu.map(flipD)));

  // Monitors (same screen and stand as monitor-check).
  var scr = box(E, E, F, 16, 4), stand = [line(12, 16, 12, F), line(8, F, 16, F)];
  var mon = function (m, x) { return Object.assign({ stroke: [scr].concat(stand, m), fill: [scr], add: stand, cut: m }, x || {}); };
  var ptri = poly([[10.25, 6.75], [15.25, 9.5], [10.25, 12.25]], [0.5, 0.5, 0.5], true);
  Sy['monitor-play'] = mon([ptri], { holes: [ptri] });
  Sy['monitor-pause'] = mon([line(10, 7.5, 10, 11.5), line(14, 7.5, 14, 11.5)]);
  Sy['monitor-plus'] = mon([line(12, 7, 12, 12), line(9.5, 9.5, 14.5, 9.5)]);
  Sy['monitor-minus'] = mon([line(9.5, 9.5, 14.5, 9.5)]);
  Sy['monitor-up'] = mon([line(12, 12, 12, 7), chev([[9.75, 9.25], [12, 7], [14.25, 9.25]], 1)]);
  Sy['monitor-down'] = mon([line(12, 7, 12, 12), chev([[9.75, 9.75], [12, 12], [14.25, 9.75]], 1)]);
  Sy['monitor-code'] = mon([chev([[10, 7.25], [7.75, 9.5], [10, 11.75]], 0.75), chev([[14, 7.25], [16.25, 9.5], [14, 11.75]], 0.75)]);

  // Files.
  var ftri = poly([[10, 11.5], [15.5, 14.5], [10, 17.5]], [0.5, 0.5, 0.5], true);
  Fi['file-play'] = Object.assign(inDoc([ftri]), { holes: [ftri] });
  Fi['file-asterisk'] = inDoc([90, 30, 150].map(function (a) { return line.apply(null, polar([12, 14.5], 3.25, a).concat(polar([12, 14.5], 3.25, a + 180))); }));
  var fq = poly([[10, 12.25], [10, 10.75], [14, 10.75], [14, 13], [12, 14], [12, 15]], [0, 1.75, 1.75, 1.25, 1.25, 0]);
  Fi['file-question'] = { stroke: [docC(), docFold(), fq, dot(12, 18)], fill: [docC()], cut: [poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0]), fq], holes: [circle(12, 18, 1.25)] };
  // Folders (closed outline from folder-plus, marks centred in the body).
  var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  var fold = function (m, x) { return Object.assign({ stroke: [fC].concat(m), fill: [fC], cut: m }, x || {}); };
  Fi['folder-up'] = fold([line(12, 16, 12, 10.5), chev([[9.5, 13], [12, 10.5], [14.5, 13]], 1)]);
  Fi['folder-down'] = fold([line(12, 10.5, 12, 16), chev([[9.5, 13.5], [12, 16], [14.5, 13.5]], 1)]);
  Fi['folder-code'] = fold([chev([[10, 11], [7.75, 13.25], [10, 15.5]], 0.75), chev([[14, 11], [16.25, 13.25], [14, 15.5]], 0.75)]);
  Fi['folder-dot'] = fold([dot(12, 13.25)], { cut: [], holes: [circle(12, 13.25, 1.5)] });
  // Bookmarks.
  var bm = poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true);
  Fi['bookmark-minus'] = { stroke: [bm].concat(MK.minus(12, 9.5)), fill: [bm], cut: MK.minus(12, 9.5) };
  Fi['bookmark-x'] = { stroke: [bm].concat(MK.x(12, 9.5)), fill: [bm], cut: MK.x(12, 9.5) };

  // Messages (closed bubble from message-01).
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  Co['message-dots'] = { stroke: [bub].concat(dots3(10.5)), fill: [bub], cut: dots3(10.5) };
  Co['message-text'] = { stroke: [bub, line(8, 8.5, 16, 8.5), line(8, 12.5, 13, 12.5)], fill: [bub], cut: [line(8, 8.5, 16, 8.5), line(8, 12.5, 13, 12.5)] };
  Co['message-off'] = off([bub], [bub]);
  // Calendars.
  var cb = box(E, 5, F, F, R5), c10 = crossX(cb, 10), rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  var ca = [line(15.5, 15.5, 8.5, 15.5), chev([[11, 13], [8.5, 15.5], [11, 18]], 1)];
  Co['calendar-arrow-left'] = { stroke: [cb, div].concat(ca, rings), fill: [cb], cut: [divCut].concat(ca), halo: rings, add: rings };
  Co['calendar-off'] = off([cb, div].concat(rings), [cb], { cut: [divCut], halo: rings.concat([centeredSlash([cb].concat(rings))]), add: rings.concat([centeredSlash([cb].concat(rings))]) });

  Se['shield-ellipsis'] = inShield(dots3(11.5));
  var sq = shift(fq, 0, -2.25);
  Se['shield-question'] = { stroke: [shield(), sq, dot(12, 15.75)], fill: [shield()], cut: [sq], holes: [circle(12, 15.75, 1.25)] };

  var so = 10, si = 5.25, outer = [], rr = [];
  for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? si : so; outer.push([12 + rad * Math.cos(a), 12.5 + rad * Math.sin(a)]); rr.push(k % 2 ? 1 : 1.25); }
  var starP = poly(outer, rr, true);
  Es['star-off'] = off([starP], [starP]);

  return [].concat(finalize(U, 'UI & Text'), finalize(Ar, 'Arrows'), finalize(Sy, 'System'), finalize(Fi, 'Files & Editing'), finalize(Co, 'Communication'), finalize(Se, 'Security'), finalize(Es, 'Essentials'));
}

if (typeof module !== 'undefined') module.exports = { FAMILIES31 };
