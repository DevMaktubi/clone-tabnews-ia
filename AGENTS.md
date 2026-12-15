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
- `npm test` — faz o build, sobe o servidor de produção numa porta livre, roda os testes do Vitest (`tests/`) e desliga o servidor no fim. Exige o Postgres no ar (`npm run services:up`); as credenciais do `.env.development` são carregadas pelo `vitest.config.mjs`
- `npm run lint` — roda o ESLint (`eslint .`)
- `npm run format` — formata o projeto com o Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos
- `npm run services:up` — sobe o Postgres 19.0 local no Docker (`infra/compose.yaml`) e espera ele ficar saudável
- `npm run services:stop` — para o container do Postgres
- `npm run services:down` — remove o container do Postgres

## Banco de dados local

- Postgres 19.0 (`postgres:19.0-alpine`) rodando no Docker, definido em `infra/compose.yaml`, exposto em `localhost:5432`.
- As credenciais ficam em `.env.development` (apenas valores de desenvolvimento local, versionado de propósito).
- O acesso ao banco passa por `infra/database.js` (`database.query(...)`), que abre e fecha uma conexão `pg` por consulta. Importe como `infra/database.js` (alias do `jsconfig.json` e do `vitest.config.mjs`).

## Testes

- **Toda rota precisa de um teste E2E** em `tests/integration/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
- O teste E2E acessa o servidor de verdade (via `fetch` no `urlBase` do `inject`) e o banco de verdade (Postgres do Docker). Nada de mocks de banco ou de `fetch`; quando fizer sentido, o teste consulta o banco direto com `infra/database.js` para comparar com a resposta da rota.

## Git hooks

- O Husky roda o `lint-staged` no pre-commit (`.husky/pre-commit`): só os arquivos em stage passam por `eslint --fix` (JS) e `prettier --write`. A configuração fica na chave `"lint-staged"` do `package.json`. O hook é instalado automaticamente pelo script `prepare` ao rodar `npm install`.
