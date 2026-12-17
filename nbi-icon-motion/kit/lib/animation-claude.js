"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLAUDE_MOTIONS = void 0;
const SPRING = "cubic-bezier(.34,1.56,.64,1)", SWIFT = "cubic-bezier(.5,0,.2,1)", FALL = "cubic-bezier(.6,0,.9,.5)";
exports.CLAUDE_MOTIONS = [
    { name: "trash", label: "Delete", description: "The lid hinges open, hangs for a beat, and drops; the bin takes the hit.", duration: 900, pathCount: 5, overflow: true, parts: [
            { paths: [1, 2], origin: "3.5px 6px", frames: "0%,100%{transform:translateY(0) rotate(0)}12%{transform:translateY(.5px) rotate(0)}42%,58%{transform:translateY(-2.2px) rotate(-17deg)}76%{transform:translateY(.4px) rotate(2.5deg)}88%{transform:translateY(0) rotate(-1deg)}" },
            { paths: [0, 3, 4], origin: "12px 21px", frames: "0%,100%{transform:scale(1,1)}70%{transform:scale(1,1)}80%{transform:scale(1.03,.95)}" },
        ] },
    { name: "send", label: "Send", description: "Pulls back, darts forward with a speed line, and springs home. It never leaves its seat.", duration: 800, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{transform:translateX(0) scale(1,1)}22%{transform:translateX(-1.6px) scale(.95,1.04);animation-timing-function:${SWIFT}}48%{transform:translateX(3px) scale(1.07,.95)}68%{transform:translateX(-.5px) scale(.99,1.01)}84%{transform:translateX(.2px) scale(1,1)}` },
            { paths: [1], origin: "11.8px 12px", frames: `0%,100%{transform:translateX(0) scaleX(1)}22%{transform:translateX(-1.6px) scaleX(.55);animation-timing-function:${SWIFT}}48%{transform:translateX(3px) scaleX(1.6)}68%{transform:translateX(-.5px) scaleX(.95)}84%{transform:translateX(.2px) scaleX(1)}` },
        ] },
    { name: "download", label: "Download", description: "The arrow lifts, drops into the tray and rebounds; the tray gives under it.", duration: 900, pathCount: 3, parts: [
            { paths: [1, 2], frames: `0%,100%{transform:translateY(0)}22%{transform:translateY(-2px);animation-timing-function:${FALL}}48%{transform:translateY(2.4px)}66%{transform:translateY(-1px)}82%{transform:translateY(.4px)}` },
            { paths: [0], frames: "0%,100%{transform:translateY(0)}44%{transform:translateY(0)}54%{transform:translateY(1.1px)}74%{transform:translateY(-.3px)}" },
        ] },
    { name: "heart", label: "Favourites", description: "Two beats, the second softer, with a brief flush of colour.", duration: 900, pathCount: 1, parts: [
            { paths: [0], origin: "12px 12.5px", frames: "0%,100%{transform:scale(1);fill:currentColor;fill-opacity:0}12%{transform:scale(.92);fill:currentColor;fill-opacity:0}30%{transform:scale(1.16);fill:currentColor;fill-opacity:.2}44%{transform:scale(.98);fill:currentColor;fill-opacity:.12}58%{transform:scale(1.08);fill:currentColor;fill-opacity:.1}" },
        ] },
    { name: "lock-01", label: "Security", description: "The key turns, the shackle pops, then everything clicks shut.", duration: 950, pathCount: 3, parts: [
            { paths: [2], origin: "12px 15.5px", frames: "0%,100%{transform:rotate(0)}20%,62%{transform:rotate(90deg)}78%{transform:rotate(0)}" },
            { paths: [1], frames: `0%,100%{transform:translateY(0)}16%{transform:translateY(0);animation-timing-function:${SPRING}}38%{transform:translateY(-1.7px)}60%{transform:translateY(-1.7px);animation-timing-function:cubic-bezier(.7,0,1,.6)}74%{transform:translateY(.7px)}` },
            { paths: [0], frames: "0%,100%{transform:translateY(0)}70%{transform:translateY(0)}78%{transform:translateY(.9px)}88%{transform:translateY(-.3px)}" },
        ] },
    { name: "copy", label: "Duplicate", description: "The two sheets slide together into one, then spring apart: one becomes two.", duration: 1000, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{transform:translate(0,0)}30%{transform:translate(-2.75px,-2.75px)}46%{transform:translate(-2.75px,-2.75px);animation-timing-function:${SWIFT}}74%{transform:translate(.8px,.8px)}88%{transform:translate(-.2px,-.2px)}` },
            { paths: [1], frames: `0%,100%{transform:translate(0,0)}30%{transform:translate(2.75px,2.75px)}46%{transform:translate(2.75px,2.75px);animation-timing-function:${SWIFT}}74%{transform:translate(-.8px,-.8px)}88%{transform:translate(.2px,.2px)}` },
        ] },
    { name: "refresh", label: "Refresh", description: "Winds up, makes one full turn, and settles just past the mark.", duration: 1000, pathCount: 2, parts: [
            { paths: [0, 1], frames: `0%{transform:rotate(0)}14%{transform:rotate(-24deg);animation-timing-function:${SWIFT}}78%{transform:rotate(372deg)}100%{transform:rotate(360deg)}` },
        ] },
    { name: "eye", label: "Preview", description: "Glances left, glances right, and blinks.", duration: 1100, pathCount: 2, parts: [
            { paths: [0], frames: "0%,100%{transform:scaleY(1)}80%{transform:scaleY(1);animation-timing-function:ease-in}87%{transform:scaleY(.08);animation-timing-function:ease-out}95%{transform:scaleY(1)}" },
            { paths: [1], frames: "0%,100%{transform:translateX(0) scaleY(1)}18%,30%{transform:translateX(-1.9px) scaleY(1)}50%,62%{transform:translateX(1.9px) scaleY(1)}76%{transform:translateX(0) scaleY(1)}80%{transform:translateX(0) scaleY(1);animation-timing-function:ease-in}87%{transform:translateX(0) scaleY(.08);animation-timing-function:ease-out}95%{transform:translateX(0) scaleY(1)}" },
        ] },
    { name: "wifi", label: "Network", description: "The signal dims, then builds outward from the dot, one arc at a time.", duration: 1000, pathCount: 4, parts: [
            { paths: [3], origin: "12px 18.3px", frames: "0%,100%{transform:scale(1)}22%{transform:scale(1.5)}50%{transform:scale(1)}" },
            { paths: [0], frames: "0%,100%{opacity:1;transform:translateY(0)}10%,22%{opacity:.18;transform:translateY(1.2px)}52%{opacity:1;transform:translateY(0)}" },
            { paths: [1], frames: "0%,100%{opacity:1;transform:translateY(0)}10%,38%{opacity:.18;transform:translateY(1.2px)}68%{opacity:1;transform:translateY(0)}" },
            { paths: [2], frames: "0%,100%{opacity:1;transform:translateY(0)}10%,54%{opacity:.18;transform:translateY(1.2px)}84%{opacity:1;transform:translateY(0)}" },
        ] },
    { name: "check-circle", label: "Completed", description: "The ring draws from the top, the tick follows, and the whole thing gives one small pop.", duration: 950, pathCount: 2, parts: [
            { paths: [0], trace: true, frames: "0%,100%{stroke-dashoffset:0;transform:rotate(-90deg) scale(1)}2%{stroke-dashoffset:1;transform:rotate(-90deg) scale(1);animation-timing-function:cubic-bezier(.6,0,.3,1)}52%,74%{stroke-dashoffset:0;transform:rotate(-90deg) scale(1)}86%{stroke-dashoffset:0;transform:rotate(-90deg) scale(1.09)}" },
            { paths: [1], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0;transform:scale(1)}2%,48%{opacity:0;stroke-dashoffset:1;transform:scale(1)}49%{opacity:1;stroke-dashoffset:1;transform:scale(1)}74%{opacity:1;stroke-dashoffset:0;transform:scale(1)}86%{opacity:1;stroke-dashoffset:0;transform:scale(1.09)}" },
        ] },
    { name: "mail-01", label: "Mail", description: "The envelope crouches, hops, and its flap redraws as it lands.", duration: 950, pathCount: 2, parts: [
            { paths: [0], origin: "12px 19px", frames: "0%,100%{transform:translateY(0) rotate(0) scale(1,1)}18%{transform:translateY(0) rotate(0) scale(1.03,.95)}40%{transform:translateY(-1.6px) rotate(-3deg) scale(1,1)}62%{transform:translateY(0) rotate(0) scale(1.02,.97)}80%{transform:translateY(0) rotate(0) scale(1,1)}" },
            { paths: [1], trace: true, origin: "12px 19px", frames: "0%,100%{stroke-dashoffset:0;transform:translateY(0) rotate(0) scale(1,1)}18%{stroke-dashoffset:0;transform:translateY(0) rotate(0) scale(1.03,.95)}40%{stroke-dashoffset:.96;transform:translateY(-1.6px) rotate(-3deg) scale(1,1)}62%{stroke-dashoffset:.2;transform:translateY(0) rotate(0) scale(1.02,.97)}80%{stroke-dashoffset:0;transform:translateY(0) rotate(0) scale(1,1)}" },
        ] },
    { name: "message-03", label: "Messages", description: "Someone is typing: the three dots hop one after another.", duration: 800, pathCount: 4, parts: [
            { paths: [0], origin: "5px 19px", frames: "0%,100%{transform:scale(1)}16%{transform:scale(.97)}40%{transform:scale(1.02)}64%{transform:scale(1)}" },
            ...[1, 2, 3].map((p, i) => ({ paths: [p], delay: i * 120, frames: "0%,100%{transform:translateY(0)}28%{transform:translateY(-2.3px)}52%{transform:translateY(.5px)}68%{transform:translateY(0)}" })),
        ] },
    { name: "layers", label: "Layers", description: "The top sheet presses down onto the one below, then both spring apart and settle.", duration: 1000, pathCount: 2, parts: [
            { paths: [0], frames: `0%,100%{transform:translateY(0)}26%{transform:translateY(1.5px)}38%{transform:translateY(1.5px);animation-timing-function:${SPRING}}62%{transform:translateY(-1.3px)}78%{transform:translateY(.35px)}90%{transform:translateY(0)}` },
            { paths: [1], frames: `0%,100%{transform:translateY(0)}26%{transform:translateY(-1.3px)}32%{transform:translateY(-1.3px);animation-timing-function:${SPRING}}54%{transform:translateY(1px)}70%{transform:translateY(-.25px)}84%{transform:translateY(0)}` },
        ] },
    { name: "clock", label: "Recent", description: "The hands wind back a touch, sweep once around the dial, and settle.", duration: 1100, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [1], frames: `0%{transform:rotate(0)}12%{transform:rotate(-14deg);animation-timing-function:${SWIFT}}80%{transform:rotate(367deg)}100%{transform:rotate(360deg)}` },
        ] },
    { name: "sun", label: "Appearance", description: "The core breathes in while the rays turn and reach out.", duration: 900, pathCount: 9, parts: [
            { paths: [0], frames: "0%,100%{transform:scale(1)}30%{transform:scale(.88)}62%{transform:scale(1.07)}" },
            { paths: [1, 2, 3, 4, 5, 6, 7, 8], frames: "0%{transform:rotate(0) scale(1)}45%{transform:rotate(30deg) scale(1.13)}100%{transform:rotate(45deg) scale(1)}" },
        ] },
    { name: "star", label: "Starred", description: "Dips back, twirls one point round with a pop, and lands as the same star.", duration: 900, pathCount: 1, parts: [
            { paths: [0], origin: "12px 12.67px", frames: `0%{transform:rotate(0) scale(1)}26%{transform:rotate(-14deg) scale(.9);animation-timing-function:${SWIFT}}66%{transform:rotate(80deg) scale(1.13)}100%{transform:rotate(72deg) scale(1)}` },
        ] },
    { name: "camera", label: "Capture", description: "The button presses, the lens snaps shut and flashes open.", duration: 850, pathCount: 3, parts: [
            { paths: [0], frames: "0%,100%{transform:translateY(0)}32%{transform:translateY(.5px)}52%{transform:translateY(-.2px)}70%{transform:translateY(0)}" },
            { paths: [1], frames: "0%,100%{transform:translateY(0)}26%{transform:translateY(.9px)}50%{transform:translateY(0)}" },
            { paths: [2], origin: "12px 13.4px", frames: `0%,100%{transform:scale(1);fill:currentColor;fill-opacity:0}30%{transform:scale(.72);fill:currentColor;fill-opacity:0;animation-timing-function:${SPRING}}48%{transform:scale(1.08);fill:currentColor;fill-opacity:.3}72%{transform:scale(1);fill:currentColor;fill-opacity:0}` },
        ] },
    { name: "link", label: "Links", description: "The two halves pull apart, then snap back together.", duration: 900, pathCount: 3, parts: [
            { paths: [0], frames: `0%,100%{transform:translate(0,0)}32%{transform:translate(-1.5px,1.5px)}46%{transform:translate(-1.5px,1.5px);animation-timing-function:${SWIFT}}66%{transform:translate(.5px,-.5px)}82%{transform:translate(-.15px,.15px)}` },
            { paths: [1], frames: `0%,100%{transform:translate(0,0)}32%{transform:translate(1.5px,-1.5px)}46%{transform:translate(1.5px,-1.5px);animation-timing-function:${SWIFT}}66%{transform:translate(-.5px,.5px)}82%{transform:translate(.15px,-.15px)}` },
            { paths: [2], frames: `0%,100%{transform:scale(1)}32%{transform:scale(.45)}46%{transform:scale(.45);animation-timing-function:${SWIFT}}66%{transform:scale(1.12)}82%{transform:scale(1)}` },
        ] },
    { name: "rocket", label: "Launch", description: "Leans back, kicks forward with a flare from the engine, and glides home.", duration: 1000, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3], origin: "7px 17px", frames: `0%,100%{transform:translate(0,0) rotate(0)}18%{transform:translate(-1.1px,1.1px) rotate(-5deg);animation-timing-function:${SWIFT}}46%{transform:translate(2.1px,-2.1px) rotate(2deg)}66%{transform:translate(1.5px,-1.5px) rotate(0)}84%{transform:translate(-.3px,.3px) rotate(0)}` },
            { paths: [4], origin: "7.4px 16.6px", frames: `0%,100%{opacity:1;transform:translate(0,0) scale(1)}18%{opacity:.4;transform:translate(-1.1px,1.1px) scale(.6);animation-timing-function:${SWIFT}}46%{opacity:1;transform:translate(1.1px,-1.1px) scale(1.35)}66%{opacity:1;transform:translate(1px,-1px) scale(1.1)}84%{opacity:1;transform:translate(-.3px,.3px) scale(.9)}` },
        ] },
    { name: "arrow-down-to-line", label: "Save to disk", description: "Download, the second take: the arrow sinks through the line and the next one drops in from above.", duration: 1200, pathCount: 3, parts: [
            { paths: [0, 1], clip: [1.5, 19.5], frames: `0%,100%{opacity:1;transform:translateY(0)}12%{opacity:1;transform:translateY(-1.2px);animation-timing-function:${FALL}}42%{opacity:1;transform:translateY(17px)}43%{opacity:0;transform:translateY(17px)}44%,88%{opacity:0;transform:translateY(0)}89%{opacity:1;transform:translateY(0)}` },
            { paths: [], copyPaths: [0, 1], hidden: true, clip: [1.5, 19.5], frames: "0%,100%{opacity:0;transform:translateY(0)}29%{opacity:0;transform:translateY(-17px)}30%{opacity:1;transform:translateY(-17px);animation-timing-function:cubic-bezier(.3,0,.5,1)}62%{opacity:1;transform:translateY(1.2px)}74%{opacity:1;transform:translateY(-.5px)}84%,88%{opacity:1;transform:translateY(0)}89%{opacity:0;transform:translateY(0)}" },
            { paths: [2], frames: "0%,100%{transform:translateY(0)}34%{transform:translateY(.9px)}46%{transform:translateY(0)}64%{transform:translateY(1px)}78%{transform:translateY(-.25px)}90%{transform:translateY(0)}" },
        ] },
    // set 03
    { name: "upload", label: "Upload", description: "The arrow presses into the tray, springs up on a stretching stem, and settles.", duration: 950, pathCount: 3, parts: [
            { paths: [2], frames: `0%,100%{transform:translateY(0)}20%{transform:translateY(1.4px);animation-timing-function:${SWIFT}}46%{transform:translateY(-2.3px)}64%{transform:translateY(.5px)}80%{transform:translateY(-.2px)}` },
            { paths: [1], origin: "12px 13.6px", frames: `0%,100%{transform:scaleY(1)}20%{transform:scaleY(.863);animation-timing-function:${SWIFT}}46%{transform:scaleY(1.225)}64%{transform:scaleY(.95)}80%{transform:scaleY(1.02)}` },
            { paths: [0], frames: "0%,100%{transform:translateY(0)}20%{transform:translateY(.7px)}40%{transform:translateY(-.3px)}56%{transform:translateY(0)}" },
        ] },
    { name: "key", label: "API keys", description: "Picked up by its ring, the key swings like a real one on a finger and comes to rest.", duration: 1200, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], origin: "8.3px 15.8px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0)}12%{transform:rotate(-9deg)}30%{transform:rotate(8deg)}48%{transform:rotate(-6deg)}64%{transform:rotate(4deg)}78%{transform:rotate(-2deg)}90%{transform:rotate(.6deg)}" },
        ] },
    { name: "image", label: "Images", description: "The landscape redraws itself, then the sun comes up.", duration: 1150, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1], trace: true, frames: `0%,100%{opacity:1;stroke-dashoffset:0}6%{opacity:0;stroke-dashoffset:0}7%{opacity:0;stroke-dashoffset:1}12%{opacity:1;stroke-dashoffset:1;animation-timing-function:${SWIFT}}60%{opacity:1;stroke-dashoffset:0}` },
            { paths: [2], origin: "15.55px 7.75px", frames: `0%,100%{transform:translateY(0) scale(1)}12%{transform:translateY(2.4px) scale(.6)}52%{transform:translateY(2.4px) scale(.6);animation-timing-function:${SPRING}}80%{transform:translateY(0) scale(1.1)}92%{transform:translateY(0) scale(1)}` },
        ] },
    { name: "shield-check", label: "Protected", description: "The shield braces, the tick draws itself, and everything settles.", duration: 1000, pathCount: 2, parts: [
            { paths: [0], frames: "0%,100%{transform:scale(1)}18%{transform:scale(.93)}50%{transform:scale(1.07)}68%{transform:scale(.99)}82%{transform:scale(1)}" },
            { paths: [1], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0;transform:scale(1)}10%{opacity:0;stroke-dashoffset:0;transform:scale(.96)}11%,26%{opacity:0;stroke-dashoffset:1;transform:scale(.93)}27%{opacity:1;stroke-dashoffset:1;transform:scale(.94)}50%{opacity:1;stroke-dashoffset:.25;transform:scale(1.07)}68%{opacity:1;stroke-dashoffset:0;transform:scale(.99)}82%{opacity:1;stroke-dashoffset:0;transform:scale(1)}" },
        ] },
    { name: "bell-01", label: "Reminders", description: "The bell swings and the clapper, hung from its rim, chases along it.", duration: 1150, pathCount: 2, parts: [
            { paths: [0], origin: "12px 3.5px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0)}14%{transform:rotate(13deg)}32%{transform:rotate(-11deg)}50%{transform:rotate(8deg)}66%{transform:rotate(-5deg)}80%{transform:rotate(2deg)}" },
            { paths: [1], origin: "12px 3.5px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0) translateX(0)}14%{transform:rotate(13deg) translateX(-.8px)}32%{transform:rotate(-11deg) translateX(.7px)}50%{transform:rotate(8deg) translateX(-.5px)}66%{transform:rotate(-5deg) translateX(.3px)}80%{transform:rotate(2deg) translateX(-.1px)}" },
        ] },
    { name: "plane-takeoff", label: "Departures", description: "Sits level on the runway, rolls forward, lifts its nose and climbs away.", duration: 1300, pathCount: 2, parts: [
            { paths: [0], origin: "12px 10px", frames: `0%,100%{transform:translate(0,0) rotate(0)}14%{transform:translate(-1.2px,3.4px) rotate(20deg)}46%{transform:translate(.4px,3.3px) rotate(19deg);animation-timing-function:${SWIFT}}76%{transform:translate(.9px,-.7px) rotate(-4deg)}90%{transform:translate(-.2px,.2px) rotate(1deg)}` },
            { paths: [1], frames: "0%,100%{transform:translateX(0)}14%{transform:translateX(0)}46%{transform:translateX(-1.2px)}76%{transform:translateX(.3px)}" },
        ] },
    { name: "plane-landing", label: "Arrivals", description: "Flares, touches the runway, bounces once and climbs back for another go.", duration: 1300, pathCount: 2, parts: [
            { paths: [0], origin: "13px 9px", frames: `0%,100%{transform:translate(0,0) rotate(0)}14%{transform:translate(-1.2px,-1.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.5,0,.8,.6)}48%{transform:translate(0,4px) rotate(-14deg)}58%{transform:translate(.3px,3.2px) rotate(-12deg)}68%{transform:translate(.5px,4px) rotate(-14deg);animation-timing-function:${SWIFT}}92%{transform:translate(0,-.3px) rotate(1deg)}` },
            { paths: [1], frames: "0%,100%{transform:translateY(0)}46%{transform:translateY(0)}54%{transform:translateY(.7px)}64%{transform:translateY(-.2px)}70%{transform:translateY(.4px)}82%{transform:translateY(0)}" },
        ] },
];
