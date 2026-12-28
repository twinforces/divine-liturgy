# Chant overlay

- **What:** One melody (Greek cadence) with English as an underlay on the same pulses. Empty English is a slur. Fervent Kyrie and the Trisagion write repetitions with breaths. Long hymns wrap onto more than one staff. Staff over both lyric rows.
- **Why:** English Orthodox singing is keyed to the Greek. Κύριε ἐλέησον is seven pulses; "Lord have mercy" is four syllables that *ride* those seven notes (Lord on Κύ, mer on λέ), not a second 4-note tune. A choir book prints notes and the repetitions. The ordinary has more sung lines than Kyrie.
- **How:** `sung(pitch, el, en, duration)`. Tests lock stress alignment and require each response underlay to spell the printed English. Pitches follow the Mode pl. 4 recipe (Ni=C). Mixed durations: dotted quarter on the accents, half on the cadence. Parish PDFs are linked once in the header, not vendored. When Phonetic Greek is on, a phonetic lyric row sits on the same pulses as the Greek.
