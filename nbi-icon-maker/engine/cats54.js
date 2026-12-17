// 2026-11-05, batch 1 of the next 200 (review/2026-11-05/next-200.md): interface parts and communication. Names on that list that we
// already draw under another name (panel-left = layout-panel-left, select = square-dashed, spinner = loader, radio-button = circle-dot,
// sticker = sticky-note, carousel = gallery-horizontal...) are left for search words instead. Needs squircle.js + snap.js + cats.js..cats53.js.
function DAY54() {
  var I = {}, L = {}, D = {}, C = {}, fr = frame();

  // Layout
  // resize: the grip in a text box's corner, two parallel strokes clear of the frame.
  var grip = [line(9.5, 17.5, 17.5, 9.5), line(14.5, 17.5, 17.5, 14.5)];
  L['resize'] = inFrame(grip);
  // aspect-ratio: a wide frame with two crop corners.
  var wide = box(E, 5, F, 19, 4), crops = [poly([[7, 11.5], [7, 9], [9.5, 9]], [0, 1, 0]), poly([[17, 12.5], [17, 15], [14.5, 15]], [0, 1, 0])];
  L['aspect-ratio'] = { stroke: [wide].concat(crops), fill: [wide], cut: crops };
  // tabs: the open tab runs into the page; the rest of the bar sits behind it.
  var ty = crossX(fr, 9)[1], tab = poly([[11, E], [11, 9], [ty, 9]], [0, 1.5, 0]);
  L['tabs'] = { stroke: [fr, tab], fill: [fr], cut: [poly([[11, 5], [11, 9], [ty - 2, 9]], [0, 1.5, 0])] };
  // modal: a dialog in the middle of the screen.
  var dlg = box(7, 8, 17, 16, 2);
  L['modal'] = { stroke: [fr, dlg], fill: [fr], cut: [dlg] };

  // Interface
  // drag-drop: the corners of a drop zone, and the pointer carrying something in.
  var zone = [poly([[E, 7.5], [E, E], [7.5, E]], [0, 2.5, 0]), poly([[16.5, E], [F, E], [F, 7.5]], [0, 2.5, 0]), poly([[E, 16.5], [E, F], [7.5, F]], [0, 2.5, 0]), line(10.5, E, 13.5, E), line(E, 10.5, E, 13.5)];
  var ptr = poly([[10.5, 10.5], [F, 14.5], [16.5, 16.5], [14.5, F]], [1, 1, 0.75, 1], true);
  I['drag-drop'] = { stroke: zone.concat([ptr]), fill: [ptr], add: zone, tint: [ptr] };
  // timeline: three events on one line.
  var ev = [5, 12, 19], tl = ev.map(function (y) { return circle(6, y, 2); }).concat([line(6, 7, 6, 10), line(6, 14, 6, 17), line(11.5, 5, F, 5), line(11.5, 12, 17.5, 12), line(11.5, 19, F, 19)]);
  I['timeline'] = lines(tl);
  // pagination: back, two pages, forward.
  I['pagination'] = lines([chev([[6.5, 9], [3.5, 12], [6.5, 15]], 1.25), chev([[17.5, 9], [20.5, 12], [17.5, 15]], 1.25), dot(10, 12), dot(14, 12)]);
  // search-bar: a field with the lens and a line of text.
  var field = box(E, 7, F, 17, 5), lens = [circle(8.5, 11.5, 2.25), line(10.09, 13.09, 11.5, 14.5), line(14.5, 12, 17.5, 12)];
  I['search-bar'] = { stroke: [field].concat(lens), fill: [field], cut: lens };
  // list-video: a playlist.
  var rows = [line(E, 6, F, 6), line(E, 12, 11, 12), line(E, 18, 11, 18)], play = poly([[14.5, 11.5], [20.5, 15.5], [14.5, 19.5]], [1, 1.25, 1], true);
  I['list-video'] = { stroke: rows.concat([play]), fill: [play], add: rows, tint: [play] };
  // badge-info: the badge rosette with an i.
  var ros = [], rr = [];
  for (var k = 0; k < 16; k++) { var a = (-90 + k * 22.5) * Math.PI / 180, rad = k % 2 ? 8 : 9.5; ros.push([12 + rad * Math.cos(a), 12 + rad * Math.sin(a)]); rr.push(1.5); }
  var rosP = poly(ros, rr, true);
  I['badge-info'] = { stroke: [rosP, line(12, 11, 12, 15.5), dot(12, 8)], fill: [rosP], cut: [line(12, 11, 12, 15.5)], holes: [circle(12, 8, 1.25)] };

  // Devices
  // touchpad: the pad and its two buttons.
  var pad = box(E, 5, F, 19, 4), px = crossX(pad, 14.5);
  D['touchpad'] = { stroke: [pad, line(px[0], 14.5, px[1], 14.5), line(12, 14.5, 12, 19)], fill: [pad], cut: [line(px[0] + 2, 14.5, px[1] - 2, 14.5), line(12, 14.5, 12, 17)] };
  // vibrate: a phone between two zigzags.
  var body = box(8.5, 3.5, 15.5, 20.5, 3), zig = poly([[5, 8], [3, 10], [5, 12], [3, 14], [5, 16]], [0, 0.75, 0.75, 0.75, 0]);
  D['vibrate'] = { stroke: [body, zig, mirD(zig)], fill: [body], add: [zig, mirD(zig)] };

  // Communication
  var mailO = poly([[F, 12], [F, 5], [E, 5], [E, 19], [12.5, 19]], [0, R5, R5, R5, 0]), mailC = box(E, 5, F, 19, R5), flap = poly([[7, 9.5], [12, 13], [17, 9.5]], [0, 2.5, 0]);
  C['mail-search'] = mod([mailO, flap], [mailC], [circle(17.25, 17.25, 2.25), line(18.85, 18.85, 20.5, 20.5)], circle(18, 18, 5), { cut: [flap] });
  C['mail-warning'] = mod([mailO, flap], [mailC], [line(18, 14.75, 18, 17.75), dot(18, 20.75)], circle(18, 18, 5), { cut: [flap] });
  // mails: a second envelope behind the first.
  var front = box(E, 7.5, 17.5, F, 4), ff = poly([[6.5, 11.5], [10.25, 14.25], [14, 11.5]], [0, 2, 0]), back = poly([[7.5, 7.5], [7.5, 4], [F, 4], [F, 16.5], [17.5, 16.5]], [0, 3, 4, 4, 0]);
  C['mails'] = { stroke: [front, ff, back], fill: [front], cut: [ff], add: [back], tint: [front] };
  var ph = scD(poly([[4, 3.5], [9, 3.5], [10.5, 8.5], [8, 10], [14, 16], [15.5, 13.5], [20.5, 15], [20.5, 20.5], [4, 20.5]], [2, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 10], true), 0.78, [4, 20.5]);
  var phoneWith = function (m) { return { stroke: [ph].concat(m), fill: [ph], add: m }; };
  C['phone-missed'] = phoneWith([line(15, 4, 20, 9), line(20, 4, 15, 9)]);
  C['phone-forwarded'] = phoneWith([line(14, 6.5, 20, 6.5), chev([[17.5, 4], [20, 6.5], [17.5, 9]], 1)]);
  C['phone-plus'] = phoneWith([line(17.25, 3.75, 17.25, 9.25), line(14.5, 6.5, 20, 6.5)]);
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true), bubO = poly([[11.5, 4], [E, 4], [E, 20.5], [9.5, 17], [F, 17], [F, 12]], [0, R5, 1, 2, R5, 0]);
  var reply = [chev([[10, 7], [7.5, 9.5], [10, 12]], 1), 'M 7.5 9.5 L 13 9.5' + arcSeg(13, 13, 3.5, 3.5, -90, 0)];
  C['message-reply'] = { stroke: [bub].concat(reply), fill: [bub], cut: reply };
  // message-star: a star inside the bubble came out cramped, so it is the corner badge, filled like the dot on bell-dot.
  C['message-star'] = badge([bubO], [bub], star(18, 6.25, 5, 3.75, 1.75, 0.5, 0.35), circle(18, 6, 5));
  C['message-search'] = mod([bubO], [bub], [circle(17.25, 5.75, 2.25), line(18.85, 7.35, 20.5, 9)], circle(18, 6, 5));
  // notification-badge: an app tile with its unread dot.
  var tileO = poly([[12, E], [E, E], [E, F], [F, F], [F, 12]], [0, R5, R5, R5, 0]);
  C['notification-badge'] = badge([tileO], [fr], circle(18, 6, 3), circle(18, 6, 5));

  return finalize(L, 'Layout').concat(finalize(I, 'Interface 2'), finalize(D, 'Devices & Media'), finalize(C, 'Communication'));
}
if (typeof module !== 'undefined') module.exports = { DAY54 };
