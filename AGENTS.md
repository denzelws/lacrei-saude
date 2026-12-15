# AGENTS.md

Instruções para agentes neste repositório. O harness operacional está em `HARNESS.md`.

## Fontes

Consultar, sem editar, salvo pedido explícito de sincronização documental:

- `CHALLENGE.md`
- `docs/PROJECT_BRIEF.md`
- `design/DESIGN_CONTEXT.md`
- `docs/research/2026-12-15-msw-vercel-arquitetura.md`

A senha do Figma não fica neste repositório. Não copiá-la para outros arquivos. Não editar o arquivo Figma. Não repetir o MCP no file key `P4fEHULnr9okeGIT7p3P0G`.

Em conflito sobre MSW, o parâmetro `q`, a busca ou os estados da Home e do id desconhecido, vale `HARNESS.md`. O brief v0.7 registra esse contrato. Não existe `docs/design/DESIGN_CONTEXT.md`.

## Produto

- Rotas de produto: `/` e `/atendimento/[id]`. URL desconhecida é `app/not-found.tsx`, não uma terceira rota.
- Id desconhecido permanece em `/atendimento/[id]`. Não chamar `notFound()` nesse caso.
- Ações: Pesquisar na Home; abrir o item; Voltar ao início. A seta do footer só rola até o topo.
- Modelo `Atendimento`: somente `id`, `title`, `summary`. Dados fictícios. Sem dados pessoais.
- Estratégia A: MSW no `next dev` e no Vitest. Produção e render de servidor leem `lib/atendimento.ts`. Sem Route Handler e sem `worker.start()` fora de development.

## Stack

Next.js 16.5.2, React 19, TypeScript, styled-components 6.7.0, MSW 3.0.11, Vitest, Testing Library. Node 26.x (`.nvmrc`).

Código e testes em inglês. Interface em português (`lang="pt-BR"`).

## Limites

Decidir sozinho estrutura interna, tipos, estados, normalização da busca e texto provisório. Parar e pedir aprovação diante de conflito com decisão fechada, mudança de arquitetura, dependência nova relevante, risco de privacidade, ou bloqueio fora destas restrições.

Não enfraquecer teste, tipo ou lint para fazer a etapa passar. Registrar em `HARNESS.md` decisão autônoma que mude comportamento.

## Gates

`npm run typecheck`, `npm run lint`, `npm run test` e `npm run build`. Falha impede concluir a etapa.

Não declare uma funcionalidade concluída só porque o código existe. Cada requisito precisa de implementação, critério de aceitação, teste aplicável e evidência. Não enfraqueça teste, tipo, lint ou critério de aceitação para obter verde.

## Auditoria

Antes de concluir uma etapa, olhe o repositório inteiro, não só o arquivo em edição. Classifique o que encontrar como necessário, necessário fora do lugar, temporário ou gerado, não utilizado, duplicado, ou pendente de avaliação. O procedimento e as classes estão em `HARNESS.md`.

Não apague, mova ou sobrescreva um arquivo sem avaliar propósito e impacto. Excluir arquivo relevante, mudar arquitetura, mudar requisito aprovado ou publicar fora da máquina exige aprovação.

## Git

Se não houver `.git`, inicialize o repositório local com a branch `main`. Commits seguem Conventional Commits: `<type>(<scope>): <description>`. Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `build`, `ci`, `perf`.

Um commit é uma unidade lógica. Não misture mudanças sem relação. Rode os gates pertinentes antes de fechar o marco. Não versione `node_modules`, `.next`, `.env`, credencial ou arquivo temporário. Não faça commit vazio. Não reescreva histórico publicado e não use force push sem autorização. Não altere a configuração do Git.

Não crie remoto no GitHub e não faça push sem aprovação. A recomendação de publicação fica no relatório da etapa.

## Deploy

Prepare a publicação na Vercel conferindo build, variáveis, configuração e fluxos. Não invente URL e não declare o deploy concluído antes de abrir o endereço publicado.

## Relatório da etapa

Ao fechar uma etapa, entregue: arquivos criados, modificados, fora do escopo, removidos ou reorganizados, commits e mensagens, testes e resultados, evidências, pendências, decisões autônomas e aprovações humanas ainda necessárias.

O Lighthouse local e o checklist de leitor de tela estão em `HARNESS.md`. Nota do Lighthouse não substitui o passe manual com NVDA ou VoiceOver.
