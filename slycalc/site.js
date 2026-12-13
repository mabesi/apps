(() => {
  "use strict";

  const menu = document.querySelector(".menu");
  const nav = document.getElementById("nav");

  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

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
    const modeNames = { escuro: "Escuro", claro: "Claro" };
    const themes = {
      xen: {
        name: "Xen",
        notes: {
          escuro: "Atalhos hexagonais, obsidiana e veios âmbar.",
          claro: "Marfim mineral, âmbar escurecido e contraste alto.",
        },
      },
      modern: {
        name: "Modern",
        notes: {
          escuro: "Grafite profundo, verde e relevo sutil nos botões.",
          claro: "Superfícies claras, verde contido e teclado com relevo.",
        },
      },
      ember: {
        name: "Ember",
        notes: {
          escuro: "Brasa, cobre e operadores quentes sobre grafite.",
          claro: "Areia quente, terracota e contraste alto.",
        },
      },
      orchid: {
        name: "Orchid",
        notes: {
          escuro: "Ametista, magenta e brilho violeta sobre fundo profundo.",
          claro: "Lilás, magenta e superfícies lavanda.",
        },
      },
    };

    let selectedTheme = "xen";
    let selectedMode = "escuro";

    function renderTheme() {
      const data = themes[selectedTheme];
      const modeName = modeNames[selectedMode];
      const note = data.notes[selectedMode];

      themeShot.src = `img/home-${selectedTheme}-${selectedMode}.webp?v=1`;
      themeShot.alt = `Home do Slycalc no tema ${data.name}, modo ${modeName.toLowerCase()}: ${note}`;
      themeCaption.textContent = `${data.name} · ${modeName}`;
      themeNote.textContent = note;
      themeOpen.setAttribute(
        "aria-label",
        `Ampliar a Home do tema ${data.name} no modo ${modeName.toLowerCase()}`,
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

    function preloadThemes() {
      const connection = navigator.connection;
      if (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ""))) {
        return;
      }
      Object.keys(themes).forEach((theme) => {
        Object.keys(modeNames).forEach((mode) => {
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
