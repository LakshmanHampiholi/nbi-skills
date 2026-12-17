# Real icon definitions (copy these patterns)

All of these are taken verbatim from the cats files. Read the full files for more; there are 575 icons to learn from.

## 1. Body + interior cut + parts on top: `trash` (squircle.js)

(Inside the old `build()` the edges are lowercase: `e` = 3, `f` = 21. In cats files, use `E` / `F`.)

```js
var bin = c => poly([[5.5, 6], [6.5, f], [17.5, f], [18.5, 6]], [0, 3, 3, 0], c), lid = line(e + 0.5, 6, f - 0.5, 6), handle = poly([[9, 6], [9, e], [15, e], [15, 6]], [0, 1.5, 1.5, 0]);
var bl = [line(10, 10.5, 10, 16.5), line(14, 10.5, 14, 16.5)];
I['trash'] = { stroke: [bin(false), lid, handle].concat(bl), fill: [bin(true)], add: [lid, handle], cut: bl };
```

- The same point list is used open for Stroke (`bin(false)`, a U shape under the lid) and closed for Solid (`bin(true)`).
- The lid and handle are outside the body, so they go in `add`. The two inner lines are `cut` out of the Solid body.

## 2. Simple container + mark: `shield-check`

```js
var tk = poly([[8.75, 11.75], [11, 14], [15.25, 9.5]], [0, 1.5, 0]);
I['shield-check'] = { stroke: [shield(), tk], fill: [shield()], cut: [tk] };
```

## 3. Holes: `key`

```js
var kr = circle(8, 16, 4.5), ks = [line(11.2, 12.8, 20, 4), line(17.5, 6.5, 19.5, 8.5), line(15, 9, 16.75, 10.75)];
I['key'] = { stroke: [kr].concat(ks), fill: [kr], add: ks, holes: [circle(8, 16, 1.75)] };
```

Solid fills the ring and punches a hole in it. The shaft and teeth are added on top.

## 4. Line-only icons: arrows and text tools

```js
I['arrow-left'] = lines([line(20, 12, 4, 12), chev([[10.5, 5.5], [4, 12], [10.5, 18.5]])]);
var cr = [chev([[5, 6], [11, 12], [5, 18]], 2), chev([[13, 6], [19, 12], [13, 18]], 2)];
I['chevrons-right'] = lines(cr);
I['chevrons-left'] = lines(cr.map(mirD));          // mirror instead of redrawing
I['align-left'] = lines([line(4, 7, 20, 7), line(4, 12, 14, 12), line(4, 17, 18, 17)]);
I['arrow-circle-right'] = inRing([line(7.5, 12, 16, 12), chev([[12.5, 8.5], [16, 12], [12.5, 15.5]])]);
```

The arrow shaft ends exactly at the chevron tip, and `snap.js` keeps the caps tidy. Chevron arms are about 4.5–6.5 long, with a tip radius of 1.5–2.

## 5. Family shape + marks: file icons

```js
I['file-text'] = inDoc([line(8.5, 12, 15.5, 12), line(8.5, 16, 13, 16)]);
I['file-plus'] = inDoc(MK.plus(12, 14.5));
I['file-search'] = inDoc([circle(11.5, 14, 2.75), line(13.5, 16, 15.5, 18)]);
```

## 6. Corner modifier: `folder-plus` / `user-plus`

```js
var fO = poly([[F, 13], [F, 6.5], [10.75, 6.5], [8.75, 4], [E, 4], [E, 20], [13, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);   // open: stops before the badge
var fC = poly([[E, 20], [E, 4], [8.75, 4], [10.75, 6.5], [F, 6.5], [F, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true);        // closed: Solid body
I['folder-plus'] = mod([fO], [fC], MK.plus(18, 18), circle(18, 18, 5));

var uh = circle(10, 7, 4), uO = poly([[3.5, F], [3.5, 15], [12, 15]], [0, R5, 0]), uC = poly([[3.5, F], [3.5, 15], [16.5, 15], [16.5, F]], [0, R5, R5, 0], true);
I['user-plus'] = mod([uh, uO], [uh, uC], MK.plus(18, 17.5), circle(18, 17.5, 5));
```

## 7. `-off` variants

```js
var off = (base, fill, x) => { var sl = line(4, 4, 20, 20); return Object.assign({ stroke: base.concat([sl]), fill: fill, halo: [sl], add: [sl] }, x || {}); };
I['cloud-off'] = off([cloud()], [cloud()]);
I['bell-off'] = { stroke: [bellC, clap, slash], fill: [bellC], add: [clap, slash], halo: [slash] };
```

## 8. Overlapping part with a 1px gap in Solid: `cloud-lightning`

```js
var bolt = poly([[13, 15], [10.5, 18.5], [13.5, 18.5], [11, 21.5]], [0, 1, 1, 0]);
I['cloud-lightning'] = { stroke: [cu, bolt], fill: [cu], add: [bolt], halo: [bolt] };
```

## 9. Small filled accents: `sparkles`, `ai-chat`

```js
var big = sp(10.25, 13.5, 7.5), sm = sp(18.25, 5.75, 4);
I['sparkles'] = { stroke: [big], fillIn: [sm], addFillIn: [sm], fill: [big] };

var bub = poly([[E, 4], [F, 4], [F, 17], [9.5, 17], [E, 20.5]], [R5, R5, R5, 2, 1], true);
I['ai-chat'] = badge([poly([[11.5, 4], [E, 4], [E, 20.5], [9.5, 17], [F, 17], [F, 12]], [0, R5, 1, 2, R5, 0])], [bub], sp(18, 5.75, 4), circle(18, 5.75, 6));
```

## 10. Organic shape: `tooth`

```js
var tooth = smoothClosed([[12, 6], [15.5, 3.5], [19.5, 5], [19.5, 10], [17.5, 15], [16.5, 20.5], [14.5, 20.5], [12, 15.5], [9.5, 20.5], [7.5, 20.5], [6.5, 15], [4.5, 10], [4.5, 5], [8.5, 3.5]]);
I['tooth'] = { stroke: [tooth] };
```

## 11. A complete category function

```js
function CHARTS2() {
  var I = {};
  I['chart-column-decreasing'] = lines([axes(), line(8.5, 16.5, 8.5, 7), line(13, 16.5, 13, 10.5), line(17.5, 16.5, 17.5, 13.5)]);
  I['chart-funnel'] = { stroke: [box(E, 4, F, 8, 1.75), box(6.5, 10, 17.5, 14, 1.75), box(9.5, 16, 14.5, 20, 1.75)] };
  return finalize(I, 'Charts');
}
```
