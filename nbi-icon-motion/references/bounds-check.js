// Paste into the browser console (or the agent's page-JS tool) on http://localhost:3123/animated.
// For every animated icon in a preview stage it scrubs the animation in 4% steps and reports:
//   overflow  – how far (in 24-grid units) any visible part leaves the icon's 24px box, and at what progress
//   END≠REST  – the last frame's part boxes differ from the resting icon (expected only for seamless symmetric turns)
// STAGE = 0 for the pilot set, 1 for set 02.
const STAGE = 1;
const stage = [...document.querySelectorAll('div.grid.rounded-\\[24px\\]')][STAGE];
stage.setAttribute('data-nbi-preview', '');
const snap = (svg, box, u) => [...svg.querySelectorAll('g[class^=nbi-part]')].map(g => { const r = g.getBoundingClientRect();
  return [r.left - box.left, r.top - box.top, r.width, r.height].map(v => Math.round(v / u * 20) / 20).join(',') + '/' + getComputedStyle(g).opacity; }).join(' ');
const out = [];
for (const tile of stage.querySelectorAll(':scope > div.grid > button')) {
  const svg = tile.querySelector('svg[data-nbi]'), box = svg.getBoundingClientRect(), u = box.width / 24, anims = svg.getAnimations({ subtree: true });
  const seek = p => anims.forEach(a => { a.pause(); const t = a.effect.getTiming(); a.currentTime = (Number(t.duration) + Number(t.delay)) * p / 100; });
  let worst = 0, at = 0;
  for (let p = 0; p <= 100; p += 4) { seek(p);
    for (const g of svg.querySelectorAll('g[class^=nbi-part]')) { if (g.parentNode !== svg || +getComputedStyle(g).opacity < 0.05) continue; // clipped/hidden parts are safe
      const r = g.getBoundingClientRect(), o = Math.max(box.left - r.left, r.right - box.right, box.top - r.top, r.bottom - box.bottom) / u;
      if (o > worst) { worst = o; at = p; } } }
  seek(100); const end = snap(svg, box, u);
  stage.removeAttribute('data-nbi-preview'); const rest = snap(svg, box, u); stage.setAttribute('data-nbi-preview', '');
  out.push(`${svg.dataset.nbi}: ${anims.length} animations, overflow ${worst.toFixed(2)}${worst > 0.05 ? ' @' + at + '%' : ''}${end === rest ? '' : '  END≠REST'}`);
}
stage.removeAttribute('data-nbi-preview');
console.log(out.join('\n'));
// Reading the numbers: rotated groups report up to ~1.5 of false overflow (axis-aligned box of a rotated box) — confirm those by maths
// (max radius × scale + stroke/2 must stay ≤ 12 from the centre). Anything else above 0.1 is real clipping: shrink the move or set `overflow: true`.
