import { defineCollection, z } from 'astro:content';

const ventures = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    status: z.enum(['Idea', 'Prototype', 'Beta', 'Live']),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    problem: z.string(),
    thesis: z.string(),
    approach: z.array(z.string()).default([]),
    progress: z.array(z.string()).default([]),
    openQuestions: z.array(z.string()).default([]),
    contact: z.string().optional(),
  }),
});

export const collections = { ventures };
