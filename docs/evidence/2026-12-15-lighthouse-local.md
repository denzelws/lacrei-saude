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

## Matriz completa

Terceira medição, no mesmo endereço, depois do ajuste de foco. Os JSON anteriores permanecem na pasta `docs/evidence/lighthouse/`. Esta rodada está em `docs/evidence/lighthouse/complete/`.

| Página | Desktop: acessibilidade | Desktop: performance | Mobile: acessibilidade | Mobile: performance |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 95 |
| Escuta inicial | 100 | 100 | 100 | 98 |
| Acompanhamento | 100 | 100 | 100 | 97 |
| Orientação | 100 | 100 | 100 | 96 |

Todas as notas ficam acima de 90 em acessibilidade e de 80 em performance. A variação do mobile em relação à medição anterior continua no Largest Contentful Paint da rede simulada.
