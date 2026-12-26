# Plano: TypeScript, Tailwind e melhoria da página

Branch de trabalho: `work/typescript`. Nada vai para a `main`, não há PR nem deploy.

## Objetivo

Passar a landing page de React com JavaScript e SCSS (create-react-app) para TypeScript estrito, Tailwind 4 e Vite, e melhorar desenho, celular, desempenho e acessibilidade. As seções, os textos e as imagens ficam. No fim não sobra `.js`, `.jsx` nem `.scss` de código, e o build sai pronto para o GitHub Pages (sem ligar o Pages).

## Como é hoje

Uma página só, sem rotas, sem testes e sem CI. Ordem das seções: barra de navegação, topo (hero), Top Criadores (mapa), Última coleção NFT, Porque escolher-nos, Crie e venda seus NFTs (4 passos), contato, rodapé.

Deploy atual: Vercel, com preset create-react-app (pasta de saída `build`). O link do README responde 200; o link do campo "homepage" do GitHub responde 404.

## Defeitos achados

Linhas do código de hoje (`src/...`), antes da migração.

### Layout e celular

1. `sass/main.scss:14-16`: `#root { overflow: hidden }` esconde a rolagem lateral em vez de consertar a causa, e quebra o `position: sticky`.
2. Larguras fixas maiores que a tela do celular, cortadas pelo item 1: `Header/header.scss:8` (`100vw`), `Articles/Article-ONE/article-one.scss:188` (`1000px` abaixo de 996 px) e `:193` (`800px`), `Collections/collections.scss:27` e `:61` (`600px`, com imagem de `min-width: 170px` em `:37`), `Footer/footer.scss:53` (`700px`), `Articles/Article-TWO/article-two.scss:64` (`100vw`), `Navbar/navbar.scss:147` (`100vw`).
3. `Navbar/navbar.scss:9`: `position: sticky` sem `top`, dentro de um `Element` da altura da própria barra (`Pages/Home/Home.jsx:16-18`). A barra nunca gruda.
4. `Header/header.scss:113-114`: imagem do topo com `height: 778px` e `max-width: 500px`, o que deforma a imagem. A mesma imagem entra duas vezes no DOM (`Header/header.jsx:79` e `:97`).
5. `Collections/collections.scss:18`, `:109`, `:152`: mancha de fundo posicionada com `top: 220%` em relação à janela. A posição muda com a altura da tela.
6. `transform` declarado duas vezes, o segundo anula o primeiro: `article-one.scss:119-124`, `:198-203`, `collections.scss:50-51`.
7. `MainContent/maincontent.scss:40-42`: o cartão do criador é renderizado e escondido com `display: none`. A seção "Top Criadores" não mostra criador nenhum. O posicionamento ficou comentado em `:62-70`.
8. Texto miúdo: `MainContent/Card/card.scss:103` (0.55em, cerca de 9 px), `Header/header.scss:198` (0.7em, cerca de 11 px). Parágrafos justificados em `header.scss:143`, `article-one.scss:44`, `collections.scss:145`.
9. `Navbar/navbar.scss:133`: menu do celular preso em `top: 80px`, número solto.

### Acessibilidade

10. `Navbar/navbar.jsx:40-57` e `:73-90`: links do `react-scroll` sem `href`. Não recebem foco pelo teclado.
11. `Navbar/navbar.jsx:37`: logo é `img` com `onClick` que recarrega a página (`:13-15`). Sem teclado, sem papel de link.
12. `Navbar/navbar.jsx:64`: botão do menu sem nome acessível e sem `aria-expanded`. O menu não fecha com Esc.
13. `Navbar/navbar.jsx:45`, `:50`, `:55`: os links da barra larga chamam `handleClick` (alterna o menu) em vez de `handleLinkClick`.
14. Ids repetidos: `id="link"` 8 vezes (`navbar.jsx`), `box-left` e `box-right` 2 vezes cada (`Articles/Article-TWO/index.jsx:79-106`), `bi-icon` 4 vezes (`Footer/index.jsx:39-48`).
15. Títulos: 14 `h1` na página (`header.jsx:67`, `MainContent/index.jsx:14`, `Card/index.jsx:15,20`, `Collections/index.jsx:75`, `Article-ONE/index.jsx:46`, `Article-TWO/index.jsx:74,81,90,99,108,119`, `Footer/index.jsx:55,59,63`), `h3` usado como parágrafo (`Footer/index.jsx:36,71,76,80`).
16. `Articles/Article-TWO/index.jsx:120-126`: campo de e-mail com `type="text"`, sem `label`, fora de `form`, e botão que não faz nada.
17. `Footer/footer-link.jsx:6`: links com `href="#"` e `target="_blank"` abrem a mesma página em outra aba. Ícones sociais são `span` sem link nem nome (`Footer/index.jsx:38-49`). "Política de Privacidade" e "Termos" são `h3` com cursor de link (`footer.scss:122-125`).
18. Contraste: `Footer/footer.scss:108`, `#545c71` sobre `#160E2A` dá 2,78:1 (calculado; AA pede 4,5:1). No topo, título lilás e menu branco ficam sobre a mancha magenta (`header.scss:26`): cerca de 2:1 e 3,5:1, estimado pela foto `public/Home.PNG`.
19. Nenhum estilo de foco visível. Nenhum respeito a `prefers-reduced-motion`.
20. Textos alternativos em inglês ou sem sentido: "hand", "Icon", "market", "money-blue", "linha" (imagem decorativa).

### Desempenho

21. `MainContent/img/mapa.svg`: 515 KB, é um PNG em base64 dentro de um SVG. `MainContent/Card/img/Profile-image.svg`: 140 KB para um avatar de 50 px, mesmo problema. `Header/img/icon.svg`: PNG de 36 px dentro de SVG.
22. `Header/img/image.png`: 416 KB. Em WebP qualidade 82 cai para 65 KB (medido com `cwebp`). As 4 imagens da coleção somam 243 KB e caem para 30 KB. `map.png` cai de 370 KB para 186 KB.
23. Arquivos sem uso: `Header/img/bg.png` (680 KB), `MainContent/img/map.png`, `Articles/Article-ONE/img/background-circle.svg`, `MainContent/Card/img/card.svg`, `MainContent/img/rectangle-left.svg`, `rectangle-right.svg`, `public/manifest.json` (modelo do CRA, aponta para ícones que não existem). `public/Home.PNG` (1,4 MB) é copiado para o build só para servir ao README.
24. `sass/variables.scss:3`: fontes do Google por `@import` dentro do CSS, repetido em cada arquivo, bloqueando a renderização. Só o peso 400 é carregado e o CSS usa negrito e peso 200 (negrito falso).
25. ScrollReveal: conteúdo nasce invisível até o JavaScript rodar, com deslocamentos de 300 a 600 px que criam rolagem lateral. `Header/header.jsx:18,27,54` usa `reset: true`, que reanima o topo a cada rolagem.
26. Imagens sem `width` e `height` (salto de layout) e sem carregamento tardio.
27. Dependências sem uso: `react-router-dom`, `@testing-library/*`, `web-vitals`. `react-scroll` e `scrollreveal` fazem o que o navegador já faz.

### Código

28. `Button/button.scss:3-57`: estilo aplicado à tag `button` inteira, que vaza para o botão do menu. `:59` tem seletor sem ponto (`button-container`), morto. `Button/button.jsx:4` ignora `id`, `onClick` e `type`.
29. `Footer/index.jsx:3`: import duplicado. `Footer/footer.scss:56-81`: três blocos iguais.
30. `public/index.html:7`: título "NFT " e nenhuma descrição.
31. `README.md:1`: "Lading". `Article-ONE/index.jsx:84`: "Rapido" sem acento.

## Desenho das telas

A página continua a mesma: fundo violeta escuro, manchas de luz magenta, violeta e ciano, títulos em Jura, círculo em degradê atrás de cada título de seção, botões com borda em degradê, barra de vidro. O que muda é acabamento, tamanho e ritmo.

Regras gerais

- Celular primeiro. Conteúdo em contêiner de até 1600 px com margem lateral fluida; manchas e faixas de fundo vão de ponta a ponta, para a página não virar coluna estreita em 1920 px.
- Corpo de texto nunca abaixo de 16 px. Parágrafo alinhado à esquerda, sem justificar.
- Todo link e botão com área de toque de 44 px e foco visível.
- Uma só `h1` (título do topo). Cada seção com `h2`; itens com `h3`.

Seções

1. Barra: fixa no topo com fundo de vidro. Logo é link para o início. Uma lista de links só, que vira menu recolhível abaixo de 768 px, com botão "Abrir menu" e "Fechar menu", `aria-expanded`, Esc fecha. Login e Register continuam como botões.
2. Topo: abaixo de 1024 px, título, parágrafo, imagem e bloco "Vamos começar!" empilhados; a partir de 1024 px, duas colunas com a imagem à direita, uma vez só no DOM, na proporção original. A mancha magenta sai de trás do título e do menu para o contraste passar.
3. Top Criadores: mapa em largura cheia do contêiner e o cartão do criador (que já existe no código) visível, sobre o mapa a partir de 768 px e abaixo dele no celular. Botão "Ver Todos Coletores".
4. Última coleção NFT: grade 2x2 das quatro imagens, com nome e preço em texto (decisão 16), com o desencontro vertical de hoje; texto e botão ao lado a partir de 1024 px, acima da grade no celular.
5. Porque escolher-nos: painel escuro com borda branca e canto direito arredondado (raio menor no celular); texto à esquerda, quatro cartões de vidro com brilho colorido em grade 2x2.
6. Crie e venda seus NFTs: quatro passos em 1 coluna no celular, 2 a partir de 640 px e 4 a partir de 1024 px, numerados de 01 a 04 (é a ordem dos passos, não é dado novo). Linha curva em degradê separando do contato.
7. Contato: formulário com rótulo "Seu e-mail", campo `type="email"` obrigatório e botão "Enviar Email". Ao enviar um e-mail válido, mostra o aviso "Página de demonstração: o envio ainda não está ligado." Não finge que enviou.
8. Rodapé: logo, frase e ícones sociais; três colunas de links; linha final com copyright e termos em cor com contraste AA.

## Design system

Tudo em `src/index.css`, no bloco `@theme` do Tailwind 4. Os valores vêm do SCSS atual.

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-night` | `#160E2A` | fundo da página |
| `--color-dusk` | `#1F1539` | fundo do topo e do menu |
| `--color-plum` | `#312353` | cartão do criador |
| `--color-violet` | `#6147F8` | círculo dos títulos (início) |
| `--color-orchid` | `#BC5EFF` | círculo dos títulos (fim) |
| `--color-sky` | `#40AFFD` | borda do botão (início) |
| `--color-grape` | `#AB2FFE` | borda do botão (fim) |
| `--color-lilac` | `#E6B9FF` | título do topo (início) |
| `--color-iris` | `#9E89FF` | título do topo (fim) |
| `--color-mint` | `#80AB9E` | parágrafos de destaque (7,29:1) |
| `--color-ice` | `#BDF3FF` | texto dos cartões de vidro, anel de foco |
| `--color-haze` | `#A9A4C7` | texto secundário do rodapé (7,8:1), no lugar de `#545c71` |
| `--color-glow-*` | `#FFB413`, `#FF5A13`, `#2FB8EB`, `#00E3A5` | brilho dos quatro cartões |
| `--font-display` | Jura Variable | `h1`, `h2`, números dos passos |
| `--font-sans` | Inter Variable | todo o resto |

- Tipos fluidos: `h1` de 40 a 80 px, `h2` de 30 a 48 px, `h3` de 20 a 24 px, corpo de 16 a 18 px, legenda de 14 px no mínimo.
- Espaço entre seções: de 64 a 128 px (`clamp`). Margem lateral: de 20 a 64 px.
- Raio: 12 px nos botões, 16 px nos cartões.
- Botão: uma classe `.btn` em `@layer components`, altura mínima de 44 px, borda em degradê feita com dois fundos (`padding-box` e `border-box`), sem os pseudo-elementos de hoje. Hover ciano como hoje.
- Foco: `outline: 2px solid var(--color-ice); outline-offset: 3px` em `:focus-visible`.
- Movimento: entrada das seções com 24 px de deslocamento e fade de 600 ms, uma vez só, por um hook `useReveal` com `IntersectionObserver`. Tudo dentro de `motion-safe`; com `prefers-reduced-motion` o conteúdo já nasce visível. Rolagem suave por CSS (`scroll-behavior`) e `scroll-margin-top` nas âncoras.

## Estrutura final

```
index.html
vite.config.ts            base './', outDir 'build'
tsconfig.json             strict
playwright.config.ts
vercel.json               desliga o deploy automático da branch de trabalho
src/main.tsx
src/App.tsx
src/index.css             Tailwind, @theme, base, .btn, reveal
src/useReveal.ts
src/components/           Navbar, Hero, Creators, Collection, About, Steps, Contact, Footer, Button, SectionTitle (.tsx)
src/assets/               .webp e .svg
public/favicon.ico, robots.txt
tests/page.spec.ts
.github/workflows/ci.yml      build e fotos a cada push da branch
.github/workflows/pages.yml   publica no Pages, só por disparo manual
docs/plano.md, decisoes.md, pendencias.md, tela.webp
```

Sem pasta por camada: a página não tem domínio, disco nem rede.

## Etapas

Todo `npm ci`, `npm install`, `npm run build` e `npx tsc` roda por `python3 <programa>/bin/vez pesado 1 <comando>`. Navegador só no GitHub Actions.

### 1. Base nova e prova do maior risco

O maior risco é não poder abrir navegador na máquina: cada ajuste de tela depende de fotos tiradas no GitHub Actions. Esta etapa põe esse ciclo de pé antes de desenhar o resto.

Arquivos

- Sai o CRA: remover `react-scripts`, `react-router-dom`, `@testing-library/*`, `web-vitals`, `eslintConfig`, `browserslist`, `public/index.html`, `public/manifest.json`, `src/index.js`.
- Entra: `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `@fontsource-variable/inter`, `@fontsource-variable/jura`, `@playwright/test`, `@axe-core/playwright`. Scripts: `dev`, `build` (`tsc --noEmit && vite build`), `preview`, `test` (`playwright test`).
- `vite.config.ts` com `base: './'` e `build.outDir: 'build'`. `tsconfig.json` com `strict`, `noUncheckedIndexedAccess`, `noEmit`. `.gitignore` ganha `test-results` e `playwright-report`.
- `vercel.json` com `git.deploymentEnabled` falso para `work/typescript`, no primeiro commit enviado.
- `index.html` na raiz: `lang="pt-BR"`, título, descrição, `theme-color`.
- `src/index.css` com os tokens da tabela, base, `.btn`, foco e reveal. `src/useReveal.ts`.
- Imagens: `cwebp -q 82` em `image.png`, `map.png` e nas quatro da coleção; avatar extraído do `Profile-image.svg` e salvo em WebP de 100 px; `icon.svg` redesenhado como SVG vetorial do mesmo triângulo. Apagar os originais pesados e os arquivos sem uso do defeito 23. Um logo só (os dois SVG são o mesmo desenho em tamanhos diferentes).
- `src/main.tsx`, `src/App.tsx`, `src/components/Button.tsx`, `SectionTitle.tsx`, `Navbar.tsx`, `Hero.tsx`. Apagar `Navbar/`, `Header/`, `Button/`, `Pages/`, `sass/`. As outras seções continuam em `.jsx`, em `src/legacy/`, fora do build, até as etapas 2 e 3 (decisão 14).
- `playwright.config.ts`, `tests/page.spec.ts` e `.github/workflows/ci.yml`: a cada push da branch, `npm ci`, build, `npx playwright install --with-deps`, testes em Chromium, Firefox e WebKit nas larguras 320, 375, 768, 1024, 1440 e 1920, com foto da página inteira guardada como artefato. O teste já falha se `scrollWidth` passar da largura da janela.

Comportamento: barra fixa com links de âncora, menu recolhível no celular, topo no desenho novo.

Prova

- `npm run build` termina sem erro de tipo e gera `build/index.html` com caminhos relativos.
- `git ls-files src/main.tsx src/App.tsx` lista os dois; `Navbar/`, `Header/`, `Button/`, `Pages/` e `sass/` não existem mais.
- O workflow `ci` da branch termina verde (`gh run watch`), com 18 fotos no artefato (`gh run download`), e as fotos de 320, 768 e 1920 px foram abertas e conferidas.
- Nas fotos: barra e topo inteiros, sem corte lateral, imagem do topo sem deformar.

### 2. Criadores, Coleção e Sobre

Arquivos: `src/components/Creators.tsx` (mapa e cartão, no lugar de `MainContent/` e `Card/`), `Collection.tsx` (no lugar de `Collections/`), `About.tsx` (no lugar de `Articles/Article-ONE/`), ligados no `App.tsx` com os ids `criadores`, `colecao`, `sobre`. Apagar as três pastas antigas.

Comportamento: conforme "Desenho das telas", itens 3 a 5. Textos iguais aos de hoje; só "Rapido" ganha acento. Imagens com `width`, `height`, `loading="lazy"` e texto alternativo em português (decorativas com `alt=""`).

Prova

- `npm run build` sem erro.
- CI verde, sem rolagem lateral em nenhuma das 6 larguras e nos 3 navegadores.
- Fotos de 320, 768 e 1440 px conferidas: cartão do criador visível, grade 2x2 da coleção, painel "Porque escolher-nos" com os quatro cartões.
- `git ls-files src/legacy/MainContent src/legacy/Collections src/legacy/Articles/Article-ONE` não lista nada.

### 3. Passos, Contato e Rodapé; fim do código antigo

Arquivos: `Steps.tsx` e `Contact.tsx` (no lugar de `Articles/Article-TWO/`), `Footer.tsx` (no lugar de `Footer/`). Apagar `src/legacy/` inteiro e remover `react-scroll`, `scrollreveal` e `sass` do `package.json`. `react-icons` fica, só com o conjunto `bi` (quatro logos, menu e fechar).

Comportamento: itens 6 a 8 do desenho. Links do rodapé perdem o `target="_blank"`; ícones sociais viram links com nome acessível; formulário com validação nativa e o aviso de demonstração.

Prova

- `git ls-files | grep -E '\.(js|jsx|scss)$'` não lista nada.
- `package.json` sem `react-scroll`, `scrollreveal`, `sass`, `react-scripts`.
- `npm run build` sem erro; CI verde.
- Teste no CI: enviar o formulário vazio não mostra o aviso; com e-mail válido mostra.
- Fotos de 320, 768 e 1440 px conferidas para passos, contato e rodapé.

### 4. Acessibilidade, movimento, desempenho e Pages

Arquivos: `tests/page.spec.ts` (axe sem violação, teclado, alvo de 44 px, movimento reduzido), `src/index.css` e componentes para os ajustes que as fotos e o axe pedirem, `index.html` (`preload` da imagem do topo, `fetchpriority="high"` nela), `.github/workflows/pages.yml` (build, `upload-pages-artifact`, `deploy-pages`, só com `workflow_dispatch`).

Comportamento: Tab percorre logo, links, botões, campo e rodapé na ordem da tela, com foco visível; Esc fecha o menu; com `prefers-reduced-motion` não há animação nem rolagem suave; a página funciona aberta de uma subpasta.

Prova

- CI verde com os testes novos: axe sem violação WCAG 2 A e AA, percurso por Tab, `aria-expanded` do menu, Esc, alvos de 44 px em 375 px, conteúdo visível com movimento reduzido.
- `grep -c 'src="/' build/index.html` dá 0 (caminhos relativos).
- Tamanho do build anotado no README: soma de `build/assets` medida com `du`.
- `gh api repos/<dono>/<repo> --jq .has_pages` continua `false`. O workflow do Pages não foi disparado; fica escrito como não testado.

### 5. Fecho: testes, README e revisão das telas

Arquivos: `README.md` (o que é, como rodar, testar e publicar no Pages, link do deploy que responde, foto nova), `docs/tela.webp` no lugar de `public/Home.PNG`, `docs/decisoes.md` atualizado com as versões instaladas, `docs/pendencias.md` com a lista abaixo.

Comportamento: revisão das 18 fotos (3 navegadores, 6 larguras) seção por seção contra "Desenho das telas"; cada defeito visto vira correção e nova rodada. Conferência final do repositório.

Prova

- Último run do CI verde nos 3 navegadores; as 18 fotos abertas e conferidas, com a lista do que foi visto em cada largura.
- `git ls-files | grep -E '\.(js|jsx|scss)$'` vazio; `git ls-files public` só com `favicon.ico` e `robots.txt`.
- `git grep -nE '/U[s]ers/|@[g]mail' -- . ':!package-lock.json'` vazio e nenhum arquivo `.env` em `git ls-files`; `LICENSE` sem diferença em relação à `main` (`git diff main -- LICENSE`).
- `git remote -v` e `git branch --show-current` conferidos antes do push; só `work/typescript` enviada.

## Pendências para o dono

Não mudam nesta entrega; vão para `docs/pendencias.md` na etapa 5.

- Parágrafos em "Lorem ipsum" no topo, na coleção e em "Porque escolher-nos".
- "Porque escolher-nos?" (o correto seria "Por que nos escolher?"), "Wzard Dee", "Ver Todos Coletores" e "Ver todos Coletores" com grafias diferentes, "Login" e "Register" em inglês, "Boletim de Notícias" repetido em duas colunas do rodapé.
- Links do rodapé, ícones sociais, Política de Privacidade e Termos não têm destino.
- Login, Register, "Ver Todos Coletores" e o bloco do vídeo de demonstração não têm ação nem vídeo.
- O formulário de contato não envia nada.
- Rodapé diz "Copyright 2022 safira"; a LICENSE diz 2023.
- Campo "homepage" do repositório no GitHub aponta para um endereço que responde 404.
- Depois de juntar na `main`: conferir o build do Vite na Vercel e apagar a regra da branch em `vercel.json`.
