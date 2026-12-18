/* ==========================================================================
   main.js — the entry point: wires the modules together per page.

   Plain classic script. Its dependencies come from the window.Sened
   namespace (populated by js/loader.js in both run modes), so this file runs
   identically as an ES module and from file://.
   ========================================================================== */

const { initI18n, bindLangButtons, applyStatic, onLangChange, t } = window.Sened;
const { initMenu, initModal, initLightbox, initReveal } = window.Sened;
const { initIntro } = window.Sened;
const { initPortfolio } = window.Sened;
const { initProjectPage } = window.Sened;
const { initContent } = window.Sened;

function setDocumentTitle() {
  document.title = t("meta.title");
}

function boot() {
  initI18n();
  bindLangButtons();
  applyStatic();
  setDocumentTitle();
  onLangChange(() => {
    applyStatic();
    if (document.body.dataset.page !== "project") setDocumentTitle();
  });

  initMenu();
  initModal();
  initLightbox();
  initContent();

  /* Content re-renders on language change and replaces the .reveal nodes,
     so the observer is re-armed afterwards (on the next frame, once every
     module has finished rendering). */
  onLangChange(() => requestAnimationFrame(() => initReveal()));

  const page = document.body.dataset.page;

  if (page === "project") {
    initProjectPage();
    initReveal();
  } else {
    initPortfolio();

    const replay = document.querySelector("[data-replay-intro]");
    const intro = initIntro({
      onDone: () => {
        initReveal();
      },
    });

    replay?.addEventListener("click", (event) => {
      event.preventDefault();
      intro.play();
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  window.Sened.booted = true;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}