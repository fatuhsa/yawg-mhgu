import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    docTitle: z.string(),
    weapon: z.string(),
    weaponSlug: z.string(),
    abbr: z.string(),
    category: z.enum(['Blademaster', 'Gunner', 'Prowler']),
    weaponOrder: z.number(),
    section: z.enum(['overview', 'styles', 'arts', 'builds']),
    sectionLabel: z.string(),
    sectionOrder: z.number(),
    locale: z.enum(['en', 'id', 'es']),
    pages: z.number(),
    summary: z.string(),
    styles: z.array(z.string()),
    sourceRepo: z.string().url(),
    isMod: z.boolean().optional().default(false),
  }),
});

export const collections = { guides };
