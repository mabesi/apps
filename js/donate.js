/* Donation page (donate.html) */
(function () {
    'use strict';

    const translations = {
        pt: {
            docTitle: 'Apoie Projetos Open Source — Mabesi Apps',
            tagline: 'Desenvolvendo soluções gratuitas e open source',
            heroTitle: 'Apoie o Desenvolvimento',
            heroText: 'Desenvolver e manter aplicativos gratuitos e de código aberto requer tempo, dedicação e recursos. Sua contribuição ajuda a manter esses projetos vivos, em constante evolução, e totalmente gratuitos para todos.',
            heroCta: 'Ver formas de contribuir',
            impactTitle: 'O Impacto da Sua Doação',
            impact1: 'Gratuito para Sempre',
            impact2: 'Disponibilidade Global',
            impact3: 'Código Aberto',
            impact4: 'Melhorias Contínuas',
            costsTitle: 'Custos Mensais Estimados',
            cost1: 'Hospedagem e Infraestrutura (Firebase, Servidores)',
            cost2: 'APIs e Modelos de IA (GPT, Gemini, Claude, OpenCode)',
            cost3: 'Domínios e Certificados SSL',
            cost4: 'Ferramentas de Desenvolvimento',
            cost5: 'Tempo de Desenvolvimento (30h/mês)',
            perMonth: '/mês',
            costTotal: 'Total Mensal',
            tiersTitle: 'O que cada valor cobre',
            tierDomains: 'Domínios e SSL',
            tierHosting: 'Hospedagem',
            tierTools: 'Ferramentas',
            tierAI: 'APIs de IA',
            costNote: 'Mesmo pequenas contribuições fazem grande diferença! Cada doação nos ajuda a continuar desenvolvendo ferramentas úteis para todos.',
            methodsTitle: 'Como Contribuir',
            pixDesc: 'Forma mais rápida e fácil para brasileiros. Sem taxas!',
            lightningDesc: 'Transações instantâneas com taxas mínimas.',
            stableDesc: 'Criptomoedas em múltiplas redes.',
            stableNote: 'Verifique a rede antes de enviar!',
            wiseDesc: 'Transferências internacionais com taxas baixas.',
            copyCodeBtn: 'Copiar Código',
            copyBtn: 'Copiar Endereço',
            copyPixBtn: 'Pix Copia e Cola',
            copied: '✓ Copiado!',
            copyFailed: 'Não foi possível copiar'
        },
        en: {
            docTitle: 'Support Open Source Projects — Mabesi Apps',
            tagline: 'Developing free and open source solutions',
            heroTitle: 'Support Development',
            heroText: 'Developing and maintaining free and open source applications requires time, dedication, and resources. Your contribution helps keep these projects alive, constantly evolving, and completely free for everyone.',
            heroCta: 'See ways to contribute',
            impactTitle: 'The Impact of Your Donation',
            impact1: 'Free Forever',
            impact2: 'Global Availability',
            impact3: 'Open Source',
            impact4: 'Continuous Improvements',
            costsTitle: 'Estimated Monthly Costs',
            cost1: 'Hosting and Infrastructure (Firebase, Servers)',
            cost2: 'AI APIs and Models (GPT, Gemini, Claude, OpenCode)',
            cost3: 'Domains and SSL Certificates',
            cost4: 'Development Tools',
            cost5: 'Development Time (30h/month)',
            perMonth: '/month',
            costTotal: 'Monthly Total',
            tiersTitle: 'What each amount covers',
            tierDomains: 'Domains & SSL',
            tierHosting: 'Hosting',
            tierTools: 'Tools',
            tierAI: 'AI APIs',
            costNote: 'Even small contributions make a big difference! Every donation helps us continue developing useful tools for everyone.',
            methodsTitle: 'How to Contribute',
            pixDesc: 'Fastest and easiest way for Brazilians. No fees!',
            lightningDesc: 'Instant transactions with minimal fees.',
            stableDesc: 'Cryptocurrencies on multiple networks.',
            stableNote: 'Check the network before sending!',
            wiseDesc: 'International transfers with low fees.',
            copyCodeBtn: 'Copy Code',
            copyBtn: 'Copy Address',
            copyPixBtn: 'Pix Copy and Paste',
            copied: '✓ Copied!',
            copyFailed: 'Could not copy'
        },
        es: {
            docTitle: 'Apoya Proyectos Open Source — Mabesi Apps',
            tagline: 'Desarrollando soluciones gratuitas y de código abierto',
            heroTitle: 'Apoya el Desarrollo',
            heroText: 'Desarrollar y mantener aplicaciones gratuitas y de código abierto requiere tiempo, dedicación y recursos. Tu contribución ayuda a mantener estos proyectos vivos, en constante evolución y completamente gratuitos para todos.',
            heroCta: 'Ver formas de contribuir',
            impactTitle: 'El Impacto de Tu Donación',
            impact1: 'Gratis para Siempre',
            impact2: 'Disponibilidad Global',
            impact3: 'Código Abierto',
            impact4: 'Mejoras Continuas',
            costsTitle: 'Costos Mensuales Estimados',
            cost1: 'Alojamiento e Infraestructura (Firebase, Servidores)',
            cost2: 'APIs y Modelos de IA (GPT, Gemini, Claude, OpenCode)',
            cost3: 'Dominios y Certificados SSL',
            cost4: 'Herramientas de Desarrollo',
            cost5: 'Tiempo de Desarrollo (30h/mes)',
            perMonth: '/mes',
            costTotal: 'Total Mensual',
            tiersTitle: 'Qué cubre cada monto',
            tierDomains: 'Dominios y SSL',
            tierHosting: 'Alojamiento',
            tierTools: 'Herramientas',
            tierAI: 'APIs de IA',
            costNote: '¡Incluso las pequeñas contribuciones marcan una gran diferencia! Cada donación nos ayuda a seguir desarrollando herramientas útiles para todos.',
            methodsTitle: 'Cómo Contribuir',
            pixDesc: 'Forma más rápida y fácil para brasileños. ¡Sin tarifas!',
            lightningDesc: 'Transacciones instantáneas con tarifas mínimas.',
            stableDesc: 'Criptomonedas en múltiples redes.',
            stableNote: '¡Verifica la red antes de enviar!',
            wiseDesc: 'Transferencias internacionales con tarifas bajas.',
            copyCodeBtn: 'Copiar Código',
            copyBtn: 'Copiar Dirección',
            copyPixBtn: 'Pix Copia y Pega',
            copied: '✓ ¡Copiado!',
            copyFailed: 'No se pudo copiar'
        }
    };

    /* Amounts live here so the total and the tiers are always in sync. */
    const COSTS = [
        { key: 'cost1', amount: 60 },
        { key: 'cost2', amount: 120 },
        { key: 'cost3', amount: 10 },
        { key: 'cost4', amount: 100 },
        { key: 'cost5', amount: 1500 }
    ];

    const TIERS = [
        { key: 'tierDomains', amount: 10 },
        { key: 'tierHosting', amount: 60 },
        { key: 'tierTools', amount: 100 },
        { key: 'tierAI', amount: 120 }
    ];

    I18n.register(translations);

    const costList = document.getElementById('cost-list');
    const costTotal = document.getElementById('cost-total-amount');
    const tiersEl = document.getElementById('donation-tiers');

    function money(amount) {
        return I18n.formatMoney(amount) + I18n.t('perMonth');
    }

    function renderCosts() {
        if (!costList) return;

        costList.innerHTML = COSTS.map(function (item) {
            return '<div class="cost-item">' +
                '<dt>' + I18n.t(item.key) + '</dt>' +
                '<dd>' + money(item.amount) + '</dd>' +
                '</div>';
        }).join('');

        if (costTotal) {
            const total = COSTS.reduce(function (sum, item) {
                return sum + item.amount;
            }, 0);
            costTotal.textContent = money(total);
        }
    }

    function renderTiers() {
        if (!tiersEl) return;

        tiersEl.innerHTML = TIERS.map(function (tier) {
            return '<a class="tier-chip" href="#methods">' +
                '<span class="tier-amount">' + I18n.formatMoney(tier.amount) + '</span>' +
                '<span class="tier-label">' + I18n.t(tier.key) + '</span>' +
                '</a>';
        }).join('');
    }

    function legacyCopy(text) {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();

        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (error) {
            copied = false;
        }

        document.body.removeChild(area);
        return copied;
    }

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (error) {
                /* fall back to the legacy path below */
            }
        }
        return legacyCopy(text);
    }

    function announce(message) {
        const status = document.getElementById('copy-status');
        if (!status) return;
        status.textContent = message;
        clearTimeout(announce.timer);
        announce.timer = setTimeout(function () {
            status.textContent = '';
        }, 2500);
    }

    async function handleCopy(button) {
        const text = button.dataset.copy || button.textContent.trim();
        const copied = await copyText(text);

        announce(copied ? I18n.t('copied') : I18n.t('copyFailed'));

        clearTimeout(button._copyTimer);
        button.classList.toggle('is-copied', copied);

        if (button.classList.contains('copy-btn')) {
            button.textContent = copied ? I18n.t('copied') : I18n.t('copyFailed');
            button._copyTimer = setTimeout(function () {
                button.classList.remove('is-copied');
                const key = button.getAttribute('data-i18n');
                if (key) button.textContent = I18n.t(key);
            }, 2000);
            return;
        }

        button._copyTimer = setTimeout(function () {
            button.classList.remove('is-copied');
        }, 2000);
    }

    I18n.onChange(function () {
        renderCosts();
        renderTiers();
    });

    document.addEventListener('DOMContentLoaded', function () {
        I18n.init();

        document.querySelectorAll('[data-copy]').forEach(function (button) {
            button.addEventListener('click', function () {
                handleCopy(button);
            });
        });
    });
})();
