import { phoneticGreek } from "./phonetic";

/**
 * Why one melody with two underlays: English liturgical singing is keyed
 * to the Greek cadence. The notes belong to Ky-ri-e e-le-i-son. English
 * syllables sit on those notes. Empty lyric means the previous syllable
 * continues (a slur), not a second tune with a different note count.
 *
 * Duration is on the pulse because a choir book is not all quarter notes.
 * Heirmologic Mode pl. 4 holds accented syllables and the cadence.
 */
export type ChantStyle = "spoken" | "heirmologic" | "sticheraric";

export type NoteDuration = "quarter" | "dotted-quarter" | "half";

export type SungPulse = {
  kind: "sung";
  pitch: string;
  duration: NoteDuration;
  el: string;
  en: string;
};

export type BreathPulse = {
  kind: "breath";
};

export type ChantPulse = SungPulse | BreathPulse;

export type ChantSetting = {
  id: string;
  label: string;
  style: ChantStyle;
  pulses: ChantPulse[];
};

export function sung(
  pitch: string,
  el: string,
  en: string,
  duration: NoteDuration = "quarter",
): SungPulse {
  return { kind: "sung", pitch, duration, el, en };
}

export function breath(): BreathPulse {
  return { kind: "breath" };
}

export function withBreaths(phrase: ChantPulse[], times: number): ChantPulse[] {
  if (times < 1) return [];
  const out: ChantPulse[] = [];
  for (let i = 0; i < times; i += 1) {
    if (i > 0) out.push(breath());
    out.push(...phrase);
  }
  return out;
}

export function sungPulses(setting: ChantSetting): SungPulse[] {
  return setting.pulses.filter((p): p is SungPulse => p.kind === "sung");
}

export function breathCount(setting: ChantSetting): number {
  return setting.pulses.filter((p) => p.kind === "breath").length;
}

export function onsets(pulses: SungPulse[], lang: "el" | "en"): { text: string; index: number }[] {
  return pulses
    .map((p, index) => ({ text: p[lang].trim(), index }))
    .filter((x) => x.text.length > 0);
}

/** Horizontal slot so a half note is wider than a quarter. */
export function durationSlot(duration: NoteDuration): number {
  if (duration === "half") return 36;
  if (duration === "dotted-quarter") return 32;
  return 26;
}

const BREATH_SLOT = 18;
/** Fits the 42rem reader column so a system does not shrink out of lyric alignment. */
const STAFF_LINE_WIDTH = 600;

export function pulseSlot(pulse: ChantPulse, phonetic = false): number {
  const base = pulse.kind === "breath" ? BREATH_SLOT : durationSlot(pulse.duration);
  if (!phonetic || pulse.kind !== "sung") return base;
  // Latin phonetics are wider than the Greek syllable. Widen the slot so
  // the phonetic row stays under its note instead of colliding.
  return Math.max(base, phoneticGreek(pulse.el).length * 8 + 10);
}

/**
 * Long ordinary hymns do not fit on one staff. Split into systems so the
 * notes and the lyric rows stay aligned, the way a choir book wraps.
 */
export function staffSystems(
  pulses: ChantPulse[],
  maxWidth = STAFF_LINE_WIDTH,
  phonetic = false,
): ChantPulse[][] {
  const out: ChantPulse[][] = [];
  let line: ChantPulse[] = [];
  let width = 8;
  for (const pulse of pulses) {
    const slot = pulseSlot(pulse, phonetic);
    if (line.length > 0 && width + slot > maxWidth) {
      out.push(line);
      line = [];
      width = 8;
    }
    line.push(pulse);
    width += slot;
  }
  if (line.length > 0) out.push(line);
  return out;
}
