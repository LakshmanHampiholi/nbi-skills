// Set 2 ("made by Apple?"), NBI's 30. Rules: docs/set2/apple-style.md. Stroke 2.0, built with LEGACY=1 (no key-shape growth).
// CLIENT_ keeps it out of the published site build until Laksh approves the set. Needs squircle.js + cats.js..cats57.js.
// `sec` / `secIn`: indexes into stroke / fillIn drawn at 40% in Twotone (the container steps back, the meaning stays strong).
function CLIENT_APPLE1() {
  var I = {};
  // home: a roof with eaves over the walls, the door solid (it merges into the floor line, and is knocked out of Filled).
  var roof = poly([[3.25, 11.25], [12, 3.75], [20.75, 11.25]], [0, 2.25, 0]);
  var walls = poly([[5.75, 9.25], [5.75, 19.5], [18.25, 19.5], [18.25, 9.25]], [0, 3, 3, 0]);
  var wallsC = poly([[5.75, 9.25], [12, 4], [18.25, 9.25], [18.25, 19.5], [5.75, 19.5]], [0, 2.25, 0, 3, 3], true);
  var door = box(10, 14, 14, 19.5, 1.25);
  I['home'] = { stroke: [roof, walls], fillIn: [door], fill: [wallsC], add: [roof], holes: [box(10.25, 14.25, 13.75, 22, 1.25)], tint: [wallsC], sec: [1] };

  // search: a round lens and a short, heavy handle at 45 degrees.
  var lens = circle(10.25, 10.25, 6.75), hd = line(15.1, 15.1, 20, 20);
  I['search'] = { stroke: [lens, hd], fill: [], add: [lens, hd], tint: [lens], sec: [1] };

  // user: a round head over a soft-shouldered body.
  var head = circle(12, 7.25, 3.5), body = poly([[4.75, 20.25], [4.75, 14.25], [19.25, 14.25], [19.25, 20.25]], [1.5, 7, 7, 1.5], true);
  I['user'] = { stroke: [head, body], fill: [head, body], sec: [1] };

  // settings: an eight-tooth gear with an open hub.
  var gr = gear(12, 12, 8, 9, 7, 0.15, 0.2, 0.6), hub = circle(12, 12, 3);
  I['settings'] = { stroke: [gr, hub], fill: [gr], holes: [circle(12, 12, 3.75)], tint: [gr], sec: [0] };

  // bell: a domed bell with a flared lip; the clapper hangs below as a solid half-disc.
  var bellP = poly([[4.25, 17.5], [6.5, 14.5], [6.5, 10], [9, 4.75], [15, 4.75], [17.5, 10], [17.5, 14.5], [19.75, 17.5]], [1, 3, 4, 3.5, 3.5, 4, 3, 1], true);
  var clap = 'M 9.75 19.6' + arcSeg(12, 19.6, 2.25, 1.9, 180, 0) + ' Z';
  I['bell'] = { stroke: [bellP], fillIn: [clap], addFillIn: [clap], secIn: [0] };

  // heart: plump lobes, a soft point.
  var ht = smoothClosed([[12, 20], [6.5, 15.25], [3.6, 11], [3.75, 7], [6.75, 4.25], [9.75, 4.75], [12, 7.25], [14.25, 4.75], [17.25, 4.25], [20.25, 7], [20.4, 11], [17.5, 15.25]]);
  I['heart'] = { stroke: [ht] };

  // mail: a landscape envelope; the flap is one soft V.
  var env = box(3, 5.5, 21, 18.5, 3), flap = poly([[4.4, 6.9], [12, 12.75], [19.6, 6.9]], [0, 2, 0]);
  I['mail'] = { stroke: [env, flap], fill: [env], cut: [flap], sec: [0] };

  // camera: a body with a raised viewfinder hump, a round lens, a solid flash dot.
  var cam = box(3, 6.5, 21, 19.5, 3.25), hump = poly([[8.25, 6.5], [9.6, 4.25], [14.4, 4.25], [15.75, 6.5]], [0, 1.25, 1.25, 0]);
  var humpC = poly([[8, 7.5], [9.6, 4.25], [14.4, 4.25], [16, 7.5]], [0, 1.25, 1.25, 0], true), lensC = circle(12, 13, 3.25), flash = circle(17.6, 9.6, 1);
  I['camera'] = { stroke: [cam, hump, lensC], fillIn: [flash], fill: [cam, humpC], cut: [lensC], holes: [circle(17.6, 9.6, 1.1)], sec: [0, 1] };

  // folder: a tab at the top left and the front panel's edge as one line across.
  var fold = poly([[3, 19], [3, 5], [8.75, 5], [10.75, 7], [21, 7], [21, 19]], [3, 2.25, 1, 1, 2.25, 3], true), front = line(3, 10.25, 21, 10.25);
  I['folder'] = { stroke: [fold, front], fill: [fold], cut: [front], sec: [1] };

  // calendar: a solid header band, two rows of day dots.
  var cal = box(3, 4.5, 21, 19.5, 3.5), band = poly([[3, 9.5], [3, 4.5], [21, 4.5], [21, 9.5]], [0, 3.5, 3.5, 0], true);
  var days = [[8, 13], [12, 13], [16, 13], [8, 16.5], [12, 16.5]].map(p => dot(p[0], p[1]));
  I['calendar'] = { stroke: [cal].concat(days), fillIn: [band], fill: [cal], cut: [line(3, 9.75, 21, 9.75)],
    holes: [[8, 13], [12, 13], [16, 13], [8, 16.5], [12, 16.5]].map(p => circle(p[0], p[1], 1.15)), tint: [cal], sec: [0] };

  // users: the front person in full; the one behind sits up and to the right, cut clear of the front one.
  var fh = circle(8.5, 8.25, 3), fb = poly([[3, 20.25], [3, 15.25], [14, 15.25], [14, 20.25]], [1.5, 5.5, 5.5, 1.5], true);
  var bh = circle(17.75, 7, 2.5), bb = poly([[16.25, 13.25], [21, 13.25], [21, 19]], [0, 4, 0]), bbC = poly([[16.25, 19.25], [16.25, 13.25], [21, 13.25], [21, 19.25]], [1, 1.5, 4, 1], true);
  I['users'] = { stroke: [fh, fb, bh, bb], fill: [bh, bbC], halo: [fh, fb], addFill: [fh, fb], sec: [2, 3] };

  // star: five points with soft tips.
  var st = star(12, 12.75, 5, 9.75, 4.4, 1.5, 0.75);
  I['star'] = { stroke: [st] };

  // bookmark: a tall ribbon with a soft V notch.
  var bm = poly([[6, 20.25], [6, 3.5], [18, 3.5], [18, 20.25], [12, 15.75]], [1.25, 2.5, 2.5, 1.25, 1.5], true);
  I['bookmark'] = { stroke: [bm] };

  // inbox: a tray; the inner line dips where things land.
  var tray = box(3, 5, 21, 19, 3.25), dip = poly([[3, 12.75], [8, 12.75], [9.25, 15], [14.75, 15], [16, 12.75], [21, 12.75]], [0, 1, 1, 1, 1, 0]);
  I['inbox'] = { stroke: [tray, dip], fill: [tray], cut: [dip], sec: [0] };

  // share: an open box with an arrow rising out of it.
  var sbox = poly([[8.75, 9], [6, 9], [6, 20], [18, 20], [18, 9], [15.25, 9]], [0, 3, 3, 3, 3, 0]), sboxC = poly([[6, 9], [6, 20], [18, 20], [18, 9]], [3, 3, 3, 3], true);
  var shaft = line(12, 3.75, 12, 14), sarr = chev([[8.75, 7], [12, 3.75], [15.25, 7]], 1.25);
  I['share'] = { stroke: [sbox, shaft, sarr], fill: [sboxC], halo: [shaft], add: [shaft, sarr], sec: [0] };

  // trash: a can under a lid with a small handle, two slats.
  var bin = c => poly([[6, 7.25], [6.9, 19.5], [17.1, 19.5], [18, 7.25]], [0, 2.5, 2.5, 0], c), lid = line(4, 7.25, 20, 7.25), hdl = poly([[9.25, 7.25], [9.25, 4.25], [14.75, 4.25], [14.75, 7.25]], [0, 1.25, 1.25, 0]);
  var slats = [line(10, 10.75, 10, 16), line(14, 10.75, 14, 16)];
  I['trash'] = { stroke: [bin(false), lid, hdl].concat(slats), fill: [bin(true)], add: [lid, hdl], cut: slats, sec: [0] };

  // phone: the handset, pads at both ends.
  var hs = poly([[4.25, 3.75], [8.5, 3.75], [10, 8.5], [7.75, 10.25], [13.75, 16.25], [15.5, 14], [20.25, 15.5], [20.25, 19.75], [4.25, 19.75]], [2.25, 1.75, 1.75, 1.25, 1.25, 1.75, 1.75, 2.25, 11], true);
  I['phone'] = { stroke: [hs] };

  // message: a speech bubble, tail low on the left.
  var bub = poly([[3, 4.25], [21, 4.25], [21, 16.75], [9.75, 16.75], [5.5, 20.25], [5.75, 16.75], [3, 16.75]], [3.5, 3.5, 3.5, 1, 1, 0.75, 3.5], true);
  I['message'] = { stroke: [bub] };

  // video: a camera body with the lens flaring out to the right.
  var vb = box(3, 6.5, 15.25, 17.5, 3), vl = poly([[15.25, 10.25], [20.5, 7.5], [20.5, 16.5], [15.25, 13.75]], [0, 1.25, 1.25, 0]), vlC = poly([[15.25, 10.25], [20.5, 7.5], [20.5, 16.5], [15.25, 13.75]], [0.5, 1.25, 1.25, 0.5], true);
  I['video'] = { stroke: [vb, vl], fill: [vb, vlC], sec: [1] };

  // photo: a frame with a solid sun and hills.
  var pf = box(3, 5, 21, 19, 3), sun = circle(8.25, 9.5, 1.75), hills = poly([[3.5, 18.5], [9.25, 12.75], [12.75, 16.25], [15.5, 13.5], [20.5, 18.5]], [0, 1.25, 1, 1.25, 0], true);
  I['photo'] = { stroke: [pf], fillIn: [sun, hills], fill: [pf], holes: [circle(8.25, 9.5, 2), hills], tint: [pf], sec: [0] };

  // doc: a tall page with a folded corner.
  var page = poly([[5, 3.5], [13.5, 3.5], [19, 9], [19, 20.5], [5, 20.5]], [3, 1, 1, 3, 3], true), dog = poly([[13.25, 3.75], [13.25, 8.25], [18.75, 8.25]], [0, 2, 0]);
  I['doc'] = { stroke: [page, dog], fill: [page], cut: [dog], sec: [1] };

  // clock: a dial with two hands from the centre.
  var dial = circle(12, 12, 9), hands = poly([[12, 6.5], [12, 12.25], [16, 12.25]], [0, 1, 0]);
  I['clock'] = { stroke: [dial, hands], fill: [dial], cut: [hands], sec: [0] };

  // map: three folded panels.
  var mp = poly([[3, 6.5], [8.75, 4], [15.25, 6.5], [21, 4], [21, 17.5], [15.25, 20], [8.75, 17.5], [3, 20]], [1.5, 1, 1, 1.5, 1.5, 1, 1, 1.5], true);
  var folds = [line(8.75, 4, 8.75, 17.5), line(15.25, 6.5, 15.25, 20)];
  I['map'] = { stroke: [mp].concat(folds), fill: [mp], cut: folds, sec: [0] };

  // location: the navigation arrow, pointing up and right.
  var nav = poly([[20.25, 3.75], [3.75, 10.5], [11, 13], [13.5, 20.25]], [1, 1.25, 0.5, 1.25], true);
  I['location'] = { stroke: [nav] };

  // cart: a handle running into the basket; solid wheels.
  var basket = poly([[3, 4.25], [5.25, 4.25], [7, 14.75], [18, 14.75], [20, 7.25], [5.9, 7.25]], [0, 1.25, 1.25, 1.5, 1.25, 0]);
  var basketC = poly([[5.9, 7.25], [20, 7.25], [18, 14.75], [7, 14.75]], [1.25, 1.25, 1.5, 1.25], true), handle = poly([[3, 4.25], [5.25, 4.25], [6, 7.75]], [0, 1.25, 0]);
  var wheels = [circle(8.5, 18.75, 1.6), circle(16.5, 18.75, 1.6)];
  I['cart'] = { stroke: [basket], fillIn: wheels, fill: [basketC], add: [handle], addFillIn: wheels, sec: [0] };

  // bag: a soft bag with a tall handle loop.
  var bagB = box(4, 8, 20, 20.5, 3), loop = poly([[8.5, 8], [8.5, 3.75], [15.5, 3.75], [15.5, 8]], [0, 3.5, 3.5, 0]);
  I['bag'] = { stroke: [bagB, loop], fill: [bagB], add: [loop], sec: [0] };

  // creditcard: a stripe and a solid chip.
  var card = box(3, 5.5, 21, 18.5, 3), stripe = line(3, 9.75, 21, 9.75), chip = box(6.25, 13.5, 10, 15.75, 0.9);
  I['creditcard'] = { stroke: [card, stripe], fillIn: [chip], fill: [card], cut: [stripe], holes: [box(6, 13.25, 10.25, 16, 1)], sec: [0] };

  // lock: a squat body under a round shackle.
  var lb = box(5, 10.25, 19, 20.5, 3), sh = poly([[8, 10.25], [8, 3.5], [16, 3.5], [16, 10.25]], [0, 4, 4, 0]);
  I['lock'] = { stroke: [lb, sh], fill: [lb], add: [sh], sec: [1] };

  // eye: an almond with a solid iris.
  var almond = smoothClosed([[3, 12], [7, 7.5], [12, 5.75], [17, 7.5], [21, 12], [17, 16.5], [12, 18.25], [7, 16.5]]), iris = circle(12, 12, 3);
  I['eye'] = { stroke: [almond], fillIn: [iris], fill: [almond], addFillIn: [circle(12, 12, 2.6)], sec: [0] };

  // wifi: three arcs over a solid dot (no Filled version, as on Apple's own).
  var w = [4, 8, 12].map(r => arc(12, 19.25, r, r, 225, 315)), wd = circle(12, 19.25, 1.75);
  I['wifi'] = { stroke: w, fillIn: [wd], fill: [], add: w, addFillIn: [wd], tint: [], sec: [2] };

  return finalize(I, 'Set 2');
}
if (typeof module !== 'undefined') module.exports = { CLIENT_APPLE1 };
