"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET04_MOTIONS = void 0;
const SPRING = "cubic-bezier(.34,1.56,.64,1)", SWIFT = "cubic-bezier(.5,0,.2,1)", FALL = "cubic-bezier(.6,0,.9,.5)", SWING = "cubic-bezier(.45,0,.55,1)";
// Draw-on that hides the round cap while undrawn, then redraws by `end`%.
const redraw = (start, end) => `0%,100%{opacity:1;stroke-dashoffset:0}${start - 1}%{opacity:0;stroke-dashoffset:0}${start}%{opacity:0;stroke-dashoffset:1}${start + 4}%{opacity:1;stroke-dashoffset:1;animation-timing-function:${SWIFT}}${end}%{opacity:1;stroke-dashoffset:0}`;
// Press-dart-spring along a direction (dx, dy per unit).
const dart = (dx, dy, back, out) => `0%,100%{transform:translate(0,0)}18%{transform:translate(${-dx * back}px,${-dy * back}px);animation-timing-function:${SWIFT}}44%{transform:translate(${dx * out}px,${dy * out}px)}62%{transform:translate(${-dx * out * .18}px,${-dy * out * .18}px)}78%{transform:translate(0,0)}`;
exports.SET04_MOTIONS = [
    { name: "unlock", label: "Unlocked", description: "The key turns back, the shackle springs up and swings wide, then drops into place.", duration: 1000, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}20%{transform:translateY(0)}30%{transform:translateY(.7px)}46%{transform:translateY(-.2px)}60%{transform:translateY(0)}" },
            { paths: [1], origin: "16px 10px", frames: `0%,100%{transform:translateY(0) rotate(0)}20%{transform:translateY(0) rotate(0);animation-timing-function:${SPRING}}44%{transform:translateY(-1.2px) rotate(14deg)}66%{transform:translateY(.3px) rotate(-1.5deg)}80%{transform:translateY(0) rotate(.5deg)}` },
            { paths: [2], origin: "12px 15.5px", frames: "0%,100%{transform:rotate(0)}18%,50%{transform:rotate(-90deg)}64%{transform:rotate(0)}" },
        ] },
    // Kept so the redo in animation-redo.ts (which replaces recipes by name) has a slot; the eye-off in use is that one.
    { name: "eye-off", label: "Hidden", description: "Shakes its head: no peeking.", duration: 900, pathCount: 4, parts: [{ paths: [0, 1, 2, 3] }] },
    { name: "thumbs-up", label: "Like", description: "The hand rocks back, pumps the thumb up, and settles; the cuff follows a beat behind.", duration: 900, pathCount: 2, parts: [
            { paths: [0], origin: "9px 20.6px", frames: `0%,100%{transform:translateY(0) rotate(0)}16%{transform:translateY(.4px) rotate(6deg);animation-timing-function:${SWIFT}}42%{transform:translateY(-1.2px) rotate(-10deg)}62%{transform:translateY(.2px) rotate(3deg)}78%{transform:translateY(0) rotate(-1deg)}` },
            { paths: [1], frames: "0%,100%{transform:translateY(0)}16%{transform:translateY(.4px)}46%{transform:translateY(-.6px)}64%{transform:translateY(.1px)}80%{transform:translateY(0)}" },
        ] },
    { name: "play-circle", label: "Play", description: "The button presses in, the triangle kicks forward, and the ring gives.", duration: 850, pathCount: 2, parts: [
            { paths: [0], frames: "0%,100%{transform:scale(1)}18%{transform:scale(.96)}46%{transform:scale(1.04)}66%{transform:scale(1)}" },
            { paths: [1], origin: "12.3px 12px", frames: `0%,100%{transform:translateX(0) scale(1)}18%{transform:translateX(-.6px) scale(.8);animation-timing-function:${SPRING}}46%{transform:translateX(1.2px) scale(1.08)}66%{transform:translateX(-.2px) scale(1)}80%{transform:translateX(0) scale(1)}` },
        ] },
    { name: "volume", label: "Sound", description: "The cone kicks and the sound waves roll outward, one after the other.", duration: 950, pathCount: 3, parts: [
            { paths: [0], origin: "3px 12px", frames: "0%,100%{transform:scale(1,1)}14%{transform:scale(.94,.96)}30%{transform:scale(1.04,1.02)}46%{transform:scale(1,1)}" },
            { paths: [1], frames: "0%,100%{opacity:1;transform:translateX(0)}8%,18%{opacity:.15;transform:translateX(-1px)}44%{opacity:1;transform:translateX(.6px)}60%{opacity:1;transform:translateX(0)}" },
            { paths: [2], frames: "0%,100%{opacity:1;transform:translateX(0)}8%,30%{opacity:.15;transform:translateX(-1px)}58%{opacity:1;transform:translateX(.6px)}74%{opacity:1;transform:translateX(0)}" },
        ] },
    { name: "flag", label: "Report", description: "A gust catches the flag: it ripples off the pole and calms down.", duration: 1100, pathCount: 2, parts: [
            { paths: [0], origin: "5.6px 8.75px", easing: SWING, frames: "0%,100%{transform:skewY(0) scaleX(1)}16%{transform:skewY(-7deg) scaleX(.94)}36%{transform:skewY(6deg) scaleX(.97)}56%{transform:skewY(-4deg) scaleX(.99)}74%{transform:skewY(2deg) scaleX(1)}88%{transform:skewY(-.6deg) scaleX(1)}" },
            { paths: [1] },
        ] },
    { name: "map-pin", label: "Location", description: "The pin crouches, hops, and drops back onto its point with a squash.", duration: 900, pathCount: 2, parts: [
            { paths: [0, 1], origin: "12px 20.4px", frames: `0%,100%{transform:translateY(0) scale(1,1)}14%{transform:translateY(.4px) scale(1.05,.94)}40%{transform:translateY(-1.8px) scale(.98,1.02);animation-timing-function:${FALL}}60%{transform:translateY(0) scale(1.06,.93)}74%{transform:translateY(-.4px) scale(.99,1.01)}86%{transform:translateY(0) scale(1,1)}` },
        ] },
    { name: "share", label: "Share", description: "The source node pulses, and the two others light up in turn as the share reaches them.", duration: 950, pathCount: 5, parts: [
            { paths: [1], origin: "6px 12px", frames: "0%,100%{transform:scale(1)}12%{transform:scale(.8)}28%{transform:scale(1.25)}42%{transform:scale(1)}" },
            { paths: [0], origin: "18px 5.5px", frames: "0%,100%{transform:scale(1)}32%{transform:scale(1)}48%{transform:scale(1.25)}62%{transform:scale(1)}" },
            { paths: [2], origin: "18px 18.5px", frames: "0%,100%{transform:scale(1)}44%{transform:scale(1)}60%{transform:scale(1.25)}74%{transform:scale(1)}" },
            { paths: [3, 4] },
        ] },
    { name: "external-link", label: "Open in new tab", description: "The arrow pulls back into the box, darts out of the corner and springs home; the box flinches.", duration: 850, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translate(0,0)}40%{transform:translate(0,0)}50%{transform:translate(-.4px,.4px)}64%{transform:translate(0,0)}" },
            { paths: [1, 2], frames: dart(1, -1, 1, 1.6) },
        ] },
    { name: "logout", label: "Log out", description: "The arrow steps back, then darts out through the door and springs back; the door gives a little.", duration: 850, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateX(0)}40%{transform:translateX(0)}50%{transform:translateX(-.4px)}64%{transform:translateX(0)}" },
            { paths: [1, 2], frames: dart(1, 0, 1.4, 2.1) },
        ] },
    { name: "login", label: "Log in", description: "The arrow winds back and darts in through the door, which takes the push.", duration: 850, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateX(0)}40%{transform:translateX(0)}50%{transform:translateX(.5px)}64%{transform:translateX(0)}" },
            { paths: [1, 2], frames: dart(1, 0, 1.6, 2) },
        ] },
    { name: "gift", label: "Rewards", description: "The lid hops off the box, the bow loops perk up, and it all lands with a bump.", duration: 950, pathCount: 5, parts: [
            { paths: [0], frames: `0%,100%{transform:translateY(0)}16%{transform:translateY(.4px);animation-timing-function:${SWIFT}}40%{transform:translateY(-1.8px)}60%{transform:translateY(.3px)}74%{transform:translateY(0)}` },
            { paths: [3], origin: "12px 7.75px", frames: `0%,100%{transform:translateY(0) rotate(0)}16%{transform:translateY(.4px) rotate(0);animation-timing-function:${SWIFT}}40%{transform:translateY(-1.8px) rotate(12deg)}60%{transform:translateY(.3px) rotate(-3deg)}74%{transform:translateY(0) rotate(0)}` },
            { paths: [4], origin: "12px 7.75px", frames: `0%,100%{transform:translateY(0) rotate(0)}16%{transform:translateY(.4px) rotate(0);animation-timing-function:${SWIFT}}40%{transform:translateY(-1.8px) rotate(-12deg)}60%{transform:translateY(.3px) rotate(3deg)}74%{transform:translateY(0) rotate(0)}` },
            { paths: [1, 2], origin: "12px 20.8px", frames: "0%,100%{transform:scale(1,1)}54%{transform:scale(1,1)}62%{transform:scale(1.03,.96)}76%{transform:scale(1,1)}" },
        ] },
    { name: "folder-open", label: "Open folder", description: "The front flap eases shut, then swings open wide and settles back.", duration: 950, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], origin: "4.4px 20px", frames: `0%,100%{transform:rotate(0)}16%{transform:rotate(-3deg);animation-timing-function:${SWIFT}}44%{transform:rotate(10deg)}62%{transform:rotate(-1.5deg)}78%{transform:rotate(.5deg)}` },
        ] },
    { name: "printer", label: "Print", description: "The printer hums and feeds the page out in three steps, then pulls it back.", duration: 1100, pathCount: 3, parts: [
            { paths: [0, 1], frames: "0%,100%{transform:translateX(0)}12%{transform:translateX(.3px)}20%{transform:translateX(-.3px)}28%{transform:translateX(.3px)}36%{transform:translateX(-.3px)}44%{transform:translateX(.3px)}52%{transform:translateX(0)}" },
            { paths: [2], frames: "0%,100%{transform:translateY(0)}12%,18%{transform:translateY(.6px)}28%,34%{transform:translateY(1.2px)}44%,56%{transform:translateY(1.8px)}74%{transform:translateY(-.3px)}86%{transform:translateY(0)}" },
        ] },
    { name: "tag", label: "Tags", description: "Hanging from its hole, the tag swings like a price tag being flicked and comes to rest.", duration: 1150, pathCount: 2, parts: [
            { paths: [0, 1], origin: "8.7px 8.5px", easing: SWING, frames: "0%,100%{transform:rotate(0)}12%{transform:rotate(-10deg)}30%{transform:rotate(8deg)}48%{transform:rotate(-5deg)}64%{transform:rotate(3deg)}78%{transform:rotate(-1.2deg)}90%{transform:rotate(.4deg)}" },
        ] },
    { name: "signal", label: "Signal", description: "The bars drop and climb back one by one, from weakest to strongest.", duration: 850, pathCount: 4, parts: [
            ...[[0, 5.3], [1, 9.8], [2, 14.3], [3, 18.8]].map(([p, x]) => ({ paths: [p], origin: `${x}px 20.3px`, delay: p * 90, frames: "0%,100%{transform:scaleY(1)}14%{transform:scaleY(.35)}40%{transform:scaleY(1.12)}58%{transform:scaleY(.97)}72%{transform:scaleY(1)}" })),
        ] },
    { name: "hourglass", label: "Waiting", description: "Winds back, flips over end to end, and lands upright again.", duration: 1050, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], frames: `0%{transform:rotate(0)}16%{transform:rotate(-14deg);animation-timing-function:${SWIFT}}70%{transform:rotate(188deg)}84%{transform:rotate(178deg)}100%{transform:rotate(180deg)}` },
        ] },
    { name: "alarm", label: "Alarm", description: "The clock rattles and its two bells hop in turn, like it is going off.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 1], origin: "12px 13px", frames: "0%,100%{transform:rotate(0)}8%{transform:rotate(-5deg)}16%{transform:rotate(5deg)}24%{transform:rotate(-5deg)}32%{transform:rotate(5deg)}40%{transform:rotate(-4deg)}48%{transform:rotate(3deg)}56%{transform:rotate(-1.5deg)}64%{transform:rotate(0)}" },
            { paths: [2], frames: "0%,100%{transform:translateY(0)}8%{transform:translateY(-1px)}16%{transform:translateY(0)}24%{transform:translateY(-1px)}32%{transform:translateY(0)}40%{transform:translateY(-.8px)}48%{transform:translateY(0)}" },
            { paths: [3], frames: "0%,100%{transform:translateY(0)}12%{transform:translateY(-1px)}20%{transform:translateY(0)}28%{transform:translateY(-1px)}36%{transform:translateY(0)}44%{transform:translateY(-.8px)}52%{transform:translateY(0)}" },
        ] },
    { name: "compass", label: "Explore", description: "The needle swings to find north, overshoots each way and settles.", duration: 1150, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], easing: SWING, frames: "0%,100%{transform:rotate(0)}14%{transform:rotate(-35deg)}36%{transform:rotate(28deg)}54%{transform:rotate(-14deg)}70%{transform:rotate(6deg)}84%{transform:rotate(-2deg)}" },
        ] },
    { name: "dice", label: "Random", description: "The die crouches, hops and tumbles a quarter turn, and lands on the same face.", duration: 950, pathCount: 6, overflow: true, parts: [
            { paths: [0, 1, 2, 3, 4, 5], frames: `0%{transform:translateY(0) rotate(0) scale(1,1)}14%{transform:translateY(.5px) rotate(0) scale(1.04,.95);animation-timing-function:${SWIFT}}44%{transform:translateY(-1.2px) rotate(60deg) scale(1,1)}70%{transform:translateY(0) rotate(95deg) scale(1.03,.96)}84%{transform:translateY(0) rotate(88deg) scale(1,1)}100%{transform:translateY(0) rotate(90deg) scale(1,1)}` },
        ] },
    { name: "code", label: "Code", description: "The brackets pinch in and push apart while the slash flips over.", duration: 950, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{transform:translateX(0)}20%{transform:translateX(.8px);animation-timing-function:${SWIFT}}46%{transform:translateX(-1.3px)}64%{transform:translateX(.2px)}78%{transform:translateX(0)}` },
            { paths: [1], frames: `0%,100%{transform:translateX(0)}20%{transform:translateX(-.8px);animation-timing-function:${SWIFT}}46%{transform:translateX(1.3px)}64%{transform:translateX(-.2px)}78%{transform:translateX(0)}` },
            { paths: [2], frames: `0%{transform:rotate(0)}20%{transform:rotate(-12deg);animation-timing-function:${SWIFT}}70%{transform:rotate(186deg)}100%{transform:rotate(180deg)}` },
        ] },
    { name: "terminal", label: "Console", description: "The prompt nudges forward and the cursor blinks twice, ready for input.", duration: 1100, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1], frames: "0%,100%{transform:translateX(0)}14%{transform:translateX(-.6px)}34%{transform:translateX(1px)}50%{transform:translateX(0)}" },
            { paths: [2], frames: "0%,100%{opacity:1}30%{opacity:1}31%,45%{opacity:0}46%,60%{opacity:1}61%,75%{opacity:0}76%{opacity:1}" },
        ] },
    { name: "cloud-upload", label: "Sync up", description: "The arrow presses down, shoots up through the cloud and springs back; the cloud lifts with it.", duration: 900, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}18%{transform:translateY(.4px)}44%{transform:translateY(-.3px)}60%{transform:translateY(0)}" },
            { paths: [1, 2], frames: dart(0, -1, 1.2, 2.2) },
        ] },
    { name: "cloud-download", label: "Sync down", description: "The arrow lifts, drops onto the bottom of the cloud and rebounds; the cloud dips.", duration: 900, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}44%{transform:translateY(0)}52%{transform:translateY(.6px)}68%{transform:translateY(-.2px)}80%{transform:translateY(0)}" },
            { paths: [1, 2], frames: `0%,100%{transform:translateY(0)}20%{transform:translateY(-1.6px);animation-timing-function:${FALL}}46%{transform:translateY(1.4px)}62%{transform:translateY(-.5px)}78%{transform:translateY(.2px)}` },
        ] },
    { name: "trending-up", label: "Growth", description: "The line redraws from the bottom left and the arrowhead pops on when it arrives.", duration: 1050, pathCount: 2, parts: [
            { paths: [0], trace: true, frames: redraw(8, 56) },
            { paths: [1], origin: "21px 7px", frames: `0%,100%{opacity:1;transform:scale(1)}7%{opacity:1;transform:scale(1)}8%,52%{opacity:0;transform:scale(.5)}53%{opacity:1;transform:scale(.5);animation-timing-function:${SPRING}}72%{opacity:1;transform:scale(1.15)}86%{opacity:1;transform:scale(1)}` },
        ] },
    { name: "maximize", label: "Expand", description: "The two arrows pinch in, then push out to the corners and spring back.", duration: 850, pathCount: 4, parts: [
            { paths: [0, 1], frames: dart(1, -1, .8, 1.2) },
            { paths: [2, 3], frames: dart(-1, 1, .8, 1.2) },
        ] },
    { name: "lightbulb", label: "Ideas", description: "Clicks on: the base presses in and the bulb swells with a warm glow.", duration: 950, pathCount: 3, parts: [
            { paths: [0], origin: "12px 15.3px", frames: "0%,100%{transform:scale(1);fill:currentColor;fill-opacity:0}16%{transform:scale(.95);fill:currentColor;fill-opacity:0}40%{transform:scale(1.08);fill:currentColor;fill-opacity:.3}60%{transform:scale(.99);fill:currentColor;fill-opacity:.15}78%{transform:scale(1);fill:currentColor;fill-opacity:0}" },
            { paths: [1, 2], frames: "0%,100%{transform:translateY(0)}16%{transform:translateY(.5px)}40%{transform:translateY(-.3px)}56%{transform:translateY(0)}" },
        ] },
    { name: "scissors", label: "Cut", description: "Snip, snip: the blades open and close twice around the pivot.", duration: 950, pathCount: 4, parts: [
            { paths: [0, 2], origin: "12px 11.5px", frames: "0%,100%{transform:rotate(0)}16%{transform:rotate(-9deg)}30%{transform:rotate(4deg)}46%{transform:rotate(-9deg)}60%{transform:rotate(4deg)}74%{transform:rotate(-1deg)}86%{transform:rotate(0)}" },
            { paths: [1, 3], origin: "12px 11.5px", frames: "0%,100%{transform:rotate(0)}16%{transform:rotate(9deg)}30%{transform:rotate(-4deg)}46%{transform:rotate(9deg)}60%{transform:rotate(-4deg)}74%{transform:rotate(1deg)}86%{transform:rotate(0)}" },
        ] },
    { name: "timer", label: "Timer", description: "The button clicks down, then the hand sweeps one full lap and settles.", duration: 1150, pathCount: 4, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}10%{transform:translateY(0)}16%{transform:translateY(.3px)}26%{transform:translateY(0)}" },
            { paths: [1, 2], frames: "0%,100%{transform:translateY(0)}12%{transform:translateY(1px)}24%{transform:translateY(0)}" },
            { paths: [3], origin: "12px 13.5px", frames: `0%{transform:rotate(0)}20%{transform:rotate(0);animation-timing-function:${SWIFT}}80%{transform:rotate(368deg)}100%{transform:rotate(360deg)}` },
        ] },
    { name: "cloud-rain", label: "Rain", description: "The cloud gathers itself and the drops patter down one after another.", duration: 900, pathCount: 4, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}14%{transform:translateY(-.5px)}30%{transform:translateY(0)}" },
            ...[1, 2, 3].map((p, i) => ({ paths: [p], delay: i * 110, frames: "0%,100%{transform:translateY(0)}28%{transform:translateY(1.3px)}50%{transform:translateY(-.3px)}64%{transform:translateY(0)}" })),
        ] },
];
