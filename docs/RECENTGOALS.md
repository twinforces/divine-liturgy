# RECENTGOALS

## Slice 12: Quietly, not Secretly

- **What:** The Priest column says "Quietly" where the quiet prayers begin.
- **Why:** The prayers are said quietly. Calling them secret was a joke that does not belong in the reader.
- **How:** Change the label in `priest-column.ts`. Hash `96e80879f1e3a39d5f2e96a44ea2cb59b03a7237`.

## Slice 11: Priest and Commentary columns

- **What:** Optional Priest and Commentary columns sit beside the pew text. Priest carries Hapgood's quiet prayers and altar actions. Commentary explains those moments.
- **Why:** The mysterious things at the altar were missing from the follow-along. The pew printout still needs to stay short when the columns are off.
- **How:** Overlay keyed by block id, toolbar toggles default off, Basil prayers on Basil days. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Slice 10: Basil days and the close

- **What:** The date chooses Chrysostom or Basil. The close now includes Let our mouths be filled, the prayer behind the ambo, Blessed be the name of the Lord, the dismissal, many years, and the reader's prayers of thanksgiving.
- **Why:** Basil is served on appointed days. The book was stopping while the male chanter was still saying the end of the Liturgy.
- **How:** Calendar rule, Basil overlay, closing blocks, date field. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Slice 9: pre-communion prayers

- **What:** After the communion hymn the people say the spoken prayers before approaching: I believe, O Lord; Of your Mystical Supper, receive me today; and not unto judgment.
- **Why:** The follow-along jumped from the communion hymn to "draw near" and skipped the prayer this parish says around Communion.
- **How:** Three spoken people blocks. Hapgood PD, original modern English, traditional Greek. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Slice 8: table of contents

- **What:** Contents at the top of the reader for the major sections, including the Nicene Creed and the Lord's Prayer.
- **Why:** A pew reader needs the landmarks without scrolling the whole Liturgy.
- **How:** `src/model/sections.ts`, snapshot `sections`, Contents nav. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Slice 7: spoken Orthodox Lord's Prayer

- **What:** The Lord's Prayer is a spoken paragraph in the Orthodox form: in the heavens, temptation, and the evil one. English first, then Greek.
- **Why:** This parish says the prayer. Searching for "temptation" failed while the word was split across chant syllables.
- **How:** No chant on `our-father` or `our-father-greek`. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Slice 6: Dynamis echo, no catechumen dismissal, triple fervent Kyrie

- **What:** After Dynamis the choir answers Dynamis, then the last Trisagion. The catechumen dismissal is gone; the faithful litany remains. The fervent response is three Kyrie eleisons.
- **Why:** GOA books print the choir echoing Dynamis before the last Holy God. This parish does not tell the catechumens to leave, and it sings more Kyrie eleison than a single Lord, have mercy on the fervent litany.
- **How:** `dynamis-people`, `faithful-again`, triple text on `lord-have-mercy-fervent`. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 5: phonetic Greek, parish voice, Jan 3 propers

- **What:** A Phonetic Greek toggle puts modern parish pronunciation beside the Greek. Lord, have mercy is marked Greek; Grant this, O Lord is marked English. The Lord's Prayer is English, then Greek. Dynamis and the last Trisagion are Greek. Sunday 2027-01-03 now carries the Third Antiphon, Tone 6 resurrection hymn, Forefeast apolytikion and kontakion, and the Tone 6 prokeimenon, all in English.
- **Why:** This parish sings the Kyrie responses in Greek and the Grant this responses in English. Variable Sunday verses stay English. A singer who does not read Greek still needs a singable column. The Jan 3 fixture had placeholders, and Hapgood's Beatitudes are not the GOA Sunday Third Antiphon.
- **How:** `phoneticGreek` computes the column from the Greek. `parishVoice` lives in the Model. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 4: one score index, chant beyond Kyrie

- **What:** Parish PDF links appear once in the service header. Ordinary responses besides Lord, have mercy get a Mode pl. 4 syllabic overlay with English keyed to the Greek.
- **Why:** The same Kyrie PDF under every phrase was excessive. Lord, have mercy was the test case. A pew singer chants Amen, the anaphora, Sanctus, Trisagion, and the rest as well.
- **How:** `uniqueScores`, `responses.ts`, dialect-aware `chantForBlock`. Choir hymns with received melodies stay as DCS links. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 3: Mode pl. 4 recipe + DCS links

- **What:** Kyrie engraved from the traditional Mode pl. 4 recipe, with mixed durations. Hymn blocks link to official DCS score PDFs.
- **Why:** Same recipe, same kind of bread. We can bake our own loaf. We cannot put someone else's copyrighted score in a public repo. Linking lets the pew singer match the parish.
- **How:** `mode-pl4.ts`, duration on pulses, `scores/dcs.ts`. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 2c: English keyed to Greek cadence

- **What:** One pulse grid. Greek is the melody. English underlay with slurs. Lord on Κύ, mer on λέ.
- **Why:** The English was written to be sung to the Greek cadence, not as a shorter separate chant.
- **How:** `sung(pitch, el, en)`. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 2b: notes, mer-er-er-cy, breaths

- **What:** Each pulse has a pitch. Held Kyrie is mer er er er cy. Fervent writes three repetitions with breaths. Treble staff in the pew view.
- **Why:** All LHMs looked the same because we had no notes. Church chant has breaths between repeats. The original book had notes and wrote the repetitions out.
- **How:** `src/model/pitch.ts`, `ChantStaff`, `withBreaths`. Schematic G-A-B formula, not a DCS score. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 2: singable Kyrie overlay

- **What:** Syllable+beats chant overlay on Lord, have mercy. Short vs held. Printable hold bars.
- **Why:** The original church had the music. Text is not the hard part. The pew singer needs to know which setting is on this response.
- **How:** Superseded by 2b (pulses + staff). Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Slice 1: public repo + printable next Sunday

- **What:** Own git repo, React MVVM web reader, Chrysostom ordinary, dialect toggle, parish override, travelers vs armed-forces split, print for next Sunday.
- **Why:** Follow along on Sunday from a printed booklet, without React Native, without vendoring DCS, and without collapsing two Greek petitions into "land, sea, and air" for travelers.
- **How:** TypeScript model resolves dialect + override; ViewModel holds UI state; thin React view; dated fixture for 2027-01-03 (Sunday before Theophany). Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.
