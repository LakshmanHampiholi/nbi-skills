// 2026-11-01, Laksh's Figma comments on the converted set. Needs squircle.js + snap.js + cats.js..cats51.js.
function REDRAWS20() {
  var I = {};

  // A real 2: a round bowl that runs off along its tangent into a straight diagonal, then a flat foot. It was a square shoulder.
  var two = (x, y, w, h) => { var r = w / 2, cx = x + r, cy = y + r, q = [x, y + h], t = Math.atan2(q[1] - cy, q[0] - cx), a = (t - Math.acos(r / Math.hypot(q[0] - cx, q[1] - cy))) * 180 / Math.PI;
    return arc(cx, cy, r, r, 170, 360 + a) + ' L ' + P(q) + ' L ' + P([x + w, y + h]); };
  var X = [line(4, 5.5, 12, 15.5), line(12, 5.5, 4, 15.5)];
  I['subscript'] = lines(X.concat([two(15.5, 13.25, 5, 7.25)]));
  I['superscript'] = lines([line(4, 9, 12, 19), line(12, 9, 4, 19), two(15.5, 3.75, 5, 7.25)]);
  // list-ordered: the 1 and the 2 are the same height now, each with its line through its middle.
  I['list-ordered'] = lines([poly([[4, 5.5], [6.5, 3.75], [6.5, 10.5]], [0, 0.5, 0]), two(4, 13.5, 4.75, 7), line(12.5, 7.25, 21, 7.25), line(12.5, 17, 21, 17)]);

  // paint-bucket: a tipped pail. Crisp side corners with the level running between them, and a handle that passes through the wall
  // (a stem stopping on the wall read as an acorn). The drop is big enough to stay an outline.
  var pail = poly([[11, 4], [19, 12], [11, 20], [3, 12]], [1, 0.75, 3, 0.75], true), lvl = line(3, 12, 19, 12);
  var paint = poly([[3, 12], [19, 12], [11, 20]], [0.75, 0.75, 3], true), drop = poly([[19.25, 15], [21.5, 18.6], [19.25, 21.25], [17, 18.6]], [0.5, 1.75, 2, 1.75], true);
  var stem = line(3.75, 3, 9.25, 8.5);
  I['paint-bucket'] = { stroke: [pail, lvl, stem, drop], fill: [pail, drop], add: [line(3.75, 3, 7, 6.25)], cut: [lvl, line(7, 6.25, 9.25, 8.5)], tint: [paint, drop] };

  // pointer-click: the rays were measured from the sharp corner of the drawing, but the rounded tip sits well inside it, so they stood far off.
  // They are centred on the tip you actually see now, four of them so the inner ends keep clear of each other.
  var TIP = 10.85, ray = a => { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(TIP + 2.2 * c, TIP + 2.2 * s, TIP + 4.4 * c, TIP + 4.4 * s); };
  var ptr = poly([[9.5, 9.5], [21, 14], [16, 16], [14, 21]], [1, 1, 0.75, 1], true), rays = [135, 195, 255, 315].map(ray);
  I['pointer-click'] = { stroke: [ptr].concat(rays), fill: [ptr], add: rays };

  // airplay, cast: only the signal is tinted, the screen stays clear (a tinted screen let the waves run off its corner).
  var scr = poly([[7, 17], [E, 17], [E, 4], [F, 4], [F, 17], [17, 17]], [0, 3, 3, 3, 3, 0]), tri = poly([[12, 13.5], [17, 20.5], [7, 20.5]], [1, 1.5, 1.5], true);
  I['airplay'] = { stroke: [scr, tri], fill: [box(E, 4, F, 17, 3)], halo: [tri], addFill: [tri], tint: [tri] };
  // cast, Duotone: the tint fills the screen and stops on an arc well clear of the waves, ending on the screen's two open ends. Nothing crosses its edge.
  var scrO = poly([[E, 8.5], [E, 4], [F, 4], [F, 20], [14, 20]], [0, 3.5, 3.5, 3.5, 0]), waves = [arc(3.5, 20.5, 4, 4, -90, 0), arc(3.5, 20.5, 8, 8, -90, 0)];
  I['cast'] = { stroke: [scrO].concat(waves), fill: [], add: [scrO].concat(waves), tint: [scrO + arcSeg(3, 19.5, 11, 11, 2.6, -90) + ' Z'] };

  // variable: real curved brackets, not a straight wall with two chamfers.
  var paren = poly([[6.75, 3], [3, 12], [6.75, 21]], [0, 30, 0]);
  I['variable'] = lines([paren, mirD(paren), line(9, 8, 15, 16), line(15, 8, 9, 16)]);

  // chart-radar: the old inner shape read as a pencil. A web of spokes says radar, and Duotone tints the data on it.
  var pc = [12, 12.75], ANG = [-90, -18, 54, 126, 198], ring = (rs, r) => poly(ANG.map((a, i) => polar(pc, rs[i], a)), r, true), ro = ring([9, 9, 9, 9, 9], 1.5);
  var spk = R => ANG.map(a => line(pc[0], pc[1], polar(pc, R, a)[0], polar(pc, R, a)[1]));
  I['chart-radar'] = { stroke: [ro].concat(spk(8.4)), fill: [ro], cut: spk(6.5), tint: [ring([7, 4.5, 6, 3.5, 5.5], 0.75)] };

  // sprout: the rounded leaf tips pulled back from the stem and left a gap. The tips now sit on the stem.
  var lfL = poly([[12, 12.5], [6.5, 12.5], [4, 7.5], [9, 7.5]], [0, 3, 1, 3], true), lfR = poly([[12, 10], [17.5, 10], [20, 5], [15, 5]], [0, 3, 1, 3], true), sp = line(12, 10, 12, F);
  I['sprout'] = { stroke: [lfL, lfR, sp], fill: [lfL, lfR], add: [sp] };

  // hand, Solid only: the gaps all ran down to one line, so it read as a comb. They now stop where the Stroke's do.
  var HX = [8.4, 11.55, 14.7, 17.85, F], top = [4.8, 3, 4.8, 7.5], notch = [10.25, 10.75, 11.5], HP = [[HX[0], 13.8]], HR = [0.5];
  top.forEach((t, i) => { if (i) { HP.push([HX[i], notch[i - 1]]); HR.push(0); } HP.push([HX[i], t], [HX[i + 1], t]); HR.push(1.55, 1.55); });
  HP.push([F, F], [7.25, F], [E, 11.75], [5.25, 10.25]); HR.push(6.5, 7, 1.25, 1.75);
  var hand = poly(HP, HR, true), w = 2.95, g = 0.95, fingers = top.map((t, i) => { var x = HX[0] - 1 + i * (w + g); return box(x + 1, t, x + w - 1, 14, (w - 2) / 2); });
  var palm = poly([[HX[0], 9.5], [F, 9.5], [F, F], [7.25, F], [E, 11.75], [5.25, 10.25], [HX[0], 13.8]], [0, 0, 6.5, 7, 1.25, 1.75, 0.5], true);
  var gaps = [1, 2, 3].map(i => { var x = HX[0] - 1 + i * (w + g) - g; return box(x, -1, x + g, notch[i - 1], g / 2); });
  I['hand'] = { stroke: [hand], fill: [palm].concat(fingers), holes: gaps, tint: [hand] };

  // buildings: the tower's bottom corner rounded away from the annex's floor, leaving a stub in Stroke and a kink in Solid. They share one flat floor now.
  var twr = poly([[4, F], [4, E], [13, E], [13, F]], [2.5, 2.5, 2.5, 0], true), anx = poly([[13, 9], [20, 9], [20, F], [13, F]], [0, 2, 2, 0]), anxF = poly([[11, 9], [20, 9], [20, F], [11, F]], [0, 2, 2, 0], true);
  I['buildings'] = { stroke: [twr, anx, dot(8.5, 8), dot(8.5, 12.5), dot(16.5, 14)], fill: [twr, anxF], holes: [circle(8.5, 8, 1.25), circle(8.5, 12.5, 1.25), circle(16.5, 14, 1.25)] };

  return finalize(I, 'Redraws');
}
if (typeof module !== 'undefined') module.exports = { REDRAWS20 };
