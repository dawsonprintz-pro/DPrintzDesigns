// This file describes what information each work (project) has.
// You normally never need to touch it.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  // Every folder inside src/content/works that has an index.md is one work.
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/works',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      number: z.number(),
      title: z.string(),
      year: z.coerce.string(),
      date: z.string().optional(),
      location: z.string().optional(),
      type: z.string().optional(),
      course: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string().optional(),
      gallery: z
        .array(z.object({
          // Each item is one of: an image (JPG, PNG or GIF), an uploaded video file, or a YouTube / Vimeo link
          image: image().optional(),
          video: z.string().optional(),
          embed: z.string().optional(),
          caption: z.string().optional(),
        }))
        .optional()
        .default([]),
      featured: z.boolean().optional().default(false),
      draft: z.boolean().optional().default(false),
    }),
});

export const collections = { works };
