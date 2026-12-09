# Consolidação (E2) — decisões pendentes do time

A demo já era consistente: não houve quase-duplicatas para fundir (nenhum par com ΔE < 3 entre intenções diferentes). As únicas mudanças de pixel são correções de acessibilidade. **Nenhuma foi aprovada pelo time ainda** — estão aplicadas para o sistema nascer em conformidade com WCAG 2.2 AA e podem ser revertidas trocando um alias.

| # | Token | Demo | Proposta | Contraste antes → depois | Decisão |
|---|---|---|---|---|---|
| 1 | `content-default-muted` (texto terciário) | violet-50 @ .45 | violet-50 @ .58 | 3.55 → 5.27 | ☐ |
| 2 | `content-brand` (texto de marca, “Seguir”) | violet-500 | violet-400 | 4.39 → 6.48 | ☐ |
| 3 | `control-color-border` (chips, busca, secundário) | violet-50 @ .12 | violet-50 @ .45 | 1.23 → 3.53 | ☐ |
| 4 | `background-media-fallback` (clube sem capa) | `#0a9eb8` | `#087686` | 3.18 → 5.32 | ☐ |
| 5 | Texto do avatar | branco | `content-default-knockout` (ink-950) | ~2 → ≥ 7 | ☐ |

O valor .45 foi mantido como `content-disabled` (texto desabilitado é isento do 1.4.3).
