(() => {
const __nsProjectPage = (window.Sened = window.Sened || {});
const { esc, imgSrc, imgAttrs, pick, t, onLangChange, projects, getProject, typeLabels, credits } = __nsProjectPage;
/* ==========================================================================
     project-page.js — renders one exhibition / project page (project.html?id=…)
     from js/data/projects.js. The page itself is a shell; everything inside
     #project-root comes from here so it can re-render on language change.
     ========================================================================== */

/* Dependencies come from the shared window.Sened namespace. */

const typeLabel = (type) => pick(typeLabels[type] || { en: type, he: type });

function figureMarkup(image, index) {
    const slug = image.slug;
    const caption = esc(pick(image.caption));
    const alt = esc(pick(image.alt));
    const source = credits[slug];
    return `
      <figure class="gallery__item figure reveal${index === 0 ? " gallery__item--lead" : ""}">
        <div class="figure__frame">
          <img
            ${imgAttrs(slug, "(min-width: 52em) 46vw, 92vw")}
            alt="${alt}"
            loading="lazy"
            decoding="async"
            data-lightbox="${imgSrc(slug)}"
            data-alt="${alt}"
            data-caption="${caption}"
          />
        </div>
        <figcaption class="figure__caption">
          <span>${caption}</span>
          ${
            source
              ? `<a class="figure__source" href="${esc(source)}" target="_blank" rel="noopener">${esc(
                  t("common.source")
                )}</a>`
              : ""
          }
        </figcaption>
      </figure>
    `;
}

function metaRow(key, value) {
    return `
      <div class="meta-list__row">
        <dt class="meta-list__key label">${esc(key)}</dt>
        <dd class="meta-list__val">${esc(value)}</dd>
      </div>
    `;
}

function projectMarkup(project) {
    const index = projects.findIndex((p) => p.id === project.id);
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];

    return `
      <a class="btn" href="index.html#work">${esc(t("common.backToWork"))}</a>

      <header class="project-hero">
        <div class="project-hero__meta">
          <span class="badge badge--red">${esc(typeLabel(project.type))}</span>
          <span class="badge">${esc(project.year)}</span>
          <span class="badge badge--yellow">${esc(pick(project.place))}</span>
        </div>
        <h1>${esc(pick(project.title))}</h1>
        <p class="lead">${esc(pick(project.subtitle))}</p>
        <p class="lead project-hero__summary">${esc(pick(project.summary))}</p>

        <dl class="meta-list">
          ${metaRow(t("common.year"), project.year)}
          ${metaRow(t("common.place"), pick(project.place))}
          ${metaRow(t("common.role"), pick(project.role))}
          ${metaRow(t("common.images"), String(project.images.length))}
        </dl>
      </header>

      <section class="section section--tight">
        <div class="stack stack--lg project-body">
          ${pick(project.body)
            .map((para) => `<p>${esc(para)}</p>`)
            .join("")}
        </div>
      </section>

      <section class="section section--tight" id="gallery">
        <h2 class="visually-hidden">${esc(t("project.galleryTitle"))}</h2>
        <div class="gallery">
          ${project.images.map(figureMarkup).join("")}
        </div>
        <p class="note project-credits">${esc(t("project.creditsNote"))}</p>
      </section>

      <nav class="project-nav" aria-label="${esc(t("common.allProjects"))}">
        <a class="project-nav__link" href="project.html?id=${esc(prev.id)}">
          <span class="label">${esc(t("common.prev"))}</span>
          <span class="project-nav__title">${esc(pick(prev.title))}</span>
        </a>
        <a class="project-nav__link project-nav__link--next" href="project.html?id=${esc(next.id)}">
          <span class="label">${esc(t("common.next"))}</span>
          <span class="project-nav__title">${esc(pick(next.title))}</span>
        </a>
      </nav>
    `;
}

function notFoundMarkup() {
    return `
      <a class="btn" href="index.html#work">${esc(t("common.allProjects"))}</a>
      <header class="project-hero">
        <h1>${esc(t("common.notFound"))}</h1>
        <p class="lead">${esc(t("common.notFoundText"))}</p>
      </header>
    `;
}

function readId() {
    try {
      const url = new URL(window.location.href);
      return url.searchParams.get("id") || url.hash.replace("#", "");
    } catch {
      return null;
    }
}

function initProjectPage() {
    const host = document.getElementById("project-root");
    if (!host) return;

    const render = () => {
      const id = readId();
      const project = id ? getProject(id) : projects[0];
      host.innerHTML = project ? projectMarkup(project) : notFoundMarkup();
      document.title = project
        ? `${pick(project.title)} · Adi Sened`
        : t("meta.title");
    };

    render();
    onLangChange(render);
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsProjectPage.initProjectPage = initProjectPage;

__nsProjectPage.initProjectPage = initProjectPage;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_pp = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_pp) {
__pub_pp({ initProjectPage: initProjectPage });
}
