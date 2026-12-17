// v1.3 review batch: Design, Commerce and Places. Needs squircle.js + snap.js + cats.js..cats16.js.
function DESIGN() {
  var I = {};
  var tube = poly([[7, 13], [13, 7], [17, 11], [11, 17], [7, 17], [7, 20], [4, 20], [4, 17]], [1, 0, 0, 1, 1, 0.5, 1, 1], true);
  var bulb = poly([[12, 6], [15, 3], [21, 9], [18, 12]], [1, 2, 2, 1], true), guard = line(11, 5, 19, 13);
  I['pipette'] = { stroke: [tube, bulb, guard], fill: [tube, bulb], halo: [guard], add: [guard] };
  var bucket = poly([[3, 11], [11, 3], [19, 11], [11, 19]], [2.5, 2.5, 1, 3], true), level = line(...[crossX(bucket, 11)[0], 11, crossX(bucket, 11)[1], 11]);
  var drop = poly([[19, 14.5], [21, 18], [21, 20.5], [17, 20.5], [17, 18]], [0.75, 1.25, 1.5, 1.5, 1.25], true);
  I['paint-bucket'] = { stroke: [bucket, level, drop], fill: [bucket, drop], cut: [line(5.5, 11, 16.5, 11)] };
  var end = [box(3, 15.5, 7, 19.5, 1), box(17, 15.5, 21, 19.5, 1)], anchor = box(10, 4.5, 14, 8.5, 1);
  var curves = ['M 5 15.5 C 5 10 7 6.5 10 6.5', 'M 14 6.5 C 17 6.5 19 10 19 15.5'];
  I['bezier'] = { stroke: end.concat([anchor], curves, [line(3, 6.5, 10, 6.5), line(14, 6.5, 21, 6.5)]), fill: end.concat([anchor]), add: curves.concat([line(3, 6.5, 10, 6.5), line(14, 6.5, 21, 6.5)]) };
  I['frame'] = lines([line(7, 3, 7, 21), line(17, 3, 17, 21), line(3, 7, 21, 7), line(3, 17, 21, 17)]);
  var tri = poly([[8, 3], [13, 11], [3, 11]], [1, 1, 1], true), sq = box(3, 16, 8, 21, 1.5), circ = circle(17, 17, 4);
  I['shapes'] = { stroke: [tri, sq, circ] };
  var corners = [[3, 3], [17, 3], [17, 17], [3, 17]].map(p => box(p[0], p[1], p[0] + 4, p[1] + 4, 1));
  var sides = [line(7, 5, 17, 5), line(19, 7, 19, 17), line(17, 19, 7, 19), line(5, 17, 5, 7)];
  I['vector-square'] = { stroke: corners.concat(sides), fill: corners, add: sides, tint: [box(5, 5, 19, 19, 1)] };
  var marker = poly([[7, 12], [16, 3], [21, 8], [12, 17]], [1, 2, 2, 1], true), nib = poly([[8, 13], [4, 17], [7, 20], [11, 16]], [0, 0.75, 0.75, 0]);
  I['highlighter'] = { stroke: [marker, nib, line(3, 21, 11, 21)], fill: [marker], add: [nib, line(3, 21, 11, 21)] };
  var half = 'M 12 3' + arcSeg(12, 12, 9, 9, -90, 90) + ' Z';
  I['contrast'] = { stroke: [ring9()], fillIn: [half], fill: [], add: [ring9()], addFill: [half], tint: [] };
  var pointer = poly([[9, 9], [21, 14], [16, 16], [14, 21]], [1, 1, 0.75, 1], true), clicks = [line(3, 8, 5, 8), line(8, 3, 8, 5), line(3.5, 3.5, 5, 5), line(13, 3, 12, 5), line(3, 13, 5, 12)];
  I['pointer-click'] = { stroke: [pointer].concat(clicks), fill: [pointer], add: clicks };
  return finalize(I, 'Design');
}

function COMMERCE3() {
  var I = {};
  var pig = poly([[5, 9], [8, 6], [14, 6], [17, 3.5], [18, 9], [21, 10], [21, 15], [18, 16], [17, 20.5], [14, 20.5], [13.5, 18], [9, 18], [8.5, 20.5], [5.5, 20.5], [5, 16], [3.5, 13]], [3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 0.5, 0.5, 1, 1, 1, 2], true);
  var slot = line(8, 10, 11.5, 10), eye = dot(16.5, 11.5), tail = arc(4, 10, 1, 1.75, 90, 270);
  I['piggy-bank'] = { stroke: [pig, slot, eye, tail], fill: [pig], cut: [slot], holes: [circle(16.5, 11.5, 1.25)], add: [tail] };
  I['euro'] = lines([arc(13, 12, 6.5, 8, 305, 55), line(4, 9.5, 14, 9.5), line(4, 14.5, 14, 14.5)]);
  I['pound'] = lines([poly([[17.5, 7], [17.5, 4], [9, 4], [9, 15], [6, 20], [19, 20]], [0, 3, 3, 2, 1, 0]), line(5, 12, 14, 12)]);
  I['yen'] = lines([poly([[5, 4], [12, 12], [19, 4]], [0, 1, 0]), line(12, 12, 12, 21), line(6.5, 13, 17.5, 13), line(6.5, 17.5, 17.5, 17.5)]);
  I['rupee'] = lines([line(5.5, 4, 18.5, 4), line(5.5, 8.5, 18.5, 8.5), poly([[8, 4], [15, 4], [15, 12.5], [6, 12.5], [16, 21]], [0, 3.5, 3.5, 0.75, 0])]);
  var s = poly([[17, 6], [7, 6], [7, 12], [17, 12], [17, 18], [7, 18]], [0, 3, 3, 3, 3, 0]);
  I['dollar'] = lines([s, line(12, 3, 12, 21)]);
  return finalize(I, 'Commerce');
}

function PLACES2() {
  var I = {};
  // Side profile shares the plane family's softened tips, with a clear runway below.
  var air = poly([[3, 11], [6, 12], [10, 10.5], [7.5, 5], [10, 4], [14, 9], [19, 7], [21, 8], [21, 10], [8, 16], [5, 16]], [1, 1, 0.5, 0.75, 1, 0.75, 2, 1, 1, 2, 1], true), runway = line(3, 21, 21, 21);
  I['plane-takeoff'] = { stroke: [air, runway], fill: [air], add: [runway] };
  var landing = shift(scD(rotD(air, 38), 0.96), 0, -1);
  I['plane-landing'] = { stroke: [landing, runway], fill: [landing], add: [runway] };
  var bag = box(5, 7, 19, 19, 3.5), handle = poly([[9, 7], [9, 3], [15, 3], [15, 7]], [0, 1.5, 1.5, 0]), ribs = [line(9.5, 11, 9.5, 15), line(14.5, 11, 14.5, 15)], wheels = [line(8, 19, 8, 21), line(16, 19, 16, 21)];
  I['luggage'] = { stroke: [bag, handle].concat(ribs, wheels), fill: [bag], cut: ribs, add: [handle].concat(wheels) };
  var sign = poly([[4, 6], [17, 6], [21, 10], [17, 14], [4, 14]], [2, 1, 1.5, 1, 2], true), post = [line(11, 3, 11, 6), line(11, 14, 11, 21)];
  I['signpost'] = { stroke: [sign].concat(post), fill: [sign], add: post };
  var cover = box(5, 3, 19, 21, 3.5), globe = circle(12, 10, 3.5), meridian = line(8.5, 10, 15.5, 10);
  I['passport'] = { stroke: [cover, globe, meridian, line(9, 17, 15, 17)], fill: [cover], cut: [globe, meridian, line(9, 17, 15, 17)] };
  return finalize(I, 'Places');
}

if (typeof module !== 'undefined') module.exports = { DESIGN, COMMERCE3, PLACES2 };
