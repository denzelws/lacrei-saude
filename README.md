# Lacrei Saúde

Duas páginas do desafio de front-end: a Home, com acolhimento e busca, e o detalhe de um atendimento.

A interface está em português. O código está em inglês.

## Como rodar localmente

Requer Node.js 26.

```bash
npm install
npm run dev
```

A aplicação abre em `http://localhost:3000`.

No `npm run dev`, a busca passa pelo MSW. Os handlers estão em `mocks/handlers.ts` e leem os mesmos registros de `lib/atendimento.ts`. Fora de development, a busca lê esse módulo direto e o service worker não é registrado.

## Build

```bash
npm run build
npm start
```

O build de produção não cria rota de API. Os três atendimentos fictícios entram no módulo compartilhado.

## Testes

```bash
npm run test
npm run typecheck
npm run lint
```

`npm run validate` executa tipos, lint, testes e build.

Os testes cobrem o header, o footer, a busca, o detalhe, o id desconhecido e a página de endereço desconhecido. A busca no Vitest usa os mesmos handlers do MSW.

## Deploy

Publicado na Vercel, com Node 26.x (`engines` no `package.json`).

- Aplicação: https://lacrei-saude-dusky-phi.vercel.app
- Repositório: https://github.com/denzelws/lacrei-saude

## Rollback

Na Vercel, promover de novo um deployment anterior, ou abrir o Preview do commit estável. No Git, o rollback é voltar ao commit que gerou esse deployment. Não há migração de banco: os dados fictícios estão no repositório.

## Justificativas

A Home e o detalhe são as duas rotas de produto. Header e footer ficam no layout. A busca acontece na própria Home. O id que não existe continua em `/atendimento/[id]`, com volta para o início. Um endereço que não casa com rota nenhuma usa a página não encontrada.

As cores, a família Nunito e os espaçamentos vêm dos tokens lidos no guia e do protótipo aprovado. O styled-components entra com o `StyledComponentsRegistry` e `compiler.styledComponents` para o SSR.

## Uso de IA e refatoração

A implementação foi conduzida com o Cursor, no modelo Grok. A IA gerou a estrutura do App Router, o registry de styled-components, os handlers do MSW e os testes. A revisão humana e os gates (`typecheck`, lint, teste e build) conferem o resultado.

Limitações observadas neste tipo de geração: texto provisório onde o guia não traz copy fechada, e links externos do header e do footer ainda sem URL própria no material do desafio. Esses pontos estão registrados em `HARNESS.md`. Não foram usados tokens, credenciais nem dados pessoais reais.
