# Basil days

- **What:** On a Basil day the reader prints the Divine Liturgy of St. Basil the Great. The choir sings "In thee rejoiceth" in place of "It is truly meet." The dismissal names Basil. Other days stay Chrysostom.
- **Why:** Basil is the appointed Liturgy ten times a year. A Sunday reader that always prints Chrysostom is wrong on those days.
- **How:** `isBasilDay` in `src/model/calendar.ts` marks January 1, the five Sundays of Great Lent, Holy Thursday, Holy Saturday, and the Eve of Nativity and of Theophany. When either eve is Saturday or Sunday, Basil moves to the feast. `serviceForDate` overlays `src/corpus/basil-ordinary.ts`. Feast days note that the appointed hymn to the Theotokos may replace "In thee rejoiceth." Holy Thursday and Holy Saturday note that the vesperal form changes some hymns. The date field opens a day other than next Sunday.
