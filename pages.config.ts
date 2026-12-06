import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import type { Plugin } from 'vite';

import { jsonLdScript } from './src/seo/jsonLd.ts';

import { en } from './src/i18n/en.ts';
import { ptBR } from './src/i18n/pt-BR.ts';

const SITE = 'https://yurito.pro';

const PAGES = [
  { lang: 'pt-BR', path: '/', image: '/og/og-pt-BR.jpg', meta: ptBR.meta, alt: en.meta },
  { lang: 'en', path: '/en/', image: '/og/og-en.jpg', meta: en.meta, alt: ptBR.meta },
] as const;

type Page = (typeof PAGES)[number];

const ENTITIES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '"': '&quot;',
  '<': '&lt;',
  '>': '&gt;',
};

const escape = (text: string) => text.replace(/[&"<>]/g, (char) => ENTITIES[char] ?? char);

const fill = (html: string, page: Page) => {
  const url = `${SITE}${page.path}`;
  const tokens: Readonly<Record<string, string>> = {
    lang: page.lang,
    title: page.meta.title,
    description: page.meta.description,
    imageAlt: page.meta.imageAlt,
    ogLocale: page.meta.ogLocale,
    ogLocaleAlt: page.alt.ogLocale,
    url,
    image: `${SITE}${page.image}`,
  };
  const escaped = html.replace(/\[\[(\w+)\]\]/g, (match, name: string) => {
    const value = tokens[name];
    return value === undefined ? match : escape(value);
  });
  return escaped.replace('[[jsonLd]]', jsonLdScript(page.meta, url));
};

const write = async (file: string, html: string) => {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
};

export const localePages = (): Plugin => {
  let template = '';
  return {
    name: 'locale-pages',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        template = html;
        return fill(html, PAGES[0]);
      },
    },
    writeBundle: async (options) => {
      const dir = options.dir ?? 'dist';
      await write(join(dir, 'en', 'index.html'), fill(template, PAGES[1]));
      await write(join(dir, 'error.html'), fill(template, PAGES[0]));
    },
  };
};
