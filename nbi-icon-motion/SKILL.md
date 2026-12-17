---
name: nbi-icon-motion
description: Animate Not Boring Icons (any library icon, or a new one drawn with nbi-icon-maker) as hover animations - part-level CSS keyframe recipes on the icon's own stroke paths, exported as one self-contained SVG, React or Vue component with no animation library - and check them the way the owner reviews them, frame by frame. Use when asked to animate an icon, make an animated icon, write or fix a motion recipe, or review icon motion.
---

# Not Boring Icons: animating icons

You are adding **hover animations** to icons in the Not Boring Icons style. An animation here is a *recipe*: a few CSS keyframe strings applied to groups of the icon's own stroke paths. There is no animation player, no Lottie and no JavaScript needed at runtime. A finished icon is one inline SVG with a small `<style>` block (about 1 KB gzipped). The library already has 400+ reviewed recipes; reuse their techniques.

Read this whole file before writing a recipe. The rules in the first half come straight from the owner's reviews, and the scores he gave are your calibration. `SKILL_DIR` below means the folder this file is in.

## The kit

Everything runs with plain Node 18+ (no `npm install`). Film, audit and PNGs need Chrome or Chromium (`kit/chrome.cjs` finds one, or set `CHROME=/path`).

```bash
K="$SKILL_DIR/kit"
node $K/motion.cjs list lid                 # existing recipes (name, label, what moves); a word filters them
node $K/motion.cjs show trash               # one recipe as JSON: copy its shape
node $K/motion.cjs anatomy trash            # sub-paths: index, box, open/closed, end points and which path each end sits on
node $K/motion.cjs lint trash               # house rules + size budget
node $K/motion.cjs film trash --out film.png        # 12 frames paused through the motion; overlaps show darker
node $K/motion.cjs audit trash              # headless Chrome: LOOSE ends, HIT strokes, OUT of the box
node $K/motion.cjs preview trash --out preview.html # hover / Replay all / Inspect scrubber at 16, 24, 48 px, light and dark
node $K/motion.cjs export trash --format svg|jsx|vue --out animated/
```

**Your own work** comes in with two flags, on every command:
- `--recipes my-recipes.cjs`: a module exporting an array of recipes (comma-separate several files). Same name as a library recipe means yours replaces it.
- `--icons out/icons.json`: icons built by **nbi-icon-maker** (library format). That is how an icon that doesn't exist in the library gets animated: draw it, build it, then pass its `icons.json` here.

A recipe file:

```js
const { T, P, Y, R, SOFT, OUT, FALL, ease, merge } = require('<SKILL_DIR>/kit/lib/helpers.js');   // absolute path
module.exports = [{
  name: 'trash', label: 'Delete', description: 'The lid hinges open on its left end, hangs, drops; the bin takes the hit.',
  duration: 900, pathCount: 5, overflow: true,
  parts: [
    { paths: [1, 2], origin: '3.5px 6px', easing: SOFT, frames: `0%,100%{${T()}}12%{${T(0, .3, 2)}}42%,58%{${T(0, -1, -16)}}76%{${T(0, 0, 2.5)}${ease(FALL)}}88%{${T()}}` },
    { paths: [0, 3, 4], easing: SOFT, frames: `0%,76%,100%{${Y()}}82%{${Y(.7)}}92%{${Y()}}` },
  ] }];
```

| Kit file | What it is |
|---|---|
| `kit/lib/helpers.js` | Everything you need to write frames: `T P Y R`, the curves, `ease`, `merge`, `soften`, `typed`, `redraw`, `bump`, `tile`, `quarter`, `bar`, `sheared`, `swapped`, `motionShapes` (documented at the top of the file). |
| `kit/lib/animation-redo.js` | Set 05: 30 recipes redone after the 12 October 2026 review. **Your worked examples for the current rules.** |
| `kit/lib/animation-set06.js` … `animation-set19.js` | Later sets written to the same rules. Set 07 shows family builders (one gesture shared by a family); set 13 shows `sheared` (cloth, ribbon, jelly). Search them: `grep -n "name: \"bell" $K/lib/*.js`. |
| `kit/lib/animation.js`, `animation-claude.js`, `animation-set04.js` | The pilot set and sets 02 and 04. Older: several still squash or pop, so **don't copy them**. |
| `kit/lib/animation-rig.js`, `motion-rigs.js` | Rigs: an outline cut into corner pieces that slide, to squash and stretch a shape without scaling its stroke. |
| `kit/lib/motion-shapes.js` | Extra shapes that exist only during an animation (used through `extra`). |
| `kit/data/icons.json` | The library: `s` stroke (sub-paths split at each `M`), `a` filled accent, `x` [k, cx, cy] growth. |
| `references/bounds-check.js` | Console script for a browser page: scrubs every animation on it and reports clipping. |

**Coordinates.** Icons were grown to their key shapes after they were drawn (`x` = [k, cx, cy]). Recipes are written in the **drawing's own grid**, before growth: origins, translations and clip bands all use the numbers `anatomy` prints. The kit zooms the viewBox by `k`, so the motion shows at the grown size. A transform of `1px` is one unit of that grid at any rendered size.

## The house rules

These are not style preferences. Breaking any of them gets the animation rejected.

1. **The icon stays in its seat.** Nothing flies out of the box, fades away, and comes back from another side. An icon in a sidebar or a button must look like the same object the whole time. If the idea needs travel, do it *in place*: pull back, dart a few pixels, spring home.
2. **Parts move, not the whole symbol.** Find the hinge, the lid, the arrow, the hand, the dot. Moving the entire glyph as one block (bounce the whole icon, wiggle the whole icon) reads as generic. A whole-icon move is only right when the object is one part (heart, star).
3. **The motion says what the object does.** Trash: the lid opens. Lock: the key turns and the shackle pops. Wi-Fi: signal builds outward. If you can describe the gesture as a verb the real object performs, it is probably right. If the description is "it wobbles", it is wrong.
4. **Nothing is clipped.** Every frame stays inside the 24×24 box, including stroke width and overshoot. If the gesture truly needs more room (a lid swinging up), set `overflow: true` on the recipe; do not let the top of the stroke get cut off.
5. **It ends exactly where it started.** The last frame is the resting icon, pixel for pixel. One play per hover; no loops.
6. **It adds something.** A plain slide or a small nudge scores a 5. There should be one moment that makes someone smile: the bin squashing when the lid lands, the copy splitting out of the original, the speed line behind the plane.
7. **Tell a story; never fake it with a squish.** Squashing or flipping the whole icon to suggest a turn is not an animation, and it was rejected outright (the first `key` flipped edge-on "in the lock"). Ask what a person does with the object and what the object does back: a key picked up by its ring swings and settles. If the honest gesture doesn't fit the box, find a different story instead of distorting the drawing.
8. **Small and quick.** 650–1200ms total. Moves of 1–3px on the 24 grid. It will be seen at 16–24px in real interfaces, next to text.

## Rules from the 12 October 2026 review

Laksh went through all 67 animations and sent 29 back. These rules come from that review. Where anything else in this file disagrees, these win.

1. **Strokes are rigid.** Translate and rotate only. Never `scale(x,y)`, `scaleX`, `scaleY` or a skew on a stroked part: "you cannot stretch and squeeze a stroke". No squash on impact, no stretch on a dart, no `scaleY` blink, no flip to fake a turn. If something has to get longer or shorter, draw it on (`trace`) or slide it out from behind a stroke (`clip`).
2. **Nothing pops.** Whatever appears has a source and whatever leaves has a destination: out from behind a stroke, drawn on from its own start, or undrawn along its path. `opacity` may only switch while the part is fully covered (behind a `clip`, undrawn, or sitting exactly on its twin). The old Inbox arrow faded out in the open: "the arrow just disappears out of nowhere".
3. **No loose ends.** Most icons are closed shapes built from several sub-paths. Where one sub-path ends on another (camera hump on the body, timer stem on the ring, printer body on the page, shackle on the lock), moving it on its own exposes a round stroke end that the resting icon hides. So either the parts move together, or the moving part pivots on the joint (`origin` on the leg that stays put), or it slides along the stroke that covers it, or it goes behind that stroke with `clip`. Print the anatomy first and mark every open end.
4. **Strokes do not collide.** A moving stroke must not cross, overlap or merge into another one. Keep a visible gap at contact (0.2 or more), or pass behind with `clip`.
5. **A clip edge sits on the centre line of the stroke that hides it.** Not on the stroke's edge and not "about there": the old Save to disk arrow was cut a few pixels above the line. On the centre line, the stroke itself covers the cut, even while that stroke gives by up to 1px.
6. **Tell the story.** Write cause, action and consequence before any frames. Lock: the key turns, so the shackle swings out of the body and hangs open; it snaps shut, so the body takes the hit. "It elongates" is not a story.
7. **Soft starts.** Poses ease in and out (`cubic-bezier(.45,0,.55,1)`), so the first move never jerks. That jerk was the Expand "glitch". Start fast only for a release (a spring letting go, a knock), and use the falling curve only into an impact.
8. **Depth, not fake 3D.** He is open to pseudo-3D, but a CSS 3D turn on an SVG part flattens to a squash and breaks rule 1. Suggest depth by order instead: things passing behind and in front of strokes.
9. **Pseudo-3D is the bar now (1 November 2026).** Laksh on `sparkles`: "This is the kind of animation I'm telling you." Keep the drawing flat and let a filled part move in depth: its size is its distance from the camera, it really passes behind a shape (`behind` on the part cuts it along that shape's centre line) and in front on the way back. Drive it from one continuous path (an angle on a thin ellipse, in `animation-set15.ts`), not hand-placed stops; his earlier version, with stops and a route of my own, was "slow" and "unintuitive". Let the character come from momentum: it carries past home, knocks the other shape and springs back. Only filled parts may scale; strokes stay rigid.

### The twelve principles of animation, for stroke icons

| Principle | What it means here |
|---|---|
| Squash and stretch | Never on the stroke. Show give with a rigid reaction: the tray drops 0.7px when the arrow lands, the lid bounces 2.5° after it shuts. |
| Anticipation | A small, slow move the other way first: crouch before the hop, wind back before the spin. |
| Staging | One idea per icon. Where you can, one thing moves at a time. |
| Pose to pose | Every keyframe is a pose that reads as a still. Check them in the filmstrip. |
| Follow through and overlap | Parts arrive at different times: the pin's dot lands 40ms after the pin, the flap jolts after the envelope lands. |
| Slow in, slow out | The soft curve between poses. |
| Arcs | Hinged things rotate about the hinge; tossed things tilt as they rise. |
| Secondary action | The reaction that sells the main move: a body bump, a cloud bob, the runway streaking past. |
| Timing | Falls accelerate, releases start fast, settles are short. 850 to 1300ms in all. |
| Exaggeration | In the pose, not the size: a 25° shackle swing, a full turn of the needle. |
| Solid drawing | It stays the same drawing: stroke weight, joints and gaps never change. |
| Appeal | One beat with character. |

### Techniques that passed these rules

All in `kit/lib/animation-redo.js`.

| Technique | Use for | Example |
|---|---|---|
| Hinge on the joint | Anything that opens | `trash` (lid pivots on the bin's rim), `lock-01` (shackle pivots on the leg that stays in the body) |
| Slide behind a stroke | Buttons, legs, paper, the sun | `timer`, `unlock`, `printer`, `image`, `inbox`, `folder-01`. If the part would come out too short, add a hidden extension that shares its frames (`cloud-upload`). |
| Undraw, then redraw | Marks, ticks, text | `help`, `copy`, `code`, `eye-off`, `shield-check`. Undraw along the path; never fade. |
| A gap that travels | Rings and long lines | `camera` (focus ring), `plane-takeoff` (runway dashes). Animate `stroke-dasharray` from `1 0` so the gap grows from nothing. |
| Head rides the line | Arrows on a path | `trending-up`: the line is traced back while the arrowhead translates along the same segment. |
| Conveyor | A direction that is the meaning | `arrow-down-to-line`, `cloud-rain` |
| Sliced shear (`sheared` in `kit/lib/animation-set13.js`) | Cloth, ribbons, jelly: anything that should flex | `bookmark` (cloth, anchored at the top), `star-02` (jelly, anchored at the ground), `book`'s ribbon. Bands cut on multiples of 1.5, shears under 10°. |

Two traps: an undrawn stroke uses a dash offset of `.998`, because at exactly `1` the round cap leaves a dot at the far end of the path; and never declare the same keyframe offset twice in one part (use the `merge` helper), because some engines keep only the last block.

Three more from the second pass. An icon must never be completely empty at any frame: for a single-stroke icon, send a gap round the outline (`zap`) or a sweep along the line (`activity`) instead of undrawing it. When a part has to lift away from a stroke it joins, give it a hidden extension that shares its frames and is clipped at that stroke (`folder-open`, `cloud-upload`), so the joint never opens. And watch the 4.5KB budget on icons with six or more animated parts: every part costs about 330 bytes of CSS before its frames.

## Calibration: what the owner scored

| Icon | Gesture | Score | Why |
|---|---|---|---|
| refresh | Winds back 24°, one full turn, overshoots 12° and settles | 10 | Anticipation and settle make a plain spin feel physical. |
| check-circle | Ring draws from the top, tick follows, one small pop | 10 | Clear order of events; ends with a confirmation beat. |
| trash | Lid hinges open on its left end, hangs, drops; bin squashes | 8.5 | Loved. Lost points only because the lid was clipped (fixed with `overflow`). |
| wifi | Dims, then arcs light up outward from the dot | 8 | Staggered build matches the meaning. |
| lock | Key turns, shackle pops up, slams shut, body takes the hit | 8 | Lost points for clipping at the top (fixed by a smaller lift). |
| download | Arrow lifts, drops into the tray, tray gives | "nice" | He also asked for a take where the arrow travels down (see `arrow-down-to-line`). |
| heart | Two beats with a flush of fill | "fine, good" | |
| copy | Front sheet slid out from under the back one | 5 | "Nothing new." Replaced by merge-then-split. |
| key (first try) | Flattened edge-on and flipped, as if turning in a lock | **rejected** | "We cannot just squish something and call it a day." No story, no human feel. Replaced by the key swinging from its ring. |
| sparkles | Small sparkle revolves round the big one in pseudo-3D, carries past home, knocks it and bounces back | "so much better" | His reference for what good looks like. See rule 9. |
| send | Flew off top-right, faded, re-entered from bottom-left | **0** | Broke rule 1. In a dashboard an icon that vanishes and reappears from a corner looks broken. Replaced by an in-place dart. |

From the 12 October 2026 review, by name. Liked: Notifications (`bell-ring`), Rewards (`gift`), Sync down (`cloud-download`), Open in new tab (`external-link`), and the clock hand in Timer. Sent back: Inbox (arrow vanished), Projects, Launch, Security ("it's just elongating, not opening"), Capture and Unlocked (stroke ends showed mid-move), Timer's button (its end showed inside the ring), Save to disk (clipped above the line), Expand (jerk at the start), Rain ("idea is also not that great"), and Help, Delete, Send, Download, Duplicate, Layers, Mail, Upload, Departures, Protected, Images, Hidden, Open folder, Print, Alarm, Explore, Sync up, Code, Growth. All of those were redone in set 05 and are waiting for his next review.

From the pilot set he kept only Analytics (bars respond left to right) and Settings (gear turns one tooth and eases back), and rejected whole-symbol distortions.


## Story first: intent and material (2026-12-10)

When a set of icons was animated with one shared treatment (extrude, turn, fold back on every row), Laksh rejected it: "you did same for all", "you forgot about intent and how it looks for a user", "if an icon has cloth it needs to be animated like cloth; if something is hanging animate that". Before writing any frames, write four lines per icon:

1. **User intent:** why they hover or click it ("save this for later", "go to my rewards").
2. **Material:** cloth, metal, rubber, paper, glass, liquid, rigid plastic, cord.
3. **The part that would move in real life:** the hanging tassel, the door on its hinge, the sack's body, the coin on its edge.
4. **A motion verb unique to this icon.** No two icons in a set share a gesture; the same move on every row reads as a filter, not animation.

Cloth flexes (`sheared` bands), hanging things swing and settle (a damped rock about the hanging point), metal clicks and takes a knock, liquid sloshes and settles, paper slides out from behind. A plain flip has no story; it was the one icon he rejected in that set.

## Anatomy of a recipe

```ts
{ name: "trash",                 // must be an existing icon name in icons.json
  label: "Delete",               // what the icon means in a UI (shown in the preview sidebar)
  description: "The lid hinges open, hangs for a beat, and drops; the bin takes the hit.",
  duration: 900,                 // ms; every part shares it
  pathCount: 5,                  // number of sub-paths in the icon's Stroke data; a mismatch throws
  overflow: true,                // optional: gesture leaves the 24px box, so the root SVG must not clip
  parts: [
    { paths: [1, 2],             // sub-path indexes this group owns
      origin: "3.5px 6px",       // transform-origin in 24-grid units (default "12px 12px")
      frames: "0%,100%{transform:translateY(0) rotate(0)}12%{…}42%,58%{…}76%{…}88%{…}" },
    { paths: [0, 3, 4], origin: "12px 21px", frames: "…" },
  ] }
```

Every sub-path index must appear in exactly one part's `paths`. A part with no `frames` simply stays still.

Part fields:

| Field | Meaning |
|---|---|
| `paths` | Indexes of the icon's sub-paths in this group. |
| `frames` | The body of a `@keyframes` rule. Lengths are 24-grid units written as `px`. |
| `origin` | `transform-origin` for the group, in grid units. |
| `delay` | ms before this part starts (for staggering). Total time is `duration + max delay`. |
| `easing` | Timing function for the part. Default `cubic-bezier(.22,.61,.36,1)`. You can also put `animation-timing-function:…` inside a single keyframe to change the easing of the next segment. |
| `trace` | Draw-on. Paths get `pathLength="1"` and `stroke-dasharray:1`; animate `stroke-dashoffset` from `1` (hidden) to `0` (drawn). |
| `hidden` | The group is invisible at rest (`opacity:0`); frames fade it in for the gesture. Use for temporary layers. |
| `copyPaths` | Indexes to duplicate into this group (a second copy of existing geometry). |
| `extra` | Extra path strings in the drawing grid (`helpers.motionShapes`, or drawn with the nbi-icon-maker engine). Must rest `hidden`. |
| `clip` | `[top, bottom]` in grid units: the group is drawn inside a nested viewport and cut outside that band. Lets something pass behind a line. |
| `behind` | An outline path: the group passes behind it and is cut along its centre line, so the stroke covers the cut. |
| `accent` | `true` or a list of indexes: this group also carries the icon's small filled accent (sparkles, dots), so it moves with the group. |

Recipe-level flags: `overflow: true` (the gesture leaves the box, so the root SVG must not clip it); `keepStroke: true` (parts squeeze sideways in a fake turn, so every line keeps its width; use it rarely).

## How to design one

1. **Look at the parts.** Print the icon's sub-paths, their boxes, and which open end sits on which path (every one is a joint that must not come loose):

   ```bash
   node $K/motion.cjs anatomy trash            # add --icons out/icons.json for a new icon
   ```

   Name each part in your head (bin, lid, handle, inner lines).
2. **Pick the verb.** What does the real object do? Write the `description` first, as one sentence with verbs. If you can't, pick a different icon or a different idea.
3. **Storyboard four beats.**
   - *Anticipation* (first 10–20%): a small move the opposite way. Press down before lifting, pull back before darting, wind back before turning.
   - *Action* (to about 45–60%): the main move, fast.
   - *Overshoot* (about 65–80%): go slightly past the target, 10–20% of the travel.
   - *Settle* (to 100%): one small correction, then rest. Leave the last 10–20% almost still so the eye registers the landing.
4. **Add a reaction.** Something else responds to the main part: the bin squashes when the lid lands, the tray dips when the arrow hits, the body drops when the shackle slams. This is usually what turns a 5 into an 8.
5. **Write the frames** using the patterns below. Keep every transform function present in every keyframe of a part (`translateY(0) rotate(0)` rather than `none`), so the browser interpolates each function cleanly.
6. **Check bounds by arithmetic** before you run anything. Each part's box, plus 1 for the stroke, plus the move, must stay within 0–24. Scaling about the centre by `s` moves an edge at distance `d` to `d × s`, and thickens the stroke to `2 × s`.
7. **Run the checks** (below), then watch it at 16, 24 and 48px, light and dark.

## Pattern library

These come from sets 02–05 (`kit/lib/animation-claude.js`, `animation-redo.js`); `motion.cjs show <example>` prints any of them.

| Pattern | Use for | How | Example |
|---|---|---|---|
| **Hinge** | Lids, doors, flaps | `origin` on the pivot end; rotate 12–18°, hold, drop, overshoot 2–3° the other way | trash |
| **Press, drop, rebound** | Arrows into trays, buttons | Lift 2px, fall with an ease-in (`cubic-bezier(.6,0,.9,.5)`), overshoot, two diminishing rebounds | download |
| **Impact reaction** | Whatever gets hit | At the landing frame: `translateY(.7px)`, back in 10–15%. Never a squash. | trash bin, lock body, tray |
| **Dart in place** | Send, launch, forward | Pull back 1.5px with a tilt, dart 2–3px, glide home. A streak may draw on from the tail and be eaten from its base. No squash or stretch. | send, rocket |
| **Beat** | Heart, record, live | Scale .92 → 1.16 → .98 → 1.08 → 1 | heart |
| **Full turn** | Refresh, clock hands | Wind back 12–24°, turn 360° plus 7–12° overshoot, settle on exactly 360° | refresh, clock |
| **Seamless symmetric turn** | Star, sun rays, gear | Rotate by the shape's symmetry angle (72° for a star, 45° for 8 rays, one tooth for a gear) so the end frame *looks* like the rest frame. The origin must be the exact centre of symmetry | star, sun |
| **Draw-on** | Ticks, rings, flaps, signatures | `trace: true`; `stroke-dashoffset` 1 → 0. Hide it with `opacity:0` while fully undrawn so the round cap doesn't leave a dot | check-circle, mail-01 |
| **Staggered build** | Signal, dots, bars, stacks | Same frames on each part with `delay` steps of 65–130ms, or shifted percentages | wifi, message-03, layers |
| **Merge and split** | Copy, duplicate, link, unlink | Parts move onto or away from each other, hold, then spring to rest past the target | copy, link |
| **Blink / shutter** | Eye, camera | No longer allowed as a `scaleY` squash. For a lens, turn a gap around the ring and flash the fill. | camera |
| **Flush** | Hearts, flashes | Put `fill:currentColor;fill-opacity:0` in *every* keyframe and raise `fill-opacity` to .2–.3 at the peak | heart, camera |
| **Conveyor** | An arrow that keeps going | The part moves out behind a line (`clip`), fades while hidden, and a `copyPaths` twin drops in from the other side of the clip band. Swap them back when both are at rest | arrow-down-to-line |

A conveyor is the *only* allowed case of something leaving and arriving, and only because the direction is the meaning (things going down into storage) and the exit and entry are hidden behind the icon's own line. Never fade an object out in the open, and never bring it back from a side it did not leave by.

## Timing and easing

| Thing | Value |
|---|---|
| Total duration | 650–900ms for simple gestures, up to 1200ms for a sequence |
| Anticipation | 10–20% of the timeline, 0.5–1.6px or 12–24° |
| Main travel | 1.5–3px; rotations 12–18° for hinges |
| Scale range | None on strokes. Uniform 0.92–1.1 only on a closed, free-standing shape (heart). |
| Overshoot | 10–20% of the travel, then one correction of about a quarter of that |
| Stagger step | 65–130ms |
| Pose to pose | `cubic-bezier(.45,0,.55,1)` (soft start and stop). Set it as the part's `easing`; the system default is a quick-out curve that jerks at the start. |
| Spring out | `cubic-bezier(.34,1.56,.64,1)` (pops past the target by itself) |
| Swift in-out | `cubic-bezier(.5,0,.2,1)` (for darts and turns) |
| Falling | `cubic-bezier(.6,0,.9,.5)` (accelerates into an impact) |

## Technical rules of this system

- **One duration per recipe.** Parts cannot have their own durations. Sequence things with keyframe percentages and `delay`.
- **No nested groups.** A part is one flat group. If a part needs two motions (the pupil both looks around and blinks), combine them in one `transform` list and repeat the shared part's frames in it.
- **Units.** The CSS sets `transform-box: view-box`, so `1px` in a transform or origin is one unit of the 24 grid at any rendered size.
- **Stroke scales with `scale()`.** `scale(1.5)` makes a 3px stroke. Keep uniform scale within about 0.7–1.2 except on dots, and keep non-uniform scale gentle, or sides of a shape go visibly thick and thin.
- **Start and end at rest.** Write the rest state first: `0%,100%{…}`. The exception is a full or symmetric turn, which starts at `0%{rotate(0)}` and ends at `100%{rotate(360deg)}` (or the symmetry angle).
- **Hold a pose** by listing two percentages: `42%,58%{…}`.
- **Swap twins without a flash.** When replacing a part with its copy, change `opacity` in a 1% step *while both sit at the same place or are hidden by a clip*, and never move and fade in the same 1% step.
- **Finding a symmetry centre.** A star's centre is not 12,12 after the icon is optically centred. Search for the origin that maps the path onto itself:

  ```bash
  cd $K && node -e 'const s=require("./data/icons.json").find(i=>i.n==="star").s,n=s.match(/-?\d*\.?\d+/g).map(Number),P=[];for(let k=0;k<n.length;k+=2)P.push([n[k],n[k+1]]);let b=[1e9,0];for(let cy=11;cy<=13.6;cy+=.01){const t=72*Math.PI/180;let e=0;for(const p of P){const x=p[0]-12,y=p[1]-cy,rx=12+x*Math.cos(t)-y*Math.sin(t),ry=cy+x*Math.sin(t)+y*Math.cos(t);e+=Math.min(...P.map(q=>Math.hypot(q[0]-rx,q[1]-ry)))}if(e<b[0])b=[e,cy]}console.log(b)'
  ```
- **Reduced motion, single play, hover and focus triggers, and scoping** are all generated by `motionCss`. Do not add `infinite`, autoplay, external assets or scripts.
- **Size budget.** A complete SVG with its CSS stays under 4.5KB raw and 1.3KB gzipped. Set 02's largest is about 1KB gzipped.
- **Extra shapes** (`extra`) are path strings in the drawing grid. Prefer `copyPaths` of existing geometry, then the shapes in `helpers.motionShapes`. Draw a new one with the nbi-icon-maker engine (`poly`, `box`, `arc`...) and paste the path in. Invent a shape only when the gesture truly needs one.

## Checks

Run all of these on every recipe before anyone sees it, and read the film frame by frame. Those are the faults Laksh looks for.

```bash
node $K/motion.cjs lint   NAME --recipes mine.cjs [--icons out/icons.json]   # must say ok
node $K/motion.cjs audit  NAME --recipes mine.cjs [--icons ...]              # must say ok (LOOSE / HIT / OUT explained below)
node $K/motion.cjs film   NAME --recipes mine.cjs [--icons ...] --out film.png   # look at every frame
node $K/motion.cjs preview NAME --recipes mine.cjs [--icons ...] --out preview.html
```

- `lint` checks: path mapping (`pathCount`, every index in exactly one part), extra/copy layers resting hidden, no `scale`/`matrix` on strokes, `skew` only inside sliced-shear bands, opacity only behind a clip / `behind` / while undrawn / on a `swapped` twin, no repeated keyframe offset, no dash offset of exactly 1, no `infinite`/`url()`, and the size budget (under 4,600 B raw and 1,300 B gzipped; sliced shear runs larger). It also warns on a duration outside 650–1300 ms, a part without a 0 % / 100 % rest, and a part without an easing.
- `audit` plays the recipe in headless Chrome, samples every sub-path at 26 points in time and reports:
  - **LOOSE** when an open end that sits on another stroke at rest moves more than 0.45 off it (a joint came apart: the tip shows);
  - **HIT** when two strokes that are clear at rest come closer than 1.85 (they collide or merge);
  - **OUT** when a stroke leaves the box (unless `overflow: true`).
  Parts that are clipped, hidden, `behind` or traced are left out, because passing behind a stroke and being drawn on are intended. Path numbers are the icon's sub-path indexes.
  **A LOOSE at the free end of a hinge while it is open is the gesture itself** (the trash lid leaving the rim, the lock's shackle swinging out: `trash` and `lock-01` both report one at 36 %). The pivot end must never come loose. Any other LOOSE is a fault: the tip shows. Say which kind each one is in your hand-off.
- `film` is drawn in half-transparent ink, so overlapping strokes show darker. Look for clipping, a part detaching, a flash at a swap, an empty frame, and a last frame that isn't the resting icon. Use `--solid` to see it as people do, and `--n 24` for more frames.
- `preview`: hover every tile, press **Replay all**, and drag **Inspect** slowly from 0 to 100. Check at 16 px and 48 px, and on the dark tiles.

## Anti-patterns

- The icon leaves, fades out, or enters from off-canvas (the 0/10).
- The whole icon bounces, shakes or pulses when it has obvious parts.
- A slide with no anticipation, no overshoot and no reaction (the 5/10).
- A part clipped by the box at its peak.
- Motion in a direction the object wouldn't go (a right-pointing plane flying diagonally).
- Long holds or slow eases that make the UI feel laggy; anything over 1.2s.
- Scaling a line or ring so its stroke visibly thickens.
- More than three things moving at once at 16px.
- Any squash, stretch or flip of a stroke.
- A part fading in or out where you can see it.
- A stroke end showing mid-move that the resting icon hides.
- Strokes crossing or merging while they move.
- A clip that cuts a part before it reaches the line it is meant to go behind.
- An icon that is completely empty at any frame.

## Before you hand off

Score your own work against the calibration table. Anything you would not give an 8 needs another pass. Then deliver:

- the recipe file (`.cjs`) and, if the icon is new, the `icons.json` it was built with;
- the exports the user asked for (`export --format svg|jsx|vue`), plus `film.png` and `preview.html`;
- the output of `lint` and `audit` (both ok);
- one sentence per icon: the intent, the material, what moves and why;
- anything you are unsure about.

Using an export: inline the SVG (never as an `<img>`); it plays on hover or keyboard focus of the svg, or of any ancestor with `data-nbi-trigger` (a button or row). It plays once per hover. With raw SVG, add the play-through script once per page (`node $K/motion.cjs holdjs`) so it finishes after the pointer leaves; React and Vue exports include it. `prefers-reduced-motion` is respected automatically.

Recipes made here are not live on the website. The main project adds them to its sets after Laksh reviews the motion.
