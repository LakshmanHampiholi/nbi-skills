// v0.6 batch: Tools, Media & Connectivity. Needs squircle.js + cats.js..cats7.js.
var lensZ = () => circle(11, 11, 8), handleZ = () => line(11 + 8 * 0.7071, 11 + 8 * 0.7071, F, F);

function TOOLS() {
  var I = {};
  var zp = [line(11, 8, 11, 14), line(8, 11, 14, 11)], zm = [line(8, 11, 14, 11)];
  I['zoom-in'] = { stroke: [lensZ(), handleZ()].concat(zp), fill: [lensZ()], add: [handleZ()], cut: zp };
  I['zoom-out'] = { stroke: [lensZ(), handleZ()].concat(zm), fill: [lensZ()], add: [handleZ()], cut: zm };
  var flop = poly([[E, E], [16.5, E], [F, 7.5], [F, F], [E, F]], [4, 1.5, 1.5, 4, 4], true), label = poly([[7.5, F], [7.5, 14.5], [16.5, 14.5], [16.5, F]], [0, 1.5, 1.5, 0]), shut = poly([[8, E], [8, 7.5], [14, 7.5], [14, E]], [0, 1.25, 1.25, 0]);
  I['save'] = { stroke: [flop, label, shut], fill: [flop], cut: [poly([[7.5, 19], [7.5, 14.5], [16.5, 14.5], [16.5, 19]], [0, 1.5, 1.5, 0]), poly([[8, 5], [8, 7.5], [14, 7.5], [14, 5]], [0, 1.25, 1.25, 0])] };
  var clip = poly([[13, 8.5], [13, 16], [10, 16], [10, 4.5], [16, 4.5], [16, 19], [7, 19], [7, 9]], [0, 1.5, 1.5, 3, 3, 4.5, 4.5, 0]);
  I['paperclip'] = lines([rotD(scD(clip, 1.2, [11.5, 11.75]), 45, [11.5, 11.75])]);
  var bulb = poly([[9, 15], [9, 13.5], [5, 9.5], [5, 3], [19, 3], [19, 9.5], [15, 13.5], [15, 15]], [0, 1.5, 3, 7, 7, 3, 1.5, 0], true);
  I['lightbulb'] = { stroke: [bulb, line(9.5, 18, 14.5, 18), line(10.5, 20.5, 13.5, 20.5)], fill: [bulb], add: [line(9.5, 18, 14.5, 18), line(10.5, 20.5, 13.5, 20.5)] };
  var pal = crescent([12, 12], 9, [17.5, 16.5], 3.5), pd = [[8, 9.5], [12, 7], [16, 9.5], [7.5, 14]];
  I['palette'] = { stroke: [pal].concat(pd.map(p => dot(p[0], p[1]))), fill: [pal], holes: pd.map(p => circle(p[0], p[1], 1.25)) };
  var brush = [line(12, E, 12, 10), box(9.5, 10, 14.5, 13.5, 1), poly([[9.5, 13.5], [14.5, 13.5], [14.5, 17], [12, F], [9.5, 17]], [0, 0, 2, 1, 2], true)].map(d => rotD(scD(d, 1.2), 45));
  I['brush'] = { stroke: brush, fill: [brush[1], brush[2]], add: [brush[0]] };
  var nib = poly([[12, E], [18, 9.5], [15.5, 16.5], [8.5, 16.5], [6, 9.5]], [1.5, 2, 1.5, 1.5, 2], true);
  I['pen-tool'] = { stroke: [nib, line(12, 5.5, 12, 9.5), line(8.5, 20.5, 15.5, 20.5)], fill: [nib], cut: [line(12, 5.5, 12, 9.5)], add: [line(8.5, 20.5, 15.5, 20.5)] };
  var er = rotD(box(4, 8, 20, 15.5, 2.5), -45, [12, 11]), ers = rotD(line(10, 8, 10, 15.5), -45, [12, 11]);
  I['eraser'] = { stroke: [er, ers, line(11, F, F, F)], fill: [er], cut: [ers], add: [line(11, F, F, F)] };
  var rl = rotD(box(E, 8, F, 16, 2), -45), ticks = [line(7.5, 8, 7.5, 11), line(11, 8, 11, 12), line(14.5, 8, 14.5, 11)].map(d => rotD(d, -45));
  I['ruler'] = { stroke: [rl].concat(ticks), fill: [rl], cut: ticks };
  var mag = poly([[5, E], [5, F], [19, F], [19, E], [14.5, E], [14.5, 13], [9.5, 13], [9.5, E]], [0.5, 7, 7, 0.5, 0.5, 2.5, 2.5, 0.5], true);
  I['magnet'] = { stroke: [mag, line(5, 7.5, 9.5, 7.5), line(14.5, 7.5, 19, 7.5)], fill: [mag], cut: [line(5, 7.5, 9.5, 7.5), line(14.5, 7.5, 19, 7.5)] };
  var pips = [[8, 8], [16, 8], [12, 12], [8, 16], [16, 16]];
  I['dice'] = { stroke: [frame()].concat(pips.map(p => dot(p[0], p[1]))), fill: [frame()], holes: pips.map(p => circle(p[0], p[1], 1.25)) };
  return finalize(I, 'Tools');
}

function MEDIA2() {
  var I = {};
  var bk = box(5, E, 19, F, 3);
  I['book'] = { stroke: [bk, line(5, 17, 19, 17), line(8.5, E, 8.5, 17)], fill: [bk], cut: [line(7, 17, 17, 17), line(8.5, 5, 8.5, 17)] };
  var pageL = poly([[12, 6.5], [9, 5], [E, 5], [E, 18], [9, 18], [12, 19.5]], [1.5, 2, 2, 2, 2, 1.5], true);
  I['book-open'] = { stroke: [pageL, mirD(pageL)], fill: [pageL, mirD(pageL)], cut: [line(12, 8.5, 12, 17.5)] };
  var cap = poly([[12, 4.5], [F, 9], [12, 13.5], [E, 9]], [1.5, 1.5, 1.5, 1.5], true), bowl = poly([[6.5, 11.75], [6.5, 16], [17.5, 16], [17.5, 11.75]], [0, 3.5, 3.5, 0]);
  I['graduation-cap'] = { stroke: [cap, bowl, line(F, 9, F, 14)], fill: [cap], add: [bowl, line(F, 9, F, 14)] };
  var vl = x => { var h = crossY(frame(), x); return line(x, h[0], x, h[1]); };
  I['film'] = { stroke: [frame(), vl(7.5), vl(16.5), line(E, 12, 7.5, 12), line(16.5, 12, F, 12)], fill: [frame()], cut: [line(7.5, 5, 7.5, 19), line(16.5, 5, 16.5, 19), line(5, 12, 7.5, 12), line(16.5, 12, 19, 12)] };
  var np = box(E, 4, F, 20, 3), pic = box(7, 8, 12, 13, 1);
  I['newspaper'] = { stroke: [np, pic, line(15, 9, 17, 9), line(7, 16.5, 17, 16.5)], fill: [np], cut: [pic, line(15, 9, 17, 9), line(7, 16.5, 17, 16.5)] };
  var wf = [arc(12, 19, 4, 4, 225, 315), arc(12, 19, 8.25, 8.25, 225, 315), arc(12, 19, 12.5, 12.5, 225, 315), dot(12, 19)], sl = line(4, 4, 20, 20);
  I['wifi-off'] = lines(wf.concat([sl]));
  I['signal'] = lines([line(5, F, 5, 17), line(9.5, F, 9.5, 13), line(14, F, 14, 9), line(18.5, F, 18.5, 4.5)]);
  var bat = box(E, 7, 18.5, 17, 3.5), bolt = poly([[11.5, 9], [9.5, 12], [12.5, 12], [10.5, 15]], [0, 0.75, 0.75, 0]);
  I['battery-charging'] = { stroke: [bat, line(F, 10.5, F, 13.5), bolt], fill: [bat], add: [line(F, 10.5, F, 13.5)], cut: [bolt] };
  var ph = scD(poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true), 0.78, [4, 20.5]);
  var waves = [arc(13.5, 10.5, 3.5, 3.5, -90, 0), arc(13.5, 10.5, 7, 7, -90, 0)];
  I['phone-call'] = { stroke: [ph].concat(waves), fill: [ph], add: waves };
  return finalize(I, 'Media & Connectivity');
}

if (typeof module !== 'undefined') module.exports = { TOOLS, MEDIA2 };
