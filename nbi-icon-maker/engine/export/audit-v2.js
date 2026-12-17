// node export/audit-v2.js icons.json shapes.json : checks every icon against the 2026-10-31 rules. Prints each failure; exit code 1 if any hard rule fails.
const fs = require('fs'), [file, shapesFile] = process.argv.slice(2), icons = JSON.parse(fs.readFileSync(file, 'utf8')), shapes = JSON.parse(fs.readFileSync(shapesFile, 'utf8'));
function polys(d) { const t = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], out = []; let i = 0, cur, pt;
  while (i < t.length) { const c = t[i++];
    if (c === 'M') { pt = [+t[i++], +t[i++]]; cur = { p: [pt], closed: false }; out.push(cur); }
    else if (c === 'L') { const e = [+t[i++], +t[i++]], n = Math.max(1, Math.ceil(Math.hypot(e[0] - pt[0], e[1] - pt[1]) / .25)); for (let k = 1; k <= n; k++) cur.p.push([pt[0] + (e[0] - pt[0]) * k / n, pt[1] + (e[1] - pt[1]) * k / n]); pt = e; }
    else if (c === 'Q') { const a = [+t[i++], +t[i++]], e = [+t[i++], +t[i++]], s = pt; for (let k = 1; k <= 12; k++) { const u = k / 12, m = 1 - u; cur.p.push([0, 1].map(j => m * m * s[j] + 2 * m * u * a[j] + u * u * e[j])); } pt = e; }
    else if (c === 'C') { const a = [+t[i++], +t[i++]], b = [+t[i++], +t[i++]], e = [+t[i++], +t[i++]], s = pt; for (let k = 1; k <= 12; k++) { const u = k / 12, m = 1 - u; cur.p.push([0, 1].map(j => m * m * m * s[j] + 3 * m * m * u * a[j] + 3 * m * u * u * b[j] + u * u * u * e[j])); } pt = e; }
    else if (c === 'Z') { cur.closed = true; } }
  return out; }
const area = p => Math.abs(p.reduce((s, q, k) => { const r = p[(k + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
const dist = (a, B) => { let m = 1e9; for (const v of B) { const h = Math.hypot(a[0] - v[0], a[1] - v[1]); if (h < m) m = h; } return m; };
const TOL = { circle: [19.9, 20.1], square: [17.9, 18.1], pointed: [17, 20.1], free: [18, 20.1], horizontal: [17.9, 20.1], vertical: [17.9, 20.1], narrow: [17.9, 20.1], lines: [13.5, 16.5], chevron: [8, 12.1] };
const fail = {}, flag = (k, n, v) => (fail[k] = fail[k] || []).push(v === undefined ? n : `${n}(${v})`);
for (const i of icons) { const c = shapes[i.n];
  if (/NaN|undefined|Infinity/.test(JSON.stringify(i))) flag('badNumbers', i.n);
  if (!c) { flag('noShape', i.n); continue; }
  const subs = polys(i.s), acc = polys(i.a || ''), pts = subs.length ? subs.flatMap(s => s.p) : acc.flatMap(s => s.p), all = subs.concat(acc).flatMap(s => s.p); // accents are outlines already, so size is measured on the centre lines
  if (!pts.length) { flag('empty', i.n); continue; }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], long = Math.max(b[2] - b[0], b[3] - b[1]);
  if (b[0] < 1.2 || b[1] < 1.2 || b[2] > 22.8 || b[3] > 22.8) flag('outsideFrame', i.n, b.map(v => +v.toFixed(1)).join(','));
  if (all.some(q => q[0] < .4 || q[1] < .4 || q[0] > 23.6 || q[1] > 23.6)) flag('accentNearEdge', i.n);
  if (!i.a && (Math.abs((b[0] + b[2]) / 2 - 12) > .02 || Math.abs((b[1] + b[3]) / 2 - 12) > .02)) flag('offCentre', i.n);
  const [lo, hi] = TOL[c.cls]; if (!c.from && long > .1 && (long < lo || long > hi)) flag('wrongSize_' + c.cls, i.n, long.toFixed(1));
  if (!i.f) flag('noSolid', i.n);
  const contours = polys(i.f || ''); const tiny = contours.filter(s => area(s.p) < .3); if (tiny.length) flag('solidSlivers', i.n, tiny.length);
  // ends stopping short: an open end close to another part without reaching it. 0.6 reaches, and under 2 (a gap below half a pixel at 1.5) reads as hanging.
  subs.forEach((s, k) => { if (s.closed) return; [s.p[0], s.p[s.p.length - 1]].forEach(e => { let m = 1e9; subs.forEach((t, j) => { if (j !== k) { const h = dist(e, t.p); if (h < m) m = h; } }); if (m >= .6 && m < 2) flag('stopsShort', i.n, m.toFixed(1)); }); });
  // two separate parts running closer than 1 px of air
  for (let x = 0; x < subs.length; x++) for (let y = x + 1; y < subs.length; y++) { let m = 1e9; for (const q of subs[x].p) { const h = dist(q, subs[y].p); if (h < m) m = h; } if (m >= .6 && m < 2.5) flag('tightGap', i.n, m.toFixed(1)); }
  const parts = (i.w || i.s).split(/(?=M)/).filter(d => d.trim()); if ((i.l || []).some(k => k >= parts.length)) flag('twotoneIndex', i.n);
}
const HARD = ['badNumbers', 'noShape', 'empty', 'outsideFrame', 'offCentre', 'noSolid', 'twotoneIndex'];
let hard = 0; for (const [k, v] of Object.entries(fail).sort()) { const u = [...new Set(v)]; console.log(`${HARD.includes(k) ? 'FAIL' : 'look'} ${k}: ${u.length}\n  ${u.join(' ').slice(0, 1500)}`); if (HARD.includes(k)) hard += u.length; }
console.log('icons', icons.length, 'hard failures', hard); process.exit(hard ? 1 : 0);
