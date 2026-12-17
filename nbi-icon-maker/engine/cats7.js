// v0.6 batch: Charts & Data, Social, Food. Needs squircle.js + cats.js..cats6.js.
var axes = () => chev([[E, E], [E, F], [F, F]], 4);
var face = (mouth) => ({ stroke: [ring9(), dot(9, 10), dot(15, 10), mouth], fill: [ring9()], holes: [circle(9, 10, 1.25), circle(15, 10, 1.25)], cut: [mouth] });

function CHARTS() {
  var I = {};
  var area = poly([[4, 19.5], [4, 13.5], [9, 8.5], [13, 12], [20, 5.5], [20, 19.5]], [1.5, 1.5, 1.5, 1.5, 1.5, 1.5], true);
  I['chart-area'] = { stroke: [area] };
  var pts = [[8.5, 15], [11.5, 9], [15, 12.5], [18, 6.5]].map(p => circle(p[0], p[1], 1.6));
  I['chart-scatter'] = { stroke: [axes()], fillIn: pts, addFillIn: pts, fill: [], add: [axes()], tint: [] };
  var c = [12, 12], seps = [ray(c, 4.5, 9, -90), ray(c, 4.5, 9, 30)];
  I['chart-donut'] = { stroke: [ring9(), circle(12, 12, 4.5)].concat(seps), fill: [ring9()], holes: [circle(12, 12, 4.5)], cut: seps, tint: [ring9()] };
  I['chart-bar-horizontal'] = { stroke: [box(4, 4, 14, 8, 1.5), box(4, 10, 20, 14, 1.5), box(4, 16, 11, 20, 1.5)] };
  I['chart-column-increasing'] = lines([axes(), line(8.5, 16.5, 8.5, 13.5), line(13, 16.5, 13, 10.5), line(17.5, 16.5, 17.5, 7)]);
  I['chart-spline'] = lines([axes(), poly([[7, 16], [10, 8.5], [14, 15], [19, 7]], [0, 3, 3, 0])]);
  var gl = [line(12, 12, 18.5, 5.5), chev([[16, 5.5], [18.5, 5.5], [18.5, 8]], 0.75)];
  I['goal'] = { stroke: [arc(12, 12, 9, 9, -30, 290), circle(12, 12, 4.5)].concat(gl), fill: [ring9()], cut: [circle(12, 12, 4.5)], halo: gl, add: gl };
  I['chart-gantt'] = lines([line(4, 6, 13, 6), line(8, 12, 17, 12), line(12, 18, 20, 18)]);
  return finalize(I, 'Charts');
}

function SOCIAL() {
  var I = {};
  var hand = poly([[9, F], [9, 10.5], [12.5, 3.5], [15, 4.5], [14.25, 9], [19, 9], [F, 11.5], [19.5, F]], [1.5, 1.5, 1, 1.5, 1, 2, 1.5, 2], true), cuff = box(E, 10.5, 6, F, 1.25);
  I['thumbs-up'] = { stroke: [hand, cuff] };
  I['thumbs-down'] = { stroke: [flipD(hand), flipD(cuff)] };
  var tray = poly([[8, 10], [5, 10], [5, F], [19, F], [19, 10], [16, 10]], [0, 3, 3, 3, 3, 0]), up = [line(12, 14, 12, E), chev([[8.5, 6.5], [12, E], [15.5, 6.5]])];
  I['share-2'] = { stroke: [tray].concat(up), fill: [poly([[5, 10], [5, F], [19, F], [19, 10]], [3, 3, 3, 3], true)], halo: up, add: up };
  var cone = poly([[4, 20], [9.5, 8], [16, 14.5]], [1.5, 1.5, 1.5], true), conf = [circle(16.5, 4.5, 1.5), circle(20, 8.5, 1.5)];
  I['party-popper'] = { stroke: [cone, line(13, 4, 13.75, 6.5), line(17.75, 11, 20.25, 11.75)], fillIn: conf, addFillIn: conf, fill: [cone], add: [line(13, 4, 13.75, 6.5), line(17.75, 11, 20.25, 11.75)] };
  var rssDot = circle(5.25, 18.75, 1.75);
  I['rss'] = { stroke: [arc(5, 19, 7, 7, -90, 0), arc(5, 19, 13.5, 13.5, -90, 0)], fillIn: [rssDot], addFillIn: [rssDot], fill: [], add: [arc(5, 19, 7, 7, -90, 0), arc(5, 19, 13.5, 13.5, -90, 0)], tint: [] };
  I['frown'] = face(arc(12, 18, 4, 4, 210, 330));
  I['meh'] = face(line(8.5, 15.5, 15.5, 15.5));
  return finalize(I, 'Social');
}

function FOOD() {
  var I = {};
  var slice = poly([[3.5, 5], [20.5, 5], [12, F]], [2, 2, 1.5], true);
  I['pizza'] = { stroke: [slice, line(5, 9, 19, 9), dot(10.5, 13), dot(13.5, 16)], fill: [slice], cut: [line(6.5, 9, 17.5, 9)], holes: [circle(10.5, 13, 1.25), circle(13.5, 16, 1.25)] };
  var apple = poly([[12, 7.5], [16.5, 6], [20, 9.5], [19, 16.5], [15.5, F], [12, 19.5], [8.5, F], [5, 16.5], [4, 9.5], [7.5, 6]], [1, 3, 3, 3, 2, 1.5, 2, 3, 3, 3], true);
  I['apple'] = { stroke: [apple, line(12, 7.5, 13, 3.5)], fill: [apple], add: [line(12, 7.5, 13, 3.5)] };
  var cake = box(4, 11, 20, F, 2.5), frost = poly([[4, 15], [8, 15], [10, 13], [12, 15], [14, 13], [16, 15], [20, 15]], [0, 1, 1, 1, 1, 1, 0]);
  I['cake'] = { stroke: [cake, frost, line(12, 6.5, 12, 11)], fillIn: [circle(12, 4, 1.5)], addFillIn: [circle(12, 4, 1.5)], fill: [cake], cut: [frost], add: [line(12, 6.5, 12, 11)] };
  var bowl = poly([[6.5, E], [17.5, E], [17.5, 9.5], [6.5, 9.5]], [0.5, 0.5, 5.5, 5.5], true);
  I['wine'] = { stroke: [bowl, line(12, 14.5, 12, F), line(8.5, F, 15.5, F)], fill: [bowl], add: [line(12, 14.5, 12, F), line(8.5, F, 15.5, F)] };
  var bun = poly([[4, 10.5], [4, 4], [20, 4], [20, 10.5]], [1, 6, 6, 1], true), base = box(4, 17, 20, F, 2);
  I['burger'] = { stroke: [bun, line(E, 13.75, F, 13.75), base], fill: [bun, base], add: [line(E, 13.75, F, 13.75)] };
  var scoop = 'M 6 10.5' + arcSeg(12, 10.5, 6, 6, 180, 360) + ' Z', ic = poly([[6, 10.5], [18, 10.5], [12, F]], [1, 1, 1.5], true);
  I['ice-cream'] = { stroke: [scoop, ic], fill: [scoop, ic], cut: [line(6.5, 10.5, 17.5, 10.5)] };
  var bitten = crescent([12, 12], 9, [19.5, 4.5], 4.5), chips = [[8.5, 10], [13, 14.5], [8.5, 16]];
  I['cookie'] = { stroke: [bitten].concat(chips.map(p => dot(p[0], p[1]))), fill: [bitten], holes: chips.map(p => circle(p[0], p[1], 1.25)) };
  return finalize(I, 'Food');
}

if (typeof module !== 'undefined') module.exports = { CHARTS, SOCIAL, FOOD };
