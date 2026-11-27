import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    // Optional social-preview image; replaces the generated card from
    // src/pages/og/ and is cropped to 1200×630 at build time.
    ogImage: image().optional(),
    ogImageAlt: z.string().optional(),
    substackUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // Optional display title for the bento tiles on the home and /projects
        // pages (e.g. "AI agent builder hub" for WaySpace); the project page
        // itself always uses `title`.
        tileTitle: z.string().optional(),
        role: z.string(),
        org: z.string(),
        domain: z.string(),
        summary: z.string(),
        tile: z.enum(['image', 'logo', 'text']),
        image: image().optional(),
        // Optional artwork behind a logo tile's mark; the logo stays on top.
        background: image().optional(),
        span: z.enum(['sm', 'md', 'lg', 'xl']).default('sm'),
        // Swings the tile logo like a pendulum shortly after the page loads.
        // Only meaningful for a mark whose pivot matches the one in BentoTile.
        logoSwing: z.boolean().default(false),
        // Filenames in src/assets/logos, shown as a row under the page title.
        logos: z.array(z.string()).optional(),
        links: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
        featured: z.boolean().default(false),
        order: z.number(),
        // Drafts are hidden everywhere: the bento grid, their own page, and
        // the machine-readable exports (llms.txt, cv.txt).
        draft: z.boolean().default(false),
      })
      .superRefine((val, ctx) => {
        if ((val.tile === 'image' || val.tile === 'logo') && !val.image) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `tile "${val.tile}" requires an image`,
          });
        }
      }),
});

export const collections = { posts, projects };
