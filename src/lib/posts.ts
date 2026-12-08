import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS } from '../config';
import { slugify } from './slug';

export type Post = CollectionEntry<'posts'>;

export const allPosts = async () => (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
export const postUrl = (p: Post) => `/${p.id}/`;
export const categoryUrl = (c: string) => `/category/${slugify(c)}/`;
export const seriesSlug = (s: string) => slugify(s.replace(/\(.*?\)/g, '')).replace(/-+/g, '-').replace(/^-|-$/g, '');
export const topicsOf = (p: Post) => TOPICS.filter((t) => p.data.categories.some((c) => t.categories.includes(c)));

export function seriesOf(posts: Post[]) {
  const map = new Map<string, Post[]>();
  for (const p of posts) if (p.data.series) map.set(p.data.series, [...(map.get(p.data.series) ?? []), p]);
  return [...map].map(([name, eps]) => ({ name, slug: seriesSlug(name), posts: eps.sort((a, b) => +a.data.date - +b.data.date) }))
    .sort((a, b) => b.posts.length - a.posts.length);
}

export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('Sept', 'Sep');
