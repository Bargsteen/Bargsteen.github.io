import type { APIRoute } from 'astro';
import { visiblePosts, postUrl, describe } from '../lib/posts';
import { SITE, absolute } from '../lib/site';

// https://llmstxt.org: an H1, a blockquote summary, prose, then H2 sections of links.
export const GET: APIRoute = async () => {
  const posts = await visiblePosts();
  const body = `# ${SITE.name}

> ${SITE.name} (${SITE.alternateName}) is an AI engineer and co-founder of Uerstattelig.ai ("uerstattelig" is Danish for irreplaceable), a Danish company that helps people and businesses become irreplaceable in the age of AI. Uerstattelig.ai is his primary work; this site is his personal page and blog.

Kasper has automated other people's work since he was 17 and spent fifteen years in software. Most recently, at a finance company, his team automated every manual process they could find, their own craft included, and he made the code ready for AI agents; when the company needed fewer engineers, he and his team lost their jobs. He has been on both sides: the leader who had to deliver more with fewer people, and the one the decision landed on. With the philosopher Jakob Lovas he co-founded Uerstattelig.ai: talks, workshops and work with companies on using AI for what it is good at while cultivating what makes people irreplaceable. The site is in English; Uerstattelig.ai is in Danish.

Contact: ${SITE.email}

## Uerstattelig.ai

- [Uerstattelig.ai](${SITE.uerstattelig}): Kasper's company and the main place to find his work, talks and workshops (Danish).
- [Uerstattelig.ai diagnostic](${SITE.uerstattelig}/test): the diagnostic Kasper and Jakob wish they had had before AI took their jobs (Danish).

## Blog posts

${posts.map((p) => `- [${p.data.title}](${absolute(postUrl(p))}): ${describe(p, 200)}`).join('\n')}

## Elsewhere

- [Email](mailto:${SITE.email})
- [LinkedIn](${SITE.linkedin})
- [GitHub](${SITE.github})
- [RSS feed](${absolute('/feed/feed.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
