# Icon sizes and intent: a study (2026-10-15)

Laksh asked for a study of Pikaicons, Hugeicons and other strong libraries on two questions:

1. **Size.** An icon at 16px or 32px is not the 24px icon scaled. Some details have to go at 16, and at 32 there is room for more. His example: our pizza's pepperoni are plain dots, the same at every size, and one of them sits on the outline. At 32 a pepperoni could be a ring.
2. **Intent.** An icon can be well drawn and still read as something else. The story from Figma Config: a designer drew a trash can that, in the end, looked like a man in a cap.

## What the references do

| Library | Sizes | Line | Per-size drawings? |
|---|---|---|---|
| Pikaicons | one 24px master, 5,000+ icons, 5 styles | 2px, 60% corner smoothing | No. The site only says "crisp at any size", and Laksh found none in the Figma file. |
| Hugeicons | one 24px master, 60,000+ icons (6,067 free), Rounded / Standard / Sharp | 1.5px | No. It draws more detail per icon (pizza crust and toppings, a wavy banknote), which works at 24 and turns into texture at 16. |
| GitHub Octicons | 16 and 24, both always drawn ("Always design two versions of each icon") | 1.5px at both sizes | Yes |
| Microsoft Fluent | 16, 20, 24, 28, 32, 48 | about 1px at 16, scaling up | Yes, every size |
| IBM Carbon | 16, 20, 24, 32 | 1px stroke and 1px padding at 16, 2px and 2px at 32 | Yes for 16 and 32 |
| Google Material Symbols | optical size axis 20–48 | stroke changes with size | Automatic, through the font's optical size axis |
| Apple SF Symbols | small, medium, large scales × 9 weights | matches the text weight | Yes, as scale variants |

GitHub's own write-up of the first Octicons says the 16px set was "optimized for its exact size" because "at 16px the details are limited so every pixel was important". The 32px set was "designed with more detail".

So the two libraries Laksh rates highest do not solve this. The design systems built for product UI (GitHub, Microsoft, IBM, Apple, Google) do. That is a gap we can own.

![Fluent, Octicons and Carbon icons, each size drawn by hand, shown at the same display size](img/per-size-references.png)

## What changes between sizes (read off the drawings above)

1. **The line stays about the same in screen pixels**, so it is relatively heavier at small sizes. Octicons use 1.5px at both 16 and 24: about 9% of the box at 16, 6% at 24.
2. **Fewer parts at 16.** One identifying detail survives and the rest goes.
3. **Gaps and holes get bigger relative to the icon**, so they stay at least 1px. Octicons: a 1px gap between objects and 1.5px around modifiers.
4. **Proportions get chunkier** and corner radii relatively larger.
5. **Dots never shrink below about 2px.** At large sizes there is room to make them rings (Laksh's pepperoni idea).
6. **At 32 and up, one more detail is allowed**: an inner line, a hollow dot. The line is relatively thinner, so the icon stays light.

## Where we stand

We draw one 24px icon and scale it. The site thins the line to 1.75 at 20px and 1.5 at 16px. In screen pixels that is 1px at 16px. Below is the same drawing at 16, 20, 24 and 32px, at true 1x pixels.

![Our icons rendered at 16, 20, 24 and 32px at 1x, zoomed](img/ours-at-16-20-24-32.png)

What breaks at 16px:
- **pizza**: the pepperoni become grey specks.
- **loader**: the 8 rays turn grey and their ends blur together.
- **banknote**: the seal and the two dots merge into one blob.
- **wallet**: the clasp dot disappears.
- **user-scan**: the head runs into the shoulders.
- **calendar-02**: the inner square becomes a smudge.

On 2x screens these survive, but a detail that is 1 CSS pixel wide is still fragile.

![Ours next to Hugeicons, at 24 and at true 16px](img/ours-vs-hugeicons.png)

### The pizza, measured

The slice below the crust line is a narrow triangle. With a 2px line, it has room for:
- **one** pepperoni with 1.8 of clear space around it;
- **two** pepperoni with at most 1.0 of clear space (the set's rule is 2);
- today's second dot, at (13.5, 16), sits on the right edge with no clear space. That is the dot Laksh saw on the outline.

At 32px, only one ring fits. The detail that says "pizza" has no room in this shape, so at 16 the icon reads as a guitar pick, a shield or a yield sign.

![Pizza: today, drawn per size, and a tilted wedge](img/pizza-per-size-prototype.png)

The prototype (`docs/research/pizza-proto.cjs`, scratch, not in the library) shows both lessons:
- **Drawn per size (middle row).**
  - 16: one large filled pepperoni.
  - 24: two dots moved apart so they clear each other and the edges.
  - 32: one hollow ring plus a dot.

  Each reads better at its own size than the scaled drawing does.
- **Intent gone wrong (bottom row).** I tried a wedge cut from a round pie, with the crust as an arc and a second arc inside it. It reads as a Wi-Fi signal: two concentric arcs from a point are the Wi-Fi icon's signature. This is the Config trash can in miniature. Every part was reasonable, and the whole said something else.

## Intent: does it still say the thing?

Nielsen Norman Group separates two questions:
- **Recognisability**: can people tell what object it is?
- **Interpretation**: what do they think it means here?

Their example of a recognisability failure is real: YouTube's shopping bag was read as a clipboard or a padlock.

Ways an icon ends up saying something else:
- **It borrows another icon's signature.**
  - Concentric arcs mean signal.
  - A circle with a tail means search.
  - A rounded triangle with a band means pick or shield.
- **Accidental faces** (pareidolia). Two dots and a curve make a face. A lid with a knob over two bars makes a person in a cap.
- **It loses its identifying detail at small sizes.** Without its toppings, the pizza is just a triangle.
- **It drifts while being polished.** Each step is fine, and nobody looks at the whole again from cold.

## Laksh's verdict on the prototypes (2026-10-15)

Not satisfied. Today's pizza doesn't look like pizza, but the fix can't be a new shape outside our language: the tilted wedge doesn't follow the squircle style and reads as "a sector of a circle". One big pepperoni next to small dots is inconsistent, so toppings stay one size. He agrees with the direction (sizes 16, 20, 24, 32; intent checks) but wants the drawings done much better.

## What I recommend

1. **Not every icon needs sizes.** Write an automatic 16px audit with the engine. It flags any icon where, at 16px:
   - two separate parts come closer than 1.5px;
   - a dot is under 2px;
   - there are more than two interior details;
   - a gap closes completely.

   I expect it to flag 10–20% of the 906 icons. That list is the work.
2. **Optical sizes for flagged icons only.** Store a 16 and a 32 drawing next to the 24 one (for example `I['pizza@16']`). The site, the API and the Figma plugin pick the drawing for the requested size, and Figma gets a Size property. 24 stays the default.
3. **Rules for 16:**
   - a 1.5px line;
   - at most one interior detail;
   - filled dots of at least 2px;
   - gaps of at least 1.5px;
   - drop the extras (the third sparkle, the second pepperoni).
4. **Rules for 32:**
   - a 2px line;
   - one more detail is allowed;
   - dots may become rings;
   - inner lines may come back.
5. **An intent check on every new or redrawn icon:**
   - **Blind naming.** Show the icon at 24 and at 16, without its name, to someone (or a vision model) and ask what it is.
   - **Confusion list.** Name the three icons it could be mistaken for, and look at those in our set side by side.
   - **Faces.** Look for an accidental face or figure.
6. **First fixes:**
   - pizza (the dot on the edge; then its 16 and 32 drawings);
   - 16px drawings for banknote, loader, wallet and user-scan.

## Sources

- [Pikaicons](https://pikaicons.com), [Hugeicons](https://hugeicons.com), [Hugeicons styles](https://hugeicons.com/styles), free icon data from `@hugeicons/core-free-icons`
- [Octicons design guidelines](https://primer.style/octicons/design-guidelines) and [Dustin Curtis on designing the Octicons](https://dcurt.is/octicons)
- [IBM UI icons usage](https://ibm.com/design/language/iconography/ui-icons/usage), [Carbon icon contribution](https://v10.carbondesignsystem.com/contributing/contribute-icons/)
- [Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols) (optical size axis)
- [Apple HIG: SF Symbols](https://developer-mdn.apple.com/design/human-interface-guidelines/foundations/sf-symbols) (scales and weights)
- Nielsen Norman Group, "Bad Icons: How to Identify and Improve Them" (Kara Pernice, 2017), via [their icons topic page](https://www.nngroup.com/topic/icons/)
- Fluent icon data from `@fluentui/svg-icons`, Carbon from `@carbon/icons`, Octicons from `@primer/octicons`
