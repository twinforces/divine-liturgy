/**
 * Major pew landmarks. Why the Model owns this list: the view should not
 * invent where the Creed or the Lord's Prayer begins.
 */
export type ServiceSection = {
  id: string;
  label: string;
  blockId: string;
};

export const MAJOR_SECTIONS: ServiceSection[] = [
  { id: "great-litany", label: "Great Litany", blockId: "opening-blessing" },
  { id: "antiphons", label: "Antiphons", blockId: "antiphon-1-psalm" },
  { id: "small-entrance", label: "Small Entrance", blockId: "little-entrance" },
  { id: "trisagion", label: "Trisagion", blockId: "trisagion" },
  { id: "readings", label: "Readings", blockId: "prokeimenon" },
  { id: "fervent-litany", label: "Fervent Litany", blockId: "fervent-intro" },
  { id: "cherubic-hymn", label: "Cherubic Hymn", blockId: "cherubic" },
  { id: "nicene-creed", label: "Nicene Creed", blockId: "creed-intro" },
  { id: "anaphora", label: "Anaphora", blockId: "anaphora-let-us-stand" },
  { id: "lords-prayer", label: "Lord's Prayer", blockId: "our-father-intro" },
  { id: "communion", label: "Communion", blockId: "holy-things" },
  { id: "dismissal", label: "Dismissal", blockId: "let-our-mouths" },
];

export function sectionsFor(blocks: { id: string }[]): ServiceSection[] {
  const ids = new Set(blocks.map((b) => b.id));
  return MAJOR_SECTIONS.filter((section) => ids.has(section.blockId));
}

export function sectionStartingAt(
  blockId: string,
  sections: ServiceSection[],
): ServiceSection | undefined {
  return sections.find((section) => section.blockId === blockId);
}
