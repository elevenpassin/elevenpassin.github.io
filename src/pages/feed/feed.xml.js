import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { render } from "astro:content";
import { parseFragment, serialize } from "parse5";
import parseSrcset from "parse-srcset";
import { getPosts, postPath } from "../../lib/posts.js";
import { escapeXml } from "../../lib/xml.js";

function absoluteSrcset(value, base) {
  return parseSrcset(value).map(({ url, w: width, h: height, d: density }) => [
    new URL(url, base).href,
    width === undefined ? null : `${width}w`,
    height === undefined ? null : `${height}h`,
    density === undefined ? null : `${density}x`,
  ].filter(Boolean).join(" ")).join(", ");
}

function absoluteLinks(html, base) {
  const fragment = parseFragment(html);

  function visit(node) {
    for (const attribute of node.attrs ?? []) {
      if (attribute.name === "href" || attribute.name === "src") {
        attribute.value = new URL(attribute.value, base).href;
      } else if (attribute.name === "srcset") {
        attribute.value = absoluteSrcset(attribute.value, base);
      }
    }

    node.childNodes?.forEach(visit);
  }

  visit(fragment);
  return serialize(fragment);
}

function atomDate(date) {
  return date.toISOString().replace(".000Z", "Z");
}

export async function GET({ site }) {
  const posts = (await getPosts({ includeDrafts: false })).slice(0, 10);
  // Rendering through Astro resolves optimized images in Markdown content.
  const container = await AstroContainer.create();
  const entries = await Promise.all(posts.map(async (post) => {
    const url = new URL(postPath(post), site);
    const { Content } = await render(post);
    const html = await container.renderToString(Content, { request: new Request(url) });

    return `
  <entry>
    <title>${escapeXml(post.data.title)}</title>
    <link href="${escapeXml(url)}" />
    <updated>${atomDate(post.data.date)}</updated>
    <id>${escapeXml(url)}</id>
    <content type="html">${escapeXml(absoluteLinks(html, url))}</content>
  </entry>`;
  }));

  const feed = `<?xml version="1.0" encoding="utf-8"?>
<?xml-stylesheet href="pretty-atom-feed.xsl" type="text/xsl"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <title>Alice Kile&#39;s Blog</title>
  <subtitle>Alice&#39;s web log</subtitle>
  <link href="${escapeXml(new URL("/feed/feed.xml", site))}" rel="self" />
  <link href="${escapeXml(site)}" />
  <updated>${posts.length ? atomDate(posts[0].data.date) : "1970-01-01T00:00:00Z"}</updated>
  <id>${escapeXml(site)}</id>
  <author>
    <name>Alice Kile</name>
  </author>${entries.join("")}
</feed>
`;

  return new Response(feed, {
    headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
  });
}
