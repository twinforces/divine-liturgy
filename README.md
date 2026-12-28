# Divine Liturgy

Web-first bilingual reader for the **Divine Liturgy**. Most days are St. John Chrysostom. On the appointed Basil days the reader serves St. Basil the Great. Cross-platform proof is a static React app. Native iOS (WKWebView or SwiftUI) is later. Not React Native.

The Sunday test: print **next week's** liturgy and *sing* along, not only read along.

## Why this shape

- **MVVM + regular React.** The Model resolves text, chant, parish voice, phonetics, and the optional Priest and Commentary notes. The ViewModel owns dialect, Greek visibility, the phonetic column, chant overlay, those two columns, parish overrides, and which Sunday is loaded. The View is a thin binder. Tests hit Model and ViewModel, not the DOM.
- **Three corpora, one engine.** Liturgical text, Typikon later (no GPL `typikon` dep), and **chant overlay**: Greek cadence first, English keyed to those notes (slurs where English is shorter). Kyrie and the other ordinary responses use our Mode pl. 4 recipe engraving. Parish scores are DCS links, listed once at the top of the service. See [docs/chant-overlay.md](docs/chant-overlay.md), [docs/mode-pl4-recipe.md](docs/mode-pl4-recipe.md), [docs/syllabic-responses.md](docs/syllabic-responses.md), [docs/dcs-score-links.md](docs/dcs-score-links.md), [docs/phonetic-greek.md](docs/phonetic-greek.md), [docs/parish-voice.md](docs/parish-voice.md), [docs/table-of-contents.md](docs/table-of-contents.md), [docs/pre-communion-prayers.md](docs/pre-communion-prayers.md), [docs/basil-days.md](docs/basil-days.md), [docs/dismissal-close.md](docs/dismissal-close.md), and [docs/priest-commentary.md](docs/priest-commentary.md).
- **Travelers and air.** When "air" entered English is a history note, not a singing ban. See [docs/travelers-petitions.md](docs/travelers-petitions.md).
- **Licenses.** Code is MIT. Text is Hapgood public domain plus an original modern you/your parallel. GOA DCS templates are CC BY-NC-SA 4.0; we do not vendor them. See [CONTENT-LICENSE.md](CONTENT-LICENSE.md).

## Run

```bash
npm install
npm test
npm run dev
```

Print from the reader (`Print` or the browser print dialog). CSS hides the toolbar on paper.

## Parish override

The ViewModel stores overrides keyed by block id (in-memory for now, `localStorage` in the browser). Parish chanted text wins over the corpus for that block and dialect.

## Out of this slice

Live DCS fetch, full Menaion, Byzantine neumes/audio, Typikon engine, iOS project, official GOA wording, encoding a received parish Kyrie cycle after permission.
