# Lighthouse local — 2026-12-15

Segunda medição, depois da comunicação da Home e do conteúdo dos detalhes. Build de produção servido em `http://127.0.0.1:3220`.

| Página | Desktop: acessibilidade | Desktop: performance | Mobile: acessibilidade | Mobile: performance |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 98 |
| Detalhe (`/atendimento/escuta-inicial`) | 100 | 100 | 100 | 95 |
| Acompanhamento, desktop | 100 | 100 | — | — |
| Orientação, mobile | — | — | 100 | 99 |

Mínimo do desafio: acessibilidade 90, performance 80. As quatro notas da Home e do detalhe continuam acima desse mínimo.

A medição anterior, no mesmo dia e antes deste conteúdo, tinha Home mobile 99 e detalhe mobile 98. A diferença aparece no Largest Contentful Paint sob a rede simulada do Lighthouse. Não há categoria abaixo do mínimo.

Relatórios: `docs/evidence/lighthouse/home-desktop.json`, `home-mobile.json`, `detail-desktop.json`, `detail-mobile.json`, `acompanhamento-desktop.json`, `orientacao-mobile.json`.

O passe com leitor de tela permanece pendente. Esta medição não o substitui.
