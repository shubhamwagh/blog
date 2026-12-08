import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { postsLoader } from './lib/posts-loader';

const posts = defineCollection({
  loader: postsLoader('docs/posts'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    updated: z.date().optional(),
    categories: z.array(z.string()),
    tags: z.array(z.string()),
    series: z.string().optional(),
    comments: z.boolean(),
    minutes: z.number(),
    excerpt: z.string().optional(),
  }),
});

export const collections = { posts };
