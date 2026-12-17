// 2026-10-16: from the Solid/Duotone study (docs/research/solid-duotone-study.md), the parts Laksh approved.
// Needs squircle.js + snap.js + cats.js..cats40.js.

// `thin` parts are drawn at 1.5 in every style (export/build.js). They stay in `stroke` so finalize() centres on them.
KEYS.push('thin');

function REDRAWS13() {
  var I = {};

  // Calendars. A filled calendar read as a TV. Solid now fills only the header band, the part that says calendar, and
  // keeps the page as an outline with its details; Duotone tints only the band. Stroke is unchanged.
  var head = poly([[E, 10], [E, 5], [F, 5], [F, 10]], [0, R5, R5, 0], true), isDiv = d => /^M [\d.]+ 10 L [\d.]+ 10$/.test(d);
  var band = ic => {
    var c = {}; KEYS.forEach(k => c[k] = []);
    c.stroke = ic.stroke.slice(); c.fill = [head]; c.tint = [head];
    c.add = ic.stroke.filter(d => !isDiv(d) && !(ic.fillIn || []).includes(d));
    c.fillIn = (ic.fillIn || []).slice(); c.addFillIn = c.fillIn.slice();
    return c;
  };
  var cals = {};
  [].concat(REDRAWS3(), REDRAWS12()).filter(ic => /^calendar-/.test(ic.name)).forEach(ic => cals[ic.name] = ic);
  ['calendar-01', 'calendar-02', 'calendar-03', 'calendar-04', 'calendar-05', 'calendar-06', 'calendar-check', 'calendar-plus',
    'calendar-minus', 'calendar-x', 'calendar-arrow-left', 'calendar-arrow-right'].forEach(n => { if (!cals[n]) throw new Error('REDRAWS13: no ' + n); I[n] = band(cals[n]); });
  // calendar-03 has no divider, so its first line sat right under the band; in Solid both lines move down 1.5.
  I['calendar-03'].add = I['calendar-03'].add.map(d => /^M [\d.]+ (12|16) L/.test(d) ? shift(d, 0, 1.5) : d);
  // calendar-off: the -off cut (REDRAWS10) on the new calendar. The band runs on under the slash.
  I['calendar-off#'] = offOf(Object.assign(band(cals['calendar-01']), { name: 'calendar-01' }));

  // Clock badges at 1.5, as outlines in every style: at 2px the hands closed up into a blob ("a slanted mini heart").
  var clock = (cx, cy, r) => ({ ring: circle(cx, cy, r), hands: poly([[cx, cy - r + 2], [cx, cy], [cx + r - 2.75, cy]], [0, 0.5, 0]) });
  var cb = box(E, 5, F, F, R5), rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(E + 0.5, 10, F - 0.5, 10);
  var k1 = clock(16.25, 16.25, 4.75), z1 = circle(16.25, 16.25, 6.5), near1 = d => cutNear(d, samples(k1.ring), 3.75);
  var calBody = [cb].concat(rings).flatMap(near1), divCut = near1(div);
  I['calendar-clock'] = { stroke: calBody.concat(divCut, [k1.ring, k1.hands]), thin: [k1.ring, k1.hands], fill: [head], add: calBody, holes: [z1], tint: [head], tintCut: [z1] };

  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  var k2 = clock(17, 16.75, 4.25), z2 = circle(17, 16.75, 6.25);
  I['user-clock'] = { stroke: [uh].concat(cutNear(uO, samples(k2.ring), 3.75), [k2.ring, k2.hands]), thin: [k2.ring, k2.hands], fill: [uh, uC], holes: [z2], tint: [uh, uC], tintCut: [z2] };

  var k3 = clock(8, 16, 4.75), z3 = circle(8, 16, 6.5);
  var page = [docC(), docFold()].flatMap(d => cutNear(d, samples(k3.ring), 3.75));
  I['file-clock'] = { stroke: page.concat([k3.ring, k3.hands]), thin: [k3.ring, k3.hands], fill: [docC()], cut: [poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0])], holes: [z3], tint: [docC()], tintCut: [z3] };

  // Globe Solid: the meridian and the equator are cut right through the rim (they stopped just short of it and left a
  // hair of black). Stroke is unchanged.
  var rg = circle(12, 12, 9);
  I['globe'] = { stroke: [rg, ellipse(12, 12, 4, 9), line(E, 12, F, 12)], fill: [rg], cut: [ellipse(12, 12, 4, 10.75), line(0.5, 12, 23.5, 12)] };

  // file-zip: people look for the word ZIP. The page is cut short above it and the letters take the bottom.
  var pg = poly([[5, 10.5], [5, E], [14, E], [19, 8], [19, 10.5]], [0, 3, 1.5, 1.5, 0]), pgC = poly([[5, 10.5], [5, E], [14, E], [19, 8], [19, 10.5]], [0, 3, 1.5, 1.5, 0], true);
  var Z = poly([[3, 14], [7, 14], [3, 20.5], [7, 20.5]], [0, 0.5, 0.5, 0]), Ii = line(11, 14, 11, 20.5), Pp = poly([[15, 20.5], [15, 14], [F, 14], [F, 18.25], [15, 18.25]], [0, 0.5, 2.25, 2.25, 0]);
  I['file-zip'] = { stroke: [pg, docFold(), Z, Ii, Pp], fill: [pgC], cut: [poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0])], add: [Z, Ii, Pp], tint: [pgC] };

  // Image badges: with the badge at the bottom right the mountain was cut short and floated like a chart line (Laksh:
  // "a graph, a dot and a plus"). The badge now takes the sun's place at the top right; the frame's bottom and the
  // whole mountain stay, so it is still a picture.
  var imO = poly([[13, E], [E, E], [E, F], [F, F], [F, 13]], [0, R5, R5, R5, 0]), fr = frame();
  var ml = crossX(fr, 16.5)[0], mr = crossX(fr, 17)[1], mount = poly([[ml, 16.5], [8, 11.5], [12, 15], [15.5, 12], [mr, 17]], [0, 2, 2, 2, 0]);
  var zi = circle(18, 6, 5);
  ['plus', 'minus', 'check', 'x'].forEach(k => {
    var m = MK[k](18, 6);
    I['image-' + k] = { stroke: [imO, mount].concat(m), fill: [fr], cut: [mount], holes: [zi], add: m, tint: [fr], tintCut: [zi] };
  });

  return finalize(I, 'Fix').map(ic => Object.assign(ic, { name: ic.name.replace('#', '') }));
}

if (typeof module !== 'undefined') module.exports = { REDRAWS13 };
