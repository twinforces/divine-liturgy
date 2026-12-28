import { describe, expect, it } from "vitest";
import { resolveService } from "../../model/resolve";
import { serviceForDate } from "../assemble";
import { scoresForBlock, uniqueScores } from "./dcs";

describe("DCS score catalog", () => {
  it("every href is an https DCS media URL", () => {
    const ids = [
      "lord-have-mercy-1",
      "antiphon-1-psalm",
      "trisagion",
      "cherubic",
    ];
    const scoreIds = [
      undefined,
      "antiphon-1",
      "trisagion",
      "cherubic",
    ] as const;
    for (let i = 0; i < ids.length; i += 1) {
      const links = scoresForBlock(ids[i] ?? "", scoreIds[i], "2027-01-03");
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link.href).toMatch(
          /^https:\/\/dcs\.goarch\.org\/media\/m\/.+\.pdf$/,
        );
      }
    }
  });

  it("the service index lists each parish PDF once", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    const kyrieBlocks = blocks.filter((b) => b.id.startsWith("lord-have-mercy"));
    expect(kyrieBlocks.length).toBeGreaterThan(5);
    const index = uniqueScores(blocks);
    const hrefs = index.map((s) => s.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.filter((h) => h.includes("kyrieeleison8.pdf")).length).toBe(4);
  });
});
