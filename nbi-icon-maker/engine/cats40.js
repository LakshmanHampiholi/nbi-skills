// 2026-10-16: Solid fixes, Friday batch (Laksh's A-Z review and the sliver audit). Needs squircle.js + snap.js +
// cats.js..cats39.js.

// Calendars. REDRAWS3 made the first seven calendars' rings into tabs joined to the body in Solid. The ones drawn
// later (the dot calendars, the arrow calendars, calendar-clock) still cut a halo round each ring, which left
// U-shaped loops in the top of the body ("absolute garbage", Laksh on calendar-04 and calendar-clock). Now every
// calendar does it the same way.
// calendar-04: a lone dot off to one side read as a mistake. It is now the selected day: a filled block where
// calendar-02 has its outlined date box.
// calendar-clock: the clock was a small ring with hands too short to see. It is now big (r 5, about what Lucide uses),
// the calendar stops 2 clear of it, and its hands point at 12 and 3 like the clock badges.
// Heart, shield and flame read as chunky (Laksh, 2026-10-15), Solid most of all. The heart's lobes were boxes with
// 4.5 corners; they are now round (two circles, r 4.75) meeting the tip on tangents, with the notch and tip where they
// were, so marks inside still fit. The shield's bottom was a wide U that read as a tooth; it now narrows to a point,
// and the top rises to a soft peak. These are the house shapes, so every icon built from heartP() and shield() follows.
// Two circles touching the tip on tangents, from the tip round the left lobe, the notch, the right lobe, back to the tip.
// The notch is rounded (rho) so its inside edge doesn't drop onto the marks drawn under it.
function heartArcs(cl, cr, cy, r, tip, rho) {
  var deg = Math.PI / 180, at = (y, x) => Math.atan2(y, x) / deg;
  var tan = (cx, side) => { var dx = tip[0] - cx, dy = tip[1] - cy, d = Math.hypot(dx, dy), b = Math.acos(r / d) / deg; return at(dy, dx) + (side < 0 ? b : -b); };
  var yc = cy - Math.sqrt((r + rho) * (r + rho) - (12 - cl) * (12 - cl)), aL = tan(cl, -1), aR = tan(cr, 1), p = [cl + r * Math.cos(aL * deg), cy + r * Math.sin(aL * deg)];
  return 'M ' + tip[0] + ' ' + tip[1] + ' L ' + fx(p[0]) + ' ' + fx(p[1]) + arcSeg(cl, cy, r, r, aL, at(yc - cy, 12 - cl) + 360)
    + arcSeg(12, yc, rho, rho, at(cy - yc, cl - 12), at(cy - yc, cr - 12)) + arcSeg(cr, cy, r, r, at(yc - cy, 12 - cr) + 360, aR + 360) + ' Z';
}
heartP = () => heartArcs(7.75, 16.25, 8.75, 4.75, [12, 20.5], 0.75);
shield = () => poly([[4.5, 5], [12, 2.75], [19.5, 5], [19.5, 12], [12, 21.5], [4.5, 12]], [2.5, 2.5, 2.5, 5, 2, 5], true);

var CLOCK_AT = 16, CLOCK_R = 5;
function REDRAWS12() {
  var I = {};
  var tabs = ic => { var c = {}; KEYS.forEach(k => c[k] = (ic[k] || []).slice()); c.halo = []; return c; };
  var keep = ['calendar-05', 'calendar-06', 'calendar-arrow-left', 'calendar-arrow-right'];
  [].concat(VARIANTS2(), OPTIONS2(), FAMILIES31()).filter(ic => keep.includes(ic.name)).forEach(ic => I[ic.name] = tabs(ic));

  var cb = box(E, 5, F, F, R5), c10 = crossX(cb, 10), rings = [line(8, E, 8, 7), line(16, E, 16, 7)];
  var div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  var day = box(12.75, 13.25, 17.25, 17.75, 1.5);
  I['calendar-04'] = { stroke: [cb, div].concat(rings), fill: [cb], fillIn: [day], holes: [day], cut: [divCut], add: rings };

  // A clock the size Lucide uses, so its hands can be long enough to see; the calendar is cut back 2 clear of it.
  var cc = CLOCK_AT, ck = circle(cc, cc, CLOCK_R), pl = samples(ck), near = d => cutNear(d, pl, 4);
  var hands = poly([[cc, cc - CLOCK_R + 2.75], [cc, cc], [cc + CLOCK_R - 3.25, cc]], [0, 0.5, 0]), zone = circle(cc, cc, CLOCK_R + 2);
  var calParts = [cb, div].concat(rings).flatMap(near), ringsCut = rings.flatMap(near);
  // Solid: the divider stops short of the clock's clear zone instead of running into it (a wedge). Duotone: the tint
  // stops under the cut strokes' end caps, so none shows where the outline is gone.
  var divSolid = cutNear(divCut, samples(zone), 1.75), tintZone = circle(cc, cc, CLOCK_R + 3.5);
  I['calendar-clock'] = { stroke: calParts.concat([ck, hands]), fill: [cb], cut: divSolid, holes: [zone], add: ringsCut.concat([ck, hands]), tint: [cb], tintCut: [tintZone] };

  // The heart itself and the icons that drew their own copy of it. heart-off is made the way REDRAWS10 makes it.
  var h = heartP(), hb = bounds([h]), hc = shift(h, 0, fx(12 - (hb[1] + hb[3]) / 2));
  I['heart'] = { stroke: [hc] };
  I['heart-off#'] = offOf({ name: 'heart', stroke: [hc], fill: [hc] });
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  I['user-heart'] = badge([uh, uO], [uh, uC], shift(scD(h, 0.38, [12, 12]), 5.5, 5.5), circle(17.5, 17.5, 5.5));
  // heart-pulse: the round lobes come in closer at the pulse's height, so its ends stop 1 sooner on each side.
  var pulse = poly([[7.5, 11.5], [9, 11.5], [10.5, 9], [13, 14], [14.5, 11.5], [16.5, 11.5]], [0, 0.75, 0.75, 0.75, 0.75, 0]);
  I['heart-pulse'] = { stroke: [h, pulse], fill: [h], cut: [pulse] };
  var plus = MK.plus(12, 11.75); // half a unit lower, clear of the notch
  I['heart-plus'] = { stroke: [h].concat(plus), fill: [h], cut: plus };
  // Flame: a teardrop with a second, smaller tongue on the left, so it can't be read as a drop.
  I['flame'] = { stroke: [poly([[5.89, 12.28], [6.75, 5.75], [9.75, 9], [13.25, 2.5], [17.63, 11.25]], [0, 1, 2, 1, 0]) + arcSeg(12, 14.5, 6.5, 6.5, 330, 560) + ' Z'] };

  // Clock badges: the hands were an upright L (12 and 3 o'clock), which next to a minus read as the letters "L -"
  // (Laksh on clock-minus Solid). The hour hand now points to 8, away from the badge, so it reads as a clock.
  var ringO = arc(12, 12, 9, 9, 81.5, 368.5), hands8 = poly([[12, 7.5], [12, 12], [9.4, 13.5]], [0, 1, 0]);
  ['plus', 'minus', 'check', 'x'].forEach(k => I['clock-' + k] = mod([ringO, hands8], [ring9()], MK[k](18, 18), circle(18, 18, 5), { cut: [hands8] }));
  // file-clock: a clock drawn inside the page was too small to have hands. It is now a badge drawn like
  // calendar-clock's, at the bottom left (as Lucide has it), because the fold takes the top right and a badge at the
  // bottom right would leave the page only a sliver of its right edge. The page stops 2 clear of it.
  var fx0 = 8, fy0 = 16, fr = 5, fck = circle(fx0, fy0, fr), fpl = samples(fck);
  var fhands = poly([[fx0, fy0 - fr + 2.75], [fx0, fy0], [fx0 + fr - 3.25, fy0]], [0, 0.5, 0]), fzone = circle(fx0, fy0, fr + 2);
  var page = [docC(), docFold()].flatMap(d => cutNear(d, fpl, 4)), foldCut = poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0]);
  I['file-clock'] = { stroke: page.concat([fck, fhands]), fill: [docC()], cut: [foldCut], holes: [fzone], add: [fck, fhands], tint: [docC()], tintCut: [circle(fx0, fy0, fr + 3.5)] };

  // user-clock: a 3-unit ring with hands too small to see (Laksh). The clock is now a filled disc with the hands cut
  // out, like user-heart's filled heart, so it reads at 16px. The shoulders stop 2 clear of it; the head is untouched.
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  var uc = 17, ur = 5, uDisc = circle(uc, uc, ur), hw = 0.75;
  // the hands as a hole: an L outline wound the other way from the disc, so it stays open in every style
  var uHole = poly([[uc - hw, uc + hw], [uc + 2, uc + hw], [uc + 2, uc - hw], [uc + hw, uc - hw], [uc + hw, uc - 2.75], [uc - hw, uc - 2.75]], [0.55, 0.55, 0.55, 0, 0.55, 0.55], true);
  I['user-clock'] = badge([uh].concat(cutNear(uO, samples(uDisc), 3)), [uh, uC], uDisc + ' ' + uHole, circle(uc, uc, ur + 1));
  // file-zip: three dots and a ring read as a traffic light (Laksh: "no way to tell it's a zip file"). Now a zip:
  // teeth alternating down from the top edge, then the slider, filled.
  var teeth = [[8.5, 5], [10.5, 7], [8.5, 9], [10.5, 11]].map(p => dot(p[0], p[1])), slider = box(7.5, 13, 11.5, 17.5, 1.25);
  I['file-zip'] = Object.assign(inDoc(teeth), { fillIn: [slider], holes: [slider] });
  // globe Solid: the meridian was cut as tall as the globe, so its ends left a hair of black at the top and bottom
  // edge. The Solid cut now stops 1.75 inside the edge. Stroke is unchanged.
  var rg = circle(12, 12, 9);
  I['globe'] = { stroke: [rg, ellipse(12, 12, 4, 9), line(E, 12, F, 12)], fill: [rg], cut: [ellipse(12, 12, 4, 7.5), line(5, 12, 19, 12)] };
  // user-circle Solid: the shoulders' cut ended on the ring's centre line, leaving a black wedge at each end. It now
  // runs out through the edge. Stroke is unchanged.
  var shoulders = arc(12, 19.5, 6, 6, 187.2, 352.8);
  I['user-circle'] = { stroke: [ring9(), circle(12, 9.5, 3), shoulders], fill: [ring9()], holes: [circle(12, 9.5, 3)], cut: [arc(12, 19.5, 6, 6, 168, 372)] };
  // calendar-off Solid lost its top line: Solid marks stop 2.75 short of the slash on both sides (REDRAWS10), and the
  // slash crosses the line in the middle. Here the line runs on under the slash and on into the gap above it, which
  // leaves no sliver either way, so the calendar keeps its top line like the Stroke one does.
  var cal01 = REDRAWS3().find(ic => ic.name === 'calendar-01'), coff = offOf(cal01);
  coff.cut = [].concat(...cal01.cut.map(d => offTrim(d, p => offSide(p) <= 0 || offSide(p) >= 2)));
  I['calendar-off#'] = coff;

  // Category stays whatever the icon had (export/build.js keeps it).
  return finalize(I, 'Fix').map(ic => Object.assign(ic, { name: ic.name.replace('#', '') }));
}

if (typeof module !== 'undefined') module.exports = { REDRAWS12 };


