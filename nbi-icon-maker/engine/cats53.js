// 2026-11-01. The bells with a loose clapper, back as their own family at Laksh's request ("I want both of them"): until the no-hanging
// pass (cats51.js) they were bell-01 and friends, whose names now carry the connected clapper. The floating line is on purpose here.
// bell-05, -06, -07, -08 are bell-01, -02, -03, -04 as they were; every variation is its connected twin plus -02.
// Needs squircle.js + snap.js + cats.js..cats52.js.
function DAY53() {
  var I = {}, A = {};
  var bellC = poly([[4, 17.5], [6, 15], [6, 3.5], [18, 3.5], [18, 15], [20, 17.5]], [1.25, 2.5, 6, 6, 2.5, 1.25], true), clap = line(10, 20.5, 14, 20.5);
  var bellO = poly([[12.5, 3.5], [6, 3.5], [6, 15], [4, 17.5], [20, 17.5], [18, 15], [18, 11]], [0, 6, 2.5, 1.25, 1.25, 2.5, 0]);
  I['bell-05'] = { stroke: [bellC, clap], fill: [bellC], add: [clap] };
  // bell-02 and bell-03 as first drawn by the variant builder.
  var keep = RULE; RULE = RULES.hybrid(); var first = build(VARIANTS.E); RULE = keep;
  var was = n => { var ic = first.find(x => x.name === n), o = {}; KEYS.forEach(k => { if (ic[k]) o[k] = ic[k]; }); return o; };
  I['bell-06'] = was('bell-02');
  I['bell-07'] = was('bell-03');
  var bell4 = poly([[5, 16], [7, 13.5], [7, 3.5], [17, 3.5], [17, 13.5], [19, 16], [17, 18], [7, 18]], [1.5, 2, 5, 5, 2, 1.5, 3, 3], true), clap4 = arc(12, 18, 3, 3, 35, 145);
  I['bell-08'] = { stroke: [bell4, clap4], fill: [bell4], add: [clap4] };
  [['minus', MK.minus], ['check', MK.check], ['x', MK.x], ['plus', MK.plus]].forEach(m => { I['bell-' + m[0] + '-02'] = mod([bellO, clap], [bellC], m[1](18, 5.5), circle(18, 5.5, 5), { add: [clap].concat(m[1](18, 5.5)) }); });
  I['bell-dot-02'] = badge([bellO, clap], [bellC], circle(18.25, 5.25, 3), circle(18.25, 5.25, 5), { add: [clap] });
  I['bell-off-02'] = off([bellC, clap], [bellC]);
  I['bell-off-02'].add.push(clap); // off() only adds the slash to Solid; the clapper has to stay too
  var bellS = poly([[5, 17.5], [7, 15], [7, 4.5], [17, 4.5], [17, 15], [19, 17.5]], [1.25, 2.5, 5, 5, 2.5, 1.25], true), clapS = line(10.5, 20.5, 13.5, 20.5), rings = [arc(12, 9.5, 9, 9, 188, 224), arc(12, 9.5, 9, 9, 352, 316)];
  A['bell-ring-02'] = { stroke: [bellS, clapS].concat(rings), fill: [bellS], add: [clapS].concat(rings) };
  return finalize(I, 'Communication').concat(finalize(A, 'Alerts & Status'));
}
if (typeof module !== 'undefined') module.exports = { DAY53 };
