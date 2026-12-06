import { noComments } from './no-comments.mjs';
import { noEmoji } from './no-emoji.mjs';

export const localPlugin = {
  meta: { name: 'local' },
  rules: {
    'no-comments': noComments,
    'no-emoji': noEmoji,
  },
};
