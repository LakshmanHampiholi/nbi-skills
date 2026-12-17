// 2026-10-13, from Laksh's review of the animated set: hourglass redrawn. The old one ended its bars exactly on the
// glass, which left four hard corners. Now the plates overhang the glass with round caps (the same build as the bin
// lid) and the glass has softer squircle shoulders. Same four strokes in the same order (side, side, top, bottom),
// so the hover animation keeps working. Needs squircle.js + cats.js..cats33.js.
function REDRAWS9() {
  var side = [[8, E], [8, 7], [12, 12], [8, 17], [8, F]], sr = [0, 3.5, 1.5, 3.5, 0];
  var gl = poly(side, sr), glass = poly(side.concat(side.slice().reverse().map(function (p) { return [24 - p[0], p[1]]; })), sr.concat(sr), true);
  // The plates overhang by 2 (an end within 1.5 of the glass would be snapped back onto it) and stop at 6 and 18,
  // so the corners stay inside the box when the hourglass is flipped over in its animation.
  var plates = [line(6, E, 18, E), line(6, F, 18, F)];
  var time = { 'hourglass': { stroke: [gl, mirD(gl)].concat(plates), fill: [glass], add: plates } };
  return finalize(time, 'Time & Weather');
}

if (typeof module !== 'undefined') module.exports = { REDRAWS9 };
