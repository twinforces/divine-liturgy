/**
 * Why scientific pitch (G4) and not neumes yet: a pew overlay needs a
 * drawable height. Byzantine neumes can compile to the same pulses later.
 * These names are Western so a choir book and a staff agree.
 */
const LETTERS = ["C", "D", "E", "F", "G", "A", "B"] as const;

export type PitchName = `${(typeof LETTERS)[number]}${number}`;

export function parsePitch(name: string): { letter: string; octave: number; steps: number } {
  const m = /^([A-G])(\d)$/.exec(name);
  if (!m) throw new Error(`bad pitch ${name}`);
  const letter = m[1];
  const octave = Number(m[2]);
  const letterIndex = LETTERS.indexOf(letter as (typeof LETTERS)[number]);
  return { letter, octave, steps: octave * 7 + letterIndex };
}

/** Treble staff: bottom line is E4. One diatonic step is one half-space. */
export function staffOffsetFromE4(name: string): number {
  return parsePitch(name).steps - parsePitch("E4").steps;
}
