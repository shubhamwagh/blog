import { TOPICS } from '../config';
import { allPosts, categoryUrl, postUrl, seriesOf, topicsOf } from '../lib/posts';
import { SITE } from '../config';

export async function GET() {
  const posts = await allPosts();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const newest = (ps: typeof posts) => iso(ps.reduce((m, p) => (p.data.updated ?? p.data.date) > m ? (p.data.updated ?? p.data.date) : m, new Date(0)));
  const urls: [string, string][] = [
    ['/', newest(posts)], ['/archive/', newest(posts)], ['/series/', newest(posts)], ['/topics/', newest(posts)],
    ...posts.map((p) => [postUrl(p), iso(p.data.updated ?? p.data.date)] as [string, string]),
    ...seriesOf(posts).map((s) => [`/series/${s.slug}/`, newest(s.posts)] as [string, string]),
    ...TOPICS.map((t) => [t, posts.filter((p) => topicsOf(p).includes(t))] as const).filter(([, ps]) => ps.length).map(([t, ps]) => [`/topic/${t.slug}/`, newest(ps)] as [string, string]),
    ...[...new Set(posts.flatMap((p) => p.data.categories))].map((c) => [categoryUrl(c), newest(posts.filter((p) => p.data.categories.includes(c)))] as [string, string]),
    ...[...new Set(posts.map((p) => p.data.date.getUTCFullYear()))].map((y) => [`/archive/${y}/`, newest(posts.filter((p) => p.data.date.getUTCFullYear() === y))] as [string, string]),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${SITE.url}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
