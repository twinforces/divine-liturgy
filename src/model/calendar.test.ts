import { describe, expect, it } from "vitest";
import { nextSunday, nextSundayIso } from "./calendar";

describe("nextSunday", () => {
  it("from Saturday 26 Dec 2026 is 27 Dec", () => {
    const from = new Date(2026, 11, 26);
    expect(nextSundayIso(from)).toBe("2026-12-27");
    expect(nextSunday(from).getDay()).toBe(0);
  });

  it("from Sunday 27 Dec 2026 is the following Sunday 3 Jan 2027", () => {
    expect(nextSundayIso(new Date(2026, 11, 27))).toBe("2027-01-03");
  });
});
