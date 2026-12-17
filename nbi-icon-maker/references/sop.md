# How an icon is made: the SOP

How Claude makes a Not Boring Icons icon, from the idea to Figma. The rules come from Laksh's reviews since 2 October 2026; the source of truth for the drawing rules is `.claude/skills/squircle-icons/SKILL.md`.

## 1. Purpose and intent, before any drawing

1. **What does the person using the icon mean?** Write it in one line: "delete this", "this is turned off", "Construction category". An icon is a word in a product, not an illustration.
2. **Who sees it, and where?** In a 16–24px sidebar, button or tab bar, from normal viewing distance. We judge it there, not zoomed in on the canvas.
3. **Pick the metaphor people already know.** Look at what Lucide, Material, SF Symbols, Pikaicons and Hugeicons use for the same word. A new metaphor has to be clearly better to be worth it; usually the familiar one wins (a hard hat for construction, a slash for "off").
4. **Find the one detail that says it.** Every icon has one part that carries the meaning (the band on a hard hat, the toppings on a pizza, the seal on a banknote). The drawing is built so that part survives at 16px.
5. **Name it the way people search.** Family first, kebab-case: `file-lock`, `calendar-off`, `user-scan`. Check `names.json`, so there are no duplicates.

## 2. How it is drawn

Every icon is code, not a hand-drawn vector. Each one is a few lines in a `catsNN.js` file using the geometry engine (`squircle.js`):

```js
var shirt = poly([[9, 4], [3.5, 7.25], [5.5, 11.25], [7, 10.5], [7, 20], [17, 20], [17, 10.5], [18.5, 11.25], [20.5, 7.25], [15, 4], [12, 6.5]],
  [1, 1.5, 1, 0.75, 2.5, 2.5, 0.75, 1, 1.5, 1, 2.5], true);
I['shirt'] = { stroke: [shirt], fill: [shirt] };
```

- `poly(points, radii, closed)` draws a shape through points; each corner gets its own radius. `box`, `circle`, `arc`, `line` and `dot` cover the rest.
- The engine turns every radius into a squircle corner (the hybrid rule below), so no corner is a plain circular round.
- `finalize()` centres every icon on its bounding box, and `snap.js` lands every line end exactly on the curve it touches.

Because it is code, families stay identical: every document uses the same `docC()` outline and fold, every `-off` icon gets the same slash and cut (`offOf()` in `cats37.js`), and every badge sits in the same place.

The icon is then rendered in a browser (headless Chrome) on the 24px grid at 4×, at real size (16, 20 and 24px at 1x) and in all three styles. That sheet is what gets reviewed.

## 3. The grid

- **Canvas:** 24 × 24. **Live area:** 2–22, so the centre of every stroke sits between 3 and 21 (`E = 3`, `F = 21`). Nothing touches the outer 2px.
- **Stroke:** 2px at 24px, round caps, round joins. The site draws it at 1.75 at 20px and 1.5 at 16px.
- **Shapes, by proportion** (they look the same size even though their areas differ):

| Shape | Size (stroke centres) | Example |
|---|---|---|
| Square | 18 × 18, `box(E, E, F, F, 5)` | frames, apps, dashboards |
| Circle | radius 9 at the centre | clocks, globes, user-circle |
| Wide rectangle | 18 × 13 to 18 × 14 | monitors, banknotes, wallets, cards |
| Tall rectangle | 14 × 18 | documents, phones, clipboards |
| Triangle or wedge | fits the 18 × 18 square; the point can touch the edge | tent, warning |
| Diagonal | runs corner to corner, 3 to 21 | slashes, pens, wands |

- **Corners (the hybrid rule):** a designed radius of 2.5 or less is pronounced (1.3× at 100% smoothing); 4 or more is calm (1.0× at 80%); in between they blend. Big boxes use 4–5, mid shapes 2.5–3.5, small tips 1–1.5, and 0 for a T-join or an open end.

## 4. The rules (do and don't)

**Do**
- Keep at most **two interior details**. If an idea needs a third, the metaphor is wrong.
- Keep **3px of clear space** between parts (2px is the absolute minimum between separate objects).
- End a line exactly on the shape it meets; never let a round cap poke past a rounded tip.
- Draw tiny things (sparkles, dots under about 4px) **filled**, in every style; a 2px stroke closes them up.
- Put modifiers (plus, check, x, minus, sparkle) at the bottom right or top right, in a gap cut out of the base (`mod()`, `aiBadge()`).
- **For `-off` icons:** keep the object at full size with all its parts, run the slash corner to corner, and cut it back 2px on the upper-right side.
- Build each style from the same definition (next section), and check all three.

**Don't**
- Hand-draw SVG, or nudge an icon by eye in an editor.
- Shrink an object to make room for a badge or a slash: details clump when the stroke stays 2px.
- Add a third detail, a seam, a shine or a texture "for realism".
- Leave slivers: thin crescents of body next to a cut-out, or white specks beside a slash.
- Accept a drawing that reads as something else at 16px (a hard hat that looks like a cloche, a monitor with two bars that looks like a face, concentric arcs that look like Wi-Fi).
- Squash or stretch strokes in animation, or let a stroke end show mid-animation.

## 5. One definition, three styles

Each icon is a set of layers, and the build makes all three styles from them (`export/build.js`, with Skia PathKit booleans):

- **Stroke:** the `stroke` layer at 2px.
- **Solid:** (`fill` ∪ its outline) − (cut lines at 1.5px, halos, holes) ∪ (added strokes and fills). Lines cut into a Solid body are 1.5px, thinner than the stroke, so the inside never looks heavier than the outside (Laksh, 15 October).
- **Duotone:** the Stroke drawing plus a 30% `tint` fill.

## 6. Checks before anyone sees it

1. `node check.js FN` reports 0 issues: everything is inside the live area, and nothing is broken.
2. Review sheet: Stroke, Solid and Duotone, large and at real size.
3. **Real size:** 16px at 1x, zoomed into the pixels. A dot under 2px, two parts closer than 1.5px, or a gap that closes means the icon needs its own 16px drawing.
4. **Sliver audit:** every Solid icon is rendered, everything thinner than about one unit is removed, and the icons are ranked by what disappears. It finds stray bits next to cut-outs automatically.
5. **Intent:** name it without its label; list three icons it could be mistaken for and compare them side by side; look for accidental faces or figures.
6. Laksh reviews the sheet. Then it is published.

## 7. Publishing, and how it gets into Figma

1. Add the names to `names.json`, rebuild the site data with `PUBLISHED_ONLY=1 node export/build.js site/data/icons.json`, and update `ICON_COUNT`.
2. Deploy when Laksh says push.
3. **Figma:**
   - `node export/figma-sync.js <last-synced-commit> sheet.svg` makes one SVG sheet of everything new or redrawn since the last sync, with each style of each icon as a named group.
   - The sheet is uploaded into the Figma file.
   - `export/figma-build.js` runs inside Figma and turns each icon into an `icon/<name>` component set with `Style=Stroke | Solid | Duotone`.
   - It binds the stroke weight and colour to the file's variables (so a designer can change both), replaces redrawn icons in place, and fixes the category counts.
   - It runs once for the private workshop file and once for the public file, which then gets a new version number and a Changelog row.
4. Animations are separate: recipes in `site/lib/animation-*.ts` move the same paths with CSS (see `.claude/skills/icon-motion/SKILL.md`).
