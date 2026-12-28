# Romildo Advocacia

Site de quatro seções para o escritório de Romildo, no Recife. Endereço, OAB, contatos e áreas de atuação ainda são exemplos.
Enquanto isso, `noindex` no `index.html` mantém a página fora dos buscadores: remova ao publicar a versão final.

- `site/`: o que vai para o ar (branch `gh-pages`)
- `src/`: código da cena 3D, fotos originais e créditos (`src/raw/creditos-recife.json` e `src/raw/credits.json`)

Gerar o pacote:

    npm install
    npx esbuild src/app.js --bundle --minify --format=iife --loader:.jpg=dataurl --outfile=site/app.js

Atualizar o site no ar, depois do commit:

    git subtree push --prefix site origin gh-pages
