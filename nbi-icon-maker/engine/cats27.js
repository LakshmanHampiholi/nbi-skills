// Medical batch 2 (2026-10-07): 13 more Health icons. Needs squircle.js + cats.js..cats26.js.
function MEDICAL2() {
  var I = {}, fr = frame();
  var pulseAt = function (cx, cy, w, h, r) { return poly([[cx - w, cy], [cx - w * 0.55, cy], [cx - w * 0.25, cy - h], [cx + w * 0.25, cy + h], [cx + w * 0.55, cy], [cx + w, cy]], [0, r, r, r, r, 0]); };
  var heartAt = function (cx, cy, k) { var h = scD(heartP(), k); return shift(h, cx - 12, cy - (12 + 0.25 * k)); };
  var p5 = pulseAt(12, 12, 5, 4.5, 0.4);
  I['activity-square'] = inFrame([p5]);
  I['activity-circle'] = inRing([p5]);
  I['file-pulse'] = inDoc([pulseAt(12, 14.5, 3.5, 3, 0.3)]);
  I['file-heart'] = inDoc([heartAt(12, 14.5, 0.34)]);
  var clip = box(9, E, 15, 7, 1.5), brd = poly([[9, 5], [5, 5], [5, F], [19, F], [19, 5], [15, 5]], [0, 4, 4, 4, 4, 0]);
  var board = function (marks) { return { stroke: [brd, clip].concat(marks), fill: [box(5, 5, 19, F, 4)], cut: marks, halo: [clip], addFill: [clip] }; };
  I['clipboard-plus'] = board([line(12, 11, 12, 17), line(9, 14, 15, 14)]);
  I['clipboard-pulse'] = board([pulseAt(12, 14, 3.5, 3, 0.3)]);
  var scr = box(E, E, F, 16, 4), st = [line(12, 16, 12, F), line(8, F, 16, F)], mp = pulseAt(12, 9.5, 5, 3.25, 0.4);
  I['monitor-pulse'] = { stroke: [scr].concat(st, [mp]), fill: [scr], add: st, cut: [mp] };
  var drop = poly([[12, 2.75], [18.5, 11], [18.5, 14.5], [12, 21], [5.5, 14.5], [5.5, 11]], [1.5, 5, 6, 6, 6, 5], true), dp = [line(12, 11, 12, 16), line(9.5, 13.5, 14.5, 13.5)];
  I['droplet-plus'] = { stroke: [drop].concat(dp), fill: [drop], cut: dp };
  I['shield-heart'] = inShield([heartAt(12, 11.25, 0.36)]);
  I['hospital-sign'] = inFrame([line(9, 8, 9, 16), line(15, 8, 15, 16), line(9, 12, 15, 12)]);
  var ck = poly([[8.5, 11.5], [11, 14], [15.5, 9.5]], [0, 1.5, 0]);
  I['heart-check'] = { stroke: [heartP(), ck], fill: [heartP()], cut: [ck] };
  var rim = line(4.5, E, 19.5, E), cup = function (c) { return poly([[6.5, E], [6.5, F], [17.5, F], [17.5, E]], [0, 4, 4, 0], c); };
  I['beaker'] = { stroke: [rim, cup(false), line(6.5, 13.5, 17.5, 13.5)], fill: [cup(true)], add: [rim], cut: [line(8.5, 13.5, 15.5, 13.5)] };
  var corners = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)], sh = heartAt(12, 12, 0.45);
  I['scan-heart'] = { stroke: corners.concat([sh]), fill: [sh], add: corners };
  return finalize(I, 'Health');
}

if (typeof module !== 'undefined') module.exports = { MEDICAL2 };
