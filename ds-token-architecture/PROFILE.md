# Perfil — Clube do Jogo Design System

_Check-in: 2026-12-09 · Modo: **establish** (a demo não tinha tokens publicados) seguido de **assess** do que foi construído._

## Fontes
| Fonte | Acesso | Observação |
|---|---|---|
| Demo compilada `expo/static/js/web/index-app100.js` | lida diretamente [verified] | Bundle Expo/React Native Web. Contém o módulo de tema (`primitive`, `color`, `font`, `type`, `space`, `radius`, `icon`) e motion. Não há código-fonte autoral nem Figma no repositório. |
| Demo rodando em `localhost:8765` | navegador [verified] | Telas Clube e Explorar inspecionadas visualmente e pela árvore de acessibilidade. |
| Figma | não verificado | Nenhum arquivo Figma foi indicado; a ponte Figma do plugin pede autenticação. A importação dos tokens para variáveis do Figma fica na ordem de serviço. |

## Enquadramento
Time pequeno, um produto, um tema (roxo escuro). Uma única pessoa consumidora hoje — o melhor momento para corrigir nomes (renomear é barato).

## Tradução de vocabulário
| Demo | Arquitetura (Subatomic) | Este sistema |
|---|---|---|
| `primitive.*` | tier 1 / definitions | `tokens/tier-1-definitions/` → `--cj-*` |
| `color.text.*` | tier 2 `content` | `--cj-theme-color-content-*` |
| `color.surface.*`, `color.bg.*` | tier 2 `background` | `--cj-theme-color-background-*` |
| `color.border.*` | tier 2 `border` | `--cj-theme-color-border-*` |
| `text.onPrimary` | knockout | `content-brand-knockout` |
| `badge.<tom>.fg / fgStrong` | utility + variante `strong` | `content-utility-<tom>[-strong]` |
| `type.titleLg`, `bodyMd`… | typography composite | `typography-title-lg`, `typography-body-md`… |
| `space[1..8]` (índice) | spacing por grade | `spacing-4 … spacing-32` (valor em px) |
