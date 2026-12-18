(() => {
const __nsProjects = (window.Sened = window.Sened || {});
/* ==========================================================================
     projects.js — the portfolio content model (bilingual).
     One entry per exhibition / project / street series. The home grid and the
     project pages are rendered straight from this file, so adding a project
     is a data change, not a markup change.
     ========================================================================== */

/**
   * Image record helper.
   * @param {string} slug  file name in assets/img (and assets/img/thumbs)
   * @param {{en: string, he: string}} caption
   * @param {{en: string, he: string}} alt
   */
const img = (slug, caption, alt) => ({ slug, caption, alt });

const projects = [
    /* -------------------------------------------------------------------- */
    {
      id: "canaanite-pop",
      year: 2015,
      type: "exhibition",
      featured: true,
      title: { en: "Canaanite Pop", he: "פופ כנעני" },
      subtitle: {
        en: "Works from 1999 to 2015",
        he: "עבודות מ-1999 עד 2015",
      },
      place: {
        en: "Beit Uri & Rami Nehushtan Museum, Kibbutz Ashdot Ya'akov",
        he: "מוזיאון בית אורי ורמי נחושתן, אשדות יעקב",
      },
      role: { en: "Solo exhibition", he: "תערוכת יחיד" },
      summary: {
        en: "Sixteen years of street work walked into a kibbutz museum — the first solo exhibition by a street artist in an Israeli museum.",
        he: "שש עשרה שנות עבודה ברחוב נכנסו למוזיאון בקיבוץ — תערוכת היחיד הראשונה של אמן רחוב במוזיאון בישראל.",
      },
      body: {
        en: [
          "Paintings, stencils, salvaged iron and a computer monitor were gathered from the street, the rooftop studio and the storerooms into one survey, curated by Michael Jacobson. A catalog-book accompanied the show with essays by Hagi Kenan and Baruch Blich.",
          "The Kufsonim arrive as superheroes, pirates, animals and cripples — figures with their shortcomings left visible, which is exactly where the humour and the intimacy live. The small scale forces the viewer to come closer, and the conversation changes.",
          "Nothing in the exhibition pretends to be bigger than it is. The architecture is still there in every piece: a grid, a section, a tiny environment you could almost stand inside.",
        ],
        he: [
          "ציורים, שבלונות, ברזל שניצל ומסך מחשב נאספו מהרחוב, מהסטודיו על הגג ומהמחסנים לתערוכה אחת מקיפה, באצירת מיכאל יעקובסון. לתערוכה התלווה ספר-קטלוג עם מאמרים מאת חגי כנען וברוך בליך.",
          "הקופסונים מגיעים כגיבורי-על, פיראטים, בעלי חיים ובעלי מוגבלויות — דמויות שהחסר שלהן נשאר חשוף, וזה בדיוק המקום שבו חיים ההומור והאינטימיות. הקנה המידה הקטן מכריח את הצופה להתקרב — והשיחה משתנה.",
          "שום דבר בתערוכה לא מעמיד פנים שהוא גדול יותר ממה שהוא. האדריכלות עדיין שם בכל עבודה: רשת, חתך, סביבה קטנה שכמעט אפשר להיכנס אליה.",
        ],
      },
      cover: "mixed-media-iron",
      images: [
        img(
          "mixed-media-iron",
          {
            en: "Untitled, mixed media on iron — the readymade part of the work is never hidden",
            he: "ללא כותרת, טכניקה מעורבת על ברזל — החלק המוכן של העבודה לא מוסתר לעולם",
          },
          {
            en: "Sculptural work by Adi Sened made of painted metal parts",
            he: "עבודת פיסול של עדי סנד מחלקי מתכת מצוירים",
          }
        ),
        img(
          "mixed-media-monitor",
          {
            en: "Untitled, mixed media on a computer screen — the street projected back into the room",
            he: "ללא כותרת, טכניקה מעורבת על גבי צג מחשב — הרחוב מוקרן חזרה אל תוך החדר",
          },
          {
            en: "An old computer monitor painted over with Adi Sened's figures",
            he: "מסך מחשב ישן שצויר עליו בדמויות של עדי סנד",
          }
        ),
        img(
          "kufsonim-classic",
          {
            en: "KufStreet Art × Architecture — the wall says it in words",
            he: "קופסטריט ארט × אדריכלות — הקיר אומר את זה במילים",
          },
          {
            en: "Small box-shaped graffiti figures painted on a wall in Tel Aviv",
            he: "דמויות גרפיטי קטנות בצורת קופסה מצוירות על קיר בתל אביב",
          }
        ),
        img(
          "old-kufson",
          {
            en: "An early Kufson — the first stencil generation, already faded",
            he: "קופסון מוקדם — הדור הראשון של השבלונות, כבר דהוי",
          },
          {
            en: "An old faded stencil of a box-shaped figure",
            he: "שבלונה ישנה ודהויה של דמות בצורת קופסה",
          }
        ),
        img(
          "old-kufson-chelnov",
          {
            en: "Early Kufsonim on Chelnov Street, kept for the record",
            he: "קופסונים מוקדמים ברחוב צ'לנוב, נשמרים לתיעוד",
          },
          {
            en: "Two early box figures stencilled on a wall",
            he: "שתי דמויות קופסה מוקדמות בשבלונה על קיר",
          }
        ),
        img(
          "skull-shlabim",
          {
            en: "A skull on Shlabim Street, fading together with the wall",
            he: "גולגולת ברחוב שלבים, דוהה יחד עם הקיר",
          },
          {
            en: "A skull drawn from square shapes on a wall",
            he: "גולגולת מצוירת מצורות ריבועיות על קיר",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "inside-job",
      year: 2011,
      type: "exhibition",
      featured: true,
      title: { en: "Inside Job", he: "בפנים" },
      subtitle: {
        en: "Street art in Tel Aviv",
        he: "אמנות רחוב בתל אביב",
      },
      place: {
        en: "Helena Rubinstein Pavilion, Tel Aviv Museum of Art",
        he: "ביתן הלנה רובינשטיין, מוזיאון תל אביב לאמנות",
      },
      role: { en: "Group exhibition", he: "תערוכה קבוצתית" },
      summary: {
        en: "Eight street artists were let into the museum with five months to make the walls theirs — and the walls were painted over at the end.",
        he: "שמונה אמני רחוב הוכנסו למוזיאון עם חמישה חודשים להפוך את הקירות לשל עצמם — ובסוף הם נצבעו מחדש.",
      },
      body: {
        en: [
          "Curated by Tali Lanir, Inside Job was the moment the first generation of Tel Aviv street art stood inside the museum with its clothes still dirty. Sened was the only artist who refused a defined wall: he worked in the corners, on the stairwell, and set an old screen on a cistern at the top of the stairs projecting photographs of his work from the street.",
          "The murals were erased when the show ended. That is part of the nature of the thing — the street keeps nothing, and the photograph keeps everything.",
          "With Klone, Know Hope, Foma, Yochai Matos, Zero Cents, Ame72 and Broken Fingaz.",
        ],
        he: [
          "באצירת טלי לניר, ״בפנים״ הייתה הרגע שבו הדור הראשון של אמנות הרחוב התל אביבית עמד בתוך המוזיאון כשהבגדים עדיין מלוכלכים. סנד היה האמן היחיד שסירב לקיר מוגדר: הוא עבד בפינות, על גרם המדרגות, והציב במעלה המדרגות מסך ישן על ניאגרה הפוכה, שמקרין צילומים של עבודותיו מהרחוב.",
          "כשהתערוכה הסתיימה, ציורי הקיר נמחקו. זה חלק מטבעו של הדבר — הרחוב לא שומר כלום, והתמונה שומרת הכל.",
          "יחד עם קלון, נו הופ, פומה, יוחאי מטוס, זירו סנטס, AME72 וברוקן פינגאז.",
        ],
      },
      cover: "inside-job-01",
      images: [
        img(
          "inside-job-01",
          {
            en: "Installation view, Helena Rubinstein Pavilion, 2011",
            he: "מראה תצוגה, ביתן הלנה רובינשטיין, 2011",
          },
          {
            en: "Adi Sened's work inside the Helena Rubinstein Pavilion exhibition",
            he: "עבודה של עדי סנד בתוך תערוכת ביתן הלנה רובינשטיין",
          }
        ),
        img(
          "inside-job-02",
          {
            en: "Sened's corner of the pavilion — small work, given the whole museum around it",
            he: "הפינה של סנד בביתן — עבודה קטנה, עם מוזיאון שלם סביבה",
          },
          {
            en: "Small painted figures displayed inside a museum hall",
            he: "דמויות קטנות ומצוירות המוצגות בתוך אולם מוזיאון",
          }
        ),
        img(
          "balfour-street",
          {
            en: "Balfour Street — the same year, back outside where the work usually lives",
            he: "רחוב בלפור — באותה שנה, שוב בחוץ שבו העבודה חיה בדרך כלל",
          },
          {
            en: "Graffiti by Adi Sened on a wall on Balfour Street, Tel Aviv",
            he: "גרפיטי של עדי סנד על קיר ברחוב בלפור, תל אביב",
          }
        ),
        img(
          "yehuda-halevi-01",
          {
            en: "Yehuda HaLevi Street",
            he: "רחוב יהודה הלוי",
          },
          {
            en: "Graffiti figures on Yehuda HaLevi Street, Tel Aviv",
            he: "דמויות גרפיטי ברחוב יהודה הלוי, תל אביב",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "this-is-not-a-pop-up",
      year: 2024,
      type: "exhibition",
      featured: true,
      title: { en: "This Is Not A Pop Up", he: "זה לא פופ אפ" },
      subtitle: {
        en: "A street exhibition",
        he: "תערוכת רחוב",
      },
      place: {
        en: "HaShuk Street, Tel Aviv",
        he: "רחוב השוק, תל אביב",
      },
      role: { en: "Exhibition", he: "תערוכה" },
      summary: {
        en: "Small works made in the open, in the market's own rhythm, where passers-by decide what stays.",
        he: "עבודות קטנות באוויר הפתוח, בקצב של השוק עצמו, שם עוברי האורח הם שמחליטים מה נשאר.",
      },
      body: {
        en: [
          "The title is the argument: this is not a temporary shop, it is an exhibition that happens to be outdoors and happen to be made of things that can be carried home. The street is the gallery, the crates are the plinths, and the audience keeps walking through the middle of the show.",
          "Sened's part stays true to the rest of the work: small, square, funny in a dry way, and placed exactly where the wall asked for it.",
        ],
        he: [
          "הכותרת היא הטיעון: זו לא חנות זמנית, זו תערוכה שקרה לה להיות בחוץ ועשויה מדברים שאפשר לקחת הביתה. הרחוב הוא הגלריה, הארגזים הם כן הפסל, והקהל ממשיך ללכת באמצע התצוגה.",
          "החלק של סנד נשאר נאמן לשאר העבודה: קטן, מרובע, מצחיק בצורה יבשה, וממוקם בדיוק במקום שבו הקיר ביקש אותו.",
        ],
      },
      cover: "this-is-not-a-pop-up-2024",
      images: [
        img(
          "this-is-not-a-pop-up-2024",
          {
            en: "Adi Sened at the exhibition, HaShuk Street, August 2024",
            he: "עדי סנד בתערוכה, רחוב השוק, אוגוסט 2024",
          },
          {
            en: "The artist standing at the This Is Not A Pop Up street exhibition",
            he: "האמן עומד בתערוכת הרחוב ״זה לא פופ אפ״",
          }
        ),
        img(
          "chelnov-street",
          {
            en: "Recent street work, Chelnov Street",
            he: "עבודת רחוב עדכנית, רחוב צ'לנוב",
          },
          {
            en: "A Kufson figure stencilled on a wall on Chelnov Street",
            he: "דמות קופסון בשבלונה על קיר ברחוב צ'לנוב",
          }
        ),
        img(
          "vital-haim-street",
          {
            en: "Recent street work, Vital Haim Street",
            he: "עבודת רחוב עדכנית, רחוב חיים ויטל",
          },
          {
            en: "Small figures painted on a wall on Vital Haim Street, Tel Aviv",
            he: "דמויות קטנות ומצוירות על קיר ברחוב חיים ויטל, תל אביב",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "central-bus-station",
      year: 1999,
      type: "street",
      featured: true,
      title: {
        en: "The Kufsonim of the Central Bus Station",
        he: "הקופסונים של התחנה המרכזית",
      },
      subtitle: {
        en: "A permanent home on the seventh floor",
        he: "בית קבוע בקומה השביעית",
      },
      place: {
        en: "Tel Aviv Central Bus Station, Tel Aviv",
        he: "התחנה המרכזית, תל אביב",
      },
      role: { en: "Ongoing street project", he: "פרויקט רחוב מתמשך" },
      summary: {
        en: "Dozens of box figures live between the shutters of the station — the densest and most patient corner of the whole project.",
        he: "עשרות דמויות קופסה חיות בין התריסים של התחנה — הפינה הצפופה והסבלנית ביותר בכל הפרויקט.",
      },
      body: {
        en: [
          "The station is a city inside the city: floors of closed shops, corridors that go nowhere, and a whole population of Kufsonim on the seventh floor. Some have been there long enough to fade twice and be repainted twice.",
          "Because the works are small and placed in forgotten corners, finding them is part of the work. The station rewards the slow walker.",
        ],
        he: [
          "התחנה היא עיר בתוך עיר: קומות של חנויות סגורות, מסדרונות שלא מובילים לשום מקום, ואוכלוסייה שלמה של קופסונים בקומה השביעית. חלקם שם מספיק זמן כדי לדהות פעמיים ולהיצבע מחדש פעמיים.",
          "בגלל שהעבודות קטנות וממוקמות בפינות נשכחות, גם מציאתן היא חלק מהעבודה. התחנה מתגמלת את מי שהולך לאט.",
        ],
      },
      cover: "kufsonim-cbs-04",
      images: [
        img(
          "kufsonim-cbs-01",
          {
            en: "Seventh floor, central bus station",
            he: "קומה שביעית, התחנה המרכזית",
          },
          {
            en: "Box figures painted on a wall in the Tel Aviv central bus station",
            he: "דמויות קופסה מצוירות על קיר בתחנה המרכזית בתל אביב",
          }
        ),
        img(
          "kufsonim-cbs-02",
          {
            en: "An elephant Kufson and a small plaque",
            he: "קופסון פיל ושלט קטן",
          },
          {
            en: "A row of small box-shaped figures above closed shutters",
            he: "שורה של דמויות קופסה קטנות מעל תריסים סגורים",
          }
        ),
        img(
          "kufsonim-cbs-03",
          {
            en: "Two characters, one conversation",
            he: "שתי דמויות, שיחה אחת",
          },
          {
            en: "A painted scene of box figures between two columns",
            he: "סצנה מצוירת של דמויות קופסה בין שני עמודים",
          }
        ),
        img(
          "kufsonim-cbs-04",
          {
            en: "A row of figures along the station wall",
            he: "שורה של דמויות לאורך קיר בתחנה",
          },
          {
            en: "Kufsonim figures on the wall of a station corridor",
            he: "דמויות קופסונים על קיר במסדרון בתחנה",
          }
        ),
        img(
          "kufsonim-cbs-05",
          {
            en: "Layers: old paint, new figure",
            he: "שכבות: צבע ישן, דמות חדשה",
          },
          {
            en: "A new figure painted over old paint on a station wall",
            he: "דמות חדשה שצוירה מעל צבע ישן על קיר בתחנה",
          }
        ),
        img(
          "kufsonim-cbs-06",
          {
            en: "A boat full of passengers",
            he: "סירה מלאה בנוסעים",
          },
          {
            en: "Standing box figures painted on a station wall",
            he: "דמויות קופסה עומדות מצוירות על קיר בתחנה",
          }
        ),
        img(
          "bus-station-01",
          {
            en: "The station as it actually looks — the drawings are the small detail",
            he: "התחנה כמו שהיא באמת — הציורים הם הפרט הקטן",
          },
          {
            en: "Interior of the Tel Aviv central bus station with graffiti",
            he: "פנים התחנה המרכזית בתל אביב עם גרפיטי",
          }
        ),
        img(
          "bus-station-02",
          {
            en: "Downstairs, under the floors of closed shops",
            he: "למטה, מתחת לקומות החנויות הסגורות",
          },
          {
            en: "A lower level of the Tel Aviv central bus station",
            he: "קומה תחתונה בתחנה המרכזית בתל אביב",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "cut-outs",
      year: 2013,
      type: "project",
      featured: true,
      title: { en: "Cut Outs", he: "קאט-אאוטס" },
      subtitle: {
        en: "Frames around empty wall",
        he: "מסגרות סביב קיר ריק",
      },
      place: { en: "Tel Aviv, ongoing", he: "תל אביב, מתמשך" },
      role: { en: "Street project", he: "פרויקט רחוב" },
      summary: {
        en: "Find a piece of wall nobody claimed, paint it clean, mark it with a dashed line — and leave it alone.",
        he: "מוצאים חתיכת קיר שאיש לא תבע, צובעים אותה נקי, מסמנים בקו מקווקו — ומשאירים אותה בשקט.",
      },
      body: {
        en: [
          "The most radical work in the project is the decision not to draw. A white rectangle framed with a dashed line marks a piece of the city that is free of art — a cut-out, like a coupon nobody will tear off.",
          "In a street where every wall shouts with huge, coloured murals, an empty white square is the loudest thing in the neighbourhood. It is an architectural gesture as much as an artistic one: marking a boundary, defining space, and then leaving.",
        ],
        he: [
          "העבודה הכי רדיקלית בפרויקט היא ההחלטה לא לצייר. מלבן לבן שמסומן בקו מקווקו מציין חתיכה מהעיר שהיא חופשית מאמנות — קאט-אאוטס, כמו קופון שאיש לא יתלוש.",
          "ברחוב שבו כל קיר צועק עם ציורי ענק צבעוניים, ריבוע לבן וריק הוא הדבר הכי רועם בשכונה. זו מחווה אדריכלית באותה מידה שהיא מחווה אמנותית: לסמן גבול, להגדיר מרחב — ואז להיעלם.",
        ],
      },
      cover: "cut-out-kibbutz-galuyot",
      images: [
        img(
          "cut-out-vertical",
          {
            en: "A tall cut-out — one dashed line, one clean wall",
            he: "קאט-אאוטס גבוה — קו מקווקו אחד, קיר נקי אחד",
          },
          {
            en: "A tall white rectangle on a wall framed by a dashed line",
            he: "מלבן לבן גבוה על קיר, ממוסגר בקו מקווקו",
          }
        ),
        img(
          "cut-out-irus",
          {
            en: "Irus Street — a cut-out marked right next to the figures",
            he: "רחוב אירוס — קאט-אאוטס שמסומן ממש ליד הדמויות",
          },
          {
            en: "A marked empty wall space on Irus Street, Tel Aviv",
            he: "קיר ריק ומסומן ברחוב אירוס, תל אביב",
          }
        ),
        img(
          "cut-out-kibbutz-galuyot",
          {
            en: "Kibbutz Galuyot Street — a frame marked on the white cabinets",
            he: "רחוב קיבוץ גלויות — מסגרת שסומנה על הארונות הלבנים",
          },
          {
            en: "A square cut-out marked on a wall on Kibbutz Galuyot Street",
            he: "ריבוע קאט-אאוטס מסומן על קיר ברחוב קיבוץ גלויות",
          }
        ),
        img(
          "yehuda-halevi-02",
          {
            en: "A cut-out frame marked on a pillar, Yehuda HaLevi Street",
            he: "מסגרת קאט-אאוטס שסומנה על עמוד, רחוב יהודה הלוי",
          },
          {
            en: "A dashed rectangle drawn around bare space on a pillar",
            he: "מלבן מקווקו שמצויר סביב שטח חשוף על עמוד",
          }
        ),
        img(
          "cut-out-bar-yohay",
          {
            en: "Cut-outs with another artist (ID), Bar Yohay Street",
            he: "קאט-אאוטס עם אמן נוסף (ID), רחוב בר יוחאי",
          },
          {
            en: "Two cut-out squares marked side by side on a wall",
            he: "שני ריבועי קאט-אאוטס מסומנים זה לצד זה על קיר",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "tel-aviv-streets",
      year: 1999,
      type: "street",
      featured: true,
      title: { en: "The Streets of South Tel Aviv", he: "רחובות דרום תל אביב" },
      subtitle: {
        en: "The long-running project, 1999 to today",
        he: "הפרויקט המתמשך, מ-1999 ועד היום",
      },
      place: {
        en: "Florentin, Neve Tzedek, Keriyat HaMelacha and onwards",
        he: "פלורנטין, נווה צדק, קריית המלאכה והלאה",
      },
      role: { en: "Ongoing street work", he: "עבודת רחוב מתמשכת" },
      summary: {
        en: "Small stencilled figures in unexpected places, answering whatever the wall already has.",
        he: "דמויות קטנות בשבלונות במקומות לא צפויים, שעונות למה שכבר נמצא על הקיר.",
      },
      body: {
        en: [
          "Since 1999 the figures have been spreading: Florentin first, then the whole south of the city, Rothschild and Neve Tzedek, Jaffa and further. They are small on purpose — you have to look for them, and the city gets walked differently because of it.",
          "Sened paints next to existing work rather than over it. A drip of paint, a rusted door, an old sign or another artist's piece becomes part of the scene: the figures lean on it, carry it, argue with it. The wall is a partner, not a canvas.",
          "The signature is always the same — SENED, in the corner, small.",
        ],
        he: [
          "מאז 1999 הדמויות מתפשטות: פלורנטין תחילה, ואז כל דרום העיר, רוטשילד ונווה צדק, יפו והלאה. הן קטנות בכוונה — צריך לחפש אותן, והעיר נחווית אחרת בגללן.",
          "סנד מצייר לצד עבודות קיימות ולא מעליהן. טפטוף של צבע, דלת חלודה, שלט ישן או עבודה של אמן אחר הופכים לחלק מהסצנה: הדמויות נשענות עליהן, סוחבות אותן, מתווכחות איתן. הקיר הוא שותף, לא קנבס.",
          "החתימה תמיד זהה — SENED, בפינה, קטנה.",
        ],
      },
      cover: "haaliya-01",
      images: [
        img(
          "florentin-scene",
          {
            en: "Florentin — doors, tags and notices, the neighbourhood as it is",
            he: "פלורנטין — דלתות, תגיות והודעות, השכונה כמו שהיא",
          },
          {
            en: "Graffiti in the Florentin neighbourhood of Tel Aviv",
            he: "גרפיטי בשכונת פלורנטין בתל אביב",
          }
        ),
        img(
          "haaliya-01",
          {
            en: "HaAliya Street",
            he: "רחוב העלייה",
          },
          {
            en: "Graffiti by Adi Sened on HaAliya Street, Tel Aviv",
            he: "גרפיטי של עדי סנד ברחוב העלייה, תל אביב",
          }
        ),
        img(
          "haaliya-02",
          {
            en: "HaAliya Street, a second scene on the same block",
            he: "רחוב העלייה, סצנה שנייה באותו רחוב",
          },
          {
            en: "Another work by Adi Sened on HaAliya Street",
            he: "עבודה נוספת של עדי סנד ברחוב העלייה",
          }
        ),
        img(
          "hagara-01",
          {
            en: "South Tel Aviv — a wall treated like a small stage",
            he: "דרום תל אביב — קיר שטופל כמו במה קטנה",
          },
          {
            en: "A painted scene by Adi Sened on a wall in south Tel Aviv",
            he: "סצנה מצוירת של עדי סנד על קיר בדרום תל אביב",
          }
        ),
        img(
          "hagara-02",
          {
            en: "The same street, a few steps further",
            he: "אותו רחוב, כמה צעדים дальше",
          },
          {
            en: "A second painted work on the same street",
            he: "עבודה מצוירת שנייה באותו רחוב",
          }
        ),
        img(
          "kibbutz-galuyot-01",
          {
            en: "Kibbutz Galuyot Street",
            he: "רחוב קיבוץ גלויות",
          },
          {
            en: "Graffiti figures on Kibbutz Galuyot Street, Tel Aviv",
            he: "דמויות גרפיטי ברחוב קיבוץ גלויות, תל אביב",
          }
        ),
        img(
          "kibbutz-galuyot-02",
          {
            en: "Kibbutz Galuyot Street — the block where they live",
            he: "רחוב קיבוץ גלויות — הבלוק שבו הן חיות",
          },
          {
            en: "Box figures painted on a worn wall on Kibbutz Galuyot Street",
            he: "דמויות קופסה מצוירות על קיר שחוק ברחוב קיבוץ גלויות",
          }
        ),
        img(
          "rambam-street",
          {
            en: "Rambam Street",
            he: "רחוב רמב״ם",
          },
          {
            en: "A street work by Adi Sened on Rambam Street, Tel Aviv",
            he: "עבודת רחוב של עדי סנד ברחוב רמב״ם, תל אביב",
          }
        ),
        img(
          "rambam-dog",
          {
            en: "A small civic request, made funny so it works",
            he: "בקשה אזרחית קטנה, שעשויה מצחיקה כדי שתעבוד",
          },
          {
            en: "A humorous stencil about cleaning up after dogs",
            he: "שבלונה הומוריסטית על איסוף צואת כלבים",
          }
        ),
        img(
          "rambam-themis",
          {
            en: "Rambam Street — justice, drawn small",
            he: "רחוב רמב״ם — צדק, מצויר בקטן",
          },
          {
            en: "A figure holding scales, painted on a wall",
            he: "דמות האוחזת מאזניים, מצוירת על קיר",
          }
        ),
        img(
          "salame-street",
          {
            en: "Salame Street — drawn over an erased piece, on purpose",
            he: "רחוב שלמה — מצויר מעל עבודה מחוקה, בכוונה",
          },
          {
            en: "A figure painted on top of erased graffiti on Salame Street",
            he: "דמות שצוירה מעל גרפיטי מחוק ברחוב שלמה",
          }
        ),
        img(
          "shoken-street",
          {
            en: "Shoken Street",
            he: "רחוב שוקן",
          },
          {
            en: "Small figures on a wall on Shoken Street, Tel Aviv",
            he: "דמויות קטנות על קיר ברחוב שוקן, תל אביב",
          }
        ),
        img(
          "abulafia-street",
          {
            en: "Abulafia Street — a corner that got taken over",
            he: "רחוב אבולעפיה — פינה שנתפסה",
          },
          {
            en: "A layered graffiti wall on Abulafia Street with Adi Sened's figures",
            he: "קיר גרפיטי בשכבות ברחוב אבולעפיה עם דמויות של עדי סנד",
          }
        ),
        img(
          "de-fijotto-street",
          {
            en: "Jaffa — the figures travel well",
            he: "יפו — הדמויות מסתדרות בכל מקום",
          },
          {
            en: "A large street work by Adi Sened in Jaffa",
            he: "עבודת רחוב גדולה של עדי סנד ביפו",
          }
        ),
        img(
          "baal-haakeda-street",
          {
            en: "Baal HaAkeda Street",
            he: "רחוב בעל העקדה",
          },
          {
            en: "A street work by Adi Sened on a wall in Tel Aviv",
            he: "עבודת רחוב של עדי סנד על קיר בתל אביב",
          }
        ),
        img(
          "poriya-01",
          {
            en: "Poriya Street",
            he: "רחוב פוריה",
          },
          {
            en: "Kufsonim on Poriya Street, Tel Aviv",
            he: "קופסונים ברחוב פוריה, תל אביב",
          }
        ),
        img(
          "poriya-02",
          {
            en: "Poriya Street — a family of figures",
            he: "רחוב פוריה — משפחה של דמויות",
          },
          {
            en: "A group of box figures on Poriya Street",
            he: "קבוצת דמויות קופסה ברחוב פוריה",
          }
        ),
        img(
          "poriya-03",
          {
            en: "Poriya Street, one more corner",
            he: "רחוב פוריה, עוד פינה אחת",
          },
          {
            en: "Another group of figures on Poriya Street",
            he: "קבוצה נוספת של דמויות ברחוב פוריה",
          }
        ),
        img(
          "kufson-kiryat-hamelacha",
          {
            en: "Keriyat HaMelacha — the workshops quarter",
            he: "קריית המלאכה — רובע הסדנאות",
          },
          {
            en: "A single box figure painted in the Keriyat HaMelacha area",
            he: "דמות קופסה בודדה מצוירת באזור קריית המלאכה",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "collaborations",
      year: 2016,
      type: "street",
      featured: false,
      title: { en: "Together With", he: "ביחד עם" },
      subtitle: {
        en: "Working over and with other writers",
        he: "לעבוד מעל ועם אמנים אחרים",
      },
      place: { en: "Tel Aviv–Jaffa and around", he: "תל אביב-יפו והסביבה" },
      role: { en: "Collaborations", he: "שיתופי פעולה" },
      summary: {
        en: "A figure added to an existing piece is a conversation, not an argument.",
        he: "דמות שמתווספת לעבודה קיימת היא שיחה, לא ויכוח.",
      },
      body: {
        en: [
          "The street belongs to everyone who shows up. Sened's answer to other people's work is not to cover it but to join it: a Kufson climbs onto a monster, leans on a letter, rides a fish that somebody else painted first.",
          "These pieces document that habit — with Im.Noki, Ridetu, LostKoi, Rannovekart and others whose paint was already on the wall when the figures arrived.",
        ],
        he: [
          "הרחוב שייך לכל מי שמגיע. התשובה של סנד לעבודות של אחרים היא לא לכסות אותן אלא להצטרף אליהן: קופסון מטפס על מפלצת, נשען על אות, רוכב על דג שמישהו אחר צייר קודם.",
          "העבודות האלה מתעדות את ההרגל הזה — עם Im.Noki,‏ Ridetu,‏ LostKoi,‏ Rannovekart ואחרים שהצבע שלהם כבר היה על הקיר כשהדמויות הגיעו.",
        ],
      },
      cover: "collab-im-noki-haaliya",
      images: [
        img(
          "collab-im-noki-haaliya",
          {
            en: "With Im.Noki, HaAliya Street",
            he: "עם Im.Noki, רחוב העלייה",
          },
          {
            en: "A combined graffiti work by Adi Sened and another artist on HaAliya Street",
            he: "עבודת גרפיטי משותפת של עדי סנד ואמן נוסף ברחוב העלייה",
          }
        ),
        img(
          "collab-ridetu-kibbutz-galuyot",
          {
            en: "With Ridetu, Kibbutz Galuyot Street",
            he: "עם Ridetu, רחוב קיבוץ גלויות",
          },
          {
            en: "A combined street work on Kibbutz Galuyot Street",
            he: "עבודת רחוב משותפת ברחוב קיבוץ גלויות",
          }
        ),
        img(
          "collab-lostkoi-eilat",
          {
            en: "With LostKoi, Eilat Street — figures climbing a street pole",
            he: "עם LostKoi, רחוב אילת — דמויות שמטפסות על עמוד",
          },
          {
            en: "Line figures added to a pole that was already there",
            he: "דמויות קו שנוספו לעמוד שכבר היה שם",
          }
        ),
        img(
          "collab-rannovekart-mohilever",
          {
            en: "With Rannovekart, Mohilever Street",
            he: "עם Rannovekart, רחוב מוהילבר",
          },
          {
            en: "A combined street work on Mohilever Street, Tel Aviv",
            he: "עבודת רחוב משותפת ברחוב מוהילבר, תל אביב",
          }
        ),
      ],
    },

    /* -------------------------------------------------------------------- */
    {
      id: "beyond-tel-aviv",
      year: 2006,
      type: "street",
      featured: false,
      title: { en: "Beyond Tel Aviv", he: "מחוץ לתל אביב" },
      subtitle: {
        en: "Jerusalem, Jaffa, the north",
        he: "ירושלים, יפו, הצפון",
      },
      place: { en: "Israel, various", he: "ישראל, מקומות שונים" },
      role: { en: "Street work & wall works", he: "עבודות רחוב ועבודות קיר" },
      summary: {
        en: "The Kufsonim travel well: a train station in Jerusalem, the port of Jaffa, a kibbutz in the north.",
        he: "הקופסונים מסתדרים בכל מקום: תחנת רכבת בירושלים, נמל יפו, קיבוץ בצפון.",
      },
      body: {
        en: [
          "Outside Tel Aviv the figures keep the same manners: small, square, placed where they fit. The old train station in Jerusalem, the port of Jaffa, HaMelech Hiram street and Givat Haviva all have a few.",
          "Museum work travels too: a wall piece at the Janco Dada Museum in Ein Hod (2006) — the first museum show — ceramic sculpture in the 4th Israeli Ceramics Biennale at the Eretz Israel Museum, and Visual Slang at the Abrons Arts Center in New York (2009).",
        ],
        he: [
          "מחוץ לתל אביב הדמויות שומרות על אותם נימוסים: קטנות, מרובעות, ממוקמות איפה שמתאים. בתחנת הרכבת הישנה בירושלים, בנמל יפו, ברחוב המלך חירם ובגבעת חביבה יש כמה.",
          "גם עבודות המוזיאון נעות: עבודת קיר במוזיאון ינקו דאדא בעין הוד (2006) — התצוגה המוזיאונית הראשונה — פיסול קרמי בביאנלה הרביעית לקרמיקה במוזיאון ארץ ישראל, ו-Visual Slang במרכז האמנויות אברונס בניו יורק (2009).",
        ],
      },
      cover: "kufsonim-jerusalem-train-station",
      images: [
        img(
          "kufsonim-jerusalem-train-station",
          {
            en: "The old train station, Jerusalem",
            he: "תחנת הרכבת הישנה, ירושלים",
          },
          {
            en: "Kufsonim figures by Adi Sened at Jerusalem's old train station",
            he: "דמויות קופסונים של עדי סנד בתחנת הרכבת הישנה בירושלים",
          }
        ),
        img(
          "hamelech-hiram-jaffa",
          {
            en: "HaMelech Hiram Street, Jaffa — a notice board turned into a piece",
            he: "רחוב המלך חירם, יפו — לוח מודעות שהפך לעבודה",
          },
          {
            en: "Graffiti by Adi Sened on HaMelech Hiram street in Jaffa",
            he: "גרפיטי של עדי סנד ברחוב המלך חירם ביפו",
          }
        ),
        img(
          "jaffa-port-2019",
          {
            en: "The port of Jaffa, 2019",
            he: "נמל יפו, 2019",
          },
          {
            en: "Street art at the Jaffa port, 2019",
            he: "אמנות רחוב בנמל יפו, 2019",
          }
        ),
        img(
          "givat-haviva",
          {
            en: "Givat Haviva — figures on a cabinet in the north",
            he: "גבעת חביבה — דמויות על ארון בצפון",
          },
          {
            en: "A wall work by Adi Sened at Givat Haviva",
            he: "עבודת קיר של עדי סנד בגבעת חביבה",
          }
        ),
      ],
    },
];

const typeLabels = {
    exhibition: { en: "Exhibition", he: "תערוכה" },
    street: { en: "Street work", he: "עבודת רחוב" },
    project: { en: "Project", he: "פרויקט" },
};

const getProject = (id) => projects.find((p) => p.id === id);
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsProjects.projects = projects;
__nsProjects.typeLabels = typeLabels;
__nsProjects.getProject = getProject;

__nsProjects.projects = projects;
__nsProjects.typeLabels = typeLabels;
__nsProjects.getProject = getProject;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_proj = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_proj) {
__pub_proj({ projects: projects, typeLabels: typeLabels, getProject: getProject });
}
