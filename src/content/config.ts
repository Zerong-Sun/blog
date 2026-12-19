import { defineCollection, z } from 'astro:content';

const categories = ['trips', 'cooking', 'essay', 'academic'] as const;

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    titleEn: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    descriptionZh: z.string().optional(),
    descriptionEn: z.string().optional(),
    image: z.string().optional(),
    location: z.string().optional(),
    category: z.enum(categories).optional(),
    series: z.string().optional(),
    tocDepth: z.number().int().min(2).max(3).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { notes };
export { categories };
