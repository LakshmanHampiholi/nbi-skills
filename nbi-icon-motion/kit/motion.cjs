// Not Boring Icons motion kit. Plain Node, no npm install. Chrome is only needed for film / audit / png.
//   node motion.cjs list [word]                         recipes in the library (name, label, what moves)
//   node motion.cjs show <name>                         one recipe as JSON
//   node motion.cjs anatomy <name>                      the icon's sub-paths: index, box, open/closed, end points, which ends sit on other paths
//   node motion.cjs lint <name...>                      house rules: path mapping, rigid strokes, no fade in the open, offsets, size budget
//   node motion.cjs export <name...> [--format svg|jsx|vue] [--out dir]
//   node motion.cjs preview <name...> [--out preview.html]   hover/replay/scrub page at 16, 24, 48 px, light and dark
//   node motion.cjs film <name...> [--out film.png] [--solid] [--n 12]   frames paused through the motion
//   node motion.cjs audit <name...>                     plays it in headless Chrome: LOOSE ends, HIT strokes, OUT of the box
// Add your own work with --icons new.json (icons built by nbi-icon-maker, library format) and --recipes my-recipes.cjs
// (a module exporting an array of recipes). Both override the library by name. Several files: comma-separated.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const KIT = __dirname, a = require('./lib/animation.js'), svgLib = require('./lib/svg.js');
const argv = process.argv.slice(2), cmd = argv.shift();
const opt = k => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : undefined; };
const VAL = ['--out', '--format', '--icons', '--recipes', '--n', '--px'], names = argv.filter((s, i) => !s.startsWith('--') && !VAL.includes(argv[i - 1]));
const list = v => (v || '').split(',').filter(Boolean).map(f => path.resolve(f));

const icons = new Map(require('./data/icons.json').map(i => [i.n, i]));
for (const f of list(opt('icons'))) for (const i of JSON.parse(fs.readFileSync(f, 'utf8'))) icons.set(i.n, i);
const recipes = new Map(a.ALL_MOTIONS.map(m => [m.name, m]));
const mine = new Set();
for (const f of list(opt('recipes'))) { delete require.cache[f]; const x = require(f); for (const m of (Array.isArray(x) ? x : Object.values(x).flat())) if (m && m.parts) { recipes.set(m.name, m); mine.add(m.name); } }
const icon = n => { const i = icons.get(n); if (!i) throw new Error(`No icon "${n}". Library icons are in data/icons.json; new ones come in with --icons <built.json>.`); return i; };
const recipe = n => { const m = recipes.get(n); if (!m) throw new Error(`No recipe for "${n}". Write one and pass it with --recipes <file.cjs>.`); return m; };
const pick = () => names.length ? names : mine.size ? [...mine] : (console.log('name at least one icon'), process.exit(1));

// The same SVG the website exports (lib/animation.js renderAnimated), for any recipe, not only library ones.
function render(i, m, format = 'svg', o = {}) {
  const acc = a.accentPaths(i, m), dot = d => d ? `<path d="${d}" fill="currentColor" stroke="none"/>` : '';
  const groups = a.motionPaths(i, m).map((ds, k) => { const p = m.parts[k];
    const g = `<g class="nbi-part-${k}">${ds.map(d => `<path d="${d}"${p.trace ? ' pathLength="1"' : ''}/>`).join('')}${dot(acc.parts[k])}</g>`;
    if (p.behind) return `<g class="nbi-behind-${k}">${g}</g>`;
    if (!p.clip) return g;
    const [t, b] = p.clip; return `<svg x="0" y="${t}" width="24" height="${b - t}" viewBox="0 ${t} 24 ${b - t}" overflow="hidden">${g}</svg>`;
  }).join('') + dot(acc.rest);
  const css = a.motionCss(m, true, true), { k, viewBox } = a.motionFrame(i), sw = o.strokeWidth ?? svgLib.DEFAULT_STROKE, px = (o.size ?? 24) / 24;
  const attrs = `${svgLib.svgAttrs('stroke', { ...o, strokeWidth: +(m.keepStroke ? sw * px : sw / k).toFixed(3) }).replace('viewBox="0 0 24 24"', `viewBox="${viewBox}"`)} data-nbi="${m.name}" aria-hidden="true"${m.overflow || k > 1 ? ' overflow="visible"' : ''}`;
  if (format === 'jsx') {
    const jsx = attrs.replace(/width="[^"]*" height="[^"]*"/, 'width={size} height={size}').replace(/stroke-width="[^"]*"/, m.keepStroke ? 'strokeWidth={strokeWidth*size/24}' : k === 1 ? 'strokeWidth={strokeWidth}' : `strokeWidth={strokeWidth/${k}}`).replace(/stroke="[^"]*"/, 'stroke="currentColor" color={color}').replace(/stroke-linecap/g, 'strokeLinecap').replace(/stroke-linejoin/g, 'strokeLinejoin');
    return `"use client";\n// @ts-nocheck (generated: the play-through script is plain JS)\nimport { useEffect } from "react";\n// ${a.ANIMATION_USAGE}\nexport function ${svgLib.componentName(i.n).replace(/Icon$/, 'AnimatedIcon')}({size=${o.size ?? 24},strokeWidth=${sw},color="currentColor",...props}){useEffect(()=>{${a.HOLD_JS}},[]);return <svg ${jsx} {...props}><style>{${JSON.stringify(css)}}</style>${groups.replace(/class=/g, 'className=')}</svg>;}\n`;
  }
  if (format === 'vue') return `<!-- ${a.ANIMATION_USAGE.replace(/</g, '&lt;')} -->\n<script setup>\nimport { onMounted } from "vue";\nonMounted(() => {${a.HOLD_JS}});\n</script>\n<template><svg ${attrs}>${groups}</svg></template>\n<style>${css}</style>\n`;
  return `<svg ${attrs}><style>${css}</style>${groups}</svg>`;
}

// sub-paths in the coordinates recipes are written in (the drawing's own grid, before the icon was grown)
const sub = i => a.unscale(i.s, i.x).trim().split(/\s*(?=M)/).filter(Boolean);
function pts(d) { const t = d.match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], p = []; let i = 0, c = null, pt;
  while (i < t.length) { const x = t[i++];
    if (x === 'M' || x === 'L') { pt = [+t[i++], +t[i++]]; p.push(pt); }
    else if (x === 'C') { const q = t.slice(i, i + 6).map(Number); i += 6; for (let k = 1; k <= 8; k++) { const u = k / 8, m = 1 - u; p.push([0, 1].map(j => m * m * m * pt[j] + 3 * m * m * u * q[j] + 3 * m * u * u * q[2 + j] + u * u * u * q[4 + j])); } pt = [q[4], q[5]]; }
    else if (x === 'Q') { const q = t.slice(i, i + 4).map(Number); i += 4; for (let k = 1; k <= 8; k++) { const u = k / 8, m = 1 - u; p.push([0, 1].map(j => m * m * pt[j] + 2 * m * u * q[j] + u * u * q[2 + j])); } pt = [q[2], q[3]]; } }
  return p; }
const seg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L = vx * vx + vy * vy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L)) : 0; return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy); };
const near = (e, P) => P.length < 2 ? Math.hypot(P[0][0] - e[0], P[0][1] - e[1]) : Math.min(...P.slice(1).map((q, k) => seg(e, P[k], q)));
const r1 = v => Math.round(v * 10) / 10;

const C = {
  list() { const q = (names[0] || '').toLowerCase();
    for (const m of recipes.values()) if (!q || (m.name + ' ' + m.label + ' ' + m.description).toLowerCase().includes(q)) console.log(`${m.name.padEnd(24)} ${(m.label || '').padEnd(22)} ${m.description}`);
    console.log(recipes.size, 'recipes;', icons.size, 'icons'); },
  show() { for (const n of pick()) console.log(JSON.stringify(recipe(n), null, 1)); },
  anatomy() { for (const n of pick()) { const i = icon(n), S = sub(i), P = S.map(pts);
    console.log(`${n}: ${S.length} sub-paths (pathCount). Coordinates are the recipe's grid.${i.x ? ` Icon grown x${i.x[0]} about ${i.x[1]},${i.x[2]}; viewBox follows.` : ''}${i.a ? ' Has a filled accent (claim it with part.accent).' : ''}`);
    S.forEach((d, k) => { const p = P[k], xs = p.map(q => q[0]), ys = p.map(q => q[1]), closed = /Z\s*$/.test(d);
      const ends = closed ? '' : ' ends ' + [p[0], p[p.length - 1]].map(e => { const j = P.findIndex((o, jj) => jj !== k && near(e, o) < 1.05); return `${r1(e[0])},${r1(e[1])}${j >= 0 ? ' (on ' + j + ')' : ''}`; }).join(' / ');
      console.log(`  ${String(k).padStart(2)} box ${[Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(r1).join(',')}  ${closed ? 'closed' : 'open'}${ends}`); }); } },
  lint() { let bad = 0; for (const n of pick()) { const i = icon(n), m = recipe(n), errs = [], warn = [];
    const S = sub(i); if (S.length !== m.pathCount) errs.push(`pathCount ${m.pathCount}, icon has ${S.length}`);
    const used = m.parts.flatMap(p => p.paths).sort((x, y) => x - y); if (used.join() !== S.map((_, k) => k).join()) errs.push('every sub-path index must be in exactly one part: ' + used.join(','));
    if (m.duration < 600 || m.duration > 1400) warn.push(`duration ${m.duration}ms (house range 650-1300)`);
    m.parts.forEach((p, k) => { if ((p.extra || p.copyPaths) && !p.hidden) errs.push(`part ${k}: extra/copy layers must rest hidden`);
      if (!p.frames) return;
      if (p.paths.length || p.extra || p.copyPaths || !p.accent) { if (/scale|matrix/.test(p.frames)) errs.push(`part ${k}: scale on a stroke (strokes are rigid)`);
        if (/skew/.test(p.frames) && !p.clip) errs.push(`part ${k}: skew outside a sliced-shear band (use sheared())`); }
      const twin = /^0%,100%\{opacity:1\}1%,99%\{opacity:0\}$/.test(p.frames); // swapped(): the real path steps aside while its twin bands play
      if (/opacity:/.test(p.frames.replace(/fill-opacity/g, '')) && !(p.clip || p.behind || p.trace || twin)) errs.push(`part ${k}: opacity changes in the open (only behind a clip, behind, or while undrawn)`);
      const off = [...p.frames.matchAll(/([\d.,%\s]+)\{/g)].flatMap(x => x[1].split(',').map(parseFloat)); if (new Set(off).size !== off.length) errs.push(`part ${k}: a keyframe offset is declared twice (use merge)`);
      if (/stroke-dashoffset:-?1[;}]/.test(p.frames)) errs.push(`part ${k}: dash offset exactly 1 leaves a cap dot (use .998)`);
      if (!/(^|[},\s])0%/.test(p.frames) || !/100%/.test(p.frames)) warn.push(`part ${k}: no 0% / 100% rest keyframe`);
      if (!p.easing) warn.push(`part ${k}: no easing; the default quick-out curve jerks at the start (use SOFT)`); });
    let svg = ''; try { svg = render(i, m); } catch (e) { errs.push(e.message); }
    if (/infinite|@import|url\(|NaN|undefined/.test(svg)) errs.push('output has infinite/import/url/NaN/undefined');
    const raw = Buffer.byteLength(svg), gz = zlib.gzipSync(svg).length; if (raw >= 4600 || gz >= 1300) (m.parts.some(p => p.clip && /skew/.test(p.frames || '')) ? warn : errs).push(`size ${raw} B / ${gz} B gz (budget 4600 / 1300${m.parts.some(p => p.clip && /skew/.test(p.frames || '')) ? '; sliced shear runs larger' : ''})`);
    bad += errs.length; console.log(`${n}: ${errs.length ? 'FAIL ' + errs.join('; ') : 'ok'}${warn.length ? '  | look: ' + warn.join('; ') : ''}  (${raw} B, ${gz} B gz)`); }
    process.exitCode = bad ? 1 : 0; },
  export() { const out = path.resolve(opt('out') || 'animated'), f = opt('format') || 'svg', ext = { svg: '.svg', jsx: '.jsx', vue: '.vue' }[f]; fs.mkdirSync(out, { recursive: true });
    for (const n of pick()) { const file = path.join(out, (f === 'svg' ? n : svgLib.componentName(n).replace(/Icon$/, 'AnimatedIcon')) + ext); fs.writeFileSync(file, render(icon(n), recipe(n), f)); console.log(file); }
    if (f === 'svg') console.log('Inline the SVG (not <img>). For play-through after the pointer leaves, add once per page: <script>' + a.HOLD_JS.slice(0, 40) + '…</script> (full text: node motion.cjs holdjs)'); },
  holdjs() { console.log(a.HOLD_JS); },
  preview() { const out = path.resolve(opt('out') || 'preview.html'), N = pick();
    const tile = (n, s, dark) => `<div class="t" style="background:${dark ? '#1f1e1d' : '#fff'};color:${dark ? '#f1f0ee' : '#121211'}">${render(icon(n), recipe(n), 'svg', { size: s })}</div>`;
    const rows = N.map(n => { const m = recipe(n); return `<section><h3>${n} <small>${m.label || ''} · ${m.duration}ms</small></h3><p>${m.description || ''}</p><div class="r">${[16, 24, 48].map(s => tile(n, s, 0)).join('')}${[16, 24, 48].map(s => tile(n, s, 1)).join('')}</div></section>`; }).join('');
    fs.writeFileSync(out, `<!doctype html><meta charset="utf-8"><title>motion preview</title><style>body{font:13px system-ui;margin:24px;color:#121211}section{margin:0 0 22px}h3{margin:0 0 2px;font-size:14px}small{color:#888;font-weight:400}p{margin:0 0 8px;color:#555;max-width:640px}.r{display:flex;gap:8px}.t{display:flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:12px;outline:1px solid #e6e5e1}.bar{position:sticky;top:0;background:#fff;padding:8px 0 12px;display:flex;gap:12px;align-items:center}</style>
<div class="bar"><button id="play">Replay all</button><label>Inspect <input id="scrub" type="range" min="0" max="100" value="0" style="width:320px"></label><span id="pc">hover a tile to play</span></div>${rows}
<script>${a.HOLD_JS};const svgs=[...document.querySelectorAll('svg[data-nbi]')];
play.onclick=()=>{svgs.forEach(s=>{s.removeAttribute('data-nbi-hold');s.getAnimations({subtree:true}).forEach(x=>x.cancel())});requestAnimationFrame(()=>svgs.forEach(s=>s.setAttribute('data-nbi-hold','')));setTimeout(()=>svgs.forEach(s=>s.removeAttribute('data-nbi-hold')),2500)};
scrub.oninput=()=>{svgs.forEach(s=>s.setAttribute('data-nbi-hold',''));requestAnimationFrame(()=>svgs.forEach(s=>s.getAnimations({subtree:true}).forEach(x=>{x.pause();const t=x.effect.getComputedTiming();x.currentTime=(t.endTime)*scrub.value/100})));pc.textContent=scrub.value+'%'};</script>`);
    console.log(out); },
  film() { const out = path.resolve(opt('out') || 'film.png'), N = pick(), n = +(opt('n') || 12), px = +(opt('px') || 96), ink = argv.includes('--solid') ? '#121211' : 'rgba(0,0,0,.55)';
    let css = '', rows = '';
    N.forEach((name, r) => { const i = icon(name), m = recipe(name), groups = a.motionPaths(i, m), acc = a.accentPaths(i, m), { viewBox } = a.motionFrame(i);
      const dot = d => d ? `<path d="${d}" fill="currentColor" stroke="none"/>` : '', total = m.duration + Math.max(0, ...m.parts.map(p => p.delay ?? 0));
      m.parts.forEach((p, k) => { if (p.frames) css += `@keyframes k${r}_${k}{${p.frames}}`; });
      rows += `<div class="row"><div class="name">${name}<br><small>${m.duration}ms</small></div>` + Array.from({ length: n }, (_, s) => 100 * s / (n - 1)).map(pc => { const t = total * pc / 100;
        const body = groups.map((ds, k) => { const p = m.parts[k];
          let st = (p.hidden ? 'opacity:0;' : '') + (p.trace ? 'stroke-dasharray:1 3;stroke-dashoffset:0;' : '');
          if (p.frames) st += `transform-box:view-box;transform-origin:${p.origin ?? '12px 12px'};animation:k${r}_${k} ${m.duration}ms ${p.easing ?? 'cubic-bezier(.22,.61,.36,1)'} ${(p.delay ?? 0) - t}ms 1 both paused;`;
          const g = `<g style="${st}">${ds.map(d => `<path d="${d}"${p.trace ? ' pathLength="1"' : ''}/>`).join('')}${dot(acc.parts[k])}</g>`;
          if (p.behind) return `<g style="clip-path:view-box path(evenodd,'M0 0H48V48H0Z ${p.behind}')">${g}</g>`;
          return p.clip ? `<svg x="0" y="${p.clip[0]}" width="24" height="${p.clip[1] - p.clip[0]}" viewBox="0 ${p.clip[0]} 24 ${p.clip[1] - p.clip[0]}" overflow="hidden">${g}</svg>` : g; }).join('') + dot(acc.rest);
        return `<div class="cell"><svg width="${px}" height="${px}" viewBox="${viewBox}" fill="none" stroke="${ink}" color="${ink}" stroke-width="${(1.5 / (i.x ? i.x[0] : 1)).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"${m.overflow ? ' overflow="visible"' : ''}>${body}</svg><i>${Math.round(pc)}</i></div>`; }).join('') + '</div>'; });
    const html = out.replace(/\.png$/, '') + '.html';
    fs.writeFileSync(html, `<body style="margin:0;background:#fff;font:10px system-ui"><style>${css}.row{display:flex;align-items:center}.name{width:110px;padding-left:6px;font-size:11px}.cell{position:relative;margin:3px;outline:1px solid #e3e3e3;line-height:0}.cell i{position:absolute;right:2px;bottom:6px;font-style:normal;color:#b00}</style>${rows}</body>`);
    try { require('./chrome.cjs').shot(html, out, 110 + n * (px + 6) + 6, N.length * (px + 6) + 4, 2); console.log(out); } catch (e) { console.log(e.message.split('\n')[0] + '\nopen ' + html); } },
  audit() { const N = pick(), os = require('os');
    const data = N.map(name => { const m = recipe(name), i = icon(name);
      return { name, duration: m.duration, overflow: !!m.overflow, groups: a.motionPaths(i, m),
        ids: m.parts.map(p => [...p.paths.map(String), ...(p.copyPaths || []).map(k => 'copy of ' + k), ...(p.extra || []).map((_, k) => 'extra ' + k)]), parts: m.parts.map(p => ({ frames: p.frames, origin: p.origin ?? '12px 12px', delay: p.delay ?? 0, easing: p.easing ?? 'cubic-bezier(.22,.61,.36,1)', skip: !!(p.clip || p.hidden || p.trace || p.behind), unseen: !!(p.clip || p.hidden || p.behind) })) }; });
    const page = `<body><script>
const data = ${JSON.stringify(data)}, out = [];
for (const [r, m] of data.entries()) {
  const total = m.duration + Math.max(0, ...m.parts.map(p => p.delay));
  const st = document.createElement('style'); st.textContent = m.parts.map((p, i) => p.frames ? '@keyframes k' + r + '_' + i + '{' + p.frames + '}' : '').join(''); document.head.appendChild(st);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', 240); svg.setAttribute('height', 240); document.body.appendChild(svg);
  const paths = [];
  m.groups.forEach((ds, i) => { const p = m.parts[i], g = document.createElementNS(svg.namespaceURI, 'g');
    if (p.frames) g.style.cssText = 'transform-box:view-box;transform-origin:' + p.origin + ';animation:k' + r + '_' + i + ' ' + m.duration + 'ms ' + p.easing + ' ' + p.delay + 'ms 1 both paused';
    svg.appendChild(g);
    ds.forEach(d => { const el = document.createElementNS(svg.namespaceURI, 'path'); el.setAttribute('d', d); g.appendChild(el); paths.push({ el, id: m.ids[i][paths.filter(q => q.part === i).length], part: i, skip: p.skip, unseen: p.unseen, open: !/Z\\s*$/.test(d) }); }); });
  const base = svg.getScreenCTM().inverse();
  const sample = () => paths.map(p => { const L = p.el.getTotalLength(), M = base.multiply(p.el.getScreenCTM()), pts = [];
    for (let k = 0; k <= 48; k++) { const q = p.el.getPointAtLength(L * k / 48).matrixTransform(M); pts.push([q.x, q.y]); } return pts; });
  const seg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L = vx * vx + vy * vy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L)) : 0; return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy); };
  const dist = (p, pts) => { let d = 1e9; for (let k = 1; k < pts.length; k++) d = Math.min(d, seg(p, pts[k - 1], pts[k])); return d; };
  const gap = (A, B) => Math.min(...A.map(p => dist(p, B)));
  const anims = svg.getAnimations({ subtree: true }), seek = pc => anims.forEach(x => { x.currentTime = total * pc / 100; });
  seek(0); const rest = sample(), joints = [], clear = [];
  paths.forEach((p, i) => paths.forEach((q, j) => { if (i === j || p.part === q.part || p.skip || q.skip) return;
    if (p.open) [0, 48].forEach(e => { if (dist(rest[i][e], rest[j]) < 1.05) joints.push([i, e, j, dist(rest[i][e], rest[j])]); });
    if (i < j && gap(rest[i], rest[j]) >= 2) clear.push([i, j]); }));
  const found = {};
  for (let pc = 4; pc <= 100; pc += 4) { seek(pc); const now = sample();
    for (const [i, e, j, d0] of joints) { const d = dist(now[i][e], now[j]); if (d > d0 + .45) { const k = 'LOOSE path ' + paths[i].id + (e ? ' end' : ' start') + ' off path ' + paths[j].id; if (!found[k] || found[k][0] < d) found[k] = [d, pc]; } }
    if (!m.overflow) now.forEach((pts, i) => { if (paths[i].unseen) return; const o = Math.max(...pts.map(q => Math.max(1 - q[0], q[0] - 23, 1 - q[1], q[1] - 23))); if (o > .1 && (!found.OUT || found.OUT[0] < o)) found.OUT = [o, pc]; });
    for (const [i, j] of clear) { const d = gap(now[i], now[j]); if (d < 1.85) { const k = 'HIT path ' + paths[i].id + ' and path ' + paths[j].id; if (!found[k] || found[k][0] > d) found[k] = [d, pc]; } } }
  out.push(m.name + ': ' + (Object.keys(found).length ? Object.entries(found).map(([k, v]) => k + ' (' + v[0].toFixed(2) + ' at ' + v[1] + '%)').join('; ') : 'ok'));
  svg.remove();
}
document.body.textContent = 'AUDIT\\n' + out.join('\\n') + '\\nEND';
</script></body>`;
    const file = path.join(os.tmpdir(), 'nbi-motion-audit.html'); fs.writeFileSync(file, page);
    const dom = require('./chrome.cjs').dump(file), lines = (dom.match(/AUDIT\n([\s\S]*?)\nEND/) || [, 'no report: ' + dom.slice(0, 300)])[1].split('\n');
    console.log(lines.join('\n')); const bad = lines.filter(l => !/: ok$/.test(l)).length; console.log(lines.length - bad, 'of', lines.length, 'clean'); process.exitCode = bad ? 1 : 0; },
};
if (!C[cmd]) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 12).join('\n')); process.exit(1); }
try { C[cmd](); } catch (e) { console.error(e.message); process.exit(1); }
