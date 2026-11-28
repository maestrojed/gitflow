import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
  schema: z.object({
    title: z.string(),
    /** Search-result title (≤ 60 chars). Defaults to title. */
    seoTitle: z.string().optional(),
    description: z.string(),
    /** Search-result snippet (120–160 chars). Defaults to description. */
    seoDescription: z.string().optional(),
    published: z.coerce.date().optional(),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    order: z.number(),
    minutes: z.number(),
    updated: z.coerce.date(),
  }),
});

export const collections = { tutorials };
