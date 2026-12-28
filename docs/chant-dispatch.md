# Chant dispatch

- **What:** One lookup from block id and dialect to a chant setting.
- **Why:** Resolve should not know about Kyrie versus the other responses. Dialect matters because thee/you and meet/proper change the underlay.
- **How:** `src/corpus/chants/index.ts` exports `chantForBlock(blockId, dialect)`. `resolveBlock` calls that.
