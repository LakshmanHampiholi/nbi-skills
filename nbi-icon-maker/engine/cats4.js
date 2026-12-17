// v0.5 batch E/F: Commerce, Time & Weather (+ places). Needs squircle.js + cats.js + cats2.js (+ cats3.js helpers).
// crescent: circle 1 minus circle 2, as one outline
function crescent(c1, r1, c2, r2) {
  var d = len(sub(c2, c1)), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
  var u = unit(sub(c2, c1)), m = add(c1, mul(u, a)), n = [-u[1], u[0]], p1 = add(m, mul(n, h)), p2 = sub(m, mul(n, h));
  var ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI, dir = Math.atan2(u[1], u[0]) * 180 / Math.PI;
  var wrap = x => ((x % 360) + 540) % 360 - 180;
  var s1 = ang(c1, p1), sw = ((ang(c1, p2) - s1) % 360 + 360) % 360, e1 = Math.abs(wrap(s1 + sw / 2 - dir)) < 90 ? s1 - (360 - sw) : s1 + sw;
  var s2 = ang(c2, p2), sw2 = ((ang(c2, p1) - s2) % 360 + 360) % 360, e2 = Math.abs(wrap(s2 + sw2 / 2 - dir - 180)) < 90 ? s2 + sw2 : s2 - (360 - sw2);
  return 'M ' + P(p1) + arcSeg(c1[0], c1[1], r1, r1, s1, e1) + arcSeg(c2[0], c2[1], r2, r2, s2, e2) + ' Z';
}
var cloudR = [3.5, 3.5, 1.5, 4.5, 4.5, 1.5, 3.5, 3.5];
var cloudAt = (dx, dy, s) => poly(cloudPts.map(p => [p[0] * s + dx, p[1] * s + dy]), cloudR.map(r => r * s), true);
var polar = (c, r, deg) => [c[0] + r * Math.cos(deg * Math.PI / 180), c[1] + r * Math.sin(deg * Math.PI / 180)];
var ray = (c, r0, r1, deg) => line(...polar(c, r0, deg), ...polar(c, r1, deg));

// End on the straight basket rail, before its lower rounded corner. Shared by all carts.
var cartHandle = basket => poly([[E, 4], [5.5, 4], [crossX(basket, 9)[0], 9]], [0, 1, 0]);

function COMMERCE() {
  var I = {};
  var basket = c => poly([[6.25, 7.5], [20.5, 7.5], [18, 15], [7.75, 15]], [1, 1.5, 1.5, 1], c);
  var cartH = cartHandle(basket(true)), wheels = [circle(8.5, 19, 1.5), circle(17, 19, 1.5)];
  I['shopping-cart'] = { stroke: [cartH, basket(true)].concat(wheels), fill: [basket(true)], add: [cartH], addFill: wheels, tint: [basket(true)] };
  var awn = poly([[E, 10], [5.5, 4], [18.5, 4], [F, 10]], [2, 1.5, 1.5, 2], true), sbody = poly([[5, 10], [5, F], [19, F], [19, 10]], [0, 3, 3, 0]), door = poly([[10, F], [10, 16], [14, 16], [14, F]], [0, 1.5, 1.5, 0]);
  I['store'] = { stroke: [awn, sbody, door], fill: [awn, poly([[5, 10], [5, F], [19, F], [19, 10]], [0, 3, 3, 0], true)], holes: [poly([[10, F + 3], [10, 16], [14, 16], [14, F + 3]], [0, 1.5, 1.5, 0], true)], halo: [line(E, 10, F, 10)] };
  var S_ = poly([[14.5, 8.5], [9.5, 8.5], [9.5, 12], [14.5, 12], [14.5, 15.5], [9.5, 15.5]], [0, 2, 2, 2, 2, 0]);
  I['dollar-circle'] = inRing([S_, line(12, 6.5, 12, 8.5), line(12, 15.5, 12, 17.5)]);
  var cf = circle(9, 15, 6), cb = arc(15, 9, 6, 6, 192, 438);
  I['coins'] = { stroke: [cf, cb, line(9, 12.5, 9, 17.5)], fill: [cf], add: [cb], cut: [line(9, 12.5, 9, 17.5)] };
  var roof = poly([[E, 9], [12, 3.5], [F, 9]], [1.5, 2, 1.5], true), cols = [line(6.5, 12, 6.5, 17), line(12, 12, 12, 17), line(17.5, 12, 17.5, 17)];
  I['bank'] = { stroke: [roof, line(E, 20.5, F, 20.5)].concat(cols), fill: [roof], add: [line(E, 20.5, F, 20.5)].concat(cols) };
  I['percent'] = { stroke: [circle(7, 7, 2.5), circle(17, 17, 2.5), line(18.5, 5.5, 5.5, 18.5)], fill: [circle(7, 7, 2.5), circle(17, 17, 2.5)], add: [line(18.5, 5.5, 5.5, 18.5)] };
  var glid = box(E, 8, F, 12.5, 2), gbody = c => poly([[5, 12.5], [5, F], [19, F], [19, 12.5]], [0, 3, 3, 0], c);
  var bowL = poly([[12, 8], [7, 8], [7, 3.5], [10, 3.5]], [0, 2, 2, 1], true), bowR = mirD(bowL);
  I['gift'] = { stroke: [glid, gbody(false), line(12, 8, 12, F), bowL, bowR], fill: [glid, gbody(true)], cut: [line(12, 10, 12, 19)], add: [bowL, bowR] };
  var note = box(E, 6, F, 18, 3);
  I['banknote'] = { stroke: [note, circle(12, 12, 2.5), dot(6.5, 12), dot(17.5, 12)], fill: [note], cut: [circle(12, 12, 2.5)], holes: [circle(6.5, 12, 1.25), circle(17.5, 12, 1.25)] };
  var tbody = box(E, 5.5, 14, 15, 2.5), cab = poly([[14, 8.5], [17.5, 8.5], [F, 12], [F, 15], [14, 15]], [0, 1.5, 1.5, 1.5, 0]), tw = [circle(7, 18.75, 1.75), circle(17, 18.75, 1.75)];
  I['truck'] = { stroke: [tbody, cab].concat(tw), fill: [tbody, poly([[14, 8.5], [17.5, 8.5], [F, 12], [F, 15], [14, 15]], [0, 1.5, 1.5, 1.5, 0], true)], halo: tw, addFill: tw, tint: [tbody] };
  var crn = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  I['scan-barcode'] = lines(crn.concat([line(8, 8.5, 8, 15.5), line(11, 8.5, 11, 15.5), line(13.5, 8.5, 13.5, 15.5), line(16, 8.5, 16, 15.5)]));
  var q = [box(E, E, 10, 10, 2), box(14, E, F, 10, 2), box(E, 14, 10, F, 2)];
  I['qr-code'] = { stroke: q.concat([dot(15, 15), dot(20, 15), dot(15, 20), dot(20, 20)]), fill: q, addFill: [circle(15, 15, 1), circle(20, 15, 1), circle(15, 20, 1), circle(20, 20, 1)] };
  var tk = poly([[E, 6], [F, 6], [F, 10], [18.5, 12], [F, 14], [F, 18], [E, 18], [E, 14], [5.5, 12], [E, 10]], [3, 3, 1, 2, 1, 3, 3, 1, 2, 1], true);
  I['ticket'] = { stroke: [tk, line(14.5, 9, 14.5, 15)], fill: [tk], cut: [line(14.5, 9, 14.5, 15)] };
  var calc = box(4.5, E, 19.5, F, 3.5), keys = [dot(9, 12.5), dot(15, 12.5), dot(9, 17), dot(15, 17)];
  I['calculator'] = { stroke: [calc, line(8.5, 7.5, 15.5, 7.5)].concat(keys), fill: [calc], cut: [line(8.5, 7.5, 15.5, 7.5)], holes: [circle(9, 12.5, 1.25), circle(15, 12.5, 1.25), circle(9, 17, 1.25), circle(15, 17, 1.25)] };
  var gem = poly([[7, 4.5], [17, 4.5], [F, 9.5], [12, 20], [E, 9.5]], [1.5, 1.5, 1.5, 1.5, 1.5], true);
  I['gem'] = { stroke: [gem, line(3.75, 9.5, 20.25, 9.5)], fill: [gem], cut: [line(5.5, 9.5, 18.5, 9.5)] };
  I['crown'] = { stroke: [poly([[4.5, 18], [3.5, 7.5], [8.5, 11.5], [12, 5], [15.5, 11.5], [20.5, 7.5], [19.5, 18]], [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5], true)] };
  var medal = circle(12, 9, 6), rib = poly([[8.5, 13.75], [7.5, F], [12, 18.75], [16.5, F], [15.5, 13.75]], [0, 1, 1, 1, 0]);
  I['award'] = { stroke: [medal, rib], fill: [medal], add: [rib], cut: [circle(12, 9, 2.5)] };
  var cup = poly([[6.5, 4], [17.5, 4], [17.5, 10], [6.5, 10]], [1, 1, 5.5, 5.5], true), hL = poly([[6.5, 5.5], [3.5, 5.5], [3.5, 8], [6.75, 10.5]], [0, 1.5, 2, 0]);
  I['trophy'] = { stroke: [cup, hL, mirD(hL), line(12, 14.5, 12, 18), line(8, 20.5, 16, 20.5)], fill: [cup], add: [hL, mirD(hL), line(12, 14.5, 12, 18), line(8, 20.5, 16, 20.5)] };
  var cO = poly([[F, 12], [F, 5], [E, 5], [E, 19], [12.5, 19]], [0, 4, 4, 4, 0]), cC = box(E, 5, F, 19, 4), cy = crossX(cC, 9.5);
  I['credit-card-plus'] = mod([cO, line(cy[0], 9.5, cy[1], 9.5)], [cC], MK.plus(18, 18), circle(18, 18, 5), { cut: [line(cy[0] + 2, 9.5, cy[1] - 2, 9.5)] });
  var b1 = box(5.5, 7, 10.5, 15, 1.5), b2 = box(13.5, 9, 18.5, 17, 1.5), wk = [line(8, 4, 8, 7), line(8, 15, 8, 20), line(16, 5.5, 16, 9), line(16, 17, 16, 19.5)];
  I['chart-candlestick'] = { stroke: [b1, b2].concat(wk), fill: [b1, b2], add: wk };
  I['safe'] = { stroke: [frame(), circle(12, 12, 4), line(12, 12, 14.5, 9.5)], fill: [frame()], cut: [circle(12, 12, 4), line(12, 12, 14.5, 9.5)] };
  return finalize(I, 'Commerce');
}

function WEATHER() {
  var I = {};
  var face = circle(12, 13, 7.5), hands = poly([[12, 9.5], [12, 13], [14.5, 14.5]], [0, 1.25, 0]), bells = [line(3.5, 6, 6, 3.5), line(18, 3.5, 20.5, 6)];
  I['alarm'] = { stroke: [face, hands].concat(bells), fill: [face], cut: [hands], add: bells };
  var gl = poly([[7.5, E], [7.5, 7], [12, 12], [7.5, 17], [7.5, F]], [0, 3, 1.5, 3, 0]);
  var glass = poly([[7.5, E], [7.5, 7], [12, 12], [7.5, 17], [7.5, F], [16.5, F], [16.5, 17], [12, 12], [16.5, 7], [16.5, E]], [0, 3, 1.5, 3, 0, 0, 3, 1.5, 3, 0], true);
  I['hourglass'] = { stroke: [gl, mirD(gl), line(6, E, 18, E), line(6, F, 18, F)], fill: [glass], add: [line(6, E, 18, E), line(6, F, 18, F)] };
  var tf = circle(12, 13.5, 7.5);
  I['timer'] = { stroke: [tf, line(10, E, 14, E), line(12, E, 12, 6), line(12, 13.5, 12, 9.5)], fill: [tf], cut: [line(12, 13.5, 12, 9.5)], add: [line(10, E, 14, E), line(12, E, 12, 6)] };
  var ra = 330 * Math.PI / 180, rEnd = [12 + 8.5 * Math.cos(ra), 12 + 8.5 * Math.sin(ra)], rt = [-Math.sin(ra), Math.cos(ra)];
  var hh = poly([[12, 8], [12, 12], [14.5, 13.5]], [0, 1.25, 0]);
  I['history'] = lines([arc(12, 12, 8.5, 8.5, 25, 330), head(add(rEnd, mul(rt, 0.75)), rt, 3.75)].map(mirD).concat([hh]));
  var sc = [12, 12], rays = [0, 45, 90, 135, 180, 225, 270, 315].map(a => ray(sc, 6.75, 8.75, a));
  I['sun'] = { stroke: [circle(12, 12, 3.75)].concat(rays), fill: [circle(12, 12, 3.75)], add: rays };
  var moon = crescent([12, 12], 8.5, [17, 7], 6.5);
  I['moon'] = { stroke: [moon] };
  var cu = cloudAt(0, -3, 1);
  var rain = [line(8, 18.5, 7, 21), line(12, 18.5, 11, 21), line(16, 18.5, 15, 21)];
  I['cloud-rain'] = { stroke: [cu].concat(rain), fill: [cu], add: rain };
  var snow = [dot(8, 19.5), dot(12, 20.5), dot(16, 19.5)];
  I['cloud-snow'] = { stroke: [cu].concat(snow), fill: [cu], addFill: [circle(8, 19.5, 1), circle(12, 20.5, 1), circle(16, 19.5, 1)] };
  var bolt = poly([[13, 15], [10.5, 18.5], [13.5, 18.5], [11, 21.5]], [0, 1, 1, 0]);
  I['cloud-lightning'] = { stroke: [cu, bolt], fill: [cu], add: [bolt], halo: [bolt] };
  I['zap'] = { stroke: [poly([[13.5, E], [5, 13.5], [11.5, 13.5], [10.5, F], [19, 10.5], [12.5, 10.5]], [1, 1, 1, 1, 1, 1], true)] };
  I['wind'] = lines(['M 3.5 9 L 15.5 9' + arcSeg(15.5, 6.25, 2.75, 2.75, 90, -180), 'M 3.5 15 L 18 15' + arcSeg(18, 17.75, 2.75, 2.75, -90, 180), line(3.5, 12, 11, 12)]);
  var bulb = circle(12, 17.25, 3.75), stem = poly([[10, 14.25], [10, E], [14, E], [14, 14.25]], [0, 2, 2, 0]);
  I['thermometer'] = { stroke: [bulb, stem, line(12, 13.5, 12, 9)], fill: [bulb, poly([[10, 15], [10, E], [14, E], [14, 15]], [0, 2, 2, 0], true)], cut: [line(12, 13.5, 12, 9)] };
  var canopy = 'M 3 12' + arcSeg(12, 12, 9, 9, 180, 360) + ' Z';
  I['umbrella'] = { stroke: [canopy, 'M 12 12 L 12 18.5' + arcSeg(10, 18.5, 2, 2, 0, 180)], fill: [canopy], add: ['M 12 12 L 12 18.5' + arcSeg(10, 18.5, 2, 2, 0, 180)], halo: [line(12, 13, 12, 18)] };
  I['droplet'] = { stroke: [poly([[12, 2.75], [18.5, 11], [18.5, 14.5], [12, 21], [5.5, 14.5], [5.5, 11]], [1.5, 5, 6, 6, 6, 5], true)] };
  var arms = [0, 60, 120].map(a => line(...polar(sc, 9, a), ...polar(sc, 9, a + 180)));
  var tips = [0, 60, 120, 180, 240, 300].map(a => { var t = polar(sc, 6.5, a), dir = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
    return chev([add(t, mul(rot(dir, Math.PI * 0.75), -2.25)), t, add(t, mul(rot(dir, -Math.PI * 0.75), -2.25))], 0.75); });
  I['snowflake'] = lines(arms.concat(tips));
  var sunC = [9.5, 9.5], cs_ = cloudAt(5.88, 6.82, 0.72), sunL = [arc(9.5, 9.5, 3.25, 3.25, 110, 360)].concat([135, 180, 225, 270, 315].map(a => ray(sunC, 5, 6.5, a)));
  I['cloud-sun'] = { stroke: sunL.concat([cs_]), fill: [cs_], add: sunL };
  var moon2 = crescent([11, 13], 8, [16, 8], 6);
  I['moon-star'] = { stroke: [moon2], fillIn: [sp(18.5, 5, 3)], addFillIn: [sp(18.5, 5, 3)], fill: [moon2] };
  I['rainbow'] = lines([arc(12, 18, 9, 9, 180, 360), arc(12, 18, 5.75, 5.75, 180, 360), arc(12, 18, 2.5, 2.5, 180, 360)]);
  var leaf = poly([[5, 19], [5, 10], [11, 4], [20, 4], [20, 12], [13, 19]], [0, 5, 4, 1.5, 4, 5], true);
  I['leaf'] = { stroke: [leaf, line(4, 20, 13.5, 10.5)], fill: [leaf], cut: [line(6.5, 17.5, 13.5, 10.5)], add: [line(4, 20, 6, 18)] };
  I['mountain'] = { stroke: [poly([[E, 19], [9, 7.5], [13, 14.5], [15.5, 11], [F, 19]], [1, 2, 1.5, 2, 1], true)] };
  I['flame'] = { stroke: [poly([[12.5, 2.75], [18.5, 10.5], [18.5, 15], [12, F], [5.5, 15], [5.5, 12], [8.5, 8.5], [9.5, 11]], [1, 6, 5, 6, 5, 3, 1, 1], true)] };
  var needle = poly([[15.5, 8.5], [13.5, 13.5], [8.5, 15.5], [10.5, 10.5]], [1, 1, 1, 1], true);
  I['compass'] = { stroke: [ring9(), needle], fill: [ring9()], holes: [needle] };
  var map = poly([[E, 6], [9, 3.5], [15, 6], [F, 3.5], [F, 18], [15, 20.5], [9, 18], [E, 20.5]], [1.5, 1, 1, 1.5, 1.5, 1, 1, 1.5], true);
  I['map'] = { stroke: [map, line(9, 3.5, 9, 18), line(15, 6, 15, 20.5)], fill: [map], cut: [line(9, 5.5, 9, 16.5), line(15, 7.5, 15, 18.5)] };
  return finalize(I, 'Time & Weather');
}

if (typeof module !== 'undefined') module.exports = { COMMERCE, WEATHER };
