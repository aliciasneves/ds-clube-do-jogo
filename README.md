# Clube do Jogo

Protótipo de um aplicativo para clubes de videogame e seu design system em React, documentado no Storybook.

## Acessar online

- [Protótipo](https://aliciasneves.github.io/ds-clube-do-jogo/prototype/)
- [Storybook](https://aliciasneves.github.io/ds-clube-do-jogo/storybook/)

A publicação é atualizada automaticamente a cada push na branch `main`.

## Requisitos

Node.js 24 e npm.

## Instalação das dependências

Execute na raiz do projeto:

```bash
npm install
```

## Executar o design system

Na raiz do projeto:

```bash
npm run storybook
```

Abra [localhost:6006](http://localhost:6006) para consultar componentes, exemplos e documentação. Os tokens são gerados e o contraste é verificado antes de iniciar o Storybook.

O sistema usa modo escuro, com os temas roxo, vermelho e rosa.

## Executar o protótipo

Em outro terminal, na raiz do projeto:

```bash
npx serve prototype
```

Abra o endereço exibido no terminal, normalmente [localhost:3000](http://localhost:3000). O protótipo já está compilado. O `npx` baixa o servidor estático [serve](https://github.com/vercel/serve) quando necessário.

## Outros comandos

Execute na raiz do projeto:

| Comando | Função |
| --- | --- |
| `npm run tokens` | Gera os arquivos de tokens e verifica o contraste |
| `npm run test:a11y` | Verifica o contraste dos tokens já gerados |
| `npm run build-storybook` | Gera o Storybook estático em `storybook-static/` |

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `prototype/` | Protótipo compilado, imagens e fontes |
| `package.json` e `package-lock.json` | Dependências e comandos do projeto |
| `.storybook/` | Configuração do Storybook |
| `design-system/` | Componentes React, tokens, assets e exemplos |
| `design-system/tokens/` | Definições originais dos tokens |
| `design-system/src/generated/tokens/` | Arquivos de tokens gerados automaticamente |
| `design-system/src/components/` | Componentes gerais (`global/`) e do aplicativo (`specific/`) |
| `design-system/src/pages/` | Exemplos de telas |
| `registro-de-ia/` | Registro do uso de IA no projeto |

## Convenções

- Edite os tokens em `design-system/tokens/` e execute `npm run tokens` na raiz. Os arquivos em `design-system/src/generated/tokens/` são gerados automaticamente.
- Use tokens semânticos de cor (`--cj-theme-*` e `--cj-component-*`) nos componentes.
- Controles que exibem apenas ícones precisam de um nome acessível.
