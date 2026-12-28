import { describe, expect, it } from "vitest";
import {
  isBasilDay,
  isLentSunday,
  nextSunday,
  nextSundayIso,
  orthodoxPaschaIso,
} from "./calendar";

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

describe("Basil days", () => {
  it("Pascha 2027 is 2 May", () => {
    expect(orthodoxPaschaIso(2026)).toBe("2026-04-12");
    expect(orthodoxPaschaIso(2027)).toBe("2027-05-02");
  });

  it("marks the ten Basil appointments and leaves ordinary Sundays on Chrysostom", () => {
    expect(isBasilDay("2027-01-01")).toBe(true);
    expect(isBasilDay("2027-01-05")).toBe(true);
    expect(isBasilDay("2027-01-06")).toBe(false);
    expect(isBasilDay("2027-03-21")).toBe(true);
    expect(isBasilDay("2027-04-18")).toBe(true);
    expect(isBasilDay("2027-04-25")).toBe(false);
    expect(isBasilDay("2027-04-29")).toBe(true);
    expect(isBasilDay("2027-05-01")).toBe(true);
    expect(isBasilDay("2027-01-03")).toBe(false);
    expect(isLentSunday("2027-03-21")).toBe(true);
    expect(isLentSunday("2027-01-01")).toBe(false);
  });

  it("moves Basil to the feast when the eve is Saturday or Sunday", () => {
    // 2022-12-25 was a Sunday, so the eve was Saturday.
    expect(isBasilDay("2022-12-24")).toBe(false);
    expect(isBasilDay("2022-12-25")).toBe(true);
  });
});
