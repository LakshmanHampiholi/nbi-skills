"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLIENT_MOTIONS = exports.SET19_MOTIONS = exports.coinRecipe = exports.coinLift = exports.coinAngle = exports.COIN_RIG = void 0;
const animation_redo_1 = require("./animation-redo");
// A filled part moved and scaled on its own axes (fake 3D). Only filled accents may scale.
const sp = (x, y, sx, sy) => `transform:translate(${x}px,${y}px) scale(${sx},${sy})`;
exports.COIN_RIG = { keys: [[0, 0], [10, -20], [72, 372], [84, 352], [94, 362], [100, 360]], thickness: 3.4, dip: .35, hop: 1.25 };
const RIDGE_K = Math.sqrt(1 - .25), r2 = (v) => Math.round(v * 100) / 100;
const smooth = (u) => u * u * (3 - 2 * u), outCubic = (u) => 1 - (1 - u) ** 3;
// The coin's angle in degrees at t%, and how far down it is (negative is up). The spin (key 2) slows out; every other move is smooth.
const coinAngle = (t, keys = exports.COIN_RIG.keys) => {
    for (let k = 1; k < keys.length; k++) {
        const [t0, a0] = keys[k - 1], [t1, a1] = keys[k];
        if (t <= t1) {
            const u = (t - t0) / (t1 - t0);
            return a0 + (a1 - a0) * (k === 2 ? outCubic(u) : smooth(u));
        }
    }
    return keys[keys.length - 1][1];
};
exports.coinAngle = coinAngle;
const coinLift = (t, { keys, dip, hop } = exports.COIN_RIG) => {
    const t1 = keys[1][0], t2 = keys[2][0];
    return t < t1 ? r2(dip * smooth(t / t1)) : t < t2 ? r2(dip - hop * Math.sin(Math.PI * (t - t1) / (t2 - t1))) : t < t2 + 8 ? r2(dip * Math.sin(Math.PI * (t - t2) / 8)) : 0;
};
exports.coinLift = coinLift;
const coinTimes = (rig) => {
    const { keys } = rig, t1 = keys[1][0], t2 = keys[2][0], ts = [0, t1 / 2, t1];
    for (let n = 1; n <= 8; n++)
        ts.push(t1 + n * (t2 - t1) / 8);
    ts.push(t2 + 8, t2 + 16, keys[4][0], 100);
    // either side of every face-on and edge-on moment, where parts switch
    for (let k = -1; k <= 5; k++) {
        const target = k * 90;
        for (let n = 0; n < keys.length - 1; n++) {
            const [t0] = keys[n], [t1] = keys[n + 1];
            const f = (t) => (0, exports.coinAngle)(t, keys) - target;
            if (f(t0) * f(t1) < 0) {
                let a = t0, b = t1;
                for (let m = 0; m < 40; m++) {
                    const c = (a + b) / 2;
                    if (f(a) * f(c) <= 0)
                        b = c;
                    else
                        a = c;
                }
                ts.push(a - .05, a + .05);
            }
        }
    }
    return [...new Set(ts.map(r2))].filter(t => t >= 0 && t <= 100).sort((p, q) => p - q);
};
// part: "front" (the rim and the sparkle) | "back-l" | "back-r" | "ridges" | "caps"
const coinPart = (part, rig) => coinTimes(rig).map(t => {
    const th = (0, exports.coinAngle)(t, rig.keys) * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), h = rig.thickness / 2;
    const sc = Math.max(Math.abs(c), .02), front = Math.sign(c || 1) * h * s, back = -front, side = Math.sign(back), y = (0, exports.coinLift)(t, rig), edge = Math.abs(s) > .004;
    const tr = (x, k) => `transform:translate(${r2(x)}px,${y}px) scaleX(${r2(k)})`, len = Math.max(.01, h * Math.abs(s));
    if (part === "front")
        return `${t}%{${tr(front, sc)}}`;
    if (part === "caps")
        return `${t}%{opacity:${edge ? 1 : 0};${tr(0, len)}}`;
    if (part === "back-l" || part === "back-r")
        return `${t}%{opacity:${edge && (part === "back-l" ? side < 0 : side > 0) ? 1 : 0};${tr(back, sc)}}`;
    // No ridges from the last wobble on (Laksh switched them off there in the motion studio, 2026-11-15): that edge is only a sliver.
    return `${t}%{opacity:${edge && t < rig.keys[4][0] ? 1 : 0};${tr((side || 1) * 9 * sc * RIDGE_K, len)}}`;
}).join("");
// Lines 2 long, scaled to the edge's width: the two ridges (moved out to whichever side the edge is on) and the edge's top and bottom.
const COIN_RIDGES = ["M 11 7.5 L 13 7.5", "M 11 16.5 L 13 16.5"];
const COIN_CAPS = ["M 11 3 L 13 3", "M 11 21 L 13 21"];
const coinRecipe = (rig = exports.COIN_RIG, duration = 1600) => ({ name: "credits", label: "Credits", keepStroke: true, description: "Fake 3D: the coin winds back, spins once on its upright axis and wobbles to a stop, its thick milled edge showing as it turns; it lifts as it spins and lands.", duration, pathCount: 1, parts: [
        { paths: [0], accent: true, origin: "12px 12px", easing: "linear", frames: coinPart("front", rig) },
        { paths: [], copyPaths: [0], hidden: true, behind: "M 12 -1 L 25 -1 L 25 25 L 12 25 Z", origin: "12px 12px", easing: "linear", frames: coinPart("back-l", rig) },
        { paths: [], copyPaths: [0], hidden: true, behind: "M 12 -1 L -1 -1 L -1 25 L 12 25 Z", origin: "12px 12px", easing: "linear", frames: coinPart("back-r", rig) },
        { paths: [], extra: COIN_RIDGES, hidden: true, origin: "12px 12px", easing: "linear", frames: coinPart("ridges", rig) },
        { paths: [], extra: COIN_CAPS, hidden: true, origin: "12px 12px", easing: "linear", frames: coinPart("caps", rig) },
    ] });
exports.coinRecipe = coinRecipe;
// tag-percent (Affiliate): the price tag twirls once on its string, turning about its long axis through the hole (edge-on it is a flat card,
// the back showing the % reversed), swinging a little like a pendulum from the hole, then settles. Strokes keep their width (vector-effect, page).
const TAG_KEYS = [[0, 0], [10, -25], [70, 372], [82, 350], [92, 363], [100, 360]], SWING = [[0, 0], [10, -5], [30, 6], [50, -4], [70, 3], [82, -1.5], [92, .5], [100, 0]];
const lerpKeys = (keys, t, curve = (u) => u) => {
    for (let k = 1; k < keys.length; k++) {
        const [t0, a0] = keys[k - 1], [t1, a1] = keys[k];
        if (t <= t1)
            return a0 + (a1 - a0) * curve((t - t0) / (t1 - t0));
    }
    return keys[keys.length - 1][1];
};
const tagTwirl = () => [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 76, 82, 87, 92, 96, 100].map(t => {
    const th = lerpKeys(TAG_KEYS, t, u => u * u * (3 - 2 * u)) * Math.PI / 180, c = Math.cos(th), k = Math.sign(c || 1) * Math.max(Math.abs(c), .02);
    return `${t}%{transform:rotate(${Math.round(lerpKeys(SWING, t) * 10) / 10}deg) scaleY(${Math.round(k * 100) / 100})}`;
}).join("");
// Eyes that look right, then left, then back: the agent looking around (no blink: a dot can't be squashed).
const glance = `0%,100%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}20%{${(0, animation_redo_1.P)(1.3, 0)}}40%{${(0, animation_redo_1.P)(1.3, 0)}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}60%{${(0, animation_redo_1.P)(-1.3, 0)}}74%{${(0, animation_redo_1.P)(-1.3, 0)}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}90%{${(0, animation_redo_1.P)()}}`;
exports.SET19_MOTIONS = [
    { name: "library", label: "Artifacts", description: "The leaning book tips away and falls back against its neighbour, which takes the knock.", duration: 1000, pathCount: 6, parts: [
            { paths: [0, 2, 3], origin: "4px 21px", frames: `0%,100%{${(0, animation_redo_1.R)()}}50%{${(0, animation_redo_1.R)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}56%{${(0, animation_redo_1.R)(-1.6)}}68%{${(0, animation_redo_1.R)(.5)}}78%{${(0, animation_redo_1.R)()}}` },
            { paths: [1, 4, 5], origin: "16.8px 20.6px", frames: `0%,100%{${(0, animation_redo_1.R)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}30%{${(0, animation_redo_1.R)(7)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}50%{${(0, animation_redo_1.R)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{${(0, animation_redo_1.R)(1.4)}}76%{${(0, animation_redo_1.R)()}}` },
        ] },
    // Laksh, 2026-11-12: the claw only tilted ("do something where it actually does the claw"). It is redrawn with its finger on a knuckle:
    // the finger opens and snaps shut twice, turning about the knuckle's centre so the palm's ends stay on it; the palm takes each snap.
    { name: "claw", label: "Claw", description: "The pincer opens and snaps shut, then again with a quicker snip; the claw jolts back with each bite.", duration: 1100, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}30%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}38%{${(0, animation_redo_1.P)(-.25, .3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.P)()}}58%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}64%{${(0, animation_redo_1.P)(-.2, .25)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}72%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], origin: "9.3px 10.52px", frames: `0%,100%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}20%{${(0, animation_redo_1.T)(0, 0, -32)}}30%{${(0, animation_redo_1.T)(0, 0, -32)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}38%{${(0, animation_redo_1.T)(-.25, .3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}52%{${(0, animation_redo_1.T)(0, 0, -16)}}58%{${(0, animation_redo_1.T)(0, 0, -16)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}64%{${(0, animation_redo_1.T)(-.2, .25)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}72%{${(0, animation_redo_1.T)()}}` },
        ] },
    // Credits (2026-11-12): fake 3D like sparkles, the coin itself turning, with its depth showing as it turns.
    (0, exports.coinRecipe)(),
    { name: "tag-percent", label: "Affiliate", keepStroke: true, description: "Fake 3D: the price tag twirls once on its string, turning edge-on and round to its back and front again while it swings from the hole, then settles.", duration: 1500, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3, 4], origin: "9.2px 12px", easing: "linear", frames: tagTwirl() },
        ] },
    { name: "monitor-smartphone", label: "Devices", description: "The phone is picked up with a tilt and put back down in front of the screen, which gives a little.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 2, 3], origin: "12px 20px", frames: `0%,100%{${(0, animation_redo_1.Y)()}}55%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}61%{${(0, animation_redo_1.Y)(.45)}}72%{${(0, animation_redo_1.Y)(-.12)}}82%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1], origin: "18.25px 21px", frames: `0%,100%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}30%{${(0, animation_redo_1.T)(0, -1.1, -5)}}40%{${(0, animation_redo_1.T)(0, -1.1, -5)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}55%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}64%{${(0, animation_redo_1.T)(0, -.35)}}74%{${(0, animation_redo_1.T)()}}` },
        ] },
    { name: "user-hexagon", label: "Personalization", description: "The head nods and comes back up, as if saying hello.", duration: 900, pathCount: 3, parts: [
            { paths: [0, 2] },
            { paths: [1], easing: animation_redo_1.SOFT, frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(0, .9)}}42%{${(0, animation_redo_1.P)(0, -.6)}}58%{${(0, animation_redo_1.P)(0, .2)}}70%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "wave-square", label: "Flow", description: "A pulse runs along the wave from left to right, like a voice passing through it.", duration: 1000, pathCount: 2, parts: [
            { paths: [0] },
            // A gap that grows from nothing, travels and closes again, well clear of the ends that sit on the square.
            { paths: [1], trace: true, easing: animation_redo_1.SOFT, frames: "0%,100%{stroke-dasharray:.08 0 1}8%{stroke-dasharray:.08 0 1}30%{stroke-dasharray:.28 .12 1}58%{stroke-dasharray:.56 .12 1}84%{stroke-dasharray:.84 0 1}" },
        ] },
    { name: "easel", label: "Canvas", description: "The scribble is wiped off the canvas and drawn again; the easel settles as the brush lifts.", duration: 1100, pathCount: 6, parts: [
            { paths: [0, 1, 3, 4, 5], frames: `0%,100%{${(0, animation_redo_1.Y)()}}68%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}74%{${(0, animation_redo_1.Y)(.4)}}84%{${(0, animation_redo_1.Y)(-.1)}}92%{${(0, animation_redo_1.Y)()}}` },
            { paths: [2], trace: true, easing: animation_redo_1.SOFT, frames: (0, animation_redo_1.merge)((0, animation_redo_1.typed)(4, 20, 28, 66), `0%,100%{${(0, animation_redo_1.Y)()}}68%{${(0, animation_redo_1.Y)()}}74%{${(0, animation_redo_1.Y)(.4)}}84%{${(0, animation_redo_1.Y)(-.1)}}92%{${(0, animation_redo_1.Y)()}}`) },
        ] },
];
exports.CLIENT_MOTIONS = [
    { name: "runable-agent", label: "Agent", description: "The agent looks right, then left, then back at you.", duration: 1300, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1, 2], frames: glance },
        ] },
    { name: "runable-chat", label: "Chat", description: "The eyes look around, then the bubble gives a small hop as it speaks.", duration: 1400, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()}}78%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}84%{${(0, animation_redo_1.Y)(-.6)}}92%{${(0, animation_redo_1.Y)(.1)}}97%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1, 2], frames: `0%,100%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}18%{${(0, animation_redo_1.P)(1.3, 0)}}34%{${(0, animation_redo_1.P)(1.3, 0)}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}52%{${(0, animation_redo_1.P)(-1.3, 0)}}62%{${(0, animation_redo_1.P)(-1.3, 0)}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}74%{${(0, animation_redo_1.P)()}}78%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}84%{${(0, animation_redo_1.P)(0, -.6)}}92%{${(0, animation_redo_1.P)(0, .1)}}97%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "runable-notetaker", label: "Notetaker", description: "The agent ducks below the edge of the call and comes back up, then glances across to take notes.", duration: 1300, pathCount: 5, parts: [
            { paths: [0, 2] },
            // Cut on the centre line of the screen's bottom edge, so its feet never show a loose end.
            { paths: [1], clip: [0, 17], frames: `0%,100%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}18%{${(0, animation_redo_1.P)(0, 2.2)}}46%{${(0, animation_redo_1.P)(0, 2.2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}66%{${(0, animation_redo_1.P)()}}` },
            { paths: [3, 4], clip: [0, 17], frames: `0%,100%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}18%{${(0, animation_redo_1.P)(0, 2.2)}}46%{${(0, animation_redo_1.P)(0, 2.2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}66%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}76%{${(0, animation_redo_1.P)(1, 0)}}86%{${(0, animation_redo_1.P)(1, 0)}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}96%{${(0, animation_redo_1.P)()}}` },
        ] },
];
