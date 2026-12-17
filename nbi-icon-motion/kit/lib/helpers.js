// Helpers for writing recipes. In a recipe file: const H = require('<kit>/lib/helpers.js');
// Poses (one transform list per part, so every function interpolates cleanly):
//   T(x, y, deg)  translate + rotate      P(x, y) translate      Y(y) translateY      R(deg) rotate
// Curves: SOFT (pose to pose, the default to use), OUT (fast out, for releases), INOUT (swift turns), FALL (accelerates into an impact)
//   ease(curve) -> ';animation-timing-function:...' to put inside one keyframe (changes the curve into the next keyframe)
// merge(...frames) joins keyframe strings so no offset is declared twice.  soften(recipes) gives every part without an easing SOFT.
// typed(w0,w1,t0,t1) undraw from the end then draw back (needs trace: true).  redraw(o0,o1,i0,i1) undraw along the path then redraw.
// bump(at, d) a small knock in y at `at`%.  tile(x, y) a nudge out and back.  quarter: a winding 90deg turn.  bar: a dash pulse.
// sheared(src, cuts, anchor, times, pose, opts) cloth / ribbon / jelly flex: the shape cut into clipped bands that shear (< 10deg).
// swapped(paths) the real path, hidden while its sheared bands play.  at(table, t) and wave(...) build the sheared poses.
// motionShapes: extra shapes drawn with the icon engine, used through part.extra.
const r = require('./animation-redo.js'), s6 = require('./animation-set06.js'), s13 = require('./animation-set13.js'), shapes = require('./motion-shapes.js');
module.exports = { T: r.T, P: r.P, Y: r.Y, R: r.R, SOFT: r.SOFT, OUT: r.OUT, INOUT: r.INOUT, FALL: r.FALL, ease: r.ease, merge: r.merge, soften: r.soften, typed: r.typed,
  redraw: s6.redraw, bump: s6.bump, tile: s6.tile, quarter: s6.quarter, bar: s6.bar,
  sheared: s13.sheared, swapped: s13.swapped, at: s13.at, wave: s13.wave, motionShapes: shapes.motionShapes };
