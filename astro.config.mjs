import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import { highlightDiffFences } from "./src/lib/diff-highlight.js";
import { preservePostMarkup } from "./src/lib/markdown.js";

export default defineConfig({
  site: "https://alicekile.dev",
  trailingSlash: "always",
  compressHTML: true,
  markdown: {
    syntaxHighlight: "prism",
    processor: unified({
      smartypants: false,
      remarkPlugins: [highlightDiffFences],
      rehypePlugins: [preservePostMarkup],
    }),
  },
});
