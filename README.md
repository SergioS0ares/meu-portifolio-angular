# Portfólio

Portfólio do Sérgio Soares, feito em Angular 22. Página única, em português e inglês, com experiência, projetos (com capa de cada um), projetos da faculdade e conhecimentos.

No ar: https://sergios0ares.github.io/meu-portifolio-angular/

## Rodar localmente

Precisa do Node 24.15 ou mais novo.

```bash
cd Portifolio/portifolio
npm install
npx ng serve
```

## Onde mexer

- Textos, experiência, projetos e conhecimentos: `Portifolio/portifolio/src/app/dados.ts`
- Capas dos projetos: `Portifolio/portifolio/public/projetos/` (640x360)
- Cores: variáveis no topo de `Portifolio/portifolio/src/styles.scss`

## Publicar

```bash
cd Portifolio/portifolio
npx ng build --base-href /meu-portifolio-angular/ --output-path dist-pages
```

O conteúdo de `dist-pages/browser` vai para a raiz da branch `gh-pages`, que é a fonte do GitHub Pages.
