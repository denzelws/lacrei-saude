# Project Brief

**Project:** Desafio técnico de Front-end — Lacrei Saúde
**Version:** 0.7
**Status:** Escopo de produto fechado. O contrato técnico está no `HARNESS.md`.
**Last updated:** 2026-12-15
**Fontes:** `CHALLENGE.md`; decisões de revisão em 2026-12-14; capturas de tela do Figma na mesma data

**Legenda**

- **CONFIRMED:** escrito no enunciado.
- **CONSTRAINT:** restrição, tecnologia obrigatória, prazo ou condição de entrega. Também está no enunciado.
- **DECISION:** escolha confirmada por você. Não é texto do enunciado.
- **ASSUMPTION:** inferência ainda não confirmada.
- **OPEN:** lacuna, ambiguidade ou escolha ainda não feita.
- **[DESAFIO]:** presente no enunciado. Equivale, nesta versão, a **CONFIRMED** ou **CONSTRAINT**.
- **[USUÁRIO]:** confirmado por você.
- **[FIGMA — PRINT]:** visto diretamente numa captura de tela.
- **[INFERÊNCIA VISUAL]:** leitura da aparência ou da organização. Não é regra de negócio.
- **[NÃO VERIFICADO]:** depende de inspeção estruturada ou de outra evidência. Não foi lido na captura.

Sugestão, exemplo e bônus do enunciado permanecem **CONFIRMED** como sugestão. Não viram requisito obrigatório.

**Fontes de verdade.** Este brief é a referência do escopo. `HARNESS.md` prevalece no contrato técnico e nas decisões 1–17. `design/DESIGN_CONTEXT.md` é a leitura visual do guia. Não existe `docs/design/DESIGN_CONTEXT.md`. `CHALLENGE.md` é o enunciado. Se o brief e o harness divergirem sobre MSW, o parâmetro `q`, a busca ou os estados da Home e do id desconhecido, vale o harness. Esta versão registra esse contrato e não o reabre.

## Decisões desta revisão

1. **[DECISION]** A entrega cobre as duas trilhas: Desenvolvimento Front-end e Tech Lead Front-end. O checklist obrigatório continua o da tabela de aceite. Os critérios extras de Tech Lead entram no escopo desta entrega. (`CHALLENGE.md`, linhas 26–28)
2. **[DECISION]** Este workspace é o repositório da entrega.
3. **[USUÁRIO]** O mock de API entra na entrega como bônus, com MSW. Na tabela de aceite ele continua opcional. (linhas 106–107, 125)
4. **[DECISION]** O arquivo Figma do Marsha Design System é a referência a seguir para o que ele documentar. A leitura estruturada pelo MCP está indisponível para a conta autenticada. As evidências visuais abaixo vêm de capturas parciais e não fecham o arquivo.
5. **[DECISION]** Código da aplicação em inglês. Textos de interface em português, com idioma do documento `pt-BR`.
6. **[DECISION]** A senha do Figma não é armazenada neste repositório. Este brief não a reproduz.
7. **[USUÁRIO]** Header e Footer aparecem nas duas rotas, como componentes compartilhados.
8. **[USUÁRIO]** A aplicação usa App Router, com `StyledComponentsRegistry`. (linhas 83–84)
9. **[USUÁRIO]** O teste básico com leitor de tela entra na entrega. NVDA ou VoiceOver continuam a sugestão de ferramenta. (linha 74)
10. **[USUÁRIO]** O enunciado não fixa qual página é a correta. (linha 46)
11. **[USUÁRIO]** Duas rotas. `/` é a Home, com acolhimento e busca. `/atendimento/[id]` é o detalhe do atendimento aberto por essa busca. “Detalhes” e “atendimento” são a mesma tela. Não há terceira rota.
12. **[USUÁRIO]** Os três botões são três ações distintas. Pelo menos uma navega entre as páginas. Um link pode ser um desses controles.
13. **[USUÁRIO]** O MSW intercepta chamadas no desenvolvimento local. Os handlers ficam no repositório. Não há backend real.
14. **[USUÁRIO]** Testes com Vitest e React Testing Library.
15. **[USUÁRIO]** Deploy público na Vercel.
16. **[USUÁRIO]** README da aplicação em português. O código permanece em inglês.
17. **[USUÁRIO]** Contexto visual que faltar entra em `design/DESIGN_CONTEXT.md` e em arquivos ao lado dele. A Discovery não espera o Figma MCP. Valor visual não lido não é inventado.
18. **[USUÁRIO]** As três ações concretas, confirmadas em 2026-12-15, são: Pesquisar, que consulta o MSW e apresenta os resultados na própria Home; abrir um atendimento, que navega para `/atendimento/[id]`; Voltar ao início, que navega do detalhe para `/`. A seta do footer é uma quarta interação, independente, e apenas rola a página até o topo. Ela não substitui nenhuma das três. O desafio exige três ações reais e não limita a interface a somente três controles. (decisão 12; `CHALLENGE.md`, linhas 52–54 e 117)

## 1. Context

### Project overview

- **[CONFIRMED]** O material é o desafio técnico de Front-end da Lacrei Saúde. (linhas 1–3)
- **[CONFIRMED]** A missão do desafio é desenvolver duas páginas web interativas, conectadas por roteamento, com foco em acessibilidade, responsividade, performance e impacto visual, respeitando a identidade da Lacrei Saúde e a missão de que cada pessoa se sinta segura ao buscar cuidado. (linhas 34–36)
- **[CONFIRMED]** O desafio simula entrega em produção por deploy público e, opcionalmente, por dados simulados via mock de API (JSON local ou MSW). (linha 38)
- **[CONFIRMED]** O mesmo desafio vale para Desenvolvimento Front-end e para Tech Lead Front-end. (linhas 26–28)
- **[DECISION]** Esta entrega se candidata às duas trilhas. Ver “Decisões desta revisão”.

### Problem

- **[CONFIRMED]** O propósito institucional descrito é tecnologia como forma de cuidado: a interface acolhe e respeita, e a pessoa se sente segura ao buscar cuidado. (linhas 11, 36, 165–171)
- **[OPEN]** Não há persona, jornada nem cenário de uso no enunciado além desse propósito e da sugestão de tema. (linha 46) As capturas lidas até aqui mostram documentação do guia, não as duas páginas do desafio. Ver a seção de evidências visuais.

### My understanding

- **[ASSUMPTION]** O artefato é um site de duas rotas que cumpre o critério de aceite e a identidade visual do guia. O enunciado fixa a entrega e a aceitação. A composição das páginas segue o que estiver documentado no Figma; a sugestão de tema do enunciado continua sendo sugestão. (linhas 44–46)

### Contexto do processo seletivo e do voluntariado

Isto descreve a atividade voluntária e o processo. Não é requisito da aplicação.

- **[CONFIRMED]** Atividade voluntária: 3 meses; 20 horas semanais. (linhas 17–22)
- **[CONFIRMED]** Encontros obrigatórios: 3 horas semanais, segundas e terças, 19h–20h30, horário de Brasília, Microsoft Teams. (linhas 20–21)
- **[CONFIRMED]** Atividades práticas: 17 horas semanais, organização flexível, acompanhando as entregas semanais do time. (linha 22)
- **[CONFIRMED]** Certificado ao final, com presença mínima de 80%. (linha 23)
- **[CONFIRMED]** Inscrições: 07 a 11/12/2026, pelo site Atados; envio do formulário em 11/12/2026 para o e-mail cadastrado na candidatura. (linha 133)
- **[CONFIRMED]** Realização e entrega do desafio: 14 a 18/12/2026. (linha 134)
- **[CONFIRMED]** Avaliação e seleção: 21 a 31/12/2026. (linha 135)
- **[CONFIRMED]** Início do ciclo e onboarding: 04/01/2027. (linha 136)
- **[CONFIRMED]** Ganhos descritos da jornada voluntária incluem desenvolvimento técnico com Next.js, CI/CD, testes e boas práticas. (linhas 152–161)
- **[OPEN]** “CI/CD” aparece nesse trecho da jornada voluntária (linha 159) e não entra na lista de itens obrigatórios nem na tabela de aceite (linhas 42–125).

## 2. Objectives

### Primary objective

- **[CONFIRMED]** Entregar duas páginas web interativas conectadas por roteamento, com acessibilidade, responsividade, performance e impacto visual, na identidade da Lacrei Saúde. (linhas 34–36)

### Expected deliverables

Obrigatórios pela lista “O que esperamos de você” e pela tabela de aceite:

- **[CONSTRAINT]** Duas páginas com roteamento funcional e fluxo navegável. (linhas 44–46, 115)
- **[CONSTRAINT]** Header e Footer personalizados, com identidade visual da Lacrei Saúde, seguindo o Marsha Design System. (linhas 48–50, 116)
- **[CONSTRAINT]** Três botões interativos, com ações reais (navegação entre páginas ou interações na interface) e foco em acessibilidade. (linhas 52–54, 117)
- **[CONSTRAINT]** Fidelidade ao guia de estilo: cores, tipografia, espaçamentos e componentes implementados no código, com o guia como consulta visual somente leitura. (linhas 56–61, 116)
- **[CONSTRAINT]** Responsividade mobile-first em mobile, tablet e desktop. (linhas 63–65, 118)
- **[CONSTRAINT]** Acessibilidade conforme a seção 3. (linhas 67–74, 119)
- **[CONSTRAINT]** Performance conforme a seção 3. (linhas 75–81, 120)
- **[CONSTRAINT]** Next.js (App Router ou Pages Router), TypeScript e Styled-Components. (linhas 82–84, 121)
- **[CONSTRAINT]** Testes unitários de no mínimo três componentes, executáveis por script e documentados no README. (linhas 85–91, 122)
- **[CONSTRAINT]** Deploy público, com link no README e no e-mail. (linhas 92–94, 123)
- **[CONSTRAINT]** README com o conteúdo listado na seção 4. (linhas 96–105, 124)
- **[CONSTRAINT]** E-mail de entrega com repositório público, link do deploy e texto curto de motivação. (linhas 138–148, 123)
- **[CONSTRAINT]** A trilha Tech Lead é informada no assunto e no corpo do e-mail. (linhas 28, 144)
- **[DECISION]** O e-mail também deixa explícita a trilha de Desenvolvimento Front-end, porque a candidatura cobre as duas.

Bônus incluído nesta entrega, e opcional na tabela de aceite:

- **[USUÁRIO]** Mock de API simulada com MSW no development e no Vitest. Um arquivo JSON separado não foi escolhido. Em produção, o mesmo módulo compartilhado responde, sem Route Handler. (linhas 38, 106–107, 125; `HARNESS.md`, decisão 1)

### Definition of success

- **[CONFIRMED]** A tabela “Critérios de Aceite” é o checklist obrigatório. O mock está marcado como opcional nessa tabela. (linhas 111–125)
- **[CONFIRMED]** Para Tech Lead, a avaliação também cobre organização arquitetural de componentes e rotas, aderência rigorosa ao Marsha Design System e à acessibilidade (WCAG), cobertura e qualidade dos testes unitários, e clareza técnica da documentação para orientar outras pessoas desenvolvedoras. (linha 28)
- **[DECISION]** Esses critérios extras fazem parte do sucesso desta entrega.
- **[OPEN]** “Impacto visual” e “fluxo coerente com o propósito” são objetivos declarados (linhas 36, 46, 115) sem métrica na tabela de aceite.

## 3. Requirements

### Explicit functional requirements

- **[CONSTRAINT]** Duas páginas web com roteamento funcional; fluxo navegável e coerente com o propósito da Lacrei Saúde. (linhas 44–46, 115)
- **[CONFIRMED · sugestão]** Tema sugerido, com liberdade criativa: página inicial de acolhimento e apresentação da missão, mais página de busca ou de detalhes de atendimento, para pessoas usuárias ou profissionais. (linha 46)
- **[USUÁRIO]** Não há página correta especificada no enunciado. As rotas desta entrega são `/` (Home, com acolhimento e busca) e `/atendimento/[id]` (detalhe do atendimento).
- **[CONSTRAINT]** Header e Footer personalizados. (linhas 48–50, 116)
- **[USUÁRIO]** Header e Footer ficam nas duas rotas, como componentes compartilhados.
- **[CONSTRAINT]** Três botões que executem ações reais: navegação entre páginas ou interações na interface. (linhas 52–54, 117)
- **[USUÁRIO]** São três ações distintas. Pelo menos uma navega entre as páginas. Um link pode contar como um desses controles.
- **[USUÁRIO]** As três ações são Pesquisar na Home, abrir `/atendimento/[id]` e voltar do detalhe para `/`. A seta do footer é interação à parte e rola até o topo. (decisão 18)
- **[USUÁRIO]** Haverá mock com MSW. (linhas 106–107, 125)
- **[DECISION]** Contrato da busca, fechado no `HARNESS.md`, decisões 1 a 4 e 16. Não está em aberto.
  - Em `next dev` e no Vitest, Pesquisar chama `GET /api/atendimentos?q=`. Fora de development, e no servidor, a leitura é `searchAtendimentos` em `lib/atendimento.ts`. Não há `app/api` nem Route Handler.
  - A lista é um array JSON. Cada item tem somente `id`, `title` e `summary`.
  - A busca é substring, sem distinção de maiúsculas e sem acento, em `title` e `summary`. Consulta vazia não lista tudo.
  - Há três registros fictícios: Escuta inicial, Acompanhamento e Orientação.
  - Busca em branco, nenhum resultado e erro de busca usam a redação dos componentes. Id desconhecido permanece em `/atendimento/[id]`. URL que não casa com rota usa a página não encontrada.
  - O placeholder e o texto de apoio da Home ainda serão alinhados às modalidades. Essa redação é tarefa separada e não altera este contrato.

### Explicit non-functional requirements

Acessibilidade — critérios obrigatórios no enunciado (linhas 67–74):

- **[CONSTRAINT]** HTML semântico e navegação por teclado. (linha 71)
- **[CONSTRAINT]** Atributos `aria` quando necessário. (linha 72)
- **[CONSTRAINT]** Contraste adequado no nível WCAG AA. (linha 73)
- **[CONSTRAINT]** Nota mínima de 90 na categoria Acessibilidade do Lighthouse. (linhas 73, 119)
- **[CONSTRAINT]** Teste básico com leitor de tela. NVDA ou VoiceOver são a recomendação de ferramenta. (linha 74)
- **[USUÁRIO]** O teste com leitor de tela entra nesta entrega, embora a tabela de aceite não o cite. (linha 119 frente à linha 74)
- **[DECISION]** Textos visíveis, `alt`, nomes acessíveis e títulos de página ficam em português. O documento declara `lang="pt-BR"`. Identificadores de código ficam em inglês.

Performance (linhas 75–81, 120):

- **[CONSTRAINT]** Lazy load de imagens e assets. (linha 79)
- **[CONFIRMED · exemplo]** `next/image` é um exemplo de lazy load. (linha 79)
- **[CONSTRAINT]** Otimização do bundle. (linha 80)
- **[CONSTRAINT]** Nota mínima de 80 no Lighthouse em Performance. (linhas 81, 120)
- **[OPEN]** Não há orçamento de bundle, versão do Lighthouse, dispositivo, número de execuções nem exigência explícita de que as duas páginas atinjam as notas.

Responsividade (linhas 63–65, 118):

- **[CONSTRAINT]** Mobile-first, com adaptação a mobile, tablet e desktop.

Identidade visual (linhas 56–61):

- **[CONSTRAINT]** Implementar no código cores, tipografia, espaçamentos e componentes, usando o Style Guide como consulta visual somente leitura.
- **[CONSTRAINT]** O guia não é editável e não se solicita edição. (linha 57)
- **[DECISION]** A leitura desse guia é a fonte visual do projeto. A implementação não altera o arquivo Figma.

Testes (linhas 85–91, 122):

- **[CONSTRAINT]** Testar no mínimo três componentes, incluindo componentes de navegação (botões ou links), Header ou Footer, e algum componente de conteúdo interativo.
- **[CONSTRAINT]** Os testes são executáveis via script e documentados no README.
- **[CONFIRMED · sugestão]** Stack sugerida: Jest ou Vitest com React Testing Library. (linha 87)
- **[OPEN]** Não há meta numérica de cobertura. “Cobertura e qualidade” aparece na avaliação de Tech Lead, sem número. (linha 28)
- **[DECISION]** Nomes de testes e de componentes ficam em inglês, alinhados ao código.

Outros atributos citados sem critério operacional:

- **[CONFIRMED]** “Seguras” e “se sinta segura ao buscar cuidado” descrevem a experiência de cuidado. (linhas 1, 36)
- **[OPEN]** Não há requisitos de autenticação, proteção de dados da aplicação ou cabeçalhos de segurança. A menção à LGPD limita o que pode ir em prompts de IA. (linha 105)

### Evaluation criteria

| Item | Classificação | Fonte |
|---|---|---|
| Duas páginas com roteamento funcional | CONSTRAINT | linhas 115 e 44–46 |
| Header e Footer no Marsha Design System | CONSTRAINT | linhas 116 e 48–50 |
| Três botões com navegação ou ação real | CONSTRAINT | linhas 117 e 52–54 |
| Responsividade mobile-first | CONSTRAINT | linhas 118 e 63–65 |
| Acessibilidade, nota mínima 90 | CONSTRAINT | linhas 119 e 67–74 |
| Performance, nota mínima 80 | CONSTRAINT | linhas 120 e 75–81 |
| Next.js + TypeScript + Styled-Components, uso consistente | CONSTRAINT | linhas 121 e 82–84 |
| Testes unitários, mínimo 3 componentes | CONSTRAINT | linhas 122 e 85–91 |
| Deploy funcional com link público | CONSTRAINT | linhas 123 e 92–94 |
| README completo + rollback + relato de IA | CONSTRAINT | linhas 124 e 96–105 |
| Mock de API com MSW | CONFIRMED como opcional no aceite; USUÁRIO incluí-lo com MSW | linhas 125 e 106–107 |
| Critérios adicionais de Tech Lead | CONFIRMED para a trilha de liderança; DECISION aplicá-los nesta entrega | linha 28 |

## 4. Constraints

### Technical constraints

- **[CONSTRAINT]** Next.js, com App Router ou Pages Router, e TypeScript. (linhas 83, 121)
- **[CONSTRAINT]** Styled-Components. (linhas 84, 121)
- **[CONFIRMED]** Se o App Router for usado, configurar `StyledComponentsRegistry` para SSR sem quebra de estilo. A orientação vale só para essa escolha de router. (linha 84)
- **[OPEN]** Versões de Next.js, TypeScript e Styled-Components não são especificadas.
- **[USUÁRIO]** App Router, com `StyledComponentsRegistry`. (linhas 83–84)
- **[CONSTRAINT]** O guia visual é somente leitura. (linha 57)
- **[CONFIRMED]** O enunciado usa “Style Guide da Lacrei Saúde” e “Marsha Design System” como o guia visual a seguir. (linhas 50, 57–59, 116)
- **[OPEN]** O markdown de `CHALLENGE.md` traz o texto “Acesse o Marsha Design System – Figma” e não traz uma URL. (linha 59)
- **[CONFIRMED]** O enunciado original trazia senha de acesso ao Figma. Ela não é armazenada neste repositório.
- **[DECISION]** Código-fonte em inglês. Interface em português (`pt-BR`).
- **[USUÁRIO]** README da aplicação em português.

### Time constraints

- **[CONSTRAINT]** Prazo de entrega: 5 dias, até 18/12/2026 às 23h59, horário de Brasília. (linha 134)
- **[CONFIRMED]** A janela de realização é 14 a 18/12/2026. (linha 134)
- **[CONFIRMED]** A carga de 20h semanais e os encontros de segunda e terça pertencem à atividade voluntária, não ao prazo deste desafio. (linhas 17–22)

### Submission constraints

- **[CONSTRAINT]** Enviar para `desenvolvimento.humano@lacreisaude.com.br`. (linhas 140–142)
- **[CONFIRMED · sugestão]** Assunto sugerido: `[Desafio Técnico - Front-end - Voluntariado ou Tech Lead] - Seu Nome`, indicando a trilha. (linha 144)
- **[DECISION]** O assunto e o corpo nomeiam as duas trilhas. O modelo do enunciado usa “ou”; a redação exata do assunto fica para o momento do envio.
- **[CONSTRAINT]** Incluir link do repositório público no GitHub, link do deploy e um breve texto sobre por que participar da missão. (linhas 146–148)
- **[CONSTRAINT]** O link público do deploy também fica no README. (linha 123)
- **[CONSTRAINT]** README com: como rodar localmente; build e deploy; registro dos testes; proposta de rollback; justificativas visuais e técnicas; seção curta “Uso de IA e Refatoração”. (linhas 96–105, 124)
- **[CONFIRMED · exemplo]** Rollback exemplificado como restaurar uma versão anterior ou usar Preview Deploy. (linha 103)
- **[CONSTRAINT]** IA é permitida. A seção explica onde foi usada, quais falhas ou limitações gerou e como o resultado foi refatorado. Se não houver uso, isso é registrado. Exemplos citados de ferramentas: ChatGPT, Claude ou Gemini. Exemplos citados de limitações: WCAG, tipagem, estilização ou testes. (linha 105)
- **[CONSTRAINT]** Não inserir tokens, credenciais ou dados pessoais reais nos prompts. (linha 105)
- **[CONSTRAINT]** Trilha Tech Lead declarada no assunto e no corpo do e-mail. (linha 28)

## 5. Existing context

### Existing codebase

- **[CONFIRMED]** O enunciado não referencia aplicação inicial, API real, contrato de dados nem assets versionados. (linhas 34–38, 146–147)
- **[DECISION]** Este workspace é o repositório da entrega.
- **[CONFIRMED · observação local em 2026-12-14]** Os arquivos presentes ao preencher este brief eram `CHALLENGE.md` e `docs/PROJECT_BRIEF.md`. Não havia, naquela data, código de aplicação, `package.json`, README da aplicação nem assets de marca no repositório.
- **[DECISION]** Essa observação não descreve o workspace atual. O contexto visual está em `design/DESIGN_CONTEXT.md`.

### Available resources

- **[CONFIRMED]** Guia visual Marsha / Style Guide da Lacrei Saúde, no Figma, somente leitura. A senha de acesso não fica neste repositório. (linhas 56–61)
- **[DECISION]** Quem entrega tem acesso a esse arquivo e a implementação segue a documentação dele.
- **[USUÁRIO]** URL informada em 2026-12-14: `https://www.figma.com/design/P4fEHULnr9okeGIT7p3P0G/Marsha-Design-System`. O enunciado não traz essa URL. (linha 59)
- **[FIGMA — PRINT]** Na sessão do navegador, o mesmo file key abre com o título **Guia de Estilo - Marsha P. Johnson**.
- **[NÃO VERIFICADO]** Tokens, medidas, tipografia e componentes do arquivo. O MCP recusou `get_metadata` nesse file key. Não repetir a chamada até o acesso ser concedido à conta convidada.
- **[CONFIRMED]** Destinatário e formato de entrega estão na seção “Como entregar”. (linhas 138–148)
- **[OPEN]** O enunciado não inclui logo, tokens exportados, texto oficial de missão nem imagens. A marca Lacrei Saúde aparece na capa vista no Figma. Os arquivos usados pela aplicação estão em `public/assets/`. As capturas de referência estão em `docs/design/references/`.

## Evidências visuais do Figma

Capturas da sessão de 2026-12-14. A sessão do navegador estava sem login: o banner pedia cadastro para comentar, editar e inspecionar. **[FIGMA — PRINT]** Nada abaixo é valor de cor, tipo ou espaçamento.

### Limitação de acesso

- **[NÃO VERIFICADO]** Leitura estruturada. `whoami` autenticou a conta convidada, com assento View/guest no plano Lacere. `get_metadata` do arquivo e do frame `3052:6377` retornou “Figma could not access the requested file.” Não contornar essa permissão e não repetir a chave até o acesso existir.

### Páginas vistas no painel

O painel mostrou seis páginas, com **E-mails** por último, acima do divisor de layers. **[FIGMA — PRINT]**

1. Guia de Estilo - Marsha P. Johnson
2. Comece por aqui: Guia de Boas Práticas
3. Como Publicar e aplicar componentes
4. Dev Mode – Guia Oficial de Entregas para Desenvolvimento
5. Imagens e Ilustrações
6. E-mails — com um marcador `</>` ao lado do nome

**[NÃO VERIFICADO]** Páginas fora dessa vista, conteúdo não aberto e protótipo.

### Guia de Estilo - Marsha P. Johnson

- **[FIGMA — PRINT]** Página selecionada, zoom 87%, nó `3052-6377`. Um layer de topo: **Capa**, recolhido. O quadro visível é a capa: degradê verde, título “Guia de Estilo / Marsha P. Johnson” e a marca Lacrei Saúde.
- **[NÃO VERIFICADO]** Filhos de **Capa** e qualquer outro quadro fora dessa vista.

### Comece por aqui: Guia de Boas Práticas

- **[FIGMA — PRINT]** Zoom 2%, nó `41282-32576`. Treze layers de topo, todos recolhidos, nesta ordem: Guia de Estilo Marsha P. Jhonson (grafia vista no layer); Inicie aqui; Versionamento de desenvolvimento; Versionamento de design; Nomeação de layers; Padronização marsha; Construção de componentes para Marsha; Checklist; Primeiro passo; Padronização do Guia de Estilo; Releases; Anatomia; Nomeação.
- **[FIGMA — PRINT]** No canvas, o quadro **Componentes de Jornada** mostra a faixa **Jornada X - Desktop** e uma segunda faixa, cujo rótulo não foi lido.
- **[INFERÊNCIA VISUAL]** Esses quadros organizam documentação do guia. Isso não define as duas páginas do desafio.
- **[NÃO VERIFICADO]** O texto interno de cada layer.

### Como Publicar e aplicar componentes

- **[FIGMA — PRINT]** Zoom 10%, nó `44981-38`. Um layer de topo: **Inicie aqui**. O quadro é um documento. Títulos lidos: Publicação de Componentes; Fluxo de Publicação de Componentes no Guia de Estilo da Lacrei Saúde; Objetivo; Criação ou alteração de um componente no Figma; Quando publicar o componente?; Como publicar; um bloco com E-mail, Properties, Template de e-mail - Card e Publish changes; Atualização em jornadas; uma figura com abas File e Assets; Boas Práticas.
- **[NÃO VERIFICADO]** O parágrafo de cada título. O fim do quadro ficou atrás da barra do Figma.

### Dev Mode – Guia Oficial de Entregas para Desenvolvimento

- **[FIGMA — PRINT]** Com a página selecionada, os layers visíveis foram **Inicie aqui** e **Uso**. No quadro **Uso** / **Modo de uso**, o título **Quando Usar** e o texto “Use sempre que for entregar qualquer tela, componente ou fluxo para desenvolvimento.” Itens visíveis em “Ideal para”: handoff de telas finalizadas (desktop e mobile); interações de protótipo ou comportamento de componentes; specs e tokens; ajustes de UI; exportar ícones, imagens ou gráficos. Havia também o link de referência `https://www.figma.com/dev-node/`.
- **[INFERÊNCIA VISUAL]** A página ensina a usar o Dev Mode. Não é uma tela do produto.
- **[NÃO VERIFICADO]** O restante dos quadros dessa página.

### Imagens e Ilustrações

- **[FIGMA — PRINT]** Com a página selecionada, layers **Ilustrações**, **Imagens** e **Uso**. Rótulos visíveis: `login-cadastro/medico-e-paciente`; `ilustracao/pessoa-usuaria/login-cadastro/pessoa-lupa-documento`, com “Desktop · 506×581 px”; nota “Também usado em: Pessoa profissional › Pré Cadastro: Dados bancários pix”; outro item “Desktop · 436×…” com o nome cortado.
- **[NÃO VERIFICADO]** O inventário completo de imagens e ilustrações.

### Visto sem página confirmada

- **[FIGMA — PRINT]** Um quadro **Jornada institucional**, com as seções **Início** e **Segurança e Privacidade** e uma grade de imagens. A página selecionada mudou antes de ser lida.
- **[NÃO VERIFICADO]** A qual página esse quadro pertence, e se ele é uma tela de produto, um exemplo do guia ou um conjunto de imagens.

### Divergência para discussão

- **[DESAFIO]** O enunciado pede duas páginas web de produto, com roteamento. (linhas 44–46)
- **[FIGMA — PRINT]** As páginas lidas por completo o suficiente são capa, boas práticas, publicação de componentes e um trecho do guia de Dev Mode.
- **[NÃO VERIFICADO]** Se as telas de produto estão em frames ainda fechados, na página E-mails, ou no quadro Jornada institucional. As capturas não representam o arquivo inteiro.

## 6. Initial assumptions

Hipóteses ainda não confirmadas. Nenhuma é requisito.

1. **[ASSUMPTION]** Se o Figma não trouxer o texto das páginas, esse texto será escrito para o desafio. O enunciado não fornece copy oficial. (linha 46)

## 7. Open questions

Produto e conteúdo. A pergunta 1 foi fechada nesta versão. As perguntas 2 a 9 continuam abertas e não alteram o contrato da busca.

1. **[DECISION]** Fechada na v0.7. As três ações permanecem a decisão 18. As rotas permanecem a decisão 11. O contrato do MSW, o parâmetro `q`, a busca e os estados em branco, sem resultado, de erro, de id desconhecido e de URL desconhecida estão na seção 3 e no `HARNESS.md`, decisões 1 a 4 e 16. Não reabrir.

Medição:

2. **[OPEN]** WCAG AA está exigido para contraste. A avaliação de Tech Lead fala em aderência à WCAG sem nível. O alcance pode ser os critérios listados mais a nota 90, ou conformidade WCAG AA completa. (linhas 73 e 28)
3. **[OPEN]** As notas do Lighthouse valem para qual página, qual modo e qual protocolo de medição? (linhas 73, 81, 119–120)
4. **[OPEN]** O que comprova “otimização do bundle” além da nota 80? (linha 80)
5. **[OPEN]** “Registro dos testes aplicados” pede comando, resultado, cobertura, ou os três? (linhas 102, 122)

Materiais:

6. **[OPEN]** Cores, tipografia, espaçamentos, componentes, variantes e protótipo do Marsha. A URL foi informada; a leitura estruturada não. Pendências visuais não bloqueiam as outras decisões de escopo.

Processo:

7. **[OPEN]** Redação final do assunto do e-mail, nomeando as duas trilhas. O modelo sugerido usa “Voluntariado ou Tech Lead”; o texto da liderança usa “Desenvolvimento Front-end” e “Tech Lead Front-end”. (linhas 28 e 144)
8. **[OPEN]** Certificado: “presença mínima de 80%” (linha 23) e “80% nos encontros e entregas” (linha 160). A diferença não altera o desafio técnico.
9. **[OPEN]** A situação da inscrição no Atados não está no enunciado como dado desta entrega. (linha 133)

## 8. Out of scope

Exclusões escritas no enunciado:

- **[CONSTRAINT]** Editar o Style Guide / Figma, ou solicitar edição. (linha 57)
- **[CONSTRAINT]** Inserir tokens, credenciais ou dados pessoais reais em prompts de IA. (linha 105)

A omissão não foi usada como critério de exclusão. Backend real, autenticação, pipeline de CI/CD, páginas além das duas, SEO, internacionalização, meta de cobertura e pacote publicado do design system não foram declarados fora de escopo. Também não foram declarados obrigatórios.

O mock de API está no escopo desta entrega como bônus. Não está fora de escopo.

## Sources and references

| Fonte | Uso nesta versão |
|---|---|
| `CHALLENGE.md`, “Sobre a Atividade Voluntária” (linhas 17–30) | Duração, carga, certificado, trilhas e critérios extras de Tech Lead |
| `CHALLENGE.md`, “Proposta do Desafio” (linhas 34–38) | Missão das duas páginas, deploy e mock opcional |
| `CHALLENGE.md`, “O que esperamos de você” (linhas 42–107) | Obrigatórios, sugestões e bônus |
| `CHALLENGE.md`, “Critérios de Aceite” (linhas 111–125) | Checklist de sucesso |
| `CHALLENGE.md`, “Cronograma e Entrega” (linhas 129–148) | Prazos e regras de envio |
| `CHALLENGE.md`, “O que você ganha com isso?” (linhas 152–161) | Contexto da jornada voluntária |
| Revisão de 2026-12-14 | Trilhas, repositório, bônus, Figma como fonte, idiomas |
| Capturas de tela do Figma em 2026-12-14 | Páginas e frames parciais na seção de evidências visuais |
| Figma MCP `whoami` e `get_metadata` em 2026-12-14 | Conta autenticada; arquivo inacessível para essa conta |
| Observação local do workspace em 2026-12-14 | Estado dos arquivos na seção 5 |

## Change history

| Version | Date | Changes |
|---|---|---|
| 0.1 | 2026-12-14 | Primeira versão extraída de `CHALLENGE.md`, com as decisões da revisão. Conteúdo do Figma ainda não incorporado. |
| 0.2 | 2026-12-14 | Evidências visuais parciais do Figma e o bloqueio do MCP. Sem novos requisitos de produto. |
| 0.3 | 2026-12-14 | Respostas da Discovery: Header e Footer compartilhados, MSW, App Router, teste com leitor de tela. As páginas do produto continuam em aberto. |
| 0.4 | 2026-12-14 | Rodada aprovada: três ações, MSW local, Vitest, Vercel, README em português. Telas em análise: Home e busca para detalhes ou atendimento. |
| 0.5 | 2026-12-14 | Rotas fechadas: Home em `/` e detalhe em `/atendimento/[id]`. Contexto visual ausente entra por arquivos no projeto. |
| 0.6 | 2026-12-15 | Três ações concretas registradas. A seta do footer permanece interação independente. Sem mudança de escopo. |
| 0.7 | 2026-12-15 | O contrato da busca deixa de estar em aberto e passa a constar do escopo, com as decisões 1 a 4 e 16 do `HARNESS.md`. O contexto visual fica em `design/DESIGN_CONTEXT.md`. Sem mudança de comportamento. |
