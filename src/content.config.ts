// Defines which fields each type of content file can have.
// The build fails with the file and field name if something is missing, misspelled, or invalid.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const url = z.string().regex(/^(https:\/\/|mailto:|\/)/, 'Must start with https://, mailto:, or /');

const links = z
  .array(
    z.strictObject({
      label: z.string(),
      url,
      // Shows the icon instead of the label. Each name is a file in src/icons/.
      icon: z.enum(['github', 'linkedin', 'email']).optional(),
    }),
  )
  .default([]);

const profile = defineCollection({
  loader: glob({ pattern: 'profile.md', base: './src/content' }),
  schema: z.strictObject({
    name: z.string(),
    headline: z.string(),
    links,
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.strictObject({
    company: z.string(),
    website: url.optional(), // Makes the company name a link
    role: z.string(),
    location: z.string().optional(),
    start: z.date(),
    end: z.date().nullish(), // Leave out or blank to show "Present"
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.strictObject({
    title: z.string(),
    order: z.number(), // Lowest number is shown first
    technologies: z.array(z.string()).default([]),
    links,
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.strictObject({
    school: z.string(),
    degree: z.string(),
    start: z.date(),
    end: z.date().nullish(), // Leave out or blank to show "Present"
  }),
});

export const collections = { profile, experience, projects, education };
