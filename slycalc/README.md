# Slycalc — site

Landing page do **Slycalc** em <https://apps.mabesi.dev/slycalc/>.
A política de privacidade fica na raiz da página, em
`/slycalc/privacy_policy.html` — não em uma pasta `privacy_policy/`.

## Estrutura

```
slycalc/
├── index.html              # landing com i18n PT/EN/ES
├── privacy_policy.html     # política em PT/EN/ES, com seletor de idioma
├── i18n.js                 # dicionário PT/EN/ES e reconhecimento de ?lang=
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

## Idiomas

A landing e a política têm versões em português, inglês e espanhol. O seletor
usa apenas bandeiras SVG (PT/EN/ES), no mesmo estilo das páginas padrão; fica no
topbar no desktop e no menu mobile. A escolha é salva em
`localStorage` (`mabesi-lang`). O parâmetro `?lang=pt|en|es` é lido no primeiro
carregamento e removido da URL em seguida. Ao abrir com `?lang=en` (ou `en-US`),
o idioma é aplicado e os links da política passam a apontar para
`privacy_policy.html#en`.

A política também reconhece `?lang=` diretamente (o parâmetro é limpo após
aplicar) e o link de volta preserva o idioma via `?lang=`, que a landing limpa. Textos, `alt`, `aria-label`, título, descrição, Open Graph, Twitter e
JSON-LD são atualizados junto com o conteúdo.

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
`?lang=pt`, `?lang=en`, `?lang=es` ou os hashes `#pt`, `#en` e `#es`. O parâmetro
`?lang=` é aplicado e removido da URL; os hashes continuam disponíveis para
links diretos.

A versão 1.1 (13/12/2026) usa o contato **Mabesi Apps**
(`mabesiapps@gmail.com`) e descreve o backup JSON com categorias e checksum
SHA-256, além das exportações em CSV, TXT e PDF.

O app aponta para `https://apps.mabesi.dev/slycalc/privacy_policy.html` em
Configurações.

## Publicação

Arquivos estáticos, sem build. O `canonical`, o Open Graph e o JSON-LD apontam
para `apps.mabesi.dev/slycalc/`.
