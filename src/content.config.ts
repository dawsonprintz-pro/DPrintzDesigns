// This file describes what information each project has.
// You normally never need to touch it.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // Every folder inside src/content/projects that has an index.md is a project.
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.coerce.string(),
      location: z.string().optional(),
      type: z.string().optional(),
      status: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string().optional(),
      gallery: z
        .array(z.object({ image: image(), caption: z.string().optional() }))
        .optional()
        .default([]),
      featured: z.boolean().optional().default(false),
      order: z.number().optional().default(0),
      draft: z.boolean().optional().default(false),
    }),
});

export const collections = { projects };
