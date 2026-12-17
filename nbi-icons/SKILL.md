---
name: nbi-icons
description: Start here for any icon request in the Not Boring Icons style (squircle UI icons, 24 px, 1.5 stroke, Stroke / Solid / Duotone / Twotone, optional hover animation). Finds an icon in the 1,100-icon library and exports it as SVG, React or Vue at any size and style, and routes the rest - draw a missing icon with nbi-icon-maker, animate one with nbi-icon-motion. Use when someone asks for an icon, a set of icons for a product or sidebar, an animated icon, or "do we have an icon for X".
---

# Not Boring Icons: start here

Not Boring Icons is a library of about 1,100 squircle UI icons. Each one is drawn as code, built in four styles from a single definition, and about 400 of them have a hover animation. This skill finds and exports icons. Two sibling skills do the making:

| Need | Skill |
|---|---|
| The icon exists | **this one**: `tools/icons.cjs search` → `get` |
| The icon doesn't exist, or needs a better option | **nbi-icon-maker**: draw it with the geometry engine, build all styles, check it at 16 px |
| It should move on hover | **nbi-icon-motion**: reuse its recipe or write a new one, then lint, audit, film and export |
| A new icon that should also move | maker first (it outputs `icons.json`), then motion with `--icons that.json` |

`SKILL_DIR` below means the folder this file is in. Node 18+ is the only requirement; PNG sheets need Chrome or Chromium.

## The flow for any request

1. **Write down what each icon means** to the person clicking it, in one line ("open my rewards", "this chat is pinned"). For a whole product or sidebar, make the list first and agree it with the user before drawing anything. Keep it short and relevant; no bulk batches.
2. **Search the library:** `node "$SKILL_DIR/tools/icons.cjs" search reward gift`. It matches names, categories and search tags; `*` marks icons that already have an animation. Try two or three synonyms before deciding an icon is missing.
3. **Look before you choose:** `node "$SKILL_DIR/tools/icons.cjs" sheet gift trophy medal --out pick.png` renders every style at 48 px, plus 24 and 16 px on light and dark. Pick by what the icon *reads as* at 16–24 px next to its label, not by name. If two icons in one product could be confused with each other, change one.
4. **Missing, or nothing reads right?** Use **nbi-icon-maker**. Don't approximate with a near miss, and never hand-write SVG.
5. **Animated?** If it has a `*`, export it with **nbi-icon-motion** (`motion.cjs export NAME`). Otherwise write a recipe there. Every icon gets its own gesture from its intent and material, never one treatment for the whole set.
6. **Export:**

   ```bash
   node "$SKILL_DIR/tools/icons.cjs" get gift --style all --out icons/           # svg, every style the icon has
   node "$SKILL_DIR/tools/icons.cjs" get gift --style solid --size 20 --format jsx   # React component (also: vue)
   ```

   Add `--icons <maker out>/icons.json` to `search`, `get` or `sheet` to include icons you just drew.
7. **Show the result as a picture** (a sheet or the icons in context), not a list of names.

## How the icons are meant to be used

- **Sizes:** 16, 20, 24 or 32 px. The stroke is given in the 24-unit viewBox and adjusts with size: 1.5 at 24 and above, up to 1.875 at 16 (`strokeFor(size)`), so on screen it is 2 at 32 px, 1.5 at 24, and 1.25 at 20 and 16. `get --size N` sets it for you.
- **Colour:** always `currentColor`; it inherits the text colour. Dark mode is just a different text colour. Never put a second hue inside an icon.
- **Styles:**

  | Style | When to use it |
  |---|---|
  | Stroke | The default everywhere |
  | Solid | The selected or active state, or a filled tab bar |
  | Duotone | Stroke over a 30 % tint; feature tiles, empty states |
  | Twotone | Secondary parts at 40 %; only icons that have it |

  Use one style per surface. Switch to Solid only to show state.
- **Animated icons** play once on hover or keyboard focus of the icon or of any ancestor with `data-nbi-trigger` (a whole row or button). Inline them; an `<img>` can't animate on hover. They respect reduced motion.
- **Brand marks** (company logos) are drawn faithfully to the real mark, not restyled.

## Data

`data/icons.json` holds one object per icon:

| Field | Meaning |
|---|---|
| `n` | Name |
| `c` | Category |
| `t` | Search tags |
| `s` | Stroke path; sub-paths split at each `M` |
| `a` | Filled accent drawn in every style |
| `f` | Solid path |
| `d` | Duotone tint |
| `l` | Twotone light sub-paths |
| `x` | [k, cx, cy], how much the drawing was grown to its key shape |

`data/animated.json` lists the icons that have a recipe.
