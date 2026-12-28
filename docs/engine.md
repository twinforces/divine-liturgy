# Liturgy engine

- **What:** TypeScript Model (`src/model/`) plus corpus overlay (`src/corpus/assemble.ts`).
- **Why:** Dialect, parish override, and dated Sunday variables must compose in one place so the React view cannot drift. Tests run in Node without a browser.
- **How:** `resolveBlock` applies parish override then dialect, then attaches `chantForBlock(block.id, dialect)`, `scoresForBlock`, `parishVoice`, computed `phoneticGreek`, `priestNoteFor`, and `commentaryFor`. `overlayVariables` replaces ordinary blocks by id. `serviceForDate` is the only assembly entry. It chooses Chrysostom or Basil from the date, then overlays dated variables. `sectionsFor` names the major landmarks. GPL Typikon packages stay out of this tree. The view lists unique score links once. The Priest and Commentary columns stay off until the toolbar turns them on.
