(() => {
const __nsUi = (window.Sened = window.Sened || {});
/* ==========================================================================
     ui.js — shared interface behaviour: mobile menu, store modal, lightbox,
     scroll reveal. Nothing here knows about the content of any page.
     ========================================================================== */

/* No dependencies — pure DOM behaviour. */

/* ---- mobile menu --------------------------------------------------------- */

function initMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const panel = document.getElementById("menu-panel");
    if (!toggle || !panel) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      panel.dataset.open = String(open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960) setOpen(false);
    });
}

/* ---- modal (the store "coming soon") ------------------------------------ */

function initModal() {
    const modal = document.getElementById("modal");
    if (!modal) return;

    const card = modal.querySelector(".modal__card");
    const closeBtn = modal.querySelector(".modal__close");
    let lastFocused = null;

    const open = () => {
      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    };

    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      lastFocused?.focus?.();
    };

    document.querySelectorAll("[data-open-store]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        open();
      });
    });

    closeBtn?.addEventListener("click", close);
    modal.querySelectorAll("[data-close-modal]").forEach((btn) =>
      btn.addEventListener("click", close)
    );
    modal.querySelector(".modal__backdrop")?.addEventListener("click", close);

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "Tab" && card) {
        /* keep tabbing inside the dialog */
        const focusables = card.querySelectorAll(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
}

/* ---- lightbox ------------------------------------------------------------ */

function initLightbox() {
    const box = document.getElementById("lightbox");
    if (!box) return;

    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = box.querySelector(".lightbox__close");
    let lastFocused = null;

    const close = () => {
      box.hidden = true;
      document.body.style.overflow = "";
      imgEl.removeAttribute("src");
      lastFocused?.focus?.();
    };

    const open = (src, alt, caption) => {
      lastFocused = document.activeElement;
      imgEl.src = src;
      imgEl.alt = alt || "";
      captionEl.textContent = caption || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-lightbox]");
      if (!trigger) return;
      event.preventDefault();
      open(
        trigger.dataset.lightbox,
        trigger.dataset.alt || "",
        trigger.dataset.caption || ""
      );
    });

    closeBtn.addEventListener("click", close);
    box.addEventListener("click", (event) => {
      if (event.target === box || event.target.classList.contains("lightbox__stage")) {
        close();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (!box.hidden && event.key === "Escape") close();
    });
}

/* ---- scroll reveal -------------------------------------------------------- */

function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => (el.dataset.revealed = "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.revealed = "true";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
      observer.observe(el);
    });
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsUi.initMenu = initMenu;
__nsUi.initModal = initModal;
__nsUi.initLightbox = initLightbox;
__nsUi.initReveal = initReveal;

__nsUi.initMenu = initMenu;
__nsUi.initModal = initModal;
__nsUi.initLightbox = initLightbox;
__nsUi.initReveal = initReveal;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_ui = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_ui) {
__pub_ui({ initMenu: initMenu, initModal: initModal, initLightbox: initLightbox, initReveal: initReveal });
}
