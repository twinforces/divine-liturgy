import type { ChantSetting } from "./chant";

/** A pointer at an official score PDF. The file itself stays off-repo. */
export type ScoreLink = {
  id: string;
  label: string;
  href: string;
};

/**
 * Why a block is the unit: DCS, parish overrides, and score IDs all attach to
 * a stable id, not to a blob of HTML. Dialect lives on the English pair so we
 * never fork the whole service tree. Chant is a separate overlay on that id.
 */
export type Role =
  | "priest"
  | "deacon"
  | "choir"
  | "people"
  | "reader"
  | "rubric";

export type Dialect = "hapgood" | "modern";

/** Language this parish actually sings or says for the block. */
export type Voice = "el" | "en";

export type EnglishPair = {
  hapgood: string;
  modern: string;
};

export type TextPair = {
  el?: string;
  en: EnglishPair;
};

export type Block = {
  id: string;
  role: Role;
  kind: "fixed" | "variable";
  /** Pointer at a musical setting. Overlay lives in the chant corpus. */
  scoreId?: string;
  source?: string;
  /** Parish sung language, when it is not the bilingual default. */
  voice?: Voice;
  text: TextPair;
};

export type Service = {
  id: string;
  title: string;
  /** ISO date YYYY-MM-DD when this is a dated Sunday. */
  date?: string;
  calendarNote?: string;
  notes?: string[];
  blocks: Block[];
};

export type ParishOverride = {
  blockId: string;
  el?: string;
  en?: Partial<EnglishPair>;
};

export type ResolvedBlock = {
  id: string;
  role: Role;
  kind: "fixed" | "variable";
  scoreId?: string;
  source?: string;
  overridden: boolean;
  el?: string;
  en: string;
  /** Modern parish pronunciation of `el`, for the phonetic column. */
  phonetic?: string;
  voice?: Voice;
  chant?: ChantSetting;
  /** Official DCS PDFs. Links only; the files are not in this repo. */
  scores?: ScoreLink[];
  /** Quiet priest prayer or altar action for the optional Priest column. */
  priest?: string;
  /** Original note for the optional Commentary column. */
  commentary?: string;
};
