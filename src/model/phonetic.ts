/**
 * Parish phonetics, computed from the Greek already on the block.
 * Why compute: a handwritten phonetic column drifts the moment the Greek
 * changes. Modern Greek pronunciation is what a GOA pew singer hears.
 * Stress stays on the vowel so the singer knows where to lean.
 */

const STRIP = /[\u0300-\u036f]/g;

const DIGRAPHS: Record<string, string> = {
  αι: "e",
  ει: "i",
  οι: "i",
  υι: "i",
  ου: "ou",
};

const VOWELS: Record<string, string> = {
  α: "a",
  ε: "e",
  η: "i",
  ι: "i",
  ο: "o",
  υ: "i",
  ω: "o",
};

const CONSONANTS: Record<string, string> = {
  β: "v",
  γ: "gh",
  δ: "dh",
  ζ: "z",
  θ: "th",
  κ: "k",
  λ: "l",
  μ: "m",
  ν: "n",
  ξ: "x",
  π: "p",
  ρ: "r",
  σ: "s",
  ς: "s",
  τ: "t",
  φ: "f",
  χ: "h",
  ψ: "ps",
};

const VOICED_AFTER_AU_EU = new Set([
  "α",
  "ε",
  "η",
  "ι",
  "ο",
  "υ",
  "ω",
  "β",
  "γ",
  "δ",
  "ζ",
  "λ",
  "μ",
  "ν",
  "ρ",
]);

const FRONT = new Set(["ε", "η", "ι", "υ", "αι", "ει", "οι", "υι"]);

type Letter = {
  raw: string;
  base: string;
  stressed: boolean;
  upper: boolean;
};

function lettersOf(text: string): Letter[] {
  const out: Letter[] = [];
  for (const raw of text.normalize("NFD")) {
    if (raw.match(STRIP)) {
      const prev = out[out.length - 1];
      if (prev && (raw === "\u0301" || raw === "\u0342")) prev.stressed = true;
      continue;
    }
    const lower = raw.toLowerCase();
    out.push({
      raw,
      base: lower,
      stressed: false,
      upper: raw !== lower && raw.toUpperCase() === raw,
    });
  }
  return out;
}

function accent(latin: string, stressed: boolean): string {
  if (!stressed || latin.length === 0) return latin;
  const marks: Record<string, string> = {
    a: "á",
    e: "é",
    i: "í",
    o: "ó",
    u: "ú",
  };
  const chars = [...latin];
  for (let i = chars.length - 1; i >= 0; i -= 1) {
    const marked = marks[chars[i] ?? ""];
    if (marked) {
      chars[i] = marked;
      return chars.join("");
    }
  }
  return latin;
}

function isGreekLetter(base: string): boolean {
  return base in VOWELS || base in CONSONANTS;
}

function peekBase(letters: Letter[], i: number): string | undefined {
  return letters[i]?.base;
}

function latinForAuEu(
  kind: "av" | "ev",
  next: string | undefined,
): string {
  const voiced = next !== undefined && VOICED_AFTER_AU_EU.has(next);
  if (kind === "av") return voiced ? "av" : "af";
  return voiced ? "ev" : "ef";
}

function gammaSound(next: Letter | undefined, next2: Letter | undefined): string {
  if (!next) return "gh";
  const pair = next2 ? next.base + next2.base : next.base;
  if (FRONT.has(next.base) || FRONT.has(pair)) return "y";
  return "gh";
}

/**
 * Transliterate one Greek string. Non-Greek characters pass through so
 * punctuation on a chant syllable stays put.
 */
export function phoneticGreek(text: string): string {
  if (!text) return "";
  const letters = lettersOf(text);
  let out = "";
  let i = 0;

  while (i < letters.length) {
    const cur = letters[i];
    if (!cur) break;
    if (!isGreekLetter(cur.base)) {
      out += cur.raw;
      i += 1;
      continue;
    }

    const next = letters[i + 1];
    const next2 = letters[i + 2];
    const pair = next ? cur.base + next.base : "";
    const upper = cur.upper;

    let latin = "";
    let consumed = 1;

    if (pair === "αυ" || pair === "ευ" || pair === "ηυ") {
      const kind = pair === "αυ" ? "av" : "ev";
      latin = latinForAuEu(kind, peekBase(letters, i + 2));
      if (pair === "ηυ") latin = latin.replace("e", "i");
      consumed = 2;
    } else if (pair in DIGRAPHS) {
      latin = DIGRAPHS[pair] ?? "";
      consumed = 2;
    } else if (pair === "γγ" || pair === "γκ") {
      latin = pair === "γγ" ? "ng" : "g";
      consumed = 2;
    } else if (pair === "μπ") {
      latin = "b";
      consumed = 2;
    } else if (pair === "ντ") {
      latin = "d";
      consumed = 2;
    } else if (pair === "τσ") {
      latin = "ts";
      consumed = 2;
    } else if (pair === "τζ") {
      latin = "tz";
      consumed = 2;
    } else if (cur.base === "γ") {
      latin = gammaSound(next, next2);
    } else if (cur.base in VOWELS) {
      latin = VOWELS[cur.base] ?? "";
    } else {
      latin = CONSONANTS[cur.base] ?? cur.raw;
    }

    const stressed =
      consumed === 2
        ? cur.stressed || Boolean(next?.stressed)
        : cur.stressed;
    latin = accent(latin, stressed);
    if (upper && latin.length > 0) {
      latin = latin.charAt(0).toUpperCase() + latin.slice(1);
    }
    out += latin;
    i += consumed;
  }

  return out;
}
