// 2026-10-17, day 1 of the new routine (one short list Laksh agreed first). Needs squircle.js + snap.js + cats.js..cats41.js.

// The new book Laksh picked from the proposal sheet: square on the page side, round on the spine side, and a page edge
// that curves into the spine. Solid fills the cover and outlines the pages, so the book's thickness shows as a white
// strip closed at both ends (his note: the old cut stopped short inside the body).
function REDRAWS14() {
  var I = {};
  var cover = poly([[5, E], [19, E], [19, F], [5, F]], [3, 1.5, 1.5, 1.5], true), page = 'M 19 17 L 7.5 17' + arcSeg(7.5, 19.5, 2.5, 2.5, 270, 180);
  var top = poly([[5, 19.5], [5, E], [19, E], [19, 17]], [0, 3, 1.5, 0]) + ' L 7.5 17' + arcSeg(7.5, 19.5, 2.5, 2.5, 270, 180) + ' Z';
  var pages = poly([[5, 19.5], [5, F], [19, F], [19, 17]], [0, 1.5, 1.5, 0]);
  I['book'] = { stroke: [cover, page], fill: [top], add: [pages], tint: [top] };
  return finalize(I, 'Fix');
}

// Options for icons people use all the time that had one drawing.
function OPTIONS42() {
  var Es = {}, Sy = {};
  // trash-02: the bin without its ribs (Lucide's trash next to trash-2)
  var bin = c => poly([[5.5, 6], [6.5, F], [17.5, F], [18.5, 6]], [0, 3, 3, 0], c), lid = line(E + 0.5, 6, F - 0.5, 6), handle = poly([[9, 6], [9, E], [15, E], [15, 6]], [0, 1.5, 1.5, 0]);
  Es['trash-02'] = { stroke: [bin(false), lid, handle], fill: [bin(true)], add: [lid, handle] };
  // edit-02: the pencil writing a line (edit inline, where edit is a pen on a square)
  var pn = pen([4.5, 16.5], [1, -1], 16.5, 4.5), ul = line(11, 20.25, 20, 20.25);
  Es['edit-02'] = { stroke: [pn, ul], fill: [pn], add: [ul] };
  // star-02: a crisper star, deeper points, for ratings
  Es['star-02'] = { stroke: [star(12, 12.75, 5, 10, 3.75, 0.6, 0.5)] };
  // menu-02: two lines, the lower one shorter (two equal lines read as "equal")
  Es['menu-02'] = lines([line(4, 9, 20, 9), line(10, 15, 20, 15)]);
  // link-02: the chain lying flat (link is the same chain at 45°)
  var lk = [poly([[10.5, 8.5], [4, 8.5], [4, 15.5], [10.5, 15.5]], [0, 3.5, 3.5, 0]), poly([[13.5, 8.5], [20, 8.5], [20, 15.5], [13.5, 15.5]], [0, 3.5, 3.5, 0]), line(9, 12, 15, 12)];
  Sy['link-02'] = { stroke: lk, fill: [], add: lk, tint: [] };
  return finalize(Es, 'Essentials').concat(finalize(Sy, 'System'));
}
