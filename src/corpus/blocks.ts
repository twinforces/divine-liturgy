import type { Block, Role, TextPair } from "../model/types";

export function pair(
  hapgood: string,
  modern: string,
  el?: string,
): TextPair {
  return el ? { el, en: { hapgood, modern } } : { en: { hapgood, modern } };
}

export function block(
  id: string,
  role: Role,
  kind: Block["kind"],
  text: TextPair,
  extra: Pick<Block, "scoreId" | "source" | "voice"> = {},
): Block {
  return { id, role, kind, text, ...extra };
}
