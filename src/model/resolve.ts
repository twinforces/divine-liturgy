import { chantForBlock } from "../corpus/chants";
import { commentaryFor, priestNoteFor } from "../corpus/priest-column";
import { scoresForBlock } from "../corpus/scores/dcs";
import { phoneticGreek } from "./phonetic";
import type {
  Block,
  Dialect,
  ParishOverride,
  ResolvedBlock,
  Service,
} from "./types";
import { parishVoice } from "./voice";

function overrideFor(
  blockId: string,
  overrides: ParishOverride[],
): ParishOverride | undefined {
  return overrides.find((o) => o.blockId === blockId);
}

/**
 * Parish chanted text wins. Why: the corpus is a default, not the parish.
 * Dialect is applied after override merge so a parish can override one dialect
 * and leave the other alone.
 */
export function resolveBlock(
  block: Block,
  dialect: Dialect,
  overrides: ParishOverride[] = [],
  dateIso?: string,
): ResolvedBlock {
  const o = overrideFor(block.id, overrides);
  const en = o?.en?.[dialect] ?? block.text.en[dialect];
  const el = o?.el ?? block.text.el;
  const scores = scoresForBlock(block.id, block.scoreId, dateIso);
  return {
    id: block.id,
    role: block.role,
    kind: block.kind,
    scoreId: block.scoreId,
    source: block.source,
    overridden: Boolean(o?.el || o?.en?.[dialect]),
    el,
    en,
    phonetic: el ? phoneticGreek(el) : undefined,
    voice: parishVoice(block),
    chant: chantForBlock(block.id, dialect),
    scores: scores.length > 0 ? scores : undefined,
    priest: priestNoteFor(block.id, dialect, dateIso),
    commentary: commentaryFor(block.id, dateIso),
  };
}

export function resolveService(
  service: Service,
  dialect: Dialect,
  overrides: ParishOverride[] = [],
): ResolvedBlock[] {
  return service.blocks.map((b) =>
    resolveBlock(b, dialect, overrides, service.date),
  );
}

/** The travelers petition must not contain air; armed forces may. */
export function petitionMentionsAir(text: string): boolean {
  return /\bair\b/i.test(text) || /\baera\b/i.test(text) || /\bἀέρα\b/i.test(text);
}
