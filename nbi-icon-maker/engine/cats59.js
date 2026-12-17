// Set 2 ("made by Apple?"), Keel's 20. Rules: docs/set2/apple-style.md; matches NBI's CLIENT_APPLE1 (cats58.js).
// Stroke 2.0, built with export/build-apple.js (LEGACY geometry). Needs squircle.js + cats.js..cats58.js.
// `sec` / `secIn`: indexes into stroke / fillIn drawn at 40% in Twotone. The part that names the object stays strong;
// containers, attachments and small details step back (NBI's rule: search's handle and bell's clapper are secondary).
// Local helpers are prefixed a2 so they can't collide with other cats files.
var a2pt = (o, u, a, b) => [o[0] + u[0] * a - u[1] * b, o[1] + u[1] * a + u[0] * b];
// Pencil outline from its tip along screen angle `deg`: length L, width w, cone length c. Returns { body, cone, band, axis }.
var a2pencil = (tip, deg, L, w, c) => {
  var t = deg * Math.PI / 180, u = [Math.cos(t), Math.sin(t)], h = w / 2, p = (a, b) => a2pt(tip, u, a, b);
  return { body: poly([tip, p(c, h), p(L, h), p(L, -h), p(c, -h)], [0.75, 0.5, w * 0.42, w * 0.42, 0.5], true),
    cone: line(...p(c, h), ...p(c, -h)), band: line(...p(L - 3.25, h), ...p(L - 3.25, -h)), u: u };
};
// The point on a horizontal (y = k) or vertical (x = k) edge at signed distance d from the line through o along u.
// Signed distance of q: u[0] * (q[1] - o[1]) - u[1] * (q[0] - o[0]).
var a2off = (o, u, d, k, vertical) => vertical ? [k, o[1] + (d + u[1] * (k - o[0])) / u[0]] : [o[0] + (u[0] * (k - o[1]) - d) / u[1], k];

function CLIENT_APPLE2() {
  var I = {};

  // plus: two equal bars, shorter than the canvas so it sits with the other glyphs.
  var pv = line(12, 4.5, 12, 19.5), ph = line(4.5, 12, 19.5, 12);
  I['plus'] = { stroke: [pv, ph], fill: [], add: [pv, ph], tint: [] };

  // pencil: a diagonal pencil, tip at the bottom left; the cone and the eraser band are its two details.
  var pn = a2pencil([4.25, 19.75], -45, 21, 5.5, 4.75);
  I['pencil'] = { stroke: [pn.body, pn.cone, pn.band], fill: [pn.body], cut: [pn.cone, pn.band], sec: [1, 2] };

  // compose: an open page; a smaller pencil leaves it through the top-right corner, clear of the page by 2 px.
  var cp = a2pencil([9.5, 14.5], -45, 15.5, 4, 3.5), gap = 2 + 1 + 1 + 2;  // pencil half-width + both half-strokes + 2 px clear
  var pTop = a2off([9.5, 14.5], cp.u, -gap, 4.5, false), pRight = a2off([9.5, 14.5], cp.u, gap, 18, true);
  var page = poly([pTop, [3, 4.5], [3, 20], [18, 20], pRight], [0, 3.5, 3.5, 3.5, 0]), pageC = box(3, 4.5, 18, 20, 3.5);
  I['compose'] = { stroke: [page, cp.body, cp.cone], fill: [pageC], halo: [cp.body], addFill: [cp.body], add: [cp.body], tint: [pageC], sec: [0] };

  // send: a paper plane heading up and right, one crease from the notch toward the nose. Its outline is close to NBI's
  // location arrow at 16 px; turned level it read as play, at 20 degrees as a guitar pick, so it stays at 45 (see hand-in).
  var plane = poly([[20.5, 3.5], [3.5, 10.25], [10.25, 13.75], [13.75, 20.5]], [1.75, 1.5, 0.75, 1.5], true), crease = line(10.25, 13.75, 16.25, 7.75);
  I['send'] = { stroke: [plane, crease], fill: [plane], cut: [crease], sec: [1] };

  // link: two open hooks facing each other on a diagonal, joined by a short bar (the bar steps back in Twotone).
  var hookA = poly([[11, 8.5], [2.5, 8.5], [2.5, 15.5], [11, 15.5]], [0, 3.5, 3.5, 0]), hookB = poly([[13, 8.5], [21.5, 8.5], [21.5, 15.5], [13, 15.5]], [0, 3.5, 3.5, 0]);
  var lk = [hookA, hookB, line(8.5, 12, 15.5, 12)].map(d => rotD(d, -45));
  I['link'] = { stroke: lk, fill: [], add: lk, tint: [], sec: [2] };

  // paperclip: one wire, an inner tongue inside a larger loop, leaning right.
  var clip = rotD(poly([[10.25, 7.5], [10.25, 19.25], [15.75, 19.25], [15.75, 3.5], [6.75, 3.5], [6.75, 15.25]], [0, 2.75, 2.75, 4.5, 4.5, 0]), 35);
  I['paperclip'] = { stroke: [clip], fill: [], add: [clip], tint: [] };

  // sliders: two tracks with round knobs at different stops; the knobs are the meaning, the tracks step back.
  var k1 = circle(15, 8, 2.75), k2 = circle(9, 16, 2.75);
  var tracks = [line(3.5, 8, 12.25, 8), line(17.75, 8, 20.5, 8), line(3.5, 16, 6.25, 16), line(11.75, 16, 20.5, 16)];
  I['sliders'] = { stroke: tracks.concat([k1, k2]), fill: [k1, k2], add: tracks, tint: [k1, k2], sec: [0, 1, 2, 3] };

  // more: three solid dots in a circle.
  var mDots = [7.5, 12, 16.5].map(x => circle(x, 12, 1.5));
  I['more'] = { stroke: [circle(12, 12, 9)], fillIn: mDots, fill: [circle(12, 12, 9)], holes: [7.5, 12, 16.5].map(x => circle(x, 12, 1.6)), sec: [0] };

  // list: solid bullets, three lines. The rows carry it; the bullets step back (strong dots over faint rows read as dots).
  var rowsY = [6, 12, 18], rows = rowsY.map(y => line(9.5, y, 20.5, y)), bullets = rowsY.map(y => circle(5, y, 1.6));
  I['list'] = { stroke: rows, fillIn: bullets, fill: [], add: rows, addFillIn: bullets, tint: [], secIn: [0, 1, 2] };

  // grid: four rounded squares, a clear 3 px apart.
  var cells = [[3.5, 3.5], [13.5, 3.5], [3.5, 13.5], [13.5, 13.5]].map(p => box(p[0], p[1], p[0] + 7, p[1] + 7, 2.25));
  I['grid'] = { stroke: cells };

  // chart-bar: three outlined bars rising unevenly, no axis; Filled is the same bars solid. 3.75 wide (not 4) so the gaps
  // stay 1.4 px inside the live area: three 4-wide bars leave 0.5 px between them.
  var bars = [[3, 13], [10.125, 9.75], [17.25, 4]].map(([x, t]) => box(x, t, x + 3.75, 20, 1.5));
  I['chart-bar'] = { stroke: bars };

  // tag: a price tag pointing up and left, a small hole near its point (a 2 px dot, not an accent: it isn't the focal part).
  var tagP = rotD(poly([[12, 2.75], [17, 7.75], [17, 20.5], [7, 20.5], [7, 7.75]], [2, 1.25, 2.5, 2.5, 1.25], true), -45);
  var holeC = rotP([[12, 8.25]], -45)[0];
  I['tag'] = { stroke: [tagP, dot(holeC[0], holeC[1])], fill: [tagP], holes: [circle(holeC[0], holeC[1], 1.5)], tint: [tagP], sec: [1] };

  // bolt: the classic slanted bolt, one closed shape: a sharp point top right, a sharp point bottom left, the step across the
  // middle. Symmetric about the centre (each point has its twin at 24 - x, 24 - y). (v1 had both points near the centre: an "S".)
  // The points are ~25 degrees; at r 1 the corner rule eats ~7 px of such a point, so they take r 0.4 (the round join softens them).
  var bolt = poly([[16, 2.75], [5.5, 13.75], [10.5, 13.75], [8, 21.25], [18.5, 10.25], [13.5, 10.25]], [0.4, 0.75, 0.5, 0.4, 0.75, 0.5], true);
  I['bolt'] = { stroke: [bolt] };

  // sun: a disc and eight short rays. The rays make it a sun, so the disc steps back in Twotone.
  var disc = circle(12, 12, 4), rays = [0, 45, 90, 135, 180, 225, 270, 315].map(a => ray([12, 12], 7, 9, a));
  I['sun'] = { stroke: rays.concat([disc]), fill: [disc], add: rays, tint: [disc], sec: [8] };

  // moon: a crescent opening to the top right.
  var moon = crescent([11.5, 12.5], 8.5, [17.25, 7], 7);
  I['moon'] = { stroke: [moon] };

  // cloud: a flat base, a small lobe left, a big one on top, a medium one right.
  var cL = [7.25, 15], rL = 4, cT = [11.75, 10.5], rT = 5.5, cR = [16.75, 14.5], rR = 4.5;
  var meet = (c1, r1, c2, r2) => { var dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.hypot(dx, dy), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    var m = [c1[0] + a * dx / d, c1[1] + a * dy / d]; return [m[0] + h * dy / d, m[1] - h * dx / d]; };  // the upper meeting point
  var ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI;
  var mRT = meet(cT, rT, cR, rR), mLT = meet(cL, rL, cT, rT);
  var cloudP = 'M ' + P([cL[0], 19]) + ' L ' + P([cR[0], 19]) + arcSeg(cR[0], cR[1], rR, rR, 90, ang(cR, mRT) - 360 * (ang(cR, mRT) > 90))
    + arcSeg(cT[0], cT[1], rT, rT, ang(cT, mRT), ang(cT, mLT) - 360) + arcSeg(cL[0], cL[1], rL, rL, ang(cL, mLT), -270) + ' Z';
  I['cloud'] = { stroke: [cloudP] };

  // globe: a ring, a wide meridian and two gentle latitudes bowing down (seen from a little above). One meridian plus a
  // straight equator read as a crosshair, so the equator is gone: three details, past the house rule of two, as NBI allowed.
  var globeR = circle(12, 12, 9), mer = ellipse(12, 12, 4.75, 9), latY = [8, 16];
  var lats = latY.map(y => arc(12, y, Math.sqrt(81 - (y - 12) * (y - 12)), 1.25, 0, 180));
  // Filled: the cuts stop at the ring's inner edge (`add` lays the ring back over them), so the disc's edge isn't nicked.
  I['globe'] = { stroke: [globeR, mer].concat(lats), fill: [globeR], cut: [mer].concat(lats), add: [globeR], sec: [0] };

  // play: a soft triangle. finalize() centres its box, so it sits a touch left of optical centre (see the hand-in).
  var tri = poly([[7, 4.5], [19.5, 12], [7, 19.5]], [2, 2, 2], true);
  I['play'] = { stroke: [tri] };

  // music: two notes on one beam; the heads are the solid accent. Twotone all primary: fading either part breaks the note.
  var heads = [rotD(ellipse(7, 17.25, 2.6, 2.1), -20, [7, 17.25]), rotD(ellipse(16.5, 15.25, 2.6, 2.1), -20, [16.5, 15.25])];
  var beam = poly([[9.35, 16.6], [9.35, 6.25], [18.85, 3.75], [18.85, 14.6]], [0, 1, 1, 0]);
  I['music'] = { stroke: [beam], fillIn: heads, fill: [], add: [beam], addFillIn: heads, tint: [] };

  // mic: a capsule in a cradle on a short stand; the cradle and stand step back.
  var cap = box(8.5, 3, 15.5, 14, 3.5), cradle = arc(12, 11, 6.5, 6.5, 0, 180), stand = line(12, 17.5, 12, 21);
  I['mic'] = { stroke: [cap, cradle, stand], fill: [cap], add: [cradle, stand], tint: [cap], sec: [1, 2] };

  return finalize(I, 'Set 2');
}
if (typeof module !== 'undefined') module.exports = { CLIENT_APPLE2 };
