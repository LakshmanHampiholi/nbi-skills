# How Hugeicons and Pikaicons build Solid and Duotone, and what we change

2026-10-16. Laksh: "in stroke we are getting good, but in solid we are definitely lacking behind." He named
calendar-off Solid (reads as a TV switched off), user-clock (cluttered: the stroke, not the size), globe Solid (the cut
was shrunk instead of run out), file-zip (people look for the word ZIP, not a zipper), calendar Duotone, and small
clocks that read as a slanted heart. This is the study he asked for: what they do, why, and what we do instead. We
learn the rules; we don't copy drawings.

Looked at: Hugeicons Rounded in all five styles (Stroke, Solid, Duotone, Bulk, Twotone) for about 30 icons
(calendars with and without badges, clocks, user-time, globes, files, zip/pdf/doc, heart, shield, fire, bell, mail,
home, settings, camera, folder, user-circle), and Pikaicons' five styles (Stroke, Solid, Contrast, Duo Stroke, Duo
Solid) on their time and date set. The prototype sheet is `review/2026-10-16/solid-duotone-proposal.png`.

## What they do

1. **Solid fills the part that names the object, not everything.** Hugeicons' calendar fills only the header band;
   the page under it stays an outline with its details. Mail fills only the flap. User-circle keeps the circle as a
   ring and fills the person inside. Where filling the whole body keeps the meaning (heart, shield, home, bell,
   folder, camera, settings), they fill the whole body and cut the details out.
   *Why:* a filled rounded rectangle with two nubs is any device (Laksh: a TV). The header band is what says calendar.
2. **Cut-outs run through the edge, or stay well inside it. Never just short of it.** Hugeicons' globe cuts its
   latitude lines right through the rim; the zip slider is cut through the bottom edge. Nothing ends 0.5 from an edge.
   *Why:* a cut that stops just short leaves a hair of black at the edge, which reads as a defect at every size.
3. **Small badges stay outlines in Solid,** with a clear gap cut around them (user-time: the person is solid, the clock
   is a ring with hands). Only a badge whose mark is a simple shape becomes a filled disc with the mark cut out.
4. **Everything is drawn at 1.5px** (Hugeicons). So a clock badge of about r 4.5 still has an open face and hands you
   can read. Pikaicons draws at 2px, like us, and keeps inside details few and large, with 60% corner smoothing.
5. **Duotone = the full outline plus a 40% fill of a chosen part,** again the part that names it: the calendar's
   header, the mail flap, the whole clock face, the person in user-time. Not automatically the whole body.
6. **Bulk** (Hugeicons) and **Duo Solid** (Pikaicons): no outline. The body is filled at 40%, the meaningful details
   are full ink (clock hands, calendar dots, the badge). **Twotone** and **Duo Stroke**: the outline style, with the
   container at 40% and the details at full ink. Pikaicons' **Contrast** is our Duotone.
7. **File types say their type.** Zip, PDF and DOC are the letters, big, across the bottom; the page is cut short
   above them (Hugeicons, Tabler). People scan for the word.

## What we do

1. **Solid: fill what names it.** Rule for the audit: if the whole body filled reads as something else, fill only the
   identifying part and keep the rest as an outline. First family: every calendar (header band solid, page outline,
   tabs joined to the band). Then check mail, browser/app windows, clipboards, cards in the audit.
2. **Cut-outs: through the edge or at least 2 inside it.** Globe Solid's meridian and equator now run through the
   rim. The sliver check enforces it (anything thinner than about one unit next to an edge is a fail).
3. **Detail stroke, 1.5px.** Small badges and marks (clock badges first: user-clock, calendar-clock, file-clock, the
   clock-plus/minus/check/x family) are drawn at 1.5 instead of 2 in every style, as outlines. This is an optical
   correction, like Hugeicons' 1.5 everywhere, but only where 2px closes the shape. Needs one new layer in the build
   (`thin`, turned into filled outlines so it renders the same everywhere). Trade-off: these parts don't follow a
   user's custom stroke width.
4. **Duotone: tint what names it.** Calendar tints the header band; clocks the face; people the person. Keep 30%
   (theirs is 40%; ours already reads well at 30% and stays calm next to Stroke).
5. **File types:** file-zip becomes the word ZIP under a short page; the same pattern later for pdf, doc, csv.
6. **A fourth style: Bulk** (our name to decide). Body filled at 30%, the meaningful parts full ink, no outline. It is
   the most different from what we have (Stroke, Solid, Duotone) and it's what product sidebars use for a selected
   state. It mostly comes from layers we already define (fill = soft, cut/add/marks = ink), so it costs far less than
   drawing a new style. Twotone is closer to Duotone and adds less. Laksh decides on Saturday.

## The wider study (Laksh: "50 to 100 icons, keep an open mind")

148 Hugeicons icons in Stroke, Solid, Duotone and Bulk across every category (people, files, devices, commerce,
weather, charts, tools, security, media), plus about 90 Pikaicons icons in their five styles (12 categories).

- **Solid, both sets:** about 85% fill the silhouette and cut the details out, which is what we already do. About
  10% (Hugeicons) fill only the identifying part: calendar header, mail-01 flap, laptop screen, user-circle's person
  inside a ring. Pikaicons fills its calendar whole, like us; at its size it still reads, ours read as a TV.
- **Line-only icons in Solid** (menu, search, code, arrows, upload/download): Hugeicons draws them heavier than in
  Stroke, so they hold their own next to filled icons. Pikaicons mostly keeps the same weight.
- **Cut-outs** run through the edge or stay well inside it in both sets. No hairlines at an edge.
- **Duotone:** both tint the whole body in about 80% of icons. Hugeicons tints only the part with the content or state
  in the rest: the sand in an hourglass, one tile of a dashboard, the top layer, the tray of download/inbox, the
  calendar header, the cargo box of a truck.
- **Badges:** Pikaicons keeps 2px and makes badge marks simple and large (check, heart, gear). Hugeicons' clock badges
  read because everything is 1.5px. Neither fills a clock badge in its Stroke style.
- **Two-tone filled style** exists in both (Hugeicons Bulk, Pikaicons Duo Solid): the body light, the detail that
  carries the meaning in full ink (hands, keyhole, lens, badge, wheels, base).

## Applied to 83 of our icons (sheets `review/2026-10-16/study-applied-1..3.png`)

Live next to proposed for Stroke, Solid and Duotone, plus a Bulk column made from the layers we already have. An
orange dot marks every tile that changed. Result: Stroke changed on 16, Solid on 29, Duotone on 8; the other ~55 are
unchanged in all three, because our Solid and Duotone already follow the dominant rules.

- **Real improvements:** the calendar family (header-band Solid, header tint), the clock badges at 1.5 as outlines
  (user-clock, calendar-clock, file-clock), globe Solid cut through the rim, file-zip as the word ZIP.
- **A real change, a taste call:** line-only icons at 2.5 in Solid (11 of the 83). Bolder next to filled icons.
- **Almost no difference:** 1.5 marks on plus/check/x badges. Only the clocks need the thinner stroke.
- **Bulk:** reads well for most icons straight from our layers (camera, image, key, eye, bug, gift, trash, map-pin,
  settings); a handful need a per-icon choice of the ink part (chart-pie, music, layers).

## Laksh's review (2026-10-16) and what shipped

Shipped (`48e8b0e`, live, both Figma files, public file v1.12): the calendar family (header-band Solid and Duotone),
the 1.5px clock badges (a new `thin` layer in `export/build.js`), globe Solid cut through the rim, file-zip as ZIP, and
the image badges moved to the top right ("a graph, a dot and a plus" before).

**Open and closed icons.** An open, line-only icon (code, link, check, arrows, chevrons, menu, plus) has nothing to fill,
so it is the same drawing in every style. Of 908 icons, 201 are open (list: `review/2026-10-16/open-icons.json`; most in
Arrows, UI & Text, Essentials, Dashboard, Math) and 707 are closed. The study only applies to the closed ones. The
"line icons at 2.5 in Solid" idea is dropped.

**Bulk, honestly.** Why a two-tone filled style and not another: every major paid set has one (Hugeicons Bulk,
Pikaicons Duo Solid, Font Awesome Duotone), and it's the one style you can't get from ours by changing a number (a
lighter or heavier weight is our stroke-width setting; Sharp corners would drop our squircle identity; Twotone sits
too close to Duotone). Who uses it: feature lists, empty states, onboarding, colourful dashboard cards, marketing
pages. It is used less than Stroke and Solid, so it's a Pro differentiator, not a must-have. It works when the
silhouette alone says the thing and the ink part is a solid shape or one bold mark inside it (download, trash,
battery, phone). It fails when the meaning lives in thin inner lines on a body with no outline (package, key) or the
ink leaves the silhouette (globe). Those need an icon-by-icon choice. Decision deferred.

**File fold.** Laksh: the flap is cramped, "too much in too little space". Agreed: at 2px a 5-unit fold leaves almost
no inside. Mock-up with a 6.5 fold and an untinted flap in Duotone: `review/2026-10-16/file-fold-proposal.png`. It
touches all ~38 file icons, so it waits for his go.

## Status

Nothing is in the engine yet. Laksh reviews the applied sheets first, then the rules that hold up go in and the audit
uses them.
