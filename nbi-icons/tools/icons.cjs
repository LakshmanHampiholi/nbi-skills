// Not Boring Icons library: find and export icons. Plain Node, no npm install.
//   node icons.cjs search <words...>                 names, categories and tags that match; * = has a hover animation
//   node icons.cjs cats                              categories with counts
//   node icons.cjs get <name...> [--style stroke|solid|duotone|twotone|all] [--size 24] [--format svg|jsx|vue] [--out dir]
//   node icons.cjs sheet <name...> [--out sheet.png] every style at 48 px plus 24 / 16 px, light and dark (needs Chrome)
// Add icons made with nbi-icon-maker: --icons built.json (library format). They override library names.
const fs = require('fs'), path = require('path'), svg = require('./svg.js');
const argv = process.argv.slice(2), cmd = argv.shift(), opt = k => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : undefined; };
const VAL = ['--out', '--style', '--size', '--format', '--icons'], names = argv.filter((s, i) => !s.startsWith('--') && !VAL.includes(argv[i - 1]));
const lib = new Map(require('../data/icons.json').map(i => [i.n, i]));
for (const f of (opt('icons') || '').split(',').filter(Boolean)) for (const i of JSON.parse(fs.readFileSync(path.resolve(f), 'utf8'))) lib.set(i.n, i);
const animated = new Set(require('../data/animated.json'));
const get = n => { const i = lib.get(n); if (!i) throw new Error(`No icon "${n}". Try: node icons.cjs search ${n.split('-')[0]}  (or draw it with nbi-icon-maker)`); return i; };
const styles = i => svg.STYLES.filter(s => (s !== 'twotone' || i.l) && (s !== 'duotone' || i.d));

const C = {
  search() { const q = names.map(w => w.toLowerCase()); if (!q.length) throw new Error('give a word');
    const hits = [...lib.values()].map(i => { const hay = [i.n, i.c, i.t || ''].join(' ').toLowerCase(), name = i.n.split('-');
      const score = q.reduce((s, w) => s + (name.includes(w) ? 3 : i.n.includes(w) ? 2 : hay.includes(w) ? 1 : -9), 0); return [score, i]; })
      .filter(([s]) => s > 0).sort((x, y) => y[0] - x[0] || x[1].n.length - y[1].n.length).slice(0, 40);
    hits.forEach(([, i]) => console.log(`${(animated.has(i.n) ? '* ' : '  ') + i.n.padEnd(28)} ${i.c.padEnd(20)} ${(i.t || '').slice(0, 70)}`));
    console.log(hits.length ? `${hits.length} shown (* = animated)` : 'nothing: the icon does not exist yet, draw it with nbi-icon-maker'); },
  cats() { const c = {}; for (const i of lib.values()) c[i.c] = (c[i.c] || 0) + 1; Object.entries(c).sort().forEach(([k, v]) => console.log(String(v).padStart(4), k)); console.log(lib.size, 'icons'); },
  get() { const size = +(opt('size') || 24), f = opt('format') || 'svg', want = opt('style') || 'stroke', out = opt('out');
    if (out) fs.mkdirSync(out, { recursive: true });
    for (const n of names) { const i = get(n);
      for (const st of want === 'all' ? styles(i) : [want]) {
        if (!styles(i).includes(st)) { console.error(`${n}: no ${st} style`); continue; }
        const o = { size, strokeWidth: svg.strokeFor(size) };
        const text = f === 'jsx' ? svg.toJsx(i, st, o) : f === 'vue' ? svg.toVue(i, st, o) : svg.toSvg(i, st, o);
        if (out) { const file = path.join(out, `${n}-${st}.${f}`); fs.writeFileSync(file, text); console.log(file); } else console.log(text); } } },
  sheet() { const out = path.resolve(opt('out') || 'sheet.png'), N = names.map(get);
    const cell = (i, st, s, dark) => `<td style="background:${dark ? '#1f1e1d' : '#fff'};color:${dark ? '#f1f0ee' : '#121211'}">${styles(i).includes(st) ? svg.toSvg(i, st, { size: s, strokeWidth: svg.strokeFor(s) }) : ''}</td>`;
    const rows = N.map(i => `<tr><th>${i.n}<br><small>${i.c}</small></th>${svg.STYLES.map(st => cell(i, st, 48, 0)).join('')}${cell(i, 'stroke', 24, 0)}${cell(i, 'stroke', 16, 0)}${cell(i, 'stroke', 24, 1)}${cell(i, 'stroke', 16, 1)}</tr>`).join('');
    const html = out.replace(/\.png$/, '') + '.html';
    fs.writeFileSync(html, `<body style="margin:0;font:12px system-ui"><table style="border-collapse:separate;border-spacing:6px"><tr><th></th>${['stroke', 'solid', 'duotone', 'twotone', '24', '16', '24 dark', '16 dark'].map(h => `<th style="font-weight:500;color:#888">${h}</th>`).join('')}</tr>${rows}</table><style>td{width:64px;height:64px;text-align:center;border-radius:10px;outline:1px solid #eee}th{text-align:left;font-weight:600;padding-right:8px}small{color:#999;font-weight:400}</style>`);
    try { require('./chrome.cjs').shot(html, out, 760, 40 + N.length * 76, 2); console.log(out); } catch (e) { console.log(e.message.split('\n')[0] + '\nopen ' + html); } },
};
if (!C[cmd]) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 7).join('\n')); process.exit(1); }
try { C[cmd](); } catch (e) { console.error(e.message); process.exit(1); }
