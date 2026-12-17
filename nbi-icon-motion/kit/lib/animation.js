"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holdCss = exports.motionFrame = exports.unscale = exports.HOLD_JS = exports.ANIMATION_USAGE = exports.ANIMATED_UPGRADE = exports.canAnimate = exports.ANIMATED_FORMATS = exports.getMotion = exports.ALL_MOTIONS = exports.MOTIONS = void 0;
exports.motionPaths = motionPaths;
exports.motionCss = motionCss;
exports.accentPaths = accentPaths;
exports.renderAnimated = renderAnimated;
// Original hover choreography. Rest geometry is unchanged; temporary layers use the same engine.
const animation_claude_1 = require("./animation-claude");
const animation_redo_1 = require("./animation-redo");
const animation_set04_1 = require("./animation-set04");
const animation_set06_1 = require("./animation-set06");
const animation_set07_1 = require("./animation-set07");
const animation_set08_1 = require("./animation-set08");
const animation_set09_1 = require("./animation-set09");
const animation_set10_1 = require("./animation-set10");
const animation_set11_1 = require("./animation-set11");
const animation_set12_1 = require("./animation-set12");
const animation_set13_1 = require("./animation-set13");
const animation_set14_1 = require("./animation-set14");
const animation_set15_1 = require("./animation-set15");
const animation_set16_1 = require("./animation-set16");
const animation_set17_1 = require("./animation-set17");
const animation_set18_1 = require("./animation-set18");
const animation_set19_1 = require("./animation-set19");
const motion_shapes_1 = require("./motion-shapes");
const svg_1 = require("./svg");
exports.MOTIONS = [
    { name: "home-01", label: "Home", description: "A small anticipation, a buoyant lift, and a soft landing at home.", duration: 1050, pathCount: 2, parts: [
            { paths: [0, 1], origin: "12px 20.83px", easing: "cubic-bezier(.33,0,.2,1)", frames: "0%,100%{transform:translateY(0) scale(1,1)}16%{transform:translateY(0) scale(1.035,.93)}38%{transform:translateY(-1.3px) scale(.98,1.01)}58%{transform:translateY(0) scale(1.025,.965)}76%{transform:translateY(-.3px) scale(.995,1.005)}92%{transform:translateY(0) scale(1,1)}" },
        ] },
    { name: "search-01", label: "Search", description: "The magnifier searches along a small arc, then focuses back into place.", duration: 1200, pathCount: 2, parts: [
            { paths: [0, 1], origin: "11px 11px", easing: "cubic-bezier(.45,0,.2,1)", frames: "0%,100%{transform:translate(0,0) rotate(0) scale(1)}15%{transform:translate(.35px,.35px) rotate(3deg) scale(.96)}38%{transform:translate(-.9px,.6px) rotate(-14deg) scale(.92)}62%{transform:translate(.7px,-.5px) rotate(9deg) scale(.96)}82%{transform:translate(-.1px,.1px) rotate(-2deg) scale(1)}" },
        ] },
    { name: "inbox", label: "Inbox", description: "A message drops in and lands in the tray; the tray gives and springs back.", duration: 1100, pathCount: 2, parts: [
            { paths: [0] },
            { paths: [], extra: motion_shapes_1.motionShapes.delivery, hidden: true, frames: "0%,100%{opacity:0;transform:translateY(-.8px)}10%{opacity:0;transform:translateY(-.8px)}24%{opacity:1;transform:translateY(0)}32%{opacity:1;transform:translateY(-.4px);animation-timing-function:cubic-bezier(.6,0,.9,.5)}52%{opacity:1;transform:translateY(3.2px)}60%{opacity:1;transform:translateY(2.6px)}68%{opacity:1;transform:translateY(3px)}82%{opacity:0;transform:translateY(3px)}" },
            { paths: [1], frames: "0%,100%{transform:translateY(0)}50%{transform:translateY(0)}58%{transform:translateY(1px)}70%{transform:translateY(-.3px)}82%{transform:translateY(0)}" },
        ] },
    { name: "folder-01", label: "Projects", description: "The folder pops open, its front panel swings forward and settles, then it snaps shut.", duration: 1250, pathCount: 1, parts: [
            { paths: [0], origin: "12px 20px", frames: "0%,100%{opacity:1;transform:scale(1,1)}10%{opacity:1;transform:scale(1.03,.95)}15%{opacity:0;transform:scale(1.02,.97)}16%,82%{opacity:0;transform:scale(1,1)}86%{opacity:0;transform:scale(1.025,.96)}91%{opacity:1;transform:scale(1.025,.96)}" },
            { paths: [], extra: ["M 4.86 17 L 3.43 8.53 C 3.43 7.8 3.43 6.22 4.36 5.19 C 4.44 5.1 4.53 5.01 4.62 4.93 C 5.65 4 7.23 4 7.96 4 C 8.23 4 8.69 4 9.09 4.19 C 9.49 4.39 9.78 4.75 9.94 4.95 L 10.29 5.38 C 10.59 5.76 10.87 6.12 11.28 6.31 C 11.68 6.5 12.14 6.5 12.61 6.5 L 13.93 6.5 C 14.23 6.5 15.71 6.5 16.74 7.43 C 16.83 7.51 16.92 7.6 17.01 7.69 C 17.93 8.72 17.93 10.2 17.93 10.5"], hidden: true, origin: "12px 20px", frames: "0%,100%{opacity:0;transform:scale(1,1)}10%{opacity:0;transform:scale(1.03,.95)}15%{opacity:1;transform:scale(1.02,.97)}26%,80%{opacity:1;transform:scale(1,1)}86%{opacity:1;transform:scale(1.025,.96)}91%{opacity:0;transform:scale(1.025,.96)}" },
            { paths: [], extra: ["M 5.92 12.73 C 6.22 11.86 6.43 11.23 6.94 10.86 C 7.45 10.5 8.12 10.5 9.04 10.5 L 16.01 10.5 C 18.46 10.5 19.71 10.5 20.29 11.32 C 20.87 12.13 20.47 13.31 19.68 15.63 C 18.96 17.73 18.6 18.79 17.75 19.39 C 16.9 20 15.78 20 13.56 20 L 11.12 20 C 8.38 20 6.31 20 5.34 18.64 C 4.36 17.28 5.03 15.32 5.92 12.73 Z"], hidden: true, origin: "10.4px 20px", frames: "0%,100%{opacity:0;transform:skewX(15deg) scaleY(.8)}10%{opacity:0;transform:skewX(15deg) scaleY(.8)}15%{opacity:1;transform:skewX(13deg) scaleY(.84);animation-timing-function:cubic-bezier(.3,1.5,.5,1)}38%{opacity:1;transform:skewX(-3deg) scaleY(1.04)}52%{opacity:1;transform:skewX(1.2deg) scaleY(.99)}64%,74%{opacity:1;transform:skewX(0) scaleY(1);animation-timing-function:cubic-bezier(.6,0,.9,.5)}86%{opacity:1;transform:skewX(14deg) scaleY(.82)}91%{opacity:0;transform:skewX(15deg) scaleY(.8)}" },
        ] },
    { name: "analytics", label: "Analytics", description: "Three bars respond in a quiet left-to-right sequence.", duration: 650, pathCount: 4, parts: [
            { paths: [0] }, ...[1, 2, 3].map((p, i) => ({ paths: [p], origin: "12px 16.5px", delay: i * 65, frames: "0%,100%{transform:scaleY(1)}25%{transform:scaleY(.35)}58%{transform:scaleY(1.08)}" })),
        ] },
    { name: "calendar-02", label: "Calendar", description: "The date rolls forward beneath the fixed calendar binding.", duration: 1050, pathCount: 5, parts: [
            { paths: [0, 1, 3, 4] },
            { paths: [2], clip: [11.5, 19.5], frames: "0%,100%{opacity:1;transform:translateY(0)}14%{opacity:1;transform:translateY(-.35px)}44%{opacity:0;transform:translateY(7px)}45%,82%{opacity:0;transform:translateY(0)}83%{opacity:1;transform:translateY(0)}" },
            { paths: [], copyPaths: [2], hidden: true, clip: [11.5, 19.5], frames: "0%,100%{opacity:0;transform:translateY(0)}22%{opacity:0;transform:translateY(-7px)}36%{opacity:1;transform:translateY(-7px)}64%,82%{opacity:1;transform:translateY(0)}83%{opacity:0;transform:translateY(0)}" },
        ] },
    { name: "users", label: "Team", description: "A second teammate joins: head first, then the shoulders draw in.", duration: 1150, pathCount: 4, parts: [
            { paths: [0, 1] },
            { paths: [2], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0;transform:translateY(0)}12%{opacity:0;stroke-dashoffset:0;transform:translateY(0)}13%,22%{opacity:0;stroke-dashoffset:1;transform:translateY(1px)}23%{opacity:1}54%{opacity:1;stroke-dashoffset:0;transform:translateY(0)}" },
            { paths: [3], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0}12%{opacity:0;stroke-dashoffset:0}13%,40%{opacity:0;stroke-dashoffset:1}41%{opacity:1}78%{opacity:1;stroke-dashoffset:0}" },
        ] },
    { name: "settings-01", label: "Settings", description: "The gear turns one tooth and eases back into place.", duration: 850, pathCount: 2, parts: [
            { paths: [0], origin: "12px 12px", frames: "0%,100%{transform:rotate(0)}45%,60%{transform:rotate(60deg)}" }, { paths: [1] },
        ] },
    { name: "help", label: "Help & support", description: "A question becomes a check: asked, answered, resolved.", duration: 1450, pathCount: 3, parts: [
            { paths: [0] },
            { paths: [1, 2], frames: "0%,100%{opacity:1;transform:translateY(0)}18%{opacity:0;transform:translateY(-1px)}19%,76%{opacity:0;transform:translateY(1px)}94%{opacity:1;transform:translateY(0)}" },
            { paths: [], extra: motion_shapes_1.motionShapes.answer, hidden: true, trace: true, frames: "0%,100%{opacity:0;stroke-dashoffset:1}22%{opacity:0;stroke-dashoffset:1}23%{opacity:1}48%,66%{opacity:1;stroke-dashoffset:0}78%{opacity:0;stroke-dashoffset:0}" },
        ] },
    { name: "bell-ring", label: "Notifications", description: "Two bell strikes send separate echoes outward, then everything rests.", duration: 1250, pathCount: 4, parts: [
            { paths: [0, 1], origin: "12px 5px", easing: "cubic-bezier(.45,0,.55,1)", frames: "0%,100%{transform:rotate(0)}12%{transform:rotate(-4deg)}26%{transform:rotate(12deg)}42%{transform:rotate(-9deg)}57%{transform:rotate(3deg)}70%{transform:rotate(-1deg)}82%{transform:rotate(0)}" },
            { paths: [2], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}10%{opacity:0;stroke-dashoffset:0;transform:translate(0,0)}11%,35%{opacity:0;stroke-dashoffset:1;transform:translate(.7px,.7px)}36%{opacity:1}58%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}75%{opacity:0;stroke-dashoffset:0;transform:translate(-.5px,-.5px)}76%{opacity:0;transform:translate(0,0)}94%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}" },
            { paths: [3], trace: true, frames: "0%,100%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}10%{opacity:0;stroke-dashoffset:0;transform:translate(0,0)}11%,19%{opacity:0;stroke-dashoffset:1;transform:translate(-.7px,.7px)}20%{opacity:1}42%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}61%{opacity:0;stroke-dashoffset:0;transform:translate(.5px,-.5px)}62%{opacity:0;transform:translate(0,0)}94%{opacity:1;stroke-dashoffset:0;transform:translate(0,0)}" },
        ] },
];
// MOTIONS is the dashboard pilot; CLAUDE_MOTIONS (animation-claude.ts) is set 02. Lookups cover both.
// REDO_MOTIONS (animation-redo.ts, set 05) replaces an earlier recipe of the same name.
const redo = new Map(animation_redo_1.REDO_MOTIONS.map(m => [m.name, m]));
// A later set replaces an earlier recipe of the same name (set 13's bookmark replaces set 06's).
exports.ALL_MOTIONS = [...new Map([...exports.MOTIONS, ...animation_claude_1.CLAUDE_MOTIONS, ...animation_set04_1.SET04_MOTIONS, ...animation_set06_1.SET06_MOTIONS, ...animation_set07_1.SET07_MOTIONS, ...animation_set08_1.SET08_MOTIONS, ...animation_set09_1.SET09_MOTIONS, ...animation_set10_1.SET10_MOTIONS, ...animation_set11_1.SET11_MOTIONS, ...animation_set12_1.SET12_MOTIONS, ...animation_set13_1.SET13_MOTIONS, ...animation_set14_1.SET14_MOTIONS, ...animation_set15_1.SET15_MOTIONS, ...animation_set16_1.SET16_MOTIONS, ...animation_set17_1.SET17_MOTIONS, ...animation_set18_1.SET18_MOTIONS, ...animation_set19_1.SET19_MOTIONS].map(m => [m.name, m])).values()].map(m => redo.get(m.name) ?? m);
const byName = new Map(exports.ALL_MOTIONS.map(m => [m.name, m]));
const getMotion = (name) => byName.get(name.toLowerCase().trim());
exports.getMotion = getMotion;
exports.ANIMATED_FORMATS = ["svg", "jsx", "vue"];
const canAnimate = (plan) => plan === "pro" || plan === "lifetime";
exports.canAnimate = canAnimate;
exports.ANIMATED_UPGRADE = "Animated icons require Pro or Lifetime. Static Stroke icons remain free.";
exports.ANIMATION_USAGE = 'Inline the SVG (not an <img> URL). Hover the icon, or add data-nbi-trigger to its containing button/link to trigger from the whole control. Keyboard focus triggers the same motion. It plays once per hover and finishes even if the pointer leaves: React and Vue components do this themselves; with raw SVG, add play_through_script once per page (without it, leaving early resets the icon). To stop when the pointer leaves instead, add data-nbi-reset to the svg. Respects prefers-reduced-motion. No player or animation library.';
// Lets a hover-started animation finish after the pointer leaves, in exported icons (the site does the same with
// components/PlayThrough.tsx). One listener per page, however many icons. Works with holdCss(), which exports use.
// data-nbi-reset on the svg or its trigger opts out. Infinite animations (spinners) are ignored so the mark always clears.
exports.HOLD_JS = 'if(!window.__nbiHold){window.__nbiHold=1;document.addEventListener("pointerover",function(e){var t=e.target.closest&&e.target.closest("[data-nbi-trigger],svg[data-nbi]");if(!t||t.hasAttribute("data-nbi-hold")||t.matches("[data-nbi-reset]")||t.querySelector("[data-nbi-reset]"))return;t.setAttribute("data-nbi-hold","");requestAnimationFrame(function(){var r=t.getAnimations({subtree:true}).filter(function(a){return a.effect.getComputedTiming().iterations!==Infinity});if(!r.length)return t.removeAttribute("data-nbi-hold");Promise.allSettled(r.map(function(a){return a.finished})).then(function(){t.removeAttribute("data-nbi-hold")})})})}';
// Icons were grown to their key shapes on 2026-10-31 (`icon.x` = [k, cx, cy]). Recipes stay in the coordinates they were written in:
// the paths go back to them and the viewBox zooms the same amount, so the icon shows at its new size and every origin and extra shape still fits.
const unscale = (d, x) => { if (!x)
    return d; const [k, cx, cy] = x; let i = 0; return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, n => { const c = i++ % 2 ? cy : cx; return String(Math.round(((+n - 12) / k + c) * 100) / 100); }); };
exports.unscale = unscale;
const motionFrame = (icon) => { const [k, cx, cy] = icon.x ?? [1, 12, 12], r = (v) => Math.round(v * 1000) / 1000; return { k, viewBox: `${r(cx - 12 / k)} ${r(cy - 12 / k)} ${r(24 / k)} ${r(24 / k)}` }; };
exports.motionFrame = motionFrame;
function motionPaths(icon, motion) {
    const paths = (0, exports.unscale)(icon.s, icon.x).trim().split(/\s*(?=M)/).filter(Boolean);
    if (paths.length !== motion.pathCount)
        throw new Error(`Animation geometry changed for ${icon.n}; review its path mapping.`);
    return motion.parts.map(p => [...p.paths.map(i => paths[i]), ...(p.copyPaths ?? []).map(i => paths[i]), ...(p.extra ?? [])]);
}
// guard=false drops the reduced-motion block: our own previews still play on hover when the OS has animations off.
// `hold`: exports also play while [data-nbi-hold] is set (HOLD_JS), written as one compact selector to stay under the size budget.
function motionCss(m, guard = true, hold = false) {
    const scope = `[data-nbi="${m.name}"]`;
    let css = m.keepStroke ? `${scope} path:not([fill]){vector-effect:non-scaling-stroke}` : "";
    m.parts.forEach((part, i) => {
        const sel = `${scope} .nbi-part-${i}`, key = `nbi-${m.name}-${i}`;
        if (part.hidden)
            css += `${sel}{opacity:0}`;
        if (part.behind)
            css += `${scope} .nbi-behind-${i}{clip-path:view-box path(evenodd,"M0 0H48V48H0Z ${part.behind}")}`;
        if (part.trace)
            css += `${sel}{stroke-dasharray:1 3;stroke-dashoffset:0}`; // long gap: the next dash must never reach the far end of the path
        if (!part.frames)
            return;
        const trigger = hold
            ? `:is(${scope}:is(:hover,:focus-visible,[data-nbi-hold]),:is([data-nbi-trigger]:is(:hover,:focus-visible),[data-nbi-hold]) ${scope}) .nbi-part-${i}`
            : `${scope}:hover .nbi-part-${i},${scope}:focus-visible .nbi-part-${i},[data-nbi-trigger]:is(:hover,:focus-visible) ${sel}`;
        css += `${sel}{transform-box:view-box;transform-origin:${part.origin ?? "12px 12px"}}`;
        css += `${trigger}{animation:${key} ${m.duration}ms ${part.easing ?? "cubic-bezier(.22,.61,.36,1)"} ${part.delay ?? 0}ms 1 both}`;
        css += `@keyframes ${key}{${part.frames}}`;
    });
    const hidden = m.parts.map((p, i) => p.hidden ? `${scope} .nbi-part-${i}{opacity:0!important}` : "").join("");
    if (!guard)
        return css;
    return css + `@media(prefers-reduced-motion:reduce){${scope} g{animation:none!important;transform:none!important;opacity:1!important}${hidden}}`;
}
// On the site, a hover that starts an animation lets it finish: components/PlayThrough.tsx marks the hovered element
// with data-nbi-hold until its animations end, and these selectors keep the animation running while that mark is
// there. Exports (renderAnimated) are untouched: plain CSS cannot outlive a hover on its own.
const holdCss = (css) => css
    .replace(/(\[data-nbi="[^"]+"\]):hover /g, "$1:is(:hover,[data-nbi-hold]) ")
    .replaceAll("[data-nbi-trigger]:is(:hover,:focus-visible)", ":is([data-nbi-trigger]:is(:hover,:focus-visible),[data-nbi-hold])");
exports.holdCss = holdCss;
// An icon's small filled accent (sparkles, dots) is drawn filled. It stays still unless a part claims it with `accent`:
// `true` takes all of it, a list takes those subpaths in drawing order, so each sparkle can move on its own beat.
// A cubic whose three points are one point is a straight line, and a line to where the pen already is draws nothing:
// written that way, a sparkle is under half the size.
function accentPaths(icon, m) {
    const subs = (0, exports.unscale)(icon.a ?? "", icon.x).replace(/C ([-\d.]+ [-\d.]+) \1 \1(?![\d.])/g, "L $1").replace(/( [-\d.]+ [-\d.]+)(?: L\1(?![\d.]))+/g, "$1").split(/\s*(?=M)/).filter(Boolean);
    const pick = (a) => a === true ? subs.map((_, i) => i) : a || [];
    const taken = new Set(m.parts.flatMap(p => pick(p.accent)));
    const join = (ix) => ix.map(i => subs[i]).join(" ");
    return { parts: m.parts.map(p => join(pick(p.accent))), rest: join(subs.map((_, i) => i).filter(i => !taken.has(i))) };
}
const accentPath = (d) => d ? `<path d="${d}" fill="currentColor" stroke="none"/>` : "";
function renderAnimated(icon, format, opts = {}) {
    const m = (0, exports.getMotion)(icon.n);
    if (!m)
        throw new Error(`No animation for ${icon.n}`);
    const accent = accentPaths(icon, m);
    const groups = motionPaths(icon, m).map((ds, i) => {
        const part = m.parts[i];
        const group = `<g class="nbi-part-${i}">${ds.map(d => `<path d="${d}"${part.trace ? ' pathLength="1"' : ""}/>`).join("")}${accentPath(accent.parts[i])}</g>`;
        if (part.behind)
            return `<g class="nbi-behind-${i}">${group}</g>`;
        if (!part.clip)
            return group;
        const [top, bottom] = part.clip;
        return `<svg x="0" y="${top}" width="24" height="${bottom - top}" viewBox="0 ${top} 24 ${bottom - top}" overflow="hidden">${group}</svg>`;
    }).join("") + accentPath(accent.rest);
    const css = motionCss(m, true, true);
    const { k, viewBox } = (0, exports.motionFrame)(icon), sw = opts.strokeWidth ?? svg_1.DEFAULT_STROKE, px = (opts.size ?? 24) / 24;
    const attrs = `${(0, svg_1.svgAttrs)("stroke", { ...opts, strokeWidth: +(m.keepStroke ? sw * px : sw / k).toFixed(3) }).replace('viewBox="0 0 24 24"', `viewBox="${viewBox}"`)} data-nbi="${m.name}" aria-hidden="true"${m.overflow || k > 1 ? ' overflow="visible"' : ""}`;
    if (format === "jsx") {
        const jsxAttrs = attrs.replace(/width="[^"]*" height="[^"]*"/, 'width={size} height={size}').replace(/stroke-width="[^"]*"/, m.keepStroke ? 'strokeWidth={strokeWidth*size/24}' : k === 1 ? 'strokeWidth={strokeWidth}' : `strokeWidth={strokeWidth/${k}}`).replace(/stroke="[^"]*"/, 'stroke="currentColor" color={color}').replace(/stroke-linecap/g, "strokeLinecap").replace(/stroke-linejoin/g, "strokeLinejoin");
        const body = groups.replace(/class=/g, "className=");
        return `"use client";\n// @ts-nocheck (generated: the play-through script is plain JS)\nimport { useEffect } from "react";\n// ${exports.ANIMATION_USAGE}\nexport function ${(0, svg_1.componentName)(icon.n).replace(/Icon$/, "AnimatedIcon")}({size=${opts.size ?? 24},strokeWidth=${sw},color=${JSON.stringify(opts.color ?? "currentColor")},...props}){useEffect(()=>{${exports.HOLD_JS}},[]);return <svg ${jsxAttrs} {...props}><style>{${JSON.stringify(css)}}</style>${body}</svg>;}\n`;
    }
    if (format === "vue")
        return `<!-- ${exports.ANIMATION_USAGE.replace(/</g, "&lt;")} -->\n<script setup>\nimport { onMounted } from "vue";\nonMounted(() => {${exports.HOLD_JS}});\n</script>\n<template><svg ${attrs}>${groups}</svg></template>\n<style>${css}</style>\n`;
    return `<svg ${attrs}><style>${css}</style>${groups}</svg>`;
}
