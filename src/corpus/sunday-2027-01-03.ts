import { block, pair } from "./blocks";
import type { Block } from "../model/types";

/**
 * Sunday 3 January 2027 is the Sunday before Theophany, Tone 6 / Mode pl. 2.
 * GOA Sunday practice uses the Third Antiphon verses, not the Beatitudes.
 * Variable hymns stay English at this parish. Hapgood covers the resurrection
 * apolytikion and the Tone 6 prokeimenon. Forefeast texts are original English
 * from the Greek, not a DCS or Menaion translation.
 */
export const sundayBeforeTheophany2027Variables: Block[] = [
  block(
    "antiphon-3",
    "choir",
    "variable",
    pair(
      "Third Antiphon, Tone 6. Verse: This is the day which the Lord hath made; we will rejoice and be glad in it. The Angelic Powers were in thy sepulchre, and the guards became as dead men, and Mary stood by the tomb seeking thy most pure body. Thou didst despoil Hell, yet wert not tempted thereby; thou who art the bestower of life didst come to meet the Woman. Glory to thee, O Lord, who didst rise again from the dead. Verse: Let the heaven and earth praise him. The Angelic Powers were in thy sepulchre...",
      "Third Antiphon, Mode pl. 2. Verse: This is the day which the Lord has made; let us rejoice and be glad in it. The angelic powers were at your tomb, and the guards became as dead men, and Mary stood by the tomb seeking your most pure body. You despoiled Hell, yet were not tempted by it; you who are the bestower of life came to meet the woman. Glory to you, O Lord, who rose again from the dead. Verse: Let heaven and earth praise him. The angelic powers were at your tomb...",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "apolytikia",
    "choir",
    "variable",
    pair(
      "The Angelic Powers were in thy sepulchre, and the guards became as dead men, and Mary stood by the tomb seeking thy most pure body. Thou didst despoil Hell, yet wert not tempted thereby; thou who art the bestower of life didst come to meet the Woman. Glory to thee, O Lord, who didst rise again from the dead. Then, of the Forefeast: Make ready, O Zebulun, and prepare thyself, O Naphtali. O river Jordan, stand still, and receive with leaping the Master who cometh to be baptized. Rejoice, O Adam, with the first Mother; hide not yourselves as of old in Paradise; for seeing you naked he hath appeared, that he may clothe you with the first robe. Christ hath appeared, willing to renew all creation.",
      "The angelic powers were at your tomb, and the guards became as dead men, and Mary stood by the tomb seeking your most pure body. You despoiled Hell, yet were not tempted by it; you who are the bestower of life came to meet the woman. Glory to you, O Lord, who rose again from the dead. Then, of the Forefeast: Make ready, O Zebulun, and prepare yourself, O Naphtali. O river Jordan, stand still, and receive with leaping the Master who comes to be baptized. Rejoice, O Adam, with the first Mother; hide not yourselves as of old in Paradise; for seeing you naked he has appeared, that he may clothe you with the first robe. Christ has appeared, willing to renew all creation.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "kontakion",
    "choir",
    "variable",
    pair(
      "Kontakion of the Forefeast, Tone 4. Today the Lord, being come unto the streams of Jordan, crieth unto John: Be not afraid to baptize me; for I am come to save Adam the first-formed.",
      "Kontakion of the Forefeast, Mode 4. Today the Lord, being come to the streams of Jordan, cries to John: Be not afraid to baptize me; for I have come to save Adam the first-formed.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "prokeimenon",
    "reader",
    "variable",
    pair(
      "Prokeimenon, Tone 6: O Lord, save thy people, and bless thine inheritance. Verse: Unto thee will I cry, O Lord my strength; keep thou not silence toward me.",
      "Prokeimenon, Mode pl. 2: O Lord, save your people, and bless your inheritance. Verse: To you will I cry, O Lord my strength; keep not silence toward me.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "epistle",
    "reader",
    "variable",
    pair(
      "The reading from the Second Epistle of Saint Paul to Timothy (4:5–8). My child Timothy: Be watchful in all things, endure afflictions, do the work of an evangelist, fulfill thy ministry. For I am now ready to be offered, and the time of my departure is at hand. I have fought a good fight, I have finished my course, I have kept the faith. Henceforth there is laid up for me a crown of righteousness, which the Lord, the righteous judge, shall give me at that day: and not to me only, but unto all them also that love his appearing.",
      "The reading from the Second Letter of Saint Paul to Timothy (4:5–8). My child Timothy: Be watchful in all things, endure hardship, do the work of an evangelist, fulfill your ministry. For I am already being poured out as a drink offering, and the time of my departure is at hand. I have fought the good fight, I have finished the race, I have kept the faith. Finally, there is laid up for me the crown of righteousness, which the Lord, the righteous Judge, will give to me on that Day, and not to me only but also to all who have loved his appearing.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "gospel",
    "priest",
    "variable",
    pair(
      "The reading from the Holy Gospel according to Mark (1:1–8). The beginning of the Gospel of Jesus Christ, the Son of God. As it is written in the Prophets: Behold, I send my messenger before thy face, which shall prepare thy way before thee. The voice of one crying in the wilderness: Prepare ye the way of the Lord, make his paths straight. John did baptize in the wilderness, and preach the baptism of repentance for the remission of sins. And there went out unto him all the land of Judaea, and they of Jerusalem, and were all baptized of him in the river of Jordan, confessing their sins. And John was clothed with camel's hair, and with a girdle of a skin about his loins; and he did eat locusts and wild honey; and preached, saying: There cometh one mightier than I after me, the latchet of whose shoes I am not worthy to stoop down and unloose. I indeed have baptized you with water: but he shall baptize you with the Holy Ghost.",
      "The reading from the Holy Gospel according to Mark (1:1–8). The beginning of the gospel of Jesus Christ, the Son of God. As it is written in the Prophets: Behold, I send my messenger before your face, who will prepare your way before you. The voice of one crying in the wilderness: Prepare the way of the Lord; make his paths straight. John came baptizing in the wilderness and preaching a baptism of repentance for the remission of sins. And all the land of Judea, and those from Jerusalem, went out to him and were all baptized by him in the Jordan River, confessing their sins. Now John was clothed with camel's hair and with a leather belt around his waist, and he ate locusts and wild honey. And he preached, saying: There comes one after me who is mightier than I, whose sandal strap I am not worthy to stoop down and loose. I baptized you with water, but he will baptize you with the Holy Spirit.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
  block(
    "communion-hymn",
    "choir",
    "variable",
    pair(
      "Praise the Lord from the heavens. Alleluia.",
      "Praise the Lord from the heavens. Alleluia.",
    ),
    { source: "sunday-before-theophany-2027", scoreId: "koinonikon", voice: "en" },
  ),
  block(
    "dismissal",
    "priest",
    "variable",
    pair(
      "May he who rose from the dead, Christ our true God, through the prayers of his most pure Mother; of the holy, glorious, and all-laudable Apostles; of our father among the saints, John Chrysostom, Archbishop of Constantinople; of the holy Prophet, Forerunner, and Baptist John; of the holy and righteous Ancestors of God, Joachim and Anna; and of all the saints: have mercy on us and save us, for he is good and loveth mankind.",
      "May he who rose from the dead, Christ our true God, through the prayers of his most pure Mother; of the holy, glorious, and all-praised apostles; of our father among the saints John Chrysostom, archbishop of Constantinople; of the holy Prophet, Forerunner, and Baptist John; of the holy and righteous ancestors of God Joachim and Anna; and of all the saints, have mercy on us and save us, as a good God who loves mankind.",
    ),
    { source: "sunday-before-theophany-2027", voice: "en" },
  ),
];
