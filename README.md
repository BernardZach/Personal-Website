# zachbernard.com

Personal portfolio site, built with React, TypeScript, and Vite and deployed on Vercel.

- **Portfolio** (`index.html` → `src/app/`): a single-page React app. All copy lives in `src/app/content.ts`, so content updates don't touch layout code.
- **Blog** (`blog/`, `blog-post1/`): standalone pages that share `src/scripts/components.js` and `src/styles/main.css`.
- **Indie site** (`personal/`): a separate retro-styled site with its own workflow. See `personal/README.md`.

## Develop

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

## Deploy

Pushing to `main` deploys to production through Vercel's Git integration. Other branches get preview URLs.

## Credits

The hero planet is the "Ringed Gas Giant" piece from [ascii-magic-art](https://www.ascii-magic.com/ascii) (MIT License, Copyright (c) 2026 ASCII Magic), recoloured and rendered as halftone dots.
