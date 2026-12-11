# Portfólio

Portfólio do Sérgio Soares, feito em Angular 22. Página única, em português e inglês.

No ar: https://sergios0ares.github.io/meu-portifolio-angular/

## Rodar localmente

Precisa do Node 24.15 ou mais novo.

```bash
npm install
npx ng serve
```

## Onde mexer

- Textos, experiência, projetos e conhecimentos: `src/app/dados.ts`
- Capas dos projetos: `public/projetos/` (640x360)
- Cores: variáveis no topo de `src/styles.scss`

## Publicar

```bash
npx ng build --base-href /meu-portifolio-angular/ --output-path dist-pages
```

O conteúdo de `dist-pages/browser` vai para a raiz da branch `gh-pages`.
