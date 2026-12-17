// 2026-10-20, day 3: two more options for icons people use all the time (refresh, shopping bag, music note) and three
// everyday icons the library was missing (alarm-clock, cooking-pot, and help-square to sit with info-square and
// alert-square). Needs squircle.js + snap.js + cats.js..cats43.js.

function OPTIONS44() {
  var Sy = {}, Es = {}, Dm = {}, Tw = {}, Al = {}, Fd = {};
  // refresh-02: two arrows chasing each other round the circle (the current refresh is one arrow)
  var chase = function (a0, a1) {
    var ra = a1 * Math.PI / 180, end = [12 + 8.5 * Math.cos(ra), 12 + 8.5 * Math.sin(ra)], t = [-Math.sin(ra), Math.cos(ra)];
    return [arc(12, 12, 8.5, 8.5, a0, a1), head(add(end, mul(t, 0.75)), t, 3.25)];
  };
  var rf2 = chase(205, 330).concat(chase(25, 150));
  Sy['refresh-02'] = { stroke: rf2, fill: [], add: rf2, tint: [] };

  // shopping-bag-02: the carrier bag, wider at the bottom, with a band across its top and the handle hanging below it (the
  // current bag has its handle above; a handle cut into the top edge read as a bib, and a square bag read as a face)
  var bag = poly([[5.5, E], [18.5, E], [20, F], [4, F]], [2.5, 2.5, 4, 4], true), bx = crossX(bag, 7.5), band = line(bx[0], 7.5, bx[1], 7.5), grip = arc(12, 10.5, 3.5, 3.5, 0, 180);
  // Solid's band stops short of the sides, so the strip above it stays joined to the bag
  Es['shopping-bag-02'] = { stroke: [bag, band, grip], fill: [bag], cut: [line(8, 7.5, 16, 7.5), grip] };

  // music-02: a single note, its stem and flag in one stroke (the current music is a beamed pair)
  var noteHead = circle(8.5, 17, 3.5), stem = poly([[12, 17], [12, E], [17.5, 6.25]], [0, 1.5, 0]);
  Dm['music-02'] = { stroke: [noteHead, stem], fill: [noteHead], add: [stem] };

  // alarm-clock: the face, a bell stroke at each top corner (bells joined to the face read as a bear's ears) and two short
  // legs
  var fc = [12, 13.5], fr = 7, face = circle(fc[0], fc[1], fr);
  var leg = function (deg) { var u = deg * Math.PI / 180; return line(fc[0] + fr * Math.cos(u), fc[1] + fr * Math.sin(u), fc[0] + 9.25 * Math.cos(u), fc[1] + 9.25 * Math.sin(u)); };
  var bells = [line(3.5, 6.5, 6.5, 3.5), line(20.5, 6.5, 17.5, 3.5)], legs = [leg(130), leg(50)], hands = poly([[12, 10.5], [12, 13.5], [14.5, 15]], [0, 1.5, 0]);
  Tw['alarm-clock'] = { stroke: [face].concat(bells, legs, [hands]), fill: [face], add: bells.concat(legs), cut: [hands] };

  // help-square: the help question mark in the squircle frame, beside info-square and alert-square
  var q = poly([[9.25, 9.5], [9.25, 7], [14.75, 7], [14.75, 10], [12, 11.5], [12, 13.25]], [0, 2.5, 2.5, 1.5, 1.5, 0]);
  Al['help-square'] = { stroke: [frame(), q, dot(12, 16.5)], fill: [frame()], cut: [q], holes: [circle(12, 16.5, 1.25)] };

  // cooking-pot: a pot whose rim runs out past its sides as the handles, and the lid lifted above it with its knob
  var pot = poly([[5, 11.5], [5, F], [19, F], [19, 11.5]], [0, 4, 4, 0]), rim = line(E, 11.5, F, 11.5);
  var lid = line(6.5, 7.5, 17.5, 7.5), knob = poly([[10, 7.5], [10.5, 5], [13.5, 5], [14, 7.5]], [0, 1, 1, 0]);
  Fd['cooking-pot'] = { stroke: [pot, rim, lid, knob], fill: [poly([[5, 11.5], [5, F], [19, F], [19, 11.5]], [0, 4, 4, 0], true), poly([[10, 7.5], [10.5, 5], [13.5, 5], [14, 7.5]], [0, 1, 1, 0], true)], add: [rim, lid] };

  return finalize(Sy, 'System').concat(finalize(Es, 'Essentials'), finalize(Dm, 'Devices & Media'), finalize(Tw, 'Time & Weather'),
    finalize(Al, 'Alerts & Status'), finalize(Fd, 'Food'));
}
