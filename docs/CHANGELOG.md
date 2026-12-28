# CHANGELOG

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
