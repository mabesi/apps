/* Portfolio page (index.html) */
(function () {
    'use strict';

    const translations = {
        pt: {
            tagline: 'Soluções open-source e portfolio de projetos',
            heroText: 'Desenvolvendo sistemas e aplicativos open-source para colaboração com a comunidade. Aqui você também encontra trabalhos realizados para clientes como parte do nosso portfolio profissional.',
            aboutMission: 'Nossa Missão',
            aboutMissionText: 'Desenvolver sistemas e aplicativos open-source que contribuam para a comunidade de desenvolvedores.',
            aboutOpenSource: 'Open Source',
            aboutOpenSourceText: 'Código aberto e disponível no GitHub, pronto para uso, estudo e contribuições.',
            aboutPortfolio: 'Portfolio',
            aboutPortfolioText: 'Exposição de trabalhos realizados para clientes, demonstrando experiência e qualidade.',
            aboutCollaboration: 'Colaboração',
            aboutCollaborationText: 'Projetos abertos para contribuições, feedbacks e parcerias com a comunidade.',
            projectsTitle: 'Galeria de Projetos',
            filterAll: 'Todos',
            filterFinance: 'Finanças',
            filterUtilities: 'Utilidades',
            filterProductivity: 'Produtividade',
            filterEducation: 'Educação',
            filterAI: 'IA',
            filterTools: 'Ferramentas',
            filterHealth: 'Saúde',
            filterGames: 'Jogos',
            filterBlockchain: 'Blockchain',
            filterLibrary: 'Biblioteca',
            featured: 'Destaque',
            filterGroup: 'Filtros de projetos',
            loadError: 'Não foi possível carregar os projetos agora. Verifique sua conexão e tente novamente.',
            emptyState: 'Nenhum projeto nesta categoria por enquanto.',
            retry: 'Tentar novamente',
            footerDonate: 'Apoiar Projetos',
            linkGithub: 'Código no GitHub',
            linkNpm: 'Pacote no NPM',
            linkWebsite: 'Visitar Site',
            linkPlayStore: 'Baixar na Play Store',
            linkAppStore: 'Baixar na App Store'
        },
        en: {
            tagline: 'Open-source solutions and project portfolio',
            heroText: 'Developing open-source systems and applications for community collaboration. Here you will also find work done for clients as part of our professional portfolio.',
            aboutMission: 'Our Mission',
            aboutMissionText: 'Develop open-source systems and applications that contribute to the developer community.',
            aboutOpenSource: 'Open Source',
            aboutOpenSourceText: 'Open code available on GitHub, ready for use, study, and contributions.',
            aboutPortfolio: 'Portfolio',
            aboutPortfolioText: 'Showcase of work done for clients, demonstrating experience and quality.',
            aboutCollaboration: 'Collaboration',
            aboutCollaborationText: 'Projects open for contributions, feedback, and partnerships with the community.',
            projectsTitle: 'Project Gallery',
            filterAll: 'All',
            filterFinance: 'Finance',
            filterUtilities: 'Utilities',
            filterProductivity: 'Productivity',
            filterEducation: 'Education',
            filterAI: 'AI',
            filterTools: 'Tools',
            filterHealth: 'Health',
            filterGames: 'Games',
            filterBlockchain: 'Blockchain',
            filterLibrary: 'Library',
            featured: 'Featured',
            filterGroup: 'Project filters',
            loadError: 'We could not load the projects right now. Check your connection and try again.',
            emptyState: 'No projects in this category yet.',
            retry: 'Try again',
            footerDonate: 'Support Projects',
            linkGithub: 'Code on GitHub',
            linkNpm: 'Package on NPM',
            linkWebsite: 'Visit Website',
            linkPlayStore: 'Download on Play Store',
            linkAppStore: 'Download on App Store'
        },
        es: {
            tagline: 'Soluciones open-source y portafolio de proyectos',
            heroText: 'Desarrollando sistemas y aplicaciones open-source para colaboración con la comunidad. Aquí también encontrará trabajos realizados para clientes como parte de nuestro portafolio profesional.',
            aboutMission: 'Nuestra Misión',
            aboutMissionText: 'Desarrollar sistemas y aplicaciones open-source que contribuyan a la comunidad de desarrolladores.',
            aboutOpenSource: 'Código Abierto',
            aboutOpenSourceText: 'Código abierto y disponible en GitHub, listo para uso, estudio y contribuciones.',
            aboutPortfolio: 'Portafolio',
            aboutPortfolioText: 'Exposición de trabajos realizados para clientes, demostrando experiencia y calidad.',
            aboutCollaboration: 'Colaboración',
            aboutCollaborationText: 'Proyectos abiertos para contribuciones, comentarios y alianzas con la comunidad.',
            projectsTitle: 'Galería de Proyectos',
            filterAll: 'Todos',
            filterFinance: 'Finanzas',
            filterUtilities: 'Utilidades',
            filterProductivity: 'Productividad',
            filterEducation: 'Educación',
            filterAI: 'IA',
            filterTools: 'Herramientas',
            filterHealth: 'Salud',
            filterGames: 'Juegos',
            filterBlockchain: 'Blockchain',
            filterLibrary: 'Biblioteca',
            featured: 'Destacado',
            filterGroup: 'Filtros de proyectos',
            loadError: 'No fue posible cargar los proyectos ahora. Verifica tu conexión e inténtalo de nuevo.',
            emptyState: 'Todavía no hay proyectos en esta categoría.',
            retry: 'Intentar de nuevo',
            footerDonate: 'Apoyar Proyectos',
            linkGithub: 'Código en GitHub',
            linkNpm: 'Paquete en NPM',
            linkWebsite: 'Visitar Sitio',
            linkPlayStore: 'Descargar en Play Store',
            linkAppStore: 'Descargar en App Store'
        }
    };

    /* Colored SVG icons (replaces emoji glyphs) */
    const icons = {
        github: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
        web: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.222zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.034-1.714.102-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z"/></svg>',
        playstore: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#34A853" d="M3.609 1.814L13.792 12 3.609 22.186a1.966 1.966 0 01-.071-1.493V3.307c-.007-.522.154-1.032.428-1.493z"/><path fill="#FBBC04" d="M3.609 22.186L13.792 12l4.393 4.393-13.637 7.88a1.966 1.966 0 01-.939-.087z"/><path fill="#EA4335" d="M18.185 16.393l3.91-2.256c.538-.311.905-.885.905-1.537 0-.652-.367-1.226-.905-1.537l-3.91-2.256L13.792 12l4.393 4.393z"/><path fill="#4285F4" d="M3.609 1.814l13.637 7.88-4.454 2.306L3.609 1.814z"/></svg>',
        appstore: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
        npm: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#CB3837" d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331zM10.665 10H12v2.667h-1.335V10z"/></svg>'
    };

    const categoryIcons = {
        all: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor"/><rect x="14" y="3" width="7" height="7" rx="2" fill="currentColor" opacity=".7"/><rect x="3" y="14" width="7" height="7" rx="2" fill="currentColor" opacity=".7"/><rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor" opacity=".45"/></svg>',
        finance: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" opacity=".2"/><path d="M12 6.5v11M14.4 9.3c-.5-.8-1.4-1.3-2.4-1.3-1.4 0-2.5.8-2.5 2s1.1 1.8 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-1.9-.5-2.4-1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        utilities: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9 3v5M15 3v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6.5 8h11v2.6a5.5 5.5 0 0 1-11 0V8z" fill="currentColor"/><path d="M12 16.2V21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        productivity: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 16.5 9.5 11l3.5 3.5L20 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7.5h5v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        ai: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3.2l1.7 4.6 4.6 1.7-4.6 1.7L12 15.8l-1.7-4.6L5.7 9.5l4.6-1.7L12 3.2z" fill="currentColor"/><path d="M18.6 14.6l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" fill="currentColor" opacity=".75"/></svg>',
        education: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 5.4c1.8-1 4-1.1 8 .1v13c-4-1.2-6.2-1.1-8-.1V5.4z" fill="currentColor"/><path d="M20 5.4c-1.8-1-4-1.1-8 .1v13c4-1.2 6.2-1.1 8-.1V5.4z" fill="currentColor" opacity=".6"/></svg>',
        tools: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 7h10M18.5 7H20M4 12h4M12 12h8M4 17h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="7" r="2.2" fill="currentColor"/><circle cx="10" cy="12" r="2.2" fill="currentColor"/><circle cx="18" cy="17" r="2.2" fill="currentColor"/></svg>',
        health: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 20.6 4.9 13.8A4.8 4.8 0 0 1 11.7 7l.3.3.3-.3a4.8 4.8 0 0 1 6.8 6.8L12 20.6z" fill="currentColor"/><path d="M6.4 12.4h2.9l1.1-2.2 2.1 4.2 1.2-2h3.9" fill="none" stroke="#0F172A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/></svg>',
        games: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="2" y="8" width="20" height="9.5" rx="4.7" fill="currentColor" opacity=".9"/><path d="M7 10.6v3.2M5.4 12.2h3.2" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.4" cy="11.2" r="1.15" fill="#0F172A"/><circle cx="18.4" cy="13.6" r="1.15" fill="#0F172A"/></svg>',
        blockchain: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3l7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 3v8.4l7.5 4.3M12 11.4 4.5 15.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
        library: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="3.5" y="6" width="3.2" height="13" rx="1" fill="currentColor"/><rect x="8.4" y="4" width="3.2" height="15" rx="1" fill="currentColor" opacity=".8"/><rect x="13.3" y="7" width="3.2" height="12" rx="1" fill="currentColor" opacity=".6"/><path d="M18.4 8.6l2.2 10.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/></svg>'
    };

    const CATEGORIES = [
        { id: 'all', key: 'filterAll' },
        { id: 'finance', key: 'filterFinance' },
        { id: 'utilities', key: 'filterUtilities' },
        { id: 'productivity', key: 'filterProductivity' },
        { id: 'education', key: 'filterEducation' },
        { id: 'ai', key: 'filterAI' },
        { id: 'tools', key: 'filterTools' },
        { id: 'health', key: 'filterHealth' },
        { id: 'games', key: 'filterGames' },
        { id: 'blockchain', key: 'filterBlockchain' },
        { id: 'library', key: 'filterLibrary' }
    ];

    const state = {
        projects: [],
        categories: {},
        linkPatterns: {},
        filter: 'all',
        status: 'loading'
    };

    I18n.register(translations);

    const grid = document.getElementById('projects-grid');
    const filtersEl = document.getElementById('category-filters');
    const stateEl = document.getElementById('projects-state');

    function visibleProjects() {
        if (state.filter === 'all') return state.projects;
        return state.projects.filter(function (project) {
            return project.categoryId === state.filter;
        });
    }

    function renderFilters() {
        if (!filtersEl) return;

        if (state.status !== 'ready') {
            filtersEl.hidden = true;
            return;
        }

        filtersEl.hidden = false;
        filtersEl.setAttribute('aria-label', I18n.t('filterGroup'));
        const used = new Set(state.projects.map(function (project) {
            return project.categoryId;
        }));

        const items = CATEGORIES.filter(function (category) {
            return category.id === 'all' || used.has(category.id);
        });

        filtersEl.innerHTML = items.map(function (category) {
            const count = category.id === 'all'
                ? state.projects.length
                : state.projects.filter(function (project) {
                    return project.categoryId === category.id;
                }).length;
            const isActive = category.id === state.filter;

            return '<button type="button" class="filter-btn' + (isActive ? ' active' : '') +
                '" data-category="' + category.id + '" aria-pressed="' + isActive + '">' +
                '<span class="filter-icon">' + (categoryIcons[category.id] || categoryIcons.all) + '</span>' +
                '<span class="filter-label">' + I18n.t(category.key) + '</span>' +
                '<span class="filter-count">' + count + '</span>' +
                '</button>';
        }).join('');

        filtersEl.querySelectorAll('.filter-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.filter = btn.dataset.category;
                renderFilters();
                renderProjects();
            });
        });
    }

    function buildLink(value, patternKey) {
        if (!value) return null;
        if (value.indexOf('http') === 0) return value;
        return (state.linkPatterns[patternKey] || '') + value;
    }

    function linkIcon(url, iconType, titleKey) {
        if (!url) return '';
        return '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="project-link" title="' +
            I18n.t(titleKey) + '" aria-label="' + I18n.t(titleKey) + '">' + icons[iconType] + '</a>';
    }

    function createProjectCard(project) {
        const category = state.categories[project.categoryId] || {};
        const categoryName = (category.name && (category.name[I18n.lang] || category.name.pt)) || '';
        const description = project.description[I18n.lang] || project.description.pt;
        const name = project.name;

        /* Link priority: website, npm, play store, app store, github */
        const links = {
            website: buildLink(project.links.website, 'website'),
            npm: buildLink(project.links.npm, 'npm'),
            playstore: buildLink(project.links.playstore, 'playstore'),
            appstore: buildLink(project.links.appstore, 'appstore'),
            github: buildLink(project.links.github, 'github')
        };

        const primary = links.website || links.npm || links.playstore || links.appstore || links.github;
        const title = primary
            ? '<a class="project-title-link" href="' + primary + '" target="_blank" rel="noopener noreferrer">' + name + '</a>'
            : name;

        return '<article class="project-card">' +
            (project.featured ? '<span class="project-badge">' + I18n.t('featured') + '</span>' : '') +
            '<div class="project-image ' + project.categoryId + '">' +
            project.image +
            '<div class="project-category"><span class="filter-icon">' + (categoryIcons[project.categoryId] || categoryIcons.all) + '</span>' +
            '<span>' + categoryName + '</span></div>' +
            '</div>' +
            '<div class="project-content">' +
            '<h3 class="project-title">' + title + '</h3>' +
            '<p class="project-description">' + description + '</p>' +
            '<div class="project-links">' +
            linkIcon(links.website, 'web', 'linkWebsite') +
            linkIcon(links.npm, 'npm', 'linkNpm') +
            linkIcon(links.playstore, 'playstore', 'linkPlayStore') +
            linkIcon(links.appstore, 'appstore', 'linkAppStore') +
            linkIcon(links.github, 'github', 'linkGithub') +
            '</div>' +
            '</div>' +
            '</article>';
    }

    function renderSkeleton() {
        if (!grid) return;
        if (stateEl) stateEl.hidden = true;
        grid.hidden = false;
        grid.setAttribute('aria-busy', 'true');
        grid.innerHTML = new Array(8).fill(0).map(function () {
            return '<div class="project-card skeleton-card" aria-hidden="true">' +
                '<div class="skeleton skeleton-image"></div>' +
                '<div class="project-content">' +
                '<div class="skeleton skeleton-line skeleton-line-lg"></div>' +
                '<div class="skeleton skeleton-line"></div>' +
                '<div class="skeleton skeleton-line skeleton-line-sm"></div>' +
                '</div></div>';
        }).join('');
    }

    function renderState(kind) {
        if (!grid || !stateEl) return;
        grid.innerHTML = '';
        grid.hidden = true;
        grid.removeAttribute('aria-busy');
        stateEl.hidden = false;
        stateEl.innerHTML = '<p class="projects-state-text">' +
            I18n.t(kind === 'error' ? 'loadError' : 'emptyState') + '</p>' +
            (kind === 'error'
                ? '<button type="button" class="filter-btn" data-retry><span class="filter-label">' +
                I18n.t('retry') + '</span></button>'
                : '');

        const retry = stateEl.querySelector('[data-retry]');
        if (retry) {
            retry.addEventListener('click', loadProjects);
        }
    }

    function renderProjects() {
        if (!grid) return;

        if (state.status === 'loading') {
            renderSkeleton();
            return;
        }

        if (state.status === 'error') {
            renderState('error');
            return;
        }

        const projects = visibleProjects();
        if (!projects.length) {
            renderState('empty');
            return;
        }

        if (stateEl) stateEl.hidden = true;
        grid.hidden = false;
        grid.removeAttribute('aria-busy');
        grid.innerHTML = projects.map(createProjectCard).join('');
    }

    async function loadProjects() {
        state.status = 'loading';
        renderFilters();
        renderProjects();

        try {
            const response = await fetch('projects.json', { cache: 'no-cache' });
            if (!response.ok) throw new Error('HTTP ' + response.status);

            const data = await response.json();
            state.linkPatterns = data.linkPatterns || {};
            state.categories = data.categories || {};

            const featured = data.projects.filter(function (project) {
                return project.featured;
            });
            const others = data.projects.filter(function (project) {
                return !project.featured;
            });

            state.projects = featured.concat(others);
            state.status = 'ready';
        } catch (error) {
            console.error('Error loading projects:', error);
            state.status = 'error';
        }

        renderFilters();
        renderProjects();
    }

    I18n.onChange(function () {
        renderFilters();
        renderProjects();
    });

    document.addEventListener('DOMContentLoaded', function () {
        I18n.init();
        loadProjects();
    });
})();
