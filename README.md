# vyshnevsky.com

Portfolio of Oleksandr Vyshnevskyi, Frontend Developer. English at `/`, Polish at `/pl`.

Built with Next.js, TypeScript, GSAP, Lenis and plain WebGL2.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`NEXT_PUBLIC_CONTACT_EMAIL` is the address shown on the contact page.

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Adding a project

1. Put the pictures in `public/media/<slug>/`: `cover.webp` (16:9), optional `cover.mp4`, and the screenshots.
2. Copy a file in `src/content/projects/` to `<slug>.ts` and fill in the texts in both languages.
3. Add it to the list in `src/content/projects/index.ts`. A project with `featured` set appears on the ribbon on the home page.

The project page, its social image, the sitemap entry and both language versions are generated from that file.

## Where things are

- `src/content` texts in both languages, projects and reviews
- `src/views` pages shared by both languages; `src/app/(en)` and `src/app/(pl)` only route to them
- `src/webgl` hero lens, project ribbon, page portal, screenshot loupe
- `src/effects` smooth scroll, page transitions, link strings, section edges, row previews
- `src/styles/tokens.css` colours, type scale, spacing
