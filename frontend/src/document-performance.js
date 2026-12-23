export const LARGE_DOCUMENT_CHARS = 100_000;
export const VERY_LARGE_DOCUMENT_CHARS = 300_000;

export function documentPerformanceProfile(length, hasDiagrams = false) {
  const size = Math.max(0, Number(length) || 0);
  if (size >= VERY_LARGE_DOCUMENT_CHARS) {
    return {
      level: 'very-large',
      previewDelay: hasDiagrams ? 900 : 700,
      recoveryDelay: 2200,
      liveSpellcheck: false,
      deferContentSync: true,
      idlePreview: true
    };
  }
  if (size >= LARGE_DOCUMENT_CHARS) {
    return {
      level: 'large',
      previewDelay: hasDiagrams ? 520 : 360,
      recoveryDelay: 1800,
      liveSpellcheck: false,
      deferContentSync: true,
      idlePreview: true
    };
  }
  return {
    level: 'normal',
    previewDelay: hasDiagrams ? 220 : 90,
    recoveryDelay: 1200,
    liveSpellcheck: true,
    deferContentSync: false,
    idlePreview: false
  };
}

export function documentHasDiagrams(content) {
  return /(^|\n)\s*```(?:mermaid|echarts)\s*(\n|$)/i.test(String(content || ''));
}

// Count only the spans between embedded image URLs. Keep captions and other
// Markdown source intact, without copying the document or decoding the images.
function countReadingText(content, count) {
  const header = /\bdata:image\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,/gi;
  const payload = /[a-z0-9+/]+={0,2}/iy;
  const quotedPayload = /[a-z0-9+/][a-z0-9+/= \t\r\n]*/iy;
  let start = 0, total = 0;
  for (let match; (match = header.exec(content));) {
    const quote = content[match.index - 1];
    // Only a closing quote can confirm that wrapped data belongs to an
    // attribute. An unquoted reference may be followed by a line of prose.
    let end;
    if (quote === '"' || quote === "'") {
      quotedPayload.lastIndex = header.lastIndex;
      if (quotedPayload.test(content) && content[quotedPayload.lastIndex] === quote) end = quotedPayload.lastIndex;
    }
    if (!end) {
      payload.lastIndex = header.lastIndex;
      if (!payload.test(content)) continue;
      end = payload.lastIndex;
    }
    total += count(content.slice(start, match.index));
    start = header.lastIndex = end;
  }
  return total + count(content.slice(start));
}

export function documentWordCount(content) {
  return countReadingText(content, countWords);
}

// Preserve the reading-time convention (one CJK character or alphanumeric run
// is one word), without allocating a document-sized replacement and match arrays.
function countWords(content) {
  let words = 0;
  const cjk = /[\u3400-\u9fff\uf900-\ufaff]/;
  for (const match of content.matchAll(/[\u3400-\u9fff\uf900-\ufaff\p{L}\p{N}]+/gu)) {
    const word = match[0];
    // Long Latin runs need no per-character JavaScript work.
    if (!cjk.test(word)) { words++; continue; }
    let inWord = false;
    for (let i = 0; i < word.length; i++) {
      const point = word.charCodeAt(i);
      if (point >= 0x3400 && point <= 0x9fff || point >= 0xf900 && point <= 0xfaff) {
        words++; inWord = false;
      } else if (!inWord) {
        words++; inWord = true;
      }
    }
  }
  return words;
}

export function documentSourceCharacterCount(content) {
  return countReadingText(content, countSourceCharacters);
}

// Count Unicode code points excluding whitespace by subtracting exceptional
// runs from UTF-16 length rather than spreading a whole document.
function countSourceCharacters(content) {
  let count = content.length;
  for (const match of content.matchAll(/(\s+)|[\uD800-\uDBFF][\uDC00-\uDFFF]/g)) {
    count -= match[1]?.length ?? 1;
  }
  return count;
}
