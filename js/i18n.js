/* Shared i18n engine for Mabesi Apps pages.
   Page scripts register their own dictionary and call I18n.init(). */
(function (global) {
    'use strict';

    const LANGS = ['pt', 'en', 'es'];
    const DEFAULT_LANG = 'pt';
    const STORAGE_KEY = 'mabesi-lang';
    const LOCALES = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
    const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };

    const dictionaries = { pt: {}, en: {}, es: {} };
    const listeners = [];
    let currentLang = DEFAULT_LANG;

    /* Keys used by both pages */
    const common = {
        pt: {
            footerMade: 'Feito com',
            footerBy: 'por',
            footerLicense: 'Licenciado sob',
            footerGithub: 'GitHub',
            footerContact: 'Contato',
            footerHome: 'Início'
        },
        en: {
            footerMade: 'Made with',
            footerBy: 'by',
            footerLicense: 'Licensed under',
            footerGithub: 'GitHub',
            footerContact: 'Contact',
            footerHome: 'Home'
        },
        es: {
            footerMade: 'Hecho con',
            footerBy: 'por',
            footerLicense: 'Licenciado bajo',
            footerGithub: 'GitHub',
            footerContact: 'Contacto',
            footerHome: 'Inicio'
        }
    };

    function register(dict) {
        LANGS.forEach(function (lang) {
            Object.assign(dictionaries[lang], common[lang], (dict && dict[lang]) || {});
        });
    }

    function t(key) {
        const dict = dictionaries[currentLang] || {};
        if (dict[key] !== undefined) return dict[key];
        const fallback = dictionaries[DEFAULT_LANG] || {};
        return fallback[key] !== undefined ? fallback[key] : key;
    }

    function formatMoney(amount) {
        return new Intl.NumberFormat(LOCALES[currentLang], {
            style: 'currency',
            currency: 'USD',
            currencyDisplay: 'narrowSymbol',
            maximumFractionDigits: 0
        }).format(amount);
    }

    function apply(lang) {
        currentLang = lang;
        document.documentElement.lang = HTML_LANG[lang] || lang;

        const title = t('docTitle');
        if (title && title !== 'docTitle') {
            document.title = title;
        }

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const value = t(el.getAttribute('data-i18n'));
            if (value !== el.getAttribute('data-i18n')) {
                el.textContent = value;
            }
        });

        document.querySelectorAll('.lang-flag[data-lang]').forEach(function (btn) {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        listeners.forEach(function (listener) {
            listener(lang);
        });
    }

    function setLang(lang, options) {
        const opts = options || {};
        apply(LANGS.indexOf(lang) === -1 ? DEFAULT_LANG : lang);
        if (opts.persist !== false) {
            try {
                localStorage.setItem(STORAGE_KEY, currentLang);
            } catch (error) {
                /* storage unavailable: language still applies for this page view */
            }
        }
    }

    function storedLang() {
        try {
            return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
        } catch (error) {
            return DEFAULT_LANG;
        }
    }

    function onChange(listener) {
        listeners.push(listener);
    }

    /* Idioma vindo de ?lang= (usado para atravessar subdomínios) */
    function langFromUrl() {
        try {
            const lang = new URLSearchParams(global.location.search).get('lang');
            return LANGS.indexOf(lang) === -1 ? null : lang;
        } catch (error) {
            return null;
        }
    }

    function clearLangParam() {
        try {
            const url = new URL(global.location.href);
            if (!url.searchParams.has('lang')) return;
            url.searchParams.delete('lang');
            global.history.replaceState(null, '', url.pathname + url.search + url.hash);
        } catch (error) {
            /* sem History API: mantém o parâmetro na URL */
        }
    }

    function init() {
        document.querySelectorAll('.lang-flag[data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setLang(btn.dataset.lang);
            });
        });

        const fromUrl = langFromUrl();
        setLang(fromUrl || storedLang(), { persist: Boolean(fromUrl) });
        if (fromUrl) clearLangParam();
    }

    global.I18n = {
        LANGS: LANGS,
        DEFAULT_LANG: DEFAULT_LANG,
        STORAGE_KEY: STORAGE_KEY,
        register: register,
        t: t,
        setLang: setLang,
        onChange: onChange,
        init: init,
        formatMoney: formatMoney,
        get lang() {
            return currentLang;
        }
    };
})(window);
