// v1.2 batch: the "-off" family + scan/focus/list-filter/grip-horizontal. Needs squircle.js + cats.js..cats15.js.
// off(): base glyph + one slash; Solid cuts a 1px halo around the slash.
var off = (base, fill, x) => { var sl = centeredSlash(base), ic = Object.assign({ stroke: base.concat([sl]), fill: fill, halo: [sl], add: [sl] }, x || {}); KEYS.forEach(k => { if (ic[k]) ic[k] = ic[k].map(d => d === line(4, 4, 20, 20) ? sl : d); }); return ic; };

function OFF_ESS() {
  var I = {};
  var cb = box(E, 6.5, F, 20, 4.5), bump = poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0]), lens = circle(12, 13.25, 3.5);
  I['camera-off'] = off([cb, bump, lens], [cb, poly([[8, 6.5], [9.5, 3.75], [14.5, 3.75], [16, 6.5]], [0, 1.5, 1.5, 0], true)], { cut: [lens] });
  var pin = poly([[12, F], [4.5, 12], [4.5, E], [19.5, E], [19.5, 12]], [1.5, 4, 7.5, 7.5, 4], true);
  I['map-pin-off'] = off([pin, circle(12, 9.75, 2.75)], [pin], { holes: [circle(12, 9.75, 2.75)] });
  var flg = poly([[5, 4], [19.5, 4], [16, 9.25], [19.5, 14.5], [5, 14.5]], [1.5, 1.5, 1.5, 1.5, 1.5], true);
  I['flag-off'] = off([flg, line(5, 4, 5, F)], [flg], { add: [line(5, 4, 5, F), line(4, 4, 20, 20)] });
  I['scan'] = lines([chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)]);
  I['focus'] = Object.assign(lines(I['scan'].stroke.slice()), { fillIn: [circle(12, 12, 3)], addFillIn: [circle(12, 12, 3)] });
  I['list-filter'] = lines([line(4, 7, 20, 7), line(7, 12, 17, 12), line(10, 17, 14, 17)]);
  var gd = [[6, 9], [12, 9], [18, 9], [6, 15], [12, 15], [18, 15]];
  I['grip-horizontal'] = { stroke: gd.map(p => dot(p[0], p[1])), fill: [], addFill: gd.map(p => circle(p[0], p[1], 1)), tint: [] };
  return finalize(I, 'Essentials');
}

function OFF_SYS() {
  var I = {};
  I['cloud-off'] = off([cloud()], [cloud()]);
  var lk = [poly(rotP([[10.5, 8.5], [4, 8.5], [4, 15.5], [10.5, 15.5]], -45), [0, 3.5, 3.5, 0]), poly(rotP([[13.5, 8.5], [20, 8.5], [20, 15.5], [13.5, 15.5]], -45), [0, 3.5, 3.5, 0])];
  I['link-off'] = lines(lk.concat([line(4, 4, 20, 20)]));
  var scr = box(E, E, F, 16, 4), st = [line(12, 16, 12, F), line(8, F, 16, F)];
  I['monitor-off'] = off([scr].concat(st), [scr], { add: st.concat([line(4, 4, 20, 20)]) });
  return finalize(I, 'System');
}

function OFF_MISC() {
  var zp = poly([[14, 2.75], [4.5, 13.5], [11.5, 13.5], [10, 21.25], [19.5, 10.5], [12.5, 10.5]], [1, 1, 1, 1, 1, 1], true);
  var bulb = poly([[9, 15], [9, 13.5], [5, 9.5], [5, 3], [19, 3], [19, 9.5], [15, 13.5], [15, 15]], [0, 1.5, 3, 7, 7, 3, 1.5, 0], true), bl = [line(9.5, 18, 14.5, 18), line(10.5, 20.5, 13.5, 20.5)];
  var fr = frame(), ml = crossX(fr, 16.5)[0], mr = crossX(fr, 17)[1], mount = poly([[ml, 16.5], [8, 11.5], [12, 15], [15.5, 12], [mr, 17]], [0, 2, 2, 2, 0]);
  var bm = poly([[5.5, F], [5.5, E], [18.5, E], [18.5, F], [12, 16.5]], [1.5, 4, 4, 1.5, 1.5], true);
  return [].concat(
    finalize({ 'zap-off': off([zp], [zp]) }, 'Time & Weather'),
    finalize({ 'lightbulb-off': off([bulb].concat(bl), [bulb], { add: bl.concat([line(4, 4, 20, 20)]) }) }, 'Tools'),
    finalize({ 'image-off': off([fr, mount, circle(15.5, 7.75, 1.75)], [fr], { cut: [mount], holes: [circle(15.5, 7.75, 2)] }),
      'bookmark-off': off([bm], [bm]) }, 'Files & Editing'));
}

if (typeof module !== 'undefined') module.exports = { OFF_ESS, OFF_SYS, OFF_MISC };
