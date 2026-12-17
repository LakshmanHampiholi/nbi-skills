// 2026-11-11: icons the Runable remake needed and the library didn't have (Laksh: "build all of those icons"), drawn after
// Runable's own icons, which are mostly Hugeicons. DAY57 is for the library (publish after review). RUNABLE is made only for them,
// with their two-eyed agent: never add those names to names.json. CLIENT_ functions are only built when named in ONLY. Needs squircle.js + snap.js + cats.js..cats56.js.
// A rounded rectangle of width w and height h standing on its bottom-right corner q, its top leaning right by deg.
var leanBox57 = function (q, w, h, deg, r, closed) {
  var t = deg * Math.PI / 180, right = [Math.cos(t), Math.sin(t)], up = [Math.sin(t), -Math.cos(t)];
  var bl = sub(q, mul(right, w)), tl = add(bl, mul(up, h)), tr = add(q, mul(up, h));
  return { d: poly([bl, tl, tr, q], [r, r, r, r], closed !== false), bl: bl, tl: tl, tr: tr, q: q, up: up, right: right };
};

function DAY57() {
  var I = {};

  // library: two books, one standing and one leaning right off its foot, each spine banded near the top and the bottom (the lower band 6 up, clear of where the books touch) (Runable's
  // Artifacts). Small corners, and the second band: with rounder corners and one band they read as pills and capped bottles.
  var b1 = box(4, E, 10.5, F, 1.5), lean = leanBox57([16.8, F], 6.5, 16, 15, 1.5), bands1 = [line(4, 7, 10.5, 7), line(4, 15, 10.5, 15)];
  var bandAt = function (dist) { var a = add(lean.tl, mul(lean.up, -dist)), b = add(lean.tr, mul(lean.up, -dist)); return line(a[0], a[1], b[0], b[1]); };
  var bands2 = [bandAt(4), bandAt(10)];
  // In Solid the bands are labels that stay 2 clear of the edges: cut through, they left slivers where the books touch.
  var labelAt = function (dist) { var a = add(add(lean.tl, mul(lean.up, -dist)), mul(lean.right, 2)), b = add(add(lean.tr, mul(lean.up, -dist)), mul(lean.right, -2)); return line(a[0], a[1], b[0], b[1]); };
  I['library'] = { stroke: [b1, lean.d].concat(bands1, bands2), fill: [b1, lean.d], cut: [line(6, 7, 8.5, 7), line(6, 15, 8.5, 15), labelAt(4), labelAt(10)] };

  // monitor-smartphone: the house monitor with a phone in front of its corner; the screen stops short of the phone.
  var scrO = poly([[12, 15], [E, 15], [E, E], [18.5, E], [18.5, 6.5]], [0, 3, 3, 3, 0]), scrC = box(E, E, 18.5, 15, 3);
  var ph = box(15.5, 10, F, F, 2.5), stand = [line(8.5, 15, 8.5, 20), line(5.5, 20, 11.5, 20)];
  I['monitor-smartphone'] = { stroke: [scrO, ph].concat(stand), fill: [scrC], halo: [ph], addFill: [ph], add: [ph].concat(stand), tint: [scrC, ph] };

  // claw (Laksh, 2026-11-12: "do something where it actually does the claw"): a pincer whose upper finger is its own part, hinged
  // on a round knuckle, so it can open and snap shut. The palm runs from the knuckle round the back into the lower finger and back up
  // its inner edge to the knuckle: both its ends sit on the knuckle, which turns about its own centre. Drawn pointing right, then turned.
  // Raised like a claw, the hinged finger on the left and the fixed jaw on the right, a crack between their tips.
  var H = [8, 11.5], palm = 'M 6.21 10.85 C 5 12.5 4.25 15 5 17.25 C 5.75 19.75 8.5 21 11 20.75 C 14.5 20.5 17.5 17.5 18 13 C 18.5 9 17.75 5.25 15.5 3.25'
    + ' C 15.25 5.25 15 7.5 14.25 9.25 C 13.5 11 12 11.9 9.79 12.15';
  var finger = 'M 7.35 9.71 C 7 7 8.5 4.25 12.75 3 C 10.75 4.75 9.75 7 9.79 10.85' + arcSeg(H[0], H[1], 1.9, 1.9, -20, 250) + ' Z';
  var turnL = function (d) { return rotD(scD(d, 0.9, [11.5, 12]), 18, [11.5, 12]); };
  I['claw'] = { stroke: [turnL(palm), turnL(finger)], fill: [turnL(palm + ' Z'), turnL(finger)], halo: [turnL(finger)], addFill: [turnL(finger)], add: [turnL(finger)], tint: [turnL(palm + ' Z'), turnL(finger)] };

  // credits (Laksh: "tokens, maybe a better icon"): a coin face-on with a sparkle struck on it, for AI credits and tokens. Its depth shows
  // when it turns (motion set 19), not in the drawing. (A copy of Runable's tilted coin was wrong: he showed it only to explain depth.)
  I['credits'] = inner([ring9()], [ring9()], sp(12, 12, 5.25));

  // tag-percent (Laksh, 2026-11-12: a better Affiliate icon, "at least looking like a discount"): the house price tag (tag-02) with a percent
  // on its body, clear of the hole. (The scalloped percent seal read as a settings badge.)
  var tgP = poly([[E, 12], [8.5, 5.5], [F, 5.5], [F, 18.5], [8.5, 18.5]], [1.5, 2.5, 3.5, 3.5, 2.5], true), pcC = [15.5, 12];
  var pcSlash = line(pcC[0] - 2.4, pcC[1] + 2.4, pcC[0] + 2.4, pcC[1] - 2.4), pcDots = [[pcC[0] - 2.25, pcC[1] - 2.25], [pcC[0] + 2.25, pcC[1] + 2.25]];
  I['tag-percent'] = { stroke: [tgP, circle(9.5, 12, 1.5), pcSlash].concat(pcDots.map(function (d) { return dot(d[0], d[1]); })), fill: [tgP], cut: [pcSlash],
    holes: [circle(9.5, 12, 1.75)].concat(pcDots.map(function (d) { return circle(d[0], d[1], 1.25); })) };

  // user-hexagon: a person in a hexagon, the shoulders running into its lower edges like user-circle (Runable's Personalization).
  // (Shoulders floating inside read as a frown.)
  var hx = [], hr = 9.25; for (var j = 0; j < 6; j++) hx.push(polar([12, 12], hr, -90 + j * 60));
  var hex = poly(hx, [2.5, 2.5, 2.5, 2.5, 2.5, 2.5], true), uhd = circle(12, 9.25, 2.75), sh = arc(12, 21, 5.25, 5.25, 205, 335);
  I['user-hexagon'] = { stroke: [hex, uhd, sh], fill: [hex], holes: [circle(12, 9.25, 2.75)], cut: [sh] };

  // wave-square: one smooth wave across the house square, landing on both sides (Runable's Flow, voice typing).
  var wave = 'M 3 12 C 6 12 6.5 7.5 9 7.5 C 11.75 7.5 12.25 16.5 15 16.5 C 17.5 16.5 18 12 21 12';
  I['wave-square'] = { stroke: [frame(), wave], fill: [frame()], cut: [wave] };

  // easel: a canvas on its easel, a scribble on it, three legs from the ledge (Runable's Canvas).
  var brd = poly([[5, 15], [5, E], [19, E], [19, 15]], [0, 3, 3, 0]), brdC = poly([[5, 15], [5, E], [19, E], [19, 15]], [0, 3, 3, 0], true);
  var ledge = line(E, 15, F, 15), legs = [line(7, 15, 5, F), line(17, 15, 19, F), line(12, 15, 12, 18.5)];
  var scrib = 'M 8.5 11.5 C 10 11.5 10.25 7.5 12 7.5 C 13.75 7.5 13 11 14.5 11 C 15.25 11 15.5 9.5 15.5 9';
  I['easel'] = { stroke: [brd, ledge, scrib].concat(legs), fill: [brdC], cut: [scrib], add: [ledge].concat(legs), tint: [brdC] };

  return finalize(I, 'Essentials');
}

function CLIENT_RUNABLE() {
  var R = {};
  // Runable's agent: a round face that is only two eyes. Their chat bubble and notetaker wear the same eyes.
  R['runable-agent'] = { stroke: [ring9(), dot(9.75, 11), dot(14.25, 11)], fill: [ring9()], holes: [circle(9.75, 11, 1.25), circle(14.25, 11, 1.25)] };
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  R['runable-chat'] = { stroke: [bub, dot(9.25, 10.5), dot(14.75, 10.5)], fill: [bub], holes: [circle(9.25, 10.5, 1.25), circle(14.75, 10.5, 1.25)] };
  // Notetaker: the agent sits in on the call, its head rising from the bottom of the screen, over a stand.
  var scr = box(E, 3.5, F, 17, 3.5), hd = poly([[7, 17], [7.75, 11.5], [16.25, 11.5], [17, 17]], [0, 3.25, 3.25, 0]);
  var hdC = poly([[7, 17], [7.75, 11.5], [16.25, 11.5], [17, 17]], [0, 3.25, 3.25, 0], true), eyes = [dot(10.25, 14.5), dot(13.75, 14.5)], base = line(8.5, 20.5, 15.5, 20.5);
  R['runable-notetaker'] = { stroke: [scr, hd, base].concat(eyes), fill: [scr], cut: [hd], holes: [circle(10.25, 14.5, 1.25), circle(13.75, 14.5, 1.25)], add: [base], tint: [scr] };
  return finalize(R, 'Runable');
}
if (typeof module !== 'undefined') module.exports = { DAY57, CLIENT_RUNABLE };
