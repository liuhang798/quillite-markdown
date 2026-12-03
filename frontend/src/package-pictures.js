// A remembered decision belongs to this local package/workspace, not every
// document with the same name. Storage failure must never default to allow.
const key = 'quillite.package-picture-permissions.v1';
export function picturePermissions(storage) {
  try {
    const value = JSON.parse(storage.getItem(key) || '{}');
    return { all: value?.all === true, docs: Array.isArray(value?.docs) ? value.docs.filter(p => typeof p === 'string').slice(-128) : [] };
  } catch { return { all: false, docs: [] }; }
}
export function pictureIdentity(doc) {
  return doc?.path && (doc.bundleKind || doc.blockRemoteImages) ? JSON.stringify([doc.path, doc.bundleSessionId || doc.revision || '']) : '';
}
export function remembersPictures(storage, doc) {
  const id = pictureIdentity(doc), p = picturePermissions(storage);
  return Boolean(id && (p.all || p.docs.includes(id)));
}
export function setPicturePermission(storage, action, doc) {
  const p = picturePermissions(storage);
  if (action === 'clear') p.docs = [];
  else if (action === 'all' || action === 'ask') p.all = action === 'all';
  else {
    const id = pictureIdentity(doc);
    if (!id) throw Error('Invalid document');
    p.docs = [...p.docs.filter(k => k !== id), id].slice(-128);
  }
  storage.setItem(key, JSON.stringify(p));
}
