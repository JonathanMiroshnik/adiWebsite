/* ==========================================================================
   loader.js — the only file the page loads directly.

   Two ways to run the same sources, no build step either way:

   1. ES module mode (http/https) — every file is fetched and evaluated as a
      real module. Before each import this loader installs a global
      `__moduleBridge` factory; the file's trailing bridge calls it and
      publishes its real exports (which the module's own imports then use).
      Genuine modules, genuine imports, and the only shared global is
      window.Sened.

   2. Classic mode (file://, or a browser without ES modules) — the same files
      are injected as plain <script> tags in dependency order. They are valid
      classic scripts because their one piece of module syntax (the trailing
      `import.meta`-free bridge) degrades to "publish on window.Sened" when
      `__moduleBridge` is undefined. This is what makes double-clicking
      index.html work.

   window.Sened is the single shared namespace in both modes.
   ========================================================================== */

(function () {
  "use strict";

  var S = (window.Sened = window.Sened || {});

  /* Dependency order: data → helpers → i18n → behaviour → main. */
  var FILES = [
    ["util", "js/util.js"],
    ["credits", "js/data/credits.js"],
    ["projects", "js/data/projects.js"],
    ["site", "js/data/site.js"],
    ["i18n", "js/i18n.js"],
    ["intro", "js/intro.js"],
    ["portfolio", "js/portfolio.js"],
    ["projectPage", "js/project-page.js"],
    ["content", "js/content.js"],
    ["ui", "js/ui.js"],
    ["main", "js/main.js"],
  ];

  /* ---- 1. ES module mode ------------------------------------------------- */

  function runAsModules() {
    var chain = Promise.resolve();
    FILES.forEach(function (pair) {
      var id = pair[0];
      var url = pair[1];
      chain = chain.then(function () {
        /* The factory each file's bridge calls to publish its exports. */
        window.__moduleBridge = function (exports) {
          S[id] = exports;
          for (var key in exports) {
            if (Object.prototype.hasOwnProperty.call(exports, key)) S[key] = exports[key];
          }
        };
        return fetch(url)
          .then(function (r) {
            return r.text();
          })
          .then(function (source) {
            var blobUrl = URL.createObjectURL(
              new Blob([source], { type: "text/javascript" })
            );
            return import(blobUrl).then(function (module) {
              URL.revokeObjectURL(blobUrl);
              return module;
            });
          });
      });
    });
    return chain.then(function () {
      delete window.__moduleBridge;
      S.booted = true;
    });
  }

  /* ---- 2. classic mode --------------------------------------------------- */

  function runAsClassic() {
    delete window.__moduleBridge; /* ensure the bridges take the classic path */
    (function load(index) {
      if (index >= FILES.length) {
        S.booted = true;
        return;
      }
      var script = document.createElement("script");
      script.src = FILES[index][1];
      script.onload = script.onerror = function () {
        load(index + 1);
      };
      document.body.appendChild(script);
    })(0);
  }

  /* ---- choose ------------------------------------------------------------- */

  if (S.booted) return; /* already booted */

  if (location.protocol === "file:") {
    runAsClassic();
  } else {
    runAsModules().catch(function (error) {
      console.error("ES module boot failed, trying classic scripts:", error);
      runAsClassic();
    });
  }
})();