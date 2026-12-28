import { withBreaths, type ChantSetting } from "../../model/chant";
import type { Dialect } from "../../model/types";
import { MODE_PL4_LABEL } from "./mode-pl4";
import { syllabicPhrase, type Syllable } from "./syllabic";

function setting(
  id: string,
  label: string,
  syllables: Syllable[],
  dialect: Dialect,
  repeats = 1,
): ChantSetting {
  const phrase = syllabicPhrase(syllables, dialect);
  return {
    id,
    label: `${label}. ${MODE_PL4_LABEL}`,
    style: "heirmologic",
    pulses: repeats > 1 ? withBreaths(phrase, repeats) : phrase,
  };
}

function pick(hapgood: Syllable[], modern: Syllable[], dialect: Dialect): Syllable[] {
  return dialect === "modern" ? modern : hapgood;
}

const AMEN: Syllable[] = [
  { el: "Ἀ", hapgood: "A", accent: true },
  { el: "μήν.", hapgood: "men." },
];

const GRANT: Syllable[] = [
  { el: "Πα", hapgood: "Grant", accent: true },
  { el: "ρά", hapgood: "it,", modern: "this,", accent: true },
  { el: "σχου,", hapgood: "O" },
  { el: "Κύ", hapgood: "Lord.", accent: true },
  { el: "ρι", hapgood: "" },
  { el: "ε.", hapgood: "" },
];

const TO_LORD: Syllable[] = [
  { el: "Σοί,", hapgood: "To", accent: true },
  { el: "Κύ", hapgood: "thee,", modern: "you,", accent: true },
  { el: "ρι", hapgood: "O" },
  { el: "ε.", hapgood: "Lord." },
];

const GLORY: Syllable[] = [
  { el: "Δό", hapgood: "Glo", accent: true },
  { el: "ξα", hapgood: "ry" },
  { el: "σοι,", hapgood: "to thee,", modern: "to you," },
  { el: "Κύ", hapgood: "O", accent: true },
  { el: "ρι", hapgood: "Lord," },
  { el: "ε,", hapgood: "" },
  { el: "δό", hapgood: "glo", accent: true },
  { el: "ξα", hapgood: "ry" },
  { el: "σοι.", hapgood: "to thee.", modern: "to you." },
];

const MERCY_PEACE: Syllable[] = [
  { el: "Ἔ", hapgood: "A", accent: true },
  { el: "λε", hapgood: "mer" },
  { el: "ον", hapgood: "cy" },
  { el: "εἰ", hapgood: "of" },
  { el: "ρή", hapgood: "peace,", accent: true },
  { el: "νης,", hapgood: "" },
  { el: "θυ", hapgood: "a" },
  { el: "σί", hapgood: "sac", accent: true },
  { el: "αν", hapgood: "ri" },
  { el: "αἰ", hapgood: "fice" },
  { el: "νέ", hapgood: "of", accent: true },
  { el: "σε", hapgood: "" },
  { el: "ως.", hapgood: "praise." },
];

const SPIRIT: Syllable[] = [
  { el: "Καὶ", hapgood: "And" },
  { el: "τῷ", hapgood: "with" },
  { el: "πνεύ", hapgood: "thy", modern: "your", accent: true },
  { el: "μα", hapgood: "" },
  { el: "τί", hapgood: "spi", accent: true },
  { el: "σου.", hapgood: "rit." },
];

const LIFT_HAPGOOD: Syllable[] = [
  { el: "Ἔ", hapgood: "We", accent: true },
  { el: "χο", hapgood: "lift" },
  { el: "μεν", hapgood: "them" },
  { el: "πρὸς", hapgood: "up" },
  { el: "τὸν", hapgood: "un" },
  { el: "Κύ", hapgood: "to", accent: true },
  { el: "ρι", hapgood: "the" },
  { el: "ον.", hapgood: "Lord." },
];

const LIFT_MODERN: Syllable[] = [
  { el: "Ἔ", hapgood: "We", accent: true },
  { el: "χο", hapgood: "lift" },
  { el: "μεν", hapgood: "them" },
  { el: "πρὸς", hapgood: "up" },
  { el: "τὸν", hapgood: "to" },
  { el: "Κύ", hapgood: "the", accent: true },
  { el: "ρι", hapgood: "" },
  { el: "ον.", hapgood: "Lord." },
];

/** English is shorter than the Greek, so leftover notes are slurs. */
const MEET_HAPGOOD: Syllable[] = [
  { el: "Ἄ", hapgood: "It", accent: true },
  { el: "ξι", hapgood: "is" },
  { el: "ον", hapgood: "meet" },
  { el: "καὶ", hapgood: "and" },
  { el: "δί", hapgood: "right", accent: true },
  { el: "και", hapgood: "" },
  { el: "όν", hapgood: "" },
  { el: "ἐ", hapgood: "to" },
  { el: "στι", hapgood: "wor" },
  { el: "προσ", hapgood: "ship" },
  { el: "κυ", hapgood: "the" },
  { el: "νεῖν", hapgood: "Fa" },
  { el: "Πα", hapgood: "ther," },
  { el: "τέ", hapgood: "", accent: true },
  { el: "ρα,", hapgood: "" },
  { el: "Υἱ", hapgood: "and" },
  { el: "ὸν", hapgood: "the" },
  { el: "καὶ", hapgood: "Son," },
  { el: "Ἅ", hapgood: "and", accent: true },
  { el: "γι", hapgood: "the" },
  { el: "ον", hapgood: "Ho-ly" },
  { el: "Πνεῦ", hapgood: "Spi", accent: true },
  { el: "μα,", hapgood: "rit:" },
  { el: "Τρι", hapgood: "the" },
  { el: "ά", hapgood: "Tri-ni", accent: true },
  { el: "δα", hapgood: "ty," },
  { el: "ὁ", hapgood: "one" },
  { el: "μο", hapgood: "in" },
  { el: "ού", hapgood: "es", accent: true },
  { el: "σι", hapgood: "sence," },
  { el: "ον", hapgood: "" },
  { el: "καὶ", hapgood: "and" },
  { el: "ἀ", hapgood: "un" },
  { el: "χώ", hapgood: "di", accent: true },
  { el: "ρι", hapgood: "vid" },
  { el: "στον.", hapgood: "ed." },
];

const MEET_MODERN: Syllable[] = [
  { el: "Ἄ", hapgood: "It", accent: true },
  { el: "ξι", hapgood: "is" },
  { el: "ον", hapgood: "pro" },
  { el: "καὶ", hapgood: "per" },
  { el: "δί", hapgood: "and", accent: true },
  { el: "και", hapgood: "right" },
  { el: "όν", hapgood: "" },
  { el: "ἐ", hapgood: "to" },
  { el: "στι", hapgood: "wor" },
  { el: "προσ", hapgood: "ship" },
  { el: "κυ", hapgood: "the" },
  { el: "νεῖν", hapgood: "Fa" },
  { el: "Πα", hapgood: "ther" },
  { el: "τέ", hapgood: "", accent: true },
  { el: "ρα,", hapgood: "" },
  { el: "Υἱ", hapgood: "and" },
  { el: "ὸν", hapgood: "the" },
  { el: "καὶ", hapgood: "Son" },
  { el: "Ἅ", hapgood: "and", accent: true },
  { el: "γι", hapgood: "the" },
  { el: "ον", hapgood: "Ho-ly" },
  { el: "Πνεῦ", hapgood: "Spi", accent: true },
  { el: "μα,", hapgood: "rit," },
  { el: "Τρι", hapgood: "the" },
  { el: "ά", hapgood: "Tri-ni", accent: true },
  { el: "δα", hapgood: "ty," },
  { el: "ὁ", hapgood: "one" },
  { el: "μο", hapgood: "in" },
  { el: "ού", hapgood: "es", accent: true },
  { el: "σι", hapgood: "sence" },
  { el: "ον", hapgood: "" },
  { el: "καὶ", hapgood: "and" },
  { el: "ἀ", hapgood: "un" },
  { el: "χώ", hapgood: "di", accent: true },
  { el: "ρι", hapgood: "vid" },
  { el: "στον.", hapgood: "ed." },
];

const SANCTUS_HAPGOOD: Syllable[] = [
  { el: "Ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "Κύ", hapgood: "Lord", accent: true },
  { el: "ρι", hapgood: "" },
  { el: "ος", hapgood: "of" },
  { el: "Σα", hapgood: "Sa" },
  { el: "βα", hapgood: "ba" },
  { el: "ώθ·", hapgood: "oth;", accent: true },
  { el: "πλή", hapgood: "hea", accent: true },
  { el: "ρης", hapgood: "ven" },
  { el: "ὁ", hapgood: "and" },
  { el: "οὐ", hapgood: "earth" },
  { el: "ρα", hapgood: "are" },
  { el: "νὸς", hapgood: "full" },
  { el: "καὶ", hapgood: "of" },
  { el: "ἡ", hapgood: "thy" },
  { el: "γῆ", hapgood: "glo", accent: true },
  { el: "τῆς", hapgood: "ry." },
  { el: "δό", hapgood: "", accent: true },
  { el: "ξης", hapgood: "" },
  { el: "σου.", hapgood: "" },
  { el: "Ὡ", hapgood: "Ho" },
  { el: "σαν", hapgood: "san" },
  { el: "νὰ", hapgood: "na", accent: true },
  { el: "ἐν", hapgood: "in" },
  { el: "τοῖς", hapgood: "the" },
  { el: "ὑ", hapgood: "high" },
  { el: "ψί", hapgood: "est.", accent: true },
  { el: "στοις·", hapgood: "" },
  { el: "εὐ", hapgood: "Bless" },
  { el: "λο", hapgood: "ed" },
  { el: "γη", hapgood: "is" },
  { el: "μέ", hapgood: "he", accent: true },
  { el: "νος", hapgood: "that" },
  { el: "ὁ", hapgood: "com" },
  { el: "ἐρ", hapgood: "eth" },
  { el: "χό", hapgood: "in", accent: true },
  { el: "με", hapgood: "the" },
  { el: "νος", hapgood: "name" },
  { el: "ἐν", hapgood: "of" },
  { el: "ὀ", hapgood: "the" },
  { el: "νό", hapgood: "Lord.", accent: true },
  { el: "μα", hapgood: "" },
  { el: "τι", hapgood: "" },
  { el: "Κυ", hapgood: "" },
  { el: "ρί", hapgood: "", accent: true },
  { el: "ου.", hapgood: "" },
  { el: "Ὡ", hapgood: "Ho" },
  { el: "σαν", hapgood: "san" },
  { el: "νὰ", hapgood: "na", accent: true },
  { el: "ἐν", hapgood: "in" },
  { el: "τοῖς", hapgood: "the" },
  { el: "ὑ", hapgood: "high" },
  { el: "ψί", hapgood: "est.", accent: true },
  { el: "στοις.", hapgood: "" },
];

const SANCTUS_MODERN: Syllable[] = [
  { el: "Ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly," },
  { el: "ος,", hapgood: "" },
  { el: "Κύ", hapgood: "Lord", accent: true },
  { el: "ρι", hapgood: "" },
  { el: "ος", hapgood: "" },
  { el: "Σα", hapgood: "Sa" },
  { el: "βα", hapgood: "ba" },
  { el: "ώθ·", hapgood: "oth,", accent: true },
  { el: "πλή", hapgood: "hea", accent: true },
  { el: "ρης", hapgood: "ven" },
  { el: "ὁ", hapgood: "and" },
  { el: "οὐ", hapgood: "earth" },
  { el: "ρα", hapgood: "are" },
  { el: "νὸς", hapgood: "filled" },
  { el: "καὶ", hapgood: "with" },
  { el: "ἡ", hapgood: "your" },
  { el: "γῆ", hapgood: "glo", accent: true },
  { el: "τῆς", hapgood: "ry." },
  { el: "δό", hapgood: "", accent: true },
  { el: "ξης", hapgood: "" },
  { el: "σου.", hapgood: "" },
  { el: "Ὡ", hapgood: "Ho" },
  { el: "σαν", hapgood: "san" },
  { el: "νὰ", hapgood: "na", accent: true },
  { el: "ἐν", hapgood: "in" },
  { el: "τοῖς", hapgood: "the" },
  { el: "ὑ", hapgood: "high" },
  { el: "ψί", hapgood: "est.", accent: true },
  { el: "στοις·", hapgood: "" },
  { el: "εὐ", hapgood: "Bless" },
  { el: "λο", hapgood: "ed" },
  { el: "γη", hapgood: "is" },
  { el: "μέ", hapgood: "he", accent: true },
  { el: "νος", hapgood: "who" },
  { el: "ὁ", hapgood: "comes" },
  { el: "ἐρ", hapgood: "in" },
  { el: "χό", hapgood: "the", accent: true },
  { el: "με", hapgood: "name" },
  { el: "νος", hapgood: "of" },
  { el: "ἐν", hapgood: "the" },
  { el: "ὀ", hapgood: "Lord." },
  { el: "νό", hapgood: "", accent: true },
  { el: "μα", hapgood: "" },
  { el: "τι", hapgood: "" },
  { el: "Κυ", hapgood: "" },
  { el: "ρί", hapgood: "", accent: true },
  { el: "ου.", hapgood: "" },
  { el: "Ὡ", hapgood: "Ho" },
  { el: "σαν", hapgood: "san" },
  { el: "νὰ", hapgood: "na", accent: true },
  { el: "ἐν", hapgood: "in" },
  { el: "τοῖς", hapgood: "the" },
  { el: "ὑ", hapgood: "high" },
  { el: "ψί", hapgood: "est.", accent: true },
  { el: "στοις.", hapgood: "" },
];

const TRISAGION: Syllable[] = [
  { el: "Ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly" },
  { el: "ος", hapgood: "" },
  { el: "ὁ", hapgood: "God," },
  { el: "Θε", hapgood: "", accent: true },
  { el: "ός,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly" },
  { el: "ος", hapgood: "" },
  { el: "ἰ", hapgood: "Might" },
  { el: "σχυ", hapgood: "y,", accent: true },
  { el: "ρός,", hapgood: "" },
  { el: "ἅ", hapgood: "Ho", accent: true },
  { el: "γι", hapgood: "ly" },
  { el: "ος", hapgood: "" },
  { el: "ἀ", hapgood: "Im" },
  { el: "θά", hapgood: "mor", accent: true },
  { el: "να", hapgood: "tal," },
  { el: "τος,", hapgood: "" },
  { el: "ἐ", hapgood: "have" },
  { el: "λέ", hapgood: "mer", accent: true },
  { el: "η", hapgood: "cy" },
  { el: "σον", hapgood: "" },
  { el: "ἡ", hapgood: "on" },
  { el: "μᾶς.", hapgood: "us." },
];

const ONE_HOLY_HAPGOOD: Syllable[] = [
  { el: "Εἷς", hapgood: "One", accent: true },
  { el: "ἅ", hapgood: "is", accent: true },
  { el: "γι", hapgood: "ho" },
  { el: "ος.", hapgood: "ly." },
  { el: "Εἷς", hapgood: "One", accent: true },
  { el: "Κύ", hapgood: "is", accent: true },
  { el: "ρι", hapgood: "the" },
  { el: "ος,", hapgood: "Lord," },
  { el: "Ἰ", hapgood: "Je" },
  { el: "η", hapgood: "sus" },
  { el: "σοῦς", hapgood: "Christ,", accent: true },
  { el: "Χρι", hapgood: "to" },
  { el: "στός,", hapgood: "the" },
  { el: "εἰς", hapgood: "glo" },
  { el: "δό", hapgood: "ry", accent: true },
  { el: "ξαν", hapgood: "of" },
  { el: "Θε", hapgood: "God" },
  { el: "οῦ", hapgood: "the" },
  { el: "Πα", hapgood: "Fa" },
  { el: "τρός.", hapgood: "ther.", accent: true },
  { el: "Ἀ", hapgood: "A", accent: true },
  { el: "μήν.", hapgood: "men." },
];

const ONE_HOLY_MODERN: Syllable[] = [
  { el: "Εἷς", hapgood: "One", accent: true },
  { el: "ἅ", hapgood: "is", accent: true },
  { el: "γι", hapgood: "ho" },
  { el: "ος.", hapgood: "ly," },
  { el: "Εἷς", hapgood: "one", accent: true },
  { el: "Κύ", hapgood: "is", accent: true },
  { el: "ρι", hapgood: "Lord," },
  { el: "ος,", hapgood: "" },
  { el: "Ἰ", hapgood: "Je" },
  { el: "η", hapgood: "sus" },
  { el: "σοῦς", hapgood: "Christ,", accent: true },
  { el: "Χρι", hapgood: "to" },
  { el: "στός,", hapgood: "the" },
  { el: "εἰς", hapgood: "glo" },
  { el: "δό", hapgood: "ry", accent: true },
  { el: "ξαν", hapgood: "of" },
  { el: "Θε", hapgood: "God" },
  { el: "οῦ", hapgood: "the" },
  { el: "Πα", hapgood: "Fa" },
  { el: "τρός.", hapgood: "ther.", accent: true },
  { el: "Ἀ", hapgood: "A", accent: true },
  { el: "μήν.", hapgood: "men." },
];

const WE_SEEN: Syllable[] = [
  { el: "Εἴ", hapgood: "We", accent: true },
  { el: "δο", hapgood: "have" },
  { el: "μεν", hapgood: "seen" },
  { el: "τὸ", hapgood: "the" },
  { el: "φῶς", hapgood: "", accent: true },
  { el: "τὸ", hapgood: "" },
  { el: "ἀ", hapgood: "true" },
  { el: "λη", hapgood: "" },
  { el: "θι", hapgood: "" },
  { el: "νόν.", hapgood: "Light.", modern: "light.", accent: true },
  { el: "Ἐ", hapgood: "We", accent: true },
  { el: "λά", hapgood: "have", accent: true },
  { el: "βο", hapgood: "re" },
  { el: "μεν", hapgood: "ceived" },
  { el: "Πνεῦ", hapgood: "the", accent: true },
  { el: "μα", hapgood: "" },
  { el: "ἐ", hapgood: "heav" },
  { el: "που", hapgood: "en" },
  { el: "ρά", hapgood: "ly", accent: true },
  { el: "νι", hapgood: "Spi" },
  { el: "ον.", hapgood: "rit." },
  { el: "Εὕ", hapgood: "We", accent: true },
  { el: "ρο", hapgood: "have" },
  { el: "μεν", hapgood: "found" },
  { el: "πί", hapgood: "the", accent: true },
  { el: "στιν", hapgood: "" },
  { el: "ἀ", hapgood: "true" },
  { el: "λη", hapgood: "" },
  { el: "θῆ,", hapgood: "Faith,", modern: "faith,", accent: true },
  { el: "προσ", hapgood: "wor" },
  { el: "κυ", hapgood: "ship" },
  { el: "νοῦν", hapgood: "ping", modern: "ing", accent: true },
  { el: "τες", hapgood: "the" },
  { el: "Τρι", hapgood: "un" },
  { el: "ά", hapgood: "di", accent: true },
  { el: "δα", hapgood: "vid" },
  { el: "ἀ", hapgood: "ed" },
  { el: "δι", hapgood: "Tri" },
  { el: "αί", hapgood: "ni", accent: true },
  { el: "ρε", hapgood: "ty:", modern: "ty," },
  { el: "τον·", hapgood: "" },
  { el: "αὕ", hapgood: "who", accent: true },
  { el: "τη", hapgood: "" },
  { el: "γὰρ", hapgood: "hath", modern: "has" },
  { el: "ἡ", hapgood: "saved" },
  { el: "μᾶς", hapgood: "" },
  { el: "ἔ", hapgood: "us.", accent: true },
  { el: "σω", hapgood: "" },
  { el: "σεν.", hapgood: "" },
];

const BLESSED_HAPGOOD: Syllable[] = [
  { el: "Εὐ", hapgood: "Bless" },
  { el: "λο", hapgood: "ed" },
  { el: "γη", hapgood: "is" },
  { el: "μέ", hapgood: "he", accent: true },
  { el: "νος", hapgood: "that" },
  { el: "ὁ", hapgood: "com" },
  { el: "ἐρ", hapgood: "eth" },
  { el: "χό", hapgood: "in", accent: true },
  { el: "με", hapgood: "the" },
  { el: "νος", hapgood: "name" },
  { el: "ἐν", hapgood: "of" },
  { el: "ὀ", hapgood: "the" },
  { el: "νό", hapgood: "Lord.", accent: true },
  { el: "μα", hapgood: "" },
  { el: "τι", hapgood: "" },
  { el: "Κυ", hapgood: "" },
  { el: "ρί", hapgood: "", accent: true },
  { el: "ου.", hapgood: "" },
  { el: "Θε", hapgood: "God" },
  { el: "ὸς", hapgood: "is", accent: true },
  { el: "Κύ", hapgood: "the", accent: true },
  { el: "ρι", hapgood: "Lord" },
  { el: "ος", hapgood: "and" },
  { el: "καὶ", hapgood: "hath" },
  { el: "ἐ", hapgood: "re" },
  { el: "πέ", hapgood: "vealed", accent: true },
  { el: "φα", hapgood: "him" },
  { el: "νεν", hapgood: "self" },
  { el: "ἡ", hapgood: "un" },
  { el: "μῖν.", hapgood: "to us.", accent: true },
];

const BLESSED_MODERN: Syllable[] = [
  { el: "Εὐ", hapgood: "Bless" },
  { el: "λο", hapgood: "ed" },
  { el: "γη", hapgood: "is" },
  { el: "μέ", hapgood: "he", accent: true },
  { el: "νος", hapgood: "who" },
  { el: "ὁ", hapgood: "comes" },
  { el: "ἐρ", hapgood: "in" },
  { el: "χό", hapgood: "the", accent: true },
  { el: "με", hapgood: "name" },
  { el: "νος", hapgood: "of" },
  { el: "ἐν", hapgood: "the" },
  { el: "ὀ", hapgood: "Lord." },
  { el: "νό", hapgood: "", accent: true },
  { el: "μα", hapgood: "" },
  { el: "τι", hapgood: "" },
  { el: "Κυ", hapgood: "" },
  { el: "ρί", hapgood: "", accent: true },
  { el: "ου.", hapgood: "" },
  { el: "Θε", hapgood: "God" },
  { el: "ὸς", hapgood: "is", accent: true },
  { el: "Κύ", hapgood: "the", accent: true },
  { el: "ρι", hapgood: "Lord" },
  { el: "ος", hapgood: "and" },
  { el: "καὶ", hapgood: "has" },
  { el: "ἐ", hapgood: "re" },
  { el: "πέ", hapgood: "vealed", accent: true },
  { el: "φα", hapgood: "him" },
  { el: "νεν", hapgood: "self" },
  { el: "ἡ", hapgood: "to" },
  { el: "μῖν.", hapgood: "us.", accent: true },
];

/**
 * Congregational responses and the ordinary hymns a pew singer actually
 * chants. Choir pieces with a received melody (antiphons, Cherubic, Axion)
 * stay as DCS links: the Mode pl. 4 walk does not determine those tunes.
 * Sunday Alleluia follows the tone of the week, so it is not engraved here.
 */
export function responseForBlock(
  blockId: string,
  dialect: Dialect,
): ChantSetting | undefined {
  if (blockId.startsWith("amen-")) {
    return setting("amen", "Amen keyed to Ἀμήν", AMEN, dialect);
  }
  if (blockId.startsWith("grant-this")) {
    return setting("grant-this", "Grant it, O Lord keyed to Παράσχου, Κύριε", GRANT, dialect);
  }
  if (blockId.startsWith("to-thee-o-lord")) {
    return setting("to-thee-o-lord", "To thee, O Lord keyed to Σοί, Κύριε", TO_LORD, dialect);
  }
  if (blockId === "glory-to-thee-gospel") {
    return setting("glory-to-thee", "Glory to thee keyed to Δόξα σοι", GLORY, dialect);
  }
  if (blockId === "mercy-of-peace") {
    return setting("mercy-of-peace", "A mercy of peace keyed to Ἔλεον εἰρήνης", MERCY_PEACE, dialect);
  }
  if (blockId.startsWith("and-with-thy-spirit")) {
    return setting("and-with-thy-spirit", "And with thy spirit keyed to Καὶ τῷ πνεύματί σου", SPIRIT, dialect);
  }
  if (blockId === "we-lift-them-up") {
    return setting(
      "we-lift-them-up",
      "We lift them up keyed to Ἔχομεν πρὸς τὸν Κύριον",
      pick(LIFT_HAPGOOD, LIFT_MODERN, dialect),
      dialect,
    );
  }
  if (blockId === "it-is-meet") {
    return setting(
      "it-is-meet",
      "It is meet and right, syllabic Mode pl. 4",
      pick(MEET_HAPGOOD, MEET_MODERN, dialect),
      dialect,
    );
  }
  if (blockId === "sanctus") {
    return setting(
      "sanctus",
      "Holy, Holy, Holy, syllabic Mode pl. 4",
      pick(SANCTUS_HAPGOOD, SANCTUS_MODERN, dialect),
      dialect,
    );
  }
  if (blockId === "trisagion") {
    return setting("trisagion", "Trisagion, three times with breaths", TRISAGION, dialect, 3);
  }
  if (blockId === "trisagion-final") {
    return setting("trisagion-final", "Trisagion, with strength", TRISAGION, dialect);
  }
  if (blockId === "one-is-holy") {
    return setting(
      "one-is-holy",
      "One is holy, syllabic Mode pl. 4",
      pick(ONE_HOLY_HAPGOOD, ONE_HOLY_MODERN, dialect),
      dialect,
    );
  }
  if (blockId === "we-have-seen") {
    return setting("we-have-seen", "We have seen the true Light, syllabic Mode pl. 4", WE_SEEN, dialect);
  }
  if (blockId === "blessed-is-he") {
    return setting(
      "blessed-is-he",
      "Blessed is he, syllabic Mode pl. 4",
      pick(BLESSED_HAPGOOD, BLESSED_MODERN, dialect),
      dialect,
    );
  }
  return undefined;
}
