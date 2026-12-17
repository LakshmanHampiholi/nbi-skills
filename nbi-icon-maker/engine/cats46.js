// 2026-10-24, day 4: sixteen icons product UIs use that the library didn't have, picked by Laksh from a short list.
// Needs squircle.js + snap.js + cats.js..cats45.js.

function DAY46() {
  var Ui = {}, Co = {}, Cm = {}, Hm = {}, Dv = {}, Sc = {}, Pl = {}, Hl = {};

  // translate: a written character (top left) and a Latin A (bottom right), the language switcher everyone knows
  var bar = line(3.5, 6, 12, 6), tick = line(7.75, 3.5, 7.75, 6);
  var stroke1 = poly([[10.5, 6], [9.5, 9.5], [4.5, 13.5]], [0, 3, 0]), stroke2 = poly([[5.5, 8.5], [8, 11.5], [11.5, 13]], [0, 3, 0]);
  var A = poly([[12.5, F], [16.75, 10.5], [F, F]], [0, 1.5, 0]), Abar = line(14.25, 17.25, 19.25, 17.25);
  Co['translate'] = lines([bar, tick, stroke1, stroke2, A, Abar]);

  // mouse-pointer: the classic arrow with its tail (cursor is the navigation-style arrowhead)
  var ptr = poly([[6, 3.5], [6, 18.5], [9.75, 15.25], [12.25, 20.5], [15, 19.25], [12.5, 14.25], [17.25, 14]], [1, 1, 0.75, 1, 1, 0.75, 1], true);
  Ui['mouse-pointer'] = { stroke: [ptr], fill: [ptr] };

  // hand: an open hand, raised: the palm's sides run up as the outer fingers, two fingers between, the thumb out to the left
  var palm = poly([[6.5, 7], [6.5, 15.5], [10.5, F], [14, F], [18, 16], [18, 6]], [0, 4, 2.5, 2.5, 4, 0]);
  var f2 = line(10.25, 4.5, 10.25, 11.5), f3 = line(14.25, 3.5, 14.25, 11.5), thumb = poly([[6.5, 15.5], [3.5, 11.5]], [0, 0]);
  var tipL = line(6.5, 7, 6.5, 6), tipR = line(18, 6, 18, 6.5);
  Hl['hand'] = lines([palm, f2, f3, thumb, tipL, tipR]);

  // text-search: lines of text with a magnifier over the last one (find in page)
  var tl = [line(3.5, 5.5, 18, 5.5), line(3.5, 10.5, 11, 10.5), line(3.5, 15.5, 7.5, 15.5)];
  var lens = circle(15, 15, 3.5), handle = line(17.5, 17.5, 20.5, 20.5);
  Ui['text-search'] = { stroke: tl.concat([lens, handle]), fill: [lens], add: tl.concat([handle]), holes: [circle(15, 15, 2.25)] };

  // contactless: the tap-to-pay waves: four arcs, each larger than the last, evenly spaced
  var wave = k => { var rr = 3.5 + 2.75 * k, x = 7 + 3.5 * k - rr; return arc(x, 12, rr, rr, -46, 46); };
  Cm['contactless'] = lines([0, 1, 2, 3].map(wave));

  // invoice: a page with its item lines, a rule, and the total set right under it
  Cm['invoice'] = inDoc([line(8.5, 10.5, 15.5, 10.5), line(8.5, 13.5, 13, 13.5), line(12.5, 17.5, 15.5, 17.5)]);

  // barcode: bars of two weights: thin strokes and wide solid bars, unevenly spaced
  var thin = [line(3.5, 5, 3.5, 19), line(11.5, 5, 11.5, 19), line(14.75, 5, 14.75, 19)], wide = [box(6, 4.25, 9.25, 19.75, 0.75), box(17.25, 4.25, 20.5, 19.75, 0.75)];
  Cm['barcode'] = { stroke: thin, fillIn: wide, addFillIn: wide, fill: [], add: thin, tint: [] };

  // webhook: three nodes linked round a triangle, the way the webhook mark draws it
  var nA = [12, 5], nB = [5.5, 17.5], nC = [18.5, 17.5], r = 2.25;
  var link = (a, b) => { var d = unit(sub(b, a)); return line(a[0] + d[0] * (r + 1.25), a[1] + d[1] * (r + 1.25), b[0] - d[0] * (r + 1.25), b[1] - d[1] * (r + 1.25)); };
  var nodes = [nA, nB, nC].map(p => circle(p[0], p[1], r));
  Dv['webhook'] = { stroke: nodes.concat([link(nA, nB), link(nB, nC), link(nC, nA)]), fill: nodes, add: [link(nA, nB), link(nB, nC), link(nC, nA)] };

  // api: a pair of braces with a node between them (an endpoint), apart from code's angle brackets
  var brace = poly([[9, 4], [7.5, 4], [7.5, 10.25], [5, 12], [7.5, 13.75], [7.5, 20], [9, 20]], [0, 1.5, 1.5, 1, 1.5, 1.5, 0]);
  Dv['api'] = { stroke: [brace, mirD(brace), dot(12, 12)], fill: [], add: [brace, mirD(brace)], fillIn: [circle(12, 12, 1.75)], addFillIn: [circle(12, 12, 1.75)], tint: [] };

  // passkey: the person (the library's user) with a key standing beside them
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]);
  var bow = circle(17.5, 12.75, 2.25), shaft = line(17.5, 15, 17.5, F), tooth = line(17.5, 18.25, 19.75, 18.25);
  Sc['passkey'] = { stroke: [uh, uO, bow, shaft, tooth], fill: [uh, poly([[3.5, F], [3.5, 15], [12, 15], [12, F]], [0, R5, 0, 0], true), bow], add: [shaft, tooth], holes: [circle(17.5, 12.75, 1)] };

  // lock-keyhole: lock-01's body and shackle with a classic keyhole (a round hole and its slot)
  var lb = box(4, 10, 20, F, 4), shk = poly([[8, 10], [8, E], [16, E], [16, 10]], [0, 3.5, 3.5, 0]);
  var hole = circle(12, 14.25, 1.25), slot = line(12, 15.5, 12, 17.75);
  Sc['lock-keyhole'] = { stroke: [lb, shk, hole, slot], fill: [lb], add: [shk], holes: [circle(12, 14.25, 1.75)], cut: [slot] };

  // accessibility-02: the figure with open arms inside a ring (an option to accessibility, the bare figure)
  var ring = circle(12, 12, 9), arms = line(7, 10, 17, 10), torso = line(12, 10, 12, 14), legs = poly([[8.75, 18], [12, 14], [15.25, 18]], [0, 1, 0]);
  Hl['accessibility-02'] = { stroke: [ring, arms, torso, legs, dot(12, 6.75)], fill: [ring], cut: [arms, torso, legs], holes: [circle(12, 6.75, 1.25)] };

  // recycle: three arrows chasing each other round a triangle, each running along a side and pointing on to the next
  var T = [[12, 3.75], [20.75, 18.75], [3.25, 18.75]];
  var side = (a, b) => { var u = unit(sub(b, a)), s0 = add(a, mul(u, 3)), e = sub(b, mul(u, 3.25)); return [line(s0[0], s0[1], e[0], e[1]), head(add(e, mul(u, 0.25)), u, 3)]; };
  var rc = [].concat(side(T[0], T[1]), side(T[1], T[2]), side(T[2], T[0]));
  Hm['recycle'] = lines(rc);

  // landmark: a civic building with a dome (bank is the columned temple front)
  var dome = poly([[7.5, 10], [12, 5.5], [16.5, 10]], [0, 4.5, 0]), spire = line(12, 5.5, 12, E), beam = line(4.5, 10, 19.5, 10);
  var cols = [7.5, 12, 16.5].map(x => line(x, 13, x, 17.5)), base = line(E, F, F, F);
  Pl['landmark'] = lines([dome, spire, beam, base].concat(cols));

  // concierge-bell: the reception bell, its dome on a base plate and the press button on top (hotels, front desk)
  var bellD = poly([[4.5, 17], [4.5, 15], [12, 8], [19.5, 15], [19.5, 17]], [0, 2, 7, 2, 0]), plate = line(E, 20, F, 20), knob = line(12, 4.5, 12, 7.75), cap = line(10.5, 4.5, 13.5, 4.5);
  Pl['concierge-bell'] = { stroke: [bellD, line(4.5, 17, 19.5, 17), plate, knob, cap], fill: [poly([[4.5, 17], [4.5, 15], [12, 8], [19.5, 15], [19.5, 17]], [0, 2, 7, 2, 0], true)], add: [plate, knob, cap] };

  return finalize(Co, 'Communication').concat(finalize(Cm, 'Commerce'), finalize(Ui, 'UI & Text'), finalize(Hl, 'Health'), finalize(Dv, 'Development'),
    finalize(Sc, 'Security'), finalize(Pl, 'Places'), finalize(Hm, 'Home & Living'));
}
