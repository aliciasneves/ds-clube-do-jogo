# Clube do Jogo · Design System

Linguagem visual e biblioteca de componentes do Clube do Jogo: tokens em três camadas, componentes React acessíveis (WCAG 2.2 AA) e Storybook.

```bash
npm install
npm run storybook        # gera tokens, checa contraste e abre em http://localhost:6006
npm run tokens           # só o build de tokens (falha se algum par de contraste regredir)
npm run build-storybook  # Storybook estático em storybook-static/
```

## Estrutura
```
tokens/
  tier-1-definitions/core/        neutros, utilitários, escalas (compartilhado por qualquer tema)
  tier-1-definitions/theme-roxo/  cores e fontes da marca
  tier-2-usage/                   a API: color-background/content/border, typography, radius, motion…
  tier-3-components/              só exceções: focus-ring, control-color-border
scripts/build-tokens.mjs          Style Dictionary 4 → src/tokens/tokens.css, typography.css, tokens.json
scripts/check-contrast.mjs        aritmética WCAG de cada par conteúdo/superfície
src/components/                   14 componentes (TSX + CSS + stories com testes de teclado/ARIA)
src/foundations/                  páginas de cor, contraste, tipografia, espaço, movimento
src/pages/Explorar.stories.tsx    tela Explorar montada só com o sistema
ds-token-architecture/            perfil, consolidação, escada, relatório e ordem de serviço
```

## Regras de uso
- Componentes usam **apenas** `--cj-theme-*` e `--cj-component-*` para cor. Tier 1 (`--cj-color-*`) é matéria-prima.
- Texto sobre fundo preenchido usa o par `*-knockout` correspondente.
- Bordas que delimitam controles usam `--cj-component-control-color-border` (3.53:1); `border-default` é só decorativo.
- Todo controle só com ícone exige nome acessível (`label` / `aria-label`).
