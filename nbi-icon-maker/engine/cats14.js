// v1.0 batch: Education & Science, Games & Entertainment, Office + Nature/Food extras. Needs squircle.js + cats.js..cats13.js.
function SCIENCE() {
  var I = {};
  var flaskO = poly([[9.5, E], [9.5, 9], [4, F], [20, F], [14.5, 9], [14.5, E]], [0, 1, 2.5, 2.5, 1, 0]);
  var flaskC = poly([[9.5, E], [14.5, E], [14.5, 9], [20, F], [4, F], [9.5, 9]], [0.5, 0.5, 1, 2.5, 2.5, 1], true), liq = crossX(flaskC, 15);
  I['flask'] = { stroke: [flaskO, line(8, E, 16, E), line(liq[0] + 1.5, 15, liq[1] - 1.5, 15)], fill: [flaskC], add: [line(8, E, 16, E)], cut: [line(liq[0] + 1.5, 15, liq[1] - 1.5, 15)] };
  var tubeO = poly([[9, 4.5], [9, F], [15, F], [15, 4.5]], [0, 3, 3, 0]), tubeC = poly([[9, 4.5], [15, 4.5], [15, F], [9, F]], [0.5, 0.5, 3, 3], true);
  var tt = [tubeO, line(7.5, 4.5, 16.5, 4.5), line(9, 12.5, 15, 12.5)].map(d => rotD(d, 30));
  I['test-tube'] = { stroke: tt, fill: [rotD(tubeC, 30)], add: [tt[1]], cut: [rotD(line(10.5, 12.5, 13.5, 12.5), 30)] };
  var orb = [0, 60, 120].map(a => rotD(ellipse(12, 12, 9, 3.5), a));
  I['atom'] = loose(orb, [circle(12, 12, 1.75)]);
  var strand = sg => { var d = ''; for (var k = 0; k <= 24; k++) { var y = 3 + k * 0.75, x = 12 + sg * 5 * Math.sin((y - 3) / 18 * 2 * Math.PI); d += (k ? ' L ' : 'M ') + P([x, y]); } return d; };
  I['dna'] = lines([strand(1), strand(-1), line(8.5, 7.5, 15.5, 7.5), line(8.5, 16.5, 15.5, 16.5)]);
  var pack = box(5, 6.5, 19, F, 4.5), handle = poly([[9, 6.5], [9, E], [15, E], [15, 6.5]], [0, 1.75, 1.75, 0]), pocket = poly([[8.5, F], [8.5, 15], [15.5, 15], [15.5, F]], [0, 2, 2, 0]);
  I['backpack'] = { stroke: [pack, handle, pocket], fill: [pack], add: [handle], cut: [poly([[8.5, 19], [8.5, 15], [15.5, 15], [15.5, 19]], [0, 2, 2, 0])] };
  I['puzzle'] = { stroke: [poly([[4, 7], [8.5, 7], [8.5, 3.5], [12.5, 3.5], [12.5, 7], [17, 7], [17, 11.5], [20.5, 11.5], [20.5, 15.5], [17, 15.5], [17, 20], [4, 20]],
    [2.5, 0.75, 2, 2, 0.75, 2.5, 0.75, 2, 2, 0.75, 2.5, 2.5], true)] };
  var nb = box(5.5, E, 19, F, 3.5), rings = [line(E, 7.5, 7.5, 7.5), line(E, 12, 7.5, 12), line(E, 16.5, 7.5, 16.5)];
  I['notebook'] = { stroke: [nb].concat(rings), fill: [nb], halo: rings, add: rings };
  return finalize(I, 'Education & Science');
}

function GAMES() {
  var I = {};
  var base = box(4, 15, 20, F, 3), ball = circle(12, 6, 3);
  I['joystick'] = { stroke: [base, ball, line(12, 9, 12, 15)], fill: [base, ball], add: [line(12, 9, 12, 15)] };
  var gh = poly([[5, F], [5, E], [19, E], [19, F], [16.67, 19], [14.33, F], [12, 19], [9.67, F], [7.33, 19]], [1, 7, 7, 1, 1, 1, 1, 1, 1], true);
  I['ghost'] = { stroke: [gh, dot(9.5, 10), dot(14.5, 10)], fill: [gh], holes: [circle(9.5, 10, 1.25), circle(14.5, 10, 1.25)] };
  var blade = [[14.5, 17.5], [E, 6], [E, E], [6, E], [17.5, 14.5]], guard = line(13, 19.5, 19.5, 13), grip = line(16.25, 16.25, 20.5, 20.5);
  I['sword'] = { stroke: [poly(blade, [0, 1, 1, 1, 0]), guard, grip], fill: [poly(blade, [0.5, 1, 1, 1, 0.5], true)], add: [guard, grip] };
  var body = box(4, 10.5, 20, F, 3.5), clap = rotD(box(4, 6, 20, 9.5, 1.5), -8, [4, 9.5]), stripes = [line(9, 6, 10.75, 9.5), line(14.5, 6, 16.25, 9.5)].map(d => rotD(d, -8, [4, 9.5]));
  I['clapperboard'] = { stroke: [body, clap].concat(stripes), fill: [body, clap], cut: stripes };
  var bucket = poly([[5, 10], [19, 10], [17, F], [7, F]], [1, 1, 2, 2], true);
  var top = 'M 5 10' + arcSeg(7.33, 10, 2.33, 2.33, 180, 360) + arcSeg(12, 10, 2.33, 2.33, 180, 360) + arcSeg(16.67, 10, 2.33, 2.33, 180, 360);
  var st = [line(10, 12.5, 10.5, 18.5), line(14, 12.5, 13.5, 18.5)];
  I['popcorn'] = { stroke: [bucket, top].concat(st), fill: [bucket, top + ' Z'], cut: st, halo: [line(5, 10, 19, 10)], addFill: [top + ' Z'] };
  var spd = shift(scD(flipD(heartP()), 0.8, [12, 12]), 0, -2.5), stem = poly([[12, 13.5], [15, F], [9, F]], [0.5, 1, 1], true);
  I['spade'] = { stroke: [spd, stem], fill: [spd, stem] };
  return finalize(I, 'Games & Entertainment');
}

function OFFICE() {
  var I = {};
  var headP = poly([[10, 13.5], [10, 9], [8.75, 7.25], [8.75, E], [15.25, E], [15.25, 7.25], [14, 9], [14, 13.5]], [0, 1, 1.5, 3, 3, 1.5, 1, 0]);
  var headC = poly([[10, 13.5], [10, 9], [8.75, 7.25], [8.75, E], [15.25, E], [15.25, 7.25], [14, 9], [14, 13.5]], [0.5, 1, 1.5, 3, 3, 1.5, 1, 0.5], true), slab = box(4, 13.5, 20, 18, 2);
  I['stamp'] = { stroke: [headP, slab, line(5, F, 19, F)], fill: [headC, slab], add: [line(5, F, 19, F)] };
  I['signature'] = lines(['M 4 15.5 C 6 8.5 9 6 9.75 9 C 10.5 12 7 16.5 9 17 C 11 17.5 12.5 12 14.25 12 C 15.75 12 15 15 16.75 15 C 18.25 15 19.25 13.25 20 12.25', line(4, 20.5, 20, 20.5)]);
  var mb = box(E, 7, F, 16, 3.5), flag = poly([[16, 11], [16, E], [19, E]], [0, 1, 0]), post = line(12, 16, 12, F), slot = line(6.5, 11.5, 10, 11.5);
  I['mailbox'] = { stroke: [mb, flag, post, slot], fill: [mb], halo: [flag], add: [flag, post], cut: [slot] };
  var pin = [[9.5, 6.5], [7.75, 6.5], [7.75, E], [16.25, E], [16.25, 6.5], [14.5, 6.5], [14.5, 10.5], [19, 15], [19, 16.5], [5, 16.5], [5, 15], [9.5, 10.5]];
  I['pushpin'] = { stroke: [poly(pin, [0.5, 1.25, 1.25, 1.25, 1.25, 0.5, 1.5, 1, 1.5, 1.5, 1, 1.5], true), line(12, 16.5, 12, F)], fill: [poly(pin, [0.5, 1.25, 1.25, 1.25, 1.25, 0.5, 1.5, 1, 1.5, 1.5, 1, 1.5], true)], add: [line(12, 16.5, 12, F)] };
  var card = box(5.5, 6.5, 18.5, F, 3.5), strap = poly([[9.5, 6.5], [9.5, E], [14.5, E], [14.5, 6.5]], [0, 1, 1, 0]);
  I['id-badge'] = { stroke: [card, strap, circle(12, 12, 2.25), line(9, 17, 15, 17)], fill: [card], add: [strap], holes: [circle(12, 12, 2.25)], cut: [line(9, 17, 15, 17)] };
  return finalize(I, 'Office');
}

function NATURE2() {
  var I = {};
  var trunkO = poly([[9.75, F], [9.75, E], [14.25, E], [14.25, F]], [0, 2.25, 2.25, 0]), trunkC = poly([[9.75, F], [9.75, E], [14.25, E], [14.25, F]], [0.5, 2.25, 2.25, 0.5], true);
  var arms = [poly([[9.75, 14.5], [5, 14.5], [5, 9]], [0, 2.5, 0]), poly([[14.25, 12], [19, 12], [19, 6.5]], [0, 2.5, 0])];
  I['cactus'] = { stroke: [trunkO].concat(arms, [line(5, F, 19, F)]), fill: [trunkC], add: arms.concat([line(5, F, 19, F)]) };
  var cap = 'M 3.5 12.5' + arcSeg(12, 12.5, 8.5, 9, 180, 360) + ' Z', stem = poly([[9, 12.5], [9, F], [15, F], [15, 12.5]], [0, 2, 2, 0]);
  I['mushroom'] = { stroke: [cap, stem, dot(9, 8.5), dot(14.75, 7.75)], fill: [cap, poly([[9, 12.5], [9, F], [15, F], [15, 12.5]], [0, 2, 2, 0], true)], holes: [circle(9, 8.5, 1.25), circle(14.75, 7.75, 1.25)] };
  var body = ellipse(9.5, 12, 6.5, 5.5), tail = poly([[15.25, 10], [F, 6.5], [F, 17.5], [15.25, 14]], [0, 1.5, 1.5, 0]);
  I['fish'] = { stroke: [body, tail, dot(6.75, 10.75)], fill: [body, poly([[14, 12], [F, 6.5], [F, 17.5]], [0.5, 1.5, 1.5], true)], holes: [circle(6.75, 10.75, 1.25)] };
  return finalize(I, 'Travel, Nature & Sport');
}

function FOOD2() {
  var I = {};
  var cb = poly([[12, 21.5], [7.5, 8], [16.5, 8]], [1.25, 2.5, 2.5], true), lv = [line(12, 8, 12, 2.5), line(12, 8, 8.75, 3.75), line(12, 8, 15.25, 3.75)], cs = [line(9.5, 12, 11.5, 12), line(10.75, 16, 12.5, 16)];
  I['carrot'] = { stroke: [cb].concat(lv, cs).map(d => rotD(d, 45)), fill: [rotD(cb, 45)], add: lv.map(d => rotD(d, 45)), cut: cs.map(d => rotD(d, 45)) };
  var blob = smoothClosed([[4, 10], [7.5, 4.5], [13, 5.5], [17, 4], [20, 8.5], [18.5, 13.5], [19.5, 18], [14, 20], [8.5, 18.5], [4.5, 16]]);
  I['egg-fried'] = { stroke: [blob, circle(11, 11.5, 3.25)], fill: [blob], cut: [circle(11, 11.5, 3.25)] };
  var ch = [circle(7.5, 16.5, 3.5), circle(16.5, 16.5, 3.5)], stems = [poly([[7.5, 13], [13, 4], [16.5, 13]], [0, 2, 0])];
  I['cherry'] = { stroke: ch.concat(stems), fill: ch, add: stems };
  return finalize(I, 'Food');
}

if (typeof module !== 'undefined') module.exports = { SCIENCE, GAMES, OFFICE, NATURE2, FOOD2 };
