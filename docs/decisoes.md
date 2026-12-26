# Decisões

Uma entrada por decisão cara de desfazer: opções, escolha e motivo.

## 1. Vite no lugar do create-react-app

- Opções: manter o CRA com TypeScript; Vite.
- Escolha: Vite.
- Motivo: o CRA está parado e não tem caminho oficial para o Tailwind 4. O Vite tem plugin próprio do Tailwind 4 e builda para pasta estática.

## 2. Saída em `build` e `base: './'`

- Opções: `dist` com base `/landing-page-nft/`; `build` com base relativa.
- Escolha: `outDir: 'build'` e `base: './'`.
- Motivo: o projeto na Vercel usa o preset create-react-app, que espera a pasta `build` (conferido na configuração do projeto). Com caminho relativo o mesmo build abre na raiz (Vercel) e em subpasta (GitHub Pages). A página não tem rotas, então caminho relativo basta.
- Não testado: o build do Vite rodando na Vercel.

## 3. Sem deploy automático na branch de trabalho

- Opções: deixar a Vercel gerar prévia a cada push; desligar para a branch.
- Escolha: `vercel.json` com `git.deploymentEnabled` falso para `work/typescript`.
- Motivo: a regra do trabalho é não fazer deploy, e o repositório está ligado à Vercel. A linha sai depois de juntar na `main`.

## 4. GitHub Pages só por disparo manual

- Opções: publicar a cada push na `main`; workflow com `workflow_dispatch`.
- Escolha: `workflow_dispatch`.
- Motivo: o Pages fica desligado. Um workflow automático falharia a cada push enquanto isso.

## 5. Animação de entrada sem biblioteca

- Opções: manter `scrollreveal`; `animation-timeline: view()` só em CSS; `IntersectionObserver` em um hook.
- Escolha: hook `useReveal` com `IntersectionObserver` e transição em CSS.
- Motivo: o ScrollReveal esconde o conteúdo até o JavaScript rodar e ignora `prefers-reduced-motion`. A versão só em CSS ainda não é segura nos três motores testados. O hook tem cerca de 15 linhas.

## 6. Âncoras nativas no lugar do `react-scroll`

- Escolha: `<a href="#secao">`, `scroll-behavior: smooth` e `scroll-padding-top` no `html` (decisão 19).
- Motivo: o navegador já faz, e o link passa a funcionar pelo teclado.

## 7. Duas fontes, servidas pelo próprio site

- Opções: Google Fonts por `<link>`; pacotes `@fontsource-variable`; arquivos `.woff2` copiados à mão.
- Escolha: `@fontsource-variable/jura` (títulos) e `@fontsource-variable/inter` (texto). Poppins sai.
- Motivo: tira a chamada a terceiro que bloqueia a renderização e traz os pesos de verdade (hoje o negrito é falso). Poppins só aparecia em parágrafos pequenos; Inter cobre.

## 8. Imagens em WebP

- Opções: WebP; AVIF com `<picture>`.
- Escolha: WebP, qualidade 82, um arquivo por imagem.
- Motivo: todos os navegadores do teste abrem, o `cwebp` já está na máquina e dispensa `<picture>`. Medido: topo de 416 KB para 65 KB, coleção de 243 KB para 30 KB, mapa de 370 KB para 186 KB.

## 9. `react-icons` fica

- Opções: SVG copiado no código; manter a dependência.
- Escolha: manter, usando só o conjunto `bi`.
- Motivo: já está instalada e o Vite leva para o build só os ícones usados.

## 10. Cartão do criador visível

- Opções: apagar o cartão escondido; mostrar.
- Escolha: mostrar o cartão que já existe, com os dados que já estão no código.
- Motivo: a seção "Top Criadores" hoje não mostra criador. Nenhum dado novo foi criado. Para desfazer basta tirar o componente da seção.

## 11. Formulário de contato honesto

- Opções: botão sem ação, como hoje; mensagem de sucesso falsa; aviso de demonstração.
- Escolha: validação nativa e o aviso "Página de demonstração: o envio ainda não está ligado."
- Motivo: não há serviço de envio e a página não pode dizer que enviou.

## 12. Verificação sem ESLint e sem teste de unidade

- Escolha: `tsc` estrito no build e um arquivo de teste Playwright (rolagem lateral, axe, teclado, alvo de toque, fotos).
- Motivo: a página não tem lógica além do menu e do formulário; o risco está na tela.

## 13. Teste de tela só no GitHub Actions

- Escolha: Playwright em Chromium, Firefox e WebKit, larguras 320, 375, 768, 1024, 1440 e 1920, fotos como artefato.
- Motivo: navegador na máquina de trabalho está proibido. O repositório é público, então os minutos do Actions não limitam.

## 14. Código antigo em `src/legacy` até a etapa 3

- Opções: deixar em `src/Components`; mudar para `src/legacy`.
- Escolha: `src/legacy`, fora do build, apagado seção por seção.
- Motivo: no macOS `src/Components` e `src/components` são a mesma pasta. Misturados, o git gravaria o caminho com a letra errada e o build quebraria no Linux do Actions.

## 15. Brilho do topo preso à imagem

- Opções: manter as elipses com `filter: blur` no fundo da página; degradê radial atrás da mão.
- Escolha: degradê radial atrás da mão.
- Motivo: o magenta sai de trás do título e do menu em qualquer largura, e o navegador não precisa desfocar uma área do tamanho da tela.

## 16. Nome e preço das NFTs em texto, não dentro da imagem

- Opções: usar os cartões como estavam, com moldura, nome e preço desenhados na imagem de 223 px; recortar só a arte e escrever o resto em HTML.
- Escolha: recortar a arte (193 px) e escrever nome e preço com os mesmos valores. A moldura virou CSS e o símbolo do Ether virou `eth.svg`.
- Motivo: em 320 px a imagem inteira encolhe para cerca de 130 px e o texto dela ficaria com menos de 10 px. Em texto, ele mantém 16 px e o leitor de tela lê.
- Limite: a arte original só existe em 223 px, então ela aparece ampliada em telas grandes.

## 17. Mapa com qualidade menor

- Opções: manter `cwebp -q 82` (186 KB); `-q 60 -alpha_q 30` (93 KB).
- Escolha: a segunda.
- Motivo: metade do peso, sem diferença visível na comparação lado a lado com zoom de 2 vezes.

## 18. Links sem destino continuam com `#`

- Opções: tirar os links do rodapé; trocar por texto; manter com `href="#"`.
- Escolha: manter com `href="#"`, sem abrir outra aba. Os ícones sociais e os termos, que eram texto e `span`, viraram links iguais.
- Motivo: o conteúdo do rodapé fica como era e o teclado chega em todos. Por enquanto eles levam ao início da página; o destino certo é decisão do dono.

## 19. O que o axe e os testes de teclado mudaram

- O axe (regras A e AA da WCAG 2.0, 2.1 e 2.2) não achou violação em 375 px, com o menu fechado e aberto, nem em 1440 px. Nenhuma cor mudou por causa dele.
- O axe não mede texto sobre degradê, que é quase toda a página. Um teste à parte esconde o texto, fotografa a página e compara a cor da letra com o pixel mais claro atrás dela. O valor mais apertado é 3,4:1, nos títulos de seção sobre o círculo lilás. São letras de 30 px ou mais, em que o AA pede 3:1.
- O menu do celular fecha quando o foco sai dele. Antes ele ficava aberto por cima do botão seguinte.
- O contorno de foco dos links do menu no celular ficou para dentro, porque o painel cortava as laterais.
- A barra passou de 80% para 95% opaca. Nas fotos do WebKit o desfoque não aparece, e o texto da página disputava com o menu.
- As seções usam `scroll-padding-top` no `html`, e não `scroll-margin-top` em cada uma. O efeito nas âncoras é o mesmo, e ele também evita que o foco pare embaixo da barra.

## 20. Carga das imagens

- Escolha: imagem do topo com `preload` no `index.html` e `fetchpriority="high"`; as outras com `loading="lazy"` e `decoding="async"`.
- Exceção: o logo da barra e o triângulo do topo ficam sem `lazy`, porque já aparecem na primeira tela. Os dois são SVG pequenos que o Vite embute no JavaScript.
- A foto do README saiu de `public` para `docs`: era 1,4 MB copiado para o build sem uso na página.

Medido com `du -sh build`: 976 KB. Maiores arquivos em `build/assets`:

| Arquivo | Tamanho |
| --- | --- |
| JavaScript | 267,86 KB (87,58 KB com gzip) |
| `inter-extra` (caracteres raros) | 106,08 KB |
| `map.webp` | 92,76 KB |
| `inter-latin-ext` | 81,76 KB |
| `hand.webp` | 64,78 KB |
| `inter-latin` | 46,62 KB |
| CSS | 39,19 KB (10,70 KB com gzip) |
| `jura-latin` | 23,36 KB |

Cada outro arquivo tem 25 KB ou menos. As fontes vêm divididas por alfabeto, e o navegador só baixa as partes que a página usa. Do `react-icons` entram só os seis ícones usados.

## 21. GitHub Pages escrito e não testado

- `.github/workflows/pages.yml` só roda por disparo manual. Não foi disparado, e o Pages continua desligado.
- Conferido: o build aberto de uma subpasta, por um servidor local, respondeu 200 em todos os arquivos.
- Falta para usar: juntar na `main`, ligar o Pages com a origem "GitHub Actions" e disparar o workflow `pages`.

## 22. Ajustes da revisão final das fotos

As 18 fotos (Chromium, Firefox e WebKit em 320, 375, 768, 1024, 1440 e 1920 px) foram comparadas com o desenho do plano. O que mudou:

- "Top Criadores" ganhou o mesmo respiro das outras seções. Antes ficava com cerca da metade, porque o topo não somava o espaço dele.
- Os quatro cartões de "Porque escolher-nos?" crescem até 640 px. Em 1920 px sobrava um vão de 380 px entre eles e o texto.
- "conecte-a" não quebra mais no hífen em 1024 px. Usei `white-space: nowrap` na palavra: o hífen especial (U+2011) faria o navegador baixar mais 106 KB de fonte.
- O texto do vídeo e o copyright não deixam mais uma palavra sozinha na última linha. Nos passos usei `text-wrap: pretty`, que nas fotos só fez diferença no WebKit: no Chromium e no Firefox, "desbloqueável." ainda fica sozinha em algumas larguras.

## 23. Versões instaladas

Conferidas no `package-lock.json`. Todas funcionaram juntas; nenhuma precisou voltar para uma anterior.

| Pacote | Versão |
| --- | --- |
| `react` e `react-dom` | 19.3.1 |
| `react-icons` | 5.7.0 |
| `@fontsource-variable/inter` e `jura` | 6.0.0 |
| `vite` | 8.4.6 |
| `@vitejs/plugin-react` | 6.4.0 |
| `typescript` | 7.1.2 |
| `tailwindcss` e `@tailwindcss/vite` | 4.3.5 |
| `@types/react` | 19.3.4 |
| `@types/react-dom` | 19.3.0 |
| `@playwright/test` | 1.66.1 |
| `@axe-core/playwright` | 4.14.1 |
