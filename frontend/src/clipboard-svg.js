// Rasterize only self-contained drawings. Never mount clipboard markup in the
// document, resolve external resources, or silently strip unsupported artwork.
const shapes = new Set('svg g path rect circle ellipse line polyline polygon text tspan title desc defs linearGradient radialGradient stop'.split(' '));
const attributes = new Set('xmlns version id viewBox preserveAspectRatio width height x y x1 y1 x2 y2 cx cy r rx ry fx fy d points transform fill stroke opacity fill-opacity stroke-opacity fill-rule stroke-width stroke-linecap stroke-linejoin stroke-dasharray font-family font-size font-weight text-anchor dominant-baseline offset stop-color stop-opacity gradientUnits gradientTransform'.split(' '));
const svgNS = 'http://www.w3.org/2000/svg';
function reject() { throw new Error('unsupported clipboard image type: image/svg+xml'); }
const px = v => /^\d+(?:\.\d+)?(?:px)?$/.test(v || '') ? parseFloat(v) : 0;

export async function rasterizeClipboardSvg(file) {
  if (file.size > 512 * 1024) reject();
  const source = await file.text();
  if (/<!DOCTYPE|<\?(?!xml\s)/i.test(source)) reject();
  const svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
  if (svg.localName !== 'svg' || svg.namespaceURI !== svgNS) reject();
  const nodes = svg.getElementsByTagName('*');
  if (nodes.length > 2048) reject();
  for (const node of [svg, ...nodes]) {
    if (node.namespaceURI !== svgNS || !shapes.has(node.localName) || (node !== svg && node.localName === 'svg')) reject();
    for (const attr of node.attributes) {
      if (!attributes.has(attr.name)) reject();
      if ((attr.name === 'fill' || attr.name === 'stroke' || attr.name === 'stop-color') &&
          !/^(?:[a-z]+|#[\da-f]{3,8}|(?:rgb|hsl)a?\([\d.,% /+-]+\)|url\(#[\w-]+\))$/i.test(attr.value.trim())) reject();
    }
  }
  const box = (svg.getAttribute('viewBox') || '').trim().split(/[ ,]+/).map(Number);
  const ratio = box.length === 4 && box.every(Number.isFinite) && box[2] > 0 && box[3] > 0 ? box[2] / box[3] : 0;
  let w = px(svg.getAttribute('width')), h = px(svg.getAttribute('height'));
  if (!w && !h && ratio) { w = box[2]; h = box[3]; }
  else if (!w && ratio) w = h * ratio;
  else if (!h && ratio) h = w / ratio;
  if (!(w > 0 && h > 0 && w <= 4096 && h <= 4096 && Math.ceil(w) * Math.ceil(h) <= 4 * 1024 * 1024)) reject();
  svg.setAttribute('width', String(w)); svg.setAttribute('height', String(h));
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  try { await image.decode(); } catch { reject(); }
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w); canvas.height = Math.ceil(h);
  try {
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, fail) => canvas.toBlob(blob => blob ? resolve(blob) : fail(new Error('Clipboard PNG conversion failed')), 'image/png'));
  } finally { canvas.width = canvas.height = 0; }
}
