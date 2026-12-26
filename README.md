# Landing Page NFT

Página de demonstração de um mercado de NFTs, em uma tela só: topo, criadores em destaque, última coleção, motivos para escolher, passos para criar e vender, contato e rodapé.

**[Ver a página no ar](https://landing-page-nft-three.vercel.app/)**

![Página inteira em 1440 px de largura](docs/tela.webp)

## Tecnologias

- React 19 e TypeScript em modo estrito
- Tailwind CSS 4, com cores, fontes e tamanhos em `src/index.css`
- Vite 8
- Playwright e axe para os testes de tela

## Rodar no computador

Precisa do Node.js 24, a mesma versão usada no GitHub Actions.

```bash
git clone https://github.com/edsuuu/landing-page-nft.git
cd landing-page-nft
npm install
npm run dev
```

## Gerar o build

```bash
npm run build
npm run preview
```

O primeiro comando confere os tipos e grava a página em `build/`, com menos de 1 MB. O segundo abre esse build para conferência. Os caminhos são relativos, então o mesmo build funciona na raiz de um domínio ou em uma subpasta.

## Testar

Os testes abrem o build no Chromium, no Firefox e no WebKit, em larguras de 320 a 1920 px. Eles conferem rolagem lateral, contraste, teclado, área de toque, formulário e movimento reduzido.

```bash
npx playwright install
npm run build
npm test
```

As fotos de cada largura ficam em `test-results/fotos`. No GitHub, o workflow `ci` faz o mesmo e guarda as fotos como artefato.

## Publicar no GitHub Pages

1. Em **Settings > Pages**, escolha **GitHub Actions** como origem.
2. Em **Actions**, abra o workflow **pages** e clique em **Run workflow**.

O workflow só roda por esse disparo manual, e o botão aparece depois que o arquivo dele está na `main`.

## Documentação

- [Decisões](docs/decisoes.md)
- [Pendências](docs/pendencias.md)
- [Plano da migração](docs/plano.md)

## Licença

[MIT](LICENSE)
