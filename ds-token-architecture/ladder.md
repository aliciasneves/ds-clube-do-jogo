# Escada de tiers (E3–E5)

## Tier 1 — definições (113 tokens)
- **core/** (`color.json`, `scale.json`): neutros, verde/vermelho/âmbar utilitários, teal; escala de fonte (11–24, em rem), alturas de linha, pesos, grade de 4px (com 2 e 6 de ajuste fino), raios, larguras de borda, tamanhos, durações, easings.
- **theme-roxo/** (`color.json`, `font.json`): violeta 50–975, ink, plum, pink, transparências da marca; famílias Sansation, Instrument Sans, Inter, Geist Pixel.

## Tier 2 — uso (115 tokens) · prefixo `--cj-theme-`
- `color-background-{default[-subtle|-raised|-selected|-strong], card[-strong|-pill], media[-placeholder|-scrim|-scrim-subtle|-fallback], brand[-subtle|-hover], overlay-*, utility-*-subtle}`
- `color-content-{default[-subtle|-muted|-strong|-knockout], disabled, brand[-strong|-subtle|-knockout], media[-subtle], utility-*[-strong]}`
- `color-border-{default[-strong], neutral[-strong], media, brand[-strong], glass, utility-*[-strong]}`
- `typography-{title-lg|md|sm, body-md|sm, label-md|sm, meta-md|sm}-{font-family|font-size|line-height|font-weight}` + classes `.cj-typography-*`
- `border-radius-{sm|md|lg|xl|full}`, `border-width-{hairline|md}`, `icon-{sm…xl}`, `target-{compact|default}`, `box-shadow-{glass|stack}`, `animation-{duration|easing}-*`

## Tier 3 — componentes (4 tokens) · prefixo `--cj-component-`
- `focus-ring-{color|width|offset}` — caso especial sancionado.
- `control-color-border` — categoria (busca, chip de filtro, botão secundário).

Badges, botões e abas **não** ganharam tier 3: suas cores são referências diretas a tier 2 (`utility-*`, `brand-*`).

## Decisões que o time ainda tem
1. As cinco correções de `consolidation.md`.
2. Três famílias de fonte (display/título/corpo) — manter ou reduzir.
3. Tema claro ou “vanilla” para provar a escada (hoje há um tema).
4. Importar para variáveis do Figma (coleções tier 1 escondidas, tier 2/3 com escopo).
