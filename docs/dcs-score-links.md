# DCS score links

- **What:** The service header lists each official Digital Chant Stand PDF once.
- **Why:** Those engravings are copyrighted. Linking lets a pew singer open the parish score. Repeating the same Kyrie PDF under every Lord, have mercy made the page unusable. Vendoring the PDF or tracing the notes into this repo would republish someone else's work.
- **How:** `src/corpus/scores/dcs.ts` maps block id / `scoreId` to HTTPS URLs under `dcs.goarch.org/media/m/`. `resolveBlock` attaches the list. `uniqueScores` dedupes by href. `ServiceView` prints that index once in the header. No PDF is stored in git.
