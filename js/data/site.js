(() => {
const __nsSite = (window.Sened = window.Sened || {});
/* ==========================================================================
     data/site.js — editorial content of the one-page site (bilingual).
     Everything that is "the artist's own words" lives here, so copy can be
     edited without touching layout or logic.
     ========================================================================== */

const site = {
    name: { en: "Adi Sened", he: "עדי סנד" },
    role: {
      en: "Architect · Painter · Street artist · Kufsonim",
      he: "אדריכל · צייר · אמן רחוב · קופסונים",
    },

    hero: {
      kicker: {
        en: "Tel Aviv–Jaffa · Since 1999",
        he: "תל אביב-יפו · מאז 1999",
      },
      title: {
        en: "He draws squares.<br>Then the squares draw the city.",
        he: "הוא מצייר ריבועים.<br>ואז הריבועים מציירים את העיר.",
      },
      text: {
        en: "Box-headed figures, square eyes, grids over buildings — a cartoon language invented on the walls of Florentin and still growing, one small drawing at a time.",
        he: "דמויות עם ראשים בצורת קופסה, עיניים ריבועיות, רשתות על גבי מבנים — שפת קומיקס שהומצאה על קירות פלורנטין וממשיכה לגדול, ציור קטן אחד בכל פעם.",
      },
    },

    about: {
      kicker: { en: "About", he: "אודות" },
      title: { en: "A square is not a small thing", he: "ריבוע הוא לא דבר קטן" },
      paragraphs: {
        en: [
          "Adi Sened (b. 1971, Kibbutz Givat HaShlosha) is an architect, sculptor, painter and street artist who lives and works in Tel Aviv. A graduate of the architecture department at Bezalel, he began painting his box-shaped figures — the Kufsonim — on the walls of Florentin in 1999, and they have been spreading across Tel Aviv–Jaffa ever since.",
          "His language is built from squares. Heads are boxes, eyes are squares, and the built environment is broken down into grids: a kind of digital space painted over the city. He works small and quiet on purpose — in corners, on rusted doors and shutters — and often adds his figures to drips, blobs and pieces by other writers instead of covering them.",
          "In 2015 the Beit Uri & Rami Nehushtan Museum hosted Canaanite Pop, a survey of works from 1999 to 2015 and the first solo exhibition by a street artist in an Israeli museum. His work has been shown at the Helena Rubinstein Pavilion, the Janco Dada Museum, the Israel Cartoon & Comics Museum in Holon and the Abrons Arts Center in New York.",
        ],
        he: [
          "עדי סנד (נולד ב-1971 בגבעת השלושה) הוא אדריכל, פסל, צייר ואמן רחוב שחי ויוצר בתל אביב. בוגר המחלקה לאדריכלות בבצלאל, החל לצייר את דמויות הקופסונים שלו על קירות פלורנטין ב-1999 — והן ממשיכות להתפשט בתל אביב-יפו מאז.",
          "השפה שלו בנויה מריבועים. הראשים הם קופסאות, העיניים ריבועים, והסביבה הבנויה נפרסת לרשתות — מעין מרחב דיגיטלי מצויר מעל פני העיר. הוא עובד קטן ובכוונה שקט — בפינות, על דלתות חלודות ותריסים — ולא פעם מוסיף את דמויותיו לטפטופים, גושי צבע ועבודות של אמנים אחרים, במקום לכסות אותן.",
          "ב-2015 אירח מוזיאון בית אורי ורמי נחושתן את התערוכה ״פופ כנעני״, סקר עבודות מ-1999 עד 2015 — תערוכת היחיד הראשונה של אמן רחוב במוזיאון בישראל. עבודותיו הוצגו בין היתר בביתן הלנה רובינשטיין, מוזיאון ינקו דאדא, המוזיאון הישראלי לקריקטורה ולקומיקס בחולון ומרכז האמנויות אברונס בניו יורק.",
        ],
      },
      quote: {
        en: "Sometimes the city just needs a little empty white wall.",
        he: "לפעמים העיר צריכה פשוט קצת קיר לבן וריק.",
      },
      quoteSource: {
        en: "On the cut-outs — the dashed frames around untouched wall space",
        he: "על הקאט-אאוטס — המסגרות המקווקוות סביב קיר ריק",
      },
    },

    now: {
      kicker: { en: "Now", he: "עכשיו" },
      title: { en: "What's happening these days", he: "מה קורה בימים האלה" },
      items: [
        {
          date: { en: "This season", he: "העונה" },
          text: {
            en: "New cut-outs around Florentin and Keriyat HaMelacha — clean white rectangles marked with a dashed line, waiting for nothing at all.",
            he: "קאט-אאוטס חדשים סביב פלורנטין וקריית המלאכה — מלבנים לבנים ונקיים שמסומנים בקו מקווקו, ומחכים לשום דבר.",
          },
        },
        {
          date: { en: "In the studio", he: "בסטודיו" },
          text: {
            en: "Between the rooftop studio and the street: works on paper, salvaged iron, and a new group of Kufsonim learning how to stand still.",
            he: "בין הסטודיו על הגג לרחוב: עבודות על נייר, ברזל שניצל, וקבוצה חדשה של קופסונים שלומדים לעמוד בשקט.",
          },
        },
        {
          date: { en: "Teaching", he: "הוראה" },
          text: {
            en: "A workshop series on stencils and small-scale interventions in public space — for anyone who prefers a corner to a billboard.",
            he: "סדרת סדנאות על שבלונות והתערבויות קטנות במרחב הציבורי — לכל מי שמעדיף פינה על פני שלט חוצות.",
          },
        },
      ],
    },

    store: {
      kicker: { en: "Soon", he: "בקרוב" },
      title: { en: "The store is being built", he: "החנות נבנית" },
      text: {
        en: "Prints, stencils and small works will live here. The button is ready before the shelves are.",
        he: "הדפסים, שבלונות ועבודות קטנות יגורו כאן. הכפתור מוכן הרבה לפני המדפים.",
      },
      button: { en: "Store — coming soon", he: "חנות — בקרוב" },
      modalTitle: { en: "Not yet", he: "עוד לא" },
      modalText: {
        en: "The store is a future project — nothing to buy here today. For works, prints and commissions, write to the studio and it will be sorted out like in the old days.",
        he: "החנות היא פרויקט עתידי — אין מה לקנות כאן היום. לעבודות, הדפסים והזמנות מיוחדות, כותבים לסטודיו — ומסתדרים כמו פעם.",
      },
    },

    contact: {
      kicker: { en: "Contact", he: "יצירת קשר" },
      title: { en: "Let's talk", he: "בואו נדבר" },
      text: {
        en: "For exhibitions, commissions, press and business inquiries — the studio answers mail.",
        he: "לתערוכות, הזמנות עבודה, עיתונות ופניות עסקיות — הסטודיו עונה למייל.",
      },
      emailLabel: { en: "Email", he: "דוא״ל" },
      business: {
        en: "Business & press inquiries",
        he: "פניות עסקיות ועיתונות",
      },
      note: {
        en: "The studio usually answers within a few days.",
        he: "הסטודיו עונה בדרך כלל תוך כמה ימים.",
      },
      socialLabel: { en: "Elsewhere", he: "במקומות אחרות" },
    },
};

/* Links that are not translated (they are what they are). */
const links = {
    email: "hello@adisened.com",
    facebook: "https://www.facebook.com/sened71",
    flickr: "https://www.flickr.com/photos/kufsened/",
    youtube: "https://www.youtube.com/user/kufsened",
    commons: "https://commons.wikimedia.org/wiki/Category:Adi_Sened",
};
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsSite.site = site;
__nsSite.links = links;

__nsSite.site = site;
__nsSite.links = links;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_site = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_site) {
__pub_site({ site: site, links: links });
}
