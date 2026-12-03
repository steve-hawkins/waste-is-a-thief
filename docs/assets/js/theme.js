(function () {
  var STORAGE_KEY = "theme";
  var root = document.documentElement;
  var mql = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function getStoredTheme() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
  }

  function getSystemTheme() {
    return mql && mql.matches ? "dark" : "light";
  }

  function getActiveTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return getStoredTheme() || getSystemTheme();
  }

  function updateButton(btn) {
    if (!btn) return;
    var active = getActiveTheme();
    var next = active === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function init() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    btn.hidden = false;
    updateButton(btn);

    btn.addEventListener("click", function () {
      var next = getActiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      saveTheme(next);
      updateButton(btn);
    });

    var onSystemChange = function () {
      if (!getStoredTheme()) {
        root.removeAttribute("data-theme");
        updateButton(btn);
      }
    };

    if (mql) {
      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", onSystemChange);
      } else if (typeof mql.addListener === "function") {
        mql.addListener(onSystemChange);
      }
    }

    window.addEventListener("storage", function (e) {
      if (e.key !== STORAGE_KEY) return;
      if (e.newValue === "light" || e.newValue === "dark") {
        root.setAttribute("data-theme", e.newValue);
      } else {
        root.removeAttribute("data-theme");
      }
      updateButton(btn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
