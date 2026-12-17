// 2026-11-01, the "no hanging strokes" rule: parts of one object touch. Only the parts that hung were changed.
// Needs squircle.js + snap.js + cats.js..cats50.js.
function REDRAWS19() {
  var I = {};

  // bells: the clapper was a loose line under the rim. Now a small cup that hangs from the rim; Solid fills it.
  var cup = (y, a, b, close) => poly([[a, y], [a, y + 3], [b, y + 3], [b, y]], [0, 2, 2, 0], close);
  var bellC = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), bellO = poly([[12.5, 3.5], [6, 3.5], [6, 15], [4, 17.5], [20, 17.5], [18, 15], [18, 11]], [0, 6, 2.5, 1.25, 1.25, 2.5, 0]);
  var clap = cup(17.5, 9.75, 14.25), clapC = cup(17.5, 9.75, 14.25, true);
  I['bell-01'] = { stroke: [bellC, clap], fill: [bellC], add: [clap], addFill: [clapC] };
  var bell2 = poly([[4, 18], [6, 15.5], [6, 6], [18, 6], [18, 15.5], [20, 18]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), stem = line(12, 3.25, 12, 6);
  I['bell-02'] = { stroke: [bell2, stem, cup(18, 9.75, 14.25)], fill: [bell2], add: [stem, cup(18, 9.75, 14.25)], addFill: [cup(18, 9.75, 14.25, true)] };
  var dome = c => poly([[6, 17], [6, 3.5], [18, 3.5], [18, 17]], [0, 6, 6, 0], c), rim = line(3.5, 17, 20.5, 17);
  I['bell-03'] = { stroke: [dome(false), rim, cup(17, 9.75, 14.25)], fill: [dome(true)], add: [rim, cup(17, 9.75, 14.25)], addFill: [cup(17, 9.75, 14.25, true)] };
  var bell4 = poly([[5, 16], [7, 13.5], [7, 3.5], [17, 3.5], [17, 13.5], [19, 16], [17, 18], [7, 18]], [1.5, 2, 5, 5, 2, 1.5, 3, 3], true), clap4 = arc(12, 18, 3, 3, 0, 180);
  I['bell-04'] = { stroke: [bell4, clap4], fill: [bell4], add: [clap4] };
  [['minus', MK.minus], ['check', MK.check], ['x', MK.x], ['plus', MK.plus]].forEach(m => { I['bell-' + m[0]] = mod([bellO, clap], [bellC], m[1](18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(m[1](18, 5.5)), addFill: [clapC] }); });
  I['bell-dot'] = badge([bellO, clap], [bellC], circle(18.25, 5.25, 3), circle(18.25, 5.25, 5), { add: [clap], addFill: [clapC] });
  I['bell-off'] = off([bellC, clap], [bellC], { addFill: [clapC] });
  var bellS = poly([[5, 17.5], [7, 15], [7, 4.5], [17, 4.5], [17, 15], [19, 17.5]], [1.25, 2.5, 5, 5, 2.5, 1.25], true), rings = [arc(12, 9.5, 9, 9, 188, 224), arc(12, 9.5, 9, 9, 352, 316)], clapS = cup(17.5, 10, 14);
  I['bell-ring'] = { stroke: [bellS, clapS].concat(rings), fill: [bellS], add: [clapS].concat(rings), addFill: [cup(17.5, 10, 14, true)] };

  // batteries: the end cap floated beside the body. Now a tab on the body.
  var bat = box(E, 7, 18.5, 17, 3.5), tab = poly([[18.5, 10], [F, 10], [F, 14], [18.5, 14]], [0, 1.5, 1.5, 0]), lv = [line(7, 10.5, 7, 13.5), line(10.5, 10.5, 10.5, 13.5)], bang = line(10.75, 9.75, 10.75, 12), inner = box(6.25, 10.25, 15.25, 13.75, 1);
  I['battery'] = { stroke: [bat, tab].concat(lv), fill: [bat], add: [tab], cut: lv };
  I['battery-low'] = { stroke: [bat, tab, lv[0]], fill: [bat], add: [tab], cut: [lv[0]] };
  I['battery-full'] = { stroke: [bat, tab], fillIn: [inner], fill: [bat], add: [tab], cut: [inner] };
  I['battery-empty'] = { stroke: [bat, tab], fill: [bat], add: [tab] };
  I['battery-warning'] = { stroke: [bat, tab, bang, dot(10.75, 14.5)], fill: [bat], add: [tab], cut: [bang], holes: [circle(10.75, 14.5, 1.25)] };
  var batC = box(E, 6, 18.5, 18, 3.5), bolt = poly([[12.25, 8], [8.25, 12.75], [11, 12.75], [10.25, 16], [14.25, 11.25], [11.5, 11.25]], [0.4, 0.4, 0.3, 0.4, 0.4, 0.3], true);
  I['battery-charging'] = { stroke: [batC, tab], fill: [batC], add: [tab], fillIn: [bolt], holes: [bolt] };

  // laptop: the base floated under the screen. Now a deck that runs out from the screen's lower corners.
  var lt = box(5, 4, 19, 15.5, 3), deckP = [[6.5, 15.5], [3, 19.5], [21, 19.5], [17.5, 15.5]], deck = poly(deckP, [0, 1.5, 1.5, 0]), deckC = poly(deckP, [0, 1.5, 1.5, 0], true);
  I['laptop'] = { stroke: [lt, deck], fill: [lt], add: [deck], addFill: [deckC] };

  // vr-headset: the strap was a loose line above. Now a strap that rises from the visor.
  var vr = poly([[E, 7], [F, 7], [F, 17], [15, 17], [13.5, 14.5], [10.5, 14.5], [9, 17], [E, 17]], [3, 3, 3, 1.5, 1.5, 1.5, 1.5, 3], true), strap = poly([[8, 7], [8, 4], [16, 4], [16, 7]], [0, 2, 2, 0]);
  I['vr-headset'] = { stroke: [vr, strap], fill: [vr], add: [strap] };

  // bike: the handlebar hung in the air. Now on a stem from the frame.
  var wh = [circle(6.5, 15.5, 3.5), circle(17.5, 15.5, 3.5)], fr = poly([[6.5, 15.5], [10, 8.5], [15, 8.5], [17.5, 15.5]], [0, 1, 1, 0]), bar = poly([[15, 8.5], [14, 5.5], [17, 5.5]], [0, 0.75, 0]), seat = line(10, 8.5, 12.5, 15.5);
  I['bike'] = { stroke: wh.concat([fr, seat, bar]), fill: [], add: wh.concat([fr, seat, bar]), tint: [] };

  // dna: the rungs stopped short of the strands. Now they reach them.
  var strand = sg => { var d = ''; for (var k = 0; k <= 24; k++) { var y = 3 + k * 0.75, x = 12 + sg * 5 * Math.sin((y - 3) / 18 * 2 * Math.PI); d += (k ? ' L ' : 'M ') + P([x, y]); } return d; };
  I['dna'] = lines([strand(1), strand(-1), line(7, 7.5, 17, 7.5), line(7, 16.5, 17, 16.5)]);

  // flask: the liquid line stopped just short of the glass. Now it meets it, and in Solid it cuts through.
  var flaskC = poly([[9.5, E], [14.5, E], [14.5, 9], [20, F], [4, F], [9.5, 9]], [0.5, 0.5, 1, 2.5, 2.5, 1], true), flaskO = poly([[9.5, E], [9.5, 9], [4, F], [20, F], [14.5, 9], [14.5, E]], [0, 1, 2.5, 2.5, 1, 0]), liq = crossX(flaskC, 15), neck = line(8, E, 16, E);
  I['flask'] = { stroke: [flaskO, neck, line(liq[0], 15, liq[1], 15)], fill: [flaskC], add: [neck], cut: [line(liq[0] - 2, 15, liq[1] + 2, 15)] };

  return finalize(I, 'Redraws');
}
