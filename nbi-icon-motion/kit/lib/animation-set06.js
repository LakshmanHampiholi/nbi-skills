"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET06_MOTIONS = exports.bar = exports.bump = exports.tile = exports.quarter = exports.redraw = void 0;
const animation_redo_1 = require("./animation-redo");
const motion_shapes_1 = require("./motion-shapes");
// A stroke leaves along its own path and a fresh one draws in from the start. Only for a detail; the icon is never left empty.
const redraw = (out0, out1, in0, in1) => `0%,100%{opacity:1;stroke-dashoffset:0}${out0}%{stroke-dashoffset:0}${out1}%{opacity:1;stroke-dashoffset:-.998}${out1 + 1}%{opacity:0;stroke-dashoffset:-.998}${in0 - 1}%{opacity:0;stroke-dashoffset:.998}${in0}%{opacity:1;stroke-dashoffset:.998${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}${in1}%{stroke-dashoffset:0}`;
exports.redraw = redraw;
// A quarter turn that looks like the rest pose again: wind back, turn, overshoot, settle.
exports.quarter = `0%{${(0, animation_redo_1.R)()}}18%{${(0, animation_redo_1.R)(-14)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.R)(100)}}78%{${(0, animation_redo_1.R)(86)}}100%{${(0, animation_redo_1.R)(90)}}`;
// Dashboard tile: a hop outward along (x, y) and back.
const tile = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(-.2 * x, -.2 * y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}42%{${(0, animation_redo_1.P)(.8 * x, .8 * y)}}64%{${(0, animation_redo_1.P)(-.15 * x, -.15 * y)}}80%{${(0, animation_redo_1.P)()}}`;
exports.tile = tile;
const card = `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(-1, 0, 2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.T)(1.3, 0, -4)}}64%{${(0, animation_redo_1.T)(1, 0, -3)}}86%{${(0, animation_redo_1.T)(-.2, 0, .5)}}94%{${(0, animation_redo_1.T)()}}`;
const bump = (at, d) => `0%,100%{${(0, animation_redo_1.Y)()}}${at}%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}${at + 6}%{${(0, animation_redo_1.Y)(d)}}${at + 18}%{${(0, animation_redo_1.Y)()}}`;
exports.bump = bump;
const stream = (0, exports.redraw)(8, 34, 37, 64), led = `0%,100%{${(0, animation_redo_1.Y)()}}10%{${(0, animation_redo_1.Y)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}30%{${(0, animation_redo_1.Y)(-.9)}}46%{${(0, animation_redo_1.Y)(.2)}}58%{${(0, animation_redo_1.Y)()}}`;
exports.bar = `0%,100%{stroke-dashoffset:0}30%{stroke-dashoffset:.45${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{stroke-dashoffset:0}`;
// Sliders: the knob slides, the track behind it shortens and a hidden length of track is drawn in on the other side.
// The hidden length starts as a dot sitting on the end of the fixed track, so switching it on shows nothing.
const X = (x) => `transform:translateX(${x}px)`;
const slide = (a, b) => `0%,100%{${a}}40%,62%{${b}}`;
const sliderExt = slide("opacity:1;stroke-dashoffset:.998", "stroke-dashoffset:0");
exports.SET06_MOTIONS = (0, animation_redo_1.soften)([
    { name: "dashboard", label: "Dashboard", description: "The four tiles pop outward one after another, clockwise, and click back into the grid.", duration: 800, pathCount: 4, parts: [
            { paths: [0], frames: (0, exports.tile)(-1, -1) }, { paths: [2], delay: 80, frames: (0, exports.tile)(1, -1) }, { paths: [3], delay: 160, frames: (0, exports.tile)(1, 1) }, { paths: [1], delay: 240, frames: (0, exports.tile)(-1, 1) },
        ] },
    { name: "filter", label: "Filters", description: "Something pours in under the rim, spreads across the bowl and drains down to the neck; the funnel gives a small gulp.", duration: 1150, pathCount: 1, parts: [
            { paths: [0], frames: (0, exports.bump)(66, .5) },
            { paths: [], extra: motion_shapes_1.motionShapes.funnelLevel, hidden: true, trace: true, clip: [4.28, 24], frames: `0%,100%{opacity:0;${(0, animation_redo_1.Y)(-4.3)};stroke-dasharray:.55 2;stroke-dashoffset:-.225}2%{opacity:1}22%{${(0, animation_redo_1.Y)(-.4)};stroke-dasharray:.95 2;stroke-dashoffset:-.025}32%{${(0, animation_redo_1.Y)()};stroke-dasharray:1 2;stroke-dashoffset:0}62%{${(0, animation_redo_1.Y)(3)};stroke-dasharray:.43 2;stroke-dashoffset:-.285}72%{opacity:1;${(0, animation_redo_1.Y)(3.7)};stroke-dasharray:.02 2;stroke-dashoffset:-.49}73%{opacity:0}` },
        ] },
    { name: "sort", label: "Sort", description: "The two arrows pull back, then shoot apart, up and down, and settle; the second follows a beat behind.", duration: 850, pathCount: 4, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}20%{${(0, animation_redo_1.Y)(.8)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.Y)(-1.4)}}68%{${(0, animation_redo_1.Y)(.25)}}84%{${(0, animation_redo_1.Y)()}}` },
            { paths: [2, 3], delay: 80, frames: `0%,100%{${(0, animation_redo_1.Y)()}}20%{${(0, animation_redo_1.Y)(-.8)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.Y)(1.4)}}68%{${(0, animation_redo_1.Y)(-.25)}}84%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "edit", label: "Edit", description: "The pencil writes a short line across the page, then whisks back and takes the line with it.", duration: 1100, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [], extra: motion_shapes_1.motionShapes.editLine, hidden: true, trace: true, frames: `0%,100%{opacity:0;stroke-dashoffset:.998}8%{opacity:0;stroke-dashoffset:.998}9%{opacity:1}20%{stroke-dashoffset:.758}32%{stroke-dashoffset:.394}44%,54%{stroke-dashoffset:.03${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}82%{opacity:1;stroke-dashoffset:.998}83%{opacity:0}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}8%{${(0, animation_redo_1.P)(-.4, .15)}}20%{${(0, animation_redo_1.P)(.8, -.35)}}32%{${(0, animation_redo_1.P)(2, .25)}}44%,54%{${(0, animation_redo_1.P)(3.2)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}82%{${(0, animation_redo_1.P)(-.15)}}92%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "bookmark", label: "Saved", description: "The ribbon lifts, drops into place with a flush of colour, and settles.", duration: 900, pathCount: 1, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()};fill:currentColor;fill-opacity:0}22%{${(0, animation_redo_1.Y)(-1.8)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}46%{${(0, animation_redo_1.Y)(.7)};fill-opacity:0${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}58%{${(0, animation_redo_1.Y)(-.3)};fill-opacity:.28}72%{${(0, animation_redo_1.Y)()}}92%{fill-opacity:0}` },
        ] },
    { name: "credit-card", label: "Billing", description: "The card is swiped: it pulls back, slides through with a tilt, and its detail line is read again.", duration: 1000, pathCount: 3, parts: [
            { paths: [0, 1], frames: card },
            { paths: [2], trace: true, frames: (0, animation_redo_1.merge)(card, (0, exports.redraw)(38, 52, 55, 74)) },
        ] },
    { name: "gauge", label: "Usage", description: "The needle drops to empty, sweeps up past its mark and settles back.", duration: 1100, pathCount: 3, parts: [
            { paths: [0, 2] },
            { paths: [1], origin: "12px 14.25px", frames: `0%,100%{${(0, animation_redo_1.R)()}}10%{${(0, animation_redo_1.R)(6)}}36%{${(0, animation_redo_1.R)(-100)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}66%{${(0, animation_redo_1.R)(24)}}80%{${(0, animation_redo_1.R)(-7)}}92%{${(0, animation_redo_1.R)()}}` },
        ] },
    { name: "shopping-cart", label: "Orders", description: "The cart rocks back, rolls forward with its nose up, brakes, and rolls home.", duration: 950, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], origin: "13px 20px", frames: `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(-.9, 0, 1.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.T)(1.7, 0, -4)}}60%{${(0, animation_redo_1.T)(1.8, 0, 2.5)}}78%{${(0, animation_redo_1.T)(-.2, 0, -.5)}}90%{${(0, animation_redo_1.T)()}}` },
        ] },
    { name: "user-01", label: "Account", description: "The head pops up as if looking over, the shoulders shrug after it, and both settle.", duration: 900, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()}}16%{${(0, animation_redo_1.Y)(.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}42%{${(0, animation_redo_1.Y)(-1.3)}}62%{${(0, animation_redo_1.Y)(.3)}}78%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1], delay: 70, frames: `0%,100%{${(0, animation_redo_1.Y)()}}16%{${(0, animation_redo_1.Y)(.3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.Y)(-.9)}}64%{${(0, animation_redo_1.Y)(.2)}}80%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "chart-pie", label: "Reports", description: "A slice is pulled out for a closer look and slotted back; the pie leans away and returns.", duration: 950, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(.15, -.15)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(-.35, .35)}}78%{${(0, animation_redo_1.P)(.1, -.1)}}90%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(-.4, .4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.P)(.95, -.95)}}60%{${(0, animation_redo_1.P)(.8, -.8)}}78%{${(0, animation_redo_1.P)(-.15, .15)}}90%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "chart-line", label: "Performance", description: "The line runs off the end of the chart and a fresh one draws in from the left.", duration: 1000, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: (0, exports.redraw)(6, 34, 37, 80) },
        ] },
    { name: "database", label: "Data", description: "The middle ring rides up and down the cylinder like a level being checked, and settles.", duration: 1050, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3] },
            { paths: [4], frames: `0%,100%{${(0, animation_redo_1.Y)()}}14%{${(0, animation_redo_1.Y)(.5)}}42%{${(0, animation_redo_1.Y)(-2.4)}}66%{${(0, animation_redo_1.Y)(2.2)}}84%{${(0, animation_redo_1.Y)(-.3)}}94%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "server", label: "Servers", description: "Data runs through the two racks one after the other: each line streams across and its light jumps.", duration: 900, pathCount: 6, parts: [
            { paths: [0, 1] },
            { paths: [4], trace: true, frames: stream }, { paths: [2], frames: led },
            { paths: [5], trace: true, delay: 180, frames: stream }, { paths: [3], delay: 180, frames: led },
        ] },
    { name: "moon", label: "Dark mode", description: "The moon rocks back like a cradle, swings through, and comes to rest.", duration: 1000, pathCount: 1, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.R)()}}26%{${(0, animation_redo_1.R)(-26)}}52%{${(0, animation_redo_1.R)(12)}}72%{${(0, animation_redo_1.R)(-5)}}88%{${(0, animation_redo_1.R)(2)}}` },
        ] },
    { name: "menu", label: "Menu", description: "Each line pulls in from the right and shoots back out, top to bottom.", duration: 700, pathCount: 3, parts: [
            { paths: [0], trace: true, frames: exports.bar }, { paths: [1], trace: true, delay: 70, frames: exports.bar }, { paths: [2], trace: true, delay: 140, frames: exports.bar },
        ] },
    { name: "zap", label: "Automations", description: "A spark races once round the outline, the bolt flashes, and the charge fades.", duration: 950, pathCount: 1, parts: [
            { paths: [0], trace: true, frames: `0%,100%{stroke-dasharray:1 0;stroke-dashoffset:0;fill:currentColor;fill-opacity:0}10%,42%{stroke-dasharray:.82 .18}52%{stroke-dasharray:1 0;stroke-dashoffset:-.998;fill-opacity:0${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}58%{fill-opacity:.9}92%{fill-opacity:0}` },
        ] },
    { name: "activity", label: "Activity", description: "A sweep runs along the trace like a heart monitor, wiping the line and drawing it fresh behind.", duration: 1000, pathCount: 1, parts: [
            { paths: [0], trace: true, easing: "cubic-bezier(.4,0,.6,1)", frames: "0%{stroke-dasharray:1.35 .35;stroke-dashoffset:1.7}100%{stroke-dasharray:1.35 .35;stroke-dashoffset:.35}" },
        ] },
    { name: "file-text", label: "Documents", description: "Backspace, backspace: the two lines of text are wiped, then typed back in, top line first.", duration: 1050, pathCount: 4, parts: [
            { paths: [0, 1] },
            { paths: [2], trace: true, frames: (0, animation_redo_1.typed)(16, 28, 40, 56) },
            { paths: [3], trace: true, frames: (0, animation_redo_1.typed)(6, 16, 58, 72) },
        ] },
    { name: "clipboard-check", label: "Tasks", description: "The tick slips off and is signed again with a flourish; the board gives a nod.", duration: 1000, pathCount: 3, parts: [
            { paths: [0, 1], frames: (0, exports.bump)(60, .5) },
            { paths: [2], trace: true, frames: (0, animation_redo_1.merge)((0, exports.bump)(60, .5), (0, exports.redraw)(6, 26, 29, 58)) },
        ] },
    { name: "archive", label: "Archive", description: "The lid tips open on its corner, the old label slides away, and the lid drops shut on a fresh one.", duration: 1100, pathCount: 3, parts: [
            { paths: [1], frames: (0, exports.bump)(70, .6) },
            { paths: [0], origin: "5px 8.5px", frames: `0%,100%{${(0, animation_redo_1.T)()}}8%{${(0, animation_redo_1.T)(0, .4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}32%{${(0, animation_redo_1.T)(0, 0, -8)}}42%{${(0, animation_redo_1.T)(0, 0, -6.5)}}50%,58%{${(0, animation_redo_1.T)(0, 0, -7)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}70%{${(0, animation_redo_1.T)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}76%{${(0, animation_redo_1.T)(0, .6)}}88%{${(0, animation_redo_1.T)()}}` },
            { paths: [2], trace: true, frames: (0, animation_redo_1.merge)((0, exports.bump)(70, .6), (0, exports.redraw)(30, 46, 49, 66)) },
        ] },
    { name: "info", label: "Info", description: "The dot bounces twice on its stem like a ball, and the stem dips under each landing.", duration: 950, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [2], frames: `0%,100%{${(0, animation_redo_1.Y)()}}12%{${(0, animation_redo_1.Y)(.25)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}32%{${(0, animation_redo_1.Y)(-1.6)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}48%{${(0, animation_redo_1.Y)(.2)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{${(0, animation_redo_1.Y)(-.8)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}74%{${(0, animation_redo_1.Y)(.15)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}84%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}46%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}52%{${(0, animation_redo_1.Y)(.5)}}62%,72%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}77%{${(0, animation_redo_1.Y)(.3)}}86%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "toggle-left", label: "Toggle", description: "The knob flicks across to on, holds with a flush of colour, and flicks back.", duration: 1100, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()};fill:currentColor;fill-opacity:0}8%{${(0, animation_redo_1.P)(-.3)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}32%{${(0, animation_redo_1.P)(7.3)};fill-opacity:0}40%{${(0, animation_redo_1.P)(7)}}44%{fill-opacity:.3}60%{${(0, animation_redo_1.P)(7)};fill-opacity:.3${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}84%{${(0, animation_redo_1.P)(-.3)};fill-opacity:0}92%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "sliders-horizontal", label: "Preferences", description: "The two knobs slide toward each other along their tracks, hold, and slide back.", duration: 1000, pathCount: 6, parts: [
            { paths: [1, 2] },
            { paths: [0], trace: true, frames: slide("stroke-dashoffset:0", "stroke-dashoffset:.37") },
            { paths: [], extra: motion_shapes_1.motionShapes.sliderTop, hidden: true, trace: true, frames: sliderExt },
            { paths: [4], frames: slide(X(0), X(-3.5)) },
            { paths: [3], trace: true, delay: 90, frames: slide("stroke-dashoffset:0", "stroke-dashoffset:-.37") },
            { paths: [], extra: motion_shapes_1.motionShapes.sliderBottom, hidden: true, trace: true, delay: 90, frames: sliderExt },
            { paths: [5], delay: 90, frames: slide(X(0), X(3.5)) },
        ] },
]);
