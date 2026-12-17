// 2026-10-07, from Laksh's review of the real-app posts: rocket and sparkles redrawn, a second users, three dot calendars.
// Needs squircle.js + cats.js..cats27.js.
function REDRAWS8() {
  // Rocket: a dot for the window, bolder fins that fill in Solid, no extra scaling. Same five strokes in the same order as before
  // (body, fin, fin, window, flame) so the launch animation keeps working.
  var R = function (d) { return rotD(d, 45); };
  var body = poly([[12, 2.5], [15.75, 8.75], [15.75, 15.5], [8.25, 15.5], [8.25, 8.75]], [1.75, 5.5, 1.25, 1.25, 5.5], true);
  var finPts = [[8.25, 11.25], [5, 14.75], [5, 18], [8.25, 15.5]], fin = poly(finPts, [0, 2, 1.25, 0]), finS = poly(finPts, [0, 2, 1.25, 0], true), flame = line(12, 19.5, 12, 21.5);
  var places = { 'rocket': { stroke: [body, fin, mirD(fin), dot(12, 9.25), flame].map(R), fill: [body, finS, mirD(finS)].map(R), add: [R(flame)], holes: [R(circle(12, 9.25, 1.5))] } };
  // Sparkles: fuller arms so the big one keeps its shape at 16px.
  var star4 = function (cx, cy, r, k) { var pts = [], rr = []; for (var i = 0; i < 8; i++) { var a = (-90 + i * 45) * Math.PI / 180, rad = i % 2 ? r * k : r; pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); rr.push(i % 2 ? r * 0.5 : Math.max(0.5, r * 0.14)); } return poly(pts, rr, true); };
  var big = star4(10.25, 13.75, 7.25, 0.44), sm = star4(18, 6, 3.5, 0.42);
  var ai = { 'sparkles': { stroke: [big], fillIn: [sm], addFillIn: [sm], fill: [big] } };
  return [].concat(finalize(places, 'Places'), finalize(ai, 'AI'));
}

function VARIANTS2() {
  // users-02: two people side by side, same size.
  var hd = function (x) { return circle(x, 8, 2.75); };
  var sh = function (x, c) { return poly([[x - 3.5, 19.5], [x - 3.5, 14.75], [x + 3.5, 14.75], [x + 3.5, 19.5]], c ? [1.25, 3.5, 3.5, 1.25] : [0, 3.5, 3.5, 0], c); };
  var people = { 'users-02': { stroke: [hd(6.5), sh(6.5, false), hd(17.5), sh(17.5, false)], fill: [hd(6.5), sh(6.5, true), hd(17.5), sh(17.5, true)] } };
  // Calendars marked with plain dots (no date box).
  var cb = box(E, 5, F, F, R5), c10 = crossX(cb, 10), rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  var cal = function (dots) { return { stroke: [cb, div].concat(dots.map(function (p) { return dot(p[0], p[1]); }), rings), fill: [cb], cut: [divCut], holes: dots.map(function (p) { return circle(p[0], p[1], 1.25); }), halo: rings, add: rings }; };
  var cals = { 'calendar-04': cal([[15.5, 15.5]]), 'calendar-05': cal([[8, 15.5], [12, 15.5], [16, 15.5]]), 'calendar-06': cal([[12, 15.5]]) };
  return [].concat(finalize(people, 'Dashboard'), finalize(cals, 'Communication'));
}

if (typeof module !== 'undefined') module.exports = { REDRAWS8, VARIANTS2 };
