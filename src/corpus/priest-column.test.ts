import { describe, expect, it } from "vitest";
import { commentaryFor, priestNoteFor } from "./priest-column";

describe("priest and commentary columns", () => {
  it("prints Hapgood's first antiphon prayer and an original modern parallel", () => {
    expect(priestNoteFor("antiphon-1-psalm", "hapgood")).toMatch(
      /whose might is ineffable/,
    );
    expect(priestNoteFor("antiphon-1-psalm", "modern")).toMatch(
      /whose power cannot be uttered/,
    );
    expect(priestNoteFor("antiphon-1-psalm", "modern")).not.toMatch(/\bthy\b/);
  });

  it("switches the Anaphora priest prayer on a Basil day", () => {
    const chrysostom = priestNoteFor("it-is-meet", "hapgood", "2027-01-03");
    const basil = priestNoteFor("it-is-meet", "hapgood", "2027-01-01");
    expect(chrysostom).toMatch(/It is meet and right/);
    expect(basil).toMatch(/O thou who in verity existest/);
    expect(basil).not.toBe(chrysostom);
    expect(commentaryFor("institution-rubric", "2027-01-01")).toMatch(
      /Basil's prayer after the Sanctus/,
    );
  });

  it("keeps commentary original and does not use the GOA low-voice label", () => {
    const note = commentaryFor("cherubic", "2027-01-03");
    expect(note).toMatch(/Christ is the one who offers/);
    expect(priestNoteFor("cherubic", "hapgood")).toMatch(/Quietly/);
    expect(priestNoteFor("cherubic", "hapgood")).not.toMatch(/Secretly/);
    expect(priestNoteFor("cherubic", "hapgood")).not.toMatch(/in a low voice/i);
    expect(priestNoteFor("cherubic", "modern")).not.toMatch(/in a low voice/i);
  });

  it("leaves ordinary responses without a priest column", () => {
    expect(priestNoteFor("lord-have-mercy-1", "hapgood")).toBeUndefined();
    expect(commentaryFor("lord-have-mercy-1")).toBeUndefined();
  });
});
