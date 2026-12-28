import { describe, expect, it } from "vitest";
import { pulseSlot, staffSystems, sung } from "./chant";

describe("staffSystems", () => {
  it("wraps a long hymn so notes and lyrics can share a line", () => {
    const pulses = Array.from({ length: 40 }, (_, i) =>
      sung("C4", `σ${i}`, `e${i}`),
    );
    const systems = staffSystems(pulses, 200);
    expect(systems.length).toBeGreaterThan(1);
    expect(systems.flat()).toHaveLength(40);
    expect(systems.every((line) => line.length > 0)).toBe(true);
  });

  it("widens a slot when the phonetic syllable is longer than the note", () => {
    const pulse = sung("C4", "σχου,", "O");
    expect(pulseSlot(pulse, true)).toBeGreaterThan(pulseSlot(pulse));
  });
});
