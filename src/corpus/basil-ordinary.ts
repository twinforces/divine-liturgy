import { block, pair } from "./blocks";
import type { Block } from "../model/types";

/**
 * Basil shares the Chrysostom ordinary. What changes for the pew is the
 * title, the longer quiet Anaphora, and the hymn to the Theotokos.
 * Hapgood is the PD source. The modern line is an original you/your parallel.
 */
export const basilOrdinaryOverlay: Block[] = [
  block(
    "title",
    "rubric",
    "fixed",
    pair(
      "The Divine Liturgy of St. Basil the Great",
      "The Divine Liturgy of St. Basil the Great",
      "Ἡ Θεία Λειτουργία τοῦ Μεγάλου Βασιλείου",
    ),
  ),
  block(
    "institution-rubric",
    "rubric",
    "fixed",
    pair(
      "(At the Liturgy of St. Basil the priest's quiet prayers of the Anaphora are longer. The words at the cup and the remembrance that follow also differ. The people still answer Amen.)",
      "(At the Liturgy of St. Basil the priest's quiet prayers of the Anaphora are longer. The words at the cup and the remembrance that follow also differ. The people still answer Amen.)",
    ),
  ),
  block(
    "megalynarion",
    "choir",
    "variable",
    pair(
      "In thee rejoiceth, O thou who art full of Grace, every created being, the Hierarchy of the Angels, and all mankind, O Consecrated Temple and supersensual Paradise, Glory of Virgins, of whom God, who is our God before all the ages, was incarnate and became a little child. For he made of thy womb a throne, and thy belly did he make more spacious than the heavens. In thee doth all Creation rejoice, O thou who art full of Glory: Glory to thee.",
      "In you, O Lady full of grace, all creation rejoices: the assembly of angels and the race of mankind. You are a consecrated temple and a paradise beyond the senses, the glory of virgins, from whom God, our God before all the ages, took flesh and became a little child. He made your womb a throne, and made your body more spacious than the heavens. In you, O Lady full of grace, all creation rejoices. Glory to you.",
      "Ἐπὶ σοὶ χαίρει, Κεχαριτωμένη, πᾶσα ἡ κτίσις, ἀγγέλων τὸ σύστημα καὶ ἀνθρώπων τὸ γένος, ἡγιασμένε ναὲ καὶ παράδεισε λογικέ, παρθενικὸν καύχημα, ἐξ ἧς Θεὸς ἐσαρκώθη καὶ παιδίον γέγονεν ὁ πρὸ αἰώνων ὑπάρχων Θεὸς ἡμῶν· τὴν γὰρ σὴν μήτραν θρόνον ἐποίησε, καὶ τὴν σὴν γαστέρα πλατυτέραν οὐρανῶν ἀπειργάσατο. Ἐπὶ σοὶ χαίρει, Κεχαριτωμένη, πᾶσα ἡ κτίσις· δόξα σοι.",
    ),
  ),
];
