import { describe, expect, it } from "vitest";
import { breathCount, onsets, sungPulses } from "../../model/chant";
import { resolveService } from "../../model/resolve";
import type { Dialect } from "../../model/types";
import { serviceForDate } from "../assemble";
import { chantForBlock } from "./index";

function letters(text: string): string {
  return text.replace(/[^A-Za-z]/g, "").toLowerCase();
}

function underlayLetters(blockId: string, dialect: Dialect): string {
  const chant = chantForBlock(blockId, dialect);
  if (!chant) throw new Error(`missing chant for ${blockId}`);
  return letters(onsets(sungPulses(chant), "en").map((x) => x.text).join(""));
}

const SUNG_RESPONSES = [
  "amen-opening",
  "to-thee-o-lord",
  "glory-to-thee-gospel",
  "mercy-of-peace",
  "and-with-thy-spirit",
  "we-lift-them-up",
  "it-is-meet",
  "sanctus",
  "one-is-holy",
  "we-have-seen",
  "blessed-is-he",
  "grant-this-1",
  "to-thee-o-lord-2",
  "and-with-thy-spirit-2",
] as const;

describe("ordinary responses beyond Kyrie", () => {
  it("underlay spells the printed English in both dialects", () => {
    for (const dialect of ["hapgood", "modern"] as const) {
      const blocks = resolveService(serviceForDate("2027-01-03"), dialect);
      for (const id of SUNG_RESPONSES) {
        const block = blocks.find((b) => b.id === id);
        if (!block) throw new Error(`missing ${id}`);
        expect(underlayLetters(id, dialect), `${id} ${dialect}`).toBe(
          letters(block.en),
        );
      }
    }
  });

  it("Trisagion is written three times with breaths", () => {
    const chant = chantForBlock("trisagion", "hapgood");
    if (!chant) throw new Error("missing trisagion");
    const once = letters("Holy God, Holy Mighty, Holy Immortal, have mercy on us.");
    expect(underlayLetters("trisagion", "hapgood")).toBe(once + once + once);
    expect(breathCount(chant)).toBe(2);
  });

  it("the Dynamis Trisagion is sung once, in Greek at this parish", () => {
    const chant = chantForBlock("trisagion-final", "hapgood");
    if (!chant) throw new Error("missing trisagion-final");
    expect(underlayLetters("trisagion-final", "hapgood")).toBe(
      letters("Holy God, Holy Mighty, Holy Immortal, have mercy on us."),
    );
    expect(breathCount(chant)).toBe(0);
  });

  it("dialect changes thee to you on the same Greek notes", () => {
    const hap = chantForBlock("to-thee-o-lord", "hapgood");
    const mod = chantForBlock("to-thee-o-lord", "modern");
    expect(onsets(sungPulses(hap!), "en").map((x) => x.text)).toContain("thee,");
    expect(onsets(sungPulses(mod!), "en").map((x) => x.text)).toContain("you,");
    expect(sungPulses(hap!).map((p) => p.el)).toEqual(
      sungPulses(mod!).map((p) => p.el),
    );
  });

  it("does not invent a Mode pl. 4 tune for the Sunday Alleluia or Cherubic hymn", () => {
    expect(chantForBlock("alleluia")).toBeUndefined();
    expect(chantForBlock("cherubic")).toBeUndefined();
    expect(chantForBlock("antiphon-1-psalm")).toBeUndefined();
    expect(chantForBlock("megalynarion")).toBeUndefined();
  });

  it("leaves the Lord's Prayer spoken, not engraved", () => {
    expect(chantForBlock("our-father")).toBeUndefined();
    expect(chantForBlock("our-father-greek")).toBeUndefined();
  });

  it("leaves the pre-communion prayers spoken, not engraved", () => {
    expect(chantForBlock("i-believe-communion")).toBeUndefined();
    expect(chantForBlock("mystical-supper")).toBeUndefined();
    expect(chantForBlock("not-unto-judgment")).toBeUndefined();
  });

  it("newly chanted responses carry Greek in the corpus", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    for (const id of SUNG_RESPONSES) {
      expect(blocks.find((b) => b.id === id)?.el, id).toBeTruthy();
    }
  });
});
