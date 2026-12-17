// v1.6 (Claude): the AI set redrawn around one big sparkle, the first medical icons, person-standing.
// Needs squircle.js + snap.js + cats.js..cats23.js.

// The AI sparkle is now 10.5px tall and always sits top-right. Whatever it overlaps is cut back to a constant
// gap that follows the sparkle's own outline, so every AI icon gets the same badge without hand-fitting each one.
var AI_S = function () { return sp(16.75, 7.25, 5.25); };
var nearShape = function (q, pl, gap) { var inside = false, dm = 1e9;
  for (var i = 1; i < pl.length; i++) { var a = pl[i - 1], b = pl[i];
    if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    dm = Math.min(dm, segDist(q, a, b)); }
  return inside || dm < gap; };
function cutNear(d, pl, gap) {
  var raw = samples(d), closed = /Z\s*$/.test(d), p = [raw[0]], i, j;
  for (i = 1; i < raw.length; i++) { var L = len(sub(raw[i], raw[i - 1])), n = Math.max(1, Math.ceil(L / 0.4)); for (j = 1; j <= n; j++) p.push(add(raw[i - 1], mul(sub(raw[i], raw[i - 1]), j / n))); }
  var ins = p.map(function (q) { return nearShape(q, pl, gap); });
  if (ins.indexOf(true) < 0) return [d];
  var edge = function (a, b) { var lo = 0, hi = 1, ia = nearShape(a, pl, gap); for (var k = 0; k < 18; k++) { var m = (lo + hi) / 2; if (nearShape(add(a, mul(sub(b, a), m)), pl, gap) === ia) lo = m; else hi = m; } return add(a, mul(sub(b, a), (lo + hi) / 2)); };
  var runs = [], run = null;
  for (i = 0; i < p.length; i++) {
    if (!ins[i]) { if (!run) { run = []; if (i > 0) run.push(edge(p[i - 1], p[i])); } run.push(p[i]); }
    else if (run) { run.push(edge(p[i - 1], p[i])); runs.push(run); run = null; } }
  if (run) runs.push(run);
  if (closed && runs.length > 1 && !ins[0] && !ins[p.length - 1]) { var last = runs.pop(); runs[0] = last.concat(runs[0].slice(1)); }
  return runs.filter(function (r) { return r.length > 1; }).map(function (r) { // drop points that lie on a straight line
    var o = [r[0]]; for (var k = 1; k < r.length - 1; k++) { var u = unit(sub(r[k], o[o.length - 1])), v = unit(sub(r[k + 1], r[k])); if (Math.abs(u[0] * v[1] - u[1] * v[0]) > 0.004) o.push(r[k]); }
    o.push(r[r.length - 1]); return 'M ' + o.map(P).join(' L '); });
}
// body: closed shapes (filled in Solid). marks: lines inside the body (cut out in Solid). adds: strokes outside the body.
function aiBadge(o) {
  var S = AI_S(), pl = samples(S), cut = function (ds) { return [].concat.apply([], (ds || []).map(function (d) { return cutNear(d, pl, 2.2); })); };
  var body = cut(o.body), marks = cut(o.marks).concat(o.keep || []), adds = cut(o.adds), all = body.concat(marks, adds); // keep: marks that already clear the sparkle
  return o.body && o.body.length
    ? { stroke: all, fillIn: [S], addFillIn: [S], fill: o.body, cut: marks, add: adds, tint: o.body, tintCut: [sp(16.75, 7.25, 7.6)] }
    : { stroke: all, fillIn: [S], addFillIn: [S], fill: [], add: all, tint: [] };
}

function REDRAWS6() {
  var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
  var chip = box(6, 6, 18, 18, 3.5), pins = [];
  [9, 12, 15].forEach(function (v) { pins.push(line(v, E, v, 6), line(v, 18, v, F), line(E, v, 6, v), line(18, v, F, v)); });
  var page = box(5, E, 19, F, 4), fb = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);
  var bulb = poly([[9, 15], [9, 13.5], [5, 9.5], [5, 3], [19, 3], [19, 9.5], [15, 13.5], [15, 15]], [0, 1.5, 3, 7, 7, 3, 1.5, 0], true);
  var fr = frame(), ml = crossX(fr, 16.5)[0], mr = crossX(fr, 17)[1], mount = poly([[ml, 16.5], [8, 11.5], [12, 15], [15.5, 12], [mr, 17]], [0, 2, 2, 2, 0]);
  var lens = circle(11, 11, 8), handle = line(11 + 8 * 0.7071, 11 + 8 * 0.7071, F, F);
  var corners = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  var vid = box(E, 5, F, 19, 4.5), tri = poly([[10, 9], [15, 12], [10, 15]], [1, 1, 1], true);
  var head = circle(7, 10, 3), torso = poly([[E, F], [E, 18], [11, 18], [11, F]], [0, 3.5, 3.5, 0]), torsoC = poly([[E, F], [E, 18], [11, 18], [11, F]], [0.5, 3.5, 3.5, 0.5], true);
  var sIn = sp(12, 12, 5.25), sLens = sp(11, 11, 4.5), sShield = sp(12, 10.75, 4.75);
  // brain: lobes drawn like the cloud (every corner a squircle, inside ones too), a stem, and one coiled fold
  var brainO = poly([[E, 15.5], [E, 9.5], [6.5, 9.5], [6.5, 4], [17.5, 4], [17.5, 8], [F, 8], [F, 15.5], [16, 15.5], [16, 20.5], [12.25, 20.5], [12.25, 15.5]],
    [3, 3, 1.5, 3.5, 3.5, 1.5, 3, 3, 1, 1.5, 1.5, 1], true);
  var fold = poly([[7, 12.25], [10.25, 12.25], [10.25, 8.5], [14, 8.5], [14, 11.75], [17.25, 11.75]], [0, 1.6, 1.6, 1.6, 1.6, 0]);
  var ai = {
    'ai-chat': aiBadge({ body: [bub] }),
    'ai-chip': aiBadge({ body: [box(5.5, 8.5, 15.5, 18.5, 3)], adds: [line(E, 11.5, 5.5, 11.5), line(E, 15.5, 5.5, 15.5), line(8.5, 18.5, 8.5, F), line(12.5, 18.5, 12.5, F), line(15.5, 15.5, 18, 15.5), line(8.5, 8.5, 8.5, 6)] }),
    'ai-cloud': aiBadge({ body: [cloud()] }),
    'ai-code': aiBadge({ adds: [chev([[8, 12], [3.5, 16.5], [8, 21]], 1.5), chev([[11.5, 12], [16, 16.5], [11.5, 21]], 1.5)] }),
    'ai-document': aiBadge({ body: [page], marks: [line(8.5, 12.5, 15.5, 12.5), line(8.5, 16.5, 13, 16.5)] }),
    'ai-edit': aiBadge({ body: [pen([19.5, 19.5], [-1, -1], 15, 4.5)] }),
    'ai-folder': aiBadge({ body: [fb] }),
    'ai-idea': aiBadge({ body: [bulb], adds: [line(9.5, 18, 14.5, 18), line(10.5, 20.5, 13.5, 20.5)] }),
    'ai-image': aiBadge({ body: [fr], marks: [mount] }),
    'ai-settings': aiBadge({ body: [gear6()], keep: [circle(11.75, 12.25, 2.75)] }),
    'ai-text': aiBadge({ adds: [line(E, 5.5, 12, 5.5), line(E, 10.5, 12, 10.5), line(E, 15.5, F, 15.5), line(E, 20.5, 13.5, 20.5)] }),
    'ai-user': { stroke: [head, torso], fillIn: [AI_S()], addFillIn: [AI_S()], fill: [head, torsoC], tint: [head, torsoC] },
    'ai-video': aiBadge({ body: [vid], marks: [tri] }),
    'ai-voice': aiBadge({ adds: [line(4.5, 10.5, 4.5, 14.5), line(8.5, 6.5, 8.5, 18.5), line(12.5, 12.5, 12.5, 16.5), line(16.5, 14.5, 16.5, 18)] }),
    'ai-scan': loose(corners, [sIn]),
    'ai-search': inner([lens, handle], [lens], sLens, { add: [handle] }),
    'ai-shield': inner([shield()], [shield()], sShield),
    'magic-wand': loose([line(4, 20, 12.5, 11.5)], [AI_S(), sp(6, 6.5, 2.75), sp(19, 18.5, 2.25)]),
    'brain': { stroke: [brainO, fold], fill: [brainO], cut: [fold] },
  };
  // person-standing: a pictogram (head, body, a line where the legs part) instead of a stick figure
  var pBody = poly([[9.25, 20.5], [7.5, 10.75], [16.5, 10.75], [14.75, 20.5]], [1, 3, 3, 1], true), pHead = circle(12, 5.5, 2.25), legs = line(12, 20.5, 12, 16.5);
  var health = { 'person-standing': { stroke: [pHead, pBody, legs], fill: [pHead, pBody], cut: [line(12, 18.5, 12, 16.5)] } };
  return [].concat(finalize(ai, 'AI'), finalize(health, 'Health'));
}

// Medical: the first few. More to come as a proper pass.
function MEDICAL() {
  var I = {};
  var rBowl = poly([[6.5, 4.5], [11, 4.5], [11, 10.5], [6.5, 10.5]], [0, 3, 3, 0]);
  I['rx'] = lines([line(6.5, 4.5, 6.5, 15.5), rBowl, line(9, 10.5, 18.5, 20), line(18, 12.5, 11, 20)]);
  var earU = poly([[4.5, 3.5], [4.5, 8.5], [12.5, 8.5], [12.5, 3.5]], [0, 4, 4, 0]), tube = poly([[8.5, 8.5], [8.5, 19.5], [17.5, 19.5], [17.5, 12.5]], [0, 4.5, 4.5, 0]), chest = circle(17.5, 10, 2.5);
  I['stethoscope'] = { stroke: [earU, tube, chest], fill: [], add: [earU, tube, chest], tint: [] };
  var mBowl = poly([[9, 10.5], [12, 10.5], [12, 14], [9, 14]], [0, 1.75, 1.75, 0]);
  I['file-rx'] = inDoc([line(9, 10.5, 9, 18), mBowl, line(10.5, 14, 15.5, 18.5), line(15.5, 14.5, 12, 18.5)]);
  return finalize(I, 'Health');
}

if (typeof module !== 'undefined') module.exports = { REDRAWS6, MEDICAL };
