# Work order — Clube do Jogo Design System (2026-12-09)

Nenhum item vermelho. Em ordem de prioridade:

| # | Item | Check | Evidência | Primeiro passo | Esforço |
|---|---|---|---|---|---|
| 1 | Aprovar ou reverter as 5 correções de cor | 4 | `consolidation.md` | Revisar a tabela com design; marcar a coluna “Decisão” | pequeno |
| 2 | Importar tokens para variáveis do Figma | 7 | Nenhuma variável no design | Gerar DTCG de tier 1/2/3 e importar (Tokens Studio ou Figma Console `figma_import_tokens`); esconder tier 1 dos escopos | médio |
| 3 | Criar tema “vanilla” para provar a escada | 7 | 1 tema só | Copiar `theme-roxo/` para `theme-vanilla/` com cinzas; gerar `[data-theme="vanilla"]`; abrir as stories e ver se nada quebra | médio |
| 4 | Tokenizar `box-shadow` como composite com cor por alias | 2 | 2 tokens tier 2 com rgba cru | Criar `color.neutral.white-a60/a30/a07…` e reescrever como `$type: shadow` em objeto | pequeno |
| 5 | Substituir dimensões cruas recorrentes | 8 | 20 px literais em 8 componentes | Mintar `size-48/56/60` no tier 1 e usar em `TabBar`/`ClubCard`; aceitar os ajustes de 2px como estão | pequeno |
| 6 | Semver + changelog dos tokens | 9 | Sem versionamento | Adotar `0.x` (emergente) e um `CHANGELOG.md`; renomes = major | pequeno |
