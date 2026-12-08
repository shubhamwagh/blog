import rss from '@astrojs/rss';
import { SITE } from '../config';
import { allPosts, postUrl } from './posts';

export const feed = async () =>
  rss({
    title: SITE.name,
    description: SITE.tagline,
    site: SITE.url,
    trailingSlash: true,
    items: (await allPosts()).map((p) => ({
      title: p.data.title, link: postUrl(p), pubDate: p.data.date,
      description: p.data.description, categories: p.data.categories,
    })),
  });
