import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import Prism from "prismjs";
import "prismjs/components/prism-diff.js";
import "prismjs/plugins/diff-highlight/prism-diff-highlight.js";
import { preservePostMarkup } from "./src/lib/markdown.js";

Prism.languages["diff-js"] = Prism.languages.diff;

export default defineConfig({
  site: "https://alicekile.dev",
  trailingSlash: "always",
  compressHTML: true,
  markdown: {
    syntaxHighlight: "prism",
    processor: unified({
      smartypants: false,
      rehypePlugins: [preservePostMarkup],
    }),
  },
});
