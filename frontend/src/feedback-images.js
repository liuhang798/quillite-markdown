const imageLimit = 5;
const perImage = 5 * 1024 * 1024;
const totalLimit = 15 * 1024 * 1024;

// Stage the new list separately. Reject the entire selection rather than silently
// dropping attachments or changing the previous selection on an invalid merge.
export function mergeFeedbackImages(current, incoming) {
  const byPath = new Map();
  for (const group of [current, incoming]) {
    for (const image of group) {
      if (typeof image?.path !== 'string' || !image.path) throw Error('FEEDBACK_IMAGE_READ');
      byPath.set(image.path, image);
      if (byPath.size > imageLimit) throw Error('FEEDBACK_IMAGE_LIMITS');
    }
  }
  let total = 0;
  for (const {size} of byPath.values()) {
    if (!Number.isSafeInteger(size) || size <= 0 || size > perImage || (total += size) > totalLimit) throw Error('FEEDBACK_IMAGE_LIMITS');
  }
  return [...byPath.values()];
}

export function feedbackErrorLabel(error, fallback) {
  const detail = String(error?.message ?? error);
  if (/\bFEEDBACK_IMAGE_LIMITS\b/.test(detail)) return 'feedbackImagesHint';
  if (/\bFEEDBACK_IMAGE_READ\b/.test(detail)) return fallback;
  return '';
}
