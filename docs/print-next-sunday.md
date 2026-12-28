# Print next Sunday

- **What:** The reader always opens on the *coming* Sunday and exposes Print.
- **Why:** The acceptance test is: print next week's Divine Liturgy and follow along in church. If today is already Sunday, "today" would print this morning's service; `nextSunday` skips ahead one week so the printout is rehearsal.
- **How:** `LiturgyReaderViewModel` calls `nextSundayIso`. Dated variables exist for `2027-01-03` (Sunday before Theophany). Toolbar is `.no-print`. Browser File → Print also works.
