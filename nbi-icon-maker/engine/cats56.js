// 2026-11-07, batch 3 of the next 200: devices, signal and media, picked for everyday product UI and for having a motion of their own
// (radar sweeps, dishes and towers broadcast, a timer winds back, a camera switches). Needs squircle.js + snap.js + cats.js..cats55.js.
function DAY56() {
  var D = {}, M = {};

  // radar: the screen, an inner range ring and the sweep from the centre to the rim. (With only the sweep and a blip it read as a gauge.)
  var rim = ring9(), range = circle(12, 12, 4.75);
  D['radar'] = { stroke: [rim, range, line(12, 12, 18.36, 5.64)], fill: [rim], cut: [range, line(12, 12, 17, 7)] };
  // satellite-dish: the bowl seen side-on, its feed arm, and two waves leaving the feed.
  var bowl = 'M 5 10' + arcSeg(9.5, 14.5, 6.36, 6.36, 225, 45) + ' Z', feed = line(9.5, 14.5, 13, 11), waves = [arc(13, 11, 3.5, 3.5, -90, 0), arc(13, 11, 7, 7, -90, 0)];
  D['satellite-dish'] = { stroke: [bowl, feed].concat(waves), fill: [bowl], add: [line(11, 13, 13, 11)].concat(waves), cut: [line(9.5, 14.5, 11, 13)] };
  // radio-tower: a beacon on a mast, sending both ways.
  var beacon = dot(12, 8), mast = [poly([[8.5, F], [12, 11.5], [15.5, F]], [0, 1, 0]), line(9.9, 17, 14.1, 17)];
  var tw = [arc(12, 8, 3.5, 3.5, 140, 220), arc(12, 8, 7, 7, 145, 215), arc(12, 8, 3.5, 3.5, -40, 40), arc(12, 8, 7, 7, -35, 35)];
  D['radio-tower'] = lines([beacon].concat(mast, tw));
  // bluetooth, connected and searching: the rune with a dot each side, or moved left with two waves to its right.
  var rune = function (dx) { return poly([[7 + dx, 7.5], [17 + dx, 16.5], [12 + dx, F], [12 + dx, E], [17 + dx, 7.5], [7 + dx, 16.5]], [0, 1, 1, 1, 1, 0]); };
  D['bluetooth-connected'] = lines([rune(0), dot(3.5, 12), dot(20.5, 12)]);
  D['bluetooth-searching'] = lines([rune(-2.5), arc(14.5, 12, 3.5, 3.5, -45, 45), arc(14.5, 12, 6.5, 6.5, -40, 40)]);
  // signal-low / -medium / -high: the bars of `signal`, missing ones kept as dots on the baseline so the width never changes.
  var bars = [[5, 17], [9.5, 13], [14, 9], [18.5, 4.5]], sig = function (k) { return lines(bars.map(function (b, i) { return i < k ? line(b[0], F, b[0], b[1]) : dot(b[0], F); })); };
  D['signal-low'] = sig(1);
  D['signal-medium'] = sig(2);
  D['signal-high'] = sig(3);
  // ethernet-port: the socket with its latch notch and three pins.
  var port = poly([[E, 19], [E, 8], [8, 8], [8, 5], [16, 5], [16, 8], [F, 8], [F, 19]], [3, 2.5, 1, 1.5, 1.5, 1, 2.5, 3], true), pins = [8.5, 12, 15.5].map(function (x) { return line(x, 13.5, x, 15.5); });
  D['ethernet-port'] = { stroke: [port].concat(pins), fill: [port], cut: pins };
  // smartphone-charging: the house smartphone with a bolt on its screen.
  var phone = box(6, E, 18, F, 4), bolt = poly([[13.25, 7], [10, 12.25], [14, 12.25], [10.75, 17]], [0, 0.75, 0.75, 0]);
  D['smartphone-charging'] = { stroke: [phone, bolt], fill: [phone], cut: [bolt] };

  // Media
  // switch-camera: the house camera with two arrows going round where the lens was.
  var cb = box(E, 6.5, F, 20, 4.5), bump = poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0]);
  var turn = [arc(12, 13.25, 3.75, 3.75, 200, 330), chev([[14.1, 9.5], [15.25, 11.4], [13.1, 11.9]], 0.5), arc(12, 13.25, 3.75, 3.75, 20, 150), chev([[9.9, 17], [8.75, 15.1], [10.9, 14.6]], 0.5)];
  M['switch-camera'] = { stroke: [cb, bump].concat(turn), fill: [cb, poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0], true)], cut: turn };
  // timer-reset: the house timer whose face runs back into an arrow, and its hand.
  // The head sits on the face's open end and points back along it, anticlockwise: the timer runs back.
  var a0 = 215 * Math.PI / 180, face = arc(12, 13.5, 7.5, 7.5, 215, 520), back = head(polar([12, 13.5], 7.5, 215), [Math.sin(a0), -Math.cos(a0)], 2.4);
  M['timer-reset'] = { stroke: [face, back, line(10, E, 14, E), line(12, E, 12, 6), line(12, 13.5, 12, 9.5)], fill: [], add: [face, back, line(10, E, 14, E), line(12, E, 12, 6), line(12, 13.5, 12, 9.5)], tint: [circle(12, 13.5, 7.5)] };
  // cassette-tape: the shell, two reels and the window the tape runs past.
  // The tape runs under the reels; without it the reels and window read as a face.
  var shell = box(E, 5, F, 19, 3.5), reels = [circle(8.5, 10.25, 2), circle(15.5, 10.25, 2)], tape = line(8.5, 12.25, 15.5, 12.25), win = poly([[7, 19], [8.25, 15.5], [15.75, 15.5], [17, 19]], [0, 1, 1, 0]);
  M['cassette-tape'] = { stroke: [shell, win, tape].concat(reels), fill: [shell], cut: [win, tape].concat(reels) };

  return finalize(D, 'Devices & Media').concat(finalize(M, 'Media & Connectivity'));
}
if (typeof module !== 'undefined') module.exports = { DAY56 };
