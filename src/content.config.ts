import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One markdown file per project in src/content/projects/.
// The body of the file is the short description; everything else is frontmatter.
const row = z.object({
  label: z.string(),
  detail: z.string().optional(), // small grey text after the label
  value: z.string(), // what is shown on the right, e.g. "93% lower" or "99.9%"
  bar: z.number().min(0).max(100).optional(), // give every row a bar to draw a bar chart
  highlight: z.boolean().default(true), // false draws the bar in grey
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), // when it reached a result; newest is shown first
    meta: z.array(z.string()), // the small grey line under the title
    note: z.string().optional(), // a line after the description (credits, tools)
    links: z
      .array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().default(false) }))
      .default([]),
    table: z
      .object({
        title: z.string(),
        link: z.object({ label: z.string(), href: z.string() }).optional(),
        note: z.string().optional(),
        rows: z.array(row).min(1),
      })
      .optional(),
    draft: z.boolean().default(false), // true hides it from the site
  }),
});

export const collections = { projects };
