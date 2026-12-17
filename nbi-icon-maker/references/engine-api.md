# Engine API

Everything here is global once `squircle.js`, `snap.js` and `cats.js`… `cats16.js` are loaded, in that order (that's what `check.js` and `export/build.js` do). Coordinates are in the 24-unit grid with **y pointing down**. Every helper returns an SVG path string (`M/L/C/Z` only) unless noted.

## Constants

| Name | Value | Use |
|---|---|---|
| `E` | 3 | left/top stroke-centre edge of the live area |
| `F` | 21 | right/bottom stroke-centre edge |
| `R5` | 5 | standard radius for big boxes |
| `KEYS` | layer names | `['stroke','fill','under','cut','halo','holes','add','addFill','fillIn','addFillIn','tint','tintCut']` |

## Core shapes (`squircle.js`)

| Call | Result |
|---|---|
| `poly(pts, r, closed)` | Polygon/polyline through `pts` (`[[x,y],…]`). `r` is one radius or one per vertex (0 = sharp). Corners are squircles via the hybrid rule. On open paths the first and last vertices are never rounded. Short edges share the radius budget automatically. |
| `box(x1, y1, x2, y2, r)` | Closed rounded rectangle (squircle corners). |
| `line(x1, y1, x2, y2)` | Straight stroke. |
| `circle(cx, cy, r)` | True circle (4 cubics). Use it for round things, never for corners. |
| `dot(x, y)` | A 2px dot (0.02px round-capped line). For filled dots in Solid, also put `circle(x, y, 1.25)` in `holes` (knocked out of a body) or `circle(x, y, 1)` in `addFill`. |
| `gear(cx, cy, teeth, ro, ri, tipHalf, rootHalf, r)` | Gear outline (angles in radians). |
| `star(cx, cy, n, ro, ri, rTip, rIn)` | Star outline. |
| `crossX(d, y)` → `[xLeft, xRight]` | Where path `d` crosses the horizontal line `y`. Use it to end a line exactly on a wall. |
| `crossY(d, x)` → `[yTop, yBottom]` | Same for a vertical line. |
| `bounds(ds)` → `[x1, y1, x2, y2]` | Bounding box of paths (stroke centres). |
| `shift(d, dx, dy)` | Translate a path. |
| `toward(p, q, dist)` | Point `dist` from `p` toward `q`. |
| `add, sub, mul, len, unit, rot(v, radians)` | 2-D vector maths on `[x, y]`. |
| `P(p)` | Format a point for a path string. |

## Curves and transforms (`cats.js`, `cats2.js`, `cats4.js`, `cats5.js`, `cats6.js`)

| Call | Result |
|---|---|
| `arc(cx, cy, rx, ry, a0, a1)` | Open elliptical arc **with** a leading `M`. Angles in degrees: 0 = right, 90 = **down**, 180 = left, 270/−90 = up. It goes from `a0` to `a1` (increasing = clockwise on screen). |
| `arcSeg(cx, cy, rx, ry, a0, a1)` | The same arc **without** `M`, to append to a path you are building (`'M 9.25 7' + arcSeg(…) + ' L …'`). |
| `ellipse(cx, cy, rx, ry)` | Closed ellipse. |
| `crescent(c1, r1, c2, r2)` | Closed outline of circle 1 minus circle 2 (moons, bitten cookie, palette). |
| `smoothClosed(pts)` | Closed Catmull-Rom curve through points (organic shapes: tooth, blobs). |
| `rotD(d, deg, c?)` | Rotate a path about `c` (default 12,12). |
| `scD(d, k, c?)` | Scale a path about `c`. |
| `mirD(d)` / `flipD(d)` | Mirror horizontally / vertically about the centre. |
| `rotP(pts, deg, c?)`, `mx(pts)` | Rotate / mirror point lists. |
| `polar(c, r, deg)` → point | |
| `ray(c, r0, r1, deg)` | Radial line (sun rays). |

## Building blocks

| Call | Result |
|---|---|
| `chev(pts, r = 1.5)` | Open 3-point chevron with a rounded tip. Arrowheads are `chev([[x−3.5, y−3.5], tip, [x−3.5, y+3.5]])`-style, with arms 3.5–4.5 long. |
| `head(tip, dir, size)` | Arrowhead chevron at `tip` pointing along `dir`. |
| `pen(tip, dir, L, w)` | Pencil/pen body. |
| `sp(cx, cy, r)` | AI sparkle (4-point star with concave sides). Small ones go in `fillIn`. |
| `ring9()` | `circle(12, 12, 9)`: the standard round container. |
| `frame()` | `box(E, E, F, F, R5)`: the standard square container. |
| `docC()`, `docFold()` | Standard document outline + its folded corner. |
| `cloud()`, `cloudAt(dx, dy, s)` | Standard cloud (full size / translated + scaled). |
| `shield()`, `heartP()`, `gear6()`, `hexP(r)`, `axes()` | House shapes for those families. |
| `node(x, y)` | `circle(x, y, 2.25)`: graph/git nodes. |
| `lensZ()`, `handleZ()` | Magnifier lens and handle. |
| `vline(x)`, `hline(y)` | Lines spanning `frame()` exactly; `vcut`/`hcut` are inset by 2 for Solid cuts. |

## Icon builders (return a layer object)

| Call | Use |
|---|---|
| `lines(ps)` | Line-only icon: `{ stroke: ps, fill: [], add: ps, tint: [] }`. |
| `inRing(marks)` | Marks inside `ring9()`; cut from Solid. |
| `inFrame(marks)` | Marks inside `frame()`. |
| `inDoc(marks)` | Marks inside the document. Used for `file-*` icons. |
| `inShield(marks)` | Marks inside the shield. |
| `mod(open, closed, marks, clear, x?)` | Base with a corner modifier: `open` is the outline stopping short of the badge, `closed` is the full Solid body, `marks` is the badge strokes, and `clear` is the disc knocked out (usually `circle(18, 18, 5)`). |
| `MK.plus/minus/x/check(cx, cy)` | Badge marks, about 6px. |
| `badge(open, closed, s, clear, x?)` | Like `mod`, but the badge is a filled sparkle `s`. |
| `inner(obj, fill, s, x?)` | Sparkle inside an object (cut out in Solid). |
| `loose(lines, sparkles, x?)` | Strokes + filled sparkles, no body. |
| `off(base, fill, x?)` | `-off` variant: adds `line(4, 4, 20, 20)` with a Solid halo. |
| `face(mouth)` | Emoji face in `ring9()` with eyes. |
| `finalize(I, 'Category')` | **Always the last line of a category function.** It fills default layers, snaps joins, centres every icon on 12,12 and records `vb` (visual box) for `check.js`. |

Any extra key in the object passed as `x` overrides the builder's layers (for example `{ cut: [...], add: [...] }`).
