# Syllabic ordinary responses

- **What:** Amen, Grant this O Lord, To thee O Lord, Glory to thee, the anaphora responses, Sanctus, Trisagion, One is holy, We have seen, and Blessed is he get a Mode pl. 4 syllabic engraving with English keyed to the Greek. The Lord's Prayer and the pre-communion prayers stay spoken.
- **Why:** Lord, have mercy was the test case. A pew singer chants many more responses than that. The same recipe can bake those loaves. Received choir melodies (antiphons, Cherubic, Axion) and the Sunday Alleluia (tone of the week) are not determined by this walk, so those stay as DCS links.
- **How:** `src/corpus/chants/syllabic.ts` walks Ni-Pa-Vou-Ga-Di. `responses.ts` stores the Greek syllable grid and both English dialects. `chantForBlock` in `src/corpus/chants/index.ts` tries Kyrie first, then these responses. Tests require the underlay to spell the printed English.
