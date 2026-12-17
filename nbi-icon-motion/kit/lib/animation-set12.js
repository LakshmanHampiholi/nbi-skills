"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET12_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
const all = (n) => Array.from({ length: n }, (_, i) => i);
const nod = (0, animation_set06_1.bump)(50, .4);
// Wind back, turn by the shape's symmetry angle, overshoot, settle on exactly that angle: it ends looking like rest.
const symTurn = (deg) => `0%{${(0, animation_redo_1.R)()}}16%{${(0, animation_redo_1.R)(-12)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.R)(deg + 10)}}78%{${(0, animation_redo_1.R)(deg - 3)}}100%{${(0, animation_redo_1.R)(deg)}}`;
// The same with a hop: lifts while it turns and lands with a small give (dice).
const tumble = (deg) => `0%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(0, .6, -10)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.T)(0, -1.6, deg * .7)}}70%{${(0, animation_redo_1.T)(0, .5, deg + 6)}}84%{${(0, animation_redo_1.T)(0, 0, deg - 2)}}100%{${(0, animation_redo_1.T)(0, 0, deg)}}`;
const spin = `0%{${(0, animation_redo_1.R)()}}12%{${(0, animation_redo_1.R)(-20)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}80%{${(0, animation_redo_1.R)(370)}}100%{${(0, animation_redo_1.R)(360)}}`;
const tap = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}24%{${(0, animation_redo_1.P)(x, y)}}46%{${(0, animation_redo_1.P)()}}64%{${(0, animation_redo_1.P)(.55 * x, .55 * y)}}82%{${(0, animation_redo_1.P)()}}`;
const swing = (a) => `0%,100%{${(0, animation_redo_1.R)()}}16%{${(0, animation_redo_1.R)(-a)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.R)(a * .75)}}60%{${(0, animation_redo_1.R)(-a * .35)}}76%{${(0, animation_redo_1.R)(a * .12)}}88%{${(0, animation_redo_1.R)()}}`;
// A bar drops to a stub and grows back; a centred bar pulls in from both ends.
const grow = `0%,100%{stroke-dashoffset:0}28%{stroke-dashoffset:.7${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{stroke-dashoffset:0}`;
const barC = `0%,100%{stroke-dasharray:1 3;stroke-dashoffset:0}30%{stroke-dasharray:.5 3;stroke-dashoffset:-.25${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{stroke-dasharray:1 3;stroke-dashoffset:0}`;
const arcsIn = (0, animation_set06_1.redraw)(4, 22, 25, 52);
const turnSym = (name, label, description, n, deg, cx = 12, cy = 12) => ({ name, label, description, duration: 950, pathCount: n, overflow: true, parts: [{ paths: all(n), origin: `${cx}px ${cy}px`, frames: symTurn(deg) }] });
const die = (name, n, deg) => ({ name, label: "Roll", description: `The die hops, tumbles a ${deg === 90 ? "quarter" : "half"} turn and lands on the same face.`, duration: 1000, pathCount: n, overflow: true,
    parts: [{ paths: all(n), frames: tumble(deg) }] });
const grown = (name, label, n, bars, step = 80) => ({ name, label, description: "Each bar drops to a stub and grows back, one after another.", duration: 800, pathCount: n,
    parts: [{ paths: all(n).filter(i => !bars.includes(i)) }, ...bars.map((b, k) => ({ paths: [b], trace: true, delay: k * step, frames: grow }))] });
exports.SET12_MOTIONS = (0, animation_redo_1.soften)([
    // The AI set: the sparkle bursts
    // The robot's antenna swings on its base; the head nods as it settles.
    { name: "robot", label: "Bot", description: "The antenna swings on its base like a spring; the head nods as it settles.", duration: 950, pathCount: 8, parts: [
            { paths: [0, 1, 2, 3, 4, 5], frames: (0, animation_set06_1.bump)(62, .4) },
            { paths: [6, 7], origin: "12px 8.5px", frames: (0, animation_redo_1.merge)(swing(18), (0, animation_set06_1.bump)(62, .4)) },
        ] },
    // Shapes that turn by their own symmetry
    turnSym("loader", "Loading", "Steps one spoke round and settles: the same loader, one tick on.", 8, 45),
    { name: "fan", label: "Fan", description: "Winds back, spins one full turn and coasts to a stop.", duration: 1100, pathCount: 4, overflow: true, parts: [{ paths: [0, 1, 2, 3], origin: "11.68px 13.66px", frames: spin }] },
    // Dice tumble
    die("dice-1", 2, 90), die("dice-2", 3, 180), die("dice-3", 4, 180), die("dice-4", 5, 90), die("dice-6", 7, 180),
    // Signals build outward from their source
    { name: "podcast", label: "Podcast", description: "The waves are sent out again, the near one first.", duration: 900, pathCount: 2, parts: [{ paths: [1], trace: true, frames: arcsIn }, { paths: [0], trace: true, delay: 110, frames: arcsIn }] },
    { name: "rss", label: "Feed", description: "The waves are sent out again from the dot, the near one first.", duration: 900, pathCount: 2, parts: [{ paths: [0], trace: true, frames: arcsIn }, { paths: [1], trace: true, delay: 110, frames: arcsIn }] },
    { name: "cast", label: "Cast", description: "The waves are sent out again from the corner; the screen nods.", duration: 950, pathCount: 3, parts: [{ paths: [0], frames: (0, animation_set06_1.bump)(62, .35) }, { paths: [1], trace: true, frames: arcsIn }, { paths: [2], trace: true, delay: 110, frames: arcsIn }] },
    // Bars
    { name: "audio-lines", label: "Audio", description: "The levels pull in and spring back, one after another.", duration: 800, pathCount: 4, parts: [0, 1, 2, 3].map(i => ({ paths: [i], trace: true, delay: i * 70, frames: barC })) },
    grown("chart-histogram", "Distribution", 5, [0, 1, 2, 3, 4], 60),
    grown("chart-bar-horizontal", "Ranking", 4, [1, 2, 3]),
    grown("chart-column-decreasing", "Decline", 4, [1, 2, 3]),
    // Objects doing their job
    { name: "steering-wheel", label: "Drive", description: "Turns left, then right, and comes back to centre.", duration: 1000, pathCount: 5, parts: [{ paths: [0, 1, 2, 3, 4], origin: "12px 12px", frames: swing(28) }] },
    { name: "plug", label: "Connect", description: "Pushes in twice, the way you seat a plug.", duration: 750, pathCount: 4, parts: [{ paths: [0, 1, 2, 3], frames: tap(0, -1.2) }] },
    { name: "usb", label: "USB", description: "Pushes in twice, the way you seat a connector.", duration: 750, pathCount: 3, parts: [{ paths: [0, 1, 2], frames: tap(0, -1.2) }] },
    { name: "mouse", label: "Scroll", description: "The wheel rolls down twice and comes back.", duration: 800, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}22%{${(0, animation_redo_1.Y)(1.4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.Y)()}}62%{${(0, animation_redo_1.Y)(1)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}80%{${(0, animation_redo_1.Y)()}}` }] },
    { name: "git-commit", label: "Commit", description: "The line runs into the commit and out the other side; the commit nods as it passes.", duration: 900, pathCount: 3, parts: [
            { paths: [0], frames: (0, animation_set06_1.bump)(40, .4) },
            { paths: [1], trace: true, frames: (0, animation_set06_1.redraw)(4, 20, 22, 40) },
            { paths: [2], trace: true, delay: 160, frames: (0, animation_set06_1.redraw)(4, 20, 22, 40) },
        ] },
]);
