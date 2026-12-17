"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET13_MOTIONS = exports.swapped = exports.sheared = exports.wave = exports.at = void 0;
const animation_redo_1 = require("./animation-redo");
const motion_shapes_1 = require("./motion-shapes");
const r2 = (v) => Math.round(v * 100) / 100;
const rad = (d) => d * Math.PI / 180;
// Piecewise-linear lookup in a [time, value][] table (the poses between are eased by the part's curve).
const at = (table, t) => {
    for (let i = 1; i < table.length; i++)
        if (t <= table[i][0]) {
            const [t0, v0] = table[i - 1], [t1, v1] = table[i];
            return v0 + (v1 - v0) * (t - t0) / (t1 - t0);
        }
    return table[table.length - 1][1];
};
exports.at = at;
// A damped wave that starts at `t0`, ramps in over `rise`, halves about every `decay`·0.7: the angle of band k.
const wave = (t, t0, amp, period, lag, k, rise = 5, decay = 22) => t < t0 ? 0 : amp * Math.min(1, (t - t0) / rise) * Math.exp(-Math.max(0, t - t0 - rise) / decay) * Math.sin(2 * Math.PI * (t - t0) / period - k * lag);
exports.wave = wave;
const sheared = (src, cuts, anchor, times, pose, opts = {}) => {
    const n = cuts.length - 1, ov = opts.overlap ?? 0;
    const band = (k) => anchor === "top" ? k : n - 1 - k; // k counts bands away from the anchor
    const frames = Array.from({ length: n }, () => []);
    for (const t of times) {
        const p = pose(t), angles = p.angles ?? [];
        let shift = 0;
        for (let k = 0; k < n; k++) {
            const i = band(k), a = angles[k] ?? 0, from = anchor === "top" ? cuts[i] : cuts[i + 1], to = anchor === "top" ? cuts[i + 1] : cuts[i];
            // only what changes: visibility at the swap frames, the fill's colour at the ends, its opacity throughout
            const vis = opts.swap && [0, 100].includes(t) ? "opacity:0;" : opts.swap && [1, 99].includes(t) ? "opacity:1;" : "";
            const fill = opts.flush ? `${[0, 100].includes(t) ? "fill:currentColor;" : ""}fill-opacity:${r2(p.fill ?? 0)};` : "";
            frames[i].push(`${t}%{${vis}${fill}transform:translate(${r2(shift + (p.x ?? 0) + (p.y ?? 0) * Math.tan(rad(a)))}px,${r2(p.y ?? 0)}px) skewX(${r2(a)}deg)${p.ease ? (0, animation_redo_1.ease)(p.ease) : ""}}`);
            shift += (to - from) * Math.tan(rad(a));
        }
    }
    return frames.map((f, i) => {
        const top = i === 0 ? (opts.clipTop ?? cuts[0]) : cuts[i] - ov, bottom = i === n - 1 ? (opts.clipBottom ?? cuts[n]) : cuts[i + 1] + ov;
        return { paths: [], ...src, hidden: opts.swap, clip: [top, bottom], origin: `12px ${anchor === "top" ? cuts[i] : cuts[i + 1]}px`, frames: f.join("") };
    });
};
exports.sheared = sheared;
// The real path while its bands play: visible at rest, swapped out on the first frame and back on the last.
const swapped = (paths) => ({ paths, frames: "0%,100%{opacity:1}1%,99%{opacity:0}" });
exports.swapped = swapped;
// --- bookmark: "Saved". It lifts, drops onto the page with a flush of colour, and the impact runs down its tail like a
// ripple through cloth: the notch swings, the wave travels to the tips and dies away.
const bmTimes = [0, 1, 8, 20, 25, 30, 35, 40, 45, 50, 56, 62, 70, 80, 99, 100];
const bmY = [[0, 0], [1, 0], [8, -1], [20, .6], [25, 0], [100, 0]];
const bmFill = [[0, 0], [18, 0], [25, .3], [50, 0], [100, 0]];
const bookmark = (0, exports.sheared)({ copyPaths: [0] }, [0, 9, 12, 15, 18, 24], "top", bmTimes, t => ({ y: (0, exports.at)(bmY, t), fill: (0, exports.at)(bmFill, t), angles: [0, 1, 2, 3, 4].map(k => k === 0 ? 0 : (0, exports.wave)(t, 20, 9, 18, .8, k - 1, 5, 24)) }), { swap: true, flush: true });
// --- star-02: "Favorite". It crouches, springs up, lands, and wobbles like jelly from the ground up while it lights.
const stTimes = [0, 1, 10, 28, 44, 48, 52, 56, 60, 65, 71, 78, 88, 99, 100];
const stY = [[0, 0], [1, 0], [10, .8], [28, -2.6], [44, .6], [50, 0], [100, 0]];
const stFill = [[0, 0], [40, 0], [48, .3], [68, 0], [100, 0]];
const star = (0, exports.sheared)({ copyPaths: [0] }, [-1.5, 7.5, 10.5, 13.5, 16.5, 21], "bottom", stTimes, t => ({ y: (0, exports.at)(stY, t), fill: (0, exports.at)(stFill, t), angles: [2, 5, 7, 9, 10].map((a, k) => (0, exports.wave)(t, 44, a, 15, .6, k, 4, 18)) }), { swap: true, flush: true, clipBottom: 24 });
// --- trash-02: "Delete". The bin hops with its lid thrown open like a mouth, chomps as it lands, chews once more,
// swallows (a gulp runs down its body) and burps (the lid pops).
const trTimes = [0, 1, 8, 20, 28, 38, 45, 52, 58, 62, 65, 68, 71, 74, 78, 84, 99, 100];
const trY = [[0, 0], [1, 0], [8, .6], [20, -1], [28, -1.1], [38, .7], [45, 0], [52, -.2], [58, .4], [62, 0], [100, 0]];
const gulp = (t) => [2, 3, 5, 6, 6].map((a, k) => (0, exports.wave)(t, 62, a, 11, .8, 4 - k, 3, 9)); // bottom-up bands; the top leads
const bin = (0, exports.sheared)({ copyPaths: [0] }, [0, 9, 12, 15, 18, 21], "bottom", trTimes, t => ({ y: (0, exports.at)(trY, t), angles: gulp(t) }), { swap: true, clipBottom: 24 });
// The lid rides the top of the bin through the gulp, so the rim's ends stay under it.
const rimX = (t) => { const a = gulp(t); return [3, 3, 3, 3, 3].reduce((s, h, k) => s - h * Math.tan(rad(a[k])), 0); };
const lidPose = { 0: [0, 0, 0], 8: [0, .6, 0], 20: [0, -1, -14], 28: [0, -1.1, -12], 38: [0, .7, 0], 45: [0, 0, 0], 51: [0, -.2, -8], 58: [0, .4, 0], 62: [0, 0, 0], 86: [0, 0, -7], 92: [0, 0, 1.5], 97: [0, 0, 0] };
const lidEase = { 8: animation_redo_1.OUT, 20: animation_redo_1.OUT, 28: animation_redo_1.FALL, 38: animation_redo_1.OUT, 51: animation_redo_1.FALL, 58: animation_redo_1.OUT, 86: animation_redo_1.FALL, 92: animation_redo_1.OUT };
const lidFrames = [...new Set([...Object.keys(lidPose).map(Number), 65, 68, 71, 74, 78, 84])].sort((a, b) => a - b)
    .map(t => { const p = lidPose[t] ?? [0, 0, 0]; return `${t === 0 ? "0%,100%" : t + "%"}{${(0, animation_redo_1.T)(r2(p[0] + rimX(t)), p[1], p[2])}${lidEase[t] ? (0, animation_redo_1.ease)(lidEase[t]) : ""}}`; }).join("");
// --- book: "Read". It lifts and lands with a thud; the jolt shakes its ribbon out of the bottom, where it flutters
// like cloth, and the ribbon is tucked back in.
const bkTimes = [0, 10, 22, 30, 36, 42, 48, 54, 60, 66, 72, 80, 88, 100];
const bkY = [[0, 0], [10, -.9], [22, .6], [30, 0], [80, 0], [84, -.4], [90, 0], [100, 0]];
const ribbonDrop = [[0, 0], [22, 0], [30, 4.9], [36, 4.5], [72, 4.5], [88, 0], [100, 0]];
const ribbon = (0, exports.sheared)({ extra: motion_shapes_1.motionShapes.bookRibbon }, [21, 22.5, 24, 27], "top", bkTimes, t => ({ y: (0, exports.at)(ribbonDrop, t) + (0, exports.at)(bkY, t), angles: [0, 1, 2].map(k => (0, exports.wave)(t, 30, 10, 14, .9, k, 4, 16)) }));
const recipes = [
    { name: "bookmark", label: "Saved", description: "It lifts and drops onto the page with a flush of colour; the landing ripples down its tail like cloth and dies away.", duration: 1150, pathCount: 1, overflow: true,
        parts: [(0, exports.swapped)([0]), ...bookmark] },
    { name: "star-02", label: "Favorite", description: "The star crouches, springs up and lands, then wobbles like jelly from the ground up as it lights.", duration: 1150, pathCount: 1, overflow: true,
        parts: [(0, exports.swapped)([0]), ...star] },
    { name: "trash-02", label: "Delete", description: "The bin hops with its lid open like a mouth, chomps as it lands, chews, gulps it down and burps.", duration: 1250, pathCount: 3, overflow: true,
        parts: [(0, exports.swapped)([0]), { paths: [1, 2], origin: "5.5px 6px", frames: lidFrames }, ...bin] },
    // The pencil lifts as the old line is wiped, swoops to the line's start, drums three taps there, and the line shoots
    // out from its tip while the pencil kicks back; it hops home.
    { name: "edit-02", label: "Edit inline", description: "The old line is wiped; the pencil swoops to its start, drums three taps, and the new line shoots out from its tip as the pencil kicks back.", duration: 1150, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}10%{${(0, animation_redo_1.P)(.6, -.6)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}20%{${(0, animation_redo_1.P)(3.6, .7)}}30%{${(0, animation_redo_1.P)(6.25, 3.95)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}34%{${(0, animation_redo_1.P)(6.25, 3.3)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}37%{${(0, animation_redo_1.P)(6.25, 3.95)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(6.25, 3.3)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}43%,47%{${(0, animation_redo_1.P)(6.25, 3.95)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}54%{${(0, animation_redo_1.P)(5.1, 3.95)}}60%{${(0, animation_redo_1.P)(6, 3.95)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}72%{${(0, animation_redo_1.P)(2.6, -1)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}84%{${(0, animation_redo_1.P)(-.25, .25)}}92%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], trace: true, frames: (0, animation_redo_1.typed)(2, 14, 47, 55) },
        ] },
    // Tugged apart, the link strains and its bar snaps in the middle; each half of the bar whips back into its link and
    // the links fly apart. A new bar shoots across the gap, pulls them back together, and clicks home like a bolt.
    { name: "link-02", label: "Connect", description: "Tugged apart, the bar snaps in the middle and the links fly apart; a new bar shoots across, pulls them together and clicks home.", duration: 1200, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}10%{${(0, animation_redo_1.P)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}26%{${(0, animation_redo_1.P)(-1.3)}}30%{${(0, animation_redo_1.P)(-1.2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(-2.4)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}50%{${(0, animation_redo_1.P)(-2.2)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}62%{${(0, animation_redo_1.P)(.4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}68%{${(0, animation_redo_1.P)(-.25)}}76%{${(0, animation_redo_1.P)(.1)}}86%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}10%{${(0, animation_redo_1.P)(-.3)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}26%{${(0, animation_redo_1.P)(1.3)}}30%{${(0, animation_redo_1.P)(1.2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(2.4)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}50%{${(0, animation_redo_1.P)(2.2)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}62%{${(0, animation_redo_1.P)(-.4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}68%{${(0, animation_redo_1.P)(.25)}}76%{${(0, animation_redo_1.P)(-.1)}}86%{${(0, animation_redo_1.P)()}}` },
            { paths: [2], trace: true, frames: `0%,29%{opacity:1;stroke-dashoffset:0;${(0, animation_redo_1.P)()}}30%,49%{opacity:0;stroke-dashoffset:.998;${(0, animation_redo_1.P)()}}50%{opacity:1;stroke-dashoffset:.998;${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}62%{stroke-dashoffset:0;${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}66%{${(0, animation_redo_1.P)(.9)}}72%{${(0, animation_redo_1.P)(-.35)}}80%{${(0, animation_redo_1.P)(.1)}}88%,100%{opacity:1;stroke-dashoffset:0;${(0, animation_redo_1.P)()}}` },
            { paths: [], extra: motion_shapes_1.motionShapes.linkBarL, trace: true, hidden: true, frames: `0%,29%{opacity:0;stroke-dashoffset:0;${(0, animation_redo_1.P)()}}30%{opacity:1;stroke-dashoffset:0;${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{opacity:1;stroke-dashoffset:.998;${(0, animation_redo_1.P)(-2.4)}}41%,100%{opacity:0;stroke-dashoffset:.998;${(0, animation_redo_1.P)(-2.4)}}` },
            { paths: [], extra: motion_shapes_1.motionShapes.linkBarR, trace: true, hidden: true, frames: `0%,29%{opacity:0;stroke-dashoffset:0;${(0, animation_redo_1.P)()}}30%{opacity:1;stroke-dashoffset:0;${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{opacity:1;stroke-dashoffset:.998;${(0, animation_redo_1.P)(2.4)}}41%,100%{opacity:0;stroke-dashoffset:.998;${(0, animation_redo_1.P)(2.4)}}` },
        ] },
    { name: "book", label: "Read", description: "The book lands with a thud that shakes its ribbon out of the bottom; the ribbon flutters like cloth and is tucked back in.", duration: 1200, pathCount: 2, overflow: true, parts: [
            { paths: [0, 1], frames: bkY.map(([t, y]) => `${t === 0 ? "0%,100%" : t + "%"}{transform:translateY(${y}px)${t === 10 ? (0, animation_redo_1.ease)(animation_redo_1.FALL) : t === 22 ? (0, animation_redo_1.ease)(animation_redo_1.OUT) : ""}}`).filter((_, i, a) => i < a.length - 1).join("") },
            ...ribbon,
        ] },
];
// Bands move on the soft pose-to-pose curve; everything else keeps the curve written into its frames.
exports.SET13_MOTIONS = recipes.map(m => ({ ...m, parts: m.parts.map(p => p.frames && !p.easing ? { ...p, easing: "cubic-bezier(.45,0,.55,1)" } : p) }));
