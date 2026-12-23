# vyshnevsky.com

Portfolio of Oleksandr Vyshnevskyi, Frontend Developer.

**Live:** [vyshnevsky-v2-mu.vercel.app](https://vyshnevsky-v2-mu.vercel.app)

Next.js 16, React 19, TypeScript, GSAP, Lenis, WebGL2. English and Polish, statically generated.

## What is inside

- **Hero lens.** A liquid lens over the portrait, written as a raw WebGL2 fragment shader without Three.js. It refracts the photo and the name in real time and follows the cursor, or drifts on its own on touch screens.
- **Project ribbon.** Scroll-driven cards on a bending mesh with their own vertex and fragment shaders. The ribbon loops, reacts to scroll speed and can be dragged.
- **Page transitions.** A shader portal opens from a project link into its page.
- **Project filters.** Filter by stack and type, with the state kept in the URL, so a filtered list can be shared as a link. Rows animate into place.
- **Two languages without a library.** Shared views for `/` and `/pl`, typed dictionaries, localized metadata and sitemap.
- **Care for every visitor.** Keyboard navigation, screen reader labels, reduced motion support, and a plain fallback when WebGL is not available.
- **Screenshots from code.** Project screenshots are captured by a Playwright script with recipes for each site.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```
