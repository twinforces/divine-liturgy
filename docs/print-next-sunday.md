# Print next Sunday

- **What:** The reader opens on the *coming* Sunday and exposes Print. The date field can open another day, including a Basil day.
- **Why:** The acceptance test is: print next week's Divine Liturgy and follow along in church. If today is already Sunday, "today" would print this morning's service; `nextSunday` skips ahead one week so the printout is rehearsal.
- **How:** `LiturgyReaderViewModel` calls `nextSundayIso`, and `setDate` reloads the service for the chosen day. Dated variables exist for `2027-01-03` (Sunday before Theophany). Toolbar is `.no-print`. The Contents list prints with the service. If the Priest or Commentary column is on, that column prints too. Browser File → Print also works.
