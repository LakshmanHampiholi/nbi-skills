// v1.5 audit fixes (Claude), from Laksh's review of the live site. Needs squircle.js + snap.js + cats.js..cats22.js.

// "-off" icons, one rule for all of them: the slash crosses the visual centre of the object (its stroke centroid, not its
// bounding box) and always pokes out past it. Objects wider than 15px are scaled down so the slash can overhang.
var centroid = function (ds) { var sx = 0, sy = 0, L = 0;
  ds.forEach(function (d) { var p = samples(d); for (var i = 1; i < p.length; i++) { var l = len(sub(p[i], p[i - 1])); sx += (p[i][0] + p[i - 1][0]) / 2 * l; sy += (p[i][1] + p[i - 1][1]) / 2 * l; L += l; } });
  return [sx / L, sy / L]; };
function centreOff(ic) {
  var slashDir = function (d) { var m = /^M (-?[\d.]+) (-?[\d.]+) L (-?[\d.]+) (-?[\d.]+)$/.exec(d); if (!m) return 0;
    var dx = m[3] - m[1], dy = m[4] - m[2]; return Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.01 && Math.abs(dx) >= 13 ? (dx * dy > 0 ? 1 : -1) : 0; };
  var sl = ic.stroke.filter(function (d) { return slashDir(d); })[0]; if (!sl) return;
  var dir = slashDir(sl), keys = KEYS.filter(function (k) { return ic[k]; }), base = ic.stroke.filter(function (d) { return d !== sl; });
  var b = bounds(base), w = Math.max(b[2] - b[0], b[3] - b[1]) + 2, k = w > 15 ? 15 / w : 1, c0 = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
  if (k < 1) keys.forEach(function (key) { ic[key] = ic[key].map(function (d) { return d === sl ? d : scD(d, k, c0); }); });
  var c = centroid(ic.stroke.filter(function (d) { return d !== sl; })), h = 8.25, nsl = line(c[0] - h, c[1] - dir * h, c[0] + h, c[1] + dir * h);
  keys.forEach(function (key) { ic[key] = ic[key].map(function (d) { return d === sl ? nsl : d; }); });
}
var finalizeBase = finalize;
finalize = function (I, cat) { Object.keys(I).forEach(function (n) { if (/-off$/.test(n)) centreOff(I[n]); }); return finalizeBase(I, cat); };

// New names from the audit.
function AUDIT() {
  var wl = circle(6.25, 16.75, 3.25), wr = circle(17.75, 16.75, 3.25), tri = poly([[9.5, 8.5], [15.5, 8.5], [12, 15.5]], [1, 1, 1.25], true);
  var stay = poly([[8.34, 14.26], [10.05, 5.75], [7.8, 5.75]], [0, 1.25, 0]), fork = poly([[15.66, 14.26], [15.42, 5.75], [17.6, 5.75]], [0, 1.25, 0]);
  return finalize({ 'bike-02': { stroke: [wl, wr, tri, stay, fork], fill: [wl, wr], holes: [circle(6.25, 16.75, 1.25), circle(17.75, 16.75, 1.25)], add: [tri, stay, fork], tint: [wl, wr] } }, 'Travel, Nature & Sport');
}

function REDRAWS5() {
  // bell-ring: the ringing marks follow the bell's dome, so both tips sit the same distance from it
  var bellC = poly([[5, 17.5], [7, 15], [7, 4.5], [17, 4.5], [17, 15], [19, 17.5]], [1.25, 2.5, 5, 5, 2.5, 1.25], true), clap = line(10.5, 20.5, 13.5, 20.5);
  var rings = [arc(12, 9.5, 9, 9, 188, 224), arc(12, 9.5, 9, 9, 352, 316)];
  var alerts = { 'bell-ring': { stroke: [bellC, clap].concat(rings), fill: [bellC], add: [clap].concat(rings) } };
  // goal: an arrow landed in the bullseye. Both rings open where the shaft passes, so nothing crosses.
  var gOut = arc(11, 13, 8, 8, -15, 285), gIn = arc(11, 13, 4, 4, -15, 285), shaft = line(20, 4, 11.25, 12.75);
  var charts = { 'goal': lines([gOut, gIn, shaft]) };
  // carts: the plus and the check sit above a lower basket, clear of every other stroke
  var cHandle = poly([[E, 8], [5.25, 8], [7.4, 16.25]], [0, 1, 0]), cBasket = poly([[6, 11], [20, 11], [18.1, 16.25], [7.4, 16.25]], [1, 1.5, 1.5, 1], true);
  var cWheels = [circle(8.75, 19.75, 1.25), circle(16.75, 19.75, 1.25)];
  var cartWith = function (marks) { return { stroke: [cHandle, cBasket].concat(cWheels, marks), fill: [cBasket], add: [cHandle].concat(marks), addFill: cWheels, tint: [cBasket] }; };
  // fuel: pump on a base line, a display line, and a hose that loops round to the nozzle
  var pumpO = poly([[4.5, F], [4.5, E], [13.5, E], [13.5, F]], [0, 2.5, 2.5, 0]), pumpC = poly([[4.5, F], [4.5, E], [13.5, E], [13.5, F]], [0.5, 2.5, 2.5, 0.5], true);
  var hose = poly([[13.5, 13], [16.5, 13], [16.5, 17.25], [20.5, 17.25], [20.5, 8.5], [17.75, 5.75]], [0, 1.5, 1.75, 1.75, 2, 0]);
  var commerce = {
    'cart-plus': cartWith([line(13.5, 3.25, 13.5, 7.75), line(11.25, 5.5, 15.75, 5.5)]),
    'cart-check': cartWith([poly([[11, 5.5], [12.75, 7.25], [16.25, 3.5]], [0, 1, 0])]),
  };
  var travel = { 'fuel': { stroke: [pumpO, line(E, F, 15, F), line(4.5, 9, 13.5, 9), hose], fill: [pumpC], cut: [line(6.5, 9, 11.5, 9)], add: [line(E, F, 15, F), hose] } };
  // backpack: an arched pack with a grab loop, a zip and a front pocket (it used to read as a building)
  var pack = poly([[5, F], [5, 5.75], [19, 5.75], [19, F]], [2.5, 6.5, 6.5, 2.5], true), loop = arc(12, 5.75, 2.5, 2.5, 180, 360);
  var pocket = poly([[8.5, F], [8.5, 15], [15.5, 15], [15.5, F]], [0, 2, 2, 0]), zip = line(9, 10.5, 15, 10.5);
  var science = { 'backpack': { stroke: [pack, loop, pocket, zip], fill: [pack], add: [loop], cut: [poly([[8.5, 19], [8.5, 15], [15.5, 15], [15.5, 19]], [0, 2, 2, 0]), zip] } };
  // files: the lock sits inside the page (no open edge next to it); the zip is a dotted track ending in a ring pull
  var lockB = box(8.75, 12.75, 15.25, 17.75, 1.5), shackle = poly([[10.25, 12.75], [10.25, 11.25], [13.75, 11.25], [13.75, 12.75]], [0, 1.75, 1.75, 0]);
  var dia = poly([[12, 3.5], [21, 9], [12, 14.5], [E, 9]], [2.5, 3, 2.5, 3], true), under = poly([[E, 14], [12, 19.5], [21, 14]], [0, 2.5, 0]);
  var files = {
    'file-lock': inDoc([lockB, shackle]),
    'file-zip': inDoc([dot(10.5, 9.5), dot(10.5, 12.5), circle(10.5, 16.25, 1.75)]),
    'layers': { stroke: [dia, under], fill: [dia], add: [under] },
  };
  // wine: a real glass with wine in it. utensils: fork and knife the same height.
  var bowl = poly([[7, 3.5], [17, 3.5], [16.25, 10.25], [12, 13.75], [7.75, 10.25]], [1.25, 1.25, 4, 3, 4], true), wl2 = crossX(bowl, 7.75);
  var stem = [line(12, 13.75, 12, 20.5), line(8.5, 20.5, 15.5, 20.5)];
  var food = { 'wine': { stroke: [bowl, line(wl2[0], 7.75, wl2[1], 7.75)].concat(stem), fill: [bowl], cut: [line(wl2[0] + 2, 7.75, wl2[1] - 2, 7.75)], add: stem } };
  var tines = [poly([[5.5, E], [5.5, 8], [11.5, 8], [11.5, E]], [0, 3, 3, 0]), line(8.5, E, 8.5, F)];
  var knife = [poly([[17.5, E], [14.5, 7], [14.5, 12.5], [17.5, 12.5]], [0, 3, 1.5, 0]), line(17.5, E, 17.5, F)];
  var places = { 'utensils': lines(tines.concat(knife)) };
  // traffic-light: three lights as dots with air between them, on a pole
  var housing = box(7.5, E, 16.5, 17.5, 4.5), lightsAt = [6.75, 10.25, 13.75];
  var mobility = { 'traffic-light': { stroke: [housing, line(12, 17.5, 12, F)].concat(lightsAt.map(function (y) { return dot(12, y); })), fill: [housing], add: [line(12, 17.5, 12, F)], holes: lightsAt.map(function (y) { return circle(12, y, 1.2); }) } };
  // brush: a flat paintbrush (handle, ferrule, bristles). screwdriver: fat handle, thin shaft, flat tip.
  var bHandle = poly([[10.25, 8.5], [10.25, E], [13.75, E], [13.75, 8.5]], [0, 1.75, 1.75, 0]), bHandleC = poly([[10.25, 8.5], [10.25, E], [13.75, E], [13.75, 8.5]], [0.5, 1.75, 1.75, 0.5], true);
  var ferrule = box(6, 8.5, 18, 12.5, 1.5), bristles = poly([[7, 12.5], [7, F], [17, F], [17, 12.5]], [0, 1, 1, 0]), bristlesC = poly([[7, 12.5], [17, 12.5], [17, F], [7, F]], [0.5, 0.5, 1, 1], true);
  var hairs = [line(10.4, F, 10.4, 17.25), line(13.6, F, 13.6, 17.25)];
  var blade = poly([[10.6, 17.5], [13.4, 17.5], [13.4, 21.25], [10.6, 21.25]], [0.4, 0.4, 0.8, 0.8], true);
  var sd = [box(8.5, 2.5, 15.5, 11.5, 3.25), line(12, 5.5, 12, 8.5), line(12, 11.5, 12, 17.75), blade].map(function (d) { return scD(rotD(d, 45), 0.9); });
  var tools = {
    'brush': { stroke: [bHandle, ferrule, bristles].concat(hairs), fill: [bHandleC, ferrule, bristlesC], cut: [line(10.4, 19.5, 10.4, 17.25), line(13.6, 19.5, 13.6, 17.25)] },
    'screwdriver': { stroke: [sd[0], sd[1], sd[2]], fillIn: [sd[3]], fill: [sd[0]], cut: [sd[1]], add: [sd[2]], addFillIn: [sd[3]] },
  };
  // star-half: the filled half now runs from the top tip to the bottom notch
  var so = [], k;
  for (k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? 5.25 : 10; so.push([12 + rad * Math.cos(a), 12.5 + rad * Math.sin(a)]); }
  var starP = star(12, 12.5, 5, 10, 5.25, 1.25, 1), half = poly([[12, 3.6], so[9], so[8], so[7], so[6], so[5]], [0, 1, 1.25, 1, 1.25, 0], true);
  var social = { 'star-half': { stroke: [starP], fillIn: [half], fill: [], add: [starP], addFillIn: [half], tint: [] } };
  // bike: Laksh prefers the original, so it comes back (the newer one lives on as bike-02)
  var oldBike = TRAVEL().filter(function (i) { return i.name === 'bike'; });
  return [].concat(finalize(alerts, 'Alerts & Status'), finalize(charts, 'Charts'), finalize(commerce, 'Commerce'), finalize(travel, 'Travel, Nature & Sport'),
    finalize(science, 'Education & Science'), finalize(files, 'Files & Editing'), finalize(food, 'Food'), finalize(places, 'Places'), finalize(mobility, 'Mobility & Buildings'),
    finalize(tools, 'Tools'), finalize(social, 'Social'), oldBike);
}

if (typeof module !== 'undefined') module.exports = { AUDIT, REDRAWS5 };
