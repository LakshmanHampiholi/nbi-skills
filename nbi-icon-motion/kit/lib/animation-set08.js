"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET08_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
const motion_shapes_1 = require("./motion-shapes");
const dash = (a, o) => `stroke-dasharray:${a}${o === undefined ? "" : `;stroke-dashoffset:${o}`}`;
// A sparkle bursts: a quarter turn while it swells and shrinks back. Filled accents may grow; strokes never do.
// A quarter turn leaves a four-pointed sparkle exactly as it was, so the end matches the rest.
const twinkle = `0%,22%{transform:rotate(0) scale(1)}36%{transform:rotate(45deg) scale(1.45)}54%,100%{transform:rotate(90deg) scale(1)}`;
// The box is pressed shut as the tape lands, hops with a tilt, comes down on its bottom corner and rocks to a stop.
const ship = `0%,100%{${(0, animation_redo_1.T)()}}36%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}42%{${(0, animation_redo_1.T)(0, .45)}}48%{${(0, animation_redo_1.T)(0, .2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.T)(0, -2.1, -8)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}70%{${(0, animation_redo_1.T)(0, 0, -6)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}79%{${(0, animation_redo_1.T)(0, 0, 4)}}88%{${(0, animation_redo_1.T)(0, 0, -1.5)}}95%{${(0, animation_redo_1.T)()}}`;
// The note is picked up with a tilt and slapped down on the counter: shared by the note and its seal.
const counter = `0%,100%{${(0, animation_redo_1.T)()}}8%{${(0, animation_redo_1.T)(0, .35)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}26%{${(0, animation_redo_1.T)(0, -1.6, -6)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}38%{${(0, animation_redo_1.T)(0, .5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.T)(0, -.25)}}54%{${(0, animation_redo_1.T)()}}`;
// The seal's ink: none at rest, a flash as the stamp lands, fading out. Declared at 0% too, or the fill would flip on early.
const ink = `0%,70%,100%{fill:currentColor;fill-opacity:0}74%{fill:currentColor;fill-opacity:.9}`;
// A scan corner closes in on the face (x, y point inward), locks, then springs back past its place.
const lock = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.SOFT)}}8%{${(0, animation_redo_1.P)(-.25 * x, -.25 * y)}}26%{${(0, animation_redo_1.P)(1.2 * x, 1.2 * y)}}48%{${(0, animation_redo_1.P)(1.15 * x, 1.15 * y)}}64%{${(0, animation_redo_1.P)(-.35 * x, -.35 * y)}}88%{${(0, animation_redo_1.P)()}}`; // runs with OUT: every move snaps
// A slide in a carousel is flicked left and springs back. `d` is how far it goes.
const flick = (d) => `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(.3 * d)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.T)(-d)}}66%{${(0, animation_redo_1.T)(.18 * d)}}82%{${(0, animation_redo_1.T)()}}`;
exports.SET08_MOTIONS = (0, animation_redo_1.soften)([
    // The grip joins the horn at both ends, so the two move as one piece about the hand that holds it.
    { name: "megaphone-02", label: "Promote", description: "Dips for a breath, swings up to shout and kicks twice with the blast, then comes back down.", duration: 1000, pathCount: 2, parts: [
            { paths: [0, 1], origin: "10px 16.5px", frames: `0%,100%{${(0, animation_redo_1.T)()}}14%{${(0, animation_redo_1.T)(0, 0, 4)}}38%{${(0, animation_redo_1.T)(0, 0, -9)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}45%{${(0, animation_redo_1.T)(-.7, .2, -9)}}53%{${(0, animation_redo_1.T)(.15, 0, -9)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.T)(-.45, .1, -9)}}68%{${(0, animation_redo_1.T)(0, 0, -9)}}90%{${(0, animation_redo_1.T)(0, 0, 1)}}` },
        ] },
    // The boom pivots on the point where it leaves the ear cup, so that joint never opens. The cups nod as it clicks in.
    { name: "headset", label: "Help", description: "The mic swings down out of the way, comes up to the mouth and clicks in; the headset nods.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 1, 2], frames: (0, animation_set06_1.bump)(52, .4) },
            { paths: [3], origin: "18.5px 18px", frames: `0%,100%{${(0, animation_redo_1.T)()}}18%{${(0, animation_redo_1.T)(0, 0, -10)}}52%{${(0, animation_redo_1.T)(0, 0, 14)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}58%{${(0, animation_redo_1.T)(0, .4, 10)}}70%{${(0, animation_redo_1.T)(0, 0, -2.5)}}86%{${(0, animation_redo_1.T)()}}` },
        ] },
    // One closed stroke, so it is never undrawn: it rocks on its point like shield-check, then a gap runs once round the rim.
    { name: "shield", label: "Admin", description: "Takes a knock and rocks back on its point, stands up straight, and a glint runs once round the rim.", duration: 1150, pathCount: 1, parts: [
            { paths: [0], trace: true, origin: "12px 20.3px", frames: (0, animation_redo_1.merge)(`0%,100%{${(0, animation_redo_1.R)()}}12%{${(0, animation_redo_1.R)(7)}}26%{${(0, animation_redo_1.R)(-4)}}38%{${(0, animation_redo_1.R)(2)}}48%{${(0, animation_redo_1.R)(-1)}}56%{${(0, animation_redo_1.R)()}}`, `0%,100%{${dash("1 0", 0)}}44%{${dash("1 0", 0)}}52%,78%{${dash(".9 .1")}}90%{${dash("1 0", -.998)}}`) },
        ] },
    // The mark is struck off and laid down again the way it is drawn: left stick, right stick, then the bar and the foot.
    { name: "app-store", label: "Apps", description: "The sticks are struck off and laid down again one at a time: left, right, then the bar across with the foot.", duration: 1150, pathCount: 6, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: (0, animation_set06_1.redraw)(4, 20, 26, 44) },
            { paths: [4], trace: true, frames: (0, animation_set06_1.redraw)(8, 24, 40, 58) },
            { paths: [2], trace: true, frames: (0, animation_set06_1.redraw)(12, 24, 56, 66) },
            { paths: [5, 3], trace: true, frames: (0, animation_set06_1.redraw)(6, 14, 66, 76) }, // the far end of the bar and the foot share one part to stay inside the size budget
        ] },
    // A swipe that travels through the carousel: the slide on the right is pulled first, the middle one follows, then the left.
    { name: "gallery-horizontal", label: "Banners", description: "Swiped along: each slide is flicked left a beat after the one before it, and all three spring back.", duration: 850, pathCount: 3, parts: [
            { paths: [2], frames: flick(1.2) },
            { paths: [0], delay: 70, frames: flick(1.7) },
            { paths: [1], delay: 140, frames: flick(1.2) },
        ] },
    // Set 08b, the Dodo sidebar (2026-10-14), redone the same day as small stories: a setup, an action and a payoff.
    // A spell: the wand winds back, whips forward, and the sparkles burst one after another, outward from the tip.
    { name: "magic-wand", label: "AI", description: "Winds back and whips forward; the sparkles burst one after another, rippling out from the tip.", duration: 1100, pathCount: 1, parts: [
            { paths: [0], origin: "4.35px 19.58px", frames: `0%,100%{${(0, animation_redo_1.R)()}}16%{${(0, animation_redo_1.R)(-16)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}28%{${(0, animation_redo_1.R)(12)}}40%{${(0, animation_redo_1.R)(-5)}}52%{${(0, animation_redo_1.R)(2)}}64%{${(0, animation_redo_1.R)()}}` },
            { paths: [], accent: [0], origin: "17.1px 6.83px", frames: twinkle },
            { paths: [], accent: [1], origin: "6.35px 6.08px", delay: 110, frames: twinkle },
            { paths: [], accent: [2], origin: "19.35px 18.08px", delay: 220, frames: twinkle },
        ] },
    // Packed and shipped: the tape is peeled off and zipped back across, the box is pressed shut, hops, and lands on its corner.
    { name: "package", label: "Products", description: "The tape is peeled off and zipped back across; the box hops, lands on its corner and rocks to a stop.", duration: 1300, pathCount: 4, parts: [
            { paths: [0, 1, 2], origin: "12px 20.51px", frames: ship },
            { paths: [3], trace: true, origin: "12px 20.51px", frames: (0, animation_redo_1.merge)(ship, (0, animation_set06_1.redraw)(4, 16, 22, 38)) },
        ] },
    // Paid: the note is picked up and slapped down on the counter, then the seal is stamped and the ink flashes.
    { name: "banknote", label: "Sales", description: "Picked up and slapped down on the counter, then the seal is stamped on it and the ink flashes.", duration: 1250, pathCount: 4, parts: [
            { paths: [0, 2, 3], frames: `${counter}68%{${(0, animation_redo_1.T)()}}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}74%{${(0, animation_redo_1.T)(0, .45)}}84%{${(0, animation_redo_1.T)(0, -.1)}}92%{${(0, animation_redo_1.T)()}}` },
            { paths: [1], frames: (0, animation_redo_1.merge)(`${counter}62%{${(0, animation_redo_1.T)(0, -1.3)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}70%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}74%{${(0, animation_redo_1.T)(0, .45)}}84%{${(0, animation_redo_1.T)(0, -.1)}}92%{${(0, animation_redo_1.T)()}}`, ink) },
        ] },
    // A coin is flipped out of the wallet, spins at the top, and drops back in; the wallet catches it with a thud.
    // The coin waits under the wallet's top edge, so the clip sits on that stroke's centre line.
    { name: "wallet", label: "Payouts", description: "A coin is flipped out of the wallet, spins at the top and drops back in; the wallet catches it with a thud.", duration: 1250, pathCount: 3, overflow: true, parts: [
            { paths: [0, 1, 2], frames: `0%,100%{${(0, animation_redo_1.Y)()}}8%{${(0, animation_redo_1.Y)(.45)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}16%{${(0, animation_redo_1.Y)(-.35)}}26%,64%{${(0, animation_redo_1.Y)()}}68%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}74%{${(0, animation_redo_1.Y)(.65)}}84%{${(0, animation_redo_1.Y)(-.15)}}93%{${(0, animation_redo_1.Y)()}}` },
            { paths: [], extra: motion_shapes_1.motionShapes.coin, hidden: true, clip: [-6, 4.25], origin: "12px 8.75px", frames: `0%{opacity:0;${(0, animation_redo_1.T)()}}9%{opacity:1;${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}36%{${(0, animation_redo_1.T)(0, -9.5, -200)}}46%{${(0, animation_redo_1.T)(0, -9.3, -320)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}66%{opacity:1;${(0, animation_redo_1.T)(0, 0, -360)}}67%,100%{opacity:0;${(0, animation_redo_1.T)(0, 0, -360)}}` },
        ] },
    // Crowned: it crouches, is tossed up with a full turn, and lands back on its seat with a bounce and a wobble.
    { name: "crown", label: "Plan", description: "Crouches, is tossed up with a full turn, and lands back on its seat with a bounce and a wobble.", duration: 1250, pathCount: 1, overflow: true, parts: [
            { paths: [0], frames: `0%{${(0, animation_redo_1.T)()}}10%{${(0, animation_redo_1.T)(0, .5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}32%{${(0, animation_redo_1.T)(0, -3, -250)}}48%{${(0, animation_redo_1.T)(0, .4, -360)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}57%{${(0, animation_redo_1.T)(0, -.6, -356)}}66%{${(0, animation_redo_1.T)(0, 0, -363)}}76%{${(0, animation_redo_1.T)(0, 0, -358.5)}}86%,100%{${(0, animation_redo_1.T)(0, 0, -360)}}` },
        ] },
    // Face ID: the corners close in and lock while the person sways left and right to be read; recognised, they hop and the frame lets go.
    { name: "user-scan", label: "Verification", description: "The corners close in and lock on while the person sways to be read; recognised, they hop and the frame springs open.", duration: 1350, pathCount: 6, parts: [
            { paths: [0], easing: animation_redo_1.OUT, frames: lock(1, 1) },
            { paths: [1], easing: animation_redo_1.OUT, frames: lock(-1, 1) },
            { paths: [2], easing: animation_redo_1.OUT, frames: lock(-1, -1) },
            { paths: [3], easing: animation_redo_1.OUT, frames: lock(1, -1) },
            { paths: [4, 5], frames: `0%,100%{${(0, animation_redo_1.P)()}}14%{${(0, animation_redo_1.P)()}}28%{${(0, animation_redo_1.P)(-.5, 0)}}40%{${(0, animation_redo_1.P)(.45, 0)}}48%{${(0, animation_redo_1.P)(0, .3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.P)(0, -1.2)}}72%{${(0, animation_redo_1.P)(0, .2)}}82%{${(0, animation_redo_1.P)()}}` }, // head and shoulders touch, so the person moves as one
        ] },
]);
