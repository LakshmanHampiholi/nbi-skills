// Layout category (2026-10-07): splits, panels, galleries and object alignment. Needs squircle.js + cats.js..cats25.js.
function LAYOUT() {
  var I = {}, fr = frame();
  I['columns-2'] = { stroke: [fr, vline(12)], fill: [fr], cut: [vcut(12)] };
  I['rows-2'] = { stroke: [fr, hline(12)], fill: [fr], cut: [hcut(12)] };
  I['grid-2x2'] = { stroke: [fr, vline(12), hline(12)], fill: [fr], cut: [vcut(12), hcut(12)] };
  I['panels-left-bottom'] = { stroke: [fr, vline(9.5), line(9.5, 15, F, 15)], fill: [fr], cut: [vcut(9.5), line(9.5, 15, 19, 15)] };
  I['panels-right-bottom'] = { stroke: [fr, vline(14.5), line(E, 15, 14.5, 15)], fill: [fr], cut: [vcut(14.5), line(5, 15, 14.5, 15)] };
  // Sidebars with a chevron in the main area: it points at the sidebar to close it, away to open it.
  var side = function (x, c) { var ch = chev(c); return { stroke: [fr, vline(x), ch], fill: [fr], cut: [vcut(x), ch] }; };
  I['panel-left-close'] = side(9.5, [[16.5, 9.5], [14, 12], [16.5, 14.5]]);
  I['panel-left-open'] = side(9.5, [[14, 9.5], [16.5, 12], [14, 14.5]]);
  I['panel-right-close'] = side(14.5, [[7.5, 9.5], [10, 12], [7.5, 14.5]]);
  I['panel-right-open'] = side(14.5, [[10, 9.5], [7.5, 12], [10, 14.5]]);
  I['layout-panel-top'] = { stroke: [box(E, E, F, 10.5, 1.75), box(E, 13.5, 10.5, F, 1.75), box(13.5, 13.5, F, F, 1.75)] };
  I['layout-panel-left'] = { stroke: [box(E, E, 10.5, F, 1.75), box(13.5, E, F, 10.5, 1.75), box(13.5, 13.5, F, F, 1.75)] };
  var q = function (d) { return rotD(d, 90); };
  var gb = box(7.5, 4, 16.5, 20, 3), gl = [line(E, 7.5, E, 16.5), line(F, 7.5, F, 16.5)];
  I['gallery-horizontal'] = { stroke: [gb].concat(gl), fill: [gb], add: gl };
  I['gallery-vertical'] = { stroke: [q(gb)].concat(gl.map(q)), fill: [q(gb)], add: gl.map(q) };
  var tb = box(E, E, F, 14, 3.5), td = [line(5, 19, 7, 19), line(11, 19, 13, 19), line(17, 19, 19, 19)];
  I['gallery-thumbnails'] = { stroke: [tb].concat(td), fill: [tb], add: td };
  var cn = poly([[E, 7.5], [E, E], [7.5, E]], [0, 2.5, 0]), corners = [cn, rotD(cn, 90), rotD(cn, 180), rotD(cn, 270)], mid = box(8.5, 9.5, 15.5, 14.5, 1.25);
  I['fullscreen'] = { stroke: corners.concat([mid]), fill: [mid], add: corners };
  I['dock'] = inFrame([line(8, 16.5, 16, 16.5)]);
  // Object alignment: a guide line and two bars. The bars are the Solid body, the guide stays a stroke.
  var ab = [box(7.5, 6, F, 10, 1.75), box(7.5, 14, 15.5, 18, 1.75)], al = [line(E, E, E, F)];
  var cb = [box(4, 6, 20, 10, 1.75), box(7, 14, 17, 18, 1.75)], cl = [line(12, E, 12, 6), line(12, 10, 12, 14), line(12, 18, 12, F)];
  var obj = function (bars, guide, t) { return { stroke: guide.concat(bars).map(t), fill: bars.map(t), add: guide.map(t) }; }, same = function (d) { return d; };
  I['align-start-vertical'] = obj(ab, al, same);
  I['align-center-vertical'] = obj(cb, cl, same);
  I['align-end-vertical'] = obj(ab, al, mirD);
  I['align-start-horizontal'] = obj(ab, al, q);
  I['align-center-horizontal'] = obj(cb, cl, q);
  I['align-end-horizontal'] = obj(ab, al, function (d) { return rotD(d, -90); });
  return finalize(I, 'Layout');
}

if (typeof module !== 'undefined') module.exports = { LAYOUT };
