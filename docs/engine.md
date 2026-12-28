# Liturgy engine

- **What:** TypeScript Model (`src/model/`) plus corpus overlay (`src/corpus/assemble.ts`).
- **Why:** Dialect, parish override, and dated Sunday variables must compose in one place so the React view cannot drift. Tests run in Node without a browser.
- **How:** `resolveBlock` applies parish override then dialect, then attaches `chantForBlock(block.id, dialect)`, `scoresForBlock`, `parishVoice`, and computed `phoneticGreek`. `overlayVariables` replaces ordinary blocks by id. `serviceForDate` is the only assembly entry. GPL Typikon packages stay out of this tree. The view lists unique score links once.
