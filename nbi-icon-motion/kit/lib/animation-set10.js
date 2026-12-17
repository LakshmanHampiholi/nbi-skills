"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET10_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
// Lines that end on the right pull in from their left end and shoot back out.
const barR = `0%,100%{stroke-dashoffset:0}30%{stroke-dashoffset:-.45${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{stroke-dashoffset:0}`;
const dart = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-.8 * x, -.8 * y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(1.4 * x, 1.4 * y)}}70%{${(0, animation_redo_1.P)(-.25 * x, -.25 * y)}}86%{${(0, animation_redo_1.P)()}}`;
const hop = `0%,100%{${(0, animation_redo_1.Y)()}}14%{${(0, animation_redo_1.Y)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}36%{${(0, animation_redo_1.Y)(-1.3)}}56%{${(0, animation_redo_1.Y)(.2)}}70%{${(0, animation_redo_1.Y)()}}`;
// Steam leaves the cup: the wisp draws up and away, then a new one rises from the bottom.
const steam = `0%,100%{opacity:1;stroke-dashoffset:0;${(0, animation_redo_1.Y)()}}10%{stroke-dashoffset:0;${(0, animation_redo_1.Y)()}}42%{opacity:1;stroke-dashoffset:.998;${(0, animation_redo_1.Y)(-1.4)}}43%,47%{opacity:0;stroke-dashoffset:-.998;${(0, animation_redo_1.Y)()}}48%{opacity:1;stroke-dashoffset:-.998${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}80%{stroke-dashoffset:0}`;
exports.SET10_MOTIONS = (0, animation_redo_1.soften)([
    { name: "align-right", label: "Align right", description: "Each line pulls in from the left and shoots back out, top to bottom.", duration: 700, pathCount: 3, parts: [0, 1, 2].map(i => ({ paths: [i], trace: true, delay: i * 70, frames: barR })) },
    // Row by row: the tick is signed again and its line pulls in and shoots back.
    // The ticks are signed again together (one part keeps it inside the size budget); the lines then pull in row by row.
    { name: "list-check", label: "Checklist", description: "The ticks are signed again, then each line pulls in and shoots back.", duration: 900, pathCount: 6, parts: [
            { paths: [0, 2, 4], trace: true, frames: (0, animation_set06_1.redraw)(4, 18, 24, 50) },
            ...[1, 3, 5].map((p, k) => ({ paths: [p], trace: true, delay: 120 + k * 90, frames: animation_set06_1.bar })),
        ] },
    { name: "underline", label: "Underline", description: "The line under the letter is drawn again, left to right.", duration: 800, pathCount: 2, parts: [
            { paths: [0], frames: (0, animation_set06_1.bump)(46, .4) },
            { paths: [1], trace: true, frames: (0, animation_set06_1.redraw)(4, 20, 26, 52) },
        ] },
    { name: "strikethrough", label: "Strikethrough", description: "The strike is drawn through the letter again.", duration: 800, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: (0, animation_set06_1.redraw)(4, 20, 26, 52) },
        ] },
    // The bars slide apart so the letter leans further, then spring back. The stem's ends stay on the bars.
    { name: "italic", label: "Italic", description: "The bars slide apart so the letter leans further, then spring back.", duration: 800, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(-.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(1.3)}}66%{${(0, animation_redo_1.P)(-.25)}}84%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(-1.3)}}66%{${(0, animation_redo_1.P)(.25)}}84%{${(0, animation_redo_1.P)()}}` },
            { paths: [2] },
        ] },
    { name: "bold", label: "Bold", description: "A firm tap, twice.", duration: 700, pathCount: 3, parts: [
            { paths: [0, 1, 2], frames: `0%,100%{${(0, animation_redo_1.Y)()}}18%{${(0, animation_redo_1.Y)(.7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}36%{${(0, animation_redo_1.Y)()}}52%{${(0, animation_redo_1.Y)(.45)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}70%{${(0, animation_redo_1.Y)()}}` },
        ] },
    // The two marks hop in turn, opening the quote.
    { name: "quote", label: "Quote", description: "The two marks hop in turn.", duration: 800, pathCount: 4, parts: [
            { paths: [0, 1], frames: hop },
            { paths: [2, 3], delay: 110, frames: hop },
        ] },
    // A four-way mark: a quarter turn leaves it as it was.
    // The globe turns: its meridian and equator spin half a turn about the centre, so their ends stay on the rim.
    { name: "globe", label: "Globe", description: "The globe turns half a round and settles.", duration: 1100, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1, 2], frames: `0%{${(0, animation_redo_1.R)()}}16%{${(0, animation_redo_1.R)(-14)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.R)(192)}}78%{${(0, animation_redo_1.R)(176)}}100%{${(0, animation_redo_1.R)(180)}}` },
        ] },
    { name: "brain", label: "Brain", description: "A thought: the fold is drawn again and the brain gives a little lift.", duration: 1000, pathCount: 2, parts: [
            { paths: [0], frames: (0, animation_set06_1.bump)(50, -.5) },
            { paths: [1], trace: true, frames: (0, animation_redo_1.merge)((0, animation_set06_1.bump)(50, -.5), (0, animation_set06_1.redraw)(4, 22, 28, 60)) }, // the fold rides along with the lift
        ] },
    { name: "coffee", label: "Coffee", description: "Steam curls up off the cup, one wisp after the other.", duration: 1300, pathCount: 5, parts: [
            { paths: [0, 1, 2] },
            { paths: [3], trace: true, frames: steam },
            { paths: [4], trace: true, delay: 180, frames: steam },
        ] },
    { name: "plane", label: "Plane", description: "Takes off: it dips, climbs with its nose up and glides back.", duration: 1200, pathCount: 1, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.T)()}}14%{${(0, animation_redo_1.T)(-.5, .5, 3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.T)(1.6, -1.6, -6)}}64%{${(0, animation_redo_1.T)(1.1, -1.1, -3)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}86%{${(0, animation_redo_1.T)(-.2, .2, 1)}}96%{${(0, animation_redo_1.T)()}}` },
        ] },
    { name: "arrow-down-left", label: "Down left", description: "Darts down and to the left and springs back.", duration: 750, pathCount: 2, parts: [
            { paths: [0, 1], frames: dart(-.7, .7) },
        ] },
    // Picked up by the handle: it lifts, swings and is set down.
    { name: "shopping-bag", label: "Bag", description: "Picked up by the handle: it lifts, swings and is set down.", duration: 1100, pathCount: 2, parts: [
            { paths: [0, 1], origin: "12px 3px", frames: `0%,100%{${(0, animation_redo_1.T)()}}14%{${(0, animation_redo_1.T)(0, .3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}34%{${(0, animation_redo_1.T)(0, -1, 6)}}52%{${(0, animation_redo_1.T)(0, -1, -5)}}68%{${(0, animation_redo_1.T)(0, -.5, 2.5)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}84%{${(0, animation_redo_1.T)(0, .2)}}94%{${(0, animation_redo_1.T)()}}` },
        ] },
    // The code brackets part, then snap back together.
    { name: "file-code", label: "Code file", description: "The brackets part and snap back together.", duration: 800, pathCount: 4, parts: [
            { paths: [0, 1] },
            { paths: [2], frames: `0%,100%{${(0, animation_redo_1.P)()}}18%{${(0, animation_redo_1.P)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(-.7)}}64%{${(0, animation_redo_1.P)(.15)}}82%{${(0, animation_redo_1.P)()}}` },
            { paths: [3], frames: `0%,100%{${(0, animation_redo_1.P)()}}18%{${(0, animation_redo_1.P)(-.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(.7)}}64%{${(0, animation_redo_1.P)(-.15)}}82%{${(0, animation_redo_1.P)()}}` },
        ] },
    // The camera pans: a look to one side, then the other, and back.
    { name: "video", label: "Video", description: "The camera pans to one side, then the other, and settles.", duration: 1000, pathCount: 2, parts: [
            { paths: [0, 1], origin: "11px 12px", frames: `0%,100%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(-7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.R)(8)}}62%{${(0, animation_redo_1.R)(-4)}}80%{${(0, animation_redo_1.R)(1.5)}}92%{${(0, animation_redo_1.R)()}}` },
        ] },
    // The two arrows trade places a little as they dart ahead, one after the other.
    { name: "shuffle", label: "Shuffle", description: "Both arrows dart ahead, one after the other, and trade places a little.", duration: 800, pathCount: 4, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-.6, 0)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(1.2, .5)}}70%{${(0, animation_redo_1.P)(-.2)}}86%{${(0, animation_redo_1.P)()}}` },
            { paths: [2, 3], delay: 90, frames: `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-.6, 0)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(1.2, -.5)}}70%{${(0, animation_redo_1.P)(-.2)}}86%{${(0, animation_redo_1.P)()}}` },
        ] },
]);
