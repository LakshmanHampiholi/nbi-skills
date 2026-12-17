# Not Boring Icons: how an icon is defined, and the do's and don'ts

**2026-10-31:** stroke 1.5, bigger icons and no hanging strokes were agreed. `docs/icon-rules-v2-draft.md` overrides this file on
stroke, size, connection and colour; the laws here that it doesn't touch still stand.

This is the rulebook. It grows every time Laksh reviews icons; a comment that states a general rule lands here.
The illustrated version is the **Icon Rules** page in the Figma workshop file (`agv3bBm2er1sqPwbMGDzf7`), with real
before/after icons for every rule.

## 1. What an icon is

| Part | Definition |
|---|---|
| Canvas | 24 × 24. The live area is 2–22, so stroke centres sit between 3 and 21 (`E = 3`, `F = 21`). |
| Keylines | Square `frame()` = box 3–21 with R5. Circle r 9 at 12,12. Portrait 5–19 × 3–21. Landscape 3–21 × 5–19. |
| Stroke | 2 px at 24, round caps, round joins. The UI scales it to 1.75 at 20 px and 1.5 at 16 px. |
| Corners | Squircles from `poly()` / `box()`. The hybrid rule: radius ≤ 2.5 is pronounced (1.3×, 100 % smoothing), ≥ 4 is calm (1.0×, 80 %). |
| Source | Code, never hand-drawn SVG: one definition in a `catsNN.js` file, built by the engine (`squircle.js`, `snap.js`). |
| Styles | One definition gives three styles. **Stroke** draws `stroke`. **Solid** = `(fill ∪ outline(fill) ∪ outline(under)) − (halo band ∪ outline(cut) ∪ holes ∪ addFillIn band) ∪ (outline(add) ∪ addFill ∪ addFillIn)`. **Duotone** = Stroke over `tint` at 30 %. |

Layers: `stroke`, `fill`, `under`, `cut`, `halo`, `holes`, `add`, `addFill`, `fillIn`, `addFillIn`, `tint`, `tintCut`
(see `.claude/skills/squircle-icons/SKILL.md` for each).

## 2. How an icon gets made

1. It is on the agreed list for the day (no bulk batches; relevance first).
2. **Study first.** Open the Hugeicons and Pikaicons versions side by side (the Hugeicons free set can be read from
   unpkg). Note the metaphor, the proportions and the detail count. Never copy their paths.
3. Draw it in code. `node check.js FN` must report 0 issues.
4. Render the sheet (Stroke, Solid, Duotone at 4×, plus 24 px and 16 px) and look at **all three styles**.
5. Run every check in section 3 below, then the intent check: what else could this be?
6. Place it in Figma (Review page or straight onto Page 2 for redraws), Laksh comments, redraw, reply in the thread.
7. Publish: Figma master library (Page 2), `names.json`, tags, site data, deploy.

## 3. The laws

Each law is shown on the Figma page with a pair drawn to isolate it: the same drawing, with only the thing the law
is about changed. Examples on the rules page are purpose-made or already approved icons, never fresh redraws.

1. **Squircle corners, never sharp.** Every corner comes from the hybrid rule. Not on a bookmark, a tag or a tip.
2. **Arrowheads lead.** The head's tip sits 0.75 ahead of where the shaft ends, along the direction of travel, so the
   rounded tip covers the shaft's round cap (`head(add(end, mul(dir, 0.75)), dir, size)`). With the tip exactly at
   the shaft's end, the cap pokes out past the tip.
3. **Soft tips, full size.** Tips are rounded and the points are pushed out so the rounded shape still fills the
   keyline. Check the built bounds: a big radius on an acute vertex eats the shape (a triangle becomes a blob,
   strings stop short of what they hang from).
4. **Parts are built, not floating.** What holds something up touches it: a flag is fixed to its pole, columns stand
   on their base, a lid sits on its pot.
5. **2 px of clear space.** Separate parts keep stroke centres at least 4 apart.
6. **Solid: cut through, or stay 2 clear.** A line that meets the outline in Stroke cuts *through* the edge in
   Solid; a line that floats in Stroke keeps 2 px of solid round it in Solid. Never in between: a cut that stops just
   short leaves a hairline bridge.
7. **Duotone tints what Solid fills.** The tint covers the whole body, with no white notch where parts overlap, and
   stops where Solid has a gap.
8. **Legible at 16 px.** At 16 px with the 1.5 stroke nothing closes up; details are drawn bigger or spaced wider, or
   they go. At most two interior details.
9. **It must not read as something else.** Two dots over a line is a face; a bare cone is a carrot; anything standing
   on a box reads as a bag. Change the metaphor or the arrangement, not the polish.
10. **`-off` icons: full size, balanced slash.** The slash overhangs the object equally at both ends along the
    diagonal; tapered objects need a shorter slash.
11. **Pick the right metaphor.** Ask what people picture, and check Hugeicons and Pikaicons first. Construction is
    a drafting compass, not a hard hat. Letters, numbers and other scripts need study first (one batch); brand marks
    stay faithful.

How to work on an icon Laksh flagged: fix only what he pointed at and keep what was good (roundness, metaphor).

## 4. Checks before anything goes to Laksh

- [ ] `check.js` 0 issues; built bounds fill the live area (no shape shrunk by its radii).
- [ ] Every joined line in Stroke cuts through in Solid; every floating line has ≥ 2 px round it.
- [ ] Stroke, Solid and Duotone read as the same drawing; Duotone tints what Solid fills.
- [ ] Nothing meets or grazes the R5 frame's sides.
- [ ] 2 px clearances; ≤ 2 interior details.
- [ ] 16 px at 1x: nothing closes up.
- [ ] Intent: name three things it could be mistaken for, and rule each out.
- [ ] Compared with Hugeicons and Pikaicons.
