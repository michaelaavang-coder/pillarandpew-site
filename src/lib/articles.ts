import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => data.draft !== true);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function articleHref(article: Article): string {
  return `/articles/${article.id}.html`;
}

/** Format a content date without a timezone shift (YAML dates are UTC midnight). */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function canonicalPath(pathname: string): string {
  if (pathname === '/' || pathname === '') return '/index.html';
  if (pathname.endsWith('.html') || pathname.endsWith('.xml') || pathname.endsWith('.txt')) {
    return pathname;
  }
  const trimmed = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return `${trimmed}.html`;
}
