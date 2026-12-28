# Parish voice

- **What:** Each resolved block can carry `voice: "el" | "en"`, the language this parish actually sings or says.
- **Why:** Lord, have mercy petitions are sung in Greek here, and the fervent response is three Kyrie eleisons. Petitions answered Grant this, O Lord are sung in English. The Lord's Prayer is English, then Greek. Variable Sunday verses stay English. Dynamis is said in Greek; the choir answers Dynamis and the last Trisagion in Greek, whether a deacon is serving or the priest says it. This parish does not dismiss the catechumens.
- **How:** `src/model/voice.ts` defaults Kyrie ids to Greek, Grant this ids to English, and dated variable blocks to English. An explicit `voice` on the block wins, used for the English Our Father, the Greek repetition, Dynamis, the choir's Dynamis, and the last Trisagion. The view emphasizes that language. It does not invent the rule.
