// 2026-10-28, Laksh's audit (Figma comments on Page 2), pile 1: the icons he called garbage or wrong.
// Each was compared with the Hugeicons version first. Needs squircle.js + snap.js + cats.js..cats47.js.

function REDRAWS16() {
  var I = {};

  // landmark: was a stand (columns floating between a beam and a base, a spire on a flat dome). Now a temple front
  // that holds together: a closed pediment, four columns standing on it and on the plinth, and a step under that.
  var ped = poly([[E, 9], [12, 3.5], [F, 9]], [0.5, 1.5, 0.5], true), plinth = line(4.5, 17.5, 19.5, 17.5), step = line(E, F, F, F);
  var cols = [6, 10, 14, 18].map(x => line(x, 9, x, 17.5));
  I['landmark'] = { stroke: [ped, plinth, step].concat(cols), fill: [ped], add: [plinth, step].concat(cols) };

  // recycle: was three straight arrows meeting at sharp corners. Now each arrow bends round one rounded corner of the
  // triangle and points on to the next, with clear gaps between them.
  var T = [[12, 3], [21, 18.75], [3, 18.75]], rc = [];
  T.forEach((V, i) => { var Pv = T[(i + 2) % 3], Nv = T[(i + 1) % 3], s0 = add(V, mul(sub(Pv, V), 0.43)), e0 = add(V, mul(sub(Nv, V), 0.43));
    rc.push(poly([s0, V, e0], [0, 2, 0]), head(add(e0, mul(unit(sub(Nv, V)), 0.75)), sub(Nv, V), 2.5)); }); // tip 0.75 ahead, as on every arrow, so the rounded tip covers the shaft's cap
  I['recycle'] = lines(rc);

  // accessibility-02: was the same figure as accessibility, cramped in a ring. Now the other symbol people know: the
  // wheelchair, a seated figure inside an open wheel.
  var torso = poly([[13, 8], [12.5, 13.75], [17, 13.75], [19, 19.5]], [0, 1.5, 1.5, 0]), arm = line(12.8, 10, 16.5, 10);
  var wheel = arc(9.75, 15.75, 5.25, 5.25, 15, 235), head2 = circle(15.25, 4.5, 1.75);
  I['accessibility-02'] = { stroke: [torso, arm, wheel], fill: [], add: [torso, arm, wheel], fillIn: [head2], addFillIn: [head2], tint: [] };

  // graduation-cap: was a cap in a skewed perspective with a bar for a tassel. Now the flat board seen from the
  // front, the skull cap under it, and the tassel hanging from the board's corner.
  var board = poly([[12, 4], [F, 8.5], [12, 13], [E, 8.5]], [1.5, 1.5, 1.5, 1.5], true);
  var capC = poly([[7.5, 10.75], [7.5, 15], [11.75, 17.5], [16, 15], [16, 11.1], [12, 13]], [0, 3, 5, 3, 0, 0], true);
  var capO = poly([[7.5, 10.75], [7.5, 15], [11.75, 17.5], [16, 15], [16, 11.1]], [0, 3, 5, 3, 0]), tassel = line(20, 9, 20, 14), knot = circle(20, 15.5, 1.5);
  I['graduation-cap'] = { stroke: [board, capO, tassel], fill: [capC], halo: [board], addFill: [board], add: [tassel], fillIn: [knot], addFillIn: [knot] };

  // hard-hat: was tall and narrow with a ridge like a mast (it read as a sailboat). Now a wide, low dome on a brim
  // that sticks out at the front, with the raised ridge band across the top.
  var dP = [[4.5, 15], [4.5, 11.5], [10.75, 4], [17, 11.5], [17, 15]], dome = poly(dP, [0, 3, 6.5, 3, 0]), domeC = poly(dP, [0, 3, 6.5, 3, 0], true);
  var brim = box(E, 15, F, 18.5, 1.75), top = x => crossY(domeC, x)[0];
  var ridge = [8.75, 12.75].map(x => line(x, top(x), x, 15)), ridgeCut = [8.75, 12.75].map(x => line(x, top(x) + 2, x, 13));
  I['hard-hat'] = { stroke: [dome, brim].concat(ridge), fill: [domeC], cut: ridgeCut, halo: [brim], addFill: [brim] };

  // heart-crack: the crack stopped short of both ends and read as a lightning bolt inside the heart. Now it runs from
  // the notch to the tip, so the heart breaks into two halves.
  var hc = heartP(), crack = poly([[12, 6], [10.25, 10.25], [13.75, 13.25], [12, 20.5]], [0, 1, 1, 0]);
  I['heart-crack'] = { stroke: [hc, crack], fill: [hc], cut: [crack] };

  // party-popper: the cone read as a carrot. Now the popper with a band round it, and confetti flying out of its
  // mouth: two streamers and two specks.
  var cone = poly([[3.5, 20.5], [7.5, 9.5], [14.5, 16.5]], [1.25, 1, 1], true), band = line(5.75, 14, 10, 18.25);
  var conf = [line(11.5, 7, 12.5, 4), line(17, 12.5, 20, 11.5), poly([[14.5, 9.5], [16.5, 7.5], [16, 5.5], [18, 4]], [0, 1.5, 1.5, 0])];
  var specks = [circle(10, 4, 1), circle(20, 15, 1)];
  I['party-popper'] = { stroke: [cone, band].concat(conf), fill: [cone], cut: [band], add: conf, fillIn: specks, addFillIn: specks };

  // image-off: the old one had edge bumps, and the slash cut a stray sliver out of Solid. image-02 itself stays as it was.
  var fr = frame(), mnt = poly([[5.5, 19.75], [9.5, 10.5], [13, 15.5], [15.25, 12.75], [18.5, 19.25]], [0, 2.5, 1.25, 2, 0]);
  var mntCut = poly([[6.3, 17.9], [9.5, 10.5], [13, 15.5], [15.25, 12.75], [17.7, 17.6]], [0, 2.5, 1.25, 2, 0]), sun = circle(16, 7.5, 1.75);
  // (image-02 stays as it was: Laksh, 2026-10-28)

  // image-off: the old one had the same edge bumps, and the slash cut a stray sliver out of Solid. Now the -off of the
  // new image-02, made the house way (offOf).
  // (its own small mountain, wholly below the slash, so offOf has nothing of it to trim)
  var mOff = poly([[6, F], [9, 15], [13.5, F]], [0, 2, 0]), mOffCut = poly([[6.6, 19.3], [9, 15], [12.6, 19.3]], [0, 2, 0]), sunOff = circle(16.75, 7.5, 1.5);
  I['image-off#'] = offOf({ name: 'image-off', stroke: [fr, mOff], fill: [fr], cut: [mOffCut], fillIn: [sunOff], holes: [circle(16.75, 7.5, 2.5)], addFillIn: [sunOff] });

  // credit-card-02: the outlined chip read as a face, so the whole card read as an ID card. Now a solid chip and the
  // card number in two groups.
  var card = box(E, 5, F, 19, 4), chip = box(6.25, 8.5, 10.25, 11.5, 1), digits = [line(6.5, 15.5, 10, 15.5), line(13, 15.5, 16.5, 15.5)];
  I['credit-card-02'] = { stroke: [card].concat(digits), fill: [card], cut: digits, fillIn: [chip], holes: [chip] };

  return finalize(I, 'Redraws');
}
