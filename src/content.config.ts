import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const shape = z.enum(['landscape', 'poster', 'square', 'circle']);
const bilingual = z.object({ en: z.string(), 'pt-br': z.string() });

// Blog: one folder per language. Posts in different languages are independent;
// link translations by giving both files the same `translationKey`.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    translationKey: z.string().optional(),
    // 'pending' = a translation is planned (the banner says so). 'none' = no promise.
    translationStatus: z.enum(['pending', 'none']).default('none'),
    tags: z.array(z.string()).default([]),
    cover: shape.default('landscape'),
    draft: z.boolean().default(false),
  }),
});

// Work: one file per language per project. If the pt-br file has `translated: false`,
// the English body is shown with a notice, but title/summary/meta are still localized.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string().optional(),
    kind: z.enum(['design', 'code', 'data']),
    tags: z.array(z.string()).default([]),
    status: z.enum(['finished', 'ongoing', 'collection']).default('finished'),
    role: z.string().optional(),
    team: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    duration: z.string().optional(),
    cover: shape.default('landscape'),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    translated: z.boolean().default(true),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Show a link to the agency's side of the story (only renders if the agency URL is set).
    agencyNote: z.boolean().default(false),
  }),
});

// Resources: one JSON per item, bilingual fields. Leave `url` empty until you have the link.
const resources = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/resources' }),
  schema: z.object({
    type: z.enum(['figma', 'download', 'tool', 'game']),
    title: bilingual,
    description: bilingual,
    url: z.string().default(''),
    shape: shape.default('landscape'),
    tags: z.array(z.string()).default([]),
    license: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { blog, work, resources };
