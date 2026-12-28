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

describe("Basil and the close", () => {
  it("keeps Chrysostom on 3 January 2027 and prints the chanter's close", () => {
    const service = serviceForDate("2027-01-03");
    const blocks = resolveService(service, "hapgood");
    expect(service.title).toMatch(/Chrysostom/);
    expect(blocks.find((b) => b.id === "megalynarion")?.en).toMatch(/truly meet/);
    expect(blocks.find((b) => b.id === "blessed-be-the-name")?.en).toMatch(
      /Blessed be the Name of the Lord/,
    );
    expect(blocks.find((b) => b.id === "many-years")?.el).toMatch(/πολλὰ ἔτη/);
    expect(blocks.find((b) => b.id === "thanksgiving-1")?.en).toMatch(
      /I thank thee, O Lord my God/,
    );
    expect(blocks.find((b) => b.id === "dismissal")?.en).toMatch(/John Chrysostom/);
  });

  it("serves Basil on 1 January and on the Sunday of Orthodoxy", () => {
    const basil = serviceForDate("2027-01-01");
    const blocks = resolveService(basil, "modern");
    expect(basil.title).toMatch(/Basil/);
    expect(blocks.find((b) => b.id === "megalynarion")?.en).toMatch(
      /all creation rejoices/,
    );
    expect(blocks.find((b) => b.id === "dismissal")?.en).toMatch(/Basil the Great/);
    expect(blocks.find((b) => b.id === "dismissal")?.en).toMatch(/^May Christ/);
    expect(blocks.find((b) => b.id === "dismissal")?.en).not.toMatch(/rose from the dead/);

    const lent = resolveService(serviceForDate("2027-03-21"), "hapgood");
    expect(lent.find((b) => b.id === "megalynarion")?.en).toMatch(/In thee rejoiceth/);
    expect(serviceForDate("2027-04-25").title).toMatch(/Chrysostom/);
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
    expect(blocks.find((b) => b.id === "our-father")?.en).toMatch(/in the heavens/);
    expect(blocks.find((b) => b.id === "our-father")?.en).toMatch(/temptation/);
    expect(blocks.find((b) => b.id === "our-father")?.en).toMatch(/evil one/);
    expect(blocks.find((b) => b.id === "our-father")?.chant).toBeUndefined();
    expect(blocks.find((b) => b.id === "our-father-greek")?.chant).toBeUndefined();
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

  it("prints the spoken pre-communion prayers around Communion", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "modern");
    const ids = blocks.map((b) => b.id);
    const hymn = ids.indexOf("communion-hymn");
    const believe = ids.indexOf("i-believe-communion");
    const supper = ids.indexOf("mystical-supper");
    const judgment = ids.indexOf("not-unto-judgment");
    const invite = ids.indexOf("communion-invitation");
    expect(hymn).toBeGreaterThan(-1);
    expect(believe).toBe(hymn + 1);
    expect(supper).toBe(believe + 1);
    expect(judgment).toBe(supper + 1);
    expect(invite).toBe(judgment + 1);
    expect(blocks.find((b) => b.id === "mystical-supper")?.en).toMatch(
      /receive me today/,
    );
    expect(blocks.find((b) => b.id === "mystical-supper")?.voice).toBe("en");
    expect(blocks.find((b) => b.id === "mystical-supper")?.chant).toBeUndefined();
    expect(blocks.find((b) => b.id === "i-believe-communion")?.chant).toBeUndefined();
    expect(blocks.find((b) => b.id === "not-unto-judgment")?.chant).toBeUndefined();
    const hapgood = resolveService(serviceForDate("2027-01-03"), "hapgood");
    expect(hapgood.find((b) => b.id === "mystical-supper")?.en).toMatch(
      /accept me to-day/,
    );
    expect(hapgood.find((b) => b.id === "mystical-supper")?.el).toMatch(
      /Τοῦ Δείπνου σου τοῦ μυστικοῦ/,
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

  it("attaches priest prayers and commentary without changing the pew text", () => {
    const blocks = resolveService(serviceForDate("2027-01-03"), "hapgood");
    const antiphon = blocks.find((b) => b.id === "antiphon-1-psalm");
    expect(antiphon?.en).toMatch(/Bless the Lord, O my soul/);
    expect(antiphon?.priest).toMatch(/whose might is ineffable/);
    expect(antiphon?.commentary).toMatch(/priest prays quietly/);
    expect(blocks.find((b) => b.id === "lord-have-mercy-1")?.priest).toBeUndefined();

    const basil = resolveService(serviceForDate("2027-01-01"), "modern");
    expect(basil.find((b) => b.id === "it-is-meet")?.priest).toMatch(
      /O Existing One/,
    );
    expect(basil.find((b) => b.id === "it-is-meet")?.en).toMatch(
      /proper and right/,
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
