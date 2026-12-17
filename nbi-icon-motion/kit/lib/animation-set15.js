"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET15_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_rig_1 = require("./animation-rig");
const motion_shapes_1 = require("./motion-shapes");
const POSE = "cubic-bezier(.33,0,.67,1)", ARRIVE = "cubic-bezier(.33,0,.2,1)", PRESS = "cubic-bezier(.8,0,.67,1)", LIN = "linear";
const d3 = (v = 0) => Math.round(v * 1000) / 1000;
// Keys at the same time are folded into one (a keyframe offset written twice keeps only its last block in some engines).
const uniq = (keys) => keys.reduce((out, k) => {
    const last = out[out.length - 1];
    if (last && last[0] === k[0]) {
        out[out.length - 1] = [k[0], { ...last[1], ...k[1] }, k[2] ?? last[2]];
        return out;
    }
    out.push(k);
    return out;
}, []);
// A moving part: its keys played as transforms about `origin`.
const part = (paths, origin, keys, more = {}) => ({ paths, origin, frames: (0, animation_rig_1.track)(uniq(keys), p => (0, animation_rig_1.move)(p)), ...more });
// A trimmed line: d is the dash offset (0 drawn, 1 undrawn back to its start, -1 wiped away from its start), o its opacity
// (off only while it is fully undrawn, so the round cap never leaves a dot).
// Lines that only trim (no move) leave the transform out, which keeps each recipe small.
const trim = (moves) => (p) => moves ? `${(0, animation_rig_1.move)(p)};stroke-dashoffset:${d3(p.d)}` : `opacity:${p.o ?? 1};stroke-dashoffset:${d3(p.d)}`;
const traced = (paths, origin, keys, more = {}) => ({ paths, origin, trace: true, frames: (0, animation_rig_1.track)(uniq(keys), trim(keys.some(([, p]) => 'x' in p || 'y' in p || 'a' in p))), ...more });
// Sparks, rays and drops: a lighter stroke than the icon's, so they read as a splash, not as part of the drawing.
const flick = (shape, keys) => ({ paths: [], extra: shape, hidden: true, trace: true, frames: (0, animation_rig_1.track)(uniq(keys), p => `${trim(false)(p)};stroke-width:1.25`) });
// An undraw-and-redraw beat for a line starting at t: out back to its start, a hidden frame, in again from its start.
const redraw = (t, out = 11, back = 15, curve = ARRIVE) => [[t, { d: 0, o: 1 }, PRESS], [t + out, { d: .998 }], [t + out + 1, { o: 0 }], [t + out + 2, { o: 1 }, curve], [t + out + 2 + back, { d: 0 }]];
// --- graduation-cap: thrown in the air. It crouches, flies up with a tilt, hangs and drops back; the tassel hangs from
// the board's corner and swings like a pendulum the whole time: out as the cap leaves, the other way as it lands, and
// on long after. Its transform is the cap's, then its own swing about the corner, so it never comes off the board.
const CAP = [12, 12], CORNER = [19.92, 8.71];
const capK = [[0, { y: 0, a: 0, b: 0 }, POSE], [12, { y: .8, a: 2, b: -1 }, ARRIVE], [30, { y: -2.8, a: -12, b: 6 }, POSE], [42, { y: -2.9, a: -9, b: 2 }, animation_redo_1.FALL],
    [54, { y: 0, a: 2.5, b: -9 }, POSE], [61, { y: -.35, a: -1, b: 6 }, POSE], [69, { y: 0, a: 0, b: -4 }, POSE], [78, { b: 2.5 }, POSE], [87, { b: -1 }, POSE], [95, { b: 0 }], [100, {}]];
const swing = (p) => (0, animation_rig_1.move)(p, CORNER[0] - CAP[0], CORNER[1] - CAP[1], ` rotate(${d3(p.b)}deg) translate(${d3(CAP[0] - CORNER[0])}px,${d3(CAP[1] - CORNER[1])}px)`);
// --- webhook: a call goes round. A pulse runs down each link in turn (the line wipes out the way the call goes and is
// drawn back behind it), and each node gives a little kick outward as the pulse reaches it.
const link = (t) => [[0, { d: 0, o: 1 }], [t, { d: 0 }, PRESS], [t + 7, { d: -.998 }], [t + 7.5, { o: 0 }], [t + 8, { d: .998 }], [t + 8.5, { o: 1 }, ARRIVE], [t + 18, { d: 0 }], [100, {}]];
const kick = (t, x, y) => [[0, { x: 0, y: 0 }], [t, { x: 0, y: 0 }, ARRIVE], [t + 6, { x, y }, POSE], [t + 14, { x: -x * .35, y: -y * .35 }, POSE], [t + 22, { x: x * .12, y: y * .12 }, POSE], [t + 30, { x: 0, y: 0 }], [100, {}]];
// --- alarm-clock: it rings, straight away. The bells hammer out of step, the clock hops and rattles on its feet, and
// the ringing dies away as it settles.
const clockK = [[0, { a: 0, y: 0 }, ARRIVE], [5, { y: -.6 }, LIN], [9, { a: -4 }, LIN], [14, { a: 4 }, LIN], [19, { a: -4 }, LIN], [24, { a: 3.5 }, LIN],
    [29, { a: -3 }, LIN], [34, { a: 2.5 }, LIN], [40, { a: -2 }, POSE], [48, { a: 1, y: -.4 }, animation_redo_1.FALL], [56, { a: -.4, y: .25 }, POSE], [64, { a: 0, y: 0 }], [100, {}]];
const bell = (s) => [[0, { a: 0 }, ARRIVE], [6, { a: 16 * s }, LIN], [11, { a: -8 * s }, LIN], [16, { a: 16 * s }, LIN], [21, { a: -8 * s }, LIN],
    [26, { a: 13 * s }, LIN], [31, { a: -6 * s }, LIN], [37, { a: 9 * s }, POSE], [45, { a: -3 * s }, POSE], [53, { a: s }, POSE], [60, { a: 0 }], [100, {}]];
// --- cooking-pot: on the boil. The steam pushes the lid up on one side and a wisp escapes there; it clacks down, the
// other side lifts and lets out the second wisp, and the lid drops back on the rim with a jolt. The wisps are drawn
// up out of the gap and wiped away upward.
const lidK = [[0, { y: 0, a: 0 }, POSE], [8, { y: .25 }, ARRIVE], [18, { y: -1.4, a: -7 }, POSE], [28, { y: -.2, a: 3 }, POSE], [38, { y: -1.4, a: 7 }, POSE],
    [50, { y: 0, a: -1.5 }, animation_redo_1.FALL], [58, { y: -.45, a: 1 }, POSE], [66, { y: 0, a: -.4 }, POSE], [74, { a: 0 }], [100, {}]];
const potK = [[0, { y: 0 }, POSE], [8, { y: .25 }, POSE], [14, { y: 0 }], [26, { y: 0 }, animation_redo_1.FALL], [30, { y: .35 }, POSE], [36, { y: 0 }], [48, { y: 0 }, animation_redo_1.FALL], [52, { y: .55 }, POSE],
    [60, { y: -.15 }, POSE], [68, { y: 0 }], [100, {}]];
const steam = (t) => [[0, { d: .998, o: 0 }], [t, { d: .998, o: 0 }], [t + .1, { o: 1 }, ARRIVE], [t + 16, { d: 0 }, POSE], [t + 34, { d: -.998 }], [t + 35, { o: 0 }], [100, {}]];
// --- pin-02: pinned. It is picked up and cocked back, then jabbed down into the board: the needle sinks in (it moves
// down exactly as fast as it is trimmed from its tip, so the tip stays on the surface), two sparks fly off the tip, it
// quivers on its point, then it is pulled out and springs back to rest.
const SINK = 2.5, NEEDLE = 6;
const pinK = [[0, { y: 0, a: 0, d: 0 }, POSE], [12, { y: -1.4, a: -10 }, animation_redo_1.FALL], [18, { y: 0, a: 0 }, LIN], [23, { y: SINK, d: SINK / NEEDLE }, ARRIVE], [30, { a: 7 }, POSE],
    [38, { a: -4.5 }, POSE], [46, { a: 2.5 }, POSE], [54, { a: -1 }, POSE], [60, { a: 0 }], [64, {}, POSE], [76, { y: -.9, d: 0 }, POSE], [86, { y: .25 }, POSE], [94, { y: 0 }], [100, {}]];
const spark = (t) => [[0, { d: .998, o: 0 }], [t, { d: .998, o: 0 }], [t + .1, { o: 1 }, ARRIVE], [t + 7, { d: 0 }, POSE], [t + 18, { d: -.998 }], [t + 19, { o: 0 }], [100, {}]];
// --- lock-keyhole: locked. The shackle springs up out of the body and swings open on its left leg, hangs open a beat,
// swings back and slams down into the body, the body takes the hit and the key turns a quarter to lock it. The legs
// slide out of and back into the body behind its top edge (a clip on that line), so no leg end ever shows.
const shackleK = [[0, { y: 0, a: 0 }, POSE], [8, { y: .3 }, ARRIVE], [18, { y: -1.6 }, POSE], [30, { a: -20 }, POSE], [37, { a: -15 }, POSE], [44, { a: -18 }, POSE],
    [54, { a: 0 }, POSE], [58, { y: -1.5 }, animation_redo_1.FALL], [64, { y: .3 }, POSE], [70, { y: -.1 }, POSE], [76, { y: 0 }], [100, {}]];
const lockBodyK = [[0, { y: 0 }], [62, { y: 0 }, animation_redo_1.FALL], [64, { y: .5 }, POSE], [72, { y: -.15 }, POSE], [80, { y: 0 }], [100, {}]];
const keyholeK = [[0, { a: 0, y: 0 }], [62, { a: 0, y: 0 }, animation_redo_1.FALL], [64, { y: .5 }, POSE], [72, { a: 90, y: -.15 }, POSE], [78, { a: 84, y: 0 }, POSE], [84, { a: 90 }, POSE],
    [86, {}, POSE], [96, { a: 0 }], [100, {}]];
// --- pencil: it writes. It lifts, touches down and scribbles a short line, its tip riding exactly along the stroke as it
// is drawn; it lifts away and the line is wiped off behind it.
const penK = [[0, { x: 0, y: 0, a: 0 }, POSE], [12, { x: -.5, y: -.8, a: -4 }, animation_redo_1.FALL], [24, { x: 0, y: 0, a: 0 }, LIN],
    [24.1, { x: 0, y: 1.6 }, LIN], [32, { x: 1.05, y: 1.1 }, LIN], [40, { x: 2.1, y: 1.9 }, LIN], [48, { x: 3.15, y: 1.2 }, LIN], [58, { x: 4.2, y: 1.6 }, POSE],
    [68, { x: 4.5, y: -.6, a: -3 }, POSE], [82, { x: -.3, y: .2, a: 1 }, POSE], [92, { x: 0, y: 0, a: 0 }], [100, {}]];
const scribbleK = [[0, { d: .998, o: 0 }], [24, { d: .998, o: 0 }], [24.1, { o: 1 }, LIN], [58, { d: 0 }], [64, { d: 0 }, POSE], [84, { d: -.998 }], [85, { o: 0 }], [100, {}]];
// --- navigation: it locks onto a heading. It draws back, darts forward along its point, and swings either side of the
// heading before it settles on it.
const navK = [[0, { x: 0, y: 0, a: 0 }, POSE], [16, { x: -.9, y: .9, a: -6 }, ARRIVE], [30, { x: 1.8, y: -1.8, a: 4 }, POSE], [42, { x: 1.2, y: -1.2, a: -3 }, POSE],
    [54, { x: -.3, y: .3, a: 2 }, POSE], [66, { x: .15, y: -.15, a: -1 }, POSE], [78, { x: 0, y: 0, a: 0 }], [100, {}]];
// --- mouse-pointer: a click. It lifts, presses in, and two short rays spark out from its tip as it lands; it springs
// back and the rays fly off.
const clickK = [[0, { x: 0, y: 0 }, POSE], [14, { x: -.8, y: -.8 }, PRESS], [24, { x: .9, y: .9 }, POSE], [30, { x: .7, y: .7 }, POSE], [40, { x: -.3, y: -.3 }, POSE],
    [50, { x: .1, y: .1 }, POSE], [60, { x: 0, y: 0 }], [100, {}]];
const rayK = (t) => [[0, { d: .998, o: 0 }], [t, { d: .998, o: 0 }], [t + .1, { o: 1 }, ARRIVE], [t + 10, { d: 0 }, PRESS], [t + 24, { d: -.998 }], [t + 25, { o: 0 }], [100, {}]];
// --- headphones: they nod to a beat. The set bounces twice and the cups swing out on the band at each beat.
const beatK = [[0, { y: 0, a: 0 }, POSE], [10, { y: .6 }, ARRIVE], [22, { y: -1.2 }, POSE], [34, { y: .4 }, ARRIVE], [46, { y: -.8 }, POSE], [58, { y: .2 }, POSE], [68, { y: -.3 }, POSE], [78, { y: 0 }], [100, {}]];
const cupK = (s) => [[0, { y: 0, a: 0 }, POSE], [10, { y: .6 }, ARRIVE], [22, { y: -1.2, a: 8 * s }, POSE], [34, { y: .4, a: -3 * s }, ARRIVE], [46, { y: -.8, a: 6 * s }, POSE],
    [58, { y: .2, a: -1.5 * s }, POSE], [68, { y: -.3, a: 1.5 * s }, POSE], [78, { y: 0, a: 0 }], [100, {}]];
// --- music: it dances to the beat, the way Lordicon's double note does. The pair crouches, hops and lands on its left
// note, hops again and lands on its right, rocking like a seesaw; each note head hangs from the end of its stem and swings
// a beat behind (it turns about the point where the stem meets it, so the joint never opens).
const BEAM = [14.5, 11], JOINT = [[9.5, 17.24], [19.5, 15.24]];
const danceK = [[0, { y: 0, a: 0, b: 0 }, POSE], [10, { y: .6 }, ARRIVE], [22, { y: -1.2, a: -7, b: 4 }, POSE], [34, { y: .3, a: -5, b: 10 }, animation_redo_1.FALL], [46, { y: -1, a: 7, b: -6 }, POSE],
    [58, { y: .2, a: 5, b: -10 }, animation_redo_1.FALL], [70, { y: -.4, a: -2, b: 7 }, POSE], [80, { y: 0, a: 1, b: -4 }, POSE], [89, { a: 0, b: 2 }, POSE], [96, { b: 0 }], [100, {}]];
const headOn = (j) => (p) => (0, animation_rig_1.move)(p, j[0] - BEAM[0], j[1] - BEAM[1], ` rotate(${d3(p.b)}deg) translate(${d3(BEAM[0] - j[0])}px,${d3(BEAM[1] - j[1])}px)`);
// --- contactless: the signal goes out. Wave after wave is pulled back and sent out again, from the inside out, each one
// nudged outward as it goes.
const wave = (k) => { const t = 7 * k; return [[0, { d: 0, o: 1, x: 0 }], ...redraw(t, 11, 16), [t + 30, { x: .6 }, POSE], [t + 40, { x: -.2 }, POSE], [t + 48, { x: 0 }], [100, {}]]; };
// --- sun-moon: night turns to day. The moon rocks over while the rays draw in round the clock, one after another, and
// spring back out.
const moonK = [[0, { a: 0 }, POSE], [12, { a: 8 }, ARRIVE], [34, { a: -22 }, POSE], [52, { a: 10 }, POSE], [66, { a: -5 }, POSE], [80, { a: 2 }, POSE], [92, { a: 0 }], [100, {}]];
const rayIn = [[0, { d: 0, o: 1 }, PRESS], [12, { d: .998 }], [13, { o: 0 }], [22, { o: 0 }], [23, { o: 1 }, ARRIVE], [42, { d: 0 }], [100, {}]];
// --- umbrella: twirled in the hand. The handle revolves: its hook turns toward you (it shortens back into the shaft),
// comes round curling the other way, and turns back. A turn foreshortens like a cosine, so a hook shrinks speeding up
// and grows slowing down. The spin flings a drop off each tip of the canopy. Canopy and shaft never move apart.
const IN = "cubic-bezier(.55,0,1,.45)", OUTC = "cubic-bezier(0,.55,.45,1)";
const hookL = "0%,100%{opacity:0;stroke-dashoffset:0}1%{opacity:1;stroke-dashoffset:0}" + `8%{opacity:1;stroke-dashoffset:0;animation-timing-function:${IN}}` +
    "28%{opacity:1;stroke-dashoffset:.998}29%,71%{opacity:0;stroke-dashoffset:.998}" + `72%{opacity:1;stroke-dashoffset:.998;animation-timing-function:${OUTC}}` + "92%,99%{opacity:1;stroke-dashoffset:0}";
const hookR = "0%,28%{opacity:0;stroke-dashoffset:.998}" + `29%{opacity:1;stroke-dashoffset:.998;animation-timing-function:${OUTC}}` + "49%{opacity:1;stroke-dashoffset:0}" +
    `55%{opacity:1;stroke-dashoffset:0;animation-timing-function:${IN}}` + "71%{opacity:1;stroke-dashoffset:.998}72%,100%{opacity:0;stroke-dashoffset:.998}";
const drop = (t) => [[0, { d: .998, o: 0 }], [t, { d: .998, o: 0 }], [t + .1, { o: 1 }, ARRIVE], [t + 8, { d: 0 }, POSE], [t + 20, { d: -.998 }], [t + 21, { o: 0 }], [100, {}]];
// --- download-check: done. The tick is pulled back out, drawn in again high up as it drops into the tray, and the tray
// gives as it lands.
const tickK = [[0, { d: 0, o: 1, y: 0 }, PRESS], [14, { d: .998 }], [15, { o: 0 }], [16, { y: -1.5 }], [24, { o: 0 }], [25, { o: 1 }, ARRIVE], [50, { d: 0, y: .4 }, POSE], [60, { y: -.2 }, POSE], [70, { y: 0 }], [100, {}]];
const trayK = [[0, { y: 0 }], [48, { y: 0 }, ARRIVE], [53, { y: .8 }, POSE], [63, { y: -.25 }, POSE], [72, { y: .05 }, POSE], [80, { y: 0 }], [100, {}]];
// --- invoice: it is written out. The lines are wiped back, then written in one at a time, left to right, and the page
// settles as the total goes in.
const pageK = [[0, { y: 0 }], [62, { y: 0 }, ARRIVE], [66, { y: .5 }, POSE], [74, { y: -.15 }, POSE], [82, { y: 0 }], [100, {}]];
const write = (t, w) => [[0, { d: 0, o: 1, y: 0 }], [t, { d: 0 }, PRESS], [t + 8, { d: .998 }], [t + 9, { o: 0 }], [w - 1, { o: 0 }], [w, { o: 1 }, POSE],
    [w + 14, { d: 0 }], ...(w + 14 < 62 ? [[62, {}, ARRIVE]] : []), [66, { y: .5 }, POSE], [74, { y: -.15 }, POSE], [82, { y: 0 }], [100, {}]];
// --- incognito: it tips its hat. The hat lifts and tilts, hangs a moment, drops back on and settles; the glasses rise a
// little under it, like eyebrows.
const hatK = [[0, { y: 0, a: 0 }, POSE], [12, { y: .4 }, ARRIVE], [28, { y: -1.6, a: -12 }, POSE], [44, { y: -1.4, a: -10 }, animation_redo_1.FALL], [56, { y: .3, a: 3 }, POSE], [66, { y: -.15, a: -1.5 }, POSE], [76, { y: 0, a: .5 }, POSE], [86, { a: 0 }], [100, {}]];
const browK = [[0, { y: 0 }], [16, { y: 0 }, POSE], [30, { y: -.7 }, POSE], [46, { y: -.5 }, POSE], [58, { y: .3 }, POSE], [68, { y: -.1 }, POSE], [78, { y: 0 }], [100, {}]];
// --- lasso: a selection, the way a lasso tool makes one. The loop is reeled back into the knot, then drawn out round
// the whole loop at the pace of a hand dragging it, speeding up and easing in as it closes; the tail flicks as it closes,
// the gaps of the marching ants open slowly, run round, and close up again. Every step overlaps the next, so it flows.
const DRAG = "cubic-bezier(.45,0,.25,1)", SOFT = "cubic-bezier(.4,0,.6,1)";
const lassoFrames = `0%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:0;animation-timing-function:${SOFT}}` +
    "20%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:.998}21%{opacity:0;stroke-dasharray:1 3;stroke-dashoffset:.998}" +
    `22%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:.998;animation-timing-function:${DRAG}}` +
    `56%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:0}56.1%{opacity:1;stroke-dasharray:.045 0;stroke-dashoffset:0;animation-timing-function:${SOFT}}` +
    `68%{opacity:1;stroke-dasharray:.045 .07;stroke-dashoffset:-.06;animation-timing-function:${LIN}}` +
    `82%{opacity:1;stroke-dasharray:.045 .07;stroke-dashoffset:-.2;animation-timing-function:${SOFT}}` +
    "96%{opacity:1;stroke-dasharray:.045 0;stroke-dashoffset:-.26}99.9%{opacity:1;stroke-dasharray:.045 0;stroke-dashoffset:-.26}100%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:0}";
const tailK = [[0, { a: 0 }, SOFT], [14, { a: -4 }, SOFT], [26, { a: 0 }], [48, { a: 0 }, SOFT], [58, { a: 10 }, SOFT], [68, { a: -6 }, SOFT], [77, { a: 3 }, SOFT], [86, { a: -1 }, SOFT], [94, { a: 0 }], [100, {}]];
// Sparkles, faked in 3D (Claude, 2026-11-01). The small sparkle revolves round the big one on one thin ellipse, so it comes back
// the way it went: `th` is its angle on that orbit, its x and y come from the ellipse and its size from its distance to the camera,
// so nothing stops at a set position. The outline it passes behind is a real cut. Only the filled sparkle scales; the big one's stroke stays rigid.
const SPARKLE = "M8.5 10.1L9 9.2L10.1 8.6L11.1 9.2L11.6 10.1L11.9 10.6L12.4 11.3L12.5 11.5L12.7 11.6L13.4 12.1L13.9 12.4L14.8 12.9L15.4 13.9L14.8 15L13.9 15.5L13.4 15.7L12.7 16.2L12.5 16.4L12.4 16.5L11.9 17.2L11.6 17.8L11.1 18.7L10.1 19.3L9 18.7L8.5 17.8L8.3 17.2L7.8 16.5L7.6 16.4L7.5 16.2L6.8 15.7L6.2 15.5L5.3 15L4.7 13.9L5.3 12.9L6.2 12.4L6.8 12.1L7.5 11.6L7.6 11.5L7.8 11.3L8.3 10.6Z"; // the big sparkle's centre line as a polygon: the cut only has to stay under its stroke
const ORBIT = "17.815px 6.185px";
const at = (x, y, size) => `transform:translate(${(0, animation_rig_1.n)(x - 17.815)}px,${(0, animation_rig_1.n)(y - 6.185)}px) scale(${(0, animation_rig_1.n)(size)})`;
const onOrbit = (th) => {
    const w = 2.77 + 9.08 * Math.cos(th), side = -.7 * Math.sin(th); // along the diagonal through the big sparkle, and a little to its side
    return at(10.07 + (w + side) * Math.SQRT1_2, 13.93 + (side - w) * Math.SQRT1_2, 1.04 / (1 + .4 * Math.sin(th) + .35 * (1 - Math.cos(th))));
};
// One revolution from 9% to 58%: never at rest (the ends keep some speed), fastest as it passes the big sparkle.
const REV_FROM = 9, REV_TO = 58, HALF = (REV_FROM + REV_TO) / 2;
const revolve = (from, to) => {
    let out = "";
    for (let t = from + 2.5; t < to - .5; t += 2.5) {
        const u = (t - REV_FROM) / (REV_TO - REV_FROM), th = 2 * Math.PI * (.35 * u + .65 * u * u * (3 - 2 * u));
        out += `${(0, animation_rig_1.n)(t)}%{${onOrbit(th)}}`;
    }
    return out;
};
const REST = at(17.815, 6.185, 1), TOP = onOrbit(0), FAR = onOrbit(Math.PI), HIT = at(14.49, 9.51, 1), PAST = at(18.05, 5.95, 1);
const LEAN = "animation-timing-function:cubic-bezier(.55,0,.85,.5)", SPRING = "animation-timing-function:cubic-bezier(.12,.75,.3,1)";
exports.SET15_MOTIONS = [
    // bell-05: the bell with the loose clapper keeps its own swing. Back on 2026-11-01 at Laksh's request ("the animation was super nice").
    { name: "bell-05", label: "Ring", duration: 1150, pathCount: 2,
        description: "The bell swings and the clapper chases it.",
        parts: [
            { paths: [0], origin: "12px 3.5px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0)}14%{transform:rotate(13deg)}32%{transform:rotate(-11deg)}50%{transform:rotate(8deg)}66%{transform:rotate(-5deg)}80%{transform:rotate(2deg)}" },
            { paths: [1], origin: "12px 3.5px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0) translateX(0)}14%{transform:rotate(13deg) translateX(-.8px)}32%{transform:rotate(-11deg) translateX(.7px)}50%{transform:rotate(8deg) translateX(-.5px)}66%{transform:rotate(-5deg) translateX(.3px)}80%{transform:rotate(2deg) translateX(-.1px)}" },
        ] },
    // bell-ring-02 (2026-11-08, Laksh: "the bottom hanging part would animate as well, back and forth, with secondary motion"). It was a
    // copy of the old bell-ring, where bell and clapper move as one. Now it is bell-05's swing, the clapper chasing on its own pendulum,
    // and the echoes are wiped while the bell swings (it would hit them) and ring out as it settles.
    { name: "bell-ring-02", label: "Notifications", duration: 1250, pathCount: 4,
        description: "The bell swings, the loose clapper chases it back and forth, and the echoes ring out as it settles.",
        parts: [
            { paths: [0], origin: "12px 4.63px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0)}14%{transform:rotate(13deg)}32%{transform:rotate(-11deg)}50%{transform:rotate(8deg)}66%{transform:rotate(-5deg)}80%{transform:rotate(2deg)}" },
            { paths: [1], origin: "12px 4.63px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0) translateX(0)}14%{transform:rotate(13deg) translateX(-.8px)}32%{transform:rotate(-11deg) translateX(.7px)}50%{transform:rotate(8deg) translateX(-.5px)}66%{transform:rotate(-5deg) translateX(.3px)}80%{transform:rotate(2deg) translateX(-.1px)}" },
            { paths: [2], trace: true, easing: "cubic-bezier(.45,0,.55,1)", frames: (0, animation_redo_1.typed)(1, 8, 72, 88) },
            { paths: [3], trace: true, easing: "cubic-bezier(.45,0,.55,1)", frames: (0, animation_redo_1.typed)(1, 8, 78, 94) },
        ] },
    { name: "graduation-cap", label: "Graduate", duration: 1150, pathCount: 4, overflow: true,
        description: "Thrown in the air: the cap crouches, flies up with a tilt and drops back, while the tassel swings from the board's corner like a pendulum, long after it lands.",
        parts: [part([0, 1], "12px 12px", capK), { paths: [2, 3], accent: true, origin: "12px 12px", frames: (0, animation_rig_1.track)(uniq(capK), swing) }] },
    { name: "webhook", label: "Webhook", duration: 1150, pathCount: 6,
        description: "A call goes round: a pulse runs down each link in turn and each node kicks outward as the pulse reaches it.",
        parts: [part([0], "12px 12px", kick(37, 0, -.6)), part([1], "12px 12px", kick(13, -.5, .4)), part([2], "12px 12px", kick(25, .5, .4)),
            traced([3], "12px 12px", link(6)), traced([4], "12px 12px", link(18)), traced([5], "12px 12px", link(30))] },
    { name: "alarm-clock", label: "Alarm", duration: 1000, pathCount: 6,
        description: "Rings: straight away the bells hammer out of step and the clock hops and rattles on its feet, then the ringing dies and it settles.",
        parts: [part([0, 3, 4, 5], "12px 20.5px", clockK), part([1], "5px 4.96px", bell(1)), part([2], "19px 4.96px", bell(-1))] },
    // Cooking stays local until Laksh says otherwise.
    ...(process.env.NODE_ENV === "production" ? [] : [
        { name: "cooking-pot", label: "Cooking", duration: 1150, pathCount: 4,
            description: "On the boil: steam lifts one side of the lid and a wisp escapes, it clacks down, the other side lifts for the second wisp, and the lid drops back on the rim with a jolt.",
            parts: [part([0, 1], "12px 20px", potK), part([2, 3], "12px 10.88px", lidK),
                traced([], "12px 12px", steam(16), { extra: motion_shapes_1.motionShapes.steamR, hidden: true }), traced([], "12px 12px", steam(36), { extra: motion_shapes_1.motionShapes.steamL, hidden: true })] },
    ]),
    { name: "pin-02", label: "Pin", duration: 1150, pathCount: 3,
        description: "Pinned: it is picked up and cocked back, jabbed into the board so the needle sinks in, sparks fly off the tip, it quivers on its point, and it is pulled out and springs back.",
        parts: [part([0, 1], "12px 17.75px", pinK), traced([2], "12px 17.75px", pinK),
            flick(motion_shapes_1.motionShapes.pinSparkL, spark(23)), flick(motion_shapes_1.motionShapes.pinSparkR, spark(24))] },
    { name: "lock-keyhole", label: "Lock", duration: 1250, pathCount: 4, overflow: true,
        description: "Locked: the shackle springs up and swings open, hangs a beat, swings back and slams down into the body, and the key turns a quarter to lock it.",
        parts: [part([0], "12px 15.5px", lockBodyK), part([1], "8px 10px", shackleK, { clip: [-3, 10], extra: motion_shapes_1.motionShapes.lockLegs }), part([2, 3], "12px 14.25px", keyholeK)] },
    { name: "pencil", label: "Write", duration: 1150, pathCount: 1,
        description: "Writes: the pencil lifts, touches down and scribbles a line with its tip riding along the stroke, then lifts away and the line is wiped.",
        parts: [part([0], "12px 12px", penK), traced([], "12px 12px", scribbleK, { extra: motion_shapes_1.motionShapes.scribble, hidden: true })] },
    { name: "navigation", label: "Navigate", duration: 950, pathCount: 1,
        description: "Locks onto a heading: the arrow draws back, darts forward along its point, and swings either side of the heading before it settles.",
        parts: [part([0], "12px 12px", navK)] },
    { name: "mouse-pointer", label: "Click", duration: 900, pathCount: 1,
        description: "A click: the pointer lifts and presses in, three rays spark off round its tip as it lands, and it springs back as they fly off.",
        parts: [part([0], "12px 12px", clickK), flick(motion_shapes_1.motionShapes.clickRayL, rayK(22)), flick(motion_shapes_1.motionShapes.clickRayU, rayK(23)), flick(motion_shapes_1.motionShapes.clickRayR, rayK(24))] },
    { name: "headphones", label: "Listen", duration: 1000, pathCount: 3,
        description: "Nods to a beat: the set bounces twice and the cups swing out on the band at every beat.",
        parts: [part([0], "12px 12px", beatK), part([1], "3.5px 12.75px", cupK(1)), part([2], "20.5px 12.75px", cupK(-1))] },
    { name: "music", label: "Music", duration: 1200, pathCount: 3,
        description: "Dances to the beat: the notes hop and land on one head, then the other, rocking like a seesaw, and each head swings on its stem a beat behind.",
        parts: [part([2], `${BEAM[0]}px ${BEAM[1]}px`, danceK), { paths: [0], origin: `${BEAM[0]}px ${BEAM[1]}px`, frames: (0, animation_rig_1.track)(uniq(danceK), headOn(JOINT[0])) },
            { paths: [1], origin: `${BEAM[0]}px ${BEAM[1]}px`, frames: (0, animation_rig_1.track)(uniq(danceK.map(([t, p, c]) => [t, "b" in p ? { ...p, b: -p.b * .8 } : p, c])), headOn(JOINT[1])) }] },
    { name: "contactless", label: "Tap to pay", duration: 1100, pathCount: 4,
        description: "The signal goes out: wave after wave, inside out, is pulled back and sent out again, each nudged outward as it goes.",
        parts: [0, 1, 2, 3].map(k => traced([k], "12px 12px", wave(k))) },
    { name: "sun-moon", label: "Theme", duration: 1100, pathCount: 9,
        description: "Night to day: the moon rocks over while the rays draw in one after another round the clock and spring back out.",
        parts: [part([0], "12px 12px", moonK), ...[7, 8, 1, 2, 3, 4, 5, 6].map((k, i) => traced([k], "12px 12px", rayIn, { delay: i * 35 }))] },
    { name: "umbrella", label: "Weather", duration: 1400, pathCount: 2,
        description: "Twirled in the hand: the handle revolves, its hook turning toward you and coming round the other way and back, and the spin flings a drop off each tip.",
        parts: [{ paths: [0] }, (0, animation_rig_1.swapOut)([1]), { paths: [], extra: motion_shapes_1.motionShapes.umbShaft, hidden: true, frames: animation_rig_1.SWAP_IN },
            { paths: [], extra: motion_shapes_1.motionShapes.umbHookL, hidden: true, trace: true, frames: hookL }, { paths: [], extra: motion_shapes_1.motionShapes.umbHookR, hidden: true, trace: true, frames: hookR },
            flick(motion_shapes_1.motionShapes.dropR, drop(30)), flick(motion_shapes_1.motionShapes.dropL, drop(64))] },
    { name: "download-check", label: "Downloaded", duration: 1000, pathCount: 2,
        description: "Done: the tick is pulled out and drawn in again as it drops into the tray, and the tray gives as it lands.",
        parts: [part([0], "12px 16px", trayK), traced([1], "12px 12px", tickK)] },
    { name: "invoice", label: "Invoice", duration: 1150, pathCount: 5,
        description: "Written out: the lines are wiped back and written in one at a time, left to right, and the page settles as the total goes in.",
        parts: [part([0, 1], "12px 21px", pageK), traced([2], "12px 12px", write(0, 16)), traced([3], "12px 12px", write(3, 28)), traced([4], "12px 12px", write(6, 44))] },
    { name: "incognito", label: "Private", duration: 1050, pathCount: 5,
        description: "Tips its hat: the hat lifts and tilts, hangs, drops back on and settles, and the glasses rise a little under it like eyebrows.",
        parts: [part([0, 1], "12px 10px", hatK), part([2, 3, 4], "12px 17.5px", browK)] },
    { name: "lasso", label: "Lasso", duration: 1700, pathCount: 3,
        description: "A selection: the loop is pulled back into the knot and drawn out round again as if dragged by hand; it closes, the tail flicks, and marching ants run round it before it goes solid.",
        parts: [{ paths: [0], trace: true, frames: lassoFrames }, { paths: [1] }, part([2], "5.7px 16.15px", tailK)] },
    { name: "sparkles", label: "AI", duration: 1200, pathCount: 1,
        description: "Fake 3D: the small sparkle revolves round the big one, shrinking away behind it and growing as it comes back in front along the same path. It carries on past home, knocks the big sparkle and bounces back.",
        parts: [
            { paths: [], accent: true, behind: SPARKLE, origin: ORBIT, easing: LIN, frames: `0%{${REST};animation-timing-function:${POSE}}${REV_FROM}%{${TOP}}${revolve(REV_FROM, HALF)}${HALF}%{opacity:1;${FAR}}${HALF + .1}%{opacity:0;${FAR}}99.9%{opacity:0;${REST}}100%{opacity:1;${REST}}` },
            part([0], "10.07px 13.93px", [[0, { x: 0, y: 0, a: 0 }], [67.5, {}, ARRIVE], [72, { x: -.5, y: .5, a: -6 }, POSE], [83, { x: .12, y: -.12, a: 2 }, POSE], [100, { x: 0, y: 0, a: 0 }]]),
            { paths: [], accent: true, hidden: true, origin: ORBIT, easing: LIN, frames: `0%,${HALF}%{opacity:0;${FAR}}${HALF + .1}%{opacity:1;${FAR}}${revolve(HALF, REV_TO)}${REV_TO}%{${TOP};${LEAN}}68%{${HIT};${SPRING}}84%{${PAST};animation-timing-function:${POSE}}99.9%{opacity:1;${REST}}100%{opacity:0;${REST}}` },
        ] },
];
