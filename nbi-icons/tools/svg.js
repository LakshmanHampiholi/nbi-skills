"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.componentName = exports.toSvg = exports.strokeFor = exports.DEFAULT_STROKE = exports.STYLES = void 0;
exports.twotoneParts = twotoneParts;
exports.splitDots = splitDots;
exports.svgBody = svgBody;
exports.svgAttrs = svgAttrs;
exports.toJsx = toJsx;
exports.toVue = toVue;
exports.STYLES = ["stroke", "solid", "duotone", "twotone"];
// Twotone: the secondary sub-paths at 40 %, under the dark ones so the dark ends cover every joint. `w` is the stroke re-cut when a single line was split.
function twotoneParts(icon) {
    const subs = (icon.w ?? icon.s).split(/(?=M)/).map(d => d.trim()), lite = icon.l ?? [];
    return { light: subs.filter((_, k) => lite.includes(k)).join(" "), dark: subs.filter((_, k) => !lite.includes(k)).join(" ") };
}
// A dot is a tiny round-capped stroke, so it would shrink with a thin line. Dots stay a third wider than the line (2 at the default 1.5).
const isDot = (d) => { const n = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number); return n.length <= 6 && Math.hypot(n[0] - n[n.length - 2], n[1] - n[n.length - 1]) < 0.2; };
function splitDots(d) {
    const subs = d.split(/(?=M)/).map(s => s.trim()).filter(Boolean);
    return { lines: subs.filter(s => !isDot(s)).join(" "), dots: subs.filter(isDot).join(" ") };
}
exports.DEFAULT_STROKE = 1.5;
// stroke-width is in the 24-unit viewBox, so it shrinks on screen with the icon. On screen: 2 at 32 px, 1.5 at 24, 1.25 at 20 and at 16.
const strokeFor = (size) => Math.min(1.875, Math.max(exports.DEFAULT_STROKE, 30 / size));
exports.strokeFor = strokeFor;
const strokePaths = (d, sw, extra = "") => {
    const { lines, dots } = splitDots(d);
    return (lines ? `<path d="${lines}"${extra}/>` : "") + (dots ? `<path d="${dots}"${extra} stroke-width="${+(sw * 4 / 3).toFixed(3)}"/>` : "");
};
const esc = (v) => v.replace(/[^#\w\s(),.%-]/g, "");
function svgBody(icon, style, sw = exports.DEFAULT_STROKE) {
    const accent = icon.a ? `<path d="${icon.a}" fill="currentColor" stroke="none"/>` : "";
    if (style === "solid")
        return `<path d="${icon.f}"/>`;
    if (style === "duotone")
        return (icon.d ? `<path d="${icon.d}" fill="currentColor" stroke="none" opacity="0.3"/>` : "") + strokePaths(icon.s, sw) + accent;
    if (style === "twotone") {
        const { light, dark } = twotoneParts(icon);
        return strokePaths(light, sw, ' opacity="0.4"') + strokePaths(dark, sw) + accent;
    }
    return strokePaths(icon.s, sw) + accent;
}
function svgAttrs(style, o = {}) {
    const size = o.size ?? 24, color = esc(o.color ?? "currentColor");
    const base = `xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"`;
    return style === "solid"
        ? `${base} fill="${color}"`
        : `${base} fill="none" stroke="${color}" stroke-width="${o.strokeWidth ?? exports.DEFAULT_STROKE}" stroke-linecap="round" stroke-linejoin="round"`;
}
const toSvg = (icon, style, o = {}) => `<svg ${svgAttrs(style, o)}>${svgBody(icon, style, o.strokeWidth)}</svg>`;
exports.toSvg = toSvg;
const pascal = (n) => n.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join("").replace(/^(\d)/, "Icon$1");
function toJsx(icon, style, o = {}) {
    const attrs = svgAttrs(style, { ...o, color: "currentColor" })
        .replace(/ (stroke|fill|width|height)="[^"]*"/g, (m, k) => (k === "width" || k === "height" ? ` ${k}={size}` : m))
        .replace(/stroke-(\w+)=/g, (_, k) => `stroke${k[0].toUpperCase()}${k.slice(1)}=`);
    const body = svgBody(icon, style, o.strokeWidth).replace(/stroke-(\w+)=/g, (_, k) => `stroke${k[0].toUpperCase()}${k.slice(1)}=`);
    return `export function ${pascal(icon.n)}Icon({ size = ${o.size ?? 24}, ...props }) {\n  return (\n    <svg ${attrs} {...props}>\n      ${body}\n    </svg>\n  );\n}\n`;
}
function toVue(icon, style, o = {}) {
    return `<template>\n  <svg ${svgAttrs(style, { ...o, color: "currentColor" })}>\n    ${svgBody(icon, style, o.strokeWidth)}\n  </svg>\n</template>\n`;
}
const componentName = (n) => pascal(n) + "Icon";
exports.componentName = componentName;
