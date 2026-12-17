// v0.8 batch: extends Arrows, Files & Editing, UI & Text (text tools + shapes). Needs squircle.js + cats.js..cats11.js.
function ARROWS2() {
  var I = {};
  var cdr = [poly([[5, 4], [5, 15], [20, 15]], [0, 5, 0]), chev([[15.5, 10.5], [20, 15], [15.5, 19.5]])];
  I['corner-up-right'] = lines(cdr.map(flipD));
  I['corner-down-left'] = lines(cdr.map(mirD));
  I['corner-up-left'] = lines(cdr.map(d => flipD(mirD(d))));
  var dtl = [line(12, E, 12, 16), chev([[7.5, 11.5], [12, 16], [16.5, 11.5]]), line(5, F, 19, F)];
  I['arrow-down-to-line'] = lines(dtl);
  I['arrow-up-to-line'] = lines(dtl.map(flipD));
  I['arrow-right-to-line'] = lines(dtl.map(d => rotD(d, -90)));
  I['arrow-left-to-line'] = lines(dtl.map(d => rotD(d, 90)));
  I['move-diagonal'] = lines([line(5.5, 18.5, 18.5, 5.5), chev([[12.5, 5], [19, 5], [19, 11.5]]), chev([[5, 12.5], [5, 19], [11.5, 19]])]);
  return finalize(I, 'Arrows');
}

function FILES2() {
  var I = {};
  var fO = poly([[F, 13], [F, 6.5], [10.75, 6.5], [8.75, 4], [E, 4], [E, 20], [13, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);
  var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  I['folder-minus'] = mod([fO], [fC], MK.minus(18, 18), circle(18, 18, 5));
  var back = poly([[E, 17], [E, 4], [8.75, 4], [10.75, 6.5], [17.5, 6.5], [17.5, 10.5]], [0, 3, 1.5, 1.5, 3, 0]);
  // Figma 77:1954 / 77:1973: bring the rear endpoint onto the front panel.
  // Change only the engine-generated start point; retain all original squircle control points.
  back = back.replace(/^M [^ ]+ [^ ]+/, 'M ' + P([E + 1.424929, 17]));
  var backC = poly([[E, 19], [E, 4], [8.75, 4], [10.75, 6.5], [17.5, 6.5], [17.5, 19]], [3, 3, 1.5, 1.5, 3, 3], true);
  var front = poly([[6.25, 10.5], [F, 10.5], [17.75, 20], [E, 20]], [1.5, 1.5, 2.5, 2.5], true);
  I['folder-open'] = { stroke: [back, front], fill: [backC], halo: [front], addFill: [front], tint: [front] };
  I['file-search'] = inDoc([circle(11.5, 14, 2.75), line(13.5, 16, 15.5, 18)]);
  I['file-image'] = inDoc([dot(10, 11.5), poly([[8, 18], [11, 14.5], [13, 16.5], [16, 13]], [0, 1, 1, 0])]);
  I['file-chart'] = inDoc([line(8.5, 17.5, 8.5, 15), line(12, 17.5, 12, 11.5), line(15.5, 17.5, 15.5, 13.5)]);
  I['file-video'] = inDoc([poly([[10, 11.25], [15.25, 14.5], [10, 17.75]], [1, 1, 1], true)]);
  I['file-music'] = inDoc([circle(10, 16.5, 1.75), poly([[11.75, 16.5], [11.75, 10.5], [15, 11.5]], [0, 1, 0])]);
  return finalize(I, 'Files & Editing');
}

function TEXT2() {
  var I = {};
  I['indent'] = lines([line(E, 5, F, 5), line(11, 12, F, 12), line(E, 19, F, 19), chev([[4, 9], [7, 12], [4, 15]], 1)]);
  I['outdent'] = lines([line(E, 5, F, 5), line(11, 12, F, 12), line(E, 19, F, 19), chev([[7, 9], [4, 12], [7, 15]], 1)]);
  var bowl = 'M 13 4 L 9.5 4' + arcSeg(9.5, 8, 4, 4, -90, -270) + ' L 13 12';
  I['pilcrow'] = { stroke: [bowl, line(13, 4, 19, 4), line(13, 4, 13, 20), line(17, 4, 17, 20)], fill: [bowl + ' Z'], add: [line(13, 4, 19, 4), line(13, 4, 13, 20), line(17, 4, 17, 20)] };
  var arm = poly([[16, E], [12, E], [12, F], [16, F]], [0, 3, 3, 0]);
  I['text-cursor'] = lines([arm, mirD(arm)]);
  I['text-wrap'] = lines([line(4, 6, 20, 6), poly([[4, 12], [19, 12], [19, 18], [12.5, 18]], [0, 3, 3, 0]), chev([[14.75, 15.75], [12.5, 18], [14.75, 20.25]], 1), line(4, 18, 8, 18)]);
  I['baseline'] = lines([chev([[6.5, 16], [12, 4], [17.5, 16]], 1.5), line(8.5, 12, 15.5, 12), line(4, 20.5, 20, 20.5)]);
  return finalize(I, 'UI & Text');
}

function SHAPES() {
  var I = {};
  I['diamond'] = { stroke: [poly([[12, 2.5], [21.5, 12], [12, 21.5], [2.5, 12]], [1.75, 1.75, 1.75, 1.75], true)] };
  var ng = (n, r, a0, rr) => { var p = [], q = []; for (var k = 0; k < n; k++) { var a = (a0 + k * 360 / n) * Math.PI / 180; p.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]); q.push(rr); } return poly(p, q, true); };
  I['pentagon'] = { stroke: [ng(5, 9.75, -90, 2)] };
  I['octagon'] = { stroke: [ng(8, 9.6, 22.5, 2)] };
  var crn = [chev([[E, 7], [E, E], [7, E]], 3), chev([[17, E], [F, E], [F, 7]], 3), chev([[F, 17], [F, F], [17, F]], 3), chev([[7, F], [E, F], [E, 17]], 3)];
  I['square-dashed'] = lines(crn.concat([line(10.5, E, 13.5, E), line(F, 10.5, F, 13.5), line(10.5, F, 13.5, F), line(E, 10.5, E, 13.5)]));
  I['circle-dashed'] = lines([0, 45, 90, 135, 180, 225, 270, 315].map(a => arc(12, 12, 9, 9, a + 8, a + 37)));
  I['squircle'] = { stroke: [box(E, E, F, F, 8)] };
  return finalize(I, 'UI & Text');
}

if (typeof module !== 'undefined') module.exports = { ARROWS2, FILES2, TEXT2, SHAPES };
