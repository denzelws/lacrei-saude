# HARNESS.md

Governança da implementação. `CHALLENGE.md` é o enunciado. `docs/PROJECT_BRIEF.md` v0.7 é o escopo de produto. Este arquivo prevalece no contrato técnico e nas decisões 1–17. A decisão 18 só registra esta sincronização. `design/DESIGN_CONTEXT.md` é a leitura visual. Não existe `docs/design/DESIGN_CONTEXT.md`.

**Atualizado:** 2026-12-15

## Gates

Uma etapa só fecha quando os comandos abaixo passam no Node 26.x e a evidência correspondente existe em `docs/evidence/`.

| Gate | Comando |
|---|---|
| Tipos | `npm run typecheck` |
| Lint | `npm run lint` |
| Testes | `npm run test` |
| Build | `npm run build` |
| Tudo | `npm run validate` |

Corrigir a causa da falha. Não remover asserção, não alargar tipo para `any` e não desligar regra para obter verde.

Teste automatizado não substitui o fluxo no browser: busca, abertura do item, volta ao início, id desconhecido, URL desconhecida e a seta do footer.

## Aceite rastreado

| Requisito | Onde verificar | Evidência |
|---|---|---|
| Duas rotas, `/` e `/atendimento/[id]` | `app/page.tsx`, `app/atendimento/[id]/page.tsx` | Teste de link do resultado e build das rotas |
| URL desconhecida | `app/not-found.tsx` | Teste da frase “Não encontramos o que você procura.” e do link “Página inicial” |
| Id desconhecido na mesma rota | `app/atendimento/[id]/page.tsx` | Teste de "Voltar ao início" sem `notFound()` |
| Header e footer nas duas rotas | `app/layout.tsx` | Testes de header e footer |
| Pesquisar na própria Home | `components/home-hero.tsx` | Teste de resultados e de busca vazia |
| Abrir atendimento | Link do item para `/atendimento/[id]` | Teste do `href` |
| Voltar ao início | `components/atendimento-detail.tsx` | Teste do link para `/` |
| Seta só rola ao topo | `components/site-footer.tsx` | Teste de `scrollTo`, sem navegação |
| MSW local, módulo na produção | `lib/load-atendimentos.ts`, `mocks/handlers.ts` | Teste de `shouldReadOverNetwork` e do handler |
| Styled Components SSR | `components/styled-components-registry.tsx`, `next.config.ts` | HTML do `next start` contém estilo |
| Três componentes testados | Header, footer, busca | `npm run test` |
| Sem backend e sem dado pessoal | Ausência de `app/api` | Revisão do diff |

O Lighthouse local e o da URL pública estão na seção Qualidade. O passe com leitor de tela continua pendente. Nota automática não substitui o passe manual.

## Autonomia

Pode seguir sem perguntar: organização de arquivos, tipos, estados de interface, normalização da busca, texto provisório e ajuste visual com token já lido ou com medida do protótipo aprovado em `design/prototype.html`.

Pede aprovação humana quando a mudança:

- contradiz decisão fechada do brief ou do enunciado
- troca a estratégia A, cria Route Handler, ou liga `worker.start()` fora de development
- adiciona dependência de runtime além de Next, React, React DOM e styled-components
- amplia o modelo `Atendimento` ou introduz dado pessoal
- cria rota de produto além das duas

## Decisões registradas

1. **Estratégia A.** Pedida na ordem de implementação de 2026-12-15. O clique Pesquisar em `next dev` aguarda `worker.start()` e busca `/api/atendimentos?q=`. Vitest usa os mesmos handlers via `setupServer`. Fora de development, e no servidor, a leitura é `searchAtendimentos` em `lib/atendimento.ts`. Não há `app/api`.
2. **Contrato da busca, fechado.** Lista é um array JSON. Item é o objeto. O parâmetro é `q`. Busca por substring, sem distinção de maiúsculas e sem acento, em `title` e `summary`. Consulta vazia não lista tudo. O brief v0.7 registra este contrato.
3. **Três registros fictícios.** Os textos de Escuta inicial, Acompanhamento e Orientação vêm do protótipo aprovado. Só `id`, `title` e `summary`.
4. **Textos provisórios.** Busca em branco, nenhum resultado, erro de busca e id desconhecido usam a redação dos componentes. A frase da URL desconhecida passou a ser a da decisão 16. Não são copy fechada no brief.
5. **Links externos.** Ajuda, Lacrei Saúde, Pessoas Usuárias, Política de Privacidade e Termos de Uso apontam para `https://lacreisaude.com.br` até existirem URLs lidas. Abrem em nova aba.
6. **Ajuda é um único link.** O protótipo tinha dois controles para o mesmo destino. A interface mantém o rótulo e o ícone de link externo, com um só foco.
7. **Redes sociais do footer.** Os nomes não foram lidos. Os círculos sem nome não entram, para não publicar um controle sem destino nem nome acessível.
8. **Tablet.** Abaixo de 1024px vale a composição empilhada do protótipo mobile. A partir de 1024px vale a composição desktop. O container usa a margem e o max-width do grid do Marsha.
9. **Foco.** Anel de 2px `#28588A`. A sombra `0 5px 10px #0000004D` fica nos botões sólidos, inclusive a seta do footer. O item de resultado não recebe essa sombra.
10. **Borda do campo no mobile.** 1px `#018762`, como no protótipo aprovado. No desktop, a leitura de 2026-12-15 substitui essa borda. Ver decisão 14.
11. **`:nth-child`.** Não usado. `configureServerStyles` não entra.
12. **`msw` em devDependencies.** O bundle de produção não deve chamar `worker.start()`. O script `public/mockServiceWorker.js` pode ser servido; sem registro ele não intercepta.
13. **MSW 3.0.11.** Os tipos publicados nomeiam a opção `onUnhandledFrame`. O worker de development usa `bypass`. O Vitest usa `error`, para um pedido sem handler falhar o teste.
14. **Campo de busca, Desktop 1, Default, Expanded off, Label off.** Lido em 2026-12-15. A fileira tem 64px de altura, raio 32px, padding 8px e gap 8px, e estica na largura do conteúdo. A barra interna tem 48px, raio 8px, padding 12px 16px, fundo `#FFFFFF`, borda 1px `#131313` (`border-default`) e sombra `0 1px 8px #0000000D`. O botão é sólido, só texto, padding 12px 32px. A borda desktop de 1px `#131313` descrita aqui foi substituída pela decisão 15. `top`, `left` e a largura 736px ficam na prancheta. A lista de sugestão tem até três itens de 48px, padding 10px e gap 8px. O item ativo usa `#80CAB1` (`background-success-pressed`). Escolher um item abre `/atendimento/[id]`. Pesquisar continua na própria Home. O bloco verde de 736×64 não pinta a fileira: a barra nomeada é branca.
15. **Interação da busca nos dois breakpoints.** Pedida em 2026-12-15. Foco ou digitação abre as sugestões. A partir de 1024px a lista fica abaixo do campo. Abaixo disso a lista é overlay fixo, alinhado ao campo. Enter e o botão submetem pelos handlers já existentes. No mobile, o toque no ícone com o campo sem foco abre o teclado e a lista; o toque com o campo em foco submete. O botão Pesquisar fica dentro do campo, à direita: texto no desktop e ícone no mobile. Entra na tabulação e mantém o foco visível. No desktop, a borda do campo interno é 2px sólida `#018762` (`accent`), no lugar da borda 1px `#131313`. No mobile a borda permanece 1px `#018762`. As demais medidas, cores e o layout da decisão 14 permanecem.
16. **Página não encontrada.** A frase visível é “Não encontramos o que você procura.”, em 16px e cor de texto. A ilustração das três pessoas fica abaixo, sem o texto embutido na imagem. O botão continua “Página inicial”, no controle sólido já usado. O id desconhecido não usa essa tela.
17. **Git local e auditoria.** Pedido em 2026-12-15. Repositório local em `main`, Conventional Commits, sem remoto até aprovação. Perfis do Chrome criados pelo Lighthouse na raiz foram classificados como gerados e removidos. Os JSON da medição ficam em `docs/evidence/lighthouse/`.
18. **Sincronização documental.** Pedida em 2026-12-15. O brief passou a v0.7 e registra as decisões 1 a 4 e 16. Não muda comportamento, modelo nem rotas. O placeholder e o texto de apoio da Home continuam tarefa separada.
19. **Comunicação da Home.** Pedida em 2026-12-15, aplicada depois da decisão 18. O placeholder desktop é “O que você procura? Ex.: escuta ou orientação”. O mobile é “Ex.: escuta ou orientação”. O apoio apresenta as modalidades de atendimento. A busca, os três registros e o modelo não mudam.
20. **Conteúdo do detalhe.** Pedido em 2026-12-15. O contrato da listagem permanece `id`, `title` e `summary`. O texto longo fica em `lib/atendimento-detail-content.ts`, separado por id, e não entra na busca nem nos handlers. As três páginas compartilham a mesma composição. O texto é demonstrativo: não afirma procedimento, profissional, prazo, preço, elegibilidade nem resultado.
21. **Foco após salto e navegação.** Pedido em 2026-12-15. “Ir para o conteúdo” leva o foco ao `h1` de `#conteudo`. Uma navegação de cliente seguinte também leva o foco ao `h1` dessa rota. A carga inicial da página não move o foco. A busca com resultados continua em `aria-live`. Busca em branco, sem resultado e erro usam um único `role="status"`, incluindo o título da mensagem. A sugestão “Nenhum resultado” permanece status. A página de id inexistente não vira região viva.

## Auditoria integral

A cada etapa, inspecionar diretórios, código, documentação, design, assets, configuração, dependências, testes, scripts, ambiente e build. Procurar arquivo fora do escopo, órfão, duplicado, temporário, dependência sem uso, caminho externo ao repositório, asset que o código espera e ainda não está no repo, e arquivo importante que o Git não rastreia.

Classificar cada achado:

| Classe | Significado |
|---|---|
| Necessário | Faz parte do produto, do teste ou da fonte do desafio |
| Necessário, fora do lugar | Usado, mas o caminho não é o da estrutura prevista |
| Temporário ou gerado | Saída de ferramenta, cache ou perfil local |
| Não utilizado | Nada no código nem na documentação de fonte aponta para ele |
| Duplicado | Repete outro arquivo já classificado |
| Pendente de avaliação | O propósito não está fechado |

Não apagar, mover ou sobrescrever sem essa classificação e sem o impacto. Exclusão de arquivo relevante pede aprovação.

## Qualidade

Baseline do Lighthouse em 2026-12-15, build de produção em `http://127.0.0.1:3220`. Os JSON estão em `docs/evidence/lighthouse/`. A aplicação de desenvolvimento fica em `http://localhost:3000`.

| Página | Desktop: acessibilidade | Desktop: performance | Mobile: acessibilidade | Mobile: performance |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 95 |
| Escuta inicial | 100 | 100 | 100 | 98 |
| Acompanhamento | 100 | 100 | 100 | 97 |
| Orientação | 100 | 100 | 100 | 96 |

A rodada anterior permanece em `docs/evidence/lighthouse/`. A matriz acima está em `docs/evidence/lighthouse/complete/`.

Medição na URL pública `https://lacrei-saude-dusky-phi.vercel.app`, no mesmo dia. Os JSON estão em `docs/evidence/lighthouse/public/`. O resumo está em `docs/evidence/2026-12-15-lighthouse-public.md`.

| Página | Desktop: acessibilidade | Desktop: performance | Mobile: acessibilidade | Mobile: performance |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 96 |
| Escuta inicial | 100 | 100 | 100 | 99 |
| Acompanhamento | 100 | 100 | 100 | 97 |
| Orientação | 100 | 100 | 100 | 99 |

Acessibilidade permanece 100. A performance mobile fica 1, 1, 0 e 3 pontos acima do baseline local. Nenhuma categoria desce. A diferença continua no Largest Contentful Paint da rede simulada.

Referência do desafio: acessibilidade mínima 90, performance mínima 80. Repetir a medição depois de mudança relevante e registrar regressão.

### Leitor de tela

Pendente. Ferramenta: NVDA ou VoiceOver. O Lighthouse e os testes automatizados não fecham este item.

1. Home inicial: título, texto de apoio, campo de busca e botão Pesquisar. “Ir para o conteúdo” deve levar a leitura ao título.
2. Home com resultados: pesquisar “escuta” e ouvir o anúncio de “Resultados” e “Escuta inicial”.
3. Busca sem resultados: pesquisar “plantao” e ouvir “Nenhum atendimento encontrado”.
4. Navegação para um detalhe: abrir o resultado e observar se a leitura começa no título da modalidade.
5. Detalhe: identificação, título, uma seção própria e Voltar ao início.
6. Atendimento inexistente: a mensagem e Voltar ao início.

Resultado: pendente, até uma pessoa executar a lista.

## Git

Não havia `.git` em 2026-12-15. O repositório local usa `main` e Conventional Commits: `<type>(<scope>): <description>`.

Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `build`, `ci`, `perf`.

Antes de inicializar ou commitar: conferir `.git`, o estado dos arquivos, `.gitignore`, arquivos sensíveis ou gerados, e a identidade já configurada. Não alterar `git config`. Não incluir `node_modules`, `.next`, `.env`, credencial ou temporário. Não fazer commit vazio. Não reescrever histórico publicado e não usar force push sem autorização. Um commit é uma unidade lógica. Os gates pertinentes passam antes do marco.

## GitHub e deploy

Não criar remoto e não fazer push sem aprovação. O remoto público é útil para a Vercel, para a URL do repositório exigida no e-mail do desafio e para o histórico. A Vercel CLI também publica, mas o enunciado pede o link do repositório. Recomendação, ainda sem execução: trocar a senha do Figma antes de qualquer publicação. Este repositório não guarda essa senha.

Preparar a Vercel conferindo o build, a ausência de variável obrigatória, a ausência de caminho local acidental e os fluxos nas duas rotas. A URL só entra no README depois de responder no navegador. Em 2026-12-15 a aplicação publicada respondeu em `https://lacrei-saude-dusky-phi.vercel.app` e o repositório em `https://github.com/denzelws/lacrei-saude`.

## Relatório da etapa

Ao fechar uma etapa, listar: criados, modificados, fora do escopo, removidos ou reorganizados e por quê, commits e mensagens, testes e resultados, evidências, pendências, decisões autônomas e aprovações humanas ainda necessárias.

## Pendências conhecidas

- URL oficial de Ajuda e dos links do footer.
- Nomes e destinos dos ícones sociais.
- Hex do texto de erro. A mensagem usa a cor de texto `#2D2D2D`.
- Passe manual do leitor de tela, checklist na seção Qualidade. Resultado: pendente.
