// v1.4 redraws (Claude): the icons from Laksh's review that still needed work after the first redraw pass.
// Needs squircle.js + snap.js + cats.js..cats21.js. Later REDRAWS win, so these replace REDRAWS3 where names overlap.
function REDRAWS4() {
  // charts: an axis makes the horizontal bars a chart (not a text-align icon); the funnel is a real funnel with two bands
  var fn = poly([[E, 4.5], [F, 4.5], [14.75, 19.5], [9.25, 19.5]], [2.5, 2.5, 2, 2], true), d1 = crossX(fn, 9.5), d2 = crossX(fn, 14.5);
  var charts = {
    'chart-bar': lines([line(E, 20.5, F, 20.5), line(7, 16.5, 7, 11), line(12, 16.5, 12, 4.5), line(17, 16.5, 17, 8.5)]),
    'chart-bar-horizontal': lines([line(4, E, 4, F), line(8, 7, 19, 7), line(8, 12, 14, 12), line(8, 17, 17, 17)]),
    'chart-funnel': { stroke: [fn, line(d1[0], 9.5, d1[1], 9.5), line(d2[0], 14.5, d2[1], 14.5)], fill: [fn], cut: [line(d1[0] + 2, 9.5, d1[1] - 2, 9.5), line(d2[0] + 2, 14.5, d2[1] - 2, 14.5)] },
  };
  // dna: two strands crossing twice, open at both ends, three rungs. atom: two orbits and a nucleus.
  var sA = 'M 18 3 C 18 6.28 6 8.72 6 12 C 6 15.28 18 17.72 18 21', o1 = rotD(ellipse(12, 12, 11.5, 4.5), 45), o2 = rotD(ellipse(12, 12, 11.5, 4.5), -45);
  var science = {
    'dna': lines([sA, mirD(sA), line(10, 4.5, 14, 4.5), line(9.5, 12, 14.5, 12), line(10, 19.5, 14, 19.5)]),
    'atom': { stroke: [o1, o2, dot(12, 12)], fill: [], add: [o1, o2], addFill: [circle(12, 12, 1.5)], tint: [] },
  };
  // bike: the frame sits above the wheels and lands on the rims; nothing runs through a wheel
  var wl = circle(6.25, 16.75, 3.25), wr = circle(17.75, 16.75, 3.25), tri = poly([[9.5, 8.5], [15.5, 8.5], [12, 15.5]], [1, 1, 1.25], true);
  var stay = poly([[8.34, 14.26], [10.05, 5.75], [7.8, 5.75]], [0, 1.25, 0]), fork = poly([[15.66, 14.26], [15.42, 5.75], [17.6, 5.75]], [0, 1.25, 0]);
  var bike = { 'bike': { stroke: [wl, wr, tri, stay, fork], fill: [wl, wr], holes: [circle(6.25, 16.75, 1.25), circle(17.75, 16.75, 1.25)], add: [tri, stay, fork], tint: [wl, wr] } };
  // paint-bucket: the fill-tool convention. A tipped bucket with its handle, the paint level inside and one drop.
  var pail = poly([[10.5, 4.5], [18, 12], [10.5, 19.5], [E, 12]], [1.5, 1.5, 2.5, 2.5], true), lv = crossX(pail, 13);
  var hdl = line(5.5, 3.5, 8.5, 6.5), surf = line(lv[0], 13, lv[1], 13);
  var drop = poly([[19.5, 14.75], [21.1, 18], [19.5, 20], [17.9, 18]], [0.6, 1.5, 1.6, 1.5], true);
  var design = { 'paint-bucket': { stroke: [pail, hdl, surf], fill: [pail], add: [hdl], cut: [line(lv[0] + 2, 13, lv[1] - 2, 13)], fillIn: [drop], addFillIn: [drop] } };
  // banknote: the two side marks are what make it money. truck: long box, sloped cab, wheels on the chassis line.
  var bn = box(E, 6, F, 18, 3.5), coin = circle(12, 12, 2);
  var w1 = circle(7.5, 17.5, 2), w2 = circle(17, 17.5, 2);
  var cargo = poly([[5.5, 17.5], [E, 17.5], [E, 5.5], [13.5, 5.5], [13.5, 17.5]], [0, 2, 2.5, 2.5, 0]), cab = poly([[13.5, 9.5], [17.5, 9.5], [F, 13], [F, 17.5], [19, 17.5]], [0, 1.5, 2, 2, 0]);
  var cargoC = poly([[E, 17.5], [E, 5.5], [13.5, 5.5], [13.5, 17.5]], [2, 2.5, 2.5, 0.5], true), cabC = poly([[13.5, 9.5], [17.5, 9.5], [F, 13], [F, 17.5], [13.5, 17.5]], [0.5, 1.5, 2, 2, 0.5], true);
  var commerce = {
    'banknote': { stroke: [bn, coin, dot(6.75, 12), dot(17.25, 12)], fill: [bn], cut: [coin], holes: [circle(6.75, 12, 1.1), circle(17.25, 12, 1.1)] },
    'truck': { stroke: [cargo, line(9.5, 17.5, 15, 17.5), cab, w1, w2], fill: [cargoC, cabC], halo: [w1, w2], addFill: [w1, w2], tint: [cargoC, cabC] },
  };
  // phone-off: the handset lies along the usual slash, so this one crosses the other way to stay visible
  var ph = poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true), sl = line(20, 4, 4, 20);
  var ui = { 'phone-off': { stroke: [ph, sl], fill: [ph], halo: [sl], add: [sl] } };
  // brain: the second take reads better, so it becomes the main one. neural-network-02: pulled inside the live area.
  var ai2 = AI2(), take = n => ai2.filter(i => i.name === n)[0];
  var brain = Object.assign({}, take('brain-02'), { name: 'brain' }), nn = Object.assign({}, take('neural-network-02'));
  KEYS.forEach(k => nn[k] = nn[k].map(d => scD(d, 0.94)));
  nn.vb = nn.vb.map(v => fx(12 + (v - 12) * 0.94));
  return [].concat(finalize(charts, 'Charts'), finalize(science, 'Education & Science'), finalize(design, 'Design'),
    finalize(commerce, 'Commerce'), finalize(ui, 'Interface 2'), [brain, nn]);
}

if (typeof module !== 'undefined') module.exports = { REDRAWS4 };
