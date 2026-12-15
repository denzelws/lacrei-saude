# Design Context

Contexto visual da entrega. Cada item leva a origem. Valor que não foi lido fica em branco.

**Origens**

- **[DESAFIO]** — enunciado.
- **[USUÁRIO]** — decisão desta Discovery.
- **[FIGMA — PRINT]** — visto numa captura. Sem valor exato quando o número não estava legível.
- **[NÃO VERIFICADO]** — ainda sem captura. Não preencher por aproximação.

## 1. Design Direction

- **[DESAFIO]** Interface em português, mobile-first, com a identidade da Lacrei Saúde e o Marsha Design System como consulta visual.
- **[USUÁRIO]** Duas telas: Home com acolhimento e busca; detalhe de um atendimento. Header e Footer compartilhados.
- **[FIGMA — PRINT]** A capa do guia mostra degradê verde, o título “Guia de Estilo / Marsha P. Johnson” e a marca Lacrei Saúde. Isso é a capa do arquivo, não a tela da aplicação.
- **[NÃO VERIFICADO]** Propósito da marca em texto legível. Descrição visual do protótipo das duas telas.

## 2. Design Tokens

Preencher só com nome e valor lidos numa captura. Sem hex, pixel ou nome de fonte estimados.

### Cores em uso

Origem: Dev Mode, salvo quando a linha diz o contrário.

| Uso | Token | Valor |
|---|---|---|
| Texto | fill do texto | `#2D2D2D` |
| Texto disabled | `text-disabled` | `#515151` |
| Botão principal | `background-accent` | `#018762` |
| Botão hover | `background-accent-hover` | `#007756` |
| Botão pressed | `background-accent-pressed` | `#014C37` |
| Botão disabled | `background-disabled` | `#CFCFCF` |
| Foco do botão | `border-focus-info` | borda `2px solid #28588A` |
| Sombra do foco | — | `0px 5px 10px 0px #0000004D` |
| Botão critical | `background-error` | `#BC1C1C` |
| Fundo do footer | `background-default` | `#FFFFFF` |
| Header | — | `linear-gradient(180deg, #F5FFFB 31.04%, #FFFFFF 100%)` |

`background-accent` é o `$emerald-60`. Hover é o `$emerald-70`. Pressed é o `$emerald-80`. `background-error` é o vermelho 60 da escala. O cartão **primary-lacrei** mostra contraste **4.52:1**: passa AA em texto normal (4.5:1) e em texto grande, e não passa AAA 7:1. O cartão não imprime o hex ao lado da razão.

`$gradient-subtle` está descrito como a cor do header, de `#F5FFFB` a `#FFFFFF`. O ângulo `180deg` e a parada em `31.04%` vieram do Dev Mode do header.

A folha de cores diz que os estados seguem a W3C, que as cores passaram em verificação AA e que a cor semântica não pode ser o único sinal.

**[NÃO VERIFICADO]** Hex do texto de uma mensagem de erro. O fundo do botão critical está lido; a cor do texto dessa mensagem, não. Outline, ghost e loading aparecem na matriz Button Default, sem hex.

### Escalas lidas

**[FIGMA — PRINT]** Brand Emerald: 10 `#DFF2ED`, 20 `#B2DFD0`, 30 `#80CAB1`, 40 `#4FB494`, 50 `#29A480`, 60 `#018762`, 70 `#007756`, 80 `#014C37`.

**[FIGMA — PRINT]** System Green: 10 `#EBF9F0`, 20 `#C4EED1`, 30 `#9CE2B2`, 40 `#75D693`, 50 `#4ECB74`, 60 `#00B15C`, 70 `#298A46`. O último swatch é `#113B1E`, com token `$green-80`. O rótulo do passo, 80 ou 90, ficou ambíguo na captura.

**[FIGMA — PRINT]** System Red: 10 `#FBEEEA`, 20 `#FCE3E9`, 30 `#F5B3BC`, 40 `#EE9090`, 50 `#9B3D1D`, 60 `#BC1C1C`, 70 `#9B1717`, 80 `#6F1111`.

**[FIGMA — PRINT]** `$gradient-primary` `#018383`–`#014687`, destaque e ilustrações. `$gradient-secondary` `#008392`–`#00BC86`, cor do símbolo.

### Tipografia

**[FIGMA — PRINT]** Família **Nunito**, lida no Dev Mode de um texto 24px, peso 700, Bold, line-height 150%, letter-spacing 0%. Esse exemplar coincide com Headline-sm-high200. `leading-trim: NONE` e `vertical-align: middle` são ajustes dessa camada no Figma. A folha de padrões não imprime o nome da família.

**[FIGMA — PRINT]** Folha **Padrões de fontes utilizados no Projeto da Lacrei**. O sufixo `high200` está no nome. Na coluna, o line-height desses estilos é 150%.

| Token | Tamanho | Peso | Line-height |
|---|---|---|---|
| Headline-xl | 48px | Bold | 120% |
| Headline-lg | 40px | Bold | 120% |
| Headline-base | 32px | Bold | 120% |
| Headline-sm | 24px | Regular | 150% |
| Headline-sm-high200 | 24px | Bold | 150% |
| Text-xl-high200 | 18px | Bold | 150% |
| Text-xl | 18px | Regular | 150% |
| Text-base | 16px | Regular | 150% |
| Text-base-high200 | 16px | Bold | 150% |
| Text-sm | 14px | Regular | 150% |
| Text-sm-high200 | 14px | Semibold | 150% |
| Text-xs | 12px | Regular | 150% |
| Text-xs-high200 | 12px | Bold | 150% |

**[USUÁRIO]** Heading e Headline são o mesmo token. As folhas usam os dois prefixos para o mesmo papel e não imprimem a frase de equivalência.

**[FIGMA — PRINT]** Folha **Títulos e Texto de apoio (body)**. Sem tamanho nesta folha.

| Título | Função | Texto de apoio |
|---|---|---|
| Heading-xl | Título principal da página | Heading-sm |
| Heading-lg | Seções | Heading-sm |
| Heading-base | Subseções | Text-base |
| Heading-sm-highlight | Destaque editorial | Text-base |

**[FIGMA — PRINT]** No exemplo **3L acessibilidade**, os mesmos papéis aparecem como Headline-xl (um por página, apoio Heading-sm), Headline-lg (seções, apoio Heading-sm), Headline-sm-highlight (destaque editorial, apoio Text-base) e Headline-base (subseções, apoio Text-base).

**[NÃO VERIFICADO]** Tamanho de Heading-sm-highlight / Headline-sm-highlight. O papel está definido; a linha de tamanho, não.

### Espaçamentos

**[FIGMA — PRINT]** Folhas **Regras de espaçamentos**, mobile e desktop. Valores que valem para estas telas.

| Relação | Desktop | Mobile |
|---|---|---|
| Header e qualquer elemento | 48px | 24px |
| Exceção | Se o próximo item for imagem, vale a regra da imagem | igual |
| Footer e qualquer elemento | 64px | 64px |
| Entre parágrafos | 16px | 16px |
| Texto e input, rádio ou checkbox | 32px | 24px |
| Input e input | 16px | 16px |
| Input e botão rádio | 24px | 24px |
| Input e checkbox | 24px | 16px |
| Botão e botão | 24px | 24px, na vertical e na horizontal |
| Botão e qualquer outro elemento, exceto outro botão | 32px | 32px |
| Texto e botão link, ou text link | 24px | 24px |
| Texto e botão sólido ou outline | 32px | 32px |
| Imagem e qualquer elemento, na vertical | 32px | 32px |
| Tamanho mínimo da tela | 960px | 812px |

Em telas com pouco conteúdo, o espaço entre o footer e o último elemento não entra na conta do tamanho mínimo.

Heading, sem underline, para o que não é subtítulo: 32px no desktop e 24px no mobile. Com underline, subtítulo 16px e o resto 24px no desktop. No mobile, subtítulo 16px e o resto 24px.

No desktop, em telas de 960px: se a imagem for maior que o conteúdo, o conjunto fica centralizado na horizontal e o espaço da imagem passa a 48px. Se o conteúdo for maior e a imagem estiver à direita, a imagem alinha à altura do subtítulo.

O bloco de e-mails está só na folha de desktop e fica fora das duas rotas.

### Border radius

| Elemento | Valor | Origem |
|---|---|---|
| Botão com ícone, exemplar PersonIcon | 8px | Dev Mode |
| Solid/Text no estado de foco | 12px | Dev Mode, outro exemplar |
| Search bar desktop | 32px | Dev Mode |
| Search bar mobile | 8px | Dev Mode |

### Sombras

- Foco do Solid/Text: `0px 5px 10px 0px #0000004D`. Origem: Dev Mode.
- **[NÃO VERIFICADO]** Outras sombras.

## 3. Layout

- **[DESAFIO]** Mobile, tablet e desktop, a partir do mobile.
- **[FIGMA — PRINT]** Grid do Marsha. A unidade de Row não aparece na captura. Margem e gutter estão em px.

| Faixa | Resolução | Colunas | Margem | Gutter | Row | Container | Max-width |
|---|---|---|---|---|---|---|---|
| sm | 0px–600px | 4 | 24px | 16px | 8 | auto | 100% |
| md | 600px–1024px | 8 | 24px | 24px | 8 | auto | 100% |
| lg | 1024px–1200px | 12 | 24px | 24px | 8 | auto | 840px |
| xl | 1200px–1536px | 12 | 24px | 24px | 8 | auto | 1116px |

No footer desktop, a largura 1440 com padding lateral de 162px deixa 1116px de conteúdo, o mesmo max-width da faixa xl.

## 4. Components

### Header

**[FIGMA — PRINT]** O guia descreve o header como grupo de suporte no topo da página: logo, seções e outros elementos, conforme o objetivo da tela. A regra de uso diz que, com Pessoa Profissional ou Pessoa Usuária cadastrada, o header mostra o controle para sair da plataforma. Essa regra fica fora destas duas rotas: não há cadastro.

**[FIGMA — PRINT]** Variantes vistas no guia: Institucional, Pessoa usuária, Pessoa profissional e Compartilhado. O header medido nas capturas públicas é marca e **Ajuda**. No desktop, **Ajuda** é botão com ícone de link externo. No mobile, ícone de interrogação e ícone de link externo. O exemplo 3L mostra outra variante: **Quem somos**, **Ajuda** e **Entrar**.

**[NÃO VERIFICADO]** Qual dessas variantes entra nas duas rotas.

Desktop: `docs/design/references/image.png`. Mobile: `docs/design/references/image2.png`.

**[FIGMA — PRINT]** Dev Mode do header desktop. `top`, `left`, `angle` e `opacity` são posição na prancheta, não CSS da página.

- width: 1440
- height: 96
- justify-content: space-between
- padding: 24px 162px
- background: `linear-gradient(180deg, #F5FFFB 31.04%, #FFFFFF 100%)`

### Footer

**[FIGMA — PRINT]** Desktop e mobile. Os dois têm logo, os links Lacrei Saúde, Pessoas Usuárias, Política de Privacidade e Termos de Uso, ícones sociais, o CNPJ `51.265.351/0001-65` e o botão com seta para cima. A seta volta ao topo da página. A captura não nomeia a variante institucional, pessoa usuária ou profissional.

**[FIGMA — PRINT]** Dev Mode do desktop. Dois exemplares iguais na prancheta. `top` e `left` são posição na prancheta.

- width: 1440
- height: 177.00009155273438
- padding: 1px 162px 24px 162px
- gap: 32px
- background: `var(--Global-colors-Background-color-background-default, #FFFFFF)`

**[NÃO VERIFICADO]** Medidas do footer mobile. O conteúdo é o mesmo; largura, altura, padding e tipografia desse frame não foram lidos.

### Botão

**[FIGMA — PRINT]** Matriz **Button Default**. Colunas: Solid/Text, Outline/Text, Solid/Text+icon-left, Outline/Text+icon-left, Solid/Text+icon-right, Outline/Text+icon-right, Solid/Icon, Outline/Icon, Ghost/Icon, Loading. Linhas: Default, Hover, Pressed, Disabled, Focus. Hex lido só em Solid/Text e no exemplar com ícone.

**[FIGMA — PRINT]** Exemplar com ícone. A largura 157 é deste botão, não de todos.

- width: 157
- height: 48
- border-radius: 8px
- padding: 12px 32px
- gap: 16px
- background: `var(--Global-colors-Background-color-background-accent, #018762)`
- ícone: `PersonIcon`, tamanho 24px, cor invertida

**[FIGMA — PRINT]** Solid/Text no foco. Outro exemplar, mais estreito.

- width: 119
- height: 56
- border-radius: 12px
- border: 2px solid `var(--Global-colors-Border-color-border-focus-info, #28588A)`
- box-shadow: `0px 5px 10px 0px #0000004D`
- padding: 4px

Estados do Solid/Text: default `#018762`, hover `#007756`, pressed `#014C37`, disabled fundo `#CFCFCF` e texto `#515151`.

**[FIGMA — PRINT]** Button critical: `var(--Global-colors-Background-color-background-error, #BC1C1C)`.

### Search bar

**[FIGMA — PRINT]** “A search bar é um tipo de input que permite a pessoa usuária a pesquisar por informações utilizando palavras-chave ou frases.”

| Variante | Onde o guia usa | O que a captura mostra |
|---|---|---|
| Desktop 1 | Home de busca profissional, antes da busca | Campo ao lado do botão **Pesquisar** |
| Mobile 1 | A mesma Home, antes da busca | Pílula com a lupa dentro do campo |
| Desktop 2 e Mobile 2 | Telas em que o resultado aparece no header | Texto da busca no campo e botão verde com chevron branco. A legenda não nomeia o ícone |
| Desktop 3 e Mobile 3 | Edição de dados bancários da pessoa profissional; o guia cita uso futuro em busca de cidades e empresas | Label, placeholder e o mesmo botão verde. Fora das duas rotas |

Placeholder do exemplo, Desktop 1: “O que deseja encontrar? Ex.: Médica trans ou médico gay, em Santo Amaro”. Mobile 1: “Ex.: Médica trans ou médico gay”.

**[FIGMA — PRINT]** Dev Mode, default desktop. A largura 736 é deste exemplar.

- width: 736
- height: 64
- border-radius: 32px
- gap: 8px
- padding: 8px

**[FIGMA — PRINT]** Dev Mode, mobile. `angle` e `opacity` são da prancheta. A largura 328 é deste exemplar.

- width: 328
- height: 48
- border-radius: 8px

**[FIGMA — PRINT]** Espaçamentos do Mobile 1, medidos na captura. São as cotas deste exemplar, não um padding uniforme.

- 16 à esquerda, da borda do campo até o texto
- 9.5 acima do texto
- 9.5 abaixo do texto
- caixa do texto: 247 × 21, Hug
- botão da lupa: 57

O gap entre o texto e a lupa não tem cota nesta captura.

## 5. Interaction States

- **[DESAFIO]** Navegação por teclado, foco visível e contraste WCAG AA.
- **[FIGMA — PRINT]** Default do botão principal: fundo `#018762`.
- **[FIGMA — PRINT]** Hover: fundo `#007756`.
- **[FIGMA — PRINT]** Pressed: fundo `#014C37`.
- **[FIGMA — PRINT]** Focus: borda `2px solid #28588A` e sombra `0px 5px 10px 0px #0000004D`.
- **[FIGMA — PRINT]** Disabled: fundo `#CFCFCF`, texto `#515151`. A folha de feedback pede Text-base e contraste mínimo.
- **[FIGMA — PRINT]** Error: a folha de feedback pede Text-xs, cor semântica e mensagem clara. O fundo do botão critical é `#BC1C1C`. O hex do texto da mensagem permanece em branco.
- **[FIGMA — PRINT]** Success: Text-sm, confirmação objetiva. Info: Text-sm, sem usar só a cor.

## 6. Prototype Scope

- **Tela 1 — Home (`/`).** **[USUÁRIO]** Acolhimento e busca. Os resultados da busca aparecem nesta mesma tela. As três ações estão fechadas na decisão 18 do brief e nas decisões do `HARNESS.md`.
- **Tela 2 — Atendimento (`/atendimento/[id]`).** **[USUÁRIO]** Detalhe do item escolhido na busca. “Detalhes” e “atendimento” são esta mesma tela.
- **Elementos compartilhados.** **[USUÁRIO]** Header e Footer.
- **Fora destas duas rotas.** **[USUÁRIO]** Não há terceira página. A variante 3 da search bar e o bloco de e-mails ficam de fora.
- **[FIGMA — PRINT]** O exemplo “Página não encontrada”, com o botão **Página inicial**, foi lido como captura. A decisão 16 do `HARNESS.md` usa essa composição na URL desconhecida. O id inexistente permanece em `/atendimento/[id]` e não usa essa tela.
- **[DECISION]** As três ações, o contrato da busca e as mensagens de busca vazia e de id inexistente estão fechados no `HARNESS.md`, decisões 1 a 4 e 16, e no brief v0.7. Esta seção não os redefine.

## 7. Assets

Os arquivos usados pela aplicação ficam em `public/assets/`. As capturas citadas abaixo ficam em `docs/design/references/`.

- Propósito da marca: **[NÃO VERIFICADO]**
- Ilustrações da aplicação: `public/assets/illustrations/illustration-web.png`, `public/assets/illustrations/illustration-mobile.png` e `public/assets/illustrations/illustration-not-found.png`.
- Logotipos da aplicação: `public/assets/brand/logo.png` e `public/assets/brand/logo-mobile.png`.
- Header e footer: `docs/design/references/image.png` e `docs/design/references/image2.png`, header desktop e mobile.
- Capturas preservadas, fora da aplicação: `docs/design/references/banner-web.png`, `docs/design/references/banner-mobile.png`, `docs/design/references/icon-logo.png` e `docs/design/references/not-found-capture.png`.
