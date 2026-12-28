import { describe, expect, it } from "vitest";
import { parsePitch, staffOffsetFromE4 } from "./pitch";

describe("pitch", () => {
  it("E4 is the treble bottom line (offset 0); G4 sits one line up", () => {
    expect(parsePitch("G4")).toEqual({ letter: "G", octave: 4, steps: 32 });
    expect(staffOffsetFromE4("E4")).toBe(0);
    expect(staffOffsetFromE4("G4")).toBe(2);
    expect(staffOffsetFromE4("B4")).toBe(4);
    expect(staffOffsetFromE4("C4")).toBe(-2);
  });
});
