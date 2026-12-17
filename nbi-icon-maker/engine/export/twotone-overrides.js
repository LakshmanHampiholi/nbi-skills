// Icons where the rule picks the wrong part. `light`: sub-path indexes at 40 %. `whole`: stays one tone (a dot).
// `clear`: dark lines stop at the edge of a light part, so the light part reads as being on top.
module.exports = {
  'user-01': { light: [1] },
  database: { light: [4] },
  'text-wrap': { light: [0, 3] }, // the whole arrow stays dark
  lasso: { light: [1, 2], clear: true },
};
