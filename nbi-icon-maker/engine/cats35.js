// 2026-10-13: two icons the sidebar post needed (a remake of a dashboard sidebar with our set). A plain `shield`:
// the family only had badged ones. And `app-store`: the App Store mark in the
// house frame. Needs squircle.js + cats.js..cats34.js.
function SECURITY35() {
  var I = {};
  I['shield'] = { stroke: [shield()] };
  return finalize(I, 'Security');
}

function DEV35() {
  var I = {};
  // The store's own mark, piece for piece, because a brand mark is not ours to restyle: the left stick stands on the
  // bar and its foot sits apart below it; the right stick crosses it at the top and runs to the floor; the bar stops
  // short of the right stick and picks up again past it. The gaps are about 1px, tighter than the house 2px, to keep
  // the mark's build inside the frame.
  var left = line(9.5, 13.5, 13.4, 7.3), right = line(10.9, 7.3, 16.1, 16.8), foot = line(7.68, 16.4, 7.36, 16.9);
  // The bar runs 1.75 past the left stick: an end closer than 1.5 would be snapped back onto the stick.
  var barL = line(7.1, 13.5, 11.25, 13.5), barR = line(14.29, 13.5, 16.9, 13.5), mark = [left, barL, foot, right, barR];
  I['app-store'] = { stroke: [frame()].concat(mark), fill: [frame()], cut: mark };
  return finalize(I, 'Development');
}

if (typeof module !== 'undefined') module.exports = { SECURITY35, DEV35 };
