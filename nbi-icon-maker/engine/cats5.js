// v0.5 batch G/H: Security & People, Places & Travel. Needs squircle.js + cats.js..cats4.js.
var rotD = (d, deg, c) => { c = c || [12, 12]; var t = deg * Math.PI / 180, nums = d.match(/-?\d*\.?\d+/g).map(Number), out = [], i = 0;
  for (var k = 0; k < nums.length; k += 2) out.push(add(c, rot(sub([nums[k], nums[k + 1]], c), t)));
  return d.replace(/-?\d*\.?\d+/g, () => { var p = out[i >> 1], v = i % 2 ? p[1] : p[0]; i++; return String(fx(v)); }); };
var scD = (d, k, c) => { c = c || [12, 12]; var i = 0; return d.replace(/-?\d*\.?\d+/g, n => String(fx(c[i++ % 2] + (+n - c[(i + 1) % 2]) * k))); };
var inShield = marks => ({ stroke: [shield()].concat(marks), fill: [shield()], cut: marks });

function SECURITY() {
  var I = {};
  var lb = box(4, 10, 20, F, 4), key = line(12, 14.5, 12, 16.5);
  I['unlock'] = { stroke: [lb, poly([[16, 10], [16, E], [8, E], [8, 6.5]], [0, 3.5, 3.5, 0]), key], fill: [lb], add: [poly([[16, 10], [16, E], [8, E], [8, 6.5]], [0, 3.5, 3.5, 0])], cut: [key] };
  I['shield-x'] = inShield([line(9.5, 9, 14.5, 14), line(14.5, 9, 9.5, 14)]);
  I['shield-alert'] = { stroke: [shield(), line(12, 7.5, 12, 11.5), dot(12, 15)], fill: [shield()], cut: [line(12, 7.5, 12, 11.5)], holes: [circle(12, 15, 1.25)] };
  I['shield-plus'] = inShield([line(12, 8.5, 12, 14.5), line(9, 11.5, 15, 11.5)]);
  I['fingerprint'] = lines([arc(12, 13, 8.5, 8.5, 200, 340), arc(12, 13.5, 5.5, 5.5, 180, 360), 'M 6.5 13.5 L 6.5 15.5', 'M 17.5 13.5 L 17.5 17',
    arc(12, 13.5, 2.5, 2.5, 180, 360), 'M 9.5 13.5 L 9.5 19', 'M 14.5 13.5 L 14.5 16.5', line(12, 13.5, 12, F)]);
  var crn = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  I['scan-face'] = lines(crn.concat([dot(9, 10), dot(15, 10), arc(12, 12.5, 3.5, 3.5, 30, 150)]));
  var fld = box(E, 7, F, 17, 4);
  I['password'] = { stroke: [fld, dot(8, 12), dot(12, 12), dot(16, 12)], fill: [fld], holes: [circle(8, 12, 1.25), circle(12, 12, 1.25), circle(16, 12, 1.25)] };
  var card = box(E, 5, F, 19, 3.5), av = circle(8.5, 11, 2.25), il = [line(13.5, 10, 17.5, 10), line(13.5, 14, 16.5, 14), line(6, 15.5, 11, 15.5)];
  I['id-card'] = { stroke: [card, av].concat(il), fill: [card], cut: [av].concat(il) };
  I['user-circle'] = { stroke: [ring9(), circle(12, 9.5, 3), arc(12, 19.5, 6, 6, 187.2, 352.8)], fill: [ring9()], holes: [circle(12, 9.5, 3)], cut: [arc(12, 19.5, 6, 6, 187.2, 352.8)] };
  var ros = [], rr = [];
  for (var k = 0; k < 16; k++) { var a = (-90 + k * 22.5) * Math.PI / 180, rad = k % 2 ? 8 : 9.5; ros.push([12 + rad * Math.cos(a), 12 + rad * Math.sin(a)]); rr.push(k % 2 ? 1.5 : 1.5); }
  var rosette = poly(ros, rr, true), tick = poly([[8.75, 12.25], [11, 14.5], [15.25, 10]], [0, 1.5, 0]);
  I['badge-check'] = { stroke: [rosette, tick], fill: [rosette], cut: [tick] };
  I['smile'] = { stroke: [ring9(), dot(9, 10), dot(15, 10), arc(12, 12.5, 4, 4, 30, 150)], fill: [ring9()], holes: [circle(9, 10, 1.25), circle(15, 10, 1.25)], cut: [arc(12, 12.5, 4, 4, 30, 150)] };
  var bm = poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true), ck = poly([[9, 9.75], [11, 11.75], [15, 7.75]], [0, 1, 0]);
  I['bookmark-check'] = { stroke: [bm, ck], fill: [bm], cut: [ck] };
  return finalize(I, 'Security');
}

function PLACES() {
  var I = {};
  var bld = box(5, E, 19, F, 3), win = [dot(9.5, 8), dot(14.5, 8), dot(9.5, 12.5), dot(14.5, 12.5)], dr = poly([[10.5, F], [10.5, 17], [13.5, 17], [13.5, F]], [0, 1.25, 1.25, 0]);
  I['building'] = { stroke: [bld, dr].concat(win), fill: [bld], holes: [circle(9.5, 8, 1.25), circle(14.5, 8, 1.25), circle(9.5, 12.5, 1.25), circle(14.5, 12.5, 1.25), poly([[10.5, F + 3], [10.5, 17], [13.5, 17], [13.5, F + 3]], [0, 1.25, 1.25, 0], true)] };
  var pinHead = poly([[8.5, 4], [15.5, 4], [14.5, 9], [17, 12.5], [7, 12.5], [9.5, 9]], [1.5, 1.5, 1, 1.5, 1.5, 1], true);
  var R45 = d => rotD(scD(d, 1.15), 45);
  I['pin'] = { stroke: [R45(pinHead), R45(line(12, 12.5, 12, 20.5))], fill: [R45(pinHead)], add: [R45(line(12, 12.5, 12, 20.5))] };
  var rt = poly([[8.75, 18], [16, 18], [16, 12], [8, 12], [8, 6], [15.25, 6]], [0, 3, 3, 3, 3, 0]);
  I['route'] = { stroke: [circle(5.75, 18, 2.5), circle(18.25, 6, 2.5), rt], fill: [circle(5.75, 18, 2.5), circle(18.25, 6, 2.5)], add: [rt] };
  var carO = poly([[5.5, 17], [E, 17], [E, 12.5], [5.5, 11], [7.5, 6], [16.5, 6], [18.5, 11], [F, 12.5], [F, 17], [18.5, 17]], [0, 1.5, 2, 1, 2, 2, 1, 2, 1.5, 0]);
  var carC = poly([[E, 17], [E, 12.5], [5.5, 11], [7.5, 6], [16.5, 6], [18.5, 11], [F, 12.5], [F, 17]], [1.5, 2, 1, 2, 2, 1, 2, 1.5], true);
  var wheels = ['M 5.5 17' + arcSeg(7.5, 17, 2, 2, 180, 0), 'M 14.5 17' + arcSeg(16.5, 17, 2, 2, 180, 0)];
  I['car'] = { stroke: [carO, line(9.5, 17, 14.5, 17), line(E, 11.5, F, 11.5)].concat(wheels), fill: [carC], add: wheels, cut: [line(5, 11.5, 19, 11.5)], tint: [carC] };
  var half = [[12, 2.75], [13.5, 4.5], [13.5, 9.5], [F, 14], [F, 16], [13.5, 14], [13.5, 18], [16, 19.5], [16, F], [12, 20]];
  var planePts = half.concat(mx(half.slice(1, -1)).reverse()), planeR = planePts.map((p, i) => i === 0 ? 2 : 1);
  I['plane'] = { stroke: [rotD(poly(planePts, planeR, true), 45)] };
  var rb = poly([[12, 2.75], [15.5, 7.5], [15.5, 15.5], [8.5, 15.5], [8.5, 7.5]], [1.5, 4, 1, 1, 4], true), fin = poly([[8.5, 11.5], [6, 14], [6, 17], [8.5, 15.5]], [0, 1, 1, 0]);
  I['rocket'] = { stroke: [rb, fin, mirD(fin), circle(12, 9.5, 1.5), line(12, 18, 12, 20.5)].map(R45), fill: [R45(rb)], add: [fin, mirD(fin), line(12, 18, 12, 20.5)].map(R45), holes: [R45(circle(12, 9.5, 1.75))] };
  var cup = poly([[4.5, 9.5], [16.5, 9.5], [16.5, 15.5], [4.5, 15.5]], [1, 1, 4.5, 4.5], true), hdl = poly([[16.5, 11], [19.5, 11], [19.5, 14.5], [16.5, 14.5]], [0, 1.5, 1.5, 0]), steam = [line(8, 4, 8, 6.5), line(12.5, 4, 12.5, 6.5)];
  I['coffee'] = { stroke: [cup, hdl, line(5, 20, 16, 20)].concat(steam), fill: [cup], add: [hdl, line(5, 20, 16, 20)].concat(steam) };
  var fork = [poly([[4.5, E], [4.5, 7.5], [9.5, 7.5], [9.5, E]], [0, 2.5, 2.5, 0]), line(7, E, 7, 7.5), line(7, 10, 7, F)];
  var blade = poly([[17, 13.5], [14.5, 13.5], [14.5, 7.5], [18.5, E], [18.5, 13.5]], [0, 1, 3, 1.5, 0]);
  I['utensils'] = lines(fork.concat([blade, line(17.5, 13.5, 17.5, F)]));
  I['bed'] = lines([line(E, 4.5, E, F), poly([[E, 9], [F, 9], [F, F]], [0, 3, 0]), line(E, 16.5, F, 16.5), line(8.5, 9, 8.5, 16.5)]);
  var lfL = poly([[12, 12.5], [6.5, 12.5], [4, 7.5], [9, 7.5]], [1, 3, 1, 3], true), lfR = poly([[12, 10], [17.5, 10], [20, 5], [15, 5]], [1, 3, 1, 3], true);
  I['sprout'] = { stroke: [lfL, lfR, line(12, 10, 12, F)], fill: [lfL, lfR], add: [line(12, 10, 12, F)] };
  I['anchor'] = lines([circle(12, 5.5, 2.25), line(12, 7.75, 12, F), line(8, 11, 16, 11), arc(12, 12.5, 8.5, 8.5, 20, 160)]);
  var can = poly([[12, E], [19, 15.5], [5, 15.5]], [2, 2.5, 2.5], true);
  I['tree'] = { stroke: [can, line(12, 15.5, 12, F)], fill: [can], add: [line(12, 15.5, 12, F)] };
  I['locate'] = lines([circle(12, 12, 6), line(12, E, 12, 6), line(12, 18, 12, F), line(E, 12, 6, 12), line(18, 12, F, 12), dot(12, 12)]);
  return finalize(I, 'Places');
}

if (typeof module !== 'undefined') module.exports = { SECURITY, PLACES };
