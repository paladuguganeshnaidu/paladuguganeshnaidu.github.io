# Paladugu Ganesh Naidu — engineering portfolio

Astro builds the static portfolio for [paladuguganeshnaidu.tech](https://paladuguganeshnaidu.tech/). GitHub Pages publishes the `dist` folder on pushes to `main`. The root HTML files belong to the original static site. Make changes in `src` and `public`.

## Run and verify

Use Node 22.12 or newer and the committed lockfile.

```sh
npm ci
npm run dev
npm run build
npm run check
npm run test:browser
npm run preview
```

The browser test uses Chrome by default. Set `CHROMIUM_PATH` to use a Chromium binary. It checks desktop and mobile layouts, menu and contact controls, motion preferences, filters, both TuxNest compute options, the public repository feed, legacy URLs, the academic timeline and the roadmap. Initial home response bodies have a 250,000 byte test budget before scrolling.

## Editing

- `src/data/profile.js` holds the identity and public links. The owner's portrait in `public/images/profile/` has a lightweight WebP copy. The clip path in `FlipPortrait.astro` follows this particular portrait.
- `src/data/portfolio.js` contains the project catalogue, featured selection, skills and highlights. Each project with a `/work/` path gets a static case study. Add its URL to `public/sitemap.xml`. The project artwork in `ShowcaseThumb.astro` uses inline SVG and the [official TuxNest icon](https://tuxnest.pages.dev/assets/media/tuxnest-icon-transparent.png).
- `src/pages/tuxnest.astro` links to the VS Code and Microsoft Store listings, the separate GitHub preview, the SSH sizing guide and the Linux roadmap.
- Edit `src/data/journey.js` for the B.Tech timeline and `src/data/credentials.json` for credentials. `src/data/roadmap.json` holds 28 phases. `src/data/milestones.json` drives the career index at `/space/`. The inline résumé lives in `src/pages/resume.astro`. The original PDF lives under `public/resume/`.
- `src/data/repos.json` contains only public repository names, primary languages and push timestamps. Run `npm run sync:repos` to refresh it. When a proxy is required, Node 24 supports `NODE_USE_ENV_PROXY=1 npm run sync:repos`. The Pages workflow attempts a fresh snapshot before building and keeps the checked-in version if GitHub is unavailable.
- The homepage and lab show the five most recently pushed public projects. The work page lists the full snapshot in HTML with optional browser search. The browser checks GitHub near the section and then approximately every five minutes while the section is visible. GitHub updates can be delayed or rate limited. No token or sign-in is needed.

## Rendering and discovery

The site serves Archivo locally through Fontsource. The homepage shows selected case studies, experience, skills, recent public repositories, research and contact options. The contact form opens the visitor's email app. No submission service is required. Reduced motion and the footer pause preference are supported.

Update `public/sitemap.xml` when adding canonical pages. The static checks compare it to rendered routes, parse JSON-LD and check links, preserved content and the public archive. Keep the custom domain in the Astro config, CNAME, legacy redirect files and robots.txt consistent. The old `/lomvren/` and duplicate roadmap route point to their canonical destinations. Search providers control indexing and ranking.
