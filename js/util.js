(() => {
const __nsUtil = (window.Sened = window.Sened || {});
/* ==========================================================================
     util.js — tiny shared helpers.
     Plain classic script: every function below is a real function declaration,
     so this file runs both as an ES module and from file:// as a classic script.
     ========================================================================== */

const ENTITIES = {
    "&": "\u0026amp;",
    "<": "\u0026lt;",
    ">": "\u0026gt;",
    '"': "\u0026quot;",
    "'": "\u0026#39;",
};

/** Escape text that is about to be written into innerHTML. */
function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ENTITIES[ch] || ch);
}

/** Full-size photo (≈1280px wide). */
function imgSrc(slug) {
    return "assets/img/" + slug + ".jpg";
}

/** Card thumbnail (500px wide). */
function imgThumb(slug) {
    return "assets/img/thumbs/" + slug + ".jpg";
}

/** Responsive <img> attributes shared by every photo on the site. */
function imgAttrs(slug, sizes) {
    return (
      'src="' + imgSrc(slug) +
      '" srcset="' + imgThumb(slug) + " 500w, " + imgSrc(slug) + ' 1280w"' +
      ' sizes="' + (sizes || "(min-width: 52em) 46vw, 92vw") + '"'
    );
}

/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsUtil.esc = esc;
__nsUtil.imgSrc = imgSrc;
__nsUtil.imgThumb = imgThumb;
__nsUtil.imgAttrs = imgAttrs;

__nsUtil.esc = esc;
__nsUtil.imgSrc = imgSrc;
__nsUtil.imgThumb = imgThumb;
__nsUtil.imgAttrs = imgAttrs;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_esc = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_esc) {
__pub_esc({ esc: esc, imgSrc: imgSrc, imgThumb: imgThumb, imgAttrs: imgAttrs });
}
