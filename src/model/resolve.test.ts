import { describe, expect, it } from "vitest";
import { serviceForDate } from "../corpus/assemble";
import { petitionMentionsAir, resolveBlock, resolveService } from "./resolve";
import type { Block } from "./types";

const travelers = (): Block => {
  const svc = serviceForDate("2027-01-03");
  const b = svc.blocks.find((x) => x.id === "petition-travelers");
  if (!b) throw new Error("missing travelers petition");
  return b;
};

const armed = (): Block => {
  const svc = serviceForDate("2027-01-03");
  const b = svc.blocks.find((x) => x.id === "petition-armed-forces");
  if (!b) throw new Error("missing armed-forces petition");
  return b;
};

describe("petition split", () => {
  it("travelers Greek is sail and journey, not air", () => {
    const t = travelers();
    expect(t.text.el).toMatch(/πλεόντων/);
    expect(t.text.el).toMatch(/ὁδοιπορούντων/);
    expect(petitionMentionsAir(t.text.el ?? "")).toBe(false);
    expect(petitionMentionsAir(t.text.en.hapgood)).toBe(false);
    expect(petitionMentionsAir(t.text.en.modern)).toBe(false);
  });

  it("armed forces English and Greek may mention air", () => {
    const a = armed();
    expect(petitionMentionsAir(a.text.en.hapgood)).toBe(true);
    expect(petitionMentionsAir(a.text.en.modern)).toBe(true);
    expect(a.text.el).toMatch(/ἀέρα/);
  });
});

describe("dialect", () => {
  it("hapgood keeps thee; modern uses you", () => {
    const help = serviceForDate("2027-01-03").blocks.find(
      (b) => b.id === "help-save",
    );
    if (!help) throw new Error("missing help-save");
    expect(resolveBlock(help, "hapgood").en).toMatch(/\bthy\b/);
    expect(resolveBlock(help, "modern").en).toMatch(/\byour\b/);
    expect(resolveBlock(help, "modern").en).not.toMatch(/\bthy\b/);
  });
});

describe("parish override", () => {
  it("parish English wins for that dialect only", () => {
    const t = travelers();
    const resolved = resolveBlock(t, "modern", [
      {
        blockId: "petition-travelers",
        en: { modern: "Parish: for those who sail and those who journey." },
      },
    ]);
    expect(resolved.en).toBe("Parish: for those who sail and those who journey.");
    expect(resolved.overridden).toBe(true);
    expect(resolveBlock(t, "hapgood", [
      {
        blockId: "petition-travelers",
        en: { modern: "Parish: for those who sail and those who journey." },
      },
    ]).en).toBe(t.text.en.hapgood);
  });
});

describe("dated Sunday overlay", () => {
  it("2027-01-03 replaces gospel with Mark 1", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    const gospel = blocks.find((b) => b.id === "gospel");
    expect(gospel?.en).toMatch(/Mark \(1:1–8\)/);
    expect(gospel?.kind).toBe("variable");
  });

  it("2027-01-03 rotates the Tone 6 resurrection hymn and Forefeast texts in English", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    expect(blocks.find((b) => b.id === "antiphon-3")?.en).toMatch(/Angelic Powers/);
    expect(blocks.find((b) => b.id === "antiphon-3")?.en).not.toMatch(/Beatitudes/);
    expect(blocks.find((b) => b.id === "apolytikia")?.en).toMatch(/Zebulun/);
    expect(blocks.find((b) => b.id === "kontakion")?.en).toMatch(/Jordan/);
    expect(blocks.find((b) => b.id === "antiphon-3")?.voice).toBe("en");
    expect(blocks.find((b) => b.id === "gospel")?.voice).toBe("en");
  });
});

describe("parish voice and phonetics", () => {
  it("Lord have mercy is Greek; Grant this is English", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "modern");
    expect(blocks.find((b) => b.id === "lord-have-mercy-1")?.voice).toBe("el");
    expect(blocks.find((b) => b.id === "grant-this-1")?.voice).toBe("en");
    expect(blocks.find((b) => b.id === "grant-this-1")?.en).toBe("Grant this, O Lord.");
    expect(blocks.find((b) => b.id === "our-father")?.voice).toBe("en");
    expect(blocks.find((b) => b.id === "our-father-greek")?.voice).toBe("el");
    expect(blocks.find((b) => b.id === "dynamis")?.el).toBe("Δύναμις.");
    expect(blocks.find((b) => b.id === "dynamis")?.voice).toBe("el");
    expect(blocks.find((b) => b.id === "dynamis-people")?.el).toBe("Δύναμις.");
    expect(blocks.find((b) => b.id === "dynamis-people")?.voice).toBe("el");
    expect(blocks.find((b) => b.id === "trisagion-final")?.voice).toBe("el");
    expect(blocks.find((b) => b.id === "lord-have-mercy-fervent")?.el).toBe(
      "Κύριε, ἐλέησον. Κύριε, ἐλέησον. Κύριε, ἐλέησον.",
    );
    expect(blocks.some((b) => /Catechumens, depart/i.test(b.en))).toBe(false);
    expect(blocks.find((b) => b.id === "faithful-again")?.en).toMatch(
      /faithful, again and again/i,
    );
  });

  it("phonetic Greek is computed from the resolved Greek", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    expect(blocks.find((b) => b.id === "lord-have-mercy-1")?.phonetic).toBe(
      "Kírie, eléison.",
    );
    expect(blocks.find((b) => b.id === "dynamis")?.phonetic).toBe("Dhínamis.");
    expect(blocks.find((b) => b.id === "dynamis-people")?.phonetic).toBe(
      "Dhínamis.",
    );
  });
});

describe("DCS score links", () => {
  it("Lord have mercy points at official Kyrie PDFs, not a vendored file", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    const kyrie = blocks.find((b) => b.id === "lord-have-mercy-1");
    expect(kyrie?.scores?.some((s) => s.href.includes("kyrieeleison8.pdf"))).toBe(
      true,
    );
    expect(kyrie?.scores?.every((s) => s.href.startsWith("https://dcs.goarch.org/"))).toBe(
      true,
    );
  });

  it("Sunday hymns link out; opening blessing has no score", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    expect(
      blocks.find((b) => b.id === "trisagion")?.scores?.[0]?.href,
    ).toMatch(/trisagion1\.pdf$/);
    expect(
      blocks.find((b) => b.id === "alleluia")?.scores?.[0]?.href,
    ).toMatch(/alleluiamode6\.pdf$/);
    expect(blocks.find((b) => b.id === "opening-blessing")?.scores).toBeUndefined();
  });
});
