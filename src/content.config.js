import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().optional(),
    topics: z.array(z.string()).optional(),
    featuredImage: z.object({ src: image(), alt: z.string() }).optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z
      .union([z.string(), z.array(z.string())])
      .default([])
      .transform((tags) => [tags].flat().filter((tag) => tag !== "posts" && tag !== "all")),
  }),
});

export const collections = { posts };
