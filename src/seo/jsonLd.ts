import type { Messages } from '../i18n/messages.ts';

import { CONTACT } from '../ui/contact/constants.ts';

const SCHEMA = 'https://schema.org/';

const GITHUB = CONTACT.github;
const LINKEDIN = CONTACT.linkedin;
const INSTAGRAM = CONTACT.instagram;
const EMAIL = CONTACT.email;

const PERSON = {
  '@type': 'Person',
  name: 'Yuri Farias',
  alternateName: 'Deus da Programação',
  url: 'https://yurito.pro/',
  sameAs: [GITHUB, LINKEDIN, INSTAGRAM],
  email: `mailto:${EMAIL}`,
} as const;

const GRAPH = (meta: Messages['meta'], url: string): readonly unknown[] => [
  { ...PERSON },
  {
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    inLanguage: meta.ogLocale,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'yurito.pro',
      url: 'https://yurito.pro/',
    },
    about: { '@id': `${SCHEMA}Person` },
  },
];

export const jsonLdScript = (meta: Messages['meta'], url: string): string => {
  const graph = GRAPH(meta, url);
  const json = JSON.stringify({ '@context': SCHEMA, '@graph': graph });
  return `<script type="application/ld+json">${json}</script>`;
};
