(() => {
const __nsPortfolio = (window.Sened = window.Sened || {});
const { esc, imgThumb, pick, t, onLangChange, projects, typeLabels } = __nsPortfolio;
/* ==========================================================================
     portfolio.js — renders the project grid on the home page from
     js/data/projects.js. Re-renders whenever the language changes.
     ========================================================================== */

/* Dependencies come from the shared window.Sened namespace. */

const typeLabel = (type) => pick(typeLabels[type] || { en: type, he: type });

function cardMarkup(project) {
    const title = esc(pick(project.title));
    return `
      <article class="card reveal">
        <div class="card__media">
          <img
            src="assets/img/thumbs/${esc(project.cover)}.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            width="550"
            height="412"
          />
          <span class="card__year">${esc(project.year)}</span>
        </div>
        <div class="card__body">
          <span class="badge badge--red">${esc(typeLabel(project.type))}</span>
          <h3 class="card__title">${title}</h3>
          <p class="card__place">${esc(pick(project.place))}</p>
          <p class="card__text">${esc(pick(project.summary))}</p>
          <span class="card__cta">
            ${esc(t("common.openProject"))}
            <span class="arrow" aria-hidden="true">→</span>
          </span>
        </div>
        <a
          class="card__link"
          href="project.html?id=${esc(project.id)}"
          aria-label="${esc(title)} — ${esc(t("common.openProject"))}"
        ></a>
      </article>
    `;
}

function initPortfolio() {
    const host = document.getElementById("project-grid");
    if (!host) return;

    const render = () => {
      host.innerHTML = projects.map(cardMarkup).join("");
    };

    render();
    onLangChange(render);
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsPortfolio.initPortfolio = initPortfolio;

__nsPortfolio.initPortfolio = initPortfolio;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_port = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_port) {
__pub_port({ initPortfolio: initPortfolio });
}
