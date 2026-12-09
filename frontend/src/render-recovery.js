// Keep unrelated exceptions visible. On WebKit the same native RangeError
// is reported as "Maximum call stack size exceeded"; Firefox uses InternalError.
export function isParserStackLimit(error) {
  return (error?.name === 'RangeError' || error?.name === 'InternalError') &&
    /maximum call stack size exceeded|too much recursion/i.test(error.message);
}

const notices = new WeakSet();
export function hasSourceFallback(container) {
  return notices.has(container.firstElementChild);
}

export function showSourceFallback(container, source, message) {
  const notice = container.ownerDocument.createElement('p');
  notice.className = 'preview-error';
  notice.setAttribute('role', 'status');
  notice.dataset.sourceFallback = 'true';
  notice.textContent = message;
  const body = container.ownerDocument.createElement('div');
  body.className = 'plain-text';
  body.textContent = source;
  notices.add(notice);
  container.replaceChildren(notice, body);
}

export function imageRejectionHint(error) {
  const message = String(error?.message || error);
  if (/unsupported clipboard image type: image\/svg\+xml\s*$/i.test(message)) return 'clipboardSvgHint';
  if (message.includes('IMAGE_EMBED_TYPE: only raster images can be embedded')) return 'embeddedRasterHint';
  if (message.includes('IMAGE_EMBED_TYPE: image contents do not match its type')) return 'imageEmbedType';
  return '';
}
