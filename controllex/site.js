(() => {
  "use strict";

  const I18N = window.CONTROLLEX_I18N;
  if (!I18N) return;

  const SUPPORTED = ["pt", "en", "es"];
  const LOCALES = { pt: "pt-BR", en: "en", es: "es" };
  const STORAGE_KEY = "mabesi-lang";
  let current = "pt";
  let toastTimer = 0;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const readStored = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const store = (lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode */
    }
  };

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const stored = readStored();
  const browser = (navigator.language || "pt").slice(0, 2).toLowerCase();
  const initial = SUPPORTED.includes(urlLang)
    ? urlLang
    : SUPPORTED.includes(stored)
      ? stored
      : SUPPORTED.includes(browser)
        ? browser
        : "pt";

  function formatNumbers(lang) {
    const formatter = new Intl.NumberFormat(LOCALES[lang] || LOCALES.pt);
    $$("[data-num]").forEach((el) => {
      const value = Number(el.dataset.num);
      if (Number.isFinite(value)) el.textContent = formatter.format(value);
    });
  }

  function setMeta(lang) {
    const dict = I18N[lang];
    if (dict["meta.title"]) document.title = dict["meta.title"];
    const description = $('meta[name="description"]');
    if (description && dict["meta.desc"]) description.setAttribute("content", dict["meta.desc"]);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle && dict["meta.title"]) ogTitle.setAttribute("content", dict["meta.title"]);
    const ogDescription = $('meta[property="og:description"]');
    if (ogDescription && dict["meta.desc"]) ogDescription.setAttribute("content", dict["meta.desc"]);
    const twitterTitle = $('meta[name="twitter:title"]');
    if (twitterTitle && dict["meta.title"]) twitterTitle.setAttribute("content", dict["meta.title"]);
    const twitterDescription = $('meta[name="twitter:description"]');
    if (twitterDescription && dict["meta.desc"]) twitterDescription.setAttribute("content", dict["meta.desc"]);
    const ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", { pt: "pt_BR", en: "en_US", es: "es_ES" }[lang] || "pt_BR");
    }
  }

  function updateUrl(lang) {
    try {
      const url = new URL(window.location.href);
      if (lang === "pt") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      const next = url.pathname + (url.search ? url.search : "") + url.hash;
      history.replaceState(null, "", next);
    } catch {
      /* file:// */
    }
  }

  function apply(lang, { updateLocation = false } = {}) {
    const dict = I18N[lang];
    if (!dict) return;
    current = lang;

    document.documentElement.lang = LOCALES[lang] || LOCALES.pt;

    $$("[data-i18n]").forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });

    $$("[data-i18n-html]").forEach((el) => {
      const value = dict[el.dataset.i18nHtml];
      if (value !== undefined) el.innerHTML = value;
    });

    $$("[data-i18n-aria-label]").forEach((el) => {
      const value = dict[el.dataset.i18nAriaLabel];
      if (value !== undefined) el.setAttribute("aria-label", value);
    });

    $$("[data-i18n-alt]").forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value !== undefined) el.setAttribute("alt", value);
    });

    $$("[data-i18n-href]").forEach((el) => {
      const value = dict[el.dataset.i18nHref];
      if (value !== undefined) el.setAttribute("href", value);
    });

    $$(".lang__btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    setMeta(lang);
    formatNumbers(lang);
    store(lang);
    if (updateLocation) updateUrl(lang);
  }

  /* ---------- language ---------- */

  $$(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang === current) return;
      apply(btn.dataset.lang, { updateLocation: true });
      closeMenu();
    });
  });

  /* ---------- copy ---------- */

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        /* fall through */
      }
    }
    return fallbackCopy(text);
  }

  function showToast(message) {
    const toast = $(".toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 1800);
  }

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ok = await copyText(btn.dataset.copy || "");
      if (!ok) return;

      const label = btn.querySelector("span[data-i18n]");
      const copied = I18N[current]["hero.copied"];
      if (label) label.textContent = copied;
      btn.classList.add("is-copied");
      showToast(copied);

      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = I18N[current]["hero.copy"];
      }, 1600);
    });
  });

  /* ---------- menu ---------- */

  const menu = $(".menu");
  const nav = $("#nav");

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

    $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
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

  /* ---------- topbar + scrollspy ---------- */

  const topbar = $(".topbar");
  const navLinks = $$('.nav a[data-nav]');
  const spySections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  function onScroll() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 8);

    let activeId = null;
    const line = window.scrollY + 150;
    for (const section of spySections) {
      if (section.getBoundingClientRect().top + window.scrollY <= line) activeId = section.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- reveal ---------- */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = $$(".reveal");
  if (reveals.length && !reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.body.classList.add("is-armed");
    reveals.forEach((el) => observer.observe(el));
  }

  /* ---------- init ---------- */

  apply(initial);

  if (urlLang === "pt") {
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    try {
      history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + url.hash);
    } catch {
      /* file:// */
    }
  }
})();
