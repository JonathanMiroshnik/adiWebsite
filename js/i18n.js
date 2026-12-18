(() => {
const __nsI18n = (window.Sened = window.Sened || {});
/* ==========================================================================
     i18n.js — the two parallel versions of the site (English / עברית).

     How it works
     ------------
     • Static markup carries data-i18n="key" (text) or
       data-i18n-attr="placeholder:key;aria-label:key" (attributes).
     • Dynamic content is rendered from the bilingual objects in js/data/*.
     • Switching a language sets <html lang> + <html dir>, which flips the
       whole layout to RTL because every rule uses logical properties.
     ========================================================================== */

/* Dependencies come from the window.Sened namespace. */

const messages = {
    en: {
      "meta.title": "Adi Sened — Squares, Rectangles, Emotions, Space",
      "meta.description":
        "Portfolio of Adi Sened — architect, painter and street artist from Tel Aviv. The Kufsonim, the cut-outs, exhibitions and street work since 1999.",

      "nav.work": "Work",
      "nav.about": "About",
      "nav.now": "Now",
      "nav.contact": "Contact",
      "nav.store": "Store",
      "nav.menu": "Menu",
      "nav.closeMenu": "Close menu",
      "nav.skipToContent": "Skip to content",

      "intro.words.name": "Adi Sened",
      "intro.words.draws": "Draws",
      "intro.words.squares": "Squares",
      "intro.words.rectangles": "Rectangles",
      "intro.words.emotions": "Emotions",
      "intro.words.space": "Space",
      "intro.skip": "Skip intro",
      "intro.skipClick": "Click anywhere to skip",
      "intro.skipTap": "Tap anywhere to skip",
      "intro.replay": "Replay the intro",
      "intro.label": "Opening animation",

      "common.year": "Year",
      "common.place": "Place",
      "common.role": "Role",
      "common.type": "Type",
      "common.images": "Images",
      "common.openProject": "Open project",
      "common.allProjects": "All projects",
      "common.backToWork": "Back to the work",
      "common.prev": "Previous project",
      "common.next": "Next project",
      "common.photoCredit": "Photo",
      "common.source": "Source",
      "common.notFound": "This project does not exist",
      "common.notFoundText":
        "It may have been painted over. Go back to the work and choose another one.",
      "common.loading": "Loading",

      "home.workKicker": "Selected work",
      "home.workTitle": "Exhibitions, projects and street",
      "home.workText":
        "Every project is its own page — with the year, the place, and what happened on the wall.",
      "home.viewAll": "Open the project",

      "contact.socialLabel": "Elsewhere",

      "project.galleryTitle": "Images",
      "project.creditsNote":
        "Photographs are from Wikimedia Commons and are reused under free licences.",

      "footer.about": "Adi Sened — Tel Aviv–Jaffa. Squares first, everything else after.",
      "footer.rights": "All artworks © Adi Sened. Site is a front-end portfolio.",
      "footer.credits":
        "Photographs: Wikimedia Commons contributors (CC BY-SA / CC0).",
      "footer.lang": "Language",
      "footer.top": "Back to top",

      "modal.close": "Close",
    },

    he: {
      "meta.title": "עדי סנד — ריבועים, מלבנים, רגשות, חלל",
      "meta.description":
        "תיק עבודות של עדי סנד — אדריכל, צייר ואמן רחוב מתל אביב. הקופסונים, הקאט-אאוטס, תערוכות ועבודות רחוב מאז 1999.",

      "nav.work": "עבודות",
      "nav.about": "אודות",
      "nav.now": "עכשיו",
      "nav.contact": "קשר",
      "nav.store": "חנות",
      "nav.menu": "תפריט",
      "nav.closeMenu": "סגירת תפריט",
      "nav.skipToContent": "דילוג לתוכן",

      "intro.words.name": "עדי סנד",
      "intro.words.draws": "מצייר",
      "intro.words.squares": "ריבועים",
      "intro.words.rectangles": "מלבנים",
      "intro.words.emotions": "רגשות",
      "intro.words.space": "חלל",
      "intro.skip": "דילוג על הפתיחה",
      "intro.skipClick": "קליק בכל מקום כדי לדלג",
      "intro.skipTap": "נגיעה בכל מקום כדי לדלג",
      "intro.replay": "הפעלת הפתיחה שוב",
      "intro.label": "אנימציית פתיחה",

      "common.year": "שנה",
      "common.place": "מקום",
      "common.role": "תפקיד",
      "common.type": "סוג",
      "common.images": "תמונות",
      "common.openProject": "פתיחת פרויקט",
      "common.allProjects": "כל הפרויקטים",
      "common.backToWork": "חזרה לעבודות",
      "common.prev": "הפרויקט הקודם",
      "common.next": "הפרויקט הבא",
      "common.photoCredit": "צילום",
      "common.source": "מקור",
      "common.notFound": "הפרויקט הזה לא קיים",
      "common.notFoundText": "אולי הוא נצבע מעל. חוזרים לעבודות ובוחרים פרויקט אחר.",
      "common.loading": "בטעינה",

      "home.workKicker": "עבודות נבחרות",
      "home.workTitle": "תערוכות, פרויקטים ורחוב",
      "home.workText":
        "כל פרויקט הוא עמוד משל עצמו — עם השנה, המקום, ומה שקרה על הקיר.",
      "home.viewAll": "פתיחת הפרויקט",

      "contact.socialLabel": "במקומות אחרים",

      "project.galleryTitle": "תמונות",
      "project.creditsNote":
        "התמונות מגיעות מוויקישיתוף ומשמשות ברישיונות חופשיים.",

      "footer.about": "עדי סנד — תל אביב-יפו. קודם ריבועים, כל השאר אחר כך.",
      "footer.rights": "כל העבודות © עדי סנד. האתר הוא תיק עבודות פרונטלי.",
      "footer.credits": "צילום: תורמי ויקישיתוף (CC BY-SA / CC0).",
      "footer.lang": "שפה",
      "footer.top": "חזרה למעלה",

      "modal.close": "סגירה",
    },
};

const STORAGE_KEY = "sened.lang";
const SUPPORTED = ["en", "he"];

/* ---- safe storage (works on file:// and in private mode) ---------------- */

const store = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        /* ignore */
      }
    },
};

/* ---- state --------------------------------------------------------------- */

let current = "en";
const listeners = new Set();

function getLang() {
    return current;
}

function t(key) {
    const dict = messages[current] || messages.en;
    return dict[key] ?? messages.en[key] ?? key;
}

function pick(bilingual) {
    if (bilingual == null) return "";
    if (typeof bilingual === "string") return bilingual;
    return bilingual[current] ?? bilingual.en ?? "";
}

function onLangChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/* ---- language switching -------------------------------------------------- */

function setLang(lang, { silent = false } = {}) {
    const next = SUPPORTED.includes(lang) ? lang : "en";
    current = next;
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === "he" ? "rtl" : "ltr";
    store.set(STORAGE_KEY, next);
    syncUrl(next);
    applyStatic();
    if (!silent) listeners.forEach((fn) => fn(next));
}

function syncUrl(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    } catch {
      /* ignore (e.g. very old browsers) */
    }
}

/* ---- static markup ------------------------------------------------------- */

/**
   * Translate every [data-i18n] / [data-i18n-attr] node inside root.
   */
function applyStatic(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (el.dataset.i18nHtml !== undefined) el.innerHTML = value;
      else el.textContent = value;
    });

    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));
}

/* ---- boot ---------------------------------------------------------------- */

function detectLang() {
    let fromUrl = null;
    try {
      fromUrl = new URL(window.location.href).searchParams.get("lang");
    } catch {
      /* ignore */
    }
    const saved = store.get(STORAGE_KEY);
    const browser = (navigator.language || "en").toLowerCase().startsWith("he")
      ? "he"
      : "en";
    return fromUrl || saved || browser;
}

function initI18n() {
    setLang(detectLang(), { silent: true });
}

/** Convenience for language toggle buttons. */
function bindLangButtons(root = document) {
    root.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setLang(btn.dataset.lang);
        }
      });
    });

    const sync = () => {
      root.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === getLang()));
      });
    };
    onLangChange(sync);
    sync();
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsI18n.messages = messages;
__nsI18n.getLang = getLang;
__nsI18n.pick = pick;
__nsI18n.t = t;
__nsI18n.onLangChange = onLangChange;
__nsI18n.setLang = setLang;
__nsI18n.applyStatic = applyStatic;
__nsI18n.initI18n = initI18n;
__nsI18n.bindLangButtons = bindLangButtons;

__nsI18n.messages = messages;
__nsI18n.getLang = getLang;
__nsI18n.pick = pick;
__nsI18n.t = t;
__nsI18n.onLangChange = onLangChange;
__nsI18n.setLang = setLang;
__nsI18n.applyStatic = applyStatic;
__nsI18n.initI18n = initI18n;
__nsI18n.bindLangButtons = bindLangButtons;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_i18n = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_i18n) {
__pub_i18n({ messages: messages, getLang: getLang, pick: pick, t: t, onLangChange: onLangChange, setLang: setLang, applyStatic: applyStatic, initI18n: initI18n, bindLangButtons: bindLangButtons });
}
