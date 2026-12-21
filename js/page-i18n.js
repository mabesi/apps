(function () {
  "use strict";

  const config = window.PAGE_I18N || {};
  const LANGS = ["pt", "en", "es"];
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
  const STORAGE_KEY = "mabesi-lang";

  const TEXT = config.text || {};
  const ATTRS = config.attrs || {};
  const META = config.meta || {};
  const SKIP = new Set(config.skip || []);
  const SKIP_SELECTOR = [
    "script",
    "style",
    "svg",
    "noscript",
    "pre",
    "[data-i18n-skip]",
    ...(config.skipSelectors || []),
  ].join(",");

  let current = "pt";
  const listeners = [];
  const missing = new Set();

  function normalize(value) {
    if (!value) return null;
    const base = String(value).toLowerCase().split("-")[0];
    return LANGS.includes(base) ? base : null;
  }

  function clean(value) {
    return String(value).replace(/\s+/g, " ").trim();
  }

  function readStored() {
    try {
      return normalize(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  }

  function store(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* storage indisponível */
    }
  }

  function clearUrlLang() {
    try {
      const url = new URL(location.href);
      if (!url.searchParams.has("lang")) return;
      url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* History API indisponível */
    }
  }

  function translateText() {
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      if (!node._i18nKey) node._i18nKey = clean(node.nodeValue);
      const key = node._i18nKey;
      const entry = TEXT[key];
      const raw = node.nodeValue;
      const lead = (raw.match(/^\s*/) || [""])[0];
      const trail = (raw.match(/\s*$/) || [""])[0];

      if (!entry) {
        if (current !== "pt" && !SKIP.has(key)) missing.add(key);
        if (current === "pt") node.nodeValue = lead + key + trail;
        return;
      }

      const value = current === "pt" ? key : entry[current];
      if (value === undefined) {
        if (current !== "pt" && !SKIP.has(key)) missing.add(key);
        return;
      }
      node.nodeValue = lead + value + trail;
    });
  }

  function translateAttrs() {
    if (!document.body) return;
    document
      .querySelectorAll("[alt], [aria-label], [title], [placeholder]")
      .forEach((el) => {
        if (el.closest("[data-i18n-skip]") || el.closest(".langs") || el.matches(".langflag")) return;
        ["alt", "aria-label", "title", "placeholder"].forEach((attr) => {
          if (!el.hasAttribute(attr)) return;
          const rawValue = el.getAttribute(attr);
          if (!rawValue || !rawValue.trim()) return;
          if (!el._i18nAttrs) el._i18nAttrs = {};
          if (!el._i18nAttrs[attr]) el._i18nAttrs[attr] = clean(rawValue);
          const key = el._i18nAttrs[attr];
          const entry = ATTRS[key];
          if (!entry) {
            if (current !== "pt" && !SKIP.has(key)) missing.add(key);
            if (current === "pt") el.setAttribute(attr, key);
            return;
          }
          const value = current === "pt" ? key : entry[current];
          if (value === undefined) {
            if (current !== "pt" && !SKIP.has(key)) missing.add(key);
            return;
          }
          el.setAttribute(attr, value);
        });
      });
  }

  function updateMeta() {
    const meta = META[current] || META.pt;
    if (!meta) return;
    if (meta.title) document.title = meta.title;

    const set = (selector, attr, value) => {
      if (!value) return;
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    const description = meta.description || "";
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", meta.ogTitle || meta.title);
    set('meta[property="og:description"]', "content", meta.ogDescription || description);
    set('meta[property="og:locale"]', "content", meta.locale);
    set('meta[name="twitter:title"]', "content", meta.twitterTitle || meta.title);
    set('meta[name="twitter:description"]', "content", meta.twitterDescription || description);
  }

  function syncButtons() {
    document.querySelectorAll(".langflag[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === current));
    });
  }

  function apply(lang, options) {
    const opts = options || {};
    current = LANGS.includes(lang) ? lang : "pt";
    missing.clear();

    document.documentElement.lang = HTML_LANG[current];
    translateText();
    translateAttrs();
    updateMeta();
    syncButtons();

    if (opts.persist) store(current);
    if (typeof config.onChange === "function") config.onChange(current);
    listeners.forEach((listener) => listener(current));
  }

  function init() {
    document.querySelectorAll(".langflag[data-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        apply(button.dataset.lang, { persist: true });
        clearUrlLang();
      });
    });

    let raw = null;
    try {
      raw = new URLSearchParams(location.search).get("lang");
    } catch (error) {
      raw = null;
    }
    const urlLang = normalize(raw);
    const initial = urlLang || readStored() || "pt";

    apply(initial, { persist: Boolean(urlLang) });
    if (raw !== null) clearUrlLang();
  }

  window.PageI18n = {
    apply,
    onChange(listener) {
      listeners.push(listener);
    },
    missing() {
      return Array.from(missing);
    },
    get lang() {
      return current;
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
