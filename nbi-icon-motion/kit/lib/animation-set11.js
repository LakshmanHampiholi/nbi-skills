"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET11_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
const others = (n, used) => Array.from({ length: n }, (_, i) => i).filter(i => !used.includes(i));
const dart = (x, y, back = .8, go = 1.4) => `0%,100%{${(0, animation_redo_1.P)()}}20%{${(0, animation_redo_1.P)(-back * x, -back * y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.P)(go * x, go * y)}}70%{${(0, animation_redo_1.P)(-.25 * x, -.25 * y)}}86%{${(0, animation_redo_1.P)()}}`;
const tap = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}24%{${(0, animation_redo_1.P)(x, y)}}46%{${(0, animation_redo_1.P)()}}64%{${(0, animation_redo_1.P)(.55 * x, .55 * y)}}82%{${(0, animation_redo_1.P)()}}`;
const nod = (0, animation_set06_1.bump)(58, .4);
// side to side (or along an axis) and back: for a double arrow that has no single direction
const both = (x, y) => `0%,100%{${(0, animation_redo_1.P)()}}18%{${(0, animation_redo_1.P)(-1.1 * x, -1.1 * y)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}42%{${(0, animation_redo_1.P)(1.1 * x, 1.1 * y)}}62%{${(0, animation_redo_1.P)(-.4 * x, -.4 * y)}}80%{${(0, animation_redo_1.P)()}}`;
// a needle swings to find north and settles
const swing = `0%,100%{${(0, animation_redo_1.R)()}}16%{${(0, animation_redo_1.R)(-22)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.R)(16)}}60%{${(0, animation_redo_1.R)(-7)}}76%{${(0, animation_redo_1.R)(3)}}88%{${(0, animation_redo_1.R)()}}`;
const ticked = (name, label, description, n, tick) => ({ name, label, description, duration: 950, pathCount: n, parts: [{ paths: others(n, [tick]), frames: nod }, { paths: [tick], trace: true, frames: (0, animation_redo_1.merge)(nod, (0, animation_set06_1.redraw)(6, 26, 29, 56)) }] });
const slashed = (name, label, n, slash) => ({ name, label, description: "The slash lifts away and is drawn across again: switched off.", duration: 950, pathCount: n, parts: [{ paths: others(n, [slash]), frames: nod }, { paths: [slash], trace: true, frames: (0, animation_redo_1.merge)(nod, (0, animation_set06_1.redraw)(6, 28, 31, 60)) }] });
const darted = (name, label, description, n, x, y) => ({ name, label, description, duration: 750, pathCount: n, parts: [{ paths: others(n, []), frames: dart(x, y) }] });
const tapped = (name, label, n, x, y) => ({ name, label, description: "Two taps the way it points: this way.", duration: 750, pathCount: n, parts: [{ paths: others(n, []), frames: tap(1.3 * x, 1.3 * y) }] });
const ripple = (name, label, x, y) => ({ name, label, description: "Two taps the way they point, the back chevron following the front.", duration: 800, pathCount: 2, parts: [0, 1].map(i => ({ paths: [i], delay: i * 90, frames: tap(1.2 * x, 1.2 * y) })) });
const squeezed = (name, label, first, vertical, inward) => {
    const s = inward ? 1 : -1, mv = (v) => vertical ? (0, animation_redo_1.Y)(v) : (0, animation_redo_1.P)(v);
    const a = `0%,100%{${mv(0)}}20%{${mv(-.5 * s)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}48%{${mv(1.2 * s)}}68%{${mv(-.2 * s)}}84%{${mv(0)}}`, b = a.replace(/(-?[\d.]+)px/g, (_, v) => (-v) + "px");
    return { name, label, description: inward ? "The two chevrons drive toward each other, spring apart and settle." : "The two chevrons push apart, spring back and settle.", duration: 800, pathCount: 2, parts: [{ paths: [first], frames: a }, { paths: [1 - first], frames: b }] };
};
const boxed = (name, label, n, x, y, chevron) => ({ name, label, description: chevron ? "The chevron taps twice inside its frame, the way it points." : "The arrow pulls back and darts inside its frame; the frame nods when it lands.", duration: 800, pathCount: n,
    parts: [{ paths: [0], frames: chevron ? undefined : (0, animation_set06_1.bump)(50, .35) }, { paths: others(n, [0]), frames: chevron ? tap(1.1 * x, 1.1 * y) : dart(x, y, .7, 1.1) }] });
const nudged = (name, label, n, x, y) => ({ name, label, description: "A nudge each way along its arrows, then rest.", duration: 750, pathCount: n, parts: [{ paths: others(n, []), frames: both(x, y) }] });
const needle = (name, label, n, cx, cy) => ({ name, label, description: "The needle swings to find its heading and settles.", duration: 900, pathCount: n, parts: [{ paths: others(n, []), origin: `${cx}px ${cy}px`, frames: swing }] });
const PLUS = "The plus turns a quarter and clicks in; the whole icon gives a nod.", TICK = "The tick slips off and is signed again; the icon nods when it lands.", CROSS = "The cross turns a quarter and clicks in; the icon gives a nod.", MINUS = "The minus flips end over end and clicks in; the icon gives a nod.";
exports.SET11_MOTIONS = (0, animation_redo_1.soften)([
    ticked("cart-check", "Cart done", TICK, 5, 4),
    ticked("ticket-check", "Ticket done", TICK, 2, 1),
    ticked("mail-check", "Mail done", TICK, 3, 2),
    ticked("cloud-check", "Cloud done", TICK, 2, 1),
    ticked("copy-check", "Copy done", TICK, 3, 2),
    ticked("map-pin-check", "Place done", TICK, 2, 1),
    ticked("search-check", "Found", TICK, 3, 2),
    ticked("image-check", "Image done", TICK, 3, 2),
    ticked("heart-check", "Favourite done", TICK, 2, 1),
    ticked("clock-check", "Time done", TICK, 3, 2),
    slashed("navigation-off", "Navigation off", 3, 2),
    slashed("bell-off", "Bell off", 3, 2),
    slashed("calendar-off", "Calendar off", 6, 5),
    slashed("message-off", "Message off", 3, 2),
    slashed("bluetooth-off", "Bluetooth off", 5, 4),
    slashed("headphones-off", "Headphones off", 6, 5),
    slashed("mic-off", "Mic off", 6, 5),
    slashed("camera-off", "Camera off", 5, 4),
    slashed("flag-off", "Flag off", 4, 3),
    slashed("map-pin-off", "Map pin off", 4, 3),
    slashed("star-off", "Star off", 3, 2),
    slashed("bookmark-off", "Bookmark off", 3, 2),
    slashed("image-off", "Image off", 5, 4),
    slashed("wine-off", "Wine off", 6, 5),
    slashed("phone-off", "Phone off", 3, 2),
    slashed("video-off", "Video off", 4, 3),
    slashed("wifi-off", "Wifi off", 6, 5),
    slashed("shield-off", "Shield off", 3, 2),
    slashed("heart-off", "Heart off", 3, 2),
    slashed("bug-off", "Bug off", 10, 9),
    slashed("cloud-off", "Cloud off", 3, 2),
    slashed("link-off", "Link off", 4, 3),
    slashed("monitor-off", "Monitor off", 5, 4),
    slashed("power-off", "Power off", 4, 3),
    slashed("server-off", "Server off", 7, 6),
    slashed("alarm-off", "Alarm off", 5, 4),
    slashed("droplet-off", "Droplet off", 3, 2),
    slashed("timer-off", "Timer off", 5, 4),
    slashed("umbrella-off", "Umbrella off", 4, 3),
    slashed("zap-off", "Zap off", 4, 3),
    slashed("lightbulb-off", "Lightbulb off", 5, 4),
    darted("arrow-big-down", "Down", "Pulls back, darts down and springs home.", 1, 0, 1),
    darted("arrow-big-left", "Back", "Pulls back, darts left and springs home.", 1, -1, 0),
    darted("arrow-big-right", "Next", "Pulls back, darts right and springs home.", 1, 1, 0),
    darted("arrow-big-up", "Up", "Pulls back, darts up and springs home.", 1, 0, -1),
    boxed("arrow-circle-down", "Down", 3, 0, 1, false),
    boxed("arrow-circle-down-left", "Down left", 3, -0.7, 0.7, false),
    boxed("arrow-circle-down-right", "Down right", 3, 0.7, 0.7, false),
    boxed("arrow-circle-left", "Back", 3, -1, 0, false),
    boxed("arrow-circle-right", "Next", 3, 1, 0, false),
    boxed("arrow-circle-up", "Up", 3, 0, -1, false),
    boxed("arrow-circle-up-left", "Up left", 3, -0.7, -0.7, false),
    darted("arrow-down-from-line", "Pull from", "Pulls back and darts down, away from the line, then springs home.", 3, 0, 1),
    darted("arrow-down-right", "Down right", "Pulls back down its own line, darts out to the corner and springs home.", 2, 0.7, 0.7),
    { name: "arrow-down-up", label: "Sort", description: "The two arrows dart past each other, one down, one up, and spring home.", duration: 800, pathCount: 4, parts: [{ paths: [0, 1], frames: dart(0, 1) }, { paths: [2, 3], delay: 80, frames: dart(0, -1) }] },
    darted("arrow-left-from-line", "Pull from", "Pulls back and darts left, away from the line, then springs home.", 3, -1, 0),
    darted("arrow-left-to-line", "Send to end", "Pulls back and darts left to the line, then springs home.", 3, -1, 0),
    darted("arrow-right-from-line", "Pull from", "Pulls back and darts right, away from the line, then springs home.", 3, 1, 0),
    darted("arrow-right-to-line", "Send to end", "Pulls back and darts right to the line, then springs home.", 3, 1, 0),
    boxed("arrow-square-down", "Down", 3, 0, 1, false),
    boxed("arrow-square-down-left", "Down left", 3, -0.7, 0.7, false),
    boxed("arrow-square-down-right", "Down right", 3, 0.7, 0.7, false),
    boxed("arrow-square-left", "Back", 3, -1, 0, false),
    boxed("arrow-square-right", "Next", 3, 1, 0, false),
    boxed("arrow-square-up", "Up", 3, 0, -1, false),
    boxed("arrow-square-up-left", "Up left", 3, -0.7, -0.7, false),
    darted("arrow-up-from-line", "Pull from", "Pulls back and darts up, away from the line, then springs home.", 3, 0, -1),
    darted("arrow-up-left", "Up left", "Pulls back down its own line, darts out to the corner and springs home.", 2, -0.7, -0.7),
    darted("arrow-up-to-line", "Send to end", "Pulls back and darts up to the line, then springs home.", 3, 0, -1),
    tapped("caret-down", "Down", 1, 0, 1),
    tapped("caret-left", "Back", 1, -1, 0),
    tapped("caret-right", "Next", 1, 1, 0),
    tapped("caret-up", "Up", 1, 0, -1),
    tapped("chevron-first", "First", 2, -1, 0),
    tapped("chevron-last", "Last", 2, 1, 0),
    tapped("chevron-left", "Back", 1, -1, 0),
    tapped("chevron-up", "Up", 1, 0, -1),
    ripple("chevrons-down", "Down", 0, 1),
    squeezed("chevrons-down-up", "Collapse", 0, true, true),
    ripple("chevrons-left", "Back", -1, 0),
    squeezed("chevrons-left-right", "Expand", 0, false, false),
    ripple("chevrons-right", "Next", 1, 0),
    squeezed("chevrons-right-left", "Collapse", 0, false, true),
    ripple("chevrons-up", "Up", 0, -1),
    darted("corner-down-left", "Back", "Pulls back along its turn, darts left and springs home.", 2, -1, 0),
    darted("corner-down-right", "Next", "Pulls back along its turn, darts right and springs home.", 2, 1, 0),
    darted("corner-left-down", "Down", "Pulls back along its turn, darts down and springs home.", 2, 0, 1),
    darted("corner-left-up", "Up", "Pulls back along its turn, darts up and springs home.", 2, 0, -1),
    darted("corner-right-down", "Down", "Pulls back along its turn, darts down and springs home.", 2, 0, 1),
    darted("corner-right-up", "Up", "Pulls back along its turn, darts up and springs home.", 2, 0, -1),
    darted("corner-up-left", "Back", "Pulls back along its turn, darts left and springs home.", 2, -1, 0),
    darted("corner-up-right", "Next", "Pulls back along its turn, darts right and springs home.", 2, 1, 0),
    { name: "move", label: "Move", description: "Winds back and turns a quarter: the four arrows trade places and it is the same sign again.", duration: 900, pathCount: 6, parts: [{ paths: [0, 1, 2, 3, 4, 5], frames: animation_set06_1.quarter }] },
    nudged("move-diagonal", "Resize", 3, .7, .7),
    nudged("move-diagonal-2", "Resize", 3, .7, -.7),
    nudged("move-horizontal", "Side to side", 3, 1, 0),
    nudged("move-vertical", "Up and down", 3, 0, 1),
    needle("navigation", "Navigate", 1, 12.25, 11.76),
    needle("navigation-2", "Navigate", 1, 12, 12.21),
    boxed("arrow-circle-up-right", "Up right", 3, 0.7, -0.7, false),
    boxed("arrow-square-up-right", "Up right", 3, 0.7, -0.7, false),
    boxed("chevron-circle-down", "Down", 2, 0, 1, true),
    boxed("chevron-circle-left", "Back", 2, -1, 0, true),
    boxed("chevron-circle-right", "Next", 2, 1, 0, true),
    boxed("chevron-circle-up", "Up", 2, 0, -1, true),
    boxed("chevron-square-down", "Down", 2, 0, 1, true),
    boxed("chevron-square-left", "Back", 2, -1, 0, true),
    boxed("chevron-square-right", "Next", 2, 1, 0, true),
    boxed("chevron-square-up", "Up", 2, 0, -1, true),
    nudged("arrow-up-down", "Up and down", 3, 0, 1),
]);
