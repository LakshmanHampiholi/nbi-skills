// Review corrections, 2026-10-04. Original names remain stable; all geometry uses the engine.
function REDRAWS3() {
  var I = {}, CAT = {};
  var put = (name, cat, ic) => { I[name] = ic; CAT[name] = cat; };
  // Separated chart marks retain 2px+ clear space at full stroke weight.
  put('chart-bar', 'Dashboard', lines([line(5, 21, 5, 13), line(12, 21, 12, 3), line(19, 21, 19, 8)]));
  put('chart-bar-horizontal', 'Charts', lines([line(3, 5, 15, 5), line(3, 12, 21, 12), line(3, 19, 10, 19)]));
  put('chart-funnel', 'Charts', lines([line(3, 5, 21, 5), line(6, 12, 18, 12), line(9, 19, 15, 19)]));
  var pie = 'M ' + P([10.5, 13.5]) + ' L ' + P([18, 13.5]) + arcSeg(10.5, 13.5, 7.5, 7.5, 0, 270) + ' Z';
  var wedge = 'M ' + P([14.5, 9.5]) + ' L ' + P([14.5, 3]) + arcSeg(14.5, 9.5, 6.5, 6.5, 270, 360) + ' Z';
  put('chart-pie', 'Dashboard', { stroke: [pie, wedge], tint: [wedge] });
  var dots = [[8, 15], [12, 8], [16, 13], [20, 5]].map(p => circle(p[0], p[1], 1));
  put('chart-scatter', 'Charts', { stroke: [axes()], fill: [], add: [axes()], fillIn: dots, addFillIn: dots, tint: [] });
  var target = arc(12, 12, 8.5, 8.5, -18, 288), aim = line(12, 12, 20.5, 3.5), arrow = chev([[15.5, 3.5], [20.5, 3.5], [20.5, 8.5]], 1);
  put('goal', 'Charts', { stroke: [target, circle(12, 12, 3.75), aim, arrow], fill: [], under: [target, circle(12, 12, 3.75)], halo: [aim, arrow], add: [aim, arrow], tint: [] });
  var wheels = [circle(6.5, 17, 3.5), circle(17.5, 17, 3.5)];
  var bikeFrame = poly([[6.5, 17], [10, 9], [14, 17], [6.5, 17]], [0, .5, .5, 0]);
  var fork = poly([[14, 17], [16, 5], [19, 5]], [0, 1, 0]), seat = line(8, 9, 12, 9);
  put('bike', 'Travel, Nature & Sport', { stroke: wheels.concat([bikeFrame, fork, seat]), fill: [], under: wheels, halo: [bikeFrame, fork], add: [bikeFrame, fork, seat], tint: [] });
  var cup = poly([[7, 4], [17, 4], [17, 14], [7, 14]], [1, 1, 5, 5], true);
  var handles = [poly([[7, 6], [3, 6], [3, 11], [crossX(cup, 11)[0], 11]], [0, 1.5, 2, 0])]; handles.push(mirD(handles[0]));
  var stand = [line(12, 14, 12, 21), line(8, 21, 16, 21)];
  put('trophy', 'Commerce', { stroke: [cup].concat(handles, stand), fill: [cup], add: handles.concat(stand) });
  var orbits = [-40, 40].map(a => rotD(ellipse(12, 12, 9, 3.25), a)), nucleus = circle(12, 12, .8);
  put('atom', 'Education & Science', { stroke: orbits, fill: [], under: [orbits[0]], halo: [orbits[1]], add: [orbits[1]], fillIn: [nucleus], addFillIn: [nucleus], tint: [] });
  var strand = poly([[6, 3], [6, 7], [18, 17], [18, 21]], [0, 4, 4, 0]), other = mirD(strand);
  var rungs = [5, 19].map(y => line(crossX(strand, y)[0], y, crossX(other, y)[0], y));
  put('dna', 'Education & Science', { stroke: [strand, other].concat(rungs), fill: [], under: [strand], halo: [other], add: [other].concat(rungs), tint: [] });
  var lobe = poly([[10, 3], [5, 3], [5, 7], [3, 7], [3, 16], [6, 16], [6, 21], [10, 21]], [2, 2.5, 1, 2, 4, 1, 2, 2], true);
  var fold = poly([[10, 12], [7, 12], [7, 9]], [0, 1.5, 0]), folds = [fold, flipD(mirD(fold))];
  put('brain', 'AI', { stroke: [lobe, mirD(lobe)].concat(folds), fill: [lobe, mirD(lobe)], cut: folds });
  var board = box(4, 12, 20, 21, 3), clap = rotD(box(4, 5.5, 20, 9.5, 1.5), -8, [4, 9.5]);
  var bands = [line(8, 5.5, 10, 9.5), line(14, 5.5, 16, 9.5)].map(d => rotD(d, -8, [4, 9.5])), hinge = line(4, 9.5, 4, 15);
  put('clapperboard', 'Games & Entertainment', { stroke: [board, clap, hinge].concat(bands), fill: [board, clap], cut: bands, add: [hinge] });
  var carton = poly([[5, 11], [19, 11], [17, 21], [7, 21]], [1, 1, 2.5, 2.5], true);
  var kernels = poly([[5, 11], [3.5, 8], [7.2, 5.5], [7, 3], [11, 3], [12, 5], [14, 2.8], [18, 3.8], [17.3, 6], [21, 7], [19, 11]], [0, 2.5, 1, 2, 2, 1, 2, 2, 1, 2.5, 0]);
  var stripes = [line(9.5, 15, 10, 18), line(14.5, 15, 14, 18)];
  put('popcorn', 'Games & Entertainment', { stroke: [carton, kernels].concat(stripes), fill: [carton, kernels + ' Z'], cut: stripes });
  var roof = poly([[3, 8], [12, 3], [21, 8]], [0, 1.5, 0]), pillars = [5, 12, 19].map(x => line(x, 12, x, 17));
  put('bank', 'Commerce', lines([roof, line(3, 21, 21, 21)].concat(pillars)));
  var note = box(3, 5, 21, 19, 3.5), coin = circle(12, 12, 3);
  put('banknote', 'Commerce', { stroke: [note, coin], fill: [note], holes: [coin] });
  var basket = poly([[3, 9], [21, 9], [18, 21], [6, 21]], [1.5, 1.5, 3, 3], true);
  var handle = poly([[6, 9], [9, 3], [15, 3], [18, 9]], [0, 2.5, 2.5, 0]), ribs = [line(9, 13, 9.5, 17), line(15, 13, 14.5, 17)];
  put('basket', 'Commerce', { stroke: [basket, handle].concat(ribs), fill: [basket], add: [handle], cut: ribs });
  var cargo = box(3, 4, 14, 16, 2), cab = poly([[14, 9], [18, 9], [21, 13], [21, 16], [14, 16]], [0, 1.25, 1, 1, 0]), tires = [circle(6.5, 19, 2), circle(18, 19, 2)];
  put('truck', 'Commerce', { stroke: [cargo, cab].concat(tires), fill: [cargo, cab + ' Z'], halo: tires, addFill: tires, tint: [cargo] });
  // The five draft icons reviewed by Claude.
  var pig = poly([[4, 10], [6, 6], [14, 6], [17, 4], [17, 8], [21, 9], [21, 14], [18, 15], [17, 20], [14, 20], [14, 17], [9, 17], [9, 20], [6, 20], [6, 16], [3, 14]], [2.5, 3, 1, .7, 1, 1.5, 1.5, 1.5, 1, 1, .5, .5, 1, 1, 1.5, 2.5], true), slot = line(8, 10, 11.5, 10);
  put('piggy-bank', 'Commerce', { stroke: [pig, slot, dot(16.5, 10.5)], fill: [pig], cut: [slot], holes: [circle(16.5, 10.5, 1.25)] });
  var bag = box(5, 7, 19, 19, 3.5), grip = poly([[9, 7], [9, 3], [15, 3], [15, 7]], [0, 1.5, 1.5, 0]), feet = [line(8, 19, 8, 21), line(16, 19, 16, 21)], zip = line(12, 11, 12, 15);
  put('luggage', 'Places', { stroke: [bag, grip, zip].concat(feet), fill: [bag], cut: [zip], add: [grip].concat(feet) });
  var teeth = [line(10.5, 11, 12, 11), line(12, 14, 13.5, 14)], pull = box(10.5, 17, 13.5, 19.5, .75);
  put('file-zip', 'Files & Editing', inDoc(teeth.concat([pull])));
  var cells = [8.5, 13.5].flatMap(x => [11.5, 16].map(y => box(x, y, x + 2, y + 2, .35))), sheet = inDoc([]);
  sheet.fillIn = cells; sheet.holes = cells;
  put('file-spreadsheet', 'Files & Editing', sheet);
  var pail = poly([[4, 11], [11, 4], [18, 11], [11, 19]], [1.5, 1.5, 1, 3], true), bail = poly([[6, 9], [3, 6], [6, 3], [10, 7]], [0, 2, 2, 0]);
  var drip = poly([[19, 15], [21, 18], [21, 20.5], [17, 20.5], [17, 18]], [.6, 1, 1.5, 1.5, 1], true);
  put('paint-bucket', 'Design', { stroke: [pail, bail, drip], fill: [pail, drip], add: [bail] });
  // Calendars: Solid has integral binding tabs, not floating rings with halos.
  var saveRule = RULE, calendars = build(VARIANTS.E).filter(ic => /^calendar-0/.test(ic.name)); RULE = saveRule;
  calendars = calendars.concat(COMM().filter(ic => /^calendar-/.test(ic.name)), COMM2().filter(ic => /^calendar-/.test(ic.name)));
  calendars.forEach(ic => {
    var copy = {}; KEYS.forEach(k => copy[k] = (ic[k] || []).slice()); copy.halo = [];
    if (ic.name === 'calendar-02') {
      var old = copy.stroke[2], small = box(13, 13.5, 17, 17.5, 1);
      ['stroke', 'cut'].forEach(k => copy[k] = copy[k].map(d => d === old ? small : d));
    }
    put(ic.name, 'Communication', copy);
  });
  var out = finalize(I, 'redraw'); out.forEach(ic => ic.cat = CAT[ic.name]); return out;
}
if (typeof module !== 'undefined') module.exports = { REDRAWS3 };
