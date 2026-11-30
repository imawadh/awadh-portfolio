/**
 * Long-form case study notes, one MDX file per project slug in src/content/work/.
 * The structured template (context, problem, built, results, stack, links) lives in
 * src/data/projects.ts; these files hold the optional "How it works" deep dive.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/work' }),
  schema: z.object({
    heading: z.string().default('How it works'),
  }),
});

export const collections = { work };
