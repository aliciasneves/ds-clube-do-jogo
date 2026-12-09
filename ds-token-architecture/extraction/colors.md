# Extração de cores (E1)

Fonte: bundle compilado (único material disponível). Contagens = ocorrências literais no bundle inteiro, incluindo bibliotecas; por isso `#fff`/`#000` estão inflados.

- 44 hex distintos + 40 rgba distintos encontrados.
- O módulo de tema (id 606) já agrupava 10 primitivos e ~60 valores semânticos — a demo **tinha** uma escada embrionária: primitivos → semânticos, mas sem pares knockout explícitos, com valores crus nos semânticos (badges, glass, card) e sem build.
- Valores fora do tema usados por componentes: `#3a1d6e`→`#9d0774` (gradiente de capa sem imagem), `rgba(21,21,21,0)` (fade), `hsl(h,45%,72%)` (avatar).

Todos os valores do tema entraram em `tokens/tier-1-definitions/` com o mesmo hex, exceto as quatro correções de acessibilidade listadas em `consolidation.md`.
