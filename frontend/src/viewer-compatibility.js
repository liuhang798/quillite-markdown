import { prefersChinese } from './ui-languages.js';
import { traditionalLabel } from './locales/zh-TW.js';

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

// Only trusted UI hints are localized. Examples such as [TOC] and <mark>
// describe literal Markdown and must remain unchanged.
const hints = {
  paragraph: ['段落の配置|他のビューアーでは配置が変わることがあります。本文は変わりません。','문단 정렬|다른 뷰어에서 정렬이 달라질 수 있습니다. 본문은 그대로입니다.','Alineación de párrafo|Otros visores pueden usar otra alineación. El texto no cambia.','Alignement des paragraphes|Un autre lecteur peut modifier l’alignement sans changer le texte.','Absatzausrichtung|Andere Programme können den Absatz anders ausrichten. Der Text bleibt gleich.',"Alinhamento de parágrafo|Outros leitores podem usar o alinhamento padrão. O texto não muda.","Allineamento del paragrafo|Altri lettori potrebbero usare l’allineamento predefinito. Il testo non cambia.","Выравнивание абзаца|Другие программы могут использовать своё выравнивание. Текст не изменится."],
  color: ['文字色|他のビューアーでは既定の色で表示されることがあります。','글자색|다른 뷰어에서는 기본 색으로 보일 수 있습니다.','Color del texto|Otros visores pueden mostrar el color predeterminado.','Couleur du texte|Un autre lecteur peut rétablir la couleur par défaut.','Textfarbe|Andere Programme können die Standardfarbe verwenden.',"Cor do texto|Outros leitores podem mostrar o texto na cor padrão.","Colore del testo|Altri lettori potrebbero usare il colore predefinito.","Цвет текста|В других программах текст может отображаться цветом по умолчанию."],
  width: ['表の列幅|他のビューアーでは列幅が変わることがあります。セルの内容は変わりません。','표 열 너비|다른 뷰어에서는 열 너비가 달라질 수 있지만 셀 내용은 그대로입니다.','Ancho de columnas|Otros visores pueden ajustar el ancho. El contenido de las celdas no cambia.','Largeur des colonnes|Un autre lecteur peut ajuster la largeur sans changer le contenu des cellules.','Spaltenbreite|Andere Programme können Spalten anders bemessen. Die Zellinhalte bleiben gleich.',"Largura das colunas|Outros leitores podem ajustar as colunas. O conteúdo das células não muda.","Larghezza delle colonne|Altri lettori potrebbero ridimensionare le colonne. Il contenuto delle celle non cambia.","Ширина столбцов|Другие программы могут изменить ширину столбцов, но не содержимое ячеек."],
  highlight: ['蛍光ペン|新しい強調表示には <mark> を使います。HTML を除去するビューアーでは文字だけが残ります。従来の ==記法== も使えます。','강조 표시|새 강조에는 <mark>를 씁니다. HTML을 거르는 뷰어에서는 글자만 보일 수 있습니다. 기존 ==강조==도 지원합니다.','Resaltado|Se usa <mark>. Si el visor filtra HTML, puede verse solo el texto. La sintaxis ==anterior== sigue siendo válida.','Surlignage|Le surlignage utilise <mark>. Les lecteurs qui filtrent le HTML peuvent ne garder que le texte. La syntaxe ==ancienne== reste prise en charge.','Hervorhebung|Neue Markierungen verwenden <mark>. HTML-Filter können sie ausblenden. Die ältere ==Schreibweise== funktioniert weiterhin.',"Realce de texto|Novos realces usam <mark>. Leitores que filtram HTML podem mostrar só o texto. A sintaxe ==anterior== continua funcionando.","Evidenziazione del testo|Le nuove evidenziazioni usano <mark>. I lettori che filtrano HTML potrebbero mostrare solo il testo. La sintassi ==precedente== resta supportata.","Выделение маркером|Новое выделение использует <mark>. Программы с фильтрацией HTML могут показать только текст. Прежняя запись ==вот так== по-прежнему поддерживается."],
  math: ['数式|数式に対応しないビューアーでは LaTeX のソースが表示されます。','수식|수식을 지원하지 않는 뷰어에는 LaTeX 소스가 보일 수 있습니다.','Fórmulas|Sin soporte matemático puede mostrarse el código LaTeX.','Formules|Un lecteur sans prise en charge des formules peut afficher le code LaTeX.','Formeln|Ohne Formelunterstützung kann der LaTeX-Quelltext erscheinen.',"Fórmulas|Leitores sem suporte a fórmulas podem mostrar o código LaTeX.","Formule|I lettori senza supporto per le formule potrebbero mostrare il codice LaTeX.","Формулы|Программы без поддержки формул могут показать исходный код LaTeX."],
  mermaid: ['Mermaid 図|Mermaid 非対応のビューアーではコードだけが表示されることがあります。','Mermaid 다이어그램|Mermaid를 지원하지 않으면 코드만 보일 수 있습니다.','Diagramas Mermaid|Sin Mermaid puede verse solo el código del diagrama.','Diagrammes Mermaid|Sans Mermaid, seul le code du diagramme peut apparaître.','Mermaid-Diagramme|Ohne Mermaid wird möglicherweise nur der Quelltext angezeigt.',"Diagramas Mermaid|Leitores sem suporte a Mermaid podem exibir apenas o código do diagrama.","Diagrammi Mermaid|I lettori senza supporto per Mermaid potrebbero mostrare solo il codice del diagramma.","Диаграммы Mermaid|Программы без поддержки Mermaid могут показать только код диаграммы."],
  echarts: ['ECharts グラフ|ECharts 非対応のビューアーではコードだけが表示されることがあります。','ECharts 차트|ECharts를 지원하지 않으면 코드만 보일 수 있습니다.','Gráficos ECharts|Sin ECharts puede verse solo el código del gráfico.','Graphiques ECharts|Sans ECharts, seul le code du graphique peut apparaître.','ECharts-Diagramme|Ohne ECharts wird möglicherweise nur der Quelltext angezeigt.',"Gráficos ECharts|Leitores sem suporte a ECharts podem exibir apenas o código do gráfico.","Grafici ECharts|I lettori senza supporto per ECharts potrebbero mostrare solo il codice del grafico.","Диаграммы ECharts|Программы без поддержки ECharts могут показать только код диаграммы."],
  toc: ['動的な目次|他のビューアーでは目次の代わりに [TOC] が表示されることがあります。','자동 목차|다른 뷰어에서는 목차 대신 [TOC]가 보일 수 있습니다.','Índice dinámico|Otros visores pueden mostrar [TOC] en vez del índice.','Sommaire dynamique|Un autre lecteur peut afficher [TOC] à la place du sommaire.','Dynamisches Inhaltsverzeichnis|Andere Programme zeigen eventuell nur [TOC] an.',"Sumário dinâmico|Outros leitores podem mostrar [TOC] em vez de gerar um sumário.","Indice dinamico|Altri lettori potrebbero mostrare [TOC] invece di generare un indice.","Динамическое оглавление|Другие программы могут показать [TOC] вместо оглавления."],
  image: ['画像のサイズと配置|他のビューアーではサイズや配置が変わることがあります。','이미지 크기 및 정렬|다른 뷰어에서는 크기나 정렬이 달라질 수 있습니다.','Tamaño o alineación de imagen|Otros visores pueden usar su tamaño o alineación predeterminados.','Taille ou alignement des images|Un autre lecteur peut utiliser sa taille ou son alignement par défaut.','Bildgröße und Ausrichtung|Andere Programme verwenden möglicherweise ihre Standardwerte.',"Tamanho ou alinhamento da imagem|Outros leitores podem usar tamanho ou alinhamento diferentes.","Dimensioni o allineamento dell’immagine|Altri lettori potrebbero usare le dimensioni o l’allineamento predefiniti.","Размер и выравнивание изображения|Другие программы могут использовать размер или выравнивание по умолчанию."],
  embedded: ['埋め込み画像|Base64 画像は表示されないことがあります。共有時は必要に応じて画像ファイルを使ってください。','내장 이미지|일부 뷰어는 Base64 이미지를 숨깁니다. 공유할 때는 필요하면 로컬 이미지 파일을 쓰세요.','Imágenes incrustadas|Algunos visores ocultan imágenes Base64. Si es necesario, comparte archivos de imagen locales.','Images intégrées|Certains lecteurs masquent les images Base64. Si nécessaire, partagez les fichiers image.','Eingebettete Bilder|Einige Programme blenden Base64-Bilder aus. Bei Bedarf lokale Bilddateien mitgeben.',"Imagens incorporadas|Alguns leitores ocultam imagens Base64. Se necessário, use arquivos de imagem locais ao compartilhar.","Immagini incorporate|Alcuni lettori nascondono le immagini Base64. Se necessario, condividi i file immagine locali.","Встроенные изображения|Некоторые программы скрывают изображения Base64. При необходимости приложите локальные файлы изображений."],
  row: ['画像の横並び|他のビューアーでは画像が並べ替わったり、表の罫線が表示されたりします。','이미지 나란히 보기|다른 뷰어에서 이미지 배치가 바뀌거나 표 테두리가 보일 수 있습니다.','Imágenes en fila|Otros visores pueden reorganizar las imágenes o mostrar bordes de tabla.','Images côte à côte|Un autre lecteur peut déplacer les images ou afficher les bordures du tableau.','Bilder nebeneinander|Andere Programme können Bilder umordnen oder Tabellenrahmen anzeigen.',"Imagens lado a lado|Outros leitores podem reorganizar as imagens ou mostrar bordas da tabela.","Immagini affiancate|Altri lettori potrebbero ridisporre le immagini o mostrare i bordi della tabella.","Изображения в ряд|Другие программы могут расположить изображения иначе или показать границы таблицы."],
  video: ['埋め込み動画|プレーヤーが表示されない場合に備え、通常のリンクも追加できます。','삽입된 동영상|플레이어가 안 보이는 뷰어를 위해 일반 링크를 함께 넣을 수 있습니다.','Vídeo incrustado|Algunos visores ocultan el reproductor. Puedes añadir también un enlace normal.','Vidéo intégrée|Certains lecteurs masquent la vidéo. Vous pouvez aussi ajouter un lien classique.','Eingebettetes Video|Einige Programme blenden den Player aus. Ergänzen Sie bei Bedarf einen normalen Link.',"Vídeo incorporado|Alguns leitores ocultam o player de vídeo. Se necessário, inclua um link comum.","Video incorporato|Alcuni lettori non mostrano il lettore video. Puoi aggiungere anche un normale collegamento.","Встроенное видео|Некоторые программы не показывают видеоплеер. Можно добавить обычную ссылку."],
  svg: ['インライン SVG|安全のため SVG を表示しないビューアーがあります。','인라인 SVG|보안상의 이유로 SVG를 숨기는 뷰어가 있습니다.','SVG en línea|Algunos visores ocultan SVG en línea por seguridad.','SVG intégré|Certains lecteurs masquent les SVG intégrés par sécurité.','Inline-SVG|Manche Programme blenden Inline-SVG aus Sicherheitsgründen aus.',"SVG incorporado|Por segurança, alguns leitores ocultam imagens SVG incorporadas.","SVG incorporato|Per motivi di sicurezza, alcuni lettori nascondono gli SVG incorporati.","Встроенный SVG|В целях безопасности некоторые программы скрывают встроенные изображения SVG."],
  html: ['HTML 書式|HTML を除去するビューアーでは書式が残らないことがあります。','HTML 서식|HTML을 거르는 뷰어에서는 이 서식이 사라질 수 있습니다.','Formato HTML|Los visores que filtran HTML pueden perder este formato.','Mise en forme HTML|Un lecteur qui filtre le HTML peut perdre cette mise en forme.','HTML-Formatierung|Programme mit HTML-Filter können diese Formatierung entfernen.',"Formatação HTML|Leitores que filtram HTML podem remover essa formatação.","Formattazione HTML|I lettori che filtrano HTML potrebbero non conservare questa formattazione.","Форматирование HTML|В программах с фильтрацией HTML это форматирование может исчезнуть."],
  footnote: ['脚注|一部のビューアーでは参照記号のみ表示され、脚注へ移動できません。','각주|일부 뷰어는 각주 표시만 보여 주고 이동 링크는 만들지 않습니다.','Notas al pie|Algunos visores muestran solo la referencia, sin enlace a la nota.','Notes de bas de page|Certains lecteurs affichent seulement l’appel de note, sans lien.','Fußnoten|Einige Programme zeigen nur die Fußnotenmarke ohne Sprungziel an.',"Notas de rodapé|Alguns leitores mostram a referência sem um link para a nota.","Note a piè di pagina|Alcuni lettori mostrano il richiamo senza un collegamento alla nota.","Сноски|Некоторые программы показывают только обозначение сноски без перехода к ней."],
};
const hintIndex = {ja:0,ko:1,es:2,fr:3,de:4,'pt-BR':5,it:6,ru:7};
export function viewerFeature(key, language) {
  const entry = features[key];
  if (!entry) return;
  if (hints[key] && Object.hasOwn(hintIndex,language)) {
    const [label,hint] = hints[key][hintIndex[language]].split('|');
    return {label,hint};
  }
  if (language === 'zh-TW') return { label: traditionalLabel(entry[0]), hint: traditionalLabel(entry[2]) };
  const chinese = prefersChinese(language);
  return { label: entry[chinese ? 0 : 1], hint: entry[chinese ? 2 : 3] };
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
