"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET14_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_rig_1 = require("./animation-rig");
const motion_shapes_1 = require("./motion-shapes");
const SNAP = "cubic-bezier(.2,.8,.25,1)", WHIP = "cubic-bezier(.5,0,.25,1)", LAUNCH = "cubic-bezier(.55,0,.75,.2)";
// dashes keep three places: a hundredth of a long trail is a visible step
const d3 = (v) => Math.round(v * 1000) / 1000;
const dash = (len, off = 0) => `stroke-dasharray:${d3(Math.max(0, len))} 3;stroke-dashoffset:${d3(off)}`;
// --- wallet-02, like the folder: the wallet squeezes, springs tall and pops the card up out of its top, wobbles like
// jelly while the card hangs there, then swallows it back with a squash. The card's legs are drawn to the height it
// has risen, so they always end on the wallet's edge.
const W = (0, animation_rig_1.box)("wallet-02");
const wk = [[0, { l: 0, r: 0, t: 0, b: 0, h: 0 }], [16, { t: .9, l: -.45, r: .45 }, SNAP], [24, { t: -.9, l: .32, r: -.32, h: 2.3 }],
    [32, { t: .45, l: -.18, r: .18, h: 2.85 }], [40, { t: -.2, l: .08, r: -.08, h: 2.6 }], [48, { t: .07, l: -.03, r: .03, h: 2.72 }],
    [56, { t: 0, l: 0, r: 0, h: 2.68 }], [64, { h: 2.9 }, animation_redo_1.FALL], [72, { h: 0 }, SNAP], [77, { t: .85, l: -.38, r: .38 }], [84, { t: -.32, l: .14, r: -.14 }],
    [90, { t: .12, l: -.05, r: .05 }], [96, { t: 0, l: 0, r: 0 }], [100, {}]];
const card = (0, animation_rig_1.follow)(W, 11.7, W[1]), cardAt = (p) => { const [x, y] = card(p); return [x, y - p.h]; };
const leg = (shape) => ({ paths: [], extra: shape, hidden: true, trace: true,
    frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(wk, p => (0, animation_rig_1.move)(p, ...cardAt(p)) + ";" + dash(p.h / 6)), animation_rig_1.SWAP_IN) });
// --- credit-card-02: the card leans back narrow, whooshes out to the right stretched wide, comes back in from the left,
// squashes as it stops and wobbles, and its number is written in again from the middle out: paid.
const C = (0, animation_rig_1.box)("credit-card-02");
const ck = [[0, { x: 0, a: 0, l: 0, r: 0, t: 0, b: 0, w: 1, o: 1, lv: 1 }], [14, { x: -1.3, a: -5, l: .55, r: -.55, t: -.3, b: .3 }, animation_redo_1.FALL],
    [24, { x: 23, a: 7, l: -1.1, r: 1.1, t: .3, b: -.3 }], [24.5, { o: 0 }], [25, { x: -23, a: -7, w: 0, lv: 0 }], [25.5, { o: 1 }, animation_redo_1.OUT],
    [48, { x: .9, a: 2.5, l: -.7, r: .7, t: .25, b: -.25 }], [56, { x: -.35, a: -1.5, l: .6, r: -.45, t: -.3, b: .3 }],
    [63, { x: .12, a: .6, l: -.22, r: .18, t: .1, b: -.1 }], [70, { x: 0, a: 0, l: 0, r: 0, t: 0, b: 0 }], [70.1, { lv: 1 }, animation_redo_1.OUT], [86, { w: 1 }], [100, {}]];
// --- send-02: the plane pulls back nose up, launches out of the corner drawing a streak behind it, and glides back in
// from the other corner on its own trail, which it reels in as it settles. The trail is a dash on its flight line.
const TRAIL = 62.23, s0 = .45, along = (k) => (0, animation_rig_1.n)(s0 + k / TRAIL);
const sk = [[0, { k: 0, a: 0, o: 1, ta: along(-1.6), tb: along(-1.6), tv: 0, ia: 0, ib: 0 }], [15.9, {}], [16, { k: -1.6, a: -8, tv: 1 }, animation_redo_1.FALL],
    [27, { k: 28, a: 2, tb: along(28) }], [27.5, { o: 0 }], [28, { k: -28, a: 12 }], [28.5, { o: 1 }, animation_redo_1.OUT], [36, { ta: along(28) }], [40, {}, animation_redo_1.OUT],
    [64, { k: .9, a: -3, ib: along(.9), ia: along(-7.1) }], [72, { k: -.3, a: 1.5, ib: along(-.3), ia: along(-3.4) }], [80, { k: .1, a: -.5, ib: along(.1), ia: along(.1) }],
    [88, { k: 0, a: 0 }], [99, {}], [100, { tv: 0 }]];
const fly = (p) => ({ ...p, x: p.k / Math.SQRT2, y: -p.k / Math.SQRT2 });
// --- trophy: it crouches, leaps tall with a tilt, lands with a squash and wobbles proudly; a glint runs down its cup.
const T = (0, animation_rig_1.box)("trophy");
const tk = [[0, { y: 0, a: 0, l: 0, r: 0, t: 0, g: .35 }], [14, { y: .7, t: .6, l: -.2, r: .2 }, SNAP], [24, { y: -3.6, a: -6, t: -.9, l: .14, r: -.14 }],
    [32, { y: -4.1, a: 4, t: .15, l: -.02, r: .02 }, animation_redo_1.FALL], [42, { y: 0, a: 0, t: -.5, l: .08, r: -.08 }, SNAP], [47, { y: .35, t: .65, l: -.24, r: .24 }],
    [54, { y: -.25, t: -.5, l: .09, r: -.09 }], [61, { y: 0, t: .22, l: -.04, r: .04 }], [68, { t: -.08, l: .01, r: -.01 }], [74, { t: 0, l: 0, r: 0 }],
    [76, {}, "cubic-bezier(.4,0,.2,1)"], [90, { g: -1 }], [100, {}]];
// --- party-popper: it squeezes back and pops. Three streamers shoot out of its mouth and curl away (each a short dash
// running along its curve), the blast throws the confetti out a little and it drifts back, and the popper kicks back
// and settles.
const cone = [[0, { x: 0, y: 0, a: 0 }], [18, { x: -.5, y: .5, a: -10 }, animation_redo_1.OUT], [21, { x: .6, y: -.6, a: 5 }, animation_redo_1.OUT], [28, { x: -1.1, y: 1.1, a: -4 }],
    [37, { x: .4, y: -.4, a: 2 }], [46, { x: -.15, y: .15, a: -.8 }], [56, { x: 0, y: 0, a: 0 }], [100, {}]];
const jolt = (t0, x, y, a) => [[0, { x: 0, y: 0, a: 0 }], [t0, {}, SNAP], [t0 + 7, { x, y, a }],
    [t0 + 17, { x: -.3 * x, y: -.3 * y, a: -.4 * a }], [t0 + 27, { x: .1 * x, y: .1 * y, a: .15 * a }], [t0 + 36, { x: 0, y: 0, a: 0 }], [100, {}]];
const curl = (shape, t0) => ({ paths: [], extra: shape, hidden: true, trace: true,
    frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)([[0, { g: .45 }], [t0, {}, "cubic-bezier(.25,.6,.4,1)"], [t0 + 24, { g: -1 }], [100, {}]], p => dash(.45, p.g)), animation_rig_1.SWAP_IN) });
// --- map-pin-02: the pin crouches and shoots up out of view while the ground under it is reeled in; it drops back onto
// its spot, the ground is drawn out again from where it lands, and it bounces to rest.
const pk = [[0, { y: 0, a: 0 }], [12, { y: .6 }, LAUNCH], [22, { y: -18, a: -4 }], [36, { a: 0 }, animation_redo_1.FALL], [46, { y: 0 }, animation_redo_1.OUT], [51, { y: -2, a: 3 }, animation_redo_1.FALL],
    [56, { y: 0, a: -1.5 }, animation_redo_1.OUT], [60, { y: -.5, a: .6 }, animation_redo_1.FALL], [64, { y: 0, a: 0 }, animation_redo_1.OUT], [67, { y: -.1 }, animation_redo_1.FALL], [70, { y: 0 }], [100, {}]];
const groundKeys = [[0, { w: 1, gy: 0, lv: 1 }], [12, { gy: .25 }], [22, { gy: -.15 }], [28, { gy: 0, w: .5 }], [34, { w: 0 }], [34.1, { lv: 0 }],
    [46, {}], [46.1, { lv: 1 }, animation_redo_1.OUT], [51, { w: .55, gy: .45 }], [56, { w: .85, gy: -.1 }], [60, { w: 1, gy: 0 }], [100, {}]];
// --- clock-02: the minute hand winds back and races a full lap, and the clock rings: it rattles and wobbles like jelly,
// squashing and stretching in turn, and settles.
const K = (0, animation_rig_1.box)("clock-02");
const ring = (k, a, s) => ({ a: k % 2 ? a : -a, t: k % 2 ? -s : s, b: k % 2 ? s : -s, l: k % 2 ? .6 * s : -.6 * s, r: k % 2 ? -.6 * s : .6 * s });
const kk = [[0, { a: 0, l: 0, r: 0, t: 0, b: 0, m: 0 }], [10, { m: -30 }, WHIP], [34, { m: 372 }], [39, { m: 356 }], [44, { m: 360 }],
    ...[5, 5, 4.5, 4, 3, 2.5, 1.5, 1, .4].map((a, i) => [47 + 3 * i, ring(i, a, a / 10)]), [76, { a: 0, l: 0, r: 0, t: 0, b: 0 }], [100, {}]];
// --- piggy-bank: a coin drops in from above and slips in through the pig's back; the pig squashes with the clink, hops
// for joy stretched tall, and lands with a squash and a wobble.
const P = (0, animation_rig_1.box)("piggy-bank");
const gk = [[0, { y: 0, a: 0, l: 0, r: 0, t: 0, b: 0, c: -15 }], [4, {}, animation_redo_1.FALL], [28, { c: 0 }, SNAP], [33, { t: .25, l: -.3, r: .3 }, SNAP],
    [40, { y: -1.4, a: -3, t: -.35, l: .18, r: -.18 }, animation_redo_1.FALL], [48, { y: 0, a: 0, t: -.2, l: .1, r: -.1 }, SNAP], [53, { t: .25, l: -.28, r: .28 }],
    [60, { t: -.2, l: .12, r: -.12 }], [66, { t: .08, l: -.05, r: .05 }], [72, { t: 0, l: 0, r: 0 }], [100, {}]];
// --- dumbbell: it strains and trembles, dips, heaves up stretched, holds there shaking, drops, squashes its plates on
// the floor and bounces to rest.
const dk = [[0, { x: 0, y: 0, a: 0, t: 0, b: 0 }], [5, { x: .18, y: -.1, a: .8 }], [9, { x: -.18, y: -.2, a: -.8 }], [13, { x: .2, y: -.3, a: 1 }],
    [17, { x: -.2, y: -.4, a: -1 }], [21, { x: .15, y: -.5, a: .6 }], [25, { x: -.1, y: .4, a: -.4, t: .35, b: -.35 }, SNAP], [33, { x: 0, y: -4.2, a: -4, t: -.45, b: .45 }],
    [39, { y: -3.6, a: 2, t: .2, b: -.2 }], [44, { y: -3.9, a: -.8, t: 0, b: 0 }], [48, { x: .1, y: -3.85, a: .5 }], [52, { x: -.1, y: -3.9, a: -.4 }, animation_redo_1.FALL],
    [60, { x: 0, y: .3, a: 3, t: -.3, b: .3 }, SNAP], [64, { y: .5, t: .55, b: -.55 }], [70, { y: -1, a: -2, t: -.3, b: .3 }], [76, { y: .15, a: 1, t: .2, b: -.2 }],
    [81, { y: -.25, a: -.4, t: 0, b: 0 }], [86, { y: 0, a: 0 }], [100, {}]];
// --- camera-02: the shutter button sinks under a finger and the body gives; click: the camera pops and kicks, the lens
// flashes while its ring closes and opens again like an aperture, and the button springs back.
const M = (0, animation_rig_1.box)("camera-02");
const mk = [[0, { a: 0, l: 0, r: 0, t: 0, b: 0, s: 0, w: 1, f: 0 }], [8, {}, animation_redo_1.SOFT], [22, { s: 1.4, t: .3, l: -.15, r: .15 }, SNAP],
    [25, { s: .2, t: -.45, b: .1, l: .2, r: -.2, a: -3, f: .85, w: .02 }], [32, { s: 0, t: .3, b: -.05, l: -.12, r: .12, a: 1.5, w: .6 }],
    [40, { t: -.12, l: .05, r: -.05, a: -.5, w: .95 }], [47, { t: 0, b: 0, l: 0, r: 0, a: 0, w: 1 }], [70, { f: 0 }], [100, {}]];
// --- medal: flicked up to one side, it swings down on its ribbons and sways to rest. The ribbons hang from fixed points
// and follow the medal, growing and shrinking as it swings (each drawn to its length), and the medal gleams as it
// passes the bottom. Sampled every 2.5%, played linear.
const PIV = [12, 3.25], AL = [7.5, 3.25], AR = [16.5, 3.25], BL = [10.25, 10], BR = [13.75, 10];
const swingAt = (t) => t <= 22 ? 18 * (1 - Math.cos(Math.PI * t / 22)) / 2
    : 18 * Math.cos(2 * Math.PI * (t - 22) / 26) * Math.exp(-(t - 22) / 22) * (1 - ((t - 22) / 78) ** 4);
const strap = (A, B, phi) => {
    const r = phi * Math.PI / 180, bx = PIV[0] + (B[0] - PIV[0]) * Math.cos(r) - (B[1] - PIV[1]) * Math.sin(r), by = PIV[1] + (B[0] - PIV[0]) * Math.sin(r) + (B[1] - PIV[1]) * Math.cos(r);
    const rest = Math.atan2(B[1] - A[1], B[0] - A[0]), now = Math.atan2(by - A[1], bx - A[0]);
    return { turn: (now - rest) * 180 / Math.PI, len: Math.hypot(bx - A[0], by - A[1]) / 10 };
};
const mdk = (0, animation_rig_1.sample)(2.5, t => {
    const phi = swingAt(t), L = strap(AL, BL, phi), R = strap(AR, BR, phi);
    return { phi, lt: L.turn, ll: L.len, rt: R.turn, rl: R.len, f: t < 26 ? 0 : t < 32 ? .8 * (t - 26) / 6 : Math.max(0, .8 - .8 * (t - 32) / 22) };
});
// --- eye-02: the pupil darts left, smearing long as it goes and squashing as it stops, darts right, does a double-take,
// then shrinks in surprise as it looks straight at you and relaxes. The eye leans a little after it. (The pupil is a
// fill, so it may squash; the outline only moves.)
const ek = [[0, { x: 0, y: 0, sx: 1, sy: 1 }], [8, {}, WHIP], [13, { x: -1.6, sx: 1.25, sy: .85 }], [17, { x: -2.75, sx: .92, sy: 1.06 }], [22, { sx: 1, sy: 1 }],
    [34, {}, WHIP], [38, { x: 0, y: -.15, sx: 1.3, sy: .82 }], [42, { x: 2.75, y: -.3, sx: .92, sy: 1.06 }], [47, { sx: 1, sy: 1 }], [56, {}, SNAP],
    [60, { x: -1.4, y: .15, sx: 1.2, sy: .88 }], [64, { x: -1.2, sx: 1, sy: 1 }], [70, { x: .3, y: 0, sx: .75, sy: .75 }], [78, { x: -.1, sx: 1.12, sy: 1.12 }],
    [85, { x: 0, sx: .97, sy: .97 }], [90, { sx: 1, sy: 1 }], [100, {}]];
// --- notebook-02: the pad squeezes and hops, its two lines fly off the page, it lands with a squash and a wobble, and
// the lines are written in again one after the other.
const N = (0, animation_rig_1.box)("notebook-02");
const nk = [[0, { y: 0, l: 0, r: 0, t: 0, b: 0, o1: 0, o2: 0 }], [10, { t: .55, l: -.3, r: .3 }, SNAP], [19, { y: -1.5, t: -.5, l: .2, r: -.2, o1: -1, o2: -.6 }, animation_redo_1.FALL],
    [19.1, { o1: 1 }], [28, { y: 0, t: -.2, l: .08, r: -.08, o2: -1 }, SNAP], [28.1, { o2: 1 }], [33, { t: .6, l: -.32, r: .32 }], [40, { t: -.25, l: .12, r: -.12, o1: .5 }],
    [47, { t: .1, l: -.05, r: .05, o1: 0 }], [54, { t: 0, l: 0, r: 0, o2: .45 }], [62, { o2: 0 }], [100, {}]];
// --- anchor: hoisted up and let go, it drops until its rope catches it, and sways to rest from its ring; the arms and the
// stock swing a beat behind the shank, as loose parts do.
const ak = [[0, { y: 0, a: 0, aa: 0, ca: 0 }], [18, { y: -2.1, a: 4, aa: -2, ca: 2 }, animation_redo_1.FALL], [28, { y: 1.3, a: 0, aa: 3, ca: -2 }, SNAP],
    [34, { y: -.5, a: -9, aa: 7, ca: 4 }], [42, { y: .15, a: 6.5, aa: -6, ca: -3 }], [50, { y: 0, a: -4.5, aa: 4.5, ca: 2 }], [58, { a: 3, aa: -3, ca: -1.2 }],
    [66, { a: -1.8, aa: 1.8, ca: .6 }], [74, { a: 1, aa: -1, ca: -.3 }], [82, { a: -.4, aa: .4, ca: 0 }], [90, { a: 0, aa: 0 }], [100, {}]];
const about = (dy, deg) => ` translate(0px,${dy}px) rotate(${(0, animation_rig_1.n)(deg)}deg) translate(0px,${-dy}px)`;
exports.SET14_MOTIONS = (0, animation_redo_1.soften)([
    { name: "wallet-02", label: "Wallet", description: "The wallet squeezes, springs tall and pops the card up out of its top; it wobbles like jelly while the card hangs there, then swallows it back with a squash.", duration: 1500, pathCount: 3, overflow: true, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("wallet-02", 0, wk),
            { paths: [1], frames: (0, animation_rig_1.track)(wk, p => (0, animation_rig_1.move)(p, ...cardAt(p))) },
            leg(motion_shapes_1.motionShapes.walletLegL), leg(motion_shapes_1.motionShapes.walletLegR),
            (0, animation_rig_1.ride)({ paths: [2] }, W, 17.5, 13.86, wk),
        ] },
    { name: "credit-card-02", label: "Pay", description: "The card leans back, whooshes out stretched wide, comes back in from the other side, squashes to a stop and wobbles, and its number is written in again: paid.", duration: 1450, pathCount: 3, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("credit-card-02", 0, ck),
            (0, animation_rig_1.ride)({ paths: [1], trace: true }, C, 8.25, 15.5, ck, p => `opacity:${(0, animation_rig_1.n)(p.o * p.lv)};${dash(p.w)}`),
            (0, animation_rig_1.ride)({ paths: [2], trace: true }, C, 14.75, 15.5, ck, p => `opacity:${(0, animation_rig_1.n)(p.o * p.lv)};${dash(p.w)}`),
            (0, animation_rig_1.ride)({ paths: [], accent: true }, C, 8.25, 10, ck),
        ] },
    { name: "send-02", label: "Send", description: "The plane pulls back nose up, launches out of the corner drawing a streak, and glides back in from the other corner on its trail, reeling it in as it settles.", duration: 1400, pathCount: 2, parts: [
            { paths: [0, 1], origin: "12.1px 11.7px", frames: (0, animation_rig_1.track)(sk, p => (0, animation_rig_1.move)(fly(p))) },
            { paths: [], extra: motion_shapes_1.motionShapes.sendTrail, hidden: true, trace: true, frames: (0, animation_rig_1.track)(sk, p => `opacity:${p.tv};` + dash(p.tb - p.ta, -p.ta)) },
            { paths: [], extra: motion_shapes_1.motionShapes.sendTrail, hidden: true, trace: true, frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(sk, p => dash(p.ib - p.ia, -p.ia)), animation_rig_1.SWAP_IN) },
        ] },
    { name: "trophy", label: "Winner", description: "The trophy crouches, leaps tall with a tilt, lands with a squash and wobbles proudly, and a glint runs down its cup.", duration: 1500, pathCount: 5, overflow: true, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("trophy", 0, tk),
            (0, animation_rig_1.ride)({ paths: [1] }, T, T[0], 8, tk), (0, animation_rig_1.ride)({ paths: [2] }, T, T[2], 8, tk),
            { paths: [3, 4], frames: (0, animation_rig_1.track)(tk, p => (0, animation_rig_1.move)(p)) },
            (0, animation_rig_1.ride)({ paths: [], extra: motion_shapes_1.motionShapes.trophyGlint, hidden: true, trace: true }, T, 9.75, 7.25, tk, p => dash(.35, p.g)),
        ] },
    { name: "party-popper", label: "Celebrate", description: "The popper squeezes back and pops: streamers shoot out of its mouth and curl away, the confetti is thrown out and drifts back, and the popper kicks back and settles.", duration: 1500, pathCount: 5, parts: [
            { paths: [0, 1], origin: "5.3px 18.4px", frames: (0, animation_rig_1.track)(cone, p => (0, animation_rig_1.move)(p)) },
            curl(motion_shapes_1.motionShapes.popCurlA, 21), curl(motion_shapes_1.motionShapes.popCurlB, 22), curl(motion_shapes_1.motionShapes.popCurlC, 23),
            { paths: [2], origin: "11.64px 5.86px", frames: (0, animation_rig_1.track)(jolt(22, .2, -1.6, 25), p => (0, animation_rig_1.move)(p)) },
            { paths: [3], origin: "18.14px 12.36px", frames: (0, animation_rig_1.track)(jolt(24, 1.6, -.2, -25), p => (0, animation_rig_1.move)(p)) },
            { paths: [4], origin: "15.9px 7.1px", frames: (0, animation_rig_1.track)(jolt(23, 1.2, -1.2, 12), p => (0, animation_rig_1.move)(p)) },
            { paths: [], accent: [0], origin: "15.16px 5.59px", frames: (0, animation_rig_1.track)(jolt(23, .9, -1.4, 0), p => (0, animation_rig_1.move)(p)) },
            { paths: [], accent: [1], origin: "18.66px 9.59px", frames: (0, animation_rig_1.track)(jolt(25, 1.5, -.6, 0), p => (0, animation_rig_1.move)(p)) },
        ] },
    { name: "map-pin-02", label: "Pinned", description: "The pin crouches and shoots up out of view as the ground is reeled in under it; it drops back onto its spot, the ground is drawn out again from where it lands, and it bounces to rest.", duration: 1400, pathCount: 3, parts: [
            { paths: [0, 1], origin: "12px 16.4px", frames: (0, animation_rig_1.track)(pk, p => (0, animation_rig_1.move)(p)) },
            (0, animation_rig_1.swapOut)([2]),
            ...(0, animation_rig_1.halves)("map-pin-02", 2).map(d => ({ paths: [], extra: [d], hidden: true, trace: true, frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(groundKeys, p => `opacity:${p.lv};` + (0, animation_rig_1.move)({ y: p.gy }) + ";" + dash(p.w)), animation_rig_1.SWAP_IN) })),
        ] },
    { name: "clock-02", label: "Alarm", description: "The minute hand winds back and races a full lap, and the clock rings: it rattles and wobbles like jelly, squashing and stretching in turn, and settles.", duration: 1400, pathCount: 2, parts: [
            (0, animation_rig_1.swapOut)([0, 1]), ...(0, animation_rig_1.rig)("clock-02", 0, kk),
            (0, animation_rig_1.ride)({ paths: [], extra: motion_shapes_1.motionShapes.clockHour, hidden: true }, K, 12, 12, kk),
            { paths: [], extra: motion_shapes_1.motionShapes.clockMinute, hidden: true, frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(kk, p => (0, animation_rig_1.move)(p, ...(0, animation_rig_1.follow)(K, 12, 12)(p), ` rotate(${(0, animation_rig_1.n)(p.m)}deg)`)), animation_rig_1.SWAP_IN) },
        ] },
    { name: "piggy-bank", label: "Savings", description: "A coin drops in from above and slips in through the pig's back; the pig squashes with the clink, hops for joy stretched tall, and lands with a squash and a wobble.", duration: 1500, pathCount: 3, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("piggy-bank", 0, gk),
            (0, animation_rig_1.ride)({ paths: [1] }, P, 9.5, 9.59, gk), (0, animation_rig_1.ride)({ paths: [2] }, P, 16.26, 10.09, gk),
            { paths: [], extra: motion_shapes_1.motionShapes.pigCoin, hidden: true, clip: [0, 5.59], frames: (0, animation_rig_1.track)(gk, p => `opacity:1;transform:translateY(${(0, animation_rig_1.n)(p.c)}px)`) },
        ] },
    { name: "dumbbell", label: "Workout", description: "It strains and trembles, dips, heaves up stretched, holds there shaking, then drops, squashes its plates on the floor and bounces to rest.", duration: 1400, pathCount: 5, parts: [
            (0, animation_rig_1.swapOut)([0, 1]), ...(0, animation_rig_1.rig)("dumbbell", 0, dk), ...(0, animation_rig_1.rig)("dumbbell", 1, dk),
            { paths: [2, 3, 4], frames: (0, animation_rig_1.track)(dk, p => (0, animation_rig_1.move)(p)) },
        ] },
    { name: "camera-02", label: "Snap", description: "The shutter button sinks and the body gives; click: the camera pops and kicks, the lens flashes while its ring closes and opens like an aperture, and the button springs back.", duration: 1300, pathCount: 3, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("camera-02", 0, mk),
            (0, animation_rig_1.ride)({ paths: [1], trace: true }, M, 12, 13, mk, p => `${dash(p.w)};fill:currentColor;fill-opacity:${(0, animation_rig_1.n)(p.f)}`),
            { paths: [2], clip: [0, 6.75], frames: (0, animation_rig_1.track)(mk, p => { const [x, y] = (0, animation_rig_1.follow)(M, 16.75, M[1])(p); return (0, animation_rig_1.move)(p, x, y + p.s); }) },
        ] },
    { name: "medal", label: "Awarded", description: "Flicked up to one side, the medal swings down on its ribbons and sways to rest; the ribbons stretch and shrink as they follow it, and it gleams as it passes the bottom.", duration: 1500, pathCount: 4, parts: [
            { paths: [0], origin: "12px 3.25px", easing: "linear", frames: (0, animation_rig_1.track)(mdk, p => (0, animation_rig_1.move)({ a: p.phi })) },
            { paths: [1], origin: "12px 3.25px", easing: "linear", frames: (0, animation_rig_1.track)(mdk, p => `${(0, animation_rig_1.move)({ a: p.phi })};fill:currentColor;fill-opacity:${(0, animation_rig_1.n)(p.f)}`) },
            (0, animation_rig_1.swapOut)([2, 3]),
            { paths: [], extra: motion_shapes_1.motionShapes.medalStrapL, hidden: true, trace: true, origin: "7.5px 3.25px", easing: "linear", frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(mdk, p => `${(0, animation_rig_1.move)({ a: p.lt })};${dash(p.ll)}`), animation_rig_1.SWAP_IN) },
            { paths: [], extra: motion_shapes_1.motionShapes.medalStrapR, hidden: true, trace: true, origin: "16.5px 3.25px", easing: "linear", frames: (0, animation_redo_1.merge)((0, animation_rig_1.track)(mdk, p => `${(0, animation_rig_1.move)({ a: p.rt })};${dash(p.rl)}`), animation_rig_1.SWAP_IN) },
        ] },
    { name: "eye-02", label: "Look", description: "The pupil darts left, smearing as it goes and squashing as it stops, darts right, does a double-take, then shrinks in surprise as it looks straight at you.", duration: 1100, pathCount: 1, parts: [
            { paths: [0], frames: (0, animation_rig_1.track)(ek, p => (0, animation_rig_1.move)({ x: .18 * p.x, y: .18 * p.y })) },
            { paths: [], accent: [0], frames: (0, animation_rig_1.track)(ek, p => `transform:translate(${(0, animation_rig_1.n)(p.x)}px,${(0, animation_rig_1.n)(p.y)}px) scale(${(0, animation_rig_1.n)(p.sx)},${(0, animation_rig_1.n)(p.sy)})`) },
        ] },
    { name: "notebook-02", label: "Notes", description: "The pad squeezes and hops, its lines fly off the page, it lands with a squash and a wobble, and the lines are written in again one after the other.", duration: 1400, pathCount: 6, parts: [
            (0, animation_rig_1.swapOut)([0]), ...(0, animation_rig_1.rig)("notebook-02", 0, nk),
            ...[8.5, 12, 15.5].map((x, i) => (0, animation_rig_1.ride)({ paths: [i + 1] }, N, x, 4.25, nk)),
            (0, animation_rig_1.ride)({ paths: [4], trace: true }, N, 12, 11.5, nk, p => dash(1, p.o1)),
            (0, animation_rig_1.ride)({ paths: [5], trace: true }, N, 10.75, 15.5, nk, p => dash(1, p.o2)),
        ] },
    { name: "anchor", label: "Anchor", description: "Hoisted up and let go, the anchor drops until its rope catches it and sways to rest from its ring, its arms and stock swinging a beat behind.", duration: 1500, pathCount: 4, parts: [
            { paths: [0, 1], origin: "12px 5.38px", frames: (0, animation_rig_1.track)(ak, p => (0, animation_rig_1.move)(p)) },
            { paths: [2], origin: "12px 5.38px", frames: (0, animation_rig_1.track)(ak, p => (0, animation_rig_1.move)(p, 0, 0, about(5.5, p.ca))) },
            { paths: [3], origin: "12px 5.38px", frames: (0, animation_rig_1.track)(ak, p => (0, animation_rig_1.move)(p, 0, 0, about(15.5, p.aa))) },
        ] },
]);
