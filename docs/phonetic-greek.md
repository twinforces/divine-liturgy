# Phonetic Greek

- **What:** A toolbar toggle shows modern parish pronunciation in a second column beside the Greek. On chant lines the same sounds sit on the Greek pulses, under the Greek syllables.
- **Why:** This parish sings the Kyrie responses, Dynamis, and the choir's Dynamis in Greek, and says the second Lord's Prayer in Greek. A pew singer who does not read Greek still needs a column they can follow. A handwritten phonetic column would drift as soon as the Greek changed.
- **How:** `src/model/phonetic.ts` transliterates the Greek already on the block. `i` is the modern "ee" sound, so Κύριε is `Kírie`. Stress stays on the vowel. `resolveBlock` attaches the spoken phonetic. `ChantLine` transliterates each Greek syllable so the staff stays aligned. Phonetic slots widen when the Latin is longer than the note, so the sounds do not collide. Hiding Greek also hides phonetics.
