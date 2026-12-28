import { block, pair } from "./blocks";
import type { Block } from "../model/types";

/**
 * Fixed ordinary of St. John Chrysostom, follow-along length: spoken parts
 * and the main hymns. Silent priest prayers are rubrics so a pew printout
 * stays usable. Hapgood is PD; modern is an original you/your parallel.
 *
 * Travelers vs armed forces are separate blocks on purpose. Do not merge them.
 */
export const chrysostomOrdinary: Block[] = [
  block(
    "title",
    "rubric",
    "fixed",
    pair(
      "The Divine Liturgy of St. John Chrysostom",
      "The Divine Liturgy of St. John Chrysostom",
      "Ἡ Θεία Λειτουργία τοῦ Ἁγίου Ἰωάννου τοῦ Χρυσοστόμου",
    ),
  ),
  block(
    "opening-blessing",
    "priest",
    "fixed",
    pair(
      "Blessed is the kingdom of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto ages of ages.",
      "Blessed is the kingdom of the Father and of the Son and of the Holy Spirit, now and ever and to the ages of ages.",
      "Εὐλογημένη ἡ βασιλεία τοῦ Πατρὸς καὶ τοῦ Υἱοῦ καὶ τοῦ Ἁγίου Πνεύματος, νῦν καὶ ἀεὶ καὶ εἰς τοὺς αἰῶνας τῶν αἰώνων.",
    ),
    { source: "hapgood-ordinary" },
  ),
  block("amen-opening", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),

  block(
    "litany-peace-intro",
    "deacon",
    "fixed",
    pair(
      "In peace let us pray to the Lord.",
      "In peace let us pray to the Lord.",
      "Ἐν εἰρήνῃ τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-1", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "peace-from-above",
    "deacon",
    "fixed",
    pair(
      "For the peace from above, and for the salvation of our souls, let us pray to the Lord.",
      "For the peace from above and for the salvation of our souls, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-2", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "peace-of-whole-world",
    "deacon",
    "fixed",
    pair(
      "For the peace of the whole world; for the good estate of the holy churches of God; and for the union of all, let us pray to the Lord.",
      "For the peace of the whole world, for the stability of the holy churches of God, and for the union of all, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-3", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "holy-house",
    "deacon",
    "fixed",
    pair(
      "For this holy temple, and for those who with faith, reverence, and fear of God enter therein, let us pray to the Lord.",
      "For this holy house and for those who enter it with faith, reverence, and the fear of God, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-4", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "bishop",
    "deacon",
    "fixed",
    pair(
      "For our Most Blessed Lord, and for our Archbishop, the honorable Presbytery, the Diaconate in Christ, for all the clergy and the people, let us pray to the Lord.",
      "For our Archbishop, the honorable presbyters, the diaconate in Christ, for all the clergy and the people, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-5", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "civil-authorities",
    "deacon",
    "fixed",
    pair(
      "For our country, the President, all civil authorities, and the armed forces, let us pray to the Lord.",
      "For this country, its civil authorities, and the armed forces, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-6", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),

  block(
    "petition-travelers",
    "deacon",
    "fixed",
    pair(
      "For those who travel by land and by sea; for the sick, the suffering, the captives, and for their salvation, let us pray to the Lord.",
      "For those who sail and those who journey, for the sick, the suffering, the captives, and for their salvation, let us pray to the Lord.",
      "Ὑπὲρ πλεόντων, ὁδοιπορούντων, νοσούντων, καμνόντων, αἰχμαλώτων καὶ τῆς σωτηρίας αὐτῶν, τοῦ Κυρίου δεηθῶμεν.",
    ),
    {
      source: "goarch-hieratikon-travelers-not-air",
    },
  ),
  block("lord-have-mercy-travelers", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),

  block(
    "petition-armed-forces",
    "deacon",
    "fixed",
    pair(
      "For our armed forces by land, by sea, and by air; and for their salvation, let us pray to the Lord.",
      "For our armed forces by land, sea, and air, and for their salvation, let us pray to the Lord.",
      "Ὑπὲρ τοῦ εὐσεβοῦς ἡμῶν στρατοῦ, τοῦ κατὰ γῆν, θάλασσαν καὶ ἀέρα, καὶ τῆς σωτηρίας αὐτῶν, τοῦ Κυρίου δεηθῶμεν.",
    ),
    {
      source: "armed-forces-land-sea-air",
    },
  ),
  block("lord-have-mercy-armed", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),

  block(
    "deliverance",
    "deacon",
    "fixed",
    pair(
      "That we may be delivered from all tribulation, wrath, danger, and necessity, let us pray to the Lord.",
      "That we may be delivered from all tribulation, wrath, danger, and necessity, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-7", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "help-save",
    "deacon",
    "fixed",
    pair(
      "Help us; save us; have mercy on us; and keep us, O God, by thy grace.",
      "Help us, save us, have mercy on us, and keep us, O God, by your grace.",
    ),
  ),
  block("lord-have-mercy-8", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "theotokos-commend",
    "deacon",
    "fixed",
    pair(
      "Calling to remembrance our most holy, most pure, most blessed and glorious Lady Theotokos and ever-virgin Mary, with all the Saints, let us commend ourselves and each other, and all our life unto Christ our God.",
      "Calling to remembrance our most holy, pure, blessed, and glorious Lady, the Theotokos and ever-virgin Mary, with all the saints, let us commend ourselves and one another and our whole life to Christ our God.",
    ),
  ),
  block("to-thee-o-lord", "people", "fixed", pair("To thee, O Lord.", "To you, O Lord.", "Σοί, Κύριε.")),
  block(
    "exclamation-1",
    "priest",
    "fixed",
    pair(
      "For unto thee are due all glory, honor, and worship, to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages.",
      "For to you belong all glory, honor, and worship, to the Father and to the Son and to the Holy Spirit, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-1", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),

  block(
    "antiphon-1-psalm",
    "choir",
    "fixed",
    pair(
      "Bless the Lord, O my soul, and all that is within me bless his holy Name. Blessed art thou, O Lord.",
      "Bless the Lord, O my soul, and all that is within me, bless his holy name. Blessed are you, O Lord.",
    ),
    { scoreId: "antiphon-1" },
  ),
  block(
    "little-litany-1",
    "deacon",
    "fixed",
    pair(
      "Again and again, in peace let us pray to the Lord.",
      "Again and again, in peace let us pray to the Lord.",
      "Ἔτι καὶ ἔτι ἐν εἰρήνῃ τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-9", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "exclamation-2",
    "priest",
    "fixed",
    pair(
      "For thine is the majesty, and thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto ages of ages.",
      "For yours is the dominion, and yours is the kingdom and the power and the glory, of the Father and of the Son and of the Holy Spirit, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-2", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),

  block(
    "antiphon-2-psalm",
    "choir",
    "fixed",
    pair(
      "Praise the Lord, O my soul. I will praise the Lord while I live.",
      "Praise the Lord, O my soul. I will praise the Lord as long as I live.",
    ),
    { scoreId: "antiphon-2" },
  ),
  block(
    "only-begotten",
    "choir",
    "fixed",
    pair(
      "O only-begotten Son and Word of God, who art immortal, yet didst deign for our salvation to be incarnate of the holy Theotokos and ever-virgin Mary, and without change wast made man; and wast crucified also, O Christ our God, and by thy death didst death subdue; who art one of the Holy Trinity, glorified with the Father and the Holy Spirit: save us.",
      "Only-begotten Son and Word of God, who are immortal, and who for our salvation willed to be incarnate of the holy Theotokos and ever-virgin Mary, and without change became man; you were crucified, O Christ our God, and by death trampled down death; you who are one of the Holy Trinity, glorified with the Father and the Holy Spirit: save us.",
      "Ὁ μονογενὴς Υἱὸς καὶ Λόγος τοῦ Θεοῦ...",
    ),
    { scoreId: "only-begotten" },
  ),
  block(
    "little-litany-2",
    "deacon",
    "fixed",
    pair(
      "Again and again, in peace let us pray to the Lord.",
      "Again and again, in peace let us pray to the Lord.",
      "Ἔτι καὶ ἔτι ἐν εἰρήνῃ τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-10", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "exclamation-3",
    "priest",
    "fixed",
    pair(
      "For thou art a good God, and lovest mankind, and unto thee we ascribe glory, to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages.",
      "For you are a good God who loves mankind, and to you we send up glory, to the Father and to the Son and to the Holy Spirit, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-3", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),

  block(
    "antiphon-3",
    "choir",
    "variable",
    pair(
      "(Third Antiphon / Beatitudes: Sunday variable.)",
      "(Third Antiphon / Beatitudes: Sunday variable.)",
    ),
    { source: "dated-service" },
  ),
  block(
    "little-entrance",
    "deacon",
    "fixed",
    pair("Wisdom! Let us attend.", "Wisdom. Let us be attentive.", "Σοφία. Ὀρθοί."),
  ),
  block(
    "come-let-us-worship",
    "choir",
    "fixed",
    pair(
      "O come, let us worship and fall down before Christ. O Son of God, who art risen from the dead, save us who sing to thee: Alleluia.",
      "Come, let us worship and bow down before Christ. Save us, O Son of God, who are risen from the dead, we who sing to you: Alleluia.",
    ),
    { scoreId: "come-let-us-worship" },
  ),
  block(
    "apolytikia",
    "choir",
    "variable",
    pair(
      "(Apolytikia of the day.)",
      "(Apolytikia of the day.)",
    ),
    { source: "dated-service" },
  ),
  block(
    "kontakion",
    "choir",
    "variable",
    pair("(Kontakion of the day.)", "(Kontakion of the day.)"),
    { source: "dated-service" },
  ),
  block(
    "trisagion",
    "choir",
    "fixed",
    pair(
      "Holy God, Holy Mighty, Holy Immortal, have mercy on us. (thrice)",
      "Holy God, Holy Mighty, Holy Immortal, have mercy on us. (three times)",
      "Ἅγιος ὁ Θεός, ἅγιος ἰσχυρός, ἅγιος ἀθάνατος, ἐλέησον ἡμᾶς.",
    ),
    { scoreId: "trisagion" },
  ),
  block(
    "trisagion-glory",
    "choir",
    "fixed",
    pair(
      "Glory to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages. Amen.",
      "Glory to the Father and the Son and the Holy Spirit, now and ever and to the ages of ages. Amen.",
      "Δόξα Πατρὶ καὶ Υἱῷ καὶ Ἁγίῳ Πνεύματι, νῦν καὶ ἀεὶ καὶ εἰς τοὺς αἰῶνας τῶν αἰώνων. Ἀμήν.",
    ),
  ),
  block(
    "trisagion-immortal",
    "choir",
    "fixed",
    pair(
      "Holy Immortal, have mercy on us.",
      "Holy Immortal, have mercy on us.",
      "Ἅγιος ἀθάνατος, ἐλέησον ἡμᾶς.",
    ),
  ),
  block(
    "dynamis",
    "deacon",
    "fixed",
    pair("Again, with strength.", "Again, with strength.", "Δύναμις."),
    { voice: "el" },
  ),
  block(
    "dynamis-people",
    "choir",
    "fixed",
    pair("Dynamis.", "Dynamis.", "Δύναμις."),
    { voice: "el" },
  ),
  block(
    "trisagion-final",
    "choir",
    "fixed",
    pair(
      "Holy God, Holy Mighty, Holy Immortal, have mercy on us.",
      "Holy God, Holy Mighty, Holy Immortal, have mercy on us.",
      "Ἅγιος ὁ Θεός, ἅγιος ἰσχυρός, ἅγιος ἀθάνατος, ἐλέησον ἡμᾶς.",
    ),
    { scoreId: "trisagion", voice: "el" },
  ),
  block(
    "prokeimenon",
    "reader",
    "variable",
    pair("(Prokeimenon of the day.)", "(Prokeimenon of the day.)"),
    { source: "dated-service" },
  ),
  block("wisdom-epistle", "deacon", "fixed", pair("Wisdom.", "Wisdom.", "Σοφία.")),
  block(
    "epistle",
    "reader",
    "variable",
    pair("(Epistle of the day.)", "(Epistle of the day.)"),
    { source: "dated-service" },
  ),
  block("peace-reader", "priest", "fixed", pair("Peace be to thee that readest.", "Peace be with you, the reader.")),
  block(
    "alleluia",
    "choir",
    "variable",
    pair("Alleluia, alleluia, alleluia.", "Alleluia, alleluia, alleluia.", "Ἀλληλούια."),
    { scoreId: "alleluia" },
  ),
  block(
    "gospel-intro",
    "deacon",
    "fixed",
    pair(
      "Wisdom! Attend! Let us hear the Holy Gospel.",
      "Wisdom. Arise. Let us hear the holy Gospel.",
    ),
  ),
  block(
    "gospel",
    "priest",
    "variable",
    pair("(Gospel of the day.)", "(Gospel of the day.)"),
    { source: "dated-service" },
  ),
  block("glory-to-thee-gospel", "people", "fixed", pair("Glory to thee, O Lord, glory to thee.", "Glory to you, O Lord, glory to you.", "Δόξα σοι, Κύριε, δόξα σοι.")),

  block(
    "fervent-intro",
    "deacon",
    "fixed",
    pair(
      "Let us all say with our whole soul, and with our whole mind, let us say:",
      "Let us all say with our whole soul, and with our whole mind, let us say:",
    ),
  ),
  block(
    "lord-have-mercy-fervent",
    "people",
    "fixed",
    pair(
      "Lord, have mercy. Lord, have mercy. Lord, have mercy.",
      "Lord, have mercy. Lord, have mercy. Lord, have mercy.",
      "Κύριε, ἐλέησον. Κύριε, ἐλέησον. Κύριε, ἐλέησον.",
    ),
  ),
  block(
    "faithful-again",
    "deacon",
    "fixed",
    pair(
      "As many as are of the Faithful, again and again, in peace let us pray to the Lord.",
      "As many as are of the faithful, again and again, in peace let us pray to the Lord.",
      "Ὅσοι πιστοί, ἔτι καὶ ἔτι ἐν εἰρήνῃ τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-faithful", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "doors-doors-later",
    "rubric",
    "fixed",
    pair(
      "(The Cherubic Hymn. The priest censes. Great Entrance.)",
      "(The Cherubic Hymn. The priest censes. Great Entrance.)",
    ),
  ),
  block(
    "cherubic",
    "choir",
    "fixed",
    pair(
      "Let us who mystically represent the Cherubim, and who sing the thrice-holy hymn to the life-creating Trinity, now lay aside all earthly care.",
      "We who mystically represent the Cherubim, and who sing the thrice-holy hymn to the life-giving Trinity, let us now lay aside every care of this life.",
      "Οἱ τὰ Χερουβεὶμ μυστικῶς εἰκονίζοντες...",
    ),
    { scoreId: "cherubic" },
  ),
  block(
    "great-entrance",
    "priest",
    "fixed",
    pair(
      "All of you, the Lord God remember in his kingdom, always, now and ever, and unto ages of ages.",
      "May the Lord God remember all of you in his kingdom, always, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-entrance", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),
  block(
    "cherubic-end",
    "choir",
    "fixed",
    pair(
      "That we may receive the King of all, who comes invisibly upborne by the angelic hosts. Alleluia, alleluia, alleluia.",
      "That we may receive the King of all, invisibly escorted by the angelic hosts. Alleluia, alleluia, alleluia.",
    ),
  ),
  block(
    "complete-prayer-1",
    "deacon",
    "fixed",
    pair(
      "Let us complete our prayer unto the Lord.",
      "Let us complete our prayer to the Lord.",
      "Πληρώσωμεν τὴν δέησιν ἡμῶν τῷ Κυρίῳ.",
    ),
  ),
  block("lord-have-mercy-complete-1", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "precious-gifts-1",
    "deacon",
    "fixed",
    pair(
      "For these holy Gifts now spread forth, let us pray to the Lord.",
      "For the precious Gifts here presented, let us pray to the Lord.",
      "Ὑπὲρ τῶν προτεθέντων τιμίων Δώρων, τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-complete-2", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "holy-house-2",
    "deacon",
    "fixed",
    pair(
      "For this holy temple, and for those who with faith, reverence, and fear of God enter therein, let us pray to the Lord.",
      "For this holy house and for those who enter it with faith, reverence, and the fear of God, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-complete-3", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "deliverance-2",
    "deacon",
    "fixed",
    pair(
      "That we may be delivered from all tribulation, wrath, danger, and necessity, let us pray to the Lord.",
      "That we may be delivered from all tribulation, wrath, danger, and necessity, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-complete-4", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "help-save-2",
    "deacon",
    "fixed",
    pair(
      "Help us; save us; have mercy on us; and keep us, O God, by thy grace.",
      "Help us, save us, have mercy on us, and keep us, O God, by your grace.",
    ),
  ),
  block("lord-have-mercy-complete-5", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "day-perfect-1",
    "deacon",
    "fixed",
    pair(
      "A day all-perfect, holy, peaceful, and sinless, let us beseech of the Lord.",
      "That the whole day may be perfect, holy, peaceful, and sinless, let us ask the Lord.",
      "Τὴν ἡμέραν πᾶσαν τελείαν, ἁγίαν, εἰρηνικὴν καὶ ἀναμάρτητον, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-1", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "angel-of-peace-1",
    "deacon",
    "fixed",
    pair(
      "An angel of peace, a faithful guide, a guardian of our souls and bodies, let us beseech of the Lord.",
      "For an angel of peace, a faithful guide, a guardian of our souls and bodies, let us ask the Lord.",
      "Ἄγγελον εἰρήνης, πιστὸν ὁδηγόν, φύλακα τῶν ψυχῶν καὶ τῶν σωμάτων ἡμῶν, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-2", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "pardon-1",
    "deacon",
    "fixed",
    pair(
      "The pardon and remission of our sins and transgressions, let us beseech of the Lord.",
      "For pardon and remission of our sins and transgressions, let us ask the Lord.",
      "Συγγνώμην καὶ ἄφεσιν τῶν ἁμαρτιῶν καὶ τῶν πλημμελημάτων ἡμῶν, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-3", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "profitable-1",
    "deacon",
    "fixed",
    pair(
      "All things which are profitable to our souls, and peace to the world, let us beseech of the Lord.",
      "For that which is good and beneficial for our souls, and for peace for the world, let us ask the Lord.",
      "Τὰ καλὰ καὶ συμφέροντα ταῖς ψυχαῖς ἡμῶν καὶ εἰρήνην τῷ κόσμῳ, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-4", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "residue-1",
    "deacon",
    "fixed",
    pair(
      "That we may pass the residue of our life in peace and penitence, let us beseech of the Lord.",
      "That we may complete the remaining time of our life in peace and repentance, let us ask the Lord.",
      "Τὸν ὑπόλοιπον χρόνον τῆς ζωῆς ἡμῶν ἐν εἰρήνῃ καὶ μετανοίᾳ ἐκτελέσαι, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-5", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "christian-end-1",
    "deacon",
    "fixed",
    pair(
      "A Christian ending to our life, painless, blameless, peaceful, and a good defense before the dread judgment seat of Christ, let us beseech of the Lord.",
      "And let us ask for a Christian end to our life, peaceful, without shame and suffering, and for a good defense before the awesome judgment seat of Christ.",
      "Χριστιανὰ τὰ τέλη τῆς ζωῆς ἡμῶν, ἀνώδυνα, ἀνεπαίσχυντα, εἰρηνικά, καὶ καλὴν ἀπολογίαν τὴν ἐπὶ τοῦ φοβεροῦ βήματος τοῦ Χριστοῦ, αἰτησώμεθα.",
    ),
  ),
  block("grant-this-6", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "theotokos-commend-2",
    "deacon",
    "fixed",
    pair(
      "Calling to remembrance our most holy, most pure, most blessed and glorious Lady Theotokos and ever-virgin Mary, with all the Saints, let us commend ourselves and each other, and all our life unto Christ our God.",
      "Calling to remembrance our most holy, pure, blessed, and glorious Lady, the Theotokos and ever-virgin Mary, with all the saints, let us commend ourselves and one another and our whole life to Christ our God.",
    ),
  ),
  block("to-thee-o-lord-2", "people", "fixed", pair("To thee, O Lord.", "To you, O Lord.", "Σοί, Κύριε.")),
  block(
    "exclamation-offering",
    "priest",
    "fixed",
    pair(
      "Through the compassions of thine only-begotten Son, with whom thou art blessed, together with thine all-holy, good, and life-creating Spirit, now and ever, and unto ages of ages.",
      "Through the mercies of your only-begotten Son, with whom you are blessed, together with your all-holy, good, and life-creating Spirit, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-offering", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),
  block("peace-all-1", "priest", "fixed", pair("Peace be with you all.", "Peace be with you all.", "Εἰρήνη πᾶσι.")),
  block("and-with-thy-spirit-2", "people", "fixed", pair("And with thy spirit.", "And with your spirit.", "Καὶ τῷ πνεύματί σου.")),
  block(
    "love-one-another",
    "deacon",
    "fixed",
    pair(
      "Let us love one another, that with one mind we may confess:",
      "Let us love one another, that with one mind we may confess:",
      "Ἀγαπήσωμεν ἀλλήλους, ἵνα ἐν ὁμονοίᾳ ὁμολογήσωμεν.",
    ),
  ),
  block(
    "trinity-one-essence",
    "choir",
    "fixed",
    pair(
      "Father, Son, and Holy Spirit, the Trinity one in essence and undivided.",
      "Father, Son, and Holy Spirit, the Trinity, one in essence and undivided.",
      "Πατέρα, Υἱὸν καὶ Ἅγιον Πνεῦμα, Τριάδα ὁμοούσιον καὶ ἀχώριστον.",
    ),
  ),
  block(
    "creed-intro",
    "deacon",
    "fixed",
    pair("The Doors! The Doors! In wisdom let us attend.", "The doors, the doors. In wisdom, let us be attentive."),
  ),
  block(
    "creed",
    "people",
    "fixed",
    pair(
      "I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible. And in one Lord Jesus Christ, the Son of God, the only-begotten, begotten of the Father before all worlds; Light of Light; very God of very God; begotten, not made; of one essence with the Father, by whom all things were made. Who for us men and for our salvation came down from heaven, and was incarnate of the Holy Spirit and the Virgin Mary, and was made man. And was crucified also for us under Pontius Pilate, and suffered, and was buried. And the third day he rose again, according to the Scriptures, and ascended into heaven, and sitteth at the right hand of the Father. And he shall come again with glory to judge the living and the dead, whose kingdom shall have no end. And I believe in the Holy Spirit, the Lord, the Giver of Life, who proceedeth from the Father; who with the Father and the Son together is worshipped and glorified; who spake by the Prophets. And I believe in One Holy, Catholic, and Apostolic Church. I acknowledge one baptism for the remission of sins. I look for the resurrection of the dead, and the life of the world to come. Amen.",
      "I believe in one God, the Father Almighty, Creator of heaven and earth, and of all things visible and invisible. And in one Lord Jesus Christ, the only-begotten Son of God, begotten of the Father before all ages; Light of Light, true God of true God, begotten, not created, of one essence with the Father, through whom all things were made. Who for us and for our salvation came down from heaven and was incarnate of the Holy Spirit and the Virgin Mary and became man. He was crucified for us under Pontius Pilate, and suffered and was buried. And on the third day he rose again, according to the Scriptures, and ascended into heaven, and is seated at the right hand of the Father. And he will come again with glory to judge the living and the dead. His kingdom shall have no end. And in the Holy Spirit, the Lord, the Creator of life, who proceeds from the Father, who together with the Father and the Son is worshiped and glorified, who spoke through the prophets. In one, holy, catholic, and apostolic Church. I confess one baptism for the forgiveness of sins. I look for the resurrection of the dead, and the life of the age to come. Amen.",
    ),
  ),
  block(
    "anaphora-let-us-stand",
    "deacon",
    "fixed",
    pair("Let us stand aright; let us stand with fear; let us attend, that we may offer the Holy Oblation in peace.", "Let us stand well. Let us stand with fear. Let us be attentive, that we may present the holy offering in peace."),
  ),
  block(
    "mercy-of-peace",
    "people",
    "fixed",
    pair("A mercy of peace, a sacrifice of praise.", "A mercy of peace, a sacrifice of praise.", "Ἔλεον εἰρήνης, θυσίαν αἰνέσεως."),
  ),
  block(
    "anaphora-dialogue",
    "priest",
    "fixed",
    pair(
      "The grace of our Lord Jesus Christ, and the love of God the Father, and the communion of the Holy Spirit, be with you all.",
      "The grace of our Lord Jesus Christ, and the love of God the Father, and the communion of the Holy Spirit be with you all.",
    ),
  ),
  block("and-with-thy-spirit", "people", "fixed", pair("And with thy spirit.", "And with your spirit.", "Καὶ τῷ πνεύματί σου.")),
  block("lift-up-hearts", "priest", "fixed", pair("Let us lift up our hearts.", "Let us lift up our hearts.")),
  block("we-lift-them-up", "people", "fixed", pair("We lift them up unto the Lord.", "We lift them up to the Lord.", "Ἔχομεν πρὸς τὸν Κύριον.")),
  block("let-us-give-thanks", "priest", "fixed", pair("Let us give thanks unto the Lord.", "Let us give thanks to the Lord.")),
  block(
    "it-is-meet",
    "people",
    "fixed",
    pair(
      "It is meet and right to worship the Father, and the Son, and the Holy Spirit: the Trinity, one in essence, and undivided.",
      "It is proper and right to worship the Father and the Son and the Holy Spirit, the Trinity, one in essence and undivided.",
      "Ἄξιον καὶ δίκαιόν ἐστι προσκυνεῖν Πατέρα, Υἱὸν καὶ Ἅγιον Πνεῦμα, Τριάδα ὁμοούσιον καὶ ἀχώριστον.",
    ),
  ),
  block(
    "sanctus",
    "people",
    "fixed",
    pair(
      "Holy, Holy, Holy, Lord of Sabaoth; heaven and earth are full of thy glory. Hosanna in the highest. Blessed is he that cometh in the name of the Lord. Hosanna in the highest.",
      "Holy, holy, holy, Lord Sabaoth, heaven and earth are filled with your glory. Hosanna in the highest. Blessed is he who comes in the name of the Lord. Hosanna in the highest.",
      "Ἅγιος, ἅγιος, ἅγιος, Κύριος Σαβαώθ· πλήρης ὁ οὐρανὸς καὶ ἡ γῆ τῆς δόξης σου. Ὡσαννὰ ἐν τοῖς ὑψίστοις· εὐλογημένος ὁ ἐρχόμενος ἐν ὀνόματι Κυρίου. Ὡσαννὰ ἐν τοῖς ὑψίστοις.",
    ),
  ),
  block(
    "institution-rubric",
    "rubric",
    "fixed",
    pair(
      "(The priest recites the words of institution and the epiclesis. The people respond Amen.)",
      "(The priest recites the words of institution and the epiclesis. The people respond Amen.)",
    ),
  ),
  block(
    "megalynarion",
    "choir",
    "variable",
    pair(
      "It is truly meet to bless thee, O Theotokos, ever-blessed and most blameless, and Mother of our God. More honorable than the Cherubim, and more glorious beyond compare than the Seraphim, without corruption thou gavest birth to God the Word: true Theotokos, we magnify thee.",
      "It is truly right to bless you, Theotokos, ever blessed, most pure, and Mother of our God. More honorable than the Cherubim, and beyond compare more glorious than the Seraphim, without corruption you gave birth to God the Word. We magnify you, the true Theotokos.",
    ),
    { scoreId: "axion-estin" },
  ),
  block(
    "all-saints-again",
    "deacon",
    "fixed",
    pair(
      "Calling to remembrance all the Saints, again and again, in peace let us pray to the Lord.",
      "Having remembered all the saints, again and again in peace let us pray to the Lord.",
      "Πάντων τῶν ἁγίων μνημονεύσαντες, ἔτι καὶ ἔτι ἐν εἰρήνῃ τοῦ Κυρίου δεηθῶμεν.",
    ),
  ),
  block("lord-have-mercy-complete-6", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "precious-gifts-2",
    "deacon",
    "fixed",
    pair(
      "For the precious Gifts which have been offered and sanctified, let us pray to the Lord.",
      "For the precious Gifts here presented and consecrated, let us pray to the Lord.",
    ),
  ),
  block("lord-have-mercy-complete-7", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "help-save-3",
    "deacon",
    "fixed",
    pair(
      "Help us; save us; have mercy on us; and keep us, O God, by thy grace.",
      "Help us, save us, have mercy on us, and keep us, O God, by your grace.",
    ),
  ),
  block("lord-have-mercy-complete-8", "people", "fixed", pair("Lord, have mercy.", "Lord, have mercy.", "Κύριε, ἐλέησον.")),
  block(
    "day-perfect-2",
    "deacon",
    "fixed",
    pair(
      "A day all-perfect, holy, peaceful, and sinless, let us beseech of the Lord.",
      "That the whole day may be perfect, holy, peaceful, and sinless, let us ask the Lord.",
      "Τὴν ἡμέραν πᾶσαν τελείαν, ἁγίαν, εἰρηνικὴν καὶ ἀναμάρτητον, παρὰ τοῦ Κυρίου αἰτησώμεθα.",
    ),
  ),
  block("grant-this-7", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "angel-of-peace-2",
    "deacon",
    "fixed",
    pair(
      "An angel of peace, a faithful guide, a guardian of our souls and bodies, let us beseech of the Lord.",
      "For an angel of peace, a faithful guide, a guardian of our souls and bodies, let us ask the Lord.",
    ),
  ),
  block("grant-this-8", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "pardon-2",
    "deacon",
    "fixed",
    pair(
      "The pardon and remission of our sins and transgressions, let us beseech of the Lord.",
      "For pardon and remission of our sins and transgressions, let us ask the Lord.",
    ),
  ),
  block("grant-this-9", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "profitable-2",
    "deacon",
    "fixed",
    pair(
      "All things which are profitable to our souls, and peace to the world, let us beseech of the Lord.",
      "For that which is good and beneficial for our souls, and for peace for the world, let us ask the Lord.",
    ),
  ),
  block("grant-this-10", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "residue-2",
    "deacon",
    "fixed",
    pair(
      "That we may pass the residue of our life in peace and penitence, let us beseech of the Lord.",
      "That we may complete the remaining time of our life in peace and repentance, let us ask the Lord.",
    ),
  ),
  block("grant-this-11", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "christian-end-2",
    "deacon",
    "fixed",
    pair(
      "A Christian ending to our life, painless, blameless, peaceful, and a good defense before the dread judgment seat of Christ, let us beseech of the Lord.",
      "And let us ask for a Christian end to our life, peaceful, without shame and suffering, and for a good defense before the awesome judgment seat of Christ.",
    ),
  ),
  block("grant-this-12", "people", "fixed", pair("Grant it, O Lord.", "Grant this, O Lord.", "Παράσχου, Κύριε.")),
  block(
    "unity-of-faith",
    "deacon",
    "fixed",
    pair(
      "Having asked for the unity of the Faith, and the communion of the Holy Spirit, let us commend ourselves, and each other, and all our life unto Christ our God.",
      "Having asked for the unity of the faith and for the communion of the Holy Spirit, let us commend ourselves and one another and our whole life to Christ our God.",
    ),
  ),
  block("to-thee-o-lord-3", "people", "fixed", pair("To thee, O Lord.", "To you, O Lord.", "Σοί, Κύριε.")),
  block(
    "our-father-intro",
    "priest",
    "fixed",
    pair("And make us worthy, O Master, that with boldness and without condemnation we may dare to call on thee, the heavenly God, as Father, and to say:", "And make us worthy, Master, with boldness and without condemnation to dare call you, the heavenly God, Father, and to say:"),
  ),
  block(
    "our-father",
    "people",
    "fixed",
    pair(
      "Our Father, who art in heaven, hallowed be thy name. Thy kingdom come. Thy will be done, on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil.",
      "Our Father in heaven, hallowed be your name. Your kingdom come. Your will be done, on earth as it is in heaven. Give us today our daily bread, and forgive us our trespasses, as we forgive those who trespass against us, and lead us not into temptation, but deliver us from evil.",
      "Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, ἁγιασθήτω τὸ ὄνομά σου· ἐλθέτω ἡ βασιλεία σου· γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ τῆς γῆς. Τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον· καὶ ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν, ὡς καὶ ἡμεῖς ἀφίεμεν τοῖς ὀφειλέταις ἡμῶν· καὶ μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν, ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ.",
    ),
    { voice: "en" },
  ),
  block(
    "our-father-greek",
    "people",
    "fixed",
    pair(
      "Our Father, who art in heaven, hallowed be thy name. Thy kingdom come. Thy will be done, on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil.",
      "Our Father in heaven, hallowed be your name. Your kingdom come. Your will be done, on earth as it is in heaven. Give us today our daily bread, and forgive us our trespasses, as we forgive those who trespass against us, and lead us not into temptation, but deliver us from evil.",
      "Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, ἁγιασθήτω τὸ ὄνομά σου· ἐλθέτω ἡ βασιλεία σου· γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ τῆς γῆς. Τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον· καὶ ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν, ὡς καὶ ἡμεῖς ἀφίεμεν τοῖς ὀφειλέταις ἡμῶν· καὶ μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν, ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ.",
    ),
    { voice: "el" },
  ),
  block(
    "kingdom-doxology",
    "priest",
    "fixed",
    pair(
      "For thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and unto ages of ages.",
      "For yours is the kingdom and the power and the glory, of the Father and of the Son and of the Holy Spirit, now and ever and to the ages of ages.",
    ),
  ),
  block("amen-father", "people", "fixed", pair("Amen.", "Amen.", "Ἀμήν.")),
  block(
    "holy-things",
    "priest",
    "fixed",
    pair("Holy things are for the holy.", "The holy gifts for the holy people of God.", "Τὰ ἅγια τοῖς ἁγίοις."),
  ),
  block(
    "one-is-holy",
    "people",
    "fixed",
    pair(
      "One is holy. One is the Lord, Jesus Christ, to the glory of God the Father. Amen.",
      "One is holy, one is Lord, Jesus Christ, to the glory of God the Father. Amen.",
      "Εἷς ἅγιος, εἷς Κύριος, Ἰησοῦς Χριστός, εἰς δόξαν Θεοῦ Πατρός. Ἀμήν.",
    ),
  ),
  block(
    "communion-hymn",
    "choir",
    "variable",
    pair("(Koinonikon of the day. Alleluia.)", "(Communion hymn of the day. Alleluia.)"),
    { source: "dated-service", scoreId: "koinonikon" },
  ),
  block(
    "communion-invitation",
    "priest",
    "fixed",
    pair(
      "With fear of God, and with faith and love, draw near.",
      "With the fear of God, faith, and love, draw near.",
    ),
  ),
  block(
    "blessed-is-he",
    "people",
    "fixed",
    pair(
      "Blessed is he that cometh in the name of the Lord. God is the Lord and hath revealed himself unto us.",
      "Blessed is he who comes in the name of the Lord. God is the Lord and has revealed himself to us.",
      "Εὐλογημένος ὁ ἐρχόμενος ἐν ὀνόματι Κυρίου. Θεὸς Κύριος καὶ ἐπέφανεν ἡμῖν.",
    ),
  ),
  block(
    "we-have-seen",
    "people",
    "fixed",
    pair(
      "We have seen the true Light. We have received the heavenly Spirit. We have found the true Faith, worshipping the undivided Trinity: who hath saved us.",
      "We have seen the true light. We have received the heavenly Spirit. We have found the true faith, worshiping the undivided Trinity, who has saved us.",
      "Εἴδομεν τὸ φῶς τὸ ἀληθινόν, ἐλάβομεν Πνεῦμα ἐπουράνιον, εὕρομεν πίστιν ἀληθῆ, προσκυνοῦντες Τριάδα ἀδιαίρετον· αὕτη γὰρ ἡμᾶς ἔσωσεν.",
    ),
  ),
  block(
    "ambo-prayer-rubric",
    "rubric",
    "fixed",
    pair("(Prayer behind the ambo. Dismissal.)", "(Prayer behind the ambo. Dismissal.)"),
  ),
  block(
    "dismissal",
    "priest",
    "variable",
    pair(
      "May he who rose from the dead, Christ our true God, through the prayers of his most pure Mother; of the holy, glorious, and all-laudable Apostles; of our father among the saints, John Chrysostom, Archbishop of Constantinople; of the holy and righteous Ancestors of God, Joachim and Anna; and of all the saints: have mercy on us and save us, for he is good and loveth mankind.",
      "May he who rose from the dead, Christ our true God, through the prayers of his most pure Mother; of the holy, glorious, and all-praised apostles; of our father among the saints John Chrysostom, archbishop of Constantinople; of the holy and righteous ancestors of God Joachim and Anna; and of all the saints, have mercy on us and save us, as a good God who loves mankind.",
    ),
    { source: "dated-service" },
  ),
  block(
    "amen-end",
    "people",
    "fixed",
    pair("Amen.", "Amen.", "Ἀμήν."),
  ),
];
