const EMOJI = /\p{Extended_Pictographic}/gu;

export const noEmoji = {
  meta: {
    type: 'problem',
    docs: { description: 'Disallow emoji anywhere in source code' },
    schema: [],
    messages: {
      emoji: 'Emoji are not allowed in source code. Product emoji come from data, not code.',
    },
  },
  create(context) {
    const { sourceCode } = context;
    return {
      Program() {
        for (const match of sourceCode.text.matchAll(EMOJI)) {
          const start = sourceCode.getLocFromIndex(match.index);
          const end = sourceCode.getLocFromIndex(match.index + match[0].length);
          context.report({ loc: { start, end }, messageId: 'emoji' });
        }
      },
    };
  },
};
