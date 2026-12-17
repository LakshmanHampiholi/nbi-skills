"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET16_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_rig_1 = require("./animation-rig");
const LAUNCH = "cubic-bezier(.55,0,.75,.2)";
// Two bursts of buzz, as a phone does: peaks alternate sides and swell then fade inside each burst.
const BURSTS = [[10, 38], [52, 80]], SWELL = [0.55, -0.9, 1, -0.85, 0.6, -0.3];
const buzz = (f) => {
    const keys = [`0%,100%{${f(0)}}`];
    for (const [a, b] of BURSTS) {
        keys.push(`${a}%{${f(0)}}`);
        SWELL.forEach((v, i) => keys.push(`${(0, animation_rig_1.n)(a + ((b - a) * (i + 1)) / (SWELL.length + 1))}%{${f(v)}}`));
        keys.push(`${b}%{${f(0)}}`);
    }
    return keys.join("");
};
exports.SET16_MOTIONS = [
    { name: "vibrate", label: "Vibrate", description: "Two buzzes, like a phone on a desk: it shakes on the spot and the vibration marks flick outward with every shake.", duration: 1100, pathCount: 3, parts: [
            { paths: [0], origin: "12px 12px", easing: animation_redo_1.SOFT, frames: buzz(v => (0, animation_redo_1.T)((0, animation_rig_1.n)(v * 0.55), 0, (0, animation_rig_1.n)(v * 8))) },
            { paths: [1], easing: animation_redo_1.SOFT, frames: buzz(v => (0, animation_redo_1.P)((0, animation_rig_1.n)(-Math.abs(v) * 0.9), 0)) },
            { paths: [2], easing: animation_redo_1.SOFT, frames: buzz(v => (0, animation_redo_1.P)((0, animation_rig_1.n)(Math.abs(v) * 0.9), 0)) },
        ] },
    { name: "phone-forwarded", label: "Forward call", description: "The arrow winds back and darts on; the handset gives a little as the call leaves it, then both settle.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], origin: "10.7px 13.6px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.T)()}}28%{${(0, animation_redo_1.T)()}}36%{${(0, animation_redo_1.T)(-0.5, 0.25, -3)}}52%{${(0, animation_redo_1.T)(0.2, -0.1, 1.2)}}64%{${(0, animation_redo_1.T)(-0.05, 0, -0.3)}}74%{${(0, animation_redo_1.T)()}}` },
            { paths: [1, 2], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}18%{${(0, animation_redo_1.P)(-1.1)};animation-timing-function:${LAUNCH}}30%{${(0, animation_redo_1.P)(1.7)};animation-timing-function:${animation_redo_1.OUT}}44%{${(0, animation_redo_1.P)(1.3)}}58%{${(0, animation_redo_1.P)(-0.4)}}70%{${(0, animation_redo_1.P)(0.15)}}80%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "phone-missed", label: "Missed call", description: "The handset rings and nobody picks up, so the X is struck across it again, one stroke and then the other.", duration: 1200, pathCount: 3, parts: [
            { paths: [0], origin: "10.4px 13.6px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.R)()}}8%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(-9)}}21%{${(0, animation_redo_1.R)(9)}}28%{${(0, animation_redo_1.R)(-8)}}35%{${(0, animation_redo_1.R)(7)}}42%{${(0, animation_redo_1.R)(-5)}}49%{${(0, animation_redo_1.R)(3)}}55%{${(0, animation_redo_1.R)(-1)}}60%{${(0, animation_redo_1.R)()}}` },
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(2, 10, 64, 76) },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(2, 10, 76, 88) },
        ] },
    { name: "mail-search", label: "Search mail", description: "The lens dips, then sweeps a loop over the corner of the envelope; when it finds something the flap jumps.", duration: 1200, pathCount: 4, parts: [
            { paths: [0] },
            { paths: [1], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}76%{${(0, animation_redo_1.P)()}}84%{${(0, animation_redo_1.P)(0, -0.6)};animation-timing-function:${animation_redo_1.FALL}}91%{${(0, animation_redo_1.P)(0, 0.15)}}96%{${(0, animation_redo_1.P)()}}` },
            { paths: [2, 3], origin: "17.25px 17.25px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.T)()}}12%{${(0, animation_redo_1.T)(-0.25, 0.25, 4)}}26%{${(0, animation_redo_1.T)(0.8, 0, -6)}}40%{${(0, animation_redo_1.T)(0.8, -0.8, -10)}}54%{${(0, animation_redo_1.T)(0, -0.8, -6)}}66%{${(0, animation_redo_1.T)(0, 0, 2)}}76%{${(0, animation_redo_1.T)(0.25, -0.25, -2)}}86%{${(0, animation_redo_1.T)(-0.06, 0.06, 0.5)}}94%{${(0, animation_redo_1.T)()}}` },
        ] },
    { name: "notification-badge", label: "New notification", description: "The dot crouches, hops and lands with a squash; the app tile takes the hit and the dot settles in its corner.", duration: 950, pathCount: 1, parts: [
            { paths: [0], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}56%{${(0, animation_redo_1.P)()}}62%{${(0, animation_redo_1.P)(0, 0.45)}}70%{${(0, animation_redo_1.P)(0, -0.15)}}78%{${(0, animation_redo_1.P)()}}` },
            { paths: [], accent: true, origin: "18px 9px", easing: animation_redo_1.SOFT, frames: `0%,100%{transform:translateY(0) scale(1,1)}14%{transform:translateY(0) scale(1.14,.84);animation-timing-function:${LAUNCH}}32%{transform:translateY(-1.25px) scale(.92,1.08);animation-timing-function:${animation_redo_1.OUT}}44%{transform:translateY(-1.35px) scale(1,1);animation-timing-function:${animation_redo_1.FALL}}58%{transform:translateY(0) scale(1.18,.82)}68%{transform:translateY(-.45px) scale(.95,1.05)}78%{transform:translateY(0) scale(1.05,.96)}88%{transform:translateY(0) scale(1,1)}` },
        ] },
    { name: "search-bar", label: "Search", description: "The query is backspaced and typed in again, letter by letter, while the lens looks from side to side.", duration: 1200, pathCount: 4, parts: [
            { paths: [0] },
            { paths: [1, 2], origin: "8.5px 11.5px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.T)()}}10%{${(0, animation_redo_1.T)(-0.3, 0, -6)}}30%{${(0, animation_redo_1.T)(0.5, 0, 5)}}50%{${(0, animation_redo_1.T)(-0.4, 0, -4)}}68%{${(0, animation_redo_1.T)(0.3, 0, 2)}}80%{${(0, animation_redo_1.T)()}}` },
            { paths: [3], trace: true, easing: "steps(3,end)", frames: (0, animation_redo_1.typed)(4, 22, 34, 72) },
        ] },
    { name: "drag-drop", label: "Drag and drop", description: "The pointer is picked up, carried and dropped into the zone; the zone's corners give as it lands, then close back in.", duration: 1100, pathCount: 6, parts: [
            { paths: [3, 4] },
            { paths: [5], origin: "11.23px 11.23px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.T)()}}12%{${(0, animation_redo_1.T)(0.3, 0.3, 3)};animation-timing-function:${animation_redo_1.OUT}}30%{${(0, animation_redo_1.T)(-1.4, -1.4, -9)}}46%{${(0, animation_redo_1.T)(-0.9, -1.5, -5)};animation-timing-function:${animation_redo_1.FALL}}60%{${(0, animation_redo_1.T)(0.4, 0.4, 3)}}70%{${(0, animation_redo_1.T)(-0.15, -0.15, -1)}}80%{${(0, animation_redo_1.T)()}}` },
            ...[[0, -1, -1], [1, 1, -1], [2, -1, 1]].map(([p, dx, dy]) => ({ paths: [p], easing: animation_redo_1.SOFT,
                frames: `0%,100%{${(0, animation_redo_1.P)()}}58%{${(0, animation_redo_1.P)()}}66%{${(0, animation_redo_1.P)((0, animation_rig_1.n)(dx * 0.55), (0, animation_rig_1.n)(dy * 0.55))}}76%{${(0, animation_redo_1.P)((0, animation_rig_1.n)(-dx * 0.15), (0, animation_rig_1.n)(-dy * 0.15))}}86%{${(0, animation_redo_1.P)()}}` })),
        ] },
    { name: "timeline", label: "Timeline", description: "The entries are wiped and written again from the top, and the line flows down to each event before its entry appears.", duration: 1250, pathCount: 8, parts: [
            { paths: [0, 1, 2] },
            { paths: [3], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 12, 34, 44) },
            { paths: [4], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 12, 58, 68) },
            { paths: [5], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 14, 18, 34) },
            { paths: [6], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 14, 44, 58) },
            { paths: [7], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 14, 68, 84) },
        ] },
];
