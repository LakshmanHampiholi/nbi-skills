// v1.3 review batch: Arrows, Time & Weather, Communication, Development.
// Needs squircle.js + snap.js + cats.js..cats18.js.
function ARROWS3() {
  var I = {};
  var ra = 330 * Math.PI / 180, rEnd = [12 + 8.5 * Math.cos(ra), 12 + 8.5 * Math.sin(ra)], rt = [-Math.sin(ra), Math.cos(ra)];
  I['rotate-cw'] = lines([arc(12, 12, 8.5, 8.5, 25, 330), head(add(rEnd, mul(rt, 0.75)), rt, 3.75)]);
  var right = [line(7.5, 12, 16, 12), chev([[12.5, 8.5], [16, 12], [12.5, 15.5]])];
  I['arrow-circle-left'] = inRing(right.map(mirD));
  I['arrow-circle-down'] = inRing([line(12, 7.5, 12, 16), chev([[8.5, 12.5], [12, 16], [15.5, 12.5]])]);
  I['arrow-down-up'] = lines([line(7, 4, 7, 20), chev([[3.5, 16.5], [7, 20], [10.5, 16.5]]), line(17, 20, 17, 4), chev([[13.5, 7.5], [17, 4], [20.5, 7.5]])]);
  var horizontal = [line(3, 12, 21, 12), chev([[7.5, 7.5], [3, 12], [7.5, 16.5]]), chev([[16.5, 7.5], [21, 12], [16.5, 16.5]])];
  I['move-horizontal'] = lines(horizontal);
  I['move-vertical'] = lines(horizontal.map(d => rotD(d, 90)));
  return finalize(I, 'Arrows');
}

function WEATHER2() {
  var I = {};
  var cu = cloudAt(0, -3.5, 1), rain = [line(8, 19.5, 8, 21), line(16, 19.5, 16, 21)];
  I['cloud-drizzle'] = { stroke: [cu].concat(rain), fill: [cu], add: rain };
  var smallCloud = cloudAt(6, 8, 0.66), moon = crescent([7.5, 7.5], 4.5, [10.25, 5], 3.75);
  I['cloud-moon'] = { stroke: [moon, smallCloud] };
  var disc = circle(12, 12, 3.75), spots = [0, 45, 90, 135, 180, 225, 270, 315].map(a => polar([12, 12], 8.75, a));
  I['sun-dim'] = { stroke: [disc], fill: [disc], fillIn: spots.map(p => circle(p[0], p[1], 1)), addFillIn: spots.map(p => circle(p[0], p[1], 1)) };
  return finalize(I, 'Time & Weather');
}

function COMM3() {
  var I = {};
  var limbs = [poly([[5, 8.5], [12, 10.5], [19, 8.5]], [0, 2, 0]), line(12, 10.5, 12, 14), poly([[7, 21], [12, 14], [17, 21]], [0, 1.5, 0])];
  I['accessibility'] = { stroke: limbs, fill: [], fillIn: [circle(12, 4, 1.5)], add: limbs, addFillIn: [circle(12, 4, 1.5)], tint: [] };
  var uh = circle(10, 7, 4), uO = poly([[3.5, 21], [3.5, 15], [11, 15]], [0, 5, 0]), uC = poly([[3.5, 21], [3.5, 15], [16.5, 15], [16.5, 21]], [0, 5, 5, 0], true);
  var lens = circle(17.5, 16.5, 3), handle = line(...toward([17.5, 16.5], [21, 20.5], 3), 21, 20.5);
  I['user-search'] = mod([uh, uO], [uh, uC], [lens, handle], circle(17.5, 16.5, 5.5));
  return finalize(I, 'Communication');
}

function DEV2() {
  var I = {};
  var nodes = [node(6, 5.5), node(18, 5.5), node(12, 18.5)], links = [poly([[6, 7.75], [6, 12], [18, 12], [18, 7.75]], [0, 3, 3, 0]), line(12, 12, 12, 16.25)];
  I['git-fork'] = { stroke: nodes.concat(links), fill: nodes, add: links };
  var paren = poly([[6, 3.5], [3, 7], [3, 17], [6, 20.5]], [0, 4, 4, 0]), x = [line(9, 8, 15, 16), line(15, 8, 9, 16)];
  I['variable'] = lines([paren, mirD(paren)].concat(x));
  var root = box(9, 3, 15, 8, 1.5), leaves = [box(3, 16, 9, 21, 1.5), box(15, 16, 21, 21, 1.5)], branches = [line(12, 8, 12, 12), poly([[6, 16], [6, 12], [18, 12], [18, 16]], [0, 2, 2, 0])];
  I['sitemap'] = { stroke: [root].concat(leaves, branches), fill: [root].concat(leaves), add: branches };
  return finalize(I, 'Development');
}

if (typeof module !== 'undefined') module.exports = { ARROWS3, WEATHER2, COMM3, DEV2 };
