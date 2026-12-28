import Prism from "prismjs";
import loadLanguages from "prismjs/components/index.js";
import "prismjs/components/prism-diff.js";
import "prismjs/plugins/diff-highlight/prism-diff-highlight.js";

export function highlightDiffFences() {
  return (tree) => {
    function visit(node) {
      if (node.type !== "code") {
        node.children?.forEach(visit);
        return;
      }

      const language = /^diff-([\w-]+)$/.exec(node.lang ?? "")?.[1];
      if (!language) {
        return;
      }

      if (!Prism.languages[language]) {
        loadLanguages([language]);
      }

      const code = node.value ? `${node.value}\n` : "";
      const diffLanguage = `diff-${language}`;
      const html = Prism.highlight(code, Prism.languages.diff, diffLanguage);

      // Emit the highlighted block before Astro's highlighter processes the regular fences.
      node.type = "html";
      node.value = `<pre class="language-${diffLanguage}" data-language="${diffLanguage}" tabindex="0"><code class="language-${diffLanguage}">${html}</code></pre>`;
    }

    visit(tree);
  };
}
