// 2026-10-28, day 5: coupon, incognito, lasso, nfc, cable, a theme toggle and a framed gantt option, from Laksh's list.
// Needs squircle.js + snap.js + cats.js..cats46.js.

function DAY47() {
  var Cm = {}, Ch = {}, Sc = {}, Ds = {}, Dv = {}, Tw = {};

  // coupon: the ticket's notched card with a percent sign in place of its tear line
  var cp = poly([[E, 5], [F, 5], [F, 10], [18.5, 12], [F, 14], [F, 19], [E, 19], [E, 14], [5.5, 12], [E, 10]], [3, 3, 1, 2, 1, 3, 3, 1, 2, 1], true);
  var pct = line(9, 15, 15, 9);
  Cm['coupon'] = { stroke: [cp, pct, dot(9, 9), dot(15, 15)], fill: [cp], cut: [pct], holes: [circle(9, 9, 1.25), circle(15, 15, 1.25)] };

  // chart-gantt-02: chart-gantt's staggered task bars, inside the frame
  var gb = [line(7, 7.5, 12.5, 7.5), line(10, 12, 17, 12), line(14, 16.5, 17, 16.5)];
  Ch['chart-gantt-02'] = { stroke: [frame()].concat(gb), fill: [frame()], cut: gb };

  // incognito: the private-browsing figure: a hat over a pair of glasses, nothing else of the face
  var crown = poly([[6.5, 10], [8.25, 3.5], [15.75, 3.5], [17.5, 10]], [0, 2.5, 2.5, 0]), crownC = poly([[6.5, 10], [8.25, 3.5], [15.75, 3.5], [17.5, 10]], [0.5, 2.5, 2.5, 0.5], true);
  var brim = line(E, 10, F, 10), lensL = circle(7, 17.5, 3), lensR = circle(17, 17.5, 3), bridge = arc(12, 17.5, 2, 1.75, 180, 360);
  Sc['incognito'] = { stroke: [crown, brim, lensL, lensR, bridge], fill: [crownC, lensL, lensR], add: [brim, bridge] };

  // lasso: the selection rope: a loose loop, a small knot where its ends meet, and the tail hanging from the knot
  var lc = [12.75, 9.5], lrx = 8.25, lry = 6, K = [6.4, 14.4];
  var loop = arc(lc[0], lc[1], lrx, lry, 150, 480), knot = circle(K[0], K[1], 2);
  var tail = 'M ' + P([K[0], K[1] + 2]) + ' C 6.2 18 6.75 20 9 ' + F;
  Ds['lasso'] = lines([loop, knot, tail]);

  // nfc: the near-field N: two hooked strokes, each running down a side and folding back along the diagonal
  var nl = poly([[11, F], [6, F], [6, E], [13, 10]], [0, 3.5, 1.5, 0]);
  Dv['nfc'] = lines([nl, rotD(nl, 180)]);

  // cable: two plugs joined by a looping cord, one facing up and one facing down
  var plugA = box(4, 4.5, 8, 9.5, 1.25), plugB = box(16, 14.5, 20, 19.5, 1.25);
  var cord = poly([[6, 9.5], [6, 18], [12, 18], [12, 6], [18, 6], [18, 14.5]], [0, 3, 3, 3, 3, 0]);
  var tipA = line(6, E, 6, 4.5), tipB = line(18, 19.5, 18, F);
  Dv['cable'] = { stroke: [plugA, plugB, cord, tipA, tipB], fill: [plugA, plugB], add: [cord, tipA, tipB] };

  // sun-moon: the theme toggle: a crescent moon where the sun's disc would be, with the sun's rays round it
  var sm = crescent([12, 12], 4.25, [15, 9], 3.25), smRays = [0, 45, 90, 135, 180, 225, 270, 315].map(a => ray([12, 12], 7, 8.75, a));
  Tw['sun-moon'] = { stroke: [sm].concat(smRays), fill: [sm], add: smRays };

  return finalize(Cm, 'Commerce').concat(finalize(Ch, 'Charts'), finalize(Sc, 'Security'), finalize(Ds, 'Design'),
    finalize(Dv, 'Devices & Media'), finalize(Tw, 'Time & Weather'));
}
