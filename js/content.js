(() => {
const __nsContent = (window.Sened = window.Sened || {});
const { pick, t, onLangChange, site, links } = __nsContent;
/* ==========================================================================
     content.js — fills the home page's editorial sections from js/data/site.js.
     Text and links live in the data file; this module only places them.
     ========================================================================== */

/* Dependencies come from the shared window.Sened namespace. */

const setHTML = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
};

const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
};

function initContent() {
    const render = () => {
      /* ---- hero ---- */
      setText("hero-kicker", pick(site.hero.kicker));
      setHTML("hero-title", pick(site.hero.title));
      setText("hero-text", pick(site.hero.text));
      setText("hero-role", pick(site.role));

      /* ---- about ---- */
      setText("about-kicker", pick(site.about.kicker));
      setText("about-title", pick(site.about.title));
      setHTML(
        "about-paragraphs",
        pick(site.about.paragraphs)
          .map((para) => `<p>${para}</p>`)
          .join("")
      );
      setText("about-quote", `“${pick(site.about.quote)}”`);
      setText("about-quote-source", pick(site.about.quoteSource));

      /* ---- now ---- */
      setText("now-kicker", pick(site.now.kicker));
      setText("now-title", pick(site.now.title));
      setHTML(
        "now-list",
        site.now.items
          .map(
            (item) => `
            <li class="now-item">
              <span class="label now-item__date">${pick(item.date)}</span>
              <p>${pick(item.text)}</p>
            </li>`
          )
          .join("")
      );

      /* ---- store teaser ---- */
      setText("store-kicker", pick(site.store.kicker));
      setText("store-title", pick(site.store.title));
      setText("store-text", pick(site.store.text));
      setText("store-button", pick(site.store.button));
      setText("store-modal-title", pick(site.store.modalTitle));
      setText("store-modal-text", pick(site.store.modalText));

      /* ---- contact ---- */
      setText("contact-kicker", pick(site.contact.kicker));
      setText("contact-title", pick(site.contact.title));
      setText("contact-text", pick(site.contact.text));
      setText("contact-business", pick(site.contact.business));
      setText("contact-note", pick(site.contact.note));

      const email = document.getElementById("contact-email");
      if (email) {
        email.textContent = links.email;
        email.href = `mailto:${links.email}`;
      }

      const socials = document.getElementById("social-links");
      if (socials) {
        socials.innerHTML = `
          <li><a href="${links.facebook}" rel="noopener" target="_blank">Facebook</a></li>
          <li><a href="${links.flickr}" rel="noopener" target="_blank">Flickr</a></li>
          <li><a href="${links.youtube}" rel="noopener" target="_blank">YouTube</a></li>
          <li><a href="${links.commons}" rel="noopener" target="_blank">Wikimedia Commons</a></li>
        `;
      }

      /* ---- footer note ---- */
      setText("footer-about", t("footer.about"));
    };

    render();
    onLangChange(render);
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsContent.initContent = initContent;

__nsContent.initContent = initContent;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_cont = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_cont) {
__pub_cont({ initContent: initContent });
}
