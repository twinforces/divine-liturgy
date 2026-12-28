import { describe, expect, it } from "vitest";
import { pair } from "../corpus/blocks";
import type { Block } from "./types";
import { parishVoice } from "./voice";

function stub(id: string, kind: Block["kind"], voice?: Block["voice"]): Block {
  return {
    id,
    role: "people",
    kind,
    voice,
    text: pair("English.", "English."),
  };
}

describe("parishVoice", () => {
  it("defaults Kyrie to Greek and Grant this to English", () => {
    expect(parishVoice(stub("lord-have-mercy-1", "fixed"))).toBe("el");
    expect(parishVoice(stub("grant-this-1", "fixed"))).toBe("en");
  });

  it("keeps dated Sunday parts in English", () => {
    expect(parishVoice(stub("gospel", "variable"))).toBe("en");
  });

  it("lets an explicit voice win", () => {
    expect(parishVoice(stub("our-father", "fixed", "en"))).toBe("en");
    expect(parishVoice(stub("dynamis", "fixed", "el"))).toBe("el");
  });
});
