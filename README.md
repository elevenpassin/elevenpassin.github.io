personal website.
That's right

Use Node 24 and Yarn 4 to work on the site.

```sh
corepack enable
yarn install --immutable
yarn dev
```

Posts are Markdown files in `src/content/blog/`. Add `draft: true` to show a post only in the dev server.

Run `yarn build` to generate `dist/` and `yarn preview` to serve that build locally.

The GitHub Pages workflow builds pull requests and publishes `dist/` from `main`. In the repository's Pages settings, choose GitHub Actions as the publishing source and set `alicekile.dev` as the custom domain.
