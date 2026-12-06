export const STORAGE_KEYS = {
  theme: 'yurito:theme',
  locale: 'yurito:locale',
} as const;

export const THEMES = ['claro', 'noite'] as const;

export const DARK_QUERY = '(prefers-color-scheme: dark)';
