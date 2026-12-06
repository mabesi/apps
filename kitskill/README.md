# Kit Skill — site

Landing page do pacote **kitskill** em <https://apps.mabesi.dev/kitskill/>.
É uma página de divulgação: apresenta o pacote, as oito skills e o comparativo
com os principais concorrentes, e encaminha para npm, GitHub, issues e docs.
Não é um portal de interação da comunidade.

## Estrutura

```
kitskill/
├── index.html      # conteúdo em PT (fallback sem JS) + chaves data-i18n
├── i18n.js         # dicionário PT/EN/ES usado em runtime
├── site.js         # idioma, menu, scrollspy, copiar, reveal
├── site.css        # tema híbrido: papel claro + painel escuro
└── img/
    ├── logo.webp   # marca (256px)
    └── og.png      # Open Graph 1200×630
```

As fontes são compartilhadas em `../fonts` (`Inter`, `Instrument Serif` e
`JetBrains Mono`). O favicon vem de `../img/favicon.ico`.

## Idioma

Ordem de resolução: `?lang=` → `localStorage.mabesi-lang` → `navigator.language`
→ `pt`. O parâmetro é mantido para `en`/`es` e removido para `pt`. A troca pelo
seletor grava a preferência e atualiza a URL.

O `index.html` contém o texto em português para funcionar sem JavaScript e para
SEO. O `site.js` substitui os textos pelas chaves `data-i18n`. Ao editar copy,
atualize **os dois**: `i18n.js` (três idiomas) e o fallback PT no HTML.

Números de tabelas usam `data-num` e são reformatados por `Intl.NumberFormat`
conforme o idioma.

## Links externos

Os `href` ficam no `index.html`; os rótulos ficam no `i18n.js`. Para trocar um
destino, edite o `href` no HTML (o dicionário não atualiza URLs).

## Comparativo

Os números vêm de `project/competitor-matrix-2026-12-04.md` e
`project/final-matrix-2026-12-01.md`, no repositório do pacote. "Input por tarefa
aceita" é input não cacheado dividido pela taxa de aceitação; cache read e output
ficam fora, e não há claim em dólares (`project/token-accounting-2026-12-05.md`).

- modelo forte: todos os braços passam; o kit é mais barato que ECC e GSD, mas
  não que SuperPowers, e custa mais que o baseline;
- aceitação oculta em dois fixtures: `false-done` 9/30 → 15/15 e
  `hidden-idempotency` 0/15 → 12/15; o baseline do `false-done` variou de 2/15 a
  7/15, em `project/hidden-acceptance-generalization-2026-12-05.md`;
- segurança de release (`release-security`): baseline 3/15, kit 14/15; no
  `deepseek-v4.1-flash`, 1/15 → 11/15; kit 14/15 contra SuperPowers 6/10, ECC 5/10 e
  GSD 5/10, com o menor input por tarefa aceita, mas sem vantagem de pass rate
  estatisticamente significativa sobre o SuperPowers (p = 0,064); em
  `project/release-security-competitors-2026-12-05.md`;
- segundo modelo (`deepseek-v4.1-flash`): `false-done` é teto (15/15 nos dois braços)
  e `hidden-idempotency` é quase teto (14/15 baseline, 15/15 kit); os ganhos de
  aceitação oculta são específicos do `glm-5.3-flash`, em
  `project/false-done-second-model-2026-12-05.md`;
- tarefa de teto (`mini-upload`): 15/15 nos dois braços; o kit custa ~1,8× mais, em
  `project/mini-upload-ceiling-2026-12-05.md`;
- gate de decisão: não é vantagem sobre o baseline; repara uma regressão que o kit
  introduz;
- não há claim de "pack mais barato" nem de economia universal.

Ao atualizar os números, mantenha o tier do modelo, o fixture e a unidade. A
seção "O que não afirmamos" existe para impedir que o site vire marketing.

## Publicação

Arquivos estáticos, sem build. Basta publicar a pasta em
`apps.mabesi.dev/kitskill/`. O `canonical` e o `og:image` apontam para esse
domínio.
