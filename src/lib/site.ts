/** Facts about the site and its author, in one place. */
export const SITE = {
  url: 'https://bargsteen.com',
  name: 'Kasper Bargsteen',
  alternateName: 'Kasper Dissing Bargsteen',
  ogImage: '/og.jpg',
  uerstattelig: 'https://uerstattelig.ai',
  linkedin: 'https://www.linkedin.com/in/bargsteen/',
  github: 'https://github.com/bargsteen',
  email: 'kasper@uerstattelig.ai',
} as const;

export const PERSON_ID = `${SITE.url}/#person`;

export const absolute = (path: string): string => new URL(path, SITE.url).href;

/** schema.org Person for Kasper; posts reference it by @id. */
export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  alternateName: SITE.alternateName,
  jobTitle: 'AI engineer',
  description: 'AI engineer and co-founder of Uerstattelig.ai.',
  url: `${SITE.url}/`,
  email: `mailto:${SITE.email}`,
  image: absolute('/img/forside/kasper-1400.jpg'),
  worksFor: { '@type': 'Organization', name: 'Uerstattelig.ai', url: SITE.uerstattelig },
  sameAs: [SITE.linkedin, SITE.github, SITE.uerstattelig],
});
