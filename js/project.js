/* Shared engine for the archived-project pages.
   Each page provides its own dictionary in <script id="i18n-data"> and
   this file supplies the chrome, the language switcher and the lightbox. */
(function (global) {
    'use strict';

    const LANGS = ['pt', 'en', 'es'];
    const STORAGE_KEY = 'mabesi-lang';
    const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };
    const LANG_LABEL = { pt: 'Português', en: 'English', es: 'Español' };

    const FLAGS = {
        pt: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-br"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-br)"><rect width="24" height="18" fill="#009C3B"/><path d="M12 2.4 21.6 9 12 15.6 2.4 9z" fill="#FFDF00"/><circle cx="12" cy="9" r="4.2" fill="#002776"/><path d="M7.9 9.8c2.4-1.5 5.8-1.5 8.2 0" fill="none" stroke="#fff" stroke-width="1.15" stroke-linecap="round"/></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>',
        en: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-us"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-us)"><rect width="24" height="18" fill="#fff"/><g fill="#B22234"><rect y="0" width="24" height="2.57"/><rect y="5.14" width="24" height="2.57"/><rect y="10.28" width="24" height="2.57"/><rect y="15.42" width="24" height="2.58"/></g><rect width="10" height="9.6" fill="#3C3B6E"/><g fill="#fff"><circle cx="2" cy="2" r="0.55"/><circle cx="5" cy="2" r="0.55"/><circle cx="8" cy="2" r="0.55"/><circle cx="3.5" cy="4.4" r="0.55"/><circle cx="6.5" cy="4.4" r="0.55"/><circle cx="2" cy="6.8" r="0.55"/><circle cx="5" cy="6.8" r="0.55"/><circle cx="8" cy="6.8" r="0.55"/></g></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>',
        es: '<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="pf-es"><rect width="24" height="18" rx="3"/></clipPath></defs><g clip-path="url(#pf-es)"><rect width="24" height="18" fill="#AA151B"/><rect y="4.5" width="24" height="9" fill="#F1BF00"/></g><rect x="0.5" y="0.5" width="23" height="17" rx="2.5" fill="none" stroke="rgba(255,255,255,.25)"/></svg>'
    };

    const COMMON = {
        pt: {
            aboutTitle: 'Sobre o projeto',
            featuresTitle: 'Destaques',
            stackTitle: 'Tecnologias',
            galleryTitle: 'Galeria',
            viewDemo: 'Ver demonstração',
            viewCode: 'Código no GitHub',
            statusLabel: 'Status',
            periodLabel: 'Período',
            roleLabel: 'Papel',
            footerNote: 'Parte do portfólio Mabesi Apps'
        },
        en: {
            aboutTitle: 'About the project',
            featuresTitle: 'Highlights',
            stackTitle: 'Technologies',
            galleryTitle: 'Gallery',
            viewDemo: 'View demo',
            viewCode: 'Code on GitHub',
            statusLabel: 'Status',
            periodLabel: 'Period',
            roleLabel: 'Role',
            footerNote: 'Part of the Mabesi Apps portfolio'
        },
        es: {
            aboutTitle: 'Sobre el proyecto',
            featuresTitle: 'Destacados',
            stackTitle: 'Tecnologías',
            galleryTitle: 'Galería',
            viewDemo: 'Ver demostración',
            viewCode: 'Código en GitHub',
            statusLabel: 'Estado',
            periodLabel: 'Período',
            roleLabel: 'Rol',
            footerNote: 'Parte del portafolio Mabesi Apps'
        }
    };

    let pageData = {};
    let current = 'pt';

    const all = function (selector) {
        return Array.prototype.slice.call(document.querySelectorAll(selector));
    };

    function readPageData() {
        const el = document.getElementById('i18n-data');
        if (!el) return {};
        try {
            return JSON.parse(el.textContent);
        } catch (error) {
            console.error('Invalid i18n data', error);
            return {};
        }
    }

    function t(key) {
        const page = pageData[current] || {};
        if (page[key] !== undefined) return page[key];
        const common = COMMON[current] || {};
        if (common[key] !== undefined) return common[key];
        const pt = pageData.pt || {};
        return pt[key] !== undefined ? pt[key] : key;
    }

    function cleanUrl() {
        try {
            const url = new URL(global.location.href);
            if (!url.searchParams.has('lang')) return;
            url.searchParams.delete('lang');
            global.history.replaceState(null, '', url.pathname + url.search + url.hash);
        } catch (error) {
            /* sem History API: mantém o parâmetro */
        }
    }

    function applyLang(lang, options) {
        const opts = options || {};
        if (LANGS.indexOf(lang) === -1) lang = 'pt';
        current = lang;

        document.documentElement.lang = HTML_LANG[lang];

        const title = t('docTitle');
        if (title && title !== 'docTitle') document.title = title;

        all('[data-i18n]').forEach(function (el) {
            const value = t(el.getAttribute('data-i18n'));
            if (value !== el.getAttribute('data-i18n')) el.textContent = value;
        });

        all('[data-i18n-alt]').forEach(function (el) {
            el.alt = t(el.getAttribute('data-i18n-alt'));
        });

        all('.langflag').forEach(function (button) {
            const active = button.dataset.lang === lang;
            button.setAttribute('aria-pressed', String(active));
        });

        if (opts.persist) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (error) {
                /* storage indisponível */
            }
        }

        if (opts.fromUrl) cleanUrl();
    }

    function pickLang() {
        try {
            const fromUrl = new URLSearchParams(global.location.search).get('lang');
            if (LANGS.indexOf(fromUrl) !== -1) return { lang: fromUrl, fromUrl: true };
        } catch (error) {
            /* URL inválida */
        }

        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (LANGS.indexOf(stored) !== -1) return { lang: stored };
        } catch (error) {
            /* storage indisponível */
        }

        const nav = String(global.navigator.language || 'pt').slice(0, 2).toLowerCase();
        return { lang: LANGS.indexOf(nav) !== -1 ? nav : 'pt' };
    }

    function buildTopbar() {
        const header = document.createElement('header');
        header.className = 'topbar';
        header.innerHTML = '<div class="topbar__inner">' +
            '<a class="topbar__brand" href="../">Mabesi <span>Apps</span></a>' +
            '<div class="langs" role="group" aria-label="Idioma / Language">' +
            LANGS.map(function (lang) {
                return '<button type="button" class="langflag" data-lang="' + lang +
                    '" aria-label="' + LANG_LABEL[lang] + '" aria-pressed="false">' + FLAGS[lang] + '</button>';
            }).join('') +
            '</div></div>';
        document.body.insertBefore(header, document.body.firstChild);

        header.querySelectorAll('.langflag').forEach(function (button) {
            button.addEventListener('click', function () {
                applyLang(button.dataset.lang, { persist: true });
            });
        });
    }

    function buildFooter() {
        const footer = document.createElement('footer');
        footer.className = 'pagefooter';
        footer.innerHTML = '<p><span data-i18n="footerNote"></span> · <a href="../">apps.mabesi.dev</a></p>';
        document.body.appendChild(footer);
    }

    function setupLightbox() {
        const images = all('.gallery img');
        if (!images.length) return;

        const overlay = document.createElement('div');
        overlay.className = 'lightbox';
        overlay.hidden = true;
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', 'Imagem ampliada');
        const big = document.createElement('img');
        overlay.appendChild(big);
        document.body.appendChild(overlay);

        const close = function () {
            overlay.hidden = true;
            big.removeAttribute('src');
        };

        overlay.addEventListener('click', close);
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !overlay.hidden) close();
        });

        images.forEach(function (image) {
            image.addEventListener('click', function () {
                big.src = image.currentSrc || image.src;
                big.alt = image.alt;
                overlay.hidden = false;
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        pageData = readPageData();
        buildTopbar();
        buildFooter();
        setupLightbox();

        const picked = pickLang();
        applyLang(picked.lang, { persist: true, fromUrl: Boolean(picked.fromUrl) });
    });
})(window);
