import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Shown on the essay and in cards. Falls back to a formatted `date`. */
    dateLabel: z.string().optional(),
    cardDate: z.string().optional(),
    category: z.enum(['philosophy', 'culture', 'mysticism', 'tradition']),
    excerpt: z.string(),
    readTime: z.string(),
    featured: z.boolean().default(false),
    commentsEnabled: z.boolean().default(false),
    /** Accepted so older essays still build. Never rendered or emitted. */
    author: z.string().optional(),
    subtitle: z.string().optional(),
    /** Feather icon name for cards. */
    icon: z.string().default('book-open'),
    /** Short label on category cards, e.g. "Philosophy" or "Tradition". */
    badge: z.string().optional(),
    keywords: z.string().optional(),
    /** Optional Open Graph / X image. Falls back to the generated `/social/<slug>-og.png`. */
    socialImage: z.string().optional(),
    /** Optional share description. Falls back to `excerpt`. */
    socialDescription: z.string().optional(),
    /** Extra meta chip, e.g. "21 citations". */
    metaNote: z.string().optional(),
    /** Stripe Payment Link for this essay. Overrides the site-wide link. */
    paymentLink: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
