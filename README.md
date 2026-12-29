personal website.
That's right

Use Node 24 and Yarn 4 to work on the site.

```sh
corepack enable
yarn install --immutable
yarn dev
```

Posts are Markdown files in `src/content/blog/`. Add `draft: true` to show a post only in the dev server.

Posts get an edge-to-edge CSS header behind the title, date, and tags by default. Its motif, scale, and focal point are generated from the post slug. To use a featured image, put the image next to the Markdown file and add this frontmatter.

```yaml
featuredImage:
  src: ./cover.png
  alt: A description of the image
```

Each post gets a canonical URL, Open Graph and Twitter Card metadata, and a 1200 × 630 PNG rendered by Astro at build time under `/og/`. The share controls use the same canonical URL.

Run `yarn build` to generate `dist/` and `yarn preview` to serve that build locally.

The GitHub Pages workflow builds pull requests and publishes `dist/` from `main`. In the repository's Pages settings, choose GitHub Actions as the publishing source and set `alicekile.dev` as the custom domain.

## Design system

Start new pages with [SiteLayout](src/layouts/SiteLayout.astro) for the responsive header, footer, and theme. Use [PageHeading](src/components/PageHeading.astro) for page titles, optional descriptions, and back links. [ActionLink](src/components/ActionLink.astro) styles navigation links as primary or secondary calls to action. [PostPreviews](src/components/PostPreviews.astro) renders post summaries, and [PostArchive](src/components/PostArchive.astro) groups them by year.

- [Base tokens](public/styles/tokens/base.css) define the raw palette, type and spacing scales, and dimensions. Edit this layer to adjust a value everywhere it is used.
- [Functional tokens](public/styles/tokens/functional.css) assign base values to roles such as page background, text, links, and focus rings. This layer holds the light and dark theme mappings. Use its `--site-*` tokens in component styles. For example, to change only the dark-mode link color, remap `--site-link` in the dark theme.

[Shared styles](public/styles/site.css) use the functional tokens for the page shell, link states, and panels.

[Shared patterns](public/styles/patterns.css) use the active theme's colors. Archive pages can use a `grid` or `dots` pattern on `PageHeading`.

The homepage shows the action links, Writings and Tags show the archive and panel patterns, and the deployment article shows the responsive table of contents.

The footer links to [Asset credits](src/pages/credits.astro), which documents the sources, licenses, and display adaptations for the site's icons, patterns, and display font. The original Kenney license is in [public/img/kenney-game-icons](public/img/kenney-game-icons/), the floral tile attribution is in [public/img/patterns](public/img/patterns/), and the PatternCraft MIT notice is in [public/licenses](public/licenses/).
