import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import matter from 'gray-matter';
import type { Loader } from 'astro/loaders';
import { admonitions, splitTitle } from './markdown';
import { slugify } from './slug';

const MORE = '<!-- more -->';
const asList = (v: unknown) => (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []);
const toDate = (v: unknown) => (v instanceof Date ? v : v && typeof v === 'object' && 'created' in v ? new Date((v as any).created) : new Date(String(v)));

// Reads docs/posts/*.md in the MkDocs Material format the authoring workflow already uses.
export function postsLoader(dir: string): Loader {
  return {
    name: 'mkdocs-posts',
    load: async ({ store, renderMarkdown, generateDigest, watcher, logger }) => {
      const sync = async () => {
        store.clear();
        for (const file of (await readdir(dir)).filter((f) => f.endsWith('.md')).sort()) {
          const raw = await readFile(join(dir, file), 'utf8');
          const { data, content } = matter(raw);
          if (data.draft) continue;
          const { title, body } = splitTitle(content);
          if (!title) { logger.warn(`${file}: no "# Title" line, skipped`); continue; }
          const slug = data.slug ? String(data.slug) : slugify(title);
          const [intro, rest] = body.includes(MORE) ? body.split(MORE, 2) : [body, undefined];
          const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
          const updated = data.date && typeof data.date === 'object' && 'updated' in data.date ? new Date(data.date.updated) : data.updated ? new Date(data.updated) : undefined;
          store.set({
            id: slug,
            digest: generateDigest(raw),
            filePath: join(dir, file),
            data: {
              title,
              description: data.description ? String(data.description).trim() : undefined,
              date: toDate(data.date),
              updated,
              categories: asList(data.categories),
              tags: asList(data.tags),
              series: data.series ? String(data.series) : undefined,
              comments: data.comments !== false,
              minutes: Math.max(1, Math.round(words / 220)),
              excerpt: rest === undefined ? undefined : (await renderMarkdown(admonitions(intro))).html,
            },
            rendered: await renderMarkdown(admonitions(body.replace(MORE, ''))),
          });
        }
      };
      await sync();
      watcher?.add(dir);
      watcher?.on('change', (p) => p.startsWith(dir) && sync());
    },
  };
}
