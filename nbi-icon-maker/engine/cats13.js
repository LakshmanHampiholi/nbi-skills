// v0.9 batch: extends Communication, Devices & Media, Commerce, Security + quote redraw. Needs squircle.js + cats.js..cats12.js.
function COMM2() {
  var I = {};
  var bellC = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), clap = line(10, 20.5, 14, 20.5);
  var bellO = poly([[12.5, 3.5], [6, 3.5], [6, 15], [4, 17.5], [20, 17.5], [18, 15], [18, 11]], [0, 6, 2.5, 1.25, 1.25, 2.5, 0]);
  I['bell-minus'] = mod([bellO, clap], [bellC], MK.minus(18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(MK.minus(18, 5.5)) });
  var mailO = poly([[F, 12], [F, 5], [E, 5], [E, 19], [12.5, 19]], [0, R5, R5, R5, 0]), mailC = box(E, 5, F, 19, R5), flap = poly([[7, 9.5], [12, 13], [17, 9.5]], [0, 2.5, 0]);
  I['mail-minus'] = mod([mailO, flap], [mailC], MK.minus(18, 18), circle(18, 18, 5), { cut: [flap] });
  var bubO = poly([[11.5, 4], [E, 4], [E, 20.5], [9.5, 17], [F, 17], [F, 12]], [0, R5, 1, 2, R5, 0]), bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  I['message-x'] = mod([bubO], [bub], MK.x(18, 6), circle(18, 6, 5));
  I['message-minus'] = mod([bubO], [bub], MK.minus(18, 6), circle(18, 6, 5));
  var calO = poly([[F, 13], [F, 5], [E, 5], [E, F], [13, F]], [0, R5, R5, R5, 0]), calC = box(E, 5, F, F, R5), c10 = crossX(calC, 10);
  var rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10), dcut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  I['calendar-x'] = mod([calO, div].concat(rings), [calC], MK.x(18, 18), circle(18, 18, 5), { cut: [dcut], add: rings.concat(MK.x(18, 18)), halo: rings });
  I['calendar-minus'] = mod([calO, div].concat(rings), [calC], MK.minus(18, 18), circle(18, 18, 5), { cut: [dcut], add: rings.concat(MK.minus(18, 18)), halo: rings });
  var ph = scD(poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true), 0.78, [4, 20.5]);
  var inA = [line(14.5, 9.5, 20, 4), chev([[14.5, 5], [14.5, 9.5], [19, 9.5]], 1)], outA = [line(14.5, 9.5, 20, 4), chev([[15.5, 4], [20, 4], [20, 8.5]], 1)];
  I['phone-incoming'] = { stroke: [ph].concat(inA), fill: [ph], add: inA };
  I['phone-outgoing'] = { stroke: [ph].concat(outA), fill: [ph], add: outA };
  return finalize(I, 'Communication');
}

function DEVICES2() {
  var I = {};
  var rb = box(E, 12.5, F, F, 3.5), ant = line(16.5, 12.5, 16.5, 5.5);
  I['router'] = { stroke: [rb, ant, dot(7.5, 16.75), dot(11, 16.75)], fill: [rb], add: [ant], holes: [circle(7.5, 16.75, 1.25), circle(11, 16.75, 1.25)] };
  var head = poly([[8.5, 9], [8.5, E], [15.5, E], [15.5, 9]], [0, 1.5, 1.5, 0]), ub = box(6, 9, 18, 17.5, 3), cab = line(12, 17.5, 12, F);
  I['usb'] = { stroke: [head, ub, cab], fill: [ub, box(8.5, E, 15.5, 9.5, 1.5)], add: [cab] };
  var scrO = poly([[E, 8.5], [E, 4], [F, 4], [F, 20], [14, 20]], [0, 3.5, 3.5, 3.5, 0]), waves = [arc(3.5, 20.5, 4, 4, -90, 0), arc(3.5, 20.5, 8, 8, -90, 0)];
  I['cast'] = { stroke: [scrO].concat(waves), fill: [], add: [scrO].concat(waves), tint: [box(E, 4, F, 20, 3.5)] };
  var scr = poly([[7, 17], [E, 17], [E, 4], [F, 4], [F, 17], [17, 17]], [0, 3, 3, 3, 3, 0]), tri = poly([[12, 13.5], [17, 20.5], [7, 20.5]], [1, 1.5, 1.5], true);
  I['airplay'] = { stroke: [scr, tri], fill: [box(E, 4, F, 17, 3)], halo: [tri], addFill: [tri], tint: [box(E, 4, F, 17, 3)] };
  var lens = circle(12, 10, 7);
  I['webcam'] = { stroke: [lens, circle(12, 10, 2.5), line(12, 17, 12, F), line(7.5, F, 16.5, F)], fill: [lens], holes: [circle(12, 10, 2.5)], add: [line(12, 17, 12, F), line(7.5, F, 16.5, F)] };
  var rad = box(E, 8.5, F, F, 3.5), hdl = line(7, 8.5, 16, 3.5);
  I['radio'] = { stroke: [rad, hdl, circle(15.5, 14.75, 2.5), line(6.5, 14.75, 9.5, 14.75)], fill: [rad], add: [hdl], holes: [circle(15.5, 14.75, 2.5)], cut: [line(6.5, 14.75, 9.5, 14.75)] };
  var sim = poly([[5.5, E], [14, E], [18.5, 7.5], [18.5, F], [5.5, F]], [3, 1.5, 1.5, 3, 3], true), chip = box(9, 11, 15, 17, 1.5);
  I['sim-card'] = { stroke: [sim, chip], fill: [sim], cut: [chip] };
  var bat = box(E, 7, 18.5, 17, 3.5), nub = line(F, 10.5, F, 13.5);
  I['battery-low'] = { stroke: [bat, nub, line(7, 10.5, 7, 13.5)], fill: [bat], add: [nub], cut: [line(7, 10.5, 7, 13.5)] };
  var inner = box(6.25, 10.25, 15.25, 13.75, 1);
  I['battery-full'] = { stroke: [bat, nub], fillIn: [inner], fill: [bat], add: [nub], cut: [inner] };
  return finalize(I, 'Devices & Media');
}

function COMMERCE2() {
  var I = {};
  var basket = c => poly([[6.25, 7.5], [20.5, 7.5], [18, 15], [7.75, 15]], [1, 1.5, 1.5, 1], c);
  var cartH = cartHandle(basket(true)), wheels = [circle(8.5, 19, 1.5), circle(17, 19, 1.5)];
  var cart = marks => ({ stroke: [cartH, basket(true)].concat(wheels, marks), fill: [basket(true)], add: [cartH], addFill: wheels, cut: marks, tint: [basket(true)] });
  I['cart-plus'] = cart([line(13.5, 9.25, 13.5, 13.25), line(11.5, 11.25, 15.5, 11.25)]);
  I['cart-check'] = cart([poly([[11.25, 11.25], [12.75, 12.75], [15.75, 9.75]], [0, 0.75, 0])]);
  var bk = poly([[E, 10], [F, 10], [18.5, F], [5.5, F]], [1.5, 1.5, 2.5, 2.5], true), hd = [line(8, 10, 10.5, 4), line(16, 10, 13.5, 4)], sl = [line(9.5, 13.5, 9.5, 17), line(14.5, 13.5, 14.5, 17)];
  I['basket'] = { stroke: [bk].concat(hd, sl), fill: [bk], add: hd, cut: sl };
  var ros = [], rr = [];
  for (var k = 0; k < 16; k++) { var a = (-90 + k * 22.5) * Math.PI / 180, rad = k % 2 ? 8 : 9.5; ros.push([12 + rad * Math.cos(a), 12 + rad * Math.sin(a)]); rr.push(1.5); }
  var rosP = poly(ros, rr, true);
  I['badge-percent'] = { stroke: [rosP, line(9.5, 14.5, 14.5, 9.5), dot(9.5, 9.5), dot(14.5, 14.5)], fill: [rosP], cut: [line(9.5, 14.5, 14.5, 9.5)], holes: [circle(9.5, 9.5, 1.25), circle(14.5, 14.5, 1.25)] };
  return finalize(I, 'Commerce');
}

function SEC2() {
  var I = {};
  var sl = line(4, 4, 20, 20);
  I['shield-off'] = { stroke: [shield(), sl], fill: [shield()], halo: [sl], add: [sl] };
  var cam = rotD(box(4.5, 5, 17.5, 11, 2.5), 20, [11, 8]), arm = poly([[E, 18], [8, 18], [9.25, 13.25]], [0, 1, 0]);
  I['cctv'] = { stroke: [cam, line(E, 15, E, F), arm], fill: [cam], add: [line(E, 15, E, F), arm] };
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [11.5, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  var lb = box(14.5, 16, F, F, 1.5), shk = poly([[15.75, 16], [15.75, 13.75], [19.75, 13.75], [19.75, 16]], [0, 1.75, 1.75, 0]);
  I['user-lock'] = mod([uh, uO], [uh, uC], [lb, shk], box(12.5, 11, 23, 23, 3), { add: [shk], addFill: [lb] });
  return finalize(I, 'Security');
}

function REDRAWS2() {
  var I = {};
  var mark = dx => [box(4.5 + dx, 11.5, 10.5 + dx, 17.5, 2.25), poly([[4.5 + dx, 14], [4.5 + dx, 10], [8.5 + dx, 6]], [0, 3.5, 0])];
  I['quote'] = { stroke: mark(0).concat(mark(9)), fill: [mark(0)[0], mark(9)[0]], add: [mark(0)[1], mark(9)[1]] };
  var out = finalize(I, 'redraw'); out.forEach(ic => ic.cat = 'UI & Text'); return out;
}

if (typeof module !== 'undefined') module.exports = { COMM2, DEVICES2, COMMERCE2, SEC2, REDRAWS2 };
