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

- `src/data/profile.js` holds the identity and public links. The owner’s portrait in `public/images/profile/` has a lightweight WebP copy. The clip path in `Portrait.astro` follows this particular portrait.
- `src/components/Work.astro` contains selected work and its artwork. The penguin comes from the [official TuxNest icon](https://tuxnest.pages.dev/assets/media/tuxnest-icon-transparent.png). The founder’s positioning appears in the homepage and product page copy. The product page distinguishes the extension, Desktop candidate and planned guided setup.
- `src/data/pages.json` contains the project archive, skills and research. Edit `src/data/journey.js` for the B.Tech timeline and `src/data/credentials.json` for credentials. `src/data/roadmap.json` holds 28 phases. `src/data/milestones.json` drives the career index at `/space/`. The original PDF lives under `public/resume/`.
- `src/data/repos.json` contains only public repository names, primary languages and push timestamps. Run `npm run sync:repos` to refresh it. When a proxy is required, Node 24 supports `NODE_USE_ENV_PROXY=1 npm run sync:repos`. The Pages workflow attempts a fresh snapshot before building and keeps the checked-in version if GitHub is unavailable.
- The homepage and lab show the five most recently pushed public projects. The work page lists the full snapshot in HTML with optional browser search. The browser checks GitHub near the section and then approximately every five minutes while the section is visible. GitHub updates can be delayed or rate limited. No token or sign-in is needed.

## Rendering and discovery

The portrait, fine-line engraving, section reveals and layered TuxNest diagram use CSS and SVG. Scroll-driven transforms progressively enhance the static layout. Reduced motion and the footer pause preference are supported. Inter and Newsreader are served locally through Fontsource. The light palette draws on [Radix Colors](https://www.radix-ui.com/colors), using Sand 12 for body type, Gold 3 for highlights and Sage 3 for section backgrounds.

Update `public/sitemap.xml` when adding canonical pages. The static checks compare it to rendered routes, parse JSON-LD and check links, preserved content and the public archive. Keep the custom domain in the Astro config, CNAME, legacy redirect files and robots.txt consistent. The old `/lomvren/` and duplicate roadmap route point to their canonical destinations. Search providers control indexing and ranking.
