import { dateAttribute, getPosts, postPath } from "../lib/posts.js";
import { escapeXml } from "../lib/xml.js";

export async function GET({ site }) {
  const posts = await getPosts({ includeDrafts: false });
  const pages = ["/", "/blog/", "/links/", "/tags/", "/credits/", "/beepbox/", "/feed/feed.xml"];
  const entries = [
    ...pages.map((path) => ({ path })),
    ...posts.map((post) => ({ path: postPath(post), date: dateAttribute(post.data.date) })),
  ];

  const urls = entries.map(({ path, date }) => `
  <url>
    <loc>${escapeXml(new URL(path, site))}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ""}
  </url>`);

  const sitemap = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}
</urlset>
`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
