# Adi Sened — artist portfolio (front-end only)

A mobile-first, bilingual (English / עברית, full RTL) portfolio site for the
Israeli street artist **Adi Sened** — the "Kufsonim" guy. It opens with an
animated SVG "motion piece" (ADI SENED → DRAWS → SQUARES → RECTANGLES →
EMOTIONS → SPACE) that can be skipped with one click / tap, and continues into
the portfolio: exhibitions and street projects, each on its own page.

No build step, no framework — plain HTML, CSS and ES modules.

---

## Run it

```bash
cd adiWebsite
python3 -m http.server 8080
# → http://localhost:8080
```

Any static server works (`npx serve`, nginx, GitHub Pages, …). You can also
simply **double-click `index.html`** — it runs from `file://` too (see
"How scripts load" below), so no server is required to look at it.

---

## Structure

```
index.html            home: intro motion piece + hero, work, about, now, store, contact
project.html          one exhibition / project (renders from ?id=… into #project-root)

css/
  tokens.css          design tokens: colour, type scale, space, easing, RTL tweaks
  base.css            reset, typography, a11y helpers, reduced-motion rules
  layout.css          page skeleton: header, sections, grids, footer, project layout
  components.css      buttons, cards, badges, figures, modal, lightbox, reveal…
  intro.css           every movement of the opening animation

js/
  loader.js           the only script the page loads; boots as ES modules
                      over http(s) or as classic scripts from file://
  main.js             entry point, wires the modules per page
  i18n.js             EN/HE message catalogue, language state, dir/lang switching
  intro.js            intro timeline, morphing squares, skip handling
  portfolio.js        renders the project grid (home)
  project-page.js     renders one project page
  content.js          places the editorial copy from data/site.js
  ui.js               mobile menu, store modal, lightbox, scroll reveal
  util.js             tiny helpers (escaping, image paths)
                      (each file ends with a small "module bridge" — see below)
  data/
    site.js           hero / about / now / store / contact copy + links
    projects.js       the portfolio content model (bilingual)
    credits.js        generated map: image slug → Wikimedia Commons source page

assets/
  img/                photos, ≈1280px wide
  img/thumbs/         500px card thumbnails
  favicon.svg

tools/
  fetch_images.py     re-downloads all photos from Wikimedia Commons
```

### Design rules used throughout

* **Mobile first.** Every rule in `layout.css` / `components.css` is the
  small-screen version; larger screens only get additions in `min-width` queries.
* **Logical properties only** (`margin-inline`, `inset-inline-start`, …), so the
  Hebrew version mirrors the entire layout by just setting `dir="rtl"` — no
  duplicated CSS. A few intentional RTL details (mirrored arrows, mirrored card
  shadows) live in `components.css`.
* **Content is data.** Nothing in the portfolio is hard-coded in markup: the
  grid and the project pages are rendered from `js/data/projects.js`, and the
  editorial copy lives in `js/data/site.js`. Both are `{ en, he }` objects.

---

## How scripts load (modules *and* file://)

The same sources run two ways, with **no build step** in either case.
`index.html` loads only `js/loader.js`; that file decides how to boot:

1. **ES module mode** (http/https). `loader.js` fetches each source and
   evaluates it as a real module. Each file ends with a tiny *module bridge*;
   `loader.js` installs a `__moduleBridge` factory before importing, and the
   bridge publishes the file's real exports through it. Genuine modules,
   genuine `const` imports, and the only shared global is `window.Sened`.
2. **Classic-script mode** (`file://`, or a browser without ES modules). The
   same files are injected as plain `<script>` tags in dependency order. Each
   file is a valid classic script: its body is wrapped in an IIFE (so nothing
   collides in the shared script scope), it reads its dependencies from
   `window.Sened`, and its bridge is inert because `__moduleBridge` is simply
   undefined there. This is what makes double-clicking `index.html` work —
   the module path is CORS-blocked on `file://`, but classic scripts are not.

Why bother? ES modules give a real dependency graph, file-scoped privacy and
named imports — the idiomatic way to keep a multi-file front end maintainable.
Classic scripts are the one thing that still runs everywhere with zero tooling.
This setup keeps the first as the primary mode and uses the second purely as
the universal fallback. `window.Sened` is the single shared namespace on the
fallback path; nothing else leaks to global scope.

---

## The intro

`js/intro.js` + `css/intro.css` implement six word-scenes, each with its own
graphic, driven by one `data-scene` attribute on `#intro`:

| Scene | Word | Graphic |
| --- | --- | --- |
| `adi-sened` | ADI SENED / עדי סנד | a Kufson assembles itself (head → eyes → arms → legs) |
| `draws` | DRAWS / מצייר | a line draws a building, the pen is a square, a cut-out mark lands |
| `squares` | SQUARES / ריבועים | 15 squares pop in, one after another, centre-out |
| `rectangles` | RECTANGLES / מלבנים | the same 15 squares stretch into a façade of windows |
| `emotions` | EMOTIONS / רגשות | five of them converge into a face (blinking, changing its mood) |
| `space` | SPACE / חלל | everything lets go and drifts out; a perspective grid keeps going |

* **Skip:** clicking / tapping *anywhere*, the skip button, or Esc/Enter/Space.
  The hint is a small square with a **cursor** (fine pointer) or a **hand**
  (touch) in it — chosen automatically via `matchMedia`.
* **Once per session:** the intro is skipped on return visits
  (`sessionStorage.sened.introSeen`), and can be replayed from the footer.
* **`prefers-reduced-motion`:** the intro is skipped entirely.
* **Preview helpers** (handy while tuning):
  * `index.html?scene=draws` — freeze one scene (no timeline),
  * `index.html?still=1` — freeze the first scene,
  * `index.html?intro=1` — force the intro even if already seen.

The 15 morphing squares are generated from the `CELLS` table in `intro.js`
(`home` position, `rect` stretch factors, `face` position, drift direction) —
change those numbers to change the choreography.

---

## Editing content

* **Add a project:** append an object to `projects` in `js/data/projects.js`
  (`id`, `year`, `type`, `title/place/role/summary/body` in both languages,
  `cover` slug and `images[]`). It appears in the grid and gets its own page at
  `project.html?id=<id>` automatically.
* **Copy, about, "now" items, store teaser:** `js/data/site.js`.
* **Interface strings (buttons, labels, intro words):** `js/i18n.js`.
* **Look & feel:** `css/tokens.css` (colours, type, spacing). The site is built
  from ink + paper + four "spray" accents.
* **Contact e-mail and social links:** `js/data/site.js` → `links`.
  > ⚠️ `hello@adisened.com` is a **placeholder** — replace it with the real
  > studio address before publishing.

---

## Photographs & credits

All photographs come from Wikimedia Commons (freely licensed, CC BY-SA / CC0)
and are credited per image with a link back to the source file page
(`js/data/credits.js`, generated by `tools/fetch_images.py`). Artworks
themselves are © Adi Sened.

To re-download or refresh the images:

```bash
python3 tools/fetch_images.py   # writes assets/img + assets/img/thumbs
```

(Wikimedia only serves a fixed set of thumbnail widths; the script uses 1280px
and derives 500px thumbnails locally.)

The text of the "Now" section and the project descriptions is written from
public sources about the artist (Wikipedia, press coverage) as sample copy —
worth reviewing with the artist before publishing.

---

## Browser support

Current evergreen browsers (Chrome, Edge, Firefox, Safari) run the ES module
path; anything older — or `file://` — falls back to the classic-script path.
Needs CSS custom properties, `aspect-ratio`, `clamp()` and `matchMedia`, all
baseline for years. No dependencies, no tracking, no network calls except the
optional Google Fonts stylesheet (Heebo); the site degrades to system fonts
when offline.
