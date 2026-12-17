import { Marked } from 'marked';

// Match the live editor: a single tilde is text, including in ranges like
// 0~200. Only return false to delegate double tildes to Marked's GFM rule.
export function createDocumentMarkdown(...extensions) {
  return new Marked({
    tokenizer: {
      del(src) {
        return src.startsWith('~~') ? false : undefined;
      },
    },
  }, ...extensions);
}

export const marked = createDocumentMarkdown();
