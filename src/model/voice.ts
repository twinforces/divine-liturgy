import type { Block, Voice } from "./types";

/**
 * Parish sung language. Why defaults live here: the view should not decide
 * that Lord, have mercy is Greek and Grant this, O Lord is English.
 * Dated Sunday parts stay English. An explicit block.voice wins.
 */
export function parishVoice(block: Block): Voice | undefined {
  if (block.voice) return block.voice;
  if (block.kind === "variable") return "en";
  if (block.id.startsWith("lord-have-mercy")) return "el";
  if (block.id.startsWith("grant-this")) return "en";
  return undefined;
}
