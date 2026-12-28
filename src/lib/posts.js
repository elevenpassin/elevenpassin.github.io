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
  return `/tags/${contentSlug(tag)}/`;
}

export function postTags(posts) {
  return [...new Set(posts.toReversed().flatMap((post) => post.data.tags))];
}

export function dateAttribute(date) {
  return date.toISOString().slice(0, 10);
}

export function formatDate(date, format = "full") {
  return dateFormats[format].format(date);
}
