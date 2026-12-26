# Pendências para o dono

Nada daqui foi mudado na migração, porque depende de escolha ou de acesso do dono.

## Textos

- [ ] Trocar os parágrafos em "Lorem ipsum" no topo, na coleção e em "Porque escolher-nos?".
- [ ] "Porque escolher-nos?": o correto seria "Por que nos escolher?".
- [ ] "Wzard Dee": conferir se falta uma letra no nome do criador.
- [ ] "Ver Todos Coletores" e "Ver todos Coletores": escolher uma grafia só.
- [ ] "E-mail" no campo e "Email" no botão do contato: escolher uma grafia só.
- [ ] "Login", "Register" e "Items" estão em inglês.
- [ ] "Boletim de Notícias" aparece em duas colunas do rodapé.
- [ ] "autêntico e único criação digital", no rodapé, tem erro de concordância.
- [ ] O passo "Configure sua carteira" fala do OpenSea e de um ícone de carteira que não existe nesta página.
- [ ] O rodapé diz "Copyright 2022 safira" e a LICENSE diz 2023.

## Links e botões

- [ ] Os links do rodapé, os quatro ícones sociais, Política de Privacidade e Termos não têm destino e levam ao início da página.
- [ ] Login, Register e os dois botões de coletores não têm ação.
- [ ] "Vamos começar!" fala de um vídeo que não existe no projeto.
- [ ] O formulário de contato não envia nada. Falta escolher um serviço de envio; por enquanto ele avisa que é demonstração.

## Imagens

- [ ] O mapa veio do Pngtree: conferir se a licença permite usá-lo em um repositório público.
- [ ] As artes da coleção só existem em 193 px e aparecem ampliadas. Se houver originais maiores, basta trocar os arquivos em `src/assets`.

## Publicação

- [ ] O campo "homepage" do repositório no GitHub aponta para um endereço que responde 404. O que funciona é `https://landing-page-nft-three.vercel.app`.
- [ ] Depois de juntar na `main`, conferir o build do Vite na Vercel. Ele não foi testado lá.
- [ ] Depois de juntar na `main`, tirar de `vercel.json` a regra que desliga o deploy da branch `work/typescript`.
- [ ] Se quiser o GitHub Pages, ligar em Settings e disparar o workflow `pages`. Ele não foi testado.
- [ ] O workflow `ci` só roda na branch `work/typescript`. Para testar a `main`, incluí-la em `.github/workflows/ci.yml`.
