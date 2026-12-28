import { describe, expect, it } from "vitest";
import { LiturgyReaderViewModel } from "./LiturgyReaderViewModel";

describe("LiturgyReaderViewModel", () => {
  it("loads next Sunday after 27 Dec 2026 as 2027-01-03", () => {
    const vm = new LiturgyReaderViewModel(new Date(2026, 11, 27));
    const snap = vm.getSnapshot();
    expect(snap.dateIso).toBe("2027-01-03");
    expect(snap.service.calendarNote).toMatch(/Sunday before Theophany/);
    expect(snap.blocks.some((b) => b.id === "petition-travelers")).toBe(true);
    expect(snap.sections.some((s) => s.label === "Lord's Prayer")).toBe(true);
  });

  it("opens a Basil day when the date changes", () => {
    const vm = new LiturgyReaderViewModel(new Date(2026, 11, 27));
    vm.setDate("2027-01-01");
    expect(vm.getSnapshot().dateIso).toBe("2027-01-01");
    expect(vm.getSnapshot().service.title).toMatch(/Basil/);
  });

  it("notifies after dialect change and keeps a stable snapshot until then", () => {
    const vm = new LiturgyReaderViewModel(new Date(2026, 11, 27));
    const a = vm.getSnapshot();
    const b = vm.getSnapshot();
    expect(a).toBe(b);
    let fired = 0;
    vm.subscribe(() => {
      fired += 1;
    });
    vm.setDialect("modern");
    expect(fired).toBe(1);
    expect(vm.getSnapshot()).not.toBe(a);
    expect(vm.getSnapshot().dialect).toBe("modern");
  });

  it("phonetic Greek turns Greek on, and hiding Greek turns phonetics off", () => {
    const vm = new LiturgyReaderViewModel(new Date(2026, 11, 27));
    expect(vm.getSnapshot().showPhonetic).toBe(false);
    vm.togglePhonetic();
    expect(vm.getSnapshot().showPhonetic).toBe(true);
    expect(vm.getSnapshot().showGreek).toBe(true);
    vm.toggleGreek();
    expect(vm.getSnapshot().showGreek).toBe(false);
    expect(vm.getSnapshot().showPhonetic).toBe(false);
  });

  it("keeps the Priest and Commentary columns off until they are toggled", () => {
    const vm = new LiturgyReaderViewModel(new Date(2026, 11, 27));
    expect(vm.getSnapshot().showPriest).toBe(false);
    expect(vm.getSnapshot().showCommentary).toBe(false);
    vm.togglePriest();
    vm.toggleCommentary();
    expect(vm.getSnapshot().showPriest).toBe(true);
    expect(vm.getSnapshot().showCommentary).toBe(true);
    expect(
      vm.getSnapshot().blocks.find((b) => b.id === "antiphon-1-psalm")?.priest,
    ).toMatch(/whose might is ineffable/);
  });
});
