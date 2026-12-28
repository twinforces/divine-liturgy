# Priest and Commentary columns

- **What:** Two optional columns sit beside the pew text. Priest carries the quiet prayers and altar actions. Commentary explains those moments in short original notes.
- **Why:** The follow-along printout stays usable with both columns off. A reader who wants to know what the priest is doing can turn the columns on.
- **How:** `src/corpus/priest-column.ts` keys each note to a pew block id. `resolveBlock` attaches the dialect-aware priest text and the commentary. On a Basil day the Anaphora prayers, the faithful prayers, the offering prayer, and the prayer before the Lord's Prayer switch to Hapgood's Basil text. The toolbar toggles default off. The priest column labels those prayers "Quietly." The modern priest lines are original you/your parallels. Commentary is original. Neither column copies the official GOA translation.
