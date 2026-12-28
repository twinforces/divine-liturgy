# CHANGELOG

## Unreleased: Quietly, not Secretly

- **What:** The Priest column labels the quiet prayers "Quietly."
- **Why:** Those prayers are said in a low voice. They are not secret.
- **How:** Replace the Hapgood rubric word in `priest-column.ts`. Hash `96e80879f1e3a39d5f2e96a44ea2cb59b03a7237`.

## Unreleased: Priest and Commentary columns

- **What:** The reader can show a Priest column and a Commentary column beside the pew text.
- **Why:** The quiet prayers and altar actions were not in the follow-along. A pew printout still needs those columns off by default.
- **How:** `priest-column.ts` overlay, resolve attaches the notes, toolbar toggles. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Unreleased: Basil days and the close

- **What:** Basil days print the Liturgy of St. Basil, including "In thee rejoiceth." After "We have seen" the book continues through the chanter's "Blessed be the name of the Lord," the dismissal, and the prayers of thanksgiving.
- **Why:** The reader has to serve Basil on Basil days. The printed book was ending while the chanter was still saying the close.
- **How:** `isBasilDay` in the calendar, a Basil overlay, and the missing closing blocks. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Unreleased: pre-communion prayers

- **What:** Around Communion the people say "I believe, O Lord," "receive me today," and "not unto judgment."
- **Why:** Those prayers were missing from the follow-along. This parish says them in English before approaching the chalice.
- **How:** Spoken blocks after the communion hymn. Hapgood thou/thee, original modern you/your, traditional Greek. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Unreleased: table of contents

- **What:** The top of the reader lists the major sections and jumps to each one.
- **Why:** The Creed and the Lord's Prayer were hard to find in the long follow-along page.
- **How:** `sectionsFor` in the Model; Contents links and section headings in the view. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Unreleased: spoken Orthodox Lord's Prayer

- **What:** The Lord's Prayer is spoken, not chanted, and uses the Orthodox form: in the heavens, and from the evil one.
- **Why:** This parish says the prayer. The chant underlay had split "temptation" across syllables, so a search for that word missed it.
- **How:** Drop the Our Father Mode pl. 4 overlay. Print the spoken text as a paragraph. Hash `c7432317e2aa4f6ce70f2209bdebbc8357850536`.

## Unreleased: Dynamis echo and parish omissions

- **What:** The choir answers Dynamis with Dynamis, then the last Trisagion. Catechumens are not told to depart. The fervent Kyrie is printed three times.
- **Why:** That is the GOA Dynamis exchange, and it matches this parish: no catechumen dismissal, and more Kyrie eleison than a single Lord, have mercy.
- **How:** Ordinary blocks `dynamis-people` and `faithful-again`; fervent text matches the held triple chant. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: phonetic Greek and parish voice

- **What:** Phonetic Greek can sit in a second column. Parish voice marks Kyrie Greek, Grant this English, variable Sunday parts English, and the Greek Lord's Prayer after the English one. Jan 3 propers are filled in English.
- **Why:** Follow-along has to match what this parish actually sings, including Dynamis in Greek whether a deacon is serving or not.
- **How:** Computed phonetics, `parishVoice`, Grant this litanies, Trisagion Dynamis. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: score index and ordinary responses

- **What:** DCS links print once per service. Amen, anaphora responses, Sanctus, Trisagion, Our Father, and the post-communion hymns get a syllabic Mode pl. 4 overlay.
- **Why:** Per-phrase PDF links were excessive. Kyrie was the test case, not the whole sung ordinary.
- **How:** Header index via `uniqueScores`. Response underlays must spell the printed English. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: Mode pl. 4 recipe and DCS links

- **What:** Kyrie uses Ni=C Mode pl. 4 pitches and mixed note values. Reader links to DCS score PDFs.
- **Why:** The mode recipe can be engraved here. Official scores stay on GOA servers.
- **How:** Recipe module, duration on `SungPulse`, link catalog. No vendored PDFs. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: English underlay on Greek cadence

- **What:** Kyrie is one 7-note (held: 9-note) melody. English syllables sit on it. Slurs where English is shorter.
- **Why:** Cadence matching is how the bilingual pew book works.
- **How:** Shared pulses. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: notes on Kyrie

- **What:** Staff + pitch letters; mer er er er cy; breaths between fervent repeats.
- **Why:** A choir book has notes and writes repetitions. Hold bars were not singable.
- **How:** Schematic Western pulses. Not a parish score. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: chant overlay on Kyrie

- **What:** Short vs held Lord, have mercy; fervent triple held; Show how to sing toggle.
- **Why:** Air-in-travelers was a dating question. The real product is overlaying chant so a pew singer can match the parish.
- **How:** Syllable beats, replaced by pulses in the notes slice. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.

## Unreleased: bootstrap

- **What:** First public-repo slice: engine, corpus fixture, React MVVM reader, print stylesheet, tests.
- **Why:** Empty folder needed a hydrology: licenses, Why-first docs, and a service text you can print for next Sunday.
- **How:** `git init` in this directory (not the parent `~/Development` git). Vite + React 19 + Vitest. Dual license: MIT code, Hapgood PD + original modern parallel for text. Hash `fdb61ee70f2507f9234af6bdb4eec97aa83b8a22`.
