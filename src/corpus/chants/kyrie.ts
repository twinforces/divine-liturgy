import {
  sung,
  withBreaths,
  type ChantPulse,
  type ChantSetting,
} from "../../model/chant";
import { MODE_PL4, MODE_PL4_LABEL } from "./mode-pl4";

/**
 * Greek cadence is the grid. English is an underlay, not a 4-note reduction.
 * Empty English is a slur into the next written syllable.
 *
 * Short: Κύ-ρι-ε ἐ-λέ-η-σον
 *        Lord  -  have  - mer -  cy
 * Stress: Κύ with Lord, λέ with mer.
 *
 * Recipe realization: start on Ni, rise through Pa and Vou, accent λέ on
 * Di (a dominant of this mode), cadence on Ni. Accented Κύ and λέ take a
 * dotted quarter; the cadence is a half. That is the mode recipe, not a
 * transcription of a DCS or monastery score.
 */
const SHORT_PHRASE: ChantPulse[] = [
  sung(MODE_PL4.ni, "Κύ", "Lord,", "dotted-quarter"),
  sung(MODE_PL4.pa, "ρι", ""),
  sung(MODE_PL4.vou, "ε,", "have"),
  sung(MODE_PL4.vou, "ἐ", ""),
  sung(MODE_PL4.di, "λέ", "mer", "dotted-quarter"),
  sung(MODE_PL4.vou, "η", ""),
  sung(MODE_PL4.ni, "σον.", "cy.", "half"),
];

/**
 * Held eleison re-articulates on the Greek. English rides it:
 * mer er er er cy on λέ ε ε η σον. The extra notes walk Di-Ga-Vou-Pa
 * back down to the Ni cadence.
 */
const HELD_PHRASE: ChantPulse[] = [
  sung(MODE_PL4.ni, "Κύ", "Lord,", "dotted-quarter"),
  sung(MODE_PL4.pa, "ρι", ""),
  sung(MODE_PL4.vou, "ε,", "have"),
  sung(MODE_PL4.vou, "ἐ", ""),
  sung(MODE_PL4.di, "λέ", "mer"),
  sung(MODE_PL4.ga, "ε", "er"),
  sung(MODE_PL4.vou, "ε", "er"),
  sung(MODE_PL4.pa, "η", "er"),
  sung(MODE_PL4.ni, "σον.", "cy.", "half"),
];

export const kyrieShort: ChantSetting = {
  id: "kyrie-short",
  label: `Lord, have mercy keyed to Κύριε ἐλέησον (short). ${MODE_PL4_LABEL}`,
  style: "heirmologic",
  pulses: SHORT_PHRASE,
};

export const kyrieHeld: ChantSetting = {
  id: "kyrie-held",
  label: `Lord, have mercy keyed to Κύριε ἐλέησον (held, three times with breaths). ${MODE_PL4_LABEL}`,
  style: "sticheraric",
  pulses: withBreaths(HELD_PHRASE, 3),
};

export function kyrieForBlock(blockId: string): ChantSetting | undefined {
  if (blockId === "lord-have-mercy-fervent") return kyrieHeld;
  if (blockId.startsWith("lord-have-mercy")) return kyrieShort;
  return undefined;
}
