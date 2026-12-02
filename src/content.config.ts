import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.enum(['Kin', 'William Corbin']).default('Kin'),
    category: z.enum(['lead', 'breaking', 'signal', 'take', 'field']).default('lead'),
    heroImage: z.string().optional(),
  }),
});

export const collections = { blog };


