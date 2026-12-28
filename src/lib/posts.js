import { getCollection } from "astro:content";
import { contentSlug } from "./markdown.js";

const dateFormats = {
  full: new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "2-digit",
  }),
  month: new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
  }),
};

export async function getPosts({ includeDrafts = import.meta.env.DEV } = {}) {
  const posts = await getCollection("posts", ({ data }) => includeDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date - a.data.date || a.id.localeCompare(b.id));
}

export function postPath(post) {
  return `/blog/${post.id}/`;
}

export function tagPath(tag) {
  const slug = contentSlug(tag);
  if (!slug) {
    throw new Error(`Tag ${JSON.stringify(tag)} must contain a character that can form a URL slug.`);
  }
  return `/tags/${slug}/`;
}

export function postTags(posts) {
  const tagsByPath = new Map();

  for (const tag of posts.toReversed().flatMap((post) => post.data.tags)) {
    const path = tagPath(tag);
    const existing = tagsByPath.get(path);
    if (existing !== undefined && existing !== tag) {
      throw new Error(`Tags ${JSON.stringify(existing)} and ${JSON.stringify(tag)} both use ${path}. Use a single spelling or rename one tag.`);
    }
    tagsByPath.set(path, tag);
  }

  return [...tagsByPath.values()];
}

export function dateAttribute(date) {
  return date.toISOString().slice(0, 10);
}

export function formatDate(date, format = "full") {
  return dateFormats[format].format(date);
}
