# Table of contents

- **What:** The reader opens with a Contents list of the major sections: Great Litany, Antiphons, Small Entrance, Trisagion, Readings, Fervent Litany, Cherubic Hymn, Nicene Creed, Anaphora, Lord's Prayer, Communion, and Dismissal. Each entry jumps to that section, and the section heading appears in the service.
- **Why:** The Creed and the Lord's Prayer are easy to miss in a long follow-along page. A pew reader needs the landmarks at the top.
- **How:** `src/model/sections.ts` names each landmark by the block id where it starts. Dismissal begins at `let-our-mouths`, where the thanksgiving after Communion starts. The ViewModel puts the filtered list on the snapshot. The view renders the links and the in-page headings. Print keeps the Contents list.
