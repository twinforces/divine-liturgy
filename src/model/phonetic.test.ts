import { describe, expect, it } from "vitest";
import { phoneticGreek } from "./phonetic";

describe("phoneticGreek", () => {
  it("uses modern parish sounds for the Kyrie", () => {
    expect(phoneticGreek("Κύριε, ἐλέησον.")).toBe("Kírie, eléison.");
  });

  it("keeps stress on the Our Father opening", () => {
    expect(phoneticGreek("Πάτερ ἡμῶν")).toBe("Páter imón");
  });

  it("reads αι as e and γ before a front vowel as y", () => {
    expect(phoneticGreek("Ἅγιος ὁ Θεός")).toBe("Áyios o Theós");
  });

  it("reads Παράσχου as the Grant this response", () => {
    expect(phoneticGreek("Παράσχου, Κύριε.")).toBe("Paráshou, Kírie.");
  });

  it("reads Dynamis with delta as dh", () => {
    expect(phoneticGreek("Δύναμις.")).toBe("Dhínamis.");
  });

  it("passes punctuation through on a chant syllable", () => {
    expect(phoneticGreek("σον.")).toBe("son.");
    expect(phoneticGreek("")).toBe("");
  });

  it("reads ου as ou in the heavens", () => {
    expect(phoneticGreek("οὐρανοῖς")).toBe("ouranís");
  });
});
