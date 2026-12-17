"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sample = exports.ride = exports.rig = exports.follow = exports.halves = exports.box = exports.swapOut = exports.SWAP_IN = exports.move = exports.track = exports.n = void 0;
const animation_redo_1 = require("./animation-redo");
const motion_rigs_1 = require("./motion-rigs");
const n = (v = 0) => Math.round(v * 100) / 100;
exports.n = n;
const track = (keys, css) => {
    let cur = {};
    return keys.map(([t, p, c]) => { cur = { ...cur, ...p }; return `${t}%{${css(cur)}${c ? (0, animation_redo_1.ease)(c) : ""}}`; }).join("");
};
exports.track = track;
// The body's move, then an offset inside it (so a piece keeps to its side while the body turns).
const move = (p, dx = 0, dy = 0, after = "") => `${"o" in p ? `opacity:${(0, exports.n)(p.o)};` : ""}transform:translate(${(0, exports.n)(p.x)}px,${(0, exports.n)(p.y)}px) rotate(${(0, exports.n)(p.a)}deg) translate(${(0, exports.n)(dx)}px,${(0, exports.n)(dy)}px)${after}`;
exports.move = move;
// Pieces show only while they play; the real path shows only at rest.
exports.SWAP_IN = "0%,100%{opacity:0}1%,99%{opacity:1}";
const swapOut = (paths) => ({ paths, frames: "0%,100%{opacity:1}1%,99%{opacity:0}" });
exports.swapOut = swapOut;
const rigOf = (icon, sub) => motion_rigs_1.motionRigs[icon][sub];
const box = (icon, sub = 0) => rigOf(icon, sub).box;
exports.box = box;
const halves = (icon, sub) => motion_rigs_1.motionHalves[icon][sub].halves;
exports.halves = halves;
// Where a point of the rig's box goes: the four sides' offsets blended by where the point sits.
const follow = (b, px, py) => (p) => {
    const u = (px - b[0]) / (b[2] - b[0]), v = (py - b[1]) / (b[3] - b[1]);
    return [(p.l ?? 0) + ((p.r ?? 0) - (p.l ?? 0)) * u, (p.t ?? 0) + ((p.b ?? 0) - (p.t ?? 0)) * v];
};
exports.follow = follow;
// The rigged outline: a part per corner piece, each following its own two sides.
const rig = (icon, sub, keys, origin = "12px 12px") => rigOf(icon, sub).pieces.map(pc => ({ paths: [], extra: [pc.d], hidden: true, origin,
    frames: (0, animation_redo_1.merge)((0, exports.track)(keys, p => (0, exports.move)(p, pc.x < 0 ? p.l ?? 0 : p.r ?? 0, pc.y < 0 ? p.t ?? 0 : p.b ?? 0)), exports.SWAP_IN) }));
exports.rig = rig;
// A detail inside a rig, carried with the point of the box it sits at; `more` adds declarations (a dash, a fill).
const ride = (part, b, px, py, keys, more) => {
    const f = (0, exports.follow)(b, px, py);
    const frames = (0, exports.track)(keys, p => (0, exports.move)(p, ...f(p)) + (more ? ";" + more(p) : ""));
    return { origin: "12px 12px", ...part, frames: part.hidden ? (0, animation_redo_1.merge)(frames, exports.SWAP_IN) : frames };
};
exports.ride = ride;
// Keys sampled from a function of time every `step` %, for motion no single curve describes (a damped swing, a strap
// that follows it); play them with linear easing.
const sample = (step, f) => Array.from({ length: Math.round(100 / step) + 1 }, (_, i) => { const t = (0, exports.n)(Math.min(100, i * step)); return [t, f(t)]; });
exports.sample = sample;
