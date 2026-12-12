# clone-tabnews-ia

Implementação do [tabnews.com.br](https://www.tabnews.com.br) para o curso.dev, feita com agentes de IA.

Repositório: https://github.com/SaorCampos/clone-tabnews-ia

## Stack

- Next.js com App Router (diretório `app/`)
- React
- JavaScript puro (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: serve o build de produção
- `npm test`: faz o build de produção, sobe o servidor (`next start`) numa
  porta livre, roda os testes do Vitest (`tests/`) e desliga o servidor no fim. Precisa do
  banco no ar (`npm run services:up`); o env vem do `.env.development`
- `npm run lint`: roda o ESLint (config em `eslint.config.mjs`)
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o Postgres 19.0 local no Docker
  (`infra/compose.yaml`, credenciais em `.env.development`)
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres

## Hook de pré-commit

O Husky (`.husky/pre-commit`) roda o lint-staged nos arquivos em stage
(config na chave `lint-staged` do `package.json`): `eslint --fix` e
`prettier --write`. Correções automáticas entram no commit; erros de lint
que não podem ser corrigidos (ou avisos) bloqueiam o commit.
