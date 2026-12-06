import type { MessageKey, Messages } from '@/i18n/messages';

export type TranslateOptions = Readonly<Record<string, string | number>> & {
  readonly count?: number;
};

const PLURAL_SEPARATOR = ' |||| ';

const lookup = (messages: Messages, key: string) => {
  const found = key
    .split('.')
    .reduce<unknown>(
      (node, part) =>
        node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined,
      messages,
    );
  return typeof found === 'string' ? found : key;
};

const plural = (message: string, count: number | undefined) => {
  const [one = message, many = one] = message.split(PLURAL_SEPARATOR);
  return count === 1 ? one : many;
};

const interpolate = (message: string, options: TranslateOptions) =>
  message.replace(/%\{(\w+)\}/g, (match, name: string) => {
    const value = options[name];
    return value === undefined ? match : String(value);
  });

export const translateWith = (
  messages: Messages,
  key: MessageKey,
  options: TranslateOptions = {},
) => interpolate(plural(lookup(messages, key), options.count), options);
