/**
 * Mode plagal fourth recipe, not a parish score.
 *
 * Why this exists: the traditional mode constrains the loaf. Ni is the
 * base (C on the Western staff), the scale is diatonic, heirmologic
 * singing is mostly one beat per syllable, accented syllables may take
 * two beats, and the phrase cadences on Ni. That is enough to engrave
 * a Mode pl. 4 Kyrie of our own.
 *
 * Why this is not the DCS cycle: received liturgy Kyries (R-1, L-1, and
 * the rest) are named settings. The mode alone does not pick which one
 * the parish sings. Those PDFs stay on DCS; we link out.
 *
 * Staff spelling used here: Ni C, Pa D, Vou E, Ga F, Di G, Ke A, Zo B.
 * Vou and Zo sit slightly flat in Byzantine tuning; the staff still
 * writes E and B.
 */
export const MODE_PL4 = {
  ni: "C4",
  pa: "D4",
  vou: "E4",
  ga: "F4",
  di: "G4",
  ke: "A4",
  zo: "B4",
} as const;

export const MODE_PL4_LABEL =
  "Mode pl. 4 recipe, Ni=C, diatonic. Our engraving, not a parish score.";
