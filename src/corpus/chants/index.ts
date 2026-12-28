import type { ChantSetting } from "../../model/chant";
import type { Dialect } from "../../model/types";
import { kyrieForBlock } from "./kyrie";
import { responseForBlock } from "./responses";

/** Kyrie was the test case. The ordinary has more sung responses than that. */
export function chantForBlock(
  blockId: string,
  dialect: Dialect = "hapgood",
): ChantSetting | undefined {
  return kyrieForBlock(blockId) ?? responseForBlock(blockId, dialect);
}

export { kyrieHeld, kyrieShort } from "./kyrie";
