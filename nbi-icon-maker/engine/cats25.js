// Solid weight fixes (Laksh, 2026-10-05): Wi-Fi and signal were plain 2px lines in Solid and looked thin
// next to filled icons. Stroke and Duotone are unchanged. Needs squircle.js + cats.js..cats24.js.
function REDRAWS7() {
  var c = [12, 19];
  var wf = [arc(12, 19, 4, 4, 225, 315), arc(12, 19, 8.25, 8.25, 225, 315), arc(12, 19, 12.5, 12.5, 225, 315), dot(12, 19)];
  // Solid: a rounded wedge and two 2.5px bands with 1.5px gaps (the 1px outline is added by the build).
  var band = function (r0, r1) { return 'M ' + P(polar(c, r1, 225)) + arcSeg(12, 19, r1, r1, 225, 315) + ' L ' + P(polar(c, r0, 315)) + arcSeg(12, 19, r0, r0, 315, 225) + ' Z'; };
  var fan = ['M 12 19 L ' + P(polar(c, 4.5, 225)) + arcSeg(12, 19, 4.5, 4.5, 225, 315) + ' Z', band(8, 8.5), band(12, 12.5)];
  var sys = { 'wifi': { stroke: wf, fill: fan, tint: [] } };
  // Solid: 3px bars with 1.5px gaps.
  var xs = [[5, 17], [9.5, 13], [14, 9], [18.5, 4.5]];
  var media = { 'signal': { stroke: xs.map(function (b) { return line(b[0], F, b[0], b[1]); }), fill: xs.map(function (b) { return box(b[0] - 0.5, b[1], b[0] + 0.5, F, 0); }), tint: [] } };
  return [].concat(finalize(sys, 'System'), finalize(media, 'Media & Connectivity'));
}

if (typeof module !== 'undefined') module.exports = { REDRAWS7 };
