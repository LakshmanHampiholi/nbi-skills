// v0.5 batch C/D: Files & Editing, Devices & Media. Needs squircle.js + cats.js + cats2.js.
var docC = () => poly([[5, E], [14, E], [19, 8], [19, F], [5, F]], [4, 1.5, 1.5, 4, 4], true);
var docFold = () => poly([[14, E], [14, 8], [19, 8]], [0, 2, 0]);
var inDoc = (marks) => ({ stroke: [docC(), docFold()].concat(marks), fill: [docC()], cut: [poly([[14, E + 1.5], [14, 8], [17.5, 8]], [0, 2, 0])].concat(marks) });
var spkC = () => poly([[E, 9], [7, 9], [12, 4.5], [12, 19.5], [7, 15], [E, 15]], [1.5, 1, 1.5, 1.5, 1, 1.5], true);

function FILES() {
  var I = {};
  I['file-text'] = inDoc([line(8.5, 12, 15.5, 12), line(8.5, 16, 13, 16)]);
  I['file-plus'] = inDoc(MK.plus(12, 14.5));
  I['file-minus'] = inDoc(MK.minus(12, 14.5));
  I['file-check'] = inDoc(MK.check(12, 14.5));
  I['file-x'] = inDoc(MK.x(12, 14.5));
  I['file-code'] = inDoc([chev([[10, 12], [8, 14.5], [10, 17]], 1), chev([[14, 12], [16, 14.5], [14, 17]], 1)]);
  I['file-download'] = inDoc([line(12, 10.5, 12, 17), chev([[9, 14.5], [12, 17.5], [15, 14.5]])]);
  var fO = poly([[F, 13], [F, 6.5], [10.75, 6.5], [8.75, 4], [E, 4], [E, 20], [13, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);
  var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  I['folder-plus'] = mod([fO], [fC], MK.plus(18, 18), circle(18, 18, 5));
  I['folder-check'] = mod([fO], [fC], MK.check(18, 18), circle(18, 18, 5));
  I['folder-x'] = mod([fO], [fC], MK.x(18, 18), circle(18, 18, 5));
  var lid = box(E, 4, F, 9, 2), body = c => poly([[5, 9], [5, F], [19, F], [19, 9]], [0, 4, 4, 0], c);
  I['archive'] = { stroke: [lid, body(false), line(10, 13, 14, 13)], fill: [lid, body(true)], cut: [line(10, 13, 14, 13)] };
  var rl = circle(7.5, 17.5, 2.75), rr = circle(16.5, 17.5, 2.75);
  I['scissors'] = { stroke: [rl, rr, line(9.4, 15.5, 17, 4), line(14.6, 15.5, 7, 4)], fill: [rl, rr], add: [line(9.4, 15.5, 17, 4), line(14.6, 15.5, 7, 4)], holes: [circle(7.5, 17.5, 1), circle(16.5, 17.5, 1)] };
  I['crop'] = lines([poly([[7, E], [7, 17], [F, 17]], [0, 2, 0]), poly([[E, 7], [17, 7], [17, F]], [0, 2, 0])]);
  I['type'] = lines([poly([[5, 7.5], [5, 5], [19, 5], [19, 7.5]], [0, 1.5, 1.5, 0]), line(12, 5, 12, 19), line(9.5, 19, 14.5, 19)]);
  I['align-left'] = lines([line(4, 7, 20, 7), line(4, 12, 14, 12), line(4, 17, 18, 17)]);
  I['align-center'] = lines([line(4, 7, 20, 7), line(7, 12, 17, 12), line(5.5, 17, 18.5, 17)]);
  I['align-right'] = lines([line(4, 7, 20, 7), line(10, 12, 20, 12), line(6, 17, 20, 17)]);
  var dia = poly([[12, 3.5], [20.5, 8], [12, 12.5], [3.5, 8]], [2, 2, 2, 2], true), l2 = poly([[3.5, 12], [12, 16.5], [20.5, 12]], [0, 2, 0]), l3 = poly([[3.5, 16], [12, 20.5], [20.5, 16]], [0, 2, 0]);
  I['layers'] = { stroke: [dia, l2, l3], fill: [dia], add: [l2, l3] };
  I['pencil'] = { stroke: [pen([4, 20], [1, -1], 17, 4.5)] };
  var lc = r => [poly([[3.5, r], [5.25, r + 1.75], [8.5, r - 1.5]], [0, 1, 0]), line(11.5, r, 20.5, r)];
  I['list-check'] = lines(lc(6).concat(lc(12), lc(18)));
  var imO = poly([[F, 13], [F, E], [E, E], [E, F], [13, F]], [0, R5, R5, R5, 0]), ml = crossX(frame(), 16.5)[0];
  var mnt = poly([[ml, 16.5], [8, 11.5], [11, 14.5], [12.5, 13]], [0, 2, 1.5, 0]);
  I['image-plus'] = mod([imO, mnt, circle(15.5, 7.75, 1.75)], [frame()], MK.plus(18, 18), circle(18, 18, 5), { cut: [mnt], holes: [circle(18, 18, 5), circle(15.5, 7.75, 2)] });
  var clip = box(9, E, 15, 7, 1.5), brd = poly([[9, 5], [5, 5], [5, F], [19, F], [19, 5], [15, 5]], [0, 4, 4, 4, 4, 0]), ck = poly([[8.75, 13.75], [11, 16], [15.25, 11.5]], [0, 1.5, 0]);
  I['clipboard-check'] = { stroke: [brd, clip, ck], fill: [box(5, 5, 19, F, 4)], cut: [ck], halo: [clip], addFill: [clip] };
  I['bookmark-plus'] = { stroke: [poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true)].concat(MK.plus(12, 9.5)),
    fill: [poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true)], cut: MK.plus(12, 9.5) };
  var note = poly([[E, E], [F, E], [F, 14.5], [14.5, F], [E, F]], [R5, R5, 1.5, 1.5, R5], true);
  I['sticky-note'] = { stroke: [note, poly([[14.5, 20.5], [14.5, 14.5], [20.5, 14.5]], [0, 2, 0])], fill: [note], cut: [poly([[14.5, 19], [14.5, 14.5], [19, 14.5]], [0, 2, 0])] };
  I['hash'] = lines([line(9.5, 4, 8, 20), line(16, 4, 14.5, 20), line(4.5, 9, 19.5, 9), line(4.5, 15, 19.5, 15)]);
  return finalize(I, 'Files & Editing');
}

function DEVICES() {
  var I = {};
  var tab = box(4.5, E, 19.5, F, 3.5);
  I['tablet'] = { stroke: [tab, line(10.5, 17.5, 13.5, 17.5)], fill: [tab], cut: [line(10.5, 17.5, 13.5, 17.5)] };
  var wb = box(6.5, 6.5, 17.5, 17.5, 3.5), straps = [poly([[8.5, 6.5], [9.25, E], [14.75, E], [15.5, 6.5]], [0, 1, 1, 0]), poly([[8.5, 17.5], [9.25, F], [14.75, F], [15.5, 17.5]], [0, 1, 1, 0])], hands = poly([[12, 9.5], [12, 12], [14, 13]], [0, 1, 0]);
  I['watch'] = { stroke: [wb, hands].concat(straps), fill: [wb], add: straps, cut: [hands] };
  var band = arc(12, 14, 8.5, 8.5, 180, 360), cupL = box(E, 13, 8, F, 2.5), cupR = box(16, 13, F, F, 2.5);
  I['headphones'] = { stroke: [band, cupL, cupR], fill: [cupL, cupR], add: [band] };
  var kb = box(E, 6, F, 18, 3.5), keys = [dot(8, 10), dot(12, 10), dot(16, 10), line(8.5, 14, 15.5, 14)];
  I['keyboard'] = { stroke: [kb].concat(keys), fill: [kb], holes: [circle(8, 10, 1.25), circle(12, 10, 1.25), circle(16, 10, 1.25)], cut: [line(8.5, 14, 15.5, 14)] };
  var ms = box(6.5, E, 17.5, F, 5.5);
  I['mouse'] = { stroke: [ms, line(12, 7, 12, 10)], fill: [ms], cut: [line(12, 7, 12, 10)] };
  var pbody = poly([[7, 17], [E, 17], [E, 8], [F, 8], [F, 17], [17, 17]], [0, 3.5, 3.5, 3.5, 3.5, 0]), ptop = poly([[7, 8], [7, E], [17, E], [17, 8]], [0, 1.5, 1.5, 0]), pout = box(7, 13, 17, F, 1.5);
  I['printer'] = { stroke: [pbody, ptop, pout], fill: [box(E, 8, F, 17, 3.5)], add: [ptop], halo: [pout], addFill: [pout], tint: [box(E, 8, F, 17, 3.5)] };
  var tv = box(E, 7.5, F, F, 3.5), ant = poly([[8, 3.5], [12, 7.5], [16, 3.5]], [0, 1.5, 0]);
  I['tv'] = { stroke: [tv, ant], fill: [tv], add: [ant] };
  var gp = box(E, 7, F, 17, 5);
  I['gamepad'] = { stroke: [gp, line(8, 10, 8, 14), line(6, 12, 10, 12), dot(15.5, 10.5), dot(17, 13.5)], fill: [gp], cut: [line(8, 10, 8, 14), line(6, 12, 10, 12)], holes: [circle(15.5, 10.5, 1.25), circle(17, 13.5, 1.25)] };
  var sp_ = box(5, E, 19, F, 4);
  I['speaker'] = { stroke: [sp_, circle(12, 14.5, 3), dot(12, 7.5)], fill: [sp_], cut: [circle(12, 14.5, 3)], holes: [circle(12, 7.5, 1.25)] };
  I['bluetooth'] = lines([poly([[7, 7.5], [17, 16.5], [12, F], [12, E], [17, 7.5], [7, 16.5]], [0, 1, 1, 1, 1, 0])]);
  var heads = [circle(7, 17.5, 2.5), circle(17, 15.5, 2.5)], beam = poly([[9.5, 17.5], [9.5, 6], [19.5, 4], [19.5, 15.5]], [0, 1.5, 1.5, 0]);
  I['music'] = { stroke: heads.concat([beam]), fill: heads, add: [beam] };
  var cam = box(E, 6, 15.5, 18, 4), lv = poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0]);
  I['video'] = { stroke: [cam, lv], fill: [cam, poly([[15.5, 10], [F, 7], [F, 17], [15.5, 14]], [0, 1.5, 1.5, 0], true)] };
  I['stop'] = { stroke: [box(5.5, 5.5, 18.5, 18.5, 3)] };
  var sk = [poly([[5, 5], [15, 12], [5, 19]], [1.5, 1.5, 1.5], true), line(19, 5, 19, 19)];
  I['skip-forward'] = { stroke: sk, fill: [sk[0]], add: [sk[1]] };
  I['skip-back'] = { stroke: sk.map(mirD), fill: [mirD(sk[0])], add: [mirD(sk[1])] };
  I['repeat'] = lines([poly([[4, 11.5], [4, 6.5], [19.5, 6.5]], [0, 4, 0]), chev([[16.5, 3.5], [19.5, 6.5], [16.5, 9.5]]), poly([[20, 12.5], [20, 17.5], [4.5, 17.5]], [0, 4, 0]), chev([[7.5, 14.5], [4.5, 17.5], [7.5, 20.5]])]);
  I['shuffle'] = lines([poly([[4, 7], [8, 7], [16, 17], [20, 17]], [0, 3, 3, 0]), chev([[17, 14], [20, 17], [17, 20]]), poly([[4, 17], [8, 17], [16, 7], [20, 7]], [0, 3, 3, 0]), chev([[17, 4], [20, 7], [17, 10]])]);
  I['volume-x'] = { stroke: [spkC()].concat(MK.x(17.5, 12)), fill: [spkC()], add: MK.x(17.5, 12) };
  I['volume-1'] = { stroke: [spkC(), arc(13, 12, 4.5, 4.5, -45, 45)], fill: [spkC()], add: [arc(13, 12, 4.5, 4.5, -45, 45)] };
  var cap = box(8.5, E, 15.5, 14, 3.5), u = poly([[5, 11], [5, 17.5], [19, 17.5], [19, 11]], [0, 6, 6, 0]), sl = line(4, 4, 20, 20);
  I['mic-off'] = { stroke: [cap, u, line(12, 17.5, 12, F), sl], fill: [cap], add: [u, line(12, 17.5, 12, F), sl], halo: [sl] };
  I['disc'] = { stroke: [ring9(), circle(12, 12, 2.5)], fill: [ring9()], cut: [circle(12, 12, 2.5)] };
  I['audio-lines'] = lines([line(4.5, 9.5, 4.5, 14.5), line(9, 5, 9, 19), line(13.5, 8, 13.5, 16), line(18, 10.5, 18, 13.5)]);
  I['pause-circle'] = inRing([line(10, 9, 10, 15), line(14, 9, 14, 15)]);
  var tri = poly([[10, 8.5], [16, 12], [10, 15.5]], [1, 1, 1], true);
  I['play-circle'] = { stroke: [ring9(), tri], fill: [ring9()], holes: [tri] };
  var chip = box(6, 6, 18, 18, 3.5), pins = [];
  [9, 12, 15].forEach(v => pins.push(line(v, E, v, 6), line(v, 18, v, F), line(E, v, 6, v), line(18, v, F, v)));
  I['cpu'] = { stroke: [chip, box(9.5, 9.5, 14.5, 14.5, 1.5)].concat(pins), fill: [chip], add: pins, cut: [box(9.5, 9.5, 14.5, 14.5, 1.5)] };
  var plug = box(6, 7.5, 18, 15, 3.5);
  I['plug'] = { stroke: [plug, line(9.5, 3.5, 9.5, 7.5), line(14.5, 3.5, 14.5, 7.5), line(12, 15, 12, F)], fill: [plug], add: [line(9.5, 3.5, 9.5, 7.5), line(14.5, 3.5, 14.5, 7.5), line(12, 15, 12, F)] };
  return finalize(I, 'Devices & Media');
}

if (typeof module !== 'undefined') module.exports = { FILES, DEVICES };
