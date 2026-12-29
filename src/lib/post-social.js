import { postPath } from "./posts.js";

export const socialImageSize = { width: 1200, height: 630 };

export function postSocial(post, site) {
  const { title, date, tags, description } = post.data;

  return {
    title,
    description: description?.trim() || `Read “${title}” on Alice Kile’s blog.`,
    url: new URL(postPath(post), site).href,
    image: new URL(`/og/${post.id}.png`, site).href,
    imageAlt: `${title} by Alice Kile`,
    published: date.toISOString(),
    tags,
  };
}
