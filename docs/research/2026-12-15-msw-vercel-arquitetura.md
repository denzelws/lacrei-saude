# Pesquisa: MSW na demo da Vercel, sem backend próprio

**Data:** 2026-12-15
**Tipo:** nota de pesquisa. Não é decisão de projeto, ADR nem glossário. A escolha entre as estratégias foi fechada depois: vale a estratégia A, decisão 1 do `HARNESS.md`, registrada no brief v0.7. O contrato da busca está nas decisões 1 a 4 e 16. Esta nota não os redefine.
**Pergunta:** a arquitetura Next.js proposta para o desafio de front-end da Lacrei Saúde se sustenta nas fontes primárias, em especial no que o MSW faz numa demo publicada na Vercel quando a aplicação não tem backend próprio.

As restrições já registradas em `docs/PROJECT_BRIEF.md` e `CHALLENGE.md` entram só como limite da comparação. Esta nota não as reabre.

- App Router com `StyledComponentsRegistry` (decisão 8).
- MSW intercepta chamadas no desenvolvimento local. Os handlers ficam no repositório. Não há backend real (decisão 13).
- Deploy público na Vercel (decisão 15).
- Três ações de produto: pesquisar na Home, consultar o MSW e mostrar o resultado na mesma página; abrir `/atendimento/[id]`; voltar de lá para `/`. A seta do footer só rola até o topo (decisão 18).
- Duas rotas de produto. URL desconhecida não é terceira rota. Id de atendimento desconhecido permanece em `/atendimento/[id]`.
- O enunciado torna o deploy público obrigatório. Mock de API (JSON local ou MSW) é bônus opcional. Next.js, TypeScript e Styled-Components são obrigatórios.

Três estratégias entram na comparação, sem escolha vinculante:

- **A.** Módulo de dados compartilhado. MSW intercepta no desenvolvimento local e no Vitest. Na Vercel a interface lê o módulo e não busca uma API ausente.
- **B.** Subir o MSW também na app publicada (service worker), com `await worker.start()` antes das queries.
- **C.** Route Handlers no mesmo app, devolvendo o fixture. O cliente sempre faz `fetch`. MSW continua no desenvolvimento e nos testes.

## Fontes consultadas

Fontes de terceiros (posts, tutoriais) não entram como evidência. Cada linha é documentação oficial, registro npm, código publicado do pacote, ou comentário do mantenedor do MSW.

| Título | URL | Data | Tipo |
| --- | --- | --- | --- |
| Next.js Documentation, índice da versão 16.5.2 | [llms.txt](https://nextjs.org/docs/llms.txt) | consultado em 2026-12-15; o índice declara `@doc-version: 16.5.2` | documentação oficial |
| How to use CSS-in-JS libraries | [CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js) | `lastUpdated` 2026-12-15 | documentação oficial |
| Server and Client Components | [server-and-client-components](https://nextjs.org/docs/app/getting-started/server-and-client-components) | `lastUpdated` 2026-11-25 | documentação oficial |
| Fetching Data | [fetching-data](https://nextjs.org/docs/app/getting-started/fetching-data) | `lastUpdated` 2026-09-01 | documentação oficial |
| Client-side data fetching | [client-side-data-fetching](https://nextjs.org/docs/app/guides/client-side-data-fetching) | `lastUpdated` 2026-10-12 | documentação oficial |
| Route Handlers | [route-handlers](https://nextjs.org/docs/app/getting-started/route-handlers) | `lastUpdated` 2026-12-15 | documentação oficial |
| route.js | [file-conventions/route](https://nextjs.org/docs/app/api-reference/file-conventions/route) | `lastUpdated` 2026-12-15 | documentação oficial |
| not-found.js | [not-found](https://nextjs.org/docs/app/api-reference/file-conventions/not-found) | `lastUpdated` 2026-11-23 | documentação oficial |
| public Folder | [public-folder](https://nextjs.org/docs/app/api-reference/file-conventions/public-folder) | `lastUpdated` 2026-11-23 | documentação oficial |
| Next.js Compiler | [nextjs-compiler](https://nextjs.org/docs/architecture/nextjs-compiler) | `lastUpdated` 2025-05-19; o guia de CSS-in-JS de 2026-12-15 ainda aponta para esta página | documentação oficial |
| next@16.5.2 | [npm](https://www.npmjs.com/package/next) e [registro](https://registry.npmjs.org/next) | `time["16.5.2"]` = 2026-12-15T18:55:01.941Z; dist-tag `latest` | npm |
| styled-components@6.7.0 | [npm](https://www.npmjs.com/package/styled-components) e [registro](https://registry.npmjs.org/styled-components) | `time["6.7.0"]` = 2026-11-24T19:22:29.110Z; dist-tag `latest` | npm |
| styled-components 7 prerelease | mesmo registro | dist-tag `test` = `7.0.0-prerelease-20261126062210`, publicado em 2026-11-26T06:28:24.514Z. Não há `7.0.0` estável | npm |
| Tipos publicados de `configureServerStyles` | [StyleSheetManager.d.ts em unpkg](https://unpkg.com/styled-components@6.7.0/dist/models/StyleSheetManager.d.ts) | pacote 6.7.0, consultado em 2026-12-15 | código publicado do pacote |
| Documentação styled-components | [docs](https://styled-components.com/docs), [advanced](https://styled-components.com/docs/advanced), [v7](https://styled-components.com/docs/v7) | consultadas em 2026-12-15. O HTML do site traz `data-styled-version="7.0.0-prerelease-20261124210934"`. A página não expõe `lastUpdated` | documentação oficial |
| msw@3.0.11 | [npm](https://www.npmjs.com/package/msw) e [registro](https://registry.npmjs.org/msw) | `time["3.0.11"]` = 2026-12-15T01:20:05.376Z; dist-tag `latest`. Autor no registro: Artem Zakharchenko (`kettanaito`). Maintainer: `kettanaito` | npm |
| Worker publicado | [mockServiceWorker.js em unpkg](https://unpkg.com/msw@3.0.11/lib/mockServiceWorker.js) | `PACKAGE_VERSION = '3.0.11'`, consultado em 2026-12-15 | código publicado do pacote |
| Quick start | [página](https://mswjs.io/docs/quick-start) e [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/docs/quick-start.md) | commit do arquivo em 2026-09-30 (`2294105`) | documentação oficial |
| setupWorker | [página](https://mswjs.io/api/setup-worker). O endereço pedido `https://mswjs.io/docs/api/setup-worker` redireciona para este | [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/api/setup-worker/index.md), sem data própria além do site | documentação oficial |
| start() | [página](https://mswjs.io/api/setup-worker/start). O endereço `https://mswjs.io/docs/api/setup-worker/start` redireciona para este | [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/api/setup-worker/start.md), commit 2026-11-18 (`ea501e8`) | documentação oficial |
| Browser integration | [página](https://mswjs.io/guides/integrations/browser) | [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/guides/integrations/browser.md), commit 2026-09-30 | documentação oficial |
| Node.js integration | [página](https://mswjs.io/guides/integrations/node). O endereço `https://mswjs.io/docs/integrations/node` redireciona para este | [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/guides/integrations/node.md), commit 2026-09-30 | documentação oficial |
| Vite integration, seção Production | [página](https://mswjs.io/guides/integrations/vite) | [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/guides/integrations/vite.md), commit 2026-09-30 | documentação oficial. O guia é do plugin Vite, não do Next.js |
| CLI init | [página](https://mswjs.io/api/cli/init) e [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/api/cli/init.md) | commit do arquivo em 2026-09-30 (`2294105`) | documentação oficial |
| isCommonAssetRequest | [página](https://mswjs.io/api/is-common-asset-request) e [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/api/is-common-asset-request.md) | fonte em `main`, consultada em 2026-12-15 | documentação oficial |
| FAQ, Node.js | [página](https://mswjs.io/docs/faq) e [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/docs/faq.md) | fonte em `main`, consultada em 2026-12-15 | documentação oficial |
| Managing the worker | [página](https://mswjs.io/guides/best-practices/managing-the-worker) e [fonte](https://github.com/mswjs/mswjs.io/blob/main/src/content/guides/best-practices/managing-the-worker.md) | fonte em `main`, consultada em 2026-12-15 | documentação oficial |
| Discussão 464 | [discussão](https://github.com/mswjs/mswjs.io/discussions/464) e [comentário escolhido](https://github.com/mswjs/mswjs.io/discussions/464#discussioncomment-12859124) | criada em 2025-04-16; resposta de `kettanaito` em 2025-04-16T19:36:32Z | comentário do mantenedor, não post de blog |
| Next.js on Vercel | [frameworks/nextjs](https://vercel.com/docs/frameworks/full-stack/nextjs) | `last_updated` 2026-11-14 | documentação oficial |
| Node.js runtime | [runtimes/node-js](https://vercel.com/docs/functions/runtimes/node-js) | `last_updated` 2026-08-11 | documentação oficial |
| Supported Node.js versions | [node-js-versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) | `last_updated` 2026-02-27 | documentação oficial |
| Vercel Primitives, static files | [primitives](https://vercel.com/docs/build-output-api/primitives) | `last_updated` 2025-03-04 | documentação oficial |
| Functions | [functions](https://vercel.com/docs/functions) | consultada em 2026-12-15; aponta Route Handlers do App Router para streaming | documentação oficial |
| Window.fetch() | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) | consultada em 2026-12-15 | documentação da plataforma web |
| ServiceWorkerContainer.register() | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register) | consultada em 2026-12-15 | documentação da plataforma web |

O caminho antigo `https://nextjs.org/docs/app/building-your-application/routing/route-handlers.md` respondeu 404 em 2026-12-15. O mesmo caminho sem `.md` devolveu o conteúdo da referência [route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route). O guia vigente de Route Handlers é [getting-started/route-handlers](https://nextjs.org/docs/app/getting-started/route-handlers).

Não há, nas páginas do MSW consultadas, um guia próprio de “MSW no Next.js publicado na Vercel”. A menção explícita a Next.js na referência do `init` é o diretório `./public`.

## Compatibilidades verificadas

| Pacote | Versão estável consultada | Publicação no npm | engines / peers relevantes |
| --- | --- | --- | --- |
| next | **16.5.2** (`latest`). Existem `canary` 16.6.0-canary.20, `rc` 16.5.0-rc.6 e `preview` 16.5.0-preview.0. Esta nota usa só o `latest` | 2026-12-15 | `node: >=20.9.0`. Peers: `react` e `react-dom` em `^18.2.0` ou `^19.0.0` (e um RC de React 19) |
| styled-components | **6.7.0** (`latest`) | 2026-11-24 | `node: >= 16` |
| styled-components 7 | só prerelease. Dist-tag `test`: `7.0.0-prerelease-20261126062210`. A linha 6.x também tem o dist-tag `6.x-test` num prerelease, separado do `latest` | 2026-11-26 para o `test` mais recente | a página [v7](https://styled-components.com/docs/v7) diz: “v7 is in alpha” e manda instalar `styled-components@test` |
| msw | **3.0.11** (`latest`). Dist-tags antigos `beta`, `next` e `backport` apontam para linhas 0.x, 2.x e 1.x | 2026-12-15 | `node: >=22.12.0` |

Exports publicados de `msw@3.0.11` incluem `./http`, `./browser`, `./node`, `./vite` e `./mockServiceWorker.js`. Isso coincide com os imports atuais da documentação (`msw/http`, `msw/browser`, `msw/node`).

O [FAQ do MSW](https://mswjs.io/docs/faq) diz para subir ao Node.js 22 ou mais novo e que o MSW não suporta versões abaixo de 22. O campo `engines` do pacote 3.0.11 é mais estreito: `>=22.12.0`. Uma instalação em Node 22.0 até 22.11 satisfaz a frase do FAQ e fica fora do `engines` publicado.

Na [página de versões de Node da Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), um projeto novo usa o LTS mais recente disponível na plataforma. As majors listadas nessa página são **26.x (padrão)**, **24.x** e **22.x**. A página diz que só a major é escolhida e que a minor exata pode diferir entre build e runtime. O padrão 26.x fica acima de `>=22.12.0`. A major 22.x, sozinha, não documenta um patch `>=22.12.0`.

O Next.js pede `node >=20.9.0`. A mesma página da Vercel não lista Node 20 entre as majors disponíveis. O padrão 26.x cobre o Next.js e o MSW ao mesmo tempo. Isso é leitura conjunta das duas páginas de engines, não um teste de deploy.

O guia de CSS-in-JS do Next.js, atualizado em 2026-12-15, ainda documenta `styled-components@6` ou mais novo e o registry com `useServerInsertedHTML`. A página [v7](https://styled-components.com/docs/v7) classifica a v7 como alpha. A linha estável a registrar é a **6.7.0**.

## App Router, Server e Client Components

Layouts e pages são Server Components por padrão. O servidor busca dados e renderiza parte da UI; Client Components entram quando a tela precisa de estado, eventos, ciclo de vida ou APIs do browser ([Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)).

`"use client"` marca a fronteira. Tudo o que esse módulo importa e renderiza diretamente entra no bundle do cliente. Um Server Component passado como `children` ou outra prop continua renderizado no servidor. Props que cruzam a fronteira precisam ser serializáveis e viajam no RSC Payload.

Onde o `fetch` corre:

- Num Server Component, o componente é assíncrono e o `await fetch(...)` acontece no servidor, antes do HTML seguir para o browser. Os exemplos oficiais usam URL absoluta (`https://...`). Pedidos `fetch` iguais na mesma árvore são memoizados. Por padrão não ficam em cache; `use cache` ou `<Suspense>` são os mecanismos documentados ([Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)).
- Num Client Component, a documentação descreve dois caminhos: ler com `use()` uma Promise criada no servidor, ou usar uma biblioteca de cliente (SWR, React Query) cujo `fetch` ocorre no browser. O guia de client-side data fetching diz que, nos padrões só de browser, o dado aparece depois da hidratação, num pedido do browser ([client-side data fetching](https://nextjs.org/docs/app/guides/client-side-data-fetching)).

URL relativa no `fetch` do browser: a [MDN de `Window.fetch()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) diz que a URL pode ser relativa à base URL, que numa janela é o `baseURI` do documento. Um `fetch('/api/atendimentos')` feito num Client Component, depois da hidratação, vai para a mesma origem da página.

O que o Next.js responde quando essa URL não tem Route Handler:

- A referência de [not-found](https://nextjs.org/docs/app/api-reference/file-conventions/not-found) separa dois casos. `not-found.js` aparece quando o código chama `notFound()`. `global-not-found.js` é a página 404 de URL que não casa com rota nenhuma. Antes do streaming começar, `notFound()` faz o Next.js devolver status 404.
- Quando o arquivo `route.js` existe e o método HTTP não é um dos suportados, o guia de [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) diz que a resposta é **405 Method Not Allowed**. Isso vale para handler existente com método errado.
- A documentação consultada não traz a frase “um `fetch` do cliente para `/api/...` sem Route Handler devolve 404”. O que foi verificado no pacote publicado é o seguinte. Em 2026-12-15, `next@16.5.2` com só `app/page.js` e `app/layout.js`, depois de `next build` e `next start`, respondeu `GET /api/atendimentos` com `Accept: application/json` assim: **HTTP 404**, `Content-Type: text/html; charset=utf-8`, `X-Powered-By: Next.js`. O `next build` listou as rotas `/` e `/_not-found`. O mesmo 404 HTML apareceu em `next dev`. Isso é observação local do servidor de produção do Next.js, não uma medição de um deployment em `vercel.com`.

Consequência para a demo: se a Home publicada fizer `fetch` para um caminho sem `route.js`, o cliente recebe HTML 404. `response.json()` não recebe o fixture. A estratégia A evita esse pedido. A estratégia C cria o `route.js` que o pedido encontra.

Um Route Handler é um arquivo `route.js` dentro de `app`, com funções `GET`, `POST` e os outros métodos Web. Pode ficar em `app/api/.../route.ts`. Não pode dividir o segmento com um `page.js`. Não entra em layout nem em navegação de `<Link>`; o guia manda usar `<a>` para apontar para ele. `GET` não é cacheado por padrão ([Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route)).

## Styled Components 6 e SSR

O guia [CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js), atualizado em 2026-12-15, lista `styled-components` entre as bibliotecas com suporte em Client Components no diretório `app`. O texto abre com o aviso de que CSS-in-JS junto de Server Components e streaming depende de a biblioteca acompanhar o React concorrente.

O padrão oficial do Next.js para `styled-components@6` ou mais novo tem três peças:

1. `compiler.styledComponents: true` em `next.config.js`.
2. Um Client Component de registry que cria um `ServerStyleSheet`, injeta o resultado de `getStyleElement()` com `useServerInsertedHTML`, limpa a tag com `styledComponentsStyleSheet.instance.clearTag()`, e no servidor envolve os filhos com `StyleSheetManager`. No browser (`typeof window !== 'undefined'`) o registry devolve só os filhos.
3. Esse registry envolve `children` no root layout. O guia dá a esse componente o nome `StyledComponentsRegistry`.

O mesmo guia descreve o efeito: no render do servidor as regras vão para um registry global e são despejadas no `<head>` antes do conteúdo; no streaming, cada chunk acrescenta estilos; depois da hidratação, o styled-components segue injetando estilos dinâmicos. O registry fica num Client Component no topo para extrair CSS sem reenviar estilos no payload dos Server Components.

A referência do [compilador](https://nextjs.org/docs/architecture/nextjs-compiler) repete `compiler.styledComponents: true` e lista opções (`displayName`, `ssr`, `fileName`, `minify`, `transpileTemplateLiterals`, `cssProp`, entre outras). Diz que `ssr` e `displayName` são o requisito principal para usar styled-components no Next.js, e aponta as opções ao [tooling do babel plugin](https://styled-components.com/docs/tooling#babel-plugin). `ssr` e `displayName` vêm habilitados por padrão nessa referência; `displayName` fica desligado em produção salvo configuração explícita. A data dessa página é 2025-05-19. O guia de CSS-in-JS de 2026-12-15 continua a citá-la.

A documentação do próprio styled-components, em [advanced](https://styled-components.com/docs/advanced), consultada em 2026-12-15, acrescenta o que mudou dentro da linha 6:

- Em v6.3–v6.7, styled components em Server Components emitem `<style>` inline sem exigir registry. O registry continua necessário para recolher estilos de Client Components durante o SSR.
- Em v6.7+, `configureServerStyles` no topo do root layout alcança todas as páginas. Um `<StyleSheetManager>` no layout estiliza o markup do próprio layout.
- Para seletores `:nth-child` na v6, o plugin `stylisPluginRSC` (v6.4+) reescreve esses seletores. Em v6.7+ a chamada documentada é `configureServerStyles` com esse plugin. Em v6.4–v6.6 o caminho documentado é `StyleSheetManager`.
- SSR exige runtime Node.js. Edge runtime não é suportado. No Next.js, a mesma página pede para não listar `styled-components` em `serverExternalPackages`.
- Para usuários de Next.js, o plugin SWC é o do framework: `styledComponents: true` no compilador.

O tipo publicado em `styled-components@6.7.0` confirma a função. O comentário no `.d.ts` diz que ela define os plugins stylis de todo Server Component no processo do servidor, que a chamada fica no topo de um módulo carregado antes das páginas (no Next.js, o root layout), e que Client Components recebem plugins de um `StyleSheetManager` de cliente:

```ts
export declare function configureServerStyles(options: {
  stylisPlugins: stylis.Middleware[];
}): void;
```

Fonte: [StyleSheetManager.d.ts](https://unpkg.com/styled-components@6.7.0/dist/models/StyleSheetManager.d.ts). O guia do Next.js de 2026-12-15 não menciona `configureServerStyles`. As duas páginas oficiais cobrem camadas diferentes: o registry do Next.js recolhe CSS de Client Components no SSR; `configureServerStyles` configura plugins dos Server Components na 6.7.

A página [v7](https://styled-components.com/docs/v7) diz que a v7 está em alpha, que a instalação é `styled-components@test`, e que na v7 os estilos de Server Component passam pelo registry, sem `<style>` inline. Isso descreve um prerelease. O dist-tag `latest` permanece 6.7.0.

A decisão 8 já fixa App Router com `StyledComponentsRegistry`. Esse nome e esse lugar são o padrão que o guia do Next.js ainda publica para `styled-components@6` ou mais novo.

## MSW 3: inicialização, handlers, Service Worker

O [quick start](https://mswjs.io/docs/quick-start) instala com `npm install msw --save-dev`. Handlers são funções que interceptam um pedido e devolvem a resposta. O exemplo importa `http` e `HttpResponse` de `msw/http` e exporta um array `handlers`. Sozinhos, os handlers não fazem nada. Eles entram em `setupServer` (processo Node) ou em `setupWorker` (browser). O mesmo array serve aos dois. O quick start usa o caso Vitest: `setupServer(...handlers)` em `src/mocks/node.ts`, depois `server.listen()` em `beforeAll`, `server.resetHandlers()` em `afterEach` e `server.close()` em `afterAll`.

`server.listen()` é síncrono. O [guia de Node](https://mswjs.io/guides/integrations/node) diz para não aguardá-lo. O mesmo guia recomenda `listen` antes dos testes, `resetHandlers` entre eles e `close` depois. O quick start afirma que essa integração de Node não é específica do Vitest.

No browser, [`setupWorker()`](https://mswjs.io/api/setup-worker) importa de `msw/browser`, recebe os handlers e devolve um worker. [`worker.start()`](https://mswjs.io/api/setup-worker/start) registra o service worker e começa a interceptação. O retorno é `Promise<ServiceWorkerRegistration | undefined>`. A documentação avisa que o registro é assíncrono e que a Promise precisa ser aguardada, senão o pedido da aplicação corre antes do worker estar pronto. Com sucesso, o console mostra `[MSW] Mocking enabled.` O URL padrão do script é `"/mockServiceWorker.js"`.

O [guia de browser](https://mswjs.io/guides/integrations/browser) gera o script com:

```sh
npx msw init <PUBLIC_DIR> --save
```

A referência do [`init`](https://mswjs.io/api/cli/init) dá o exemplo de Next.js: `npx msw init ./public`. Com `--save`, o caminho fica em `package.json` sob `msw.workerDirectory`, e instalações futuras do pacote atualizam o script. O guia [Managing the worker](https://mswjs.io/guides/best-practices/managing-the-worker) recomenda commitar `mockServiceWorker.js`. Abrir `/mockServiceWorker.js` na app em execução deve devolver o JavaScript. Um 404 ou erro de MIME indica `PUBLIC_DIR` errado.

Escopo. `start()` avisa: um service worker só controla clientes no nível do script ou abaixo, e o registro desejado é na raiz. A [MDN de `register()`](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register) define o escopo padrão como o diretório do script. O guia de [local customizado](https://mswjs.io/guides/recipes/custom-worker-script-location) repete: servir o script de `/assets/` limita a interceptação a `/assets/` e abaixo. Para a Home `/` e `/atendimento/[id]`, o script na raiz (`public/mockServiceWorker.js` servido em `/mockServiceWorker.js`) é o arranjo que a documentação descreve como o usual.

O guia de browser ainda condiciona a ativação:

```js
async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') {
    return
  }
  const { worker } = await import('./mocks/browser')
  return worker.start()
}
enableMocking().then(() => {
  ReactDOM.render(<App />, rootElement)
})
```

O texto que acompanha o exemplo: a intenção é habilitar o mocking só em development, para o tráfego de produção seguir sem ele. O render da aplicação espera a Promise.

Pedidos sem handler. O padrão de `onUnhandledFrame` é `"warn"`: avisa no console e deixa o pedido seguir. `"bypass"` segue em silêncio. `"error"` aborta. Pedidos de asset comum são ignorados nessa conta, salvo callback próprio ([start()](https://mswjs.io/api/setup-worker/start)). [`isCommonAssetRequest`](https://mswjs.io/api/is-common-asset-request) inclui, entre outros, caminhos com extensão `.js`, `.css` e `.json`. Um `fetch` para `/api/atendimentos`, sem essas extensões, não entra nessa lista. Esta nota não executou o MSW contra o runtime de RSC do Next.js, então não afirma o que acontece com os pedidos internos de flight.

Service workers exigem HTTPS, com exceção de `localhost` em HTTP, segundo o [guia de browser](https://mswjs.io/guides/integrations/browser). A demo na Vercel é HTTPS. Isso remove o obstáculo de localhost, e não é, sozinho, uma recomendação de ligar o worker em produção.

## MSW desligado na Vercel

O que a demo publicada faz quando o MSW não é iniciado:

1. A [integração de browser](https://mswjs.io/guides/integrations/browser) devolve cedo se `NODE_ENV !== 'development'` e não chama `worker.start()`. Sem essa chamada, a aplicação não registra o worker. O registro é `ServiceWorkerContainer.register()`, documentado na [MDN](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register) e, no MSW, disparado por `worker.start()`.
2. O arquivo em `public/` continua sendo um arquivo estático. A [convenção `public`](https://nextjs.org/docs/app/api-reference/file-conventions/public-folder) do Next.js serve esses arquivos a partir da URL base. O exemplo da doc: `public/avatars/me.png` responde em `/avatars/me.png`. O cache padrão documentado é `Cache-Control: public, max-age=0`. Na observação local de `next start` com `next@16.5.2`, `GET /mockServiceWorker.js` respondeu **200**, `Content-Type: application/javascript`, `Cache-Control: public, max-age=0`. O arquivo estava presente e o worker não foi registrado por nenhum `start()`.
3. O script publicado em [unpkg msw@3.0.11](https://unpkg.com/msw@3.0.11/lib/mockServiceWorker.js) não contém a frase “Please do NOT serve this file on production”. O cabeçalho pede apenas para não modificar o arquivo. No mesmo arquivo, o listener de `fetch` devolve sem `respondWith` quando `activeClientIds` está vazio, com o comentário de que isso deixa os pedidos passarem quando não há clientes ativos. Cliente ativo, nesse script, é quem enviou `MOCK_ACTIVATE`. Esta nota leu o fonte; não simulou um service worker antigo ainda registrado no browser.
4. O mantenedor `kettanaito` (autor do pacote no npm), em [16 de abril de 2025](https://github.com/mswjs/mswjs.io/discussions/464#discussioncomment-12859124), respondeu à pergunta de servir `mockServiceWorker.js` em produção: colocar o script num diretório público normalmente o leva à produção; servir o script sem registrá-lo não faz nada e não afeta o site; a aplicação não deve carregá-lo. Esse comentário é anterior ao MSW 3.0.11 e à retirada da frase de aviso no script 3.0.11. A frase do mantenedor sobre “servir sem registrar não faz nada” continua alinhada ao que o script atual faz na ausência de clientes ativos e ao que o guia de browser faz ao pular `worker.start()`.

A [Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) descreve o deploy de Next.js como zero-configuration e diz que SSR na plataforma passa por [Vercel Functions](https://vercel.com/docs/functions). A página de [primitives](https://vercel.com/docs/build-output-api/primitives) diz que arquivos estáticos publicamente acessíveis no deployment ficam em `.vercel/output/static`. Esta nota não rodou `vercel build` e não abriu esse diretório. O que foi observado é o servidor `next start` servindo `public/`. A chave `public` de `vercel.json` é outro assunto: a [configuração de projeto](https://vercel.com/docs/project-configuration) a marca como “No longer supported” e manda removê-la. Essa chave não é a pasta `public` do Next.js.

Sem Route Handler, o `fetch` relativo do cliente cai no 404 HTML observado acima. A demo com MSW desligado precisa obter os dados de atendimento por outro caminho (módulo importado, props vindas de Server Component, ou um Route Handler). O arquivo `mockServiceWorker.js` publicado, sozinho, não intercepta a busca.

A seção Production do [guia Vite](https://mswjs.io/guides/integrations/vite) é a frase de primeira parte mais direta sobre demo publicada. O plugin “does nothing in production”: o módulo `virtual:msw` resolve para uma network `undefined` e o script do worker não é servido nem escrito no build. Em seguida: se ainda assim se quer mocking em produção, por exemplo numa demo publicada, gera-se e serve-se o worker pela integração de browser e ativa-se o mocking de propósito nesse ambiente. Esse parágrafo descreve o plugin `msw/vite`. O app deste desafio é Next.js. O parágrafo serve como posição oficial sobre demo, e o modo de fazer isso no Next.js é o guia de browser (`msw init`, `setupWorker`, `worker.start()`), não o plugin Vite.

## Comparação A / B / C

| | Recomendação oficial | Tecnicamente possível | Limite e risco | Relação com a decisão 13 |
| --- | --- | --- | --- | --- |
| **A.** Módulo compartilhado. MSW só em dev e Vitest. Na Vercel a UI lê o módulo | Alinha com o guia de browser, que não chama `worker.start()` fora de development, e com o comentário do mantenedor de que a app de produção não deve carregar o worker | Sim. Server Components podem buscar dados no servidor e passar props serializáveis ao cliente ([Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)). Um módulo de fixture importado no servidor é código da aplicação, não um recurso do MSW | Dois caminhos de leitura: handlers no MSW, módulo na Vercel. Os testes com `setupServer` exercitam os handlers, não o caminho da demo. A decisão 18 diz que Pesquisar consulta o MSW. Na Vercel, com A, Pesquisar não passa pelo worker | Casa com “MSW no desenvolvimento local”, “handlers no repositório” e “não há backend real”. Não cria endpoint |
| **B.** `await worker.start()` também na Vercel | O exemplo oficial de browser recusa isso. A exceção escrita está na seção Production do guia Vite: demo publicada, com ativação explícita e worker gerado à parte | Sim, no browser, se o script está em `public/`, o escopo é a raiz, e a UI espera a Promise de `start()` antes da query. A Vercel serve HTTPS, que é a condição de service worker fora de localhost | O worker, uma vez ativo na raiz, enxerga os pedidos da origem. Sem handler, o padrão é avisar e deixar passar, exceto assets comuns. Não foi medido o efeito sobre pedidos RSC do Next.js. O primeiro HTML da página não passa pelo worker; a busca, se for clique no cliente, sim. `msw` no quick start é `--save-dev`. Esta nota não verificou se o install de produção da Vercel omite `devDependencies` | Continua sem backend no servidor. O mock passa a existir na demo pública, o que o guia de browser procura evitar e o guia Vite admite como exceção. A decisão 13 fala em desenvolvimento local |
| **C.** Route Handler devolve o fixture. Cliente sempre faz `fetch`. MSW em dev e testes | Route Handlers são a API documentada do App Router para pedidos customizados. A Vercel aponta esses handlers como funções da plataforma. O MSW permanece no arranjo dev/teste do guia de browser e do guia de Node | Sim. `app/api/.../route.ts` com `GET` que devolve `Response.json` do mesmo fixture. O `fetch` relativo do cliente encontra essa rota em dev, teste (se o MSW não engolir o pedido) e na Vercel | Em dev, o MSW no browser intercepta na rede, antes do Route Handler. O quick start diz que o handler do MSW é quem responde. O Route Handler e o handler do MSW precisam devolver o mesmo fixture, ou a demo e o `next dev` divergem. Um `GET` de Route Handler não é cacheado por padrão. Sem o arquivo `route.js`, o mesmo `fetch` é o 404 HTML observado | Cria um endpoint HTTP no próprio app Next.js. A decisão 13 diz que não há backend real. Se “backend real” inclui esse Route Handler, C tensiona a decisão. Se “backend real” significa serviço separado, C continua dentro dela. As fontes do Next.js e da Vercel chamam isso de request handler / Function, não de “backend de terceiro” |

Leitura cruzada com a decisão 18. “Pesquisar consulta o MSW” descreve o caminho em que o clique dispara um pedido e um handler do MSW responde. Isso ocorre em A e em C no desenvolvimento local, se o worker ou o `setupServer` estiver ativo. Na demo, só B faz o clique passar por `worker.start()`. A mostra o dado sem interceptação. C faz o clique passar pelo Route Handler da própria app.

## Trade-offs e riscos

**A.** A demo não depende de service worker nem de uma rota `/api`. O 404 observado deixa de ser o caminho da busca. O risco é divergência: o módulo lido na Vercel e o array `handlers` do MSW são duas definições, a menos que os handlers importem o mesmo módulo. O guia do MSW já organiza os handlers como a descrição da rede; ele não descreve um atalho de import para produção. Quem for por A precisa desse atalho na aplicação. Outro risco: a frase da decisão 18 (“consulta o MSW”) não descreve a demo, só o desenvolvimento.

**B.** Exige `await worker.start()` antes de qualquer query, como o guia de `start()` e o guia de browser repetem. O script tem de estar na raiz para cobrir `/` e `/atendimento/[id]`. O worker registrado persiste no browser até ser desregistrado ([MDN register](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register)); o script 3.0.11, lido no unpkg, deixa de tratar pedidos quando não há cliente que tenha enviado `MOCK_ACTIVATE`. Não houve teste de browser com registro antigo. Ligar o mocking na origem também alcança pedidos que não são a API de atendimento. O padrão `warn` deixa esses pedidos seguirem e escreve no console. Assets `.js`, `.css` e `.json` ficam de fora desse aviso. Pedidos do App Router sem essas extensões não foram medidos com o MSW ativo. Há ainda o custo de esperar o worker antes da busca e de incluir o cliente do MSW no bundle. A instalação `--save-dev` do quick start pode ser insuficiente se o build de produção omitir `devDependencies`; a página de Node da Vercel lista qual comando de install roda conforme o lockfile e não diz, no trecho consultado, se `devDependencies` entram no build.

**C.** Um único `fetch` relativo vale nos três ambientes, desde que em dev o MSW responda o mesmo JSON que o Route Handler, ou que o MSW deixe o pedido chegar ao handler. Sem o `route.js`, a observação com `next@16.5.2` é 404 HTML, inclusive com `Accept: application/json`. O Route Handler passa a ser uma Function na Vercel ([Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [Functions](https://vercel.com/docs/functions), [Node.js runtime](https://vercel.com/docs/functions/runtimes/node-js)). Isso é infra de pedido, com cold start e limites de função da plataforma, para um JSON que já está no repositório. `GET` de Route Handler não é cacheado por padrão. Há conflito de arquivo se alguém colocar `route.js` no mesmo segmento de um `page.js`.

**styled-components, comum às três.** O registry oficial continua necessário para Client Components no SSR da linha 6.3–6.7, segundo a documentação do styled-components, e é o snippet que o Next.js ainda publica. `configureServerStyles` entra à parte, na 6.7, quando Server Components precisam de plugins stylis (o caso documentado é `:nth-child` via `stylisPluginRSC`). SSR de styled-components pede runtime Node e pede para ficar fora de `serverExternalPackages`. A v7 alpha não é o `latest`.

**Node, comum às três no desenvolvimento.** MSW 3.0.11 declara `node >=22.12.0`. Next.js 16.5.2 declara `>=20.9.0`. Na Vercel, o padrão documentado é Node 26.x, que cobre os dois. Fixar `22.x` na Vercel não garante, pela página consultada, o patch 22.12.

**O que esta nota não mediu.** Não houve deployment em `vercel.com`. Não houve `vercel build` para inspecionar `.vercel/output/static`. Não houve página com MSW ativo ao lado dos pedidos RSC do Next.js. Não houve leitura do Figma para saber se a UI usa `:nth-child` em Server Components.

## Conclusão de pesquisa

Isto é conclusão de pesquisa. Não é decisão de projeto e não altera as decisões 8, 13, 15 e 18.

As fontes oficiais do MSW separam duas atitudes. O [guia de browser](https://mswjs.io/guides/integrations/browser) liga o worker só em `development` e espera `worker.start()` antes de renderizar. O [comentário do mantenedor](https://github.com/mswjs/mswjs.io/discussions/464#discussioncomment-12859124) diz que o script público, sem registro, não afeta o site, e que a aplicação de produção não deve carregar o worker. A [seção Production do guia Vite](https://mswjs.io/guides/integrations/vite) é o texto em que o mesmo projeto admite mocking numa demo publicada, como ativação explícita, fora do comportamento padrão do plugin.

Diante disso, a leitura desta pesquisa é:

- A linha estável a usar é styled-components **6.7.0**, com o `StyledComponentsRegistry` do guia de CSS-in-JS do Next.js (`useServerInsertedHTML`, `ServerStyleSheet`, `StyleSheetManager`, `compiler.styledComponents: true`). A v7 está em alpha no site oficial e no dist-tag `test`. `configureServerStyles` é nota adicional da 6.7 para plugins de Server Component, não um substituto do registry.
- MSW estável consultado: **3.0.11**, Node `>=22.12.0`. Handlers compartilhados entre `setupWorker` e `setupServer`. `worker.start()` é assíncrono e precisa de `await`. O script entra por `msw init ./public`, na raiz.
- Na demo, deixar de chamar `worker.start()` combina com o guia de browser e com o mantenedor. O arquivo em `public/` pode existir; ele não intercepta sozinho. Um `fetch` do cliente para um caminho sem Route Handler, no `next start` de 16.5.2, respondeu 404 HTML.
- **A** e **C** mantêm o MSW fora da demo, que é o padrão escrito no guia de browser. **A** não cria endpoint e por isso cabe com mais folga em “não há backend real”. **C** é o caminho em que o cliente publica o mesmo `fetch` que o desenvolvimento, e é o caminho que o Next.js e a Vercel documentam para responder esse `fetch`. **B** é possível e é a exceção que o guia Vite descreve para uma demo; é também o único dos três em que a demo publicada passa pelo service worker, como a frase “consulta o MSW” da decisão 18 sugere para a ação Pesquisar.

A escolha entre A, B e C ficava aberta nesta pesquisa. A escolha fechada depois é a estratégia A, decisão 1 do `HARNESS.md`.

## Pontos em aberto nesta pesquisa

As respostas foram fechadas depois, no `HARNESS.md`: decisão 1 para a estratégia A, decisão 11 para não usar `:nth-child`, decisão 12 para `msw` em `devDependencies` e decisão 13 para o MSW 3.0.11. O Node do projeto é 26.x. A lista abaixo registra as perguntas da pesquisa, não o estado vigente.

1. A ação Pesquisar na demo pública precisa passar por um handler do MSW, ou o mesmo dado vindo do módulo compartilhado cumpre a ação quando o MSW fica no desenvolvimento e no Vitest.
2. Um Route Handler no próprio app, devolvendo fixture, conta como o “backend real” que a decisão 13 afasta.
3. A demo deve chamar `worker.start()`, usando a exceção de demo do guia Vite, ou deve seguir o exemplo de browser que retorna cedo fora de `development`.
4. Qual major de Node fixar no projeto e na Vercel. O `engines` do MSW 3.0.11 pede `>=22.12.0`. A Vercel documenta 26.x como padrão e também 24.x e 22.x, sem garantir o patch da major 22.
5. O contrato da resposta da busca, o estado vazio e o id inexistente. Na hora desta nota, o brief 0.6 ainda os marcava em aberto. O contrato vigente está no `HARNESS.md`, decisões 1 a 4 e 16, e no brief v0.7. Esta nota não os define. O id desconhecido permanece na rota `/atendimento/[id]`.
6. Se a UI usar `:first-child`, `:nth-child()` ou seletores irmãos dentro de Server Components na linha 6.7. Nesse caso a documentação do styled-components pede `configureServerStyles` no root layout, além do registry já decidido. Sem esses seletores, o registry do Next.js cobre o SSR dos Client Components.
7. Se `msw` fica em `devDependencies`, como no quick start, caso a demo ou o build de produção precisem do pacote no bundle do cliente. O comportamento do install da Vercel quanto a `devDependencies` não foi verificado nesta nota.
