// Twotone: the Stroke drawing with its secondary parts at 40 %, worked out from the geometry so every icon gets it.
// Several parts: the longest stays dark and the details go light; parts of equal weight alternate.
// One part (heart, star, chevron): the line is split in two. A closed outline splits where the vertical centre line
// crosses it, left half dark; an open line splits at its sharpest bend (or its middle), longer side dark.
// Returns { l: indexes of the light sub-paths, w?: the stroke re-cut, only when a line was split }.
const OVERRIDE = require('./twotone-overrides.js');

function parse(d) {
  const t = d.match(/[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?/g), segs = []; let i = 0, cur, start, closed = false;
  while (i < t.length) { const c = t[i++];
    if (c === 'M') cur = start = [+t[i++], +t[i++]];
    else if (c === 'L') { const e = [+t[i++], +t[i++]]; segs.push([cur, e]); cur = e; }
    else if (c === 'C') { const p = [[+t[i++], +t[i++]], [+t[i++], +t[i++]], [+t[i++], +t[i++]]]; segs.push([cur, ...p]); cur = p[2]; }
    else if (c === 'Z') { closed = true; if (Math.hypot(cur[0] - start[0], cur[1] - start[1]) > 1e-6) segs.push([cur, start]); cur = start; } }
  return { segs, closed };
}
const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const at = (s, u) => { let p = s; while (p.length > 1) p = p.slice(1).map((q, k) => lerp(p[k], q, u)); return p[0]; };
// de Casteljau: the piece of a segment between u0 and u1
const piece = (s, u0, u1) => { const cut = (p, u) => { const L = [p[0]], R = [p[p.length - 1]]; let q = p; while (q.length > 1) { q = q.slice(1).map((v, k) => lerp(q[k], v, u)); L.push(q[0]); R.unshift(q[q.length - 1]); } return [L, R]; };
  const right = u0 > 0 ? cut(s, u0)[1] : s; return u1 < 1 ? cut(right, (u1 - u0) / (1 - u0))[0] : right; };
const N = 32;
function table(segs) { const rows = [[0, 0, 0]]; let len = 0, prev = segs[0][0]; segs.forEach((s, k) => { for (let j = 1; j <= N; j++) { const p = at(s, j / N); len += Math.hypot(p[0] - prev[0], p[1] - prev[1]); rows.push([len, k, j / N]); prev = p; } }); return { rows, len }; }
const locate = (T, a) => { const r = T.rows; let i = 1; while (i < r.length - 1 && r[i][0] < a) i++; const [l0, k0, u0] = r[i - 1], [l1, k1, u1] = r[i], f = l1 > l0 ? (a - l0) / (l1 - l0) : 0; return k0 === k1 ? [k1, u0 + (u1 - u0) * f] : [k1, u1 * f]; };
const pointAt = (segs, T, a) => { const [k, u] = locate(T, a); return at(segs[k], u); };
const f = n => String(Math.round(n * 100) / 100);
const fmt = ps => 'M ' + f(ps[0][0][0]) + ' ' + f(ps[0][0][1]) + ' ' + ps.map(s => s.length === 2 ? `L ${f(s[1][0])} ${f(s[1][1])}` : `C ${s.slice(1).map(p => f(p[0]) + ' ' + f(p[1])).join(' ')}`).join(' ');
function range(segs, T, a, b) { const [ka, ua] = locate(T, a), [kb, ub] = locate(T, b), out = []; for (let k = ka; k <= kb; k++) { const u0 = k === ka ? ua : 0, u1 = k === kb ? ub : 1; if (u1 - u0 > 1e-6) out.push(piece(segs[k], u0, u1)); } return out; }

function split(d, cutOverride) {
  const { segs, closed } = parse(d), T = table(segs), L = T.len;
  if (L < 3 || !segs.length) return null; // a dot stays whole
  if (closed) {
    const pts = T.rows.map(r => pointAt(segs, T, r[0])), xs = pts.map(p => p[0]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, hits = [];
    for (let i = 1; i < pts.length; i++) if ((pts[i - 1][0] - cx) * (pts[i][0] - cx) <= 0 && pts[i - 1][0] !== pts[i][0]) hits.push({ a: T.rows[i][0], y: pts[i][1] });
    if (hits.length < 2) return null;
    hits.sort((p, q) => p.y - q.y);
    let a = hits[0].a, b = hits[hits.length - 1].a; if (a > b) [a, b] = [b, a];
    const inner = range(segs, T, a, b), outer = range(segs, T, b, L).concat(range(segs, T, 0, a)), midX = pointAt(segs, T, (a + b) / 2)[0];
    return midX < cx ? [fmt(inner), fmt(outer)] : [fmt(outer), fmt(inner)];
  }
  const tangent = a => { const p = pointAt(segs, T, Math.max(0, a - .6)), q = pointAt(segs, T, Math.min(L, a + .6)); return Math.atan2(q[1] - p[1], q[0] - p[0]); };
  let best = L / 2, turn = 0; for (let a = L * .2; a <= L * .8; a += L / 80) { let v = Math.abs(tangent(a + .6) - tangent(a - .6)); if (v > Math.PI) v = 2 * Math.PI - v; if (v > turn + 1e-3) { turn = v; best = a; } }
  const c = turn > .9 ? best : L / 2, A = fmt(range(segs, T, 0, c)), B = fmt(range(segs, T, c, L));
  return c >= L / 2 ? [A, B] : [B, A];
}

// Same ink at 40 % can't cover a dark line, so a dark end that lands on a light part is cut back until its round cap just meets that part's edge.
function clearOfLight(subs, light, gap = 1.4) {
  const sample = d => { const { segs } = parse(d), T = table(segs); return Array.from({ length: 200 }, (_, k) => pointAt(segs, T, T.len * k / 199)); };
  const pts = light.flatMap(i => sample(subs[i]));
  return subs.map((d, i) => { const { segs, closed } = parse(d); if (light.includes(i) || closed) return d;
    const T = table(segs), off = a => { const p = pointAt(segs, T, a); return Math.min(...pts.map(q => Math.hypot(q[0] - p[0], q[1] - p[1]))) >= gap; };
    let a = 0, b = T.len; while (a < T.len && !off(a)) a += .02; while (b > a && !off(b)) b -= .02;
    return fmt(range(segs, T, a, b)); }).join(' ');
}

function twotone(s, name) {
  if (!s.trim()) return { l: [] }; // drawn only in filled accents: nothing to split
  const subs = s.split(/(?=M)/).map(x => x.trim()), o = OVERRIDE[name];
  if (o && o.whole) return { l: [] };
  if (subs.length === 1) { const p = split(subs[0]); return p ? { l: [1], w: p.join(' ') } : { l: [] }; }
  if (o && o.light) return o.clear ? { l: o.light, w: clearOfLight(subs, o.light) } : { l: o.light };
  const len = subs.map(d => table(parse(d).segs).len), top = Math.max(...len), peers = len.map((v, i) => v >= top * .7 ? i : -1).filter(i => i >= 0);
  let dark = peers.length === 1 ? peers : peers.filter((_, k) => k % 2 === 0);
  if (/^(arrow-(?!big|circle|square)|corner-)/.test(name) && subs.some(d => / C /.test(d))) { dark = subs.map((d, i) => / C /.test(d) ? i : -1).filter(i => i >= 0); if (dark.length === subs.length) dark = [len.indexOf(Math.min(...len))]; } // the head says the direction; a bent shaft also has curves, and the head is the shorter part
  return { l: subs.map((_, i) => i).filter(i => !dark.includes(i)) };
}
module.exports = { twotone };
