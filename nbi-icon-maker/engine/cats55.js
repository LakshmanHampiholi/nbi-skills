// 2026-11-05, batch 2 of the next 200: files, folders and data. Batch 1 (cats54.js) was approved as drawn.
// Needs squircle.js + snap.js + cats.js..cats54.js.
function DAY55() {
  var F2 = {}, D = {};
  var fO = poly([[F, 13], [F, 6.5], [10.75, 6.5], [8.75, 4], [E, 4], [E, 20], [13, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);
  var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);

  // folders: a second folder behind the first; its edges land on the front one.
  var front = poly([[E, F], [E, 8], [7.5, 8], [9.5, 10.5], [17.5, 10.5], [17.5, F]], [4, 2.5, 1.25, 1.25, 3, 4], true);
  var back = poly([[6.5, 8], [6.5, 4], [11, 4], [13, 6.5], [F, 6.5], [F, 17.5], [17.5, 17.5]], [0, 2.5, 1.25, 1.25, 3, 4, 0]);
  F2['folders'] = { stroke: [front, back], fill: [front], add: [back], tint: [front] };
  F2['folder-star'] = badge([fO], [fC], star(18, 18.25, 5, 3.75, 1.75, 0.5, 0.35), circle(18, 18, 5));
  var fimg = [poly([[7.5, 16.5], [10.5, 13], [13, 15.5], [14.75, 13.75], [16.5, 15.5]], [0, 1.25, 1.25, 1.25, 0]), dot(15, 10.5)];
  F2['folder-image'] = { stroke: [fC].concat(fimg), fill: [fC], cut: [fimg[0]], holes: [circle(15, 10.5, 1.25)] };
  // images: a second picture behind the first.
  var pic = box(E, 7.5, 17.5, F, 3.5), picBack = poly([[7, 7.5], [7, 4], [F, 4], [F, 17.5], [17.5, 17.5]], [0, 3, 3.5, 3.5, 0]);
  var picM = [poly([[6, 18], [9, 14.5], [11.5, 17], [12.75, 15.75], [14.5, 17.5]], [0, 1.25, 1.25, 1.25, 0]), dot(13, 11.5)];
  F2['images'] = { stroke: [pic, picBack].concat(picM), fill: [pic], add: [picBack], cut: [picM[0]], holes: [circle(13, 11.5, 1.25)], tint: [pic] };
  // clipboard-list: the house clipboard with two checklist rows.
  var clip = box(9, E, 15, 7, 1.5), brd = poly([[9, 5], [5, 5], [5, F], [19, F], [19, 5], [15, 5]], [0, 4, 4, 4, 4, 0]);
  var rows = [dot(9, 11.5), line(12, 11.5, 15.5, 11.5), dot(9, 16), line(12, 16, 15.5, 16)];
  F2['clipboard-list'] = { stroke: [brd, clip].concat(rows), fill: [box(5, 5, 19, F, 4)], cut: [rows[1], rows[3]], holes: [circle(9, 11.5, 1.25), circle(9, 16, 1.25)], halo: [clip], addFill: [clip] };
  // book-bookmark: the house book with a ribbon hanging from the top edge.
  var bk = box(5, E, 19, F, 3), ribbon = poly([[12, E], [12, 10.5], [14, 9], [16, 10.5], [16, E]], [0, 0.75, 0.5, 0.75, 0]);
  F2['book-bookmark'] = { stroke: [bk, line(5, 17, 19, 17), line(8.5, E, 8.5, 17), ribbon], fill: [bk], cut: [line(7, 17, 17, 17), line(8.5, 5, 8.5, 17)], holes: [poly([[12, E], [12, 10.5], [14, 9], [16, 10.5], [16, E]], [0, 0.75, 0.5, 0.75, 0], true)] };
  // archive: the house box with what goes in, comes out, or is gone.
  var lid = box(E, 4, F, 9, 2), body = function (c) { return poly([[5, 9], [5, F], [19, F], [19, 9]], [0, 4, 4, 0], c); };
  var arch = function (m) { return { stroke: [lid, body(false)].concat(m), fill: [lid, body(true)], cut: m }; };
  var down = [line(12, 12, 12, 17.5), chev([[9.75, 15.25], [12, 17.5], [14.25, 15.25]], 1)];
  F2['archive-arrow-down'] = arch(down);
  F2['archive-arrow-up'] = arch([line(12, 12.5, 12, 18), chev([[9.75, 14.75], [12, 12.5], [14.25, 14.75]], 1)]);
  F2['archive-x'] = arch([line(9.75, 12.75, 14.25, 17.25), line(14.25, 12.75, 9.75, 17.25)]);
  // files with a mark on the page
  F2['file-star'] = inDoc([star(12, 14.75, 5, 4, 1.9, 0.6, 0.4)]);
  // file-user: the shoulders stand on the page's bottom edge; floating under the head they read as a frown.
  F2['file-user'] = inDoc([circle(12, 11.5, 2.25), 'M 7.5 21' + arcSeg(12, 21, 4.5, 4, 180, 360)]);
  F2['file-signature'] = inDoc([poly([[7.5, 17], [9.5, 13.5], [11, 17], [12.5, 14.5], [14, 16.5], [16.5, 16.5]], [0, 1, 1, 1, 1, 0])]);

  // Data
  // regex: an asterisk and a block, the way every editor marks a pattern.
  var ast = [line(16.5, 3, 16.5, 13), line(12.17, 5.5, 20.83, 10.5), line(20.83, 5.5, 12.17, 10.5)], blk = box(4, 15, 9, 20, 1.5);
  D['regex'] = { stroke: ast.concat([blk]), fill: [blk], add: ast, tint: [] };
  // function: an italic f.
  D['function'] = lines([poly([[19, 4], [15.5, 4], [9.5, 20], [5, 20]], [0, 3, 3, 0]), line(9.5, 10.5, 16.5, 10.5)]);
  // markdown: M and a down arrow in a wide frame.
  var md = box(E, 5, F, 19, 4), mk = [poly([[5.75, 15], [5.75, 9], [8, 12], [10.25, 9], [10.25, 15]], [0, 0.75, 0.75, 0.75, 0]), line(16.25, 9, 16.25, 15), chev([[14.25, 13], [16.25, 15], [18.25, 13]], 1)];
  D['markdown'] = { stroke: [md].concat(mk), fill: [md], cut: mk };
  // database with a corner mark: the outline stops short of the badge, the middle seam too.
  var dbC = 'M 4 6 L 4 18' + arcSeg(12, 18, 8, 3, 180, 0) + ' L 20 6' + arcSeg(12, 6, 8, 3, 0, -180) + ' Z';
  var dbO = [ellipse(12, 6, 8, 3), 'M 20 6 L 20 12.5', 'M 4 6 L 4 18' + arcSeg(12, 18, 8, 3, 180, 100), arc(12, 12, 8, 3, 85, 180)];
  var dbMod = function (m) { return mod(dbO, [dbC], m, circle(18, 18, 5), { cut: [arc(12, 12, 8, 3, 85, 180), arc(12, 6, 8, 3, 15, 165)] }); };
  D['database-search'] = dbMod([circle(17.25, 17.25, 2.25), line(18.85, 18.85, 20.5, 20.5)]);
  D['database-import'] = dbMod([line(18, 14.75, 18, 20.75), chev([[15.75, 18.5], [18, 20.75], [20.25, 18.5]], 1)]);
  D['database-export'] = dbMod([line(18, 15.25, 18, 21), chev([[15.75, 17.5], [18, 15.25], [20.25, 17.5]], 1)]);
  // memory-stick left out: two chips over a row of pins read as a face with teeth.

  return finalize(F2, 'Files & Editing').concat(finalize(D, 'Development'));
}
if (typeof module !== 'undefined') module.exports = { DAY55 };
