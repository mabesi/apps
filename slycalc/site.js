(() => {
  "use strict";

  const menu = document.querySelector(".menu");
  const nav = document.getElementById("nav");
  const I18n = window.SlycalcI18n;

  function tr(key) {
    return I18n ? I18n.t(key) : key;
  }

  function syncMenuLabel() {
    if (!menu || !nav) return;
    const key = nav.classList.contains("is-open") ? "menu.close" : "menu.open";
    menu.setAttribute("aria-label", tr(key));
  }

  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
    syncMenuLabel();
  }

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
      syncMenuLabel();
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    nav.querySelectorAll(".lang-option").forEach((button) => {
      button.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (nav.classList.contains("is-open")) {
        closeMenu();
        menu.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) closeMenu();
    });
  }

  syncMenuLabel();

  const topbar = document.querySelector(".topbar");
  const links = Array.from(document.querySelectorAll(".nav a[data-nav]"));
  const sections = links
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  function onScroll() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 8);

    let active = null;
    const line = window.scrollY + 140;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top + window.scrollY <= line) active = section.id;
    });
    links.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === active);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- theme showcase ---------- */

  const themeShot = document.getElementById("theme-shot");
  if (themeShot) {
    const themeCaption = document.getElementById("theme-caption");
    const themeNote = document.getElementById("theme-note");
    const themeOpen = document.querySelector(".themes__open");
    const themeButtons = Array.from(document.querySelectorAll(".theme-pick"));
    const modeButtons = Array.from(document.querySelectorAll(".mode-pick"));
    const themeNames = { xen: "Xen", modern: "Modern", ember: "Ember", orchid: "Orchid" };
    const modes = ["escuro", "claro"];

    let selectedTheme = "xen";
    let selectedMode = "escuro";

    function modeName(mode) {
      return tr(mode === "escuro" ? "mode.dark" : "mode.light");
    }

    function renderTheme() {
      const name = themeNames[selectedTheme];
      const currentMode = modeName(selectedMode);
      const note = tr(`theme.${selectedTheme}.${selectedMode}`);

      themeShot.src = `img/home-${selectedTheme}-${selectedMode}.webp?v=1`;
      themeShot.alt = tr("theme.alt")
        .replace("{theme}", name)
        .replace("{mode}", currentMode.toLowerCase())
        .replace("{note}", note);
      themeCaption.textContent = `${name} · ${currentMode}`;
      themeNote.textContent = note;
      themeOpen.setAttribute(
        "aria-label",
        tr("theme.openAria")
          .replace("{theme}", name)
          .replace("{mode}", currentMode.toLowerCase()),
      );

      themeButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.theme === selectedTheme));
      });
      modeButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.mode === selectedMode));
      });
    }

    themeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectedTheme = button.dataset.theme;
        renderTheme();
      });
    });

    modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectedMode = button.dataset.mode;
        renderTheme();
      });
    });

    renderTheme();

    if (I18n) {
      I18n.onChange(() => {
        renderTheme();
        syncMenuLabel();
      });
    }

    function preloadThemes() {
      const connection = navigator.connection;
      if (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ""))) {
        return;
      }
      Object.keys(themeNames).forEach((theme) => {
        modes.forEach((mode) => {
          const image = new Image();
          image.src = `img/home-${theme}-${mode}.webp?v=1`;
        });
      });
    }

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(preloadThemes, { timeout: 2500 });
    } else {
      window.addEventListener("load", preloadThemes, { once: true });
    }
  }

  /* ---------- gallery lightbox ---------- */

  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lightboxImg = lightbox.querySelector(".lightbox__img");
    const lightboxCaption = lightbox.querySelector(".lightbox__caption");
    const closeButton = lightbox.querySelector(".lightbox__close");
    const triggers = Array.from(document.querySelectorAll(".shot__open"));
    const pageRegions = Array.from(document.querySelectorAll(".topbar, main, .foot"));
    let lastFocus = null;

    function openLightbox(trigger) {
      const source = trigger.querySelector("img");
      if (!source || !lightboxImg) return;
      const figure = trigger.closest("figure");
      const caption = figure ? figure.querySelector("figcaption") : null;
      const captionParts = caption
        ? Array.from(caption.children)
            .map((child) => child.textContent.trim())
            .filter(Boolean)
        : [];

      lastFocus = trigger;
      lightboxImg.src = source.currentSrc || source.src;
      lightboxImg.alt = source.alt || "";
      lightboxCaption.textContent = captionParts.length
        ? captionParts.join(" · ")
        : caption
          ? caption.textContent.replace(/\s+/g, " ").trim()
          : "";

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      pageRegions.forEach((region) => {
        region.inert = true;
      });
      closeButton.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      pageRegions.forEach((region) => {
        region.inert = false;
      });
      if (lastFocus) lastFocus.focus();
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => openLightbox(trigger));
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((element) => {
      element.addEventListener("click", closeLightbox);
    });

    lightboxImg.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
    });
  }
})();
