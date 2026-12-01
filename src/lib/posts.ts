import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/**
 * The 2017 hitchhiking travelogue. Still served at its old URLs, but kept out of the
 * blog index, feed, sitemap and search engines; only the unlinked /arkiv/ lists it.
 */
export const isMisadventure = (post: Post): boolean => post.id.startsWith('misadventures-');

const newestFirst = (a: Post, b: Post): number => b.data.date.valueOf() - a.data.date.valueOf();

/** Every post that gets a page: drafts are never built. */
export async function publishedPosts(): Promise<Post[]> {
  return (await getCollection('posts', (p) => !p.data.draft)).sort(newestFirst);
}

/** Posts shown on the blog index, in the feed, sitemap and llms.txt. */
export async function visiblePosts(): Promise<Post[]> {
  return (await publishedPosts()).filter((p) => !isMisadventure(p));
}

export const postUrl = (post: Post): string => `/posts/${post.id}/`;

const TAG_NAMES: Record<string, string> = {
  ai: 'AI',
  fsharp: 'F#',
  dotnet: '.NET',
  ux: 'UX',
  ui: 'UI',
  'software-engineering': 'Software engineering',
  'web-dev': 'Web dev',
  gamedev: 'Game dev',
};

/** Tags are written inconsistently in front matter ("AI", "ai"); normalise and dedupe for display. */
export function tagsOf(post: Post): string[] {
  const seen = new Set(post.data.tags.map((t) => t.toLowerCase()));
  return [...seen].map((t) => TAG_NAMES[t] ?? t.charAt(0).toUpperCase() + t.slice(1));
}

/** One-line description: front matter if present, else the subtitle, else the first prose of the body. */
export function describe(post: Post, max = 160): string {
  const explicit = post.data.description ?? post.data.subtitle;
  if (explicit) return explicit;
  const text = (post.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<iframe[\s\S]*?<\/iframe>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#+ .*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:!?-]+$/, '')}…`;
}

export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);

export const displayDate = (d: Date): string =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const tagKeys = (post: Post): Set<string> => new Set(post.data.tags.map((t) => t.toLowerCase()));

/**
 * Up to `limit` posts to read next, ported from the old site's `relatedPosts` filter: the posts
 * sharing the most tags with `current`, newest first on ties. Visible posts pad with the newest
 * visible posts so the row is never thin (and never empty). Misadventures and visible posts live
 * in separate worlds: neither ever links into the other, so the travelogue stays out of the blog's
 * link graph. `candidates` is every published post; the function is pure.
 */
export function relatedPosts(current: Post, candidates: readonly Post[], limit = 3): Post[] {
  const hidden = isMisadventure(current);
  const pool = candidates.filter((p) => p.id !== current.id && isMisadventure(p) === hidden).sort(newestFirst);
  const mine = tagKeys(current);
  const overlap = (p: Post): number => [...tagKeys(p)].filter((t) => mine.has(t)).length;
  const scored = pool
    .map((post) => ({ post, shared: overlap(post) }))
    .filter((s) => s.shared > 0)
    .sort((a, b) => b.shared - a.shared || newestFirst(a.post, b.post))
    .map((s) => s.post)
    .slice(0, limit);
  if (hidden) return scored;
  const padding = pool.filter((p) => !scored.includes(p)).slice(0, limit - scored.length);
  return [...scored, ...padding];
}
