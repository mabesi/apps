(function (global) {
  "use strict";

  const FLAGS = {
    pt: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-br"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-br)"><rect width="24" height="18" fill="#009C3B"/><path d="M12 2.4 21.6 9 12 15.6 2.4 9z" fill="#FFDF00"/><circle cx="12" cy="9" r="4.2" fill="#002776"/><path d="M7.9 9.8c2.4-1.5 5.8-1.5 8.2 0" fill="none" stroke="#fff" stroke-width="1.15" stroke-linecap="round"/></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>',
    en: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-us"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-us)"><rect width="24" height="18" fill="#fff"/><g fill="#B22234"><rect y="0" width="24" height="2.57"/><rect y="5.14" width="24" height="2.57"/><rect y="10.28" width="24" height="2.57"/><rect y="15.42" width="24" height="2.58"/></g><rect width="10" height="9.6" fill="#3C3B6E"/><g fill="#fff"><circle cx="2" cy="2" r="0.55"/><circle cx="5" cy="2" r="0.55"/><circle cx="8" cy="2" r="0.55"/><circle cx="3.5" cy="4.4" r="0.55"/><circle cx="6.5" cy="4.4" r="0.55"/><circle cx="2" cy="6.8" r="0.55"/><circle cx="5" cy="6.8" r="0.55"/><circle cx="8" cy="6.8" r="0.55"/></g></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>',
    es: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-es"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-es)"><rect width="24" height="18" fill="#AA151B"/><rect y="4.5" width="24" height="9" fill="#F1BF00"/></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>',
  };

  const CLIP_IDS = { pt: "pf-br", en: "pf-us", es: "pf-es" };

  function flagMarkup(lang, index) {
    const svg = FLAGS[lang];
    const base = CLIP_IDS[lang];
    if (!svg || !base) return "";
    const id = base + "-" + index;
    return svg
      .replace(new RegExp('id="' + base + '"', "g"), 'id="' + id + '"')
      .replace(new RegExp("url\\(#" + base + "\\)", "g"), "url(#" + id + ")");
  }

  function fill(root) {
    const scope = root || document;
    scope.querySelectorAll(".langflag[data-lang]").forEach((button, index) => {
      const lang = button.dataset.lang;
      if (!FLAGS[lang] || button.querySelector("svg")) return;
      button.innerHTML = flagMarkup(lang, index);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => fill());
  } else {
    fill();
  }

  global.MabesiFlags = { fill: fill, markup: flagMarkup, raw: FLAGS };
})(window);
