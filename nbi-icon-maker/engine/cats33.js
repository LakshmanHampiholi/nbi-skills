// 2026-10-08: dashboard batch. The things an agent reaches for when it builds an admin screen:
// table controls, form controls, chart types, billing and people states. Needs squircle.js + cats.js..cats32.js.
function DASH33() {
  var out = [], put = function (I, cat) { out = out.concat(finalize(I, cat)); };
  // Sorting, filtering, lists.
  var U = {}, L = {};
  U['sort-asc'] = lines([line(6.5, 20, 6.5, 4.5), chev([[3.25, 7.75], [6.5, 4.5], [9.75, 7.75]]), line(13.5, 6, 16, 6), line(13.5, 12, 18.5, 12), line(13.5, 18, 21, 18)]);
  U['sort-desc'] = lines([line(6.5, 4, 6.5, 19.5), chev([[3.25, 16.25], [6.5, 19.5], [9.75, 16.25]]), line(13.5, 6, 21, 6), line(13.5, 12, 18.5, 12), line(13.5, 18, 16, 18)]);
  // The house funnel (same points as `filter`), scaled down and moved up-left to leave room for the mark.
  var fn = shift(scD(poly([[E, 4], [F, 4], [14, 12.5], [14, 18.5], [10, F], [10, 12.5]], [2.5, 2.5, 2, 1.5, 1.5, 2], true), 0.82), -1.5, -1.5);
  var fx = [line(17, 15.5, 21, 19.5), line(21, 15.5, 17, 19.5)], fp = [line(19, 15.25, 19, 19.75), line(16.75, 17.5, 21, 17.5)];
  U['filter-x'] = { stroke: [fn].concat(fx), fill: [fn], add: fx };
  U['filter-plus'] = { stroke: [fn].concat(fp), fill: [fn], add: fp };
  put(U, 'Dashboard');
  var tb = box(3.5, 4, 9.5, 10, 1.75), tl = [line(13.5, 7, 21, 7), poly([[3.5, 17], [5.75, 19.25], [9.75, 14.75]], [0, 1.25, 0]), line(13.5, 17, 21, 17)];
  L['list-todo'] = { stroke: [tb].concat(tl), fill: [tb], add: tl };
  L['list-tree'] = lines([line(8.5, 6, 21, 6), line(13.5, 12, 21, 12), line(13.5, 18, 21, 18), poly([[4, 5], [4, 18], [9.5, 18]], [0, 2.5, 0]), line(4, 12, 9.5, 12)]);
  put(L, 'Dashboard');
  // Form controls.
  var T = {}, field = box(E, 6.5, F, 17.5, 4), track = box(E, 8.5, F, 15.5, 3.5), bar = line(6.5, 12, 12.5, 12);
  var dd = [chev([[13.75, 10.75], [16, 13], [18.25, 10.75]], 1), line(6.5, 12, 10.5, 12)];
  T['dropdown'] = { stroke: [field].concat(dd), fill: [field], cut: dd };
  T['progress-bar'] = { stroke: [track, bar], fill: [track], cut: [bar] };
  var tip = poly([[E, 4.5], [F, 4.5], [F, 16], [14.5, 16], [12, 19], [9.5, 16], [E, 16]], [3.5, 3.5, 3.5, 0.75, 1, 0.75, 3.5], true), tipL = line(8, 10.25, 16, 10.25);
  T['tooltip'] = { stroke: [tip, tipL], fill: [tip], cut: [tipL] };
  put(T, 'System');
  var G = {}, gb = [box(E, E, 10.5, 10.5, 1.75), box(13.5, E, F, 10.5, 1.75), box(E, 13.5, 10.5, F, 1.75)], gp = [line(17.25, 14.25, 17.25, 20.25), line(14.25, 17.25, 20.25, 17.25)];
  G['grid-plus'] = { stroke: gb.concat(gp), fill: gb, add: gp };
  put(G, 'Dashboard');
  var A = {}, car = poly([[12, 7], [18, 15.5], [6, 15.5]], [0.75, 0.75, 0.75], true);
  [['up', 0], ['right', 90], ['down', 180], ['left', 270]].forEach(function (d) { A['caret-' + d[0]] = { stroke: [rotD(car, d[1])] }; });
  put(A, 'Arrows');
  // Chart types.
  var C = {};
  C['chart-bar-stacked'] = lines([line(5, 20, 5, 15.5), line(5, 11.5, 5, 9.5), line(12, 20, 12, 13), line(12, 9, 12, 4), line(19, 20, 19, 16.5), line(19, 12.5, 19, 8.5)]);
  C['chart-combo'] = lines([line(5.5, 20, 5.5, 16), line(12, 20, 12, 14), line(18.5, 20, 18.5, 12.5), poly([[E, 10], [8.5, 6.5], [14, 9], [F, 4]], [0, 1.25, 1.25, 0])]);
  var pc = [12, 12.75], ring5 = function (rs, r) { return poly([-90, -18, 54, 126, 198].map(function (a, i) { return polar(pc, rs[i], a); }), r, true); };
  var ro = ring5([9, 9, 9, 9, 9], 1.5), ri = ring5([5, 3, 4.5, 2.5, 4.5], 0.75);
  C['chart-radar'] = { stroke: [ro, ri], fill: [ro], cut: [ri] };
  C['chart-bubble'] = { stroke: [circle(8, 15, 4.25), circle(17, 7.5, 3), circle(18.25, 18, 2.25)] };
  C['chart-histogram'] = lines([[4, 17.5], [8, 13], [12, 6], [16, 11], [20, 16.5]].map(function (b) { return line(b[0], 20, b[0], b[1]); }));
  C['chart-waterfall'] = lines([line(4.5, 20, 4.5, 15.5), line(9.5, 15.5, 9.5, 10.5), line(14.5, 10.5, 14.5, 13.5), line(19.5, 13.5, 19.5, 5)]);
  C['sparkline'] = lines([poly([[E, 15.5], [7.5, 10.5], [11.5, 14], [16.25, 7.75]], [0, 1.25, 1.25, 0]), dot(19.5, 5.5)]);
  C['podium'] = { stroke: [poly([[E, 20.5], [E, 13.5], [9, 13.5], [9, 7.5], [15, 7.5], [15, 16], [F, 16], [F, 20.5]], [1.5, 1.5, 0, 1.5, 1.5, 0, 1.5, 1.5], true)] };
  put(C, 'Dashboard');
  // Time.
  var cb = box(E, 5, F, F, R5), c10 = crossX(cb, 10), rings = [line(8, E, 8, 7), line(16, E, 16, 7)], div = line(c10[0], 10, c10[1], 10), divCut = line(c10[0] + 2, 10, c10[1] - 2, 10);
  var calO = poly([[F, 10], [F, 5], [E, 5], [E, F], [10, F]], [0, R5, R5, R5, 0]), ck = circle(17.5, 17.5, 3.5), hands = poly([[17.5, 15.75], [17.5, 17.5], [18.75, 18.25]], [0, 0.5, 0]);
  put({ 'calendar-clock': { stroke: [calO, div, ck, hands].concat(rings), fill: [cb], cut: [divCut], holes: [circle(17.5, 17.5, 5.5)], halo: rings, add: rings.concat([ck, hands]) } }, 'Communication');
  put({ 'file-clock': inDoc([circle(12, 14.75, 3), poly([[12, 13.25], [12, 14.75], [13.2, 15.45]], [0, 0.5, 0])]) }, 'Files & Editing');
  // Billing states.
  var cO = poly([[F, 12], [F, 5], [E, 5], [E, 19], [12.5, 19]], [0, 4, 4, 4, 0]), cC = box(E, 5, F, 19, 4), cy = crossX(cC, 9.5), stripe = line(cy[0], 9.5, cy[1], 9.5), sCut = { cut: [line(cy[0] + 2, 9.5, cy[1] - 2, 9.5)] };
  var card = function (m) { return mod([cO, stripe], [cC], m, circle(18, 18, 5), sCut); };
  put({ 'credit-card-check': card(MK.check(18, 18)), 'credit-card-x': card(MK.x(18, 18)), 'credit-card-minus': card(MK.minus(18, 18)) }, 'Dashboard');
  // People and conversations.
  var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
  var fr = frame(), head = circle(12, 10, 2.75), sh = poly([[7.5, F], [7.5, 17.5], [16.5, 17.5], [16.5, F]], [0, 3, 3, 0]);
  put({ 'user-clock': mod([uh, uO], [uh, uC], [circle(18, 18, 3), poly([[18, 16.5], [18, 18], [19.1, 18.65]], [0, 0.5, 0])], circle(18, 18, 5)),
        'contact': { stroke: [fr, head, sh], fill: [fr], holes: [circle(12, 10, 2.75)], cut: [poly([[7.5, 19], [7.5, 17.5], [16.5, 17.5], [16.5, 19]], [0, 3, 3, 0])] } }, 'Communication');
  var front = poly([[E, 9.5], [14, 9.5], [14, 18], [7.5, 18], [E, 21]], [3.5, 3.5, 3.5, 1.5, 1], true), back = poly([[8.5, 5.5], [8.5, E], [F, E], [F, 12.5], [18, 12.5]], [0, 2.5, 3.5, 3.5, 0]);
  put({ 'messages': { stroke: [front, back], fill: [box(8.5, E, F, 12.5, 3.5)], halo: [front], addFill: [front] } }, 'Communication');
  var band = arc(12, 12.5, 8.5, 8.5, 180, 360), cupL = box(E, 11.5, 8, 18.5, 2.5), cupR = box(16, 11.5, F, 18.5, 2.5), boom = poly([[18.5, 18.5], [18.5, 21], [12.5, 21]], [0, 2.5, 0]);
  put({ 'headset': { stroke: [band, cupL, cupR, boom], fill: [cupL, cupR], add: [band, boom] } }, 'Devices & Media');
  // Compare, and stock.
  var pan = function (x) { return 'M ' + (x - 2.75) + ' 13' + arcSeg(x, 13, 2.75, 2.75, 180, 0) + ' Z'; }, rig = [line(12, 4.5, 12, 20), line(8, 20, 16, 20), line(5.75, 7.5, 18.25, 7.5), line(5.75, 7.5, 5.75, 13), line(18.25, 7.5, 18.25, 13)];
  put({ 'scale': { stroke: rig.concat([pan(5.75), pan(18.25)]), fill: [pan(5.75), pan(18.25)], add: rig } }, 'Commerce');
  put({ 'boxes': { stroke: [box(8.25, 3.5, 15.75, 10.5, 1.75), box(E, 13.5, 10.5, 20.5, 1.75), box(13.5, 13.5, F, 20.5, 1.75)] } }, 'Development');
  return out;
}

if (typeof module !== 'undefined') module.exports = { DASH33 };
