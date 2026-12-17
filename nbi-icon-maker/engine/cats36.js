// 2026-10-14: the Verification icon of a payments dashboard (the Dodo sidebar remake). A person inside face-scan
// corners: identity being checked. The corners are the house `scan` corners; the person is the user-circle bust, a
// little smaller so it keeps 2 clear of the corners while they close in during the animation.
// Needs squircle.js + cats.js..cats35.js.
function SECURITY36() {
  var I = {};
  var corners = [chev([[E, 8], [E, E], [8, E]], 4), chev([[16, E], [F, E], [F, 8]], 4), chev([[F, 16], [F, F], [16, F]], 4), chev([[8, F], [E, F], [E, 16]], 4)];
  var head = circle(12, 9.25, 2.5), shoulders = arc(12, 18.25, 4.75, 4.75, 200, 340);
  I['user-scan'] = { stroke: corners.concat([head, shoulders]), fill: [], add: corners.concat([shoulders]), addFill: [head], tint: [head] };
  return finalize(I, 'Security');
}

if (typeof module !== 'undefined') module.exports = { SECURITY36 };
