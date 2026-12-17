"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET18_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
// A filled cell taking an entry: it dips and springs back (filled accents may scale), starting at a%.
// badge-percent: the two circles of the % trade places on one tilted orbit round the slash, fake 3D like sparkles: one comes round the
// near side (larger), the other the far side (smaller), each passing beyond an end of the slash so nothing crosses it.
// Once each sits where the other was (identical dots), both are back on their own marks in the same frame, so nothing jumps.
const n2 = (v) => Math.round(v * 100) / 100;
const swapDot = (sign) => {
    const a = 3.536, b = 5.5, u = Math.SQRT1_2;
    let out = `0%{${dotAt(0, 0, 1)};animation-timing-function:${animation_redo_1.SOFT}}`;
    for (let t = 12; t <= 64; t += 4) {
        const w = (t - 12) / 52, th = Math.PI * (3 * w * w - 2 * w * w * w), cx = a * (1 - Math.cos(th)) * u * sign, side = b * Math.sin(th) * u * sign;
        out += `${t}%{${dotAt(cx + side, cx - side, 1 + (sign > 0 ? .25 : -.3) * Math.sin(th))};animation-timing-function:linear}`;
    }
    return out + `64.1%,100%{${dotAt(0, 0, 1)}}`;
};
const dotAt = (x, y, k) => `transform:translate(${n2(x)}px,${n2(y)}px) scale(${n2(k)})`;
const cell = (a) => `0%,100%{transform:scale(1)}${a}%{transform:scale(1);animation-timing-function:${animation_redo_1.SOFT}}${a + 9}%{transform:scale(.4)}${a + 20}%{transform:scale(1.2)}${a + 30}%{transform:scale(1)}`;
exports.SET18_MOTIONS = [
    { name: "presentation", label: "Slides", description: "The chart on the slide is wiped and drawn again from its first point, like the next slide coming up.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 2, 3] },
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 18, 26, 64) },
        ] },
    { name: "at-sign", label: "Mention", description: "The outer loop of the @ is wiped back to the stem and written round again.", duration: 1000, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: `0%,100%{stroke-dashoffset:0}6%{stroke-dashoffset:0;animation-timing-function:${animation_redo_1.SOFT}}34%{stroke-dashoffset:.7}42%{stroke-dashoffset:.7;animation-timing-function:${animation_redo_1.SOFT}}86%{stroke-dashoffset:0}` },
        ] },
    { name: "user-circle", label: "Account", description: "The head bobs up as if saying hello and settles back on the shoulders.", duration: 900, pathCount: 3, parts: [
            { paths: [0, 2] },
            { paths: [1], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(0, -1.1)}}42%{${(0, animation_redo_1.P)()}}56%{${(0, animation_redo_1.P)(0, -.4)}}68%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "file-spreadsheet", label: "Sheets", description: "The cells take their entries one after another, each dipping and springing back.", duration: 1000, pathCount: 2, parts: [
            { paths: [0, 1] },
            ...[[0, "9.5px 12.5px", 6], [2, "14.5px 12.5px", 18], [1, "9.5px 17px", 30], [3, "14.5px 17px", 42]].map(([k, origin, a]) => ({ paths: [], accent: [k], origin, frames: cell(a) })),
        ] },
    { name: "badge-percent", label: "Affiliate", description: "Fake 3D: the two circles of the percent trade places round the slash, one coming round toward you and one going away, past the ends of the slash; the badge takes a small bump.", duration: 1200, pathCount: 4, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}64%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}72%{${(0, animation_redo_1.Y)(.35)}}84%{${(0, animation_redo_1.Y)(-.1)}}92%{${(0, animation_redo_1.Y)()}}` },
            { paths: [2], origin: "9.5px 9.5px", frames: swapDot(1) },
            { paths: [3], origin: "14.5px 14.5px", frames: swapDot(-1) },
        ] },
    { name: "calendar-03", label: "Schedule", description: "The two lines of the schedule are wiped and written in again, one after the other.", duration: 1000, pathCount: 5, parts: [
            { paths: [0, 3, 4] },
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 16, 24, 48) },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.typed)(4, 14, 46, 66) },
        ] },
];
