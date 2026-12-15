# Evidência — harness, fundação e primeiras telas

**Data:** 2026-12-15
**Node:** 26.15.0
**Ambiente:** `npm start -- -p 3210`, build de `next@16.5.2`

## Gates

| Comando | Resultado |
|---|---|
| `npm run typecheck` | passou |
| `npm run lint` | passou |
| `npm run test` | 7 arquivos, 17 testes, passou |
| `npm run build` | passou |

O build lista só estas rotas: `/`, `/_not-found` e `/atendimento/[id]` com `escuta-inicial`, `acompanhamento` e `orientacao`. Não há `app/api`.

## Produção local

| Pedido | Status | O que a resposta contém |
|---|---|---|
| `GET /` | 200 | “Olá, você está”, “Pesquisar”, CNPJ, `lang="pt-BR"` e `#018762` no CSS |
| `GET /atendimento/escuta-inicial` | 200 | “Voltar ao início” |
| `GET /atendimento/nao-existe` | 200 | “Atendimento não encontrado” e “Voltar ao início” |
| `GET /rota-inexistente` | 404 | “Página não encontrada” e “Página inicial” |
| `GET /api/atendimentos` | 404 | sem Route Handler |
| `GET /mockServiceWorker.js` | 200 | o script está publicado |

O chunk de cliente do build contém os três registros fictícios. Não contém `setupWorker` nem `worker.start`. Fora de development, `loadSearchResults("cuidado")` devolve Acompanhamento e não chama `fetch`. O teste que trava isso está em `lib/load-atendimentos.test.ts`.

## O que foi visto na tela

A Home de produção estava aberta em `http://localhost:3210` no viewport largo. Apareceram a marca, Ajuda com o ícone de link externo, o título em duas linhas, o texto de apoio, a ilustração à direita, o campo com o placeholder longo, o botão Pesquisar, os links do footer, o CNPJ e a seta. O clique de buscar, abrir o item e voltar não foi repetido nessa janela. Esses fluxos estão cobertos pelos testes de componente e pelo HTML das rotas.

O viewport de mobile e o de tablet não foram medidos nessa sessão.
