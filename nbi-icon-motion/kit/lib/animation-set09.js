"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SET09_MOTIONS = void 0;
const animation_redo_1 = require("./animation-redo");
const animation_set06_1 = require("./animation-set06");
// Pins grow back out of the chip: a negative dash offset hides a pin from its outer end towards the chip.
const pins = `0%,100%{stroke-dashoffset:0}24%{stroke-dashoffset:0}36%{stroke-dashoffset:-.998${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}60%{stroke-dashoffset:0}`;
// Two quick heartbeats, shared by the heart and the pulse line inside it.
const thump = `0%,100%{${(0, animation_redo_1.Y)()}}26%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}32%{${(0, animation_redo_1.Y)(-.6)}}40%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.Y)(-.45)}}56%{${(0, animation_redo_1.Y)()}}`;
// A window light flickers on: a small hop.
const hop = `0%,100%{${(0, animation_redo_1.Y)()}}30%{${(0, animation_redo_1.Y)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}40%{${(0, animation_redo_1.Y)(-.9)}}52%{${(0, animation_redo_1.Y)(.15)}}62%{${(0, animation_redo_1.Y)()}}`;
// The sprout gathers, springs up and settles; its leaves open as it rises.
const spring = (r) => `0%,100%{${(0, animation_redo_1.T)()}}12%{${(0, animation_redo_1.T)(0, .7)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}34%{${(0, animation_redo_1.T)(0, -1.2, r)}}52%{${(0, animation_redo_1.T)(0, .25, -.4 * r)}}66%{${(0, animation_redo_1.T)(0, 0, .15 * r)}}80%{${(0, animation_redo_1.T)()}}`;
exports.SET09_MOTIONS = (0, animation_redo_1.soften)([
    // Hung on a hanger by its collar: it swings and settles.
    { name: "shirt", label: "Apparel", description: "Hung up by the collar, it swings on the hanger and settles.", duration: 1200, pathCount: 1, parts: [
            { paths: [0], origin: "12px 4px", frames: `0%,100%{${(0, animation_redo_1.R)()}}10%{${(0, animation_redo_1.R)(-3)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}30%{${(0, animation_redo_1.R)(9)}}50%{${(0, animation_redo_1.R)(-6)}}66%{${(0, animation_redo_1.R)(3.5)}}80%{${(0, animation_redo_1.R)(-1.5)}}92%{${(0, animation_redo_1.R)()}}` },
        ] },
    // Creeps back, revs, launches with the nose up, and settles on its springs. The whole car is one piece.
    { name: "car", label: "Automotive", description: "Creeps back, revs, launches with its nose up and settles on its springs.", duration: 1200, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3, 4], origin: "7.5px 18.5px", frames: `0%,100%{${(0, animation_redo_1.T)()}}10%{${(0, animation_redo_1.T)(-.6)}}16%{${(0, animation_redo_1.T)(-.6, -.15)}}21%{${(0, animation_redo_1.T)(-.6, .1)}}26%{${(0, animation_redo_1.T)(-.6, -.1)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}44%{${(0, animation_redo_1.T)(1.4, 0, -4)}}60%{${(0, animation_redo_1.T)(.8, 0, 1.5)}}74%{${(0, animation_redo_1.T)(.2, 0, -.5)}}88%{${(0, animation_redo_1.T)()}}` },
        ] },
    // Knock knock: two taps on the shell, then a tip of the hat.
    { name: "hard-hat", label: "Construction", description: "Two quick knocks on the shell, then a tip of the hat.", duration: 1250, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], origin: "12px 18.75px", frames: `0%,100%{${(0, animation_redo_1.T)()}}8%{${(0, animation_redo_1.T)(0, .5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}14%{${(0, animation_redo_1.T)(0, -.15)}}20%{${(0, animation_redo_1.T)(0, .5)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}26%{${(0, animation_redo_1.T)(0, -.1)}}34%{${(0, animation_redo_1.T)()}}54%{${(0, animation_redo_1.T)(0, -1.4, -8)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}70%{${(0, animation_redo_1.T)(0, .2, 1)}}82%{${(0, animation_redo_1.T)(0, 0, -.5)}}92%{${(0, animation_redo_1.T)()}}` },
        ] },
    // Boots up: the core turns a quarter (a rounded square looks the same after one), then power runs out along the pins,
    // one side after another, clockwise from the top.
    { name: "cpu", label: "Electronics", description: "The core turns a quarter, then power runs out along the pins, side after side.", duration: 1300, pathCount: 14, parts: [
            { paths: [0] },
            { paths: [1], frames: `0%{${(0, animation_redo_1.R)()}}6%{${(0, animation_redo_1.R)()}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}24%,100%{${(0, animation_redo_1.R)(90)}}` },
            { paths: [2, 6, 10], trace: true, frames: pins },
            { paths: [5, 9, 13], trace: true, delay: 80, frames: pins },
            { paths: [3, 7, 11], trace: true, delay: 160, frames: pins },
            { paths: [4, 8, 12], trace: true, delay: 240, frames: pins },
        ] },
    // Gathers, springs up and opens its leaves; they turn about the top of the stem, where they meet it.
    { name: "sprout", label: "Agriculture", description: "Gathers, springs up out of the ground and opens its leaves.", duration: 1150, pathCount: 3, parts: [
            { paths: [0], origin: "12px 10px", frames: spring(-10) },
            { paths: [1], origin: "12px 9px", frames: spring(10) },
            { paths: [2], frames: spring(0) },
        ] },
    // The pulse is drawn across again while the heart beats twice.
    { name: "heart-pulse", label: "Health", description: "The pulse line is drawn across again while the heart beats twice.", duration: 1200, pathCount: 2, parts: [
            { paths: [0], frames: thump },
            { paths: [1], trace: true, frames: (0, animation_redo_1.merge)(thump, (0, animation_set06_1.redraw)(2, 18, 22, 58)) },
        ] },
    // Someone flops down onto it: it sinks, bounces and settles.
    { name: "sofa", label: "Home", description: "Someone flops down onto it: it sinks, bounces and settles.", duration: 1000, pathCount: 4, parts: [
            { paths: [0, 1, 2, 3], frames: `0%,100%{${(0, animation_redo_1.Y)()}}12%{${(0, animation_redo_1.Y)(-.3)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}30%{${(0, animation_redo_1.Y)(.8)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}46%{${(0, animation_redo_1.Y)(-.3)}}60%{${(0, animation_redo_1.Y)(.15)}}74%{${(0, animation_redo_1.Y)()}}` },
        ] },
    // The shift starts: the building hums and the windows flicker on one after another.
    { name: "factory", label: "Industrial", description: "The shift starts: the building hums and the windows flicker on, one after another.", duration: 1200, pathCount: 4, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.P)()}}10%{${(0, animation_redo_1.P)(.15)}}16%{${(0, animation_redo_1.P)(-.15)}}22%{${(0, animation_redo_1.P)(.12)}}28%{${(0, animation_redo_1.P)(-.1)}}34%{${(0, animation_redo_1.P)(.06)}}40%{${(0, animation_redo_1.P)()}}` },
            { paths: [1], frames: hop },
            { paths: [2], delay: 100, frames: hop },
            { paths: [3], delay: 200, frames: hop },
        ] },
    // Slid onto a page: it comes down, snaps into place with a small twist and settles.
    { name: "paperclip", label: "Office", description: "Slid onto a page: it comes down, snaps into place with a small twist and settles.", duration: 1000, pathCount: 1, parts: [
            { paths: [0], frames: `0%,100%{${(0, animation_redo_1.T)()}}14%{${(0, animation_redo_1.T)(0, -1.2)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}34%{${(0, animation_redo_1.T)(0, .5, -6)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}50%{${(0, animation_redo_1.T)(0, -.15, 3)}}66%{${(0, animation_redo_1.T)(0, 0, -1)}}80%{${(0, animation_redo_1.T)()}}` },
        ] },
    // Two quick swirls, then set down. It rocks about its base, so the liquid line stays inside the glass.
    { name: "flask", label: "Chemicals", description: "Given two quick swirls and set back down.", duration: 1100, pathCount: 3, parts: [
            { paths: [0, 1, 2], origin: "12px 20.5px", frames: `0%,100%{${(0, animation_redo_1.R)()}}12%{${(0, animation_redo_1.R)(-8)}}26%{${(0, animation_redo_1.R)(8)}}40%{${(0, animation_redo_1.R)(-7)}}54%{${(0, animation_redo_1.R)(6)}}68%{${(0, animation_redo_1.R)(-2)}}82%{${(0, animation_redo_1.R)()}}` },
        ] },
    // Dribbled: it bounces twice with a half turn. A half turn leaves the ball's lines exactly where they were.
    { name: "basketball", label: "Sports", description: "Dribbled: two bounces with a half turn.", duration: 1200, pathCount: 5, parts: [
            { paths: [0, 1, 2, 3, 4], frames: `0%{${(0, animation_redo_1.T)()}}10%{${(0, animation_redo_1.T)(0, -.6)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}28%{${(0, animation_redo_1.T)(0, 1.6, 60)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}42%{${(0, animation_redo_1.T)(0, -1.6, 120)}${(0, animation_redo_1.ease)(animation_redo_1.FALL)}}58%{${(0, animation_redo_1.T)(0, 1.1, 165)}${(0, animation_redo_1.ease)(animation_redo_1.OUT)}}70%{${(0, animation_redo_1.T)(0, -.5, 178)}}82%{${(0, animation_redo_1.T)(0, .2, 181)}}92%,100%{${(0, animation_redo_1.T)(0, 0, 180)}}` },
        ] },
]);
