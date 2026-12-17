// 2026-10-28, Laksh's audit (Figma comments on Page 2), piles 2 and 3: the icons he asked to redo or improve.
// Each was compared with the Hugeicons version first. Needs squircle.js + snap.js + cats.js..cats48.js.

function REDRAWS17() {
  var I = {}, fr = frame();

  // key-02: the upright key read as a face (a dot in a box). Now a plain round bow, the shaft, and two teeth.
  var bow2 = circle(12, 7.25, 4.25), shaft2 = line(12, 11.5, 12, F), teeth2 = [line(12, 15, 15.25, 15), line(12, 19, 14.75, 19)];
  I['key-02'] = { stroke: [bow2, shaft2].concat(teeth2), fill: [bow2], add: [shaft2].concat(teeth2), holes: [circle(12, 7.25, 1.75)] };

  // send-02: read as a cursor. Now the other paper plane people know: flat, pointing right, with its fold.
  var pl = poly([[3.5, 4], [20.5, 12], [3.5, 20], [7, 12]], [0.75, 1, 0.75, 0.75], true);
  I['send-02'] = { stroke: [pl, line(7, 12, 12.5, 12)], fill: [pl], cut: [line(8, 12, 12.5, 12)] };

  // table: read as a layout. Now a data table: a header row, a row line and a column.
  var hy = crossX(fr, 9), ry = crossX(fr, 15);
  I['table'] = { stroke: [fr, line(hy[0], 9, hy[1], 9), line(ry[0], 15, ry[1], 15), line(12, 9, 12, F)], fill: [fr],
    cut: [line(hy[0] + 2, 9, hy[1] - 2, 9), line(ry[0] + 2, 15, ry[1] - 2, 15), line(12, 11, 12, 19)] };

  // files: the sheet behind floated. Now it is drawn up to the front page's edges, which hide the rest of it.
  var fpC = poly([[8, 7], [15.5, 7], [20, 11.5], [20, F], [8, F]], [3.5, 1.5, 1.5, 3.5, 3.5], true), ffold = poly([[15.5, 7], [15.5, 11.5], [20, 11.5]], [0, 2, 0]);
  var behind = poly([[8, 17], [4, 17], [4, E], [13, E], [13, 7]], [0, 3.5, 3.5, 3.5, 0]);
  I['files'] = { stroke: [fpC, ffold, behind], fill: [fpC], cut: [poly([[15.5, 8.5], [15.5, 11.5], [18.5, 11.5]], [0, 2, 0])], add: [behind] };

  // folder-open: Solid filled the whole back panel behind the flap and Duotone tinted only the flap, so the three
  // styles disagreed. Now Solid shows only the back's top edge above the flap, and Duotone tints both.
  var back = poly([[E, 17], [E, 4], [8.75, 4], [10.75, 6.5], [17.5, 6.5], [17.5, 10.5]], [0, 3, 1.5, 1.5, 3, 0]);
  back = back.replace(/^M [^ ]+ [^ ]+/, 'M ' + P([E + 1.424929, 17]));
  var backTop = back + ' Z'; // the back closed along a diagonal that the flap covers, so its left edge runs down to the flap as in Stroke
  var flap = poly([[6.25, 10.5], [F, 10.5], [17.75, 20], [E, 20]], [1.5, 1.5, 2.5, 2.5], true);
  I['folder-open'] = { stroke: [back, flap], fill: [backTop], halo: [flap], addFill: [flap], tint: [backTop, flap] };

  // file-lock: the lock inside the page was too small to read. Now a full-size lock at the bottom right, and the page
  // stops 2 short of it.
  var lockB = box(12.5, 14.5, F, F, 2), shackle = poly([[14.5, 14.5], [14.5, 12], [19, 12], [19, 14.5]], [0, 2.25, 2.25, 0]);
  var pageO = poly([[10.25, F], [4, F], [4, E], [13, E], [17.5, 7.5], [17.5, 9.75]], [0, 3.5, 3.5, 1.5, 1.5, 0]);
  var pageC = poly([[4, F], [4, E], [13, E], [17.5, 7.5], [17.5, 12], [12.5, 12], [12.5, F]], [3.5, 3.5, 1.5, 1.5, 0, 0, 0], true);
  var pfold = poly([[13, E], [13, 7.5], [17.5, 7.5]], [0, 2, 0]);
  I['file-lock'] = { stroke: [pageO, pfold, lockB, shackle], fill: [pageC], cut: [poly([[13, 4.5], [13, 7.5], [16, 7.5]], [0, 2, 0])], halo: [lockB, shackle], addFill: [lockB], add: [shackle], holes: [], tint: [poly([[4, F], [4, E], [13, E], [17.5, 7.5], [17.5, F]], [3.5, 3.5, 1.5, 1.5, 0], true), lockB] };

  // download-check: the tick floated high above the tray. Now it sits down in it.
  I['download-check'] = lines([poly([[E, 15], [E, F], [F, F], [F, 15]], [0, 4, 4, 0]), poly([[7.5, 11.5], [11, 15], [16.5, 9.5]], [0, 1, 0])]);

  // heart-off: the slash ran corner to corner, overhanging the heart 2.7 at the top left but 7.8 at the bottom right,
  // where the heart narrows to its tip. It now stops 2.8 past the heart at both ends.
  var ho = offOf({ name: 'heart', stroke: [heartP()], fill: [heartP()] });
  ['stroke', 'add'].forEach(k => ho[k] = ho[k].map(d => d === line(3, 3, 21, 21) ? line(3, 3, 17.5, 17.5) : d));
  I['heart-off#'] = ho;

  // battery-charging: the bolt was a thin squiggle. Now a proper bolt, solid in every style.
  var bat = box(E, 6, 18.5, 18, 3.5), bolt = poly([[12.25, 8], [8.25, 12.75], [11, 12.75], [10.25, 16], [14.25, 11.25], [11.5, 11.25]], [0.4, 0.4, 0.3, 0.4, 0.4, 0.3], true);
  I['battery-charging'] = { stroke: [bat, line(F, 10, F, 14)], fill: [bat], add: [line(F, 10, F, 14)], fillIn: [bolt], holes: [bolt] };

  // clapperboard: the striped arm sat apart from the board. Now one board: the clapper band across the top with its
  // two stripes.
  var cb = crossX(fr, 8.5);
  var stripes = [line(7.5, 8.5, 10, 3.1), line(12.5, 8.5, 15, 3.05)];
  I['clapperboard'] = { stroke: [fr, line(cb[0], 8.5, cb[1], 8.5)].concat(stripes), fill: [fr], cut: [line(cb[0] - 2, 8.5, cb[1] + 2, 8.5), line(7.5, 8.5, 10.9, 1.2), line(12.5, 8.5, 15.9, 1.2)] };

  // notebook: now the cover with its rings crossing the spine edge and two lines of writing (the old rings were on a
  // curved corner).
  var nb = box(4.5, E, 19.5, F, [2, 3.5, 3.5, 2]), rings = [7.5, 12, 16.5].map(y => line(E, y, 6.5, y)), text = [line(10, 8, 15.5, 8), line(10, 11.5, 13.5, 11.5)];
  I['notebook'] = { stroke: [nb].concat(rings, text), fill: [nb], add: rings, cut: text };

  // sunset: read as a download into a tray. Now the half sun on the horizon, two rays, a shorter line under the
  // horizon, and a small chevron above pointing down.
  var sunA = 'M 8 16' + arcSeg(12, 16, 4, 4, 180, 360), sunC = sunA + ' Z';
  var srays = [215, 325].map(a => ray([12, 16], 6.25, 8, a)), down = chev([[9.75, 4], [12, 6.25], [14.25, 4]], 1.25);
  I['sunset'] = { stroke: [sunA, line(E, 16, F, 16), line(8, 19.5, 16, 19.5), down].concat(srays), fill: [sunC], add: [line(E, 16, F, 16), line(8, 19.5, 16, 19.5), down].concat(srays) };

  // road: three slashes on their own, then a horizon that read as a T. Now the road from above, like Hugeicons and
  // Pikaicons draw it: its two edges and the dashed centre line.
  I['road'] = lines([line(5, E, 5, F), line(19, E, 19, F), line(12, 3.5, 12, 6.5), line(12, 10.5, 12, 13.5), line(12, 17.5, 12, 20.5)]);

  // ethereum: now the outline mark: a tall diamond with the crease across its lower half.
  var eth = poly([[12, 2.5], [19, 12.25], [12, 21.5], [5, 12.25]], [1.5, 1.5, 1.5, 1.5], true), crease = poly([[5.6, 12.4], [12, 15.5], [18.4, 12.4]], [0, 1.5, 0]);
  I['ethereum'] = { stroke: [eth, crease], fill: [eth], cut: [poly([[7.5, 13.3], [12, 15.5], [16.5, 13.3]], [0, 1.5, 0])] };

  // planet: the ring was two stubs. Now it passes across the planet's face (with a gap in the outline either side, so
  // it reads as in front) and behind it.
  var pc = [12, 12], prr = 5, tilt = -22 * Math.PI / 180, ex = 9.25, ey = 3;
  var ell = t => { var a = t * Math.PI / 180; return add(pc, rot([ex * Math.cos(a), ey * Math.sin(a)], tilt)); };
  var cross = (t0, t1, want) => { for (var i = 0; i < 60; i++) { var m = (t0 + t1) / 2, f = d => len(sub(ell(d), pc)) - want; if (f(t0) * f(m) <= 0) t1 = m; else t0 = m; } return (t0 + t1) / 2; };
  var ellPath = (t0, t1) => { var pts = []; for (var t = t0; t <= t1 + 1e-6; t += (t1 - t0) / 24) pts.push(ell(t)); return 'M ' + pts.map(P).join(' L '); };
  var fA = cross(0, 90, prr), fB = cross(90, 180, prr), gapR = prr + 2;
  var front = ellPath(0, 180), backL = ellPath(180, cross(180, 270, gapR)), backR = ellPath(cross(270, 360, gapR), 360);
  var ang = p => Math.atan2(p[1] - pc[1], p[0] - pc[0]) * 180 / Math.PI, aA = ang(ell(fA)), aB = ang(ell(fB)), dg = 2.2 / prr * 180 / Math.PI;
  var bodyArcs = ['M ' + P([pc[0] + prr * Math.cos((aA + dg) * Math.PI / 180), pc[1] + prr * Math.sin((aA + dg) * Math.PI / 180)]) + arcSeg(pc[0], pc[1], prr, prr, aA + dg, aB - dg),
    'M ' + P([pc[0] + prr * Math.cos((aB + dg) * Math.PI / 180), pc[1] + prr * Math.sin((aB + dg) * Math.PI / 180)]) + arcSeg(pc[0], pc[1], prr, prr, aB + dg, aA + 360 - dg)];
  // Duotone tints the face above the ring: round the top of the planet, then back along the ring, 2 clear of it.
  var face = [], degs = Math.PI / 180;
  for (var g = aB + dg; g <= aA + 360 - dg + 1e-6; g += (aA + 360 - 2 * dg - aB) / 32) face.push([pc[0] + prr * Math.cos(g * degs), pc[1] + prr * Math.sin(g * degs)]);
  for (var t = fA; t <= fB + 1e-6; t += (fB - fA) / 16) { var a = ell(t), b = ell(t + 0.5), nn = unit([-(b[1] - a[1]), b[0] - a[0]]); if (nn[0] * (pc[0] - a[0]) + nn[1] * (pc[1] - a[1]) < 0) nn = mul(nn, -1); face.push(add(a, mul(nn, 2))); }
  var faceP = 'M ' + face.map(P).join(' L ') + ' Z';
  I['planet'] = { stroke: bodyArcs.concat([front, backL, backR]), fill: [circle(pc[0], pc[1], prr)], halo: [front], add: [front, backL, backR], tint: [faceP] };

  // refrigerator: read as a phone. Now the freezer door over the fridge door, each with its handle.
  var fz = box(5, E, 19, F, 4), dv = crossX(fz, 10);
  I['refrigerator'] = { stroke: [fz, line(dv[0], 10, dv[1], 10), line(8.5, 6.25, 8.5, 7), line(8.5, 13.5, 8.5, 16.5)], fill: [fz], cut: [line(dv[0] + 2, 10, dv[1] - 2, 10), line(8.5, 6.25, 8.5, 7), line(8.5, 13.5, 8.5, 16.5)] };

  // eraser: the rounded capsule read as a pill. Now a block leaning on the line it rubs out, with its sleeve band.
  var er = poly([[13, F], [8, F], [3.5, 16.5], [13, 7], [20, 14]], [0.75, 1, 2, 2, 2], true), band = line(6.85, 13.15, 13.85, 20.15);
  I['eraser'] = { stroke: [er, band, line(13, F, F, F)], fill: [er], cut: [line(8.25, 14.55, 12.4, 18.7)], add: [line(13, F, F, F)] };

  // ruler: same pill problem. Now a straight-edged rule on the diagonal with ticks of two lengths.
  var rl = box(2.25, 8.5, 21.75, 15.5, 2), ticks = [[6, 3], [10, 2], [14, 3], [18, 2]].map(t => line(t[0], 8.5, t[0], 8.5 + t[1]));
  I['ruler'] = { stroke: [rl].concat(ticks).map(d => rotD(d, -45)), fill: [rotD(rl, -45)], cut: ticks.map(t => rotD(t.replace(/^M ([\d.]+) 8.5/, 'M $1 9.5'), -45)) };

  // cooking-pot: now a pot with a domed lid and its knob, sitting on a rim that runs out past the pot as handles.
  var potO = poly([[5, 11], [5, F], [19, F], [19, 11]], [0, 5, 5, 0]), potC = poly([[5, 11], [5, F], [19, F], [19, 11]], [0, 5, 5, 0], true);
  var lidP = [[6.5, 11], [6.5, 9.5], [12, 6], [17.5, 9.5], [17.5, 11]], lidO = poly(lidP, [0, 2, 6, 2, 0]), lidC = poly(lidP, [0, 2, 6, 2, 0], true), rim = line(E, 11, F, 11), knob = line(12, 6.4, 12, 3.75);
  I['cooking-pot'] = { stroke: [potO, rim, lidO, knob], fill: [potC], halo: [rim], add: [rim, knob], addFill: [lidC] };

  // carrot: read as a cone. Now a long, rounded root with a soft crown, three leaves fanning out of it and two
  // grooves across it.
  var cT = [4, 20], cu = unit([1, -1]), cn = unit([1, 1]), cC = add(cT, mul(cu, 12.5));
  var crown = add(cC, mul(cu, 2.5)), cR = add(cC, mul(cn, 3.5)), cL = sub(cC, mul(cn, 3.5));
  var root = poly([cT, cR, crown, cL], [0.75, 2, 3, 2], true);
  var leaves = [-38, 0, 38].map(a => { var d = rot(cu, a * Math.PI / 180), e = add(crown, mul(d, a ? 3.75 : 4.5)); return line(crown[0], crown[1], e[0], e[1]); });
  var groove = (f, out) => { var a = add(cT, mul(sub(cL, cT), f)), s0 = sub(a, mul(cn, out)), b = add(a, mul(cn, 2.5)); return line(s0[0], s0[1], b[0], b[1]); };
  var grooves = [groove(0.45, 0), groove(0.72, 0)], groovesCut = [groove(0.45, 2.5), groove(0.72, 2.5)];
  var big = d => scD(d, 1.3);
  I['carrot'] = { stroke: [root].concat(leaves, grooves).map(big), fill: [big(root)], add: leaves.map(big), cut: groovesCut.map(big) };

  // cloud-snow: now a smaller cloud with snow falling under it in two staggered rows.
  var sc = cloudAt(2.4, -1.3, 0.8), flakes = [[8, 17.25], [12, 17.25], [16, 17.25], [10, 20.75], [14, 20.75]].map(p => circle(p[0], p[1], 1.1));
  I['cloud-snow'] = { stroke: [sc], fill: [sc], fillIn: flakes, addFillIn: flakes };

  // scale: the pans were small and the strings closed up at 16px. Now the pans are wide, hang well below the beam,
  // and the post stands on a broad base.
  var pan = cx => ({ str: poly([[cx - 2.75, 14], [cx, 7], [cx + 2.75, 14]], [0, 0, 0]), bowl: 'M ' + P([cx - 3, 14]) + ' L ' + P([cx + 3, 14]) + arcSeg(cx, 14, 3, 3, 0, 180) + ' Z' });
  var pL = pan(6), pR = pan(18), beam = line(6, 7, 18, 7), post = line(12, E, 12, 20.5), base = line(7.5, 20.5, 16.5, 20.5);
  I['scale'] = { stroke: [beam, post, base, pL.str, pR.str, pL.bowl, pR.bowl], fill: [pL.bowl, pR.bowl], add: [beam, post, base, pL.str, pR.str] };

  return finalize(I, 'Redraws');
}
