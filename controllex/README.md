# ControlleX — site

Landing page da biblioteca **controllex** em
<https://apps.mabesi.dev/controllex/>. É uma página de divulgação: apresenta a
store, a API progressiva, o comparativo com Redux Toolkit e Zustand, a demo
social do repositório e os caminhos para npm, GitHub e docs.

## Estrutura

```
controllex/
├── index.html      # conteúdo em PT (fallback sem JS) + chaves data-i18n
├── i18n.js         # dicionário PT/EN/ES usado em runtime
├── site.js         # idioma, menu, scrollspy, copiar, reveal
├── site.css        # tema creme + verde/dourado, painéis escuros
└── img/
    ├── logo.webp
    ├── banner.webp
    ├── favicon.png
    ├── og.png
    └── shot-1..3.webp
```

As fontes são compartilhadas em `../fonts` (`Inter` e `JetBrains Mono`).

## Idioma

Ordem: `?lang=` → `localStorage.mabesi-lang` → `navigator.language` → `pt`.
O parâmetro é mantido para `en`/`es` e removido para `pt`.

O `index.html` contém o texto em português para funcionar sem JavaScript e para
SEO. O `site.js` substitui os textos pelas chaves `data-i18n`. Ao editar copy,
atualize os dois: `i18n.js` (três idiomas) e o fallback PT no HTML.

## Versão

O source está em **0.0.3-alpha**; o npm publica **0.0.2-alpha**. O site mantém
essa distinção visível na nota da seção de instalação: actions e guardrails são
da 0.0.3, ainda não publicada. Ao publicar a próxima versão, atualize a nota, o
`top` e o rodapé.

## Demo

As capturas `shot-1..3.webp` vêm do app `example/` do repositório (React + Vite,
seis stores). Foram capturadas em 1440×1000, com o scrollbar recortado. A
primeira é o feed escuro; a segunda, o feed claro; a terceira, o perfil.

## Comparativo

Os valores de bundle e as diferenças de API vêm da documentação do projeto e do
build local (`dist/index.mjs`, ≈2,4 KB gzip). Tamanhos de concorrentes são
aproximados; o texto deixa isso explícito. Não é um benchmark.

## Publicação

Arquivos estáticos, sem build. O `canonical`, o `hreflang` e o `og:image`
apontam para `apps.mabesi.dev/controllex/`.
