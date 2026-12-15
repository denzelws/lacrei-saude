# Desafio Técnico – Front-end na Lacrei Saúde

### Construa experiências digitais inclusivas, acessíveis e seguras para quem mais precisa 🌈

---

## 🌟 Olá, futura pessoa voluntária de Front-end da Lacrei Saúde!

É uma alegria enorme ter você por aqui 💙

Na Lacrei Saúde, acreditamos que **tecnologia pode ser uma forma de cuidado** — e cada componente de interface tem o poder de acolher, respeitar e transformar vidas.

Se você chegou até aqui, é porque carrega consigo não só habilidades técnicas incríveis, mas também o desejo de usar esse talento para causar impacto social de verdade. E é exatamente isso que buscamos em quem caminha com a gente.

---

## 💡 Sobre a Atividade Voluntária

- **Duração:** 3 meses
- **Carga horária:** 20 horas semanais, distribuídas em:
    - **Encontros obrigatórios (3 horas semanais):** segundas e terças-feiras, das 19h às 20h30 (horário de Brasília, via Microsoft Teams).
    - **Atividades práticas (17 horas semanais):** organização flexível ao longo da semana conforme sua disponibilidade, acompanhando as entregas semanais do time.
- **Certificado:** emitido ao final da jornada com presença mínima de 80%.

<aside>
🧭

**Candidaturas para Liderança (Tech Lead Front-end):** este mesmo desafio técnico é utilizado tanto para as vagas de **Desenvolvimento Front-end** quanto para a vaga de **Tech Lead Front-end**. Caso esteja se candidatando para **Tech Lead**, informe isso explicitamente no assunto e no corpo do e-mail de entrega. Para liderança, também avaliaremos a organização arquitetural dos componentes e rotas, aderência rigorosa ao Marsha Design System e à acessibilidade (WCAG), cobertura e qualidade dos testes unitários e clareza técnica na documentação para orientar outras pessoas desenvolvedoras.

</aside>

---

## 🎯 Proposta do Desafio

Sua missão será desenvolver **duas páginas web interativas e conectadas por roteamento**, com foco em **acessibilidade, responsividade, performance e impacto visual**, respeitando a identidade da Lacrei Saúde e nossa missão de garantir que cada pessoa se sinta segura ao buscar cuidado.

Este desafio simula a experiência real de entrega em produção por meio do deploy público e, opcionalmente, pelo consumo de dados simulados via mock de API (JSON local ou MSW).

---

## 📋 O que esperamos de você — Os itens abaixo são obrigatórios:

- ✅ **Duas páginas web com roteamento funcional**
    
    Fluxo navegável e coerente com o propósito da Lacrei Saúde (sugestão de tema, com liberdade criativa: Página Inicial de acolhimento e apresentação da missão + Página de busca ou detalhes de atendimento para pessoas usuárias ou profissionais).
    
- ✅ **Header e Footer personalizados**
    
    Com identidade visual da Lacrei Saúde, seguindo o guia Marsha Design System.
    
- ✅ **Três botões interativos**
    
    Devem executar ações reais (navegação entre páginas ou interações na interface) com foco em acessibilidade.
    
- ✅ **Fidelidade ao nosso Guia de Estilo**
    - Utilize o **Style Guide da Lacrei Saúde** como consulta visual somente leitura (<u>**não editável — não solicite edição**</u>), implementando cores, tipografia, espaçamentos e componentes diretamente no seu código:
        
        🔗 Acesse o Marsha Design System – Figma
        
        A senha de acesso ao Figma não fica neste repositório.
        
- ✅ **Responsividade impecável**
    
    Mobile-first, com adaptação consistente a diferentes tamanhos de tela (mobile, tablet e desktop).
    
- ✅ **Acessibilidade como pilar técnico**
    
    🔸 Critérios obrigatórios:
    
    - Uso correto de HTML semântico e navegação por teclado
    - Atributos `aria` aplicados quando necessário
    - Contraste de cores adequado (WCAG AA) e **nota mínima de 90 na categoria Acessibilidade do Lighthouse**
    - Teste básico com leitores de tela (recomendado NVDA ou VoiceOver)
- ✅ **Performance mínima garantida**
    
    🔸 Requisitos:
    
    - Lazy load de imagens e assets (ex.: uso adequado de `next/image`)
    - Otimização do bundle
    - Nota mínima de 80 no Lighthouse em Performance
- ✅ **Tecnologias obrigatórias**
    - Next.js (App Router ou Pages Router) + TypeScript
    - Styled-Components *(caso utilize App Router, lembre-se de configurar o `StyledComponentsRegistry` para renderização SSR sem quebra de estilo)*
- ✅ **Testes unitários**
    
    🔸 Obrigatório testar no mínimo **três componentes** (sugestão de stack: **Jest** ou **Vitest** com **React Testing Library**), incluindo:
    
    - Componentes de navegação (botões ou links)
    - Header ou Footer
    - Algum componente de conteúdo interativo
- ✅ **Deploy da aplicação**
    
    🔸 Em ambiente público (sugestão: Vercel ou Cloudflare Pages).
    
- ✅ **Documentação no README**
    
    Incluindo:
    
    - Instruções para rodar o projeto localmente
    - Instruções para build e deploy
    - Registro dos testes aplicados
    - Proposta de rollback (ex.: restaurar uma versão anterior ou usar Preview Deploy na plataforma de deploy)
    - Justificativas visuais e técnicas
    - **Uso liberado e auditável de IA (seção curta "Uso de IA e Refatoração"):** permitido utilizar ferramentas como ChatGPT, Claude ou Gemini; explique onde a IA foi usada, quais falhas/limitações gerou (ex.: acessibilidade WCAG, tipagem, estilização ou testes) e como você refatorou o resultado — ou registre explicitamente caso não tenha utilizado IA *(nunca insira tokens, credenciais ou dados pessoais reais nos prompts — LGPD)*
- 🟨 **(Bônus recomendado)**
    - Mock de integração com API simulada (via JSON local ou ferramenta como MSW)

---

### 🏗️ **Critérios de Aceite**

| Item | Obrigatório | Observações |
| --- | --- | --- |
| Duas páginas com roteamento funcional | ✅ | Fluxo navegável e funcional |
| Header e Footer personalizados | ✅ | Seguindo Marsha Design System |
| Três botões interativos | ✅ | Com navegação ou ação real |
| Responsividade | ✅ | Mobile-first, testes em diferentes tamanhos de tela |
| Acessibilidade (nota min. 90 no Lighthouse) | ✅ | Inclui contraste, HTML semântico, e aria-attributes |
| Performance (nota min. 80 no Lighthouse) | ✅ | Lazy load, bundle otimizado, imagens eficientes |
| Next.js + TypeScript + Styled-Components | ✅ | Uso consistente das tecnologias |
| Testes unitários (mín. 3 componentes) | ✅ | Executáveis via script e documentados no README |
| Deploy funcional | ✅ | Link público acessível no README e no e-mail |
| README completo + rollback | ✅ | Setup, deploy, rollback, justificativas técnicas e relato de uso de IA |
| Mock de integração com API | 🟨 Opcional | Fortemente recomendado para demonstrar domínio de dados |

---

## ⏰ Cronograma e Entrega

### 📅 Cronograma oficial do processo seletivo

- **07 a 11 de dezembro de 2026:** inscrições pelo site Atados, com envio do formulário de inscrição no dia **11/12/2026** para o e-mail cadastrado na candidatura.
- **14 a 18 de dezembro de 2026:** realização e entrega dos desafios técnicos (prazo de **5 dias**, com envio até **18/12/2026 às 23h59**, horário de Brasília).
- **21 a 31 de dezembro de 2026:** avaliação das candidaturas e seleção das novas pessoas voluntárias.
- **04 de janeiro de 2027:** início do ciclo (onboarding) e das atividades nos times da Lacrei Saúde.

### 📩 Como entregar

Envie para:

📧 `desenvolvimento.humano@lacreisaude.com.br`

- **Sugestão de assunto do e-mail:** `[Desafio Técnico - Front-end - Voluntariado ou Tech Lead] - Seu Nome` *(indique a trilha desejada: Voluntariado ou Tech Lead)*
- Inclua:
    - Link do **repositório público no GitHub**
    - Link do **deploy da aplicação**
    - Um breve texto contando por que você quer fazer parte da nossa missão

---

## 🎁 O que você ganha com isso?

Ao participar do voluntariado Front-end da Lacrei Saúde, você terá:

- 🌍 A chance real de **usar tecnologia para mudar vidas**
- 💼 Um projeto prático, moderno e completo para seu portfólio
- 🤝 Networking com um time diverso e multidisciplinar
- 📈 Desenvolvimento técnico com Next.js, CI/CD, testes e boas práticas
- 💙 Um **certificado de reconhecimento** ao final da jornada (mediante presença mínima de 80% nos encontros e entregas)
- 💫 A certeza de estar construindo algo com propósito, inclusão e impacto social

---

## 💙 Nosso agradecimento

Na Lacrei Saúde, acreditamos que **código é cuidado**, e tecnologia pode transformar realidades.

Ficamos muito felizes com sua dedicação e vontade de contribuir com algo tão significativo. 

Seu trabalho será parte da construção de um sistema que acolhe, respeita e protege.

> 🥰 Boa sorte! Estamos torcendo por você. 🌈
>