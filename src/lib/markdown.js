import slugify from "@sindresorhus/slugify";

export function contentSlug(text) {
  return slugify(text, { decamelize: false });
}

function textContent(node) {
  return node.type === "text"
    ? node.value
    : (node.children ?? []).map(textContent).join("");
}

export function preservePostMarkup() {
  return (tree) => {
    const headingIds = new Set();

    function visit(node) {
      if (node.type === "element" && /^h[1-6]$/.test(node.tagName)) {
        const base = contentSlug(textContent(node));
        if (base && !node.properties.id) {
          let id = base;
          for (let suffix = 2; headingIds.has(id); suffix++) {
            id = `${base}-${suffix}`;
          }
          node.properties.id = id;
        }
        if (node.properties.id) {
          headingIds.add(node.properties.id);
        }
      }

      if (node.type === "element" && node.tagName === "pre") {
        node.properties.tabIndex = 0;
      }

      node.children?.forEach(visit);
    }

    visit(tree);
  };
}
