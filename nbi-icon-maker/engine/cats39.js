// 2026-10-15: icons for the Pepagora category sidebar (Laksh met their team at Config). Needs squircle.js + snap.js + cats.js..cats38.js.
function APPAREL39() {
  var I = {};
  // A plain T-shirt from the front: short sleeves with angled cuffs, a round neck. No seams: it has to read at 16px.
  var shirt = poly([[9, 4], [3.5, 7.25], [5.5, 11.25], [7, 10.5], [7, 20], [17, 20], [17, 10.5], [18.5, 11.25], [20.5, 7.25], [15, 4], [12, 6.5]],
    [1, 1.5, 1, 0.75, 2.5, 2.5, 0.75, 1, 1.5, 1, 2.5], true);
  I['shirt'] = { stroke: [shirt], fill: [shirt] };
  return finalize(I, 'Commerce');
}
function BUILD39() {
  var I = {};
  // Hard hat from the front: a wide dome with a raised band running over it from the top down to the brim, on a slim
  // brim. The band is what says "hard hat"; a dome alone with a bump on top reads as a cloche or a beanie.
  var a = 8, b = 8.5, cy = 15.5, xs = [10, 14];
  var ang = x => 360 - Math.acos((x - 12) / a) * 180 / Math.PI, yAt = x => cy - b * Math.sqrt(1 - Math.pow((x - 12) / a, 2));
  var domeL = arc(12, cy, a, b, 180, ang(xs[0])), domeR = arc(12, cy, a, b, ang(xs[1]), 360);
  var band = poly([[xs[0], cy], [xs[0], 4.5], [xs[1], 4.5], [xs[1], cy]], [0, 1.5, 1.5, 0]);
  var brim = box(E, cy, F, 18.75, 1.6);
  var shell = 'M 4 ' + cy + arcSeg(12, cy, a, b, 180, 360) + ' Z';
  I['hard-hat'] = { stroke: [domeL, band, domeR, brim], fill: [shell, poly([[xs[0], cy], [xs[0], 4.5], [xs[1], 4.5], [xs[1], cy]], [0, 1.5, 1.5, 0], true), brim],
    cut: [line(xs[0], yAt(xs[0]) + 0.5, xs[0], cy - 1), line(xs[1], yAt(xs[1]) + 0.5, xs[1], cy - 1), line(5, cy, 19, cy)] };
  return finalize(I, 'Tools');
}
if (typeof module !== 'undefined') module.exports = { APPAREL39, BUILD39 };
