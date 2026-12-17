// v1.1 batch: extends Tools, Social, Charts, Health, Interface 2. Needs squircle.js + cats.js..cats14.js.
function TOOLS2() {
  var I = {};
  // one closed outline: notched head (centre C, radius 6) + capsule handle along the down-left diagonal
  var C = [15, 9], u = [-Math.SQRT1_2, Math.SQRT1_2], n1 = [Math.SQRT1_2, Math.SQRT1_2], dN = [Math.SQRT1_2, -Math.SQRT1_2], t = Math.sqrt(32);
  var J1 = add(add(C, mul(u, t)), mul(n1, 2)), J2 = sub(add(C, mul(u, t)), mul(n1, 2)), Ec = add(C, mul(u, 13.5)), E1 = add(Ec, mul(n1, 2));
  var nb = add(C, mul(dN, 2.5)), f1 = sub(nb, mul(n1, 1.75)), f2 = add(nb, mul(n1, 1.75)), ang = p => Math.atan2(p[1] - C[1], p[0] - C[0]) * 180 / Math.PI;
  var wr = 'M ' + P(J2) + arcSeg(15, 9, 6, 6, ang(J2), 298) + ' L ' + P(f1) + ' L ' + P(f2) + ' L ' + P(add(C, mul([Math.cos(-28 * Math.PI / 180), Math.sin(-28 * Math.PI / 180)], 6))) +
    arcSeg(15, 9, 6, 6, 332, ang(J1) + 360) + ' L ' + P(E1) + arcSeg(Ec[0], Ec[1], 2, 2, 45, 225) + ' Z';
  I['wrench'] = { stroke: [wr] };
  var hHead = box(5, 3.5, 19, 9, 2), hHandle = poly([[10.25, 9], [10.25, 21.5], [13.75, 21.5], [13.75, 9]], [0, 1.75, 1.75, 0]);
  var hm = [hHead, hHandle].map(d => scD(rotD(d, -45), 0.92));
  I['hammer'] = { stroke: hm, fill: [hm[0], scD(rotD(poly([[10.25, 9], [10.25, 21.5], [13.75, 21.5], [13.75, 9]], [0.5, 1.75, 1.75, 0.5], true), -45), 0.92)] };
  var grip = box(8.5, 2.5, 15.5, 12.5, 3), groove = line(12, 6, 12, 9), ferrule = line(10, 14.5, 14, 14.5), shaftS = line(12, 14.5, 12, 21.5);
  var sd = [grip, groove, ferrule, shaftS].map(d => rotD(d, 45));
  I['screwdriver'] = { stroke: sd, fill: [sd[0]], cut: [sd[1]], add: [sd[2], sd[3]] };
  var torch = poly([[6, E], [18, E], [18, 5.5], [15.5, 9.5], [15.5, F], [8.5, F], [8.5, 9.5], [6, 5.5]], [1.5, 1.5, 1, 1, 2, 2, 1, 1], true), sw = line(12, 13, 12, 15.5);
  I['flashlight'] = { stroke: [torch, sw, line(6.5, 6.5, 17.5, 6.5)], fill: [torch], cut: [sw, line(8, 6.5, 16, 6.5)] };
  return finalize(I, 'Tools');
}

function SOCIAL2() {
  var I = {};
  var eyes = [dot(9, 9.5), dot(15, 9.5)], eyeH = [circle(9, 9.5, 1.25), circle(15, 9.5, 1.25)];
  var grin = poly([[7.5, 13.5], [16.5, 13.5], [12, 18]], [0.75, 0.75, 3.5], true);
  I['laugh'] = { stroke: [ring9()].concat(eyes, [grin]), fill: [ring9()], holes: eyeH.concat([poly([[7, 13], [17, 13], [12, 18.75]], [1, 1, 4], true)]) };
  var wink = line(13.5, 9.75, 16.5, 9.75), sm = arc(12, 12.5, 4, 4, 30, 150);
  I['wink'] = { stroke: [ring9(), dot(9, 9.5), wink, sm], fill: [ring9()], holes: [circle(9, 9.5, 1.25)], cut: [wink, sm] };
  I['surprised'] = { stroke: [ring9()].concat(eyes, [circle(12, 15, 2)]), fill: [ring9()], holes: eyeH.concat([circle(12, 15, 2.25)]) };
  var sl = line(4, 4, 20, 20);
  I['heart-off'] = { stroke: [heartP(), sl], fill: [heartP()], halo: [sl], add: [sl] };
  var so = 10, si = 5.25, outer = [], rr = [];
  for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? si : so; outer.push([12 + rad * Math.cos(a), 12.5 + rad * Math.sin(a)]); rr.push(k % 2 ? 1 : 1.25); }
  var starP = poly(outer, rr, true), half = poly([outer[0], outer[9], outer[8], outer[7], outer[6], outer[5]], [1.25, 1, 1.25, 1, 1.25, 0.5], true);
  I['star-half'] = { stroke: [starP], fillIn: [half], fill: [], add: [starP], addFillIn: [half], tint: [] };
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true), hs = shift(scD(heartP(), 0.42, [12, 12]), 0, -1.5);
  I['message-heart'] = { stroke: [bub, hs], fill: [bub], holes: [shift(scD(heartP(), 0.5, [12, 12]), 0, -1.5)], fillIn: [], tint: [bub] };
  return finalize(I, 'Social');
}

function CHARTS2() {
  var I = {};
  I['chart-column-decreasing'] = lines([axes(), line(8.5, 16.5, 8.5, 7), line(13, 16.5, 13, 10.5), line(17.5, 16.5, 17.5, 13.5)]);
  I['chart-funnel'] = { stroke: [box(E, 4, F, 8, 1.75), box(6.5, 10, 17.5, 14, 1.75), box(9.5, 16, 14.5, 20, 1.75)] };
  return finalize(I, 'Charts');
}

function HEALTH2() {
  var I = {};
  var tooth = smoothClosed([[12, 6], [15.5, 3.5], [19.5, 5], [19.5, 10], [17.5, 15], [16.5, 20.5], [14.5, 20.5], [12, 15.5], [9.5, 20.5], [7.5, 20.5], [6.5, 15], [4.5, 10], [4.5, 5], [8.5, 3.5]]);
  I['tooth'] = { stroke: [tooth] };
  var ps = [line(5.5, 9, 18.5, 9), line(12, 9, 12, 14.5), poly([[8.5, 20.5], [12, 14.5], [15.5, 20.5]], [0, 1.5, 0])], hd = circle(12, 4.5, 2);
  I['person-standing'] = loose(ps, [hd]);
  var cap = box(5.5, E, 18.5, 7.5, 1.5), body = poly([[7, 7.5], [7, F], [17, F], [17, 7.5]], [0, 3, 3, 0]), bodyC = poly([[7, 7.5], [17, 7.5], [17, F], [7, F]], [0.5, 0.5, 3, 3], true), pl = [line(12, 11.5, 12, 16.5), line(9.5, 14, 14.5, 14)];
  I['pill-bottle'] = { stroke: [cap, body].concat(pl), fill: [cap, bodyC], cut: pl };
  return finalize(I, 'Health');
}

function UI3() {
  var I = {};
  var knobs = [circle(15, 7, 2.5), circle(9, 17, 2.5)];
  I['sliders-horizontal'] = { stroke: [line(E, 7, 12.5, 7), line(17.5, 7, F, 7), line(E, 17, 6.5, 17), line(11.5, 17, F, 17)].concat(knobs), fill: [], add: [line(E, 7, 12.5, 7), line(17.5, 7, F, 7), line(E, 17, 6.5, 17), line(11.5, 17, F, 17)], addFill: knobs, tint: [] };
  I['sliders-vertical'] = (o => ({ stroke: o.stroke.map(d => rotD(d, 90)), fill: [], add: o.add.map(d => rotD(d, 90)), addFill: o.addFill.map(d => rotD(d, 90)), tint: [] }))(I['sliders-horizontal']);
  var field = box(E, 7, F, 17, 3.5), cur = line(8, 10, 8, 14);
  I['text-input'] = { stroke: [field, cur], fill: [field], cut: [cur] };
  var mini = box(12, 12, 17.5, 16.5, 1.25);
  I['picture-in-picture'] = { stroke: [frame()], fillIn: [mini], fill: [frame()], holes: [box(10.75, 10.75, 18.75, 17.75, 2)], addFill: [box(12.5, 12.5, 17, 16, 1)] };
  return finalize(I, 'Interface 2');
}

if (typeof module !== 'undefined') module.exports = { TOOLS2, SOCIAL2, CHARTS2, HEALTH2, UI3 };
