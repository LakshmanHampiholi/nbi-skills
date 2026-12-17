// The icon rules agreed 2026-10-31: sorts every icon by shape and works out how much it grows to reach its key shape.
// Scaling is uniform about the icon's centre, so nothing stretches and squircle corners grow with the shape.
const TARGET = { circle: [20, 20], square: [18, 18], horizontal: [20, 18], vertical: [18, 20], narrow: [15, 20], pointed: [20, 20], free: [19, 19], lines: [16, 16], chevron: [12, 12] };
const LINES = /^(arrow-(up|down|left|right|up-left|up-right|down-left|down-right|up-down|down-up)$|arrow-(up|down|left|right)-(to|from)-line$|arrows-|corner-|chevrons-|chevron-(first|last)|move|plus$|minus$|close$|check$|menu|more|grip|align-|list($|-)|text-wrap|sort|equal$|not-equal$|divide$|plus-minus$|redo$|undo$|bold$|italic$|underline$|strikethrough$|heading$|type$|baseline$|subscript$|superscript$|pilcrow$|hash$|indent$|outdent$|asterisk$|sigma$|pi$|parentheses$|brackets$|braces$|code$|infinity$|dot$|square-root$|percent$|forward$|reply$|maximize$|minimize$)/;
const CHEVRON = /^(chevron-(up|down|left|right)|caret-(up|down|left|right))$/;
const POINTED = /^(star|star-02|star-half|star-off|heart|heart-[a-z]+|triangle|triangle-right|alert|play|diamond|hexagon|octagon|octagon-x|pentagon|sparkle|sparkle-\d+|sparkles|sparkles-\d+|zap|zap-off|navigation|navigation-\d|send|send-02)$/;
const SQUARE = /^(grid|grid-plus|dashboard|blocks|blocks-\d+|qr-code|scan|scan-[a-z0-9]+|focus|frame|crop|vector-square|capture-[a-z]+)$/;
const SAME_AS = { 'wifi-high': 'wifi', 'wifi-low': 'wifi', 'circle-small': 'circle', play: 'play' };
const MOD = /-(plus|minus|x|check|off|dot|search|heart|clock|lock|code|question|warning|alert|ban|asterisk|arrow-left|arrow-right|down|up|settings|user|star)$/;
const round = v => Math.round(v * 1000) / 1000;

function sample(d) { // polylines of each sub-path, with whether it closes
  const t = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], out = []; let i = 0, cur = null, pt = null;
  while (i < t.length) { const c = t[i++];
    if (c === 'M') { pt = [+t[i++], +t[i++]]; cur = { p: [pt], closed: false }; out.push(cur); }
    else if (c === 'L') { pt = [+t[i++], +t[i++]]; cur.p.push(pt); }
    else if (c === 'Q') { const a = [+t[i++], +t[i++]], e = [+t[i++], +t[i++]], s = pt; for (let k = 1; k <= 8; k++) { const u = k / 8, m = 1 - u; cur.p.push([0, 1].map(j => m * m * s[j] + 2 * m * u * a[j] + u * u * e[j])); } pt = e; }
    else if (c === 'C') { const a = [+t[i++], +t[i++]], b = [+t[i++], +t[i++]], e = [+t[i++], +t[i++]], s = pt; for (let k = 1; k <= 8; k++) { const u = k / 8, m = 1 - u; cur.p.push([0, 1].map(j => m * m * m * s[j] + 3 * m * m * u * a[j] + 3 * m * u * u * b[j] + u * u * u * e[j])); } pt = e; }
    else if (c === 'Z') cur.closed = true; }
  return out;
}
const boxOf = ps => { const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
const area = p => Math.abs(p.reduce((s, q, k) => { const r = p[(k + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;

function classify(name, ds) {
  const subs = ds.flatMap(sample); if (!subs.length) return { cls: 'free', w: 0, h: 0, cx: 12, cy: 12 };
  const b = boxOf(subs.flatMap(s => s.p)), w = b[2] - b[0], h = b[3] - b[1], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, base = { w, h, cx, cy };
  if (CHEVRON.test(name)) return { cls: 'chevron', ...base };
  if (LINES.test(name)) return { cls: 'lines', ...base };
  if (POINTED.test(name)) return { cls: 'pointed', ...base };
  // the body: the largest closed sub-path, if it spans most of the icon
  const bodies = subs.map(s => { const bb = boxOf(s.p), ends = Math.hypot(s.p[0][0] - s.p[s.p.length - 1][0], s.p[0][1] - s.p[s.p.length - 1][1]); return { s, w: bb[2] - bb[0], h: bb[3] - bb[1], c: [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2], a: area(s.p), shut: s.closed || ends < 3 }; }).filter(x => x.shut).sort((x, y) => y.a - x.a), body = bodies[0];
  const spans = body && Math.max(body.w, body.h) >= Math.max(w, h) * 0.85;
  if (spans && body.w / body.h > 0.97 && body.w / body.h < 1.03) { const r = body.s.p.map(q => Math.hypot(q[0] - body.c[0], q[1] - body.c[1])), mean = r.reduce((t, v) => t + v, 0) / r.length; if (Math.max(...r.map(v => Math.abs(v - mean))) / mean < 0.03) return { cls: 'circle', ...base }; }
  if (SQUARE.test(name)) return { cls: 'square', ...base };
  if (w / h >= 1.12) return { cls: 'horizontal', ...base };
  if (h / w >= 1.6) return { cls: 'narrow', ...base };
  if (h / w >= 1.12) return { cls: 'vertical', ...base };
  if (spans && body.w / body.h > 0.94 && body.w / body.h < 1.06 && body.a / (body.w * body.h) > 0.86) return { cls: 'square', ...base };
  return { cls: 'free', ...base };
}

// Grows to fit, never past 50 %. Line icons come down to 16 when they are longer than that, and up only as far as 14; chevrons are 12 long.
function factor(c) {
  const [tw, th] = TARGET[c.cls], long = Math.max(c.w, c.h); if (!long) return 1;
  if (c.cls === 'lines') return long > 16 ? 16 / long : long < 14 ? 14 / long : 1;
  if (c.cls === 'chevron') return 12 / long;
  const fit = Math.min(tw / (c.w || tw), th / (c.h || th));
  return Math.max(1, Math.min(fit, 1.5)); // only line icons ever shrink
}
// A badge or slash version stays the same size as its base icon, so a family lines up.
function plan(icons, dsOf) {
  const byName = new Map(), out = {};
  icons.forEach(ic => byName.set(ic.name, { ...classify(ic.name, dsOf(ic)) }));
  byName.forEach((c, n) => { c.k = n === 'play' ? 1.3 : factor(c); }); // a full-size play triangle shouts; it stays smaller, like Hugeicons' does
  byName.forEach((c, n) => { const m = n.match(MOD); const baseName = SAME_AS[n] && SAME_AS[n] !== n ? SAME_AS[n] : m && [n.slice(0, -m[0].length), n.slice(0, -m[0].length) + '-01'].find(x => byName.has(x)); const b = baseName && byName.get(baseName);
    if (b) { c.cls = b.cls; c.k = b.k; c.from = baseName; }
    // never let the drawn edge leave the frame
    const room = Math.min((24 - 2.5) / (c.w || 1), (24 - 2.5) / (c.h || 1)); if (c.k > room) c.k = room;
    out[n] = { cls: c.cls, k: round(c.k), cx: round(c.cx), cy: round(c.cy), w: round(c.w), h: round(c.h), from: c.from }; });
  return out;
}
const scalePath = (d, k, cx, cy) => { let i = 0; return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, n => { const c = i++ % 2 ? cy : cx; return String(Math.round((12 + (+n - c) * k) * 1000) / 1000); }); };
module.exports = { plan, scalePath, TARGET };
