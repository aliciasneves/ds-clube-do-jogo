# Registro de IA

**Entre camadas & código\ · Desafio From Figma to Code**

---

## 1\. Identificação

- **Dupla:** Designer: Alicia Souza · Designer: Vanessa Sousa
- **Ferramenta(s) de IA:** Claude (Claude Code) e Figma MCP
- **Repositório:** https://github.com/aliciasneves/ds-clube-do-jogo.git
- **Arquivo no Figma:** https://www.figma.com/design/xtNfphehM0k6r1Te1Q3WIf/Design-System

---

## 2\. Onde usamos IA

| Etapa | Usamos? | Como (1 linha) |
| :---- | :---- | :---- |
| Foundations (cores, tipografia, espaçamento, bordas) | ☑ | Descrição de tokens, criação de páginas de fundamentos no Figma. |
| Tokens (primitivos, semânticos, aliases) | ☑ | Organizamos os tokens em 3 camadas e geramos 312 variáveis no Figma, divididas em 4 coleções. |
| Componentes no Figma | ☑ | Conversão do que foi feito no código para o Figma. |
| Componentes no código | ☑ | Criação dos componentes usando a arquitetura similar ao Liquid Glass. |
| Interface / demo | ☑ | Uma página simples para mostrar o uso dos componentes. |
| Documentação | ☑ | Docs no Figma e Storrybook. |
| Testes e acessibilidade | ☑ | Checagem de contraste em 93 pares (31 × 3 temas). |

---

## 3\. Por que usamos

- Usamos IA para gerar as variáveis e os estilos do Figma a partir de um artefato do Claude.
- Usamos IA para converter os 89 ícones em componentes porque é repetição pura e os desenhos já existiam no código.
- Usamos IA para levantar as specs dos 19 componentes porque exige ler CSS, TSX e stories e resolver cada token até o valor final.
- Usamos IA para conferir contraste e camadas de tokens porque a conta precisa ser exata nos 3 temas.
- Não usamos IA para escolher temas, cores e opacidades porque são decisões de design: só modo escuro, roxo, vermelho e rosa, borda a 25%.
- Não usamos IA para decidir a organização dos componentes.

---

## 4\. Contexto que demos à IA

- ☑ Tokens existentes (arquivo JSON/CSS ou variáveis do Figma): JSON DTCG em `design-system/tokens` e o CSS gerado.
- ☑ API dos componentes (props, tipos, valores permitidos): TSX e stories de cada componente.
- ☑ Convenções do repositório (nomes, pastas, padrões): 3 camadas, prefixos `--cj-`, docs curtas em português, props em inglês.
- ☑ Documentação de uso e acessibilidade: MDX do Storybook e regras de WCAG.
- ☑ Exemplos revisados por pessoas: template Multibranding (organização dos tokens) e kit iOS 26 (documentação do Liquid Glass).
- ☑ Figma MCP / Code Connect / skill / DESIGN.md (se usaram): Figma MCP com as skills `figma-use` e `figma-generate-library`. Sem Code Connect.

---

## 5\. Prompts que mais funcionaram

**Prompt 1** · para: montar o design system no Figma

```
Monte o design system do Clube do Jogo neste arquivo do Figma, usando os tokens e componentes que já temos no projeto:
https://www.figma.com/design/xtNfphehM0k6r1Te1Q3WIf/Design-System

Organize as páginas e os componentes com nomes fáceis de encontrar e uma documentação curta, só com o necessário para entender e usar cada um.

Para organizar os tokens e os temas, use este template como referência. Aproveite o que fizer sentido para o nosso projeto e siga o padrão DTCG:
https://www.figma.com/design/DRHRGVZWKit2bAiaxtgjM7/%7BTemplate%7D-Multibranding---Dark-Light
https://www.w3.org/community/design-tokens/

Mantenha os nomes dos tokens em inglês e deixe clara a função de cada um. Se precisar alterar algum token, atualize também o projeto e o Storybook para manter tudo consistente.

Para documentar os componentes Liquid Glass, use o kit iOS 26 como referência e siga a mesma estrutura no Figma e no Storybook:
https://www.figma.com/design/MDTI23iJoARkxvGgSYXsob/iOS-and-iPadOS-26--Community-?node-id=221-56229
```

Resultado: 4 coleções de variáveis com os 3 temas como modos, estilos, 42 páginas, capa, fundamentos e os primeiros componentes, com a seção Liquid Glass igual no Figma e no Storybook.

**Prompt 2** · para: temas e modo de cor

```
Remova o modo claro; por enquanto, vamos manter só o modo escuro. Adicione o tema rosa seguindo a mesma estrutura dos temas roxo e vermelho.

A borda dos campos de filtro não selecionados está pouco visível. Deixe essa borda mais clara usando os tokens e confira como fica nos três temas. Atualize o Figma e o Storybook com esses ajustes.
```

Resultado: modo claro removido, tema rosa criado e checado em contraste junto com roxo e vermelho.

**Prompt 3** · para: ajuste fino de um token

```
Ajuste para 40% a opacidade da borda dos filtros não selecionados. Faça a alteração no token que controla essa borda, para manter o mesmo valor em todos os lugares em que ele é usado.
```

Depois, pedimos mais um ajuste:

```
Diminua essa mesma borda para 25% de opacidade e confira o contraste nos três temas. Me avise se esse valor trouxer algum problema de acessibilidade.
```

Resultado: a borda mudou em um token só (`border-control-subtle`), e a IA avisou que 25% fica abaixo de 3:1.

**Prompt 4** · para: organizar os componentes

```
Organize os componentes seguindo a hierarquia do diagrama que anexei. Separe os componentes gerais, que podem ser reutilizados em várias partes da aplicação, dos específicos, ligados às funcionalidades do Clube do Jogo.

Aplique essa divisão nas pastas do código e na organização do Storybook e do Figma, mantendo os mesmos nomes para facilitar a localização dos componentes.
```

Resultado: pastas `global/` e `specific/` no código e as mesmas seções no Storybook e no Figma.

---

## 6\. O que a IA errou e como corrigimos

| O que a IA fez de errado | Como percebemos | Como corrigimos |
| :---- | :---- | :---- |
| O script de variáveis gerava o tipo "ALIAS" quando um token apontava para outro alias (camada 3 → 2 → 1). | Validação do arquivo antes de enviar ao Figma. | O script passou a seguir a cadeia até o valor bruto. |
| A transparência das cores perdia precisão ao virar hex de 8 dígitos. | Comparação dos valores com o CSS. | A cor passou a ir como hex + alfa separado. |
| Os componentes de documentação ficaram com altura fixa e os textos se sobrepuseram. | Screenshot da página Começando. | Os componentes passaram a abraçar o conteúdo. |
| Frames de auto layout vieram com fundo branco na capa e nas linhas de token. | Screenshot. | Fundos removidos. |
| Os ícones do IconButton e do Button ficaram pretos no Figma: a cor foi sobrescrita com a mesma variável do ícone. | Screenshot do conjunto de variantes. | Sobrescritas desfeitas e tamanho religado à variável. |
| A IA inventou o link "Storybook → Fundamentos → Ícones", uma página que não existe. | Conferência com os títulos do Storybook. | Link trocado para o arquivo dos ícones no código. |

---

## 7\. Como validamos o resultado

- ☑ Só usa tokens existentes (sem valores arbitrários)
- ☑ API coerente com o que o Figma define
- ☑ Contraste (texto 4,5:1, controles 3:1)
- ☑ Navegação por teclado e foco visível
- ☑ Semântica correta (`<button>`, `aria-*`, papéis)
- ☑ Estados comunicados além da cor
- ☑ Testes rodando
- ☑ Paridade Figma/código (variantes e comportamentos)

Como conferimos (ferramenta ou manual): `npm run tokens` com a checagem de contraste (93 pares, 31 × 3 temas); comparação de 64 valores numéricos das variáveis do Figma com o JSON (nenhuma diferença); screenshot de cada página do Figma; preview do Storybook nas páginas alteradas.

---

## 8\. Decisões que ficaram com humanos

- Só modo escuro, com três temas: roxo (padrão), vermelho e rosa. Os nomes dos temas ficaram em português, mesmo com os tokens em inglês.
- Borda dos filtros sem seleção: a dupla pediu 40% e depois 25%. Em 25% ela fica em 1.9:1, então foi documentada como decorativa, porque o texto já identifica o filtro (WCAG 1.4.11).
- A organização dos componentes em gerais e específicos seguiu o diagrama da dupla.
- As referências do Figma foram escolhidas pela dupla: template Multibranding para os tokens e kit iOS 26 para o Liquid Glass.
- A IA encontrou problemas no código e não corrigiu sem aval: o IconButton `glass` perde o fundo de vidro por ordem do CSS, e alguns tokens de componente apontam direto para a camada 1.

---

## 9\. Ganho demonstrado

- Tempo ou iterações: 312 variáveis em 4 coleções, com escopo, descrição e nome CSS, geradas por um script a partir do JSON; 89 ícones viraram componentes em 2 execuções; o levantamento dos 19 componentes levou cerca de 13 minutos.
- Qualidade: a IA apontou que a borda dos filtros a 25% fica em 1.9:1, que o IconButton `glass` perde o fundo de vidro e que tokens de componente pulam a camada de uso.
- Evidência: arquivo do Figma acima; `design-system/scripts/figma-variables.mjs`; `design-system/scripts/check-contrast.mjs`; `design-system/src/tokens/contrast.json`.

---

## 10\. Aprendizados

- O que repetiríamos: manter os tokens no JSON como fonte única e gerar as variáveis do Figma por script; conferir cada página do Figma por screenshot antes de seguir.
- O que faríamos diferente: ler o CSS de cada componente antes de desenhar, porque o problema do IconButton só apareceu no levantamento; enviar a referência de organização certa, porque o link enviado era o próprio arquivo vazio; preencher este registro ao longo dos dias.

---

## Checklist final

- ☑ Seções 1 a 9 preenchidas
- ☑ Pelo menos 3 erros da IA registrados (seção 6\)
- ☑ Validações marcadas só se foram feitas de verdade (seção 7\)
- ☑ Arquivo na raiz do repositório e link no formulário

