"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REDO_MOTIONS = exports.soften = exports.typed = exports.merge = exports.P = exports.R = exports.Y = exports.T = exports.ease = exports.FALL = exports.INOUT = exports.OUT = exports.SOFT = void 0;
const motion_shapes_1 = require("./motion-shapes");
exports.SOFT = "cubic-bezier(.45,0,.55,1)", exports.OUT = "cubic-bezier(.23,1,.32,1)", exports.INOUT = "cubic-bezier(.77,0,.175,1)", exports.FALL = "cubic-bezier(.6,0,.9,.5)";
const ease = (e) => `;animation-timing-function:${e}`;
exports.ease = ease;
// The same transform list in every keyframe of a part, so each function interpolates cleanly.
const T = (x = 0, y = 0, r = 0) => `transform:translate(${x}px,${y}px) rotate(${r}deg)`;
exports.T = T;
const Y = (y = 0) => `transform:translateY(${y}px)`;
exports.Y = Y;
const R = (r = 0) => `transform:rotate(${r}deg)`;
exports.R = R;
const P = (x = 0, y = 0) => `transform:translate(${x}px,${y}px)`;
exports.P = P;
// Join keyframe strings so that no offset is declared twice (some engines keep only the last block of a repeated offset).
const merge = (...blocks) => {
    const at = new Map();
    for (const [, sel, body] of blocks.join("").matchAll(/([\d.,%\s]+)\{([^}]*)\}/g))
        for (const o of sel.split(","))
            at.set(parseFloat(o), [...(at.get(parseFloat(o)) ?? []), body]);
    return [...at.keys()].sort((a, b) => a - b).map(k => `${k}%{${at.get(k).join(";")}}`).join("");
};
exports.merge = merge;
const sendTrail = " translateX(-5.6px)";
// A damped rock about a pivot: `a` is the first swing in degrees.
const rock = (a) => `0%,100%{${(0, exports.R)()}}12%{${(0, exports.R)(-a)}}26%{${(0, exports.R)(a)}}40%{${(0, exports.R)(-.75 * a)}}54%{${(0, exports.R)(.55 * a)}}66%{${(0, exports.R)(-.35 * a)}}78%{${(0, exports.R)(.18 * a)}}90%{${(0, exports.R)()}}`;
// Undrawn is a dash offset of .998, not 1: at exactly 1 the round cap leaves a dot at the far end of the path.
// One typed character: wiped from its end between w0 and w1, drawn back from its start between t0 and t1.
const typed = (w0, w1, t0, t1) => `0%,100%{opacity:1;stroke-dashoffset:0}${w0}%{stroke-dashoffset:0}${w1}%{opacity:1;stroke-dashoffset:.998}${w1 + 1}%,${t0 - 1}%{opacity:0;stroke-dashoffset:.998}${t0}%{opacity:1;stroke-dashoffset:.998}${t1}%{stroke-dashoffset:0}`;
exports.typed = typed;
// A raindrop: thins away as it falls, then a fresh one slides out from behind the cloud.
const drop = `0%,100%{opacity:1;stroke-dashoffset:0;${(0, exports.P)()}${(0, exports.ease)(exports.FALL)}}28%{opacity:1;stroke-dashoffset:-.998;${(0, exports.P)(-.9, 2.25)}}29%{opacity:0;stroke-dashoffset:-.998;${(0, exports.P)(-.9, 2.25)}}30%{opacity:0;stroke-dashoffset:0;${(0, exports.P)(2.4, -6)}}31%{opacity:1;${(0, exports.P)(2.4, -6)}${(0, exports.ease)(exports.OUT)}}72%{${(0, exports.P)()}}`;
const shield = `0%,100%{${(0, exports.R)()}${(0, exports.ease)(exports.OUT)}}14%{${(0, exports.R)(7)}}30%{${(0, exports.R)(-4)}}44%{${(0, exports.R)(2)}}56%{${(0, exports.R)(-1)}}66%{${(0, exports.R)()}}`;
const cloudArrow = `0%,100%{${(0, exports.Y)()}}16%{${(0, exports.Y)(.9)}${(0, exports.ease)(exports.OUT)}}40%{${(0, exports.Y)(-2.3)}}54%{${(0, exports.Y)(-1.9)}}76%{${(0, exports.Y)(.4)}}88%{${(0, exports.Y)(-.1)}}96%{${(0, exports.Y)()}}`;
// Rocket: rumble across its axis, sink back, kick forward, glide home. Shared by the body, the flame and the flare.
const rocket = `0%,100%{${(0, exports.T)()}}8%{${(0, exports.T)(.25, .25)}}14%{${(0, exports.T)(-.25, -.25)}}20%{${(0, exports.T)(.2, .2)}}26%{${(0, exports.T)(-.15, -.15)}}32%{${(0, exports.T)(-.5, .5)}${(0, exports.ease)(exports.OUT)}}50%{${(0, exports.T)(2, -2)}}64%{${(0, exports.T)(1.6, -1.6)}${(0, exports.ease)(exports.INOUT)}}88%{${(0, exports.T)(-.2, .2)}}96%{${(0, exports.T)()}}`;
// Open folder: the back panel lifts. A hidden leg continues its right edge down to the flap, so no end is ever exposed.
const folderBack = `0%,100%{${(0, exports.Y)()}}10%{${(0, exports.Y)(.3)}${(0, exports.ease)(exports.OUT)}}28%{${(0, exports.Y)(-1.6)}}40%,76%{${(0, exports.Y)(-1.5)}}90%{${(0, exports.Y)(.15)}}97%{${(0, exports.Y)()}}`;
const camera = `16%,50%{${(0, exports.T)(0, -.7, -6)}}56%{${(0, exports.T)(0, .5, -6)}}68%{${(0, exports.T)(0, -.3, 2)}}82%{${(0, exports.T)()}}`;
const recipes = [
    { name: "trash", label: "Delete", description: "The lid swings open on its hinge, hangs, and drops shut; the bin takes the knock.", duration: 950, pathCount: 5, parts: [
            { paths: [0, 3, 4], frames: `0%,100%{${(0, exports.Y)()}}10%{${(0, exports.Y)(.5)}}22%{${(0, exports.Y)()}}76%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}82%{${(0, exports.Y)(.7)}}92%{${(0, exports.Y)()}}` },
            { paths: [1, 2], origin: "5.5px 6px", frames: `0%,100%{${(0, exports.T)()}}10%{${(0, exports.T)(0, .5)}${(0, exports.ease)(exports.OUT)}}36%{${(0, exports.T)(0, 0, -14)}}48%{${(0, exports.T)(0, 0, -11.5)}}58%,64%{${(0, exports.T)(0, 0, -12.5)}${(0, exports.ease)(exports.FALL)}}76%{${(0, exports.T)()}${(0, exports.ease)(exports.OUT)}}82%{${(0, exports.T)(0, .7)}}87%{${(0, exports.T)(0, .3, -2.5)}}94%{${(0, exports.T)()}}` },
        ] },
    { name: "lock-01", label: "Security", description: "The key turns and the shackle swings open on its hinge leg, hangs, then snaps shut; the body takes the hit.", duration: 1050, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}70%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}76%{${(0, exports.Y)(.7)}}88%{${(0, exports.Y)()}}` },
            { paths: [2], origin: "12px 15.5px", frames: `0%,100%{${(0, exports.T)()}}6%{${(0, exports.T)()}${(0, exports.ease)(exports.INOUT)}}22%,56%{${(0, exports.T)(0, 0, 90)}${(0, exports.ease)(exports.INOUT)}}70%{${(0, exports.T)()}${(0, exports.ease)(exports.OUT)}}76%{${(0, exports.T)(0, .7)}}88%{${(0, exports.T)()}}` },
            { paths: [1], origin: "16px 10px", frames: `0%,100%{${(0, exports.T)()}}18%{${(0, exports.T)()}${(0, exports.ease)(exports.OUT)}}36%{${(0, exports.T)(0, 0, 25)}}46%{${(0, exports.T)(0, 0, 20)}}54%,58%{${(0, exports.T)(0, 0, 22)}${(0, exports.ease)(exports.FALL)}}70%{${(0, exports.T)()}${(0, exports.ease)(exports.OUT)}}76%{${(0, exports.T)(0, .7)}}88%{${(0, exports.T)()}}` },
        ] },
    { name: "unlock", label: "Unlocked", description: "Pushed down, the shackle clicks into the body; the key turns and it springs back open.", duration: 1100, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}28%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}34%{${(0, exports.Y)(.6)}}44%{${(0, exports.Y)()}}` },
            { paths: [2], origin: "12px 15.5px", frames: `0%,100%{${(0, exports.T)()}}28%{${(0, exports.T)()}${(0, exports.ease)(exports.OUT)}}34%{${(0, exports.T)(0, .6)}}44%{${(0, exports.T)()}${(0, exports.ease)(exports.INOUT)}}58%,72%{${(0, exports.T)(0, 0, 90)}${(0, exports.ease)(exports.INOUT)}}88%{${(0, exports.T)()}}` },
            { paths: [1], clip: [0, 10], frames: `0%,100%{${(0, exports.Y)()}}10%{${(0, exports.Y)(-.6)}${(0, exports.ease)(exports.FALL)}}28%{${(0, exports.Y)(3.5)}${(0, exports.ease)(exports.OUT)}}34%{${(0, exports.Y)(4.1)}}44%,60%{${(0, exports.Y)(3.5)}${(0, exports.ease)(exports.OUT)}}76%{${(0, exports.Y)(-.6)}}86%{${(0, exports.Y)(.15)}}94%{${(0, exports.Y)()}}` },
        ] },
    // Laksh, 2026-11-01: the old sheet was a short dash, "a piece of something fell on it". 2026-11-10: the envelope takes were "too much
    // and clutter", then "make more simple". Now nothing is added: the tray line sinks as if mail landed and springs back. Its ends slide
    // along the frame's sides, which cover them.
    { name: "inbox", label: "Inbox", description: "The tray sinks as something lands in it and springs back up.", duration: 800, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], frames: `0%,100%{${(0, exports.Y)()}}14%{${(0, exports.Y)(-.4)}${(0, exports.ease)(exports.FALL)}}36%{${(0, exports.Y)(1.6)}${(0, exports.ease)(exports.OUT)}}56%{${(0, exports.Y)(-.3)}}72%{${(0, exports.Y)(.1)}}84%{${(0, exports.Y)()}}` },
        ] },
    { name: "folder-01", label: "Projects", description: "Two files take turns popping up from behind the folder, a wide one and then a tall one; the folder bumps as each drops back in.", duration: 1300, pathCount: 1, parts: [
            { paths: [], extra: motion_shapes_1.motionShapes.page, hidden: true, clip: [0, 6.5], frames: `0%,100%{opacity:0;${(0, exports.Y)()}}4%{opacity:1;${(0, exports.Y)()}}10%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}24%{${(0, exports.Y)(-3.1)}}32%,38%{${(0, exports.Y)(-2.8)}${(0, exports.ease)(exports.INOUT)}}50%{opacity:1;${(0, exports.Y)()}}52%{opacity:0;${(0, exports.Y)()}}` },
            { paths: [], extra: motion_shapes_1.motionShapes.tabPage, hidden: true, clip: [0, 6.5], frames: `0%,100%{opacity:0;${(0, exports.Y)()}}46%{opacity:0;${(0, exports.Y)()}}48%{opacity:1;${(0, exports.Y)()}}52%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}66%{${(0, exports.Y)(-4.9)}}74%,78%{${(0, exports.Y)(-4.5)}${(0, exports.ease)(exports.INOUT)}}88%{opacity:1;${(0, exports.Y)()}}90%{opacity:0;${(0, exports.Y)()}}` },
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}8%{${(0, exports.Y)(.4)}}20%{${(0, exports.Y)(-.2)}}28%{${(0, exports.Y)()}}49%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}54%{${(0, exports.Y)(.5)}}62%{${(0, exports.Y)()}}87%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}92%{${(0, exports.Y)(.6)}}98%{${(0, exports.Y)()}}` },
        ] },
    { name: "camera", label: "Capture", description: "Lifts to frame the shot while the lens ring turns to focus, then click: the body dips and the lens flashes.", duration: 1000, pathCount: 3, parts: [
            { paths: [0, 1], origin: "12px 13.4px", frames: `0%,100%{${(0, exports.T)()}}${camera}` },
            { paths: [2], trace: true, origin: "12px 13.4px", frames: (0, exports.merge)(`0%,100%{${(0, exports.T)()};stroke-dasharray:1 0;stroke-dashoffset:0;fill:currentColor;fill-opacity:0}`, camera, `10%{stroke-dasharray:1 0;stroke-dashoffset:0}20%,42%{stroke-dasharray:.8 .2}50%{stroke-dasharray:1 0;stroke-dashoffset:-.998;fill-opacity:0${(0, exports.ease)(exports.OUT)}}56%{fill-opacity:.9}90%{fill-opacity:0}`) },
        ] },
    { name: "timer", label: "Timer", description: "The button clicks down into the case, then the hand sweeps one full lap and settles.", duration: 1150, pathCount: 4, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}8%{${(0, exports.Y)()}}14%{${(0, exports.Y)(.3)}}26%{${(0, exports.Y)()}}` },
            { paths: [1, 2], clip: [0, 6], frames: `0%,100%{${(0, exports.Y)()}}12%,18%{${(0, exports.Y)(.9)}}28%{${(0, exports.Y)()}}` },
            { paths: [3], origin: "12px 13.5px", frames: "0%{transform:rotate(0)}20%{transform:rotate(0);animation-timing-function:cubic-bezier(.5,0,.2,1)}80%{transform:rotate(368deg)}100%{transform:rotate(360deg)}" },
        ] },
    { name: "arrow-down-to-line", label: "Save to disk", description: "The arrow drops straight through the line, which gives as it passes, and the next one falls in from above.", duration: 1200, pathCount: 3, parts: [
            { paths: [0, 1], clip: [0, 21], frames: `0%,100%{opacity:1;${(0, exports.Y)()}}10%{opacity:1;${(0, exports.Y)(-1.2)}${(0, exports.ease)(exports.FALL)}}40%{opacity:1;${(0, exports.Y)(19.2)}}41%,84%{opacity:0;${(0, exports.Y)(19.2)}}85%{opacity:0;${(0, exports.Y)()}}86%{opacity:1;${(0, exports.Y)()}}` },
            { paths: [], copyPaths: [0, 1], hidden: true, clip: [0, 21], frames: `0%,100%{opacity:0;${(0, exports.Y)(-17.5)}}42%{opacity:0;${(0, exports.Y)(-17.5)}}43%{opacity:1;${(0, exports.Y)(-17.5)}${(0, exports.ease)(exports.OUT)}}66%{opacity:1;${(0, exports.Y)(.8)}}76%{opacity:1;${(0, exports.Y)(-.25)}}84%,86%{opacity:1;${(0, exports.Y)()}}87%{opacity:0;${(0, exports.Y)()}}` },
            { paths: [2], frames: `0%,100%{${(0, exports.Y)()}}22%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}31%{${(0, exports.Y)(.7)}}44%{${(0, exports.Y)(-.2)}}54%{${(0, exports.Y)()}}` },
        ] },
    { name: "send", label: "Send", description: "Tips its nose up as it pulls back, darts forward leaving a streak, then glides home and levels out.", duration: 850, pathCount: 2, parts: [
            { paths: [0, 1], origin: "11.5px 12px", frames: `0%,100%{${(0, exports.T)()}}18%{${(0, exports.T)(-1.4, .3, -7)}${(0, exports.ease)(exports.INOUT)}}42%{${(0, exports.T)(2.8, -.4, -2)}}60%{${(0, exports.T)(1.6, .2, 3)}}80%{${(0, exports.T)(-.3, 0, -1)}}92%{${(0, exports.T)()}}` },
            { paths: [], copyPaths: [1], hidden: true, trace: true, origin: "11.5px 12px", frames: `0%,100%{opacity:0;${(0, exports.T)()}${sendTrail};stroke-dasharray:0 2;stroke-dashoffset:-.998}18%{${(0, exports.T)(-1.4, .3, -7)}${sendTrail}${(0, exports.ease)(exports.INOUT)}}24%{opacity:0;stroke-dasharray:0 2;stroke-dashoffset:-.998}25%{opacity:1}42%{${(0, exports.T)(2.8, -.4, -2)}${sendTrail};stroke-dasharray:.65 2;stroke-dashoffset:-.35}58%{opacity:1;stroke-dasharray:0 2;stroke-dashoffset:-.35}59%{opacity:0}60%{${(0, exports.T)(1.6, .2, 3)}${sendTrail}}80%{${(0, exports.T)(-.3, 0, -1)}${sendTrail}}92%{${(0, exports.T)()}${sendTrail}}` },
        ] },
    { name: "maximize", label: "Expand", description: "The two arrows draw in toward each other, then push out to the corners and settle.", duration: 900, pathCount: 4, parts: [
            { paths: [0, 1], frames: `0%,100%{${(0, exports.T)()}}24%{${(0, exports.T)(-.9, .9)}${(0, exports.ease)(exports.OUT)}}52%{${(0, exports.T)(1.3, -1.3)}}70%{${(0, exports.T)(-.2, .2)}}84%{${(0, exports.T)()}}` },
            { paths: [2, 3], frames: `0%,100%{${(0, exports.T)()}}24%{${(0, exports.T)(.9, -.9)}${(0, exports.ease)(exports.OUT)}}52%{${(0, exports.T)(-1.3, 1.3)}}70%{${(0, exports.T)(.2, -.2)}}84%{${(0, exports.T)()}}` },
        ] },
    { name: "help", label: "Help & support", description: "The hook pours down into its dot, the dot bounces, and the question springs back up out of it.", duration: 1150, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: `0%,100%{opacity:1;stroke-dashoffset:0}8%{stroke-dashoffset:0${(0, exports.ease)(exports.INOUT)}}34%{opacity:1;stroke-dashoffset:-.998}35%,54%{opacity:0;stroke-dashoffset:-.998}55%{opacity:1;stroke-dashoffset:-.998${(0, exports.ease)(exports.OUT)}}86%{stroke-dashoffset:0}` },
            { paths: [2], frames: `0%,100%{${(0, exports.Y)()}}30%{${(0, exports.Y)()}}37%{${(0, exports.Y)(.5)}${(0, exports.ease)(exports.OUT)}}47%{${(0, exports.Y)(-2.3)}${(0, exports.ease)(exports.FALL)}}56%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}62%{${(0, exports.Y)(-.6)}}68%{${(0, exports.Y)()}}` },
        ] },
    { name: "download", label: "Download", description: "The arrow lifts, drops all the way into the tray and springs back to its place; the tray takes the hit.", duration: 1000, pathCount: 3, parts: [
            { paths: [1, 2], frames: `0%,100%{${(0, exports.Y)()}}16%{${(0, exports.Y)(-1.6)}${(0, exports.ease)(exports.FALL)}}38%{${(0, exports.Y)(5.4)}${(0, exports.ease)(exports.OUT)}}44%{${(0, exports.Y)(6.1)}}66%{${(0, exports.Y)(-.8)}}80%{${(0, exports.Y)(.25)}}90%{${(0, exports.Y)()}}` },
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}38%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}44%{${(0, exports.Y)(.7)}}58%{${(0, exports.Y)(-.2)}}70%{${(0, exports.Y)()}}` },
        ] },
    { name: "upload", label: "Upload", description: "Arrow and tray squeeze together like a spring; the arrow is flung up, hangs, and drops back as the tray kicks down.", duration: 1050, pathCount: 3, parts: [
            { paths: [1, 2], frames: `0%,100%{${(0, exports.Y)()}}20%{${(0, exports.Y)(1.3)}${(0, exports.ease)(exports.OUT)}}42%{${(0, exports.Y)(-2.3)}}54%{${(0, exports.Y)(-2)}${(0, exports.ease)(exports.FALL)}}72%{${(0, exports.Y)(.5)}}84%{${(0, exports.Y)(-.15)}}92%{${(0, exports.Y)()}}` },
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}20%{${(0, exports.Y)(-.5)}${(0, exports.ease)(exports.OUT)}}30%{${(0, exports.Y)(.8)}}46%{${(0, exports.Y)(-.2)}}58%{${(0, exports.Y)()}}` },
        ] },
    { name: "copy", label: "Duplicate", description: "The copy unwinds and is traced out again from the original, stroke by stroke; then the two nudge apart and settle.", duration: 1100, pathCount: 2, parts: [
            { paths: [1], frames: `0%,100%{${(0, exports.T)()}}70%{${(0, exports.T)()}}78%{${(0, exports.T)(-.5, -.5)}}90%{${(0, exports.T)()}}` },
            { paths: [0], trace: true, frames: `0%,100%{opacity:1;stroke-dashoffset:0;${(0, exports.T)()}}6%{stroke-dashoffset:0${(0, exports.ease)(exports.INOUT)}}28%{opacity:1;stroke-dashoffset:-.998}29%{opacity:0;stroke-dashoffset:-.998}30%{opacity:0;stroke-dashoffset:.998}31%{opacity:1;stroke-dashoffset:.998${(0, exports.ease)(exports.INOUT)}}68%{stroke-dashoffset:0}70%{${(0, exports.T)()}}78%{${(0, exports.T)(.7, .7)}}90%{${(0, exports.T)()}}` },
        ] },
    { name: "layers", label: "Layers", description: "The top sheet is picked up by a corner and laid back down; the sheet below rises as the weight comes off and dips when it lands.", duration: 1100, pathCount: 2, parts: [
            { paths: [0], origin: "12px 9.5px", frames: `0%,100%{${(0, exports.T)()}}12%{${(0, exports.T)(0, .4)}}40%{${(0, exports.T)(0, -2.2, -7)}}54%{${(0, exports.T)(0, -1.9, -5)}${(0, exports.ease)(exports.INOUT)}}74%{${(0, exports.T)(0, .5)}}86%{${(0, exports.T)(0, -.15)}}94%{${(0, exports.T)()}}` },
            { paths: [1], frames: `0%,100%{${(0, exports.Y)()}}12%{${(0, exports.Y)(.3)}}44%{${(0, exports.Y)(-.9)}}58%{${(0, exports.Y)(-.8)}${(0, exports.ease)(exports.INOUT)}}76%{${(0, exports.Y)(.6)}}88%{${(0, exports.Y)(-.1)}}96%{${(0, exports.Y)()}}` },
        ] },
    { name: "mail-01", label: "Mail", description: "Tossed onto the mat: the envelope lifts, tilts, lands corner first and settles; the flap jolts on impact.", duration: 1050, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.T)()}}10%{${(0, exports.T)(0, .4)}}36%{${(0, exports.T)(0, -2, -8)}${(0, exports.ease)(exports.FALL)}}54%{${(0, exports.T)(0, .3, 3)}${(0, exports.ease)(exports.OUT)}}66%{${(0, exports.T)(0, -.2, -1.5)}}78%{${(0, exports.T)()}}` },
            { paths: [1], frames: `0%,100%{${(0, exports.T)()}}10%{${(0, exports.T)(0, .4)}}36%{${(0, exports.T)(0, -2, -8)}${(0, exports.ease)(exports.FALL)}}54%{${(0, exports.T)(0, .3, 3)}${(0, exports.ease)(exports.OUT)}}60%{${(0, exports.T)(0, 1.1, 2)}}70%{${(0, exports.T)(0, -.5, -1)}}80%{${(0, exports.T)(0, .2)}}90%{${(0, exports.T)()}}` },
        ] },
    { name: "plane-takeoff", label: "Departures", description: "Drops onto the runway and levels out, the runway streaks past as it rolls, then the nose lifts and it climbs back into place.", duration: 1300, pathCount: 2, parts: [
            { paths: [0], origin: "12px 10px", frames: `0%,100%{${(0, exports.T)()}}22%{${(0, exports.T)(-1, 3.8, 16)}}52%{${(0, exports.T)(.8, 3.8, 16)}}60%{${(0, exports.T)(1.2, 3.3, 8)}}80%{${(0, exports.T)(.6, -.4, -4)}}92%{${(0, exports.T)()}}` },
            { paths: [1], trace: true, easing: "linear", frames: "0%,100%{stroke-dasharray:1 0;stroke-dashoffset:0}22%{stroke-dasharray:1 0;stroke-dashoffset:0}30%{stroke-dasharray:.2 .2;stroke-dashoffset:.2}50%{stroke-dasharray:.2 .2;stroke-dashoffset:.998}58%{stroke-dasharray:1 0;stroke-dashoffset:1.2}" },
        ] },
    { name: "shield-check", label: "Protected", description: "Takes a knock and rocks back on its point, stands up straight again, and the tick signs it off.", duration: 1100, pathCount: 2, parts: [
            { paths: [0], origin: "12px 20.3px", frames: shield },
            { paths: [1], trace: true, origin: "12px 20.3px", frames: (0, exports.merge)(shield, `0%,100%{opacity:1;stroke-dashoffset:0}6%{stroke-dashoffset:0}26%{opacity:1;stroke-dashoffset:-.998}27%{opacity:0;stroke-dashoffset:-.998}50%{opacity:0;stroke-dashoffset:.998}51%{opacity:1;stroke-dashoffset:.998${(0, exports.ease)(exports.OUT)}}84%{stroke-dashoffset:0}`) },
        ] },
    { name: "image", label: "Images", description: "The sun sets behind the hills, the picture holds for a beat, and it rises back into the sky.", duration: 1200, pathCount: 3, parts: [
            { paths: [0, 1] },
            { paths: [2], clip: [0, 13.5], frames: `0%,100%{${(0, exports.Y)()}}8%{${(0, exports.Y)(-.5)}${(0, exports.ease)(exports.INOUT)}}40%,50%{${(0, exports.Y)(8.6)}${(0, exports.ease)(exports.INOUT)}}82%{${(0, exports.Y)(-.6)}}92%{${(0, exports.Y)()}}` },
        ] },
    // 2026-10-15: eye-off is now the full eye cut by the slash (cats37.js), and every piece meets the slash. Hiding the slash
    // would bare the cut ends, so the whole icon shakes its head instead: no peeking.
    { name: "eye-off", label: "Hidden", description: "Shakes its head: no peeking. The slash stays put across the eye.", duration: 900, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], frames: rock(7) },
        ] },
    { name: "folder-open", label: "Open folder", description: "The folder opens wide, a document pops up to look out, ducks back in, and the folder eases shut.", duration: 1300, pathCount: 2, parts: [
            { paths: [0], frames: folderBack },
            { paths: [], extra: motion_shapes_1.motionShapes.folderLeg, hidden: true, clip: [0, 10.5], frames: folderBack.replace("0%,100%{", "0%,100%{opacity:1;") },
            { paths: [], extra: motion_shapes_1.motionShapes.openPage, hidden: true, clip: [0, 10.5], frames: `0%,100%{opacity:0;${(0, exports.Y)()}}33%{opacity:0;${(0, exports.Y)()}}34%{opacity:1;${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}48%{${(0, exports.Y)(-3.6)}}56%,62%{${(0, exports.Y)(-3.3)}}74%{opacity:1;${(0, exports.Y)()}}75%{opacity:0;${(0, exports.Y)()}}` },
            { paths: [1], frames: `0%,100%{${(0, exports.P)()}}10%{${(0, exports.P)(.07, -.3)}${(0, exports.ease)(exports.OUT)}}28%{${(0, exports.P)(-.2, .85)}}40%,76%{${(0, exports.P)(-.19, .8)}}90%{${(0, exports.P)(.03, -.12)}}97%{${(0, exports.P)()}}` },
        ] },
    { name: "printer", label: "Print", description: "Paper feeds down into the printer, a line of print runs across the page, and the page pushes out a step before it all resets.", duration: 1250, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1], clip: [0, 8], frames: `0%,100%{${(0, exports.Y)()}}6%{${(0, exports.Y)()}}24%,74%{${(0, exports.Y)(1.6)}}92%{${(0, exports.Y)()}}` },
            { paths: [2], frames: `0%,100%{${(0, exports.Y)()}}46%{${(0, exports.Y)()}}58%,74%{${(0, exports.Y)(1.1)}}90%{${(0, exports.Y)()}}` },
            { paths: [], extra: motion_shapes_1.motionShapes.printLine, hidden: true, trace: true, frames: `0%,100%{opacity:0;stroke-dashoffset:.998;${(0, exports.Y)()}}19%{opacity:0;stroke-dashoffset:.998}20%{opacity:1;stroke-dashoffset:.998;animation-timing-function:linear}44%,64%{opacity:1;stroke-dashoffset:0}46%{${(0, exports.Y)()}}58%,74%{${(0, exports.Y)(1.1)}}80%{opacity:1;stroke-dashoffset:-.998}81%{opacity:0;stroke-dashoffset:-.998}90%{${(0, exports.Y)()}}` },
        ] },
    { name: "alarm", label: "Alarm", description: "It goes off: the clock rocks from side to side, the two bells ring a beat behind it, and it calms down.", duration: 1100, pathCount: 4, parts: [
            { paths: [0, 1], origin: "12px 20.5px", frames: rock(5) },
            { paths: [2, 3], origin: "12px 20.5px", delay: 45, frames: rock(7) },
        ] },
    { name: "compass", label: "Explore", description: "The needle winds back, whips once around, swings past north and wobbles to rest.", duration: 1250, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], frames: `0%{${(0, exports.R)()}}14%{${(0, exports.R)(-28)}${(0, exports.ease)(exports.INOUT)}}56%{${(0, exports.R)(386)}}68%{${(0, exports.R)(346)}}79%{${(0, exports.R)(368)}}89%{${(0, exports.R)(356)}}100%{${(0, exports.R)(360)}}` },
        ] },
    { name: "cloud-upload", label: "Sync up", description: "The arrow sinks into the floor of the cloud, shoots up through it and settles; the cloud bobs after it.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}34%{${(0, exports.Y)()}}48%{${(0, exports.Y)(-.7)}}66%{${(0, exports.Y)(.25)}}80%{${(0, exports.Y)()}}` },
            { paths: [1, 2], clip: [0, 18.25], frames: cloudArrow },
            { paths: [], extra: motion_shapes_1.motionShapes.cloudStem, hidden: true, clip: [0, 18.25], frames: (0, exports.merge)(cloudArrow, "0%,100%{opacity:0}2%,97%{opacity:1}") },
        ] },
    { name: "code", label: "Code", description: "Backspace, backspace: the slash and the closing bracket are wiped, then typed back in one after the other.", duration: 1050, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [2], trace: true, frames: (0, exports.typed)(16, 27, 42, 58) },
            { paths: [1], trace: true, frames: (0, exports.typed)(5, 16, 60, 76) },
        ] },
    { name: "trending-up", label: "Growth", description: "The arrow slips back down the slope, then surges up past its mark and settles; the line follows its tip.", duration: 1050, pathCount: 2, parts: [
            { paths: [0], trace: true, frames: `0%,100%{stroke-dashoffset:0}12%{stroke-dashoffset:0}42%{stroke-dashoffset:.2}50%{stroke-dashoffset:.19${(0, exports.ease)(exports.OUT)}}70%{stroke-dashoffset:0}` },
            { paths: [1], frames: `0%,100%{${(0, exports.T)()}}12%{${(0, exports.T)(.35, -.35)}}42%{${(0, exports.T)(-3.2, 3.2)}}50%{${(0, exports.T)(-3.04, 3.04)}${(0, exports.ease)(exports.OUT)}}70%{${(0, exports.T)(.6, -.6)}}84%{${(0, exports.T)(-.15, .15)}}94%{${(0, exports.T)()}}` },
        ] },
    { name: "cloud-rain", label: "Rain", description: "It rains: each drop thins away as it falls, and a fresh one slips out from under the cloud to take its place.", duration: 1000, pathCount: 4, parts: [
            { paths: [0] },
            { paths: [1], trace: true, clip: [15.75, 24], frames: drop },
            { paths: [3], trace: true, clip: [15.75, 24], delay: 110, frames: drop },
            { paths: [2], trace: true, clip: [15.75, 24], delay: 220, frames: drop },
        ] },
    { name: "rocket", label: "Launch", description: "The engine rumbles and the flame grows, it kicks forward on a long flare, then the burn cuts out and it glides home.", duration: 1100, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3, 4], frames: rocket },
            { paths: [], extra: motion_shapes_1.motionShapes.flame, hidden: true, trace: true, frames: (0, exports.merge)(rocket, "0%,100%{opacity:0;stroke-dashoffset:.998}6%{opacity:0;stroke-dashoffset:.998}7%{opacity:1}14%{stroke-dashoffset:.7}20%{stroke-dashoffset:.5}26%{stroke-dashoffset:.62}32%{stroke-dashoffset:.55}50%,60%{stroke-dashoffset:0}80%{opacity:1;stroke-dashoffset:-.998}81%{opacity:0;stroke-dashoffset:-.998}") },
        ] },
    { name: "thumbs-up", label: "Like", description: "The hand dips, pumps the thumb up and away, and settles; the cuff follows a beat behind.", duration: 900, pathCount: 2, parts: [
            { paths: [0], origin: "9px 20.6px", frames: `0%,100%{${(0, exports.T)()}}16%{${(0, exports.T)(0, .4, -2)}${(0, exports.ease)(exports.INOUT)}}42%{${(0, exports.T)(0, -1.2, 9)}}62%{${(0, exports.T)(0, .2, -2.5)}}78%{${(0, exports.T)(0, 0, 1)}}` },
            { paths: [1], frames: `0%,100%{${(0, exports.Y)()}}16%{${(0, exports.Y)(.4)}}46%{${(0, exports.Y)(-.6)}}64%{${(0, exports.Y)(.1)}}80%{${(0, exports.Y)()}}` },
        ] },
    { name: "map-pin", label: "Location", description: "The pin crouches, lifts off its point and hangs, then drops back; the dot inside rides a beat behind.", duration: 950, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{${(0, exports.Y)()}}14%{${(0, exports.Y)(.4)}${(0, exports.ease)(exports.OUT)}}40%{${(0, exports.Y)(-2.2)}}52%{${(0, exports.Y)(-2)}${(0, exports.ease)(exports.FALL)}}68%{${(0, exports.Y)()}${(0, exports.ease)(exports.OUT)}}78%{${(0, exports.Y)(-.5)}}88%{${(0, exports.Y)()}}` },
            { paths: [1], delay: 40, frames: `0%,100%{${(0, exports.Y)()}}14%{${(0, exports.Y)(.4)}${(0, exports.ease)(exports.OUT)}}40%{${(0, exports.Y)(-2.2)}}52%{${(0, exports.Y)(-2)}${(0, exports.ease)(exports.FALL)}}68%{${(0, exports.Y)(.5)}${(0, exports.ease)(exports.OUT)}}78%{${(0, exports.Y)(-.6)}}90%{${(0, exports.Y)()}}` },
        ] },
];
// Poses ease in and out unless a keyframe says otherwise.
const soften = (rs) => rs.map(m => ({ ...m, parts: m.parts.map(p => p.frames && !p.easing ? { ...p, easing: exports.SOFT } : p) }));
exports.soften = soften;
exports.REDO_MOTIONS = (0, exports.soften)(recipes);
