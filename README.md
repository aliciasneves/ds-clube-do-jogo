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
npm run prototype
```

Abra [localhost:5173](http://localhost:5173). O protótipo é um app React feito com [Vite](https://vite.dev) que importa componentes, ícones e tokens direto de `design-system/src`, então uma mudança no design system aparece no protótipo na hora.

## Outros comandos

Execute na raiz do projeto:

| Comando | Função |
| --- | --- |
| `npm run tokens` | Gera os arquivos de tokens e verifica o contraste |
| `npm run test:a11y` | Verifica o contraste dos tokens já gerados |
| `npm run build-storybook` | Gera o Storybook estático em `storybook-static/` |
| `npm run build-prototype` | Gera o protótipo estático em `dist/prototype/` |

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `prototype/` | Protótipo em React (Vite), que usa os componentes de `design-system/src` |
| `prototype/src/screens/` | Telas do protótipo: Clube, Explorar e votação |
| `prototype/src/data.ts` | Dados de exemplo do protótipo |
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
