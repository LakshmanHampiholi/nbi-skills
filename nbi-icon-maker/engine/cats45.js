// 2026-10-22: icons a browser needs that the library didn't have (client brief: a browser's sidebar, tabs, split view,
// capture and downloads). Library names here; the client's file names are mapped in export/client-browser.js.
// Needs squircle.js + snap.js + cats.js..cats44.js.

function BROWSER45() {
  var Lt = {}, Es = {}, Dv = {};
  var fr = box(E, E, F, F, R5), vx = x => { var h = crossY(fr, x); return line(x, h[0], x, h[1]); }, hy = y => { var w = crossX(fr, y); return line(w[0], y, w[1], y); };
  // Split view, on the frame. split-horizontal: two panes side by side; split-vertical: one above the other.
  Lt['split-horizontal'] = { stroke: [fr, vx(12)], fill: [fr], cut: [line(12, E + 2, 12, F - 2)] };
  Lt['split-vertical'] = { stroke: [fr, hy(12)], fill: [fr], cut: [line(E + 2, 12, F - 2, 12)] };
  // split-left / split-right: the side that has focus is solid (a half of the window, its corners the frame's own)
  var halfL = poly([[E, E], [12, E], [12, F], [E, F]], [R5, 0, 0, R5], true), halfR = poly([[12, E], [F, E], [F, F], [12, F]], [0, R5, R5, 0], true);
  Lt['split-left'] = { stroke: [fr, vx(12)], fillIn: [halfL], addFillIn: [halfL], fill: [fr], holes: [box(13.75, 4.75, 19.25, 19.25, 3.25)] };
  Lt['split-right'] = { stroke: [fr, vx(12)], fillIn: [halfR], addFillIn: [halfR], fill: [fr], holes: [box(4.75, 4.75, 10.25, 19.25, 3.25)] };
  // unsplit: the panes closing up on the middle
  var inL = chev([[7, 9], [10, 12], [7, 15]], 1.5), inR = chev([[17, 9], [14, 12], [17, 15]], 1.5);
  Lt['unsplit'] = { stroke: [fr, inL, inR], fill: [fr], cut: [inL, inR] };
  // flip-horizontal / flip-vertical: two mirrored triangles pointing at a dashed axis (the convention in every editor)
  var triL = poly([[E, 4.5], [9, 12], [E, 19.5]], [1, 0.75, 1], true), triR = mirD(triL);
  var axis = [line(12, E, 12, 5), line(12, 8, 12, 10), line(12, 13, 12, 16), line(12, 19, 12, F)];
  Lt['flip-horizontal'] = { stroke: [triL, triR].concat(axis), fill: [triL, triR], add: axis };
  var rot = d => rotD(d, 90);
  Lt['flip-vertical'] = { stroke: [triL, triR].concat(axis).map(rot), fill: [triL, triR].map(rot), add: axis.map(rot) };
  // keyboard-02: two rows of keys and a space bar (the library's keyboard, with one row and a line under it, read as a face)
  var kb = box(E, 5.5, F, 18.5, 3.5), keys = [7, 10.33, 13.67, 17].map(x => dot(x, 9.25)).concat([7, 10.33, 13.67, 17].map(x => dot(x, 12.25))), space = line(8.5, 15.25, 15.5, 15.25);
  Lt['keyboard-02'] = { stroke: [kb, space].concat(keys), fill: [kb], cut: [space], holes: [7, 10.33, 13.67, 17].flatMap(x => [circle(x, 9.25, 1.1), circle(x, 12.25, 1.1)]) };
  // app-window: a window with its toolbar (Peek's floating window)
  Lt['app-window'] = { stroke: [fr, hy(8.5)], fill: [fr], cut: [line(E + 2, 8.5, F - 2, 8.5)] };

  // tab-plus: a browser window, its toolbar across the top, with a plus on the page: attach a tab
  var tw = box(E, E, F, F, R5), twx = crossX(tw, 8), tp = [line(12, 11.5, 12, 17.5), line(9, 14.5, 15, 14.5)];
  Es['tab-plus'] = { stroke: [tw, line(twx[0], 8, twx[1], 8)].concat(tp), fill: [tw], cut: [line(E + 2, 8, F - 2, 8)].concat(tp) };
  // pin-02 / pin-off: an upright pushpin: a cap bar, the body tapering down to a flared base, the needle below
  // (pairs with pin-off; the library's pin leans, so a slash would line up with it)
  var cap = line(8, 4, 16, 4), body = poly([[9.5, 4], [9.5, 9.5], [6.5, 14.5], [17.5, 14.5], [14.5, 9.5], [14.5, 4]], [0, 1.5, 1.5, 1.5, 1.5, 0]);
  var bodyC = poly([[9.5, 4], [9.5, 9.5], [6.5, 14.5], [17.5, 14.5], [14.5, 9.5], [14.5, 4]], [0, 1.5, 1.5, 1.5, 1.5, 0], true), needle = line(12, 14.5, 12, 20.5);
  Es['pin-02'] = { stroke: [cap, body, needle], fill: [bodyC], add: [cap, needle] };
  // pin-off is made the way every -off icon is now (cats37 offOf): full size, slash corner to corner, a gap above it;
  // named with a # so finalize leaves the slash where offOf put it, then renamed
  var Of = { 'pin-off#': offOf(Object.assign({ name: 'pin-02' }, Es['pin-02'])) };
  // dot: a filled dot (a space, a status)
  Es['dot'] = { stroke: [], fillIn: [circle(12, 12, 4)], addFillIn: [circle(12, 12, 4)], fill: [] };
  // grain: a scatter of dots, the noise texture
  var grains = [[7, 7], [12.5, 5.5], [17.5, 8], [5.5, 12.5], [11, 11], [16, 13.5], [8, 17], [13, 18.5], [18.5, 18]];
  Es['grain'] = { stroke: grains.map(p => dot(p[0], p[1])), fill: [], add: grains.map(p => dot(p[0], p[1])) };

  // capture-portrait: a capture frame, upright
  var cp = [chev([[6, 8], [6, E], [10, E]], 3), chev([[14, E], [18, E], [18, 8]], 3), chev([[18, 16], [18, F], [14, F]], 3), chev([[10, F], [6, F], [6, 16]], 3)];
  Dv['capture-portrait'] = { stroke: cp, fill: [], add: cp, tint: [] };
  // download-check: the download tray with a tick where the arrow was (download finished)
  var tray = poly([[E, 15], [E, F], [F, F], [F, 15]], [0, 4, 4, 0]), tick = poly([[7.5, 9], [11, 12.5], [16.5, 7]], [0, 1, 0]);
  Dv['download-check'] = { stroke: [tray, tick], fill: [], add: [tray, tick], tint: [] };

  return finalize(Lt, 'Layout').concat(finalize(Es, 'Essentials'), finalize(Of, 'Essentials').map(ic => Object.assign(ic, { name: ic.name.replace('#', '') })), finalize(Dv, 'Devices & Media'));
}

// 2026-10-22, Laksh: book-open's bottom read weird (closed pages rounded into a knob at the spine); he sketched the shape
// he wants, drawn here.
function REDRAWS15() {
  var I = {};
  // From Laksh's sketch: the page tops run from high outer corners down to the spine, the outer edges splay a little
  // wider toward the bottom, and each bottom edge rises over the page and dips back down into the spine.
  // Points read off the sketch (overlaid at its own scale): spine 6.7 to 19.7, top corners at 4.65, bottom corners level
  // with the spine's foot, a hump at 17.8 over each page.
  var P = [[12, 6.7], [8, 5.15], [4.1, 4.65], [3.3, 12], [3, 19.7], [7.9, 17.8], [12, 19.7]];
  var pg = poly(P, [0, 8, 1, 10, 0.75, 4, 0]), pgC = poly(P, [0.5, 8, 1, 10, 0.75, 4, 0.5], true);
  I['book-open'] = { stroke: [pg, mirD(pg), line(12, 6.7, 12, 19.7)], fill: [pgC, mirD(pgC)], cut: [line(12, 8.7, 12, 17.7)] };
  return finalize(I, 'Fix');
}
