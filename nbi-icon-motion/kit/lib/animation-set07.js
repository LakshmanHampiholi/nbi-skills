"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET07_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
const others = (n, used) => Array.from({ length: n }, (_, i) => i).filter(i => !used.includes(i));
// Pull back, dart along (x, y), overshoot home. For a free-standing arrow or mark.
const dart = (x, y, back = .8, go = 1.4) => `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-back * x, -back * y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(go * x, go * y)}}70%{${(0, animation_redo_1.P)(-.25 * x, -.25 * y)}}86%{${(0, animation_redo_1.P)()}}`;
// Two taps in one direction: a hint, not a journey.
const tap = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}24%{${(0, animation_redo_1.P)(x, y)}}46%{${(0, animation_redo_1.P)()}}64%{${(0, animation_redo_1.P)(.55 * x, .55 * y)}}82%{${(0, animation_redo_1.P)()}}`;
// The whole icon nods once the mark has clicked in.
const nod = (0, animation_set06_1.bump)(58, .4);
// A mark turns to a pose that looks like rest again (90 for a plus or x, 180 for a minus), then nods with its base.
const half = `0%{${(0, animation_redo_1.R)()}}18%{${(0, animation_redo_1.R)(-16)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{${(0, animation_redo_1.R)(192)}}80%{${(0, animation_redo_1.R)(176)}}100%{${(0, animation_redo_1.R)(180)}}`;
const hopDot = (h) => `0%,100%{${(0, animation_redo_1.Y)()}}28%{${(0, animation_redo_1.Y)(-h)}}52%{${(0, animation_redo_1.Y)(.4)}}68%{${(0, animation_redo_1.Y)()}}`;
const buzz = (a) => `0%,100%{${(0, animation_redo_1.R)()}}10%{${(0, animation_redo_1.R)(-a)}}22%{${(0, animation_redo_1.R)(a)}}34%{${(0, animation_redo_1.R)(-.85 * a)}}46%{${(0, animation_redo_1.R)(.7 * a)}}58%{${(0, animation_redo_1.R)(-.4 * a)}}70%{${(0, animation_redo_1.R)(.25 * a)}}82%{${(0, animation_redo_1.R)()}}`;
// A line that is centred pulls in from both ends.
const barC = `0%,100%{stroke-dasharray:1 3;stroke-dashoffset:0}30%{stroke-dasharray:.5 3;stroke-dashoffset:-.25${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{stroke-dasharray:1 3;stroke-dashoffset:0}`;
// A chart bar drops to a stub and grows back.
const grow = `0%,100%{stroke-dashoffset:0}28%{stroke-dashoffset:.7${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{stroke-dashoffset:0}`;
// A gap opens, travels once round a ring and closes. dir 1 runs with the path, -1 against it.
const lap = (dir) => `0%,100%{stroke-dasharray:1 0;stroke-dashoffset:0}10%,46%{stroke-dasharray:.85 .15}58%{stroke-dasharray:1 0;stroke-dashoffset:${-.998 * dir}}`;
// A short gap sweeps along an open stroke from its start to its end; the stroke is never gone. Runs between a% and b%.
const sweep = (a, b) => `0%,${a}%{stroke-dasharray:1.3 .3;stroke-dashoffset:1.6}${b}%,100%{stroke-dasharray:1.3 .3;stroke-dashoffset:.3}`;
const press = (a, b) => `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(a)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.P)(b)}}58%,66%{${(0, animation_redo_1.P)(.92 * b)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}88%{${(0, animation_redo_1.P)(-.25 * a)}}96%{${(0, animation_redo_1.P)()}}`;
// Builders for the families.
const ticked = (name, label, description, n, tick) => ({ name, label, description, duration: 950, pathCount: n, parts: [{ paths: others(n, [tick]), frames: nod }, { paths: [tick], trace: true, frames: (0, animation_redo_1.merge)(nod, (0, animation_set06_1.redraw)(6, 26, 29, 56)) }] });
const darted = (name, label, description, n, x, y) => ({ name, label, description, duration: 750, pathCount: n, parts: [{ paths: others(n, []), frames: dart(x, y) }] });
const lined = (name, label, description, n, frames, step = 70) => ({ name, label, description, duration: 700, pathCount: n, parts: others(n, []).map((i, k) => ({ paths: [i], trace: true, delay: k * step, frames })) });
const PLUS = "The plus turns a quarter and clicks in; the whole icon gives a nod.", TICK = "The tick slips off and is signed again; the icon nods when it lands.", CROSS = "The cross turns a quarter and clicks in; the icon gives a nod.", MINUS = "The minus flips end over end and clicks in; the icon gives a nod.";
exports.SET07_MOTIONS = (0, animation_redo_1.soften)([
    // Arrows
    darted("arrow-right", "Next", "Pulls back, darts right and springs home.", 2, 1, 0),
    darted("arrow-left", "Back", "Pulls back, darts left and springs home.", 2, -1, 0),
    darted("arrow-up", "Up", "Crouches, darts up and springs home.", 2, 0, -1),
    darted("arrow-down", "Down", "Lifts, darts down and springs home.", 2, 0, 1),
    darted("arrow-up-right", "Open link", "Pulls back down its own line, darts out to the corner and springs home.", 2, .7, -.7),
    { name: "chevron-down", label: "Dropdown", description: "Two taps downward: there is more below.", duration: 750, pathCount: 1, parts: [{ paths: [0], frames: tap(0, 1.3) }] },
    { name: "chevron-right", label: "Go", description: "Two taps to the right: this way.", duration: 750, pathCount: 1, parts: [{ paths: [0], frames: tap(1.3, 0) }] },
    { name: "chevrons-up-down", label: "Select", description: "The two chevrons squeeze together, spring apart and settle.", duration: 800, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()}}20%{${(0, animation_redo_1.Y)(.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.Y)(-1.2)}}68%{${(0, animation_redo_1.Y)(.2)}}84%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}20%{${(0, animation_redo_1.Y)(-.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.Y)(1.2)}}68%{${(0, animation_redo_1.Y)(-.2)}}84%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "undo", label: "Undo", description: "Leans forward, swings back round the curve and settles.", duration: 850, pathCount: 2, parts: [{ paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(8)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.R)(-34)}}68%{${(0, animation_redo_1.R)(6)}}84%{${(0, animation_redo_1.R)()}}` }] },
    { name: "redo", label: "Redo", description: "Leans back, swings forward round the curve and settles.", duration: 850, pathCount: 2, parts: [{ paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(-8)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.R)(34)}}68%{${(0, animation_redo_1.R)(-6)}}84%{${(0, animation_redo_1.R)()}}` }] },
    { name: "rotate-cw", label: "Rotate right", description: "Winds back, makes one full turn clockwise and settles just past the mark.", duration: 1000, pathCount: 2, overflow: true, parts: [{ paths: [0, 1], frames: `0%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(-24)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}78%{${(0, animation_redo_1.R)(372)}}100%{${(0, animation_redo_1.R)(360)}}` }] },
    { name: "rotate-ccw", label: "Rotate left", description: "Winds forward, makes one full turn anticlockwise and settles just past the mark.", duration: 1000, pathCount: 2, overflow: true, parts: [{ paths: [0, 1], frames: `0%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(24)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}78%{${(0, animation_redo_1.R)(-372)}}100%{${(0, animation_redo_1.R)(-360)}}` }] },
    { name: "arrows-left-right", label: "Transfer", description: "The two arrows dart past each other, one right, one left, and spring home.", duration: 800, pathCount: 4, parts: [{ paths: [0, 1], frames: dart(1, 0) }, { paths: [2, 3], delay: 80, frames: dart(-1, 0) }] },
    { name: "repeat", label: "Repeat", description: "Winds back and turns half way round: the two arrows trade places and it is the same sign again.", duration: 950, pathCount: 4, parts: [{ paths: [0, 1, 2, 3], frames: half }] },
    { name: "minimize", label: "Collapse", description: "The two arrows ease apart, then drive in toward the centre and settle.", duration: 850, pathCount: 4, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(.7, -.7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(-1.2, 1.2)}}70%{${(0, animation_redo_1.P)(.2, -.2)}}84%{${(0, animation_redo_1.P)()}}` },
            { paths: [2, 3], frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(-.7, .7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(1.2, -1.2)}}70%{${(0, animation_redo_1.P)(-.2, .2)}}84%{${(0, animation_redo_1.P)()}}` },
        ] },
    // Marks in a ring or a box
    { name: "close", label: "Close", description: "Winds back, turns a quarter and settles: the same cross, freshly clicked.", duration: 800, pathCount: 2, parts: [{ paths: [0, 1], frames: animation_set06_1.quarter }] },
    { name: "alert-circle", label: "Alert", description: "The exclamation mark shakes from side to side, like a form saying no, and comes to rest.", duration: 800, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1, 2], frames: `0%,100%{${(0, animation_redo_1.P)()}}14%{${(0, animation_redo_1.P)(-1.2)}}30%{${(0, animation_redo_1.P)(1.2)}}46%{${(0, animation_redo_1.P)(-.8)}}62%{${(0, animation_redo_1.P)(.8)}}78%{${(0, animation_redo_1.P)(-.3)}}90%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "pause-circle", label: "Pause", description: "The two bars hop one after the other, like a meter catching the last beat.", duration: 750, pathCount: 3, parts: [
            { paths: [0] }, { paths: [1], frames: hopDot(1.3) }, { paths: [2], delay: 130, frames: hopDot(1.3) },
        ] },
    ticked("check-square", "Done", TICK, 2, 1),
    { name: "play-square", label: "Play media", description: "The triangle pulls back, kicks forward and springs home.", duration: 750, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: dart(1, 0, .6, 1.2) }] },
    { name: "play", label: "Play", description: "Pulls back, kicks forward and springs home.", duration: 750, pathCount: 1, parts: [{ paths: [0], frames: dart(1, 0, .7, 1.3) }] },
    { name: "check", label: "Confirm", description: "The long stroke pulls back to the elbow and snaps out again, and the tick lands with a nod.", duration: 850, pathCount: 1, parts: [
            { paths: [0], trace: true, frames: (0, animation_redo_1.merge)(nod, `0%,100%{stroke-dashoffset:0}26%{stroke-dashoffset:.62${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}56%{stroke-dashoffset:0}`) },
        ] },
    // Plus badges
    // Tick badges
    ticked("file-check", "Approved file", TICK, 3, 2),
    ticked("folder-check", "Synced folder", TICK, 2, 1),
    ticked("bookmark-check", "Saved", TICK, 2, 1),
    ticked("calendar-check", "Scheduled", TICK, 5, 4),
    ticked("user-check", "Verified user", TICK, 3, 2),
    ticked("message-check", "Delivered", TICK, 2, 1),
    ticked("credit-card-check", "Paid", TICK, 3, 2),
    ticked("badge-check", "Verified", TICK, 2, 1),
    ticked("monitor-check", "System OK", TICK, 4, 3),
    ticked("bell-check", "All caught up", TICK, 3, 2),
    // Cross and minus badges
    // Text and layout
    lined("align-left", "Align left", "Each line pulls in from the right and shoots back out, top to bottom.", 3, animation_set06_1.bar),
    lined("align-center", "Align centre", "Each line pulls in from both ends and springs back out, top to bottom.", 3, barC),
    lined("align-justify", "Justify", "Each line pulls in from the right and shoots back out, top to bottom.", 4, animation_set06_1.bar, 60),
    lined("list-filter", "Filter list", "Each line pulls in from both ends and springs back out, widest first.", 3, barC),
    { name: "list", label: "List", description: "Row by row, the bullet steps toward its line and the line pulls in and shoots back.", duration: 750, pathCount: 6, parts: [0, 1, 2].flatMap(i => [
            { paths: [i], delay: i * 90, frames: `0%,100%{${(0, animation_redo_1.P)()}}30%{${(0, animation_redo_1.P)(.9)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}62%{${(0, animation_redo_1.P)()}}` },
            { paths: [i + 3], trace: true, delay: i * 90, frames: animation_set06_1.bar },
        ]) },
    { name: "list-todo", label: "To-do", description: "The tick is signed again, then each line pulls in and shoots back.", duration: 950, pathCount: 4, parts: [
            { paths: [0] }, { paths: [2], trace: true, frames: (0, animation_set06_1.redraw)(6, 24, 27, 52) },
            { paths: [1], trace: true, delay: 180, frames: animation_set06_1.bar }, { paths: [3], trace: true, delay: 260, frames: animation_set06_1.bar },
        ] },
    { name: "grid", label: "Grid", description: "The four tiles pop outward one after another, clockwise, and click back into the grid.", duration: 800, pathCount: 4, parts: [
            { paths: [0], frames: (0, animation_set06_1.tile)(-1, -1) }, { paths: [1], delay: 80, frames: (0, animation_set06_1.tile)(1, -1) }, { paths: [3], delay: 160, frames: (0, animation_set06_1.tile)(1, 1) }, { paths: [2], delay: 240, frames: (0, animation_set06_1.tile)(-1, 1) },
        ] },
    { name: "table", label: "Table", description: "The rules run off, then the table rules itself again: header first, then the second row, then the column.", duration: 1100, pathCount: 4, parts: [
            { paths: [0] }, { paths: [1], trace: true, frames: (0, animation_set06_1.redraw)(16, 34, 38, 58) }, { paths: [2], trace: true, frames: (0, animation_set06_1.redraw)(10, 27, 48, 68) }, { paths: [3], trace: true, frames: (0, animation_set06_1.redraw)(4, 20, 58, 78) },
        ] },
    { name: "kanban", label: "Board", description: "The short column lifts, slides down like a card being moved, and comes back.", duration: 1000, pathCount: 2, parts: [
            { paths: [0] }, { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}16%{${(0, animation_redo_1.Y)(-.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.Y)(2.2)}}56%,66%{${(0, animation_redo_1.Y)(2)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}88%{${(0, animation_redo_1.Y)(-.2)}}96%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "columns-2", label: "Columns", description: "The divider is dragged to the left, held, and let go.", duration: 1000, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: press(.5, -2.6) }] },
    { name: "layout-sidebar", label: "Sidebar", description: "The sidebar edge is dragged wider, held, and let go.", duration: 1000, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: press(-.4, 2.6) }] },
    { name: "panel-left-open", label: "Open panel", description: "The chevron pulls back, darts right and springs home.", duration: 750, pathCount: 3, parts: [{ paths: [0, 1] }, { paths: [2], frames: dart(1, 0, .6, 1.2) }] },
    { name: "panel-left-close", label: "Close panel", description: "The chevron pulls back, darts left and springs home.", duration: 750, pathCount: 3, parts: [{ paths: [0, 1] }, { paths: [2], frames: dart(-1, 0, .6, 1.2) }] },
    { name: "more", label: "More", description: "The three dots hop one after another.", duration: 750, pathCount: 3, parts: [0, 1, 2].map(i => ({ paths: [i], delay: i * 110, frames: hopDot(2.2) })) },
    { name: "more-vertical", label: "Options", description: "The three dots hop one after another, top to bottom.", duration: 750, pathCount: 3, parts: [0, 1, 2].map(i => ({ paths: [i], delay: i * 110, frames: hopDot(1.6) })) },
    { name: "message-dots", label: "Typing", description: "Someone is typing: the three dots hop one after another inside the bubble.", duration: 750, pathCount: 4, parts: [{ paths: [0] }, ...[1, 2, 3].map((i, k) => ({ paths: [i], delay: k * 110, frames: hopDot(1.8) }))] },
    { name: "receipt", label: "Invoices", description: "Backspace three times: the lines are wiped from the bottom up, then printed again from the top.", duration: 1100, pathCount: 4, parts: [
            { paths: [0] }, { paths: [1], trace: true, frames: (0, animation_redo_1.typed)(20, 30, 40, 52) }, { paths: [2], trace: true, frames: (0, animation_redo_1.typed)(12, 22, 52, 64) }, { paths: [3], trace: true, frames: (0, animation_redo_1.typed)(6, 14, 64, 74) },
        ] },
    { name: "clipboard", label: "Notes", description: "The two lines are wiped, then written again, top line first.", duration: 1050, pathCount: 4, parts: [
            { paths: [0, 1] }, { paths: [2], trace: true, frames: (0, animation_redo_1.typed)(16, 28, 40, 56) }, { paths: [3], trace: true, frames: (0, animation_redo_1.typed)(6, 16, 58, 72) },
        ] },
    { name: "chart-bar", label: "Bar chart", description: "Each bar drops to a stub and grows back, left to right.", duration: 700, pathCount: 4, parts: [{ paths: [0] }, ...[1, 2, 3].map((i, k) => ({ paths: [i], trace: true, delay: k * 80, frames: grow }))] },
    { name: "chart-column-increasing", label: "Growth chart", description: "Each column drops to a stub and grows back, shortest first.", duration: 700, pathCount: 4, parts: [{ paths: [0] }, ...[1, 2, 3].map((i, k) => ({ paths: [i], trace: true, delay: k * 80, frames: grow }))] },
    { name: "scan", label: "Scan", description: "The four corners close in to frame the subject, spring back past their marks and settle.", duration: 850, pathCount: 4, parts: [[0, 1, 1], [1, -1, 1], [2, -1, -1], [3, 1, -1]].map(([i, x, y]) => ({ paths: [i], frames: `0%,100%{${(0, animation_redo_1.P)()}}34%{${(0, animation_redo_1.P)(x, y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}58%{${(0, animation_redo_1.P)(-.45 * x, -.45 * y)}}76%{${(0, animation_redo_1.P)(.12 * x, .12 * y)}}90%{${(0, animation_redo_1.P)()}}` })) },
    { name: "scan-line", label: "Scanner", description: "The beam sweeps up to the top of the frame, down to the bottom, and returns to the middle.", duration: 1100, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3] }, { paths: [4], frames: `0%,100%{${(0, animation_redo_1.Y)()}}12%{${(0, animation_redo_1.Y)(.5)}}40%{${(0, animation_redo_1.Y)(-4)}}68%{${(0, animation_redo_1.Y)(4)}}88%{${(0, animation_redo_1.Y)(-.3)}}96%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "progress-bar", label: "Progress", description: "The bar slides across the track, holds, and slides back.", duration: 1100, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: press(-.4, 5.2) }] },
    { name: "toggle-right", label: "Switch", description: "The knob flicks across to off, holds, and flicks back on.", duration: 1050, pathCount: 2, parts: [{ paths: [0] }, { paths: [1], frames: press(.3, -7.3) }] },
    // Media and devices
    { name: "skip-forward", label: "Next track", description: "The triangle pulls back, shoots forward and knocks the bar, which jumps; both settle.", duration: 900, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(-.7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(3.1)}}54%{${(0, animation_redo_1.P)(2.5)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}80%{${(0, animation_redo_1.P)(-.2)}}90%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}38%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.P)(.7)}}62%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "skip-back", label: "Previous track", description: "The triangle pulls back, shoots left and knocks the bar, which jumps; both settle.", duration: 900, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}16%{${(0, animation_redo_1.P)(.7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(-3.1)}}54%{${(0, animation_redo_1.P)(-2.5)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}80%{${(0, animation_redo_1.P)(.2)}}90%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}38%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.P)(-.7)}}62%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "fast-forward", label: "Fast forward", description: "The front triangle darts ahead and the one behind chases it; both spring home.", duration: 800, pathCount: 2, parts: [{ paths: [1], frames: dart(1, 0, .6, 1.3) }, { paths: [0], delay: 70, frames: dart(1, 0, .6, 1.3) }] },
    { name: "rewind", label: "Rewind", description: "The front triangle darts back and the one behind chases it; both spring home.", duration: 800, pathCount: 2, parts: [{ paths: [1], frames: dart(-1, 0, .6, 1.3) }, { paths: [0], delay: 70, frames: dart(-1, 0, .6, 1.3) }] },
    { name: "volume-1", label: "Volume", description: "The cone kicks and the sound wave rolls out and back.", duration: 800, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-.4)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(.3)}}60%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}24%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.P)(1.2)}}66%{${(0, animation_redo_1.P)(-.2)}}82%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "mic", label: "Record", description: "Test, test: the capsule bobs twice and the stand takes each tap.", duration: 900, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()}}16%{${(0, animation_redo_1.Y)(-1)}}32%{${(0, animation_redo_1.Y)()}}48%{${(0, animation_redo_1.Y)(-.6)}}64%{${(0, animation_redo_1.Y)()}}` },
            { paths: [1, 2], frames: `0%,100%{${(0, animation_redo_1.Y)()}}30%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}36%{${(0, animation_redo_1.Y)(.35)}}46%,62%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}67%{${(0, animation_redo_1.Y)(.2)}}76%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "smartphone", label: "Mobile", description: "The phone buzzes on the table: quick rocks that die away.", duration: 800, pathCount: 2, parts: [{ paths: [0, 1], frames: buzz(7) }] },
    { name: "phone", label: "Calls", description: "The handset rings: quick rocks from side to side that die away.", duration: 850, pathCount: 1, parts: [{ paths: [0], frames: buzz(9) }] },
    { name: "battery", label: "Battery", description: "The two cells drain, then charge back up one after the other.", duration: 1050, pathCount: 4, parts: [
            { paths: [0, 1] }, { paths: [2], trace: true, frames: (0, animation_redo_1.typed)(16, 28, 42, 56) }, { paths: [3], trace: true, frames: (0, animation_redo_1.typed)(8, 18, 58, 72) },
        ] },
    { name: "loader-circle", label: "Loading", description: "One smooth turn of the spinner.", duration: 900, pathCount: 1, parts: [{ paths: [0], easing: "cubic-bezier(.5,.1,.5,.9)", frames: `0%{${(0, animation_redo_1.R)()}}100%{${(0, animation_redo_1.R)(360)}}` }] },
    { name: "power", label: "Power", description: "The switch is pressed, and a pulse runs once round the ring as it comes on.", duration: 1050, pathCount: 2, parts: [
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}12%{${(0, animation_redo_1.Y)(-.9)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}26%{${(0, animation_redo_1.Y)(.7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.Y)()}}` },
            { paths: [0], trace: true, easing: animation_redo_1.INOUT, frames: sweep(26, 82) },
        ] },
    // Around the dashboard
    { name: "target", label: "Goals", description: "A gap runs round each ring in opposite directions as they lock on, and the centre dot jumps.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], trace: true, frames: lap(1) }, { paths: [1], trace: true, delay: 100, frames: lap(-1) },
            { paths: [2], frames: `0%,100%{${(0, animation_redo_1.Y)()}}62%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}72%{${(0, animation_redo_1.Y)(-1.3)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}84%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "truck", label: "Shipping", description: "The truck rocks back, pulls away, brakes with its nose down, and rolls home.", duration: 950, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3, 4], origin: "12px 19px", frames: `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(-.8, 0, -1.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.T)(1.6, 0, 1.5)}}62%{${(0, animation_redo_1.T)(1.7, 0, -1.5)}}80%{${(0, animation_redo_1.T)(-.2, 0, .4)}}92%{${(0, animation_redo_1.T)()}}` },
        ] },
    { name: "flame", label: "Trending", description: "The flame flickers from its base in a draught and steadies.", duration: 900, pathCount: 1, parts: [{ paths: [0], origin: "12px 19.4px", frames: buzz(7) }] },
    { name: "pin", label: "Pinned", description: "The pin is lifted and pushed back in along its needle.", duration: 800, pathCount: 2, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(.9, -.9)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}44%{${(0, animation_redo_1.P)(-.6, .6)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{${(0, animation_redo_1.P)(.15, -.15)}}76%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "wrench", label: "Maintenance", description: "Two turns of the wrench, like tightening a bolt, and it swings back.", duration: 950, pathCount: 1, parts: [{ paths: [0], frames: `0%,100%{${(0, animation_redo_1.R)()}}22%{${(0, animation_redo_1.R)(-24)}}40%{${(0, animation_redo_1.R)(-8)}}60%{${(0, animation_redo_1.R)(-24)}}82%{${(0, animation_redo_1.R)(3)}}92%{${(0, animation_redo_1.R)()}}` }] },
    { name: "history", label: "History", description: "The hands run backwards once round the dial while the arrow swings back with them.", duration: 1100, pathCount: 3, overflow: true, parts: [
            { paths: [0, 1], origin: "12.5px 12px", frames: `0%,100%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(8)}}48%{${(0, animation_redo_1.R)(-24)}}72%{${(0, animation_redo_1.R)(5)}}88%{${(0, animation_redo_1.R)()}}` },
            { paths: [2], origin: "12.3px 12px", frames: `0%{${(0, animation_redo_1.R)()}}14%{${(0, animation_redo_1.R)(20)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}74%{${(0, animation_redo_1.R)(-370)}}100%{${(0, animation_redo_1.R)(-360)}}` },
        ] },
    { name: "percent", label: "Discounts", description: "The two zeros pull in toward the slash, spring apart and settle.", duration: 800, pathCount: 3, parts: [
            { paths: [2] }, { paths: [0], frames: dart(-.7, -.7, .5, 1.1) }, { paths: [1], frames: dart(.7, .7, .5, 1.1) },
        ] },
    { name: "megaphone", label: "Announcements", description: "The horn kicks back and the sound line shoots out and returns.", duration: 800, pathCount: 3, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, animation_redo_1.P)()}}22%{${(0, animation_redo_1.P)(-.5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.P)(.3)}}58%{${(0, animation_redo_1.P)()}}` },
            { paths: [2], frames: `0%,100%{${(0, animation_redo_1.P)()}}24%{${(0, animation_redo_1.P)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${(0, animation_redo_1.P)(1.2)}}66%{${(0, animation_redo_1.P)(-.2)}}82%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "share-2", label: "Export", description: "The arrow crouches, shoots up out of the tray and drops back; the tray kicks down as it leaves.", duration: 850, pathCount: 3, parts: [
            { paths: [1, 2], frames: dart(0, -1, .9, 1.5) },
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.Y)()}}20%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}30%{${(0, animation_redo_1.Y)(.6)}}48%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "thumbs-down", label: "Dislike", description: "The hand lifts, pumps the thumb down and away, and settles; the cuff follows a beat behind.", duration: 900, pathCount: 2, parts: [
            { paths: [0], origin: "9px 3.4px", frames: `0%,100%{${(0, animation_redo_1.T)()}}16%{${(0, animation_redo_1.T)(0, -.4, 2)}${(0, animation_redo_1.ease)(animation_redo_1.INOUT)}}42%{${(0, animation_redo_1.T)(0, 1.2, -9)}}62%{${(0, animation_redo_1.T)(0, -.2, 2.5)}}78%{${(0, animation_redo_1.T)(0, 0, -1)}}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}16%{${(0, animation_redo_1.Y)(-.4)}}46%{${(0, animation_redo_1.Y)(.6)}}64%{${(0, animation_redo_1.Y)(-.1)}}80%{${(0, animation_redo_1.Y)()}}` },
        ] },
    { name: "smile", label: "Feedback", description: "The eyes glance left, then right, and come back to you.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 3] }, { paths: [1, 2], frames: `0%,100%{${(0, animation_redo_1.P)()}}20%,34%{${(0, animation_redo_1.P)(-.9)}}54%,68%{${(0, animation_redo_1.P)(.9)}}86%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "trending-down", label: "Decline", description: "The arrow slips back up the slope, then drops past its mark and settles; the line follows its tip.", duration: 1050, pathCount: 2, parts: [
            { paths: [0], trace: true, frames: `0%,100%{stroke-dashoffset:0}12%{stroke-dashoffset:0}42%{stroke-dashoffset:.2}50%{stroke-dashoffset:.19${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}70%{stroke-dashoffset:0}` },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.P)()}}12%{${(0, animation_redo_1.P)(.35, .35)}}42%{${(0, animation_redo_1.P)(-3.2, -3.2)}}50%{${(0, animation_redo_1.P)(-3.04, -3.04)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}70%{${(0, animation_redo_1.P)(.6, .6)}}84%{${(0, animation_redo_1.P)(-.15, -.15)}}94%{${(0, animation_redo_1.P)()}}` },
        ] },
    { name: "sparkline", label: "Trend", description: "A pulse runs along the line to its end, and the latest point jumps when it arrives.", duration: 1050, pathCount: 2, parts: [
            { paths: [0], trace: true, easing: animation_redo_1.INOUT, frames: sweep(6, 70) },
            { paths: [1], frames: `0%,100%{${(0, animation_redo_1.Y)()}}68%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}78%{${(0, animation_redo_1.Y)(-1.2)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}90%{${(0, animation_redo_1.Y)()}}` },
        ] },
]);
