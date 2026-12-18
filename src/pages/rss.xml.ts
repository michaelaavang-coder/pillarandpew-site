import rss from '@astrojs/rss';
import { site } from '../config';
import { articleHref, getArticles } from '../lib/articles';

export async function GET(context: { site: string | URL }) {
  const articles = await getArticles();
  return rss({
    title: 'Pillar & Pew',
    description: site.description,
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.date,
      description: article.data.excerpt,
      link: articleHref(article),
      categories: [article.data.category],
    })),
  });
}
