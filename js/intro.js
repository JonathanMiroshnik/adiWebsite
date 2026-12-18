(() => {
const __nsIntro = (window.Sened = window.Sened || {});
const { esc, t, onLangChange } = __nsIntro;
/* ==========================================================================
     intro.js — the opening motion piece.

     Six scenes ("ADI SENED → DRAWS → SQUARES → RECTANGLES → EMOTIONS → SPACE")
     are driven by one data-scene attribute on .intro; every movement itself is
     defined in css/intro.css. This file only:
       1. builds the 15 morphing squares,
       2. fits the SVG board to the screen,
       3. walks the scene timeline,
       4. handles skip (click / tap / key) and reduced-motion.
     ========================================================================== */

/* Dependencies come from the shared window.Sened namespace. */

/* ---- scene timeline ------------------------------------------------------ */

const SCENES = [
    { id: "adi-sened", duration: 2500 },
    { id: "draws", duration: 2300 },
    { id: "squares", duration: 2400 },
    { id: "rectangles", duration: 2200 },
    { id: "emotions", duration: 2400 },
    { id: "space", duration: 2600 },
];

const FADE_MS = 650;
const STORAGE_KEY = "sened.introSeen";
const SVG_NS = "http://www.w3.org/2000/svg";

/* ---- the morphing squares ------------------------------------------------
     Each cell has three states: a square in the grid (home), a rectangle in the
     façade (rect) and a part of the face (face). "out" is computed — everything
     drifts away from the centre for the SPACE scene.
     ------------------------------------------------------------------------ */

const CELLS = [
    { i: 0, tone: "ink", home: [186, 88], rect: [1.18, 0.62], face: [152, 118, 0.26, 0.26], fo: 0.42 },
    { i: 1, tone: "red", home: [288, 88], rect: [0.92, 0.62], face: [246, 58, 0.2, 0.2], fo: 0.42 },
    { i: 2, tone: "ink", home: [390, 88], rect: [1.3, 0.62], face: [352, 166, 0.35, 0.35], fo: 0 },
    { i: 3, tone: "blue", home: [492, 88], rect: [0.86, 0.62], face: [464, 220, 0.2, 0.2], fo: 0 },
    { i: 4, tone: "ink", home: [594, 88], rect: [1.12, 0.62], face: [556, 64, 0.22, 0.22], fo: 0.42 },
    { i: 5, tone: "yellow", home: [186, 194], rect: [0.58, 1.32], face: [142, 236, 0.22, 0.22], fo: 0.42 },
    { i: 6, tone: "ink", home: [288, 194], rect: [0.5, 1.32], face: [390, 241, 0.92, 0.2], fo: 0 },
    { i: 7, tone: "ink", home: [390, 194], rect: [0.62, 1.32], face: [390, 194, 2.15, 2.15], fo: 0 },
    { i: 8, tone: "red", home: [492, 194], rect: [0.52, 1.32], face: [316, 220, 0.2, 0.2], fo: 0 },
    { i: 9, tone: "ink", home: [594, 194], rect: [0.58, 1.32], face: [652, 228, 0.26, 0.26], fo: 0.42 },
    { i: 10, tone: "ink", home: [186, 300], rect: [1.42, 0.34], face: [156, 330, 0.2, 0.2], fo: 0.42 },
    { i: 11, tone: "blue", home: [288, 300], rect: [1.28, 0.34], face: [252, 352, 0.24, 0.24], fo: 0.42 },
    { i: 12, tone: "ink", home: [390, 300], rect: [1.68, 0.34], face: [428, 166, 0.35, 0.35], fo: 0 },
    { i: 13, tone: "yellow", home: [492, 300], rect: [1.24, 0.34], face: [536, 352, 0.22, 0.22], fo: 0.42 },
    { i: 14, tone: "ink", home: [594, 300], rect: [1.38, 0.34], face: [640, 322, 0.24, 0.24], fo: 0.42 },
];

const CENTRE = [400, 230];

function buildCells(host) {
    CELLS.forEach((cell) => {
      const [x, y] = cell.home;
      const [rx, ry] = cell.rect;
      const [fx, fy, fsx, fsy] = cell.face;
      const ox = Math.round((x - CENTRE[0]) * 1.6);
      const oy = Math.round((y - CENTRE[1]) * 1.6);

      const group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", "cell");
      group.setAttribute("data-tone", cell.tone);
      group.style.cssText = [
        `--i:${cell.i}`,
        `--x:${x}px`,
        `--y:${y}px`,
        `--rx:${rx}`,
        `--ry:${ry}`,
        `--fx:${fx}px`,
        `--fy:${fy}px`,
        `--fsx:${fsx}`,
        `--fsy:${fsy}`,
        `--fo:${cell.fo}`,
        `--ox:${ox}px`,
        `--oy:${oy}px`,
      ].join(";");

      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("class", "cell__fill");
      rect.setAttribute("x", "-46");
      rect.setAttribute("y", "-46");
      rect.setAttribute("width", "92");
      rect.setAttribute("height", "92");
      group.appendChild(rect);
      host.appendChild(group);
    });
}

/* ---- fitting the art board to the screen -------------------------------- */

function fitArt(svg) {
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const aspect = box.width / box.height;
    /* Never crop horizontally: the whole art board (120–680 of it) must stay
       visible on a phone, so the viewBox is at least 560 units wide. */
    const width = Math.max(560, Math.min(800, 500 * aspect));
    const height = width / aspect;
    svg.setAttribute(
      "viewBox",
      `${((800 - width) / 2).toFixed(1)} ${((500 - height) / 2).toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}`
    );
}

/* ---- safe storage -------------------------------------------------------- */

const store = {
    get(key) {
      try {
        return window.sessionStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window.sessionStorage.setItem(key, value);
      } catch {
        /* ignore */
      }
    },
};

/* ---- the controller ------------------------------------------------------ */

function initIntro({ onDone } = {}) {
    const root = document.getElementById("intro");
    if (!root) {
      onDone?.();
      return { play() {}, skip() {} };
    }

    const svg = document.getElementById("intro-art");
    const cellsHost = document.getElementById("intro-cells");
    if (cellsHost) buildCells(cellsHost);

    /* Which skip graphic to show: a cursor or a finger. */
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const setGlyph = () => {
      root.dataset.input = finePointer.matches ? "pointer" : "touch";
    };
    setGlyph();
    finePointer.addEventListener?.("change", setGlyph);

    /* Keep the skip label translated. */
    const label = root.querySelector("[data-skip-label]");
    const syncLabel = () => {
      if (!label) return;
      label.textContent = t(
        root.dataset.input === "pointer" ? "intro.skipClick" : "intro.skipTap"
      );
      root.setAttribute("aria-label", t("intro.label"));
    };
    syncLabel();
    window.addEventListener("resize", syncLabel);

    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => fitArt(svg));
    };
    window.addEventListener("resize", onResize);
    fitArt(svg);

    /* ---- timeline ---- */
    let timer = 0;
    let running = false;
    let finished = false;

    function playScene(index) {
      if (!running) return;
      if (index >= SCENES.length) {
        finish();
        return;
      }
      root.dataset.scene = SCENES[index].id;
      timer = window.setTimeout(() => playScene(index + 1), SCENES[index].duration);
    }

    function play() {
      clearTimeout(timer);
      running = true;
      finished = false;
      root.hidden = false;
      root.classList.remove("is-leaving");
      document.body.classList.add("is-intro-locked");
      fitArt(svg);
      playScene(0);
    }

    function finish({ instant = false } = {}) {
      if (finished) return;
      finished = true;
      running = false;
      clearTimeout(timer);
      store.set(STORAGE_KEY, "1");

      const cleanup = () => {
        root.hidden = true;
        root.classList.remove("is-leaving");
        document.body.classList.remove("is-intro-locked");
        onDone?.();
      };

      if (instant) {
        cleanup();
        return;
      }
      root.classList.add("is-leaving");
      window.setTimeout(cleanup, FADE_MS);
    }

    function skip() {
      finish();
    }

    /* ---- skip interactions: click / tap anywhere, or a key ---- */
    root.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".intro__lang")) return;
      skip();
    });

    root.querySelector(".intro__skip")?.addEventListener("click", (event) => {
      event.stopPropagation();
      skip();
    });

    const onKey = (event) => {
      if (!running) return;
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };
    document.addEventListener("keydown", onKey);

    /* ---- respect the user's motion preference ---- */
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* Re-run language-dependent bits when the language flips mid-intro. */
    onLangChange(syncLabel);

    const params = (() => {
      try {
        return new URL(window.location.href).searchParams;
      } catch {
        return new URLSearchParams();
      }
    })();
    
    const forceParam = params.get("intro") === "1";
    /* Preview helpers while tuning the piece: "?scene=draws" freezes one scene,
       "?still=1" freezes the first. Clicking still goes to the site. */
    const stillScene = params.get("scene");
    const stillMode = params.get("still") === "1" || stillScene !== null;

    const seen = store.get(STORAGE_KEY) === "1";
    if (stillMode) {
      root.classList.add("intro--still");
      root.dataset.scene = stillScene || SCENES[0].id;
      document.body.classList.add("is-intro-locked");
    } else if (reduced.matches && !forceParam) {
      finish({ instant: true });
    } else if (seen && !forceParam) {
      finish({ instant: true });
    } else {
      play();
    }

    return {
      play,
      skip,
      get isRunning() {
        return running;
      },
    };
}
/* Shared with the other files through the window.Sened namespace. */

/* Publish onto the shared namespace (classic path). */

__nsIntro.initIntro = initIntro;

__nsIntro.initIntro = initIntro;
})();

/* ==========================================================================
   Module bridge — inert in classic mode; publishes real exports as a module.
   ========================================================================== */
const __pub_intro = typeof __moduleBridge === "function" ? __moduleBridge : null;
if (__pub_intro) {
__pub_intro({ initIntro: initIntro });
}
