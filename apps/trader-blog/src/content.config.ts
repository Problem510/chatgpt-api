import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

import { CATEGORIES } from './consts';

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    /** โปรยสั้น ๆ ที่โชว์ในการ์ดและใน Google */
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(categorySlugs),
    tags: z.array(z.string()).default([]),
    /** พาธรูปปก เช่น /images/charts/ptt-2026-03.jpg */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** ตั้ง true เพื่อซ่อนบทความไว้ก่อน (ยังไม่พร้อมลง) */
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
