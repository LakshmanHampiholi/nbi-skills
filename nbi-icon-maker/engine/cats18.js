// v1.3 review batch: Devices & Media, UI & Text, Files & Editing. Needs squircle.js + snap.js + cats.js..cats17.js.
function DEVICES3() {
  var I = {};
  var triangles = [poly([[3, 5], [10, 12], [3, 19]], [1, 1, 1], true), poly([[14, 5], [21, 12], [14, 19]], [1, 1, 1], true)];
  I['fast-forward'] = { stroke: triangles };
  I['rewind'] = { stroke: triangles.map(mirD) };
  var note = ellipse(15.75, 18, 2.75, 2.5), stem = poly([[18.5, 18], [18.5, 8], [21, 9]], [0, 1, 0]), rows = [line(3, 4, 14, 4), line(3, 10, 11, 10), line(3, 16, 8, 16)];
  I['list-music'] = { stroke: [note, stem].concat(rows), fill: [note], add: [stem].concat(rows) };
  var waves = [arc(12, 11.5, 8.5, 8.5, 145, 395), arc(12, 11.5, 4.75, 4.75, 155, 385)], torso = box(10.5, 14.5, 13.5, 21, 1.5), hd = circle(12, 10.75, 1.5);
  I['podcast'] = { stroke: waves, fill: [], fillIn: [hd, torso], add: waves, addFillIn: [hd, torso], tint: [] };
  var screen = box(3, 5, 21, 19, 4), captions = [line(7, 10, 17, 10), line(7, 14.5, 13, 14.5)];
  I['captions'] = { stroke: [screen].concat(captions), fill: [screen], cut: captions };
  return finalize(I, 'Devices & Media');
}

function TEXT3() {
  var I = {};
  var one = poly([[3, 5], [5, 3.5], [5, 9]], [0, 0.5, 0]), two = poly([[3, 14.5], [3, 12.5], [7, 12.5], [7, 15.5], [3, 20], [7, 20]], [0, 1, 1, 1, 0.5, 0]);
  I['list-ordered'] = lines([one, two, line(12, 6, 21, 6), line(12, 16.5, 21, 16.5)]);
  I['align-justify'] = lines([line(4, 4.5, 20, 4.5), line(4, 9.5, 20, 9.5), line(4, 14.5, 20, 14.5), line(4, 19.5, 20, 19.5)]);
  var x = [line(4, 6, 12, 16), line(12, 6, 4, 16)], digit = poly([[16, 15], [16, 13], [20, 13], [20, 16], [16, 20], [20, 20]], [0, 1, 1, 1, 0.5, 0]);
  I['subscript'] = lines(x.concat([digit]));
  I['superscript'] = lines(x.concat([shift(digit, 0, -10)]));
  return finalize(I, 'UI & Text');
}

function FILES3() {
  var I = {};
  var front = shift(scD(docC(), 0.8), 2, 2), fold = shift(scD(docFold(), 0.8), 2, 2), back = poly([[12, 3], [3, 3], [3, 17]], [0, 3, 0]);
  I['files'] = { stroke: [front, fold, back], fill: [front], cut: [shift(scD(poly([[14, 4.5], [14, 8], [17.5, 8]], [0, 2, 0]), 0.8), 2, 2)], add: [back] };
  // Two large staggered teeth and a pull read as a zipper without tiny checks.
  var zip = poly([[10, 10.5], [13, 10.5], [13, 13.5], [10, 13.5]], [0, 0.5, 0.5, 0]), pull = box(10.5, 16, 13.5, 18.5, 0.75);
  I['file-zip'] = inDoc([zip, pull]);
  var lockBody = box(14.5, 16, 21, 21, 1.5), shackle = poly([[16, 16], [16, 12], [19.5, 12], [19.5, 16]], [0, 1.75, 1.75, 0]);
  var dOpen = poly([[19, 9], [19, 8], [14, 3], [5, 3], [5, 21], [10.5, 21]], [0, 1.5, 1.5, 4, 4, 0]), clear = box(11.5, 9, 24, 24, 4);
  I['file-lock'] = { stroke: [dOpen, docFold(), lockBody, shackle], fill: [docC()], cut: [poly([[14, 4.5], [14, 8], [17.5, 8]], [0, 2, 0])], holes: [clear], add: [shackle], addFill: [lockBody], tint: [docC(), lockBody], tintCut: [clear] };
  var fOpen = poly([[21, 10], [21, 6.5], [10.75, 6.5], [8.75, 4], [3, 4], [3, 20], [10, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]), fClosed = poly([[3, 20], [3, 4], [8.75, 4], [10.75, 6.5], [21, 6.5], [21, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  I['folder-lock'] = { stroke: [fOpen, lockBody, shackle], fill: [fClosed], holes: [clear], add: [shackle], addFill: [lockBody], tint: [fClosed, lockBody], tintCut: [clear] };
  var lens = circle(17.5, 17, 3), hdl = line(...toward([17.5, 17], [21, 21], 3), 21, 21), searchClear = circle(17.5, 17, 5.5);
  var fSearch = poly([[21, 10], [21, 6.5], [10.75, 6.5], [8.75, 4], [3, 4], [3, 20], [10, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);
  I['folder-search'] = mod([fSearch], [fClosed], [lens, hdl], searchClear);
  I['file-spreadsheet'] = inDoc([line(5, 12, 19, 12), line(11, 12, 11, 21)]);
  I['file-spreadsheet'].cut = [poly([[14, 4.5], [14, 8], [17.5, 8]], [0, 2, 0]), line(7, 12, 17, 12), line(11, 12, 11, 19)];
  return finalize(I, 'Files & Editing');
}

if (typeof module !== 'undefined') module.exports = { DEVICES3, TEXT3, FILES3 };
