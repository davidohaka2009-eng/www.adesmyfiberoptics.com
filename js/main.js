/**
 * ADESMY Fiber Optics — Shared Navigation & Legacy Hash Redirects
 */
(function () {
  "use strict";

  var config = window.ADESMY_CONFIG || {};

  // 1. Redirect legacy single-page hash links (e.g. /#/services -> /services)
  function handleLegacyHashRoute() {
    var hash = window.location.hash;
    var map = config.legacyHashRoutes || {};
    if (hash && Object.prototype.hasOwnProperty.call(map, hash)) {
      var target = map[hash];
      if (target !== window.location.pathname) {
        window.location.replace(target);
      } else {
        window.history.replaceState(null, "", target);
      }
    }
  }

  // 2. Highlight active navigation link based on current URL path
  function syncActiveNav() {
    var currentPath = window.location.pathname
      .replace(/\/index\.html$/i, "/")
      .replace(/\.html$/i, "")
      .replace(/\/+$/, "") || "/";

    var links = document.querySelectorAll(".site-nav a[data-route]");
    links.forEach(function (link) {
      var isMatch = link.getAttribute("data-route") === currentPath;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // 3. Mobile navigation menu toggle with keyboard & outside-click handling
  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });
  }

  handleLegacyHashRoute();
  window.addEventListener("hashchange", handleLegacyHashRoute);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      syncActiveNav();
      initMobileNav();
    });
  } else {
    syncActiveNav();
    initMobileNav();
  }
})();
