// v0.6 batch: Travel, Nature & Sport + Interface 2. Needs squircle.js + cats.js..cats8.js.
function TRAVEL() {
  var I = {};
  var bus = box(4.5, E, 19.5, 18, 3.5), bx = crossX(bus, 10);
  I['bus'] = { stroke: [bus, line(bx[0], 10, bx[1], 10), dot(8, 14.25), dot(16, 14.25), line(7.5, 18, 7.5, F), line(16.5, 18, 16.5, F)], fill: [bus], cut: [line(bx[0] + 2, 10, bx[1] - 2, 10)], holes: [circle(8, 14.25, 1.25), circle(16, 14.25, 1.25)], add: [line(7.5, 18, 7.5, F), line(16.5, 18, 16.5, F)] };
  var wh = [circle(6.5, 15.5, 3.5), circle(17.5, 15.5, 3.5)], fr = poly([[6.5, 15.5], [10, 8.5], [15, 8.5], [17.5, 15.5]], [0, 1, 1, 0]);
  I['bike'] = { stroke: wh.concat([fr, line(10, 8.5, 12.5, 15.5), line(13.5, 5.5, 16.5, 5.5)]), fill: [], add: wh.concat([fr, line(10, 8.5, 12.5, 15.5), line(13.5, 5.5, 16.5, 5.5)]), tint: [] };
  var tr = box(5, E, 19, 17, 4), tx = crossX(tr, 10);
  I['train'] = { stroke: [tr, line(tx[0], 10, tx[1], 10), dot(8.5, 13.5), dot(15.5, 13.5), line(7.5, 17.5, 5.5, F), line(16.5, 17.5, 18.5, F)], fill: [tr], cut: [line(tx[0] + 2, 10, tx[1] - 2, 10)], holes: [circle(8.5, 13.5, 1.25), circle(15.5, 13.5, 1.25)], add: [line(7.5, 17.5, 5.5, F), line(16.5, 17.5, 18.5, F)] };
  var hull = poly([[E, 13], [F, 13], [18, 19.5], [6, 19.5]], [1, 1, 2, 2], true), cab = poly([[7, 13], [7, 7.5], [17, 7.5], [17, 13]], [0, 2, 2, 0]);
  I['ship'] = { stroke: [hull, cab, line(12, E, 12, 7.5)], fill: [hull, box(7, 7.5, 17, 13, 2)], add: [line(12, E, 12, 7.5)], halo: [line(E, 13, F, 13)] };
  var pump = box(4, E, 14, F, 2.5), disp = box(6.5, 6, 11.5, 10, 1), hose = poly([[14, 9.5], [16.5, 9.5], [19, 12], [19, 17], [16.5, 17]], [0, 1.5, 1.5, 1.5, 0]);
  I['fuel'] = { stroke: [pump, disp, hose], fill: [pump], cut: [disp], add: [hose] };
  var pet = [], pr = [];
  for (var k = 0; k < 12; k++) { var a = (-90 + k * 30) * Math.PI / 180, rad = k % 2 ? 4.1 : 7.25; pet.push([12 + rad * Math.cos(a), 10 + rad * Math.sin(a)]); pr.push(k % 2 ? 0.8 : 2.8); }
  var head = poly(pet, pr, true);
  I['flower'] = { stroke: [head, circle(12, 10, 2), line(12, 17.25, 12, F)], fill: [head], holes: [circle(12, 10, 2)], add: [line(12, 17.25, 12, F)] };
  var toes = [[5.75, 10.25], [9.5, 6.25], [14.5, 6.25], [18.25, 10.25]].map(p => circle(p[0], p[1], 1.9)), pad = box(7.5, 13, 16.5, 19.5, 4);
  I['paw'] = { stroke: toes.concat([pad]), fill: toes.concat([pad]) };
  var fth = poly([[19.5, 4.5], [19.5, 10], [13, 16.5], [7.5, 16.5], [7.5, 11], [14, 4.5]], [1, 4, 3, 1, 3, 4], true);
  I['feather'] = { stroke: [fth, line(4, 20, 15, 9)], fill: [fth], cut: [line(9, 15, 15, 9)], add: [line(4, 20, 8, 16)] };
  var wave = y => poly([[E, y], [6, y - 1.75], [9, y], [12, y - 1.75], [15, y], [18, y - 1.75], [F, y]], [0, 2, 2, 2, 2, 2, 0]);
  I['waves'] = lines([wave(7.75), wave(13), wave(18.25)]);
  I['basketball'] = { stroke: [ring9(), line(12, E, 12, F), line(E, 12, F, 12), arc(3.5, 12, 5.5, 5.5, -60, 60), arc(20.5, 12, 5.5, 5.5, 120, 240)], fill: [ring9()],
    cut: [line(12, 5, 12, 19), line(5, 12, 19, 12), arc(3.5, 12, 5.5, 5.5, -60, 60), arc(20.5, 12, 5.5, 5.5, 120, 240)] };
  return finalize(I, 'Travel, Nature & Sport');
}

function INTERFACE2() {
  var I = {};
  var front = poly([[9, 9.5], [F, 9.5], [F, 20.5], [17.5, 17.5], [9, 17.5]], [3.5, 3.5, 1, 1.5, 3.5], true), back = poly([[15, 6.5], [15, E], [E, E], [E, 15.5], [6.5, 12.5]], [0, 3.5, 3.5, 1, 0]);
  I['chat-bubbles'] = { stroke: [back, front], fill: [poly([[E, E], [15, E], [15, 12.5], [6, 12.5], [E, 15.5]], [3.5, 3.5, 1, 1, 1], true)], halo: [front], addFill: [front], tint: [front] };
  var phone = poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true), sl = line(4, 4, 20, 20);
  I['phone-off'] = { stroke: [phone, sl], fill: [phone], halo: [sl], add: [sl] };
  var cam = box(E, 6, 15.5, 18, 4), lv = poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0]);
  I['video-off'] = { stroke: [cam, lv, sl], fill: [cam, poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0], true)], halo: [sl], add: [sl] };
  I['voicemail'] = lines([circle(6.5, 12.5, 3.5), circle(17.5, 12.5, 3.5), line(6.5, 16, 17.5, 16)]);
  var bx = crossX(frame(), 8.5);
  I['browser'] = { stroke: [frame(), line(bx[0], 8.5, bx[1], 8.5), dot(6.5, 5.75), dot(9.5, 5.75)], fill: [frame()], cut: [line(bx[0] + 2, 8.5, bx[1] - 2, 8.5)], holes: [circle(6.5, 5.75, 1.1), circle(9.5, 5.75, 1.1)] };
  var px = crossX(frame(), 9);
  I['panel-top'] = { stroke: [frame(), line(px[0], 9, px[1], 9)], fill: [frame()], cut: [line(px[0] + 2, 9, px[1] - 2, 9)] };
  var r1 = box(E, 4, 8.5, 10, 1.5), r2 = box(E, 14, 8.5, 20, 1.5);
  I['layout-list'] = { stroke: [r1, r2, line(12, 7, F, 7), line(12, 17, F, 17)], fill: [r1, r2], add: [line(12, 7, F, 7), line(12, 17, F, 17)] };
  I['chevrons-up-down'] = lines([chev([[7.5, 9.5], [12, 5], [16.5, 9.5]], 2), chev([[7.5, 14.5], [12, 19], [16.5, 14.5]], 2)]);
  I['arrow-up-down'] = lines([line(12, 4, 12, 20), chev([[8, 8], [12, 4], [16, 8]]), chev([[8, 16], [12, 20], [16, 16]])]);
  var cd = circle(12, 12, 3.5);
  I['circle-dot'] = { stroke: [ring9()], fillIn: [cd], fill: [ring9()], holes: [circle(12, 12, 5.25)], addFill: [circle(12, 12, 2.5)] };
  var hx = []; for (var k = 0; k < 6; k++) { var a = (-90 + k * 60) * Math.PI / 180; hx.push([12 + 9.5 * Math.cos(a), 12 + 9.5 * Math.sin(a)]); }
  I['hexagon'] = { stroke: [poly(hx, [2, 2, 2, 2, 2, 2], true)] };
  var b1 = box(E, E, 9, 9, 2), b2 = box(15, E, F, 9, 2), b3 = box(9, 15, 15, F, 2), links = [line(9, 6, 15, 6), line(6.5, 9, 10, 15), line(17.5, 9, 14, 15)];
  I['blockchain'] = { stroke: [b1, b2, b3].concat(links), fill: [b1, b2, b3], add: links };
  return finalize(I, 'Interface 2');
}

if (typeof module !== 'undefined') module.exports = { TRAVEL, INTERFACE2 };
