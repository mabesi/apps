# Slycalc — site

Landing page do **Slycalc** em <https://apps.mabesi.dev/slycalc/>.
A política de privacidade fica na raiz da página, em
`/slycalc/privacy_policy.html` — não em uma pasta `privacy_policy/`.

## Estrutura

```
slycalc/
├── index.html              # landing em português
├── privacy_policy.html     # política em PT/EN/ES, com seletor de idioma
├── site.css                # tema Xen: obsidiana, âmbar, neon, facetas
├── site.js                 # menu mobile, scrollspy, temas e lightbox
├── fonts/                  # Bahianita, Space Grotesk, Syne Mono, Audiowide
└── img/
    ├── logo.webp
    ├── icon.webp
    ├── icon-180.png
    ├── fundo.webp
    ├── favicon.png
    ├── og.png
    ├── shot-01..08.webp
    └── home-<tema>-<modo>.webp
```

## Fundo

O fundo usa `img/fundo.webp` em uma camada fixa com `opacity: var(--bg-opacity)`
(`0.34` por padrão). Uma segunda camada (`page-scrim`) aplica o gradiente escuro
e os brilhos laterais, garantindo contraste para o conteúdo. Ajuste a opacidade
em `:root` se quiser o fundo mais ou menos presente.

## Tema

Baseado em `specs/6_tema_xen.md`: obsidiana `#060810`, superfícies
`#0E1322`/`#161E34`, borda `#2C3A63`, âmbar `#F59E0B`/`#FBBF24`, neon
roxo/ciano/magenta e cantos facetados. Tipografia: Bahianita (títulos),
Space Grotesk (corpo), Syne Mono (números e rótulos) e Audiowide (tags).

As fontes são self-hosted (OFL) em `fonts/`; não há requisição ao Google Fonts
em runtime.

## Galeria

As oito capturas vêm de `specs/printscreen/` do app, convertidas para WebP
(540×1200). São exibidas em molduras de celular e abrem em um lightbox
centralizado; clique na imagem, no fundo, no `×` ou pressione Escape para
fechar. O foco volta ao botão que abriu a imagem.

## Temas e modos

A seção **Temas** usa as capturas `home-xen|modern|ember|orchid-escuro|claro.webp`,
também em 540×1200, para mostrar a Home real nas oito combinações. O padrão é
Xen no modo escuro. Os botões de tema e modo usam `aria-pressed`; a imagem
selecionada abre no mesmo lightbox da galeria. A legenda descreve a paleta de
cada combinação e é anunciada por leitores de tela (`aria-live`).

O topbar usa o icon atualizado do app (`icon.webp`), e o favicon/apple-touch
vêm de `assets/images/favicon.png` e `icon.png`. Os arquivos de ícone usam
`?v=2` para furar o cache do navegador.

## Privacidade

`privacy_policy.html` contém as versões em português, inglês e espanhol no
mesmo arquivo. O seletor PT/EN/ES alterna a seção visível, atualiza
`document.documentElement.lang`, o título e o link de volta. A URL aceita
`#pt`, `#en` e `#es`.

O app aponta para `https://apps.mabesi.dev/slycalc/privacy_policy.html` em
Configurações.

## Publicação

Arquivos estáticos, sem build. O `canonical`, o Open Graph e o JSON-LD apontam
para `apps.mabesi.dev/slycalc/`.
