# Aresta

Site de quatro seções para um escritório de advocacia fictício. Nome, endereço, OAB e contatos são exemplos.

- `site/`: o que vai para o ar (branch `gh-pages`)
- `src/`: código da cena 3D, fotos originais e créditos (`src/raw/credits.json`)

Gerar o pacote:

    npm install
    npx esbuild src/app.js --bundle --minify --format=iife --loader:.jpg=dataurl --outfile=site/app.js

Atualizar o site no ar, depois do commit:

    git subtree push --prefix site origin gh-pages
