// 2026-10-07: 100 more. Family variants on the house shapes, -off icons derived from the current bases, and a few new objects.
// Needs squircle.js + cats.js..cats31.js.

// Finalized icon by name, taken from every category function (redraws win). Used to derive variants that must match their base exactly.
var LOOK32 = (function () {
  var cache = null;
  return function (name) {
    if (!cache) {
      cache = {};
      var g = globalThis, fns = Object.keys(g).filter(function (k) { return /^[A-Z][A-Z0-9_]{2,}$/.test(k) && typeof g[k] === 'function' && !/^(MORE32|REDRAWS)/.test(k); });
      fns.forEach(function (k) { try { var r = g[k](); if (Array.isArray(r)) r.forEach(function (ic) { if (ic && ic.name && ic.stroke) cache[ic.name] = ic; }); } catch (e) {} });
      Object.keys(g).filter(function (k) { return /^REDRAWS\d*$/.test(k); }).sort().forEach(function (k) { try { g[k]().forEach(function (ic) { if (ic && ic.name) cache[ic.name] = ic; }); } catch (e) {} });
    }
    var ic = cache[name];
    if (!ic) throw new Error('LOOK32: no icon ' + name);
    var out = {};
    KEYS.forEach(function (k) { out[k] = (ic[k] || []).slice(); });
    out.cat = ic.cat;
    return out;
  };
})();

function MORE32() {
  var Ar = {}, U = {}, L = {}, Es = {}, Tw = {}, Fi = {}, Co = {}, Se = {}, So = {}, Cm = {}, Ga = {}, Mc = {}, Sy = {}, Pl = {}, Fo = {}, Ho = {}, Ma = {};
  var sm = function (body, m, x) { return Object.assign({ stroke: [body].concat(m), fill: [body], cut: m }, x || {}); };
  var smx = function (cx, cy, h) { return [line(cx - h, cy - h, cx + h, cy + h), line(cx + h, cy - h, cx - h, cy + h)]; };
  var smp = function (cx, cy, h) { return [line(cx, cy - h, cx, cy + h), line(cx - h, cy, cx + h, cy)]; };
  var smm = function (cx, cy, h) { return [line(cx - h, cy, cx + h, cy)]; };
  var smc = function (cx, cy, s) { return [poly([[cx - 1.75 * s, cy], [cx - 0.25 * s, cy + 1.5 * s], [cx + 2 * s, cy - 1.75 * s]], [0, 1, 0])]; };

  // ---- Arrows
  var big = poly([[12, E], [20.5, 11.5], [15.5, 11.5], [15.5, 20.5], [8.5, 20.5], [8.5, 11.5], [3.5, 11.5]], [1.5, 1, 1, 1.5, 1.5, 1, 1], true);
  Ar['arrow-big-up'] = { stroke: [big] };
  Ar['arrow-big-right'] = { stroke: [rotD(big, 90)] };
  Ar['arrow-big-down'] = { stroke: [rotD(big, 180)] };
  Ar['arrow-big-left'] = { stroke: [rotD(big, 270)] };
  var tr = function (d) { var n = d.match(/-?\d*\.?\d+/g), k = 0; return d.replace(/-?\d*\.?\d+/g, function () { var i = k++; return n[i % 2 ? i - 1 : i + 1]; }); };
  var cdr = [poly([[5, 4], [5, 15], [20, 15]], [0, 5, 0]), chev([[15.5, 10.5], [20, 15], [15.5, 19.5]])].map(tr);
  Ar['corner-right-down'] = lines(cdr);
  Ar['corner-right-up'] = lines(cdr.map(flipD));
  Ar['corner-left-down'] = lines(cdr.map(mirD));
  Ar['corner-left-up'] = lines(cdr.map(function (d) { return flipD(mirD(d)); }));
  Ar['move-diagonal-2'] = lines([line(5.5, 18.5, 18.5, 5.5), chev([[12.5, 5], [19, 5], [19, 11.5]]), chev([[5, 12.5], [5, 19], [11.5, 19]])].map(mirD));
  Ar['navigation-2'] = { stroke: [poly([[12, E], [19.5, 20.5], [12, 16], [4.5, 20.5]], [0.75, 1, 0.5, 1], true)] };

  // ---- UI & Text: shapes and keys
  var pill = box(E, 6.5, F, 17.5, 5.5);
  U['toggle-right'] = { stroke: [pill, circle(15.5, 12, 2.75)], fill: [pill], holes: [circle(15.5, 12, 2.5)] };
  var g9 = []; [6, 12, 18].forEach(function (y) { [6, 12, 18].forEach(function (x) { g9.push(dot(x, y)); }); });
  U['grip'] = lines(g9);
  U['circle-small'] = { stroke: [circle(12, 12, 5)] };
  U['triangle-right'] = { stroke: [poly([[4, 20], [20, 20], [20, 4]], [1, 1.5, 1], true)] };
  var rect = box(E, 6, F, 18, 4);
  U['rectangle-ellipsis'] = sm(rect, [dot(8, 12), dot(12, 12), dot(16, 12)]);
  var dbs = 'M 4 6 L 4 18' + arcSeg(12, 18, 8, 3, 180, 0) + ' L 20 6' + arcSeg(12, 6, 8, 3, 0, -180) + ' Z';
  U['cylinder'] = { stroke: [ellipse(12, 6, 8, 3), line(4, 6, 4, 18), line(20, 6, 20, 18), arc(12, 18, 8, 3, 0, 180)], fill: [dbs], cut: [arc(12, 6, 8, 3, 0, 180)] };
  U['donut'] = { stroke: [ring9(), circle(12, 12, 3.5)], fill: [ring9()], holes: [circle(12, 12, 3.5)] };
  U['square-kanban'] = inFrame([line(8, 8, 8, 16), line(12, 8, 12, 12.5), line(16, 8, 16, 14)]);
  U['option'] = lines([poly([[4, 6], [9, 6], [15, 18], [20, 18]], [0, 1.5, 1.5, 0]), line(14, 6, 20, 6)]);
  var del = poly([[E, 12], [8.5, 5], [F, 5], [F, 19], [8.5, 19]], [1.5, 2, 4, 4, 2], true);
  U['delete'] = sm(del, [line(12.25, 9.75, 16.75, 14.25), line(16.75, 9.75, 12.25, 14.25)]);
  U['space'] = lines([poly([[4, 13], [4, 18], [20, 18], [20, 13]], [0, 2.5, 2.5, 0])]);

  // ---- Layout
  var fr = frame();
  L['columns-3'] = { stroke: [fr, vline(9), vline(15)], fill: [fr], cut: [vcut(9), vcut(15)] };
  L['rows-3'] = { stroke: [fr, hline(9), hline(15)], fill: [fr], cut: [hcut(9), hcut(15)] };
  L['grid-3x3'] = { stroke: [fr, vline(9), vline(15), hline(9), hline(15)], fill: [fr], cut: [vcut(9), vcut(15), hcut(9), hcut(15)] };
  var hside = function (y, c) { var ch = chev(c); return { stroke: [fr, hline(y), ch], fill: [fr], cut: [hcut(y), ch] }; };
  L['panel-bottom-close'] = hside(14.5, [[9.5, 7.5], [12, 10], [14.5, 7.5]]);
  L['panel-bottom-open'] = hside(14.5, [[9.5, 10], [12, 7.5], [14.5, 10]]);
  L['panel-top-close'] = hside(9.5, [[9.5, 16.5], [12, 14], [14.5, 16.5]]);
  L['panel-top-open'] = hside(9.5, [[9.5, 14], [12, 16.5], [14.5, 14]]);

  // ---- Search (lens + handle, marks in the lens)
  var lens = lensZ(), hdl = handleZ();
  var srch = function (m) { return { stroke: [lens, hdl].concat(m), fill: [lens], add: [hdl], cut: m }; };
  Es['search-check'] = srch([poly([[8, 11], [10, 13], [14, 9]], [0, 1, 0])]);
  Es['search-x'] = srch(smx(11, 11, 2.25));
  Es['search-code'] = srch([chev([[9, 8.5], [6.75, 11], [9, 13.5]], 0.75), chev([[13, 8.5], [15.25, 11], [13, 13.5]], 0.75)]);
  Es['search-slash'] = srch([line(8.5, 13.5, 13.5, 8.5)]);
  // Copy (front sheet carries the mark)
  var front = box(8.5, 8.5, F, F, 4), back = poly([[5.75, 15.5], [E, 15.5], [E, E], [15.5, E], [15.5, 5.75]], [0, 4, 4, 4, 0]);
  var cp = function (m) { return { stroke: [front, back].concat(m), fill: [front], add: [back], cut: m }; };
  Es['copy-plus'] = cp(smp(14.75, 14.75, 2.25));
  Es['copy-minus'] = cp(smm(14.75, 14.75, 2.25));
  Es['copy-x'] = cp(smx(14.75, 14.75, 1.6));
  Es['copy-check'] = cp([poly([[12.5, 14.75], [14, 16.25], [17, 13.25]], [0, 1, 0])]);
  // Scan
  var scn = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  Es['scan-line'] = lines(scn.concat([line(7.5, 12, 16.5, 12)]));
  Es['scan-text'] = lines(scn.concat([line(7.5, 10, 16.5, 10), line(7.5, 14, 13.5, 14)]));
  Es['scan-search'] = lines(scn.concat([circle(11.25, 11.25, 2.75), line(13.5, 13.5, 15.75, 15.75)]));
  // Map pins with a mark in place of the hole
  var pin = poly([[12, F], [4.5, 12], [4.5, E], [19.5, E], [19.5, 12]], [1.5, 4, 7.5, 7.5, 4], true);
  Es['map-pin-check'] = sm(pin, smc(12, 10, 1));
  Es['map-pin-x'] = sm(pin, smx(12, 10, 2));
  Es['map-pin-plus'] = sm(pin, smp(12, 10, 2.5));
  Es['map-pin-minus'] = sm(pin, smm(12, 10, 2.5));
  // Pennants
  var pen = [poly([[6, 4], [19, 9.5], [6, 15]], [1, 1.5, 1], true)], pole = line(6, 4, 6, F);
  Es['flag-triangle-right'] = { stroke: pen.concat([pole]), fill: pen, add: [pole] };
  Es['flag-triangle-left'] = { stroke: pen.concat([pole]).map(mirD), fill: pen.map(mirD), add: [mirD(pole)] };

  // ---- Clocks with a corner badge (open ring stops 5.5 from the badge centre)
  var ringO = arc(12, 12, 9, 9, 81.5, 368.5), hands = poly([[12, 7.5], [12, 12], [15, 12]], [0, 1, 0]);
  var ck = function (m) { return mod([ringO, hands], [ring9()], m, circle(18, 18, 5), { cut: [hands] }); };
  Tw['clock-plus'] = ck(MK.plus(18, 18));
  Tw['clock-minus'] = ck(MK.minus(18, 18));
  Tw['clock-check'] = ck(MK.check(18, 18));
  Tw['clock-x'] = ck(MK.x(18, 18));
  // Clouds (same cloud as cloud-check; marks share its height)
  var cu = cloudAt(0, -0.5, 1);
  Tw['cloud-plus'] = sm(cu, smp(12, 14, 2));
  Tw['cloud-minus'] = sm(cu, smm(12, 14, 2.5));
  Tw['cloud-x'] = sm(cu, smx(12, 14, 1.75));
  Tw['cloud-alert'] = sm(cu, [line(12, 9.5, 12, 13)], { stroke: [cu, line(12, 9.5, 12, 13), dot(12, 16.25)], holes: [circle(12, 16.25, 1.25)] });
  var cuh = cloudAt(0, -3, 1), hail = [dot(8, 20), dot(12, 20), dot(16, 20)];
  Tw['cloud-hail'] = { stroke: [cuh].concat(hail), fill: [cuh], add: hail };

  // ---- Images with a corner badge (as image-plus)
  var imO = poly([[F, 13], [F, E], [E, E], [E, F], [13, F]], [0, R5, R5, R5, 0]), ml = crossX(frame(), 16.5)[0];
  var mnt = poly([[ml, 16.5], [8, 11.5], [11, 14.5], [12.5, 13]], [0, 2, 1.5, 0]);
  var im = function (m) { return mod([imO, mnt, circle(15.5, 7.75, 1.75)], [frame()], m, circle(18, 18, 5), { cut: [mnt], holes: [circle(18, 18, 5), circle(15.5, 7.75, 2)] }); };
  Fi['image-minus'] = im(MK.minus(18, 18));
  Fi['image-check'] = im(MK.check(18, 18));
  Fi['image-x'] = im(MK.x(18, 18));
  // Hearts inside folder and bookmark
  var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  var fh = shift(scD(heartP(), 0.42, [12, 12]), 0, 1.1);
  Fi['folder-heart'] = { stroke: [fC, fh], fill: [fC], cut: [fh], holes: [fh] };
  var bm = poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true), bh = shift(scD(heartP(), 0.38, [12, 12]), 0, -2.6);
  Fi['bookmark-heart'] = { stroke: [bm, bh], fill: [bm], cut: [bh], holes: [bh] };

  // ---- Communication
  var bellO = poly([[12.5, 3.5], [6, 3.5], [6, 15], [4, 17.5], [20, 17.5], [18, 15], [18, 11]], [0, 6, 2.5, 1.25, 1.25, 2.5, 0]);
  var bellC = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), clap = line(10, 20.5, 14, 20.5);
  Co['bell-check'] = mod([bellO, clap], [bellC], MK.check(18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(MK.check(18, 5.5)) });
  Co['bell-x'] = mod([bellO, clap], [bellC], MK.x(18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(MK.x(18, 5.5)) });
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  Co['message-warning'] = { stroke: [bub, line(12, 6.5, 12, 10), dot(12, 13.25)], fill: [bub], cut: [line(12, 6.5, 12, 10)], holes: [circle(12, 13.25, 1.25)] };
  var mq = shift(poly([[10, 12.25], [10, 10.75], [14, 10.75], [14, 13], [12, 14], [12, 15]], [0, 1.75, 1.75, 1.25, 1.25, 0]), 0, -4.5);
  Co['message-question'] = { stroke: [bub, mq, dot(12, 13.75)], fill: [bub], cut: [mq], holes: [circle(12, 13.75, 1.25)] };
  Co['message-code'] = sm(bub, [chev([[10, 8], [7.5, 10.5], [10, 13]], 1), chev([[14, 8], [16.5, 10.5], [14, 13]], 1)]);
  var sqU = [circle(12, 10, 2.5), poly([[7, F], [7, 18.5], [17, 18.5], [17, F]], [0, 3, 3, 0])];
  Co['square-user'] = { stroke: [fr].concat(sqU), fill: [fr], cut: [sqU[1]], holes: [circle(12, 10, 2.5)] };

  // ---- Security and social
  Se['shield-ban'] = inShield([line(9.25, 14.25, 14.75, 8.75)]);
  var ros = LOOK32('badge-check').fill[0];
  Se['badge-plus'] = sm(ros, MK.plus(12, 12));
  Se['badge-minus'] = sm(ros, MK.minus(12, 12));
  Se['badge-x'] = sm(ros, MK.x(12, 12));
  So['heart-crack'] = sm(heartP(), [poly([[12, 6.5], [10.25, 10.5], [13.75, 13], [12, 17]], [0, 1, 1, 0])]);

  // ---- Commerce: tickets
  var tk = poly([[E, 6], [F, 6], [F, 10], [18.5, 12], [F, 14], [F, 18], [E, 18], [E, 14], [5.5, 12], [E, 10]], [3, 3, 1, 2, 1, 3, 3, 1, 2, 1], true);
  Cm['ticket-check'] = sm(tk, smc(12, 12, 1));
  Cm['ticket-x'] = sm(tk, smx(12, 12, 2));
  Cm['ticket-plus'] = sm(tk, smp(12, 12, 2.5));
  Cm['ticket-minus'] = sm(tk, smm(12, 12, 2.5));

  // ---- Games: dice faces (dice already shows five)
  var face = function (ps) { return { stroke: [fr].concat(ps.map(function (p) { return dot(p[0], p[1]); })), fill: [fr], holes: ps.map(function (p) { return circle(p[0], p[1], 1.25); }) }; };
  Ga['dice-1'] = face([[12, 12]]);
  Ga['dice-2'] = face([[8, 8], [16, 16]]);
  Ga['dice-3'] = face([[8, 8], [12, 12], [16, 16]]);
  Ga['dice-4'] = face([[8, 8], [16, 8], [8, 16], [16, 16]]);
  Ga['dice-6'] = face([[8, 8], [16, 8], [8, 12], [16, 12], [8, 16], [16, 16]]);

  // ---- Connectivity
  var wa = function (r) { return arc(12, 19, r, r, 225, 315); };
  Mc['wifi-high'] = lines([wa(4), wa(8.25), dot(12, 19)]);
  Mc['wifi-low'] = lines([wa(4), dot(12, 19)]);

  // ---- -off icons, derived from the current base so they always match it
  var offs = {};
  ['bluetooth', 'timer', 'alarm', 'bug', 'server', 'headphones', 'navigation', 'droplet', 'wine', 'umbrella', 'power'].forEach(function (n) {
    var b = LOOK32(n), sl = centeredSlash(b.stroke), cat = b.cat; delete b.cat;
    b.stroke.push(sl); b.halo.push(sl); b.add.push(sl);
    (offs[cat] = offs[cat] || {})[n + '-off'] = b;
  });

  // ---- New objects
  var lid = arc(12, 8.5, 9, 5, 15, 165), lash = function (a, k) { var p = [12 + 9 * Math.cos(a * Math.PI / 180), 8.5 + 5 * Math.sin(a * Math.PI / 180)], n = unit([5 * Math.cos(a * Math.PI / 180), 9 * Math.sin(a * Math.PI / 180)]); return line(p[0], p[1], p[0] + n[0] * k, p[1] + n[1] * k); };
  Sy['eye-closed'] = lines([lid, lash(50, 2.75), lash(90, 2.75), lash(130, 2.75)]);
  var ticks = [line(12, E, 12, 7), line(12, 17, 12, F), line(E, 12, 7, 12), line(17, 12, F, 12)];
  Pl['crosshair'] = { stroke: [ring9()].concat(ticks), fill: [ring9()], cut: ticks };
  var spokes = [45, 135, 225, 315].map(function (a) { return ray([12, 12], 4, 9, a); });
  Pl['life-buoy'] = { stroke: [ring9(), circle(12, 12, 4)].concat(spokes), fill: [ring9()], cut: [circle(12, 12, 4)].concat(spokes), holes: [circle(12, 12, 4)] };
  Fo['egg'] = { stroke: [smoothClosed([[12, E], [16.5, 7.5], [18.5, 14], [16, 19.5], [12, F], [8, 19.5], [5.5, 14], [7.5, 7.5]])] };
  var cup = poly([[5, E], [19, E], [17.25, F], [6.75, F]], [1.5, 1.5, 3, 3], true), w9 = crossX(cup, 9.5);
  Fo['glass-water'] = { stroke: [cup, line(w9[0], 9.5, w9[1], 9.5)], fill: [cup], cut: [line(w9[0] + 2, 9.5, w9[1] - 2, 9.5)] };
  var fridge = box(5.5, E, 18.5, F, 3.5), f9 = crossX(fridge, 9.5);
  Ho['refrigerator'] = { stroke: [fridge, line(f9[0], 9.5, f9[1], 9.5), line(8.75, 13, 8.75, 16)], fill: [fridge], cut: [line(f9[0] + 2, 9.5, f9[1] - 2, 9.5), line(8.75, 13, 8.75, 16)] };
  var mw = box(E, 5, F, 19, 3.5), win = box(7, 9, 13, 15, 1.5);
  Ho['microwave'] = { stroke: [mw, win, line(17, 9, 17, 15)], fill: [mw], cut: [win, line(17, 9, 17, 15)] };
  Ma['parentheses'] = lines([arc(12.5, 12, 5.5, 9, 115, 245), mirD(arc(12.5, 12, 5.5, 9, 115, 245))].map(function (d) { return d; }));

  var out = [].concat(finalize(Ar, 'Arrows'), finalize(U, 'UI & Text'), finalize(L, 'Layout'), finalize(Es, 'Essentials'), finalize(Tw, 'Time & Weather'),
    finalize(Fi, 'Files & Editing'), finalize(Co, 'Communication'), finalize(Se, 'Security'), finalize(So, 'Social'), finalize(Cm, 'Commerce'),
    finalize(Ga, 'Games & Entertainment'), finalize(Mc, 'Media & Connectivity'), finalize(Sy, 'System'), finalize(Pl, 'Places'), finalize(Fo, 'Food'),
    finalize(Ho, 'Home & Living'), finalize(Ma, 'Math'));
  Object.keys(offs).forEach(function (c) { out = out.concat(finalize(offs[c], c)); });
  return out;
}

if (typeof module !== 'undefined') module.exports = { MORE32 };
