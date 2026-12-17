// v0.6 batch: Home & Living, Alerts & Status. Needs squircle.js + cats.js..cats9.js.
function HOME() {
  var I = {};
  var door = poly([[6, F], [6, E], [18, E], [18, F]], [0, 2.5, 2.5, 0]);
  I['door'] = { stroke: [door, dot(15, 12.5), line(E, F, F, F)], fill: [poly([[6, F], [6, E], [18, E], [18, F]], [0, 2.5, 2.5, 0], true)], holes: [circle(15, 12.5, 1.25)], add: [line(E, F, F, F)] };
  var shade = poly([[8, E], [16, E], [19, 11], [5, 11]], [1.5, 1.5, 1.5, 1.5], true);
  I['lamp'] = { stroke: [shade, line(12, 11, 12, 18.5), line(8.5, F, 15.5, F)], fill: [shade], add: [line(12, 11, 12, 18.5), line(8.5, F, 15.5, F)] };
  var seat = poly([[E, 11], [6, 11], [6, 14], [18, 14], [18, 11], [F, 11], [F, 18.5], [E, 18.5]], [1.5, 1.5, 1, 1, 1.5, 1.5, 2, 2], true), back = poly([[6, 11], [6, 6], [18, 6], [18, 11]], [0, 2.5, 2.5, 0]);
  I['sofa'] = { stroke: [seat, back, line(5, 18.5, 5, F), line(19, 18.5, 19, F)], fill: [seat], add: [back, line(5, 18.5, 5, F), line(19, 18.5, 19, F)] };
  var tub = poly([[E, 12], [F, 12], [F, 15], [17, 19.5], [7, 19.5], [E, 15]], [1, 1, 2, 2, 2, 2], true), tap = poly([[6, 12], [6, 6], [9, 6], [9, 7.5]], [0, 2, 1, 0]);
  I['bath'] = { stroke: [tub, tap, line(7, 19.5, 6, F), line(17, 19.5, 18, F)], fill: [tub], add: [tap, line(7, 19.5, 6, F), line(17, 19.5, 18, F)] };
  var wm = box(4.5, E, 19.5, F, 3.5);
  I['washing-machine'] = { stroke: [wm, circle(12, 13.5, 4), line(7.5, 6.5, 10.5, 6.5)], fill: [wm], cut: [circle(12, 13.5, 4), line(7.5, 6.5, 10.5, 6.5)] };
  var blade = poly([[12, 10], [9, 6], [11, E], [14.5, 5.5]], [0.5, 2, 1.5, 2], true), blades = [0, 120, 240].map(a => rotD(scD(blade, 1.2), a));
  I['fan'] = { stroke: blades.concat([circle(12, 12, 2.25)]), fill: blades.concat([circle(12, 12, 2.25)]) };
  I['factory'] = { stroke: [poly([[E, F], [E, 10], [8, 13], [8, 10], [13, 13], [13, E], [F, E], [F, F]], [1.5, 1, 1, 1, 1, 1.5, 1.5, 1.5], true), dot(7.5, 17), dot(12, 17), dot(16.5, 17)],
    fill: [poly([[E, F], [E, 10], [8, 13], [8, 10], [13, 13], [13, E], [F, E], [F, F]], [1.5, 1, 1, 1, 1, 1.5, 1.5, 1.5], true)], holes: [circle(7.5, 17, 1.25), circle(12, 17, 1.25), circle(16.5, 17, 1.25)] };
  var tent = poly([[E, 20], [12, 4], [F, 20]], [1.5, 1.5, 1.5], true), flap = poly([[9, 20], [12, 14.5], [15, 20]], [0, 1, 0]);
  I['tent'] = { stroke: [tent, flap], fill: [tent], holes: [poly([[9, 22], [9, 20], [12, 14.5], [15, 20], [15, 22]], [0, 0, 1, 0, 0], true)] };
  var pot = poly([[7, 14], [17, 14], [15.5, F], [8.5, F]], [1, 1, 1.5, 1.5], true), lfL = poly([[12, 11], [8, 11], [6, 7], [10, 7]], [1, 2.5, 1, 2.5], true), lfR = poly([[12, 9], [16, 9], [18, 5], [14, 5]], [1, 2.5, 1, 2.5], true);
  I['plant'] = { stroke: [pot, lfL, lfR, line(12, 9, 12, 14)], fill: [pot, lfL, lfR], add: [line(12, 9, 12, 14)] };
  return finalize(I, 'Home & Living');
}

function ALERTS() {
  var I = {};
  var bellC = poly([[5, 17.5], [7, 15], [7, 4.5], [17, 4.5], [17, 15], [19, 17.5]], [1.25, 2.5, 5, 5, 2.5, 1.25], true), clap = line(10.5, 20.5, 13.5, 20.5);
  // Quarter-squircle gestures read as ringing curves, not short diagonal dashes.
  var wave = poly([[3, 10], [3, 3.5], [7, 3.5]], [0, 4, 0]);
  var waves = [wave, mirD(wave)];
  I['bell-ring'] = { stroke: [bellC, clap].concat(waves), fill: [bellC], add: [clap].concat(waves) };
  var dome = 'M 6 16' + arcSeg(12, 16, 6, 6, 180, 360) + ' Z', base = box(4, 16, 20, 20, 1.5), rays = [line(12, 2.5, 12, 4.5), line(4.5, 6, 6, 7.5), line(19.5, 6, 18, 7.5)];
  I['siren'] = { stroke: [dome, base].concat(rays), fill: [dome, base], add: rays, halo: [line(4, 16, 20, 16)] };
  var ros = [], rr = [];
  for (var k = 0; k < 16; k++) { var a = (-90 + k * 22.5) * Math.PI / 180, rad = k % 2 ? 8 : 9.5; ros.push([12 + rad * Math.cos(a), 12 + rad * Math.sin(a)]); rr.push(1.5); }
  I['badge'] = { stroke: [poly(ros, rr, true)] };
  I['info-square'] = { stroke: [frame(), line(12, 11, 12, 16.5), dot(12, 7.75)], fill: [frame()], cut: [line(12, 11, 12, 16.5)], holes: [circle(12, 7.75, 1.25)] };
  I['alert-square'] = { stroke: [frame(), line(12, 7.5, 12, 12.5), dot(12, 16)], fill: [frame()], cut: [line(12, 7.5, 12, 12.5)], holes: [circle(12, 16, 1.25)] };
  var oct = [], orr = [];
  for (var k = 0; k < 8; k++) { var a = (22.5 + k * 45) * Math.PI / 180; oct.push([12 + 9.6 * Math.cos(a), 12 + 9.6 * Math.sin(a)]); orr.push(2); }
  var octP = poly(oct, orr, true), x = [line(9.5, 9.5, 14.5, 14.5), line(14.5, 9.5, 9.5, 14.5)];
  I['octagon-x'] = { stroke: [octP].concat(x), fill: [octP], cut: x };
  I['loader-circle'] = lines([arc(12, 12, 8.5, 8.5, -90, 180)]);
  return finalize(I, 'Alerts & Status');
}

if (typeof module !== 'undefined') module.exports = { HOME, ALERTS };
