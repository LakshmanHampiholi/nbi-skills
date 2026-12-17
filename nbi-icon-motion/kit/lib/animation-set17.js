"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET17_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
// Drawn from the end back to the start: the visible part is the path's far end, growing towards its start.
const fromEnd = (w0, w1, t0, t1) => `0%,100%{opacity:1;stroke-dashoffset:0}${w0}%{stroke-dashoffset:0}${w1}%{opacity:1;stroke-dashoffset:-.998}${w1 + 1}%,${t0 - 1}%{opacity:0;stroke-dashoffset:-.998}${t0}%{opacity:1;stroke-dashoffset:-.998}${t1}%{stroke-dashoffset:0}`;
// A line that shrinks to its middle and grows back out of it (dash centred on the path).
const fromMiddle = (w0, w1, t0, t1) => `0%,100%{opacity:1;stroke-dasharray:1 3;stroke-dashoffset:0}${w0}%{stroke-dasharray:1 3;stroke-dashoffset:0}${w1}%{opacity:1;stroke-dasharray:0 3;stroke-dashoffset:-.5}${w1 + 1}%,${t0 - 1}%{opacity:0;stroke-dasharray:0 3;stroke-dashoffset:-.5}${t0}%{opacity:1;stroke-dasharray:0 3;stroke-dashoffset:-.5}${t1}%{stroke-dasharray:1 3;stroke-dashoffset:0}`;
const LEAN = `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(0.5, 0.5, 3)}}36%{${(0, animation_redo_1.T)(-0.9, -0.9, -6)}}56%{${(0, animation_redo_1.T)(0.25, 0.25, 1.5)}}70%{${(0, animation_redo_1.T)(-0.08, -0.08, -0.4)}}82%{${(0, animation_redo_1.T)()}}`;
// The badge takes the stroke as it lands: a small press down and a spring back, all parts together.
const STAMP = `0%,100%{${(0, animation_redo_1.P)()}}54%{${(0, animation_redo_1.P)()}}60%{${(0, animation_redo_1.P)(0, 0.45)}}70%{${(0, animation_redo_1.P)(0, -0.15)}}80%{${(0, animation_redo_1.P)()}}`;
const press = (a, d = 0.7) => `${a}%{${(0, animation_redo_1.P)()}}${a + 5}%{${(0, animation_redo_1.P)(0, d)}}${a + 12}%{${(0, animation_redo_1.P)(0, -0.12)}}${a + 17}%{${(0, animation_redo_1.P)()}}`;
exports.SET17_MOTIONS = [
    { name: "fingerprint", label: "Fingerprint", description: "The ridges are read from the centre outward: each one is wiped and drawn again, the core first and the outer arc last.", duration: 1250, pathCount: 8, parts: [
            // A wave from the core outward: each ridge is wiped just before it is drawn again, so most of the print is always there.
            ...[[7], [4, 5, 6], [1, 2, 3], [0]].map((paths, k) => ({ paths, trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(6 + k * 13, 14 + k * 13, 18 + k * 13, 34 + k * 13) })),
        ] },
    { name: "battery-charging", label: "Charging", description: "The bolt strikes twice as the charge goes in, then settles in the battery.", duration: 900, pathCount: 2, parts: [
            { paths: [0, 1] },
            { paths: [], accent: true, origin: "10.75px 12px", easing: animation_redo_1.SOFT, frames: `0%,100%{transform:scale(1) rotate(0)}12%{transform:scale(.88) rotate(-4deg);animation-timing-function:${animation_redo_1.OUT}}24%{transform:scale(1.22) rotate(5deg)}36%{transform:scale(.94) rotate(-2deg)}48%{transform:scale(1.16) rotate(3deg)}62%{transform:scale(.97) rotate(-1deg)}76%{transform:scale(1.02) rotate(0)}88%{transform:scale(1) rotate(0)}` },
        ] },
    { name: "x-circle", label: "Remove", description: "The X is wiped and struck across again, one stroke after the other, and the badge stamps down as the second lands.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], easing: animation_redo_1.SOFT, frames: STAMP },
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)(STAMP, (0, animation_redo_1.typed)(4, 16, 22, 40)) },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)(STAMP, (0, animation_redo_1.typed)(4, 16, 38, 56)) },
        ] },
    { name: "plus-circle", label: "Add", description: "The plus shrinks into its centre and grows back out, down and then across, and the badge stamps down as it fills.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], easing: animation_redo_1.SOFT, frames: STAMP },
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)(STAMP, fromMiddle(4, 16, 22, 40)) },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)(STAMP, fromMiddle(4, 16, 38, 56)) },
        ] },
    { name: "git-branch", label: "Branch", description: "The branch pulls back into the trunk and grows out again to its commit, which hops when the line reaches it.", duration: 1100, pathCount: 5, parts: [
            { paths: [0, 1, 3] },
            { paths: [4], trace: true, easing: animation_redo_1.SOFT, frames: fromEnd(4, 16, 22, 62) },
            { paths: [2], origin: "18px 8px", easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}60%{${(0, animation_redo_1.P)()}}68%{${(0, animation_redo_1.P)(0, -0.7)};animation-timing-function:${animation_redo_1.FALL}}78%{${(0, animation_redo_1.P)(0, 0.15)}}86%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "keyboard", label: "Keyboard", description: "Three keys are typed one after another, then the space bar, and each key springs back up.", duration: 1100, pathCount: 5, parts: [
            { paths: [0], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}62%{${(0, animation_redo_1.P)()}}68%{${(0, animation_redo_1.P)(0, 0.25)}}76%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}${press(6)}` },
            { paths: [2], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}${press(20)}` },
            { paths: [3], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}${press(34)}` },
            { paths: [4], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}${press(56, 0.9)}` },
        ] },
    { name: "thermometer", label: "Temperature", description: "The mercury drops into the bulb and climbs back up the tube in two steps, settling where it was.", duration: 1100, pathCount: 3, parts: [
            { paths: [0, 1] },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: `0%,100%{opacity:1;stroke-dashoffset:0}6%{stroke-dashoffset:0}24%{opacity:1;stroke-dashoffset:.998}25%,31%{opacity:0;stroke-dashoffset:.998}32%{opacity:1;stroke-dashoffset:.998}50%,58%{stroke-dashoffset:.45}80%{stroke-dashoffset:0}` },
        ] },
    { name: "zoom-in", label: "Zoom in", description: "The magnifier pulls back, then pushes in with a tilt, and the plus grows out of its centre as the view comes closer.", duration: 1100, pathCount: 4, parts: [
            { paths: [0, 1], origin: "19.5px 19.5px", easing: animation_redo_1.SOFT, frames: LEAN },
            // The plus rides with the lens (same keys, same origin) while it shrinks to its middle and grows back out.
            { paths: [2, 3], trace: true, origin: "19.5px 19.5px", easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)(LEAN, fromMiddle(2, 14, 36, 58)) },
        ] },
];
