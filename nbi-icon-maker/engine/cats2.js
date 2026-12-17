// v0.5 categories. Needs squircle.js + cats.js. Detail budget: <= 2 interior details, >= 3 px clear space.
var mirD = d => { var i = 0; return d.replace(/-?\d*\.?\d+/g, n => String(i++ % 2 ? +n : fx(24 - +n))); };
var flipD = d => { var i = 0; return d.replace(/-?\d*\.?\d+/g, n => String(i++ % 2 ? fx(24 - +n) : +n)); };
// corner modifier (plus/check/x/minus...) cut into an open base; Solid removes a disc under it.
var mod = (open, closed, marks, clear, x) => Object.assign({ stroke: open.concat(marks), fill: closed, holes: [clear], add: marks, tint: closed, tintCut: [clear] }, x || {});
var MK = {
  plus: (cx, cy) => [line(cx, cy - 3, cx, cy + 3), line(cx - 3, cy, cx + 3, cy)],
  minus: (cx, cy) => [line(cx - 3, cy, cx + 3, cy)],
  x: (cx, cy) => [line(cx - 2.5, cy - 2.5, cx + 2.5, cy + 2.5), line(cx + 2.5, cy - 2.5, cx - 2.5, cy + 2.5)],
  check: (cx, cy) => [poly([[cx - 3, cy], [cx - 1, cy + 2], [cx + 3, cy - 2]], [0, 1, 0])],
};
var ring9 = () => circle(12, 12, 9);
var inRing = (marks) => ({ stroke: [ring9()].concat(marks), fill: [ring9()], cut: marks });
var inFrame = (marks) => ({ stroke: [frame()].concat(marks), fill: [frame()], cut: marks });
var lines = ps => ({ stroke: ps, fill: [], add: ps, tint: [] });

function ARROWS() {
  var I = {};
  I['arrow-left'] = lines([line(20, 12, 4, 12), chev([[10.5, 5.5], [4, 12], [10.5, 18.5]])]);
  I['arrow-up'] = lines([line(12, 20, 12, 4), chev([[5.5, 10.5], [12, 4], [18.5, 10.5]])]);
  I['arrow-down'] = lines([line(12, 4, 12, 20), chev([[5.5, 13.5], [12, 20], [18.5, 13.5]])]);
  I['arrow-up-left'] = lines([line(18.5, 18.5, 6, 6), chev([[15.5, 5.5], [5.5, 5.5], [5.5, 15.5]], 2)]);
  I['arrow-down-right'] = lines([line(5.5, 5.5, 18, 18), chev([[8.5, 18.5], [18.5, 18.5], [18.5, 8.5]], 2)]);
  I['arrow-down-left'] = lines([line(18.5, 5.5, 6, 18), chev([[5.5, 8.5], [5.5, 18.5], [15.5, 18.5]], 2)]);
  I['chevron-left'] = lines([poly([[15, 4.5], [7.5, 12], [15, 19.5]], [0, 2, 0])]);
  I['chevron-up'] = lines([poly([[4.5, 15], [12, 7.5], [19.5, 15]], [0, 2, 0])]);
  var cr = [chev([[5, 6], [11, 12], [5, 18]], 2), chev([[13, 6], [19, 12], [13, 18]], 2)];
  I['chevrons-right'] = lines(cr);
  I['chevrons-left'] = lines(cr.map(mirD));
  var cu = [chev([[6, 11], [12, 5], [18, 11]], 2), chev([[6, 19], [12, 13], [18, 19]], 2)];
  I['chevrons-up'] = lines(cu);
  I['chevrons-down'] = lines(cu.map(flipD));
  I['arrows-left-right'] = lines([line(4, 8, 20, 8), chev([[16.5, 4.5], [20, 8], [16.5, 11.5]]), line(20, 16, 4, 16), chev([[7.5, 12.5], [4, 16], [7.5, 19.5]])]);
  var undo = [poly([[4.5, 9], [20, 9], [20, 19.5], [11, 19.5]], [0, 5, 5, 0]), chev([[9, 4.5], [4.5, 9], [9, 13.5]])];
  I['undo'] = lines(undo);
  I['redo'] = lines(undo.map(mirD));
  var ra = 330 * Math.PI / 180, rEnd = [12 + 8.5 * Math.cos(ra), 12 + 8.5 * Math.sin(ra)], rt = [-Math.sin(ra), Math.cos(ra)];
  I['rotate-ccw'] = lines([arc(12, 12, 8.5, 8.5, 25, 330), head(add(rEnd, mul(rt, 0.75)), rt, 3.75)].map(mirD));
  I['external-link'] = lines([poly([[10.5, 4], [4, 4], [4, 20], [20, 20], [20, 13.5]], [0, 4.5, 4.5, 4.5, 0]), line(11.5, 12.5, 20, 4), chev([[14.5, 4], [20, 4], [20, 9.5]], 1.5)]);
  I['maximize'] = lines([line(14, 10, 20, 4), chev([[14.5, 4], [20, 4], [20, 9.5]], 1.5), line(10, 14, 4, 20), chev([[9.5, 20], [4, 20], [4, 14.5]], 1.5)]);
  I['minimize'] = lines([line(20, 4, 14.5, 9.5), chev([[14, 4.5], [14, 10], [19.5, 10]], 1.5), line(4, 20, 9.5, 14.5), chev([[4.5, 14], [10, 14], [10, 19.5]], 1.5)]);
  I['move'] = lines([line(12, 4, 12, 20), line(4, 12, 20, 12), chev([[9.5, 6.5], [12, 4], [14.5, 6.5]]), chev([[9.5, 17.5], [12, 20], [14.5, 17.5]]), chev([[6.5, 9.5], [4, 12], [6.5, 14.5]]), chev([[17.5, 9.5], [20, 12], [17.5, 14.5]])]);
  I['corner-down-right'] = lines([poly([[5, 4], [5, 15], [20, 15]], [0, 5, 0]), chev([[15.5, 10.5], [20, 15], [15.5, 19.5]])]);
  I['arrow-circle-right'] = inRing([line(7.5, 12, 16, 12), chev([[12.5, 8.5], [16, 12], [12.5, 15.5]])]);
  I['arrow-circle-up'] = inRing([line(12, 16.5, 12, 8), chev([[8.5, 11.5], [12, 8], [15.5, 11.5]])]);
  I['login'] = lines([poly([[13, E], [F, E], [F, F], [13, F]], [0, 4.5, 4.5, 0]), line(E, 12, 15, 12), chev([[11, 8], [15, 12], [11, 16]])]);
  var nav = poly([[3, 10], [21, 3], [14, 21], [11, 13]], [1.5, 1.5, 1.5, 1], true);
  I['navigation'] = { stroke: [nav] };
  return finalize(I, 'Arrows');
}

function COMM() {
  var I = {};
  var bellC = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), clap = line(10, 20.5, 14, 20.5);
  var bellO = poly([[12.5, 3.5], [6, 3.5], [6, 15], [4, 17.5], [20, 17.5], [18, 15], [18, 11]], [0, 6, 2.5, 1.25, 1.25, 2.5, 0]);
  var slash = line(4, 4, 20, 20);
  I['bell-off'] = { stroke: [bellC, clap, slash], fill: [bellC], add: [clap, slash], halo: [slash] };
  I['bell-dot'] = badge([bellO, clap], [bellC], circle(18.25, 5.25, 3), circle(18.25, 5.25, 5), { add: [clap] });
  I['bell-plus'] = mod([bellO, clap], [bellC], MK.plus(18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(MK.plus(18, 5.5)) });
  var env = poly([[E, 10], [12, 3.5], [F, 10], [F, F], [E, F]], [3, 2.5, 3, 4, 4], true), fold = poly([[5.5, 12], [12, 16.5], [18.5, 12]], [0, 2, 0]);
  I['mail-open'] = { stroke: [env, fold], fill: [env], cut: [fold] };
  var mailO = poly([[F, 12], [F, 5], [E, 5], [E, 19], [12.5, 19]], [0, R5, R5, R5, 0]), mailC = box(E, 5, F, 19, R5), flap = poly([[7, 9.5], [12, 13], [17, 9.5]], [0, 2.5, 0]);
  I['mail-plus'] = mod([mailO, flap], [mailC], MK.plus(18, 18), circle(18, 18, 5), { cut: [flap] });
  I['mail-check'] = mod([mailO, flap], [mailC], MK.check(18, 18), circle(18, 18, 5), { cut: [flap] });
  I['mail-x'] = mod([mailO, flap], [mailC], MK.x(18, 18), circle(18, 18, 5), { cut: [flap] });
  var bubO = poly([[11.5, 4], [E, 4], [E, 20.5], [9.5, 17], [F, 17], [F, 12]], [0, R5, 1, 2, R5, 0]), bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  I['message-plus'] = mod([bubO], [bub], MK.plus(18, 6), circle(18, 6, 5));
  I['message-check'] = mod([bubO], [bub], MK.check(18, 6), circle(18, 6, 5));
  var calO = poly([[F, 13], [F, 5], [E, 5], [E, F], [13, F]], [0, R5, R5, R5, 0]), calC = box(E, 5, F, F, R5), c10 = crossX(calC, 10);
  var rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10);
  I['calendar-plus'] = mod([calO, div].concat(rings), [calC], MK.plus(18, 18), circle(18, 18, 5), { cut: [line(c10[0] + 2, 10, c10[1] - 2, 10)], add: rings.concat(MK.plus(18, 18)), halo: rings });
  I['calendar-check'] = mod([calO, div].concat(rings), [calC], MK.check(18, 18), circle(18, 18, 5), { cut: [line(c10[0] + 2, 10, c10[1] - 2, 10)], add: rings.concat(MK.check(18, 18)), halo: rings });
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  I['user-plus'] = mod([uh, uO], [uh, uC], MK.plus(18, 17.5), circle(18, 17.5, 5));
  I['user-check'] = mod([uh, uO], [uh, uC], MK.check(18, 17.5), circle(18, 17.5, 5));
  I['user-minus'] = mod([uh, uO], [uh, uC], MK.minus(18, 17.5), circle(18, 17.5, 5));
  I['user-x'] = mod([uh, uO], [uh, uC], MK.x(18, 17.5), circle(18, 17.5, 5));
  I['at-sign'] = lines([circle(12, 12, 3.75), 'M 15.75 8.5 L 15.75 13' + arcSeg(18, 13, 2.25, 2.25, 180, 0) + ' L 20.25 12' + arcSeg(12, 12, 8.25, 8.25, 0, -300)]);
  var mega = poly([[4, 9], [9, 9], [17.5, 4.5], [17.5, 19.5], [9, 15], [4, 15]], [2, 1, 2, 2, 1, 2], true);
  I['megaphone'] = { stroke: [mega, line(7, 15.5, 8, 19.5), line(20.5, 10, 20.5, 14)], fill: [mega], add: [line(7, 15.5, 8, 19.5), line(20.5, 10, 20.5, 14)] };
  var rp = [poly([[4.5, 10], [20, 10], [20, 19]], [0, 6, 0]), chev([[9, 5.5], [4.5, 10], [9, 14.5]])];
  I['reply'] = lines(rp);
  I['forward'] = lines(rp.map(mirD));
  I['x-circle'] = inRing([line(9, 9, 15, 15), line(15, 9, 9, 15)]);
  I['plus-circle'] = inRing([line(12, 8, 12, 16), line(8, 12, 16, 12)]);
  I['minus-circle'] = inRing([line(8, 12, 16, 12)]);
  I['check-square'] = inFrame([poly([[8, 12.25], [10.75, 15], [16, 9.25]], [0, 1.5, 0])]);
  I['x-square'] = inFrame([line(9, 9, 15, 15), line(15, 9, 9, 15)]);
  var oct = [], orr = [];
  for (var k = 0; k < 8; k++) { var a = (22.5 + k * 45) * Math.PI / 180; oct.push([12 + 9.6 * Math.cos(a), 12 + 9.6 * Math.sin(a)]); orr.push(2); }
  var octP = poly(oct, orr, true);
  I['alert-octagon'] = { stroke: [octP, line(12, 7.5, 12, 12.5), dot(12, 16)], fill: [octP], cut: [line(12, 7.5, 12, 12.5)], holes: [circle(12, 16, 1.25)] };
  I['alert-circle'] = { stroke: [ring9(), line(12, 7.5, 12, 12.5), dot(12, 16)], fill: [ring9()], cut: [line(12, 7.5, 12, 12.5)], holes: [circle(12, 16, 1.25)] };
  return finalize(I, 'Communication');
}

if (typeof module !== 'undefined') module.exports = { ARROWS, COMM };
