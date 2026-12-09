// Shared by the authoring controls and the on-demand document check. These
// are presentation differences, not errors or an instruction to rewrite text.
const features = {
  paragraph: ['段落对齐', 'Paragraph alignment', '其他查看器可能按默认方式对齐，正文不变。', 'Other viewers may use their default alignment. The text is unchanged.'],
  color: ['文字颜色', 'Text color', '在其他查看器中，文字可能恢复为默认颜色。', 'Text may revert to the default color in other viewers.'],
  width: ['表格列宽', 'Table column widths', '其他查看器可能自动分配列宽，单元格内容不变。', 'Other viewers may resize the columns. Cell contents stay the same.'],
  highlight: ['文字高亮', 'Highlighted text', '新高亮使用 <mark>；过滤 HTML 的查看器可能只显示文字。旧的 ==高亮== 仍可使用。', 'New highlights use <mark>. Viewers that filter HTML may show plain text. Legacy ==highlights== remain supported.'],
  math: ['公式', 'Math', '不支持数学公式的查看器可能显示 LaTeX 源码。', 'Viewers without math support may show the LaTeX source.'],
  mermaid: ['Mermaid 图表', 'Mermaid diagrams', '未启用 Mermaid 的查看器可能只显示图表代码。', 'Viewers without Mermaid may show the diagram code.'],
  echarts: ['ECharts 图表', 'ECharts charts', '不支持 ECharts 的查看器可能只显示图表代码。', 'Viewers without ECharts may show the chart code.'],
  toc: ['动态目录', 'Dynamic contents', '其他查看器可能只显示 [TOC]，不生成目录。', 'Other viewers may show [TOC] instead of a table of contents.'],
  image: ['图片尺寸或对齐', 'Image size or alignment', '其他查看器可能使用默认图片尺寸或对齐方式。', 'Other viewers may use their default image size or alignment.'],
  embedded: ['内嵌图片', 'Embedded images', '部分查看器会隐藏 Base64 图片；分享时可改用本地图片文件。', 'Some viewers hide Base64 images. Use local image files when sharing if needed.'],
  row: ['多图并排', 'Side-by-side images', '其他查看器可能重排图片或显示表格边框。', 'Other viewers may rearrange images or show table borders.'],
  video: ['嵌入视频', 'Embedded video', '部分查看器不显示视频播放器；可另附普通链接。', 'Some viewers hide the video player. Consider adding a regular link.'],
  svg: ['内嵌 SVG', 'Inline SVG', '出于安全限制，部分查看器可能隐藏内嵌 SVG。', 'Some viewers hide inline SVG for security reasons.'],
  html: ['HTML 格式', 'HTML formatting', '过滤 HTML 的查看器可能不保留这种格式。', 'Viewers that filter HTML may not preserve this formatting.'],
  footnote: ['脚注', 'Footnotes', '部分查看器只显示脚注标记，不生成脚注跳转。', 'Some viewers show footnote markers without navigation.']
};

export function viewerFeature(key, language) {
  const entry = features[key];
  return entry && { label: entry[language === 'en' ? 1 : 0], hint: entry[language === 'en' ? 3 : 2] };
}

export const inlineFormatHints = Object.freeze({
  highlight: 'highlight', underline: 'html', superscript: 'html', subscript: 'html',
  'keyboard-key': 'html', collapsible: 'html', 'html-block': 'html', footnote: 'footnote'
});

// Inspect the same inert, sanitized fragment already made for anchor checks;
// never rescan raw Markdown or mount previews, charts, players or images.
export function previewCompatibility(root, widths = 0) {
  const counts = new Map();
  function count(id, n = 1) { if (n) counts.set(id, (counts.get(id) || 0) + n); }
  count('width', widths);
  const rules = {
    paragraph: 'p[align]', color: 'span[data-md-color],span[style]', highlight: 'mark',
    math: '[data-math-source]', mermaid: '[data-mermaid-source]', echarts: '[data-echarts-source]',
    toc: '[data-dynamic-toc]', image: 'img[width],img[height],img[style],img[align]',
    embedded: 'img[src^="data:image/" i][src*=";base64," i]', row: 'table.quillite-image-row',
    video: 'video', svg: 'svg', html: 'u,sup,sub,kbd,details,div:not([class])',
    footnote: 'section.footnotes > ol > li'
  };
  for (const [id, selector] of Object.entries(rules)) {
    for (const el of root.querySelectorAll(selector)) {
      // KaTeX itself emits SVG, superscripts, colored spans, etc. Those
      // implementation details are not additional features in the document.
      if (el.parentElement?.closest('code,pre,svg,[data-math-source]')) continue;
      if (id === 'html' && el.matches('sup.footnote-ref')) continue;
      if (id === 'color' && !el.hasAttribute('data-md-color') && !el.style.color) continue;
      if (id === 'image' && !['width','height','align'].some(a => el.hasAttribute(a)) &&
          ![el.style.width,el.style.height,el.style.marginLeft,el.style.marginRight].some(Boolean)) continue;
      count(id);
    }
  }
  return Object.keys(features).filter(id => counts.has(id)).map(id => ({ id, count: counts.get(id) }));
}
