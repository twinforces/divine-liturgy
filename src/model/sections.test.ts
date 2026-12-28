import { describe, expect, it } from "vitest";
import { serviceForDate } from "../corpus/assemble";
import { MAJOR_SECTIONS, sectionsFor } from "./sections";

describe("major sections", () => {
  it("every landmark exists in the Jan 3 service, in order", () => {
    const blocks = serviceForDate("2027-01-03").blocks;
    const sections = sectionsFor(blocks);
    expect(sections).toEqual(MAJOR_SECTIONS);
    const indexes = sections.map((s) => blocks.findIndex((b) => b.id === s.blockId));
    expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
  });

  it("includes the Creed and the Lord's Prayer", () => {
    const labels = sectionsFor(serviceForDate("2027-01-03").blocks).map(
      (s) => s.label,
    );
    expect(labels).toContain("Nicene Creed");
    expect(labels).toContain("Lord's Prayer");
  });
});
