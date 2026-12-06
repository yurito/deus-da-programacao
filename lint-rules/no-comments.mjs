const FUNCTION_TYPES = new Set([
  'FunctionDeclaration',
  'FunctionExpression',
  'ArrowFunctionExpression',
  'MethodDefinition',
  'TSAbstractMethodDefinition',
  'TSDeclareFunction',
]);

const WRAPPERS = {
  ExportNamedDeclaration: (node) => node.declaration,
  ExportDefaultDeclaration: (node) => node.declaration,
  VariableDeclaration: (node) => node.declarations[0]?.init,
  Property: (node) => node.value,
  PropertyDefinition: (node) => node.value,
};

const describesFunction = (node) => {
  if (!node) {
    return false;
  }
  if (FUNCTION_TYPES.has(node.type)) {
    return true;
  }
  const unwrap = WRAPPERS[node.type];
  return unwrap ? describesFunction(unwrap(node)) : false;
};

const outermostAt = (node, start) => {
  let current = node;
  while (current.parent && current.parent.type !== 'Program' && current.parent.range[0] === start) {
    current = current.parent;
  }
  return current;
};

const isJsDoc = (comment) => comment.type === 'Block' && comment.value.startsWith('*');

const isAllowed = (comment, sourceCode) => {
  if (comment.type === 'Shebang') {
    return true;
  }
  const next =
    isJsDoc(comment) ? sourceCode.getTokenAfter(comment, { includeComments: true }) : null;
  if (!next || next.loc.start.line !== comment.loc.end.line + 1) {
    return false;
  }
  const node = sourceCode.getNodeByRangeIndex(next.range[0]);
  return node !== null && describesFunction(outermostAt(node, next.range[0]));
};

export const noComments = {
  meta: {
    type: 'problem',
    docs: { description: 'Disallow comments, except a JSDoc right above a function or method' },
    schema: [],
    messages: {
      comment: 'Comments are not allowed. Only a short JSDoc right above a function or method is.',
    },
  },
  create(context) {
    const { sourceCode } = context;
    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          if (!isAllowed(comment, sourceCode)) {
            context.report({ loc: comment.loc, messageId: 'comment' });
          }
        }
      },
    };
  },
};
