// node build.js <out.json> — exports every icon (engine geometry, joins snapped) as Stroke / Solid / Duotone path data.
// Solid + Duotone booleans use Skia PathKit, mirroring the Figma pipeline: (fill ∪ outline) − cuts ∪ tops.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PathKitInit = require('pathkit-wasm/bin/pathkit.js'), TAGS = require('./tags.js'), { twotone } = require('./twotone.js');

const ctx = { console }; vm.createContext(ctx);
const strip = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/if \(typeof module[^\n]*/, '');
const files = ['cats.js', 'cats2.js'].concat([...Array(400)].map((_, i) => "cats" + (i + 3) + ".js")).filter(f => fs.existsSync(path.join(ROOT, f)));
vm.runInContext(strip('squircle.js') + ';RULE=RULES.hybrid();' + strip('snap.js') + files.map(strip).join('\n'), ctx);
const fns = [...new Set(files.flatMap(f => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/^function ([A-Z][A-Z0-9_]*)\(\)/gm)].map(m => m[1])))];
const KEYS = vm.runInContext('KEYS', ctx);

// website categories: tidy a few working names
const CAT = { 'Interface 2': 'Interface', 'People & Sky': null, 'Mobility & Buildings': 'Mobility & Places' };
const SKY = ['sunrise', 'sunset', 'cloud-fog', 'tornado'];
const V03 = n => /^(folder)/.test(n) ? 'Files & Editing' : /^(mail|message|bell|calendar)/.test(n) ? 'Communication' : /^lock/.test(n) ? 'Security'
  : /^settings/.test(n) ? 'System' : /^user/.test(n) ? 'Communication' : 'Essentials';
const catOf = (name, cat) => cat === 'People & Sky' ? (SKY.includes(name) ? 'Time & Weather' : 'Communication') : (cat in CAT ? CAT[cat] : cat);

const icons = [];
// ONLY=FN1,FN2 limits the export to those category functions (used for review sheets)
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
// CLIENT_ functions are icons made for one client (cats57.js: Runable): built only when named in ONLY, never in the published set.
for (const fn of fns) if (!/^REDRAWS\d*$/.test(fn) && (ONLY ? ONLY.includes(fn) : !/^CLIENT_/.test(fn))) vm.runInContext(fn + '()', ctx).forEach(ic => icons.push(ic));
vm.runInContext('RULE=null', ctx);
if (!ONLY) vm.runInContext('build(VARIANTS.E)', ctx).forEach(ic => {
  KEYS.forEach(k => ic[k] = ic[k] || []); ctx.ic = ic;
  vm.runInContext('snapJoins(ic); var b = bounds(ic.stroke), dx = fx(12 - (b[0] + b[2]) / 2), dy = fx(12 - (b[1] + b[3]) / 2); if (dx || dy) KEYS.forEach(k => ic[k] = ic[k].map(d => shift(d, dx, dy)));', ctx);
  ic.cat = V03(ic.name); icons.push(ic);
});

// Apply overrides after both category definitions and the original variant builder.
// ONLY=REDRAWS3 also produces a standalone review of the requested overrides.
vm.runInContext('RULE=RULES.hybrid()', ctx);
for (const fn of fns.filter(fn => /^REDRAWS\d*$/.test(fn))) if (!ONLY || ONLY.includes(fn)) {
  vm.runInContext(fn + '()', ctx).forEach(ic => {
    const i = icons.findIndex(x => x.name === ic.name);
    if (i >= 0) icons[i] = Object.assign(ic, { cat: icons[i].cat });
    else if (ONLY) icons.push(ic);
  });
}

// The 2026-10-31 rules: stroke 1.5, and every icon grown to its key shape (export/convert-v2.js). The drawings in cats*.js stay as they are.
// LEGACY=1 builds the old 2px set. Motion recipes keep working on the old coordinates through each icon's `x` = [k, cx, cy].
const LEGACY = process.env.LEGACY === '1', STROKE = LEGACY ? 2 : 1.5, HALO = LEGACY ? 4 : 3.5, CUT = LEGACY ? 1.5 : 1.25, THIN = LEGACY ? 1.5 : 1.25, PLAN = {};
if (!LEGACY) { const { plan, scalePath } = require('./convert-v2.js');
  Object.assign(PLAN, plan(icons, ic => (ic.stroke || []).concat(ic.fillIn || [], ic.thin || [])));
  icons.forEach(ic => { const c = PLAN[ic.name]; [...new Set(KEYS.concat('thin'))].forEach(key => { if (ic[key]) ic[key] = ic[key].map(d => scalePath(d, c.k, c.cx, c.cy)); }); });
  if (process.env.SHAPES) fs.writeFileSync(process.env.SHAPES, JSON.stringify(PLAN)); }

const r2 = s => s.replace(/-?\d*\.\d+/g, n => String(Math.round(+n * 100) / 100));

// Skia boolean results are even-odd paths whose holes share the outer contour's direction.
// Re-orient every contour by nesting depth (even = clockwise, odd = counter-clockwise) so nonzero fill works everywhere.
function orient(d) {
  const tk = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], cs = []; let cur = null, i = 0;
  while (i < tk.length) { const t = tk[i++];
    if (t === 'M') { cur = { s: [+tk[i++], +tk[i++]], g: [] }; cs.push(cur); }
    else if (t !== 'Z') { const n = t === 'L' ? 2 : t === 'Q' ? 4 : 6; cur.g.push({ t, v: tk.slice(i, i + n).map(Number) }); i += n; } }
  const poly = c => { const p = [c.s]; let a = c.s;
    c.g.forEach(({ t, v }) => { const e = [v[v.length - 2], v[v.length - 1]];
      for (let k = 1; k <= 6; k++) { const u = k / 6, m = 1 - u;
        p.push(t === 'L' ? [a[0] + (e[0] - a[0]) * u, a[1] + (e[1] - a[1]) * u]
          : t === 'Q' ? [0, 1].map(j => m * m * a[j] + 2 * m * u * v[j] + u * u * e[j])
          : [0, 1].map(j => m * m * m * a[j] + 3 * m * m * u * v[j] + 3 * m * u * u * v[2 + j] + u * u * u * e[j])); }
      a = e; }); return p; };
  const P = cs.map(poly), area = p => p.reduce((s, q, k) => { const r = p[(k + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0) / 2;
  const inside = (pt, p) => { let c = false; for (let k = 0, j = p.length - 1; k < p.length; j = k++) { const a = p[k], b = p[j];
    if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const f = n => String(Math.round(n * 100) / 100);
  return cs.map((c, k) => {
    const probe = P[k][Math.floor(P[k].length / 3)], depth = P.filter((p, j) => j !== k && inside(probe, p)).length;
    let s = c.s, g = c.g;
    if ((area(P[k]) > 0) !== (depth % 2 === 0)) { // reverse the contour
      const starts = [c.s].concat(c.g.map(x => [x.v[x.v.length - 2], x.v[x.v.length - 1]])), last = starts.pop();
      s = last; g = c.g.map((x, j) => { const a = starts[j], v = x.v;
        return x.t === 'L' ? { t: 'L', v: a } : x.t === 'Q' ? { t: 'Q', v: [v[0], v[1], a[0], a[1]] } : { t: 'C', v: [v[2], v[3], v[0], v[1], a[0], a[1]] }; }).reverse();
    }
    return 'M' + f(s[0]) + ' ' + f(s[1]) + g.map(x => x.t + x.v.map(f).join(' ')).join('') + 'Z';
  }).join('');
}
PathKitInit({ wasmBinary: fs.readFileSync(require.resolve('pathkit-wasm/bin/pathkit.wasm')) }).then(PK => {
  const P = ds => { const p = PK.FromSVGString(ds.join(' ')); p.setFillType(PK.FillType.WINDING); return p; };
  const outline = (ds, w) => { if (!ds.length) return null; const p = PK.FromSVGString(ds.join(' ')); p.stroke({ width: w, cap: PK.StrokeCap.ROUND, join: PK.StrokeJoin.ROUND }); p.simplify(); return p; };
  const filled = ds => { if (!ds.length) return null; const p = P(ds); p.simplify(); return p; };
  const op = (a, b, kind) => { if (!a) return kind === PK.PathOp.UNION ? b : null; if (!b) return a; const r = PK.MakeFromOp(a, b, kind); a.delete(); b.delete(); return r; };
  const U = PK.PathOp.UNION, D = PK.PathOp.DIFFERENCE;
  // Review batches may coexist with the published catalogue. Rebuild website fixes
  // with PUBLISHED_ONLY=1 until new names have been approved in names.json.
  const published = process.env.PUBLISHED_ONLY === '1' ? new Set(Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'names.json'), 'utf8'))).flat()) : null;
  const out = icons.filter(ic => !published || published.has(ic.name)).map(ic => {
    let base = op(filled(ic.fill), outline(ic.fill, STROKE), U); base = op(base, outline(ic.under, STROKE), U);
    // Lines cut into a Solid body are 1.5px, thinner than the 2px stroke, so the inside never looks heavier than the outside (Laksh, 2026-10-15).
    let cut = op(op(outline(ic.halo, HALO), outline(ic.cut, CUT), U), op(filled(ic.holes), outline(ic.addFillIn, STROKE), U), U);
    if (base && cut) base = op(base, cut, D); else if (cut) cut.delete();
    // A dot in `add` keeps 2 px across at the thinner stroke, the same as the dots in the site's Stroke rendering.
    const isDot = d => { const n = d.match(/-?\d*\.?\d+/g) || []; return n.length <= 6 && Math.hypot(n[0] - n[n.length - 2], n[1] - n[n.length - 1]) < 0.2; };
    let top = op(op(op(outline(ic.add.filter(d => !isDot(d)), STROKE), outline(ic.add.filter(isDot), STROKE * 4 / 3), U), filled(ic.addFill), U), op(outline(ic.addFill, STROKE), filled(ic.addFillIn), U), U);
    // `thin`: small details (a clock badge's ring and hands) drawn at 1.5 in every style, where 2px closes them up.
    // They stay in `stroke` so finalize() centres on them; here they leave the 2px stroke and become filled outlines.
    const thin = ic.thin || [];
    if (thin.length) top = op(top, outline(thin, THIN), U);
    const solid = op(base, top, U);
    let tint = filled(ic.tint); if (tint && ic.tintCut.length) tint = op(tint, filled(ic.tintCut), D);
    const svg = p => { if (!p) return ''; p.simplify(); const s = orient(p.toSVGString()); p.delete(); return s; };
    const words = new Set(); ic.name.split('-').forEach(w => { words.add(w); (TAGS[w] || '').split(' ').filter(Boolean).forEach(x => words.add(x)); });
    ic.name.split('-').forEach(w => words.delete(w));
    return { n: ic.name, c: catOf(ic.name, ic.cat), t: [...words].join(' ') || undefined, s: r2(ic.stroke.filter(d => !thin.includes(d)).join(' ')), a: thin.length ? svg(op(filled(ic.fillIn), outline(thin, THIN), U)) : ic.fillIn.length ? r2(ic.fillIn.join(' ')) : undefined, f: svg(solid), d: svg(tint) || undefined };
  });
  out.forEach(i => { const t = twotone(i.s, i.n); if (t.l.length) i.l = t.l; if (t.w) i.w = t.w; });
  if (!LEGACY) out.forEach(i => { const c = PLAN[i.n]; if (c && (c.k !== 1 || c.cx !== 12 || c.cy !== 12)) i.x = [c.k, c.cx, c.cy]; });
  out.sort((a, b) => a.c.localeCompare(b.c) || a.n.localeCompare(b.n));
  fs.writeFileSync(process.argv[2], JSON.stringify(out));
  const cats = {}; out.forEach(i => cats[i.c] = (cats[i.c] || 0) + 1);
  console.log(out.length, 'icons,', (JSON.stringify(out).length / 1024).toFixed(0) + ' KB', cats);
});
