// node review.js in.json out.svg — review sheet: Stroke / Solid / Duotone at 4x on the 24px grid, plus 24px and 16px actual size.
const fs = require('fs'), icons = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const K = 4, B = 24 * K, PER = 4, W = PER * (3 * (B + 8) + 70) + 20, ROW = B + 34;
const grid = `<rect width="${B}" height="${B}" fill="#f4f4f2" rx="8"/><rect x="${2 * K}" y="${2 * K}" width="${20 * K}" height="${20 * K}" fill="none" stroke="#ffb59a" stroke-width="1" stroke-dasharray="3 3"/>`;
const art = (i, st, sw) => st === 'solid' ? `<path d="${i.f}" fill="#111"/>`
  : (st === 'duotone' && i.d ? `<path d="${i.d}" fill="#111" opacity=".3"/>` : '') + `<path d="${i.s}" fill="none" stroke="#111" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>` + (i.a ? `<path d="${i.a}" fill="#111"/>` : '');
const cells = icons.map((i, k) => {
  const x = 10 + (k % PER) * (3 * (B + 8) + 70), y = 10 + Math.floor(k / PER) * ROW;
  const big = ['stroke', 'solid', 'duotone'].map((st, j) => `<g transform="translate(${j * (B + 8)},0)">${grid}<g transform="scale(${K})">${art(i, st, 2)}</g></g>`).join('');
  const small = `<g transform="translate(${3 * (B + 8) + 6},8)">${art(i, 'stroke', 2)}</g><g transform="translate(${3 * (B + 8) + 6},44) scale(${16 / 24})">${art(i, 'stroke', 1.5 * 24 / 16)}</g>`;
  return `<g transform="translate(${x},${y})">${big}${small}<text x="0" y="${B + 16}" font-family="Helvetica" font-size="13" fill="#555">${i.n}</text></g>`;
}).join('');
const H = 20 + Math.ceil(icons.length / PER) * ROW;
fs.writeFileSync(process.argv[3], `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#fff"/>${cells}</svg>`);
console.log(icons.length, 'icons', W + 'x' + H);
