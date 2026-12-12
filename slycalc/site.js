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
})();
