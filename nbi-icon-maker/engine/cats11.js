// v0.7 batch: Web3 & AR, Mobility & Buildings, People & Sky, Sport + redraws. Needs squircle.js + cats.js..cats10.js.
var hexP = r => { var h = []; for (var k = 0; k < 6; k++) { var a = (-90 + k * 60) * Math.PI / 180; h.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]); } return poly(h, [2, 2, 2, 2, 2, 2], true); };

function WEB3() {
  var I = {};
  var bb = [line(7.5, 5, 7.5, 19), poly([[5.5, 5], [15, 5], [15, 12], [7.5, 12]], [0, 3.5, 3.5, 0]), poly([[7.5, 12], [16.5, 12], [16.5, 19], [5.5, 19]], [0, 3.5, 3.5, 0]),
    line(10, E, 10, 5), line(13, E, 13, 5), line(10, 19, 10, F), line(13, 19, 13, F)];
  I['bitcoin'] = lines(bb);
  var top = poly([[12, E], [18, 12], [12, 15.5], [6, 12]], [1.5, 1.5, 1.5, 1.5], true), low = poly([[6, 14.25], [12, F], [18, 14.25]], [0, 1.5, 0]);
  I['ethereum'] = { stroke: [top, low], fill: [top], add: [low] };
  I['token'] = { stroke: [hexP(9.5), circle(12, 12, 3.5)], fill: [hexP(9.5)], cut: [circle(12, 12, 3.5)] };
  var mnt = poly([[7, 15], [10, 11.5], [12.5, 14], [14.5, 12], [17, 15]], [0, 1.5, 1.25, 1.5, 0]);
  I['nft'] = { stroke: [hexP(9.5), mnt], fill: [hexP(9.5)], cut: [mnt] };
  var vr = poly([[E, 7], [F, 7], [F, 17], [15, 17], [13.5, 14.5], [10.5, 14.5], [9, 17], [E, 17]], [3, 3, 3, 1.5, 1.5, 1.5, 1.5, 3], true);
  I['vr-headset'] = { stroke: [vr, line(8, 4.5, 16, 4.5)], fill: [vr], add: [line(8, 4.5, 16, 4.5)] };
  var crn = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  var cube = (() => { var h = []; for (var k = 0; k < 6; k++) { var a = (-90 + k * 60) * Math.PI / 180; h.push([12 + 5 * Math.cos(a), 12 + 5 * Math.sin(a)]); } return poly(h, [1, 1, 1, 1, 1, 1], true); })();
  var yl = poly([[7.9, 9.6], [12, 12], [16.1, 9.6]], [0, 1, 0]);
  I['scan-3d'] = { stroke: crn.concat([cube, yl, line(12, 12, 12, 16.5)]), fill: [cube], add: crn, cut: [yl, line(12, 12, 12, 15)] };
  var ringR = rotD(arc(12, 12, 9.5, 3.5, -46, 46), -25), ringL = rotD(arc(12, 12, 9.5, 3.5, 134, 226), -25);
  I['planet'] = { stroke: [circle(12, 12, 5.5), ringR, ringL], fill: [circle(12, 12, 5.5)], add: [ringR, ringL] };
  var lensL = circle(6.75, 14, 3.75), lensR = circle(17.25, 14, 3.75);
  I['glasses'] = { stroke: [lensL, lensR, arc(12, 14.5, 1.75, 1.75, 180, 360)], fill: [lensL, lensR], add: [arc(12, 14.5, 1.75, 1.75, 180, 360)] };
  return finalize(I, 'Web3 & AR');
}

function MOBILITY() {
  var I = {};
  var c = [12, 12], spokes = [180, 0, 90].map(a => ray(c, 2.75, 9, a));
  I['steering-wheel'] = { stroke: [ring9(), circle(12, 12, 2.75)].concat(spokes), fill: [ring9()], cut: [circle(12, 12, 2.75)].concat([180, 0, 90].map(a => ray(c, 2.75, 7, a))) };
  var pP = [line(9.5, 7, 9.5, 17), poly([[9.5, 7], [15, 7], [15, 12.5], [9.5, 12.5]], [0, 3, 3, 0])];
  I['parking'] = { stroke: [frame()].concat(pP), fill: [frame()], cut: pP };
  var tl = box(7, E, 17, F, 5), lights = [circle(12, 7.5, 1.75), circle(12, 12, 1.75), circle(12, 16.5, 1.75)];
  I['traffic-light'] = { stroke: [tl].concat(lights), fill: [tl], holes: lights.map((d, i) => circle(12, [7.5, 12, 16.5][i], 2)) };
  I['road'] = lines([line(8.5, E, 4.5, F), line(15.5, E, 19.5, F), line(12, 4.5, 12, 7), line(12, 10.75, 12, 13.25), line(12, 17, 12, 19.5)]);
  var sch = poly([[E, F], [E, 10], [12, 4], [F, 10], [F, F]], [3, 2, 2.5, 2, 3], true), sdoor = poly([[10, F], [10, 16.5], [14, 16.5], [14, F]], [0, 1.5, 1.5, 0]);
  I['school'] = { stroke: [sch, circle(12, 11, 2), sdoor], fill: [sch], holes: [circle(12, 11, 2), poly([[10, F + 3], [10, 16.5], [14, 16.5], [14, F + 3]], [0, 1.5, 1.5, 0], true)] };
  var wh = poly([[E, F], [E, 9], [12, 4], [F, 9], [F, F]], [2.5, 1.5, 2, 1.5, 2.5], true), sh = [line(7.5, 14, 16.5, 14), line(7.5, 17.5, 16.5, 17.5)];
  I['warehouse'] = { stroke: [wh].concat(sh), fill: [wh], cut: sh };
  var cas = poly([[4, F], [4, 5.5], [7, 5.5], [7, 8.5], [10, 8.5], [10, 5.5], [14, 5.5], [14, 8.5], [17, 8.5], [17, 5.5], [20, 5.5], [20, F]], [1.5, 1, 1, 0.75, 0.75, 1, 1, 0.75, 0.75, 1, 1, 1.5], true), cdoor = poly([[10, F], [10, 15.5], [14, 15.5], [14, F]], [0, 2, 2, 0]);
  I['castle'] = { stroke: [cas, cdoor], fill: [cas], holes: [poly([[10, F + 3], [10, 15.5], [14, 15.5], [14, F + 3]], [0, 2, 2, 0], true)] };
  var t1 = box(4, E, 13, F, 2.5), t2 = poly([[13, 9], [20, 9], [20, F], [13, F]], [0, 2, 2, 0]), t2c = poly([[11, 9], [20, 9], [20, F], [11, F]], [0, 2, 2, 0], true);
  I['buildings'] = { stroke: [t1, t2, dot(8.5, 8), dot(8.5, 12.5), dot(16.5, 14)], fill: [t1, t2c], holes: [circle(8.5, 8, 1.25), circle(8.5, 12.5, 1.25), circle(16.5, 14, 1.25)] };
  return finalize(I, 'Mobility & Buildings');
}

function PEOPLE() {
  var I = {};
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  var hrt = scD(poly([[12, 20.5], [E, 11.5], [E, 4], [9.5, 4], [12, 6.5], [14.5, 4], [F, 4], [F, 11.5]], [1.5, 3, 4.5, 3, 1.5, 3, 4.5, 3], true), 0.36, [12, 12]);
  hrt = shift(hrt, 6, 5.5);
  I['user-heart'] = badge([uh, uO], [uh, uC], hrt, circle(18, 17.5, 5.5));
  var bk = box(5, E, 19, F, 3);
  I['contact-book'] = { stroke: [bk, circle(12, 10, 2.5), arc(12, 18, 4, 4, 200, 340)], fill: [bk], holes: [circle(12, 10, 2.5)], cut: [arc(12, 18, 4, 4, 200, 340)] };
  var sun = (dir) => { var c = [12, 16.5], half = arc(12, 16.5, 4, 4, 180, 360), rays = [225, 315].map(a => ray(c, 6, 7.75, a));
    var ar = dir > 0 ? [line(12, 10, 12, 3.5), chev([[9.5, 6], [12, 3.5], [14.5, 6]])] : [line(12, 3.5, 12, 10), chev([[9.5, 7.5], [12, 10], [14.5, 7.5]])];
    return lines([half, line(E, 19.5, F, 19.5)].concat(rays, ar)); };
  I['sunrise'] = sun(1);
  I['sunset'] = sun(-1);
  var cu = cloudAt(0, -4, 1), fog = [line(4, 17.5, 15, 17.5), line(9, 20.5, 20, 20.5)];
  I['cloud-fog'] = { stroke: [cu].concat(fog), fill: [cu], add: fog };
  I['tornado'] = lines([line(E, 5, F, 5), line(5.5, 9, 18.5, 9), line(8, 13, 17.5, 13), line(9.5, 17, 14.5, 17), line(11, 20.75, 13, 20.75)]);
  return finalize(I, 'People & Sky');
}

function SPORT() {
  var I = {};
  I['tennis'] = { stroke: [ring9(), arc(0.5, 12, 9, 9, -42, 42), arc(23.5, 12, 9, 9, 138, 222)], fill: [ring9()], cut: [arc(0.5, 12, 9, 9, -42, 42), arc(23.5, 12, 9, 9, 138, 222)] };
  var md = circle(12, 15, 5.5), rib = [line(7.5, E, 10.25, 9.75), line(16.5, E, 13.75, 9.75)];
  I['medal'] = { stroke: [md, circle(12, 15, 2)].concat(rib), fill: [md], holes: [circle(12, 15, 2)], add: rib };
  return finalize(I, 'Travel, Nature & Sport');
}

function REDRAWS() {
  var I = {};
  var pine = poly([[12, 2.75], [16.5, 8.5], [14.5, 8.5], [19, 15.5], [5, 15.5], [9.5, 8.5], [7.5, 8.5]], [1.25, 1, 0.75, 1.25, 1.25, 0.75, 1], true);
  I['tree'] = { stroke: [pine, line(12, 15.5, 12, F)], fill: [pine], add: [line(12, 15.5, 12, F)], cat: 'Places' };
  I['crown'] = { stroke: [poly([[4.5, 19], [3.5, 6], [8.5, 11.5], [12, 4], [15.5, 11.5], [20.5, 6], [19.5, 19]], [1.5, 0.75, 1, 0.75, 1, 0.75, 1.5], true)], cat: 'Commerce' };
  I['zap'] = { stroke: [poly([[14, 2.75], [4.5, 13.5], [11.5, 13.5], [10, 21.25], [19.5, 10.5], [12.5, 10.5]], [1, 1, 1, 1, 1, 1], true)], cat: 'Time & Weather' };
  var CAT = { tree: 'Places', crown: 'Commerce', zap: 'Time & Weather' }, out = finalize(I, 'redraw'); out.forEach(ic => ic.cat = CAT[ic.name]); return out;
}

if (typeof module !== 'undefined') module.exports = { WEB3, MOBILITY, PEOPLE, SPORT, REDRAWS };
