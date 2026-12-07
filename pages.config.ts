import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import type { Plugin } from 'vite';

import { jsonLdScript } from './src/seo/jsonLd.ts';

import { en } from './src/i18n/en.ts';
import { ptBR } from './src/i18n/pt-BR.ts';

const SITE = 'https://yurito.pro';
const HASH_LEN = 8;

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

const hash = async (file: string): Promise<string> => {
  const data = await readFile(file);
  return createHash('sha256').update(data).digest('hex').slice(0, HASH_LEN);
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
      const ogDir = join(dir, 'og');

      const hashByName = new Map<string, string>();
      for (const page of PAGES) {
        const base = page.image.replace('/og/', '');
        const src = join(ogDir, base);
        const h = await hash(src);
        const hashed = base.replace('.jpg', `.${h}.jpg`);
        await rename(src, join(ogDir, hashed));
        hashByName.set(page.image, `/og/${hashed}`);
      }

      const fillWithHash = (html: string, page: Page) =>
        fill(html, page).replaceAll(page.image, hashByName.get(page.image) ?? page.image);

      await write(join(dir, 'index.html'), fillWithHash(template, PAGES[0]));
      await write(join(dir, 'en', 'index.html'), fillWithHash(template, PAGES[1]));
      await write(join(dir, 'error.html'), fillWithHash(template, PAGES[0]));
    },
  };
};
