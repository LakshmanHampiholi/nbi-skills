// 2026-10-20, day 2: options for icons people use all the time that had one drawing (Laksh: "options... like mail 2,
// mail 3"). Each takes a style people already know and never repeats the current drawing. Needs squircle.js + snap.js +
// cats.js..cats42.js.

function OPTIONS43() {
  var Sy = {}, Es = {}, Da = {}, Ed = {};
  // eye-02: the same almond, a solid pupil instead of a ring
  var eye = poly([[E - 0.5, 12], [12, 4.5], [F + 0.5, 12], [12, 19.5]], [2, 8, 2, 8], true), pupil = circle(12, 12, 3);
  Sy['eye-02'] = { stroke: [eye], fill: [eye], fillIn: [pupil], addFillIn: [pupil] };
  // key-02: an upright key: a wide bow with a hole, the blade going down with two teeth (the current key lies diagonal)
  var bow = box(7, E, 17, 10, 3.5), blade = [line(12, 10, 12, F), line(12, 14.5, 14.75, 14.5), line(12, 18, 14.75, 18)];
  Sy['key-02'] = { stroke: [bow, dot(12, 6.5)].concat(blade), fill: [bow], add: blade, holes: [circle(12, 6.5, 1.25)] };

  // camera-02: a compact camera: a wide body, the lens, the shutter button on the top edge at the right (a dot in the
  // corner read as Instagram's mark)
  var body = box(E, 7, F, 19.5, 4.5), lens = circle(12, 13.25, 3.75), shutter = poly([[14.5, 7], [15.25, 5], [18, 5], [18.75, 7]], [0, 1, 1, 0]);
  Es['camera-02'] = { stroke: [body, lens, shutter], fill: [body, poly([[14.5, 7.5], [15.25, 5], [18, 5], [18.75, 7.5]], [0, 1, 1, 0], true)], cut: [lens] };
  // send-02: the folded paper plane, pointing up and right, with its fold
  var plane = poly([[3.5, 10.5], [20.5, 3.5], [13.5, 20.5], [10.5, 13.5]], [1.5, 1.5, 1.5, 1], true), fold = line(10.5, 13.5, 15.5, 8.5);
  Es['send-02'] = { stroke: [plane, fold], fill: [plane], cut: [line(11.5, 12.5, 15.5, 8.5)] };
  // map-pin-02: the pin standing on its spot on the ground
  var pin = poly([[12, 17.25], [5.5, 10.25], [5.5, E], [18.5, E], [18.5, 10.25]], [1.5, 3.5, 6.5, 6.5, 3.5], true), ground = arc(12, 19, 6, 2, 15, 165);
  Es['map-pin-02'] = { stroke: [pin, circle(12, 8.75, 2.25), ground], fill: [pin], holes: [circle(12, 8.75, 2.25)], add: [ground] };
  // tag-02: a price tag lying level, pointing left, with its hole
  var tg = poly([[E, 12], [8.5, 5.5], [F, 5.5], [F, 18.5], [8.5, 18.5]], [1.5, 2.5, 3.5, 3.5, 2.5], true);
  Es['tag-02'] = { stroke: [tg, circle(9.5, 12, 1.5)], fill: [tg], holes: [circle(9.5, 12, 1.75)] };
  // bookmark-02: a narrower ribbon with a deeper notch
  Es['bookmark-02'] = { stroke: [poly([[6.5, F], [6.5, E], [17.5, E], [17.5, F], [12, 15]], [1.5, 3.5, 3.5, 1.5, 1.5], true)] };
  // clock-02: the clock in a squircle, like a widget
  var frame = box(E, E, F, F, R5), hands = poly([[12, 7], [12, 12], [15.5, 14]], [0, 1.5, 0]);
  Es['clock-02'] = { stroke: [frame, hands], fill: [frame], cut: [hands] };
  // image-02: one mountain and a sun
  var ml = crossX(frame, 17)[0], mr = crossX(frame, 16)[1], mount = poly([[ml, 17], [9.5, 10.5], [mr, 16]], [0, 2.5, 0]);
  Es['image-02'] = { stroke: [frame, mount], fill: [frame], cut: [mount], fillIn: [circle(16, 7.75, 1.75)], holes: [circle(16, 7.75, 2.25)], addFillIn: [] };

  // wallet-02: a card peeking out of the top of the wallet
  var wal = box(E, 8, F, F, 4.5), cardUp = poly([[6.5, 8], [7, 4], [17, 5.25], [16.75, 8]], [0, 1.5, 1.5, 0]);
  var cardFill = poly([[6.5, 9], [7, 4], [17, 5.25], [16.75, 9]], [0, 1.5, 1.5, 0], true);
  Da['wallet-02'] = { stroke: [wal, cardUp, dot(17.5, 14.5)], fill: [wal, cardFill], cut: [line(8.5, 8, 15, 8)], holes: [circle(17.5, 14.5, 1.25)] };
  // credit-card-02: a card with its chip, a small solid block (an outlined chip read as a face), and the number line
  var card = box(E, 5, F, 19, 4), chip = box(6.25, 8.25, 11.25, 11.75, 1.25), num = line(6.5, 15.5, 17.5, 15.5);
  Da['credit-card-02'] = { stroke: [card, num], fill: [card], cut: [num], fillIn: [chip], addFillIn: [chip] };

  // notebook-02: a notepad with its binding rings across the top (another try at the notebook)
  var pad = box(4.5, 5.5, 19.5, F, 4), rings = [8.5, 12, 15.5].map(x => line(x, 5.5, x, E)), lines2 = [line(8, 11.5, 16, 11.5), line(8, 15.5, 13.5, 15.5)];
  Ed['notebook-02'] = { stroke: [pad].concat(rings, lines2), fill: [pad], add: rings, cut: lines2 };

  return finalize(Sy, 'System').concat(finalize(Es, 'Essentials'), finalize(Da, 'Dashboard'), finalize(Ed, 'Education & Science'));
}
