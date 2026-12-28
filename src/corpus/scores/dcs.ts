import type { ScoreLink } from "../../model/types";

/**
 * DCS score PDFs stay on goarch.org. Why: those engravings are copyrighted
 * (GOA, Fr. Seraphim Dedes, and other named setters). A public repo may
 * point at the official file. It may not vendor the PDF or copy the notes.
 *
 * URLs were checked with HEAD on 2026-12-27. English staff Kyrie under
 * .../en/.../w/kyrieeleison8.pdf is 404; Greek staff and English Byzantine
 * exist. trisagion8 English staff is 404; Greek staff exists.
 */

export type { ScoreLink };

const DCS = "https://dcs.goarch.org/media/m";

const KYRIE: ScoreLink[] = [
  {
    id: "kyrie-dedes-gr-staff",
    label: "Kyrie, Mode pl. 4, Greek staff (Dedes)",
    href: `${DCS}/dedes/gr/eu/lichrysbasil/w/kyrieeleison8.pdf`,
  },
  {
    id: "kyrie-dedes-en-byz",
    label: "Kyrie, Mode pl. 4, English Byzantine (Dedes)",
    href: `${DCS}/dedes/en/eu/lichrysbasil/b/kyrieeleison8.pdf`,
  },
  {
    id: "kyrie-theodoridis-en-staff",
    label: "Kyrie, Mode pl. 4, English staff (Theodoridis)",
    href: `${DCS}/theodoridis/en/eu/lichrysbasil/w/kyrieeleison8.pdf`,
  },
  {
    id: "kyrie-thyateira-en-byz",
    label: "Kyrie, English Byzantine (Thyateira / Cappella)",
    href: `${DCS}/thyateira/en/eu/lichrysbasil/b/kyrieeleison8.pdf`,
  },
];

const BY_SCORE_ID: Record<string, ScoreLink[]> = {
  "antiphon-1": [
    {
      id: "antiphon-1",
      label: "Antiphon 1, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/antiphon1.pdf`,
    },
  ],
  "antiphon-2": [
    {
      id: "antiphon-2-sunday",
      label: "Antiphon 2, Sunday, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/antiphon2sunday.pdf`,
    },
  ],
  "only-begotten": [
    {
      id: "only-begotten",
      label: "Only-begotten Son, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/onlybegotten.pdf`,
    },
  ],
  "come-let-us-worship": [
    {
      id: "entrance-sunday",
      label: "Entrance hymn, Sunday, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/entrancehymnsunday.pdf`,
    },
  ],
  trisagion: [
    {
      id: "trisagion-1",
      label: "Trisagion, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/trisagion1.pdf`,
    },
    {
      id: "trisagion-2",
      label: "Trisagion, second setting, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/trisagion2.pdf`,
    },
  ],
  cherubic: [
    {
      id: "cherubic-mode-8",
      label: "Cherubic hymn, Mode pl. 4, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/cherubicmode8.pdf`,
    },
  ],
  "axion-estin": [
    {
      id: "liturgic-mode-8-simple",
      label: "Liturgical hymns, Mode pl. 4 simple, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/liturgicmode8_simple.pdf`,
    },
  ],
  koinonikon: [
    {
      id: "communion-sunday",
      label: "Communion hymn, Sunday, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/communionhymnsunday.pdf`,
    },
  ],
};

/** Sunday before Theophany 2027 uses Tone 6 for the week. */
const ALLELUIA_BY_DATE: Record<string, ScoreLink[]> = {
  "2027-01-03": [
    {
      id: "alleluia-mode-6",
      label: "Alleluia, Mode 6, staff (Dedes)",
      href: `${DCS}/dedes/en/eu/lichrysbasil/w/alleluiamode6.pdf`,
    },
  ],
};

/** One copy of each PDF. The same Kyrie link does not belong under every response. */
export function uniqueScores(blocks: { scores?: ScoreLink[] }[]): ScoreLink[] {
  const seen = new Set<string>();
  const out: ScoreLink[] = [];
  for (const block of blocks) {
    for (const score of block.scores ?? []) {
      if (seen.has(score.href)) continue;
      seen.add(score.href);
      out.push(score);
    }
  }
  return out;
}

export function scoresForBlock(
  blockId: string,
  scoreId?: string,
  dateIso?: string,
): ScoreLink[] {
  if (blockId.startsWith("lord-have-mercy")) return KYRIE;
  if (scoreId === "alleluia") {
    return (dateIso && ALLELUIA_BY_DATE[dateIso]) || [];
  }
  if (scoreId && BY_SCORE_ID[scoreId]) return BY_SCORE_ID[scoreId];
  return [];
}
