// 2026-10-15: Solid fixes from Laksh's A-Z review. Needs squircle.js + snap.js + cats.js..cats37.js.

// AI badges (REDRAWS6): in Solid the body was cut back only 1px around the sparkle, so where the body's corner sat in
// one of the star's inward curves a thin crescent of body survived (ai-document, ai-video, ai-idea, ...). Laksh
// prefers the cut that follows the sparkle's own contour (a round clear zone was tried and rejected), so instead the
// sparkle moves AI_SHIFT up and to the right, further over the corner, which takes the crescent away. The body stays
// exactly where it was: the icons are rebuilt with the moved sparkle and then shifted back by the body's offset.
var AI_SHIFT = 1;
function REDRAWS11() {
  var keep = AI_S, sx = 16.75 + AI_SHIFT, sy = 7.25 - AI_SHIFT, before = {}, after;
  REDRAWS6().forEach(ic => before[ic.name] = ic);
  AI_S = function () { return sp(sx, sy, 5.25); };
  try { after = REDRAWS6(); } finally { AI_S = keep; }
  // every badge whose sparkle moved (magic-wand's sparkle is part of the wand drawing and stays). The body's top-left
  // corner never touches the sparkle, so it is the fixed point: the fill, or the strokes when there is no fill.
  var body = ic => ic.fill.length ? ic.fill : ic.stroke;
  return after.filter(ic => ic.name !== 'magic-wand' && JSON.stringify(ic.fillIn) !== JSON.stringify(before[ic.name].fillIn)).map(ic => {
    var b0 = bounds(body(before[ic.name])), b1 = bounds(body(ic)), dx = fx(b0[0] - b1[0]), dy = fx(b0[1] - b1[1]);
    if (dx || dy) KEYS.forEach(k => ic[k] = ic[k].map(d => shift(d, dx, dy)));
    // aiBadge clears the Duotone tint around the sparkle's old place; clear it around the moved one
    var t = bounds(ic.fillIn);
    ic.tintCut = [sp((t[0] + t[2]) / 2, (t[1] + t[3]) / 2, 7.6)];
    return ic;
  }).concat(solid38());
}

// Printer: in Solid the paper tray on top was an outline (two loose vertical lines over the body); it is now filled and
// joined to the body. Monitor-pause: short bars far apart read as two eyes in a face; taller bars closer together read
// as pause, and match monitor-play's triangle in height.
function solid38() {
  var I = {};
  var pbody = poly([[7, 17], [E, 17], [E, 8], [F, 8], [F, 17], [17, 17]], [0, 3.5, 3.5, 3.5, 3.5, 0]), ptop = poly([[7, 8], [7, E], [17, E], [17, 8]], [0, 1.5, 1.5, 0]), pout = box(7, 13, 17, F, 1.5);
  var tray = poly([[7, 9], [7, E], [17, E], [17, 9]], [0, 1.5, 1.5, 0], true);
  I['printer'] = { stroke: [pbody, ptop, pout], fill: [box(E, 8, F, 17, 3.5), tray], halo: [pout], addFill: [pout], tint: [box(E, 8, F, 17, 3.5)] };
  var scr = box(E, E, F, 16, 4), stand = [line(12, 16, 12, F), line(8, F, 16, F)], bars = [line(10.25, 6.75, 10.25, 12.25), line(13.75, 6.75, 13.75, 12.25)];
  I['monitor-pause'] = { stroke: [scr].concat(stand, bars), fill: [scr], add: stand, cut: bars };
  // Tent: in Solid the door was cut with short vertical sides under the triangle; its sides now run straight out
  // through the bottom edge, so the door reads as one clean triangle.
  var tent = poly([[E, 20], [12, 4], [F, 20]], [1.5, 1.5, 1.5], true), flap = poly([[9, 20], [12, 14.5], [15, 20]], [0, 1, 0]);
  var k = 3 / 5.5, door = poly([[12 - k * 8.5, 23], [12, 14.5], [12 + k * 8.5, 23]], [0, 1, 0], true);
  I['tent'] = { stroke: [tent, flap], fill: [tent], holes: [door] };
  return finalize(I, 'Fix');
}

if (typeof module !== 'undefined') module.exports = { REDRAWS11 };
