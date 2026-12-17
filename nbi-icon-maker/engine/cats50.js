// 2026-10-29: hand and graduation-cap redone after Laksh's review ("the icon itself is so shit"), drawn to the
// proportions of Apple's hand.raised and Hugeicons Hand / Mortarboard01. Every stroke joins another one.
// Needs squircle.js + snap.js + cats.js..cats49.js.

function REDRAWS18() {
  var I = {};

  // hand: one outline. Four long fingers side by side (the middle one tallest, the little finger lowest), their
  // shared edges running down into the palm; the thumb bends out sideways from low on the palm; the heel is round.
  // Solid splits the fingers with narrow gaps that run out through the top edge.
  var X = [8.4, 11.55, 14.7, 17.85, F], top = [4.8, 3, 4.8, 7.5], notch = [10.25, 10.75, 11.5];
  var P = [[X[0], 13.8]], R = [0.5];
  top.forEach((t, i) => { if (i) { P.push([X[i], notch[i - 1]]); R.push(0); } P.push([X[i], t], [X[i + 1], t]); R.push(1.55, 1.55); });
  P.push([F, F], [7.25, F], [E, 11.75], [5.25, 10.25]); R.push(6.5, 7, 1.25, 1.75);
  var hand = poly(P, R, true);
  // Solid: four equal fingers with round tops and even gaps, standing on the palm (the Stroke's shared edges can't
  // be cut evenly: the outer fingers would come out twice as wide as the middle two)
  var w = 2.95, g = 0.95, fingers = top.map((t, i) => { var x = X[0] - 1 + i * (w + g); return box(x + 1, t, x + w - 1, 14, (w - 2) / 2); }); // addFill gets the stroke's outline too, so draw them 1 in
  var palm = poly([[X[0], 12.75], [F, 12.75], [F, F], [7.25, F], [E, 11.75], [5.25, 10.25], [X[0], 13.8]], [0, 0, 6.5, 7, 1.25, 1.75, 0.5], true);
  var gaps = [1, 2, 3].map(i => { var x = X[0] - 1 + i * (w + g) - g; return box(x, -1, x + g, 12.5, g / 2); });
  I['hand'] = { stroke: [hand], fill: [palm].concat(fingers), holes: gaps, tint: [hand] };

  // graduation-cap: the board as a wide flat diamond, the cap's bucket hanging from its lower edges, and the
  // tassel hanging from under the board's right corner with its fringe at the end.
  var board = poly([[12, 3.5], [F, 8.25], [12, 13], [E, 8.25]], [2, 0.5, 2, 0.5], true), low = x => Math.max.apply(null, crossY(board, x));
  var bucketP = [[6.75, low(6.75)], [7.5, 16.25], [12, 18.75], [16.5, 16.25], [17.25, low(17.25)]], bucket = poly(bucketP, [0, 2, 6, 2, 0]);
  var bucketC = poly(bucketP.concat([[12, 13]]), [0, 2, 6, 2, 0, 0], true);
  var cord = line(20.25, 8.25, 20.25, 16.5), fringe = poly([[20.25, 15.5], [F, 19.25], [19.5, 19.25]], [0, 0.25, 0.25], true); // tiny radii: bigger ones ate the fringe and left the cord hanging above it
  I['graduation-cap'] = { stroke: [board, bucket, cord, fringe], fill: [bucketC], halo: [board], addFill: [board, fringe], add: [cord, fringe], fillIn: [fringe], tint: [board, bucketC] };

  // cooking-pot: the domed lid from REDRAWS17 showed only a sliver inside it and read as a hat. A taller dome, its
  // sides standing on the rim, so the lid reads as a lid; the knob rises from its top.
  var potO = poly([[5, 11], [5, F], [19, F], [19, 11]], [0, 5, 5, 0]), potC = poly([[5, 11], [5, F], [19, F], [19, 11]], [0, 5, 5, 0], true);
  var lidP = [[6, 11], [6, 9.5], [9, 6], [15, 6], [18, 9.5], [18, 11]], lidR = [0, 2, 2.5, 2.5, 2, 0], lidO = poly(lidP, lidR), lidC = poly(lidP, lidR, true);
  var rim = line(E, 11, F, 11), knob = line(12, 6, 12, 3.25);
  I['cooking-pot'] = { stroke: [potO, rim, lidO, knob], fill: [potC], halo: [rim], add: [rim, knob], addFill: [lidC] };

  return finalize(I, 'Redraws');
}
