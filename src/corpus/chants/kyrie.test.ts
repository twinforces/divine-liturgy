import { describe, expect, it } from "vitest";
import { breathCount, onsets, sungPulses } from "../../model/chant";
import { serviceForDate } from "../assemble";
import { chantForBlock, kyrieHeld, kyrieShort } from "./index";

describe("Kyrie overlay", () => {
  it("English is an underlay on the Greek pulse count, not a shorter tune", () => {
    const short = sungPulses(kyrieShort);
    expect(short).toHaveLength(7);
    expect(onsets(short, "el").map((x) => x.text)).toEqual([
      "Κύ",
      "ρι",
      "ε,",
      "ἐ",
      "λέ",
      "η",
      "σον.",
    ]);
    expect(onsets(short, "en").map((x) => x.text)).toEqual([
      "Lord,",
      "have",
      "mer",
      "cy.",
    ]);
  });

  it("stress lines up: Lord on Κύ, mer on λέ", () => {
    const short = sungPulses(kyrieShort);
    const lord = onsets(short, "en").find((x) => x.text.startsWith("Lord"));
    const mer = onsets(short, "en").find((x) => x.text === "mer");
    expect(short[lord?.index ?? -1]?.el).toBe("Κύ");
    expect(short[mer?.index ?? -1]?.el).toBe("λέ");
  });

  it("held English re-articulates on the same notes as Greek eleison", () => {
    const phrase = sungPulses(kyrieHeld).slice(0, 9);
    expect(phrase.map((p) => p.en)).toEqual([
      "Lord,",
      "",
      "have",
      "",
      "mer",
      "er",
      "er",
      "er",
      "cy.",
    ]);
    expect(breathCount(kyrieHeld)).toBe(2);
  });

  it("Great Litany uses short cadence; fervent uses held", () => {
    expect(chantForBlock("lord-have-mercy-1")?.id).toBe("kyrie-short");
    expect(chantForBlock("lord-have-mercy-fervent")?.id).toBe("kyrie-held");
    const opening = serviceForDate("2027-01-03").blocks.find(
      (b) => b.id === "opening-blessing",
    );
    expect(chantForBlock(opening?.id ?? "")).toBeUndefined();
  });

  it("Mode pl. 4 recipe: Ni=C, accents held, cadence on Ni, mixed durations", () => {
    const short = sungPulses(kyrieShort);
    expect(short.map((p) => p.pitch)).toEqual([
      "C4",
      "D4",
      "E4",
      "E4",
      "G4",
      "E4",
      "C4",
    ]);
    expect(short[0]?.el).toBe("Κύ");
    expect(short[0]?.duration).toBe("dotted-quarter");
    expect(short[4]?.el).toBe("λέ");
    expect(short[4]?.duration).toBe("dotted-quarter");
    expect(short[6]?.pitch).toBe("C4");
    expect(short[6]?.duration).toBe("half");
    expect(new Set(short.map((p) => p.duration)).size).toBeGreaterThan(1);
  });
});
