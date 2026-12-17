// 2026-10-15: every -off icon redrawn the way Hugeicons and Lucide draw them (Laksh's live review). The object keeps its
// full size and every part; the slash runs corner to corner; below-left of the slash the object meets it, above-right
// it is cut back with a 2px gap. The old off() shrank the object to about 70% at the same stroke, which clumped the
// detailed ones (camera, eye, map-pin) and dropped parts (timer's top bar).
// Needs squircle.js + snap.js + cats.js..cats36.js.

// Centre of the slash to the centre of the nearest stroke kept above-right of it: a 2px clear gap at a 2px stroke.
var OFF_GAP = 4;
// Signed distance from the slash's centre line (y = x): above-right is positive.
var offSide = p => (p[0] - p[1]) / Math.SQRT2;
var offKeep = p => offSide(p) <= 1e-9 || offSide(p) >= OFF_GAP - 1e-9;
// Lines and holes cut into a Solid body keep a clear gap on both sides of the slash: a mark that runs into the slash
// leaves thin black and white slivers next to it (server-off's dot, map-pin-off's hole).
var OFF_MARK = [-2.75, OFF_GAP + 1.75];
var offKeepMark = p => offSide(p) <= OFF_MARK[0] || offSide(p) >= OFF_MARK[1];
var offLerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
var offAt = (s, t) => { var a = offLerp(s[0], s[1], t), b = offLerp(s[1], s[2], t), c = offLerp(s[2], s[3], t), d = offLerp(a, b, t), e = offLerp(b, c, t); return offLerp(d, e, t); };
// The part of cubic `s` between t0 and t1.
var offPart = (s, t0, t1) => {
  var cut = (s, t) => { var a = offLerp(s[0], s[1], t), b = offLerp(s[1], s[2], t), c = offLerp(s[2], s[3], t), d = offLerp(a, b, t), e = offLerp(b, c, t), m = offLerp(d, e, t); return [[s[0], a, d, m], [m, e, c, s[3]]]; };
  var left = t1 < 1 ? cut(s, t1)[0] : s;
  return t0 > 0 ? cut(left, t0 / t1)[1] : left;
};

// Splits one stroke path where it enters the strip the gap takes out, and returns the pieces that stay.
// Absolute M, L, C and Z only (all the engine writes). A path the strip never touches comes back unchanged.
function offTrim(d, keep) {
  keep = keep || offKeep;
  var t = d.trim().split(/[\s,]+/), i = 0, subs = [], cur, p, cmd, num = () => +t[i++];
  while (i < t.length) {
    if (/^[MLCZ]$/.test(t[i])) cmd = t[i++];
    if (cmd === 'M') { p = [num(), num()]; cur = { segs: [], closed: false, start: p }; subs.push(cur); cmd = 'L'; }
    else if (cmd === 'L') { var q = [num(), num()]; cur.segs.push({ line: true, s: [p, offLerp(p, q, 1 / 3), offLerp(p, q, 2 / 3), q] }); p = q; }
    else if (cmd === 'C') { var a = [num(), num()], b = [num(), num()], c = [num(), num()]; cur.segs.push({ line: false, s: [p, a, b, c] }); p = c; }
    else if (cmd === 'Z') { if (Math.hypot(p[0] - cur.start[0], p[1] - cur.start[1]) > 1e-6) cur.segs.push({ line: true, s: [p, offLerp(p, cur.start, 1 / 3), offLerp(p, cur.start, 2 / 3), cur.start] }); cur.closed = true; p = cur.start; cmd = null; }
    else throw new Error('offTrim: cannot read ' + t[i] + ' in ' + d);
  }
  // Kept intervals of each segment, found by sampling and refined by bisection.
  var touched = false;
  subs.forEach(sub => sub.segs.forEach(g => {
    var N = 48, iv = [], on = keep(g.s[0]), from = on ? 0 : null, prev = 0;
    for (var k = 1; k <= N; k++) {
      var tt = k / N, now = keep(offAt(g.s, tt));
      if (now !== on) {
        var lo = prev, hi = tt;
        for (var j = 0; j < 40; j++) { var mid = (lo + hi) / 2; if (keep(offAt(g.s, mid)) === on) lo = mid; else hi = mid; }
        if (on) iv.push([from, lo]); else from = hi;
        on = now; touched = true;
      }
      prev = tt;
    }
    if (on) iv.push([from, 1]);
    if (!iv.length) touched = true;
    g.iv = iv;
  }));
  if (!touched) return [d];
  // Join the kept intervals into pieces; a closed outline cut somewhere joins its last piece to its first.
  var out = [], f = n => +n.toFixed(2), P = q => f(q[0]) + ' ' + f(q[1]);
  subs.forEach(sub => {
    var pieces = [], open = null;
    sub.segs.forEach((g, gi) => g.iv.forEach(([a, b]) => {
      var part = { line: g.line, s: offPart(g.s, a, b) };
      if (open && a === 0 && open.end === gi - 1) open.segs.push(part); else { open = { segs: [part], first: gi === 0 && a === 0 }; pieces.push(open); }
      open.end = b === 1 ? gi : -2;
    }));
    var whole = pieces.length === 1 && pieces[0].first && pieces[0].end === sub.segs.length - 1;
    if (sub.closed && pieces.length > 1 && pieces[0].first && pieces[pieces.length - 1].end === sub.segs.length - 1) pieces[0].segs = pieces.pop().segs.concat(pieces[0].segs);
    pieces.forEach(pc => {
      var len = pc.segs.reduce((n, g) => n + Math.hypot(g.s[3][0] - g.s[0][0], g.s[3][1] - g.s[0][1]), 0);
      if (!whole && len < 2) return; // a short piece left by the cut reads as a stray mark
      out.push('M ' + P(pc.segs[0].s[0]) + pc.segs.map(g => g.line ? ' L ' + P(g.s[3]) : ' C ' + P(g.s[1]) + ' ' + P(g.s[2]) + ' ' + P(g.s[3])).join('') + (whole && sub.closed ? ' Z' : ''));
    });
  });
  return out;
}

// The -off version of a finished icon: same layers, strokes trimmed, the strip cut from Solid and the Duotone tint,
// the slash on top. In Solid the strip ends 1 short of OFF_GAP, where the trimmed strokes' edges are.
function offOf(base) {
  var f = n => +n.toFixed(3);
  var band = w => 'M 0 0 L 24 24 L 24 ' + f(24 - w * Math.SQRT2) + ' L ' + f(w * Math.SQRT2) + ' 0 Z';
  var strip = band(OFF_GAP - 1), tintStrip = band(OFF_GAP + 0.5); // the tint stops under the trimmed strokes' end caps
  var slash = line(3, 3, 21, 21), ic = {};
  KEYS.forEach(k => ic[k] = (base[k] || []).slice());
  ['stroke', 'add'].forEach(k => ic[k] = [].concat(...ic[k].map(d => offTrim(d))));
  ic.cut = [].concat(...ic.cut.map(d => offTrim(d, offKeepMark)));
  ic.holes = ic.holes.filter(d => { var b = bounds([d]); return offSide([b[2], b[1]]) <= OFF_MARK[0] || offSide([b[0], b[3]]) >= OFF_MARK[1]; });
  ['fillIn', 'addFill', 'addFillIn'].forEach(k => ic[k].forEach(d => { var b = bounds([d]); if (offSide([b[2], b[1]]) > 0 && offSide([b[0], b[3]]) < OFF_GAP) throw new Error('offOf: a filled ' + k + ' part of ' + base.name + ' crosses the slash; draw this one by hand'); }));
  ic.stroke.push(slash); ic.add.push(slash);
  ic.holes.push(strip); ic.tintCut.push(tintStrip);
  return ic;
}

function REDRAWS10() {
  var I = {}, keep = RULE;
  // Bases drawn by the v0.3 variant builder are finished here the same way export/build.js finishes them.
  RULE = null; var variants = build(VARIANTS.E); RULE = keep;
  variants.forEach(ic => { KEYS.forEach(k => ic[k] = ic[k] || []); snapJoins(ic); var b = bounds(ic.stroke), dx = fx(12 - (b[0] + b[2]) / 2), dy = fx(12 - (b[1] + b[3]) / 2); if (dx || dy) KEYS.forEach(k => ic[k] = ic[k].map(d => shift(d, dx, dy))); });
  // Every base as it is drawn now: a later list (the redraws) wins over an earlier one.
  var from = {};
  [variants, WEATHER(), DEVICES(), SYS(), ESS(), TOOLS(), ARROWS(), SECURITY35(), REDRAWS(), REDRAWS3(), REDRAWS5(), REDRAWS7()].forEach(list => list.forEach(ic => from[ic.name] = ic));
  var OFF = {
    'alarm-off': 'alarm', 'bell-off': 'bell-01', 'bluetooth-off': 'bluetooth', 'bookmark-off': 'bookmark', 'bug-off': 'bug',
    'calendar-off': 'calendar-01', 'camera-off': 'camera', 'cloud-off': 'cloud', 'droplet-off': 'droplet', 'eye-off': 'eye',
    'flag-off': 'flag', 'headphones-off': 'headphones', 'heart-off': 'heart', 'image-off': 'image', 'lightbulb-off': 'lightbulb',
    'link-off': 'link', 'map-pin-off': 'map-pin', 'message-off': 'message-01', 'mic-off': 'mic', 'monitor-off': 'monitor',
    'navigation-off': 'navigation', 'phone-off': 'phone', 'power-off': 'power', 'server-off': 'server', 'shield-off': 'shield',
    'star-off': 'star', 'timer-off': 'timer', 'umbrella-off': 'umbrella', 'video-off': 'video', 'wifi-off': 'wifi',
    'wine-off': 'wine', 'zap-off': 'zap',
  };
  // Named with a # so finalize does not re-centre the slash on the object (centerOffSlash), then renamed.
  // The handset lies along the slash, which would cut most of it away, so phone-off's slash runs the other way (as
  // Lucide and Hugeicons do): mirror, cut, mirror back. The handset itself is unchanged.
  var mirrored = b => { var m = Object.assign({}, b); KEYS.forEach(k => m[k] = (b[k] || []).map(mirD)); return m; };
  Object.keys(OFF).forEach(n => { var b = from[OFF[n]]; if (!b) throw new Error('REDRAWS10: no base ' + OFF[n]); I[n + '#'] = n === 'phone-off' ? mirrored(offOf(mirrored(b))) : offOf(b); });
  return finalize(I, 'Off').map(ic => Object.assign(ic, { name: ic.name.replace('#', '') }));
}

if (typeof module !== 'undefined') module.exports = { REDRAWS10, offTrim, offOf };
