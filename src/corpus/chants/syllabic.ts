import { sung, type ChantPulse } from "../../model/chant";
import type { Dialect } from "../../model/types";
import { MODE_PL4 } from "./mode-pl4";

/**
 * One Greek syllable, with English riding it. Empty English is a slur.
 * modern falls back to hapgood when the dialects share the syllable.
 */
export type Syllable = {
  el: string;
  hapgood: string;
  modern?: string;
  accent?: boolean;
};

const WALK = [
  MODE_PL4.ni,
  MODE_PL4.pa,
  MODE_PL4.vou,
  MODE_PL4.ga,
  MODE_PL4.di,
] as const;

/**
 * Heirmologic Mode pl. 4 walk: start on Ni, rise on an accent, step down
 * otherwise, cadence on Ni. This is the recipe, not a parish melody.
 * Used for ordinary responses. Received choir hymns keep their own tunes
 * on DCS; this walk does not invent those.
 */
export function syllabicPhrase(syllables: Syllable[], dialect: Dialect): ChantPulse[] {
  let degree = 0;
  return syllables.map((syl, i) => {
    const last = i === syllables.length - 1;
    if (i === 0) degree = 0;
    else if (last) degree = 0;
    else if (syl.accent) degree = Math.min(WALK.length - 1, degree + 1);
    else degree = Math.max(0, degree - 1);
    const en = dialect === "modern" ? (syl.modern ?? syl.hapgood) : syl.hapgood;
    const duration = last ? "half" : syl.accent ? "dotted-quarter" : "quarter";
    return sung(WALK[degree] ?? MODE_PL4.ni, syl.el, en, duration);
  });
}
