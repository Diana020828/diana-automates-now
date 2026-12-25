# Diana Pinzon | Portfolio

Site of Diana Pinzon, marketing and sales automation. Published at https://portfoliodiana.netlify.app in Spanish (default) and English.

## Stack

React 18, TypeScript, Vite and plain CSS. No UI kit or animation library. After each build, `scripts/prerender.mjs` writes the real content of every route into the HTML, so search engines and AI assistants can read it without JavaScript.

## Development

```sh
npm install
npm run dev
npm run lint
npm run build
```

Node 24 or later: the prerender imports the TypeScript copy directly.

## Where to edit

| Content | File |
|---|---|
| All copy, Spanish and English | `src/lib/translations.ts` |
| Links and resumes | `src/lib/links.ts`, `public/cv-update-*.pdf` |
| Case screenshots | `src/pages/Projects.tsx`, `src/assets/` |
| Visual rules and tokens | `design.md`, `src/index.css` |
| Open Graph images | `assets/og/og-image.template.svg`, then `npm run og:generate` |
| Favicons | `scripts/generate-favicon.py` |
| Structured data | `index.html`, `scripts/prerender.mjs` |
| Machine-readable profile | `public/llms.txt` |

Pushing to `main` deploys to Netlify.

## License

Private and proprietary to Diana Pinzon.
