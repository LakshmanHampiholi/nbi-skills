---
name: nbi-icon-maker
description: Draw new icons in the Not Boring Icons squircle style (24 px grid, 1.5 stroke, squircle corners, Stroke / Solid / Duotone / Twotone all built from one code definition) with the bundled geometry engine, including icons the library doesn't have yet, and review them to the owner's bar. Use when asked to make, draw, design, redraw or extend an icon in this style, or to review one. To find or export an icon that already exists, use nbi-icons; to animate one, use nbi-icon-motion.
---

# Not Boring Icons: drawing a new icon

Not Boring Icons is a library of about 1,100 hand-tuned UI icons. Every icon is **code**: a few lines in a `catsNN.js` file that call a small geometry engine (`squircle.js`). That gives every icon the same squircle corners, the same stroke, exact joins and exact centring, and one definition builds all four styles. **Never hand-write SVG path data for an icon, and never trace another set.** Write a definition, build it, look at it, fix it.

The bar is "better than Pikaicons and Hugeicons": calm, uncluttered, consistent, and exact at 24 px and 16 px. The owner, Laksh, reviews frame by frame and zoomed in. Every rule below comes from one of his reviews.

`SKILL_DIR` below means the folder this file is in.

## Setup (once per chat)

The skill folder may be read-only, so work in a copy:

```bash
cp -R "$SKILL_DIR/engine" ./nbi-engine && cd nbi-engine
node make.cjs DAY57 --out /tmp/nbi-test --no-png     # smoke test: rebuilds a real library batch
```

You need Node 18 or later and nothing else. `pathkit-wasm` (the Skia booleans behind Solid) is vendored. PNG previews need Chrome or Chromium; `chrome.cjs` finds Chrome on macOS, Chromium on Linux, the Playwright browsers in `/opt/pw-browsers`, or the one named in `CHROME=/path`. Without a browser you still get the SVG files.

## The loop

Do these in order. Most rejected icons skipped step 1 or step 6.

1. **Does it exist?** Search names and tags: `node "$SKILL_DIR/../nbi-icons/tools/icons.cjs" search <word>` if nbi-icons is installed, otherwise `grep -i <word> names.json`. If it exists, use it (or ask whether a second option is wanted: `mail-2`, `home-3`). Never make a duplicate under a new name.
2. **Write the intent in one line.** What does the person using the product mean when they click it ("delete this", "this is turned off", "Construction category")? Who sees it, and where (a 16–24 px sidebar, button or tab bar)? An icon is a word in a product, not an illustration.
3. **Pick the metaphor people already know.** Ask what people picture. Check what Lucide, Material, SF Symbols, Pikaicons and Hugeicons use for the same word, and study the metaphor, proportions and detail count. **Never copy their paths, and never trace SF Symbols.** A new metaphor has to be clearly better to be worth it. Construction is a drafting compass, not a hard hat. Find **the one detail that carries the meaning** (the band on a hard hat, the seal on a banknote) and build the drawing so that detail survives at 16 px.
4. **Name it the way people search.** Use kebab-case, family first, with standard modifiers: `file-lock`, `calendar-off`, `user-plus`, `arrow-circle-left`. Match the name Lucide or Pikaicons would use. Check `references/icon-list.md`.
5. **Draw it in code** in a new `catsNN.js` (format below). Reuse the house shapes for the family: a new file icon must look like the other file icons.
6. **Build and look:** `node make.cjs FN --out out`. Open `out/sheet.png`, `out/pixels.png` and `out/context.png` and **look at all of them** (with the Read tool, or open them). Check every style: Solid is where mistakes show. Then run the checks in "Before you hand off".
7. **Fix, rebuild, look again.** Expect 2–3 rounds per icon. Fix the drawing, never the symptom: don't thicken a line to make it feel stronger, and don't shrink a detail to hide a 16 px problem.
8. **Deliver** (see the end of this file).

## The house style

### Canvas, sizes and stroke

- **Canvas 24×24.** You draw on the original grid: the live area is 2–22, so stroke centre lines sit within **3–21** (`E = 3`, `F = 21`, standard big radius `R5 = 5`). `check.js` fails anything whose visual box leaves 1.9–22.1.
- **The build grows each icon to its key shape** (`export/convert-v2.js`, the rules agreed on 2026-10-31). It sorts the icon into a class and scales it uniformly about its centre, so nothing stretches and the corners grow with it. `out/shapes.json` and the `icons` line of `make.cjs` show the class it picked and the growth factor:

  | Class | Key size (centre lines) | Examples |
  |---|---|---|
  | circle | 20 × 20 | clock, info, globe, target |
  | square | 18 × 18 | grid, image, qr-code (squares look bigger than circles, so never 20) |
  | horizontal | 20 × 16–18 | mail, credit card, folder, laptop |
  | vertical | 16–18 × 20 | file, lock, book, clipboard |
  | narrow | 13–15 × 20 | phone, mic, bookmark |
  | pointed | 20 on the long side | alert, star, heart, play |
  | free | 18–20 inside the 20 circle | home, bell, user, plane |
  | lines | 14–16 | check, close, plus, menu, arrows (with nothing to enclose, bigger looks shouty) |
  | chevron | 12 long | chevron-down |

  Line-only and chevron classes are decided by **name** (regexes at the top of `convert-v2.js`). Every other class comes from the measured shape. If the class is wrong, the drawing's proportions are usually wrong.
- **Stroke 1.5** at 24 px in the 24-unit viewBox, with round caps and round joins. On screen that is 2 at 32 px, 1.5 at 24, and 1.25 at 20 and 16 (`strokeFor(size)` in `lib/svg.js`). Use one width per icon: no detail gets a heavier or thinner line in Stroke. Dots are drawn a third wider than the line.
- **One colour.** Use `currentColor` only, with depth from opacity alone: Duotone puts the stroke over a 30 % tint, Twotone puts secondary parts at 40 %. No second hue, gradient or shadow. The icon must still read if the light part is lost. **Brand marks** (App Store, a company logo) are the exception: they stay faithful to the real mark.

### Shape

- **Corners are squircles, never sharp and never circular.** Every corner comes from `poly(points, radii, closed)` or `box(x1,y1,x2,y2,r)`, and the hybrid rule smooths it: radius ≤ 2.5 is pronounced (1.3×, 100 % smoothing), ≥ 4 is calm (1.0×, 80 %). House radii are 4–5 for containers, 2.5–3.5 for medium shapes and 1–1.5 for tips. Radius 0 is only for open ends and for **joins** (see below). Never use SVG `A` arcs for corners. Bookmarks, tags and arrow tips are squircle too.
- **Soft tips, full size.** A big radius on an acute vertex eats the shape: a triangle becomes a blob, a string stops short. Push the points out so the rounded shape still fills its key size, then check the built bounds.
- **Restraint:** **at most 2 interior details.** If the idea needs a third, the metaphor is wrong.
- **Clear space:** at least 2 px of empty space between two strokes, so centre lines are **≥ 3.5 apart** (≥ 4 is safer). Nothing meets or grazes the R5 frame's sides.
- **Optical centring:** `finalize()` centres each icon by its box. Still draw roughly centred and balance lopsided shapes by eye. A circle can reach the edge (`r = 9` at 12,12); a square sits on the keyline (`box(E,E,F,F,R5)`).

### One drawing: no hanging strokes

- Every stroke end lands **on** another stroke, centre line on centre line, or the shape is closed. `snap.js` lands ends that are within 1 px exactly on the curve; don't rely on it for bigger gaps. Use `crossX(d, y)` / `crossY(d, x)` to end a line exactly on a wall.
- **A rounded corner at a join leaves a gap.** Where a leaf, handle or part meets another stroke, put radius 0 at that point so it sits on the stroke (sprout).
- **A handle passes through the wall it hangs from.** A stem stopping on the wall reads as an acorn (paint-bucket).
- **Floating is the exception.** It is allowed only for: (1) interior details fully inside a body (message lines, keyhole, dots); (2) repeats of one thing (menu lines, Wi-Fi arcs, a pair of chevrons); (3) marks around an object (sun rays, sound waves, sparkles); (4) a second object with real space around it (an arrow over a tray, a badge). **Never floating:** a cord, handle, stem, tassel, shackle, leg or lid. Those touch, or the drawing is wrong. (The bell families `bell-05`…`bell-08` keep a loose clapper on purpose.)
- **Rays** start the same short distance from what they come from, measured from the rounded tip you actually see, not the drawing's sharp corner (pointer-click).
- **Arrowheads lead.** The head's tip sits 0.75 ahead of the shaft's end, so the rounded tip covers the shaft's round cap: `head(add(end, mul(dir, .75)), dir, size)`.

### Families, modifiers, text

- **Reuse the house shapes:** documents use `docC()` + `docFold()` / `inDoc(marks)` (cats3); folders use the `fO`/`fC` outline (see `references/examples.md`); circles use `ring9()` (cats2); square containers use `frame()` (cats); clouds use `cloud()` / `cloudAt()` (cats, cats4); shields use `shield()`; hearts use `heartP()`; users use `uh`/`uO`/`uC`; the magnifier uses `lensZ()`/`handleZ()` (cats8); `-off` icons use `offOf()` (cats37) or `off()` (cats16). `grep -n "<helper> *=" cats*.js` shows how each is built.
- **Modifiers cut in.** Plus, check, x and minus badges sit bottom-right (about 18,18) inside a gap taken out of the base: `mod(open, closed, MK.plus(18,18), circle(18,18,5))`. The base gets an **open** outline that stops before the badge.
- **`-off` icons:** full size, with a balanced slash that overhangs equally at both ends along the diagonal (`line(4,4,20,20)`, shorter on tapered objects). Solid gets a 1 px halo around the slash.
- **Tiny things are filled.** Sparkles and dots under about 4 px go in `fillIn` (filled in every style), because strokes close them up. Draw a dot as `dot(x, y)`, never a tiny circle.
- **Numbers and letters are drawn with curves.** A 2 is a round bowl, a straight diagonal and a flat foot, never a square shoulder. Digits side by side are the same height. Scripts and letters need study before drawing.
- **Curves are curves.** A bracket is one continuous squircle curve, not a straight wall with chamfers (variable).

### It must not read as something else

This is the check that kills most icons. Look at it at 24 and 16 as if you didn't know its name, and name **three things it could be mistaken for**, then rule each out side by side. Known traps:
- two dots over a line is a face;
- a lid with a knob over two bars is a person in a cap;
- a bare cone is a carrot;
- anything standing on a box reads as a bag or a padlock;
- concentric arcs read as Wi-Fi;
- a rounded triangle with a band reads as a shield or a pick.

If it reads as something else, change the metaphor or the arrangement, not the polish.

## The definition: one object, four styles

```js
I['trash'] = { stroke: [bin(false), lid, handle, l1, l2], fill: [bin(true)], add: [lid, handle], cut: [l1, l2] };
```

| Layer | Meaning |
|---|---|
| `stroke` | The strokes. **Stroke** style, Duotone's and Twotone's lines. |
| `fill` | The filled body for **Solid**. Defaults to `stroke`; use `[]` for line-only icons. |
| `under` | Strokes that belong to the Solid body (cut along with it). |
| `cut` | Lines knocked **out** of Solid (interior lines, marks inside a body), cut at 1.25. |
| `halo` | Knocked out wider (3.5): gives a part on top a 1 px gap from the body. |
| `holes` | Filled shapes knocked out of Solid (eyes, windows, the disc behind a badge). |
| `add` | Strokes added on top of Solid after the cuts (handles, rays, lines outside the body). |
| `addFill` | Filled shapes added on top of Solid. |
| `fillIn` | Small filled accents in **every** style (sparkles, tiny dots). |
| `addFillIn` | Filled accents on top of Solid, with a gap band around them. |
| `tint` | Duotone's 30 % fill. Defaults to `fill + addFill`; `[]` for none. |
| `tintCut` | Removed from the tint (around a badge). |
| `thin` | Tiny details drawn thinner in every style (a clock badge's hands). Keep them in `stroke` too. |

Solid = `(fill ∪ outline(fill) ∪ outline(under)) − (halo band ∪ outline(cut) ∪ holes ∪ addFillIn band) ∪ (outline(add) ∪ addFill ∪ addFillIn)`.

**Rule of thumb:** a closed body goes in `fill`, lines inside it go in `cut`, parts sticking out go in `add`, and a separate part overlapping the body gets `halo` plus `add`/`addFill`. Line-only icons use `lines([...])`.

Solid and Duotone rules from his reviews:
- **Cut through, or stay 2 clear.** A line that meets the outline in Stroke cuts *through* the edge in Solid. A line that floats in Stroke keeps 2 px of solid round it. Never in between, because a cut that stops just short leaves a hairline bridge.
- **Duotone tints what Solid fills,** with no white notch where parts overlap, and stops where Solid has a gap. **No line runs off the tint, and no line end pokes past the grey**: let the tint stop on its own clean edge, well clear of the lines (cast, airplay).
- **Solid's finger gaps stop at the Stroke's valleys,** not on one straight line (hand).
- **Twotone** (built automatically, `l` = the light sub-paths): a black end never lands on a grey line (cut the black back to the grey's edge, lasso), and an arrow stays black as a whole, line and head (text-wrap).

The full helper list with signatures is in `references/engine-api.md`. Worked definitions are in `references/examples.md`. The 1,100 real ones are in `engine/cats*.js`: read 2–3 files of the same family before drawing.

## Writing a category file

Create the next free file, for example `cats60.js` (any number up to 400 loads, in numeric order after the library):

```js
// <date>: <what this batch adds and why>. Needs squircle.js + snap.js + cats.js..cats59.js.
function KITCHEN() {
  var I = {};
  var cup = poly([[4.5, 5], [15.5, 5], [14.5, 20], [5.5, 20]], [1.5, 1.5, 3.5, 3.5], true);   // tapered body
  var a = crossX(cup, 8.5)[1], b = crossX(cup, 15)[1];                                         // where the handle meets the wall
  var handle = poly([[a, 8.5], [19.5, 8.5], [19.5, 15], [b, 15]], [0, 3, 3, 0]);               // radius 0 at both joins
  var ticks = [line(crossX(cup, 10)[0], 10, 9, 10), line(crossX(cup, 14)[0], 14, 8, 14)];       // marks start on the wall
  I['measuring-cup'] = { stroke: [cup, handle].concat(ticks), fill: [cup], add: [handle], cut: ticks };
  return finalize(I, 'Food');          // always last: fills default layers, snaps joins, centres, records the box
}
if (typeof module !== 'undefined') module.exports = { KITCHEN };
```

- One function per category, with an UPPERCASE name that is unique across all cats files (`grep -n "^function KITCHEN" cats*.js`). Use an existing category name where one fits (see `references/icon-list.md`).
- Keep helpers inside the function, or as top-level `var`s with names nobody else uses. Every cats file shares one scope, so a clash silently changes other icons.
- **Don't edit the library's cats files.** To change an existing icon, write a `REDRAWS21()` function (the library uses REDRAWS to REDRAWS20) in your file, returning `finalize(I, ...)` with the **same icon name**. Build with `make.cjs REDRAWS21`. Fix only what was flagged, and keep what was good (roundness, metaphor).
- `CLIENT_` prefixed functions are one-off icons for a client: built only when named, never published.

## Commands

| Command (inside `nbi-engine/`) | What it does |
|---|---|
| `node make.cjs FN1,FN2 --out out` | Runs the check, the build and the rules audit, then writes `icons.json` (library format), `svg/<name>-<style>.svg`, `sheet.png`, `pixels.png` and `context.png` |
| `node check.js FN` | Geometry only: NaN, outside the live area |
| `ONLY=FN node export/build.js out.json` | Build only |
| `node export/audit-v2.js out.json shapes.json` | Rules audit: `FAIL` must be fixed; `look` is a judgement (ends 0.6–2 from a part = hanging, parts < 2.5 apart = tight) |

`out/icons.json` is the same format as the library, so nbi-icons (`icons.cjs get/sheet --icons out/icons.json`) and nbi-icon-motion (`motion.cjs … --icons out/icons.json`) take it directly.

What the pictures show:
- **sheet.png**: Stroke, Solid and Duotone at 4× on the grid (the dashed box is the 20 px live area), plus 24 and 16 px. It is drawn with a 2-unit line for visibility; `pixels.png` is the true weight.
- **pixels.png**: 16, 20 and 24 px at 1× with the real stroke, and Solid at 20, on light and dark, zoomed 6×. This is what a screen shows. A dot under 2 px, parts closer than 1.5 px, or a gap that closes means the icon needs a simpler drawing or its own 16 px drawing. Say so; don't hide it.
- **context.png**: the icon in a light and a dark sidebar row beside its name. Does it read as the word? Is it the same weight as a text label?

## Before you hand off

- [ ] `make.cjs` shows check `issues: 0` and audit `hard failures 0`. Every `look` item has been judged.
- [ ] The class and growth in `shapes.json` make sense (a square icon didn't land in `free`).
- [ ] Squircle corners everywhere; radii on the house scale; radius 0 at joins.
- [ ] No hanging strokes, unless one of the four floating exceptions applies.
- [ ] ≤ 2 interior details, and ≥ 3.5 between centre lines.
- [ ] Solid cuts through or stays 2 clear; Duotone tints what Solid fills; no line runs off the tint.
- [ ] 16 px at 1×: nothing closes up (`pixels.png`).
- [ ] Intent: three look-alikes named and ruled out; compared with Lucide/Hugeicons/Pikaicons.
- [ ] Same family looks the same: it uses the house shape.
- [ ] Name: kebab-case, family first, not already taken; search synonyms listed.

## Deliver

1. The new `catsNN.js` (and the REDRAWS function, if any).
2. The names per category, plus 3–8 search synonyms each.
3. The pictures: `sheet.png`, `pixels.png`, `context.png`.
4. `out/icons.json` and `out/svg/` if the user wants to use the icons now.
5. Short notes: the metaphor chosen and why, the look-alikes ruled out, anything at 16 px that needed a trade-off, and whether everything was actually run.

The main project publishes (Figma library, website, `names.json`) after Laksh reviews. Don't claim an icon is part of the library until then.

### How Laksh works (so you don't repeat old mistakes)

- **No bulk batches.** A day's work is a short list he agrees first, chosen for relevance: icons a product UI actually needs. Offer options for the most-used icons (mail, home, search, settings, user) before long-tail sets. Push back on a big count instead of padding it with `-plus`/`-x` variants.
- **Show, don't describe.** Send the rendered pictures, not a text list of choices.
- **Evidence for every choice:** which reference you studied, which check passed, and what you are unsure of.
- **When he flags an icon, fix only what he pointed at.** When feedback is broad, ask which icon and what is off before redrawing.

## If you cannot run Node

Still write the definitions in the engine format and reason about the coordinates. Centre lines stay within 3–21, round caps add 0.75, and radii eat into short edges. Say clearly that nothing was run, so the reviewer runs `make.cjs` first.

## References

| File | Read when |
|---|---|
| `references/engine-api.md` | Writing any definition: every helper with its signature (`arc` angles: 0 = right, 90 = down) |
| `references/examples.md` | Copying a pattern: body + cut, holes, line-only, family shape, corner modifier, `-off`, halo, sparkles, organic |
| `references/rules-v2.md` | The agreed rules (stroke, sizes, connection, colour) and his comments on the converted set. **It wins over v1.** |
| `references/rules-v1-laws.md` | The 11 laws and the checks list (paths to Figma/site in it refer to the main project) |
| `references/sop.md` | The full standard operating procedure, from purpose to publishing |
| `references/sizes-and-intent.md` | Why 16 px needs its own care, and the "reads as something else" study |
| `references/solid-duotone-study.md` | How Solid and Duotone are built and judged |
| `references/icon-list.md` | Every published name by category |
