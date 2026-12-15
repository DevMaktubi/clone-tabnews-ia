# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é um clone do TabNews construído com ajuda de IA, como parte do curso do Filipe Deschamps.

## Stack

- Next.js (App Router)
- React
- JavaScript puro (sem TypeScript)

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm test` — faz o build, sobe o servidor de produção numa porta livre, roda os testes do Vitest (`tests/`) e desliga o servidor no fim
- `npm run lint` — roda o ESLint (`eslint .`)
- `npm run format` — formata o projeto com o Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos

## Git hooks

- O Husky roda o `lint-staged` no pre-commit (`.husky/pre-commit`): só os arquivos em stage passam por `eslint --fix` (JS) e `prettier --write`. A configuração fica na chave `"lint-staged"` do `package.json`. O hook é instalado automaticamente pelo script `prepare` ao rodar `npm install`.
