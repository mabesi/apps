# Páginas de projeto (arquivadas)

As páginas em `/<projeto>/` são descrições de portfólio para projetos arquivados.
Todas usam a mesma estrutura e os mesmos assets compartilhados:

```
apps/
├── css/project.css        # layout e tema das páginas (compartilhado)
├── js/project.js          # idioma, topbar, footer, lightbox (compartilhado)
├── fonts/                 # Instrument Serif e Inter
├── img/favicon.ico
└── <projeto>/
    ├── index.html         # só o conteúdo + dicionário i18n
    └── img/
        ├── logo.webp      # marca do projeto
        ├── banner.webp    # 1600×800, hero
        └── shot-N.webp    # capturas da galeria (opcional)
```

## Contrato da página

- `<body style="--accent:#…; --accent-deep:#…">` define o tema (cor da categoria).
- O HTML tem apenas `<main class="page">`; topbar e footer são injetados pelo
  `project.js`.
- Textos traduzíveis usam `data-i18n="chave"`; imagens usam `data-i18n-alt="chave"`.
- O dicionário vai em `<script type="application/json" id="i18n-data">` com as
  chaves `pt`, `en` e `es`.
- Chaves comuns (`aboutTitle`, `featuresTitle`, `stackTitle`, `galleryTitle`,
  `viewDemo`, `viewCode`, `statusLabel`, `periodLabel`, `roleLabel`,
  `footerNote`) já existem no `project.js`; a página só precisa das chaves
  próprias: `docTitle`, `category`, `name`, `tagline`, `lead`, `about1`,
  `about2`, `f1t/f1d … f4t/f4d`, `status`, `period`, `role` e `cap1…capN`.

## Idioma

Resolução: `?lang=` → `localStorage.mabesi-lang` → `navigator.language` → `pt`.
O parâmetro é aplicado, persistido e removido da URL. Os cards do catálogo e do
site pessoal apontam para cá com `?lang=` para atravessar a navegação.

## Como adicionar um projeto

1. Crie `apps/<id>/` com `index.html` e `img/` (logo e banner).
2. Copie a estrutura de uma página existente e troque os textos, o tema e o
   dicionário.
3. No `projects.json`, aponte `links.website` para `"<id>"` (o catálogo prefixa
   `https://apps.mabesi.dev/`).
4. Se o projeto tiver demonstração, use o botão `demo` na página; o card leva
   para a descrição.

O banner pode ser gerado com o mesmo desenho dos demais: 1600×800, fundo na cor
da categoria, nome em Instrument Serif e inicial gigante ao fundo.
