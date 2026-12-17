// 2026-10-07: more options. Controls in squares and circles, two hearts, two batteries.
// Names follow the existing house order (x-square, arrow-circle-right). Needs squircle.js + cats.js..cats28.js.
function OPTIONS() {
  var fr = frame(), ring = ring9(), U = {}, H = {}, B = {};
  var solidMark = function (body, m) { return { stroke: [body, m], fill: [body], cut: [m], holes: [m] }; };
  U['minus-square'] = inFrame([line(8, 12, 16, 12)]);
  U['equal-square'] = inFrame([line(8.5, 10, 15.5, 10), line(8.5, 14, 15.5, 14)]);
  U['pause-square'] = inFrame([line(10, 9, 10, 15), line(14, 9, 14, 15)]);
  var tri = poly([[9.75, 7.75], [16.25, 12], [9.75, 16.25]], [1.5, 1.5, 1.5], true), sq = box(9.25, 9.25, 14.75, 14.75, 1.25);
  U['play-square'] = solidMark(fr, tri);
  U['stop-square'] = solidMark(fr, sq);
  U['stop-circle'] = solidMark(ring, sq);
  U['ban'] = { stroke: [ring, line(5.64, 5.64, 18.36, 18.36)], fill: [ring], cut: [line(7.5, 7.5, 16.5, 16.5)] };
  var ch = chev([[10.5, 8.25], [14.25, 12], [10.5, 15.75]]), dirs = [['right', 0], ['down', 90], ['left', 180], ['up', 270]];
  dirs.forEach(function (d) { var c = rotD(ch, d[1]); U['chevron-circle-' + d[0]] = inRing([c]); U['chevron-square-' + d[0]] = inFrame([c]); });
  var ur = [line(9, 15, 15, 9), chev([[10, 9], [15, 9], [15, 14]])];
  U['arrow-square-up-right'] = inFrame(ur);
  U['arrow-circle-up-right'] = inRing(ur);
  var hm = [line(9, 11.5, 15, 11.5)], hx = [line(9.75, 9.25, 14.25, 13.75), line(14.25, 9.25, 9.75, 13.75)];
  H['heart-minus'] = { stroke: [heartP()].concat(hm), fill: [heartP()], cut: hm };
  H['heart-x'] = { stroke: [heartP()].concat(hx), fill: [heartP()], cut: hx };
  var bat = box(E, 7, 18.5, 17, 3.5), cap = line(F, 10.5, F, 13.5), bang = line(10.75, 9.75, 10.75, 12);
  B['battery-empty'] = { stroke: [bat, cap], fill: [bat], add: [cap] };
  B['battery-warning'] = { stroke: [bat, cap, bang, dot(10.75, 14.5)], fill: [bat], add: [cap], cut: [bang], holes: [circle(10.75, 14.5, 1.25)] };
  return [].concat(finalize(U, 'Communication'), finalize(H, 'Health'), finalize(B, 'Devices & Media'));
}

if (typeof module !== 'undefined') module.exports = { OPTIONS };
