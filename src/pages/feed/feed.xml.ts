import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { visiblePosts, postUrl, describe } from '../../lib/posts';

// Same path as the old Eleventy metadata pointed at, so existing subscriptions keep working.
export const GET: APIRoute = async ({ site }) => {
  const posts = await visiblePosts();
  return rss({
    title: 'Kasper Bargsteen · Blog',
    description: 'Notes on software engineering, AI agents and building things.',
    site: site ?? 'https://bargsteen.com',
    items: posts.map((post) => ({
      title: post.data.title,
      link: postUrl(post),
      pubDate: post.data.date,
      description: describe(post),
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
};
