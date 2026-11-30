import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  publishedAt: z.string(),
  updatedAt: z.string(),
  author: z.string().default('机场圈编辑部'),
  verificationStatus: z.string().default('编辑核验'),
  canonicalPath: z.string().optional(),
  draft: z.boolean().default(false),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional()
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
    schema: baseSchema
  }),
  reviews: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
    schema: baseSchema.extend({
      brandId: z.string(),
      displayRank: z.number()
    })
  }),
  guides: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
    schema: baseSchema
  }),
  news: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/news' }),
    schema: baseSchema.extend({
      sourceNote: z.string().default('本站核验记录')
    })
  })
};
