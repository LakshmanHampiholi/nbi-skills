// node make.cjs FN1,FN2 [--out dir] [--no-png]
// Checks, builds and renders the icons in those category functions (from any catsNN.js in this folder).
// Writes to --out (default ./out):
//   icons.json      library format: n name, c category, s stroke, f solid, d duotone tint, a filled accent, l twotone light sub-paths, x [k,cx,cy] growth
//   shapes.json     the key shape each icon was grown to (circle, square, horizontal, vertical, narrow, pointed, free, lines, chevron)
//   svg/<name>-<style>.svg   stroke, solid, duotone, twotone at 24px, currentColor
//   sheet.png       Stroke / Solid / Duotone at 4x on the grid (dashed = 20px live area), plus 24 and 16 px
//   pixels.png      16, 20, 24 px at 1x with the real stroke, zoomed 6x: what a screen actually shows
//   context.png     each icon in a light and a dark sidebar row next to its label
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const HERE = __dirname, argv = process.argv.slice(2), opt = k => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : undefined; };
const fns = (argv[0] && !argv[0].startsWith('--') ? argv[0] : '').split(',').filter(Boolean);
if (!fns.length) { console.log('usage: node make.cjs FN1,FN2 [--out dir] [--no-png]'); process.exit(1); }
const out = path.resolve(opt('out') || 'out'); fs.mkdirSync(path.join(out, 'svg'), { recursive: true });
const run = (args, env) => execFileSync('node', args, { cwd: HERE, encoding: 'utf8', env: { ...process.env, ...env } });

// 1. geometry: no NaN, inside the live area
const chk = run(['check.js', ...fns]); process.stdout.write('check  ' + chk);
// 2. build: grow to key shape, stroke 1.5, booleans for Solid / Duotone
const json = path.join(out, 'icons.json'), shapes = path.join(out, 'shapes.json');
process.stdout.write('build  ' + run(['export/build.js', json], { ONLY: fns.join(','), SHAPES: shapes }));
// 3. the 2026-10-31 rules audit (FAIL = must fix, look = judge it by eye)
let audit; try { audit = run(['export/audit-v2.js', json, shapes]); } catch (e) { audit = String(e.stdout || '') + String(e.stderr || ''); }
console.log('audit  ' + audit.trim().replace(/\n/g, '\n       '));
const plan = JSON.parse(fs.readFileSync(shapes, 'utf8'));

const icons = JSON.parse(fs.readFileSync(json, 'utf8')), svg = require('./lib/svg.js');
for (const i of icons) for (const st of svg.STYLES) if (st !== 'twotone' || i.l) fs.writeFileSync(path.join(out, 'svg', `${i.n}-${st}.svg`), svg.toSvg(i, st));
console.log('icons  ' + icons.map(i => `${i.n} (${i.c}, ${plan[i.n] ? plan[i.n].cls + ' x' + plan[i.n].k : '?'})`).join(', '));
if (argv.includes('--no-png') || !icons.length) process.exit(0);

// 4. pictures to look at
const chrome = require('./chrome.cjs'), tmp = p => path.join(out, p);
try {
  const dims = run(['export/review.js', json, tmp('sheet.svg')]).match(/(\d+)x(\d+)/);
  fs.writeFileSync(tmp('sheet.html'), `<body style="margin:0"><img src="sheet.svg">`);
  chrome.shot(tmp('sheet.html'), tmp('sheet.png'), +dims[1], +dims[2], 2);

  const S = [16, 20, 24];
  const row = (i, bg, fg) => `<div style="display:flex;align-items:center;gap:6px;background:${bg};color:${fg};padding:2px 6px;height:34px">` +
    S.map(n => `<span style="display:inline-flex;width:${n + 6}px;justify-content:center">${svg.toSvg(i, 'stroke', { size: n, strokeWidth: svg.strokeFor(n) })}</span>`).join('') +
    `<span style="display:inline-flex;width:30px;justify-content:center">${svg.toSvg(i, 'solid', { size: 20 })}</span></div>`;
  const W = 150, H = icons.length * 34;
  fs.writeFileSync(tmp('pixels-1x.html'), `<body style="margin:0;font:11px system-ui"><div style="display:flex">` +
    `<div>${icons.map(i => row(i, '#fff', '#121211')).join('')}</div><div>${icons.map(i => row(i, '#1f1e1d', '#f1f0ee')).join('')}</div></div>`);
  chrome.shot(tmp('pixels-1x.html'), tmp('pixels-1x.png'), 2 * W, H, 1);
  const Z = 6, labels = icons.map((i, k) => `<div style="position:absolute;left:${2 * W * Z + 8}px;top:${k * 34 * Z + 3 * 34}px;font:22px system-ui">${i.n}</div>`).join('');
  fs.writeFileSync(tmp('pixels.html'), `<body style="margin:0;background:#fff"><img src="pixels-1x.png" style="width:${2 * W * Z}px;image-rendering:pixelated">${labels}`);
  chrome.shot(tmp('pixels.html'), tmp('pixels.png'), 2 * W * Z + 260, H * Z, 1);

  const side = (bg, fg, mute, sel) => `<div style="background:${bg};color:${fg};padding:10px;width:240px;font:14px/1 system-ui">` + icons.map((i, k) =>
    `<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;${k === 0 ? 'background:' + sel : ''}"><span style="color:${k === 0 ? fg : mute};display:flex">${svg.toSvg(i, 'stroke', { size: 20, strokeWidth: svg.strokeFor(20) })}</span>${i.n.replace(/-/g, ' ')}</div>`).join('') + '</div>';
  fs.writeFileSync(tmp('context.html'), `<body style="margin:0;display:flex">${side('#f9f9f8', '#121211', '#5f5e5a', '#ecebe8')}${side('#1f1e1d', '#f1f0ee', '#a8a7a2', '#2e2d2b')}`);
  chrome.shot(tmp('context.html'), tmp('context.png'), 520, icons.length * 36 + 24, 2);
  console.log('look   ' + ['sheet.png', 'pixels.png', 'context.png'].map(tmp).join('\n       '));
} catch (e) { console.log('png    skipped: ' + e.message.split('\n')[0] + '\n       open ' + tmp('sheet.svg') + ' in a browser instead'); }
