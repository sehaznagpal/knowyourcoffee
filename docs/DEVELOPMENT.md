# Development

A static, client-rendered app: Vite, React and TypeScript, with plain CSS. There is no back end.

The Excon font is loaded from the Fontshare API (see `index.html`), so it needs a network connection. Its licence does not allow the font file to be committed here.

## Commands

```bash
npm install
npm run dev          # local dev server
npm run build        # type check, then static output in dist/
npm run preview      # serve the built output
npm run format       # Prettier
npm run check-art    # size, viewBox and liquid mask offset for the art files
npm run pixeldiff    # build, then compare two screens with reference/*.png
```

`pixeldiff` and the favicon script use Playwright: run `npx playwright install chromium` once.

## URL switches

| URL                       | What it opens                                                      |
| ------------------------- | ------------------------------------------------------------------ |
| `/`                       | the café landing page                                              |
| `/?screen=gallery`        | straight into the gallery                                          |
| `/?test=1`                | straight into the testing room                                     |
| `/?compact=1`             | forces the phone landscape layout (combine with `?screen=gallery`) |
| `/?screen=table&static=1` | the earlier table design, at rest                                  |
| `/dev/character`          | the character rig beside the original drawing, with every pose     |

## Where things are

| Folder                    | Contents                                                                        |
| ------------------------- | ------------------------------------------------------------------------------- |
| `src/gallery/`            | the walkable gallery, cards, bag, testing room, walkthrough and phone controls  |
| `src/art/character/`      | the character: an SVG rig, its poses and animation                              |
| `src/audio/`              | background music and sound effects (the effects are synthesized in the browser) |
| `src/data/`, `src/logic/` | the drinks, quiz rules and saved progress                                       |
| `src/components/`         | the landing page, plus the earlier table design                                 |
| `art/`                    | SVG art imported by the app                                                     |
| `reference/`              | source drawing for the character and the screens used by the pixel diff         |
| `scripts/`                | the art pipeline and checks                                                     |

## The earlier table design

The first version showed the drinks on a long table. It is still reachable at `?screen=table` and is what the pixel diff checks. Some of its pieces (cups, liquid layers) are shared with the gallery.

## Art pipeline

- `node scripts/build-v2-rig.mjs` reads `reference/character/sehaz-v2.svg` and writes `src/art/character/v2shapes.ts`. Do not edit that file by hand.
- `node scripts/build-favicons.mjs` renders `public/favicon.svg` into the icon sizes, `favicon.ico` and the web manifest. It rewrites `public/site.webmanifest`, so check the diff (the manifest also carries a description and versioned icon links).
- `public/og-image.png` is the social preview image.

## Pixel diff

`npm run pixeldiff` compares the landing page and the table with `reference/landing.png` and `reference/table.png`. The table differs by about 0.1%. The landing differs by about 1%, because the character, sign text and credit line were added after the reference was drawn.

## Storage

Progress, seen cards, the tour position, the sound setting and the "walkthrough seen" flag are kept in `localStorage`. Every read and write is guarded, so private browsing works.

## Deploy

The app is hosted on Vercel (framework preset Vite, output `dist/`). `vercel.json` sends unknown paths to `index.html` while leaving `robots.txt`, `sitemap.xml`, icons, audio and the Search Console file alone. SEO tags are static in `index.html`.
