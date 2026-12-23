import { interfaceLanguages, normalizeInterfacePreference, resolveInterfaceLanguage, currentSystemLanguages, systemLanguageLabel } from './ui-languages.js';
import { traditionalLabel } from './locales/zh-TW.js';
import { workflowText } from './locales/workflow.js';
import { liveHits, resolveHit, locateVisibleHit } from './library-hit.js';
import { installExcerpts } from './library-excerpts.js';
import { mergeFeedbackImages, feedbackErrorLabel } from './feedback-images.js';
import { editorSearchPhrases } from './locales/editor-search.js';
import { accentName, colorName } from './locales/palette.js';
import { sidebarStartsCollapsed, alignedPreviewScroll } from './reading-layout.js';
import { createDiagramViewer } from './diagram-viewer.js';
import { decorateTableImage } from './static-table-image.js';
import { marked } from './document-markdown.js';
import { picGoPrepareProgressModel, picGoPrepareBytes } from './picgo-prepare-progress.js';
import { installTextStyleMenu } from './text-style-menu.js';
import { inlineFormatHints, previewCompatibility, viewerFeature } from './viewer-compatibility.js';
import { markdownLinkAttribute } from './markdown-link-attributes.js';
import { frontmatterRenderSource } from './frontmatter.js';
import { retainRecentSelection, toggleRecentSelection, rangeRecentSelection, removeRecentSelection } from './recent-selection.js';
import { markdownExtensions, tableRenderSource } from './markdown-parser.js';
import { cjkStrongToken } from './cjk-strong.js';
import { isFileDrag } from './file-drag.js';
import { localVideoMarkdownExtensions, localVideoMarkup, networkVideoMarkup, prepareDocumentVideos, findRetainedVideoCard, releaseLocalVideos, flattenDocumentVideos } from './local-video.js';
import { reconcileVideoPlayback } from './video-playback-persistence.js';
import { createImageInsertionTarget, imageInsertionTargetCurrent, mapImageInsertionTargets, separateImageFromTable } from './image-insertion-target.js';
import { fitEditorSplit, normalizeEditorPreviewWidth } from './editor-split-layout.js';
import { createToastPlacement } from './toast-placement.js';
import { UPDATE_REMINDER_DAY, updateReminderUntil, updateReminderSuppressed, updateReminderText, updateReleaseSummary, updateReleaseNotes, updateReleaseHistory, updateReleaseCount } from './update-reminder.js';
import { inlineFormatEdit, formatSelectionEdits, textColorEdit } from './inline-format-toggle.js';
import { documentHighlightEdit } from './document-highlight.js';
import { selectionHistory, withSelectionHistory } from './selection-history.js';
import { findMarkdownLinkAt, linkEdit, footnoteEdit, validLinkDestination } from './link-editing.js';
import { footnoteContextIsCurrent, footnoteBodyEdit } from './footnote-editing.js';
import { renderPreparedFootnotes } from './footnote-rendering.js';
import { isParserStackLimit, showSourceFallback, hasSourceFallback, imageRejectionHint } from './render-recovery.js';
import { rasterizeClipboardSvg } from './clipboard-svg.js';
import { insertHtmlBlock, insertCommentBlock } from './html-block-editing.js';
import { selectedLineFormat, selectedBlockFormat, selectedInlineFormats, selectedFormatColor, paintColorEdit, PAINTER_WRAPPERS } from './editor-formatting.js';
import { createRuntimeDiagnostics } from './runtime-diagnostics.js';
import { pdfEngineFailure } from './pdf-export-recovery.js';
import DOMPurify from 'dompurify';
import 'katex/dist/katex.min.css';
import './body-typography.css';
import { alignedParagraphRenderer, paragraphAlignmentEdits } from './paragraph-layout.js';
import './editor-live-preview.css';
import { applyBodyTypography, normalizeBodyTypography, readBodyTypography, bodyStyleFor, typographyForStyle } from './body-typography.js';
import hljs from 'highlight.js/lib/common';
import { createReaderCache, READER_DEFER_THRESHOLD, cancelReaderWork, revealReaderLayout, finishReaderWork, scheduleReaderWork } from './reader-performance.js';
import { assertLocalImagesDecoded, cancelPreviewImages, consentImageResults, loadPreviewImages, snapshotPreviewImageSizes, waitForPreviewImageReads } from './image-load-session.js';
import { documentLoadingFrame, mountDocumentLoading } from './document-loading.js';
import { cancelMermaidRendering, convertMermaidDiagramsToImages, refreshMermaidDiagrams, renderMermaidDiagrams } from './mermaid-diagrams.js';
import { convertEChartsDiagramsToImages, refreshEChartsDiagrams, releaseEChartsDiagrams, renderEChartsDiagrams, validateEChartsSource } from './echarts-diagrams.js';
import {
  DIAGRAM_CATEGORIES, diagramTemplateById, diagramTemplateSource, diagramTemplatesForCategory,
  searchDiagramTemplates, diagramCategoryName, diagramLabel, registerDiagramLabels,
} from './diagram-templates.js';
import { addTableSeries, parsePastedTable, parseTableChart } from './chart-data-editor.js';
import { appendTemplateNewBadge } from './template-additions.js';
import { FLOWCHART_SHAPES, FLOWCHART_IO_SKEW, flowchartBoundaryPoint, addFlowchartEdge, addFlowchartNode, flowchartNodeSize, layoutFlowchart, parseFlowchartSource, removeFlowchartEdge, removeFlowchartNode, removeMindmapSelection, serializeFlowchart } from './flowchart-designer.js';
import { hasStructuredVisualEditor, parseStructuredDiagram, serializeStructuredDiagram, structuredDiagramDefinition, validateStructuredDiagram } from './structured-diagram-editor.js';
import { validateDiagramRendering } from './diagram-validation.js';
import { projectedDiagramReplacement, diagramDisplayName } from './diagram-editing.js';
import { aiModelOptions, recommendedAIModel, aiModelRetirement } from './ai-model-options.js';
import { exceedsAIInputLimit, protectEmbeddedImages, aiInputCharacterCount } from './ai-input.js';
import { documentMediaRanges, transformMarkdownImages } from './portable-images.js';
import { prepareTextPackExport } from './textpack.js';
import { picturePermissions, remembersPictures, setPicturePermission } from './package-pictures.js';
import { offlinePicturePlan, singlePictureEdits } from './offline-pictures.js';
import { imageSourceKind, normalizeImageRows } from './image-layout.js';
import { deleteAIModelCache, readAIModelCache, writeAIModelCache } from './ai-model-cache.js';
import { ACCENT_THEMES, normalizeAccentTheme, normalizeColorMode, readAppearanceStorage, resolveMacColorMode, temporaryMacColorModeAfterToggle } from './appearance.js';
import { previewWheelZoomDirection } from './font-wheel-zoom.js';
import { clampFontScale, readFontScaleStorage, recommendedFontScale } from './font-scaling.js';
import { escapeMarkdownText, highlightExtension, prepareFootnotes, protectLiteralCodeHighlights } from './markdown-formats.js';
import { buildFormulaExpression, buildFormulaMarkdown, FORMULA_DISCIPLINES, FORMULA_GROUP_LABELS, formulaInlineHasNewline, formulaPreviewExpression, formulaTemplateById, searchFormulaTemplates, formulaValues, parseFormulaMarkdown, resolveFormulaOutput } from './formula-templates.js';
import { applyFormulaInlineLayout, formulaInlineLayout, formulaCatalogName, registerFormulaNames } from './formula-templates.js';
import { findFormulaAt, scanMarkdownFormulas, formulaEditIsCurrent, formulaReplacement, formulaInsertion, matchPreviewFormulas, tableFormulaConstraint, tableFormulaExpression, tableFormulaVisualSource } from './formula-editing.js';
import { mathExtensions, renderLatexResult, collectFormulaRendering, formulaMarkdownMatches } from './math-rendering.js';
import { formulaFallbackSource } from './formula-export.js';
import { FORMULA_STRUCTURES, hasFormulaPlaceholders } from './formula-visual-policy.js';
import { createPreviewSourceMap, clearPreviewSourceMap, previewLineTarget, previewPointerTarget, previewCursorRect } from './preview-source-map.js';
import { captureReadingPosition, restoreReadingPosition } from './reading-position.js';
import { readingMemory, readingTrail } from './reading-memory.js';
import { comparisonReader } from './comparison-reader.js';
import { installReadingTranslation, rtText } from './reading-translation.js';
import { editorOutline, captureEditorPosition, restoreEditorPosition } from './editor-navigation.js';
import { largeHeadingTokenizer } from './marked-large-heading.js';
import { documentSvgBlock, liveSvgImage } from './document-svg.js';
import { openExternalSafely } from './external-links.js';
import { resolveDocumentLink } from './document-links.js';
import { directoryFromDocumentPath, filesFromPreferencePaths, isLibraryFavorite, isMissingDocumentError, normalizeDocumentPath, normalizeSidebarMode, partitionRecentFiles, pinRecentFile, reorderPinnedRecentFiles, sameDocumentPath, unpinRecentFile, upsertRecentFile } from './library-state.js';
import { createLibraryViewport } from './library-viewport.js';
import { planLibrarySearch } from './library-search.js';
import { installReadingAnnotations } from './reading-annotations.js';
import { migrateReadingNotes } from './reading-notes.js';
import { documentListName } from './document-list-name.js';
import { TEXT_COLOR_PALETTE, TEXT_COLOR_VALUES, textColorValue } from './text-colors.js';
import { createTableModel, findMarkdownTables, removeTableColumn, removeTableRow, reorderTableColumn, reorderTableRow, resizeTableModel, serializeMarkdownTable, serializeTableReplacement, stripTableWidthMetadata, TABLE_LIMITS, usesLightweightTable } from './table-designer.js';
import { resolveEditableTable, findEditableTableAt, tableInsertion } from './table-editing.js';
import {parseTableClipboardTSV,TABLE_CLIPBOARD_LIMIT} from './table-clipboard.js';
import { hasRichClipboardHTML, htmlToMarkdown, markdownToPlainText, selectClipboardMarkdown } from './rich-clipboard.js';
import { hasOverlappingReviewSuggestions, locateAIReviewSuggestions } from './ai-review.js';
import { applyAITextDiff, buildAITextDiff, changedAITextSegments } from './ai-text-diff.js';
import { detectAISensitiveContent, redactAISensitiveContent, restoreAISensitiveContent, restoreAISuggestions } from './ai-privacy.js';
import { clampTocPreferredWidth, fitReaderSidePanels, scrollDeltaForBounds, tocDisplayMetrics, tocDisplaySignature, TOC_WIDTH_LIMITS } from './toc-display.js';
import { buildTocTree, filterTocTree, normalizeTocMode, readCollapsedToc, replaceDynamicTocMarkers, writeCollapsedToc } from './toc-tree.js';
import { createTocTitle, tocTitleHTML } from './toc-title.js';
import { activeHeadingIndex, readerFlowHeadings } from './toc-scroll.js';
import { documentHasDiagrams, documentPerformanceProfile, documentWordCount, documentSourceCharacterCount } from './document-performance.js';
import { documentVersionLineDifference, historyPreviewText } from './version-history.js';
import { createDocumentTools } from './document-tools.js';
import { recordToolDiagnostic } from './document-tools-core.js';
import { rasterImageGeometry } from './export-image.js';

const $ = selector => document.querySelector(selector);
const DOC_WIDTH_LEVELS = ['narrow', 'medium', 'wide', 'full'];
const DEFAULT_DOC_WIDTH = 'wide';
const MATH_GUIDE_URL = 'https://qm.ssssa.cn/guides/formulas/';
const DIAGRAM_GUIDE_URL = 'https://qm.ssssa.cn/guides/diagrams/';
const PICGO_DOWNLOAD_URL = 'https://picgo.app/';
const PANDOC_INSTALL_URL = 'https://pandoc.org/installing.html';
const PANDOC_EXPORT_FORMATS = new Set(['epub', 'rtf', 'odt', 'latex', 'mediawiki', 'custom']);
const EXPORT_FORMAT_DESCRIPTIONS = {
  docx: 'exportDescriptionDocx', html: 'exportDescriptionHtml', 'html-plain': 'exportDescriptionHtmlPlain',
  pdf: 'exportDescriptionPdf', png: 'exportDescriptionPng', jpeg: 'exportDescriptionJpeg', epub: 'exportDescriptionEpub',
  rtf: 'exportDescriptionRtf', odt: 'exportDescriptionOdt', latex: 'exportDescriptionLatex',
  mediawiki: 'exportDescriptionMediawiki', custom: 'exportDescriptionCustom', 'markdown-portable': 'exportDescriptionPortable', textpack: 'exportDescriptionTextPack', 'markdown-assets': 'exportDescriptionMarkdownAssets'
};
const NEW_FILE_COOLDOWN_MS = 3000;
const runtimeDiagnostics = createRuntimeDiagnostics(import.meta.url);
const readerHTMLCache = createReaderCache();
let deferReaderCode = false;
function highlightReaderSource(source, language) {
  return language && hljs.getLanguage(language)
    ? hljs.highlight(source, { language }).value
    : hljs.highlightAuto(source, ['javascript', 'typescript', 'json', 'xml', 'css', 'sql', 'python', 'bash', 'go']).value;
}
let codeEditor;
let embeddedImagePreview;
let editorVideoPreview, videoPreviewContext;
let sourceImageFolding;
let editorLivePreview;
let editorHasComposition = view => !!(view?.compositionStarted || view?.composing);
let afterEditorComposition;
let livePreviewContext;
let buildLivePlan;
let liveFormatSelection;
let liveSourceBlock;
let resolveEditableOwner;
let resolveEditorPasteTarget;
let pasteEditableTableGrid;
let canPasteEditableTableGrid;
let tableContextAt, editorTableContext;
let replaceLiveSelections;
let liveAIReplacement;
let editorPresentation;
let editorSyntaxTree;
let markdownLanguage;
let imagePreviewContext;
let editorFormulaPreview;
let formulaPreviewContext;
let setFormulaDisplayEffect;
let editorFormulaField;
let editorDiagramPreview;
let diagramPreviewContext;
let editorDiagramField;
let setDiagramDisplayEffect;
let refreshDiagramThemeEffect;
let updateImagePreviewDirectory;
let editorExtensions = [];
let editorSourceFallback = false;
let basicSetup;
let Compartment;
let StateEffect;
let StateField;
let EditorState;
let MapMode;
let EditorView;
let Decoration;
let ViewPlugin;
let keymap;
let scrollPastEnd;
let undo;
let redo;
let undoDepth;
let isolateHistory;
let closeSearchPanel;
let openSearchPanel;
let searchPanelOpen;
let HighlightStyle;
let syntaxHighlighting;
let markdown;
let tags;
let editorLanguage;
let markdownHighlightStyle;
let editorDependenciesPromise;
let editorInitializationPromise;
let editorModeSwitching = false;
let suppressEditorChanges = false;
let externalRefreshInProgress = false;
let refreshAccessNoticeSession = null;
let missingCurrentFilePath = '';
const PIN_DRAG_THRESHOLD = 6;
const PIN_AUTO_SCROLL_EDGE = 44;
const PIN_AUTO_SCROLL_MAX_SPEED = 18;
let pinnedPointerDrag = null;
let suppressPinnedFileClickPath = '';
let suppressPinnedFileClickUntil = 0;
let pinMutationInProgress = false;
let tableDesignerState = null;
let tableDesignerDrag = null;
let tableColumnResize = null;
let newFileRequestInProgress = false;
let newFileCooldownUntil = 0;
let newFileCooldownTimer = null;
let editorClipboardSelection = null;
let aiRewriteSelection = null;
let pendingAIRewriteSelection = null;
let pendingAIRewriteAction = '';
let pendingAIRewriteInstruction = '';
let aiRewriteRequest = 0;
let aiRewriteProgressTimer = 0;
let aiRewriteStartedAt = 0;
let aiRewriteStreamCleanup = null;
let aiRewriteDiffSegments = [];
let aiRewriteStreaming = false;
let aiRewritePrivacyFindings = [];
let aiReviewPrivacyFindings = [];
let documentSummaryPrivacyFindings = [];
let aiDiffRenderLimit = 20;
let activeAIRewriteRequestID = '';
let activeAIReviewRequestID = '';
let aiRewriteServerProgress = null;
let aiReviewServerProgress = null;
let documentSummaryRequest = 0;
let documentSummaryStartedAt = 0;
let documentSummaryProgressTimer = 0;
let documentSummaryStreamCleanup = null;
let documentSummaryServerProgress = null;
let activeDocumentSummaryRequestID = '';
let pendingAIDocumentSummary = false;
let pendingAIDocumentReview = false;
let resumeAIDocumentReviewAfterSettings = false;
let aiReviewSnapshot = '';
let aiReviewSuggestions = [];
let aiReviewSessionActive = false;
let aiReviewApplied = false;
let aiReviewRequest = 0;
let aiReviewProgressTimer = 0;
let aiReviewStartedAt = 0;
let documentVersions = [];
let selectedDocumentVersion = null;
let documentHistorySession = 0;
let documentHistoryRequest = 0;
let documentVersionRequest = 0;
let currentAISettings = null;
let aiSettingsEditingKey = false;
let aiModelLoadRequest = 0;
let aiModelAutoLoadTimer = 0;
let aiSettingsLoadRequest = 0;
let aiModelsLoading = false;
let visibleAIDiagnostics = null;
let aiDiagnosticGeneration = 0;
let pendingAIDiagnosticStatus = '';
const aiModelsByProvider = new Map();
let spellingContext = null;
let spellcheckDecorationEffect;
let spellcheckDecorationField;
let spellcheckViewPlugin;
let activeSpellchecker = null;
let activeSpellcheckLanguage = '';
let spellcheckDictionaryPromise = null;
let spellcheckLoadGeneration = 0;
const spellcheckDictionaryCache = new Map();
let spellcheckRuntimePromise = null;

function normalizeSpellcheckLanguage(value) {
  return ['auto', 'en-US', 'en-GB'].includes(value) ? value : 'auto';
}

function normalizeStoredPersonalWords(words) {
  if (!Array.isArray(words)) return [];
  const unique = new Map();
  for (const value of words) {
    const word = String(value || '').trim().replace(/’/g, "'");
    if (!/^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(word)) continue;
    const key = word.toLocaleLowerCase('en');
    if (!unique.has(key)) unique.set(key, word);
  }
  return [...unique.values()].sort((left, right) => left.localeCompare(right, 'en', { sensitivity: 'base' }));
}

function loadSpellcheckRuntime() {
  if (!spellcheckRuntimePromise) {
    const promise = import('./spellcheck.js').then(module => {
      promise.resolved = module;
      return module;
    }).catch(error => {
      if (spellcheckRuntimePromise === promise) spellcheckRuntimePromise = null;
      throw error;
    });
    spellcheckRuntimePromise = promise;
  }
  return spellcheckRuntimePromise;
}

function readPersonalDictionary() {
  try {
    return normalizeStoredPersonalWords(JSON.parse(localStorage.getItem('spellcheckPersonalWords') || '[]'));
  } catch {
    return [];
  }
}

const initialAppearance = readAppearanceStorage(localStorage);
const currentDisplay = () => ({
  width: window.screen?.width,
  height: window.screen?.height,
  devicePixelRatio: window.devicePixelRatio
});
const initialFontScale = readFontScaleStorage(localStorage, currentDisplay());
const initialTocDisplay = tocDisplayMetrics(currentDisplay());
let lastTocDisplaySignature = tocDisplaySignature(currentDisplay());
const initialSidebarPreferredWidth = Number(localStorage.getItem('sidebarWidth') || 258);
const storedTocWidth = localStorage.getItem('tocWidth');
const initialTocPreferredWidth = clampTocPreferredWidth(storedTocWidth, initialTocDisplay.defaultWidth);

const FONT_FAMILY_PRESETS = new Set(['system', 'sans', 'serif', 'rounded', 'songti', 'kaiti']);

function normalizeFontFamily(value) {
  return FONT_FAMILY_PRESETS.has(value) ? value : 'system';
}

function fontFamilyCSS(value) {
  const preset = normalizeFontFamily(value);
  if (preset === 'sans') return 'Arial, "Helvetica Neue", "Microsoft YaHei UI", "PingFang SC", sans-serif';
  if (preset === 'serif') return 'Georgia, "Songti SC", SimSun, "Noto Serif CJK SC", serif';
  if (preset === 'rounded') return '"SF Pro Rounded", "Arial Rounded MT Bold", "Yuanti SC", YouYuan, "Microsoft YaHei UI", sans-serif';
  if (preset === 'songti') return '"Songti SC", STSong, SimSun, NSimSun, "Noto Serif CJK SC", serif';
  if (preset === 'kaiti') return '"Kaiti SC", STKaiti, KaiTi, "Noto Serif CJK SC", serif';
  return document.documentElement.dataset.platform === 'darwin'
    ? '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif'
    : '"Segoe UI Variable", "Segoe UI", "Microsoft YaHei UI", sans-serif';
}

const state = {
  currentFile: null,
  documentSession: 0,
  linkEditContext: null,
  footnoteEditContext: null,
  documentOpenRequest: 0,
  explorerRequest: 0,
  root: null,
  files: [],
  explorerFiles: [],
  recentFiles: [],
  pinnedRecentFiles: [],
  favoriteFiles: [],
  previewScrollPausedSession: null,
  sidebarMode: normalizeSidebarMode(localStorage.getItem('sidebarMode')),
  recentSelection: [],
  recentSelectionAnchor: '',
  librarySearch: { query: '', key: '', request: 0, timer: 0, pending: false, running: false, matches: new Set(), skipped: 0, failed: false, visible: [] },
  removingRecentSelection: false,
  trashPendingPath: '',
  accentTheme: initialAppearance.accentTheme,
  colorMode: initialAppearance.colorMode,
  fontScale: initialFontScale.scale,
  fontScaleMode: initialFontScale.mode,
  fontFamily: normalizeFontFamily(localStorage.getItem('fontFamily')),
  bodyTypography: readBodyTypography(localStorage),
  docWidth: normalizeDocWidth(localStorage.getItem('docWidth')),
  editorLayout: normalizeEditorLayout(localStorage.getItem('editorLayout')),
  editorPresentation: localStorage.getItem('editorPresentation') === 'source' ? 'source' : 'live',
  formulaDisplay: localStorage.getItem('formulaDisplay') === 'source' ? 'source' : 'preview',
  diagramDisplay: localStorage.getItem('diagramDisplay') === 'source' ? 'source' : 'preview',
  lastSplitLayout: localStorage.getItem('lastSplitLayout') === 'editor-left' ? 'editor-left' : 'preview-left',
  languagePreference: normalizeInterfacePreference(localStorage.getItem('language')),
  language: resolveInterfaceLanguage(localStorage.getItem('language'), currentSystemLanguages()),
  languageChoiceEpoch: 0,
  spellcheckEnabled: localStorage.getItem('spellcheckEnabled') !== 'false',
  spellcheckLanguage: normalizeSpellcheckLanguage(localStorage.getItem('spellcheckLanguage')),
  spellcheckPersonalWords: readPersonalDictionary(),
  spellcheckIgnoredWords: new Set(),
  sidebarPreferredWidth: initialSidebarPreferredWidth,
  sidebarWidth: initialSidebarPreferredWidth,
  tocDisplay: initialTocDisplay,
  tocWidthCustomized: storedTocWidth !== null,
  tocPreferredWidth: initialTocPreferredWidth,
  tocWidth: initialTocPreferredWidth,
  tocMode: normalizeTocMode(localStorage.getItem('tocMode')),
  tocQuery: '',
  tocAvailable: false,
  tocPanelCollapsed: localStorage.getItem('tocPanelCollapsed') === 'true',
  editorTocPinned: localStorage.getItem('editorTocPinned') === 'true',
  compactTocOpen: false,
  editorPreviewWidth: normalizeEditorPreviewWidth(localStorage.getItem('editorPreviewWidth') || 47),
  searchMatches: [],
  searchIndex: 0,
  editing: false,
  dirty: false,
  savedContent: '',
  currentDocumentHasDiagrams: false,
  updateInfo: null,
  updateReturnFocus: null,
  updateBannerVisible: false,
  updateReminderSuppressUntil: 0,
  updateDismissPending: false,
  updateDismissEpoch: 0,
  updateCheckSerial: 0,
  updateManualChecks: 0,
  usageAnalytics: true,
  imageUploadMode: 'local',
  picGoServerURL: 'http://127.0.0.1:36677',
  picGoCLIPath: '',
  picGoCLIConfigPath: '',
  picGoCLIAllowHTTP: false,
  picGoCLILastError: '',
  picGoCLIReady: false,
  picGoCLIDraft: null,
  picGoCLILoginOperation: '',
  picGoCLILoginConfigPath: '',
  picGoCLIChecking: false,
  picGoCLIRun: 0,
  picGoHasSecret: false,
	picGoCloudHasToken: false,
	picGoCloudConnectionReady: false,
	picGoCloudUser: '',
  picGoSetupStep: 1,
  picGoConnectionReady: false,
  picGoDetectionRun: 0,
  picGoCloudDetectionRun: 0,
  picGoCloudChecking: false,
  imageSettingsRevision: 0,
  imageSettingsMutation: '',
  imageUploadRun: 0,
  imageUploadOperationId: '',
  imageUploadProgressMode: 'local',
  imageInsertionTargets: new Set(),
  imageDialogTarget: null,
  feedbackImages: [],
  feedbackSystemInfo: null,
  saving: false,
  packageSaveSession: null,
  saveAsRequired: false,
  documentConflict: null,
  saveWarningShown: false,
  exportSettings: { pandocPath: '', presets: [] },
  pandocStatus: { available: false, path: '', version: '' },
  exportDraft: { format: 'docx', header: '', footer: '', extraArguments: '', customWriter: 'plain', customExtension: '.txt', imageScale: 2, imageLayout: 'pages' },
  exportInProgress: false,
  packagePicturesAllowed: false,
  blockImportedRemoteImages: false
};

let pendingRecoverySnapshot = null;
let recoveryRestoreRequest = 0;
let lastRecoveryContent = '';
let lastRecoveryContext = '';
let largeDocumentNoticeSession = -1;

function diagnosticErrorMessage(error) {
  if (error instanceof Error) return String(error.message || error.name || 'Unknown error');
  if (typeof error === 'string') return error.trim() || 'Unknown error';
  if (error && typeof error === 'object') {
    const nested = error.reason instanceof Error ? error.reason.message : error.reason?.message;
    if (nested) return String(nested);
    if (error.message) return String(error.message);
    const eventType = String(error.type || '').trim();
    if (eventType) {
      const tag = String(error.target?.tagName || error.currentTarget?.tagName || '').toLowerCase();
      return `Browser ${eventType} event${tag ? ` while processing ${tag}` : ''}`;
    }
    const code = String(error.code || error.name || '').trim();
    if (code) return `Browser error (${code.slice(0, 80)})`;
    // Never stringify an arbitrary object here. Provider/browser objects can
    // contain request bodies, DOM state or document data that diagnostics are
    // explicitly forbidden to upload.
    return 'Unknown browser error';
  }
  return String(error ?? 'Unknown error');
}

function isExpectedOperationalError(error, source) {
  const message = diagnosticErrorMessage(error).toLowerCase();
  // Explicit provider limits stay visible to the user. Keep unknown provider
  // failures (including 503s) in diagnostics; don't match arbitrary "429" text.
  if (source.startsWith('ai.') && /^(?:ai_quota_exceeded|ai_rate_limited)(?:\s*:|$)/.test(message)) return true;
  if (source === 'document.save' && (
    message.includes('permission denied') || message.includes('access is denied')
    || message.includes('document_safe_save_access') || message.includes('document_metadata_requires_copy')
    || message.includes('document_conflict') || message.includes('document_copy_exists')
  )) return true;
  if (source.startsWith('document.export-') && (
    message.includes('export_document_too_large') || message.includes('export_source_document_too_large')
    || isExportAccessDeniedError(error)
  )) return true;
  if (source.startsWith('ai.') && (
    message.includes('http 401') || message.includes('unauthorized') || message.includes('authentication fail')
    || message.includes('invalid api key') || message.includes('api key is required')
    || (message.includes('api key') && message.includes('invalid'))
    || message.includes('ai_input_too_large') || message.includes('too long to process safely')
    || message.includes('too long to review safely')
  )) return true;
  if (source.startsWith('document.open') && (isMissingDocumentError(error) || message.includes('document_too_large'))) return true;
  return false;
}

function reportSilentError(error, source = 'frontend') {
  recordToolDiagnostic(source);
  try {
    if (isExportFileInUseError(error)) return;
    if (isKnownMacUpdateMigrationError(error)) return;
    if (isExpectedOperationalError(error, source)) return;
    const message = diagnosticErrorMessage(error);
    const stack = runtimeDiagnostics.format(error) + '\n' + (error instanceof Error ? error.stack || '' : '');
    Promise.resolve(window.quilliteMarkdown?.reportErrorLog?.(source, message, stack)).catch(() => undefined);
  } catch {
    // 产品改进计划必须与主功能完全隔离，连错误上报自身的异常也静默忽略。
  }
}

function isKnownMacUpdateMigrationError(error) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return message.includes('macos-universal.bin') && message.includes('no compatible update asset');
}

function isExportFileInUseError(error) {
  const message = diagnosticErrorMessage(error);
  return message.includes('EXPORT_FILE_IN_USE');
}

function isExportAccessDeniedError(error) {
  const message = diagnosticErrorMessage(error).toLowerCase();
  return message.includes('permission denied') || message.includes('access is denied') || message.includes('operation not permitted');
}

function isExportTooLargeError(error) {
  return diagnosticErrorMessage(error).includes('EXPORT_DOCUMENT_TOO_LARGE');
}

function isExportSourceTooLargeError(error) {
  return diagnosticErrorMessage(error).includes('EXPORT_SOURCE_DOCUMENT_TOO_LARGE');
}

function isExportImageResourceError(error) {
  return diagnosticErrorMessage(error).includes('EXPORT_IMAGE_RESOURCE_FAILED');
}

function warnIfLocalExportImageUnavailable(error) {
  if (diagnosticErrorMessage(error) !== 'EXPORT_IMAGE_RESOURCE_FAILED: local image unavailable') return false;
  showToast(!state.language.startsWith('zh')
    ? 'Export stopped: a local image could not be loaded. Check the image path and permissions, and make sure the file opens. Fix it and export again.'
    : '导出已停止：本地图片加载失败。请检查路径、读取权限和图片能否正常打开，修复后重新导出。', 'warning', 7200);
  return true;
}

function isMacAccessNotGrantedError(error) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return message.includes('macOS document access was not granted');
}

window.addEventListener('error', event => reportSilentError(event.error || event.message, 'frontend.unhandled'));
window.addEventListener('unhandledrejection', event => reportSilentError(event.reason, 'frontend.promise'));

const translations = {
  'zh-CN': {
    safeSaveCopy: "当前目录权限或文件属性不支持安全保存。原文件未更改，请将副本另存到有写入权限的文件夹。",
    backupWriteFailed: "恢复备份失败，请立即手动保存文档。",
    saveSizeExceeded: "文档超过 64 MiB。编辑内容仍在，请拆分文档后保存。",
    picGoCloudAuthRequired: "PicGo Cloud 身份验证失败，请重新登录。",
    tableCellActions: "表格单元格操作",
    tableRowAbove: "在上方插入行",
    tableRowBelow: "在下方插入行",
    tableColLeft: "在左侧插入列",
    tableColRight: "在右侧插入列",
    tableDeleteRow: "删除当前行",
    tableDeleteColumn: "删除当前列",
    tableViewImage: "查看大图",
    tableSizeImage: "调整尺寸",
    imageNotLoaded: "图片尚未加载，暂时无法查看大图。",
    tableImageUnclear: "无法确定要调整哪张图片，请在单元格中编辑图片源码。",
    exportSourceChanged: '文档已切换或更新，本次导出已取消。请重新导出。',
    imageInsertionChanged: '原插入位置已修改，未插入图片，请重新选择位置后插入。',
    imageSettingsWorking: '处理中…',
    recoveryReview: '恢复草稿', recoveryLater: '稍后处理', recoveryAvailable: '发现旧草稿，已保留独立备份。可点击顶部“恢复草稿”查看。',
    recoverySafeDescription: '上次未保存的内容已保留为独立备份。请先保存当前编辑，再恢复草稿；也可稍后处理，或在“更多 → 文档工具 → 文档安全”另存恢复副本。',
    recoverySaveFirst: '请先保存当前文档的修改，再恢复旧草稿。两份内容均保持不变。', recoveryChanged: '当前文档已变化，未应用恢复内容。请保存后重新恢复。',
    recoveryCancel: '取消恢复', recoveryRestoring: '正在读取草稿…',
    tablePasteLimit: '粘贴超出表格容量（扩展后的总尺寸最多 20 行、12 列，内容最多 500,000 字符），原内容未改变。',
    tablePasteShape: '无法按单元格粘贴：请使用列数一致、无合并单元格、图片或表格外正文的文字表格。原内容未改变。',
    recoveryRestoredCopy: '原文件无法读取，已恢复为独立新草稿。保存会写入当前草稿位置，也可另存为；原文件保持不变。',
    formulaEditStale: '文档或公式内容已变化。未写入任何修改，请关闭后重新打开公式。',
    formulaReplaceDraftConfirm: '重新生成公式会替换手动编辑的源码，是否继续？',
    formulaSyntaxError: '公式无法解析，请检查下方提示与源码；未写入文档。',
    formulaIncomplete: '请填写公式中的空位（可按 Tab 切换），填写完整后即可插入。',
    formulaMatrixPosition: '请先点击矩阵中的一个单元格，再增删行列；公式未改动。',
    formulaInlineMultiline: '行内公式不能包含换行，请选择“块级公式”或“编号公式”；源码已保留。',
    formulaTableInline: '表格单元格仅支持单行的行内公式。请选择“行内公式”；需要放大时可使用“大号”。草稿已保留。',
    formulaTablePipe: '表格内不能使用未转义的竖线 |；公式中请使用 \\vert 或 \\lVert、\\rVert。草稿已保留。',
    formulaDelimiterInvalid: '公式分隔符与内容冲突，未写入文档。请改用块级公式，或在高级源码中使用 \\(...\\) 包住完整行内公式；输入已保留。',
    formulaDisplay: '公式显示', formulaDisplayPreview: '公式排版', formulaDisplaySource: '公式源码',
    diagramDisplay: '图表显示', diagramDisplayPreview: '显示图表', diagramDisplaySource: '图表源码',
    formulaVariableInvalid: '变量或函数名称请使用单个英文字母 (A–Z, a–z)、LaTeX 符号或带下标的名称（如 x、\\theta、x_1），不要填写括号或运算式。复杂表达式请使用自定义公式。',
    formulaVariablesInvalid: '请填写 1–16 个逗号分隔的变量，不能有空项。',
    formulaMatrixInvalid: '矩阵单元格不能为空或含外层分行／分列指令；3×3 矩阵每行须为 3 项，以逗号分隔。括号、分组或嵌套矩阵内的逗号会保留；请补全括号，复杂结构可用自定义公式。',
    formulaSearchPlaceholder: '名称、学科或关键词', formulaSearchLabel: '搜索公式模板', formulaSearchClear: '清除',
    formulaVisualTitle: '可视化编辑', formulaStructureToolbar: '公式结构工具栏', formulaParameters: '模板参数', formulaAdvanced: '高级：查看／修改源码',
    formulaInlineLayout: '行内排版', formulaLayoutNormal: '常规排版', formulaLayoutLarge: '大号排版', formulaLayoutHint: '仅改变当前行内公式的排版，展开分数和求和符号，不改为独立一行。',
    formulaVisualEditHint: '直接在公式中修改，或展开模板参数；保存后原位替换，源码位于“高级”。', formulaVisualWizardHint: '选择模板填写参数，或用结构按钮直接编辑公式；源码位于“高级”。',
    formulaChemicalContent: '化学内容（如 H2SO4、2H2 + O2 -> 2H2O）', formulaChemicalHint: '化学内容作为整体保留；请在模板参数中修改元素、系数、电荷和反应箭头。',
    formulaStructure_removeRow: '矩阵删行', formulaStructure_removeColumn: '矩阵删列',
    formulaVisualLoading: '正在准备离线公式编辑器…', formulaVisualHint: '点击公式中的位置即可修改；方向键移动，Tab 切换空位。下方是最终阅读效果。',
    formulaVisualFallback: '此公式暂不能无损地可视化编辑，原源码已保留。请在高级源码中修改，或选择模板填写参数。',
    formulaStructure_fraction: '分数', formulaStructure_root: '根号', formulaStructure_power: '上标', formulaStructure_subscript: '下标', formulaStructure_integral: '积分', formulaStructure_sum: '求和', formulaStructure_parentheses: '括号', formulaStructure_matrix: '矩阵',
    formulaStructure_pi: 'π', formulaStructure_theta: 'θ', formulaStructure_infinity: '∞', formulaStructure_times: '×', formulaStructure_plusminus: '±', formulaStructure_undo: '撤销', formulaStructure_redo: '重做', formulaStructure_addRowAfter: '矩阵加行', formulaStructure_addColumnAfter: '矩阵加列',
    formulaSearchCount: '{count} 个模板', formulaSearchEmpty: '没有匹配的模板。试试其他关键词、选择“全部”或清除搜索。',
    bodyLineSpacing: '正文行距', lineSpacingCompact: '紧凑（1.5 倍）', lineSpacingStandard: '标准（1.86 倍）', lineSpacingRelaxed: '舒展（2 倍）', lineSpacingLoose: '宽松（2.25 倍）',
    bodyStyle: '正文风格', bodyStyleDefault: '默认（跟随软件）', bodyStyleModern: '现代简洁', bodyStyleClear: '清晰易读', bodyStyleBook: '书籍阅读', bodyStyleClassic: '经典文档', bodyStyleLiterary: '文艺随笔', bodyStyleHandwritten: '手写气息', bodyStyleGentle: '柔和圆润', bodyStyleMagazine: '杂志风格', bodyStyleTechnical: '技术文档', bodyStyleMono: '等宽正文', bodyStyleLegacy: '原有自定义搭配',
bodyTypography: '正文与公式设置', bodyChineseFont: '中文正文字体', bodyEnglishFont: '英文正文字体', fontFollowApp: '跟随软件字体', bodyFontSans: '无衬线（微软雅黑 / 苹方）', bodyFontArial: 'Arial（无衬线）', bodyFontGeorgia: 'Georgia（衬线）', bodyFontTimes: 'Times New Roman（衬线）', bodyFontVerdana: 'Verdana（无衬线）', formulaTextSize: '公式字号', formulaSizeSmall: '小', formulaSizeStandard: '标准', formulaSizeLarge: '大', typographyHint: '切换后直接预览当前文档；保存后记忆，取消恢复原设置。左右正文同步，界面与代码不变。', typographyFallbackHint: '使用本机字体，未安装时自动回退；公式保留 KaTeX 数学字体，仅调整大小。', typographySample: '混合文字与公式预览', typographyReset: '恢复默认', typographySaved: '正文与公式设置已保存', typographySaveFailed: '设置保存失败，已恢复原有显示，请重试。',
    documentTools: '文档工具',
    librarySearchHint: '搜索文件名或正文', librarySearchClear: '清除文件搜索', librarySearching: '正在搜索正文…', librarySearchingFound: '已找到 {count} 个文件，继续搜索…', librarySearchCount: '找到 {count} 个文件', librarySearchPartial: '{count} 个结果 · {skipped} 个文件未能检索正文', librarySearchFailed: '正文搜索未完成，当前结果可能不完整',
    conflictDraftStale: '当前编辑或磁盘版本已变化，之前的合并草稿已过期。是否丢弃旧草稿，基于当前编辑重新合并？取消会保留旧草稿，但不会应用。',
    conflictTitle: '文档发生冲突', conflictHint: '磁盘文件已变化，自动保存已暂停。对比后选择保留、另存或手动合并；不会自动覆盖。',
    conflictDisk: '磁盘版本（只读）', conflictCurrent: '当前编辑（只读）', conflictKeep: '保留当前编辑', conflictUseDisk: '使用磁盘版本', conflictCopy: '另存副本', conflictMerge: '手动合并', conflictApply: '应用合并，不保存', conflictSave: '确认保存合并', conflictMergeContent: '手动合并内容（先应用到编辑器，不写入磁盘）',
    conflictLoading: '正在读取磁盘版本…', conflictUnavailable: '无法读取磁盘版本（文件可能已删除、移动或无权限）。当前编辑已保留，可另存新副本。', conflictPaused: '冲突待处理 · 自动保存暂停', conflictApplied: '合并已应用到编辑器，尚未保存。再次保存时请对比并确认。', conflictConfirmDisk: '用显示的磁盘版本替换当前编辑？不会写入磁盘；可在编辑器中撤回。', conflictCopyExists: '该路径已存在。为保护文件，请选择一个全新的文件名。', conflictChangedAgain: '磁盘版本再次变化，请重新对比并手动合并。', conflictKeepHint: '已保留当前编辑；自动保存暂停。点击保存可重新打开对比。',
    appName: '轻阅 Markdown', newFileTitle: '新建 Markdown 文件 (Ctrl+N)', newDocumentButton: '新建文档', openFileTitle: '打开文件 (Ctrl+O)', openDocument: '打开文档', openFolderTitle: '打开文件夹 (Ctrl+Shift+O)',
    toggleEditorTitle: '切换编辑/预览 (Ctrl+E)', edit: '编辑', preview: '预览', saveTitle: '保存 (Ctrl+S)', searchTitle: '在文档中查找 (Ctrl+F)',
    accentThemeTitle: '选择主题颜色', chooseAccentTheme: '选择主题颜色', colorModeTitle: '切换白天/黑夜模式', systemColorModeTitle: '临时切换白天/黑夜模式；系统下次切换时恢复自动跟随', temporaryColorModeChanged: '已临时切换为{mode}模式；系统下次切换时恢复自动跟随', lightModeName: '白天', darkModeName: '黑夜', moreTitle: '更多选项', searchPlaceholder: '在文档中查找…', previous: '上一个', next: '下一个', close: '关闭', toastSuccess: '操作完成', toastInfo: '提示', toastWarning: '请注意', toastError: '操作失败', dismissNotification: '关闭提示',
    library: '文档库', libraryViews: '文档库视图', recentReading: '最近阅读', favoriteDocuments: '收藏文档', resourceExplorer: '资源浏览器', recentTab: '最近', favoritesTab: '收藏', explorerTab: '资源', explorerTabTitle: '打开资源浏览器；再次点击可更改文件夹', refreshExplorer: '刷新资源浏览器', collapseSidebar: '收起侧栏', expandSidebar: '展开侧栏', referenceDocuments: '参考文档', chartExamples: '图表范例', formulaExamples: '公式范例', formatExamples: '格式范例', chartExamplesTitle: '查看全部图表格式范例', formulaExamplesTitle: '查看全部学科公式范例', formatExamplesTitle: '查看全部 Markdown 文本格式范例', chartExamplesDescription: '覆盖 Mermaid 与数据图表', formulaExamplesDescription: '覆盖全部学科公式', formatExamplesDescription: '覆盖所有文本与排版格式', referenceOpenFailed: '无法打开参考文档', referenceReadOnly: '内置参考文档为只读；如需修改，请先另存为副本', referenceReadOnlyTitle: '内置参考文档（只读）', openDocumentFolder: '打开文档文件夹',
    browseMarkdown: '集中浏览你的 Markdown', welcomeTitle: '阅读与编辑，都更简单',
    welcomeDescription: '一个专注、舒适的 Markdown 阅读与编辑空间。<br>打开文档，沉浸在文字本身。', openMarkdown: '打开 Markdown 文档',
    openFolder: '打开文件夹', quickOpenHint: '快速打开，也可以将文件拖到这里', revealFile: '定位文件', revealFileTitle: '在资源管理器中显示', aiSummaryGenerate: 'AI总结生成', aiSummaryGenerateTitle: '使用 AI 总结当前文档', aiSummaryDialogTitle: 'AI文档总结', aiSummaryPanelTitle: 'AI 文档速览', aiSummaryClose: '关闭文档速览', aiSummaryReading: 'AI 正在快速阅读文档', aiSummaryAnalysing: '正在提炼关键信息', aiSummaryFinishing: '正在生成快速摘要', aiSummaryProgressMeta: '{provider} · {model} · 已用时 {seconds} 秒', aiSummaryReady: '约 5–10 秒可读完', aiSummaryGenerating: '总结中…', aiSummaryFailed: 'AI 总结失败', aiSummaryConsent: '我确认将当前整篇文档发送给所选 AI 服务生成速览', aiSummaryConfirm: '确认并开始总结', aiSummaryNeedConsent: '请先确认同意发送当前文档', closePreview: '关闭预览', closePreviewTitle: '关闭当前预览并返回首页',
    homeQuickStart: '快速上手', homeExamplesTitle: '从完整案例开始', homeExamplesDescription: '打开内置案例，直接查看所有图表、学科公式和 Markdown 排版格式。', homeShortcutEyebrow: '效率指南', homeShortcutsTitle: '功能快捷键', homeShortcutsDescription: '下列快捷键在对应页面生效。', homeShortcutsDescriptionWindows: '当前为 Windows / Linux 快捷键，使用 Ctrl 组合键。', homeShortcutsDescriptionMac: '当前为 macOS 快捷键，使用 Cmd 组合键。',
    shortcutFiles: '文档与文件', shortcutReading: '阅读与编辑', shortcutFormatting: '文字格式', shortcutNew: '新建文档', shortcutOpen: '打开文档', shortcutOpenFolder: '打开文件夹', shortcutSave: '保存文档', shortcutSaveAs: '另存为', shortcutPrint: '打印文档', shortcutEditPreview: '切换编辑/预览', shortcutSearch: '查找内容', shortcutZoomIn: '放大文字', shortcutZoomOut: '缩小文字', shortcutZoomReset: '恢复字号', shortcutUndo: '撤回', shortcutRedo: '重做', shortcutBold: '加粗', shortcutItalic: '斜体', shortcutLink: '插入链接', shortcutStrike: '删除线', shortcutHighlight: '高亮',
    print: '打印', printTitle: '打印文档', moreDocumentActions: '更多', readingEnd: '阅读结束', livePreview: '实时预览', readingEffect: '阅读效果', previewLocateHint: '右键定位到编辑器 · 第 {line} 行', markdownEditorLabel: 'MARKDOWN 编辑器',
    untitledDocument: '未命名文档', saved: '已保存', unsaved: '尚未保存', autoSaved: '已自动保存', saveAs: '另存为', exitEdit: '退出编辑', markdownEditorAria: 'Markdown 编辑器', largeDocumentOptimized: '已启用大文档优化：预览将延迟刷新，并暂停全文拼写扫描',
    recoveryLabel: '异常恢复', recoveryTitle: '发现未保存的编辑内容', recoveryDescription: '轻阅在上次异常结束前保存了一份恢复副本。你可以继续编辑，或放弃副本并以磁盘文件为准。', recoveryDocument: '恢复文档', recoverySavedAt: '快照时间', recoveryDiscard: '放弃恢复内容', recoveryRestore: '恢复并继续编辑', recoveryFailed: '无法读取恢复内容，磁盘文件未受影响', recoveryRestored: '已恢复上次未保存的编辑内容', unsavedCloseLabel: '文档更改', unsavedTitle: '尚未保存', unsavedCloseDescription: '文档中的更改尚未保存。是否在退出前保存？', save: '保存', dontSave: '不保存', savingDocument: '正在保存…',
    codeLang: '选择编程语言', codeNoLang: '无语言（纯文本）',
    liveEditing: '即时渲染', sourceEditing: '源码', editorPresentationLabel: '编辑显示方式', liveEditingHint: '即时渲染自动关闭分栏预览，源码自动打开；也可单独恢复或关闭预览',
    editorShortcut: '<kbd>Ctrl</kbd> + <kbd>S</kbd> 保存　 <kbd>Ctrl</kbd> + <kbd>E</kbd> 预览', backToTop: '回到顶部', backToTopAria: '回到文档顶部',
    toc: '本页目录', tocViewMode: '目录显示方式', tocTreeMode: '折叠目录', tocFlatMode: '平铺目录', tocSearchPlaceholder: '搜索标题', clearTocSearch: '清除标题搜索', tocNoMatches: '没有匹配的标题', openCompactToc: '展开本页目录', closeCompactToc: '收起本页目录', dynamicTocTitle: '目录', expandTocSection: '展开“{title}”', collapseTocSection: '折叠“{title}”', releaseToOpen: '松开以打开文档', interfaceLanguage: '界面语言', softwareFont: '软件字体', fontSystem: '系统默认', fontSans: '无衬线', fontSerif: '衬线', fontRounded: '圆体', fontSongti: '宋体', fontKaiti: '楷体', fontChanged: '软件字体已切换', fontSaveFailed: '无法保存字体设置', defaultApp: '设为默认 MD 应用', windowsSettings: 'Windows 设置',
    exportHTML: '导出 HTML', htmlExported: 'HTML 网页已导出', htmlExportFailed: 'HTML 导出失败', exportFileInUse: '导出文件正被其他程序占用，请关闭该文件后重试，或选择其他文件名', exportDocumentTooLarge: '渲染后的文档超过 96 MiB 导出上限。请压缩大图片或拆分文档后重试', exportSourceDocumentTooLarge: '源文档超过 64 MiB 导出上限。请拆分文档后重试', exportImageResourceFailed: '部分图片无法读取，已停止导出，避免生成缺失内容的图片。请检查原图片后重试',
    zoomIn: '放大文字', zoomOut: '缩小文字', zoomReset: '恢复字号', textSizePresets: '文字大小调节', textSizeControl: '文字大小', fontScaleDefault: '默认 100%', fontScaleShortcuts: '<span class="font-scale-shortcut"><kbd>Ctrl +</kbd><em>放大</em></span><span class="font-scale-shortcut"><kbd>Ctrl −</kbd><em>缩小</em></span><span class="font-scale-shortcut"><kbd>Ctrl 0</kbd><em>默认</em></span>', fontScaleAuto: '自动适配显示器', autoFontScaleEnabled: '已自动适配显示器：{percent}%', exportDocument: '导出文档', exportWord: '导出 Word', exportPDF: '导出 PDF', systemPrint: '系统打印', wordExported: 'Word 文档已导出', wordExportFailed: 'Word 导出失败', pdfExportHint: '请在系统打印窗口中选择“Microsoft Print to PDF”或“存储为 PDF”', pdfTutorialLabel: 'PDF 导出指南', pdfTutorialTitle: '使用系统打印保存 PDF', pdfTutorialIntro: '为了尽量保持 Markdown 预览中的表格、代码块和图片样式，轻阅将打开系统打印窗口。请按下面步骤保存为 PDF。', pdfTutorialStep1Title: '打开系统打印', pdfTutorialStep1Text: '点击下方继续按钮，等待打印窗口出现。', pdfTutorialStep2Title: '选择 PDF 选项', pdfTutorialStep2Text: 'Windows 选择“Microsoft Print to PDF”；macOS 选择“存储为 PDF”。', pdfTutorialStep3Title: '选择位置并保存', pdfTutorialStep3Text: '确认打印后，输入文件名并选择保存目录。', pdfWindowsPrintTitle: '打印', pdfPrinterLabel: '打印机', pdfPagesLabel: '页面', pdfAllPages: '全部', pdfPrintButton: '打印', pdfWindowsCallout: '在“打印机”中选择 Microsoft Print to PDF', pdfMacPrintTitle: '打印', pdfSelectedPrinter: '已选择的打印机', pdfPresetsLabel: '预设', pdfDefaultPreset: '默认设置', pdfSaveAsPDF: '存储为 PDF…', pdfMacCallout: '打开左下角 PDF 菜单并选择“存储为 PDF”', pdfTutorialNote: '打印窗口由操作系统提供，实际界面可能因系统版本略有不同。', pdfContinueToPrint: '继续并打开打印窗口', exportNoDocument: '请先打开一个文档', printDocument: '打印文档', copy: '复制', copied: '已复制',
    clipboardOptions: '复制选项', copyAsMarkdown: '复制为 Markdown', copyAsPlainText: '复制为纯文本', copiedAsMarkdown: '已复制 Markdown 源码', copiedAsPlainText: '已复制纯文本', clipboardCopyFailed: '无法写入剪贴板', richPasteConverted: '已将网页或 Word 富文本转换为 Markdown',
    spellcheck: '拼写检查', spellcheckEnabled: '标记英文错词', spellcheckLanguage: '词典语言', spellcheckAuto: '自动', spellcheckUS: 'English (US)', spellcheckGB: 'English (UK)', clearPersonalDictionary: '清空个人词典', personalDictionaryCount: '{count} 个词', spellcheckLoadFailed: '拼写词典加载失败', spellingSuggestions: '拼写建议', noSpellingSuggestions: '暂无纠错建议', ignoreSpellingWord: '在本文中忽略', addToPersonalDictionary: '加入个人词典', spellingIgnored: '已在本文中忽略“{word}”', spellingAdded: '已将“{word}”加入个人词典', clearPersonalDictionaryConfirm: '确定清空个人词典吗？已加入的词将重新参与拼写检查。', personalDictionaryCleared: '个人词典已清空', personalDictionaryEmpty: '个人词典中还没有词',
    docWidth: '文档宽度', widthNarrow: '窄', widthMedium: '中', widthWide: '宽', widthFull: '全宽', docWidthChanged: '文档宽度：{level}',
    editorLayout: '编辑布局', editorOnly: '仅编辑', hideLivePreview: '关闭实时预览（仅编辑）', restoreLivePreview: '恢复预览', previewOnLeft: '预览在左', editorOnLeft: '编辑在左', swapEditorLayout: '切换编辑与预览位置', editorLayoutChanged: '编辑布局：{layout}',
    bodyFontScale: '文字字号 {percent}%', recentOpened: '最近打开', pinnedRecentGroup: '置顶', ordinaryRecentGroup: '最近', pinnedRecent: '已置顶', pinRecent: '置顶', unpinRecent: '取消置顶', pinRecentAdded: '已置顶文档', pinRecentRemoved: '已取消置顶', pinRecentUnavailable: '文件已不可用，未能置顶；最近列表已重新同步', reorderPinnedRecent: '拖动或使用上下方向键调整“{name}”的置顶顺序', pinnedOrderPosition: '已将“{name}”移到置顶第 {position} 项，共 {total} 项', pinRecentSaveFailed: '置顶状态保存失败，已恢复并重新同步', pinnedOrderSaveFailed: '置顶顺序保存失败，已恢复并重新同步', favorited: '已收藏', favoriteDocument: '收藏文档', unfavoriteDocument: '取消收藏', favoriteAdded: '已收藏文档', favoriteRemoved: '已取消收藏，原文件未删除', recentContextHint: '右键打开文档操作菜单', recentContextMenuTitle: '文档操作', recentEdit: '编辑', recentSaveAs: '另存为', recentReveal: '打开所在文件夹', recentRemove: '移除', recentRevealFailed: '无法打开文件所在目录', recentMissing: '文件不存在', recentMissingTitle: '文件已删除、移动，或所在磁盘当前不可用', currentDocumentMissing: '原文件已移动或删除，当前预览内容已保留', recentMissingAria: '{name}，文件不存在', recentRemoved: '已从最近阅读中移除，原文件未删除', emptyRecent: '还没有最近文档', emptyFavorites: '还没有收藏文档', emptyExplorer: '请先打开一个文件夹',
    markdownDocument: 'Markdown 文档', documentTypeFile: '文件', documentTypeNoExtension: '无后缀', documentTypeText: '文本文件', documentTypeTextPack: 'TextPack 文档包', documentTypeTextBundle: 'TextBundle 目录包',
    discardConfirm: '当前文档有尚未保存的更改。\n\n确定要放弃更改并继续吗？', previewError: '暂时无法渲染当前内容',
    readingTime: '约 {minutes} 分钟 · 原文 {words} 个字符（不含空白）', renderFailed: 'Markdown 渲染失败', openFailed: '无法打开这个文件', macAccessNotGranted: '未获得该文档的访问权限，请重新选择原文件并确认打开',
    editorPosition: '第 {line} 行，第 {column} 列', saveAsDone: '文档已另存为', saveDone: '文档已保存', saveFailed: '保存失败，请检查文件权限', saveAsRequired: '需要另存为', editPermissionDenied: '当前文件无编辑权限，可能是微信缓存只读或正被其他程序占用。请另存为可编辑副本后再编辑', editPermissionLabel: '编辑权限', editPermissionTitle: '当前文件无法直接编辑', editPermissionDescription: '轻阅无法获得这个文件的写入权限。原文件不会被修改或删除。', currentDocument: '当前文档', possibleReasons: '可能原因', permissionReasonCache: '文件来自微信、企业微信等应用的只读缓存目录', permissionReasonReadOnly: '文件或所在目录被设置为只读，当前账号没有写入权限', permissionReasonLocked: '文件正被其他程序占用或锁定', editPermissionGuide: '建议另存为一个可编辑副本。保存成功后，轻阅会自动打开副本并进入编辑模式。', saveCopyAndEdit: '另存为副本并编辑', saveAsRequiredHint: '原文件可能来自微信缓存、处于只读状态或正被其他程序占用，请另存为后继续编辑', saveAsFallback: '原文件无法直接写入，已为你打开“另存为”',
    folderOpenFailed: '无法打开文件夹中的文档', defaultAppHint: '请在 Windows“默认应用”中为 .md 或 .textpack 选择轻阅 Markdown；默认应用需由你确认。', defaultAppFailed: '无法准备文件关联或打开默认应用设置，请重试，或在 Windows 设置中手动选择应用。', dropUnsupported: '请拖入 Markdown、文本、TextPack 或 TextBundle 文档',
    exportCenter: '导出中心', exportFormatsCount: '12 种导出格式', exportEyebrow: '导出', exportCenterHint: '选择用途和格式，轻阅会自动采用合适的导出设置。', exportCategoryDocument: '文档', exportCategoryWeb: '网页', exportCategoryImage: '图片', exportAdvancedFormats: '更多专业格式', exportAdvancedHint: '需要 Pandoc', exportPreset: '导出预设', currentExportSettings: '当前设置', presetName: '预设名称', presetNamePlaceholder: '例如：公众号长图', savePreset: '保存预设', deletePreset: '删除', exportFormat: '导出格式', exportFormatWord: 'Word 文档', exportFormatStyledHTML: '带样式网页', exportFormatPlainHTML: '无样式网页', exportFormatPDF: '系统打印', exportFormatPNG: '高清图片', exportFormatJPEG: '压缩图片', exportFormatEPUB: '电子书', exportFormatRTF: '富文本', exportFormatODT: '开放文档', exportFormatLatex: '排版源码', exportFormatCustom: '自定义格式', exportHeaderFooter: '页眉与页脚', exportVariablesHint: '支持 {title}、{date}、{page}', exportHeader: '页眉', exportFooter: '页脚', exportHeaderPlaceholder: '例如：{title}', exportFooterPlaceholder: '例如：第 {page} 页', exportHeaderFooterHint: 'PDF 会重复显示在每页；其他格式显示在文档开头和结尾。', imageExportOptions: '图片选项', imageResolution: '清晰度', pandocNotDetected: '尚未检测到 Pandoc', pandocDetected: '已检测到 {version}', pandocPathPlaceholder: '自动检测或选择 pandoc', pandocSetupHint: '此格式需要 Pandoc。轻阅会先自动检测；没有安装时再选择安装或指定文件。', detectPandoc: '重新检测', selectPandoc: '选择文件', installPandoc: '安装 Pandoc ↗', pandocWriter: '输出 writer', fileExtension: '文件扩展名', pandocArguments: '自定义 Pandoc 命令参数', pandocSecurityHint: '参数直接传给 Pandoc，不经过系统 shell；输出路径始终由保存窗口决定。', exportNow: '立即导出', exporting: '正在生成，请稍候…', exportingImageSlices: '正在生成图片：{current}/{total}', exportSucceeded: '文档已导出', exportFailed: '导出失败', pandocRequired: '此格式需要先安装或选择 Pandoc', presetSaved: '导出预设已保存', presetDeleted: '导出预设已删除', presetNameRequired: '请输入预设名称', imageExportTooTall: '文档过长，无法生成图片，请缩短文档后重试', imageExportBlank: '图片渲染异常，未保存空白图片；请重试', exportDescriptionDocx: '保留标题、表格、代码、公式与图片，可继续编辑。', exportDescriptionHtml: '独立网页，保留当前主题、代码高亮与文档样式。', exportDescriptionHtmlPlain: '仅输出语义化 HTML，不附带主题或排版 CSS。', exportDescriptionPdf: '通过系统打印生成 PDF。', exportDescriptionPng: '自动以 2× 清晰度生成便于阅读的连续 PNG 图片。', exportDescriptionJpeg: '自动以 2× 清晰度生成体积更小的连续 JPEG 图片。', exportDescriptionEpub: '通过 Pandoc 生成适合电子阅读器的 EPUB 电子书。', exportDescriptionRtf: '通过 Pandoc 生成可由多数文字处理软件打开的 RTF。', exportDescriptionOdt: '通过 Pandoc 生成 LibreOffice 等支持的开放文档。', exportDescriptionLatex: '通过 Pandoc 生成可继续排版的 LaTeX 源文件。', exportDescriptionMediawiki: '通过 Pandoc 转换为 MediaWiki 标记文本。', exportDescriptionCustom: '指定 Pandoc writer 和扩展名，导出自定义格式。',
    imageOutputMode: '输出方式', imageOutputPages: 'A4 高清分页（推荐）', imageOutputLong: '单张长图（仅适合短文档）', imageOutputHint: '按 A4 高度逐页独立渲染，文字不会被整张缩小；选择单张长图时，超过 3 页的长文档也会自动改为 A4 高清分页。', exportingImagePages: '正在生成 A4 高清图片：{current}/{total}', longImageAutoPaged: '文档过长，已自动改为 {count} 张 A4 高清图片，避免整张缩小后模糊',
    languageChanged: '界面语言已切换为简体中文', about: '关于', aboutProductLabel: 'MARKDOWN 阅读与编辑器',
    aboutVersion: '版本 3.5.0', aboutDescription: '一款专注、美观、跨平台的 Markdown 阅读与编辑工具，支持实时预览、语法高亮、目录导航、最近阅读和文档收藏。',
    authorEmail: '作者邮箱', officialWebsite: '官方网站', openSourceAddress: '开源地址', aboutLicense: '基于 MIT 许可证开源', done: '完成',
    usageAnalytics: '参与产品改进计划', usageAnalyticsDescription: '此开关仅控制异常回传。勾选后，软件发生异常时会静默提交已清理的错误日志。无论是否勾选，每天最多提交一次匿名活跃记录；不会上传文档内容、文件名、文件路径或联系方式。', usageAnalyticsEnabled: '已参与产品改进计划', usageAnalyticsDisabled: '已关闭异常自动回传', usageAnalyticsSaveFailed: '无法保存产品改进计划设置',
    feedback: '意见反馈', feedbackShortHint: '建议与异常', feedbackLabel: '帮助我们改进', feedbackTitle: '意见反馈', feedbackIntro: '告诉我们你的建议或遇到的问题。邮箱和手机均为选填，仅用于需要进一步确认时联系你。', feedbackType: '反馈类型', feedbackFeature: '功能建议', feedbackFeatureHint: '希望新增或优化的功能', feedbackBug: '功能异常', feedbackBugHint: '功能无法使用或结果不正确', feedbackDescription: '反馈说明', feedbackDescriptionPlaceholder: '请描述期望效果、操作步骤或异常现象', feedbackEmail: '联系邮箱（选填）', feedbackPhone: '手机号码（选填）', feedbackPhonePlaceholder: '用于必要时联系', feedbackImages: '上传图片（选填）', feedbackImagesHint: '最多 5 张 PNG、JPG 或 WebP；单张不超过 5 MiB，合计不超过 15 MiB。', selectImages: '选择图片', removeImage: '移除图片', softwareVersion: '软件版本', systemVersion: '系统版本', feedbackPrivacy: '提交后，以上反馈内容、联系方式、所选图片及版本信息将发送到轻阅官网服务器；服务器会记录请求 IP 并解析所在城市，不会上传当前文档。', submitFeedback: '提交反馈', feedbackSubmitting: '正在提交反馈…', feedbackSubmitted: '感谢反馈，我们会认真查看', feedbackSubmitFailed: '反馈提交失败', feedbackImageSelectFailed: '无法选择反馈图片', feedbackNeedDescription: '请至少填写 5 个字的反馈说明',
    checkForUpdates: '检查更新', checkingForUpdates: '正在检查更新…', updateAvailableLabel: '软件更新', updateAvailable: '发现新版本',
    textStyle: '文字样式（正文／标题）',
    currentVersion: '当前版本', latestVersion: '最新版本', releaseNotes: '更新说明', noReleaseNotes: '此版本暂无更新说明。',
    updateInlineHint: '应用内自动下载并安装，无需手动下载安装包', openDownloadPage: '打开下载链接', alreadyLatest: '当前已是最新版本', updateCheckFailed: '检查更新失败，请稍后重试',
    updateBannerLabel: '有新版本', updateBannerOpen: '更新', updateBannerDismiss: '关闭更新提示，7 天内不再显示', updateBannerFallback: '查看本次新增功能与体验优化', updateBannerCount: '含 {count} 个版本更新', updateHistoryTruncated: '展示最近 {count} 个版本的更新说明，更新后也会包含更早版本的改进。', updateReminderSaveFailed: '未能保存提醒偏好，更新提示尚未暂停，请重试。',
    updateNotesTruncated: '此版本更新说明较长，此处仅展示部分。', viewCompleteReleaseNotes: '查看官网更新日志',
    downloadAndUpdate: '一键更新', manualMacUpdateTitle: '此版本需要一次手动升级', manualMacUpdateDescription: 'macOS 2.5.0 使用了旧更新格式，无法安全替换完整应用。请从官网下载安装一次最新版；之后即可继续使用应用内自动更新。', manualMacUpdateButton: '打开官网下载新版', unsafeWindowsUninstallerTitle: '无法确认卸载程序安全性', unsafeWindowsUninstallerDescription: '当前卸载程序无法确认安全或无法完成风险处理，已原样保留，应用内更新暂不可用。请勿手动运行未知卸载程序；备份重要文档后，下载完整安装包并选择新的专属目录安装。', unsafeWindowsUninstallerButton: '下载完整安装包', installerRepairRequired: '需要修复安装组件', unsafeUninstallerDialogLabel: '安装安全警告', unsafeUninstallerDialogTitle: '当前卸载程序存在重大缺陷', unsafeUninstallerDialogDescription: '检测到当前安装使用旧版卸载程序。该版本卸载时可能误删安装目录内由你创建的文档及其他文件。为避免数据损失，请不要卸载或继续使用热更新；请下载完整安装包并覆盖安装安全版本。安装前请先备份安装目录中的重要文件。', unsafeUninstallerDialogNote: '完成覆盖安装后，新版安全卸载程序会自动替换旧文件，之后即可恢复应用内更新。', unsafeUninstallerLater: '稍后处理', unsafeUninstallerDownload: '下载安全版本', downloadingUpdate: '正在下载更新… {percent}%', preparingUpdate: '正在安装更新…', updateFailed: '更新失败，请稍后重试', updateBlockedByUnsavedChanges: '请先保存当前文档再更新',
    formatToolbar: 'Markdown 格式工具栏', undoTitle: '撤回 (Ctrl+Z)', formatPainter: '格式刷', formatPainterTitle: '格式刷：复制选中文本的格式，再选中目标文本即可自动应用', formatCopied: '已复制格式，选中目标文本后自动应用', formatApplied: '格式已应用', formatNeedSelection: '请先选中要复制格式的文本', formatCleared: '已取消格式刷', heading: '标题', paragraph: '正文', heading1: '标题 1', heading2: '标题 2', heading3: '标题 3', heading4: '标题 4', heading5: '标题 5', heading6: '标题 6',
    boldTitle: '加粗 (Ctrl+B)', italicTitle: '斜体 (Ctrl+I)', strikethroughTitle: '删除线 (Ctrl+Shift+X)', highlightTitle: '高亮 (Ctrl+Shift+H)', textColorTitle: '文字颜色', textColorMenu: '选择文字颜色', textColorDefault: '默认颜色', textColorOption: '颜色', coloredText: '彩色文字', linkTitle: '插入链接 (Ctrl+K)', inlineCode: '行内代码', codeBlock: '代码块', quote: '引用', unorderedList: '无序列表', orderedList: '有序列表', taskList: '任务列表', horizontalRule: '分隔线', insertTable: '插入表格', insertImage: '插入图片', imageAlt: '图片说明',
    moreFormats: '更多格式', toolbarOverflow: '折叠的工具栏格式', extendedFormats: '扩展格式', boldItalic: '粗斜体', underline: '下划线', superscript: '上标', subscript: '下标', formulaBuilder: '学科公式 🔥', formulaShort: '公式', diagramBuilder: '图表生成器 🔥', diagramShort: '图表', diagramGuide: '查看图表教程 ↗', mermaidFlowchart: 'Mermaid 流程图', mermaidSequence: 'Mermaid 时序图', mermaidGantt: 'Mermaid 甘特图', mermaidDiagram: 'Mermaid 图表', mermaidRenderError: '图表语法有误', mermaidRenderHint: '请检查 Mermaid 源码，文档其他内容不受影响。', dataChart: '数据图表', dataChartRenderError: '数据图表配置有误', dataChartRenderHint: '请检查 ECharts JSON 配置，文档其他内容不受影响。', inlineMath: '行内公式', mathBlock: '块级公式', chemicalFormula: '化学公式', mathGuide: '查看公式教程 ↗', numberedMath: '编号公式', mathExpression: 'LaTeX 公式', hardBreak: '强制换行', footnote: '脚注', referenceLink: '引用式链接', collapsible: '折叠区块', keyboardKey: '键盘按键', autolink: '自动链接', escapeSyntax: '转义符号', htmlBlock: 'HTML 区块', comment: '注释', footnotes: '脚注', footnoteText: '脚注内容', referenceName: '引用名称', collapsibleTitle: '折叠标题',
    markdownTool: 'MARKDOWN 工具', tableDialogHint: '直接编辑单元格。拖动行或列可调整顺序，拖动列边缘可调整列宽。每列可单独设置对齐方式。', visualTableEditor: '可视化表格编辑', editTable: '编辑表格', insertTableAction: '插入表格', saveTable: '保存表格', rows: '行数', columns: '列数', columnNumber: '第 {number} 列', headerRow: '表头', rowNumber: '第 {number} 行', addRow: '添加行', addColumn: '添加列', deleteRow: '删除行', deleteColumn: '删除列', alignment: '对齐', alignLeft: '左对齐', alignCenter: '居中', alignRight: '右对齐', dragTableHint: '拖动手柄调整行列顺序', resizeTableHint: '拖动列边界调整宽度', tableCellPlaceholder: '填写内容', tableMinimumSize: 'Markdown 表格至少需要 2 行、1 列', cancel: '取消', insert: '插入', newFileFailed: '无法新建文档', imageSelectFailed: '无法导入图片', imageImported: '图片已复制到 assets 资源目录', imagePasteFailed: '无法粘贴图片', languageSaveFailed: '无法保存语言设置，请重试', imageDialogHint: '选择本地图片或粘贴在线链接；本地图片会自动复制到 assets 资源目录。', imageUrlLabel: '图片链接', imageUrlPlaceholder: 'https:// 或 http:// 链接', imageAltPlaceholder: '可选的图片说明', imageWidth: '显示宽度', imageWidthHint: '拖拽和粘贴图片也会使用此宽度', localImage: '本地图片…', imageUrlInvalid: '请输入有效的 http:// 或 https:// 链接',
    chooseImage: '选择图片…', imageUploadSettings: '图床设置', imageUploadSettingsAction: '设置 5 种图片方式', imageStorageSupportTitle: '支持 5 种图片存储方式', imageStorageSupportList: '本地 assets · 内嵌 Base64 · PicGo Cloud · 本机 PicGo · PicGo CLI', imageUploadSettingsHint: '可直接登录 PicGo 在线图床，无需安装额外软件；也可继续使用本地 assets 或已安装的 PicGo。', imageInsertMode: '图片插入方式', localAssetsMode: '本地 assets', localAssetsModeHint: '保存相对路径，离线可用', localAssetsReadyTitle: '本地模式已就绪', localAssetsReadyHint: '图片会复制到文档旁的 assets，便于离线阅读和移动。', picGoCloudMode: 'PicGo 在线图床', picGoCloudModeHint: '浏览器登录，无需安装 PicGo', picGoCloudSetupTitle: '登录后直接上传', picGoCloudSetupHint: '将在浏览器打开 PicGo Cloud 登录页。令牌保存在本机，请求身份验证时会发送给 PicGo Cloud；免费账户提供 200 个文件、500 MB 存储空间，额度与计费以 PicGo Cloud 为准。', picGoCloudConnectedTitle: 'PicGo Cloud 已连接', loginPicGoCloud: '登录 PicGo Cloud', logoutPicGoCloud: '退出登录', testPicGoCloud: '检查连接', picGoCloudSigningIn: '请在浏览器完成 PicGo Cloud 登录…', picGoCloudChecking: '正在检查 PicGo Cloud 连接…', picGoCloudConnected: '连接正常，可以启用在线图床', picGoCloudLoginFailed: 'PicGo Cloud 登录失败，请重试', picGoCloudConnectionFailed: '无法验证 PicGo Cloud 连接，请检查网络后重试。', picGoCloudLoggedOut: '已退出 PicGo Cloud', picGoMode: '本机 PicGo', picGoModeHint: '兼容已安装的 PicGo 与其他图床', picGoSetupProgress: '本机 PicGo 配置进度', picGoSetupInstallShort: '安装 PicGo', picGoSetupConfigureShort: '配置并检测', picGoSetupReadyShort: '完成', picGoSetupStep1: '第 1 步', picGoSetupInstallTitle: '安装并启动 PicGo', picGoSetupInstallHint: '此兼容模式需要安装 PicGo。安装后打开，并让它保持在后台运行。', downloadPicGo: '打开 PicGo 下载页', picGoInstalledNext: '已经安装，下一步', picGoSetupStep2: '第 2 步', picGoSetupConfigureTitle: '配置图床并开启 Server', picGoSetupConfigureHost: '在 PicGo 中配置要使用的图床。', picGoSetupEnableServer: '打开“PicGo 设置 → PicGo-Server”，确认服务已开启，端口为 36677。', picGoSetupKeepRunning: '保持 PicGo 在后台运行，然后让轻阅自动检测。', picGoSetupBack: '上一步', autoDetectPicGo: '自动检测 PicGo', picGoSetupStep3: '第 3 步', picGoSetupReadyTitle: '本机 PicGo 已连接', picGoSetupReadyHint: '保存后，粘贴、拖拽和选择的图片将自动上传；失败时仍会安全使用本地 assets。', picGoAdvancedSettings: '高级设置', picGoServerURL: 'PicGo 服务地址', picGoSecret: '服务密钥（可选）', picGoSecretPlaceholder: '留空则保留已保存密钥', clearPicGoSecret: '清除已保存密钥', picGoSecurityHint: '默认无需修改。仅允许连接本机 localhost 地址；第三方图床密钥继续由 PicGo 管理。', testPicGo: '测试连接', saveSettings: '保存设置', enablePicGo: '启用在线图床', picGoTesting: '正在自动检测 PicGo…', picGoConnected: '检测成功，可以启用本机 PicGo', picGoConnectionFailed: '没有检测到 PicGo。请确认 PicGo 正在运行并已开启 36677 端口的 PicGo-Server；如改过地址或密钥，请在高级设置中核对。', imageUploadSettingsSaved: '图床设置已保存', imageUploadSettingsSaveFailed: '图床设置保存失败', imageUploaded: '图片已上传到在线图床', picGoUploadFailedFallback: '在线图床上传失败，已自动使用本地图片', imageUploadingTitle: '正在上传图片', imageUploadPreparing: '正在准备图片…', imageUploadingCloud: '正在上传到 PicGo Cloud…', imageUploadingLocalPicGo: '正在发送到本机 PicGo…', imageUploadFinalizing: '正在生成在线链接…', imageUploadComplete: '上传完成',
formulaWizardLabel: '学科公式', formulaWizardTitle: '选择并生成公式', formulaWizardHint: '按学科选择常用公式，填写参数后直接插入 Markdown。', formulaEditTitle: '修改当前公式', formulaEditHint: '直接修改参数、公式源码或插入方式，保存后会原位替换当前公式。', formulaPreviewEditHint: '双击修改此公式', formulaSubject: '学科分类', formulaOutput: '插入方式', selectedFormula: '已选公式', equationNumber: '公式编号', formulaPreview: '实时预览', generatedMarkdown: '生成的 Markdown', insertFormula: '插入公式', saveFormulaChanges: '保存修改', formulaModeInline: '行内公式', formulaModeBlock: '块级公式', formulaModeNumbered: '编号公式', formulaInvalid: '请填写有效的公式内容',
    diagramWizardLabel: 'MERMAID 图表', diagramWizardTitle: '选择并生成图表', diagramWizardHint: '带画布图标的常用图表支持可视化编辑；其他图表可编辑源码并实时预览。', diagramCategory: '图表分类', selectedDiagram: '已选图表', diagramSource: '图表源码', diagramPreview: '实时预览', insertDiagram: '插入图表', saveDiagramChanges: '保存修改', editFlowchartVisually: '在画布中编辑流程图', visualEditorAvailable: '支持可视化编辑', structuredDiagramEditorAria: '可视化图表数据编辑器', structuredDiagramAddRow: '添加一行', structuredDiagramHint: '直接修改字段，右侧预览会实时更新。', structuredDiagramRemoveRow: '删除此行', diagramInvalid: '请输入有效的 Mermaid 图表源码', diagramFullscreen: '全屏绘图', diagramExitFullscreen: '退出全屏',
    flowchartVisualMode: '可视化编辑', flowchartSourceMode: '源码模式', flowchartVisualSafeHint: '操作会自动生成兼容 Mermaid 的源码', flowchartEditModeAria: '流程图编辑方式', flowchartEditorAria: '可视化流程图编辑器', flowchartAddAria: '添加流程图节点', flowchartCanvasAria: '可编辑流程图画布', flowchartZoomAria: '画布缩放', flowchartZoomOut: '缩小画布', flowchartZoomIn: '放大画布', flowchartZoomReset: '恢复 100%', flowchartProcess: '步骤', flowchartDecision: '判断', flowchartTerminal: '开始／结束', flowchartAddProcess: '添加处理步骤', flowchartAddDecision: '添加判断分支', flowchartAddTerminal: '添加开始或结束', flowchartConnect: '连接节点', flowchartConnectHint: '依次点击两个节点创建连线', flowchartAutoLayout: '自动排列', flowchartAutoLayoutHint: '按照流程方向自动排列', flowchartDirection: '流程方向', flowchartDirectionLR: '左 → 右', flowchartDirectionTD: '上 → 下', flowchartDirectionRL: '右 → 左', flowchartDirectionBT: '下 → 上', flowchartCanvasHint: '双击空白处添加步骤；拖动节点调整位置；连接模式下依次点击两个节点。', flowchartProperties: '所选元素', flowchartNothingSelected: '点击节点或连线后，可在这里修改。', flowchartNodeText: '节点文字', flowchartNodeShape: '节点形状', flowchartEdgeText: '连线文字', flowchartEdgeStyle: '连线样式', flowchartEdgeSolid: '箭头', flowchartEdgeDashed: '虚线箭头', flowchartEdgeThick: '粗箭头', flowchartEdgeLine: '无箭头直线', flowchartDeleteSelection: '删除所选元素', flowchartConnectActive: '请点击起点节点', flowchartConnectTarget: '再点击终点节点', flowchartVisualUnsupported: '当前源码包含子图、样式或其他高级语法，请继续使用源码模式，避免内容丢失。', flowchartNodeDefault: '新步骤', flowchartDecisionDefault: '是否满足条件？', flowchartTerminalDefault: '开始／结束',
    resizeSidebar: '拖动调整文档库宽度', resizeToc: '拖动调整目录宽度', resizeEditor: '拖动调整预览宽度'
  },
  en: {
    safeSaveCopy: "Cannot save safely here due to folder permissions or file attributes. The original is unchanged. Save a copy in a writable folder.",
    backupWriteFailed: "Recovery backup failed. Save the document manually now.",
    saveSizeExceeded: "Document exceeds 64 MiB. Your edits are still in the editor. Split the document before saving.",
    picGoCloudAuthRequired: "PicGo Cloud authentication failed. Sign in again.",
    tableCellActions: "Table cell actions",
    tableRowAbove: "Insert row above",
    tableRowBelow: "Insert row below",
    tableColLeft: "Insert column left",
    tableColRight: "Insert column right",
    tableDeleteRow: "Delete current row",
    tableDeleteColumn: "Delete current column",
    tableViewImage: "View image",
    tableSizeImage: "Adjust size",
    imageNotLoaded: "Wait for the image to load before enlarging it.",
    tableImageUnclear: "Cannot determine which image to resize. Edit its source in the cell.",
    exportSourceChanged: 'The document changed. This export was cancelled; start it again to export the current document.',
    imageInsertionChanged: 'The original insertion location changed. Choose a location and insert the image again.',
    imageSettingsWorking: 'Working…',
    recoveryReview: 'Recover draft', recoveryLater: 'Later', recoveryAvailable: 'An older draft was preserved separately. Use Recover draft in the toolbar to review it.',
    recoverySafeDescription: 'Previous unsaved edits are preserved separately. Save current edits before restoring, handle this later, or save a recovery copy under More → Document tools → Safety.',
    recoverySaveFirst: 'Save your current edits before restoring the older draft. Both remain unchanged.', recoveryChanged: 'The current document changed. Recovery was not applied. Save it and try again.',
    recoveryCancel: 'Cancel recovery', recoveryRestoring: 'Reading draft…',
    tablePasteLimit: 'Paste exceeds table capacity (at most 20 rows and 12 columns in total after expansion; 500,000 characters). Existing content is unchanged.',
    tablePasteShape: 'Cannot paste this grid. Use a text table with consistent columns, no merged cells, media or outside prose. Existing content is unchanged.',
    recoveryRestoredCopy: 'The source could not be read. Recovered into a separate new draft. Save writes to its current location; use Save As to choose another. The original is unchanged.',
    formulaEditStale: 'The document or formula changed. Nothing was written. Close and reopen the formula.',
    formulaReplaceDraftConfirm: 'Regenerating replaces the formula source you edited. Continue?',
    formulaSyntaxError: 'Unable to parse the equation. Check the message and source; nothing was written.',
    formulaIncomplete: 'Fill in the equation placeholders (Tab moves between them) before inserting.',
    formulaMatrixPosition: 'Click inside a matrix cell before adding or removing rows or columns. The equation was not changed.',
    formulaInlineMultiline: 'Inline equations cannot contain newlines. Choose Display or Numbered; your source has been preserved.',
    formulaTableInline: 'Table cells require a single-line Inline equation. Choose Inline and use Large for larger notation. Your draft is preserved.',
    formulaTablePipe: 'Unescaped | splits a table cell. Use \\vert or \\lVert and \\rVert in equations. Your draft is preserved.',
    formulaDelimiterInvalid: 'Equation delimiters conflict with the content; nothing was written. Choose Display output or wrap the complete inline equation in \\(...\\) under Advanced. Your input is retained.',
    formulaDisplay: 'Equation display', formulaDisplayPreview: 'Rendered equations', formulaDisplaySource: 'Equation source',
    diagramDisplay: 'Diagram display', diagramDisplayPreview: 'Rendered diagrams', diagramDisplaySource: 'Diagram source',
    formulaVariableInvalid: 'Use a single English letter (A–Z, a–z), LaTeX symbol or subscripted name (e.g. x, \\theta, x_1), without parentheses or operations. Use Custom formula for complex expressions.',
    formulaVariablesInvalid: 'Enter 1–16 comma-separated variables without empty entries.',
    formulaMatrixInvalid: 'Matrix cells must be nonempty and cannot contain outer row/column commands. Each 3×3 row needs 3 comma-separated entries. Commas inside balanced parentheses, groups or nested matrices are preserved. Use Custom formula for other structures.',
    formulaSearchPlaceholder: 'Name, subject or keyword', formulaSearchLabel: 'Search formula templates', formulaSearchClear: 'Clear',
    formulaVisualTitle: 'Visual editing', formulaStructureToolbar: 'Equation structure toolbar', formulaParameters: 'Template parameters', formulaAdvanced: 'Advanced: view/edit source',
    formulaInlineLayout: 'Inline layout', formulaLayoutNormal: 'Normal layout', formulaLayoutLarge: 'Large layout', formulaLayoutHint: 'Expand fractions and sum symbols in this inline equation only, without moving it to a separate line.',
    formulaVisualEditHint: 'Edit inside the equation or expand template parameters; save replaces it in place. Source is under Advanced.', formulaVisualWizardHint: 'Fill template parameters or use structure buttons to edit visually. Source is under Advanced.',
    formulaChemicalContent: 'Chemistry content (e.g. H2SO4, 2H2 + O2 -> 2H2O)', formulaChemicalHint: 'Chemistry content stays intact as a unit. Edit elements, coefficients, charges and arrows in template parameters.',
    formulaStructure_removeRow: 'Remove row', formulaStructure_removeColumn: 'Remove column',
    formulaVisualLoading: 'Preparing the offline equation editor…', formulaVisualHint: 'Click inside the equation to edit; use arrow keys to move and Tab for placeholders. Final reading appearance is shown below.',
    formulaVisualFallback: 'This equation cannot yet be edited visually without loss. Original source is retained. Edit it under Advanced, or choose a template and fill its parameters.',
    formulaStructure_fraction: 'Fraction', formulaStructure_root: 'Root', formulaStructure_power: 'Superscript', formulaStructure_subscript: 'Subscript', formulaStructure_integral: 'Integral', formulaStructure_sum: 'Sum', formulaStructure_parentheses: 'Brackets', formulaStructure_matrix: 'Matrix',
    formulaStructure_pi: 'π', formulaStructure_theta: 'θ', formulaStructure_infinity: '∞', formulaStructure_times: '×', formulaStructure_plusminus: '±', formulaStructure_undo: 'Undo', formulaStructure_redo: 'Redo', formulaStructure_addRowAfter: 'Matrix row', formulaStructure_addColumnAfter: 'Matrix column',
    formulaSearchCount: '{count} templates', formulaSearchEmpty: 'No matching templates. Try another keyword, select All, or clear the search.',
    bodyLineSpacing: 'Body line spacing', lineSpacingCompact: 'Compact (1.5×)', lineSpacingStandard: 'Standard (1.86×)', lineSpacingRelaxed: 'Relaxed (2×)', lineSpacingLoose: 'Loose (2.25×)',
    bodyStyle: 'Body style', bodyStyleDefault: 'Default (follow app)', bodyStyleModern: 'Modern', bodyStyleClear: 'Clear & readable', bodyStyleBook: 'Book reading', bodyStyleClassic: 'Classic document', bodyStyleLiterary: 'Literary', bodyStyleHandwritten: 'Handwritten feel', bodyStyleGentle: 'Soft & rounded', bodyStyleMagazine: 'Magazine', bodyStyleTechnical: 'Technical', bodyStyleMono: 'Monospaced prose', bodyStyleLegacy: 'Previous custom pairing',
    bodyTypography: 'Body & math typography', bodyChineseFont: 'Chinese body font', bodyEnglishFont: 'English body font', fontFollowApp: 'Follow app font', bodyFontSans: 'Sans serif (YaHei / PingFang)', bodyFontArial: 'Arial (sans serif)', bodyFontGeorgia: 'Georgia (serif)', bodyFontTimes: 'Times New Roman (serif)', bodyFontVerdana: 'Verdana (sans serif)', formulaTextSize: 'Math size', formulaSizeSmall: 'Small', formulaSizeStandard: 'Standard', formulaSizeLarge: 'Large', typographyHint: 'Preview directly in your document. Save to remember; cancel to restore. Editor and preview stay in sync; UI and code are unchanged.', typographyFallbackHint: 'Uses local fonts with automatic fallback when unavailable. Formulas retain KaTeX math fonts; only their size changes.', typographySample: 'Mixed text and math preview', typographyReset: 'Reset defaults', typographySaved: 'Body and math settings saved', typographySaveFailed: 'Could not save settings. The previous display is unchanged; please retry.',
    documentTools: 'Document tools',
    librarySearchHint: 'Search names or contents', librarySearchClear: 'Clear file search', librarySearching: 'Searching contents…', librarySearchingFound: '{count} found · still searching…', librarySearchCount: 'Files found: {count}', librarySearchPartial: 'Results: {count} · Files not searched: {skipped}', librarySearchFailed: 'Content search incomplete; some matches may be missing',
    conflictDraftStale: 'The editor or disk version changed. Discard the outdated merge draft and start from current edits? Cancel keeps the draft without applying it.',
    conflictTitle: 'Document conflict', conflictHint: 'The file changed on disk. Autosave is paused. Compare and keep, save a copy, or merge manually. Nothing is overwritten automatically.',
    conflictDisk: 'Disk version (read-only)', conflictCurrent: 'Current edits (read-only)', conflictKeep: 'Keep current edits', conflictUseDisk: 'Use disk version', conflictCopy: 'Save a copy', conflictMerge: 'Merge manually', conflictApply: 'Apply merge without saving', conflictSave: 'Confirm and save merge', conflictMergeContent: 'Manual merge (apply to editor first, without writing to disk)',
    conflictLoading: 'Reading disk version…', conflictUnavailable: 'Cannot read the disk version (deleted, moved, or inaccessible). Your edits are retained; save a new copy.', conflictPaused: 'Conflict · autosave paused', conflictApplied: 'Merge applied to the editor, not saved. Save again to compare and confirm.', conflictConfirmDisk: 'Replace current edits with the displayed disk version? Nothing will be written to disk. You can undo this in the editor.', conflictCopyExists: 'This path already exists. Choose a new filename to protect existing files.', conflictChangedAgain: 'The disk version changed again. Compare and merge again.', conflictKeepHint: 'Current edits retained; autosave is paused. Save to reopen the comparison.',
    appName: 'Quillite Markdown', newFileTitle: 'New Markdown file (Ctrl+N)', newDocumentButton: 'New Document', openFileTitle: 'Open file (Ctrl+O)', openDocument: 'Open Document', openFolderTitle: 'Open folder (Ctrl+Shift+O)',
    toggleEditorTitle: 'Toggle editor/preview (Ctrl+E)', edit: 'Edit', preview: 'Preview', saveTitle: 'Save (Ctrl+S)', searchTitle: 'Find in document (Ctrl+F)',
    accentThemeTitle: 'Choose accent color', chooseAccentTheme: 'Choose accent color', colorModeTitle: 'Toggle light/dark mode', systemColorModeTitle: 'Temporarily switch light/dark mode; automatic following resumes at the next system appearance change', temporaryColorModeChanged: 'Temporarily switched to {mode} mode; automatic following resumes at the next system appearance change', lightModeName: 'light', darkModeName: 'dark', moreTitle: 'More options', searchPlaceholder: 'Find in document…', previous: 'Previous', next: 'Next', close: 'Close', toastSuccess: 'Completed', toastInfo: 'Notice', toastWarning: 'Attention', toastError: 'Something went wrong', dismissNotification: 'Dismiss notification',
    library: 'LIBRARY', libraryViews: 'Library views', recentReading: 'Recent', favoriteDocuments: 'Favorites', resourceExplorer: 'Explorer', recentTab: 'Recent', favoritesTab: 'Favorites', explorerTab: 'Explorer', explorerTabTitle: 'Open the explorer; click again to choose another folder', refreshExplorer: 'Refresh explorer', collapseSidebar: 'Collapse sidebar', expandSidebar: 'Expand sidebar', referenceDocuments: 'EXAMPLE DOCUMENTS', chartExamples: 'Charts', formulaExamples: 'Formulas', formatExamples: 'Formatting', chartExamplesTitle: 'Open examples for every supported diagram and chart', formulaExamplesTitle: 'Open examples for every subject formula', formatExamplesTitle: 'Open examples for all supported Markdown formatting', chartExamplesDescription: 'Mermaid and data charts', formulaExamplesDescription: 'Every subject formula', formatExamplesDescription: 'All text and layout formats', referenceOpenFailed: 'Unable to open the example document', referenceReadOnly: 'Built-in examples are read-only. Save a copy before editing.', referenceReadOnlyTitle: 'Built-in example (read-only)', openDocumentFolder: 'Open Document Folder',
    browseMarkdown: 'Browse your Markdown collection', welcomeTitle: 'Reading and editing, made simpler',
    welcomeDescription: 'A calm, focused space for reading and editing Markdown.<br>Open a document and stay with the words.', openMarkdown: 'Open Markdown Document',
    openFolder: 'Open Folder', quickOpenHint: 'Quick open, or drop a file here', revealFile: 'Show File', revealFileTitle: 'Show in File Explorer', aiSummaryGenerate: 'AI Summary', aiSummaryGenerateTitle: 'Summarize the current document with AI', aiSummaryDialogTitle: 'AI Document Summary', aiSummaryPanelTitle: 'AI Document Brief', aiSummaryClose: 'Close document brief', aiSummaryReading: 'AI is quickly reading the document', aiSummaryAnalysing: 'Extracting the key information', aiSummaryFinishing: 'Preparing a quick brief', aiSummaryProgressMeta: '{provider} · {model} · {seconds}s elapsed', aiSummaryReady: 'About a 5–10 second read', aiSummaryGenerating: 'Summarizing…', aiSummaryFailed: 'AI summary failed', aiSummaryConsent: 'I agree to send the current document to the selected AI provider to create a brief', aiSummaryConfirm: 'Confirm & Summarize', aiSummaryNeedConsent: 'Confirm before sending the current document', closePreview: 'Close Preview', closePreviewTitle: 'Close this preview and return home',
    homeQuickStart: 'QUICK START', homeExamplesTitle: 'Start with complete examples', homeExamplesDescription: 'Open the built-in examples to explore every chart, subject formula, and Markdown formatting style.', homeShortcutEyebrow: 'PRODUCTIVITY GUIDE', homeShortcutsTitle: 'Keyboard shortcuts', homeShortcutsDescription: 'The following shortcuts apply on their corresponding screens.', homeShortcutsDescriptionWindows: 'Windows / Linux shortcuts are shown. Use the Ctrl modifier.', homeShortcutsDescriptionMac: 'macOS shortcuts are shown. Use the Cmd modifier.',
    shortcutFiles: 'Documents & files', shortcutReading: 'Reading & editing', shortcutFormatting: 'Text formatting', shortcutNew: 'New document', shortcutOpen: 'Open document', shortcutOpenFolder: 'Open folder', shortcutSave: 'Save document', shortcutSaveAs: 'Save As', shortcutPrint: 'Print document', shortcutEditPreview: 'Toggle edit/preview', shortcutSearch: 'Find content', shortcutZoomIn: 'Increase text size', shortcutZoomOut: 'Decrease text size', shortcutZoomReset: 'Reset text size', shortcutUndo: 'Undo', shortcutRedo: 'Redo', shortcutBold: 'Bold', shortcutItalic: 'Italic', shortcutLink: 'Insert link', shortcutStrike: 'Strikethrough', shortcutHighlight: 'Highlight',
    print: 'Print', printTitle: 'Print document', moreDocumentActions: 'More', readingEnd: 'End of document', livePreview: 'LIVE PREVIEW', readingEffect: 'Rendered document', previewLocateHint: 'Right-click to locate in the editor · Line {line}', markdownEditorLabel: 'MARKDOWN EDITOR',
    untitledDocument: 'Untitled document', saved: 'Saved', unsaved: 'Unsaved', autoSaved: 'Autosaved', saveAs: 'Save As', exitEdit: 'Exit editing', markdownEditorAria: 'Markdown editor', largeDocumentOptimized: 'Large-document mode enabled: preview updates are deferred and full-document spell scans are paused',
    recoveryLabel: 'CRASH RECOVERY', recoveryTitle: 'Unsaved edits were found', recoveryDescription: 'Quillite saved a recovery copy before the previous session ended unexpectedly. Continue editing it, or discard it and keep the version on disk.', recoveryDocument: 'Document', recoverySavedAt: 'Snapshot', recoveryDiscard: 'Discard recovery copy', recoveryRestore: 'Restore & Continue', recoveryFailed: 'The recovery copy could not be read. The file on disk was not changed.', recoveryRestored: 'Unsaved edits from the previous session were restored', unsavedCloseLabel: 'DOCUMENT CHANGES', unsavedTitle: 'Unsaved changes', unsavedCloseDescription: 'This document has unsaved changes. Save them before quitting?', save: 'Save', dontSave: "Don't Save", savingDocument: 'Saving…',
    codeLang: 'Select a language', codeNoLang: 'No language (plain text)',
    liveEditing: 'Live editing', sourceEditing: 'Source', editorPresentationLabel: 'Editor display', liveEditingHint: 'Live editing hides the split preview; Source opens it. You can also restore or close preview independently.',
    editorShortcut: '<kbd>Ctrl</kbd> + <kbd>S</kbd> Save　 <kbd>Ctrl</kbd> + <kbd>E</kbd> Preview', backToTop: 'Back to top', backToTopAria: 'Back to document top',
    toc: 'ON THIS PAGE', tocViewMode: 'Outline view', tocTreeMode: 'Collapsible outline', tocFlatMode: 'Flat outline', tocSearchPlaceholder: 'Search headings', clearTocSearch: 'Clear heading search', tocNoMatches: 'No matching headings', openCompactToc: 'Open table of contents', closeCompactToc: 'Close table of contents', dynamicTocTitle: 'Table of contents', expandTocSection: 'Expand “{title}”', collapseTocSection: 'Collapse “{title}”', releaseToOpen: 'Release to open document', interfaceLanguage: 'Interface language', softwareFont: 'App font', fontSystem: 'System', fontSans: 'Sans serif', fontSerif: 'Serif', fontRounded: 'Rounded', fontSongti: 'Song style', fontKaiti: 'Kai style', fontChanged: 'App font changed', fontSaveFailed: 'Unable to save the font setting', defaultApp: 'Set as default MD app', windowsSettings: 'Windows Settings',
    exportHTML: 'Export HTML', htmlExported: 'HTML page exported', htmlExportFailed: 'HTML export failed', exportFileInUse: 'The export file is open in another app. Close it and try again, or choose a different file name.', exportDocumentTooLarge: 'The rendered document exceeds the 96 MiB export limit. Compress large images or split the document and try again.', exportSourceDocumentTooLarge: 'The source document exceeds the 64 MiB export limit. Split the document and try again.', exportImageResourceFailed: 'Some images could not be read. Export was stopped to avoid creating an incomplete image. Check the source images and try again.',
    zoomIn: 'Increase text size', zoomOut: 'Decrease text size', zoomReset: 'Reset text size', textSizePresets: 'Text size control', textSizeControl: 'Text size', fontScaleDefault: 'Default 100%', fontScaleShortcuts: '<span class="font-scale-shortcut"><kbd>Ctrl +</kbd><em>Larger</em></span><span class="font-scale-shortcut"><kbd>Ctrl −</kbd><em>Smaller</em></span><span class="font-scale-shortcut"><kbd>Ctrl 0</kbd><em>Default</em></span>', fontScaleAuto: 'Fit to display automatically', autoFontScaleEnabled: 'Display-adapted text size: {percent}%', exportDocument: 'Export document', exportWord: 'Export Word', exportPDF: 'Export PDF', systemPrint: 'System print', wordExported: 'Word document exported', wordExportFailed: 'Word export failed', pdfExportHint: 'Choose “Microsoft Print to PDF” or “Save as PDF” in the system print dialog', pdfTutorialLabel: 'PDF EXPORT GUIDE', pdfTutorialTitle: 'Save a PDF with system printing', pdfTutorialIntro: 'To preserve the tables, code blocks, images, and overall Markdown preview styling, Quillite opens the system print window. Follow these steps to save a PDF.', pdfTutorialStep1Title: 'Open system printing', pdfTutorialStep1Text: 'Select Continue below and wait for the print window to appear.', pdfTutorialStep2Title: 'Choose the PDF option', pdfTutorialStep2Text: 'On Windows choose “Microsoft Print to PDF”; on macOS choose “Save as PDF”.', pdfTutorialStep3Title: 'Choose a location and save', pdfTutorialStep3Text: 'Confirm printing, enter a file name, and choose the destination folder.', pdfWindowsPrintTitle: 'Print', pdfPrinterLabel: 'Printer', pdfPagesLabel: 'Pages', pdfAllPages: 'All', pdfPrintButton: 'Print', pdfWindowsCallout: 'Choose Microsoft Print to PDF under Printer', pdfMacPrintTitle: 'Print', pdfSelectedPrinter: 'Selected printer', pdfPresetsLabel: 'Presets', pdfDefaultPreset: 'Default Settings', pdfSaveAsPDF: 'Save as PDF…', pdfMacCallout: 'Open the PDF menu at bottom left and choose “Save as PDF”', pdfTutorialNote: 'The print window is provided by your operating system, so its appearance may vary slightly by system version.', pdfContinueToPrint: 'Continue to print window', exportNoDocument: 'Open a document first', printDocument: 'Print document', copy: 'Copy', copied: 'Copied',
    clipboardOptions: 'Copy options', copyAsMarkdown: 'Copy as Markdown', copyAsPlainText: 'Copy as plain text', copiedAsMarkdown: 'Markdown source copied', copiedAsPlainText: 'Plain text copied', clipboardCopyFailed: 'Unable to write to the clipboard', richPasteConverted: 'Web or Word rich text converted to Markdown',
    spellcheck: 'Spell check', spellcheckEnabled: 'Mark misspelled English words', spellcheckLanguage: 'Dictionary language', spellcheckAuto: 'Auto', spellcheckUS: 'English (US)', spellcheckGB: 'English (UK)', clearPersonalDictionary: 'Clear personal dictionary', personalDictionaryCount: '{count} words', spellcheckLoadFailed: 'Unable to load the spelling dictionary', spellingSuggestions: 'Spelling suggestions', noSpellingSuggestions: 'No suggestions available', ignoreSpellingWord: 'Ignore in this document', addToPersonalDictionary: 'Add to personal dictionary', spellingIgnored: '“{word}” ignored in this document', spellingAdded: '“{word}” added to your personal dictionary', clearPersonalDictionaryConfirm: 'Clear the personal dictionary? Added words will be checked again.', personalDictionaryCleared: 'Personal dictionary cleared', personalDictionaryEmpty: 'Your personal dictionary is empty',
    docWidth: 'Document width', widthNarrow: 'Narrow', widthMedium: 'Medium', widthWide: 'Wide', widthFull: 'Full width', docWidthChanged: 'Document width: {level}',
    editorLayout: 'Editor layout', editorOnly: 'Editor only', hideLivePreview: 'Close live preview (editor only)', restoreLivePreview: 'Restore preview', previewOnLeft: 'Preview on left', editorOnLeft: 'Editor on left', swapEditorLayout: 'Swap editor and preview', editorLayoutChanged: 'Editor layout: {layout}',
    bodyFontScale: 'Text size {percent}%', recentOpened: 'Recently opened', pinnedRecentGroup: 'PINNED', ordinaryRecentGroup: 'RECENT', pinnedRecent: 'Pinned', pinRecent: 'Pin', unpinRecent: 'Unpin', pinRecentAdded: 'Document pinned', pinRecentRemoved: 'Document unpinned', pinRecentUnavailable: 'The file is no longer available and was not pinned. Recent documents were synced again.', reorderPinnedRecent: 'Drag or use the up and down arrow keys to reorder pinned document “{name}”', pinnedOrderPosition: 'Moved “{name}” to pinned position {position} of {total}', pinRecentSaveFailed: 'Could not save the pinned state. The list was restored and synced again.', pinnedOrderSaveFailed: 'Could not save the pinned order. The list was restored and synced again.', favorited: 'Favorited', favoriteDocument: 'Add to Favorites', unfavoriteDocument: 'Remove from Favorites', favoriteAdded: 'Document added to Favorites', favoriteRemoved: 'Removed from Favorites. The original file was not deleted.', recentContextHint: 'Right-click for document actions', recentContextMenuTitle: 'Document actions', recentEdit: 'Edit', recentSaveAs: 'Save As', recentReveal: 'Show in Folder', recentRemove: 'Remove', recentRevealFailed: 'Unable to show the file in its folder', recentMissing: 'File unavailable', recentMissingTitle: 'The file was deleted, moved, or its disk is currently unavailable', currentDocumentMissing: 'The original file was moved or deleted. The current preview has been preserved.', recentMissingAria: '{name}, file unavailable', recentRemoved: 'Removed from Recent. The original file was not deleted.', emptyRecent: 'No recent documents', emptyFavorites: 'No favorite documents', emptyExplorer: 'Open a folder to browse files',
    markdownDocument: 'Markdown document', documentTypeFile: 'File', documentTypeNoExtension: 'No extension', documentTypeText: 'Text file', documentTypeTextPack: 'TextPack document', documentTypeTextBundle: 'TextBundle directory',
    discardConfirm: 'This document has unsaved changes.\n\nDiscard the changes and continue?', previewError: 'The current content cannot be rendered',
    readingTime: 'About {minutes} min · Words: {words}', renderFailed: 'Markdown rendering failed', openFailed: 'Unable to open this file', macAccessNotGranted: 'Access was not granted. Select the original document and confirm Open to restore access.',
    editorPosition: 'Line {line}, Column {column}', saveAsDone: 'Document saved as a new file', saveDone: 'Document saved', saveFailed: 'Save failed. Check file permissions.', saveAsRequired: 'Save As required', editPermissionDenied: 'This file cannot be edited because it may be a read-only app cache or locked by another program. Save a writable copy to continue editing.', editPermissionLabel: 'EDIT PERMISSION', editPermissionTitle: 'This file cannot be edited directly', editPermissionDescription: 'Quillite cannot obtain write access to this file. The original will not be changed or deleted.', currentDocument: 'Current document', possibleReasons: 'Possible reasons', permissionReasonCache: 'The file comes from a read-only WeChat, WeCom, or other application cache', permissionReasonReadOnly: 'The file or its folder is read-only, or your account lacks write permission', permissionReasonLocked: 'Another program currently has the file open or locked', editPermissionGuide: 'Save a writable copy instead. Quillite will open the copy and enter editing mode automatically after it is saved.', saveCopyAndEdit: 'Save Copy & Edit', saveAsRequiredHint: 'The source may be a read-only app cache or locked by another program. Save a writable copy to continue editing.', saveAsFallback: 'The source cannot be written. Save As has been opened for you.',
    folderOpenFailed: 'Unable to open a document from this folder', defaultAppHint: 'In Windows Default apps, choose Quillite Markdown for .md or .textpack. Confirm your preferred default there.', defaultAppFailed: 'Could not prepare file associations or open Default apps. Retry, or select an app manually in Windows Settings.', dropUnsupported: 'Drop a Markdown, text, TextPack or TextBundle document',
    exportCenter: 'Export center', exportFormatsCount: '12 export formats', exportEyebrow: 'EXPORT', exportCenterHint: 'Choose a purpose and format. Quillite applies suitable export settings automatically.', exportCategoryDocument: 'Documents', exportCategoryWeb: 'Web', exportCategoryImage: 'Images', exportAdvancedFormats: 'More professional formats', exportAdvancedHint: 'Requires Pandoc', exportPreset: 'Export preset', currentExportSettings: 'Current settings', presetName: 'Preset name', presetNamePlaceholder: 'For example: Social image', savePreset: 'Save preset', deletePreset: 'Delete', exportFormat: 'Export format', exportFormatWord: 'Word document', exportFormatStyledHTML: 'Styled webpage', exportFormatPlainHTML: 'Unstyled webpage', exportFormatPDF: 'System print', exportFormatPNG: 'High-resolution images', exportFormatJPEG: 'Compressed images', exportFormatEPUB: 'E-book', exportFormatRTF: 'Rich text', exportFormatODT: 'Open document', exportFormatLatex: 'Typesetting source', exportFormatCustom: 'Custom format', exportHeaderFooter: 'Header and footer', exportVariablesHint: 'Supports {title}, {date}, and {page}', exportHeader: 'Header', exportFooter: 'Footer', exportHeaderPlaceholder: 'For example: {title}', exportFooterPlaceholder: 'For example: Page {page}', exportHeaderFooterHint: 'PDF repeats these on every page; other formats place them at the beginning and end.', imageExportOptions: 'Image options', imageResolution: 'Resolution', pandocNotDetected: 'Pandoc has not been detected', pandocDetected: 'Detected {version}', pandocPathPlaceholder: 'Detect or select pandoc', pandocSetupHint: 'This format requires Pandoc. Quillite detects it automatically; install it or choose the executable only when needed.', detectPandoc: 'Detect again', selectPandoc: 'Choose file', installPandoc: 'Install Pandoc ↗', pandocWriter: 'Output writer', fileExtension: 'File extension', pandocArguments: 'Custom Pandoc arguments', pandocSecurityHint: 'Arguments are passed directly to Pandoc without a system shell; the save dialog always controls the output path.', exportNow: 'Export now', exporting: 'Generating, please wait…', exportingImageSlices: 'Rendering images: {current}/{total}', exportSucceeded: 'Document exported', exportFailed: 'Export failed', pandocRequired: 'Install or select Pandoc before exporting this format', presetSaved: 'Export preset saved', presetDeleted: 'Export preset deleted', presetNameRequired: 'Enter a preset name', imageExportTooTall: 'This document is too long to export as images. Shorten it and try again.', imageExportBlank: 'Image rendering failed, so the blank file was not saved. Please try again.', exportDescriptionDocx: 'Preserves headings, tables, code, formulas, and images in an editable document.', exportDescriptionHtml: 'A standalone webpage that preserves the current theme, code highlighting, and document styling.', exportDescriptionHtmlPlain: 'Semantic HTML only, without theme or typography CSS.', exportDescriptionPdf: 'Uses system printing to create a PDF.', exportDescriptionPng: 'Automatically creates readable PNG pages at 2× resolution.', exportDescriptionJpeg: 'Automatically creates smaller JPEG pages at 2× resolution.', exportDescriptionEpub: 'Uses Pandoc to create an EPUB for e-book readers.', exportDescriptionRtf: 'Uses Pandoc to create an RTF supported by most word processors.', exportDescriptionOdt: 'Uses Pandoc to create an open document for LibreOffice and similar apps.', exportDescriptionLatex: 'Uses Pandoc to create editable LaTeX typesetting source.', exportDescriptionMediawiki: 'Uses Pandoc to convert the document to MediaWiki markup.', exportDescriptionCustom: 'Choose a Pandoc writer and extension for a custom format.',
    imageOutputMode: 'Output mode', imageOutputPages: 'A4 HD pages (recommended)', imageOutputLong: 'Single long image (short documents only)', imageOutputHint: 'Each A4-height page is rendered independently so text is never shrunk with the entire document. Long images over three pages automatically switch to A4 HD pages.', exportingImagePages: 'Rendering A4 HD image: {current}/{total}', longImageAutoPaged: 'This document is long, so it was exported as {count} A4 HD images to prevent fit-to-screen blur',
    languageChanged: 'Interface language changed to English', about: 'About', aboutProductLabel: 'MARKDOWN READER & EDITOR',
    aboutVersion: 'Version 3.5.0', aboutDescription: 'A focused, beautiful, cross-platform Markdown reader and editor with live preview, syntax highlighting, navigation, recent reading, and document favorites.',
    authorEmail: 'Author email', officialWebsite: 'Official website', openSourceAddress: 'Open-source repository', aboutLicense: 'Open source under the MIT License', done: 'Done',
    usageAnalytics: 'Join the product improvement program', usageAnalyticsDescription: 'This switch controls error reporting only. When enabled, sanitized error logs are submitted silently after failures. One anonymous daily-active event is submitted at most once per day regardless of this setting; document content, file names, paths, and contact details are never uploaded.', usageAnalyticsEnabled: 'Product improvement program enabled', usageAnalyticsDisabled: 'Automatic error reporting disabled', usageAnalyticsSaveFailed: 'Unable to save the product improvement setting',
    feedback: 'Feedback', feedbackShortHint: 'Ideas & issues', feedbackLabel: 'HELP US IMPROVE', feedbackTitle: 'Send Feedback', feedbackIntro: 'Tell us what you would like improved or what went wrong. Email and phone are optional and used only if we need to follow up.', feedbackType: 'Feedback type', feedbackFeature: 'Feature suggestion', feedbackFeatureHint: 'A new feature or an improvement', feedbackBug: 'Functional issue', feedbackBugHint: 'Something does not work as expected', feedbackDescription: 'Description', feedbackDescriptionPlaceholder: 'Describe the expected result, steps, or issue', feedbackEmail: 'Email (optional)', feedbackPhone: 'Phone (optional)', feedbackPhonePlaceholder: 'Only for necessary follow-up', feedbackImages: 'Images (optional)', feedbackImagesHint: 'Up to 5 PNG, JPG or WebP images; at most 5 MiB each and 15 MiB total.', selectImages: 'Choose images', removeImage: 'Remove image', softwareVersion: 'App version', systemVersion: 'System version', feedbackPrivacy: 'Submitting sends this feedback, optional contact details, selected images, and version information to the Quillite website server. The server records the request IP and resolves its city. Your current document is never uploaded.', submitFeedback: 'Submit feedback', feedbackSubmitting: 'Submitting feedback…', feedbackSubmitted: 'Thank you. We will review your feedback.', feedbackSubmitFailed: 'Unable to submit feedback', feedbackImageSelectFailed: 'Unable to choose feedback images', feedbackNeedDescription: 'Enter at least 5 characters',
    checkForUpdates: 'Check for updates', checkingForUpdates: 'Checking for updates…', updateAvailableLabel: 'SOFTWARE UPDATE', updateAvailable: 'A new version is available',
    textStyle: 'Text style (paragraph / headings)',
    currentVersion: 'Current version', latestVersion: 'Latest version', releaseNotes: 'What’s new', noReleaseNotes: 'No release notes are available for this version.',
    updateInlineHint: 'Downloads and installs automatically in the app—no manual installer needed.', openDownloadPage: 'Open download link', alreadyLatest: 'You’re using the latest version', updateCheckFailed: 'Unable to check for updates. Try again later.',
    updateBannerLabel: 'New version available', updateBannerOpen: 'Update', updateBannerDismiss: 'Dismiss update notice for 7 days', updateBannerFallback: 'See the latest features and improvements', updateBannerCount: 'Includes {count} version updates', updateHistoryTruncated: 'Showing the latest {count} versions; updating also includes improvements from earlier versions.', updateReminderSaveFailed: 'Could not save your reminder preference. Update notices have not been paused; try again.',
    updateNotesTruncated: 'These release notes are long; only part is shown here.', viewCompleteReleaseNotes: 'View the website changelog',
    downloadAndUpdate: 'Update now', manualMacUpdateTitle: 'One manual upgrade is required', manualMacUpdateDescription: 'macOS 2.5.0 used the retired update format and cannot safely replace the complete app. Install the latest version once from the website; future in-app updates will work normally.', manualMacUpdateButton: 'Get the latest version', unsafeWindowsUninstallerTitle: 'Uninstaller safety could not be confirmed', unsafeWindowsUninstallerDescription: 'The uninstaller could not be verified or remediated and has been preserved. In-app updating is unavailable. Do not run an unknown uninstaller. Back up important documents, then download the full installer and choose a new dedicated folder.', unsafeWindowsUninstallerButton: 'Download full installer', installerRepairRequired: 'Installation repair required', unsafeUninstallerDialogLabel: 'INSTALLATION SAFETY WARNING', unsafeUninstallerDialogTitle: 'The current uninstaller has a critical defect', unsafeUninstallerDialogDescription: 'This installation uses a legacy uninstaller that may delete documents or other files you created inside the install folder. To prevent data loss, do not uninstall or continue with in-app updates. Download the full installer and install the safe version over this copy. Back up important files in the install folder first.', unsafeUninstallerDialogNote: 'The full installation replaces the legacy uninstaller with the safe version and restores normal in-app updates.', unsafeUninstallerLater: 'Later', unsafeUninstallerDownload: 'Download safe version', downloadingUpdate: 'Downloading update… {percent}%', preparingUpdate: 'Installing update…', updateFailed: 'Update failed. Please try again.', updateBlockedByUnsavedChanges: 'Save the current document before updating',
    formatToolbar: 'Markdown formatting toolbar', undoTitle: 'Undo (Ctrl+Z)', formatPainter: 'Format painter', formatPainterTitle: 'Format painter: copy the selected text format, then select the target text to apply automatically', formatCopied: 'Format copied. Select the target text to apply automatically.', formatApplied: 'Format applied', formatNeedSelection: 'Select the text whose format you want to copy first', formatCleared: 'Format painter cancelled', heading: 'Heading', paragraph: 'Paragraph', heading1: 'Heading 1', heading2: 'Heading 2', heading3: 'Heading 3', heading4: 'Heading 4', heading5: 'Heading 5', heading6: 'Heading 6',
    boldTitle: 'Bold (Ctrl+B)', italicTitle: 'Italic (Ctrl+I)', strikethroughTitle: 'Strikethrough (Ctrl+Shift+X)', highlightTitle: 'Highlight (Ctrl+Shift+H)', textColorTitle: 'Text color', textColorMenu: 'Choose text color', textColorDefault: 'Default', textColorOption: 'Color', coloredText: 'colored text', linkTitle: 'Insert link (Ctrl+K)', inlineCode: 'Inline code', codeBlock: 'Code block', quote: 'Quote', unorderedList: 'Bulleted list', orderedList: 'Numbered list', taskList: 'Task list', horizontalRule: 'Horizontal rule', insertTable: 'Insert table', insertImage: 'Insert image', imageAlt: 'Image description',
    moreFormats: 'More formats', toolbarOverflow: 'Collapsed toolbar formats', extendedFormats: 'Extended formats', boldItalic: 'Bold italic', underline: 'Underline', superscript: 'Superscript', subscript: 'Subscript', formulaBuilder: 'Academic formulas 🔥', formulaShort: 'Formula', diagramBuilder: 'Diagram builder 🔥', diagramShort: 'Diagram', diagramGuide: 'Diagram guide ↗', mermaidFlowchart: 'Mermaid flowchart', mermaidSequence: 'Mermaid sequence diagram', mermaidGantt: 'Mermaid Gantt chart', mermaidDiagram: 'Mermaid diagram', mermaidRenderError: 'Invalid diagram syntax', mermaidRenderHint: 'Check the Mermaid source. The rest of the document is unaffected.', dataChart: 'Data chart', dataChartRenderError: 'Invalid data chart configuration', dataChartRenderHint: 'Check the ECharts JSON. The rest of the document is unaffected.', inlineMath: 'Inline formula', mathBlock: 'Display formula', chemicalFormula: 'Chemical formula', mathGuide: 'Formula guide ↗', numberedMath: 'Numbered formula', mathExpression: 'LaTeX expression', hardBreak: 'Hard line break', footnote: 'Footnote', referenceLink: 'Reference link', collapsible: 'Collapsible section', keyboardKey: 'Keyboard key', autolink: 'Autolink', escapeSyntax: 'Escape syntax', htmlBlock: 'HTML block', comment: 'Comment', footnotes: 'Footnotes', footnoteText: 'Footnote text', referenceName: 'reference', collapsibleTitle: 'Section title',
    markdownTool: 'MARKDOWN TOOL', tableDialogHint: 'Edit cells directly. Drag rows or columns to reorder them. Drag a column edge to change its width. Set alignment per column.', visualTableEditor: 'Visual table editor', editTable: 'Edit table', insertTableAction: 'Insert table', saveTable: 'Save table', rows: 'Rows', columns: 'Columns', columnNumber: 'Column {number}', headerRow: 'Header', rowNumber: 'Row {number}', addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row', deleteColumn: 'Delete column', alignment: 'Alignment', alignLeft: 'Align left', alignCenter: 'Center', alignRight: 'Align right', dragTableHint: 'Drag handles to reorder rows or columns', resizeTableHint: 'Drag column borders to resize', tableCellPlaceholder: 'Enter content', tableMinimumSize: 'A Markdown table needs at least 2 rows and 1 column', cancel: 'Cancel', insert: 'Insert', newFileFailed: 'Unable to create the document', imageSelectFailed: 'Unable to import the image', imageImported: 'Image copied to the assets folder', imagePasteFailed: 'Unable to paste the image', languageSaveFailed: 'Unable to save the language setting. Please try again.', imageDialogHint: 'Pick a local image or paste an online link. Local images are copied to the assets folder automatically.', imageUrlLabel: 'Image URL', imageUrlPlaceholder: 'https:// or http:// link', imageAltPlaceholder: 'Optional image description', imageWidth: 'Display width', imageWidthHint: 'Dropped and pasted images use this width too', localImage: 'Local image…', imageUrlInvalid: 'Enter a valid http:// or https:// link',
    chooseImage: 'Choose image…', imageUploadSettings: 'Image hosting', imageUploadSettingsAction: 'Set up 5 image methods', imageStorageSupportTitle: 'Supports 5 image storage methods', imageStorageSupportList: 'Local assets · Embedded Base64 · PicGo Cloud · Local PicGo · PicGo CLI', imageUploadSettingsHint: 'Sign in to PicGo Cloud directly without installing another app, or keep local assets or an existing PicGo installation.', imageInsertMode: 'Image insertion mode', localAssetsMode: 'Local assets', localAssetsModeHint: 'Portable relative paths that work offline', localAssetsReadyTitle: 'Local mode is ready', localAssetsReadyHint: 'Images are copied to an assets folder beside the document for offline use and portability.', picGoCloudMode: 'PicGo Cloud', picGoCloudModeHint: 'Browser sign-in; no PicGo installation', picGoCloudSetupTitle: 'Sign in and upload directly', picGoCloudSetupHint: 'Quillite opens PicGo Cloud in your browser. The token is stored on this device and sent to PicGo Cloud to authenticate requests. Free accounts include 200 files and 500 MB of storage; current limits and billing are controlled by PicGo Cloud.', picGoCloudConnectedTitle: 'PicGo Cloud connected', loginPicGoCloud: 'Sign in to PicGo Cloud', logoutPicGoCloud: 'Sign out', testPicGoCloud: 'Check connection', picGoCloudSigningIn: 'Complete PicGo Cloud sign-in in your browser…', picGoCloudChecking: 'Checking the PicGo Cloud connection…', picGoCloudConnected: 'Connected. Online hosting is ready to enable.', picGoCloudLoginFailed: 'PicGo Cloud sign-in failed. Please try again.', picGoCloudConnectionFailed: 'Could not verify the PicGo Cloud connection. Check your network and try again.', picGoCloudLoggedOut: 'Signed out of PicGo Cloud', picGoMode: 'Local PicGo', picGoModeHint: 'Use an installed PicGo and its other providers', picGoSetupProgress: 'Local PicGo setup progress', picGoSetupInstallShort: 'Install PicGo', picGoSetupConfigureShort: 'Configure & detect', picGoSetupReadyShort: 'Ready', picGoSetupStep1: 'Step 1', picGoSetupInstallTitle: 'Install and start PicGo', picGoSetupInstallHint: 'This compatibility mode requires PicGo. Open it after installation and keep it running in the background.', downloadPicGo: 'Open PicGo download page', picGoInstalledNext: 'Installed — continue', picGoSetupStep2: 'Step 2', picGoSetupConfigureTitle: 'Configure hosting and enable Server', picGoSetupConfigureHost: 'Configure the provider you want to use inside PicGo.', picGoSetupEnableServer: 'Open PicGo Settings → PicGo-Server, enable it, and keep port 36677.', picGoSetupKeepRunning: 'Keep PicGo running in the background, then let Quillite detect it.', picGoSetupBack: 'Back', autoDetectPicGo: 'Detect PicGo automatically', picGoSetupStep3: 'Step 3', picGoSetupReadyTitle: 'Local PicGo connected', picGoSetupReadyHint: 'After saving, chosen, dropped, and pasted images upload automatically. Failures still fall back safely to local assets.', picGoAdvancedSettings: 'Advanced settings', picGoServerURL: 'PicGo server address', picGoSecret: 'Server secret (optional)', picGoSecretPlaceholder: 'Leave blank to keep the saved secret', clearPicGoSecret: 'Clear the saved secret', picGoSecurityHint: 'No changes are normally needed. Only localhost connections are allowed, and third-party provider credentials remain managed by PicGo.', testPicGo: 'Test connection', saveSettings: 'Save settings', enablePicGo: 'Enable online hosting', picGoTesting: 'Detecting PicGo automatically…', picGoConnected: 'Detection succeeded. Local PicGo is ready to enable.', picGoConnectionFailed: 'PicGo was not detected. Make sure it is running with PicGo-Server enabled on port 36677. If you changed the address or secret, check Advanced settings.', imageUploadSettingsSaved: 'Image hosting settings saved', imageUploadSettingsSaveFailed: 'Unable to save image hosting settings', imageUploaded: 'Image uploaded to online hosting', picGoUploadFailedFallback: 'Online upload failed; the local image was used instead', imageUploadingTitle: 'Uploading image', imageUploadPreparing: 'Preparing the image…', imageUploadingCloud: 'Uploading to PicGo Cloud…', imageUploadingLocalPicGo: 'Sending to local PicGo…', imageUploadFinalizing: 'Generating the online link…', imageUploadComplete: 'Upload complete',
    formulaWizardLabel: 'ACADEMIC FORMULAS', formulaWizardTitle: 'Choose and build a formula', formulaWizardHint: 'Choose a common formula by subject, fill in its values, and insert the generated Markdown.', formulaEditTitle: 'Edit current formula', formulaEditHint: 'Edit its values, source, or output mode; saving replaces the current formula in place.', formulaPreviewEditHint: 'Double-click to edit this formula', formulaSubject: 'Subjects', formulaOutput: 'Insert as', selectedFormula: 'Selected formula', equationNumber: 'Equation number', formulaPreview: 'Live preview', generatedMarkdown: 'Generated Markdown', insertFormula: 'Insert formula', saveFormulaChanges: 'Save changes', formulaModeInline: 'Inline', formulaModeBlock: 'Display', formulaModeNumbered: 'Numbered', formulaInvalid: 'Enter valid formula content',
    diagramWizardLabel: 'MERMAID DIAGRAMS', diagramWizardTitle: 'Choose and build a diagram', diagramWizardHint: 'Popular diagrams marked with the canvas icon support visual editing; the others retain source editing and live preview.', diagramCategory: 'Diagram categories', selectedDiagram: 'Selected diagram', diagramSource: 'Diagram source', diagramPreview: 'Live preview', insertDiagram: 'Insert diagram', saveDiagramChanges: 'Save changes', editFlowchartVisually: 'Edit flowchart on canvas', visualEditorAvailable: 'Visual editing available', structuredDiagramEditorAria: 'Visual diagram data editor', structuredDiagramAddRow: 'Add row', structuredDiagramHint: 'Edit fields directly; the preview updates as you type.', structuredDiagramRemoveRow: 'Remove this row', diagramInvalid: 'Enter valid Mermaid diagram source', diagramFullscreen: 'Full-screen drawing', diagramExitFullscreen: 'Exit full screen',
    flowchartVisualMode: 'Visual editor', flowchartSourceMode: 'Source mode', flowchartVisualSafeHint: 'Actions automatically generate compatible Mermaid source', flowchartEditModeAria: 'Flowchart editing mode', flowchartEditorAria: 'Visual flowchart editor', flowchartAddAria: 'Add flowchart nodes', flowchartCanvasAria: 'Editable flowchart canvas', flowchartZoomAria: 'Canvas zoom', flowchartZoomOut: 'Zoom out', flowchartZoomIn: 'Zoom in', flowchartZoomReset: 'Reset to 100%', flowchartProcess: 'Process', flowchartDecision: 'Decision', flowchartTerminal: 'Start / end', flowchartAddProcess: 'Add a process node', flowchartAddDecision: 'Add a decision node', flowchartAddTerminal: 'Add a start or end node', flowchartConnect: 'Connect nodes', flowchartConnectHint: 'Click two nodes in order to create a connection', flowchartAutoLayout: 'Auto layout', flowchartAutoLayoutHint: 'Arrange nodes in the selected flow direction', flowchartDirection: 'Flow direction', flowchartDirectionLR: 'Left → right', flowchartDirectionTD: 'Top → bottom', flowchartDirectionRL: 'Right → left', flowchartDirectionBT: 'Bottom → top', flowchartCanvasHint: 'Double-click empty space to add a process; drag nodes to move them; in Connect mode, click two nodes.', flowchartProperties: 'Selected element', flowchartNothingSelected: 'Select a node or connection to edit it here.', flowchartNodeText: 'Node text', flowchartNodeShape: 'Node shape', flowchartEdgeText: 'Connection text', flowchartEdgeStyle: 'Connection style', flowchartEdgeSolid: 'Arrow', flowchartEdgeDashed: 'Dashed arrow', flowchartEdgeThick: 'Thick arrow', flowchartEdgeLine: 'Line without arrow', flowchartDeleteSelection: 'Delete selected element', flowchartConnectActive: 'Click the starting node', flowchartConnectTarget: 'Now click the target node', flowchartVisualUnsupported: 'This source contains subgraphs, styling, or other advanced syntax. Keep using Source mode so no content is lost.', flowchartNodeDefault: 'New step', flowchartDecisionDefault: 'Condition met?', flowchartTerminalDefault: 'Start / end',
    resizeSidebar: 'Drag to resize the library', resizeToc: 'Drag to resize the outline', resizeEditor: 'Drag to resize the preview'
  }
};

Object.assign(translations['zh-CN'], {
  aiModelRetiring: '{model} 将于 {date} 停用。推荐：{replacement}。',
  aiModelRetired: '{model} 已到停用日期（{date}）。推荐：{replacement}。',
  aiSwitchRecommended: '切换到推荐模型', aiSelectRecommended: '选用推荐模型', aiChooseAvailable: '选择账号可用模型', aiVerifyRecommended: '先刷新模型以确认可用性',
  aiModelUnavailableHint: '该模型不可用或账号无权访问。请在 AI 设置中刷新模型并选择可用项，本次请求不会自动重发。',
  portableUpdateTitle: '下载新版便携版', portableUpdateDescription: '当前为独立运行或已重命名的程序，无需安装修复。请保存文档并退出程序，再从官网下载新版便携 EXE，手动替换程序文件；保留文档和附件。', portableUpdateButton: '打开官网下载便携版',
  picGoCLIDraftSaveFailed: '配置草稿保存失败，表单内容已保留；请检查本地配置目录的写入权限。当前图床设置未改变。',
  picGoCLIDraftHint: '可先保存配置草稿（含 HTTP 选项），无需联网；草稿不会改变当前上传设置。验证成功后，点击“保存并启用”才生效。',
  picGoCLISaveDraft: '保存配置草稿', picGoCLIDraftSaved: '配置草稿已保存，当前图床设置未改变；验证成功后才能启用。', picGoCLIDraftRestored: '已恢复未启用的配置草稿（含 HTTP 选项）。当前上传仍使用原设置；请验证后再启用。', picGoCLIDraftInvalid: '草稿未保存：CLI 和配置文件请填写完整绝对路径，或留空使用默认值。', picGoCLIUploadUnconfirmed: '未确认上传成功，已使用本地图片，图床设置未改变。请先核对图床记录，避免重复上传。',
  cliUploadQueued: '等待前一个 CLI 操作完成', cliUploadStarting: '正在启动 CLI 并加载插件', cliUploadRunning: 'CLI 正在处理并上传图片', cliUploadFinishing: '正在接收并校验上传结果',
  picGoCLIMode: 'PicGo CLI（按需启动）', picGoCLIHint: '无需后台 Server，复用 PicGo CLI 图床配置',
  picGoCLISetup: '自动下载并配置独立运行环境，无需手动安装 Node.js，不影响系统设置。',
  picGoCLIAdvanced: '高级设置 · 手动指定 CLI 路径',
  picGoCLINotice: '全程使用 PicGo CLI 上传，不启动后台 Server。配置文件可能包含密钥和插件，请仅选择可信配置。成功后使用图床返回的地址并保留本地备份（默认仅接受 HTTPS）；失败保留本地图片，不自动重试。已有图片不会自动上传。',
  picGoCLIHostingTitle: '2 · 配置图床', picGoCLIHostingHint: '首次使用可通过 CLI 在浏览器登录 PicGo Cloud（使用独立配置，不覆盖原配置）。其他图床可选择已配置好的 PicGo CLI config.json；留空沿用默认配置。',
  picGoCLILogin: '通过 CLI 登录 PicGo Cloud', picGoCLISelectConfig: '选择已有图床配置', picGoCLIConfigPath: 'CLI 配置文件（留空使用 ~/.picgo/config.json）',
  picGoCLIAllowHTTP: '允许 HTTP 图片地址（不安全，仅限 CLI）',
  picGoCLIHTTPHint: '默认仅接受 HTTPS。HTTP 图片访问未加密；仅在可信图床不支持 HTTPS 时开启。',
  picGoCLIHTTPConfirm: '允许此 CLI 配置返回 HTTP 图片地址？HTTP 图片访问未加密，内容可能被窃取或篡改。建议优先为图床配置 HTTPS。开启后仍须手动验证并保存，不会自动上传。',
  picGoCLIHTTPBlocked: 'CLI 已报告上传成功，但返回的是 HTTP 图片地址，当前设置不允许使用。请先核对图床中的图片，避免重复上传；如需兼容，可明确开启“允许 HTTP 图片地址”后手动验证。本次未自动重试，也未改写地址。',
  picGoCLIOutputInvalid: 'CLI 返回的图片地址无效或不唯一，未确认可用结果。图片可能已经上传，请先核对图床记录；本次不会自动重试。',
  picGoCLILoginConfirm: '将先检查已有 CLI 登录配置；没有凭证时才打开浏览器授权。配置会保留，不覆盖默认配置，也不会上传图片。是否继续？',
  picGoCLIReauthorize: '重新授权 / 切换账号',
  picGoCLIReauthorizeConfirm: '将新建独立配置并打开新一轮浏览器授权，保留旧配置。请完成新打开页面的授权，旧成功页面不能完成这次登录。是否继续？',
  picGoCLICheckingLogin: '正在检查已有授权或校验本次登录（最多 20 秒）。不会打开重复登录或上传图片。',
  picGoCLILoginRecovered: '已找回独立登录配置；授权是否仍有效尚未确认，可检查登录或手动验证上传。',
  picGoCLIAuthCheckFailed: '未能确认登录有效，配置已保留。可能是网络异常、登录失效或状态响应异常；不会自动重复登录。可稍后检查登录，或明确选择“重新授权 / 切换账号”。',
  picGoCLILoginTimeout: '等待浏览器授权超时，配置已保留。若浏览器曾显示成功，请先再次检查已有登录，不要重复授权；旧成功页面不能完成另一轮登录。',
  picGoCLILoginCancelled: '已停止本次登录等待，配置及已收到的授权保留。下次可继续检查，未启用上传。',
  picGoCLILoggingIn: '请在浏览器完成 PicGo CLI 登录；最多等待 3 分钟。登录不会上传图片。', picGoCLILoggedIn: 'CLI 已登录，独立配置已填入。请继续上传测试图片；尚未启用上传。',
  picGoCLIUploadTestTitle: '3 · 验证并启用', picGoCLIUploadTestHint: '自动上传软件内置的 1 像素 PNG 检查图床，不需要选择图片，也不会读取剪贴板或文档图片。验证通过后会询问是否保存并启用。',
  picGoCLINoImageNeeded: '无需选图 · 自动使用内置测试图',
  picGoCLIUploadTest: '验证上传配置', picGoCLIUploadConfirm: '将自动使用内置测试图验证 PicGo CLI 配置，无需选择图片。测试图可能占用图床额度，并留在图床供你自行删除；不会上传文档或剪贴板内容。是否开始验证？',
  picGoCLIUploadTesting: '正在自动验证上传配置，无需选择图片…', picGoCLIUploadReady: '✓ 验证通过 · 尚未保存启用\n可点击下方“保存并启用”；验证有效期为 10 分钟，无需再次上传测试图。',
  picGoCLIEnableTitle: '验证通过，是否保存并启用？', picGoCLIEnableDescription: '内置测试图已上传成功，图床返回了当前配置允许的图片地址。\n保存后，新插入的图片将通过 PicGo CLI 上传；已有图片和本地备份保持不变。',
  picGoCLIEnableLater: '暂不启用', picGoCLIEnableNow: '保存并启用',
  picGoCLIAuthRequired: '图床未登录或授权已失效。请通过 CLI 登录 PicGo Cloud，或检查所选图床配置中的凭证，再测试上传。',
  picGoCLIConfigInvalid: '找不到有效的图床配置文件。请先登录，或选择已配置好的 CLI config.json。',
  picGoCLIUploadFailed: '未确认上传成功，未启用设置。请检查图床配置、权限和网络。超时可能已上传，请先核对图床记录；本次不会自动重试。',
  picGoCLIQuota: '图床额度不足或请求被限流，请检查图床账户后再测试。',
  picGoCLITestRequired: '上传验证已过期或配置已改变，请重新测试上传后保存。',
  picGoCLIPreparingButton: '正在准备…',
  picGoStepDownload: '下载环境', picGoStepVerify: '校验解压', picGoStepInstall: '安装 CLI', picGoStepCheck: '检查就绪',
  picGoPhaseStarting: '正在连接官方来源', picGoPhaseDownloading: '正在下载 Node.js 运行环境', picGoPhaseVerifying: '正在校验文件完整性', picGoPhaseExtracting: '正在解压运行环境', picGoPhaseInstalling: '正在下载并安装 PicGo CLI', picGoPhaseChecking: '正在检查 CLI 是否可用', picGoPhaseComplete: 'CLI 已准备就绪', picGoPhaseFailed: '准备未完成',
  picGoPrepareElapsed: '已用时 {seconds} 秒', picGoPrepareDownloadHint: '来源：nodejs.org', picGoPrepareInstallHint: '来源：registry.npmjs.org · 此阶段不提供百分比', picGoPrepareWorkHint: '正在本机处理，请保持软件开启', picGoPrepareDoneHint: '组件位置已记住；继续配置图床并验证上传', picGoPrepareFailedHint: '原上传设置未改变，可重试或使用已有 CLI',
  picGoCLIPrepare: '一键准备 CLI',
  picGoCLIPrepareConfirm: '将从 nodejs.org 和 registry.npmjs.org 下载固定版本的 Node.js 与 PicGo CLI（需要联网及数百 MB 可用空间），校验后安装到轻阅独立目录。不修改系统 Node.js、不启动 Server、不上传任何图片。是否继续？',
  picGoCLIPreparing: '正在下载、校验并安装 CLI，通常需要几分钟，请勿退出软件…',
  picGoCLIPrepared: '1 · CLI 已准备好并记住位置，关闭窗口或重启后仍可检测。请继续配置图床并测试上传；尚未启用上传。',
  picGoCLIPrepareFailed: '组件准备失败，未更改当前上传设置。请检查网络和磁盘空间后重试，或使用已有 CLI 路径。',
  picGoCLIPrepareIntegrity: '组件完整性校验未通过，已停止安装。请检查网络后重新准备。',
  picGoCLIPreparePlatform: '当前系统架构暂不支持一键准备，请指定已安装的 CLI。',
  picGoCLIPath: 'PicGo 可执行文件绝对路径（留空自动检测）',
  picGoCLITest: '检测已有 CLI', picGoCLIChecking: '正在检测 CLI…',
  picGoCLIReady: '1 · 已检测到 PicGo CLI {version}。尚未验证图床，请继续配置并测试上传。',
  picGoCLIComponentOutdated: '已准备的 CLI 组件需要安全更新。请点击「一键准备 CLI」，重新验证并保存；图床配置和本地图片会保留。',
  picGoCLIFailed: '未能运行 PicGo CLI。请确认 Node.js 和 PicGo CLI 已安装，或填写 picgo / picgo.cmd 的完整路径（不要添加命令参数）。',
  recentSelectHint: 'Ctrl / ⌘ 多选 · Shift 连选 · 组合可追加范围', recentBatchActions: '最近阅读批量操作', recentSelectedCount: '已选 {count} 项', recentClearSelected: '从最近阅读移除所选记录',
  anno_blue:'宝蓝', anno_orange:'亮橙', anno_rose:'玫红', anno_teal:'湖青', anno_slate:'石墨灰',
  annoMulti:'已选 {count} 段 · 选一次颜色，各段可单独修改', annoMixed:'此选区包含暂不支持标注的内容，请只选择正文。', annoTooLong:'单段标注最多 {max} 个字符，请缩小选区。', annoTooMany:'一次最多标注 {count} 段，请缩小选区。', annoRelocateSingle:'重新定位一条标注时，请只选一段文字。',
  imageBatchLimit:'每次最多插入 32 张图片，请分批操作。本次未插入。', imageBatchResult:'已插入 {done}/{total} 张图片。', imageBatchFallback:'部分上传未确认，已改用本地图片。', bundleImageConsent:'网络图片未加载 · 允许此文档联网…',
  annoTitle:'阅读标注', annoPrivate:'仅自己可见 · 不修改原文', anno_yellow:'明黄', anno_mint:'草绿', anno_purple:'紫罗兰', annoRemove:'移除标注', annoRelocate:'重新定位', annoPlace:'将标注移到此处', annoCancel:'取消定位', annoChoose:'请选择新的文字，然后右键选择「将标注移到此处」。', annoUnplaced:'{count} 条阅读标注需要重新定位', annoStoreError:'本机标注未能保存，或已在其他窗口变更。请检查后重试。', annoUnsupported:'当前系统浏览器组件暂不支持阅读高亮。', annoOverlap:'选区与已有标注重叠，请点原标注修改或重新选择。', annoLimit:'每篇文档最多保留 {count} 条阅读标注。',
  removeFromRecent: '从最近阅读移除', trashLocalFile: '删除本地文件…', trashLocalDone: '已将文件移到系统回收站', trashLocalDirty: '当前文档有未保存的修改或保存冲突，请先处理后再删除。', trashLocalFailed: '未能确认文件已移到回收站。请在所在文件夹核对；不会改为永久删除。', trashListStale: '文件已移到回收站，但列表未能同步。',
  recentBatchConfirm: '从最近阅读中清除所选的 {count} 条记录？\n仅移除记录及其置顶状态，不删除文件，不影响收藏或当前文档。',
  recentBatchRemoved: '已清除 {count} 条最近记录，原文件未删除', recentBatchFailed: '已清除 {count} 条，{failed} 条未成功；失败项已保留，可重试',
  aiToolbarTitle: '打开 AI 工具', aiToolbarMenuLabel: 'AI 工具', aiToolbarGenerate: 'AI生成', aiToolbarGenerateHint: '提示词写文档', aiToolbarEdit: 'AI编辑', aiToolbarProofread: 'AI校对', aiToolbarContinue: 'AI续写', aiToolbarTranslate: 'AI翻译', aiToolbarConcise: 'AI精简', aiToolbarExpand: 'AI扩写', aiToolbarCustom: 'AI自定义', aiContinueInstruction: '根据光标前的上下文自然续写。只返回需要插入的新 Markdown 内容，不要重复已有上下文。', aiContinueNeedContext: '请先在光标前输入一些内容，再使用 AI 续写', aiContinueDialogTitle: 'AI续写', aiTranslateDialogTitle: 'AI翻译', aiConciseDialogTitle: 'AI精简', aiExpandDialogTitle: 'AI扩写', aiCustomDialogTitle: 'AI自定义',
  flowchartSelectAll: '全选',
  flowchartSelectAllHint: '选择全部节点并整体移动',
  flowchartMultiSelected: '已选择 {count} 个节点，拖动任一节点可整体移动。',
  flowchartCanvasHint: '拖动空白处移动画布；全选后拖动任一节点可整体移动；双击空白处添加步骤。',
  canvasStateNode: '状态',
  canvasAddState: '添加状态',
  canvasStateTerminal: '初始／结束',
  canvasAddStateTerminal: '添加初始或结束状态',
  canvasMindmapChild: '子主题',
  canvasAddMindmapChild: '为所选主题添加子主题',
  canvasMindmapSibling: '同级主题',
  canvasAddMindmapSibling: '为所选主题添加同级主题',
  canvasMindmapConnect: '设为子主题',
  canvasStateHint: '拖动状态调整位置；连接模式下依次点击起始状态和目标状态；拖动空白处移动画布。',
  canvasMindmapHint: '选择主题后添加子主题或同级主题；连接模式下先点父主题再点子主题；拖动空白处移动画布。',
  canvasMindmapPromote: '移至根主题',
  canvasMindmapDeleteHint: '保留根主题；删除主题后，其子主题上移到原父主题。',
  canvasKeyboardHint: '键盘：方向键切换，Enter 选择／连接，F2 编辑，Shift+方向键移动，Alt+方向键平移，Delete 删除。',
  canvasEdgeAria: '连线：{from} → {to}{label}',
  canvasStateAria: '可编辑状态图画布',
  canvasMindmapAria: '可编辑思维导图画布',
  editDiagramVisually: '在画布中编辑图表',
  editThisDiagram: '编辑此图表',
  editorInitializationFailed: '编辑器加载失败，文档内容已保留。请再次点击“编辑”重试。',
  editorSourceRecovery: '编辑器显示扩展异常，已切换为源码编辑。本次运行暂不显示行内图片、公式和图表；正文、保存及撤回仍可使用。',
  editorPresentationWaiting: '正在等待输入法完成组字，随后会自动切换编辑模式。',
  editorPresentationStillComposing: '输入法尚未结束组字。请确认或取消候选词后，再切换编辑模式。',
  virtualFileDropUnsupported: '此拖放内容没有可用的本地文件路径。请先保存到本地后再拖入，图片也可以复制后粘贴。',
  updateTimedOut: '更新下载超时，当前版本未替换。请检查网络后重试，或点击“官网下载”获取完整安装包。',
  updateInterrupted: '更新下载连接中断，自动重试后仍未完成，当前版本未替换。请检查网络后重试，或从官网下载完整安装包。',
  aiRateLimitedHint: 'AI 服务商限制了本次请求（HTTP 429），已停止自动重试。请稍后再试，并检查 API 账户的免费额度、套餐和频率限制，或在设置中切换服务商。原文未修改。',
  aiQuotaExceededHint: 'AI 账户额度或余额不足，已停止请求。请检查服务商账户的额度或账单，或在设置中切换服务商。原文未修改。',
  diagramSourceChanged: '文档或图表内容已变化，请重新打开图表后编辑。',
  tableSourceChanged: '文档或表格内容已变化，请关闭并重新打开表格后编辑。当前输入仍保留在此窗口。',
  diagramChecking: '正在检查…', diagramDraftChanged: '检查期间内容已变化，请再次保存。', diagramDataEmpty: '请至少保留一行有效数据。',
  diagramSearch: '搜索名称、用途或图表类型', diagramSearchEmpty: '没有匹配的图表',
  diagramPaste: '粘贴表格数据', diagramPasteHint: '按列顺序粘贴 Excel、TSV 或 CSV（最多 2000 行）。含小数逗号时建议用制表符或分号分列，勿用千位分隔符。应用只替换草稿，保存后才修改文档。',
  diagramPasteHeader: '第一行是标题', diagramPasteApply: '应用到表格', diagramPasteInvalid: '数据未应用：请检查列数、数字、日期及必填字段。原数据已保留。',
  diagramAddSeries: '添加系列', diagramRemoveSeries: '删除末尾系列', diagramRemoveSeriesConfirm: '确认删除末尾系列及其数据？尚未保存到文档。', diagramSeriesNameError: '多个系列的名称必须非空且不重复',
  diagramDateError: '请输入不重复的有效日期 YYYY-MM-DD', diagramDateRange: '日历日期跨度不能超过 366 天', diagramBinsError: '分箱数必须是 1–100 的整数，样本数值范围必须有效', diagramLimitError: '最多 2000 行数据、12 个系列',
  diagramEntityError: '请检查标识、字段类型或关系；标识仅用字母、数字和下划线，且不能以数字开头', diagramEntityMissing: '请先添加对应的类／实体行',
  diagramDataError: '第 {row} 行「{field}」：{reason}。修正前保留上次有效预览。',
  diagramNumberError: '请输入有效且有限的数字', diagramRangeError: '数字超出允许范围', diagramLabelError: '请输入名称', diagramDuplicateError: '分类名称不能重复',
  flowchartVisualSafeHint: '操作会自动生成兼容的图表源码',
  flowchartEditModeAria: '图表编辑方式',
  flowchartInputOutput: '输入／输出', flowchartAddInputOutput: '添加输入／输出（平行四边形）',
  diagramVisualUnsupported: '当前源码包含循环、注释、元数据或其他高级配置，请继续使用源码模式，避免内容丢失。',
  pdfWithBookmarks: '标题书签',
  pdfExported: 'PDF 已导出并生成标题书签',
  printImagesFailed: '部分图片未能加载完成，已停止打印。请检查图片或网络后重试',
  printFailed: '无法启动打印，请稍后重试',
  pdfDirectFailed: 'PDF 直接导出失败',
  pdfEngineFallback: '未找到兼容的 Edge／Chrome，将改用系统打印',
  pdfEngineFailedFallback: 'PDF 引擎超时或失败，将改用系统打印；请在打印窗口中选择另存为 PDF',
  exportFormatPDF: '标题书签',
  exportDescriptionPdf: '直接生成 PDF，并根据 H1–H6 标题写入可点击的书签目录。'
});
Object.assign(translations.en, {
  aiModelRetiring: '{model} is scheduled to retire on {date}. Recommended: {replacement}.',
  aiModelRetired: '{model} reached its retirement date ({date}). Recommended: {replacement}.',
  aiSwitchRecommended: 'Switch to recommended model', aiSelectRecommended: 'Select recommended model', aiChooseAvailable: 'Choose an available model', aiVerifyRecommended: 'Refresh models to verify availability',
  aiModelUnavailableHint: 'The model is unavailable or your account lacks access. Refresh the model list in AI settings and choose an available model. This request will not be resent automatically.',
  portableUpdateTitle: 'Download the new portable build', portableUpdateDescription: 'This standalone or renamed executable does not require installation repair. Save documents and quit, then download the portable EXE from the website and replace the program manually. Keep your documents and attachments.', portableUpdateButton: 'Get the portable build',
  picGoCLIDraftSaveFailed: 'Could not save the draft. Form values are retained; check write access to the local settings directory. Active hosting settings are unchanged.',
  picGoCLIDraftHint: 'Save a configuration draft, including HTTP permission, without a network connection. Drafts do not change active upload settings. Verify successfully, then choose Save & enable to apply.',
  picGoCLISaveDraft: 'Save configuration draft', picGoCLIDraftSaved: 'Draft saved. Active hosting settings are unchanged; verify before enabling.', picGoCLIDraftRestored: 'Restored an inactive draft, including HTTP permission. Uploads still use the previous settings; verify before enabling.', picGoCLIDraftInvalid: 'Draft not saved: enter absolute CLI/config paths, or leave them blank for defaults.', picGoCLIUploadUnconfirmed: 'Upload success was not confirmed. The local image was used and hosting settings are unchanged. Check your host before uploading again to avoid duplicates.',
  cliUploadQueued: 'Waiting for the previous CLI operation', cliUploadStarting: 'Starting CLI and loading plugins', cliUploadRunning: 'CLI is processing and uploading the image', cliUploadFinishing: 'Receiving and validating the upload result',
  picGoCLIMode: 'PicGo CLI (on demand)', picGoCLIHint: 'No background Server; uses your PicGo CLI configuration',
  picGoCLISetup: 'Download a private runtime automatically. No manual Node.js installation or system changes.',
  picGoCLIAdvanced: 'Advanced · Specify an existing CLI path',
  picGoCLINotice: 'Uploads use PicGo CLI, not a background Server. Configurations may contain secrets and plugins: select only trusted files. Success inserts the returned URL (HTTPS only by default) and keeps a local backup; failure keeps the local image without retrying. Existing images are not uploaded automatically.',
  picGoCLIHostingTitle: '2 · Configure hosting', picGoCLIHostingHint: 'Sign in to PicGo Cloud through the CLI using a separate profile, or select an existing configured PicGo CLI config.json for another host. Blank uses the default configuration.',
  picGoCLILogin: 'Sign in to PicGo Cloud via CLI', picGoCLISelectConfig: 'Select existing hosting config', picGoCLIConfigPath: 'CLI config file (blank uses ~/.picgo/config.json)',
  picGoCLIAllowHTTP: 'Allow HTTP image URLs (insecure, CLI only)',
  picGoCLIHTTPHint: 'HTTPS only by default. HTTP image access is unencrypted; enable only for a trusted host without HTTPS.',
  picGoCLIHTTPConfirm: 'Allow this CLI configuration to return HTTP image URLs? HTTP image access is unencrypted and content may be intercepted or altered. HTTPS is recommended. You must still verify and save manually; enabling this option does not upload anything.',
  picGoCLIHTTPBlocked: 'The CLI reported a successful upload but returned an HTTP image URL, which current settings disallow. Check the hosted image first to avoid duplicates. To use this host, explicitly enable “Allow HTTP image URLs” and verify manually. No automatic retry or URL rewriting occurred.',
  picGoCLIOutputInvalid: 'The CLI returned an invalid or ambiguous image URL. The image may already be uploaded; check the host before trying again. No automatic retry occurred.',
  picGoCLILoginConfirm: 'Check existing CLI authorization first, opening the browser only if no credentials are available? Profiles are retained; your default configuration is not overwritten and no images are uploaded.',
  picGoCLIReauthorize: 'Reauthorize / Switch account',
  picGoCLIReauthorizeConfirm: 'Create a separate profile and start a new browser authorization? Old profiles are retained. Complete the newly opened page; an old success page cannot authorize this new attempt.',
  picGoCLICheckingLogin: 'Checking existing authorization or verifying this login (up to 20 seconds). No duplicate login or image upload.',
  picGoCLILoginRecovered: 'Recovered a separate login profile. Authorization validity is not yet confirmed; check login or verify uploading manually.',
  picGoCLIAuthCheckFailed: 'Could not confirm valid authorization. The profile is retained. This may be a network, expired-session or status-response problem. No automatic login retry. Check again later or explicitly choose “Reauthorize / Switch account”.',
  picGoCLILoginTimeout: 'Browser authorization timed out; the profile is retained. If a success page appeared, check existing authorization first instead of repeating login. An old success page cannot authorize another attempt.',
  picGoCLILoginCancelled: 'Stopped this login wait. The profile and any received authorization are retained for checking later. Uploading is not enabled.',
  picGoCLILoggingIn: 'Complete PicGo CLI sign-in in your browser (up to 3 minutes). No images are uploaded during login.', picGoCLILoggedIn: 'CLI signed in; separate configuration selected. Upload the test image next. Uploading is not enabled yet.',
  picGoCLIUploadTestTitle: '3 · Verify & enable', picGoCLIUploadTestHint: 'Automatically check hosting with a built-in one-pixel PNG. No image selection is needed; your clipboard and document images are not read. After verification, you will be asked to save and enable.',
  picGoCLINoImageNeeded: 'No image selection · Built-in test image',
  picGoCLIUploadTest: 'Verify upload settings', picGoCLIUploadConfirm: 'Verify PicGo CLI using the built-in test image automatically? No image selection is needed. The test may use hosting quota and remains on the host until you remove it. Documents and clipboard content are not uploaded.',
  picGoCLIUploadTesting: 'Verifying upload settings automatically; no image selection needed…', picGoCLIUploadReady: '✓ Verification passed · Not saved or enabled yet\nClick “Save & enable” below within 10 minutes. No second test upload is needed.',
  picGoCLIEnableTitle: 'Verification passed. Save & enable?', picGoCLIEnableDescription: 'The built-in test image uploaded successfully. The returned image URL is allowed by your settings.\nAfter saving, newly inserted images will upload through PicGo CLI. Existing images and local backups stay unchanged.',
  picGoCLIEnableLater: 'Not now', picGoCLIEnableNow: 'Save & enable',
  picGoCLIAuthRequired: 'Hosting login or authorization is missing or expired. Sign in through CLI, or check credentials in your selected hosting configuration, then test again.',
  picGoCLIConfigInvalid: 'No valid hosting configuration found. Sign in first or select a configured CLI config.json.',
  picGoCLIUploadFailed: 'Upload success was not confirmed; settings are not enabled. Check hosting, permissions and network. A timed-out upload may have completed; check your host before retrying. No automatic retry.',
  picGoCLIQuota: 'Hosting quota or rate limit reached. Check your account before testing again.',
  picGoCLITestRequired: 'Upload verification expired or the configuration changed. Test uploading again before saving.',
  picGoCLIPreparingButton: 'Preparing…',
  picGoStepDownload: 'Download', picGoStepVerify: 'Verify / extract', picGoStepInstall: 'Install CLI', picGoStepCheck: 'Check',
  picGoPhaseStarting: 'Connecting to official sources', picGoPhaseDownloading: 'Downloading Node.js runtime', picGoPhaseVerifying: 'Verifying file integrity', picGoPhaseExtracting: 'Extracting runtime', picGoPhaseInstalling: 'Downloading and installing PicGo CLI', picGoPhaseChecking: 'Checking CLI availability', picGoPhaseComplete: 'CLI is ready', picGoPhaseFailed: 'Preparation incomplete',
  picGoPrepareElapsed: '{seconds}s elapsed', picGoPrepareDownloadHint: 'Source: nodejs.org', picGoPrepareInstallHint: 'Source: registry.npmjs.org · No percentage for this stage', picGoPrepareWorkHint: 'Processing locally. Keep the app open.', picGoPrepareDoneHint: 'Component remembered; configure hosting and verify uploading next', picGoPrepareFailedHint: 'Upload settings unchanged. Retry or use an existing CLI.',
  picGoCLIPrepare: 'Prepare CLI automatically',
  picGoCLIPrepareConfirm: 'Download pinned Node.js and PicGo CLI versions from nodejs.org and registry.npmjs.org (internet and several hundred MB of free space required)? Components are verified and installed privately, without changing system Node.js, starting a Server, or uploading images.',
  picGoCLIPreparing: 'Downloading, verifying and installing CLI. This may take a few minutes; keep the app open…',
  picGoCLIPrepared: '1 · CLI prepared and its location remembered, including after closing or restarting. Configure hosting and test uploading next; uploads are not enabled yet.',
  picGoCLIPrepareFailed: 'Preparation failed; upload settings were not changed. Check network and disk space, then retry, or use an existing CLI path.',
  picGoCLIPrepareIntegrity: 'Component integrity verification failed. Installation stopped. Check your network before retrying.',
  picGoCLIPreparePlatform: 'Automatic preparation is unavailable for this architecture. Specify an existing CLI instead.',
  picGoCLIPath: 'Absolute PicGo executable path (blank for auto-detection)',
  picGoCLITest: 'Detect existing CLI', picGoCLIChecking: 'Detecting CLI…',
  picGoCLIReady: '1 · PicGo CLI {version} detected. Hosting has not been verified; configure it and test uploading next.',
  picGoCLIComponentOutdated: 'The prepared CLI component needs a security update. Choose Prepare CLI, verify and save again. Hosting configuration and local images are preserved.',
  picGoCLIFailed: 'Unable to run PicGo CLI. Install Node.js and PicGo CLI, or enter the full picgo / picgo.cmd path without command arguments.',
  recentSelectHint: 'Ctrl / ⌘: toggle · Shift: range · combine to add', recentBatchActions: 'Recent document bulk actions', recentSelectedCount: '{count} selected', recentClearSelected: 'Remove selected items from Recents',
  anno_blue:'Cobalt', anno_orange:'Orange', anno_rose:'Cerise', anno_teal:'Cyan', anno_slate:'Graphite',
  annoMulti:'{count} passages · Choose one color; edit each highlight separately', annoMixed:'This selection includes content that cannot be highlighted. Select prose only.', annoTooLong:'Select up to {max} characters per passage.', annoTooMany:'Select up to {count} passages at a time.', annoRelocateSingle:'Select a single passage to re-anchor this highlight.',
  imageBatchLimit:'Insert up to 32 images at a time. Nothing was inserted.', imageBatchResult:'Inserted {done}/{total} images.', imageBatchFallback:'Some uploads were not confirmed; local copies were used.', bundleImageConsent:'Online image not loaded · Allow online resources…',
  annoTitle:'Reading highlight', annoPrivate:'Only on this device · original unchanged', anno_yellow:'Yellow', anno_mint:'Green', anno_purple:'Violet', annoRemove:'Remove highlight', annoRelocate:'Re-anchor', annoPlace:'Move highlight here', annoCancel:'Cancel', annoChoose:'Select the new text, then right-click and choose “Move highlight here”.', annoUnplaced:'{count} reading highlights need re-anchoring', annoStoreError:'Could not save local highlights, or they changed in another window. Check and try again.', annoUnsupported:'This system webview does not support reading highlights.', annoOverlap:'Selection overlaps a highlight. Click the existing highlight or select other text.', annoLimit:'A document can hold up to {count} reading highlights.',
  removeFromRecent: 'Remove from Recent', trashLocalFile: 'Delete local file…', trashLocalDone: 'File moved to the system Trash', trashLocalDirty: 'Resolve unsaved changes or a save conflict before deleting this document.', trashLocalFailed: 'Could not confirm the move to Trash. Check the original folder; Quillite will not permanently delete the file.', trashListStale: 'File moved to Trash, but the list could not be synced.',
  recentBatchConfirm: 'Clear {count} selected records from Recent?\nOnly recent records and their pins are removed. Files, Favorites and the current document are unchanged.',
  recentBatchRemoved: 'Cleared {count} recent records. Original files were not deleted.', recentBatchFailed: 'Cleared {count}; {failed} failed. Failed records are retained for retry.',
  aiToolbarTitle: 'Open AI tools', aiToolbarMenuLabel: 'AI TOOLS', aiToolbarGenerate: 'AI Generate', aiToolbarGenerateHint: 'Write from a prompt', aiToolbarEdit: 'AI Edit', aiToolbarProofread: 'AI Proofread', aiToolbarContinue: 'AI Continue', aiToolbarTranslate: 'AI Translate', aiToolbarConcise: 'AI Condense', aiToolbarExpand: 'AI Expand', aiToolbarCustom: 'AI Custom', aiContinueInstruction: 'Continue naturally from the context before the cursor. Return only the new Markdown to insert and do not repeat the existing context.', aiContinueNeedContext: 'Enter some content before the cursor before using AI Continue', aiContinueDialogTitle: 'AI Continue', aiTranslateDialogTitle: 'AI Translate', aiConciseDialogTitle: 'AI Condense', aiExpandDialogTitle: 'AI Expand', aiCustomDialogTitle: 'AI Custom',
  flowchartSelectAll: 'Select all',
  flowchartSelectAllHint: 'Select every node and move them together',
  flowchartMultiSelected: '{count} nodes selected. Drag any selected node to move them together.',
  flowchartCanvasHint: 'Drag empty space to pan; select all and drag any node to move the group; double-click empty space to add a process.',
  canvasStateNode: 'State',
  canvasAddState: 'Add a state',
  canvasStateTerminal: 'Initial / final',
  canvasAddStateTerminal: 'Add an initial or final state',
  canvasMindmapChild: 'Child topic',
  canvasAddMindmapChild: 'Add a child to the selected topic',
  canvasMindmapSibling: 'Sibling topic',
  canvasAddMindmapSibling: 'Add a sibling to the selected topic',
  canvasMindmapConnect: 'Set as child',
  canvasStateHint: 'Drag states to move them; in Connect mode, click the source then target state; drag empty space to pan.',
  canvasMindmapHint: 'Select a topic to add a child or sibling; in Connect mode, click the parent then child; drag empty space to pan.',
  canvasMindmapPromote: 'Move to root',
  canvasMindmapDeleteHint: 'Keep the root. Deleting a topic moves its children to its parent.',
  canvasKeyboardHint: 'Keyboard: arrows navigate, Enter selects/connects, F2 edits, Shift+arrows move, Alt+arrows pan, Delete removes.',
  canvasEdgeAria: 'Connection: {from} → {to}{label}',
  canvasStateAria: 'Editable state diagram canvas',
  canvasMindmapAria: 'Editable mind map canvas',
  editDiagramVisually: 'Edit diagram on canvas',
  editThisDiagram: 'Edit this diagram',
  editorInitializationFailed: 'The editor could not load. Your document is retained. Click Edit again to retry.',
  editorSourceRecovery: 'A display extension failed. Source editing is available for this session; inline image, formula and diagram previews are paused. Text, saving and undo remain available.',
  editorPresentationWaiting: 'The editor will switch modes after the input method finishes composing.',
  editorPresentationStillComposing: 'The input method is still composing. Confirm or cancel the candidate, then switch modes again.',
  virtualFileDropUnsupported: 'This dropped item has no usable local file path. Save it locally before dropping it, or copy and paste the image.',
  updateTimedOut: 'The update timed out; the current version was not replaced. Check your network and retry, or download the full installer from the official website.',
  updateInterrupted: 'The update connection was interrupted and automatic retries did not finish. The current version was not replaced. Check your network and retry, or download the full installer from the official website.',
  aiRateLimitedHint: 'The AI provider limited this request (HTTP 429). Automatic retries stopped. Wait before retrying and check your API free allowance, plan and rate limits, or switch providers in Settings. The original text is unchanged.',
  aiQuotaExceededHint: 'The AI account has insufficient quota or credits. Requests stopped. Check your provider allowance or billing, or switch providers in Settings. The original text is unchanged.',
  diagramSourceChanged: 'The document or diagram has changed. Reopen the diagram to edit it.',
  tableSourceChanged: 'The document or table has changed. Close and reopen the table to edit it. Your input is still kept in this dialog.',
  diagramChecking: 'Checking…', diagramDraftChanged: 'The draft changed during validation. Save again.', diagramDataEmpty: 'Keep at least one valid data row.',
  diagramSearch: 'Search name, purpose or chart type', diagramSearchEmpty: 'No matching diagrams',
  diagramPaste: 'Paste table data', diagramPasteHint: 'Paste Excel, TSV or CSV in column order (up to 2,000 rows). For decimal commas, use tabs or semicolons between columns and omit thousands separators. Apply replaces draft rows; only Save changes the document.',
  diagramPasteHeader: 'First row contains headers', diagramPasteApply: 'Apply to table', diagramPasteInvalid: 'Data was not applied. Check columns, numbers, dates and required fields. Original data is retained.',
  diagramAddSeries: 'Add series', diagramRemoveSeries: 'Remove last series', diagramRemoveSeriesConfirm: 'Remove the last series and its data from this draft?', diagramSeriesNameError: 'Series names must be nonempty and unique',
  diagramDateError: 'enter a unique valid date YYYY-MM-DD', diagramDateRange: 'Calendar dates may span at most 366 days', diagramBinsError: 'Bins must be an integer from 1 to 100, with a valid numeric sample range', diagramLimitError: 'Up to 2000 rows and 12 series',
  diagramEntityError: 'check identifiers, field types and relations; identifiers use letters, numbers and underscores, not starting with a number', diagramEntityMissing: 'add the corresponding class / entity row first',
  diagramDataError: 'Row {row}, {field}: {reason}. The last valid preview is retained until corrected.',
  diagramNumberError: 'enter a valid finite number', diagramRangeError: 'number is outside the allowed range', diagramLabelError: 'enter a name', diagramDuplicateError: 'category names must be unique',
  flowchartVisualSafeHint: 'Actions automatically generate compatible diagram source',
  flowchartEditModeAria: 'Diagram editing mode',
  flowchartInputOutput: 'Input / output', flowchartAddInputOutput: 'Add input / output (parallelogram)',
  diagramVisualUnsupported: 'This source contains loops, notes, metadata, or other advanced configuration. Keep using Source mode so no content is lost.',
  pdfWithBookmarks: 'Heading bookmarks',
  pdfExported: 'PDF exported with heading bookmarks',
  printImagesFailed: 'Some images could not finish loading. Printing was stopped. Check the images or your connection and try again.',
  printFailed: 'Unable to start printing. Please try again.',
  pdfDirectFailed: 'Direct PDF export failed',
  pdfEngineFallback: 'No compatible Edge or Chrome was found; falling back to system printing',
  pdfEngineFailedFallback: 'The PDF engine timed out or failed. Falling back to system printing; choose Save as PDF in the print dialog.',
  exportFormatPDF: 'Heading bookmarks',
  exportDescriptionPdf: 'Creates a PDF directly and adds a clickable bookmark outline from H1–H6 headings.'
});

Object.assign(translations['zh-CN'], {
  aiAssistant: 'AI 助手', aiSettingsHint: '多模型', aiSelectionAction: '用 AI 编辑选中文字', aiEdit: 'AI编辑', aiEditTitle: '选中内容后点击“AI 编辑”，即可仅针对所选内容进行编辑。',
  aiSettingsLabel: 'AI 写作', aiSettingsTitle: 'AI 助手设置', aiSettingsIntro: '支持官方模型、阿里云百炼、硅基流动、OpenRouter 和自定义 OpenAI 兼容接口。选择服务并配置对应 API Key，即可使用 AI 编辑与文档检查。',
  aiProvider: '服务类型', aiProviderGroupOfficial: '官方服务', aiProviderGroupThirdParty: '第三方与兼容接口', aiProviderDeepSeek: 'DeepSeek', aiProviderZhipu: '智谱 GLM', aiProviderQwen: '通义千问', aiProviderOpenAI: 'OpenAI', aiProviderKimi: 'Kimi', aiProviderBailian: '阿里云百炼', aiProviderSiliconFlow: '硅基流动', aiProviderOpenRouter: 'OpenRouter', aiProviderCustom: '自定义 OpenAI 兼容接口', aiProviderDescription: '官方接口 · 自动配置服务地址', aiProviderAggregatorDescription: '第三方聚合平台 · 自动配置服务地址', aiProviderCustomDescription: '兼容接口 · 使用你填写的服务地址', aiBaseURL: 'API Base URL', aiBailianBaseURLHint: '默认使用百炼北京公共地址；业务空间或 Token Plan 用户请填写对应的兼容模式地址。填写地址和 Key 后会自动加载模型。', aiCustomBaseURLHint: '必须使用 HTTPS；仅 localhost 可使用 HTTP。请填写 API 根地址，不要包含 /chat/completions 或 /models；填写地址和 Key 后会自动加载模型。', aiModel: '模型', aiCustomModel: '模型名称', aiCustomModelPlaceholder: '输入或选择服务商提供的模型 ID', aiCustomModelHint: '填写 API Base URL 和 Key 后会自动加载模型；也可以手动输入模型 ID。', aiModelNotSelected: '未选择模型', aiModelRequired: '请先输入或选择模型', aiModelEmpty: '服务未返回可用的文本模型', aiRefreshModels: '刷新模型', aiModelLoading: '正在通过当前地址和 Key 加载可用模型…', aiModelLoaded: '已加载 {count} 个可用模型，请选择要使用的模型', aiModelLoadFailed: '模型列表刷新失败，已保留上次列表或内置候选；不代表账号实际可用', aiModelKeyRequired: '填写 API Key 后将自动加载账号可用模型。', aiAPIKey: 'API Key',
  aiAPIKeyPlaceholder: '例如：sk-xxxxxxxx', aiAPIKeySaved: '已保存在系统凭据库', aiAPIKeyNotSaved: '尚未配置 API Key', aiCurrentAPIKey: '当前 API Key', aiKeyReady: '已安全保存，可以使用 AI 编辑与检查',
  aiKeyGuideTitle: '填写所选服务的 API Key', aiKeyGuideHint: '前往所选 AI 服务的开放平台创建 Key，然后粘贴到下方。Key 仅保存在系统凭据库。', aiKeyRequiredGuide: '首次使用 AI 编辑，请先设置所选服务的 API Key。', aiReplacingKeyHint: '输入新的 Key，保存后将替换当前服务的 Key。', aiKeyRequired: '请输入所选服务的 API Key', aiSaveAndEnable: '保存并启用', aiSaveNewKey: '保存新 Key', aiEditKey: '修改', aiDeleteKey: '删除', aiDeleteKeyConfirm: '从本机删除所选服务的 API Key？此操作不会撤销服务商签发的密钥。', aiKeyDeleted: 'API Key 已删除', aiKeyDeleteFailed: 'API Key 删除失败', aiDefaultModel: '默认模型', aiSetDefaultModel: '设为默认模型', aiDefaultModelChanged: '默认模型：{model}（{provider}）', aiDefaultModelChangeFailed: '无法设置默认模型',
  aiPrivacyNote: '只有你主动选择或确认检查的文档内容会发送给所选 AI 服务；不同服务的 API Key 独立保存在系统凭据库，不会写入偏好设置、日志或文档。', aiTestConnection: '诊断连接', aiTestingConnection: '正在逐项诊断连接…', aiConnectionSuccess: '全部关键检查已通过', aiConnectionFailed: '连接诊断未通过', aiDiagnosticsTitle: '连接诊断', aiDiagnosticsPassed: '配置可用', aiDiagnosticsFailed: '发现需要处理的问题', aiDiagnosticEndpoint: '服务地址', aiDiagnosticCredential: 'API Key', aiDiagnosticModels: '模型列表', aiDiagnosticChat: '模型调用', aiDiagnosticEndpointOK: '地址格式与安全要求检查通过', aiDiagnosticCredentialOK: "已找到可供本次检查使用的 API Key；是否有权访问由服务商验证。", aiDiagnosticModelsOK: '已获取 {count} 个兼容文本模型', aiDiagnosticChatOK: '所选模型已成功完成一次实际请求', aiDiagnosticAuthError: 'API Key 无效或当前账号没有访问权限。', aiDiagnosticNotFoundError: '接口地址不存在，请确认 Base URL 不包含具体的请求路径。', aiModelCacheUsed: '实时查询失败，正在显示 {count} 个缓存模型（缓存于 {time}）',
  aiRequestTimeout: "AI 服务未在时限内响应。请稍后重试。",
  aiUnreadableReply: "无法读取服务商的响应。请检查服务地址和模型是否兼容。",
  aiNetworkUnreachable: "无法连接到 AI 服务。请检查网络和服务地址。",
  aiSettingsSaved: 'AI 服务与 API Key 已保存', aiSettingsSaveFailed: 'AI 设置保存失败',
  aiRewriteTitle: 'AI编辑', aiGenerateDialogTitle: 'AI生成', aiAction: '处理方式', aiActionPolish: '润色', aiActionRewrite: '改写', aiActionConcise: '精简', aiActionExpand: '扩写', aiActionSummarize: '总结', aiActionTranslate: '翻译', aiActionCustom: '自定义要求',
  aiTargetLanguage: '目标语言', aiInstruction: '具体要求', aiInstructionPlaceholder: '例如：改成更专业、友好的产品说明', aiOriginalText: '原文', aiResultText: 'AI 结果', aiResultPlaceholder: '生成后可在这里继续微调',
  aiPromptGenerateLabel: '写作提示词', aiPromptGeneratePlaceholder: '例如：写一份产品上线公告，包含背景、主要功能和使用方法', aiPromptGenerateHint: '说明主题、用途、结构、语气及必须包含的信息。',
  aiPromptEditLabel: '编辑要求', aiPromptEditPlaceholder: '例如：改成更专业、清晰的产品说明，保留数据和 Markdown 格式', aiPromptEditHint: '说明要优化的表达、结构、语气或重点。', aiPromptEditDefault: '优化选中文字的表达和结构，修正语法，使内容更清晰自然，但不改变原意。',
  aiPromptContinueLabel: '续写方向', aiPromptContinuePlaceholder: '例如：继续说明实施步骤与风险控制，保持当前专业语气', aiPromptContinueHint: '说明接下来写什么、使用什么语气以及需要覆盖的要点。', aiPromptContinueDefault: '沿当前内容的逻辑自然续写，不重复已有内容。',
  aiPromptTranslateLabel: '翻译要求', aiPromptTranslatePlaceholder: '例如：使用正式商务语气，产品名和 API 字段保持原文', aiPromptTranslateHint: '可指定语气、术语翻译规则和必须保留的内容。', aiPromptTranslateDefault: '准确、自然地翻译，保持术语一致，并保留 Markdown、代码、链接和技术标识。',
  aiPromptConciseLabel: '精简要求', aiPromptConcisePlaceholder: '例如：删除重复说明，保留全部数字、决定和风险提示', aiPromptConciseHint: '说明哪些内容必须保留，以及允许删除或合并的部分。', aiPromptConciseDefault: '删除重复和次要表述，保留关键事实、数据、决定和结论。',
  aiPromptExpandLabel: '扩写要求', aiPromptExpandPlaceholder: '例如：补充背景、执行步骤和示例，但不要虚构数据', aiPromptExpandHint: '说明需要补充的方向、深度、结构和限制。', aiPromptExpandDefault: '补充背景、逻辑过渡和有助理解的细节，不虚构事实。',
  aiPromptCustomLabel: '自定义提示词', aiPromptCustomPlaceholder: '请明确说明希望 AI 对所选内容执行什么操作', aiPromptCustomHint: '写清目标、格式、语气和限制条件。',
  aiLengthTargetLabel: '目标篇幅', aiLengthConciseLabel: '精简程度', aiLengthTargetPlaceholder: '例如：约 500 字（可留空）', aiLengthConcisePlaceholder: '例如：保留原文约 50%（可留空）', aiLengthHint: '可填写字数、段落数或比例；留空表示不限制。', aiLengthInstruction: '目标篇幅或处理程度：{length}。',
  aiDiffTitle: '逐项确认修改', aiDiffSummary: '共 {count} 处修改，已接受 {selected} 处', aiAcceptAllChanges: '全部接受', aiRejectAllChanges: '全部保留原文', aiAcceptChange: '接受这处修改', aiOriginalFragment: '原文片段', aiRevisedFragment: 'AI 修改', aiNoContent: '（空）',
  aiCloudConsent: '我确认将上述内容和要求发送给当前选择的 AI 服务处理', aiOpenSettings: '设置', aiGenerate: '生成', aiGenerating: '生成中…', aiRewriteConnecting: '正在连接 AI 服务', aiRewriteGenerating: 'AI 正在生成内容', aiRewriteRefining: '正在整理并检查生成结果', aiRewriteProgressMeta: '{provider} · {model} · 已用时 {seconds} 秒', aiReplaceSelection: '替换选中文字', aiInsertAtCursor: '插入到光标位置', aiSelectionReplaced: '已替换，可使用撤销恢复原文', aiContentInserted: '内容已插入，可使用撤销恢复',
  aiNeedSelection: '请先选择要处理的文字', aiNeedInstruction: '请填写具体要求', aiNeedCloudConsent: '请先确认将上方内容和要求发送给所选 AI 服务。', aiEmptyResult: 'AI 没有返回可用内容', aiSelectionChanged: '原文已发生变化，请重新选择后再试', aiRequestFailed: 'AI 处理失败',
  aiReview: 'AI检查', aiReviewTitle: '检查整篇文档并给出可选修改建议', aiReviewLabel: 'AI 文档检查', aiReviewDialogTitle: 'AI 文档检查', aiReviewIntro: '检查整篇文档的表达、拼写、标点、一致性和 Markdown 语法，并逐条选择要应用的修改。', aiReviewInstruction: '校对要求', aiReviewInstructionPlaceholder: '例如：重点检查合同术语、金额和前后表述是否一致', aiReviewInstructionHint: '可补充行业术语、检查重点或不应改动的内容。', aiReviewInstructionDefault: '全面检查语法、拼写、标点、表达、一致性和 Markdown 语法；只提出确定需要修改的问题。',
  aiReviewReadyTitle: '准备检查当前文档', aiReviewReadyHint: 'AI 只会返回可定位的修改建议，不会直接改动文档。', aiReviewConsent: '我确认将当前整篇文档发送给默认 AI 服务进行检查', aiStartReview: '开始检查', aiReviewChecking: '检查中…', aiReviewConnecting: '正在连接 AI 服务', aiReviewReading: 'AI 正在通读文档', aiReviewAnalysing: '正在分析错误与表达问题', aiReviewFormatting: '正在整理可选择的修改建议', aiReviewProgressMeta: '{provider} · {model} · 已用时 {seconds} 秒', aiReviewFailedTitle: '本次检查未完成', aiReviewFailedHint: '没有修改文档。你可以直接重新检查，或在“设置”中更换模型。', aiReviewNoIssuesTitle: '没有发现明确错误', aiReviewNoIssuesHint: '当前模型未返回需要修改的内容。你可以关闭窗口或再次检查。',
  aiReviewSummary: '共 {count} 条建议，已选择 {selected} 条', aiSelectAllSuggestions: '全选', aiClearAllSuggestions: '取消全选', aiApplySelected: '一键修改所选项', aiReviewAgain: '重新检查', aiReviewApplied: '已应用 {count} 条修改，检查结果将保留到退出编辑', aiReviewNothingSelected: '请至少选择一条建议', aiReviewDocumentChanged: '文档在检查后发生了变化，请重新检查，避免修改错位', aiReviewOverlap: '所选建议存在重叠，请只保留其中一条后再应用', aiReviewRequestFailed: 'AI 文档检查失败', aiReviewEmptyDocument: '当前文档没有可检查的内容', aiReviewTooLong: '当前文档超过 8 万字符，请分段使用 AI 编辑检查', aiReviewDeleteContent: '删除此内容',
  aiReviewOriginal: '原文', aiReviewReplacement: '建议修改', aiReviewCategoryGrammar: '语法', aiReviewCategorySpelling: '拼写', aiReviewCategoryPunctuation: '标点', aiReviewCategoryClarity: '表达', aiReviewCategoryConsistency: '一致性', aiReviewCategoryMarkdown: 'Markdown', aiReviewSeverityHigh: '重要', aiReviewSeverityMedium: '建议', aiReviewSeverityLow: '轻微'
});
Object.assign(translations.en, {
  aiAssistant: 'AI Assistant', aiSettingsHint: 'Multi-model', aiSelectionAction: 'Edit selection with AI', aiEdit: 'AI Edit', aiEditTitle: 'Select text first, then choose AI Edit to edit only the selected content',
  aiSettingsLabel: 'AI WRITING', aiSettingsTitle: 'AI Assistant settings', aiSettingsIntro: 'Supports official models, Alibaba Cloud Model Studio, SiliconFlow, OpenRouter, and custom OpenAI-compatible endpoints. Select a provider and configure its API key to use AI Edit and document checks.',
  aiProvider: 'Provider', aiProviderGroupOfficial: 'Official services', aiProviderGroupThirdParty: 'Third-party and compatible APIs', aiProviderDeepSeek: 'DeepSeek', aiProviderZhipu: 'Zhipu GLM', aiProviderQwen: 'Qwen', aiProviderOpenAI: 'OpenAI', aiProviderKimi: 'Kimi', aiProviderBailian: 'Alibaba Cloud Model Studio', aiProviderSiliconFlow: 'SiliconFlow', aiProviderOpenRouter: 'OpenRouter', aiProviderCustom: 'Custom OpenAI-compatible API', aiProviderDescription: 'Official API · endpoint configured automatically', aiProviderAggregatorDescription: 'Third-party gateway · endpoint configured automatically', aiProviderCustomDescription: 'Compatible API · uses the endpoint you enter', aiBaseURL: 'API Base URL', aiBailianBaseURLHint: 'Uses the public Beijing endpoint by default. Enter the matching compatible endpoint for a workspace or Token Plan. Models load automatically after the endpoint and key are entered.', aiCustomBaseURLHint: 'HTTPS is required; only localhost may use HTTP. Enter the API base URL without /chat/completions or /models. Models load automatically after the endpoint and key are entered.', aiModel: 'Model', aiCustomModel: 'Model name', aiCustomModelPlaceholder: 'Enter or select a model ID supplied by the service', aiCustomModelHint: 'Models load automatically after you enter the API base URL and key. You can also enter a model ID manually.', aiModelNotSelected: 'No model selected', aiModelRequired: 'Enter or select a model first', aiModelEmpty: 'The service returned no available text models', aiRefreshModels: 'Refresh models', aiModelLoading: 'Loading available models with the current endpoint and key…', aiModelLoaded: '{count} available models loaded; choose the model to use', aiModelLoadFailed: 'Could not refresh models. Previous results or built-in candidates are retained; availability is not verified', aiModelKeyRequired: 'Enter an API key to load the models available to this account automatically.', aiAPIKey: 'API Key',
  aiAPIKeyPlaceholder: 'For example: sk-xxxxxxxx', aiAPIKeySaved: 'Stored in the system credential vault', aiAPIKeyNotSaved: 'No API key configured', aiCurrentAPIKey: 'Current API key', aiKeyReady: 'Stored securely and ready for AI Edit and document checks',
  aiKeyGuideTitle: 'Enter the selected provider API key', aiKeyGuideHint: 'Create a key on the selected AI provider platform, then paste it below. It is stored only in the system credential vault.', aiKeyRequiredGuide: 'Set an API key for the selected provider before using AI Edit.', aiReplacingKeyHint: 'Enter a new key. Saving replaces this provider’s current key.', aiKeyRequired: 'Enter the selected provider API key', aiSaveAndEnable: 'Save and enable', aiSaveNewKey: 'Save new key', aiEditKey: 'Change', aiDeleteKey: 'Delete', aiDeleteKeyConfirm: 'Remove this provider’s API key from this device? This does not revoke the key with the provider.', aiKeyDeleted: 'API key deleted', aiKeyDeleteFailed: 'Unable to delete API key', aiDefaultModel: 'Default model', aiSetDefaultModel: 'Set as default', aiDefaultModelChanged: 'Default model: {model} ({provider})', aiDefaultModelChangeFailed: 'Unable to set the default model',
  aiPrivacyNote: 'Only document content you select or explicitly confirm for checking is sent to the selected AI provider. Provider keys are stored separately in the system credential vault and never written to preferences, logs, or documents.', aiTestConnection: 'Diagnose connection', aiTestingConnection: 'Checking each connection stage…', aiConnectionSuccess: 'All critical checks passed', aiConnectionFailed: 'Connection diagnostics found a problem', aiDiagnosticsTitle: 'Connection diagnostics', aiDiagnosticsPassed: 'Configuration is ready', aiDiagnosticsFailed: 'Action is required', aiDiagnosticEndpoint: 'Service endpoint', aiDiagnosticCredential: 'API key', aiDiagnosticModels: 'Model list', aiDiagnosticChat: 'Model request', aiDiagnosticEndpointOK: 'The endpoint format and security requirements passed', aiDiagnosticCredentialOK: "An API key is available for this check. Only the provider can verify access.", aiDiagnosticModelsOK: '{count} compatible text models were loaded', aiDiagnosticChatOK: 'The selected model completed a real request', aiDiagnosticAuthError: 'The API key is invalid or this account does not have access.', aiDiagnosticNotFoundError: 'The endpoint was not found. Check that the base URL does not include a request-specific path.', aiModelCacheUsed: 'Live discovery failed; showing {count} cached models (saved {time})',
  aiRequestTimeout: "The AI service did not respond in time. Try again later.",
  aiUnreadableReply: "The provider returned a response this app could not read. Check the endpoint and model compatibility.",
  aiNetworkUnreachable: "Could not reach the AI service. Check your network connection and the service address.",
  aiSettingsSaved: 'AI provider and API key saved', aiSettingsSaveFailed: 'Unable to save AI settings',
  aiRewriteTitle: 'AI Edit', aiGenerateDialogTitle: 'AI Generate', aiAction: 'Action', aiActionPolish: 'Polish', aiActionRewrite: 'Rewrite', aiActionConcise: 'Make concise', aiActionExpand: 'Expand', aiActionSummarize: 'Summarize', aiActionTranslate: 'Translate', aiActionCustom: 'Custom instruction',
  aiTargetLanguage: 'Target language', aiInstruction: 'Instruction', aiInstructionPlaceholder: 'For example: make this more professional and friendly', aiOriginalText: 'Original', aiResultText: 'AI result', aiResultPlaceholder: 'You can refine the generated result here',
  aiPromptGenerateLabel: 'Writing prompt', aiPromptGeneratePlaceholder: 'For example: write a product launch announcement with context, key features, and usage', aiPromptGenerateHint: 'Describe the topic, purpose, structure, tone, and required information.',
  aiPromptEditLabel: 'Editing instructions', aiPromptEditPlaceholder: 'For example: make this a clearer professional product description while preserving data and Markdown', aiPromptEditHint: 'Describe the expression, structure, tone, or emphasis to improve.', aiPromptEditDefault: 'Improve the selected text for clarity, structure, and grammar without changing its meaning.',
  aiPromptContinueLabel: 'Continuation direction', aiPromptContinuePlaceholder: 'For example: continue with implementation steps and risks in the same professional tone', aiPromptContinueHint: 'Describe what comes next, the tone, and the points to cover.', aiPromptContinueDefault: 'Continue naturally from the current logic without repeating existing content.',
  aiPromptTranslateLabel: 'Translation instructions', aiPromptTranslatePlaceholder: 'For example: use a formal business tone and keep product names and API fields unchanged', aiPromptTranslateHint: 'Specify tone, terminology rules, and content that must remain unchanged.', aiPromptTranslateDefault: 'Translate accurately and naturally, keep terminology consistent, and preserve Markdown, code, links, and technical identifiers.',
  aiPromptConciseLabel: 'Condensing instructions', aiPromptConcisePlaceholder: 'For example: remove repetition while retaining every number, decision, and warning', aiPromptConciseHint: 'State what must remain and what may be removed or merged.', aiPromptConciseDefault: 'Remove repetition and secondary wording while preserving key facts, data, decisions, and conclusions.',
  aiPromptExpandLabel: 'Expansion instructions', aiPromptExpandPlaceholder: 'For example: add context, implementation steps, and examples without inventing data', aiPromptExpandHint: 'Describe the desired direction, depth, structure, and constraints.', aiPromptExpandDefault: 'Add context, logical transitions, and useful detail without inventing facts.',
  aiPromptCustomLabel: 'Custom prompt', aiPromptCustomPlaceholder: 'Describe exactly what the AI should do with the selected content', aiPromptCustomHint: 'State the goal, format, tone, and constraints.',
  aiLengthTargetLabel: 'Target length', aiLengthConciseLabel: 'Condensing level', aiLengthTargetPlaceholder: 'For example: about 500 words (optional)', aiLengthConcisePlaceholder: 'For example: retain about 50% (optional)', aiLengthHint: 'Enter a word count, paragraph count, or percentage; leave blank for no limit.', aiLengthInstruction: 'Target length or processing level: {length}.',
  aiDiffTitle: 'Review each change', aiDiffSummary: '{count} changes, {selected} accepted', aiAcceptAllChanges: 'Accept all', aiRejectAllChanges: 'Keep all originals', aiAcceptChange: 'Accept this change', aiOriginalFragment: 'Original fragment', aiRevisedFragment: 'AI revision', aiNoContent: '(empty)',
  aiCloudConsent: 'I agree to send the content and instruction above to the currently selected AI provider', aiOpenSettings: 'Settings', aiGenerate: 'Generate', aiGenerating: 'Generating…', aiRewriteConnecting: 'Connecting to the AI service', aiRewriteGenerating: 'AI is generating content', aiRewriteRefining: 'Preparing and checking the result', aiRewriteProgressMeta: '{provider} · {model} · {seconds}s elapsed', aiReplaceSelection: 'Replace selection', aiInsertAtCursor: 'Insert at cursor', aiSelectionReplaced: 'Selection replaced. Undo restores the original text.', aiContentInserted: 'Content inserted. Undo removes it.',
  aiNeedSelection: 'Select some text first', aiNeedInstruction: 'Enter an instruction', aiNeedCloudConsent: 'Confirm that the content and instructions above may be sent to the selected AI service.', aiEmptyResult: 'The AI returned no usable content', aiSelectionChanged: 'The source text changed. Select it again and retry.', aiRequestFailed: 'AI request failed',
  aiReview: 'AI Check', aiReviewTitle: 'Review the whole document and propose selectable fixes', aiReviewLabel: 'AI DOCUMENT REVIEW', aiReviewDialogTitle: 'AI document check', aiReviewIntro: 'Check the whole document for writing, spelling, punctuation, consistency, and Markdown issues, then choose which fixes to apply.', aiReviewInstruction: 'Proofreading instructions', aiReviewInstructionPlaceholder: 'For example: focus on contract terminology, amounts, and internal consistency', aiReviewInstructionHint: 'Add domain terminology, priorities, or content that must not be changed.', aiReviewInstructionDefault: 'Check grammar, spelling, punctuation, clarity, consistency, and Markdown syntax; suggest only definite improvements.',
  aiReviewReadyTitle: 'Ready to check this document', aiReviewReadyHint: 'AI returns only locatable suggestions and never changes the document automatically.', aiReviewConsent: 'I agree to send the current full document to the default AI provider for review', aiStartReview: 'Start check', aiReviewChecking: 'Checking…', aiReviewConnecting: 'Connecting to the AI service', aiReviewReading: 'AI is reading the document', aiReviewAnalysing: 'Analysing errors and unclear writing', aiReviewFormatting: 'Preparing selectable suggestions', aiReviewProgressMeta: '{provider} · {model} · {seconds}s elapsed', aiReviewFailedTitle: 'This check did not finish', aiReviewFailedHint: 'The document was not changed. Retry now, or choose another model in Settings.', aiReviewNoIssuesTitle: 'No clear errors found', aiReviewNoIssuesHint: 'The current model returned no changes that need to be applied. You can close this window or check again.',
  aiReviewSummary: '{count} suggestions, {selected} selected', aiSelectAllSuggestions: 'Select all', aiClearAllSuggestions: 'Clear selection', aiApplySelected: 'Apply selected fixes', aiReviewAgain: 'Check again', aiReviewApplied: '{count} fixes applied. Results remain available until you exit editing.', aiReviewNothingSelected: 'Select at least one suggestion', aiReviewDocumentChanged: 'The document changed after the check. Run it again to avoid applying a fix at the wrong position.', aiReviewOverlap: 'Selected suggestions overlap. Keep only one of them before applying.', aiReviewRequestFailed: 'AI document check failed', aiReviewEmptyDocument: 'The current document has no content to check', aiReviewTooLong: 'This document exceeds 80,000 characters. Review it in smaller selections with AI Edit.', aiReviewDeleteContent: 'Delete this content',
  aiReviewOriginal: 'Original', aiReviewReplacement: 'Suggested change', aiReviewCategoryGrammar: 'Grammar', aiReviewCategorySpelling: 'Spelling', aiReviewCategoryPunctuation: 'Punctuation', aiReviewCategoryClarity: 'Clarity', aiReviewCategoryConsistency: 'Consistency', aiReviewCategoryMarkdown: 'Markdown', aiReviewSeverityHigh: 'Important', aiReviewSeverityMedium: 'Suggestion', aiReviewSeverityLow: 'Minor'
});

Object.assign(translations['zh-CN'], {
  aiDiffFilterLabel: '筛选修改', aiDiffFilterAll: '全部', aiDiffFilterAccepted: '已接受', aiDiffFilterPending: '保留原文', aiDiffLoadMore: '显示更多修改', aiLocateOriginal: '定位原文', aiAcceptParagraph: '接受本段修改',
  documentHistoryLoading: '正在读取历史版本…', documentHistoryLoadingHint: '读取完成后才能恢复；你可以选择其他版本或取消。',
  aiChunkProcessing: '正在处理第 {chunk}/{total} 段', aiChunkRetrying: '第 {chunk}/{total} 段失败，正在自动重试',
  aiPrivacyCheckTitle: '发送前隐私检查', aiPrivacySendSummary: '{provider} · {model} · {count} 个字符', aiPrivacyNone: '未发现常见敏感信息。发送前仍建议确认文档内容。', aiPrivacyFound: '发现 {count} 项可能的敏感信息，已选择脱敏 {selected} 项。取消选择后将发送原值。', aiPrivacyRedact: '发送时脱敏', aiPrivacyTypeApiKey: '密钥', aiPrivacyTypeEmail: '邮箱', aiPrivacyTypeIdNumber: '身份证号', aiPrivacyTypePhone: '手机号', aiPrivacyTypeBankCard: '银行卡号',
  documentHistory: '历史版本', documentHistoryLabel: '本地版本历史', documentHistoryTitle: '文档历史版本', documentHistoryIntro: '可查看本机已有的历史版本，比较差异或恢复到编辑器。', documentHistoryVersions: '历史记录', documentHistorySelectTitle: '选择一个历史版本', documentHistorySelectHint: '右侧将显示历史内容与当前文档的差异。', documentHistoryEmpty: '暂时没有历史版本', documentHistoryRestore: '恢复此版本', documentHistoryRestored: '历史版本已恢复到编辑器，保存后才会写入原文件', documentHistoryLoadFailed: '无法读取文档历史版本', documentHistoryChanged: '当前文档已经切换，无法恢复此版本', documentHistoryCurrent: '当前文档', documentHistoryOlder: '历史版本', documentHistoryDifference: '与当前文档相比：增加 {added} 行，删除 {removed} 行', documentHistorySize: '{size} KB',
  aiReviewTooLong: '当前文档超过 200 万字符，请缩小文档后再检查',
  aiInputTooLong: 'AI 单次支持最多 200 万字符。请选中需要处理的章节，或拆分文档后再生成总结。',
  aiEmptyReplyHint: 'AI 服务未返回正文。请重试，或在设置中选择其他文本模型并测试连接。',
  aiTruncatedReplyHint: '模型达到输出上限，未完成回答。请缩小处理范围，或选择支持更长输出的模型。',
  aiFilteredReplyHint: 'AI 平台未允许返回此内容。请调整要求或联系平台查看限制。',
  aiIncompleteReplyHint: 'AI 响应不完整或格式异常，已停止处理，部分结果不会应用到文档。请重试。',
  aiResponseTooLargeHint: 'AI 响应超过 8 MiB 安全上限，已停止处理。请缩小处理范围或目标篇幅。',
  aiProviderFailureHint: 'AI 平台在生成过程中报告错误，部分结果不会应用到文档。请重试或检查平台服务状态。',
  exportAccessDenied: '无法写入导出文件。请关闭 Word 等正在使用该文件的程序，或选择有写入权限的文件夹和新文件名。原文件已保留。',
  documentTooLarge: '文件超过 64 MiB 支持上限。请先拆分文件后再打开，原文件未更改。',
  conflictFileMissing: '磁盘文件已移动或删除。当前编辑内容已保留，自动保存已暂停；请另存为新副本。'
});

Object.assign(translations.en, {
  aiDiffFilterLabel: 'Filter changes', aiDiffFilterAll: 'All', aiDiffFilterAccepted: 'Accepted', aiDiffFilterPending: 'Keep original', aiDiffLoadMore: 'Show more changes', aiLocateOriginal: 'Locate original', aiAcceptParagraph: 'Accept this paragraph',
  documentHistoryLoading: 'Loading version history…', documentHistoryLoadingHint: 'Restore becomes available after loading. You can select another version or cancel.',
  aiChunkProcessing: 'Processing section {chunk} of {total}', aiChunkRetrying: 'Section {chunk} of {total} failed; retrying automatically',
  aiPrivacyCheckTitle: 'Privacy check before sending', aiPrivacySendSummary: '{provider} · {model} · {count} characters', aiPrivacyNone: 'No common sensitive data was detected. Review the content before sending.', aiPrivacyFound: '{count} potentially sensitive items found; {selected} will be redacted. Clear an item to send its original value.', aiPrivacyRedact: 'Redact when sending', aiPrivacyTypeApiKey: 'API key', aiPrivacyTypeEmail: 'Email', aiPrivacyTypeIdNumber: 'ID number', aiPrivacyTypePhone: 'Phone', aiPrivacyTypeBankCard: 'Bank card',
  documentHistory: 'Version history', documentHistoryLabel: 'LOCAL VERSION HISTORY', documentHistoryTitle: 'Document version history', documentHistoryIntro: 'Compare available local versions or restore one in the editor.', documentHistoryVersions: 'Versions', documentHistorySelectTitle: 'Select a version', documentHistorySelectHint: 'Its content and difference from the current document will appear here.', documentHistoryEmpty: 'No earlier versions yet', documentHistoryRestore: 'Restore this version', documentHistoryRestored: 'The version was restored in the editor. Save to write it to the document.', documentHistoryLoadFailed: 'Unable to load document history', documentHistoryChanged: 'The active document changed, so this version cannot be restored', documentHistoryCurrent: 'Current document', documentHistoryOlder: 'Earlier version', documentHistoryDifference: 'Compared with the current document: {added} lines added, {removed} removed', documentHistorySize: '{size} KB',
  aiReviewTooLong: 'This document exceeds 2,000,000 characters. Reduce its size before checking it.',
  aiInputTooLong: 'AI supports up to 2,000,000 characters per operation. Select the sections to process or split the document before summarizing.',
  aiEmptyReplyHint: 'The AI service returned no answer text. Retry, or select another text model and test its connection in Settings.',
  aiTruncatedReplyHint: 'The model reached its output limit before completing the answer. Reduce the selection or choose a model with a larger output limit.',
  aiFilteredReplyHint: 'The AI provider declined to return this content. Adjust the request or check the provider restrictions.',
  aiIncompleteReplyHint: 'The AI response was incomplete or malformed. Processing stopped and partial output will not be applied. Please retry.',
  aiResponseTooLargeHint: 'The AI response exceeded the 8 MiB safety limit. Reduce the selection or target length.',
  aiProviderFailureHint: 'The AI provider reported an error during generation. Partial output will not be applied. Retry or check the provider status.',
  exportAccessDenied: 'Cannot write the export file. Close Word or other apps using it, or choose a writable folder and a new file name. The existing file has been preserved.',
  documentTooLarge: 'This file exceeds the 64 MiB limit. Split it before opening. The original file is unchanged.',
  conflictFileMissing: 'The disk file was moved or deleted. Your edits are retained and autosave is paused. Save a new copy.'
});

const codeMirrorTranslations = {
  'zh-CN': {
    Find: '查找内容', Replace: '替换为', next: '下一个', previous: '上一个', all: '全部选择',
    'match case': '区分大小写', regexp: '正则表达式', 'by word': '全字匹配', replace: '替换',
    'replace all': '全部替换', close: '关闭查找', 'current match': '当前匹配项', 'on line': '位于第',
    'replaced match on line $': '已替换第 $ 行的匹配项', 'replaced $ matches': '已替换 $ 个匹配项',
    'Go to line': '跳转到行', go: '跳转'
  },
  en: {}
};

function editorLanguageExtension() {
  const lang = state.language;
  const phrases = lang === 'zh-TW' ? Object.fromEntries(Object.entries(codeMirrorTranslations['zh-CN']).map(([k,v])=>[k,traditionalLabel(v)]))
    : editorSearchPhrases[lang] || codeMirrorTranslations[lang] || codeMirrorTranslations.en;
  return EditorState.phrases.of(phrases);
}

Object.assign(translations['zh-CN'], {
  renameDocument: '修改文件名', renameDocumentHint: '仅修改文件名，不修改正文标题。不会覆盖同名文件；取消不影响文档。', documentFileName: '文件名（包含扩展名）', renameDone: '文件名已修改', renameFailed: '无法修改文件名，原内容已保留', nameInvalid: '请输入有效文件名，保留 .md 或 .txt 等支持的扩展名；不能包含路径或系统保留名称', nameUnchanged: '文件名未改变', copyExists: '目标文件已存在，请选择新名称；不会覆盖已有文件', documentLocation: '保存位置', draftLocation: '保存位置', authoringDesktop: '此操作需要桌面版',
  embeddedImagesMode: '内嵌 Base64', embeddedImagesHint: '图片直接存入 Markdown，单文件分享；编码约增加 33% 体积', imageEmbedded: '图片已内嵌到文档', imageEmbedType: '内嵌支持 PNG、JPEG、WebP、GIF、BMP；请确认图片格式', exportFormatPortable: '便携 Markdown', exportDescriptionPortable: '把本地图片内嵌到新 .md 文件，保留原文档和附件。在线图片请先转为本地；部分阅读器可能不支持内嵌图片。', portableTooLarge: '内嵌后超过 64 MiB 上限，请压缩图片或拆分文档', portableRemote: '文档含在线图片或不支持的图片数据，无法生成独立副本。请先转为本地图片；不会自动下载', portableImageLimit: '单次最多内嵌 256 种本地图片，请拆分文档', portableMissing: '图片无法读取，已停止生成便携副本，请检查附件', portableUnsupported: '图片包含 srcset 等复杂引用，请先改为普通图片再导出', exportFormatsCount: '13 种导出格式', imageUploadSettings: '图片存储与图床', imageUploadSettingsHint: '选择图片保存方式；本地附件和内嵌图片无需配置图床。', imageDialogHint: '选择本地图片或粘贴在线链接；本地图片按“图片存储与图床”设置保存。'
});
Object.assign(translations.en, {
  renameDocument: 'Rename file', renameDocumentHint: 'Changes only the file name, not headings. Existing files are never overwritten; Cancel leaves the document unchanged.', documentFileName: 'File name (including extension)', renameDone: 'File renamed', renameFailed: 'Unable to rename; document contents retained', nameInvalid: 'Enter a valid file name with a supported extension such as .md or .txt. Paths and reserved system names are not allowed.', nameUnchanged: 'The file name is unchanged', copyExists: 'The destination already exists. Choose a new name; existing files are never overwritten.', documentLocation: 'Saved in', draftLocation: 'Saved in', authoringDesktop: 'This action requires the desktop app.',
  embeddedImagesMode: 'Embedded Base64', embeddedImagesHint: 'Stores images inside Markdown for single-file sharing; encoding adds about 33% size.', imageEmbedded: 'Image embedded in the document', imageEmbedType: 'Embedding supports PNG, JPEG, WebP, GIF and BMP. Check the image format.', exportFormatPortable: 'Portable Markdown', exportDescriptionPortable: 'Embeds local images into a new .md file; originals and attachments stay intact. Convert online images to local files first. Some readers may not support embedded images.', portableTooLarge: 'The embedded document exceeds 64 MiB. Compress images or split the document.', portableRemote: 'Online images or unsupported image data prevent a standalone copy. Convert them to local images first. Nothing is downloaded automatically.', portableImageLimit: 'At most 256 distinct local images can be embedded per export. Split the document.', portableMissing: 'An image could not be read. Portable export stopped; check the attachments.', portableUnsupported: 'Complex image references such as srcset are not supported. Use ordinary images before exporting.', exportFormatsCount: '13 export formats', imageUploadSettings: 'Image storage and hosting', imageUploadSettingsHint: 'Choose how images are stored. Local attachments and embedded images need no image host.', imageDialogHint: 'Choose a local image or paste an online link. Local images follow your Image storage and hosting settings.'
});

Object.assign(translations['zh-CN'], { renameRecordsWarning: '文件已重命名，但部分文档记录或历史版本未迁移；原备份仍保留。', embeddedImagesDetail: '支持 PNG、JPEG、WebP、GIF、BMP，单张最多 25 MiB，文档最多 64 MiB。只内嵌本地或剪贴板图片，不自动下载在线图片；部分阅读器不支持此方式。', imageStorageLabel: '本地 / 内嵌 / 图床' });
Object.assign(translations.en, { renameRecordsWarning: 'The file was renamed, but some library records or versions could not migrate. Original backups remain intact.', embeddedImagesDetail: 'PNG, JPEG, WebP, GIF and BMP; up to 25 MiB per image and 64 MiB per document. Only local/clipboard images are embedded; online images are not downloaded automatically. Some readers do not support this format.', imageStorageLabel: 'Local / Inline / Host' });
Object.assign(translations['zh-CN'], { saveRecordsWarning: '新文件已保存，但文档库记录未完全更新；原草稿和备份仍保留。' });
Object.assign(translations['zh-CN'], {
  bundleSaving: '正在保存文档包…', bundleUnsavedEdits: '仍有新修改待保存',
  bundleSavingPrevious: '等待上一份文档保存…', bundleSavingPreviousHint: '上一份文档正在保存，完成后即可保存当前文档。',
  bundleSaveInterrupted: '本次未写入，请再次保存', bundleSaveInterruptedHint: '准备保存时内容发生变化，本次未写入原包。编辑已保留，请再次保存。'
});
Object.assign(translations.en, {
  bundleSaving: 'Saving package…', bundleUnsavedEdits: 'New changes still need saving',
  bundleSavingPrevious: 'Waiting for the previous save…', bundleSavingPreviousHint: 'The previous document is being saved. You can save this one when it finishes.',
  bundleSaveInterrupted: 'Not written — save again', bundleSaveInterruptedHint: 'The text changed while preparing to save. The package was not written. Your edits are retained; please save again.'
});
Object.assign(translations.en, { saveRecordsWarning: 'The new file was saved, but library records could not fully update. The original draft and backups remain intact.' });
Object.assign(translations['zh-CN'], { renameKeepFormat: '这里只修改文件名，不能切换 Markdown／纯文本类型；请保留原文件扩展名。' });
Object.assign(translations.en, { renameKeepFormat: 'Renaming cannot switch between Markdown and plain text. Keep the original file extension.' });

Object.assign(translations['zh-CN'], {
  footnoteEditor: '编辑脚注', footnoteEditorHint: '修改正文会同步所有相同编号的引用；删除引用不会删除脚注内容。',
  footnoteIdentifier: '脚注标识（保留不变）', footnoteContent: '脚注内容（支持 Markdown）', footnoteApply: '应用脚注',
  footnoteStale: '文档已变化，请关闭后重新选择脚注，当前内容未被覆盖。',
  linkEditor: '编辑链接', linkEditorHint: '填写链接文字和地址；在已有链接中按 Ctrl+K 可再次编辑。',
  linkLabel: '链接文字（支持 Markdown）', linkDestination: '链接地址', linkTooltipTitle: '提示文字（可选）',
  linkDestinationHint: '支持 http://、https://、文档相对路径和 #章节锚点。', linkApply: '应用链接',
  linkInvalid: '请填写单行链接文字和有效地址，不支持脚本或其他协议。', linkStale: '文档已变化，请关闭后重新选择链接，当前内容未被覆盖。',
  linkReferenceHint: '这是引用式链接：修改地址或提示文字会影响所有使用同一引用的链接。',
  autolinkDestinationHint: '填写完整的 http:// 或 https:// 地址，地址本身将显示为链接文字。',
  autolinkInvalid: '请填写有效的完整 http:// 或 https:// 地址。',
  newReferenceHint: '引用定义会添加到文档末尾，自动避开已有名称，不影响后面的正文。'
});
Object.assign(translations.en, {
  footnoteEditor: 'Edit footnote', footnoteEditorHint: 'Changes update every reference to this note. Removing a reference does not delete its content.',
  footnoteIdentifier: 'Footnote identifier (unchanged)', footnoteContent: 'Footnote content (Markdown supported)', footnoteApply: 'Apply footnote',
  footnoteStale: 'The document changed. Close and select the note again; current content was not overwritten.',
  linkEditor: 'Edit link', linkEditorHint: 'Enter link text and destination. Press Ctrl+K inside an existing link to edit it again.',
  linkLabel: 'Link text (Markdown supported)', linkDestination: 'Link destination', linkTooltipTitle: 'Tooltip (optional)',
  linkDestinationHint: 'Supports http://, https://, relative document paths and #section anchors.', linkApply: 'Apply link',
  linkInvalid: 'Enter single-line link text and a valid destination. Scripts and other protocols are not supported.', linkStale: 'The document changed. Close and select the link again; current content was not overwritten.',
  linkReferenceHint: 'Reference link: changing the destination or tooltip affects all links using this reference.',
  autolinkDestinationHint: 'Enter a complete http:// or https:// address. The address itself is displayed as the link text.',
  autolinkInvalid: 'Enter a valid, complete http:// or https:// address.',
  newReferenceHint: 'The definition is appended to the document with a unique name, preserving the following text.'
});

Object.assign(translations['zh-CN'], {
  exportFormatTextPack: '打包文档（含图片）', exportFormatsCount: '15 种导出格式',
  exportFormatMarkdownAssets: 'Markdown（含图片）',
  exportDescriptionMarkdownAssets: '将当前文档导出为新的 .md 文件和 assets 图片目录，不修改原文档，也不切换当前编辑。网络图片保留链接、不自动下载；缺失图片会明确提示。',
  markdownAssetsExported: 'Markdown 和图片已导出',
  documentCopyRetained: '新副本已保存在：{path}。保存期间当前文档发生变化，已保留当前编辑，未切换到副本。',
  documentFormatExtension: '文件扩展名与所选格式不一致，请重新选择保存位置并保留对应扩展名。',
  documentConversionIncomplete: '无法完整收集图片，已停止另存转换。请检查缺失图片或不安全的图片路径；原文档和当前编辑未改变。',
  documentPartialCopy: '新副本未完成，已保留写入的文件或图片，原文档和当前编辑未改变。保留位置及原因：{details}',
  documentCopyOpenFailed: '新副本已保存，但未能打开，原文档和当前编辑仍保留。副本位置及原因：{details}',
  documentCopyResultUnknown: '副本保存结果无法确认，未切换文档。原文档和当前编辑仍保留，请检查目标位置：{path}',
  documentSaveFormatTitle: '选择文档格式', documentSaveFormatHint: '创建新副本，原文档不变。保存成功后继续编辑新副本。',
  saveFormatMarkdown: 'Markdown', saveFormatMarkdownHint: '普通副本保留图片引用；转换时收集图片', saveFormatText: '纯文本', saveFormatTextHint: '原样保留文字，不解析图片引用', saveFormatTextBundleHint: '正文与附件保存在目录包', saveFormatTextPackHint: '单个压缩文件，便于分享', chooseSaveLocation: '选择保存位置',
  editableBundleLocation: '文档位置',
  bundleSaveFailed: '文档包保存失败，编辑内容仍保留。请检查原包权限或另存完整文档包副本；不会自动改为普通 Markdown。',
  bundleRenameUnsupported: '文档包请使用“另存为”创建完整副本，不在此直接重命名。',
  bundleMergeBusy: '正在核验原包并保留双方附件；完成前请勿切换文档。',
  bundleMergeFailed: '无法合并文档包基线或附件发生冲突。当前编辑和原包均保留，请重新比较或另存完整副本。',
  bundleRecoveryFailed: '无法恢复文档包工作区，未将正文单独转为普通草稿。恢复记录仍保留，请重试并保留本地恢复目录。',
  bundlePandocUnsupported: '为避免读取包外文件，原包编辑暂不支持 Pandoc 扩展格式。请先导出“便携 Markdown”，再打开该副本转换。Word、HTML、PDF 和图片导出仍可使用。',
  bundlePartialSave: '文档包中已新增部分附件，正文写回结果尚未确认。工作区和附件已保留，自动保存已暂停；请重新比较原包或另存完整副本。',
  bundleSessionPersistWarning: '正文已成功写回原包，但编辑会话记录保存失败。自动保存已暂停；请保留当前编辑或另存完整副本，重新打开原包后再继续保存。',
  bundlePartialSaveState: '附件部分写入，需比较原包', bundleSessionPersistState: '已写回，请重新打开原包', bundleSaveFailedState: '原包保存失败，自动保存暂停',
  exportDescriptionTextPack: '生成 .textpack：正文和可读取的本地图片一起打包。网络图片只保留链接，不自动下载；缺失资源会明确列出，不保证整个文档完全离线。',
  importTextBundle: '导入打包文档…', chooseTextPack: '选择 TextPack 文件', chooseTextBundle: '选择 TextBundle 文件夹',
  textBundleImportHint: '导入到新目录，转换为普通 .md + assets。之后保存的是解包后的文档，不会自动写回原压缩包或修改原包。网络图片保留链接，不自动下载。',
  textBundleImportNow: '选择保存位置并导入', textBundleChecking: '正在读取并检查文档包…', textBundleImporting: '正在创建普通 Markdown 文档…',
  textBundleReady: '检查完成。选择保存位置后，将在其中创建新的文档目录。', textBundleImported: '已导入为普通 Markdown 文档', textPackExported: '打包文档已导出',
  textBundleImageSummary: '网络图片 {remote} 项 · 缺失图片 {missing} 项 · 其他资源提示 {other} 项',
  textBundleIncomplete: '存在外部或未完整收集的资源；此文档包不能视为完全离线。',
  textBundleNoImageIssues: '未发现已识别图片引用的缺失或网络依赖。普通链接、嵌入内容及复杂资源不在图片打包范围内，不保证整个文档完全离线。',
  textBundleImportSavedHint: '后续编辑和保存只影响此目录中的 .md 文档及 assets，不会回写原 TextPack / TextBundle。此导入会话默认禁用网络图片加载，可按需明确允许。',
  textBundleRemote: '网络图片：保留链接，未下载', textBundleMissing: '缺失图片：未包含在文档包中', textBundleUnsupported: '未收集或无法确认的资源', textBundleUnsafe: '包外或不安全引用：未读取', textBundleEmbedded: '内嵌图片',
  textBundleMoreWarnings: '另有 {count} 项资源提示。', textBundleLoadRemote: '允许加载网络资源', textBundleRemoteBlocked: '此文档包会话默认禁用网络资源；图表暂显示源码，允许加载后恢复渲染。',
  textBundleNetworkNotice: '允许后将恢复图表和样式，并可能请求文档中指定的网络地址。网络图片仍只保留链接，不会保存到 assets。',
  textBundleRenderConsent: '此文档包会话尚未允许网络资源。此导出／打印操作会恢复图表和样式，并可能访问文档指定的网络地址。是否明确允许并继续？取消后仍可使用“打包文档（含图片）”且不下载网络图片。',
  textBundleDesktopRequired: '请在桌面应用中使用文档包导入／导出。', textBundleFailed: '文档包操作失败。请检查包格式、文件权限及可用空间；原包未修改。',
  textBundleInvalid: '无效或不安全的文档包。仅支持 Markdown TextPack / TextBundle；路径、链接和文件大小必须通过安全检查。',
  textBundleSourceChanged: '文档包已发生变化，请重新选择并检查后再导入。', textBundleComplex: '暂不支持 srcset 等复杂响应式图片引用，请改为普通图片引用后再操作。',
  textBundleStale: '当前文档已变化，未切换到导入文档。新文件已保留在：{path}', textBundlePartial: '导入未完成，已保留新建的部分副本，原包未修改。保留位置及原因：{details}', textBundleLimit: '文档包超过大小或条目数限制：正文 64 MiB、单张图片 25 MiB、总量 256 MiB、最多 1024 个条目。'
});
Object.assign(translations.en, {
  exportFormatTextPack: 'Package document with images', exportFormatsCount: '15 export formats',
  exportFormatMarkdownAssets: 'Markdown with images',
  exportDescriptionMarkdownAssets: 'Export the current document as a new .md file and assets folder without changing the original or switching documents. Online images remain links and are not downloaded; missing images are reported.',
  markdownAssetsExported: 'Markdown and images exported',
  documentCopyRetained: 'The new copy is saved at: {path}. The current document changed while saving; your current edits were retained and the copy was not opened.',
  documentFormatExtension: 'The filename extension does not match the selected format. Choose the location again and keep the matching extension.',
  documentConversionIncomplete: 'Images could not be collected completely, so Save As conversion stopped. Check missing images or unsafe image paths. Your original and current edits are unchanged.',
  documentPartialCopy: 'The new copy is incomplete. Written files or images were retained; your original and current edits are unchanged. Retained location and reason: {details}',
  documentCopyOpenFailed: 'The new copy was saved but could not be opened. Your original and current edits are retained. Copy location and reason: {details}',
  documentCopyResultUnknown: 'The copy result could not be confirmed, so the active document was not changed. Your original and current edits are retained. Check the target location: {path}',
  documentSaveFormatTitle: 'Choose document format', documentSaveFormatHint: 'Create a new copy without changing the original. Continue editing the copy after it is saved.',
  saveFormatMarkdown: 'Markdown', saveFormatMarkdownHint: 'Ordinary copies retain image references; conversions collect images', saveFormatText: 'Plain text', saveFormatTextHint: 'Keep literal text without parsing image references', saveFormatTextBundleHint: 'Text and attachments in a folder package', saveFormatTextPackHint: 'One compressed file, ready to share', chooseSaveLocation: 'Choose save location',
  editableBundleLocation: 'Document location',
  bundleSaveFailed: 'Package saving failed; your edits are retained. Check access or save a complete package copy. It will not silently become ordinary Markdown.',
  bundleRenameUnsupported: 'Use Save as to create a complete package copy instead of renaming this package here.',
  bundleMergeBusy: 'Checking the package and retaining attachments from both versions. Keep this document open until complete.',
  bundleMergeFailed: 'Could not merge package baselines or attachments conflict. Your edits and original package are retained; compare again or save a complete copy.',
  bundleRecoveryFailed: 'Could not restore the package workspace; text was not silently converted to an ordinary draft. The recovery entry remains available. Keep the local recovery directory and retry.',
  bundlePandocUnsupported: 'Pandoc extended formats are temporarily unavailable while editing a package to prevent reading outside-package files. Export Portable Markdown, open that copy, then convert it. Word, HTML, PDF and image exports remain available.',
  bundlePartialSave: 'Some attachments were added to the package, but the Markdown write is not confirmed. The workspace and attachments were retained and autosave is paused. Compare the package again or save a complete copy.',
  bundleSessionPersistWarning: 'The document was written back successfully, but its editing-session record could not be saved. Autosave is paused. Keep current edits or save a complete copy, then reopen the package before saving again.',
  bundlePartialSaveState: 'Attachments partly written; compare package', bundleSessionPersistState: 'Written back; reopen package', bundleSaveFailedState: 'Package save failed; autosave paused',
  exportDescriptionTextPack: 'Create a .textpack with Markdown and readable local images. Online images remain links and are not downloaded. Missing resources are reported; complete offline use is not guaranteed.',
  importTextBundle: 'Import packaged document…', chooseTextPack: 'Choose TextPack file', chooseTextBundle: 'Choose TextBundle folder',
  textBundleImportHint: 'Convert into a new folder containing ordinary .md + assets. Subsequent saves affect the extracted document, never the original archive or bundle. Online image links are retained, not downloaded.',
  textBundleImportNow: 'Choose destination and import', textBundleChecking: 'Reading and checking the package…', textBundleImporting: 'Creating an ordinary Markdown document…',
  textBundleReady: 'Check complete. A new document folder will be created in your chosen destination.', textBundleImported: 'Imported as ordinary Markdown', textPackExported: 'Document package exported',
  textBundleImageSummary: '{remote} online images · {missing} missing images · {other} other resource notices',
  textBundleIncomplete: 'External or uncollected resources remain. This package must not be treated as completely offline.',
  textBundleNoImageIssues: 'No missing or online dependencies were found among recognized images. Ordinary links, embedded content and complex resources are outside image packaging scope; complete offline use is not guaranteed.',
  textBundleImportSavedHint: 'Future editing and saving affect only this folder’s .md document and assets, not the original TextPack / TextBundle. Online image loading is disabled for this import session unless explicitly allowed.',
  textBundleRemote: 'Online image: link retained, not downloaded', textBundleMissing: 'Missing image: not included in the package', textBundleUnsupported: 'Resource not collected or completeness unknown', textBundleUnsafe: 'External or unsafe local reference: not read', textBundleEmbedded: 'Embedded image',
  textBundleMoreWarnings: '{count} additional resource notices.', textBundleLoadRemote: 'Allow online resources', textBundleRemoteBlocked: 'Online resources are disabled for this import session. Charts show source until loading is allowed.',
  textBundleNetworkNotice: 'Allowing restores charts and styles and may contact addresses specified by the document. Online images remain links and are not saved into assets.',
  textBundleRenderConsent: 'Online resources are not yet allowed for this import session. This export or print operation restores charts and styles and may contact addresses specified by the document. Allow and continue? You can cancel and still use Package document without downloading online images.',
  textBundleDesktopRequired: 'Use the desktop app to import or export document packages.', textBundleFailed: 'Package operation failed. Check the format, file permissions and available space. The original package is unchanged.',
  textBundleInvalid: 'Invalid or unsafe package. Only Markdown TextPack / TextBundle is supported; paths, links and file sizes must pass safety checks.',
  textBundleSourceChanged: 'The package changed. Select and check it again before importing.', textBundleComplex: 'Responsive image references such as srcset are not supported yet. Convert them to ordinary image references first.',
  textBundleStale: 'The current document changed and was not replaced. Imported files remain at: {path}', textBundlePartial: 'Import did not complete. The new partial copy was retained and the original package is unchanged. Retained location and reason: {details}', textBundleLimit: 'Package limits exceeded: 64 MiB of text, 25 MiB per image, 256 MiB total, and 1024 entries.'
});

Object.assign(translations['zh-CN'], {
  insertVideo: '插入视频…', videoInsertTitle: '插入视频', videoSource: '视频来源',
  videoSourceLocal: '本地文件', videoSourceNetwork: '网络链接',
  videoPickLocal: '选择文件', videoReplaceLocal: '另选视频文件…', videoPickingLocal: '正在读取文件…',
  videoLocalFormats: '也可拖入 MP4 或 WebM 文件', videoLocalInvalid: '仅支持 MP4 和 WebM，请选择有效的视频文件。',
  videoDropUnavailable: '无法读取拖入文件的位置，请用「选择文件」。',
  videoNetworkUrl: '视频直链', videoNetworkHelp: '粘贴 HTTPS 视频文件地址。视频平台的播放页请使用普通链接，点击播放前不会联网。',
  videoNetworkInvalid: '请输入可公开访问的 HTTPS 视频直链。B 站、YouTube 等网页请插入普通链接。',
  localVideoChoiceTitle: '如何引用此视频？',
  localVideoChoiceHint: '视频位于文档目录外。仅引用不会复制文件，重新启动后要再次选择；复制到 assets 后，视频可随文档目录一起移动。',
  localVideoCopy: '复制到 assets', localVideoReference: '仅引用',
  localVideoDocumentOnly: '视频仅支持在普通 Markdown 文档中插入',
  localVideoParagraphOnly: '请将光标移到普通段落或空行，再插入视频',
  localVideoInsertFailed: '无法读取或插入此视频，请检查文件是否仍可访问。',
  localVideoLabel: '本地视频', localVideoLoad: '加载并播放', localVideoLoading: '正在加载视频…',
  localVideoUnavailable: '无法播放视频。文件可能已移动、缺少访问权限，或系统不支持该编码。',
  localVideoAuthorize: '请重新选择原来的视频文件，授予本次访问权限。',
  localVideoOpenExternally: '用系统播放器打开', localVideoExternalFailed: '无法打开视频。请检查附件位置或重新选择文件。',
  localVideoUnsupported: '该视频引用当前无法在文档内播放', localVideoClose: '停止播放',
  videoEditSource: '编辑视频源码', videoReturnRendered: '返回视频卡片',
  localVideoExportPlaceholder: '视频（未嵌入导出文件）', videoNotIncluded: '视频未包含在导出文件中，请另行保留视频源文件',
  portableVideoUnsupported: '便携 Markdown 暂不支持嵌入视频，未生成不完整的副本。',
  networkVideoLabel: '网络视频', networkVideoLoad: '联网播放', networkVideoLoading: '正在连接视频来源…',
  networkVideoUnavailable: '无法播放。链接可能已过期、不是视频直链，或当前系统不支持此编码。',
  networkVideoOpenExternally: '在浏览器打开', networkVideoExternalFailed: '无法在浏览器打开该地址。',
  networkVideoNotice: '点击播放后才会连接来源网站。',
  networkVideoSeekLimited: '此来源可能只能在已缓冲范围内拖动进度。',
  videoPandocUnsupported: '含视频的文档请用内置导出格式（如 HTML、PDF 或 Word），视频会保留为静态说明。',
});
Object.assign(translations.en, {
  insertVideo: 'Insert video…', videoInsertTitle: 'Insert video', videoSource: 'Video source',
  videoSourceLocal: 'Local file', videoSourceNetwork: 'Online link',
  videoPickLocal: 'Choose file', videoReplaceLocal: 'Choose another video file…', videoPickingLocal: 'Reading file…',
  videoLocalFormats: 'Or drop an MP4 or WebM file', videoLocalInvalid: 'Choose a valid MP4 or WebM video file.',
  videoDropUnavailable: 'The dropped file location could not be read. Use Choose file instead.',
  videoNetworkUrl: 'Direct video URL', videoNetworkHelp: 'Paste a direct HTTPS video URL. Use ordinary links for video platform pages. No connection is made until you play the video.',
  videoNetworkInvalid: 'Enter a public HTTPS video URL. Insert Bilibili or YouTube pages as ordinary links.',
  localVideoChoiceTitle: 'How should this video be referenced?',
  localVideoChoiceHint: 'This video is outside the document folder. A reference does not copy the file, and you will need to select it again after restarting. Copy to assets to move it with the document folder.',
  localVideoCopy: 'Copy to assets', localVideoReference: 'Reference only',
  localVideoDocumentOnly: 'Video can only be inserted in a regular Markdown document',
  localVideoParagraphOnly: 'Move the caret to a normal paragraph or a blank line before inserting a video',
  localVideoInsertFailed: 'Could not read or insert this video. Check that the file is still accessible.',
  localVideoLabel: 'Local video', localVideoLoad: 'Load and play', localVideoLoading: 'Loading video…',
  localVideoUnavailable: 'Could not play this video. Check the file, permissions, and system codec support.',
  localVideoAuthorize: 'Choose the original video file again to allow access for this session.',
  localVideoOpenExternally: 'Open in system player', localVideoExternalFailed: 'Could not open the video. Check its location or choose the file again.',
  localVideoUnsupported: 'This video reference cannot play inline', localVideoClose: 'Stop playback',
  videoEditSource: 'Edit video source', videoReturnRendered: 'Return to video card',
  localVideoExportPlaceholder: 'Video (not embedded in this export)', videoNotIncluded: 'Video is not included in the export; keep its source file separately',
  portableVideoUnsupported: 'Portable Markdown cannot embed videos. No incomplete copy was created.',
  networkVideoLabel: 'Online video', networkVideoLoad: 'Play online', networkVideoLoading: 'Connecting to the video source…',
  networkVideoUnavailable: 'Cannot play this video. The link may have expired, may not be a direct video URL, or may use an unsupported codec.',
  networkVideoOpenExternally: 'Open in browser', networkVideoExternalFailed: 'Could not open this link in the browser.',
  networkVideoNotice: 'The source website is contacted only when you play the video.',
  networkVideoSeekLimited: 'This source may only allow seeking within the buffered range.',
  videoPandocUnsupported: 'For a document with video, use a built-in export format such as HTML, PDF, or Word. Videos are represented by static labels.',
});

Object.assign(translations['zh-CN'], {
  compareOpen:'在右侧对照阅读', compareCurrent:'当前文档', compareReadOnly:'只读对照', compareClose:'关闭对照',
  compareChoose:'对照阅读…', compareChooseDifferent:'这是当前文档，请选择另一份文档。',
  compareResize:'调整对照栏宽度', compareLoading:'正在打开对照文档…', compareOpenFailed:'未能打开对照文档，请检查文件是否存在以及读取权限。',
  compareAnchorMissing:'对照文档中未找到这个章节。', compareLocalLink:'请在文件列表中选择要对照的另一份文档。',
  compareOffline:'只读对照不会加载这个包的网络资源。需要联网时，请在主栏打开文档并确认。'
});
Object.assign(translations.en, {
  compareOpen:'Read alongside on the right', compareCurrent:'Current document', compareReadOnly:'Read-only reference', compareClose:'Close comparison',
  compareChoose:'Read alongside…', compareChooseDifferent:'This is the current document. Choose a different one.',
  compareResize:'Adjust reference pane width', compareLoading:'Opening reference…', compareOpenFailed:'Could not open the reference. Check the file and its read permissions.',
  compareAnchorMissing:'Section not found in the reference.', compareLocalLink:'Choose another reference from the file list.',
  compareOffline:'Online resources are disabled for this reference package. Open it in the main pane to allow them.'
});
Object.assign(translations['zh-CN'],rtText['zh-CN'],{rtTranslateHere:'翻译当前章节'});
Object.assign(translations.en,rtText.en,{rtTranslateHere:'Translate this section'});
function t(key, values = {}) {
  let template;
  if (Object.hasOwn(workflowText,key)) {
    template = workflowText[key][state.language] ?? workflowText[key].en;
  } else if (state.language === 'zh-TW' && translations['zh-CN'][key] != null) {
    template = translations['zh-TW'][key] ??= traditionalLabel(translations['zh-CN'][key]);
  } else {
    template = translations[state.language]?.[key] ?? translations.en[key] ?? translations['zh-CN'][key] ?? key;
  }
  if (document.documentElement.dataset.platform === 'darwin') template = template.replaceAll('Ctrl', '⌘');
  return template.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(values, name) ? String(values[name]) : match);
}

// Capture app-owned notes at startup, never attributes inside an open document.
const viewerNotes = document.querySelectorAll('small[data-viewer-hint]');
translations['zh-TW'] = Object.assign(Object.create(null), { languageChanged: '介面語言已切換為繁體中文' });
const staticUI = Object.fromEntries(['data-i18n','data-i18n-html','data-i18n-title','data-i18n-placeholder','data-i18n-aria-label','data-i18n-label','data-shortcut']
  .map(attr => [attr, document.querySelectorAll(`[${attr}]`)]));
function applyStaticTranslations() {
  document.documentElement.lang = state.language;
  // Option values are the AI protocol's fixed language identifiers. Change only the human-readable labels.
  const displayNames = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(state.language, {type:'language'}) : null;
  for (const option of els.aiTargetLanguage.options) {
    const name = displayNames?.of(option.dataset.languageTag);
    option.textContent = name && name.toLocaleLowerCase(state.language) !== option.value.toLocaleLowerCase(state.language)
      ? option.value + ' (' + name + ')' : option.value;
  }
  staticUI['data-i18n'].forEach(element => { element.textContent = t(element.dataset.i18n); });
  staticUI['data-i18n-html'].forEach(element => { element.innerHTML = t(element.dataset.i18nHtml); });
  staticUI['data-i18n-title'].forEach(element => { element.title = t(element.dataset.i18nTitle); });
  staticUI['data-i18n-placeholder'].forEach(element => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  staticUI['data-i18n-aria-label'].forEach(element => { element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel)); });
  staticUI['data-i18n-label'].forEach(element => { element.label = t(element.dataset.i18nLabel); });
  if (tableDesignerState && !$('#tableDialog')?.classList.contains('hidden')) {
    $('#tableDialogTitle').textContent = t(tableDesignerState.range ? 'editTable' : 'visualTableEditor');
    $('#confirmTable').textContent = t(tableDesignerState.range ? 'saveTable' : 'insertTableAction');
    renderTableDesigner();
  }
  applyPlatformShortcuts();
  if (!els.formulaDialog.classList.contains('hidden')) {
    // Refresh labels only. Rebuilding parameter inputs would regenerate hand-edited LaTeX.
    renderFormulaDisciplineTabs();
    renderFormulaTemplateList();
    const template = formulaTemplateById(formulaWizardState.templateId);
    if (template) {
      $('#formulaTemplateName').textContent = formulaCatalogName(template.id, template.name, state.language);
      els.formulaFields.querySelectorAll('label > span').forEach((caption, i) => {
        const item = template.fields[i];
        if (item) caption.textContent = formulaParameterLabel(template, item);
      });
    }
    const editingFormula = Boolean(formulaWizardState.editRange);
    $('#formulaDialogTitle').textContent = t(editingFormula ? 'formulaEditTitle' : 'formulaWizardTitle');
    $('#formulaDialogHint').textContent = t(editingFormula ? 'formulaVisualEditHint' : 'formulaVisualWizardHint');
    $('#insertFormula').textContent = t(editingFormula ? 'saveFormulaChanges' : 'insertFormula');
  }
  for (const note of viewerNotes) {
    note.textContent = viewerFeature(note.dataset.viewerHint, state.language).hint;
  }
  for (const button of document.querySelectorAll('#editorFormatBar button[data-format]')) {
    const key = inlineFormatHints[button.dataset.format];
    if (key) button.title = (button.dataset.i18nTitle ? t(button.dataset.i18nTitle) : button.textContent.trim()) + ' · ' + viewerFeature(key, state.language).hint;
  }
  syncInterfaceLanguageOptions();
  syncEditorTocPin();
  syncFontFamilyOptions();
  syncDocumentWidthOptions();
  syncEditorLayoutOptions();
  document.querySelectorAll('[data-accent-option]').forEach(button => {
    const name = accentName(state.language, button.dataset.accentOption, ACCENT_THEMES[button.dataset.accentOption]);
    const label = button.querySelector('.accent-option-name');
    if (label && name) label.textContent = name;
  });
  scheduleFormatToolbarLayout();
  syncSpellcheckOptions();
  updateDiagramFullscreenButton();
  updateDiagramActionLabels();
  if (!els.diagramDialog.classList.contains('hidden')) {
    // Only refresh labels: rebuilding the wizard would discard the active source draft.
    renderDiagramCategoryTabs();
    renderDiagramTemplateList();
    updateDiagramTemplateLabels(diagramTemplateById(diagramWizardState.templateId));
  }
  refreshVisibleAIDiagnostics();
  if (structuredDiagramState?.model && flowchartDesignerState?.mode === 'visual') {
    structuredDiagramState.definition = structuredDiagramDefinition(diagramWizardState.templateId, diagramLocale(), structuredDiagramState.model);
    renderStructuredDiagramEditor();
  }
  renderUpdateBanner();
  if (state.updateInfo && !$('#updateDialog')?.classList.contains('hidden')) renderUpdateDialogContent(state.updateInfo);
}

function applyPlatformShortcuts() {
  const isMac = document.documentElement.dataset.platform === 'darwin';
  const modifier = isMac ? 'Cmd' : 'Ctrl';
  staticUI['data-shortcut'].forEach(element => {
    element.textContent = `${modifier} + ${element.dataset.shortcut}`;
  });
  const description = $('#welcomeShortcutsDescription');
  if (description) description.textContent = t(isMac ? 'homeShortcutsDescriptionMac' : 'homeShortcutsDescriptionWindows');
}

// Import only the active, bundled UI pack. Opening a document never contacts a translation service.
const localeLoaders = { ja: () => import('./locales/ja.js'), ko: () => import('./locales/ko.js'),
  es: () => import('./locales/es.js'), fr: () => import('./locales/fr.js'), de: () => import('./locales/de.js'),
  'pt-BR': () => import('./locales/pt-BR.js'), it: () => import('./locales/it.js'), ru: () => import('./locales/ru.js') };
let languageRequest = 0;
let languageSaving = Promise.resolve();
let changingLanguage = false;
let savedLanguagePreference = state.languagePreference;
let paintedLanguage;
async function setLanguage(value, silent = false, persist = true) {
  const request = ++languageRequest;
  if (persist) state.languageChoiceEpoch++;
  const preference = normalizeInterfacePreference(value);
  const language = resolveInterfaceLanguage(preference, currentSystemLanguages());
  changingLanguage = true;
  try {
    if (localeLoaders[language] && !translations[language]) {
      const pack = await localeLoaders[language]();
      translations[language] = pack.default;
      registerFormulaNames(language, pack.formulaNames);
      registerDiagramLabels(language, pack.diagramLabels);
    }
    if (request !== languageRequest) return;
    if (persist) {
      const pending = languageSaving.then(async () => {
        if (request !== languageRequest) return;
        await window.quilliteMarkdown.setLanguage(preference);
        savedLanguagePreference = preference;
      });
      languageSaving = pending.catch(() => {});
      await pending;
      if (request !== languageRequest) return;
    }
    state.languagePreference = preference;
    state.language = language;
    if (!persist) savedLanguagePreference = preference;
    try { localStorage.setItem('language', preference); } catch { /* desktop preferences remain authoritative */ }
  } catch (error) {
    if (request === languageRequest) {
      if (persist && savedLanguagePreference !== state.languagePreference) await setLanguage(savedLanguagePreference, true, false);
      showToast(t('languageSaveFailed'), 'error');
    }
    return;
  } finally {
    if (request === languageRequest) changingLanguage = false;
  }
  // The OS might have changed again while loading/saving. Recheck even when
  // switching between a pinned choice and "system" would otherwise be a no-op.
  if (preference === 'system' && language !== resolveInterfaceLanguage('system', currentSystemLanguages())) {
    return setLanguage('system', true, false);
  }
  if (paintedLanguage === language) {
    syncInterfaceLanguageOptions();
    if (!silent) showToast(t('languageChanged'), 'success');
    return;
  }
  applyStaticTranslations();
  paintedLanguage = language;
  els.editButtonLabel.textContent = t(state.editing ? 'preview' : 'edit');
  if (!state.currentFile) els.editorFileName.textContent = t('untitledDocument');
  updateLibraryHeading();
  if (codeEditor) {
    const reopenSearch = searchPanelOpen(codeEditor.state);
    if (reopenSearch) closeSearchPanel(codeEditor);
    codeEditor.dispatch({ effects: editorLanguage.reconfigure(editorLanguageExtension()) });
    if (reopenSearch) openSearchPanel(codeEditor);
    updateEditorPosition();
  }
  if (state.currentFile) {
    if (state.editing) renderEditorPreview(editorContent(), {preservePlaying:true});
    else renderCurrentDocument(null, null, {preservePlaying:true});
  } else {
    renderFileList();
  }
  setDirty(state.dirty);
  if (state.packageSaveSession != null) syncPackageSaveFeedback();
  syncDocumentIdentity();
  if (!silent) showToast(t('languageChanged'), 'success');
}

const els = {
  editorPackageSaving: $('#editorPackageSaving'), editorSaveAsButton: $('#saveAsButton'),
  readerPackageSaving: $('#readerPackageSaving'), readerSaveAsButtons: document.querySelectorAll('#documentActions [data-document-action="save-as"]'),
  aiModelMigration: $('#aiModelMigration'), aiModelMigrationText: $('#aiModelMigrationText'), applyAIModelMigration: $('#applyAIModelMigration'),
  welcome: $('#welcome'), documentView: $('#documentView'), content: $('#markdownContent'),
  fileList: $('#fileList'), libraryName: $('#libraryName'), tocPanel: $('#tocPanel'), toc: $('#toc'), tocSearchInput: $('#tocSearchInput'), clearTocSearch: $('#clearTocSearch'), tocEmpty: $('#tocEmpty'), compactTocButton: $('#compactTocButton'), compactTocBackdrop: $('#compactTocBackdrop'), closeCompactToc: $('#closeCompactToc'),
  breadcrumb: $('#breadcrumb'), documentActions: $('#documentActions'), documentSummaryButton: $('#documentSummaryButton'), documentSummaryPanel: $('#documentSummaryPanel'), documentSummaryMeta: $('#documentSummaryMeta'), documentSummaryPrivacy: $('#documentSummaryPrivacy'), documentSummaryPrivacyCheck: $('#documentSummaryPrivacyCheck'), documentSummarySendSummary: $('#documentSummarySendSummary'), documentSummaryPrivacySummary: $('#documentSummaryPrivacySummary'), documentSummaryPrivacyList: $('#documentSummaryPrivacyList'), documentSummaryConsent: $('#documentSummaryConsent'), confirmDocumentSummary: $('#confirmDocumentSummary'), documentSummaryProgress: $('#documentSummaryProgress'), documentSummaryPhase: $('#documentSummaryPhase'), documentSummaryProgressMeta: $('#documentSummaryProgressMeta'), documentSummaryProgressBar: $('#documentSummaryProgressBar'), documentSummaryProgressPercent: $('#documentSummaryProgressPercent'), documentSummaryContent: $('#documentSummaryContent'), documentSummaryStatus: $('#documentSummaryStatus'), documentActionsMenu: $('#documentActionsMenu'), documentActionsMoreButton: $('#documentActionsMoreButton'), readingTime: $('#readingTime'), progressBar: $('#progressBar'),
  pinEditorToc: $('#pinEditorToc'),
  appShell: $('.app-shell'), sidebar: $('#sidebar'), expandSidebar: $('#expandSidebar'), sidebarResizer: $('#sidebarResizer'), tocResizer: $('#tocResizer'), searchBar: $('#searchBar'),
  editorResizer: $('#editorResizer'),
  searchInput: $('#searchInput'), searchCount: $('#searchCount'), dropOverlay: $('#dropOverlay'),
  moreMenu: $('#moreMenu'), accentMenu: $('#accentMenu'), recentContextMenu: $('#recentContextMenu'), editorClipboardMenu: $('#editorClipboardMenu'), spellcheckContextMenu: $('#spellcheckContextMenu'), spellingContextWord: $('#spellingContextWord'), spellingSuggestions: $('#spellingSuggestions'), spellingNoSuggestions: $('#spellingNoSuggestions'), personalDictionaryCount: $('#personalDictionaryCount'), toast: $('#toast'), imageUploadProgress: $('#imageUploadProgress'), imageUploadProgressTitle: $('#imageUploadProgressTitle'), imageUploadProgressDetail: $('#imageUploadProgressDetail'), imageUploadProgressPercent: $('#imageUploadProgressPercent'), imageUploadProgressBar: $('#imageUploadProgressBar'), editorView: $('#editorView'), fontScaleSlider: $('#fontScaleSlider'), fontScaleValue: $('#fontScaleValue'),
  editor: $('#markdownEditor'), editorPreview: $('#editorPreviewContent'), editorFileName: $('#editorFileName'), editorSaveState: $('#editorSaveState'), aiToolbarButton: $('#aiToolbarButton'), aiToolbarMenu: $('#aiToolbarMenu'), documentHistoryButton: $('#documentHistoryButton'),
  editorPosition: $('#editorPosition'), editButton: $('#editButton'), editButtonLabel: $('#editButtonLabel'), previewLocateHint: $('#previewLocateHint'),
  exitEditButton: $('#exitEditButton'), codeLangMenu: $('#codeLangMenu'), textColorMenu: $('#textColorMenu'), moreFormatButton: $('#moreFormatButton'), moreFormatMenu: $('#moreFormatMenu'),
  saveButton: $('#saveButton'), backToTop: $('#backToTop'), recoveryDialog: $('#recoveryDialog'), recoveryFileName: $('#recoveryFileName'), recoveryUpdatedAt: $('#recoveryUpdatedAt'), unsavedCloseDialog: $('#unsavedCloseDialog'), aboutDialog: $('#aboutDialog'),
  aiSettingsDialog: $('#aiSettingsDialog'), aiSettingsForm: $('#aiSettingsForm'), aiProvider: $('#aiProvider'), aiProviderName: $('#aiProviderName'), aiProviderDescription: $('#aiProviderDescription'), aiProviderModel: $('#aiProviderModel'), setDefaultAIProvider: $('#setDefaultAIProvider'), aiBaseURLField: $('#aiBaseURLField'), aiBaseURL: $('#aiBaseURL'), aiBaseURLHint: $('#aiBaseURLHint'), aiModelSelectField: $('#aiModelSelectField'), aiModel: $('#aiModel'), aiCustomModelField: $('#aiCustomModelField'), aiCustomModel: $('#aiCustomModel'), aiCustomModelOptions: $('#aiCustomModelOptions'), aiModelState: $('#aiModelState'), aiCustomModelState: $('#aiCustomModelState'), refreshAIModels: $('#refreshAIModels'), refreshAICustomModels: $('#refreshAICustomModels'), aiAPIKey: $('#aiAPIKey'), aiAPIKeyField: $('#aiAPIKeyField'), aiAPIKeyState: $('#aiAPIKeyState'), aiKeyOnboarding: $('#aiKeyOnboarding'), aiKeySavedCard: $('#aiKeySavedCard'), aiMaskedAPIKey: $('#aiMaskedAPIKey'), editAIAPIKey: $('#editAIAPIKey'), deleteAIAPIKey: $('#deleteAIAPIKey'), aiSettingsStatus: $('#aiSettingsStatus'), aiDiagnostics: $('#aiDiagnostics'), aiDiagnosticsSummary: $('#aiDiagnosticsSummary'), aiDiagnosticChecks: $('#aiDiagnosticChecks'),
  aiRewriteDialog: $('#aiRewriteDialog'), aiRewriteTitle: $('#aiRewriteTitle'), aiRequestSettings: $('#aiRequestSettings'), aiRewriteControls: $('#aiRewriteControls'), aiRewriteAction: $('#aiRewriteAction'), aiTargetLanguageField: $('#aiTargetLanguageField'), aiTargetLanguage: $('#aiTargetLanguage'), aiTaskSettings: $('#aiTaskSettings'), aiInstructionField: $('#aiInstructionField'), aiInstructionLabel: $('#aiInstructionLabel'), aiInstruction: $('#aiInstruction'), aiInstructionHint: $('#aiInstructionHint'), aiLengthField: $('#aiLengthField'), aiLengthLabel: $('#aiLengthLabel'), aiLength: $('#aiLength'), aiLengthHint: $('#aiLengthHint'), aiCompareGrid: $('#aiCompareGrid'), aiOriginalTextField: $('#aiOriginalTextField'), aiOriginalText: $('#aiOriginalText'), aiResultText: $('#aiResultText'), aiDiffReview: $('#aiDiffReview'), aiDiffSummary: $('#aiDiffSummary'), aiDiffList: $('#aiDiffList'), aiDiffFilter: $('#aiDiffFilter'), loadMoreAIDiff: $('#loadMoreAIDiff'), aiRewriteProgress: $('#aiRewriteProgress'), aiRewriteProgressPhase: $('#aiRewriteProgressPhase'), aiRewriteProgressMeta: $('#aiRewriteProgressMeta'), aiRewriteProgressBar: $('#aiRewriteProgressBar'), aiRewriteProgressPercent: $('#aiRewriteProgressPercent'), aiRewritePrivacy: $('#aiRewritePrivacy'), aiRewriteSendSummary: $('#aiRewriteSendSummary'), aiRewritePrivacySummary: $('#aiRewritePrivacySummary'), aiRewritePrivacyList: $('#aiRewritePrivacyList'), aiCloudConsentRow: $('#aiCloudConsentRow'), aiCloudConsent: $('#aiCloudConsent'), aiRewriteStatus: $('#aiRewriteStatus'),
  aiReviewDialog: $('#aiReviewDialog'), aiReviewInstruction: $('#aiReviewInstruction'), aiReviewToolbar: $('#aiReviewToolbar'), aiReviewSummary: $('#aiReviewSummary'), aiReviewEmpty: $('#aiReviewEmpty'), aiReviewProgress: $('#aiReviewProgress'), aiReviewProgressBar: $('#aiReviewProgressBar'), aiReviewProgressMeta: $('#aiReviewProgressMeta'), aiReviewSuggestions: $('#aiReviewSuggestions'), aiReviewPrivacy: $('#aiReviewPrivacy'), aiReviewSendSummary: $('#aiReviewSendSummary'), aiReviewPrivacySummary: $('#aiReviewPrivacySummary'), aiReviewPrivacyList: $('#aiReviewPrivacyList'), aiReviewConsentRow: $('#aiReviewConsentRow'), aiReviewConsent: $('#aiReviewConsent'), aiReviewStatus: $('#aiReviewStatus'), runAIReview: $('#runAIReview'), rerunAIReview: $('#rerunAIReview'), applyAIReview: $('#applyAIReview'), selectAllAIReview: $('#selectAllAIReview'), clearAllAIReview: $('#clearAllAIReview'),
  documentHistoryDialog: $('#documentHistoryDialog'), documentHistoryList: $('#documentHistoryList'), documentHistoryPreview: $('#documentHistoryPreview'), documentHistoryStatus: $('#documentHistoryStatus'), restoreDocumentHistory: $('#restoreDocumentHistory'),
  feedbackDialog: $('#feedbackDialog'), feedbackForm: $('#feedbackForm'), feedbackImageList: $('#feedbackImageList'), updateDialog: $('#updateDialog'), editPermissionDialog: $('#editPermissionDialog'), editPermissionFileName: $('#editPermissionFileName'), pdfTutorialDialog: $('#pdfTutorialDialog'), exportCenterDialog: $('#exportCenterDialog'), exportPresetSelect: $('#exportPresetSelect'), exportPresetName: $('#exportPresetName'), exportFormatGrid: $('#exportFormatGrid'), exportFormatDescription: $('#exportFormatDescription'), exportHeader: $('#exportHeader'), exportFooter: $('#exportFooter'), exportImageOptions: $('#exportImageOptions'), exportImageLayout: $('#exportImageLayout'), exportImageScale: $('#exportImageScale'), pandocExportOptions: $('#pandocExportOptions'), pandocStatusText: $('#pandocStatusText'), pandocPath: $('#pandocPath'), customPandocFields: $('#customPandocFields'), pandocCustomWriter: $('#pandocCustomWriter'), pandocCustomExtension: $('#pandocCustomExtension'), pandocExtraArguments: $('#pandocExtraArguments'), exportCenterStatus: $('#exportCenterStatus'), confirmExportCenter: $('#confirmExportCenter'), usageAnalyticsToggle: $('#usageAnalyticsToggle'),
  recentTab: $('#recentTab'), favoritesTab: $('#favoritesTab'), explorerTab: $('#explorerTab'), refreshExplorer: $('#refreshExplorer'), tableDialog: $('#tableDialog'), tableDesignerGrid: $('#tableDesignerGrid'), tableDesignerViewport: $('#tableDesignerViewport'), imageDialog: $('#imageDialog'), imageUrl: $('#imageUrl'), imageAltInput: $('#imageAltInput'), imageWidth: $('#imageWidth'), imageWidthValue: $('#imageWidthValue'), formulaDialog: $('#formulaDialog'), formulaDisciplineTabs: $('#formulaDisciplineTabs'), formulaTemplateList: $('#formulaTemplateList'), formulaBuilderPanel: $('#formulaBuilderPanel'), formulaOutputModes: $('#formulaOutputModes'), formulaFields: $('#formulaFields'), formulaPreview: $('#formulaPreview'), formulaMarkdownSource: $('#formulaMarkdownSource'), diagramDialog: $('#diagramDialog'), diagramFullscreenButton: $('#toggleDiagramFullscreen'), diagramCategoryTabs: $('#diagramCategoryTabs'), diagramTemplateList: $('#diagramTemplateList'), diagramBuilderPanel: $('#diagramBuilderPanel'), diagramSource: $('#diagramSource'), diagramPreview: $('#diagramPreview'), flowchartModeBar: $('#flowchartModeBar'), flowchartVisualEditor: $('#flowchartVisualEditor'), structuredDiagramEditor: $('#structuredDiagramEditor'), structuredDiagramSettings: $('#structuredDiagramSettings'), structuredDiagramHead: $('#structuredDiagramHead'), structuredDiagramRows: $('#structuredDiagramRows'), flowchartCanvasViewport: $('#flowchartCanvasViewport'), flowchartCanvas: $('#flowchartCanvas'), flowchartZoomOut: $('#flowchartZoomOut'), flowchartZoomReset: $('#flowchartZoomReset'), flowchartZoomIn: $('#flowchartZoomIn'), flowchartZoomValue: $('#flowchartZoomValue'), flowchartNodeLayer: $('#flowchartNodeLayer'), flowchartEdgeLayer: $('#flowchartEdgeLayer'), flowchartDirection: $('#flowchartDirection'), flowchartNodeProperties: $('#flowchartNodeProperties'), flowchartEdgeProperties: $('#flowchartEdgeProperties'), flowchartNodeLabel: $('#flowchartNodeLabel'), flowchartNodeShape: $('#flowchartNodeShape'), flowchartEdgeLabel: $('#flowchartEdgeLabel'), flowchartEdgeStyle: $('#flowchartEdgeStyle'), flowchartSelectionHint: $('#flowchartSelectionHint'),
  imageUploadSettingsDialog: $('#imageUploadSettingsDialog'), picGoCloudSetup: $('#picGoCloudSetup'), picGoCloudAccount: $('#picGoCloudAccount'), picGoCloudUser: $('#picGoCloudUser'), picGoCloudStatus: $('#picGoCloudStatus'), picGoSetupWizard: $('#picGoSetupWizard'), picGoSetupInstall: $('#picGoSetupInstall'), picGoSetupConnect: $('#picGoSetupConnect'), picGoSetupReady: $('#picGoSetupReady'), picGoAdvancedSettings: $('#picGoAdvancedSettings'), localAssetsSummary: $('#localAssetsSummary'), picGoSettingsFields: $('#picGoSettingsFields'), picGoServerURL: $('#picGoServerURL'), picGoSecret: $('#picGoSecret'), clearPicGoSecretRow: $('#clearPicGoSecretRow'), clearPicGoSecret: $('#clearPicGoSecret'), picGoTestStatus: $('#picGoTestStatus'),
  editorUndoButton: $('#editorUndoButton')
};

const diagramViewer = createDiagramViewer({
  roots: [els.content, els.editorPreview, els.editor],
  language: () => state.language,
  canOpen: () => !editorHasComposition(codeEditor),
});

marked.use({
  gfm: true,
  breaks: true,
  tokenizer: { lheading: largeHeadingTokenizer },
  hooks: { processAllTokens: protectLiteralCodeHighlights },
  extensions: [cjkStrongToken, highlightExtension, ...mathExtensions, ...localVideoMarkdownExtensions, documentSvgBlock],
  renderer: {
    paragraph: alignedParagraphRenderer,
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const safeTitle = title ? ` title="${markdownLinkAttribute(title)}"` : '';
      return `<a href="${markdownLinkAttribute(href || '')}"${safeTitle} target="_blank" rel="noopener noreferrer">${text}</a>`;
    },
    image({ href, title, text }) {
      const safeTitle = title ? ` title="${escapeHtml(title)}"` : '';
      const safeHref = escapeHtml(href || '');
      // getAttribute('src') preserves the original relative path. Do not copy
      // multi-megabyte embedded image data into a second HTML attribute/cache.
      return `<img src="${safeHref}" loading="lazy" decoding="async" alt="${escapeHtml(text || '')}"${safeTitle}>`;
    },
    code({ text, lang }) {
      const normalizedLanguage = (lang || '').trim().toLowerCase();
      if (normalizedLanguage === 'mermaid') {
        return `<div class="mermaid-diagram" data-mermaid-source="${escapeHtml(encodeURIComponent(text))}" aria-label="${escapeHtml(t('mermaidDiagram'))}"><div class="mermaid-loading">${escapeHtml(t('mermaidDiagram'))}</div></div>`;
      }
      if (normalizedLanguage === 'echarts') {
        return `<div class="echarts-diagram" data-echarts-source="${escapeHtml(encodeURIComponent(text))}" aria-label="${escapeHtml(t('dataChart'))}"><div class="echarts-loading">${escapeHtml(t('dataChart'))}</div></div>`;
      }
      const valid = lang && hljs.getLanguage(lang);
      const highlighted = deferReaderCode ? escapeHtml(text) : valid ? hljs.highlight(text, { language: lang }).value : hljs.highlightAuto(text).value;
      const label = lang || 'code';
      return `<div class="code-block"><div class="code-header"><span>${escapeHtml(label)}</span><button class="copy-code" type="button">${t('copy')}</button></div><pre><code${deferReaderCode ? ` data-reader-code="${escapeHtml(lang || '')}"` : ''} class="hljs${valid ? ` language-${escapeHtml(lang)}` : ''}">${highlighted}</code></pre></div>`;
    }
  }
});

function createMarkdownHighlightStyle() {
  return HighlightStyle.define([
  { tag: tags.heading1, color: 'var(--syntax-heading)', fontWeight: '800', fontSize: '1.25em' },
  { tag: tags.heading2, color: 'var(--syntax-heading-2)', fontWeight: '750', fontSize: '1.14em' },
  { tag: [tags.heading3, tags.heading4, tags.heading5, tags.heading6], color: 'var(--syntax-heading-3)', fontWeight: '700' },
  { tag: tags.strong, color: 'var(--syntax-strong)', fontWeight: '750' },
  { tag: tags.emphasis, color: 'var(--syntax-emphasis)', fontStyle: 'italic' },
  { tag: tags.link, color: 'var(--syntax-link)', textDecoration: 'underline' },
  { tag: tags.url, color: 'var(--syntax-url)' },
  { tag: tags.quote, class: 'cm-source-quote' },
  { tag: tags.list, class: 'cm-source-list' },
  { tag: tags.monospace, color: 'var(--syntax-code)', fontFamily: '"Cascadia Code", Consolas, monospace' },
  { tag: [tags.meta, tags.processingInstruction], color: 'var(--syntax-meta)' },
  { tag: tags.contentSeparator, color: 'var(--syntax-separator)' },
  { tag: tags.comment, color: 'var(--syntax-comment)', fontStyle: 'italic' },
  { tag: tags.keyword, color: 'var(--syntax-keyword)' },
  { tag: tags.string, color: 'var(--syntax-string)' },
  { tag: tags.number, color: 'var(--syntax-number)' },
  { tag: tags.bool, color: 'var(--syntax-keyword)' },
  { tag: tags.punctuation, color: 'var(--syntax-punctuation)' }
  ]);
}

function loadEditorDependencies() {
  if (editorDependenciesPromise) return editorDependenciesPromise;
  editorDependenciesPromise = Promise.all([
    import('codemirror'),
    import('@codemirror/state'),
    import('@codemirror/view'),
    import('@codemirror/commands'),
    import('@codemirror/search'),
    import('@codemirror/language'),
    import('@codemirror/lang-markdown'),
    import('@lezer/highlight'),
    import('./embedded-image-preview.js'),
    import('./editor-formula-preview.js'),
    import('./editor-diagram-preview.js'),
    import('./editor-live-preview.js'),
    import('./editor-video-preview.js')
  ]).then(([codemirrorModule, stateModule, viewModule, commandsModule, searchModule, languageModule, markdownModule, highlightModule, imagePreviewModule, formulaPreviewModule, diagramPreviewModule, livePreviewModule, videoPreviewModule]) => {
    basicSetup = [...codemirrorModule.basicSetup.filter(extension => extension !== viewModule.highlightActiveLine()), livePreviewModule.stableActiveLine];
    Compartment = stateModule.Compartment;
    StateEffect = stateModule.StateEffect;
    StateField = stateModule.StateField;
    EditorState = stateModule.EditorState;
    MapMode = stateModule.MapMode;
    EditorView = viewModule.EditorView;
    Decoration = viewModule.Decoration;
    ViewPlugin = viewModule.ViewPlugin;
    keymap = viewModule.keymap;
    scrollPastEnd = viewModule.scrollPastEnd;
    undo = commandsModule.undo;
    redo = commandsModule.redo;
    undoDepth = commandsModule.undoDepth;
    isolateHistory = commandsModule.isolateHistory;
    closeSearchPanel = searchModule.closeSearchPanel;
    openSearchPanel = searchModule.openSearchPanel;
    searchPanelOpen = searchModule.searchPanelOpen;
    HighlightStyle = languageModule.HighlightStyle;
    syntaxHighlighting = languageModule.syntaxHighlighting;
    editorSyntaxTree = languageModule.syntaxTree;
    markdown = markdownModule.markdown;
    markdownLanguage = markdownModule.markdownLanguage;
    editorPresentation = new Compartment();
    editorLivePreview = livePreviewModule.editorLivePreview;
    editorHasComposition = livePreviewModule.editorHasComposition;
    afterEditorComposition = livePreviewModule.afterComposition;
    livePreviewContext = livePreviewModule.livePreviewContext;
    buildLivePlan = livePreviewModule.buildLivePlan;
    liveFormatSelection = livePreviewModule.liveFormatSelection;
    liveSourceBlock = livePreviewModule.liveSourceBlock;
    resolveEditableOwner = livePreviewModule.resolveEditableOwner;
    spellcheckDecorationField = livePreviewModule.spellingDecorations;
    spellcheckDecorationEffect = livePreviewModule.setSpellingDecorations;
    resolveEditorPasteTarget = livePreviewModule.resolveEditorPasteTarget;
    pasteEditableTableGrid = livePreviewModule.pasteEditableTableGrid;
    canPasteEditableTableGrid = livePreviewModule.canPasteEditableTableGrid;
    tableContextAt = livePreviewModule.tableContextAt;
    replaceLiveSelections = livePreviewModule.replaceLiveSelections;
    liveAIReplacement = livePreviewModule.liveAIReplacement;
    Object.assign(codeMirrorTranslations['zh-CN'], livePreviewModule.livePreviewPhrases);
    tags = highlightModule.tags;
    embeddedImagePreview = imagePreviewModule.embeddedImagePreview;
    editorVideoPreview = videoPreviewModule.editorVideoPreview;
    videoPreviewContext = videoPreviewModule.videoPreviewContext;
    sourceImageFolding = imagePreviewModule.sourceImageFolding;
    Object.assign(codeMirrorTranslations['zh-CN'], imagePreviewModule.sourceImagePhrases);
    imagePreviewContext = imagePreviewModule.imagePreviewContext;
    updateImagePreviewDirectory = imagePreviewModule.updateImagePreviewDirectory;
    Object.assign(codeMirrorTranslations['zh-CN'], imagePreviewModule.imagePreviewPhrases);
    editorFormulaPreview = formulaPreviewModule.editorFormulaPreview;
    formulaPreviewContext = formulaPreviewModule.formulaPreviewContext;
    setFormulaDisplayEffect = formulaPreviewModule.setFormulaDisplay;
    editorFormulaField = formulaPreviewModule.editorFormulaField;
    Object.assign(codeMirrorTranslations['zh-CN'], formulaPreviewModule.formulaPreviewPhrases);
    editorDiagramPreview = diagramPreviewModule.editorDiagramPreview;
    diagramPreviewContext = diagramPreviewModule.diagramPreviewContext;
    editorDiagramField = diagramPreviewModule.editorDiagramField;
    setDiagramDisplayEffect = diagramPreviewModule.setDiagramDisplay;
    refreshDiagramThemeEffect = diagramPreviewModule.refreshDiagramTheme;
    Object.assign(codeMirrorTranslations['zh-CN'], diagramPreviewModule.diagramPreviewPhrases);
    editorLanguage = new Compartment();
    markdownHighlightStyle = createMarkdownHighlightStyle();
    initializeSpellcheckExtension();
  }).catch(error => {
    editorDependenciesPromise = null;
    throw error;
  });
  return editorDependenciesPromise;
}

function editorContent() {
  return codeEditor?.state.doc.toString() || '';
}

function isPlainTextFile(path) {
  return /\.txt$/i.test(path || '');
}

function viewEditorImage(image, trigger) {
  if (diagramViewer.openImage(image, trigger)) return true;
  showToast(t('imageNotLoaded'), 'info');
  return false;
}

function editorPresentationExtensions() {
  if (editorSourceFallback || isPlainTextFile(state.currentFile?.path)) return [];
  if (state.editorPresentation === 'source') return [sourceImageFolding];
  if (!state.editing) return [sourceImageFolding];
  const session = state.documentSession, path = state.currentFile?.path;
  const mediaExtensions = [embeddedImagePreview, imagePreviewContext.of({ directory: state.currentFile?.directory || '', blockRemoteImages: state.blockImportedRemoteImages && !state.packagePicturesAllowed, openImage:viewEditorImage, readImageData: (ref, directory) => window.quilliteMarkdown.readImageData(ref, directory) }),
      editorFormulaPreview, formulaPreviewContext.of({ enabled: state.formulaDisplay !== 'source', sanitize: html => DOMPurify.sanitize(html),
        edit: (formula, view) => {
          const owner = resolveEditableOwner(view, formula, true);
          if (owner && codeEditor === owner.view && state.editing && state.documentSession === session && state.currentFile?.path === path) openFormulaDialog({ ...formula, from: owner.from, to: owner.to, projectionPrefix:owner.projectionPrefix, continuationPrefix:owner.projectionPrefix+(formula.continuationPrefix||'') });
        } }),
      editorDiagramPreview, diagramPreviewContext.of({ enabled: state.editing && state.diagramDisplay !== 'source' && !state.blockImportedRemoteImages,
        render: renderEditorDiagram, release: releaseEditorDiagram,
        label: item => diagramDisplayName(item.source, item.engine, state.language),
        edit: (diagram, view) => {
          const owner = resolveEditableOwner(view, diagram, true);
          if (owner && codeEditor === owner.view && state.editing && state.documentSession === session && state.currentFile?.path === path) openEditorDiagram({ ...diagram, from: owner.from, to: owner.to, projectionPrefix:owner.projectionPrefix+(diagram.projectionPrefix||''), projectionPrefixes:diagram.projectionPrefixes?.map((prefix,i)=>i?owner.projectionPrefix+prefix:prefix), original:owner.view.state.sliceDoc(owner.from,owner.to) });
        } })];
  const videoExtensions = !state.blockImportedRemoteImages && canPlayLocalVideo()
    ? [editorVideoPreview, videoPreviewContext.of({ enabled: true, documentPath: path, session, bridge: window.quilliteMarkdown, t })]
    : [];
  return [...mediaExtensions, ...videoExtensions, editorLivePreview, livePreviewContext.of({
        nestedExtensions: mediaExtensions,
        nestedEffects: [setFormulaDisplayEffect, setDiagramDisplayEffect, refreshDiagramThemeEffect, updateImagePreviewDirectory],
        renderTocTitle: source => tocTitleHTML(createTocTitle(inertInlineTocLabel(source))),
        renderTable: (target, source, definitions) => renderLightweightTable(target, source, definitions),
        openImage:viewEditorImage,
        invalidImageTarget: () => showToast(t('tableImageUnclear'), 'warning'),
        releaseTable: root => { const target = root.querySelector('.cm-live-block-content'); if (target) cancelPreviewImages(target); },
        render: (source, item) => item.documentSvg ? liveSvgImage(source, DOMPurify) : item.kind === 'code' ? DOMPurify.sanitize(`<pre><code>${hljs.getLanguage(item.language) ? hljs.highlight(item.text, { language: item.language }).value : escapeHtml(item.text)}</code></pre>`, { ALLOWED_TAGS: ['pre', 'code', 'span'], ALLOWED_ATTR: ['class'] }) : DOMPurify.sanitize(marked.parse(source, { gfm: true, breaks: true }), {
          ALLOWED_TAGS: ['table', 'thead', 'tbody', 'tr', 'th', 'td', 'p', 'br', 'hr', 'div', 'span', 'strong', 'em', 'del', 's', 'u', 'sub', 'sup', 'mark', 'kbd', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'a', 'details', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
          ALLOWED_ATTR: ['align', 'colspan', 'rowspan', 'title'],
        }),
        editTable: (table, view) => {
          const existing = resolveEditableTable(view, table);
          if (!existing || codeEditor !== existing.editor || !state.editing || state.documentSession !== session || state.currentFile?.path !== path) return;
          openTableDialog(existing);
        },
        editFootnote: (note, view) => {
          const owner = resolveEditableOwner(view,note);
          if(owner && codeEditor===owner.view && state.editing && state.documentSession===session && state.currentFile?.path===path)
            openFootnoteDialog({...note,from:owner.from,to:owner.to});
        },
      })];
}

function createEditorState(content = '', moveToStart = true) {
  const language = editorSourceFallback || isPlainTextFile(state.currentFile?.path)
    ? [] : [markdown({ base: markdownLanguage, extensions: markdownExtensions }), syntaxHighlighting(markdownHighlightStyle)];
  return EditorState.create({
    doc: content,
    selection: { anchor: moveToStart ? 0 : content.length },
    extensions: [...editorExtensions, ...language, editorPresentation.of(editorPresentationExtensions()), editorLanguage.of(editorLanguageExtension())]
  });
}

function updateUndoButton(editorState = codeEditor?.state) {
  if (!els.editorUndoButton || !editorState) return;
  els.editorUndoButton.disabled = undoDepth(editorState) === 0;
}

function resolvedSpellcheckLanguage() {
  if (state.spellcheckLanguage !== 'auto') return state.spellcheckLanguage;
  const locale = (navigator.languages?.[0] || navigator.language || 'en-US').toLowerCase();
  return /^en-(gb|au|nz|ie)\b/.test(locale) ? 'en-GB' : 'en-US';
}

function initializeSpellcheckExtension() {
  if (spellcheckViewPlugin) return;
  spellcheckViewPlugin = ViewPlugin.fromClass(class {
    constructor(view) {
      this.view = view;
      this.schedule(0);
    }

    update(update) {
      if (update.docChanged || update.viewportChanged) this.schedule(180);
    }

    schedule(delay) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (editorHasComposition(this.view)) { this.schedule(100); return; }
        refreshSpellcheckDecorations(this.view);
      }, delay);
    }

    destroy() {
      clearTimeout(this.timer);
    }
  });
}

function spellcheckDecorations(view) {
  const performance = documentPerformanceProfile(view.state.doc.length);
  if (!state.spellcheckEnabled || !performance.liveSpellcheck || !activeSpellchecker || !spellcheckRuntimePromise?.resolved) return Decoration.none;
  const errors = spellcheckRuntimePromise.resolved.findSpellingErrors(view.state.doc.toString(), activeSpellchecker, {
    ignoredWords: state.spellcheckIgnoredWords,
    maxErrors: 400
  });
  return Decoration.set(errors.map(error => Decoration.mark({
    class: 'cm-spelling-error',
    attributes: { 'aria-invalid': 'spelling' }
  }).range(error.from, error.to)), true);
}

async function loadSpellcheckDictionary(showFailure = false) {
  if (!state.spellcheckEnabled) return null;
  const language = resolvedSpellcheckLanguage();
  if (activeSpellchecker && activeSpellcheckLanguage === language) return activeSpellchecker;
  if (spellcheckDictionaryPromise?.language === language) return spellcheckDictionaryPromise.promise;
  const generation = ++spellcheckLoadGeneration;
  const promise = (async () => {
    try {
      const spellcheckRuntime = await loadSpellcheckRuntime();
      let dictionary = spellcheckDictionaryCache.get(language);
      if (!dictionary) {
        const [affResponse, dicResponse] = await Promise.all([
          fetch(`/vendor/dictionaries/${language}.aff`),
          fetch(`/vendor/dictionaries/${language}.dic`)
        ]);
        if (!affResponse.ok || !dicResponse.ok) throw new Error(`Dictionary ${language} is unavailable`);
        dictionary = { aff: await affResponse.text(), dic: await dicResponse.text() };
        spellcheckDictionaryCache.set(language, dictionary);
      }
      if (generation !== spellcheckLoadGeneration) return null;
      activeSpellchecker = spellcheckRuntime.createSpellChecker(dictionary.aff, dictionary.dic, state.spellcheckPersonalWords);
      activeSpellcheckLanguage = language;
      refreshSpellcheckDecorations(codeEditor, false);
      return activeSpellchecker;
    } catch (error) {
      if (generation === spellcheckLoadGeneration) {
        activeSpellchecker = null;
        activeSpellcheckLanguage = '';
        refreshSpellcheckDecorations(codeEditor, false);
      }
      reportSilentError(error, 'spellcheck.dictionary');
      if (showFailure) showToast(t('spellcheckLoadFailed'), 'error');
      return null;
    } finally {
      if (spellcheckDictionaryPromise?.generation === generation) spellcheckDictionaryPromise = null;
    }
  })();
  spellcheckDictionaryPromise = { language, generation, promise };
  return promise;
}

function refreshSpellcheckDecorations(view = codeEditor, loadDictionary = true) {
  if (!view || view.destroyed || editorHasComposition(view) || !spellcheckDecorationEffect || editorSourceFallback) return;
  if (state.spellcheckEnabled && !activeSpellchecker && loadDictionary) loadSpellcheckDictionary();
  view.dispatch({ effects: spellcheckDecorationEffect.of(spellcheckDecorations(view)) });
}

function syncSpellcheckOptions() {
  document.querySelectorAll('[data-spellcheck-language]').forEach(button => {
    const active = button.dataset.spellcheckLanguage === state.spellcheckLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  const toggle = $('[data-spellcheck-toggle]');
  if (toggle) {
    toggle.classList.toggle('active', state.spellcheckEnabled);
    toggle.setAttribute('aria-checked', String(state.spellcheckEnabled));
  }
  if (typeof els !== 'undefined' && els.personalDictionaryCount) {
    els.personalDictionaryCount.textContent = t('personalDictionaryCount', { count: state.spellcheckPersonalWords.length });
  }
}

function setSpellcheckEnabled(enabled) {
  state.spellcheckEnabled = Boolean(enabled);
  localStorage.setItem('spellcheckEnabled', String(state.spellcheckEnabled));
  syncSpellcheckOptions();
  // A cached dictionary returns immediately; rebuild marks on both transitions.
  refreshSpellcheckDecorations(codeEditor, false);
  if (state.spellcheckEnabled) loadSpellcheckDictionary(true);
}

function setSpellcheckLanguage(language) {
  state.spellcheckLanguage = normalizeSpellcheckLanguage(language);
  localStorage.setItem('spellcheckLanguage', state.spellcheckLanguage);
  activeSpellchecker = null;
  activeSpellcheckLanguage = '';
  spellcheckLoadGeneration += 1;
  syncSpellcheckOptions();
  loadSpellcheckDictionary(true);
}

function persistPersonalDictionary() {
  state.spellcheckPersonalWords = normalizeStoredPersonalWords(state.spellcheckPersonalWords);
  localStorage.setItem('spellcheckPersonalWords', JSON.stringify(state.spellcheckPersonalWords));
  syncSpellcheckOptions();
}

// Opening another document creates a brand-new editor state. This is
// intentionally stronger than replacing the text: it discards the previous
// document's undo history, making the newly loaded content the undo baseline.
function replaceEditorContent(content, moveToStart = false) {
  if (!codeEditor) return;
  suppressEditorChanges = true;
  codeEditor.setState(createEditorState(content, moveToStart));
  suppressEditorChanges = false;
  // setState bypasses the edit listener (e.g. a refresh from disk or a template).
  resetEditorOutline();
  if (editorTocVisible()) renderToc();
  updateUndoButton();
  syncEditorLayoutOptions();
}

let indexedFormulaDocument = null;
let indexedFormulas = [];
const previewFormulaContexts = new WeakMap();

function currentFormulaIndex() {
  if (!codeEditor) return [];
  if (indexedFormulaDocument !== codeEditor.state.doc) {
    indexedFormulaDocument = codeEditor.state.doc;
    indexedFormulas = scanMarkdownFormulas(indexedFormulaDocument.toString());
  }
  return indexedFormulas;
}

function previewFormulaElements(container, formulas) {
  if (!formulas.length) return [];
  // One scan of the rendered preview instead of one full DOM query per
  // formula. Only parser-issued IDs participate; a duplicated origin
  // remains ambiguous and must never receive an edit handler.
  const elements = new Map(formulas.map(({ id }) => [id, undefined]));
  for (const element of container.querySelectorAll('[data-math-origin]')) {
    const id = element.dataset.mathOrigin;
    if (elements.has(id)) elements.set(id, elements.get(id) === undefined ? element : null);
  }
  return formulas.map(({ id }) => elements.get(id) ?? null);
}

function openEditorDiagram(diagram) {
  if (!state.editing || !codeEditor || codeEditor.state.doc.sliceString(diagram.from, diagram.to) !== diagram.original) return;
  openDiagramDialog(diagram.templateId, diagram);
}

async function renderEditorDiagram(container, item) {
  if (state.blockImportedRemoteImages) { container.textContent = item.source; return true; }
  const diagram = document.createElement('div'), isECharts = item.engine === 'echarts';
  diagram.className = isECharts ? 'echarts-diagram' : 'mermaid-diagram';
  diagram.dataset[isECharts ? 'echartsSource' : 'mermaidSource'] = encodeURIComponent(item.source);
  container.replaceChildren(diagram);
  if (isECharts) await renderEChartsDiagrams(container, { errorTitle: t('dataChartRenderError'), errorHint: t('dataChartRenderHint') });
  else await renderMermaidDiagrams(container, { diagramLabel: t('mermaidDiagram'), errorTitle: t('mermaidRenderError'), errorHint: t('mermaidRenderHint') });
  return diagram.dataset[isECharts ? 'echartsRendered' : 'mermaidRendered'] === 'true';
}

function releaseEditorDiagram(container) {
  container.querySelectorAll('.cm-diagram-body').forEach(cancelMermaidRendering);
  releaseEChartsDiagrams(container);
}

function focusCodeEditor() {
  if (!codeEditor || !state.editing) return;
  const editor = codeEditor, session = state.documentSession, previousFocus = document.activeElement;
  // A newer click/dialog/document owns focus; never let an old layout callback
  // pull it back into the editor (or dereference an editor that was replaced).
  const canReturn = () => codeEditor === editor && state.editing && state.documentSession === session
    && !editor.destroyed && !editorHasComposition(editor)
    && document.hasFocus()
    && !document.body.classList.contains('dialog-open')
    && [previousFocus, document.body, editor.contentDOM].includes(document.activeElement);
  requestAnimationFrame(() => {
    if (!canReturn()) return;
    editor.requestMeasure();
    requestAnimationFrame(() => { if (canReturn() && !editor.hasFocus) editor.focus(); });
  });
}

function replaceSelection(insert, selectFrom = 0, selectLength = 0, preserveFormatOnEnter = false) {
  if (!codeEditor || !state.editing) return false;
  const selection = codeEditor.state.selection.main;
  codeEditor.dispatch({
    changes: { from: selection.from, to: selection.to, insert },
    selection: { anchor: selection.from + selectFrom, head: selection.from + selectFrom + selectLength },
    effects: preserveFormatOnEnter && !selection.empty ? liveFormatSelection.of(selection.from + insert.length) : [],
    scrollIntoView: true
  });
  codeEditor.focus();
  return true;
}

function wrapSelection(before, after, placeholder) {
  if (!codeEditor || codeEditor.state.readOnly || !state.editing) return false;
  const { formatEnds, ...edit } = formatSelectionEdits(codeEditor.state,
    (source, from, to) => inlineFormatEdit(source, from, to, before, after, placeholder,
      {rendered: state.editorPresentation === 'live' && !editorSourceFallback}));
  codeEditor.dispatch({
    ...edit,
    annotations: isolateHistory.of('full'),
    effects: liveFormatSelection.of(formatEnds),
    scrollIntoView: true
  });
  codeEditor.focus();
  return true;
}

// 只允许工具栏内置色名，避免把任意样式写入文档。再次选择颜色时会替换
// 现有颜色标记；“默认颜色”则移除紧贴选区的颜色标记。
function applyTextColor(color) {
  if (!codeEditor || codeEditor.state.readOnly || !state.editing || !TEXT_COLOR_VALUES.has(color)) return false;
  const { formatEnds, ...edit } = formatSelectionEdits(codeEditor.state,
    (source, from, to) => textColorEdit(source, from, to, color, t('coloredText')));
  if (edit.changes.empty) return false;
  codeEditor.dispatch({ ...edit, effects: liveFormatSelection.of(formatEnds), annotations: isolateHistory.of('full'), scrollIntoView: true });
  codeEditor.focus();
  return true;
}

function formatSelectedLines(kind, headingPrefix = '') {
  if (!codeEditor || !state.editing || codeEditor.state.readOnly) return false;
  codeEditor.dispatch({
    ...selectedLineFormat(codeEditor.state, kind, headingPrefix),
    annotations: isolateHistory.of('full'),
    scrollIntoView: true
  });
  codeEditor.focus();
  return true;
}

let copiedFormat = null; // { inline: ['bold','italic',...], block: 'heading2' | 'quote' | null }
let copiedFormatSource = null; // 复制格式时的源选区 { from, to }
let formatPainterApplyTimer = null; // 选区稳定后自动应用格式的定时器
let formatPainterModifiers = false;
let formatPainterPointerDown = false;

function analyzeFormat(selectionFrom, selectionTo) {
  const doc = codeEditor.state.doc;
  const format = { inline: [], block: null };
  const source = doc.toString(), plan = buildLivePlan(source);
  format.inline = selectedInlineFormats(plan, selectionFrom, selectionTo);
  format.color = selectedFormatColor(source, plan, selectionFrom, selectionTo);
  format.block = selectedBlockFormat(codeEditor.state, selectionFrom);
  return format;
}

function copyFormatFromSelection() {
  if (!codeEditor || !state.editing) return false;
  const selection = codeEditor.state.selection.main;
  if (selection.from === selection.to) {
    showToast(t('formatNeedSelection'), 'warning');
    return false;
  }
  const format = analyzeFormat(selection.from, selection.to);
  if (!format.inline.length && !format.block && !format.color) {
    showToast(t('formatNeedSelection'), 'warning');
    return false;
  }
  copiedFormat = format;
  copiedFormatSource = { from: selection.from, to: selection.to, doc: codeEditor.state.doc, session: state.documentSession };
  const button = $('#formatPainterButton');
  if (button) {
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
  }
  showToast(t('formatCopied'), 'success');
  return true;
}

function scheduleFormatPainterApply() {
  clearTimeout(formatPainterApplyTimer);
  formatPainterApplyTimer = setTimeout(() => {
    if (!copiedFormat || !codeEditor || !state.editing || formatPainterModifiers || formatPainterPointerDown) return;
    const selection = codeEditor.state.selection.main;
    // 仅在新选区与源选区不同且非空时自动应用
    if (selection.from === selection.to) return;
    if (copiedFormatSource && selection.from === copiedFormatSource.from && selection.to === copiedFormatSource.to) return;
    applyCopiedFormat();
  }, 120);
}

function applyCopiedFormat() {
  if (!copiedFormat || !codeEditor || !state.editing || codeEditor.state.readOnly) return false;
  if (copiedFormatSource?.doc !== codeEditor.state.doc || copiedFormatSource?.session !== state.documentSession) {
    clearCopiedFormat();
    return false;
  }
  if (codeEditor.state.selection.ranges.every(range => range.empty)) return false;
  let working = codeEditor.state, changes = working.changes([]);
  let formatEnds = working.selection.ranges.map(() => null);
  const append = ({ formatEnds: newEnds, ...spec }) => {
    const transaction = working.update(spec);
    changes = changes.compose(transaction.changes);
    formatEnds = formatEnds.map(end => end === null ? null : transaction.changes.mapPos(end, 1));
    if (newEnds) formatEnds = newEnds.map((end, i) => end === null ? formatEnds[i] : Math.max(end, formatEnds[i] ?? end));
    working = transaction.state;
  };
  // Plan both inline and block changes privately; commit one undoable action.
  if (copiedFormat.color) {
    const plan = buildLivePlan(working.doc.toString());
    append(formatSelectionEdits(working, (source, from, to) => {
      if (from === to || selectedFormatColor(source, plan, from, to) === copiedFormat.color) return null;
      const edit = paintColorEdit(source, from, to, copiedFormat.color);
      return edit ? { ...edit.changes, ...edit.selection } : null;
    }));
  }
  if (copiedFormat.inline.includes('highlight')) {
    const highlight = documentHighlightEdit(working, '', {addOnly:true});
    if (highlight) append(highlight);
  }
  const otherFormats = copiedFormat.inline.filter(name => name !== 'highlight');
  if (otherFormats.length) {
    const plan = buildLivePlan(working.doc.toString());
    append(formatSelectionEdits(working, (source, from, to) => {
      if (from === to) return null;
      const existing = selectedInlineFormats(plan, from, to), text = source.slice(from, to);
      let insert = text;
      for (const name of otherFormats) {
        const pair = PAINTER_WRAPPERS[name];
        if (pair && !existing.includes(name)) insert = `${pair[0]}${insert}${pair[1]}`;
      }
      return insert === text ? null : { from, to, insert, anchor: from, head: from + insert.length };
    }));
  }
  // 块级格式
  if (copiedFormat.block) {
    if (copiedFormat.block.startsWith('heading')) {
      const prefix = '#'.repeat(Number(copiedFormat.block.slice(7))) + ' ';
      append(selectedLineFormat(working, 'heading', prefix));
    } else if (['quote', 'unordered-list', 'ordered-list', 'task-list'].includes(copiedFormat.block)) {
      append(selectedLineFormat(working, copiedFormat.block, '', { ensureQuote: true }));
    }
    formatEnds = working.selection.ranges.map(range => range.empty ? null : range.to);
  }
  const selectionChanged = !working.doc.eq(codeEditor.state.doc);
  if (selectionChanged) {
    const plan = buildLivePlan(working.doc.toString());
    formatEnds = formatEnds.map((end, index) => {
      if (end === null) return null;
      // Preserve any already-existing outer formatting too, not only wrappers
      // added by this brush. Never jump across an adjacent opening delimiter.
      let next;
      while ((next = plan.hides.find(hide => hide.from === end && plan.marks.some(mark =>
        mark.to === hide.to && mark.from <= working.selection.ranges[index].from)))) end = next.to;
      return end;
    });
  }
  clearCopiedFormat();
  if (selectionChanged) {
    codeEditor.dispatch({ changes, selection: working.selection, annotations: isolateHistory.of('full'),
      effects: liveFormatSelection.of(formatEnds), scrollIntoView: true });
    codeEditor.focus();
    showToast(t('formatApplied'), 'success');
  }
  return selectionChanged;
}

function clearCopiedFormat() {
  copiedFormat = null;
  copiedFormatSource = null;
  clearTimeout(formatPainterApplyTimer);
  const button = $('#formatPainterButton');
  if (button) {
    button.classList.remove('active');
    button.setAttribute('aria-pressed', 'false');
  }
}

function openFootnoteDialog(note) {
  if(!codeEditor || codeEditor.state.readOnly || !state.editing || !state.currentFile)return false;
  const editor=codeEditor, doc=editor.state.doc, parsed=prepareFootnotes(doc.toString());
  const reference=parsed.references.find(ref=>ref.from===note.from&&ref.to===note.to&&ref.label===note.label);
  const definition=reference&&parsed.definitions.get(reference.label);
  if(!definition)return false;
  editor.dispatch({selection:{anchor:reference.from,head:reference.to}});
  state.footnoteEditContext={editor,doc,session:state.documentSession,definition};
  $('#footnoteLabel').value=definition.label;$('#footnoteBody').value=definition.text;$('#footnoteError').textContent='';
  $('#footnoteDialog').showModal();document.body.classList.add('dialog-open');$('#footnoteBody').focus();return true;
}
function closeFootnoteDialog() {
  const context=state.footnoteEditContext;$('#footnoteDialog').close();state.footnoteEditContext=null;
  document.body.classList.remove('dialog-open');
  if(context?.editor===codeEditor&&context.session===state.documentSession&&state.editing)codeEditor.focus();
}
function saveFootnoteDialog() {
  const context=state.footnoteEditContext;
  if(!footnoteContextIsCurrent(context,{editor:codeEditor,session:state.documentSession,editing:state.editing})){
    $('#footnoteError').textContent=t('footnoteStale');return false;
  }
  const edit=footnoteBodyEdit(context.definition,$('#footnoteBody').value);
  if(edit){
    const changes=codeEditor.state.changes(edit);
    codeEditor.dispatch({changes,selection:codeEditor.state.selection.map(changes),annotations:isolateHistory.of('full'),userEvent:'input.footnote'});
  }
  closeFootnoteDialog();return true;
}

function openLinkDialog(mode = 'inline') {
  if (!codeEditor || codeEditor.state.readOnly || !state.editing || !state.currentFile) return false;
  const editor = codeEditor, doc = editor.state.doc, selection = editor.state.selection.main;
  const existing = findMarkdownLinkAt(doc.toString(), selection.from, selection.to);
  mode = existing?.kind ?? mode;
  state.linkEditContext = { editor, doc, session: state.documentSession, range: { from: selection.from, to: selection.to }, existing, mode };
  $('#linkLabel').value = existing?.label ?? doc.sliceString(selection.from, selection.to);
  $('#linkDestination').value = existing?.url ?? 'https://';
  if (!existing && mode === 'autolink' && /^https?:\/\//i.test($('#linkLabel').value.trim())) $('#linkDestination').value = $('#linkLabel').value.trim();
  $('#linkTitle').value = existing?.title ?? '';
  $('#linkLabel').closest('label').hidden = mode === 'autolink';
  $('#linkTitle').closest('label').hidden = mode === 'autolink';
  $('#linkEditorHint').textContent = t(mode === 'autolink' ? 'autolinkDestinationHint' : 'linkEditorHint');
  $('#linkDestinationHint').textContent = t(mode === 'autolink' ? 'autolinkDestinationHint' : mode === 'reference' && !existing ? 'newReferenceHint' : 'linkDestinationHint');
  $('#linkReferenceHint').hidden = existing?.kind !== 'reference';
  $('#linkError').textContent = '';
  $('#linkDialog').showModal();
  document.body.classList.add('dialog-open');
  const field = mode === 'autolink' || $('#linkLabel').value ? $('#linkDestination') : $('#linkLabel');
  field.focus(); field.select();
  return true;
}

function closeLinkDialog() {
  const context = state.linkEditContext;
  $('#linkDialog').close();
  state.linkEditContext = null;
  document.body.classList.remove('dialog-open');
  if (context?.editor === codeEditor && context.session === state.documentSession && state.editing) codeEditor.focus();
}

function saveLinkDialog() {
  const context = state.linkEditContext;
  if (!context || context.editor !== codeEditor || context.doc !== codeEditor.state.doc || context.session !== state.documentSession || codeEditor.state.readOnly || !state.editing) {
    $('#linkError').textContent = t('linkStale'); return false;
  }
  const values = { label: $('#linkLabel').value, url: $('#linkDestination').value, title: $('#linkTitle').value };
  const edit = linkEdit(context.doc.toString(), context.range, values, context.existing, context.mode, t('referenceName'));
  if (!edit) {
    $('#linkError').textContent = t(context.mode === 'autolink' ? 'autolinkInvalid' : 'linkInvalid');
    (context.mode !== 'autolink' && validLinkDestination(values.url) ? $('#linkLabel') : $('#linkDestination')).focus();
    return false;
  }
  if (!Array.isArray(edit.changes) || edit.changes.length) codeEditor.dispatch({ ...edit, annotations: isolateHistory.of('full'), scrollIntoView: true });
  closeLinkDialog();
  return true;
}

let formatHintTimeout;
function runFormatCommand(command) {
  if (!state.editing) toggleEditor(true);
  if (!codeEditor || !state.currentFile) return false;
  const hint = $('#editorFormatHint');
  clearTimeout(formatHintTimeout);
  const feature = viewerFeature(inlineFormatHints[command], state.language);
  hint.textContent = feature && !codeEditor.state.readOnly ? feature.hint : '';
  if (hint.textContent) formatHintTimeout = setTimeout(() => { hint.textContent = ''; }, 7000);
  if (command.startsWith('paragraph:')) {
    if (!state.editing || codeEditor.state.readOnly || isPlainTextFile(state.currentFile.path) || editorHasComposition(codeEditor)) return false;
    const changes = paragraphAlignmentEdits(codeEditor.state.doc.toString(), codeEditor.state.selection.ranges, command.slice(10), {onUncertain(){
      clearTimeout(formatHintTimeout);
      hint.textContent = !state.language.startsWith('zh')
        ? 'Alignment not applied: formula boundaries could not be verified. Your text is unchanged.'
        : '未应用段落对齐：无法确认公式边界，原文未修改。';
      formatHintTimeout = setTimeout(() => { hint.textContent = ''; }, 7000);
    }});
    if (changes.length) {
      const changeSet = codeEditor.state.changes(changes);
      codeEditor.dispatch({changes:changeSet, selection:codeEditor.state.selection.map(changeSet, 1),
        annotations:isolateHistory.of('full'), userEvent:'input.format'});
    }
    codeEditor.focus();
    return Boolean(changes.length);
  }
  if (command === 'bold') return wrapSelection('**', '**', t('boldTitle').split(' ')[0]);
  if (command === 'italic') return wrapSelection('*', '*', t('italicTitle').split(' ')[0]);
  if (command === 'bold-italic') return wrapSelection('***', '***', t('boldItalic'));
  if (command === 'strikethrough') return wrapSelection('~~', '~~', t('strikethroughTitle').split(' ')[0]);
  if (command === 'highlight') {
    if (!codeEditor || codeEditor.state.readOnly || !state.editing) return false;
    const plan = documentHighlightEdit(codeEditor.state, t('highlightTitle').split(' ')[0], {onUncertain(){
      clearTimeout(formatHintTimeout);
      hint.textContent = !state.language.startsWith('zh')
        ? 'Highlight not applied: formula boundaries could not be verified. Your text is unchanged.'
        : '未应用高亮：无法确认公式边界，原文未修改。';
      formatHintTimeout = setTimeout(() => { hint.textContent = ''; }, 7000);
    }});
    if (!plan) return false;
    const {formatEnds, ...edit} = plan;
    codeEditor.dispatch({...edit, effects:liveFormatSelection.of(formatEnds), annotations:isolateHistory.of('full'), scrollIntoView:true});
    codeEditor.focus();
    return true;
  }
  if (command === 'text-color') { openTextColorMenu(); return true; }
  if (command === 'underline') return wrapSelection('<u>', '</u>', t('underline'));
  if (command === 'superscript') return wrapSelection('<sup>', '</sup>', t('superscript'));
  if (command === 'subscript') return wrapSelection('<sub>', '</sub>', t('subscript'));
  if (command === 'formula-builder') { openFormulaDialog(); return true; }
  if (command === 'diagram-builder') { openDiagramDialog(); return true; }
  if (command.startsWith('mermaid-')) {
    openDiagramDialog({ 'mermaid-flowchart': 'flowchart', 'mermaid-sequence': 'sequence', 'mermaid-gantt': 'gantt' }[command] || 'flowchart');
    return true;
  }
  if (command === 'keyboard-key') return wrapSelection('<kbd>', '</kbd>', !state.language.startsWith('zh') ? 'Key' : '按键');
  if (command === 'comment') {
    if (codeEditor.state.readOnly) return false;
    const selection = codeEditor.state.selection.main;
    const placeholder = !state.language.startsWith('zh') ? 'comment' : '注释';
    if (!selection.empty || codeEditor.state.selection.ranges.length > 1) return wrapSelection('<!-- ', ' -->', placeholder);
    const edit = insertCommentBlock(codeEditor.state.doc.toString(), selection.from, placeholder);
    if (!edit) return wrapSelection('<!-- ', ' -->', placeholder);
    codeEditor.dispatch({ ...edit, annotations: isolateHistory.of('full') });
    codeEditor.focus(); return true;
  }
  if (command === 'autolink') return openLinkDialog('autolink');
  if (command === 'escape') {
    const selection = codeEditor.state.selection.main;
    const selected = codeEditor.state.doc.sliceString(selection.from, selection.to) || '*';
    const escaped = escapeMarkdownText(selected);
    return replaceSelection(escaped, 0, escaped.length);
  }
  if (command === 'html-block') {
    const selection = codeEditor.state.selection.main;
    codeEditor.dispatch({ ...insertHtmlBlock(codeEditor.state.doc.toString(), selection.from, selection.to, 'div', !state.language.startsWith('zh') ? 'Content' : '内容'), annotations: isolateHistory.of('full') });
    codeEditor.focus(); return true;
  }
  if (command === 'link') return openLinkDialog();
  if (command === 'inline-code') return wrapSelection('`', '`', 'code');
  if (command === 'code-block') { openCodeLangMenu(); return true; }
  if (command === 'horizontal-rule') return replaceSelection('\n\n---\n\n', 5, 0);
  if (command === 'hard-break') return replaceSelection('  \n', 3, 0);
  if (command === 'footnote') {
    const selection = codeEditor.state.selection.main;
    const existing=prepareFootnotes(codeEditor.state.doc.toString()).references.find(ref=>selection.from>=ref.from&&selection.to<=ref.to);
    if(existing)return openFootnoteDialog(existing);
    codeEditor.dispatch({ ...footnoteEdit(codeEditor.state.doc.toString(), selection.from, selection.to, t('footnoteText')),
      annotations: isolateHistory.of('full'), scrollIntoView: true });
    codeEditor.focus(); return true;
  }
  if (command === 'reference-link') {
    return openLinkDialog('reference');
  }
  if (command === 'collapsible') {
    const selection = codeEditor.state.selection.main;
    codeEditor.dispatch({ ...insertHtmlBlock(codeEditor.state.doc.toString(), selection.from, selection.to, 'details', !state.language.startsWith('zh') ? 'Section content' : '折叠内容', t('collapsibleTitle')), annotations: isolateHistory.of('full') });
    codeEditor.focus(); return true;
  }
  if (['quote', 'unordered-list', 'ordered-list', 'task-list'].includes(command)) return formatSelectedLines(command);
  if (command === 'table') { openTableDialog(); return true; }
  if (command === 'image') { insertImage(); return true; }
  if (command === 'local-video') { openVideoInsertDialog(); return true; }
  return false;
}

let formatToolbarLayoutFrame;
let formatToolbarResizeObserver;

// 代码块常用编程语言（value 为 highlight.js 可识别的语言别名）
const CODE_LANGUAGES = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'go', label: 'Go' },
  { value: 'java', label: 'Java' },
  { value: 'c', label: 'C' },
  { value: 'cpp', label: 'C++' },
  { value: 'csharp', label: 'C#' },
  { value: 'rust', label: 'Rust' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'php', label: 'PHP' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'sql', label: 'SQL' },
  { value: 'json', label: 'JSON' },
  { value: 'yaml', label: 'YAML' },
  { value: 'bash', label: 'Bash' },
  { value: 'powershell', label: 'PowerShell' },
  { value: 'markdown', label: 'Markdown' }
];

let codeLangMenuBuilt = false;
let textColorMenuBuilt = false;

function buildTextColorMenu() {
  if (textColorMenuBuilt) return;
  textColorMenuBuilt = true;
  const options = els.textColorMenu.querySelector('.text-color-options');
  for (const color of TEXT_COLOR_PALETTE) {
    const button = document.createElement('button');
    const label = colorName(state.language, color.zh, color.en);
    button.type = 'button';
    button.role = 'menuitemradio';
    button.dataset.textColor = color.id;
    button.dataset.colorZh = color.zh;
    button.dataset.colorEn = color.en;
    button.setAttribute('aria-checked', 'false');
    button.title = label;
    button.setAttribute('aria-label', `${t('textColorOption')}：${label}`);
    const swatch = document.createElement('span');
    swatch.className = 'text-color-swatch';
    swatch.style.setProperty('--swatch-color', color.value);
    button.append(swatch);
    options.append(button);
  }
}

function syncTextColorMenuLabels() {
  els.textColorMenu.querySelectorAll('[data-color-zh]').forEach(button => {
    const label = colorName(state.language, button.dataset.colorZh, button.dataset.colorEn);
    button.title = label;
    button.setAttribute('aria-label', `${t('textColorOption')}：${label}`);
  });
}

function closeTextColorMenu() {
  els.textColorMenu.classList.add('hidden');
  $('#textColorButton')?.setAttribute('aria-expanded', 'false');
}

function syncTextColorChoice(color) {
  els.textColorMenu.querySelectorAll('[data-text-color]').forEach(button => {
    const active = button.dataset.textColor === color;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  $('#textColorButton')?.style.setProperty('--text-color-indicator', color === 'default' ? 'var(--accent)' : textColorValue(color) || 'var(--accent)');
}

// 在“文字颜色”按钮下方展示紧凑色板；按钮被折叠时锚定“更多格式”。
function openTextColorMenu() {
  const menu = els.textColorMenu;
  buildTextColorMenu();
  syncTextColorMenuLabels();
  const wasHidden = menu.classList.contains('hidden');
  closeTextColorMenu();
  if (!wasHidden) return;
  els.moreMenu.classList.add('hidden');
  els.codeLangMenu.classList.add('hidden');
  closeAIToolbarMenu();
  closeMoreFormatMenu();
  closeAccentMenu();
  closeRecentContextMenu();
  const anchor = $('[data-format="text-color"]:not([hidden])') || els.moreFormatButton;
  const rect = anchor?.getBoundingClientRect();
  menu.classList.remove('hidden');
  $('#textColorButton')?.setAttribute('aria-expanded', 'true');
  menu.style.left = 'auto';
  menu.style.top = 'auto';
  menu.style.right = 'auto';
  if (rect) {
    const margin = 8;
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    let left = rect.left;
    if (left + width > window.innerWidth - margin) left = Math.max(margin, window.innerWidth - width - margin);
    let top = rect.bottom + 6;
    if (top + height > window.innerHeight - margin) top = Math.max(margin, rect.top - height - 6);
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }
  requestAnimationFrame(() => (menu.querySelector('[data-text-color].active') || menu.querySelector('[data-text-color]'))?.focus());
}

function buildCodeLangMenu() {
  if (codeLangMenuBuilt) return;
  codeLangMenuBuilt = true;
  const menu = els.codeLangMenu;
  for (const lang of CODE_LANGUAGES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.role = 'menuitem';
    button.dataset.codeLang = lang.value;
    button.textContent = lang.label;
    menu.append(button);
  }
  const plain = document.createElement('button');
  plain.type = 'button';
  plain.role = 'menuitem';
  plain.dataset.codeLang = '';
  plain.dataset.i18n = 'codeNoLang';
  plain.textContent = t('codeNoLang');
  menu.append(plain);
}

// 在代码块按钮下方弹出编程语言选择菜单；再次调用则关闭。
function openCodeLangMenu() {
  buildCodeLangMenu();
  const menu = els.codeLangMenu;
  const wasHidden = menu.classList.contains('hidden');
  menu.classList.add('hidden');
  if (!wasHidden) return;
  els.moreMenu.classList.add('hidden');
  closeAIToolbarMenu();
  closeMoreFormatMenu();
  closeAccentMenu();
  closeRecentContextMenu();
  const anchor = $('[data-format="code-block"]:not([hidden])') || els.moreFormatButton;
  const rect = anchor?.getBoundingClientRect();
  menu.classList.remove('hidden');
  menu.style.left = 'auto';
  menu.style.top = 'auto';
  menu.style.right = 'auto';
  if (rect) {
    const margin = 8;
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    let left = rect.left;
    if (left + width > window.innerWidth - margin) left = Math.max(margin, window.innerWidth - width - margin);
    let top = rect.bottom + 6;
    if (top + height > window.innerHeight - margin) top = Math.max(margin, rect.top - height - 6);
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }
}

// 插入带指定语言的代码块；lang 为空时插入无语言围栏。
function insertCodeBlock(lang = '') {
  if (!codeEditor) return false;
  const selection = codeEditor.state.selection.main;
  const selected = codeEditor.state.doc.sliceString(selection.from, selection.to) || 'code';
  const fence = lang ? `\`\`\`${lang}\n${selected}\n\`\`\`` : `\`\`\`\n${selected}\n\`\`\``;
  const caret = lang ? 4 + lang.length : 4;
  return replaceSelection(fence, caret, selected.length);
}

function syncFormatDividers() {
  const bar = $('#editorFormatBar');
  if (!bar) return;
  const directFormats = [...bar.querySelectorAll('[data-format-overflow]')];
  bar.querySelectorAll('[data-divider-before]').forEach(divider => {
    const target = divider.dataset.dividerBefore;
    const hasVisibleTarget = target === 'more'
      ? !els.moreFormatButton.hidden && directFormats.some(element => !element.hidden)
      : directFormats.some(element => element.dataset.formatGroup === target && !element.hidden);
    divider.hidden = !hasVisibleTarget;
  });
}

function rebuildOverflowFormatOptions(collapsed) {
  const group = $('#overflowFormatGroup');
  const options = $('#overflowFormatOptions');
  if (!group || !options) return;
  options.replaceChildren();
  const sections = {insertTools:[], textTools:[], blockTools:[], extraTools:[]};
  for (const element of collapsed) {
    const {formatGroup:group, formatOverflow:key} = element.dataset;
    const section = group === 'asset' || ['link','formula-builder','diagram-builder','footnote','code-block'].includes(key) ? 'insertTools'
      : group === 'inline' || ['bold-italic','underline','superscript','subscript'].includes(key) ? 'textTools'
      : group === 'block' || ['heading','paragraph','hard-break'].includes(key) ? 'blockTools' : 'extraTools';
    sections[section].push(element);
  }
  for (const [label, elements] of Object.entries(sections)) {
    if (!elements.length) continue;
    const heading = document.createElement('div');
    heading.className = 'popover-label';
    heading.textContent = t(label);
    options.append(heading);
    for (const element of elements) appendCommand(element);
  }
  function appendCommand(element) {
    const command = element.dataset.formatOverflow;
    if (command === 'heading' || command === 'paragraph') {
      for (const option of element.querySelector('select').options) {
        const button = document.createElement('button');
        button.type = 'button';
        button.role = 'menuitem';
        button.dataset.formatCommand = command + ':' + option.value;
        button.textContent = t(option.dataset.i18n);
        options.append(button);
      }
      if (command === 'paragraph') {
        const note = document.createElement('small');
        note.className = 'viewer-hint menu-viewer-hint';
        note.textContent = viewerFeature('paragraph', state.language).hint;
        options.append(note);
      }
      return;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.role = 'menuitem';
    button.dataset.formatCommand = element.dataset.formatOverflow;
    button.textContent = t(element.dataset.formatLabel).replace(/\s+\([^)]*\)$/, '');
    const feature = viewerFeature(inlineFormatHints[button.dataset.formatCommand], state.language);
    if (feature) button.title = feature.hint;
    options.append(button);
  }
  group.hidden = options.children.length === 0;
}

function closeMoreFormatMenu(restoreFocus = false) {
  if (!els.moreFormatMenu || els.moreFormatMenu.classList.contains('hidden')) return;
  els.moreFormatMenu.classList.add('hidden');
  els.moreFormatButton.setAttribute('aria-expanded', 'false');
  if (restoreFocus) els.moreFormatButton.focus();
}

function openMoreFormatMenu() {
  const menu = els.moreFormatMenu;
  const button = els.moreFormatButton;
  if (!menu || !button) return;
  const wasHidden = menu.classList.contains('hidden');
  closeMoreFormatMenu();
  if (!wasHidden) return;
  els.moreMenu.classList.add('hidden');
  els.codeLangMenu.classList.add('hidden');
  closeAIToolbarMenu();
  closeTextColorMenu();
  closeAccentMenu();
  closeRecentContextMenu();
  const rect = button.getBoundingClientRect();
  const margin = 8;
  const menuWidth = 218;
  menu.style.left = `${Math.max(margin, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - margin))}px`;
  menu.style.top = `${rect.bottom + 6}px`;
  menu.style.maxHeight = `${Math.max(140, window.innerHeight - rect.bottom - margin - 6)}px`;
  menu.classList.remove('hidden');
  button.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => [...menu.querySelectorAll('[role="menuitem"]')].find(item => !item.closest('[hidden]'))?.focus());
}

function closeAIToolbarMenu(restoreFocus = false) {
  if (!els.aiToolbarMenu || els.aiToolbarMenu.classList.contains('hidden')) return;
  els.aiToolbarMenu.classList.add('hidden');
  els.aiToolbarButton.setAttribute('aria-expanded', 'false');
  if (restoreFocus) els.aiToolbarButton.focus();
}

function openAIToolbarMenu() {
  const menu = els.aiToolbarMenu;
  const button = els.aiToolbarButton;
  if (!menu || !button) return;
  const wasHidden = menu.classList.contains('hidden');
  closeAIToolbarMenu();
  if (!wasHidden) return;
  els.moreMenu.classList.add('hidden');
  els.codeLangMenu.classList.add('hidden');
  closeMoreFormatMenu();
  closeTextColorMenu();
  closeAccentMenu();
  closeRecentContextMenu();
  const rect = button.getBoundingClientRect();
  const margin = 8;
  menu.classList.remove('hidden');
  menu.style.left = 'auto';
  menu.style.top = 'auto';
  menu.style.right = 'auto';
  const width = menu.offsetWidth;
  const height = menu.offsetHeight;
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - width - margin));
  const below = rect.bottom + 6;
  const top = below + height <= window.innerHeight - margin
    ? below
    : Math.max(margin, rect.top - height - 6);
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  button.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => menu.querySelector('[role="menuitem"]')?.focus());
}

function layoutFormatToolbar() {
  const bar = $('#editorFormatBar');
  if (!bar || bar.clientWidth === 0) return;
  const available = [...bar.querySelectorAll('[data-format-overflow]')].filter(element => {
    element.hidden = (element.dataset.formatOverflow === 'local-video' && !canInsertLocalVideo()) ||
      (element.dataset.formatOverflow === 'paragraph' &&
        (!state.currentFile || isPlainTextFile(state.currentFile.path) || !!codeEditor?.state.readOnly));
    return !element.hidden;
  });
  // Measure all available commands before reserving room for an overflow trigger.
  els.moreFormatButton.hidden = true;
  syncFormatDividers();

  if (bar.scrollWidth > bar.clientWidth + 1) {
    els.moreFormatButton.hidden = false;
    syncFormatDividers();
    const priority = el => ({table:89, image:88, link:83}[el.dataset.formatOverflow] ?? Number(el.dataset.overflowPriority));
    const byOverflowPriority = [...available].sort((first, second) => priority(first) - priority(second));
    for (const candidate of byOverflowPriority) {
      if (bar.scrollWidth <= bar.clientWidth + 1) break;
      candidate.hidden = true;
      syncFormatDividers();
    }
  }
  const collapsed = available.filter(element => element.hidden);
  rebuildOverflowFormatOptions(collapsed);
  if (els.moreFormatButton.hidden) closeMoreFormatMenu();
}

function scheduleFormatToolbarLayout() {
  cancelAnimationFrame(formatToolbarLayoutFrame);
  formatToolbarLayoutFrame = requestAnimationFrame(layoutFormatToolbar);
}

function initializeFormatToolbarOverflow() {
  const bar = $('#editorFormatBar');
  if (!bar) return;
  if ('ResizeObserver' in window) {
    formatToolbarResizeObserver = new ResizeObserver(scheduleFormatToolbarLayout);
    formatToolbarResizeObserver.observe(bar);
  } else {
    window.addEventListener('resize', scheduleFormatToolbarLayout);
  }
  scheduleFormatToolbarLayout();
}

const formulaWizardState = {
  mode: 'inline',
  inlineLayout: 'normal',
  discipline: 'all',
  templateId: 'equation',
  searchQuery: '',
  valuesByTemplate: new Map(),
  editRange: null,
  context: null,
  initialMarkdown: '',
  sourceEdited: false,
};
let formulaInertElements = [];
let formulaVisualEditor = null;
let formulaVisualModule = null;
let formulaVisualRequest = 0;

function syncFormulaVisualEditor() {
  const request = ++formulaVisualRequest, context = formulaWizardState.context;
  const markdown = els.formulaMarkdownSource.value;
  const parsedSource = parseFormulaMarkdown(markdown);
  const sourceExpression = (formulaWizardState.editRange?.tableCell ? tableFormulaExpression(parsedSource.expression) : parsedSource.expression)
    .replace(/\s*\\tag\{[^{}]*\}\s*$/, '');
  const sourceIsDelimited = /^(\$\$[\s\S]*\$\$|\$[\s\S]*\$|\\\[[\s\S]*\\\]|\\\([\s\S]*\\\))$/.test(markdown.trim());
  const visualInline = sourceIsDelimited ? !parsedSource.displayMode : formulaWizardState.mode === 'inline';
  const expression = visualInline ? formulaInlineLayout(sourceExpression).expression : sourceExpression;
  $('#formulaVisualStatus').textContent = t('formulaVisualLoading');
  const apply = module => {
    if (request !== formulaVisualRequest || context !== formulaWizardState.context || els.formulaDialog.classList.contains('hidden')) return;
    if (!formulaVisualEditor) formulaVisualEditor = module.createFormulaVisualEditor($('#formulaVisualHost'), value => {
      if (els.formulaDialog.classList.contains('hidden') || !formulaWizardState.context) return;
      const current = els.formulaMarkdownSource.value.trim(), parsed = parseFormulaMarkdown(current);
      const tag = parsed.expression.match(/\s*\\tag\{([^{}]*)\}\s*$/);
      const delimited = /^(\$\$[\s\S]*\$\$|\$[\s\S]*\$|\\\[[\s\S]*\\\]|\\\([\s\S]*\\\))$/.test(current);
      const mode = tag ? 'numbered' : delimited ? parsed.displayMode ? 'block' : 'inline' : formulaWizardState.mode;
      const layout = formulaInlineLayout(parsed.expression).layout;
      const sourceValue = formulaWizardState.editRange?.tableCell ? tableFormulaVisualSource(value) : value;
      try { els.formulaMarkdownSource.value = buildFormulaMarkdown(mode, mode === 'inline' ? applyFormulaInlineLayout(sourceValue, layout) : sourceValue, tag?.[1] || $('#formulaNumber').value); }
      catch { els.formulaPreview.textContent = t('formulaInlineMultiline'); $('#insertFormula').disabled = true; return; }
      formulaWizardState.mode = mode;
      $('#formulaNumberField').classList.toggle('hidden', mode !== 'numbered');
      renderFormulaOutputModes();
      $('#formulaParameters').open = false;
      updateFormulaPreviewFromMarkdown(false);
    });
    const supported = formulaVisualEditor.load(expression, !state.language.startsWith('zh') ? 'en' : 'zh-CN', t('formulaVisualTitle'));
    $('#formulaVisualHost').classList.toggle('hidden', !supported);
    $('#formulaVisualStatus').textContent = t(supported ? /\\ce\b/.test(expression) ? 'formulaChemicalHint' : 'formulaVisualHint' : 'formulaVisualFallback');
    for (const button of $('#formulaStructureToolbar').querySelectorAll('button')) button.disabled = !supported;
    if (!supported) $('#formulaAdvanced').open = true;
  };
  if (formulaVisualEditor) apply({});
  else {
    formulaVisualModule ||= import('./formula-visual-editor.js');
    formulaVisualModule.then(apply).catch(() => {
      formulaVisualModule = null;
      if (request !== formulaVisualRequest || context !== formulaWizardState.context || els.formulaDialog.classList.contains('hidden')) return;
      $('#formulaVisualHost').classList.add('hidden');
      $('#formulaVisualStatus').textContent = t('formulaVisualFallback');
      $('#formulaAdvanced').open = true;
      for (const button of $('#formulaStructureToolbar').querySelectorAll('button')) button.disabled = true;
    });
  }
}

function renderFormulaStructureToolbar() {
  const toolbar = $('#formulaStructureToolbar');
  toolbar.replaceChildren();
  for (const [key, latex] of FORMULA_STRUCTURES) {
    const button = document.createElement('button'); button.type = 'button';
    button.textContent = t(`formulaStructure_${key}`);
    button.disabled = true;
    button.onpointerdown = event => event.preventDefault();
    button.onclick = () => formulaVisualEditor?.insert(latex);
    toolbar.append(button);
  }
  for (const command of ['undo', 'redo', 'addRowAfter', 'addColumnAfter', 'removeRow', 'removeColumn']) {
    const button = document.createElement('button'); button.type = 'button';
    button.textContent = t(`formulaStructure_${command}`); button.disabled = true;
    button.onpointerdown = event => event.preventDefault();
    button.onclick = () => {
      if (formulaVisualEditor?.command(command) === false) $('#formulaVisualStatus').textContent = t('formulaMatrixPosition');
      else $('#formulaVisualStatus').textContent = t('formulaVisualHint');
    };
    toolbar.append(button);
  }
}

function formulaLocale() {
  return !state.language.startsWith('zh') ? 'en' : 'zh';
}

function selectedFormulaDetails() {
  if (!codeEditor) return { source: '', templateId: 'equation', mode: 'inline', equationNumber: '1', editRange: null };
  const selection = codeEditor.state.selection.main;
  const documentSource = codeEditor.state.doc.toString();
  const existing = findFormulaAt(documentSource, selection.from, selection.to, currentFormulaIndex());
  if (existing) return { ...existing, editRange: { from: existing.from, to: existing.to } };
  const raw = codeEditor.state.doc.sliceString(selection.from, selection.to).trim();
  if (!raw) return { source: '', templateId: 'equation', mode: 'inline', equationNumber: '1', editRange: null };
  let mode = 'inline';
  let source = raw;
  let delimited = false;
  if (/^\$\$(?:.|\n)*\$\$$/.test(raw)) {
    delimited = true;
    mode = 'block';
    source = raw.slice(2, -2).trim();
  }
  else if (/^\$(?:.|\n)*\$$/.test(raw)) {
    delimited = true;
    mode = 'inline';
    source = raw.slice(1, -1).trim();
  } else if (/^\\\[(?:.|\n)*\\\]$/.test(raw)) {
    delimited = true;
    mode = 'block';
    source = raw.slice(2, -2).trim();
  }
  else if (/^\\\((?:.|\n)*\\\)$/.test(raw)) {
    delimited = true;
    mode = 'inline';
    source = raw.slice(2, -2).trim();
  }
  const numbered = source.match(/\s+\\tag\{([^{}]*)\}\s*$/);
  if (numbered) mode = 'numbered';
  source = source.replace(/\s+\\tag\{[^{}]*\}\s*$/, '').trim();
  const chemistry = source.match(/^\\ce\{([\s\S]*)\}$/);
  // Plain selected TeX is an insertion/conversion, not an unchanged existing
  // formula. Only actual delimiters may use the no-op preservation path.
  const details = { source, templateId: 'custom', mode, equationNumber: numbered?.[1] || '1', editRange: delimited ? { from: selection.from, to: selection.to } : null };
  if (chemistry) return { ...details, source: chemistry[1].trim(), templateId: 'chem-custom' };
  return details;
}

function formulaTemplateValues(template) {
  return formulaWizardState.valuesByTemplate.get(template.id) || formulaValues(template);
}

function formulaFieldValues() {
  return Object.fromEntries([...els.formulaFields.querySelectorAll('[data-formula-field]')].map(input => [input.dataset.formulaField, input.value]));
}

function rememberFormulaFieldValues() {
  const template = formulaTemplateById(formulaWizardState.templateId);
  if (template) formulaWizardState.valuesByTemplate.set(template.id, formulaFieldValues());
}

function renderFormulaDisciplineTabs() {
  els.formulaDisciplineTabs.replaceChildren();
  for (const discipline of FORMULA_DISCIPLINES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.formulaDiscipline = discipline.id;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(discipline.id === formulaWizardState.discipline));
    button.classList.toggle('active', discipline.id === formulaWizardState.discipline);
    button.textContent = formulaCatalogName(discipline.id, discipline.name, state.language);
    els.formulaDisciplineTabs.append(button);
  }
}

function renderFormulaTemplateList() {
  const locale = formulaLocale();
  const templates = searchFormulaTemplates(formulaWizardState.discipline, formulaWizardState.searchQuery, state.language);
  els.formulaTemplateList.replaceChildren();
  $('#formulaSearchStatus').textContent = t('formulaSearchCount', { count: templates.length });
  $('#clearFormulaSearch').classList.toggle('hidden', !formulaWizardState.searchQuery);
  if (!templates.length) {
    const empty = document.createElement('p');
    empty.className = 'formula-search-empty';
    empty.textContent = t('formulaSearchEmpty');
    els.formulaTemplateList.append(empty);
  }
  let lastGroup = '';
  for (const template of templates) {
    if (template.group !== lastGroup) {
      lastGroup = template.group;
      const group = document.createElement('div');
      group.className = 'formula-template-group';
      group.textContent = formulaCatalogName(template.group, FORMULA_GROUP_LABELS[template.group], state.language);
      els.formulaTemplateList.append(group);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.formulaTemplate = template.id;
    button.classList.toggle('active', template.id === formulaWizardState.templateId);
    button.setAttribute('aria-pressed', String(template.id === formulaWizardState.templateId));
    const name = document.createElement('span');
    name.textContent = formulaCatalogName(template.id, template.name, state.language);
    appendTemplateNewBadge(name, 'formulas', template.id, locale);
    const kind = document.createElement('code');
    kind.textContent = template.kind === 'chemistry' ? 'ce' : 'fx';
    button.append(name, kind);
    els.formulaTemplateList.append(button);
  }
}

function renderFormulaOutputModes() {
  for (const button of els.formulaOutputModes.querySelectorAll('[data-formula-mode]')) {
    const active = button.dataset.formulaMode === formulaWizardState.mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  const inline = formulaWizardState.mode === 'inline';
  $('#formulaInlineLayoutSection').classList.toggle('hidden', !inline);
  $('#formulaInlineLayoutHint').classList.toggle('hidden', !inline);
  for (const button of $('#formulaInlineLayouts').querySelectorAll('[data-formula-layout]')) {
    const active = button.dataset.formulaLayout === formulaWizardState.inlineLayout;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

function formulaParameterLabel(template, item) {
  return template.id === 'chem-custom' ? t('formulaChemicalContent') : formulaCatalogName(null, item.label, state.language);
}

function renderFormulaFields() {
  const template = formulaTemplateById(formulaWizardState.templateId);
  if (!template) return;
  const values = formulaTemplateValues(template);
  els.formulaFields.replaceChildren();
  $('#formulaParameters').classList.toggle('hidden', template.id === 'custom');
  $('#formulaTemplateName').textContent = formulaCatalogName(template.id, template.name, state.language);
  $('#formulaTemplateKind').textContent = template.kind === 'chemistry' ? 'mhchem' : 'LaTeX';
  for (const item of template.fields) {
    const label = document.createElement('label');
    const caption = document.createElement('span');
    caption.textContent = formulaParameterLabel(template, item);
    const input = document.createElement(item.key === 'formula' ? 'textarea' : 'input');
    if (input.tagName === 'INPUT') input.type = 'text';
    else input.rows = 3;
    input.autocomplete = 'off';
    input.dataset.formulaField = item.key;
    input.value = values[item.key] ?? item.value;
    input.placeholder = item.placeholder || item.value;
    label.append(caption, input);
    els.formulaFields.append(label);
  }
  $('#formulaNumberField').classList.toggle('hidden', formulaWizardState.mode !== 'numbered');
  renderFormulaOutputModes();
  updateFormulaPreview();
}

function updateFormulaPreview() {
  const template = formulaTemplateById(formulaWizardState.templateId);
  if (!template) return;
  const values = formulaFieldValues();
  formulaWizardState.valuesByTemplate.set(template.id, values);
  formulaWizardState.sourceEdited = false;
  let expression;
  try {
    expression = buildFormulaExpression(template, values);
  } catch (error) {
    els.formulaMarkdownSource.value = '';
    if (typeof syncFormulaVisualEditor === 'function') syncFormulaVisualEditor();
    els.formulaPreview.textContent = t(error.message === 'FORMULA_MATRIX_INVALID' ? 'formulaMatrixInvalid' : error.message === 'FORMULA_VARIABLES_INVALID' ? 'formulaVariablesInvalid' : 'formulaVariableInvalid');
    $('#insertFormula').disabled = true;
    return;
  }
  const equationNumber = $('#formulaNumber').value;
  if (formulaWizardState.mode === 'inline' && formulaInlineHasNewline(expression)) {
    els.formulaMarkdownSource.value = expression;
    if (typeof syncFormulaVisualEditor === 'function') syncFormulaVisualEditor();
    formulaWizardState.sourceEdited = false;
    els.formulaPreview.textContent = t('formulaInlineMultiline');
    $('#insertFormula').disabled = true;
    return;
  }
  if (formulaWizardState.mode === 'inline') expression = applyFormulaInlineLayout(expression, formulaWizardState.inlineLayout);
  const markdownSource = buildFormulaMarkdown(formulaWizardState.mode, expression, equationNumber);
  els.formulaMarkdownSource.value = markdownSource;
  formulaWizardState.sourceEdited = false;
  if (!expression) {
    els.formulaPreview.textContent = t('formulaInvalid');
    $('#insertFormula').disabled = true;
    return;
  }
  const previewExpression = formulaPreviewExpression(formulaWizardState.mode, expression, equationNumber);
  const displayMode = formulaWizardState.mode === 'block' || formulaWizardState.mode === 'numbered';
  renderFormulaPreview(previewExpression, displayMode);
  syncFormulaVisualEditor();
}

function renderFormulaPreview(expression, displayMode, markdown = els.formulaMarkdownSource.value) {
  if (hasFormulaPlaceholders(expression)) {
    els.formulaPreview.textContent = t('formulaIncomplete');
    $('#insertFormula').disabled = true;
    return;
  }
  if (!formulaMarkdownMatches(markdown, expression, displayMode)) {
    els.formulaPreview.textContent = t('formulaDelimiterInvalid');
    $('#insertFormula').disabled = true;
    return;
  }
  const result = renderLatexResult(formulaWizardState.editRange?.tableCell ? tableFormulaExpression(expression) : expression, displayMode);
  els.formulaPreview.innerHTML = DOMPurify.sanitize(result.html);
  $('#insertFormula').disabled = !expression || !result.valid;
  // Validation feedback belongs to this dialog, not to later valid content.
  if (expression && result.valid && showToast.owner === formulaWizardState) hideToast();
  if (!result.valid) {
    const message = document.createElement('p');
    message.className = 'formula-validation-message';
    message.textContent = `${t('formulaSyntaxError')} ${result.message}`;
    els.formulaPreview.append(message);
  }
}

function updateFormulaPreviewFromMarkdown(syncVisual = true) {
  formulaWizardState.sourceEdited = true;
  if (syncVisual && typeof syncFormulaVisualEditor === 'function') syncFormulaVisualEditor();
  const { expression, displayMode } = parseFormulaMarkdown(els.formulaMarkdownSource.value);
  const delimited = /^(\$\$[\s\S]*\$\$|\$[\s\S]*\$|\\\[[\s\S]*\\\]|\\\([\s\S]*\\\))$/.test(els.formulaMarkdownSource.value.trim());
  if (delimited) {
    const numbered = displayMode && expression.match(/\s*\\tag\{([^{}]*)\}\s*$/);
    formulaWizardState.mode = displayMode ? numbered ? 'numbered' : 'block' : 'inline';
    // Reflect manually authored tags without normalizing or rewriting the source.
    if (numbered) $('#formulaNumber').value = numbered[1];
    $('#formulaNumberField').classList.toggle('hidden', formulaWizardState.mode !== 'numbered');
  }
  formulaWizardState.inlineLayout = formulaInlineLayout(expression).layout;
  renderFormulaOutputModes();
  const effectiveDisplayMode = delimited ? displayMode : formulaWizardState.mode !== 'inline';
  if (!effectiveDisplayMode && formulaInlineHasNewline(expression)) {
    els.formulaPreview.textContent = t('formulaInlineMultiline');
    $('#insertFormula').disabled = true;
    return;
  }
  if (!expression) {
    els.formulaPreview.textContent = t('formulaInvalid');
    $('#insertFormula').disabled = true;
    return;
  }
  const output = resolveFormulaOutput(els.formulaMarkdownSource.value, formulaWizardState.mode, $('#formulaNumber').value);
  renderFormulaPreview(output.expression, output.displayMode, output.markdown);
}

function scheduleFormulaFocus(resolveTarget) {
  const context = formulaWizardState.context, origin = document.activeElement;
  requestAnimationFrame(() => {
    // A delayed initial focus must not steal a later click or keyboard focus.
    if (context !== formulaWizardState.context || els.formulaDialog.classList.contains('hidden')
      || document.activeElement !== origin) return;
    resolveTarget()?.focus();
  });
}

function chooseFormulaTemplate(templateId) {
  const template = formulaTemplateById(templateId);
  if (!template) return;
  if (template.id === formulaWizardState.templateId) return;
  if (formulaWizardState.sourceEdited && !window.confirm(t('formulaReplaceDraftConfirm'))) return;
  rememberFormulaFieldValues();
  formulaWizardState.templateId = templateId;
  renderFormulaTemplateList();
  renderFormulaFields();
  els.formulaBuilderPanel.scrollTop = 0;
  scheduleFormulaFocus(() => els.formulaFields.querySelector('input, textarea'));
}

function chooseFormulaDiscipline(discipline) {
  if (!FORMULA_DISCIPLINES.some(item => item.id === discipline)) return;
  formulaWizardState.discipline = discipline;
  renderFormulaDisciplineTabs();
  renderFormulaTemplateList();
}

function updateFormulaSearch() {
  const query = $('#formulaSearch').value;
  // The first query searches all subjects; selecting a subject then narrows it.
  // Catalog changes never regenerate the formula or change its selected template.
  if (query.trim() && !formulaWizardState.searchQuery.trim()) {
    formulaWizardState.discipline = 'all';
    renderFormulaDisciplineTabs();
  }
  formulaWizardState.searchQuery = query;
  renderFormulaTemplateList();
}

function chooseFormulaMode(mode) {
  if (!['inline', 'block', 'numbered'].includes(mode)) return;
  if (mode === 'inline') {
    const expression = parseFormulaMarkdown(els.formulaMarkdownSource.value).expression;
    if (formulaInlineHasNewline(expression)) {
      showToast(t('formulaInlineMultiline'), 'warning', undefined, formulaWizardState);
      return; // Keep both the original mode and exact source, including comments.
    }
  }
  formulaWizardState.mode = mode;
  $('#formulaNumberField').classList.toggle('hidden', mode !== 'numbered');
  renderFormulaOutputModes();
  if (formulaWizardState.sourceEdited) {
    const { expression } = parseFormulaMarkdown(els.formulaMarkdownSource.value);
    const withoutTag = expression.replace(/\s*\\tag\{[^{}]*\}\s*$/, '');
    els.formulaMarkdownSource.value = buildFormulaMarkdown(mode, withoutTag, $('#formulaNumber').value);
    updateFormulaPreviewFromMarkdown();
  } else updateFormulaPreview();
}

function chooseFormulaInlineLayout(layout) {
  if (formulaWizardState.mode !== 'inline' || !['normal', 'large'].includes(layout)) return;
  const parsed = parseFormulaMarkdown(els.formulaMarkdownSource.value);
  if (formulaInlineHasNewline(parsed.expression)) {
    showToast(t('formulaInlineMultiline'), 'warning', undefined, formulaWizardState);
    return;
  }
  // Clicking the active layout is not a source edit. Keep template fields
  // editable without a replace-draft confirmation; preserve explicit style
  // declarations and their whitespace when the requested layout is unchanged.
  if (formulaInlineLayout(parsed.expression).layout === layout) return;
  // Explicit user action only; saving without edits retains the original bytes.
  const expression = applyFormulaInlineLayout(parsed.expression, layout);
  els.formulaMarkdownSource.value = buildFormulaMarkdown('inline', expression);
  updateFormulaPreviewFromMarkdown();
}

function openFormulaDialog(existingFormula = null) {
  if (!state.currentFile || !codeEditor || !state.editing) return;
  const selected = existingFormula
    ? { ...existingFormula, editRange: { from: existingFormula.from, to: existingFormula.to } }
    : selectedFormulaDetails();
  const preferred = selected.source ? selected.templateId : 'equation';
  const template = formulaTemplateById(preferred);
  formulaWizardState.mode = selected.mode;
  formulaWizardState.inlineLayout = formulaInlineLayout(selected.source).layout;
  formulaWizardState.discipline = selected.source ? template.group : 'all';
  formulaWizardState.templateId = preferred;
  formulaWizardState.searchQuery = '';
  $('#formulaSearch').value = '';
  formulaWizardState.valuesByTemplate = new Map();
  formulaWizardState.editRange = selected.editRange;
  const selection = codeEditor.state.selection.main;
  formulaWizardState.context = { session: state.documentSession, path: state.currentFile.path, document: codeEditor.state.doc,
    selection: { from: selection.from, to: selection.to } };
  if (selected.editRange) formulaWizardState.editRange = {
    ...selected, ...selected.editRange, raw: codeEditor.state.doc.sliceString(selected.editRange.from, selected.editRange.to)
  };
  if (selected.source) {
    formulaWizardState.valuesByTemplate.set(preferred, formulaValues(template, { formula: selected.source }));
  }
  $('#formulaNumber').value = selected.equationNumber || '1';
  const editing = Boolean(formulaWizardState.editRange);
  $('#formulaDialogTitle').textContent = t(editing ? 'formulaEditTitle' : 'formulaWizardTitle');
  $('#formulaDialogHint').textContent = t(editing ? 'formulaVisualEditHint' : 'formulaVisualWizardHint');
  $('#insertFormula').textContent = t(editing ? 'saveFormulaChanges' : 'insertFormula');
  $('#formulaAdvanced').open = false;
  $('#formulaParameters').open = true;
  renderFormulaStructureToolbar();
  renderFormulaDisciplineTabs();
  renderFormulaTemplateList();
  renderFormulaFields();
  formulaWizardState.initialMarkdown = els.formulaMarkdownSource.value;
  if (selected.editRange) $('#insertFormula').disabled = false; // A no-op never destroys unsupported original source.
  els.formulaBuilderPanel.scrollTop = 0;
  els.formulaDialog.classList.remove('hidden');
  syncFormulaVisualEditor();
  formulaInertElements = [...document.body.children].filter(element => !element.contains(els.formulaDialog) && !['SCRIPT', 'STYLE'].includes(element.tagName))
    .map(element => ({ element, inert: element.inert }));
  formulaInertElements.forEach(({ element }) => { element.inert = true; });
  document.body.classList.add('dialog-open');
  scheduleFormulaFocus(() => els.formulaTemplateList.querySelector('.active'));
}

function closeFormulaDialog(focusEditor = true) {
  if (els.formulaDialog.classList.contains('hidden')) return;
  if (showToast.owner === formulaWizardState) hideToast();
  els.formulaDialog.classList.add('hidden');
  ++formulaVisualRequest;
  formulaVisualEditor?.blur();
  formulaInertElements.forEach(({ element, inert }) => { element.inert = inert; });
  formulaInertElements = [];
  formulaWizardState.context = null;
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
  if (focusEditor) focusCodeEditor();
}

function insertGeneratedFormula() {
  const markdownSource = els.formulaMarkdownSource.value.trim();
  if (!markdownSource) {
    showToast(t('formulaInvalid'), 'warning', undefined, formulaWizardState);
    els.formulaMarkdownSource.focus();
    return;
  }
  const context = formulaWizardState.context;
  if (!state.editing || !codeEditor || !formulaEditIsCurrent(context, {
    session: state.documentSession, path: state.currentFile?.path, document: codeEditor.state.doc
  })) {
    showToast(t('formulaEditStale'), 'warning');
    return;
  }
  const editRange = formulaWizardState.editRange;
  const unchanged = editRange && markdownSource === formulaWizardState.initialMarkdown;
  if (unchanged) { closeFormulaDialog(); return; }
  let output;
  try { output = resolveFormulaOutput(markdownSource, formulaWizardState.mode, $('#formulaNumber').value); }
  catch (error) {
    showToast(t(error.message === 'FORMULA_INLINE_MULTILINE' ? 'formulaInlineMultiline' : 'formulaInvalid'), 'warning', undefined, formulaWizardState);
    return;
  }
  if (!output.displayMode && formulaInlineHasNewline(output.expression)) {
    showToast(t('formulaInlineMultiline'), 'warning', undefined, formulaWizardState);
    return;
  }
  const previewExpression = editRange?.tableCell ? tableFormulaExpression(output.expression) : output.expression;
  if (!output.expression || !renderLatexResult(previewExpression, output.displayMode).valid) {
    showToast(t('formulaInvalid'), 'warning', undefined, formulaWizardState);
    return;
  }
  if (!formulaMarkdownMatches(output.markdown, output.expression, output.displayMode)) {
    showToast(t('formulaDelimiterInvalid'), 'warning', undefined, formulaWizardState);
    return;
  }
  const source = codeEditor.state.doc.toString();
  const normalizedMarkdown = output.markdown;
  const range = editRange || context.selection;
  const tableConstraint = tableFormulaConstraint(source, range, output);
  if (tableConstraint) { showToast(t(tableConstraint), 'warning'); return; }
  const replacement = editRange ? formulaReplacement(source, editRange, normalizedMarkdown, formulaWizardState.initialMarkdown)
    : formulaInsertion(source, range.from, range.to, normalizedMarkdown);
  closeFormulaDialog();
  if (codeEditor) {
    codeEditor.dispatch({
      changes: { from: range.from, to: range.to, insert: replacement },
      selection: { anchor: range.from + replacement.length },
      scrollIntoView: true
    });
    codeEditor.focus();
    return;
  }
}

const diagramWizardState = {
  saveRequest: null,
  category: 'all',
  templateId: 'flowchart',
  valuesByTemplate: new Map(),
  editRange: null
};
let diagramPreviewTimer = 0;

function diagramLocale() {
  return !state.language.startsWith('zh') ? 'en' : 'zh';
}

const FLOWCHART_SVG_NS = 'http://www.w3.org/2000/svg';
const flowchartDesignerState = {
  mode: 'visual',
  model: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  selection: null,
  connecting: false,
  connectFrom: '',
  drag: null,
  panDrag: null,
  ignoreClickUntil: 0,
  sourceSnapshot: ''
};
const CANVAS_DIAGRAM_IDS = new Set(['flowchart', 'state', 'mindmap']);
const structuredDiagramState = {
  model: null,
  definition: null,
  sourceSnapshot: ''
};

function isCanvasDiagram(templateId = diagramWizardState.templateId) {
  return CANVAS_DIAGRAM_IDS.has(templateId);
}

function stateDiagramCanvasModel(source) {
  const lines = String(source || '').split(/\r?\n/u);
  const header = lines.findIndex(line => /^stateDiagram-v2\s*$/iu.test(line.trim()));
  if (header < 0) return { valid: false, error: 'missing-header' };
  const nodes = [];
  const edges = [];
  const byToken = new Map();
  const aliases = new Map();
  const transitions = [];
  let sourceDirection = '';
  const unsupportedLines = [];
  for (const raw of lines.slice(header + 1)) {
    const line = raw.trim();
    if (!line) continue;
    const direction = line.match(/^direction\s+(LR|RL|TB|BT)$/iu);
    if (direction) { sourceDirection = direction[1].toUpperCase(); continue; }
    const declaration = line.match(/^state\s+"([\s\S]*?)"\s+as\s+([A-Za-z_][\w-]*)$/u);
    if (declaration) { aliases.set(declaration[2], declaration[1]); continue; }
    const transition = line.match(/^(.+?)\s*-->\s*([^:]+?)(?:\s*:\s*(.*))?$/u);
    if (transition) transitions.push({ from: transition[1].trim(), to: transition[2].trim(), label: (transition[3] || '').trim() });
    else unsupportedLines.push(raw);
  }
  if (unsupportedLines.length) return { valid: false, error: 'unsupported-syntax', unsupportedLines };
  const locale = diagramLocale();
  const getNode = (token, role = '') => {
    const key = token === '[*]' ? role : token;
    if (byToken.has(key)) return byToken.get(key);
    const id = `S${nodes.length + 1}`;
    const special = token === '[*]';
    const node = {
      id,
      label: special ? (role === 'start' ? (locale === 'en' ? 'Start' : '开始') : (locale === 'en' ? 'End' : '结束')) : (aliases.get(token) || token),
      shape: special ? 'circle' : 'round',
      stateToken: special ? '[*]' : '',
      stateRole: role,
      stateSourceId: special ? '' : token,
      diagramNodeType: 'state',
      x: 0,
      y: 0
    };
    nodes.push(node);
    byToken.set(key, node);
    return node;
  };
  transitions.forEach((row, index) => {
    const from = getNode(row.from, row.from === '[*]' ? 'start' : '');
    const to = getNode(row.to, row.to === '[*]' ? 'end' : '');
    edges.push({ id: `edge-${index + 1}`, from: from.id, to: to.id, label: row.label || '', style: 'solid' });
  });
  aliases.forEach((label, token) => getNode(token));
  if (!nodes.length) return { valid: false, error: 'missing-nodes' };
  const direction = sourceDirection === 'TB' ? 'TD' : sourceDirection || 'TD';
  return { valid: true, model: layoutFlowchart({ canvasType: 'state', direction, nodes, edges }) };
}

function mindmapCanvasModel(source) {
  const parsed = parseStructuredDiagram('mindmap', source);
  if (!parsed.valid || !parsed.model.rows.length) return { valid: false, error: 'missing-nodes' };
  const nodes = [];
  const edges = [];
  const levelStack = [];
  parsed.model.rows.forEach((row, index) => {
    const level = index === 0 ? 0 : Math.max(1, Math.min(parsed.model.rows.length, Math.floor(Number(row.level) || 1)));
    const shape = row.syntax ? ({ circle: 'circle', square: 'process', round: 'round', default: 'round' })[row.syntax.shape] : index === 0 ? 'circle' : 'round';
    const node = { id: `M${index + 1}`, label: row.label, shape, mindmapSyntax: row.syntax, mindmapRoot: index === 0, x: 0, y: 0 };
    nodes.push(node);
    if (index > 0) {
      let parentLevel = level - 1;
      while (parentLevel > 0 && !levelStack[parentLevel]) parentLevel -= 1;
      const parent = levelStack[parentLevel] || nodes[0];
      edges.push({ id: `edge-${edges.length + 1}`, from: parent.id, to: node.id, label: '', style: 'line' });
    }
    levelStack[level] = node;
    levelStack.length = level + 1;
  });
  return { valid: true, model: layoutFlowchart({ canvasType: 'mindmap', direction: 'LR', nodes, edges }) };
}

function parseCanvasDiagramSource(templateId, source) {
  if (templateId === 'state') return stateDiagramCanvasModel(source);
  if (templateId === 'mindmap') return mindmapCanvasModel(source);
  return parseFlowchartSource(source);
}

function serializeStateCanvas(model) {
  const safe = value => String(value || '').replace(/[\r\n]+/gu, ' ').replaceAll('"', '＂').trim();
  const lines = ['stateDiagram-v2', `    direction ${model.direction === 'TD' ? 'TB' : model.direction}`];
  model.nodes.filter(node => node.stateToken !== '[*]').forEach(node => lines.push(`    state "${safe(node.label) || node.id}" as ${node.id}`));
  const token = node => node.stateToken === '[*]' ? '[*]' : node.id;
  model.edges.forEach(edge => {
    const from = model.nodes.find(node => node.id === edge.from);
    const to = model.nodes.find(node => node.id === edge.to);
    if (!from || !to) return;
    lines.push(`    ${token(from)} --> ${token(to)}${edge.label ? ` : ${safe(edge.label)}` : ''}`);
  });
  return lines.join('\n');
}

function serializeMindmapCanvas(model) {
  if (!model.nodes.length) return 'mindmap';
  const nodeMap = new Map(model.nodes.map(node => [node.id, node]));
  const incoming = new Map(model.nodes.map(node => [node.id, 0]));
  const outgoing = new Map(model.nodes.map(node => [node.id, []]));
  model.edges.forEach(edge => {
    if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to)) return;
    incoming.set(edge.to, (incoming.get(edge.to) || 0) + 1);
    outgoing.get(edge.from).push(edge.to);
  });
  const root = model.nodes.find(node => node.mindmapRoot) || model.nodes.find(node => !incoming.get(node.id)) || model.nodes[0];
  const rows = [];
  const visited = new Set();
  const visit = (nodeId, level) => {
    if (visited.has(nodeId)) return;
    const node = nodeMap.get(nodeId);
    if (!node) return;
    visited.add(nodeId);
    rows.push({ level, label: node.label, syntax: node.mindmapSyntax });
    (outgoing.get(nodeId) || []).forEach(childId => visit(childId, level + 1));
  };
  visit(root.id, 0);
  model.nodes.filter(node => !visited.has(node.id)).forEach(node => visit(node.id, 1));
  return serializeStructuredDiagram('mindmap', { settings: {}, rows });
}

function serializeCanvasDiagram(model) {
  if (model?.canvasType === 'state') return serializeStateCanvas(model);
  if (model?.canvasType === 'mindmap') return serializeMindmapCanvas(model);
  return serializeFlowchart(model);
}

function flowchartSVGElement(name, attributes = {}) {
  const element = document.createElementNS(FLOWCHART_SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
  return element;
}

function flowchartTextLines(label, limit = 14) {
  const text = String(label || '').trim();
  if (!text) return [''];
  const characters = [...text];
  const lines = [];
  while (characters.length && lines.length < 3) lines.push(characters.splice(0, limit).join(''));
  if (characters.length) lines[2] = `${lines[2].slice(0, Math.max(1, limit - 1))}…`;
  return lines;
}

function renderFlowchartNodeShape(group, node) {
  const size = flowchartNodeSize(node);
  const left = node.x - size.width / 2;
  const top = node.y - size.height / 2;
  let shape;
  if (node.shape === 'decision') {
    shape = flowchartSVGElement('polygon', { points: `${node.x},${top} ${left + size.width},${node.y} ${node.x},${top + size.height} ${left},${node.y}` });
  } else if (node.shape === 'input-output') {
    shape = flowchartSVGElement('polygon', { points: `${left + FLOWCHART_IO_SKEW},${top} ${left + size.width},${top} ${left + size.width - FLOWCHART_IO_SKEW},${top + size.height} ${left},${top + size.height}` });
  } else if (node.shape === 'circle') {
    shape = flowchartSVGElement('ellipse', { cx: node.x, cy: node.y, rx: size.width / 2, ry: size.height / 2 });
  } else if (node.shape === 'database') {
    shape = flowchartSVGElement('path', { d: `M${left},${top + 10} C${left},${top - 2} ${left + size.width},${top - 2} ${left + size.width},${top + 10} V${top + size.height - 10} C${left + size.width},${top + size.height + 2} ${left},${top + size.height + 2} ${left},${top + size.height - 10} Z` });
    group.append(flowchartSVGElement('path', { class: 'flowchart-database-line', d: `M${left},${top + 10} C${left},${top + 22} ${left + size.width},${top + 22} ${left + size.width},${top + 10}` }));
  } else {
    const radius = node.shape === 'terminal' ? size.height / 2 : node.shape === 'round' ? 17 : 7;
    shape = flowchartSVGElement('rect', { x: left, y: top, width: size.width, height: size.height, rx: radius, ry: radius });
    if (node.shape === 'subroutine') {
      group.append(flowchartSVGElement('path', { class: 'flowchart-subroutine-line', d: `M${left + 13},${top} V${top + size.height} M${left + size.width - 13},${top} V${top + size.height}` }));
    }
  }
  shape.classList.add('flowchart-node-shape');
  group.prepend(shape);
  const lines = flowchartTextLines(node.label, node.shape === 'input-output' ? 10 : node.shape === 'decision' ? 11 : 14);
  const text = flowchartSVGElement('text', { x: node.x, y: node.y - ((lines.length - 1) * 8) });
  lines.forEach((line, index) => {
    const span = flowchartSVGElement('tspan', { x: node.x, dy: index ? 17 : 0 });
    span.textContent = line;
    text.append(span);
  });
  group.append(text);
}

function configureCanvasToolbar() {
  const type = flowchartDesignerState.model?.canvasType || 'flowchart';
  const processButton = els.flowchartVisualEditor.querySelector('[data-flowchart-add="process"]');
  const decisionButton = els.flowchartVisualEditor.querySelector('[data-flowchart-add="decision"]');
  const terminalButton = els.flowchartVisualEditor.querySelector('[data-flowchart-add="terminal"]');
  const inputOutputButton = els.flowchartVisualEditor.querySelector('[data-flowchart-add="input-output"]');
  const connectButton = $('#flowchartConnect');
  const setButton = (button, hidden, labelKey, titleKey) => {
    button.classList.toggle('hidden', hidden);
    if (labelKey) button.querySelector('span').textContent = t(labelKey);
    if (titleKey) {
      button.title = t(titleKey);
      button.setAttribute('aria-label', t(titleKey));
    }
  };
  setButton(inputOutputButton, type !== 'flowchart', 'flowchartInputOutput', 'flowchartAddInputOutput');
  if (type === 'state') {
    setButton(processButton, false, 'canvasStateNode', 'canvasAddState');
    setButton(decisionButton, true);
    setButton(terminalButton, false, 'canvasStateTerminal', 'canvasAddStateTerminal');
    terminalButton.disabled = ['start', 'end'].every(role => flowchartDesignerState.model.nodes.some(node => node.stateRole === role));
  } else if (type === 'mindmap') {
    setButton(processButton, false, 'canvasMindmapChild', 'canvasAddMindmapChild');
    setButton(decisionButton, false, 'canvasMindmapSibling', 'canvasAddMindmapSibling');
    setButton(terminalButton, true);
    terminalButton.disabled = false;
  } else {
    setButton(processButton, false, 'flowchartProcess', 'flowchartAddProcess');
    setButton(decisionButton, false, 'flowchartDecision', 'flowchartAddDecision');
    setButton(terminalButton, false, 'flowchartTerminal', 'flowchartAddTerminal');
    terminalButton.disabled = false;
  }
  if (!flowchartDesignerState.connecting) connectButton.querySelector('span').textContent = t(type === 'mindmap' ? 'canvasMindmapConnect' : 'flowchartConnect');
  connectButton.title = t(type === 'mindmap' ? 'canvasMindmapConnect' : 'flowchartConnectHint');
  els.flowchartDirection.closest('label').classList.toggle('hidden', type === 'mindmap');
  els.flowchartNodeShape.closest('label').classList.toggle('hidden', type !== 'flowchart');
  // Standard state transitions and mindmap branches do not serialize line
  // styles. Only expose choices the current canvas can save and reopen.
  els.flowchartEdgeStyle.closest('label').classList.toggle('hidden', type !== 'flowchart');
  const canvasLabel = type === 'state' ? 'canvasStateAria' : type === 'mindmap' ? 'canvasMindmapAria' : 'flowchartCanvasAria';
  els.flowchartCanvas.dataset.i18nAriaLabel = canvasLabel;
  els.flowchartCanvas.setAttribute('aria-label', t(canvasLabel));
  els.flowchartCanvasViewport.querySelector('.flowchart-canvas-hint').textContent = `${t(type === 'state' ? 'canvasStateHint' : type === 'mindmap' ? 'canvasMindmapHint' : 'flowchartCanvasHint')} ${t('canvasKeyboardHint')}`;
}

function renderFlowchartProperties() {
  const selection = flowchartDesignerState.selection;
  const model = flowchartDesignerState.model;
  const node = selection?.type === 'node' ? model?.nodes.find(item => item.id === selection.id) : null;
  const edge = selection?.type === 'edge' ? model?.edges.find(item => item.id === selection.id) : null;
  const selectedNodes = selection?.type === 'nodes' ? selection.ids.length : 0;
  els.flowchartNodeProperties.classList.toggle('hidden', !node);
  const mindmap = model?.canvasType === 'mindmap';
  els.flowchartEdgeProperties.classList.toggle('hidden', !edge || mindmap);
  els.flowchartSelectionHint.classList.toggle('hidden', Boolean(node || edge));
  els.flowchartSelectionHint.textContent = selectedNodes
    ? t('flowchartMultiSelected', { count: selectedNodes })
    : t('flowchartNothingSelected');
  const root = mindmap && (model.nodes.find(item => item.mindmapRoot) || model.nodes[0]);
  const deleteButton = $('#flowchartDeleteSelection');
  deleteButton.disabled = mindmap
    ? !(node && node.id !== root?.id || edge && edge.from !== root?.id || selectedNodes && selection.ids.some(id => id !== root?.id))
    : !node && !edge && !selectedNodes;
  deleteButton.querySelector('span').textContent = t(mindmap && edge ? 'canvasMindmapPromote' : 'flowchartDeleteSelection');
  deleteButton.title = t(mindmap ? (edge ? 'canvasMindmapPromote' : 'canvasMindmapDeleteHint') : 'flowchartDeleteSelection');
  $('#flowchartSelectAll').classList.toggle('active', Boolean(model?.nodes.length) && selectedNodes === model.nodes.length);
  if (node) {
    els.flowchartNodeLabel.value = node.label;
    els.flowchartNodeLabel.disabled = node.stateToken === '[*]';
    els.flowchartNodeShape.replaceChildren(...FLOWCHART_SHAPES.map(option => {
      const element = document.createElement('option');
      element.value = option.id;
      element.textContent = option[diagramLocale()];
      element.selected = option.id === node.shape;
      return element;
    }));
  }
  if (!node) els.flowchartNodeLabel.disabled = false;
  if (edge) {
    els.flowchartEdgeLabel.value = edge.label || '';
    els.flowchartEdgeStyle.value = edge.style || 'solid';
  }
  $('#flowchartConnect').classList.toggle('active', flowchartDesignerState.connecting);
  const connectText = flowchartDesignerState.connecting
    ? t(flowchartDesignerState.connectFrom ? 'flowchartConnectTarget' : 'flowchartConnectActive')
    : t(mindmap ? 'canvasMindmapConnect' : 'flowchartConnect');
  $('#flowchartConnect').querySelector('span').textContent = connectText;
}

function renderFlowchartCanvas() {
  const model = flowchartDesignerState.model;
  if (!model) return;
  const focused = els.flowchartCanvas.contains(document.activeElement) ? document.activeElement : null;
  const focusedNode = focused?.dataset.flowchartNode, focusedEdge = focused?.dataset.flowchartEdge;
  configureCanvasToolbar();
  els.flowchartDirection.value = model.direction;
  els.flowchartEdgeLayer.replaceChildren();
  els.flowchartNodeLayer.replaceChildren();
  const nodeMap = new Map(model.nodes.map(node => [node.id, node]));
  for (const edge of model.edges) {
    const from = nodeMap.get(edge.from);
    const to = nodeMap.get(edge.to);
    if (!from || !to) continue;
    const start = flowchartBoundaryPoint(from, to);
    const end = flowchartBoundaryPoint(to, from);
    const stateEdge = model.canvasType === 'state';
    const edgeSelected = flowchartDesignerState.selection?.type === 'edge' && flowchartDesignerState.selection.id === edge.id;
    const group = flowchartSVGElement('g', { class: `flowchart-edge${stateEdge ? ' state-edge' : ''}${edgeSelected ? ' selected' : ''}`, 'data-flowchart-edge': edge.id, tabindex: '0', role: 'button', 'aria-pressed': String(edgeSelected), 'aria-label': t('canvasEdgeAria', { from: from.label, to: to.label, label: edge.label ? `: ${edge.label}` : '' }) });
    const path = flowchartSVGElement('path', { class: `flowchart-edge-path${edge.style === 'dashed' ? ' is-dashed' : ''}${edge.style === 'thick' ? ' is-thick' : ''}`, d: `M${start.x},${start.y} L${end.x},${end.y}` });
    if (edge.style !== 'line') path.setAttribute('marker-end', stateEdge ? 'url(#flowchartArrowSmall)' : 'url(#flowchartArrow)');
    const hit = flowchartSVGElement('path', { class: 'flowchart-edge-hit', d: `M${start.x},${start.y} L${end.x},${end.y}` });
    group.append(path, hit);
    if (edge.label) {
      const deltaX = end.x - start.x;
      const deltaY = end.y - start.y;
      const length = Math.max(1, Math.hypot(deltaX, deltaY));
      const stateOffset = model.canvasType === 'state' ? 13 : 0;
      const label = flowchartSVGElement('text', {
        class: 'flowchart-edge-label',
        x: (start.x + end.x) / 2 - deltaY / length * stateOffset,
        y: (start.y + end.y) / 2 + deltaX / length * stateOffset - (stateOffset ? 0 : 8)
      });
      label.textContent = edge.label;
      group.append(label);
    }
    els.flowchartEdgeLayer.append(group);
  }
  for (const node of model.nodes) {
    const selected = flowchartDesignerState.selection?.type === 'node'
      ? flowchartDesignerState.selection.id === node.id
      : flowchartDesignerState.selection?.type === 'nodes' && flowchartDesignerState.selection.ids.includes(node.id);
    const origin = flowchartDesignerState.connectFrom === node.id;
    const group = flowchartSVGElement('g', { class: `flowchart-node${node.diagramNodeType === 'state' ? ' state-node' : ''}${node.stateToken === '[*]' ? ' state-terminal-node' : ''}${selected ? ' selected' : ''}${origin ? ' connect-origin' : ''}`, 'data-flowchart-node': node.id, tabindex: '0', role: 'button', 'aria-pressed': String(Boolean(selected)), 'aria-label': node.label });
    renderFlowchartNodeShape(group, node);
    els.flowchartNodeLayer.append(group);
  }
  renderFlowchartProperties();
  applyFlowchartZoom();
  if (focusedNode || focusedEdge) focusFlowchartElement(focusedNode ? 'node' : 'edge', focusedNode || focusedEdge);
}

function focusFlowchartElement(type, id) {
  const attribute = type === 'node' ? 'flowchartNode' : 'flowchartEdge';
  const element = [...els.flowchartCanvas.querySelectorAll(type === 'node' ? '[data-flowchart-node]' : '[data-flowchart-edge]')].find(item => item.dataset[attribute] === id);
  if (!element) { els.flowchartCanvas.focus({ preventScroll: true }); return; }
  element.focus({ preventScroll: true });
  // Keyboard focus must reveal off-screen items without scrolling the dialog.
  const bounds = element.getBBox(), box = flowchartViewBox(), margin = 16;
  const dx = bounds.x < box.x + margin ? bounds.x - box.x - margin : bounds.x + bounds.width > box.x + box.width - margin ? bounds.x + bounds.width - box.x - box.width + margin : 0;
  const dy = bounds.y < box.y + margin ? bounds.y - box.y - margin : bounds.y + bounds.height > box.y + box.height - margin ? bounds.y + bounds.height - box.y - box.height + margin : 0;
  flowchartDesignerState.panX -= dx;
  flowchartDesignerState.panY -= dy;
  if (dx || dy) applyFlowchartZoom();
}

function handleFlowchartKeydown(event) {
  if (event.isComposing || !flowchartDesignerState.model) return;
  const target = event.target.closest('[data-flowchart-node], [data-flowchart-edge]');
  const nodeId = target?.dataset.flowchartNode, edgeId = target?.dataset.flowchartEdge;
  const type = nodeId ? 'node' : edgeId ? 'edge' : '', id = nodeId || edgeId;
  const consume = () => { event.preventDefault(); event.stopPropagation(); };
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') { consume(); selectAllFlowchartNodes(); return; }
  if (event.ctrlKey || event.metaKey) return;
  if (event.key === 'Escape' && flowchartDesignerState.connecting) {
    consume(); flowchartDesignerState.connecting = false; flowchartDesignerState.connectFrom = ''; renderFlowchartCanvas(); return;
  }
  const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (arrow && event.altKey) {
    consume(); flowchartDesignerState.panX -= arrow[0] * 40; flowchartDesignerState.panY -= arrow[1] * 40; applyFlowchartZoom(); return;
  }
  if (arrow && event.shiftKey) {
    const selection = flowchartDesignerState.selection;
    const ids = selection?.type === 'nodes' && (!nodeId || selection.ids.includes(nodeId)) ? selection.ids : nodeId ? [nodeId] : [];
    if (!ids.length) return;
    consume();
    flowchartDesignerState.model = { ...flowchartDesignerState.model, nodes: flowchartDesignerState.model.nodes.map(node => ids.includes(node.id) ? { ...node, x: node.x + arrow[0] * 10, y: node.y + arrow[1] * 10 } : node) };
    renderFlowchartCanvas(); return;
  }
  if (arrow || event.key === 'Home' || event.key === 'End') {
    consume();
    const model = flowchartDesignerState.model;
    const items = [...model.nodes.map(node => ({ type: 'node', id: node.id })), ...(flowchartDesignerState.connecting ? [] : model.edges.map(edge => ({ type: 'edge', id: edge.id })))];
    if (!items.length) return;
    const current = items.findIndex(item => item.type === type && item.id === id);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : current < 0 ? 0 : (current + (arrow[0] || arrow[1]) + items.length) % items.length;
    focusFlowchartElement(items[next].type, items[next].id); return;
  }
  if (event.key === 'Delete' || event.key === 'Backspace') {
    const selection = flowchartDesignerState.selection;
    if (!id && !selection) return;
    consume();
    if (id && !(selection?.type === 'nodes' && nodeId && selection.ids.includes(nodeId))) flowchartDesignerState.selection = { type, id };
    deleteSelectedFlowchartElement(); return;
  }
  if (!id) return;
  if (event.key === 'Enter' || event.key === ' ' || event.key === 'F2') {
    consume();
    if (event.key !== 'F2' && nodeId) handleFlowchartNodeClick(nodeId);
    else { flowchartDesignerState.connecting = false; flowchartDesignerState.connectFrom = ''; setFlowchartSelection(type, id); }
    if (event.key === 'F2') {
      const input = nodeId ? els.flowchartNodeLabel : flowchartDesignerState.model.canvasType !== 'mindmap' ? els.flowchartEdgeLabel : null;
      if (input && !input.disabled) { input.focus(); input.select(); }
    }
  }
}

const FLOWCHART_ZOOM_MIN = .5;
const FLOWCHART_ZOOM_MAX = 2;
const FLOWCHART_ZOOM_STEP = .1;

function flowchartViewBox() {
  const viewport = els.flowchartCanvasViewport;
  const aspect = Math.max(1, viewport?.clientWidth || 920) / Math.max(1, viewport?.clientHeight || 560);
  const baseAspect = 920 / 560;
  let width;
  let height;
  if (aspect >= baseAspect) {
    height = 560 / flowchartDesignerState.zoom;
    width = height * aspect;
  } else {
    width = 920 / flowchartDesignerState.zoom;
    height = width / aspect;
  }
  const centerX = 460 - flowchartDesignerState.panX;
  const centerY = 280 - flowchartDesignerState.panY;
  return { x: centerX - width / 2, y: centerY - height / 2, width, height };
}

function applyFlowchartZoom() {
  if (!els.flowchartCanvas || !els.flowchartCanvasViewport) return;
  const zoom = flowchartDesignerState.zoom;
  const viewBox = flowchartViewBox();
  els.flowchartCanvas.setAttribute('viewBox', `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
  els.flowchartCanvas.style.width = '100%';
  els.flowchartCanvas.style.height = '100%';
  els.flowchartZoomValue.textContent = `${Math.round(zoom * 100)}%`;
  els.flowchartZoomOut.disabled = zoom <= FLOWCHART_ZOOM_MIN;
  els.flowchartZoomIn.disabled = zoom >= FLOWCHART_ZOOM_MAX;
}

function setFlowchartZoom(value, { resetPan = false } = {}) {
  flowchartDesignerState.zoom = Math.max(FLOWCHART_ZOOM_MIN, Math.min(FLOWCHART_ZOOM_MAX, Math.round(value * 10) / 10));
  if (resetPan) {
    flowchartDesignerState.panX = 0;
    flowchartDesignerState.panY = 0;
  }
  applyFlowchartZoom();
}

function syncFlowchartSource() {
  if (!flowchartDesignerState.model) return;
  const source = serializeCanvasDiagram(flowchartDesignerState.model);
  els.diagramSource.value = source;
  flowchartDesignerState.sourceSnapshot = source;
  rememberDiagramSource();
}

function setFlowchartSelection(type = '', id = '') {
  flowchartDesignerState.selection = type && id ? { type, id } : null;
  renderFlowchartCanvas();
}

function selectAllFlowchartNodes() {
  const ids = flowchartDesignerState.model?.nodes.map(node => node.id) || [];
  flowchartDesignerState.selection = ids.length ? { type: 'nodes', ids } : null;
  flowchartDesignerState.connecting = false;
  flowchartDesignerState.connectFrom = '';
  renderFlowchartCanvas();
  els.flowchartCanvas.focus();
}

function initialiseFlowchartVisual(source, { notify = false } = {}) {
  if (flowchartDesignerState.model && source === flowchartDesignerState.sourceSnapshot) return true;
  const parsed = parseCanvasDiagramSource(diagramWizardState.templateId, source);
  if (!parsed.valid) {
    if (notify) showToast(t(diagramWizardState.templateId === 'flowchart' ? 'flowchartVisualUnsupported' : 'diagramVisualUnsupported'), 'warning', undefined, diagramWizardState);
    return false;
  }
  flowchartDesignerState.model = parsed.model;
  flowchartDesignerState.selection = null;
  flowchartDesignerState.panX = 0;
  flowchartDesignerState.panY = 0;
  flowchartDesignerState.connecting = false;
  flowchartDesignerState.connectFrom = '';
  flowchartDesignerState.sourceSnapshot = source;
  return true;
}

function structuredInput(field, value, onChange) {
  let input;
  if (field.type === 'select') {
    input = document.createElement('select');
    (field.options || []).forEach(([optionValue, label]) => {
      const option = document.createElement('option');
      option.value = optionValue;
      option.textContent = label;
      option.selected = String(value ?? '') === String(optionValue);
      input.append(option);
    });
  } else {
    input = document.createElement('input');
    input.type = field.type === 'checkbox' ? 'checkbox' : field.type === 'number' ? 'number' : 'text';
    if (input.type === 'checkbox') input.checked = Boolean(value);
    else input.value = value ?? '';
    if (field.min !== undefined) input.min = String(field.min);
    if (field.max !== undefined) input.max = String(field.max);
  }
  if (input.type === 'number') input.step = 'any';
  input.addEventListener(input.type === 'checkbox' ? 'change' : 'input', () => onChange(input.type === 'checkbox' ? input.checked : input.value));
  return input;
}

function checkStructuredDiagramDraft(notify = false) {
  if (flowchartDesignerState.mode !== 'visual' || diagramTemplateById(diagramWizardState.templateId).visualEditor !== 'structured' || !structuredDiagramState.model) return true;
  const result = validateStructuredDiagram(diagramWizardState.templateId, structuredDiagramState.model);
  updateDiagramActionLabels(result.valid);
  const error = $('#structuredDiagramError');
  const inputs = [...els.structuredDiagramRows.querySelectorAll('[data-field]')];
  for (const input of inputs) input.removeAttribute('aria-invalid');
  error.classList.toggle('hidden', result.valid);
  if (result.valid) { error.textContent = ''; return true; }
  const field = structuredDiagramState.definition.columns.find(field => field.key === result.field)?.label || '';
  const reason = t(({ 'series-name': 'diagramSeriesNameError', 'empty-rows': 'diagramDataEmpty', 'invalid-number': 'diagramNumberError', 'number-range': 'diagramRangeError', 'empty-label': 'diagramLabelError', 'duplicate-label': 'diagramDuplicateError', 'invalid-date': 'diagramDateError', 'date-range': 'diagramDateRange', 'bin-range': 'diagramBinsError', 'data-limit': 'diagramLimitError', 'invalid-entity': 'diagramEntityError', 'missing-entity': 'diagramEntityMissing' })[result.code] || 'diagramNumberError');
  error.textContent = result.row === undefined ? reason : t('diagramDataError', { row: result.row + 1, field, reason });
  const invalidInput = inputs.find(input => input.dataset.row === String(result.row) && input.dataset.field === result.field);
  invalidInput?.setAttribute('aria-invalid', 'true');
  if (notify) { showToast(error.textContent, 'warning'); invalidInput?.focus(); }
  return false;
}

function syncStructuredDiagramSource() {
  if (!structuredDiagramState.model || !checkStructuredDiagramDraft()) return;
  const source = serializeStructuredDiagram(diagramWizardState.templateId, structuredDiagramState.model);
  els.diagramSource.value = source;
  structuredDiagramState.sourceSnapshot = source;
  rememberDiagramSource();
  scheduleDiagramPreview();
}

function refreshStructuredDiagramColumnLabels() {
  const definition = structuredDiagramState.definition = structuredDiagramDefinition(diagramWizardState.templateId, diagramLocale(), structuredDiagramState.model);
  definition.columns.forEach((field, index) => {
    const heading = els.structuredDiagramHead.children[index];
    if (heading) heading.textContent = field.label;
  });
  for (const input of els.structuredDiagramRows.querySelectorAll('[data-field]')) {
    const field = definition.columns.find(field => field.key === input.dataset.field);
    if (field) input.setAttribute('aria-label', `${Number(input.dataset.row) + 1} · ${field.label}`);
  }
}

function renderStructuredDiagramEditor() {
  const model = structuredDiagramState.model;
  const definition = structuredDiagramState.definition = structuredDiagramDefinition(diagramWizardState.templateId, diagramLocale(), model);
  if (!model || !definition) return;
  $('#diagramSeriesActions').classList.toggle('hidden', !definition.seriesEditable && !['bar-chart', 'line-chart'].includes(diagramWizardState.templateId));
  $('#removeDiagramSeries').disabled = !model.tableChart || model.series.length <= 1;
  $('#addDiagramSeries').disabled = Boolean(model.series?.length >= 12);
  els.structuredDiagramSettings.replaceChildren();
  definition.settings.forEach(field => {
    const label = document.createElement('label');
    const caption = document.createElement('span');
    caption.textContent = field.label;
    label.append(caption, structuredInput(field, model.settings[field.key], value => {
      model.settings[field.key] = value;
      if (field.key.startsWith('name') && model.tableChart) {
        refreshStructuredDiagramColumnLabels();
      }
      syncStructuredDiagramSource();
    }));
    els.structuredDiagramSettings.append(label);
  });
  els.structuredDiagramHead.replaceChildren();
  definition.columns.forEach(field => {
    const heading = document.createElement('th');
    heading.scope = 'col';
    heading.textContent = field.label;
    els.structuredDiagramHead.append(heading);
  });
  const actionHeading = document.createElement('th');
  actionHeading.scope = 'col';
  actionHeading.setAttribute('aria-label', t('structuredDiagramRemoveRow'));
  els.structuredDiagramHead.append(actionHeading);
  els.structuredDiagramRows.replaceChildren();
  model.rows.forEach((row, rowIndex) => {
    const tableRow = document.createElement('tr');
    definition.columns.forEach(field => {
      const cell = document.createElement('td');
      const input = structuredInput(field, row[field.key], value => {
        row[field.key] = value;
        if (model.entityDiagram && field.key === 'kind') renderStructuredDiagramEditor();
        syncStructuredDiagramSource();
      });
      if (model.entityDiagram) {
        const allowed = row.kind === 'entity' ? ['kind', 'owner'] : row.kind === 'member' ? ['kind', 'owner', 'name', 'dataType', 'modifier'] : ['kind', 'owner', 'target', 'relation', 'label', 'left', 'right'];
        input.disabled = !allowed.includes(field.key);
      }
      input.dataset.row = String(rowIndex); input.dataset.field = field.key;
      input.setAttribute('aria-label', `${rowIndex + 1} · ${field.label}`);
      cell.append(input);
      tableRow.append(cell);
    });
    const actionCell = document.createElement('td');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'structured-row-remove';
    remove.dataset.structuredRemove = String(rowIndex);
    remove.title = t('structuredDiagramRemoveRow');
    remove.setAttribute('aria-label', t('structuredDiagramRemoveRow'));
    remove.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 7V4h6v3M8 7l1 13h6l1-13M10 11v5M14 11v5"/></svg>';
    actionCell.append(remove);
    tableRow.append(actionCell);
    els.structuredDiagramRows.append(tableRow);
  });
  $('#addStructuredDiagramRow span').textContent = definition.add;
  checkStructuredDiagramDraft();
}

function initialiseStructuredDiagramVisual(source, { notify = false } = {}) {
  if (structuredDiagramState.model && source === structuredDiagramState.sourceSnapshot) return true;
  const parsed = parseStructuredDiagram(diagramWizardState.templateId, source);
  if (!parsed.valid) {
    if (notify) showToast(t('diagramVisualUnsupported'), 'warning', undefined, diagramWizardState);
    return false;
  }
  structuredDiagramState.model = parsed.model;
  structuredDiagramState.definition = structuredDiagramDefinition(diagramWizardState.templateId, diagramLocale(), parsed.model);
  structuredDiagramState.sourceSnapshot = source;
  return true;
}

function showFlowchartEditorMode(mode, { notify = false } = {}) {
  if (mode === 'source' && !checkStructuredDiagramDraft(true)) return false;
  const template = diagramTemplateById(diagramWizardState.templateId);
  const visualRequested = mode === 'visual';
  const isFlowchart = isCanvasDiagram(template.id) && template.visualEditor === 'canvas';
  const isStructured = template.visualEditor === 'structured' && hasStructuredVisualEditor(template.id);
  if (visualRequested && isFlowchart && !initialiseFlowchartVisual(els.diagramSource.value.trim(), { notify })) return false;
  if (visualRequested && isStructured && !initialiseStructuredDiagramVisual(els.diagramSource.value.trim(), { notify })) return false;
  flowchartDesignerState.mode = visualRequested ? 'visual' : 'source';
  $('#flowchartVisualMode').classList.toggle('active', visualRequested);
  $('#flowchartSourceMode').classList.toggle('active', !visualRequested);
  els.flowchartVisualEditor.classList.toggle('hidden', !visualRequested || !isFlowchart);
  els.structuredDiagramEditor.classList.toggle('hidden', !visualRequested || !isStructured);
  els.diagramBuilderPanel.querySelector('.diagram-source-card').classList.toggle('hidden', visualRequested);
  els.diagramBuilderPanel.querySelector('.diagram-preview-card').classList.toggle('hidden', visualRequested && isFlowchart);
  if (!visualRequested) setDiagramFullscreen(false);
  updateDiagramFullscreenButton();
  if (visualRequested && isFlowchart) renderFlowchartCanvas();
  else if (visualRequested && isStructured) { renderStructuredDiagramEditor(); scheduleDiagramPreview(true); }
  else scheduleDiagramPreview(true);
  updateDiagramActionLabels();
  return true;
}

function configureFlowchartEditor(template) {
  const hasVisualEditor = Boolean(template.visualEditor);
  els.flowchartModeBar.classList.toggle('hidden', !hasVisualEditor);
  if (!hasVisualEditor) {
    setDiagramFullscreen(false);
    els.flowchartVisualEditor.classList.add('hidden');
    els.structuredDiagramEditor.classList.add('hidden');
    els.diagramBuilderPanel.querySelector('.diagram-source-card').classList.remove('hidden');
    els.diagramBuilderPanel.querySelector('.diagram-preview-card').classList.remove('hidden');
    return;
  }
  if (!showFlowchartEditorMode(flowchartDesignerState.mode)) showFlowchartEditorMode('source');
}

function updateSelectedFlowchartNode(changes) {
  const selection = flowchartDesignerState.selection;
  if (selection?.type !== 'node') return;
  flowchartDesignerState.model = {
    ...flowchartDesignerState.model,
    nodes: flowchartDesignerState.model.nodes.map(node => node.id === selection.id ? { ...node, ...changes } : node)
  };
  syncFlowchartSource();
  renderFlowchartCanvas();
}

function updateSelectedFlowchartEdge(changes) {
  const selection = flowchartDesignerState.selection;
  if (selection?.type !== 'edge') return;
  if (flowchartDesignerState.model.canvasType && flowchartDesignerState.model.canvasType !== 'flowchart' && 'style' in changes) return;
  flowchartDesignerState.model = {
    ...flowchartDesignerState.model,
    edges: flowchartDesignerState.model.edges.map(edge => edge.id === selection.id ? { ...edge, ...changes } : edge)
  };
  syncFlowchartSource();
  renderFlowchartCanvas();
}

function deleteSelectedFlowchartElement() {
  const selection = flowchartDesignerState.selection;
  if (!selection || !flowchartDesignerState.model) return;
  if (flowchartDesignerState.model.canvasType === 'mindmap') {
    flowchartDesignerState.model = removeMindmapSelection(flowchartDesignerState.model, selection);
  } else if (selection.type === 'nodes') {
    const selectedIds = new Set(selection.ids);
    flowchartDesignerState.model = {
      ...flowchartDesignerState.model,
      nodes: flowchartDesignerState.model.nodes.filter(node => !selectedIds.has(node.id)),
      edges: flowchartDesignerState.model.edges.filter(edge => !selectedIds.has(edge.from) && !selectedIds.has(edge.to))
    };
  } else {
    flowchartDesignerState.model = selection.type === 'node'
      ? removeFlowchartNode(flowchartDesignerState.model, selection.id)
      : removeFlowchartEdge(flowchartDesignerState.model, selection.id);
  }
  if (flowchartDesignerState.model.canvasType === 'state') {
    const connected = new Set(flowchartDesignerState.model.edges.flatMap(edge => [edge.from, edge.to]));
    flowchartDesignerState.model = {
      ...flowchartDesignerState.model,
      nodes: flowchartDesignerState.model.nodes.filter(node => node.stateToken !== '[*]' || connected.has(node.id))
    };
  }
  flowchartDesignerState.selection = null;
  flowchartDesignerState.connectFrom = '';
  syncFlowchartSource();
  renderFlowchartCanvas();
}

function addFlowchartNodeAt(shape, position = null) {
  if (!flowchartDesignerState.model) return;
  const type = flowchartDesignerState.model.canvasType || 'flowchart';
  if (type === 'mindmap') {
    const selectedId = flowchartDesignerState.selection?.type === 'node' ? flowchartDesignerState.selection.id : '';
    const root = flowchartDesignerState.model.nodes.find(node => node.mindmapRoot) || flowchartDesignerState.model.nodes[0];
    const selected = flowchartDesignerState.model.nodes.find(node => node.id === selectedId) || root;
    const parentEdge = selected && flowchartDesignerState.model.edges.find(edge => edge.to === selected.id);
    const parentId = shape === 'decision' && parentEdge ? parentEdge.from : selected?.id || root?.id;
    const result = addFlowchartNode(flowchartDesignerState.model, 'round', t('flowchartNodeDefault'));
    result.node.label = t('canvasMindmapChild');
    if (position) Object.assign(result.node, position);
    result.model = parentId ? addFlowchartEdge(result.model, parentId, result.node.id) : result.model;
    result.model = { ...result.model, edges: result.model.edges.map(edge => edge.to === result.node.id ? { ...edge, style: 'line' } : edge) };
    if (!root) result.node.mindmapRoot = true;
    flowchartDesignerState.model = result.model;
    flowchartDesignerState.selection = { type: 'node', id: result.node.id };
    syncFlowchartSource();
    renderFlowchartCanvas();
    // The property field is already rendered. Do not steal a later user selection.
    els.flowchartNodeLabel.focus();
    els.flowchartNodeLabel.select();
    return;
  }
  if (type === 'state' && shape === 'terminal') {
    const hasStart = flowchartDesignerState.model.nodes.some(node => node.stateRole === 'start');
    const hasEnd = flowchartDesignerState.model.nodes.some(node => node.stateRole === 'end');
    if (hasStart && hasEnd) return;
    const role = hasStart ? 'end' : 'start';
    const selected = flowchartDesignerState.model.nodes.find(node => node.id === flowchartDesignerState.selection?.id && node.stateToken !== '[*]')
      || flowchartDesignerState.model.nodes.find(node => node.stateToken !== '[*]');
    if (!selected) return;
    const result = addFlowchartNode(flowchartDesignerState.model, 'circle', role === 'start' ? (diagramLocale() === 'en' ? 'Start' : '开始') : (diagramLocale() === 'en' ? 'End' : '结束'));
    result.node.stateToken = '[*]';
    result.node.stateRole = role;
    result.node.diagramNodeType = 'state';
    if (position) Object.assign(result.node, position);
    flowchartDesignerState.model = role === 'start'
      ? addFlowchartEdge(result.model, result.node.id, selected.id)
      : addFlowchartEdge(result.model, selected.id, result.node.id);
    flowchartDesignerState.selection = { type: 'node', id: result.node.id };
    syncFlowchartSource();
    renderFlowchartCanvas();
    return;
  }
  const effectiveShape = type === 'state' ? 'round' : shape;
  const labelKey = shape === 'input-output' ? 'flowchartInputOutput' : shape === 'decision' ? 'flowchartDecisionDefault' : shape === 'terminal' ? 'flowchartTerminalDefault' : 'flowchartNodeDefault';
  let label = type === 'state' ? t('canvasStateNode') : t(labelKey);
  if (type === 'state') {
    const used = new Set(flowchartDesignerState.model.nodes.map(node => node.label));
    let index = 1;
    while (used.has(label)) label = `${t('canvasStateNode')}${index++}`;
  }
  const result = addFlowchartNode(flowchartDesignerState.model, effectiveShape, label);
  if (type === 'state') result.node.diagramNodeType = 'state';
  if (position) Object.assign(result.node, position);
  flowchartDesignerState.model = result.model;
  flowchartDesignerState.selection = { type: 'node', id: result.node.id };
  syncFlowchartSource();
  renderFlowchartCanvas();
  // The canvas properties are attached synchronously, just like mindmap nodes.
  // A later frame must not redirect typing away from a newly selected field.
  els.flowchartNodeLabel.focus();
  els.flowchartNodeLabel.select();
}

function flowchartCanvasPoint(event) {
  const point = els.flowchartCanvas.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  const matrix = els.flowchartCanvas.getScreenCTM();
  return matrix ? point.matrixTransform(matrix.inverse()) : { x: event.offsetX, y: event.offsetY };
}

function handleFlowchartNodeClick(nodeId) {
  if (!flowchartDesignerState.connecting) {
    if (flowchartDesignerState.selection?.type === 'nodes' && flowchartDesignerState.selection.ids.includes(nodeId)) return;
    setFlowchartSelection('node', nodeId);
    return;
  }
  if (!flowchartDesignerState.connectFrom) {
    flowchartDesignerState.connectFrom = nodeId;
    flowchartDesignerState.selection = { type: 'node', id: nodeId };
    renderFlowchartCanvas();
    return;
  }
  const previousEdges = flowchartDesignerState.model.edges;
  if (flowchartDesignerState.model.canvasType === 'mindmap') {
    const root = flowchartDesignerState.model.nodes.find(node => node.mindmapRoot);
    const descendants = new Set();
    const visit = id => {
      if (descendants.has(id)) return;
      descendants.add(id);
      flowchartDesignerState.model.edges.filter(edge => edge.from === id).forEach(edge => visit(edge.to));
    };
    visit(nodeId);
    if (nodeId !== root?.id && !descendants.has(flowchartDesignerState.connectFrom)) {
      const withoutOldParent = { ...flowchartDesignerState.model, edges: flowchartDesignerState.model.edges.filter(edge => edge.to !== nodeId) };
      flowchartDesignerState.model = addFlowchartEdge(withoutOldParent, flowchartDesignerState.connectFrom, nodeId);
      flowchartDesignerState.model = { ...flowchartDesignerState.model, edges: flowchartDesignerState.model.edges.map(edge => edge.to === nodeId ? { ...edge, style: 'line' } : edge) };
    }
  } else {
    flowchartDesignerState.model = addFlowchartEdge(flowchartDesignerState.model, flowchartDesignerState.connectFrom, nodeId);
  }
  const addedEdge = flowchartDesignerState.model.edges.find(edge => !previousEdges.includes(edge));
  flowchartDesignerState.connecting = false;
  flowchartDesignerState.connectFrom = '';
  flowchartDesignerState.selection = addedEdge ? { type: 'edge', id: addedEdge.id } : { type: 'node', id: nodeId };
  syncFlowchartSource();
  renderFlowchartCanvas();
}

function rememberDiagramSource() {
  if (!els.diagramSource) return;
  diagramWizardState.valuesByTemplate.set(diagramWizardState.templateId, els.diagramSource.value);
}

function renderDiagramCategoryTabs() {
  els.diagramCategoryTabs.replaceChildren();
  for (const category of DIAGRAM_CATEGORIES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.diagramCategory = category.id;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(category.id === diagramWizardState.category));
    button.classList.toggle('active', category.id === diagramWizardState.category);
    button.textContent = diagramCategoryName(category, state.language);
    els.diagramCategoryTabs.append(button);
  }
}

function renderDiagramTemplateList() {
  const locale = diagramLocale();
  els.diagramTemplateList.replaceChildren();
  const matches = searchDiagramTemplates(diagramWizardState.category, $('#diagramSearch').value, state.language);
  if (!matches.length) {
    const empty = document.createElement('p'); empty.className = 'diagram-search-empty'; empty.textContent = t('diagramSearchEmpty'); els.diagramTemplateList.append(empty);
  }
  for (const template of matches) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.diagramTemplate = template.id;
    button.classList.toggle('active', template.id === diagramWizardState.templateId);
    button.setAttribute('aria-pressed', String(template.id === diagramWizardState.templateId));
    const label = document.createElement('span');
    label.textContent = diagramLabel(template, state.language).name;
    appendTemplateNewBadge(label, 'diagrams', template.id, locale);
    const kind = document.createElement('code');
    kind.textContent = template.engine === 'echarts' ? 'ECharts' : 'Mermaid';
    button.append(label);
    if (template.visualEditor) {
      const visualBadge = document.createElement('span');
      visualBadge.className = 'diagram-visual-badge';
      visualBadge.title = t('visualEditorAvailable');
      visualBadge.setAttribute('aria-label', t('visualEditorAvailable'));
      visualBadge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M10 7h3a4 4 0 0 1 4 4v3M14 11l3 3 3-3"/></svg>';
      button.append(visualBadge);
    }
    button.append(kind);
    els.diagramTemplateList.append(button);
  }
}

function scheduleDiagramPreview(immediate = false) {
  clearTimeout(diagramPreviewTimer);
  diagramPreviewTimer = window.setTimeout(updateDiagramPreview, immediate ? 0 : 260);
}

async function updateDiagramPreview() {
  const source = els.diagramSource.value.trim();
  const template = diagramTemplateById(diagramWizardState.templateId);
  releaseRenderedResources(els.diagramPreview);
  els.diagramPreview.replaceChildren();
  if (state.blockImportedRemoteImages) { els.diagramPreview.textContent = t('textBundleRemoteBlocked'); return; }
  if (!source) {
    els.diagramPreview.textContent = t('diagramInvalid');
    return;
  }
  const diagram = document.createElement('div');
  const isECharts = template.engine === 'echarts';
  diagram.className = isECharts ? 'echarts-diagram' : 'mermaid-diagram';
  diagram.dataset[isECharts ? 'echartsSource' : 'mermaidSource'] = encodeURIComponent(source);
  diagram.setAttribute('aria-label', t(isECharts ? 'dataChart' : 'mermaidDiagram'));
  const loading = document.createElement('div');
  loading.className = isECharts ? 'echarts-loading' : 'mermaid-loading';
  loading.textContent = t(isECharts ? 'dataChart' : 'mermaidDiagram');
  diagram.append(loading);
  els.diagramPreview.append(diagram);
  if (isECharts) {
    await renderEChartsDiagrams(els.diagramPreview, {
      errorTitle: t('dataChartRenderError'),
      errorHint: t('dataChartRenderHint')
    });
  } else {
    await renderMermaidDiagrams(els.diagramPreview, {
      errorTitle: t('mermaidRenderError'),
      errorHint: t('mermaidRenderHint')
    });
  }
}

function updateDiagramTemplateLabels(template) {
  const label = diagramLabel(template, state.language);
  $('#diagramTemplateName').textContent = diagramWizardState.editRange
    ? diagramDisplayName(diagramWizardState.valuesByTemplate.get(template.id) ?? diagramWizardState.editRange.source, template.engine || 'mermaid', state.language)
    : label.name;
  $('#diagramTemplateDescription').textContent = label.description;
  $('#diagramViewerHint').textContent = viewerFeature(template.engine === 'echarts' ? 'echarts' : 'mermaid', state.language).hint;
}

function renderDiagramBuilder() {
  const locale = diagramLocale();
  const template = diagramTemplateById(diagramWizardState.templateId);
  updateDiagramTemplateLabels(template);
  els.diagramBuilderPanel.querySelector('.formula-builder-heading > code').textContent = template.engine === 'echarts' ? 'ECharts' : 'Mermaid';
  els.diagramSource.value = diagramWizardState.valuesByTemplate.get(template.id) ?? diagramTemplateSource(template, locale);
  renderDiagramTemplateList();
  configureFlowchartEditor(template);
  if (!isCanvasDiagram(template.id) || flowchartDesignerState.mode !== 'visual') scheduleDiagramPreview(true);
}

function chooseDiagramTemplate(templateId) {
  const template = diagramTemplateById(templateId);
  if (!template) return;
  if (diagramWizardState.editRange && template.id !== diagramWizardState.editRange.templateId) return;
  if (!checkStructuredDiagramDraft(true)) return;
  rememberDiagramSource();
  diagramWizardState.templateId = template.id;
  structuredDiagramState.model = null;
  structuredDiagramState.sourceSnapshot = '';
  flowchartDesignerState.model = null;
  flowchartDesignerState.sourceSnapshot = '';
  renderDiagramBuilder();
  els.diagramBuilderPanel.scrollTop = 0;
  requestAnimationFrame(() => isCanvasDiagram(template.id) && flowchartDesignerState.mode === 'visual'
    ? els.flowchartCanvas.focus()
    : template.visualEditor && flowchartDesignerState.mode === 'visual'
      ? els.structuredDiagramEditor.querySelector('input, select, button')?.focus()
      : els.diagramSource.focus());
}

function chooseDiagramCategory(categoryId) {
  if (diagramWizardState.editRange) return;
  if (!DIAGRAM_CATEGORIES.some(category => category.id === categoryId)) return;
  if (!checkStructuredDiagramDraft(true)) return;
  rememberDiagramSource();
  diagramWizardState.category = categoryId;
  const templates = diagramTemplatesForCategory(categoryId);
  if (!templates.some(template => template.id === diagramWizardState.templateId)) {
    diagramWizardState.templateId = templates[0]?.id || 'flowchart';
    structuredDiagramState.model = null;
    structuredDiagramState.sourceSnapshot = '';
    flowchartDesignerState.model = null;
    flowchartDesignerState.sourceSnapshot = '';
  }
  renderDiagramCategoryTabs();
  renderDiagramBuilder();
  els.diagramBuilderPanel.scrollTop = 0;
}

function updateDiagramActionLabels(draftValid) {
  const key = diagramWizardState.saveRequest ? 'diagramChecking' : diagramWizardState.editRange ? 'saveDiagramChanges' : 'insertDiagram';
  const normalButton = $('#insertDiagram');
  const fullscreenLabel = $('#insertDiagramFullscreen span');
  if (normalButton) normalButton.textContent = t(key);
  if (fullscreenLabel) fullscreenLabel.textContent = t(key);
  const structuredVisual = flowchartDesignerState.mode === 'visual'
    && diagramTemplateById(diagramWizardState.templateId).visualEditor === 'structured' && structuredDiagramState.model;
  const invalidDraft = structuredVisual && !(draftValid ?? validateStructuredDiagram(diagramWizardState.templateId, structuredDiagramState.model).valid);
  for (const button of [normalButton, $('#insertDiagramFullscreen')]) if (button) button.disabled = Boolean(diagramWizardState.saveRequest || invalidDraft);
}

function openDiagramDialog(preferredTemplateId = 'flowchart', existingFlowchart = null) {
  if (!state.currentFile || !codeEditor) return;
  $('#diagramSearch').value = '';
  $('#diagramPasteText').value = '';
  $('#diagramPastePanel').open = false;
  diagramWizardState.saveRequest = null;
  const template = diagramTemplateById(existingFlowchart?.templateId || preferredTemplateId);
  diagramWizardState.category = 'all';
  diagramWizardState.templateId = template.id;
  diagramWizardState.valuesByTemplate = new Map();
  diagramWizardState.editRange = existingFlowchart ? {
    from: existingFlowchart.from,
    to: existingFlowchart.to,
    indent: existingFlowchart.indent,
    projectionPrefix: existingFlowchart.projectionPrefix,
    projectionPrefixes: existingFlowchart.projectionPrefixes,
    marker: existingFlowchart.marker,
    lineEnding: existingFlowchart.lineEnding,
    templateId: template.id,
    language: existingFlowchart.language,
    engine: existingFlowchart.engine,
    original: existingFlowchart.original,
    source: existingFlowchart.source,
    editorDoc: codeEditor.state.doc,
    documentSession: state.documentSession
  } : null;
  if (existingFlowchart) diagramWizardState.valuesByTemplate.set(template.id, existingFlowchart.source);
  flowchartDesignerState.mode = 'visual';
  flowchartDesignerState.model = null;
  flowchartDesignerState.zoom = 1;
  flowchartDesignerState.panX = 0;
  flowchartDesignerState.panY = 0;
  flowchartDesignerState.selection = null;
  flowchartDesignerState.connecting = false;
  flowchartDesignerState.connectFrom = '';
  flowchartDesignerState.drag = null;
  flowchartDesignerState.panDrag = null;
  flowchartDesignerState.sourceSnapshot = '';
  structuredDiagramState.model = null;
  structuredDiagramState.definition = null;
  structuredDiagramState.sourceSnapshot = '';
  setDiagramFullscreen(false);
  els.diagramDialog.classList.toggle('editing-existing-flowchart', Boolean(existingFlowchart));
  renderDiagramCategoryTabs();
  renderDiagramBuilder();
  updateDiagramActionLabels();
  els.diagramBuilderPanel.scrollTop = 0;
  els.diagramDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => {
    if (els.diagramDialog.classList.contains('hidden')) return;
    applyFlowchartZoom();
    focusDiagramDialogControl(Boolean(existingFlowchart));
  });
}

function focusDiagramDialogControl(existing) {
  if (els.diagramDialog.classList.contains('hidden')) return;
  // Existing-chart mode hides the template sidebar; source-only templates
  // also hide the visual/source mode switch, regardless of its saved state.
  const sourceVisible = els.flowchartModeBar.classList.contains('hidden') || flowchartDesignerState.mode === 'source';
  const target = existing ? (sourceVisible ? els.diagramSource : $('#flowchartVisualMode'))
    : els.diagramTemplateList.querySelector('.active');
  (target || $('#closeDiagramDialog')).focus();
}

function updateDiagramFullscreenButton() {
  const button = els?.diagramFullscreenButton;
  if (!button) return;
  const fullscreen = els.diagramDialog.classList.contains('diagram-fullscreen');
  const available = isCanvasDiagram() && flowchartDesignerState.mode === 'visual';
  button.classList.toggle('hidden', !available);
  const label = t(fullscreen ? 'diagramExitFullscreen' : 'diagramFullscreen');
  button.classList.toggle('active', fullscreen);
  button.setAttribute('aria-pressed', String(fullscreen));
  button.setAttribute('aria-label', label);
  button.title = label;
  const text = button.querySelector('span');
  if (text) text.textContent = label;
}

function setDiagramFullscreen(fullscreen) {
  if (!els?.diagramDialog) return;
  const previousFocus = document.activeElement;
  const available = isCanvasDiagram() && flowchartDesignerState.mode === 'visual';
  const enabled = Boolean(fullscreen) && available;
  els.diagramDialog.classList.toggle('diagram-fullscreen', enabled);
  updateDiagramFullscreenButton();
  requestAnimationFrame(() => {
    if (els.diagramDialog.classList.contains('hidden') || els.diagramDialog.classList.contains('diagram-fullscreen') !== enabled) return;
    applyFlowchartZoom();
    if (enabled && (document.activeElement === previousFocus || document.activeElement === document.body)) $('#exitDiagramFullscreen').focus();
  });
}

function toggleDiagramFullscreen() {
  setDiagramFullscreen(!els.diagramDialog.classList.contains('diagram-fullscreen'));
}

function closeDiagramDialog() {
  if (els.diagramDialog.classList.contains('hidden')) return;
  // Dismiss only this dialog's obsolete validation warning. A newer warning
  // from saving, recovery or another operation must remain visible.
  if (showToast.owner === diagramWizardState || showToast.owner === 'diagram-paste') hideToast();
  clearTimeout(diagramPreviewTimer);
  diagramWizardState.saveRequest = null;
  releaseRenderedResources(els.diagramPreview);
  els.diagramPreview.replaceChildren();
  setDiagramFullscreen(false);
  els.diagramDialog.classList.add('hidden');
  els.diagramDialog.classList.remove('editing-existing-flowchart');
  document.body.classList.remove('dialog-open');
  diagramWizardState.editRange = null;
  updateDiagramActionLabels();
  focusCodeEditor();
}

function replaceExistingFlowchart(range, source) {
  if (!codeEditor || !range) return false;
  if (!state.editing || range.documentSession !== state.documentSession || range.editorDoc && range.editorDoc !== codeEditor.state.doc || codeEditor.state.doc.sliceString(range.from, range.to) !== range.original) {
    showToast(t('diagramSourceChanged'), 'warning');
    return false;
  }
  if (range.source !== undefined && source.trim() === range.source.trim()) return true;
  const markdown = projectedDiagramReplacement(range, source);
  codeEditor.dispatch({
    changes: { from: range.from, to: range.to, insert: markdown },
    annotations: isolateHistory.of('full'), userEvent: 'input.diagram',
    // Keep the edited chart selected with the head at its visible beginning.
    // A caret at the end of a long source can scroll below the collapsed card.
    selection: { anchor: range.from + markdown.length, head: range.from },
    scrollIntoView: true
  });
  codeEditor.focus();
  return true;
}

function insertGeneratedDiagram() {
  if (diagramWizardState.saveRequest) return diagramWizardState.saveRequest.promise;
  if (!checkStructuredDiagramDraft(true) || !state.editing || !codeEditor) return;
  const source = els.diagramSource.value.trim();
  const template = diagramTemplateById(diagramWizardState.templateId);
  if (!source) {
    showToast(t('diagramInvalid'), 'warning', undefined, diagramWizardState);
    els.diagramSource.focus();
    return;
  }
  if (template.engine === 'echarts') {
    const validation = validateEChartsSource(source);
    if (!validation.valid) {
      showToast(`${t('dataChartRenderError')}：${validation.error}`, 'warning', undefined, diagramWizardState);
      els.diagramSource.focus();
      return;
    }
  }
  const request = { doc: codeEditor.state.doc, session: state.documentSession, templateId: diagramWizardState.templateId,
    range: diagramWizardState.editRange, selection: codeEditor.state.selection,
    draft: JSON.stringify(structuredDiagramState.model), mode: flowchartDesignerState.mode };
  diagramWizardState.saveRequest = request;
  updateDiagramActionLabels();
  request.promise = validateDiagramRendering(source, template.engine || 'mermaid').then(validation => {
    if (diagramWizardState.saveRequest !== request || els.diagramDialog.classList.contains('hidden')) return;
    if (!state.editing || request.session !== state.documentSession || request.doc !== codeEditor?.state.doc) {
      showToast(t('diagramSourceChanged'), 'warning'); return;
    }
    if (source !== els.diagramSource.value.trim() || request.templateId !== diagramWizardState.templateId || request.mode !== flowchartDesignerState.mode
      || request.draft !== JSON.stringify(structuredDiagramState.model) || !request.selection.eq(codeEditor.state.selection)) {
      showToast(t('diagramDraftChanged'), 'warning'); return;
    }
    if (!validation.valid) { showToast(`${t(template.engine === 'echarts' ? 'dataChartRenderError' : 'mermaidRenderError')}：${validation.error}`, 'warning', undefined, diagramWizardState); return; }
    if (request.range) {
      if (replaceExistingFlowchart(request.range, source)) closeDiagramDialog();
    } else {
      const markdownSource = `\n\n\`\`\`${template.engine === 'echarts' ? 'echarts' : 'mermaid'}\n${source}\n\`\`\`\n\n`;
      // A selection inside the fence reveals its source. Leave the caret on
      // the following blank line so the newly inserted diagram stays rendered.
      replaceSelection(markdownSource, markdownSource.length);
      closeDiagramDialog();
    }
  }).catch(() => { if (diagramWizardState.saveRequest === request) showToast(t('diagramInvalid'), 'warning', undefined, diagramWizardState); })
    .finally(() => { if (diagramWizardState.saveRequest === request) { diagramWizardState.saveRequest = null; updateDiagramActionLabels(); } });
  return request.promise;
}

function openTableDialog(existing = null) {
  if (!state.currentFile || !codeEditor || codeEditor.state.readOnly) return;
  const source = codeEditor.state.doc.toString();
  const selection = codeEditor.state.selection.main;
  existing ||= findEditableTableAt(source, selection.head) || findEditableTableAt(source, selection.from);
  if (existing) {
    const rows = existing.model.cells.length, columns = existing.model.alignments.length;
    if (usesLightweightTable(rows * columns, rows, columns)) {
      // Resizing in the grid dialog clamps its model to TABLE_LIMITS. Never
      // enter that dialog with a table whose source must remain complete.
      const position = Math.max(existing.tableFrom, Math.min(selection.head, existing.tableTo - 1));
      codeEditor.dispatch({ selection: { anchor: position }, scrollIntoView: true,
        ...(liveSourceBlock && { effects: liveSourceBlock.of(existing.from) }) });
      focusCodeEditor();
      return;
    }
  }
  tableDesignerState = {
    editor: codeEditor, documentSession: state.documentSession, path: state.currentFile.path, source,
    insertionRange: {from:selection.from,to:selection.to},
    model: existing?.model || createTableModel(3, 3, index => t('columnNumber', { number: index + 1 })),
    range: existing ? { from: existing.from, to: existing.to, prefix:existing.prefix, trailingNewline:existing.trailingNewline } : null
  };
  $('#tableDialogTitle').textContent = t(existing ? 'editTable' : 'visualTableEditor');
  $('#confirmTable').textContent = t(existing ? 'saveTable' : 'insertTableAction');
  els.tableDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  renderTableDesigner({ row: 0, column: 0 });
}

function closeTableDialog() {
  if (els.tableDialog.classList.contains('hidden')) return;
  els.tableDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  tableDesignerState = null;
  clearTableDesignerDropTargets();
  focusCodeEditor();
}

function tableAlignmentLabel(alignment) {
  return t(alignment === 'center' ? 'alignCenter' : alignment === 'right' ? 'alignRight' : 'alignLeft');
}

function renderTableDesigner(focusCell = null) {
  if (!tableDesignerState) return;
  const { model } = tableDesignerState;
  $('#tableRows').value = String(model.cells.length);
  $('#tableColumns').value = String(model.alignments.length);
  $('#addTableRow').disabled = model.cells.length >= TABLE_LIMITS.maxRows;
  $('#addTableColumn').disabled = model.alignments.length >= TABLE_LIMITS.maxColumns;
  const table = document.createElement('table');
  table.className = 'table-designer-table';
  table.style.width = `${64 + model.widths.reduce((total, width) => total + width, 0)}px`;
  const colgroup = document.createElement('colgroup');
  const rowHandleColumn = document.createElement('col');
  rowHandleColumn.style.width = '64px';
  colgroup.append(rowHandleColumn);
  model.widths.forEach(width => {
    const column = document.createElement('col');
    column.style.width = `${width}px`;
    colgroup.append(column);
  });
  table.append(colgroup);

  const toolbarHead = document.createElement('thead');
  const toolbarRow = document.createElement('tr');
  const corner = document.createElement('th');
  corner.className = 'table-designer-corner';
  corner.textContent = `${model.cells.length} × ${model.alignments.length}`;
  toolbarRow.append(corner);
  model.alignments.forEach((alignment, columnIndex) => {
    const heading = document.createElement('th');
    heading.className = 'table-designer-column-heading';
    heading.dataset.tableDropColumn = String(columnIndex);
    const tools = document.createElement('div');
    tools.className = 'table-column-tools';
    tools.draggable = true;
    tools.dataset.tableDrag = 'column';
    tools.dataset.columnIndex = String(columnIndex);
    const drag = document.createElement('span');
    drag.className = 'table-drag-handle';
    drag.textContent = '⋮⋮';
    drag.title = t('dragTableHint');
    const label = document.createElement('span');
    label.className = 'table-column-label';
    label.textContent = t('columnNumber', { number: columnIndex + 1 });
    const select = document.createElement('select');
    select.dataset.tableAlignment = String(columnIndex);
    select.title = t('alignment');
    select.setAttribute('aria-label', `${t('columnNumber', { number: columnIndex + 1 })} ${t('alignment')}`);
    for (const value of ['left', 'center', 'right']) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = tableAlignmentLabel(value);
      option.selected = value === alignment;
      select.append(option);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'table-remove-control';
    remove.dataset.removeTableColumn = String(columnIndex);
    remove.disabled = model.alignments.length <= TABLE_LIMITS.minColumns;
    remove.title = t('deleteColumn');
    remove.setAttribute('aria-label', `${t('deleteColumn')} ${columnIndex + 1}`);
    remove.textContent = '×';
    const resizer = document.createElement('span');
    resizer.className = 'table-column-resizer';
    resizer.dataset.resizeTableColumn = String(columnIndex);
    resizer.title = t('resizeTableHint');
    tools.append(drag, label, select, remove, resizer);
    heading.append(tools);
    toolbarRow.append(heading);
  });
  toolbarHead.append(toolbarRow);
  table.append(toolbarHead);

  const body = document.createElement('tbody');
  model.cells.forEach((row, rowIndex) => {
    const tableRow = document.createElement('tr');
    if (rowIndex > 0) tableRow.dataset.tableDropRow = String(rowIndex);
    const rowHeading = document.createElement('th');
    rowHeading.className = 'table-designer-row-heading';
    const rowTools = document.createElement('div');
    rowTools.className = 'table-row-tools';
    if (rowIndex > 0) {
      rowTools.draggable = true;
      rowTools.dataset.tableDrag = 'row';
      rowTools.dataset.rowIndex = String(rowIndex);
    }
    const rowGrip = document.createElement('span');
    rowGrip.className = 'table-drag-handle';
    rowGrip.textContent = rowIndex === 0 ? 'H' : '⋮⋮';
    rowGrip.title = rowIndex === 0 ? t('headerRow') : t('dragTableHint');
    const rowLabel = document.createElement('span');
    rowLabel.textContent = rowIndex === 0 ? t('headerRow') : String(rowIndex);
    rowTools.append(rowGrip, rowLabel);
    if (rowIndex > 0) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'table-remove-control';
      remove.dataset.removeTableRow = String(rowIndex);
      remove.disabled = model.cells.length <= TABLE_LIMITS.minRows;
      remove.title = t('deleteRow');
      remove.setAttribute('aria-label', `${t('deleteRow')} ${rowIndex}`);
      remove.textContent = '×';
      rowTools.append(remove);
    }
    rowHeading.append(rowTools);
    tableRow.append(rowHeading);
    row.forEach((value, columnIndex) => {
      const cell = document.createElement(rowIndex === 0 ? 'th' : 'td');
      cell.style.textAlign = model.alignments[columnIndex];
      const input = document.createElement('textarea');
      input.rows = 1;
      input.value = value;
      input.placeholder = t('tableCellPlaceholder');
      input.dataset.tableCellRow = String(rowIndex);
      input.dataset.tableCellColumn = String(columnIndex);
      input.setAttribute('aria-label', `${rowIndex === 0 ? t('headerRow') : t('rowNumber', { number: rowIndex })}，${t('columnNumber', { number: columnIndex + 1 })}`);
      cell.append(input);
      tableRow.append(cell);
    });
    body.append(tableRow);
  });
  table.append(body);
  els.tableDesignerGrid.replaceChildren(table);
  if (focusCell) {
    // The visible grid is already attached. A delayed focus can steal a newer
    // cell selection (or focus a reopened dialog) and redirect the next input.
    els.tableDesignerGrid.querySelector(`[data-table-cell-row="${focusCell.row}"][data-table-cell-column="${focusCell.column}"]`)?.focus();
  }
}

function resizeTableFromFields() {
  if (!tableDesignerState) return;
  const rows = Math.max(TABLE_LIMITS.minRows, Math.min(TABLE_LIMITS.maxRows, Number($('#tableRows').value) || 3));
  const columns = Math.max(TABLE_LIMITS.minColumns, Math.min(TABLE_LIMITS.maxColumns, Number($('#tableColumns').value) || 3));
  tableDesignerState.model = resizeTableModel(tableDesignerState.model, rows, columns, index => t('columnNumber', { number: index + 1 }));
  renderTableDesigner();
}

function clearTableDesignerDropTargets() {
  els.tableDesignerGrid?.querySelectorAll('.is-drop-target, .is-dragging').forEach(element => element.classList.remove('is-drop-target', 'is-dragging'));
  tableDesignerDrag = null;
}

function saveVisualTable() {
  if (!tableDesignerState || !codeEditor) return;
  if (!state.editing || codeEditor.state.readOnly || tableDesignerState.editor !== codeEditor || tableDesignerState.documentSession !== state.documentSession
    || tableDesignerState.path !== state.currentFile?.path || tableDesignerState.source !== codeEditor.state.doc.toString()) {
    showToast(t('tableSourceChanged'), 'warning'); return;
  }
  const markdown = serializeMarkdownTable(tableDesignerState.model);
  if (tableDesignerState.range) {
    const { from, to } = tableDesignerState.range;
    const replacement = serializeTableReplacement(tableDesignerState.model,tableDesignerState.range);
    if (codeEditor.state.sliceDoc(from,to)===replacement) { closeTableDialog(); return; }
    codeEditor.dispatch({
      changes: { from, to, insert: replacement },
      selection: { anchor: from, head: from + replacement.length - 1 },
      scrollIntoView: true
    });
  } else {
    const {from,to}=tableDesignerState.insertionRange;
    const edit=tableInsertion(tableDesignerState.source,from,to,markdown);
    if(!edit)return;
    codeEditor.dispatch({...edit,annotations:isolateHistory.of('full'),scrollIntoView:true});
  }
  closeTableDialog();
}

function applyImageUploadSettings(settings) {
  state.picGoCLIDraft = settings?.cliDraft || null;
  state.imageUploadMode = ['embedded', 'picgo-cloud', 'picgo', 'picgo-cli'].includes(settings?.mode) ? settings.mode : 'local';
  state.picGoCLIPath = String(settings?.cliPath || '');
  state.picGoCLIConfigPath = String(settings?.cliConfigPath || '');
  if (settings?.cliLoginConfigPath) state.picGoCLILoginConfigPath = String(settings.cliLoginConfigPath);
  state.picGoCLIAllowHTTP = settings?.cliAllowHttp === true;
  state.picGoServerURL = String(settings?.serverUrl || 'http://127.0.0.1:36677');
  state.picGoHasSecret = Boolean(settings?.hasSecret);
	state.picGoCloudHasToken = Boolean(settings?.hasCloudToken);
}

function selectedImageUploadMode() {
	const mode = document.querySelector('input[name="imageUploadMode"]:checked')?.value;
	return ['embedded', 'picgo-cloud', 'picgo', 'picgo-cli'].includes(mode) ? mode : 'local';
}

function currentImageUploadSettingsInput() {
  return {
    mode: selectedImageUploadMode(),
    cliPath: $('#picGoCLIPath').value.trim(),
    cliConfigPath: $('#picGoCLIConfigPath').value.trim(),
    cliAllowHttp: $('#picGoCLIAllowHTTP').checked,
    serverUrl: els.picGoServerURL.value.trim(),
    secret: els.picGoSecret.value,
    clearSecret: els.clearPicGoSecret.checked,
  };
}

// A dialog opening and every draft edit have separate response ownership.
// Persisted preferences still accept a completed write, but its old UI must not.
function imageSettingsResponseCurrent(revision) {
  return revision === state.imageSettingsRevision && !els.imageUploadSettingsDialog.classList.contains('hidden');
}

function invalidateImageSettingsResponses() {
  state.picGoCLIUploadCleanup?.();
  state.picGoCLIUploadCleanup = null;
  if (state.picGoCLILoginOperation) {
    const operationId = state.picGoCLILoginOperation;
    state.picGoCLILoginOperation = '';
    Promise.resolve(window.quilliteMarkdown.cancelPicGoCLILogin(operationId)).catch(() => {});
  }
  if ($('#picGoCLIEnableDialog')?.open) $('#picGoCLIEnableDialog').close('cancel');
  $('#picGoCLIUploadStatus')?.classList?.remove('is-success');
  state.picGoCLIRun += 1;
  state.picGoCLIChecking = false;
  state.picGoCLIReady = false;
  state.imageSettingsRevision += 1;
  state.picGoDetectionRun += 1;
  state.picGoCloudDetectionRun += 1;
  state.picGoCloudChecking = false;
}

function beginImageSettingsMutation(kind) {
  if (state.imageSettingsMutation || els.imageUploadSettingsDialog.classList.contains('hidden')) return null;
  state.imageSettingsMutation = kind;
  state.picGoCloudDetectionRun += 1;
  state.picGoCloudChecking = false;
  updatePicGoSettingsAvailability();
  return state.imageSettingsRevision;
}

function finishImageSettingsMutation() {
  state.imageSettingsMutation = '';
  updatePicGoSettingsAvailability();
}

function setPicGoWizardStep(step) {
  const normalizedStep = Math.max(1, Math.min(3, Number(step) || 1));
  state.picGoSetupStep = normalizedStep;
  els.picGoSetupInstall.classList.toggle('hidden', normalizedStep !== 1);
  els.picGoSetupConnect.classList.toggle('hidden', normalizedStep !== 2);
  els.picGoSetupReady.classList.toggle('hidden', normalizedStep !== 3);
  els.picGoSetupWizard.querySelectorAll('[data-picgo-step]').forEach(item => {
    const itemStep = Number(item.dataset.picgoStep);
    item.classList.toggle('active', itemStep === normalizedStep);
    item.classList.toggle('complete', itemStep < normalizedStep);
  });
  const saveButton = $('#saveImageUploadSettings');
  const readyToEnable = selectedImageUploadMode() === 'picgo' && state.picGoConnectionReady;
  const label = state.imageSettingsMutation ? 'imageSettingsWorking' : selectedImageUploadMode() === 'picgo-cli' ? 'picGoCLISaveDraft' : readyToEnable ? 'enablePicGo' : 'saveSettings';
  saveButton.dataset.i18n = label;
  saveButton.textContent = t(label);
}

function updatePicGoSettingsAvailability() {
	const mode = selectedImageUploadMode();
	const cloudEnabled = mode === 'picgo-cloud';
	const localPicGoEnabled = mode === 'picgo';
  const cliEnabled = mode === 'picgo-cli';
  $('#picGoCLISetup').classList.toggle('hidden', !cliEnabled);
	els.picGoCloudSetup.classList.toggle('hidden', !cloudEnabled);
	els.picGoSetupWizard.classList.toggle('hidden', !localPicGoEnabled);
	els.localAssetsSummary.classList.toggle('hidden', mode !== 'local');
  $('#embeddedImagesSummary').classList.toggle('hidden', mode !== 'embedded');
  const busy = Boolean(state.imageSettingsMutation);
	$('#saveImageUploadSettings').disabled = busy || (cloudEnabled && !state.picGoCloudConnectionReady) || (localPicGoEnabled && !state.picGoConnectionReady);
  $('#enableVerifiedPicGoCLI').classList.toggle('hidden', !cliEnabled);
  $('#enableVerifiedPicGoCLI').disabled = busy || state.picGoCLIChecking || !state.picGoCLIReady;
  $('#saveImageUploadSettings').classList.toggle('secondary', cliEnabled);
  $('#saveImageUploadSettings').classList.toggle('primary', !cliEnabled);
  $('#testPicGoCLI').disabled = busy || state.picGoCLIChecking;
  $('#preparePicGoCLI').disabled = busy || state.picGoCLIChecking;
  const preparingLabel = state.imageSettingsMutation === 'prepare-cli' ? 'picGoCLIPreparingButton' : 'picGoCLIPrepare';
  $('#preparePicGoCLI').dataset.i18n = preparingLabel;
  $('#preparePicGoCLI').textContent = t(preparingLabel);
  $('#picGoCLIPath').disabled = busy;
  for (const id of ['loginPicGoCLI', 'reauthorizePicGoCLI', 'selectPicGoCLIConfig', 'testPicGoCLIUpload', 'picGoCLIConfigPath', 'picGoCLIAllowHTTP']) {
    $(`#${id}`).disabled = busy || state.picGoCLIChecking;
  }
	$('#loginPicGoCloud').disabled = busy;
	$('#logoutPicGoCloud').disabled = busy;
	$('#testPicGoCloud').disabled = busy || state.picGoCloudChecking;
	$('#testPicGo').disabled = !localPicGoEnabled;
  setPicGoWizardStep(state.picGoSetupStep);
}

function setPicGoCloudStatus(message = '', kind = '') {
	els.picGoCloudStatus.textContent = message;
	els.picGoCloudStatus.classList.toggle('success', kind === 'success');
	els.picGoCloudStatus.classList.toggle('error', kind === 'error');
}

function applyPicGoCloudStatus(status) {
	state.picGoCloudConnectionReady = Boolean(status?.connected);
	state.picGoCloudHasToken = state.picGoCloudConnectionReady || state.picGoCloudHasToken;
	state.picGoCloudUser = String(status?.user || '');
	els.picGoCloudAccount.classList.toggle('hidden', !state.picGoCloudConnectionReady);
	els.picGoCloudUser.textContent = state.picGoCloudUser;
	$('#loginPicGoCloud').classList.toggle('hidden', state.picGoCloudConnectionReady);
	$('#testPicGoCloud').classList.toggle('hidden', !state.picGoCloudHasToken);
	$('#logoutPicGoCloud').classList.toggle('hidden', !state.picGoCloudHasToken);
	updatePicGoSettingsAvailability();
}

function setImageUploadSettingsStatus(message = '') {
  const status = $('#imageUploadSettingsStatus');
  status.textContent = message;
  status.classList.toggle('hidden', !message);
  status.classList.toggle('error', Boolean(message));
}

function setPicGoTestStatus(message = '', kind = '') {
  els.picGoTestStatus.textContent = message;
  els.picGoTestStatus.classList.toggle('success', kind === 'success');
  els.picGoTestStatus.classList.toggle('error', kind === 'error');
}

async function testPicGoCloudConnection({ quiet = false } = {}) {
  if (state.imageSettingsMutation || selectedImageUploadMode() !== 'picgo-cloud' || els.imageUploadSettingsDialog.classList.contains('hidden')) return false;
  const revision = state.imageSettingsRevision, run = ++state.picGoCloudDetectionRun;
  const current = () => imageSettingsResponseCurrent(revision) && run === state.picGoCloudDetectionRun;
  state.picGoCloudChecking = true;
  state.picGoCloudConnectionReady = false;
  updatePicGoSettingsAvailability();
	if (!quiet) setPicGoCloudStatus(t('picGoCloudChecking'));
	try {
		const status = await window.quilliteMarkdown.testPicGoCloud();
    if (!current()) return false;
    if (!status?.connected) throw new Error('PicGo Cloud is not connected');
		applyPicGoCloudStatus(status);
		setPicGoCloudStatus(t('picGoCloudConnected'), 'success');
		return true;
	} catch (error) {
    if (!current()) return false;
		console.warn('PicGo Cloud connection test failed', error);
		state.picGoCloudConnectionReady = false;
		applyPicGoCloudStatus({ connected: false });
		const authRequired = String(error?.message ?? error) === 'PICGO_CLOUD_AUTH_REQUIRED';
		setPicGoCloudStatus(t(authRequired ? 'picGoCloudAuthRequired' : 'picGoCloudConnectionFailed'), 'error');
		return false;
	} finally {
    if (current()) {
      state.picGoCloudChecking = false;
      updatePicGoSettingsAvailability();
    }
	}
}

async function loginPicGoCloud() {
  const revision = beginImageSettingsMutation('login');
  if (revision === null) return;
	setPicGoCloudStatus(t('picGoCloudSigningIn'));
	try {
		const status = await window.quilliteMarkdown.loginPicGoCloud();
		state.picGoCloudHasToken = true;
    if (imageSettingsResponseCurrent(revision)) {
      applyPicGoCloudStatus(status);
      setPicGoCloudStatus(t('picGoCloudConnected'), 'success');
    } else {
      applyPicGoCloudStatus({ connected: false });
    }
	} catch (error) {
		console.warn('PicGo Cloud sign-in failed', error);
    if (imageSettingsResponseCurrent(revision)) setPicGoCloudStatus(t('picGoCloudLoginFailed'), 'error');
	} finally {
    finishImageSettingsMutation();
	}
}

async function logoutPicGoCloud() {
  const revision = beginImageSettingsMutation('logout');
  if (revision === null) return;
	try {
		const settings = await window.quilliteMarkdown.logoutPicGoCloud();
		applyImageUploadSettings(settings);
		state.picGoCloudConnectionReady = false;
		applyPicGoCloudStatus({ connected: false });
    if (imageSettingsResponseCurrent(revision)) {
      document.querySelector(`input[name="imageUploadMode"][value="${state.imageUploadMode}"]`).checked = true;
      updatePicGoSettingsAvailability();
      setPicGoCloudStatus(t('picGoCloudLoggedOut'), 'success');
    }
	} catch (error) {
		console.warn('Unable to sign out of PicGo Cloud', error);
    if (imageSettingsResponseCurrent(revision)) setPicGoCloudStatus(t('imageUploadSettingsSaveFailed'), 'error');
  } finally {
    finishImageSettingsMutation();
	}
}

function openImageUploadSettings() {
  invalidateImageSettingsResponses();
  const revision = state.imageSettingsRevision;
  if (!els.imageDialog.classList.contains('hidden')) closeImageDialog();
  setImageUploadSettingsStatus();
  document.querySelector(`input[name="imageUploadMode"][value="${state.picGoCLIDraft ? 'picgo-cli' : state.imageUploadMode}"]`).checked = true;
  els.picGoServerURL.value = state.picGoServerURL;
  $('#picGoCLIPath').value = state.picGoCLIPath;
  $('#picGoCLIConfigPath').value = state.picGoCLIConfigPath || (state.imageUploadMode !== 'picgo-cli' ? state.picGoCLILoginConfigPath : '');
  $('#picGoCLIAllowHTTP').checked = state.picGoCLIAllowHTTP;
  $('#picGoCLIUploadStatus').textContent = state.picGoCLILastError ? picGoCLISetupError(state.picGoCLILastError) : '';
  if (!state.picGoCLILastError && !state.picGoCLIConfigPath && $('#picGoCLIConfigPath').value) $('#picGoCLIUploadStatus').textContent = t('picGoCLILoginRecovered');
  if (state.picGoCLIDraft) {
    $('#picGoCLIPath').value = state.picGoCLIDraft.cliPath;
    $('#picGoCLIConfigPath').value = state.picGoCLIDraft.cliConfigPath;
    $('#picGoCLIAllowHTTP').checked = state.picGoCLIDraft.cliAllowHttp === true;
    $('#picGoCLIUploadStatus').textContent = t('picGoCLIDraftRestored');
  }
  $('#picGoCLIStatus').textContent = '';
  $('#picGoCLIAdvanced').open = false;
  $('#picGoPrepareProgress').classList.add('hidden');
  els.picGoSecret.value = '';
  els.clearPicGoSecret.checked = false;
  els.clearPicGoSecretRow.classList.toggle('hidden', !state.picGoHasSecret);
  els.picGoAdvancedSettings.open = false;
  state.picGoConnectionReady = false;
	state.picGoCloudConnectionReady = false;
	applyPicGoCloudStatus({ connected: false });
	setPicGoCloudStatus();
  setPicGoWizardStep(state.imageUploadMode === 'picgo' ? 2 : 1);
  setPicGoTestStatus();
  updatePicGoSettingsAvailability();
  els.imageUploadSettingsDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => {
    if (!imageSettingsResponseCurrent(revision)) return;
    document.querySelector('input[name="imageUploadMode"]:checked')?.focus();
    if (selectedImageUploadMode() === 'picgo') testPicGoConnection({ automatic: true });
    if (selectedImageUploadMode() === 'picgo-cli') testPicGoCLIConnection();
		if (selectedImageUploadMode() === 'picgo-cloud' && state.picGoCloudHasToken) testPicGoCloudConnection({ quiet: true });
  });
}

function closeImageUploadSettings() {
  if (els.imageUploadSettingsDialog.classList.contains('hidden')) return;
  invalidateImageSettingsResponses();
  els.imageUploadSettingsDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  $('#moreButton').focus();
}

async function testPicGoConnection() {
  const button = $('#testPicGo');
  const run = ++state.picGoDetectionRun;
  state.picGoConnectionReady = false;
  setPicGoWizardStep(2);
  updatePicGoSettingsAvailability();
  button.disabled = true;
  setPicGoTestStatus(t('picGoTesting'));
  try {
    await window.quilliteMarkdown.testPicGo(currentImageUploadSettingsInput());
    if (run !== state.picGoDetectionRun) return false;
    state.picGoConnectionReady = true;
    setPicGoWizardStep(3);
    updatePicGoSettingsAvailability();
    setPicGoTestStatus(t('picGoConnected'), 'success');
    return true;
  } catch (error) {
    if (run !== state.picGoDetectionRun) return false;
    console.warn('PicGo connection test failed', error);
    state.picGoConnectionReady = false;
    setPicGoWizardStep(2);
    updatePicGoSettingsAvailability();
    setPicGoTestStatus(t('picGoConnectionFailed'), 'error');
    return false;
  } finally {
    if (run === state.picGoDetectionRun) button.disabled = selectedImageUploadMode() !== 'picgo';
  }
}

function renderPicGoPrepareProgress(progress, startedAt) {
  const model = picGoPrepareProgressModel(progress);
  const panel = $('#picGoPrepareProgress'), bar = $('#picGoPrepareBar');
  panel.classList.remove('hidden');
  panel.classList.toggle('is-complete', model.phase === 'complete');
  panel.classList.toggle('is-failed', model.phase === 'failed');
  panel.setAttribute('aria-busy', String(model.active));
  const title = t(model.title);
  if ($('#picGoPrepareTitle').textContent !== title) $('#picGoPrepareTitle').textContent = title;
  $('#picGoPreparePercent').textContent = model.percent === null ? '' : `${model.percent}%`;
  if (model.percent === null && model.active) bar.removeAttribute('value');
  else bar.value = model.percent || 0;
  $('#picGoPrepareElapsed').textContent = t('picGoPrepareElapsed').replace('{seconds}', Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
  let detail = t('picGoPrepareWorkHint');
  if (model.phase === 'starting') detail = t('picGoPrepareDownloadHint');
  if (model.phase === 'downloading') detail = `${picGoPrepareBytes(model.done)}${model.total > 0 ? ` / ${picGoPrepareBytes(model.total)}` : ''} · ${t('picGoPrepareDownloadHint')}`;
  if (model.phase === 'installing') detail = t('picGoPrepareInstallHint');
  if (model.phase === 'complete') detail = t('picGoPrepareDoneHint');
  if (model.phase === 'failed') detail = t('picGoPrepareFailedHint');
  $('#picGoPrepareDetail').textContent = detail;
  panel.querySelectorAll('[data-prepare-step]').forEach(item => {
    const step = Number(item.dataset.prepareStep), complete = model.step > step;
    item.classList.toggle('active', model.active && step === model.step);
    item.classList.toggle('complete', complete);
    item.querySelector('b').textContent = complete ? '✓' : String(step + 1);
    if (model.active && step === model.step) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
}

async function preparePicGoCLIComponent() {
  if (state.imageSettingsMutation || selectedImageUploadMode() !== 'picgo-cli' || els.imageUploadSettingsDialog.classList.contains('hidden')) return;
  if (!window.confirm(t('picGoCLIPrepareConfirm'))) return;
  invalidateImageSettingsResponses();
  const revision = beginImageSettingsMutation('prepare-cli');
  if (revision === null) return;
  const operationId = `picgo-prepare-${Date.now()}-${state.picGoCLIRun}`;
  const startedAt = Date.now();
  const current = () => imageSettingsResponseCurrent(revision) && selectedImageUploadMode() === 'picgo-cli';
  let progress = { phase: 'starting' };
  $('#picGoCLIStatus').textContent = '';
  $('#picGoCLIAdvanced').open = false;
  renderPicGoPrepareProgress(progress, startedAt);
  let unsubscribe = () => {};
  const timer = setInterval(() => { if (current()) renderPicGoPrepareProgress(progress, startedAt); }, 1000);
  try {
    unsubscribe = window.quilliteMarkdown.onPicGoPrepareProgress(event => {
      if (!current() || event?.operationId !== operationId) return;
      if (['complete', 'failed'].includes(progress.phase)) return;
      progress = event;
      renderPicGoPrepareProgress(progress, startedAt);
    });
    const path = await window.quilliteMarkdown.preparePicGoCLI(true, operationId);
    if (!imageSettingsResponseCurrent(revision) || selectedImageUploadMode() !== 'picgo-cli') return;
    $('#picGoCLIPath').value = path;
    $('#picGoCLIAllowHTTP').checked = false;
    state.picGoCLIReady = false;
    renderPicGoPrepareProgress({ phase: 'complete' }, startedAt);
    $('#picGoCLIStatus').textContent = t('picGoCLIPrepared');
  } catch (error) {
    if (imageSettingsResponseCurrent(revision)) {
      renderPicGoPrepareProgress({ phase: 'failed' }, startedAt);
      const code = String(error?.message || error);
      $('#picGoCLIStatus').textContent = t(code.includes('PICGO_PREPARE_INTEGRITY') ? 'picGoCLIPrepareIntegrity' : code.includes('PICGO_PREPARE_PLATFORM') ? 'picGoCLIPreparePlatform' : 'picGoCLIPrepareFailed');
    }
  } finally {
    clearInterval(timer);
    unsubscribe();
    finishImageSettingsMutation();
  }
}

async function testPicGoCLIConnection() {
  if (state.imageSettingsMutation || selectedImageUploadMode() !== 'picgo-cli' || els.imageUploadSettingsDialog.classList.contains('hidden')) return false;
  $('#picGoPrepareProgress')?.classList.add('hidden');
  const revision = state.imageSettingsRevision, run = ++state.picGoCLIRun;
  const current = () => imageSettingsResponseCurrent(revision) && run === state.picGoCLIRun;
  state.picGoCLIReady = false;
  state.picGoCLIChecking = true;
  const uploadStatus = $('#picGoCLIUploadStatus');
  if (uploadStatus) { uploadStatus.textContent = ''; uploadStatus.classList.remove('is-success'); }
  $('#picGoCLIStatus').textContent = t('picGoCLIChecking');
  updatePicGoSettingsAvailability();
  try {
    const version = await window.quilliteMarkdown.testPicGoCLI($('#picGoCLIPath').value.trim());
    if (!current()) return false;
    state.picGoCLIReady = false;
    $('#picGoCLIStatus').textContent = t('picGoCLIReady').replace('{version}', version);
    return true;
  } catch (error) {
    if (current()) $('#picGoCLIStatus').textContent = picGoCLISetupError(error);
    return false;
  } finally {
    if (current()) { state.picGoCLIChecking = false; updatePicGoSettingsAvailability(); }
  }
}

function picGoCLISetupError(error) {
  const code = String(error?.message || error || '');
  if (code.includes('PICGO_CLI_DRAFT_INVALID')) return t('picGoCLIDraftInvalid');
  if (code.includes('PICGO_CLI_AUTH_CHECK_FAILED')) return t('picGoCLIAuthCheckFailed');
  if (code.includes('PICGO_CLI_LOGIN_TIMEOUT')) return t('picGoCLILoginTimeout');
  if (code.includes('PICGO_CLI_LOGIN_CANCELLED')) return t('picGoCLILoginCancelled');
  if (code.includes('PICGO_CLI_HTTP_NOT_ALLOWED')) return t('picGoCLIHTTPBlocked');
  if (code.includes('PICGO_CLI_OUTPUT_INVALID')) return t('picGoCLIOutputInvalid');
  if (code.includes('PICGO_CLI_AUTH_REQUIRED')) return t('picGoCLIAuthRequired');
  if (code.includes('PICGO_CLI_CONFIG_INVALID')) return t('picGoCLIConfigInvalid');
  if (code.includes('PICGO_CLI_QUOTA')) return t('picGoCLIQuota');
  if (code.includes('PICGO_CLI_TEST_REQUIRED')) return t('picGoCLITestRequired');
  if (/PICGO_CLI_COMPONENT_OUTDATED/.test(code)) return t('picGoCLIComponentOutdated');
  if (/PICGO_CLI_(NOT_FOUND|NODE_MISSING|PATH_INVALID)/.test(code)) return t('picGoCLIFailed');
  return t('picGoCLIUploadFailed');
}

function cliUploadPhaseText(phase, startedAt) {
  const key = ({queued:'cliUploadQueued',preparing:'imageUploadPreparing',starting:'cliUploadStarting',uploading:'cliUploadRunning',finalizing:'cliUploadFinishing'})[phase] || 'cliUploadRunning';
  return `${t(key)} · ${t('picGoPrepareElapsed').replace('{seconds}', String(Math.max(0, Math.floor((Date.now() - startedAt) / 1000))))}`;
}

async function configurePicGoCLIHosting(action) {
  if (state.imageSettingsMutation || selectedImageUploadMode() !== 'picgo-cli' || els.imageUploadSettingsDialog.classList.contains('hidden')) return;
  const login = action === 'login' || action === 'reauthorize';
  if (login && !window.confirm(t(action === 'reauthorize' ? 'picGoCLIReauthorizeConfirm' : 'picGoCLILoginConfirm'))) return;
  if (action === 'test' && !window.confirm(t('picGoCLIUploadConfirm'))) return;
  invalidateImageSettingsResponses();
  const revision = beginImageSettingsMutation(`cli-${action}`);
  if (revision === null) return;
  const current = () => imageSettingsResponseCurrent(revision) && selectedImageUploadMode() === 'picgo-cli';
  let enableConfirmed = false;
  let unsubscribe = () => {};
  let progressTimer;
  const status = $('#picGoCLIUploadStatus');
  status.textContent = login ? t('picGoCLICheckingLogin') : action === 'test' ? t('picGoCLIUploadTesting') : '';
  try {
    const path = $('#picGoCLIPath').value.trim();
    if (action === 'test') {
      const operationId = `picgo-test-${Date.now()}-${state.picGoCLIRun}`, startedAt = Date.now();
      let phase = 'preparing';
      const refresh = () => { if (current()) status.textContent = cliUploadPhaseText(phase, startedAt); };
      const offProgress = window.quilliteMarkdown.onImageUploadProgress(event => {
        if (!current() || event?.operationId !== operationId || !['queued','preparing','starting','uploading','finalizing'].includes(event.phase)) return;
        phase = event.phase; refresh();
      });
      unsubscribe = () => { clearInterval(progressTimer); offProgress(); unsubscribe = () => {}; };
      state.picGoCLIUploadCleanup = () => unsubscribe();
      refresh(); progressTimer = setInterval(refresh, 1000);
      await window.quilliteMarkdown.testPicGoCLIUpload(path, $('#picGoCLIConfigPath').value.trim(), true, $('#picGoCLIAllowHTTP').checked, operationId);
      clearInterval(progressTimer); unsubscribe(); unsubscribe = () => {};
      if (current()) {
        state.picGoCLIReady = true;
        state.picGoCLILastError = '';
        if ($('#picGoCLIStatus')) $('#picGoCLIStatus').textContent = '';
        status.textContent = t('picGoCLIUploadReady');
        status.classList.add('is-success');
        enableConfirmed = await confirmPicGoCLIEnable();
      }
    } else {
      const operationId = login ? `picgo-login-${Date.now()}-${state.picGoCLIRun}` : '';
      if (login) {
        state.picGoCLILoginOperation = operationId;
        unsubscribe = window.quilliteMarkdown.onPicGoCLILoginProgress(event => {
          if (!current() || event?.operationId !== operationId || state.picGoCLILoginOperation !== operationId) return;
          if (!['waiting','checking','complete'].includes(event.phase)) return;
          if (event.configPath) {
            state.picGoCLILoginConfigPath = event.configPath;
            $('#picGoCLIConfigPath').value = event.configPath;
            $('#picGoCLIAllowHTTP').checked = false;
          }
          status.textContent = t(event.phase === 'waiting' ? 'picGoCLILoggingIn' : event.phase === 'checking' ? 'picGoCLICheckingLogin' : 'picGoCLILoggedIn');
        });
      }
      const config = login
        ? await window.quilliteMarkdown.loginPicGoCLI(path, true, operationId, action === 'reauthorize')
        : await window.quilliteMarkdown.selectPicGoCLIConfig();
      if (current() && config) {
        if (login) state.picGoCLILoginConfigPath = config;
        $('#picGoCLIConfigPath').value = config;
        $('#picGoCLIAllowHTTP').checked = false;
        status.textContent = login ? t('picGoCLILoggedIn') : t('picGoCLIUploadTestHint');
      }
    }
  } catch (error) {
    if (current()) status.textContent = picGoCLISetupError(error);
  } finally {
    clearInterval(progressTimer);
    unsubscribe();
    state.picGoCLIUploadCleanup = null;
    if (login) state.picGoCLILoginOperation = '';
    finishImageSettingsMutation();
  }
  // Release the verification mutation before saving and recheck the dialog
  // session, so an old confirmation cannot save a new settings draft.
  if (enableConfirmed && current() && state.picGoCLIReady) await saveImageUploadSettings(true);
}

function confirmPicGoCLIEnable() {
  const dialog = $('#picGoCLIEnableDialog');
  dialog.returnValue = 'cancel';
  return new Promise(resolve => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
    dialog.showModal();
  });
}

async function saveImageUploadSettings(enableCLI = false) {
  if (state.imageSettingsMutation || els.imageUploadSettingsDialog.classList.contains('hidden')) return;
  setImageUploadSettingsStatus();
	if (selectedImageUploadMode() === 'picgo-cli' && enableCLI && !state.picGoCLIReady) {
    $('#picGoCLIUploadStatus').textContent = t('picGoCLIUploadTestHint');
    return;
  }
	if (selectedImageUploadMode() === 'picgo-cloud' && !state.picGoCloudConnectionReady) {
		if (!state.picGoCloudHasToken) await loginPicGoCloud();
		else await testPicGoCloudConnection();
		return;
	}
  if (selectedImageUploadMode() === 'picgo' && !state.picGoConnectionReady) {
    await testPicGoConnection();
    return;
  }
  const input = currentImageUploadSettingsInput();
  const draftOnly = input.mode === 'picgo-cli' && !enableCLI;
  const revision = beginImageSettingsMutation('save');
  if (revision === null) return;
  try {
    if (draftOnly) {
      const draft = await window.quilliteMarkdown.savePicGoCLIDraft({cliPath:input.cliPath,cliConfigPath:input.cliConfigPath,cliAllowHttp:input.cliAllowHttp});
      state.picGoCLIDraft = draft;
      if (imageSettingsResponseCurrent(revision)) { closeImageUploadSettings(); showToast(t('picGoCLIDraftSaved'), 'success'); }
      return;
    }
    const settings = await window.quilliteMarkdown.setImageUploadSettings(input);
    applyImageUploadSettings(settings);
    if (imageSettingsResponseCurrent(revision)) {
      closeImageUploadSettings();
      showToast(t('imageUploadSettingsSaved'), 'success');
    }
  } catch (error) {
    console.warn('Unable to save image upload settings', error);
    if (imageSettingsResponseCurrent(revision)) {
      if (selectedImageUploadMode() === 'picgo-cli') {
        state.picGoCLIReady = false;
        $('#picGoCLIUploadStatus').classList.remove('is-success');
        const message = draftOnly && !String(error?.message || error).includes('PICGO_CLI_DRAFT_INVALID') ? t('picGoCLIDraftSaveFailed') : picGoCLISetupError(error);
        $('#picGoCLIUploadStatus').textContent = message;
        setImageUploadSettingsStatus(message);
      } else setImageUploadSettingsStatus(t('imageUploadSettingsSaveFailed'));
    }
  } finally {
    finishImageSettingsMutation();
  }
}

async function uploadedOrLocalImagePath(localPath, target) {
	if (!['picgo-cloud', 'picgo', 'picgo-cli'].includes(target.mode)) return { path: localPath, uploaded: false, fallback: false };
  const uploadRun = beginImageUploadProgress(target.mode);
  const operationId = state.imageUploadOperationId;
  let succeeded = false;
  try {
		const uploadedPath = target.mode === 'picgo-cloud'
			? await window.quilliteMarkdown.uploadImageToPicGoCloud(target.resourcePath || target.path, localPath, operationId)
			: target.mode === 'picgo-cli'
        ? await window.quilliteMarkdown.uploadImageToPicGoCLI(target.resourcePath || target.path, localPath, operationId)
        : await window.quilliteMarkdown.uploadImageToPicGo(target.resourcePath || target.path, localPath, operationId);
    succeeded = true;
    return { path: uploadedPath, uploaded: true, fallback: false };
  } catch (error) {
    console.warn('PicGo upload failed; using the local asset instead', error);
    const cliError = target.mode === 'picgo-cli' ? (String(error?.message || error).match(/PICGO_CLI_[A-Z_]+/)?.[0] || 'PICGO_CLI_FAILED') : '';
    if (cliError) state.picGoCLILastError = cliError;
    return { path: localPath, uploaded: false, fallback: true, cliError };
  } finally {
    finishImageUploadProgress(uploadRun, succeeded);
  }
}

function beginImageUploadProgress(mode) {
  const run = ++state.imageUploadRun;
  state.imageUploadOperationId = crypto.randomUUID();
  state.imageUploadProgressMode = mode;
  state.imageUploadStartedAt = Date.now();
  state.imageUploadPhase = 'preparing';
  clearInterval(beginImageUploadProgress.elapsedTimer);
  clearTimeout(beginImageUploadProgress.hideTimer);
  els.imageUploadProgressTitle.textContent = t('imageUploadingTitle');
  els.imageUploadProgressDetail.textContent = t('imageUploadPreparing');
  els.imageUploadProgressPercent.textContent = '0%';
  els.imageUploadProgressBar.style.width = '0%';
  els.imageUploadProgress.classList.add('is-indeterminate');
  els.imageUploadProgress.classList.remove('hidden');
  if (mode === 'picgo-cli') {
    els.imageUploadProgressPercent.textContent = '';
    beginImageUploadProgress.elapsedTimer = setInterval(() => {
      if (run === state.imageUploadRun && state.imageUploadOperationId) els.imageUploadProgressDetail.textContent = cliUploadPhaseText(state.imageUploadPhase, state.imageUploadStartedAt);
    }, 1000);
  }
  return run;
}

function updateImageUploadProgress(progress) {
  if (!state.imageUploadOperationId || progress?.operationId !== state.imageUploadOperationId || els.imageUploadProgress.classList.contains('hidden')) return;
  const phase = String(progress?.phase || 'uploading');
  const done = Math.max(0, Number(progress?.done) || 0);
  const total = Math.max(0, Number(progress?.total) || 0);
  if (state.imageUploadProgressMode === 'picgo-cli' && ['queued','preparing','starting','uploading','finalizing'].includes(phase)) {
    state.imageUploadPhase = phase;
    els.imageUploadProgress.classList.add('is-indeterminate');
    els.imageUploadProgressPercent.textContent = '';
    els.imageUploadProgressDetail.textContent = cliUploadPhaseText(phase, state.imageUploadStartedAt);
    return;
  }
  if (phase === 'preparing') {
    els.imageUploadProgress.classList.add('is-indeterminate');
    els.imageUploadProgressDetail.textContent = t('imageUploadPreparing');
    return;
  }
  if (phase === 'failed') return;
  const percent = phase === 'complete' ? 100 : (total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0);
  els.imageUploadProgress.classList.toggle('is-indeterminate', total <= 0 && phase !== 'complete');
  els.imageUploadProgressPercent.textContent = `${percent}%`;
  els.imageUploadProgressBar.style.width = `${percent}%`;
  const finalizing = phase === 'complete' || (total > 0 && done >= total);
  els.imageUploadProgressDetail.textContent = phase === 'complete'
    ? t('imageUploadComplete')
    : (finalizing
        ? t('imageUploadFinalizing')
        : t(state.imageUploadProgressMode === 'picgo-cloud' ? 'imageUploadingCloud' : 'imageUploadingLocalPicGo'));
}

function finishImageUploadProgress(run, succeeded) {
  if (run !== state.imageUploadRun) return;
  clearInterval(beginImageUploadProgress.elapsedTimer);
  state.imageUploadOperationId = '';
  if (succeeded) {
    els.imageUploadProgress.classList.remove('is-indeterminate');
    els.imageUploadProgressPercent.textContent = '100%';
    els.imageUploadProgressBar.style.width = '100%';
    els.imageUploadProgressDetail.textContent = t('imageUploadComplete');
  }
  beginImageUploadProgress.hideTimer = setTimeout(() => {
    if (run === state.imageUploadRun) els.imageUploadProgress.classList.add('hidden');
  }, succeeded ? 360 : 120);
}

function showImportedImageResult(result) {
  if (/^data:image\//i.test(result.path)) showToast(t('imageEmbedded'), 'success');
  else if (result.uploaded) showToast(t('imageUploaded'), 'success');
  else if (result.fallback) showToast(result.cliError ? t('picGoCLIUploadUnconfirmed') + (!['PICGO_CLI_FAILED','PICGO_CLI_TIMEOUT'].includes(result.cliError) ? ` ${picGoCLISetupError(result.cliError)}` : '') : t('picGoUploadFailedFallback'), 'warning');
  else showToast(t('imageImported'), 'success');
}

function openImageDialog() {
  if (!state.currentFile || !state.editing || !codeEditor || codeEditor.state.readOnly) return;
  releaseImageInsertion(state.imageDialogTarget);
  state.imageDialogTarget = captureImageInsertion();
  els.imageUrl.value = '';
  els.imageWidth.value = String(preferredImageWidth());
  updateImageWidthLabel();
  const selection = codeEditor.state.selection.main;
  els.imageAltInput.value = codeEditor.state.doc.sliceString(selection.from, selection.to) || '';
  els.imageDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  // Focus before returning control, so a later click on the caption stays put.
  els.imageUrl.focus();
}

function closeImageDialog() {
  releaseImageInsertion(state.imageDialogTarget);
  state.imageDialogTarget = null;
  if (els.imageDialog.classList.contains('hidden')) return;
  els.imageDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  focusCodeEditor();
}

function insertImage() {
  openImageDialog();
}

function preferredImageWidth() {
  const stored = Number(localStorage.getItem('imageWidth') || 100);
  return Math.max(10, Math.min(100, Math.round(stored / 5) * 5));
}

function updateImageWidthLabel() {
  const width = Math.max(10, Math.min(100, Number(els.imageWidth.value) || 100));
  els.imageWidthValue.textContent = `${width}%`;
  localStorage.setItem('imageWidth', String(width));
  return width;
}

function imageMarkdown(imagePath, description, width = preferredImageWidth()) {
  const safeDescription = String(description || t('imageAlt')).trim();
  const normalizedWidth = Math.max(10, Math.min(100, Number(width) || 100));
  if (normalizedWidth < 100) {
    return `<img src="${escapeHtml(imagePath)}" alt="${escapeHtml(safeDescription)}" width="${normalizedWidth}%">`;
  }
  const markdownDescription = safeDescription.replaceAll('[', '\\[').replaceAll(']', '\\]');
  const markdownPath = /[\s()]/.test(imagePath) ? `<${imagePath.replaceAll('>', '%3E')}>` : imagePath;
  return `![${markdownDescription}](${markdownPath})`;
}

function captureImageInsertion(view = codeEditor) {
  if (!state.editing || !state.currentFile?.path || !codeEditor || codeEditor.state.readOnly) return null;
  const owner = resolveEditableOwner(view);
  if (!owner || owner.view !== codeEditor) return null;
  const target = createImageInsertionTarget(codeEditor, state.documentSession, state.currentFile.path, owner);
  target.resourcePath = state.currentFile.resourcePath || state.currentFile.path;
  target.width = preferredImageWidth();
  target.mode = state.imageUploadMode;
  state.imageInsertionTargets.add(target);
  return target;
}

function releaseImageInsertion(target) {
  if (target) state.imageInsertionTargets.delete(target);
}

function imageInsertionCurrent(target, notify = false) {
  const current = imageInsertionTargetCurrent(target, codeEditor, state.documentSession, state.currentFile?.path, state.editing);
  if (!current && notify && !target?.dismissed && target?.session === state.documentSession && target.path === state.currentFile?.path && state.editing) showToast(t('imageInsertionChanged'), 'warning');
  return current;
}

function cancelImageInsertions() {
  clearInterval(beginImageUploadProgress.elapsedTimer);
  for (const target of state.imageInsertionTargets) { target.cancelled = true; target.dismissed = true; }
  state.imageInsertionTargets.clear();
  state.imageDialogTarget = null;
  state.imageUploadRun += 1;
  state.imageUploadOperationId = '';
  els.imageUploadProgress.classList.add('hidden');
}

function closeLocalVideoChoice() {
  const dialog = $('#localVideoChoice');
  if (dialog.open) dialog.close('cancel');
  closeVideoInsertDialog();
}

const LOCAL_VIDEO_FILE_PATTERN = /\.(?:mp4|webm)$/i;
function canPlayLocalVideo(doc = state.currentFile) {
  return Boolean(doc?.path && /\.(?:md|markdown|mdown|mkd)$/i.test(doc.path)
    && !doc.bundleKind && !doc.blockRemoteImages && !doc.referenceKind);
}

function canInsertLocalVideo() {
  return state.editing && !state.currentFile?.readOnly && canPlayLocalVideo();
}

function askLocalVideoReference(file) {
  const dialog = $('#localVideoChoice');
  if (dialog.open) return Promise.resolve('cancel');
  $('#localVideoChoiceFile').textContent = describeVideoInsertFile(file);
  dialog.returnValue = 'cancel';
  return new Promise(resolve => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue), {once: true});
    dialog.showModal();
  });
}

let selectingLocalVideo = false;
let videoInsertTarget = null;
let videoInsertSource = 'local';
let videoInsertFile = null;
let videoInsertPending = null;

function describeVideoInsertFile(file) {
  const bytes = Math.max(0, Number(file.size) || 0);
  const size = bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MiB` : `${Math.ceil(bytes / 1024)} KiB`;
  return `${file.name} · ${size}`;
}

function normalVideoInsertionRange(target) {
  const tree = editorSyntaxTree?.(codeEditor.state);
  for (const at of [target.from, Math.max(target.from, target.to - 1)]) {
    for (let node = tree?.resolveInner(at, 1); node; node = node.parent) {
      if (/^(?:FencedCode|CodeBlock|Table|HTMLBlock|Blockquote|BulletList|OrderedList)$/.test(node.name)) return false;
    }
  }
  return true;
}

function captureVideoInsertion() {
  if (!canInsertLocalVideo()) { showToast(t('localVideoDocumentOnly'), 'warning'); return null; }
  const target = captureImageInsertion();
  if (target && !normalVideoInsertionRange(target)) {
    releaseImageInsertion(target);
    showToast(t('localVideoParagraphOnly'), 'warning');
    return null;
  }
  return target;
}

function closeVideoInsertDialog(keepTarget = false) {
  const dialog = $('#videoInsertDialog');
  if (!keepTarget) releaseImageInsertion(videoInsertTarget);
  videoInsertTarget = null;
  videoInsertFile = null;
  videoInsertPending = null;
  $('#pickLocalVideo').classList.remove('dragging');
  $('#networkVideoUrl').value = '';
  if (dialog.open) dialog.close();
}

function setVideoLocalError(error = '') {
  const message = $('#videoLocalError');
  message.textContent = error;
  message.hidden = !error;
}

function setNetworkVideoError(error = '') {
  const input = $('#networkVideoUrl'), message = $('#networkVideoError');
  message.textContent = error;
  message.hidden = !error;
  if (error) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function updateVideoInsertActions() {
  const pick = $('#pickLocalVideo'), action = $('#videoLocalAction'), selected = $('#videoLocalSelected');
  pick.disabled = Boolean(videoInsertPending);
  pick.setAttribute('aria-busy', String(pick.disabled));
  pick.classList.toggle('has-file', Boolean(videoInsertFile));
  action.dataset.i18n = pick.disabled ? 'videoPickingLocal' : videoInsertFile ? 'videoReplaceLocal' : 'videoPickLocal';
  action.textContent = t(action.dataset.i18n);
  $('#videoLocalFormats').hidden = Boolean(videoInsertFile);
  selected.hidden = !videoInsertFile;
  selected.textContent = videoInsertFile ? describeVideoInsertFile(videoInsertFile) : '';
  $('#confirmVideoInsert').disabled = videoInsertSource === 'local'
    ? !videoInsertFile || Boolean(videoInsertPending)
    : !networkVideoMarkup($('#networkVideoUrl').value);
}

function setVideoInsertSource(source, focusTab = false) {
  videoInsertSource = source;
  for (const [name, tabId, panelId] of [['local', 'videoLocalTab', 'videoLocalPanel'], ['network', 'videoNetworkTab', 'videoNetworkPanel']]) {
    const tab = $('#' + tabId);
    const active = name === source;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    $('#' + panelId).hidden = !active;
    if (active && focusTab) tab.focus();
  }
  updateVideoInsertActions();
}

async function chooseVideoInsertFile(path = '') {
  const dialog = $('#videoInsertDialog');
  const target = videoInsertTarget;
  if (!dialog.open || !target || videoInsertPending || !imageInsertionCurrent(target)) return;
  if (path && !LOCAL_VIDEO_FILE_PATTERN.test(path)) {
    setVideoInsertSource('local');
    setVideoLocalError(t('videoLocalInvalid'));
    return;
  }
  const request = {};
  videoInsertPending = request;
  setVideoLocalError();
  updateVideoInsertActions();
  const current = () => videoInsertPending === request && dialog.open && imageInsertionCurrent(target);
  try {
    const bridge = window.quilliteMarkdown;
    const file = await (path ? bridge.describeDroppedLocalVideo(target.path, path) : bridge.selectLocalVideo(target.path));
    if (file?.reference && current()) {
      if (!localVideoMarkup(file.reference)) throw new Error('LOCAL_VIDEO_UNSUPPORTED_FORMAT');
      videoInsertFile = file;
    }
  } catch (error) {
    if (current()) setVideoLocalError(t(String(error?.message || error).includes('LOCAL_VIDEO_UNSUPPORTED_FORMAT')
      ? 'videoLocalInvalid' : 'localVideoInsertFailed'));
  } finally {
    if (videoInsertPending === request) {
      videoInsertPending = null;
      updateVideoInsertActions();
      if (dialog.open && videoInsertSource === 'local' && document.activeElement === document.body) $('#pickLocalVideo').focus();
    }
  }
}

function openVideoInsertDialog() {
  const dialog = $('#videoInsertDialog');
  if (selectingLocalVideo || dialog.open || $('#localVideoChoice').open) return;
  videoInsertTarget = captureVideoInsertion();
  if (!videoInsertTarget) return;
  setVideoLocalError();
  setNetworkVideoError();
  $('#networkVideoUrl').value = '';
  setVideoInsertSource('local');
  dialog.showModal();
}

function commitVideoMarkup(target, block) {
  if (!imageInsertionCurrent(target)) return false;
  if (!normalVideoInsertionRange(target)) { showToast(t('localVideoParagraphOnly'), 'warning'); return false; }
  const before = codeEditor.state.doc.sliceString(Math.max(0, target.from - 2), target.from);
  const after = codeEditor.state.doc.sliceString(target.to, Math.min(codeEditor.state.doc.length, target.to + 2));
  const prefix = target.from === 0 || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
  const suffix = after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n';
  const insert = prefix + block + suffix;
  releaseImageInsertion(target);
  codeEditor.dispatch({changes: {from: target.from, to: target.to, insert},
    selection: {anchor: target.from + insert.length}, annotations: isolateHistory.of('full'), userEvent: 'input.video', scrollIntoView: true});
  focusCodeEditor();
  return true;
}

async function insertLocalVideo(droppedPath = '', target = null, selectedFile = null) {
  if (selectingLocalVideo) { releaseImageInsertion(target); return; }
  target ||= captureVideoInsertion();
  if (!target || !imageInsertionCurrent(target)) { releaseImageInsertion(target); return; }
  selectingLocalVideo = true;
  try {
    const bridge = window.quilliteMarkdown;
    const file = selectedFile || await bridge.describeDroppedLocalVideo(target.path, droppedPath);
    if (!file?.reference || !imageInsertionCurrent(target)) return;
    let reference = file.reference;
    if (file.external) {
      const action = await askLocalVideoReference(file);
      if (!imageInsertionCurrent(target) || !['copy', 'reference'].includes(action)) return;
      if (action === 'copy') {
        reference = await bridge.copyLocalVideoToAssets(target.path, reference);
        if (!imageInsertionCurrent(target)) return;
      }
    }
    const block = localVideoMarkup(reference);
    if (!block) throw new Error('LOCAL_VIDEO_TYPE');
    commitVideoMarkup(target, block);
  } catch {
    if (imageInsertionCurrent(target)) showToast(t('localVideoInsertFailed'), 'error');
  } finally {
    selectingLocalVideo = false;
    releaseImageInsertion(target);
  }
}

function insertImageReference(imagePath, description, width = preferredImageWidth(), target = null) {
  const markdown = imageMarkdown(imagePath, description, width);
  return insertImageMarkup(markdown, target, /^data:image\//i.test(imagePath));
}

function insertImageMarkup(markdown, target, embedded) {
  if (!imageInsertionCurrent(target, true)) return false;
  const content = editorContent();
  if (embedded && new TextEncoder().encode(content).length + new TextEncoder().encode(markdown).length > 64 * 1024 * 1024) { showToast(t('portableTooLarge'), 'warning'); return false; }
  const selection = codeEditor.state.selection.main;
  const ownsCaret = codeEditor.hasFocus && selection.from === target.from && selection.to === target.to && !document.body.classList.contains('dialog-open');
  const insertionState = codeEditor.state.update({selection: {anchor: target.from, head: target.to}}).state;
  const edit = replaceLiveSelections(insertionState, separateImageFromTable(content, target.from, markdown));
  releaseImageInsertion(target);
  codeEditor.dispatch({changes: edit.changes, ...(ownsCaret ? {selection: edit.selection} : {}),
    annotations: isolateHistory.of('full'), userEvent: 'input.image', scrollIntoView: ownsCaret});
  if (ownsCaret) codeEditor.focus();
  return true;
}

// Process one file at a time; keep one mapped bookmark and one undo step.
// Inline separators also work inside a table cell without splitting its row.
async function insertImageBatch(inputs, target, prepare) {
  if (!inputs?.length) return;
  if (inputs.length > 32) { showToast(t('imageBatchLimit'), 'warning'); return; }
  const parts = [];
  let embedded = false, fallback = false, embeddedBytes = 0, failure;
  for (const input of inputs) {
    if (!imageInsertionCurrent(target, true)) return;
    try {
      const {path, description} = await prepare(input);
      if (!imageInsertionCurrent(target, true)) return;
      if (!path) throw new Error('Image import returned no path');
      const result = await uploadedOrLocalImagePath(path, target);
      if (!imageInsertionCurrent(target, true)) return;
      if (inputs.length === 1) {
        if (insertImageReference(result.path, description, target.width, target)) showImportedImageResult(result);
        return;
      }
      if (/^data:image\//i.test(result.path)) {
        embedded = true;
        embeddedBytes += result.path.length;
        if (embeddedBytes > 64 * 1024 * 1024) throw new Error('IMAGE_BATCH_SIZE');
      }
      parts.push(imageMarkdown(result.path, description, target.width));
      fallback ||= result.fallback;
    } catch (error) { failure = error; break; }
  }
  if (!imageInsertionCurrent(target, true)) return;
  if (!parts.length && failure) throw failure;
  if (!insertImageMarkup(parts.join(' '), target, embedded)) return;
  showToast(t('imageBatchResult', {done: parts.length, total: inputs.length}) + (fallback ? ' '+t('imageBatchFallback') : ''), failure || fallback ? 'warning' : 'success');
}

async function insertLocalImage() {
  const target = state.imageDialogTarget;
  if (!imageInsertionCurrent(target, true)) return;
  const description = els.imageAltInput.value.trim() || target.selected || t('imageAlt');
  target.width = updateImageWidthLabel();
  state.imageDialogTarget = null; // Transfer the bookmark to the pending file operation.
  closeImageDialog();
  try {
    const path = target.resourcePath || target.path;
    const files = await window.quilliteMarkdown.chooseImageFiles(path);
    await insertImageBatch(files, target, async source => ({
      path: await window.quilliteMarkdown.importImage(path, source),
      description: description === t('imageAlt') && files.length > 1 ? imageDescriptionFromName(source.split(/[\\/]/).pop()) : description
    }));
  } catch (error) {
    if (!imageInsertionCurrent(target)) return;
    showImageInsertionError(error, 'image.select', 'imageSelectFailed');
  } finally {
    releaseImageInsertion(target);
  }
}

function insertImageFromUrl() {
  const target = state.imageDialogTarget;
  if (!imageInsertionCurrent(target, true)) return;
  const url = els.imageUrl.value.trim();
  if (!/^https?:\/\/\S+$/i.test(url)) {
    showToast(t('imageUrlInvalid'), 'warning');
    els.imageUrl.focus();
    return;
  }
  const selected = els.imageAltInput.value.trim() || target.selected || t('imageAlt');
  if (!insertImageReference(url, selected, updateImageWidthLabel(), target)) return;
  closeImageDialog();
}

function imageDescriptionFromName(name) {
  return String(name || '').replace(/\.[^.]+$/, '').trim() || t('imageAlt');
}

function showImageInsertionError(error, context, fallback) {
  const hint = imageRejectionHint(error);
  if (hint) { showToast(t(hint), 'warning'); return; }
  reportSilentError(error, context);
  console.error(error);
  showToast(String(error).includes('IMAGE_EMBED_TYPE') ? t('imageEmbedType') : t(fallback), 'error');
}

async function importAndInsertImage(sourcePath, description = '', view = codeEditor) {
  if (!state.editing || !state.currentFile?.path || !sourcePath) return false;
  const target = captureImageInsertion(view);
  if (!target) return false;
  try {
    const imagePath = await window.quilliteMarkdown.importImage(target.resourcePath || target.path, sourcePath);
    if (!imagePath) return false;
    if (!imageInsertionCurrent(target, true)) return false;
    const result = await uploadedOrLocalImagePath(imagePath, target);
    if (!insertImageReference(result.path, description || imageDescriptionFromName(sourcePath.split(/[\\/]/).pop()), target.width, target)) return false;
    showImportedImageResult(result);
    return true;
  } catch (error) {
    if (!imageInsertionCurrent(target)) return false;
    showImageInsertionError(error, 'image.import', 'imageSelectFailed');
    return false;
  } finally {
    releaseImageInsertion(target);
  }
}

function fileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Unable to read pasted image'));
    reader.readAsDataURL(file);
  });
}

async function handleEditorPaste(event) {
  // Capture once, using the actual editable field (including nested prose).
  // Literal code/summary fields retain CodeMirror's native plain-text paste.
  if (event.defaultPrevented || !state.editing || !state.currentFile?.path || !codeEditor || codeEditor.state.readOnly
    || !event.target?.closest?.('.cm-content')) return;
  const destination = resolveEditorPasteTarget(codeEditor, event.target);
  if (!destination) return;
  const pasteView = destination.view;
  if (destination.plainText && pasteView.state.selection.ranges.length === 1) return;
  const path = state.currentFile.resourcePath || state.currentFile.path;
  const transfer = event.clipboardData;
  const fileList = Array.from(transfer?.files || []);
  const files = (fileList.length ? fileList : Array.from(transfer?.items || []).filter(item=>item.kind==='file').map(item=>item.getAsFile()))
    .filter(file=>file && (/^image\//i.test(file.type) || ((!file.type || file.type==='application/octet-stream') && /\.(?:png|jpe?g|gif|webp|svg|bmp)$/i.test(file.name))));
  const file = files[0];
  const html = event.clipboardData?.getData('text/html') || '';
  const plainText = event.clipboardData?.getData('text/plain') || '';
  if(!file && state.editorPresentation==='live' && canPasteEditableTableGrid(pasteView)) {
    try {
      let grid=null;
      if (/<table\b/i.test(html)) {
        if(html.length>TABLE_CLIPBOARD_LIMIT)throw new Error('table-paste-limit');
        // Grid conversion handles text only. Reject unsupported media/controls
        // before sanitizing so they cannot silently turn into empty cells.
        if(/<(?:img|video|audio|svg|math|iframe|object|input|textarea|select)\b/i.test(html))throw new Error('table-paste-shape');
        const clean=DOMPurify.sanitize(html,{ALLOWED_TAGS:['table','thead','tbody','tfoot','tr','td','th','p','br','strong','b','em','i','u','del','s','code','a','sub','sup','span'],ALLOWED_ATTR:['href','colspan','rowspan','data-md-color']});
        const parsed=new DOMParser().parseFromString(clean,'text/html'),tables=parsed.querySelectorAll('table');
        if(tables.length!==1)throw new Error('table-paste-shape');
        const table=tables[0];table.remove();
        if(parsed.body.textContent.trim())throw new Error('table-paste-shape');
        grid=[...table.rows].map(row=>[...row.cells].map(cell=>{
          if(cell.colSpan!==1||cell.rowSpan!==1)throw new Error('table-paste-shape');
          return htmlToMarkdown(cell.innerHTML).replace(/\r\n?|\n/g,'<br>');
        }));
      } else grid=parseTableClipboardTSV(plainText);
      if(grid && pasteEditableTableGrid(pasteView,grid)){
        event.preventDefault();
        // A retry succeeded; do not leave the preceding rejection beside the new cells.
        if(showToast.owner === 'table-paste')hideToast();
        return;
      }
    }catch(error){
      event.preventDefault();showToast(t(error.message==='table-paste-limit'?'tablePasteLimit':'tablePasteShape'),'warning',undefined,'table-paste');return;
    }
  }
  // A projected literal field has no enclosing fence/summary in its local
  // document. Do not infer rich-text policy by parsing that bare body.
  if (destination.literalField && !file) {
    const text = plainText || (html ? markdownToPlainText(htmlToMarkdown(html)) : '');
    if (text) {
      event.preventDefault();
      pasteView.dispatch({ ...pasteView.state.replaceSelection(text), userEvent: 'input.paste',
        annotations: isolateHistory.of('full'), scrollIntoView: true });
    }
    return;
  }
  // Images may be alternate representations of the same HTML selection. With
  // accompanying text, the HTML owns the order of paragraphs, captions and images.
  if ((!destination.plainText || pasteView.state.selection.ranges.length > 1) && html && hasRichClipboardHTML(html) && (!file || plainText.trim())) {
    const converted = htmlToMarkdown(html);
    const markdownSource = file ? converted : selectClipboardMarkdown(converted, event.clipboardData?.getData('text/markdown'), plainText);
    if (markdownSource) {
      event.preventDefault();
      pasteView.dispatch({ ...(pasteView.state.selection.ranges.length > 1 ? replaceLiveSelections(pasteView.state, markdownSource, plainText || markdownToPlainText(markdownSource)) : pasteView.state.replaceSelection(markdownSource)),
        userEvent: 'input.paste', annotations: isolateHistory.of('full'), scrollIntoView: true });
      if (markdownSource === converted) showToast(t('richPasteConverted'), 'success', 2400);
      return;
    }
  }
  if (plainText && pasteView.state.selection.ranges.length > 1 && !file) {
    event.preventDefault();
    pasteView.dispatch({ ...replaceLiveSelections(pasteView.state, plainText),
      userEvent: 'input.paste', annotations: isolateHistory.of('full'), scrollIntoView: true });
    return;
  }
  if (!file || destination.literalField) return;
  event.preventDefault();
  const target = captureImageInsertion(pasteView);
  if (!target) return;
  try {
    await insertImageBatch(files, target, async file => {
      const sourcePath = window.quilliteMarkdown.pathForFile(file);
      if (!sourcePath && file.size > 25 * 1024 * 1024) throw new Error('IMAGE_FILE_SIZE');
      let imageFile = file;
      if (!sourcePath && file.type.toLowerCase() === 'image/svg+xml') {
        imageFile = await rasterizeClipboardSvg(file);
        if (!imageInsertionCurrent(target, true)) return {path: ''};
      }
      let imagePath;
      if (sourcePath) imagePath = await window.quilliteMarkdown.importImage(path, sourcePath);
      else {
        const data = await fileAsDataURL(imageFile);
        // Reading/conversion can outlive the editor or its document. Check
        // before the bridge writes an asset, not just before inserting markup.
        if (!imageInsertionCurrent(target, true)) return {path: ''};
        imagePath = await window.quilliteMarkdown.savePastedImage(path, data);
      }
      return {path:imagePath, description:imageDescriptionFromName(file.name)};
    });
  } catch (error) {
    if (!imageInsertionCurrent(target)) return;
    showImageInsertionError(error, 'image.paste', 'imagePasteFailed');
  } finally {
    releaseImageInsertion(target);
  }
}

async function initializeCodeEditor() {
  if (codeEditor) return codeEditor;
  if (editorInitializationPromise) return editorInitializationPromise;
  let initializationStage = 'dependencies';
  editorInitializationPromise = (async () => {
    editorSourceFallback = false;
    await loadEditorDependencies();
    initializationStage = 'extensions';
    const saveKeymap = keymap.of([
    { key: 'Mod-Shift-z', run: view => redo(view), preventDefault: true },
    { key: 'Mod-s', run: () => { saveDocument(false); return true; } },
    { key: 'Mod-Shift-s', run: () => { saveDocument(true); return true; } },
    { key: 'Mod-e', run: () => { toggleEditor(false); return true; }, stopPropagation: true },
    { key: 'Mod-f', run: view => openSearchPanel(view) },
    { key: 'Mod-b', run: () => runFormatCommand('bold') },
    { key: 'Mod-i', run: () => runFormatCommand('italic') },
    { key: 'Mod-k', run: () => runFormatCommand('link') },
    { key: 'Mod-Shift-x', run: () => runFormatCommand('strikethrough') },
    { key: 'Mod-Shift-h', run: () => runFormatCommand('highlight') }
  ]);
    const editorTheme = EditorView.theme({
    '&': { height: '100%', backgroundColor: 'transparent', color: 'var(--text)' },
    '.cm-scroller': { overflow: 'auto', fontFamily: 'var(--body-font-family, var(--app-font-family))' },
    '.cm-content': { padding: '24px 32px 60px', caretColor: 'var(--accent-strong)', lineHeight: '1.75' },
    '.cm-line': { padding: '0 4px' },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--accent-strong)' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'color-mix(in srgb, var(--accent) 28%, transparent)' },
    '.cm-activeLine': { backgroundColor: 'color-mix(in srgb, var(--accent-soft) 34%, transparent)' },
    '.cm-gutters': { backgroundColor: 'var(--paper)', color: 'var(--faint)', borderRight: '1px solid var(--line)', minWidth: '48px' },
    '.cm-activeLineGutter': { backgroundColor: 'var(--accent-soft)', color: 'var(--accent-strong)' },
    '.cm-foldPlaceholder': { backgroundColor: 'var(--accent-soft)', border: '1px solid var(--line)', color: 'var(--accent-strong)' },
    '.cm-panels': { backgroundColor: 'transparent', color: 'var(--text)' },
    '.cm-panels-bottom': { borderTop: '0' },
    '.cm-panel.cm-search': {
      display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px',
      padding: '12px 48px 12px 14px',
      backgroundColor: 'color-mix(in srgb, var(--paper) 94%, var(--accent-soft))',
      borderTop: '1px solid var(--line)', boxShadow: '0 -12px 30px rgba(32, 49, 39, .09)',
      fontFamily: '"Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
    },
    '.cm-panel.cm-search br': { display: 'block', flexBasis: '100%', width: '0', height: '0' },
    '.cm-panel.cm-search .cm-textfield': {
      boxSizing: 'border-box', flex: '0 1 320px', width: 'min(320px, 34vw)', minWidth: '180px', height: '34px',
      padding: '0 12px', border: '1px solid var(--line)', borderRadius: '9px',
      backgroundColor: 'var(--paper)', color: 'var(--text)', fontSize: '12px', outline: 'none',
      boxShadow: 'inset 0 1px 2px rgba(32, 49, 39, .04)', transition: 'border-color .15s, box-shadow .15s'
    },
    '.cm-panel.cm-search .cm-textfield:focus': {
      borderColor: 'var(--accent)', boxShadow: '0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent)'
    },
    '.cm-panel.cm-search .cm-button': {
      boxSizing: 'border-box', height: '32px', padding: '0 13px', border: '1px solid var(--line)',
      borderRadius: '8px', backgroundImage: 'none', backgroundColor: 'var(--panel)', color: 'var(--text)',
      fontSize: '11.5px', fontWeight: '650', cursor: 'pointer', transition: 'background .15s, border-color .15s, color .15s, transform .15s'
    },
    '.cm-panel.cm-search .cm-button:hover': {
      backgroundImage: 'none', backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--accent-strong)'
    },
    '.cm-panel.cm-search .cm-button:active': { transform: 'translateY(1px)' },
    '.cm-panel.cm-search button[name="next"], .cm-panel.cm-search button[name="replace"]': {
      backgroundImage: 'none', backgroundColor: 'var(--accent-strong)', borderColor: 'var(--accent-strong)', color: 'var(--accent-contrast)'
    },
    '.cm-panel.cm-search button[name="next"]:hover, .cm-panel.cm-search button[name="replace"]:hover': {
      backgroundImage: 'none', backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent-contrast)'
    },
    '.cm-panel.cm-search label': {
      display: 'inline-flex', alignItems: 'center', gap: '5px', minHeight: '28px',
      color: 'var(--muted)', fontSize: '11px', fontWeight: '550', whiteSpace: 'nowrap', cursor: 'pointer'
    },
    '.cm-panel.cm-search input[type="checkbox"]': { width: '14px', height: '14px', margin: '0', accentColor: 'var(--accent-strong)' },
    '.cm-panel.cm-search button[name="close"]': {
      position: 'absolute', top: '11px', right: '12px', display: 'grid', placeItems: 'center',
      width: '28px', height: '28px', padding: '0', border: '0', borderRadius: '8px',
      backgroundColor: 'transparent', color: 'var(--muted)', fontSize: '20px', lineHeight: '1', cursor: 'pointer'
    },
    '.cm-panel.cm-search button[name="close"]:hover': { backgroundColor: 'var(--accent-soft)', color: 'var(--accent-strong)' },
    '.cm-searchMatch': { backgroundColor: '#eadc7a66', outline: '1px solid #c7ad42' },
    '.cm-searchMatch.cm-searchMatch-selected': { backgroundColor: '#e2a64d88' }
  });
    const optionalDecorations = [spellcheckDecorationField, spellcheckViewPlugin, EditorView.decorations.from(spellcheckDecorationField)];
    editorExtensions = [
    basicSetup,
    selectionHistory,
    EditorView.exceptionSink.of(error => {
      runtimeDiagnostics.capture(error, 'plugin', editorSourceFallback ? 'source-fallback' : 'normal');
      reportSilentError(error, 'editor.plugin');
    }),
    editorTheme,
    saveKeymap,
    ...optionalDecorations,
    EditorView.lineWrapping,
    scrollPastEnd(),
    EditorView.updateListener.of(update => {
      mapImageInsertionTargets(state.imageInsertionTargets, update);
      if (update.docChanged) scheduleEditorOutline(update.changes);
      if ((update.selectionSet || update.docChanged) && editorTocVisible()) {
        followOutlineCaret = true;
        if (!update.docChanged) scheduleActiveTocRefresh();
      }
      if (update.docChanged && !suppressEditorChanges && state.currentFile) {
        state.editorRevision = (state.editorRevision || 0) + 1;
        const performance = documentPerformanceProfile(update.state.doc.length, state.currentDocumentHasDiagrams);
        if (performance.deferContentSync) {
          // Converting a CodeMirror rope to one giant string on every keypress
          // is the main source of large-document typing stalls. Synchronise it
          // only when deferred preview, recovery, or save actually needs it.
          setDirty(true);
        } else {
          state.currentFile.content = update.state.doc.toString();
          state.currentDocumentHasDiagrams = documentHasDiagrams(state.currentFile.content);
          setDirty(state.currentFile.content !== state.savedContent);
        }
        scheduleEditorPreview(performance);
        scheduleRecoverySnapshot(performance);
        if (state.librarySearch.query.trim()) scheduleDraftSearch();
      }
      if (update.docChanged || update.selectionSet) {
        editorEntryPosition = null;
        updateEditorPosition();
        scrollPreviewToCursor();
        if (update.selectionSet) scheduleFormatPainterApply();
      }
      updateUndoButton(update.state);
      toastPlacement?.schedule();
    })
  ];
    const mount = () => {
      initializationStage = 'state';
      const editorState = createEditorState('');
      initializationStage = 'view';
      return new EditorView({ state: editorState, parent: els.editor,
        dispatchTransactions(transactions, view) { view.update(withSelectionHistory(transactions)); } });
    };
    try {
      codeEditor = mount();
    } catch (error) {
      runtimeDiagnostics.capture(error, initializationStage, 'normal');
      if (!/Cannot read properties of undefined.*isEmpty/.test(String(error))) throw error;
      // Contain the reported RangeSet/HeightMap failure without dropping text
      // or persisting different display preferences. Keep normal save/undo.
      reportSilentError(error, 'editor.initialize-decorations');
      editorSourceFallback = true;
      editorExtensions = editorExtensions.filter(extension => !optionalDecorations.includes(extension));
      els.editor.replaceChildren();
      codeEditor = mount();
      showToast(t('editorSourceRecovery'), 'warning');
    }
    initializationStage = 'listeners';
    codeEditor.scrollDOM.addEventListener('scroll', event => {
      followOutlineCaret = false;
      if (editorTocVisible()) scheduleActiveTocRefresh(event);
    }, { passive: true });
    codeEditor.contentDOM.addEventListener('paste', handleEditorPaste, true);
    codeEditor.contentDOM.addEventListener('contextmenu', openEditorClipboardMenu);
    codeEditor.contentDOM.addEventListener('pointerup', () => scrollPreviewToCursor());
    els.editor.addEventListener('pointerdown', event => {
      // The projected editor and its source action own their focus handoff.
      // Focusing the root during pointerdown can expose a native caret at the
      // hidden fence before the child's mousedown/click has positioned it.
      if (event.target.closest('.cm-live-inner, .cm-live-editable-block')) return;
      if (state.editing && !codeEditor.hasFocus) codeEditor.focus();
    }, true);
    return codeEditor;
  })().catch(error => {
    runtimeDiagnostics.capture(error, initializationStage, editorSourceFallback ? 'source-fallback' : 'normal');
    // A failed first mount must not permanently cache a rejected promise.
    // The document remains in application state; only partial editor DOM is removed.
    if (!codeEditor) els.editor.replaceChildren();
    editorInitializationPromise = null;
    throw error;
  });
  return editorInitializationPromise;
}

function slugify(text, index) {
  return `${text.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section'}-${index}`;
}

let toastPlacement;

function hideToast() {
  clearTimeout(showToast.timer);
  showToast.owner = null;
  els.toast.classList.add('hidden');
  toastPlacement?.stop();
}

function showToast(message, kind = 'info', duration, owner = null) {
  showToast.owner = owner;
  const normalizedKind = ['success', 'info', 'warning', 'error'].includes(kind) ? kind : 'info';
  const durations = { success: 3200, info: 3600, warning: 5600, error: 8000 };
  const visibleFor = Number.isFinite(duration) ? Math.max(1600, duration) : durations[normalizedKind];
  $('#toastTitle').textContent = t(`toast${normalizedKind.charAt(0).toUpperCase()}${normalizedKind.slice(1)}`);
  $('#toastMessage').textContent = String(message || '');
  els.toast.dataset.kind = normalizedKind;
  els.toast.setAttribute('role', normalizedKind === 'error' || normalizedKind === 'warning' ? 'alert' : 'status');
  els.toast.setAttribute('aria-live', normalizedKind === 'error' || normalizedKind === 'warning' ? 'assertive' : 'polite');
  els.toast.style.setProperty('--toast-duration', `${visibleFor}ms`);
  const progress = $('#toastProgressBar');
  progress.style.animation = 'none';
  void progress.offsetWidth;
  progress.style.animation = '';
  els.toast.classList.remove('hidden');
  toastPlacement ||= createToastPlacement({ toast: els.toast, editor: els.editor });
  toastPlacement.start();
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(hideToast, visibleFor);
  showToast.resumeDelay = Math.min(1800, Math.max(1200, Math.round(visibleFor * .3)));
}

function updateAccentSelection() {
  document.querySelectorAll('[data-accent-option]').forEach(button => {
    const active = button.dataset.accentOption === state.accentTheme;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
}

function updateThemedLogos() {
  const logo = ACCENT_THEMES[state.accentTheme].logo;
  document.querySelectorAll('[data-themed-logo]').forEach(image => { image.src = logo; });
}

let diagramAppearanceRefreshFrame = 0;

function refreshDiagramAppearance() {
  cancelAnimationFrame(diagramAppearanceRefreshFrame);
  diagramAppearanceRefreshFrame = requestAnimationFrame(async () => {
    if (state.editing && codeEditor?.state.field(editorDiagramField, false)) codeEditor.dispatch({ effects: refreshDiagramThemeEffect.of(null) });
    const containers = [els.content, els.editorPreview, els.diagramPreview, comparison.content()].filter(container => container?.isConnected);
    const themeKey = mermaidPreviewThemeKey();
    await Promise.all(containers.flatMap(container => [
      refreshMermaidDiagrams(container, {
        diagramLabel: t('mermaidDiagram'),
        errorTitle: t('mermaidRenderError'),
        errorHint: t('mermaidRenderHint')
      }),
      refreshEChartsDiagrams(container, {
        errorTitle: t('dataChartRenderError'),
        errorHint: t('dataChartRenderHint')
      })
    ]));
    containers.forEach(container => {
      container.querySelectorAll('.mermaid-diagram').forEach(diagram => { diagram.dataset.mermaidUiTheme = themeKey; });
      container.querySelectorAll('.echarts-diagram').forEach(diagram => { diagram.dataset.echartsUiTheme = themeKey; });
    });
  });
}

function setAccentTheme(accentId) {
  state.accentTheme = normalizeAccentTheme(accentId);
  document.documentElement.dataset.accent = state.accentTheme;
  localStorage.setItem('accentTheme', state.accentTheme);
  updateAccentSelection();
  updateThemedLogos();
  refreshDiagramAppearance();
}

function setColorMode(mode, persist = true) {
  state.colorMode = normalizeColorMode(mode);
  document.documentElement.dataset.colorMode = state.colorMode;
  if (persist) localStorage.setItem('colorMode', state.colorMode);
  $('#colorModeButton').setAttribute('aria-pressed', String(state.colorMode === 'dark'));
  window.quilliteMarkdown.setTheme(state.colorMode === 'dark');
  refreshDiagramAppearance();
}

function toggleColorMode() {
  if (document.documentElement.dataset.platform === 'darwin' && macSystemColorScheme) {
    macTemporaryColorMode = temporaryMacColorModeAfterToggle(state.colorMode, macSystemColorScheme.matches);
    const nextMode = resolveMacColorMode(macSystemColorScheme.matches, macTemporaryColorMode);
    setColorMode(nextMode, false);
    if (macTemporaryColorMode) {
      showToast(t('temporaryColorModeChanged', { mode: t(`${nextMode}ModeName`) }));
    } else {
      showToast(t('systemColorModeTitle'));
    }
    return;
  }
  setColorMode(state.colorMode === 'dark' ? 'light' : 'dark');
}

let macSystemColorScheme;
let macTemporaryColorMode = null;

function syncMacSystemColorMode(clearTemporaryOverride = false) {
  if (!macSystemColorScheme) return;
  if (clearTemporaryOverride) macTemporaryColorMode = null;
  setColorMode(resolveMacColorMode(macSystemColorScheme.matches, macTemporaryColorMode), false);
}

function initializeMacSystemColorMode() {
  if (document.documentElement.dataset.platform !== 'darwin' || !window.matchMedia) return false;
  macSystemColorScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const button = $('#colorModeButton');
  button.dataset.i18nTitle = 'systemColorModeTitle';
  button.dataset.i18nAriaLabel = 'systemColorModeTitle';
  button.title = t('systemColorModeTitle');
  button.setAttribute('aria-label', t('systemColorModeTitle'));
  button.dataset.systemManaged = 'true';
  const handleSystemColorModeChange = () => syncMacSystemColorMode(true);
  if (macSystemColorScheme.addEventListener) macSystemColorScheme.addEventListener('change', handleSystemColorModeChange);
  else macSystemColorScheme.addListener(handleSystemColorModeChange);
  syncMacSystemColorMode();
  return true;
}

let macWindowModePollTimer;
let macWindowModePollDeadline = 0;

async function syncMacWindowFullscreen() {
  if (document.documentElement.dataset.platform !== 'darwin') return;
  try {
    const fullscreen = await window.quilliteMarkdown.isWindowFullscreen();
    document.documentElement.dataset.windowFullscreen = fullscreen ? 'true' : 'false';
  } catch (error) {
    console.warn('Unable to read macOS fullscreen state', error);
  }
}

function scheduleMacWindowModeSync() {
  if (document.documentElement.dataset.platform !== 'darwin') return;
  macWindowModePollDeadline = performance.now() + 1800;
  if (macWindowModePollTimer) return;

  const poll = async () => {
    await syncMacWindowFullscreen();
    if (performance.now() < macWindowModePollDeadline) {
      macWindowModePollTimer = setTimeout(poll, 32);
    } else {
      macWindowModePollTimer = undefined;
    }
  };
  macWindowModePollTimer = setTimeout(poll, 0);
}

function closeAccentMenu() {
  els.accentMenu.classList.add('hidden');
  $('#accentButton').setAttribute('aria-expanded', 'false');
}

function closeRecentContextMenu() {
  els.recentContextMenu.classList.add('hidden');
  delete els.recentContextMenu.dataset.path;
}

function closeEditorClipboardMenu() {
  els.editorClipboardMenu.classList.add('hidden');
  editorTableContext = null;
  editorClipboardSelection = null;
}

function closeSpellcheckContextMenu() {
  els.spellcheckContextMenu.classList.add('hidden');
  spellingContext = null;
}

function spellingRangeAtCoordinates(event) {
  const inner = EditorView.findFromDOM(event.target) || codeEditor;
  const local = inner?.posAtCoords({ x: event.clientX, y: event.clientY });
  if (local === null || local === undefined) return null;
  const owner = resolveEditableOwner(inner, {from:local,to:local});
  if (!owner || owner.view !== codeEditor) return null;
  const position = owner.from;
  const line = codeEditor.state.doc.lineAt(position);
  const words = /[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;
  let match;
  while ((match = words.exec(line.text))) {
    const from = line.from + match.index;
    const to = from + match[0].length;
    if (position >= from && position <= to) return { from, to, word: match[0] };
  }
  return null;
}

function caseMatchedSuggestion(suggestion, original) {
  if (/^[A-Z][a-z]/.test(original)) return suggestion.charAt(0).toUpperCase() + suggestion.slice(1);
  if (/^[A-Z]+$/.test(original)) return suggestion.toUpperCase();
  return suggestion;
}

function openSpellcheckContextMenu(event) {
  if (!activeSpellchecker) return false;
  const range = spellingRangeAtCoordinates(event);
  if (!range) return false;
  const normalized = range.word.replace(/’/g, "'");
  if (activeSpellchecker.correct(normalized) || state.spellcheckIgnoredWords.has(normalized.toLocaleLowerCase('en'))) return false;
  event.preventDefault();
  event.stopPropagation();
  els.moreMenu.classList.add('hidden');
  closeAccentMenu();
  closeRecentContextMenu();
  closeEditorClipboardMenu();
  spellingContext = range;
  els.spellingContextWord.textContent = range.word;
  const suggestions = activeSpellchecker.suggest(normalized).slice(0, 6).map(word => caseMatchedSuggestion(word, range.word));
  els.spellingSuggestions.replaceChildren(...suggestions.map((suggestion, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.role = 'menuitem';
    button.dataset.spellingSuggestion = String(index);
    button.textContent = suggestion;
    return button;
  }));
  spellingContext.suggestions = suggestions;
  els.spellingNoSuggestions.classList.toggle('hidden', suggestions.length > 0);
  els.spellcheckContextMenu.classList.remove('hidden');
  const menuRect = els.spellcheckContextMenu.getBoundingClientRect();
  els.spellcheckContextMenu.style.left = `${Math.max(8, Math.min(event.clientX, window.innerWidth - menuRect.width - 8))}px`;
  els.spellcheckContextMenu.style.top = `${Math.max(8, Math.min(event.clientY, window.innerHeight - menuRect.height - 8))}px`;
  requestAnimationFrame(() => els.spellcheckContextMenu.querySelector('button')?.focus());
  return true;
}

function openEditorClipboardMenu(event) {
  if (!codeEditor || !state.editing) return;
  if (event.target.closest?.('.cm-spelling-error') && openSpellcheckContextMenu(event)) return;
  const selection = codeEditor.state.selection.main;
  editorTableContext = tableContextAt?.(event.target);
  if (selection.empty && !editorTableContext) { closeEditorClipboardMenu(); return; }
  event.preventDefault();
  event.stopPropagation();
  els.moreMenu.classList.add('hidden');
  closeAccentMenu();
  closeRecentContextMenu();
  closeSpellcheckContextMenu();
  editorClipboardSelection = selection.empty ? null : {
    from: selection.from,
    to: selection.to,
    markdown: codeEditor.state.doc.sliceString(selection.from, selection.to)
  };
  const menu = els.editorClipboardMenu;
  menu.setAttribute('aria-label', t(editorTableContext ? 'tableCellActions' : 'clipboardOptions'));
  menu.querySelectorAll('[data-table-action]').forEach(button => button.remove());
  for (const child of menu.children) child.classList.toggle('hidden', selection.empty);
  if (editorTableContext) {
    for (const [action, key] of [['above','tableRowAbove'], ['below','tableRowBelow'],
      ['left','tableColLeft'], ['right','tableColRight'],
      ['duplicateRow','tableDuplicateRow'], ['moveUp','tableMoveUp'], ['moveDown','tableMoveDown'],
      ['deleteRow','tableDeleteRow'], ['deleteColumn','tableDeleteColumn']]) {
      const button = document.createElement('button');
      button.type = 'button'; button.role = 'menuitem'; button.dataset.tableAction = action;
      button.textContent = t(key);
      if (action.startsWith('delete')) button.classList.add('danger-menu-item');
      button.disabled = (['above','deleteRow','duplicateRow','moveUp','moveDown'].includes(action) && editorTableContext.row === 0)
        || (action === 'moveUp' && editorTableContext.row <= 1)
        || (action === 'moveDown' && editorTableContext.row === editorTableContext.lastRow)
        || (action === 'deleteColumn' && editorTableContext.columns === 1);
      menu.append(button);
    }
  }
  menu.classList.remove('hidden');
  const menuRect = els.editorClipboardMenu.getBoundingClientRect();
  const left = Math.max(8, Math.min(event.clientX, window.innerWidth - menuRect.width - 8));
  const top = Math.max(8, Math.min(event.clientY, window.innerHeight - menuRect.height - 8));
  els.editorClipboardMenu.style.left = `${left}px`;
  els.editorClipboardMenu.style.top = `${top}px`;
  // The cell editor consumes Escape until focus moves into the menu.
  menu.querySelector('button:not(.hidden):enabled')?.focus({preventScroll: true});
}

async function copyEditorSelection(mode) {
  const markdownSource = editorClipboardSelection?.markdown || '';
  const output = mode === 'plain' ? markdownToPlainText(markdownSource) : markdownSource;
  closeEditorClipboardMenu();
  if (!output) return;
  try {
    await navigator.clipboard.writeText(output);
    showToast(t(mode === 'plain' ? 'copiedAsPlainText' : 'copiedAsMarkdown'), 'success', 2200);
  } catch (error) {
    reportSilentError(error, 'clipboard.copy');
    showToast(t('clipboardCopyFailed'), 'error');
  } finally {
    focusCodeEditor();
  }
}

function replaceSpellingWithSuggestion(index) {
  const context = spellingContext;
  const suggestion = context?.suggestions?.[index];
  if (!context || !suggestion || !codeEditor) return;
  const current = codeEditor.state.doc.sliceString(context.from, context.to);
  closeSpellcheckContextMenu();
  if (current !== context.word) return;
  codeEditor.dispatch({
    changes: { from: context.from, to: context.to, insert: suggestion },
    selection: { anchor: context.from + suggestion.length },
    scrollIntoView: true
  });
  focusCodeEditor();
}

function ignoreSpellingWord() {
  const word = spellingContext?.word;
  if (!word) return;
  state.spellcheckIgnoredWords.add(word.replace(/’/g, "'").toLocaleLowerCase('en'));
  closeSpellcheckContextMenu();
  refreshSpellcheckDecorations(codeEditor, false);
  showToast(t('spellingIgnored', { word }), 'success', 2400);
  focusCodeEditor();
}

function addSpellingWordToPersonalDictionary() {
  const word = spellingContext?.word?.replace(/’/g, "'");
  if (!word) return;
  state.spellcheckPersonalWords.push(word);
  persistPersonalDictionary();
  activeSpellchecker?.add(word);
  closeSpellcheckContextMenu();
  refreshSpellcheckDecorations(codeEditor, false);
  showToast(t('spellingAdded', { word }), 'success', 2600);
  focusCodeEditor();
}

function clearPersonalDictionary() {
  if (state.spellcheckPersonalWords.length === 0) {
    showToast(t('personalDictionaryEmpty'));
    return;
  }
  if (!window.confirm(t('clearPersonalDictionaryConfirm'))) return;
  state.spellcheckPersonalWords = [];
  persistPersonalDictionary();
  activeSpellchecker = null;
  activeSpellcheckLanguage = '';
  spellcheckLoadGeneration += 1;
  loadSpellcheckDictionary(true);
  showToast(t('personalDictionaryCleared'), 'success');
}

function openRecentContextMenu(event, filePath, missing) {
  event.preventDefault();
  event.stopPropagation();
  if (state.removingRecentSelection || state.trashPendingPath) return;
  if (!state.recentSelection.some(path => sameDocumentPath(path, filePath))) {
    state.recentSelection = [];
    state.recentSelectionAnchor = '';
  }
  updateRecentSelectionUI();
  els.moreMenu.classList.add('hidden');
  closeAccentMenu();
  closeEditorClipboardMenu();
  closeSpellcheckContextMenu();

  els.recentContextMenu.dataset.path = encodeURIComponent(filePath);
  const isPinned = state.pinnedRecentFiles.some(path => sameDocumentPath(path, filePath));
  const isFavorite = state.favoriteFiles.some(file => sameDocumentPath(file.path, filePath));
  const pinButton = $('#pinContextAction');
  pinButton.classList.toggle('hidden', state.sidebarMode !== 'recent');
  pinButton.dataset.pinState = isPinned ? 'remove' : 'add';
  $('#pinContextLabel').textContent = t(isPinned ? 'unpinRecent' : 'pinRecent');
  const favoriteButton = $('#favoriteContextAction');
  favoriteButton.dataset.favoriteState = isFavorite ? 'remove' : 'add';
  $('#favoriteContextLabel').textContent = t(isFavorite ? 'unfavoriteDocument' : 'favoriteDocument');
  $('#recentRemoveAction').classList.toggle('hidden', state.sidebarMode !== 'recent');
  $('#recentRemoveAction .menu-label').textContent = t(state.sidebarMode === 'recent' && state.recentSelection.length ? 'recentClearSelected' : 'removeFromRecent');
  els.recentContextMenu.querySelectorAll('[data-recent-action]').forEach(button => {
    const pinRemoval = button.dataset.recentAction === 'pin' && isPinned;
    const favoriteRemoval = button.dataset.recentAction === 'favorite' && isFavorite;
    const disabled = pinMutationInProgress
      || (button.dataset.recentAction === 'compare' && (!state.currentFile || sameDocumentPath(state.currentFile.path, filePath)))
      || (button.dataset.recentAction === 'trash' && ((state.sidebarMode === 'recent' && state.recentSelection.length > 1) || !/\.(?:md|markdown|mdown|mkd|txt|textpack)$/i.test(filePath) || (state.currentFile?.readOnly && sameDocumentPath(state.currentFile.path, filePath))))
      || (missing && button.dataset.recentAction !== 'remove' && !pinRemoval && !favoriteRemoval);
    button.disabled = disabled;
    button.setAttribute('aria-disabled', String(disabled));
  });
  els.recentContextMenu.classList.remove('hidden');

  const menuRect = els.recentContextMenu.getBoundingClientRect();
  const left = Math.max(8, Math.min(event.clientX, window.innerWidth - menuRect.width - 8));
  const top = Math.max(8, Math.min(event.clientY, window.innerHeight - menuRect.height - 8));
  els.recentContextMenu.style.left = `${left}px`;
  els.recentContextMenu.style.top = `${top}px`;
  requestAnimationFrame(() => els.recentContextMenu.querySelector('button:not(:disabled)')?.focus());
}

function positionMoreMenu() {
  const anchor = $('#moreButton');
  if (!anchor || els.moreMenu.classList.contains('hidden')) return;
  const anchorRect = anchor.getBoundingClientRect();
  const menuRect = els.moreMenu.getBoundingClientRect();
  const viewportPadding = 8;
  const left = Math.max(
    viewportPadding,
    Math.min(anchorRect.right - menuRect.width, window.innerWidth - menuRect.width - viewportPadding)
  );
  const top = Math.max(viewportPadding, Math.min(anchorRect.bottom + 6, window.innerHeight - menuRect.height - viewportPadding));
  els.moreMenu.style.right = 'auto';
  els.moreMenu.style.left = `${left}px`;
  els.moreMenu.style.top = `${top}px`;
}

function closeSettingsSubmenus() {
  document.querySelectorAll('[data-settings-submenu-panel]').forEach(panel => panel.classList.add('hidden'));
  document.querySelectorAll('[data-settings-submenu]').forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
}

function closeMoreMenu() {
  els.moreMenu.classList.add('hidden');
  closeSettingsSubmenus();
}

function positionSettingsSubmenu(trigger, panel) {
  const triggerRect = trigger.getBoundingClientRect();
  const panelRect = panel.getBoundingClientRect();
  const viewportPadding = 8;
  const gap = 6;
  const rightSpace = window.innerWidth - triggerRect.right - viewportPadding;
  const left = rightSpace >= panelRect.width + gap
    ? triggerRect.right + gap
    : Math.max(viewportPadding, triggerRect.left - panelRect.width - gap);
  const top = Math.max(
    viewportPadding,
    Math.min(triggerRect.top - 5, window.innerHeight - panelRect.height - viewportPadding)
  );
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
}

function openSettingsSubmenu(name, focusSelected = false) {
  const trigger = els.moreMenu.querySelector(`[data-settings-submenu="${name}"]`);
  const panel = els.moreMenu.querySelector(`[data-settings-submenu-panel="${name}"]`);
  if (!trigger || !panel) return;
  closeSettingsSubmenus();
  panel.classList.remove('hidden');
  trigger.setAttribute('aria-expanded', 'true');
  positionSettingsSubmenu(trigger, panel);
  if (focusSelected) requestAnimationFrame(() => (panel.querySelector('[aria-checked="true"]') || panel.querySelector('button, select'))?.focus());
}

function toggleAccentMenu() {
  const opening = els.accentMenu.classList.contains('hidden');
  els.moreMenu.classList.add('hidden');
  closeRecentContextMenu();
  closeEditorClipboardMenu();
  els.accentMenu.classList.toggle('hidden', !opening);
  $('#accentButton').setAttribute('aria-expanded', String(opening));
  if (opening) requestAnimationFrame(() => els.accentMenu.querySelector('[aria-checked="true"]')?.focus());
}

function syncFontScaleOptions() {
  const automaticScale = recommendedFontScale(currentDisplay());
  const percent = Math.round(state.fontScale * 100);
  const automaticValue = $('#fontScaleAutoValue');
  if (automaticValue) automaticValue.textContent = `${Math.round(automaticScale * 100)}%`;
  if (els.fontScaleSlider) {
    els.fontScaleSlider.value = String(percent);
    els.fontScaleSlider.style.setProperty('--font-scale-progress', `${Math.max(0, Math.min(100, (percent - 82) / 118 * 100))}%`);
    els.fontScaleSlider.setAttribute('aria-valuetext', `${percent}%`);
  }
  if (els.fontScaleValue) els.fontScaleValue.textContent = `${percent}%`;
  document.querySelectorAll('#moreMenu button[data-font-scale]').forEach(button => {
    const automatic = button.dataset.fontScale === 'auto';
    const active = automatic
      ? state.fontScaleMode === 'auto'
      : state.fontScaleMode === 'manual' && Math.abs(Number(button.dataset.fontScale) - state.fontScale) < 0.001;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
}

function syncInterfaceLanguageOptions() {
  document.querySelectorAll('#moreMenu button[data-language]').forEach(button => {
    const active = button.dataset.language === state.languagePreference;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  const current = $('#interfaceLanguageCurrent');
  const systemName = systemLanguageLabel(state.language);
  $('#systemLanguageName').textContent = systemName;
  if (current) current.textContent = state.languagePreference === 'system' ? systemName : interfaceLanguages[state.language];
}

function syncFontFamilyOptions() {
  document.querySelectorAll('#moreMenu button[data-font-family]').forEach(button => {
    const active = button.dataset.fontFamily === state.fontFamily;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  const current = $('#fontFamilyCurrent');
  if (current) current.textContent = t({ system: 'fontSystem', sans: 'fontSans', serif: 'fontSerif', rounded: 'fontRounded', songti: 'fontSongti', kaiti: 'fontKaiti' }[state.fontFamily]);
}

async function setFontFamily(fontFamily, silent = false, persist = true) {
  state.fontFamily = normalizeFontFamily(fontFamily);
  document.documentElement.style.setProperty('--app-font-family', fontFamilyCSS(state.fontFamily));
  // Refresh wrapping and cursor metrics without resetting the document or undo history.
  codeEditor?.requestMeasure();
  localStorage.setItem('fontFamily', state.fontFamily);
  syncFontFamilyOptions();
  if (!persist) return state.fontFamily;
  try {
    const saved = await window.quilliteMarkdown.setFontFamily(state.fontFamily);
    state.fontFamily = normalizeFontFamily(saved);
    localStorage.setItem('fontFamily', state.fontFamily);
    document.documentElement.style.setProperty('--app-font-family', fontFamilyCSS(state.fontFamily));
    codeEditor?.requestMeasure();
    syncFontFamilyOptions();
    if (!silent) showToast(t('fontChanged'), 'success');
    return state.fontFamily;
  } catch (error) {
    reportSilentError(error, 'preferences.font-family');
    showToast(t('fontSaveFailed'), 'error');
    return state.fontFamily;
  }
}

function syncBodyTypography(settings) {
  state.bodyTypography = normalizeBodyTypography(settings);
  applyBodyTypography(state.bodyTypography, document.documentElement.style, codeEditor);
  try { localStorage.setItem('bodyTypography', JSON.stringify(state.bodyTypography)); }
  catch (error) { reportSilentError(error, 'preferences.body-typography-cache'); }
}

function typographyFormSettings() {
  return normalizeBodyTypography({
    ...typographyForStyle($('#bodyStyle').value, $('#bodyFormulaSize').value, state.bodyTypography),
    lineSpacing: $('#bodyLineSpacing').value,
    firstLineIndent: $('#bodyFirstLineIndent').value,
    paragraphSpacing: $('#bodyParagraphSpacing').value
  });
}

function updateTypographySample() {
  // Temporary CSS preview on the actual document; no persistence or rendering.
  applyBodyTypography(typographyFormSettings(), document.documentElement.style, codeEditor);
}

function fillTypographyForm(settings) {
  const value = normalizeBodyTypography(settings);
  const style = bodyStyleFor(value);
  $('#bodyStyleLegacy').hidden = style !== 'legacy';
  $('#bodyStyle').value = style;
  $('#bodyFormulaSize').value = value.formulaSize;
  $('#bodyLineSpacing').value = value.lineSpacing;
  $('#bodyFirstLineIndent').value = value.firstLineIndent;
  $('#bodyParagraphSpacing').value = value.paragraphSpacing;
  updateTypographySample();
}

function openTypographySettings() {
  closeMoreMenu();
  const dialog = $('#typographyDialog');
  if (dialog.open) return;
  // Populate without modifying persisted preferences or the document.
  fillTypographyForm(state.bodyTypography);
  $('#typographySaveError').textContent = '';
  dialog.show();
}

function closeTypographySettings() {
  const dialog = $('#typographyDialog');
  if (dialog.dataset.saving === 'true') return false;
  // Native close is asynchronous; restore before another action can export or
  // print temporary styles, rather than waiting for the close event.
  applyBodyTypography(state.bodyTypography, document.documentElement.style, codeEditor);
  if (dialog.open) dialog.close();
  return true;
}

async function saveTypographySettings() {
  const dialog = $('#typographyDialog');
  if (dialog.dataset.saving === 'true') return;
  const settings = typographyFormSettings();
  dialog.dataset.saving = 'true';
  dialog.querySelectorAll('button, select').forEach(element => { element.disabled = true; });
  $('#typographySaveError').textContent = '';
  try {
    const saved = await window.quilliteMarkdown.setBodyTypography(settings);
    syncBodyTypography(saved);
    dialog.close();
    showToast(t('typographySaved'), 'success');
  } catch (error) {
    applyBodyTypography(state.bodyTypography, document.documentElement.style, codeEditor);
    reportSilentError(error, 'preferences.body-typography');
    $('#typographySaveError').textContent = t('typographySaveFailed');
  } finally {
    dialog.dataset.saving = 'false';
    dialog.querySelectorAll('button, select').forEach(element => { element.disabled = false; });
  }
}

function setFontScale(scale, silent = false, mode = 'manual') {
  state.fontScale = clampFontScale(scale);
  state.fontScaleMode = mode === 'auto' ? 'auto' : 'manual';
  document.documentElement.style.setProperty('--font-scale', state.fontScale);
  if (libraryViewport.active) renderFileList();
  localStorage.setItem('fontScale', state.fontScale);
  localStorage.setItem('fontScaleMode', state.fontScaleMode);
  applyTocDisplayStyles();
  scheduleActiveTocRefresh();
  syncFontScaleOptions();
  if (!silent) showToast(t('bodyFontScale', { percent: Math.round(state.fontScale * 100) }));
}

function enableAutomaticFontScale(silent = false) {
  const scale = recommendedFontScale(currentDisplay());
  setFontScale(scale, true, 'auto');
  if (!silent) showToast(t('autoFontScaleEnabled', { percent: Math.round(scale * 100) }));
}

let automaticFontScaleTimer;
function scheduleAutomaticFontScaleRefresh() {
  if (state.fontScaleMode !== 'auto') return;
  clearTimeout(automaticFontScaleTimer);
  automaticFontScaleTimer = setTimeout(() => enableAutomaticFontScale(true), 180);
}

function normalizeDocWidth(value) {
  return DOC_WIDTH_LEVELS.includes(value) ? value : DEFAULT_DOC_WIDTH;
}

function normalizeEditorLayout(value) {
  if (value === 'editor-only') return value;
  return value === 'editor-left' ? 'editor-left' : 'preview-left';
}

function editorLayoutLabel() {
  return state.editorLayout === 'editor-only' ? 'editorOnly' : state.editorLayout === 'editor-left' ? 'editorOnLeft' : 'previewOnLeft';
}

function editorResizeDirection() {
  return state.editorLayout === 'editor-left' ? -1 : 1;
}

function syncEditorLayoutOptions() {
  document.querySelectorAll('[data-editor-presentation]').forEach(button => {
    const sourceOnly = editorSourceFallback || isPlainTextFile(state.currentFile?.path);
    const active = button.dataset.editorPresentation === (sourceOnly ? 'source' : state.editorPresentation);
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    button.disabled = sourceOnly;
  });
  document.querySelectorAll('#moreMenu button[data-diagram-display]').forEach(button => {
    const active = button.dataset.diagramDisplay === state.diagramDisplay;
    button.classList.toggle('active', active); button.setAttribute('aria-checked', String(active));
  });
  document.querySelectorAll('#moreMenu button[data-formula-display]').forEach(button => {
    const active = button.dataset.formulaDisplay === state.formulaDisplay;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  document.querySelectorAll('#moreMenu button[data-editor-layout]').forEach(button => {
    const active = button.dataset.editorLayout === state.editorLayout;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  const current = $('#editorLayoutCurrent');
  if (current) current.textContent = t(editorLayoutLabel());
}

let pendingEditorPresentation;

function cancelEditorPresentationChange() {
  const pending = pendingEditorPresentation;
  if (!pending) return;
  pendingEditorPresentation = null;
  pending.cancel?.();
  if (showToast.owner === pending) hideToast();
}

function setEditorPresentation(mode, restoreFocus = true) {
  cancelEditorPresentationChange();
  if (!state.editing || !codeEditor || editorSourceFallback || isPlainTextFile(state.currentFile?.path)) return;
  const view = codeEditor;
  if (!editorHasComposition(view)) {
    applyEditorPresentation(mode, restoreFocus);
    return;
  }
  const session = state.documentSession, path = state.currentFile?.path;
  const pending = pendingEditorPresentation = { cancel: null };
  const deadline = Date.now() + 8000;
  showToast(t('editorPresentationWaiting'), 'info', 8000, pending);
  pending.cancel = afterEditorComposition(view, () => {
    const focus = document.activeElement;
    cancelEditorPresentationChange();
    // Don't pull focus away from another control while replaying a delayed click.
    applyEditorPresentation(mode, restoreFocus && (view.dom.contains(focus) || focus?.matches('[data-editor-presentation]')));
  }, () => {
    if (pendingEditorPresentation !== pending) return false;
    if (!state.editing || codeEditor !== view || state.documentSession !== session || state.currentFile?.path !== path) {
      cancelEditorPresentationChange();
      return false;
    }
    if (Date.now() < deadline || !editorHasComposition(view)) return true;
    cancelEditorPresentationChange();
    showToast(t('editorPresentationStillComposing'), 'warning');
    return false;
  });
}

function applyEditorPresentation(mode, restoreFocus) {
  state.editorPresentation = mode === 'source' ? 'source' : 'live';
  if (state.editorPresentation === 'live') {
    state.formulaDisplay = 'preview';
    localStorage.setItem('formulaDisplay', 'preview');
    if (codeEditor?.state.field(editorFormulaField, false)) codeEditor.dispatch({ effects: setFormulaDisplayEffect.of('preview') });
  }
  localStorage.setItem('editorPresentation', state.editorPresentation);
  if (codeEditor && editorPresentation) {
    codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
  }
  // Couple only an explicit mode action to preview visibility. Manual preview
  // controls and restored layout preferences remain independent afterwards.
  setEditorLayout(state.editorPresentation === 'live' ? 'editor-only' : state.lastSplitLayout, true);
  if (restoreFocus) codeEditor.focus();
}

function setEditorFormulaDisplay(mode) {
  state.formulaDisplay = mode === 'source' ? 'source' : 'preview';
  localStorage.setItem('formulaDisplay', state.formulaDisplay);
  if (codeEditor?.state.field(editorFormulaField, false)) codeEditor.dispatch({ effects: setFormulaDisplayEffect.of(state.formulaDisplay) });
  if (codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
  syncEditorLayoutOptions();
}

function syncEditorDiagramDisplay() {
  if (codeEditor?.state.field(editorDiagramField, false)) codeEditor.dispatch({ effects: setDiagramDisplayEffect.of(state.editing ? state.diagramDisplay : 'source') });
}

function setEditorDiagramDisplay(mode) {
  state.diagramDisplay = mode === 'source' ? 'source' : 'preview';
  localStorage.setItem('diagramDisplay', state.diagramDisplay);
  syncEditorDiagramDisplay(); syncEditorLayoutOptions();
  if (codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
}

function setEditorLayout(layout, silent = false) {
  const wasEditorOnly = state.editorLayout === 'editor-only';
  state.editorLayout = normalizeEditorLayout(layout);
  if (state.editorLayout !== 'editor-only') {
    state.lastSplitLayout = state.editorLayout;
    localStorage.setItem('lastSplitLayout', state.lastSplitLayout);
  }
  document.body.dataset.editorLayout = state.editorLayout;
  localStorage.setItem('editorLayout', state.editorLayout);
  syncEditorLayoutOptions();
  updatePaneResizerVisibility();
  if (state.editorLayout === 'editor-only') suspendEditorPreview();
  else if (wasEditorOnly && state.editing && state.currentFile) renderEditorPreview(editorContent());
  // Reorder visually only: retain the editor, selection, undo and review state.
  codeEditor?.requestMeasure();
  scheduleFormatToolbarLayout();
  if (!silent) showToast(t('editorLayoutChanged', { layout: t(editorLayoutLabel()) }));
  schedulePaneWidthRefresh();
}

function syncDocumentWidthOptions() {
  document.querySelectorAll('#moreMenu button[data-doc-width]').forEach(button => {
    const active = button.dataset.docWidth === state.docWidth;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  const current = $('#docWidthCurrent');
  if (current) current.textContent = t(`width${state.docWidth.charAt(0).toUpperCase()}${state.docWidth.slice(1)}`);
}

function setDocumentWidth(level, silent = false) {
  state.docWidth = normalizeDocWidth(level);
  document.body.dataset.docWidth = state.docWidth;
  localStorage.setItem('docWidth', state.docWidth);
  syncDocumentWidthOptions();
  if (!silent) showToast(t('docWidthChanged', { level: t(`width${state.docWidth.charAt(0).toUpperCase()}${state.docWidth.slice(1)}`) }));
}

function handlePreviewWheelZoom(event) {
  const direction = previewWheelZoomDirection({
    platform: document.documentElement.dataset.platform,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    deltaY: event.deltaY,
  });
  if (!direction) return;
  event.preventDefault();
  setFontScale(state.fontScale + direction * .08);
}

function fileIcon() {
  return '<svg viewBox="0 0 24 24"><path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4M9 12h6M9 15h6"/></svg>';
}

function recentEntry(doc) {
  return { path: doc.path, name: doc.name, directory: doc.packageDirectory || doc.directory || directoryFromDocumentPath(doc.path), exists: true };
}

function recentFilesFromPreferences(prefs) {
  return filesFromPreferencePaths(prefs.recentFiles, prefs.recentFileStatuses);
}

function favoriteFilesFromPreferences(prefs) {
  return filesFromPreferencePaths(prefs.favoriteFiles, prefs.favoriteFileStatuses);
}

function applyRecentPartition(partition) {
  state.recentFiles = partition.files;
  state.pinnedRecentFiles = partition.pinnedPaths;
  if (state.sidebarMode === 'recent') state.files = [...state.recentFiles];
}

function applyLibraryPreferences(prefs) {
  applyRecentPartition(partitionRecentFiles(
    recentFilesFromPreferences(prefs),
    prefs.pinnedRecentFiles || [],
  ));
  state.favoriteFiles = favoriteFilesFromPreferences(prefs);
  if (state.sidebarMode === 'favorites') state.files = [...state.favoriteFiles];
}

async function refreshLibraryFileStatuses() {
  try {
    applyLibraryPreferences(await window.quilliteMarkdown.getPreferences());
    if (state.sidebarMode !== 'explorer' && state.librarySearch.query.trim()) state.librarySearch.key = '';
    renderFileList();
    return true;
  } catch (error) {
    console.warn('Unable to refresh library file statuses', error);
    return false;
  }
}

function addRecentDocument(doc) {
  applyRecentPartition(upsertRecentFile(
    state.recentFiles,
    state.pinnedRecentFiles,
    recentEntry(doc),
  ));
}

function recentLibrarySnapshot() {
  return {
    recentFiles: [...state.recentFiles],
    pinnedRecentFiles: [...state.pinnedRecentFiles],
  };
}

function restoreRecentLibrary(snapshot) {
  applyRecentPartition(partitionRecentFiles(snapshot.recentFiles, snapshot.pinnedRecentFiles));
}

function syncPinnedPathsFromPreferences(prefs) {
  if (!Array.isArray(prefs?.pinnedRecentFiles)) return false;
  applyRecentPartition(partitionRecentFiles(state.recentFiles, prefs.pinnedRecentFiles));
  return true;
}

function samePathOrder(left, right) {
  return left.length === right.length && left.every((path, index) => sameDocumentPath(path, right[index]));
}

function focusPinnedHandle(filePath) {
  requestAnimationFrame(() => {
    libraryViewport.reveal(filePath);
    const handle = [...els.fileList.querySelectorAll('.pin-drag-handle')]
      .find(candidate => sameDocumentPath(decodeURIComponent(candidate.dataset.path), filePath));
    handle?.focus();
  });
}

async function persistPinnedMutation({ snapshot, optimistic, save, errorKey, successKey, successAnnouncement, expectedState, noOpKey, focusPath }) {
  if (pinMutationInProgress || state.removingRecentSelection) return false;
  pinMutationInProgress = true;
  applyRecentPartition(optimistic);
  renderFileList();
  if (focusPath) focusPinnedHandle(focusPath);
  try {
    const savedPreferences = await save(optimistic.pinnedPaths);
    const backendStateApplied = syncPinnedPathsFromPreferences(savedPreferences);
    const refreshed = await refreshLibraryFileStatuses();
    if (expectedState && ((!backendStateApplied && !refreshed) || !expectedState())) {
      showToast(t(noOpKey || errorKey), 'warning');
      return false;
    }
    if (successKey) showToast(t(successKey), 'success');
    const announcement = successAnnouncement?.();
    if (announcement) showToast(announcement, 'info');
    return true;
  } catch (error) {
    reportSilentError(error, 'library.pinned-recent');
    console.warn('Unable to persist pinned recent documents', error);
    restoreRecentLibrary(snapshot);
    renderFileList();
    await refreshLibraryFileStatuses();
    showToast(t(errorKey), 'error');
    return false;
  } finally {
    pinMutationInProgress = false;
    renderFileList();
    if (focusPath) focusPinnedHandle(focusPath);
  }
}

async function setRecentPinnedRecord(filePath, shouldPin) {
  if (pinMutationInProgress) return false;
  const snapshot = recentLibrarySnapshot();
  const optimistic = shouldPin
    ? pinRecentFile(state.recentFiles, state.pinnedRecentFiles, filePath)
    : unpinRecentFile(state.recentFiles, state.pinnedRecentFiles, filePath);
  if (samePathOrder(optimistic.pinnedPaths, snapshot.pinnedRecentFiles)) return true;
  return persistPinnedMutation({
    snapshot,
    optimistic,
    save: () => window.quilliteMarkdown.setRecentPinned(filePath, shouldPin),
    errorKey: 'pinRecentSaveFailed',
    expectedState: () => state.pinnedRecentFiles.some(path => sameDocumentPath(path, filePath)) === shouldPin,
    noOpKey: shouldPin ? 'pinRecentUnavailable' : 'pinRecentSaveFailed',
    successKey: shouldPin ? 'pinRecentAdded' : 'pinRecentRemoved',
    focusPath: shouldPin ? filePath : '',
  });
}

async function removeRecentRecord(filePath) {
  if (state.removingRecentSelection) return;
  await window.quilliteMarkdown.removeRecent(filePath);
  applyRecentPartition(partitionRecentFiles(
    state.recentFiles.filter(file => !sameDocumentPath(file.path, filePath)),
    state.pinnedRecentFiles.filter(path => !sameDocumentPath(path, filePath)),
  ));
  renderFileList();
  await refreshLibraryFileStatuses();
  showToast(t('recentRemoved'), 'success');
}

async function trashLocalFile(path) {
  if (state.trashPendingPath || state.removingRecentSelection || pinMutationInProgress ||
      (state.sidebarMode === 'recent' && state.recentSelection.length > 1)) return;
  const unsafeToClose = () => state.dirty || state.saving || state.documentConflict;
  if (sameDocumentPath(path, state.currentFile?.path) && unsafeToClose()) {
    showToast(t('trashLocalDirty'), 'warning');
    return;
  }
  state.trashPendingPath = path;
  try {
    const result = await window.quilliteMarkdown.trashLibraryFile(state.sidebarMode, state.root || '', path);
    if (result === 'cancelled') return;
    if (result !== 'trashed' && result !== 'trashed-list-stale') throw new Error('UNCONFIRMED');
    const matches = p => document.documentElement.dataset.platform === 'windows' ? sameDocumentPath(path, p) : path === p;
    if (matches(state.currentFile?.path)) {
      if (!unsafeToClose()) closePreview();
      else state.saveAsRequired = true; // Preserve any edits made while the native dialog was open.
    }
    state.explorerFiles = state.explorerFiles.filter(f => !matches(f.path));
    if (state.sidebarMode === 'explorer') state.files = [...state.explorerFiles];
    applyRecentPartition(partitionRecentFiles(state.recentFiles.filter(f => !matches(f.path)), state.pinnedRecentFiles.filter(p => !matches(p))));
    state.favoriteFiles = state.favoriteFiles.filter(f => !matches(f.path));
    if (state.sidebarMode === 'favorites') state.files = [...state.favoriteFiles];
    state.recentSelection = state.recentSelection.filter(p => !matches(p));
    if (matches(state.recentSelectionAnchor)) state.recentSelectionAnchor = '';
    state.librarySearch.key = '';
    renderFileList();
    showToast(t(result === 'trashed' ? 'trashLocalDone' : 'trashListStale'), result === 'trashed' ? 'success' : 'warning');
  } catch {
    showToast(t('trashLocalFailed'), 'warning');
  } finally {
    state.trashPendingPath = '';
  }
}

async function setFavoriteRecord(filePath, shouldFavorite) {
  if (shouldFavorite) await window.quilliteMarkdown.addFavorite(filePath);
  else await window.quilliteMarkdown.removeFavorite(filePath);
  applyLibraryPreferences(await window.quilliteMarkdown.getPreferences());
  renderFileList();
  showToast(t(shouldFavorite ? 'favoriteAdded' : 'favoriteRemoved'), 'success');
}

function updateLibraryHeading() {
  if (state.sidebarMode === 'explorer') {
    els.libraryName.textContent = state.root ? state.root.split(/[\\/]/).pop() : t('resourceExplorer');
  } else {
    els.libraryName.textContent = t(state.sidebarMode === 'favorites' ? 'favoriteDocuments' : 'recentReading');
  }
}

function setSidebarMode(mode) {
  if (normalizeSidebarMode(mode) !== state.sidebarMode) {
    state.recentSelection = [];
    state.recentSelectionAnchor = '';
  }
  state.sidebarMode = normalizeSidebarMode(mode);
  localStorage.setItem('sidebarMode', state.sidebarMode);
  const explorer = state.sidebarMode === 'explorer';
  const favorites = state.sidebarMode === 'favorites';
  state.files = explorer ? [...state.explorerFiles] : favorites ? [...state.favoriteFiles] : [...state.recentFiles];
  els.recentTab.classList.toggle('active', state.sidebarMode === 'recent');
  els.favoritesTab.classList.toggle('active', favorites);
  els.explorerTab.classList.toggle('active', explorer);
  els.recentTab.setAttribute('aria-selected', String(state.sidebarMode === 'recent'));
  els.favoritesTab.setAttribute('aria-selected', String(favorites));
  els.explorerTab.setAttribute('aria-selected', String(explorer));
  els.refreshExplorer.classList.toggle('hidden', !explorer || !state.root);
  updateLibraryHeading();
  renderFileList();
}

function pathIsInsideRoot(filePath) {
  if (!state.root || !filePath) return false;
  const root = normalizeDocumentPath(state.root);
  const target = normalizeDocumentPath(filePath);
  return target === root || target.startsWith(`${root}/`);
}

async function refreshExplorer() {
  if (!state.root) {
    await openFolder();
    return;
  }
  const root = state.root;
  const request = ++state.explorerRequest;
  try {
    const folder = await window.quilliteMarkdown.listFolder(root);
    if (request !== state.explorerRequest || state.root !== root) return;
    state.explorerFiles = folder?.files || [];
    if (state.sidebarMode === 'explorer' && state.librarySearch.query.trim()) state.librarySearch.key = '';
    if (state.sidebarMode === 'explorer') setSidebarMode('explorer');
  } catch (error) {
    if (request !== state.explorerRequest || state.root !== root) return;
    reportSilentError(error, 'folder.refresh');
    console.error(error);
    showToast(t('folderOpenFailed'), 'error');
  }
}

function restoreExplorerAfterFirstPaint(savedRoot) {
  if (!savedRoot) return;
  const request = ++state.explorerRequest;
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    if (request !== state.explorerRequest || state.root !== savedRoot) return;
    try {
      const folder = await window.quilliteMarkdown.listFolder(savedRoot);
      if (request !== state.explorerRequest || state.root !== savedRoot) return;
      state.root = folder?.root || savedRoot;
      state.explorerFiles = folder?.files || [];
      if (state.sidebarMode === 'explorer') setSidebarMode('explorer');
    } catch (error) {
      if (request === state.explorerRequest && state.root === savedRoot) {
        console.warn('Unable to restore resource explorer folder', error);
        state.root = null;
        state.explorerFiles = [];
        setSidebarMode(state.sidebarMode === 'explorer' ? 'recent' : state.sidebarMode);
      }
    }
  }));
}

function renderFileRow(file, pinned = false, reorderable = true) {
  const encodedPath = encodeURIComponent(file.path);
  const nameParts = documentListName(file.name);
  const typeLabel = nameParts.extension.length > 16 ? t('documentTypeFile') : (nameParts.extension || t('documentTypeNoExtension'));
  const typeDescription = nameParts.kind === 'markdown' ? t('markdownDocument')
    : nameParts.kind === 'textpack' ? t('documentTypeTextPack')
      : nameParts.kind === 'textbundle' ? t('documentTypeTextBundle')
        : nameParts.kind === 'text' ? t('documentTypeText') : t('documentTypeFile');
  const absoluteDirectory = directoryFromDocumentPath(file.path);
  const directory = file.directory && file.directory !== '.' ? file.directory : absoluteDirectory;
  const active = sameDocumentPath(state.currentFile?.path, file.path) ? ' active' : '';
  const missing = state.sidebarMode !== 'explorer' && file.exists === false;
  const favorited = isLibraryFavorite(state.favoriteFiles, file.path);
  const sub = state.sidebarMode === 'explorer'
    ? directory
    : missing
      ? t('recentMissing')
      : directory;
  const favoriteMarker = favorited
    ? `<span class="favorite-marker" title="${escapeHtml(t('favorited'))}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg></span>`
    : '';
  const pinMarker = pinned
    ? `<span class="pin-marker" title="${escapeHtml(t('pinnedRecent'))}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 3h8l-1 5 3 3v2H6v-2l3-3-1-5Z"/><path d="M12 13v8"/></svg></span>`
    : '';
  const progress=state.sidebarMode==='recent' && !missing && state.readingMemory?.percent(file.path);
  const resume=progress ? t('resumeReading',{percent:progress}) : '';
  const progressBadge=progress ? `<span class="resume-badge" title="${escapeHtml(resume)}">${progress}%</span>` : '';
  const fullTitle = `${file.name}\n${file.path}\n${resume || t(missing ? 'recentMissingTitle' : 'recentContextHint')}`;
  const itemAttributes = missing
    ? ` aria-disabled="true" data-missing="true" title="${escapeHtml(fullTitle)}" aria-label="${escapeHtml(t('recentMissingAria', { name: file.name }))}"`
    : ` title="${escapeHtml(fullTitle)}" aria-label="${escapeHtml(file.name + ', ' + absoluteDirectory)}"`;
  const pinHandle = pinned && reorderable
    ? `<button class="pin-drag-handle" type="button" data-path="${encodedPath}" aria-label="${escapeHtml(t('reorderPinnedRecent', { name: file.name }))}" title="${escapeHtml(t('reorderPinnedRecent', { name: file.name }))}" aria-keyshortcuts="ArrowUp ArrowDown Escape"${pinMutationInProgress ? ' disabled aria-disabled="true"' : ''}><svg viewBox="0 0 18 24" aria-hidden="true"><circle cx="6" cy="7" r="1.35"/><circle cx="12" cy="7" r="1.35"/><circle cx="6" cy="12" r="1.35"/><circle cx="12" cy="12" r="1.35"/><circle cx="6" cy="17" r="1.35"/><circle cx="12" cy="17" r="1.35"/></svg></button>`
    : '';
  const excerpt = !state.librarySearch?.hideExcerpts && state.librarySearch?.matches?.has(file.path)
    ? '<div class="file-excerpts"></div>' : '';
  return `<div class="file-row${pinned ? ' pinned' : ''}${missing ? ' missing' : ''}" data-path="${encodedPath}">${pinHandle}<button class="file-item${active}" data-path="${encodedPath}"${itemAttributes}><span class="file-icon">${fileIcon()}</span><span class="file-copy"><span class="file-title-line">${pinMarker}${favoriteMarker}<strong>${escapeHtml(nameParts.title)}</strong></span><small class="file-meta-line" title="${escapeHtml(absoluteDirectory)}"><span class="file-type-badge" data-file-kind="${nameParts.kind}" title="${escapeHtml(typeDescription + (nameParts.extension ? ' · ' + nameParts.extension : ''))}">${escapeHtml(typeLabel)}</span>${progressBadge}<span class="file-location">${escapeHtml(sub)}</span></small></span></button>${excerpt}</div>`;
}

function renderRecentFileGroups(files, searching) {
  if (searching) {
    // Preserve relevance order even when a body-only result is pinned.
    const pins = new Set(state.pinnedRecentFiles);
    return libraryViewport.rows(files, file => pins.has(file.path), false);
  }
  const partition = partitionRecentFiles(files, state.pinnedRecentFiles);
  if (!partition.pinnedFiles.length) return libraryViewport.rows(partition.ordinaryFiles);
  const pinnedLabel = escapeHtml(t('pinnedRecentGroup'));
  const ordinaryLabel = escapeHtml(t('ordinaryRecentGroup'));
  const pinnedGroup = `<div class="recent-file-group pinned-file-group" role="group" aria-label="${pinnedLabel}"><div class="recent-group-label">${pinnedLabel}</div><div class="pinned-file-list" data-pinned-list>${libraryViewport.rows(partition.pinnedFiles, true)}</div></div>`;
  const ordinaryGroup = `<div class="recent-file-group ordinary-file-group" role="group" aria-label="${ordinaryLabel}"><div class="recent-group-label">${ordinaryLabel}</div>${libraryViewport.rows(partition.ordinaryFiles)}</div>`;
  return pinnedGroup + (partition.ordinaryFiles.length ? ordinaryGroup : '');
}

function pinnedPathsFromDOM(container) {
  return [...container.querySelectorAll(':scope > .file-row.pinned')]
    .map(row => decodeURIComponent(row.dataset.path));
}

function updatePinnedInsertion(drag) {
  const insertionPoint = [...drag.container.querySelectorAll(':scope > .file-row.pinned:not(.dragging)')]
    .find(row => drag.pointerY < row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2);
  drag.container.insertBefore(drag.row, insertionPoint || null);
}

function pinnedAutoScrollVelocity(drag) {
  const listRect = els.fileList.getBoundingClientRect();
  const pinnedRect = drag.container.getBoundingClientRect();
  const visibleTop = Math.max(listRect.top, pinnedRect.top);
  const visibleBottom = Math.min(listRect.bottom, pinnedRect.bottom);
  if (visibleBottom <= visibleTop) return 0;
  if (pinnedRect.top < listRect.top && drag.pointerY < visibleTop + PIN_AUTO_SCROLL_EDGE) {
    const strength = Math.min(1, (visibleTop + PIN_AUTO_SCROLL_EDGE - drag.pointerY) / PIN_AUTO_SCROLL_EDGE);
    return -Math.max(1, Math.ceil(PIN_AUTO_SCROLL_MAX_SPEED * strength));
  }
  if (pinnedRect.bottom > listRect.bottom && drag.pointerY > visibleBottom - PIN_AUTO_SCROLL_EDGE) {
    const strength = Math.min(1, (drag.pointerY - visibleBottom + PIN_AUTO_SCROLL_EDGE) / PIN_AUTO_SCROLL_EDGE);
    return Math.max(1, Math.ceil(PIN_AUTO_SCROLL_MAX_SPEED * strength));
  }
  return 0;
}

function runPinnedAutoScroll(drag) {
  drag.autoScrollFrame = 0;
  if (pinnedPointerDrag !== drag || !drag.active) return;
  const velocity = pinnedAutoScrollVelocity(drag);
  if (!velocity) return;
  const previousScrollTop = els.fileList.scrollTop;
  els.fileList.scrollTop += velocity;
  if (els.fileList.scrollTop === previousScrollTop) return;
  updatePinnedInsertion(drag);
  drag.autoScrollFrame = requestAnimationFrame(() => runPinnedAutoScroll(drag));
}

function schedulePinnedAutoScroll(drag) {
  if (!drag.autoScrollFrame) drag.autoScrollFrame = requestAnimationFrame(() => runPinnedAutoScroll(drag));
}

function cleanupPinnedPointerDrag(drag) {
  window.removeEventListener('pointermove', handlePinnedPointerMove);
  window.removeEventListener('pointerup', handlePinnedPointerUp);
  window.removeEventListener('pointercancel', handlePinnedPointerCancel);
  drag.captureTarget.removeEventListener('lostpointercapture', handlePinnedLostPointerCapture);
  drag.row.classList.remove('dragging', 'pin-insertion-position');
  drag.handle.classList.remove('grabbing');
  drag.container.classList.remove('reordering');
  document.body.classList.remove('reordering-pins');
  cancelAnimationFrame(drag.autoScrollFrame);
  if (drag.captureTarget.hasPointerCapture?.(drag.pointerId)) drag.captureTarget.releasePointerCapture(drag.pointerId);
}

function cancelPinnedPointerReorder() {
  const drag = pinnedPointerDrag;
  if (!drag) return false;
  pinnedPointerDrag = null;
  cleanupPinnedPointerDrag(drag);
  renderFileList();
  focusPinnedHandle(drag.filePath);
  return true;
}

function handlePinnedPointerMove(event) {
  const drag = pinnedPointerDrag;
  if (!drag || event.pointerId !== drag.pointerId) return;
  if (!drag.active) {
    const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (distance < PIN_DRAG_THRESHOLD) return;
    drag.expanded = libraryViewport.expandForDrag(drag.container);
    drag.active = true;
    drag.captureTarget.setPointerCapture?.(event.pointerId);
    drag.row.classList.add('dragging', 'pin-insertion-position');
    drag.handle.classList.add('grabbing');
    drag.container.classList.add('reordering');
    document.body.classList.add('reordering-pins');
  }
  event.preventDefault();
  drag.pointerY = event.clientY;
  updatePinnedInsertion(drag);
  schedulePinnedAutoScroll(drag);
}

function finishPinnedPointerReorder() {
  const drag = pinnedPointerDrag;
  if (!drag) return;
  const requestedPaths = drag.active ? pinnedPathsFromDOM(drag.container) : drag.snapshot.pinnedRecentFiles;
  pinnedPointerDrag = null;
  cleanupPinnedPointerDrag(drag);
  if (drag.active) {
    suppressPinnedFileClickPath = drag.filePath;
    suppressPinnedFileClickUntil = performance.now() + 350;
    setTimeout(() => {
      if (sameDocumentPath(suppressPinnedFileClickPath, drag.filePath) && performance.now() >= suppressPinnedFileClickUntil) {
        suppressPinnedFileClickPath = '';
        suppressPinnedFileClickUntil = 0;
      }
    }, 400);
  }
  if (!drag.active || samePathOrder(requestedPaths, drag.snapshot.pinnedRecentFiles)) {
    if (drag.expanded) renderFileList();
    return;
  }
  const optimistic = reorderPinnedRecentFiles(state.recentFiles, state.pinnedRecentFiles, requestedPaths);
  void persistPinnedMutation({
    snapshot: drag.snapshot,
    optimistic,
    save: paths => window.quilliteMarkdown.reorderPinnedRecent(paths),
    errorKey: 'pinnedOrderSaveFailed',
    focusPath: drag.filePath,
  });
}

function handlePinnedPointerUp(event) {
  if (event.pointerId === pinnedPointerDrag?.pointerId) finishPinnedPointerReorder();
}

function handlePinnedPointerCancel(event) {
  if (event.pointerId === pinnedPointerDrag?.pointerId) cancelPinnedPointerReorder();
}

function handlePinnedLostPointerCapture(event) {
  if (event.pointerId === pinnedPointerDrag?.pointerId) cancelPinnedPointerReorder();
}

function beginPinnedPointerReorder(event) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || state.recentSelection.length || state.removingRecentSelection || pinMutationInProgress || pinnedPointerDrag) return;
  const row = event.target.closest('.file-row.pinned');
  if (!row) return;
  const handle = row.querySelector('.pin-drag-handle');
  const container = row.closest('[data-pinned-list]');
  if (!handle || !container) return;
  const captureTarget = els.fileList;
  pinnedPointerDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    pointerY: event.clientY,
    filePath: decodeURIComponent(row.dataset.path),
    handle,
    captureTarget,
    row,
    container,
    snapshot: recentLibrarySnapshot(),
    active: false,
    autoScrollFrame: 0,
  };
  window.addEventListener('pointermove', handlePinnedPointerMove);
  window.addEventListener('pointerup', handlePinnedPointerUp);
  window.addEventListener('pointercancel', handlePinnedPointerCancel);
  captureTarget.addEventListener('lostpointercapture', handlePinnedLostPointerCapture);
}

function handlePinnedKeyboardReorder(event) {
  if (event.key === 'Escape' && cancelPinnedPointerReorder()) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || pinMutationInProgress || state.removingRecentSelection || state.recentSelection.length) return;
  event.preventDefault();
  event.stopPropagation();
  const filePath = decodeURIComponent(event.target.closest('.pin-drag-handle').dataset.path);
  const fileName = state.recentFiles.find(file => sameDocumentPath(file.path, filePath))?.name || filePath.split(/[\\/]/).pop();
  const currentIndex = state.pinnedRecentFiles.findIndex(path => sameDocumentPath(path, filePath));
  const nextIndex = currentIndex + (event.key === 'ArrowUp' ? -1 : 1);
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= state.pinnedRecentFiles.length) return;
  const requestedPaths = [...state.pinnedRecentFiles];
  [requestedPaths[currentIndex], requestedPaths[nextIndex]] = [requestedPaths[nextIndex], requestedPaths[currentIndex]];
  const snapshot = recentLibrarySnapshot();
  const optimistic = reorderPinnedRecentFiles(state.recentFiles, state.pinnedRecentFiles, requestedPaths);
  void persistPinnedMutation({
    snapshot,
    optimistic,
    save: paths => window.quilliteMarkdown.reorderPinnedRecent(paths),
    errorKey: 'pinnedOrderSaveFailed',
    successAnnouncement: () => {
      const position = state.pinnedRecentFiles.findIndex(path => sameDocumentPath(path, filePath));
      return position < 0 ? '' : t('pinnedOrderPosition', {
        name: fileName,
        position: position + 1,
        total: state.pinnedRecentFiles.length,
      });
    },
    focusPath: filePath,
  });
}

const libraryViewport = createLibraryViewport(els.fileList, renderFileRow, updateRecentSelectionUI);

function draftAt(path) {
  if (!sameDocumentPath(path,state.currentFile?.path)) return null;
  return {text:state.editing?editorContent():state.currentFile.content, dirty:state.dirty};
}

function syncDraftHit(search,path) {
  const current=draftAt(path);
  if (!current) return;
  const hits=liveHits(current.text,search.plan.query,2);
  if (hits.length) {
    search.matches.add(path);
    search.draftHits.set(path,hits.map(hit=>({...hit,dirty:current.dirty})));
  } else {
    search.matches.delete(path);
    search.draftHits.delete(path);
  }
}

function scheduleDraftSearch() {
  const search = state.librarySearch;
  clearTimeout(search.draftTimer);
  search.draftTimer = setTimeout(() => {
    if (!search.plan || !state.currentFile || !state.editing) return;
    const path = search.plan.paths.find(path => sameDocumentPath(path,state.currentFile.path));
    if (!path) return;
    syncDraftHit(search,path);
    renderSearchProgress();
  }, 350);
}

function librarySearchView() {
  const search = state.librarySearch;
  const query = search.query.trim().toLowerCase();
  const mode = state.sidebarMode;
  const root = mode === 'explorer' ? state.root || '' : '';
  if (!query) search.plan = null;
  else if (!search.plan || search.plan.files !== state.files || search.plan.query !== query) {
    search.plan = planLibrarySearch(state.files, query);
  }
  const paths = search.plan?.paths || [];
  const key = query ? JSON.stringify([mode, root, query, paths, state.currentFile?.path, state.currentFile?.revision]) : '';
  if (key !== search.key) {
    const request = ++search.request;
    clearTimeout(search.draftTimer);
    clearTimeout(search.timer);
    excerpts.reset();
    if (search.running) void window.quilliteMarkdown.searchLibraryFiles(mode, root, '', []).catch(() => {});
    const current=paths.find(p=>sameDocumentPath(p,state.currentFile?.path));
    const disk=current ? paths.filter(p=>p!==current) : paths;
    const nextScope={mode,root,query};
    if (query && search.scope?.query===query && search.scope.mode===mode && search.scope.root===root) {
      search.returnTop=els.fileList.scrollTop || search.returnTop || 0;
    } else search.returnTop=0;
    Object.assign(search, { key, scope:nextScope, pending: !!paths.length, running: false, matches: new Set(), draftHits:new Map(), skipped: 0, failed: false });
    if (paths.length) search.timer = setTimeout(async () => {
      if (current) {
        syncDraftHit(search,current);
        renderSearchProgress();
      }
      search.running = true;
      try {
        const result = disk.length ? await window.quilliteMarkdown.searchLibraryFiles(mode, root, query, disk, request, batch => {
          if (request !== search.request || !search.running || !Array.isArray(batch)) return;
          for (const path of batch) if (path!==current) search.matches.add(path);
          renderSearchProgress();
        }) : {paths:[],skipped:0};
        if (request !== search.request) return;
        const keepDraft=current && search.matches.has(current);
        search.matches = new Set(result.paths.filter(p=>p!==current));
        if (keepDraft) search.matches.add(current);
        search.skipped = result.skipped;
      } catch {
        if (request !== search.request) return;
        search.failed = true;
      }
      search.pending = search.running = false;
      renderSearchProgress();
      if (search.returnTop) {
        els.fileList.scrollTop=search.returnTop;
        libraryViewport.paint();
        search.returnTop=0;
      }
    }, 200);
  }
  search.visible = search.plan ? search.plan.visible(search.matches) : state.files;
  const status = $('#librarySearchStatus');
  status.classList.toggle('hidden', !query);
  const statusKey = search.pending ? (search.visible.length ? 'librarySearchingFound' : 'librarySearching') : search.failed ? 'librarySearchFailed' : search.skipped ? 'librarySearchPartial' : 'librarySearchCount';
  status.textContent = query ? t(statusKey, { count: search.visible.length, skipped: search.skipped }) : '';
  $('#clearLibrarySearch').classList.toggle('hidden', !search.query);
  return search.visible;
}

// A batch arriving between pointerdown and click must not replace the
// pressed button and swallow the user's first click on an early result.
let searchRowPointer = null, deferredSearchPaint = 0;
function releaseSearchRow(event) {
  if (searchRowPointer === null || (event.pointerId !== undefined && event.pointerId !== searchRowPointer)) return;
  searchRowPointer = null;
  const request = deferredSearchPaint;
  deferredSearchPaint = 0;
  if (request) requestAnimationFrame(() => {
    if (request === state.librarySearch.request) renderSearchProgress();
  });
}

function renderSearchProgress() {
  if (searchRowPointer !== null) {
    deferredSearchPaint = state.librarySearch.request;
    return;
  }
  const list = els.fileList;
  const top = list.getBoundingClientRect().top;
  const anchor = list.scrollTop > 0 && [...list.querySelectorAll('.file-row')].find(row => row.getBoundingClientRect().bottom > top);
  const offset = anchor && anchor.getBoundingClientRect().top - top;
  const focused = list.contains(document.activeElement) ? document.activeElement : null;
  renderFileList(true);
  if (anchor) libraryViewport.restore(decodeURIComponent(anchor.dataset.path), offset);
  if (focused?.dataset.path) {
    const selector = focused.matches('.pin-drag-handle') ? '.pin-drag-handle' : '.file-item';
    [...list.querySelectorAll(selector)].find(el => el.dataset.path === focused.dataset.path)?.focus({ preventScroll: true });
  }
}

function renderFileList(progress = false) {
  if (!progress) closeRecentContextMenu();
  const files = librarySearchView();
  const searching = !!state.librarySearch.query.trim();
  libraryViewport.reset(state.fontScale, searching && !state.librarySearch.hideExcerpts);
  if (!files.length) {
    const emptyKey = state.sidebarMode === 'explorer' ? 'emptyExplorer' : state.sidebarMode === 'favorites' ? 'emptyFavorites' : 'emptyRecent';
    els.fileList.innerHTML = searching ? '' : `<div class="empty-list">${t(emptyKey)}</div>`;
    updateRecentSelectionUI();
    return;
  }
  els.fileList.innerHTML = state.sidebarMode === 'recent'
    ? renderRecentFileGroups(files, searching)
    : libraryViewport.rows(files);
  libraryViewport.attach();
  updateRecentSelectionUI();
}

function handleFileListClick(event) {
  const button = event.target.closest('.file-item');
  if (!button) return;
  const filePath = decodeURIComponent(button.dataset.path);
  if (state.sidebarMode === 'recent' && state.removingRecentSelection) return;
  if (state.sidebarMode === 'recent' && (event.ctrlKey || event.metaKey || event.shiftKey)) {
    event.preventDefault();
    if (pinMutationInProgress) return;
    selectRecentFile(filePath, event);
    updateRecentSelectionUI();
    return;
  }
  state.recentSelection = [];
  state.recentSelectionAnchor = state.sidebarMode === 'recent' ? filePath : '';
  updateRecentSelectionUI();
  if (button.dataset.missing === 'true') return;
  if (suppressPinnedFileClickPath && performance.now() < suppressPinnedFileClickUntil && sameDocumentPath(suppressPinnedFileClickPath, filePath)) {
    suppressPinnedFileClickPath = '';
    suppressPinnedFileClickUntil = 0;
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  if (!sameDocumentPath(filePath,state.currentFile?.path)) void loadFile(filePath);
}

async function openLibraryHit(path, query, saved, ordinal) {
  const same=sameDocumentPath(state.currentFile?.path,path);
  if (!sameDocumentPath(state.currentFile?.path, path) && !await loadFile(path)) return;
  if (!sameDocumentPath(state.currentFile?.path,path) || state.librarySearch.query.trim().toLowerCase()!==query) return;
  const hits=liveHits(draftAt(path).text,query);
  const hit=resolveHit(hits,saved,ordinal);
  if (!hit) { showToast(t('hitChanged'),'info'); return; }
  cancelReadingPositionRestore();
  if (!state.editing) {
    const origin=same && readingHistory.capture();
    revealReaderLayout(els.content);
    if (!locateVisibleHit(els.content,$('.reader-pane'),query,hit,hits.indexOf(hit),previewLineTarget(els.content,hit.line)))
      showToast(t('sourceOnlyHit'),'info');
    else if (origin) navigation.visit(origin);
    return;
  }
  codeEditor.dispatch({ selection:{anchor:hit.index, head:hit.index + hit.length},
    effects: EditorView.scrollIntoView(hit.index,{y:'center'}) });
  codeEditor.focus();
}

function selectRecentFile(path, event) {
  const files = state.librarySearch.visible;
  if (event.shiftKey) {
    state.recentSelection = rangeRecentSelection(state.recentSelection, state.recentSelectionAnchor, path, files, event.ctrlKey || event.metaKey);
    if (!files.some(file => sameDocumentPath(file.path, state.recentSelectionAnchor))) state.recentSelectionAnchor = path;
  } else {
    state.recentSelection = toggleRecentSelection(state.recentSelection, path, files);
    state.recentSelectionAnchor = path;
  }
}

function updateRecentSelectionUI() {
  state.recentSelection = retainRecentSelection(state.recentSelection, state.librarySearch.query.trim() ? state.librarySearch.visible : state.recentFiles);
  if (!state.recentFiles.some(file => sameDocumentPath(file.path, state.recentSelectionAnchor))) state.recentSelectionAnchor = '';
  const recent = state.sidebarMode === 'recent';
  const count = state.recentSelection.length;
  $('#recentSelectionHint').classList.toggle('hidden', !recent);
  $('#recentSelectionActions').classList.toggle('hidden', !recent || !count);
  $('#recentSelectionCount').textContent = t('recentSelectedCount', { count });
  $('#clearSelectedRecent').disabled = state.removingRecentSelection || pinMutationInProgress;
  $('#cancelRecentSelection').disabled = state.removingRecentSelection;
  els.fileList.querySelectorAll('.file-item').forEach(button => {
    const selected = recent && state.recentSelection.some(path => sameDocumentPath(path, decodeURIComponent(button.dataset.path)));
    button.classList.toggle('bulk-selected', selected);
    if (recent) button.setAttribute('aria-pressed', String(selected));
    else button.removeAttribute('aria-pressed');
    // Unavailable files cannot open, but their recent record can be selected.
    if (recent && button.dataset.missing === 'true') button.removeAttribute('aria-disabled');
  });
}

async function clearSelectedRecentRecords() {
  if (state.sidebarMode !== 'recent' || state.removingRecentSelection || pinMutationInProgress) return;
  let paths = retainRecentSelection(state.recentSelection, state.recentFiles);
  if (!paths.length) return;
  // Lock before the asynchronous prompt: repeated menu/keyboard actions must
  // not start duplicate preference writes. This Wails macOS host does not
  // implement WKWebView's JavaScript confirm delegate.
  state.removingRecentSelection = true;
  closeRecentContextMenu();
  updateRecentSelectionUI();
  try {
    const dialog = $('#recentClearDialog');
    $('#recentClearDescription').textContent = t('recentBatchConfirm', { count: paths.length });
    dialog.returnValue = 'cancel';
    const confirmed = await new Promise(resolve => {
      dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
      dialog.showModal();
    });
    if (!confirmed || state.sidebarMode !== 'recent' || pinMutationInProgress) return;
    // Background refresh may have removed records while confirmation was open.
    // Never include records newly selected after the original request.
    paths = retainRecentSelection(paths, state.recentFiles);
    if (!paths.length) return;
    const { removed, failed } = await removeRecentSelection(paths, path => window.quilliteMarkdown.removeRecent(path));
    const remains = path => !removed.some(item => sameDocumentPath(item, path));
    applyRecentPartition(partitionRecentFiles(state.recentFiles.filter(file => remains(file.path)), state.pinnedRecentFiles.filter(remains)));
    state.recentSelection = state.recentSelection.filter(remains);
    showToast(t(failed.length ? 'recentBatchFailed' : 'recentBatchRemoved', { count: removed.length, failed: failed.length }), failed.length ? 'warning' : 'success');
  } finally {
    state.removingRecentSelection = false;
    renderFileList();
    if (state.sidebarMode === 'recent') {
      if (state.recentSelection.length) $('#clearSelectedRecent').focus();
      else els.recentTab.focus();
    }
  }
}

function escapeHtml(value = '') {
  return value.replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
}

async function revealFileInFolder(filePath) {
  try {
    await window.quilliteMarkdown.showInFolder(filePath);
  } catch (error) {
    console.warn('Unable to show file in folder', error);
    showToast(t('recentRevealFailed'), 'error');
  }
}

async function editRecentDocument(filePath) {
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  try {
    const doc = await readDocumentForOpen(request, () => window.quilliteMarkdown.openRecentFile(filePath));
    if (!doc) return;
    await toggleEditor(true);
  } catch (error) {
    if (request.id !== state.documentOpenRequest) return;
    if (isMissingDocumentError(error)) {
      await refreshLibraryFileStatuses();
      showToast(t('recentMissingTitle'), 'warning');
      return;
    }
    if (isMacAccessNotGrantedError(error)) {
      showToast(t('macAccessNotGranted'), 'warning');
      return;
    }
    reportSilentError(error, 'document.open-recent');
    showToast(t('openFailed'), 'error');
    console.error(error);
  }
}

function collectDocumentHeadings(container) {
  const headings = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .filter(heading => !heading.closest('[data-dynamic-toc]'));
  headings.forEach((heading, index) => { heading.id = slugify(heading.textContent, index); });
  return headings;
}

function scrollReaderToHeading(target, behavior = 'smooth') {
  cancelReadingPositionRestore();
  revealReaderLayout(els.content);
  const heading = typeof target === 'string'
    ? [...els.content.querySelectorAll('h1, h2, h3, h4, h5, h6')].find(item => item.id === target)
    : target;
  const reader = $('.reader-pane');
  if (!heading || !reader || !els.content.contains(heading)) return false;
  state.navigation?.visit(state.readingMemory.capture());
  const top = reader.scrollTop + heading.getBoundingClientRect().top - reader.getBoundingClientRect().top - 28;
  reader.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

function scrollPreviewContainerToHeading(container, target, behavior = 'smooth') {
  if (container === els.content) return scrollReaderToHeading(target, behavior);
  const heading = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')].find(item => item.id === target);
  const scroller = container.closest('.editor-preview-scroll');
  if (!heading || !scroller) return false;
  const top = scroller.scrollTop + heading.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 22;
  scroller.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

const tocHeadingTitles = new WeakMap();
function tocHeadingTitle(heading) {
  if (heading.tocTitle) return heading.tocTitle;
  if (!tocHeadingTitles.has(heading)) tocHeadingTitles.set(heading, createTocTitle(heading));
  return tocHeadingTitles.get(heading);
}

function tocItems(headings) {
  return headings.map(heading => ({
    id: heading.id,
    text: tocHeadingTitle(heading).text,
    title: tocHeadingTitle(heading),
    level: Number(heading.tagName.slice(1)),
    children: []
  }));
}

function tocTreeItems(headings) {
  return buildTocTree(tocItems(headings));
}

function renderDynamicTocs(container, headings = collectDocumentHeadings(container)) {
  const tree = tocTreeItems(headings);
  const renderList = nodes => {
    const list = document.createElement('ol');
    for (const node of nodes) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${node.id}`;
      link.dataset.target = node.id;
      link.innerHTML = tocTitleHTML(node.title);
      item.append(link);
      if (node.children.length) item.append(renderList(node.children));
      list.append(item);
    }
    return list;
  };
  container.querySelectorAll('[data-dynamic-toc]').forEach(placeholder => {
    placeholder.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = t('dynamicTocTitle');
    placeholder.append(title);
    if (tree.length) placeholder.append(renderList(tree));
  });
}

const compactTocMediaQuery = window.matchMedia?.('(max-width: 1120px)');

function narrowTocWindow() {
  return compactTocMediaQuery?.matches ?? window.innerWidth <= 1120;
}

function isCompactTocLayout() {
  return narrowTocWindow() || (state.editing && !state.editorTocPinned);
}

function editorTocVisible() {
  return state.editing && (state.compactTocOpen || !isCompactTocLayout());
}

function syncEditorTocPin() {
  const pin = els.pinEditorToc;
  pin.classList.toggle('hidden', !state.editing || narrowTocWindow());
  pin.setAttribute('aria-pressed', String(state.editorTocPinned));
  pin.title = t(state.editorTocPinned ? 'unpinEditorToc' : 'pinEditorToc');
  pin.setAttribute('aria-label', pin.title);
}

function syncCompactTocControls(tocAvailable = state.tocAvailable) {
  state.tocAvailable = Boolean(tocAvailable && state.currentFile);
  els.appShell.classList.toggle('editor-outline-mode', state.editing);
  const compact = isCompactTocLayout();
  els.appShell.classList.toggle('editor-outline-pinned', state.editing && !compact);
  syncEditorTocPin();
  if (!compact || !state.tocAvailable) state.compactTocOpen = false;
  const open = compact && state.tocAvailable && state.compactTocOpen;
  const wideCollapsed = !state.editing && !compact && state.tocAvailable && state.tocPanelCollapsed;
  const expanded = state.tocAvailable && (compact ? open : !wideCollapsed);
  els.tocPanel.classList.toggle('compact-open', open);
  els.tocPanel.classList.toggle('collapsed', wideCollapsed);
  els.compactTocButton.classList.toggle('hidden', !state.tocAvailable || (!compact && !wideCollapsed));
  els.compactTocButton.classList.toggle('compact-open', open);
  els.compactTocButton.setAttribute('aria-expanded', String(expanded));
  els.compactTocButton.setAttribute('aria-label', t(expanded ? 'closeCompactToc' : 'openCompactToc'));
  els.compactTocButton.title = t(expanded ? 'closeCompactToc' : 'openCompactToc');
  els.compactTocBackdrop.classList.toggle('hidden', !compact || !state.tocAvailable);
  els.compactTocBackdrop.classList.toggle('compact-open', open);
  els.tocPanel.setAttribute('aria-hidden', String(!expanded));
  els.tocPanel.inert = !expanded;
}

function setCompactTocOpen(open, restoreFocus = false) {
  if (comparison.active()) return;
  if (open && state.editing) renderToc();
  state.compactTocOpen = Boolean(open && isCompactTocLayout() && state.tocAvailable);
  syncCompactTocControls();
  if (state.compactTocOpen) scheduleActiveTocRefresh();
  if (!state.compactTocOpen && restoreFocus && !els.compactTocButton.classList.contains('hidden')) {
    requestAnimationFrame(() => els.compactTocButton.focus({ preventScroll: true }));
  }
}

function setWideTocCollapsed(collapsed) {
  if (comparison.active()) return;
  if (state.editing || isCompactTocLayout() || !state.tocAvailable) return;
  state.tocPanelCollapsed = Boolean(collapsed);
  localStorage.setItem('tocPanelCollapsed', String(state.tocPanelCollapsed));
  syncCompactTocControls();
  updatePaneResizerVisibility();
  schedulePaneWidthRefresh();
  requestAnimationFrame(() => {
    const target = state.tocPanelCollapsed ? els.compactTocButton : els.closeCompactToc;
    target?.focus({ preventScroll: true });
  });
}

function handleCompactTocLayoutChange() {
  state.compactTocOpen = false;
  // A document can change while the drawer is closed on a narrow screen.
  if (editorTocVisible()) {
    renderToc();
    return;
  }
  syncCompactTocControls();
  updatePaneResizerVisibility();
  applyPaneWidths();
}

function inertInlineTocLabel(source) {
  // Detached elements still belong to the active document and can fetch eager
  // images before title extraction discards them. Template contents are inert:
  // inspect text/math metadata without ever activating document resources.
  const template = document.createElement('template');
  template.innerHTML = DOMPurify.sanitize(marked.parseInline(source));
  return template.content;
}

let outlineDocument = null, outlineHeadings = [], outlineRefreshTimer, outlineParserLimited = false;
let pendingOutlineChanges = null;
// Keyboard/click navigation can change chapters without scrolling. Once the
// viewport moves independently, follow its top again instead of a stale caret.
let followOutlineCaret = false;
function currentEditorHeadings() {
  if (!codeEditor) return [];
  if (outlineDocument !== codeEditor.state.doc) {
    const doc = codeEditor.state.doc;
    let headings;
    try {
      headings = editorOutline(doc.toString());
    } catch (error) {
      if (!isParserStackLimit(error)) throw error;
      // Cache failure for this immutable document, not the entire editor session.
      // Scroll/selection updates must not retry the same failing parse.
      outlineParserLimited = true;
      outlineDocument = doc;
      outlineHeadings = [];
      return outlineHeadings;
    }
    outlineParserLimited = false;
    outlineHeadings = headings.map((heading, index) => {
      try {
        const label = inertInlineTocLabel(heading.text);
        return { ...heading, id: slugify(label.textContent, index), textContent: label.textContent, tagName: `H${heading.level}`, tocTitle: createTocTitle(label) };
      } catch (error) {
        if (!isParserStackLimit(error)) throw error;
        // tocTitleHTML escapes text parts. Never mount the raw heading as HTML.
        const text = heading.text;
        return { ...heading, id: slugify(text, index), textContent: text, tagName: `H${heading.level}`, tocTitle: {parts: [{text}], text, hasMath: false} };
      }
    });
    outlineDocument = doc;
  }
  return outlineHeadings;
}

function resetEditorOutline() {
  clearTimeout(outlineRefreshTimer);
  pendingOutlineChanges = null;
  outlineDocument = null;
  outlineHeadings = [];
}

function scheduleEditorOutline(changes) {
  clearTimeout(outlineRefreshTimer);
  // Do not retain old ropes or reparse an outline on every hidden keystroke.
  outlineDocument = null; outlineHeadings = [];
  if (!editorTocVisible()) return;
  // Keep offsets only, not the old document or pasted text. During the delay
  // IDs can be reused by a newly inserted heading of the same name.
  pendingOutlineChanges = pendingOutlineChanges?.composeDesc(changes.desc) ?? changes.desc;
  const session = state.documentSession;
  outlineRefreshTimer = setTimeout(() => {
    if (editorTocVisible() && state.documentSession === session) renderToc();
  }, 300);
}

function scrollEditorToHeading(id, displayed) {
  const original = displayed.find(item => item.id === id);
  if (!original || !codeEditor) return false;
  const from = pendingOutlineChanges
    ? pendingOutlineChanges.mapPos(original.from, 1, MapMode.TrackAfter)
    : original.from;
  if (from == null) return false;
  const heading = currentEditorHeadings().find(item => item.from === from);
  if (!heading) return false;
  cancelReadingPositionRestore();
  codeEditor.dispatch({ selection: { anchor: heading.from }, effects: EditorView.scrollIntoView(heading.from, { y: 'start', yMargin: 28 }) });
  codeEditor.focus();
  return true;
}

let allReaderTocHeadings = [], trackedTocHeadings = [], trackedTocLinks = new Map();
let trackedActiveTocLink = null, trackedActiveTocNodes = [];
let activeTocNeedsReveal = false;

function resetTocTracking(headings = []) {
  allReaderTocHeadings = state.editing ? [] : headings;
  trackedTocHeadings = readerFlowHeadings(allReaderTocHeadings, els.content);
  trackedTocLinks = new Map([...els.toc.querySelectorAll('a[data-target]')].map(link => [link.dataset.target, link]));
  trackedActiveTocLink = null;
  trackedActiveTocNodes = [];
}

function setActiveTocLink(link) {
  if (trackedActiveTocLink === link) return;
  trackedActiveTocLink?.classList.remove('active');
  for (const node of trackedActiveTocNodes) node.classList.remove('contains-active');
  trackedActiveTocLink = link;
  trackedActiveTocNodes = [];
  link?.classList.add('active');
  for (let node = link?.closest('.toc-node'); node; node = node.parentElement?.closest('.toc-node')) {
    node.classList.add('contains-active');
    trackedActiveTocNodes.push(node);
  }
}

function renderToc() {
  clearTimeout(outlineRefreshTimer);
  pendingOutlineChanges = null;
  const headings = state.editing ? currentEditorHeadings() : collectDocumentHeadings(els.content);
  const allItems = tocItems(headings);
  const query = state.tocQuery.trim();
  const tree = state.tocMode === 'flat'
    ? allItems.filter(item => !query || item.text.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
    : filterTocTree(tocTreeItems(headings), query);
  const collapsed = readCollapsedToc(localStorage, state.currentFile?.path);
  const renderNodes = nodes => `<ul class="toc-tree">${nodes.map(node => {
    const hasChildren = node.children.length > 0;
    const isCollapsed = hasChildren && !query && collapsed.has(node.id);
    const title = tocTitleHTML(node.title, query);
    const toggle = state.tocMode === 'tree' && hasChildren
      ? `<button type="button" class="toc-toggle" data-toc-toggle="${escapeHtml(node.id)}" aria-expanded="${String(!isCollapsed)}" aria-label="${escapeHtml(t(isCollapsed ? 'expandTocSection' : 'collapseTocSection', { title: node.text }))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`
      : '<span class="toc-toggle-placeholder" aria-hidden="true"></span>';
    const children = state.tocMode === 'tree' && hasChildren
      ? `<div class="toc-children${isCollapsed ? ' hidden' : ''}">${renderNodes(node.children)}</div>`
      : '';
    return `<li class="toc-node level-${node.level}${isCollapsed ? ' collapsed' : ''}" data-toc-node="${escapeHtml(node.id)}"><div class="toc-row">${toggle}<a href="#${escapeHtml(node.id)}" data-target="${escapeHtml(node.id)}"><span class="toc-link-text${node.title.hasMath ? ' has-math' : ''}">${title}</span></a></div>${children}</li>`;
  }).join('')}</ul>`;
  els.toc.innerHTML = renderNodes(tree);
  resetTocTracking(headings);
  els.toc.classList.toggle('is-flat', state.tocMode === 'flat');
  els.tocEmpty.classList.toggle('hidden', tree.length > 0);
  els.tocEmpty.dataset.i18n = state.editing && outlineParserLimited ? 'tocParserLimit' : 'tocNoMatches';
  els.tocEmpty.textContent = t(els.tocEmpty.dataset.i18n);
  els.clearTocSearch.classList.toggle('hidden', !query);
  document.querySelectorAll('[data-toc-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tocMode === state.tocMode)));
  const tocAvailable = state.editing || headings.length >= 2 || !$('#showMarks').hidden;
  els.tocPanel.classList.toggle('hidden', !tocAvailable);
  syncCompactTocControls(tocAvailable);
  updatePaneResizerVisibility();
  // Visibility already schedules a width refresh. Do not force layout here
  // and repeat the same measurement again in the scheduled frame.
  els.toc.querySelectorAll('[data-toc-toggle]').forEach(button => button.addEventListener('click', () => {
    const node = button.closest('.toc-node');
    const children = node?.querySelector(':scope > .toc-children');
    if (!node || !children) return;
    const isCollapsed = node.classList.toggle('collapsed');
    children.classList.toggle('hidden', isCollapsed);
    button.setAttribute('aria-expanded', String(!isCollapsed));
    button.setAttribute('aria-label', t(isCollapsed ? 'expandTocSection' : 'collapseTocSection', {
      title: node.querySelector(':scope > .toc-row a')?.textContent || ''
    }));
    if (isCollapsed) collapsed.add(node.dataset.tocNode);
    else collapsed.delete(node.dataset.tocNode);
    writeCollapsedToc(localStorage, state.currentFile?.path, collapsed);
    scheduleActiveTocRefresh();
  }));
  els.toc.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    if (!(state.editing ? scrollEditorToHeading(link.dataset.target, headings) : scrollReaderToHeading(link.dataset.target))) return;
    setActiveTocLink(link);
    if (isCompactTocLayout()) setCompactTocOpen(false);
  }));
  scheduleActiveTocRefresh();
}

function updateActiveToc() {
  if (!state.currentFile) return;
  // Scroll events must not bypass the typing debounce or use old offsets.
  if (state.editing && (!editorTocVisible() || !codeEditor || outlineDocument !== codeEditor.state.doc)) return;
  const headings = state.editing ? outlineHeadings : trackedTocHeadings;
  const reader = state.editing ? codeEditor.scrollDOM : $('.reader-pane');
  const max = reader.scrollHeight - reader.clientHeight;
  const scrollTop = reader.scrollTop;
  const readerHeight = reader.clientHeight;
  const readerTop = reader.getBoundingClientRect().top;
  const useCaret = state.editing && followOutlineCaret;
  let boundary = readerTop + 42;
  if (state.editing) {
    boundary = useCaret ? codeEditor.state.selection.main.head
      : codeEditor.lineBlockAtHeight(Math.max(0, boundary - codeEditor.documentTop)).to;
  }
  const atBottom = !useCaret && max > 0 && scrollTop >= max - 2;
  const index = atBottom ? headings.length - 1 : activeHeadingIndex(headings, heading => state.editing
    ? heading.from <= boundary
    : heading.getBoundingClientRect().top <= boundary);
  const activeLink = trackedTocLinks.get(headings[index]?.id) || null;
  const tocScroller = state.editing ? els.toc : els.tocPanel;
  let scrollDelta = 0;
  // Read before writing classes. Within the same chapter there is no need to
  // touch every directory entry, force another layout, or undo manual TOC scroll.
  if (activeLink && (activeLink !== trackedActiveTocLink || activeTocNeedsReveal)
      && !activeLink.closest('.toc-children.hidden') && !els.tocPanel.inert && $('#readerMarks').hidden) {
    const linkRect = activeLink.getBoundingClientRect();
    const panelRect = tocScroller.getBoundingClientRect();
    const viewportTop = panelRect.top + tocScroller.clientTop;
    const viewportBottom = viewportTop + tocScroller.clientHeight;
    scrollDelta = scrollDeltaForBounds({
      itemTop: linkRect.top,
      itemBottom: linkRect.bottom,
      viewportTop,
      viewportBottom,
    });
  }
  activeTocNeedsReveal = false;
  setActiveTocLink(activeLink);
  if (scrollDelta) tocScroller.scrollTop += scrollDelta;
  if (state.editing) return;
  const progress = max > 0 ? (scrollTop / max) * 100 : 100;
  els.progressBar.style.width = `${progress}%`;
  els.backToTop.classList.toggle('visible', !state.editing && scrollTop > Math.min(460, readerHeight * .55));
}

let activeTocRefreshFrame;
function scheduleActiveTocRefresh(event) {
  if (event?.type !== 'scroll') activeTocNeedsReveal = true;
  if (activeTocRefreshFrame !== undefined) return;
  activeTocRefreshFrame = requestAnimationFrame(() => {
    activeTocRefreshFrame = undefined;
    updateActiveToc();
  });
}

function updateWindowTitle() {
  const name = state.currentFile?.name || t('appName');
  const title = `${state.dirty ? '● ' : ''}${name} · ${t('appName')}`;
  if (document.title !== title) document.title = title;
}

let lastDirtyBridgeUpdate;
function setDirty(dirty) {
  state.dirty = Boolean(dirty) || Boolean(state.documentConflict);
  if (!lastDirtyBridgeUpdate || lastDirtyBridgeUpdate.session !== state.documentSession || lastDirtyBridgeUpdate.dirty !== state.dirty) {
    // This global native flag only needs each transition, not one bridge
    // request per keystroke. Always initialize it for a new document.
    const update = { session: state.documentSession, dirty: state.dirty };
    lastDirtyBridgeUpdate = update;
    Promise.resolve(window.quilliteMarkdown.setDirty(update.dirty)).catch(() => {
      if (lastDirtyBridgeUpdate === update) lastDirtyBridgeUpdate = undefined;
    });
  }
  const label = t(state.documentConflict ? 'conflictPaused' : state.dirty ? 'unsaved' : 'saved');
  if (els.editorSaveState.textContent !== label) els.editorSaveState.textContent = label;
  if (els.editorSaveState.title) els.editorSaveState.title = '';
  if (els.editorSaveState.classList.contains('dirty') !== state.dirty) els.editorSaveState.classList.toggle('dirty', state.dirty);
  updateWindowTitle();
}

function cancelScheduledEditorPreview() {
  clearTimeout(renderEditorPreview.timer);
  if (renderEditorPreview.idleHandle && typeof window.cancelIdleCallback === 'function') {
    window.cancelIdleCallback(renderEditorPreview.idleHandle);
  }
  renderEditorPreview.idleHandle = 0;
}

// Every DOM replacement/close must retire both pending work and live charts.
function releaseRenderedResources(container) {
  imageConsentPlans.delete(container);
  releaseLocalVideos(container);
  clearPreviewSourceMap(container);
  cancelReaderWork(container);
  cancelPreviewImages(container);
  cancelMermaidRendering(container);
  releaseEChartsDiagrams(container);
}

function suspendEditorPreview() {
  renderEditorPreview.displayed = null;
  imageConsentPlans.delete(els.editorPreview);
  releaseLocalVideos(els.editorPreview);
  clearPreviewSourceMap(els.editorPreview);
  hidePreviewLocateHint();
  cancelScheduledEditorPreview();
  renderEditorPreview.generation = (renderEditorPreview.generation || 0) + 1;
  cancelMermaidRendering(els.editorPreview);
  cancelPreviewImages(els.editorPreview);
  releaseEChartsDiagrams(els.editorPreview);
  els.editorPreview.replaceChildren();
}

function scheduleEditorPreview(performance) {
  cancelScheduledEditorPreview();
  if (comparison.active()) return;
  if (state.editorLayout === 'editor-only') return;
  const requestedSession = state.documentSession;
  const requestedPath = state.currentFile?.path;
  const render = () => {
    renderEditorPreview.idleHandle = 0;
    if (state.editorLayout === 'editor-only' || !state.editing || requestedSession !== state.documentSession || !sameDocumentPath(requestedPath, state.currentFile?.path)) return;
    const content = editorContent();
    state.currentFile.content = content;
    state.currentDocumentHasDiagrams = documentHasDiagrams(content);
    renderEditorPreview(content, { reserveImages: true });
  };
  renderEditorPreview.timer = setTimeout(() => {
    if (performance.idlePreview && typeof window.requestIdleCallback === 'function') {
      renderEditorPreview.idleHandle = window.requestIdleCallback(render, { timeout: 700 });
    } else {
      render();
    }
  }, performance.previewDelay);
}

function cancelScheduledRecoverySnapshot() {
  clearTimeout(scheduleRecoverySnapshot.timer);
  scheduleRecoverySnapshot.timer = 0;
}

let recoveryWriteQueue = Promise.resolve();
function serializeRecoveryWrite(operation) {
  const result = recoveryWriteQueue.then(operation, operation);
  recoveryWriteQueue = result.catch(() => undefined);
  return result;
}

function recoverySnapshotCurrent(snapshot, session) {
  return session === state.documentSession && state.currentFile
    && sameDocumentPath(snapshot.path, state.currentFile.path)
    && snapshot.content === (state.editing ? editorContent() : state.currentFile.content)
    && (snapshot.baseRevision || '') === (state.currentFile.revision || '')
    && (snapshot.bundleSessionId || '') === (state.currentFile.bundleSessionId || '')
    && Boolean(snapshot.conflict) === Boolean(state.documentConflict);
}

function persistCurrentRecoverySnapshot(snapshot, session) {
  return serializeRecoveryWrite(async () => {
    if (!recoverySnapshotCurrent(snapshot, session)) return false;
    await window.quilliteMarkdown.saveRecoverySnapshot(snapshot);
    return true;
  });
}

async function flushBundleRecoverySnapshot(snapshot, session) {
  cancelScheduledRecoverySnapshot();
  const stored = await persistCurrentRecoverySnapshot(snapshot, session);
  return Boolean(stored && recoverySnapshotCurrent(snapshot, session));
}

async function clearRecoverySnapshot() {
  cancelScheduledRecoverySnapshot();
  lastRecoveryContent = '';
  lastRecoveryContext = '';
  try {
    await serializeRecoveryWrite(async () => {
      await window.quilliteMarkdown.clearRecoverySnapshot();
      lastRecoveryContent = ''; lastRecoveryContext = '';
    });
  } catch (error) {
    reportSilentError(error, 'document.recovery-clear');
  }
}

function scheduleRecoverySnapshot(performance = documentPerformanceProfile(codeEditor?.state.doc.length || 0)) {
  cancelScheduledRecoverySnapshot();
  const requestedSession = state.documentSession;
  const requestedPath = state.currentFile?.path;
  scheduleRecoverySnapshot.timer = setTimeout(async () => {
    scheduleRecoverySnapshot.timer = 0;
    if ((!state.editing && !state.documentConflict) || !state.dirty || requestedSession !== state.documentSession || !sameDocumentPath(requestedPath, state.currentFile?.path)) return;
    const content = state.editing ? editorContent() : state.currentFile.content;
    if (content === state.savedContent && !state.documentConflict) {
      state.currentFile.content = content;
      setDirty(false);
      await clearRecoverySnapshot();
      return;
    }
    const recoveryContext = JSON.stringify([requestedPath, state.currentFile.revision || '', Boolean(state.documentConflict), state.currentFile.bundleSessionId || '']);
    if (content === lastRecoveryContent && recoveryContext === lastRecoveryContext) return;
    const snapshot = {
      path: state.currentFile.path,
      name: state.currentFile.name,
      directory: state.currentFile.directory,
      baseRevision: state.currentFile.revision || '',
      conflict: Boolean(state.documentConflict),
      bundleKind: state.currentFile.bundleKind || '',
      bundleSessionId: state.currentFile.bundleSessionId || '',
      content
    };
    try {
      const stored = await persistCurrentRecoverySnapshot(snapshot, requestedSession);
      if (requestedSession !== state.documentSession || !sameDocumentPath(requestedPath, state.currentFile?.path)) return;
      if (!stored) { if (state.dirty) scheduleRecoverySnapshot(); return; }
      // A save receipt may have changed the baseline while this older recovery
      // write was in flight. It must not clear a newer/bundle-warning backup.
      if (!recoverySnapshotCurrent(snapshot, requestedSession)) { if (state.dirty) scheduleRecoverySnapshot(); return; }
      lastRecoveryContent = content;
      lastRecoveryContext = recoveryContext;
      if (!state.dirty) await clearRecoverySnapshot();
      else if ((state.editing ? editorContent() : state.currentFile.content) !== content) scheduleRecoverySnapshot(documentPerformanceProfile(codeEditor?.state.doc.length || state.currentFile.content.length, state.currentDocumentHasDiagrams));
    } catch (error) {
      reportSilentError(error, 'document.recovery-save');
      if (requestedSession === state.documentSession && state.recoveryWarningSession !== requestedSession) {
        state.recoveryWarningSession = requestedSession;
        showToast(t('backupWriteFailed'), 'warning');
      }
    }
  }, performance.recoveryDelay);
}

function maybeDiscardChanges() {
  if (!state.dirty) return true;
  return window.confirm(t('discardConfirm'));
}

let unsavedCloseBusy = false;

function setUnsavedCloseBusy(busy) {
  unsavedCloseBusy = Boolean(busy);
  const buttons = [$('#cancelUnsavedClose'), $('#discardUnsavedClose'), $('#saveUnsavedClose')];
  buttons.forEach(button => { button.disabled = unsavedCloseBusy; });
  $('#saveUnsavedClose').textContent = t(unsavedCloseBusy ? 'savingDocument' : 'save');
}

function openUnsavedCloseDialog() {
  if (!state.dirty) return;
  setUnsavedCloseBusy(false);
  els.unsavedCloseDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => $('#saveUnsavedClose').focus());
}

function closeUnsavedCloseDialog() {
  if (unsavedCloseBusy) return;
  els.unsavedCloseDialog.classList.add('hidden');
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
}

async function saveAndQuit() {
  if (unsavedCloseBusy) return;
  setUnsavedCloseBusy(true);
  try {
    while (state.saving) await new Promise(resolve => setTimeout(resolve, 50));
    const saved = state.dirty ? await saveDocument(false, { silent: true }) : state.currentFile;
    if (!saved || state.dirty) return;
    await window.quilliteMarkdown.setDirty(false);
    els.unsavedCloseDialog.classList.add('hidden');
    await window.quilliteMarkdown.closeWindow();
  } finally {
    if (!els.unsavedCloseDialog.classList.contains('hidden')) setUnsavedCloseBusy(false);
  }
}

async function discardAndQuit() {
  if (unsavedCloseBusy) return;
  setUnsavedCloseBusy(true);
  try {
    els.unsavedCloseDialog.classList.add('hidden');
    if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
    await window.quilliteMarkdown.discardChangesAndQuit();
  } finally {
    if (!els.unsavedCloseDialog.classList.contains('hidden')) setUnsavedCloseBusy(false);
  }
}

function mermaidPreviewThemeKey() {
  const root = document.documentElement;
  return `${root.dataset.colorMode || 'light'}|${root.dataset.accent || 'green'}`;
}

function reusableMermaidDiagrams(container, themeKey) {
  const reusable = new Map();
  container.querySelectorAll('.mermaid-diagram[data-mermaid-rendered="true"]').forEach(diagram => {
    if (diagram.dataset.mermaidUiTheme !== themeKey) return;
    const source = diagram.dataset.mermaidSource || '';
    if (!source || !diagram.querySelector('svg')) return;
    const matches = reusable.get(source) || [];
    matches.push({
      html: diagram.innerHTML,
      type: diagram.dataset.mermaidType || ''
    });
    reusable.set(source, matches);
  });
  return reusable;
}

function restoreReusableMermaidDiagrams(container, reusable, themeKey) {
  container.querySelectorAll('.mermaid-diagram').forEach(diagram => {
    diagram.dataset.mermaidUiTheme = themeKey;
    const matches = reusable.get(diagram.dataset.mermaidSource || '');
    const snapshot = matches?.shift();
    if (!snapshot) return;
    diagram.innerHTML = snapshot.html;
    diagram.dataset.mermaidRendered = 'true';
    if (snapshot.type) diagram.dataset.mermaidType = snapshot.type;
  });
}

function reusableEChartsDiagrams(container, themeKey) {
  const reusable = new Map();
  container.querySelectorAll('.echarts-diagram[data-echarts-rendered="true"]').forEach(diagram => {
    if (diagram.dataset.echartsUiTheme !== themeKey) return;
    const source = diagram.dataset.echartsSource || '';
    if (!source || !diagram.querySelector('svg')) return;
    const matches = reusable.get(source) || [];
    matches.push({ html: diagram.innerHTML, height: diagram.style.height });
    reusable.set(source, matches);
  });
  return reusable;
}

function restoreReusableEChartsDiagrams(container, reusable, themeKey) {
  container.querySelectorAll('.echarts-diagram').forEach(diagram => {
    diagram.dataset.echartsUiTheme = themeKey;
    const matches = reusable.get(diagram.dataset.echartsSource || '');
    const snapshot = matches?.shift();
    if (!snapshot) return;
    diagram.innerHTML = snapshot.html;
    diagram.style.height = snapshot.height;
    diagram.dataset.echartsRendered = 'true';
  });
}

function applyMarkdownTableLayouts(container, layouts) {
  const tables = [...container.querySelectorAll('table:not(.quillite-image-row)')];
  const usedTables = new Set();
  layouts.forEach((layout, index) => {
    if (!layout.hasWidthMetadata) return;
    const table = tables.find(candidate => !usedTables.has(candidate) && Number(candidate.dataset.line) === layout.line)
      || tables.find((candidate, candidateIndex) => candidateIndex >= index && !usedTables.has(candidate));
    if (!table || table.closest('.mermaid-diagram, .echarts-diagram')) return;
    usedTables.add(table);
    const widths = layout.model.widths;
    const colgroup = document.createElement('colgroup');
    widths.forEach(width => {
      const column = document.createElement('col');
      column.style.width = `${width}px`;
      colgroup.append(column);
    });
    table.querySelector(':scope > colgroup')?.remove();
    table.prepend(colgroup);
    table.style.width = `${widths.reduce((total, width) => total + width, 0)}px`;
    table.style.maxWidth = 'none';
    table.style.tableLayout = 'fixed';
    const wrapper = document.createElement('div');
    wrapper.className = 'markdown-table-scroll';
    if (table.dataset.line) {
      wrapper.dataset.line = table.dataset.line;
      delete table.dataset.line;
    }
    table.before(wrapper);
    wrapper.append(table);
  });
}

function* prepareMarkdownPresentation(container, doc, content, reference = false) {
  if (isPlainTextFile(doc.path)) return null;
  const deferred = (container === els.content || reference) && content.length >= READER_DEFER_THRESHOLD;
  const cacheKey = JSON.stringify([doc.path, state.language, mermaidPreviewThemeKey(), deferred]);
  try {
    return yield* buildMarkdownPresentation(container, doc, content, deferred, cacheKey);
  } catch (error) {
    if (!isParserStackLimit(error)) throw error;
    return { sourceFallback: true, cacheKey };
  }
}

function* buildMarkdownPresentation(container, doc, content, deferred, cacheKey) {
  const tableLayouts = findMarkdownTables(content);
  yield;
  const cachedHTML = container === els.content ? readerHTMLCache.get(cacheKey, content) : null;
  const prepared = cachedHTML === null ? prepareFootnotes(replaceDynamicTocMarkers(stripTableWidthMetadata(tableRenderSource(frontmatterRenderSource(content))))) : null;
  yield;
  const sourceMap = container === els.editorPreview || container === els.content
    ? createPreviewSourceMap(marked, prepared?.lineMap, { inline: container === els.editorPreview,
      snapshot: cachedHTML === null ? '' : readerHTMLCache.getMapping(cacheKey, content) }) : null;
  let renderedMath, html = cachedHTML;
  if (html === null) {
    const previous = deferReaderCode;
    deferReaderCode = deferred;
    try {
      renderedMath = collectFormulaRendering(() => renderPreparedFootnotes(prepared, marked, t('footnotes'), sourceMap?.parse));
    } finally { deferReaderCode = previous; }
    yield;
    html = DOMPurify.sanitize(renderedMath.html, { ADD_ATTR: ['target', 'rel', 'data-md-color'] });
    if (container === els.content && cacheKey === JSON.stringify([doc.path, state.language, mermaidPreviewThemeKey(), deferred])) {
      readerHTMLCache.set(cacheKey, content, html, sourceMap.snapshot());
    }
  }
  return {tableLayouts, deferred, prepared, sourceMap, renderedMath, html, cacheKey};
}

Object.assign(translations['zh-CN'],{
 parserLimitHint:'此文档的部分 Markdown 超出解析器限制，已显示完整原文。原文件未修改，可在源码模式中编辑。',
 tocParserLimit:'当前内容超出目录解析限制。正文仍可编辑，修改内容后可重新生成目录。',
 refreshAccessHint:'暂时没有权限读取磁盘上的文档，已保留当前内容。请检查文件权限；恢复后切回本窗口即可刷新。',
  refreshBusyHint: "文件被其他程序占用，当前内容已保留。解除占用后，切回本窗口即可刷新。",
  notRegularDocument: "所选路径不是普通文件。请选择文档文件或有效的 TextBundle 文档包。",
  updateCatalogTimedOut: "获取版本信息超时，尚未开始下载。请检查网络后重试。",
 clipboardSvgHint:'剪贴板里是 SVG 矢量图。请复制为 PNG，或将 SVG 保存为文件后用「本地附件」插入。',
 embeddedRasterHint:'此图片不能直接内嵌。请转换为 PNG；SVG 也可切换到「本地附件」后以文件插入。',
 aiServiceUnavailableHint:'AI 服务暂时不可用（HTTP 503）。可稍后手动重试。',
 firstLineIndent:'正文首行缩进',indentNone:'无',indentTwo:'2 字符',paragraphSpacing:'段落间距',gapCompact:'紧凑',gapStandard:'标准',gapLoose:'宽松',
 paragraphAlign:'段落对齐',paragraphLeft:'左对齐',paragraphCenter:'居中',paragraphRight:'右对齐',paragraphClear:'清除段落对齐',
 pictureManage:'管理图片权限…',
 pictureConsentHint:'图片仍是外链，加载会连接图片来源网站。',pictureAllowOnce:'本次加载图片',pictureRemember:'始终允许此文档',pictureOtherResources:'允许图表和其他网络资源…',pictureRememberFailed:'未能保存授权设置。',pictureGlobal:'自动加载所有文档包的网络图片',pictureGlobalHint:'仅限图片，打开文档时可能连接图片来源网站。不下载到文档包。',pictureClear:'清除记住的文档授权',pictureCleared:'已清除记住的文档授权。',
 offlinePictureExport:'另存为离线 TextPack…',offlinePictureSingle:'将此网络图片保存到文档包',offlinePictureHint:'发现 {count} 个不同的外链图片地址。只下载公开 HTTPS 图片；无法下载的保留原链接。另存新包，不修改当前文档。',offlineSingleHint:'下载此图片，并在编辑器中替换同一地址的 {count} 处引用。更改可撤销，按文档原有方式保存。',offlineBegin:'选择另存位置',offlineSingleBegin:'下载并替换',offlineProgress:'已处理 {done} / {total}',offlineDone:'已另存：{saved} 张已下载，{failed} 张仍为外链。',offlineSingleDone:'图片已存入工作区，正文引用已替换。',offlineChanged:'文档已变化，未替换正文。',offlineFetchFailed:'未能保存图片。请检查图片是否为可公开访问的 HTTPS 位图、文件大小和保存位置。',offlineCancelling:'正在取消…'
});
Object.assign(translations.en,{
 parserLimitHint:'Part of this Markdown exceeds the parser limit. The full source is shown. The original file is unchanged and can be edited in source mode.',
 tocParserLimit:'The current content exceeds the outline parser limit. You can still edit the document; its outline can be rebuilt after an edit.',
 refreshAccessHint:'Cannot read the file from disk with the current permissions. The open document is unchanged. Check file permissions and return to this window to refresh.',
  refreshBusyHint: "File in use. The open document is unchanged. Return to this window after the file is released to refresh it.",
  notRegularDocument: "Not a regular file. Select a document or a valid TextBundle package.",
  updateCatalogTimedOut: "Version check timed out. The download has not started. Check your connection and try again.",
 clipboardSvgHint:'The clipboard contains an SVG. Copy it as PNG, or save the SVG as a file and insert it using local attachments.',
 embeddedRasterHint:'This image cannot be embedded. Convert it to PNG, or insert an SVG file using local attachments.',
 aiServiceUnavailableHint:'The AI service is temporarily unavailable (HTTP 503). Try again later.',
 firstLineIndent:'First-line indent',indentNone:'None',indentTwo:'2 characters',paragraphSpacing:'Paragraph spacing',gapCompact:'Compact',gapStandard:'Standard',gapLoose:'Loose',
 paragraphAlign:'Paragraph alignment',paragraphLeft:'Align left',paragraphCenter:'Center',paragraphRight:'Align right',paragraphClear:'Clear paragraph alignment',
 pictureManage:'Manage picture permissions…',
 pictureConsentHint:'Loading linked images contacts their hosting sites.',pictureAllowOnce:'Load images once',pictureRemember:'Always allow for this document',pictureOtherResources:'Allow charts and other network resources…',pictureRememberFailed:'Could not save the permission.',pictureGlobal:'Automatically load online images in all packages',pictureGlobalHint:'Images only. Opening a document may contact image hosts. Does not save images into the package.',pictureClear:'Clear remembered document permissions',pictureCleared:'Remembered document permissions cleared.',
 offlinePictureExport:'Save offline TextPack copy…',offlinePictureSingle:'Save this linked image to the package',offlinePictureHint:'Found {count} distinct linked images. Only public HTTPS images are downloaded; failed links are retained. Creates a new package without changing this document.',offlineSingleHint:'Download this image and replace its {count} matching references in the editor. This is undoable and uses normal document saving.',offlineBegin:'Choose destination',offlineSingleBegin:'Download and replace',offlineProgress:'Processed {done} / {total}',offlineDone:'Copy saved: {saved} downloaded, {failed} still linked.',offlineSingleDone:'Image staged and document references replaced.',offlineChanged:'The document changed; its text was not replaced.',offlineFetchFailed:'Could not save the image. Check the public HTTPS image, size, and destination.',offlineCancelling:'Cancelling…'
});
const imageConsentPlans = new WeakMap();
// A WebView resolves relative srcset URLs against the application, never
// against the package workspace. Keep native responsive selection only for
// unambiguous network-only lists after consent. Otherwise preserve a working
// src, or promote a relative candidate to go through the checked src reader.
function enablePackageSrcset(element, value, promoteLocal = true) {
  element.removeAttribute('srcset');
  // A data URL can itself contain commas. Never reinterpret its payload as
  // independent package filenames; the checked primary src remains usable.
  if (/(?:^|,)\s*data:/i.test(value)) return;
  const candidates = value.split(',').map(part => part.trim().match(/^(\S+?)(?:\s+(?:\d+w|(?:\d+(?:\.\d+)?|\.\d+)x))?$/));
  if (candidates.every(m => m && /^(?:https?:)?\/\//i.test(m[1]) && !/[\\\x00-\x20]/.test(m[1]))) {
    element.setAttribute('srcset', value);
  } else if (promoteLocal && element.tagName === 'IMG' && !element.getAttribute('src') && !element.dataset.markdownSrc) {
    const candidate = candidates.find(m => m && imageSourceKind(m[1]) === 'local' && !/^(?:[\\/]|[a-z]:)/i.test(m[1]));
    if (candidate) element.dataset.markdownSrc = candidate[1];
  }
}
function packageImageScope(doc) {
  return (doc?.bundleKind || doc?.blockRemoteImages)
    ? JSON.stringify([state.documentSession, doc.path, doc.directory, doc.bundleSessionId]) : '';
}

const packageImageRefs = new WeakMap();
function importedImagePresentation(html, { cleanStyles = true, consentPlan = null, pictures = false } = {}) {
  // A template is inert: remove network-bearing image attributes before any
  // nodes enter the live document, not after a request has already started.
  const template = document.createElement('template');
  template.innerHTML = html;
  // Images alone can be enabled in place. Other resource-bearing content
  // (e.g. diagrams, SVG or CSS) must go through the full sanitised renderer.
  if (consentPlan) consentPlan.simple = !template.content.querySelector(
    'style,link,[style],svg,math,video,audio,source,track,[src]:not(img),[srcset]:not(img),img[srcset]:not([src]),img[srcset][src=""],[href]:not(a),[poster],[background],.mermaid-diagram,.echarts-diagram');
  // CSS has escapes, @import and image-set() forms. Do not attempt to detect
  // network CSS with a URL regex; the original source/styles remain unchanged.
  template.content.querySelectorAll('style, link').forEach(element => element.remove());
  // Diagram engines can fetch images while constructing their SVG/canvas.
  // Keep source visible without handing it to an engine until consent, rather
  // than attempting an incomplete filter of Mermaid/ECharts resource options.
  template.content.querySelectorAll('.mermaid-diagram, .echarts-diagram').forEach(element => {
    const pre = document.createElement('pre'), code = document.createElement('code');
    let source = element.dataset.mermaidSource || element.dataset.echartsSource || '';
    try { source = decodeURIComponent(source); } catch { /* retain malformed source as text */ }
    pre.className = 'imported-diagram-source'; code.textContent = source; pre.append(code); element.replaceWith(pre);
  });
  const remote = value => /^(?:https?:|\/\/)/i.test(String(value || '').replace(/[\x00-\x20]/g, '').replaceAll('\\', '/'));
  const safeStyleNames = ['width', 'height', 'min-width', 'min-height', 'max-width', 'max-height', 'display', 'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'gap', 'flex', 'flex-wrap', 'flex-direction', 'align-items', 'justify-content', 'text-align', 'color', 'background-color', 'font-size', 'font-weight', 'line-height', 'white-space', 'object-fit'];
  for (const element of template.content.querySelectorAll('*')) {
    for (const name of ['src', 'srcset', 'poster', 'background']) {
      const value = element.getAttribute(name);
      if (value && (name === 'srcset' || remote(value))) {
        if (element.tagName === 'IMG' && name === 'src' && remote(value)) packageImageRefs.set(element, value);
        if (pictures && (element.tagName === 'IMG' || (name === 'srcset' && element.tagName === 'SOURCE' && element.parentElement?.tagName === 'PICTURE'))) {
          if (name === 'srcset') continue; // Normalised while still inert, after removing authored data-markdown-src.
          if (name === 'src') { element.referrerPolicy = 'no-referrer'; element.loading = 'lazy'; continue; }
        }
        if (consentPlan?.simple && element.tagName === 'IMG') {
          consentPlan.attrs.push({ element, name, value, title: element.getAttribute('title') });
        }
        element.removeAttribute(name);
        // srcset may carry remote alternatives while src is a safe local
        // fallback. Remove the alternatives without suppressing that fallback.
        if (element.tagName === 'IMG' && name === 'src') {
          element.dataset.remoteImageBlocked = 'true';
          element.classList.add('remote-image-blocked');
          element.title = t('textBundleRemoteBlocked');
        }
      }
    }
    if (element.localName !== 'a') for (const name of ['href', 'xlink:href']) {
      const value = element.getAttribute(name);
      if (value && !value.trim().startsWith('#')) element.removeAttribute(name);
    }
    if (element.namespaceURI === 'http://www.w3.org/2000/svg') for (const name of ['fill', 'stroke', 'filter', 'clip-path', 'mask', 'cursor', 'marker', 'marker-start', 'marker-mid', 'marker-end']) {
      const value = element.getAttribute(name);
      if (value && !/^(?:none|currentColor|[a-z]+|#[0-9a-f]{3,8}|url\(#[\w-]+\))$/i.test(value.trim())) element.removeAttribute(name);
    }
    // Retain only presentation properties whose value grammar cannot load a
    // resource. CSSStyleDeclaration parses each value; never copy CSS text or
    // resource-bearing shorthands such as background, mask, filter or content.
    if (cleanStyles && element.hasAttribute('style')) {
      const safeStyles = safeStyleNames.map(name => [name, element.style?.getPropertyValue(name)]).filter(([, value]) => value);
      element.removeAttribute('style');
      for (const [name, value] of safeStyles) element.style.setProperty(name, value);
    }
  }
  return template.content;
}

function loadImportedNetworkImages(options = {}) {
  if (!state.blockImportedRemoteImages || !state.currentFile) return;
  if (options.allResources) {
    if (!options.confirmed && !window.confirm(t('textBundleNetworkNotice'))) return;
    state.blockImportedRemoteImages = false;
  }
  state.packagePicturesAllowed = true;
  const doc = state.currentFile, scope = packageImageScope(doc);
  function grant(container) {
    const plan = imageConsentPlans.get(container);
    imageConsentPlans.delete(container);
    if (!plan?.simple || plan.session !== state.documentSession || plan.doc !== doc ||
        !container.contains(plan.notice) || !plan.attrs.every(a => container.contains(a.element))) return false;
    for (const { element, name, value, title } of plan.attrs) {
      element.loading = 'lazy'; element.decoding = 'async'; element.referrerPolicy = 'no-referrer';
      if (name === 'src') {
        delete element.dataset.remoteImageBlocked;
        element.classList.remove('remote-image-blocked');
        if (title === null) element.removeAttribute('title'); else element.setAttribute('title', title);
      }
      if (name === 'srcset') enablePackageSrcset(element, value, false);
      else element.setAttribute(name, value);
    }
    plan.controls.forEach(control => control.remove());
    plan.notice.remove();
    return true;
  }
  // The reader is unmounted during editing. Do not recreate a second hidden
  // document (with another set of images); leaving the editor rebuilds it.
  if (!state.editing && !grant(els.content)) renderCurrentDocument(null, consentImageResults(els.content, scope));
  if (codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
  if (state.editing && !grant(els.editorPreview)) {
    renderEditorPreview(editorContent(), { reuseImages: consentImageResults(els.editorPreview, scope) });
  }
  $('#textBundleResultLoadRemote').classList.add('hidden');
}

function allowImportedResourcesForRendering() {
  if (!state.blockImportedRemoteImages) return true;
  if (!window.confirm(t('textBundleRenderConsent'))) return false;
  loadImportedNetworkImages({confirmed: true, allResources: true});
  return true;
}

const previewRenderGeneration = new WeakMap();
function renderMarkdownTo(container, doc, content, presentation = null, splitLayout = null, reference = null, reuseImages = null) {
  previewRenderGeneration.set(container, {session: state.documentSession, edit: state.editorRevision});
  imageConsentPlans.delete(container);
  cancelReaderWork(container);
  cancelPreviewImages(container);
  if (isPlainTextFile(doc.path)) {
    releaseRenderedResources(container);
    container.innerHTML = `<div class="plain-text">${escapeHtml(content)}</div>`;
    return Promise.resolve();
  }
  // Rebuilding the preview used to discard every finished Mermaid SVG. On a
  // long diagram document this replaced all charts with short placeholders,
  // so the scroll position jumped to an earlier section while Mermaid slowly
  // rendered everything again. Reuse unchanged, already-sanitised SVGs in
  // their original order; only the diagram currently being edited is redrawn.
  const mermaidThemeKey = mermaidPreviewThemeKey();
  const reusableMermaid = reusableMermaidDiagrams(container, mermaidThemeKey);
  const reusableECharts = reusableEChartsDiagrams(container, mermaidThemeKey);
  // Settings can change while opening yields to the UI. Never commit HTML
  // prepared for an older language/theme, or cache it under the newer settings.
  if (presentation && presentation.cacheKey !== JSON.stringify([doc.path, state.language, mermaidThemeKey, (container === els.content || !!reference) && content.length >= READER_DEFER_THRESHOLD])) presentation = null;
  if (!presentation) {
    const steps = prepareMarkdownPresentation(container, doc, content, !!reference);
    let step; do { step = steps.next(); } while (!step.done);
    presentation = step.value;
  }
  if (presentation.sourceFallback) {
    releaseRenderedResources(container);
    showSourceFallback(container, content, t('parserLimitHint'));
    return Promise.resolve();
  }
  const {tableLayouts, deferred, prepared, sourceMap, renderedMath, html} = presentation;
  // The reusable snapshots above are plain SVG strings. Release the live
  // ECharts instances and ResizeObservers before replacing the preview DOM,
  // otherwise repeated editing of a chart-heavy document gradually retains
  // detached observers and makes typing/scrolling feel sluggish.
  releaseEChartsDiagrams(container);
  const blocked = reference ? Boolean(doc.bundleKind || doc.blockRemoteImages)
    : state.blockImportedRemoteImages && sameDocumentPath(doc.path, state.currentFile?.path);
  const hasMedia = /<(?:video|audio|source|track)\b/i.test(html);
  const imageScope = packageImageScope(doc);
  const consentPlan = blocked && !reference ? { doc, session: state.documentSession, attrs: [], controls: [] } : null;
  if (blocked || hasMedia || reference || imageScope) {
    let fragment;
    if (blocked) fragment = importedImagePresentation(html, { consentPlan, pictures: !reference && state.packagePicturesAllowed });
    else {
      const template = document.createElement('template');
      template.innerHTML = html;
      fragment = template.content;
    }
    if (imageScope) {
      for (const img of fragment.querySelectorAll('img')) delete img.dataset.markdownSrc;
      if (!blocked || (!reference && state.packagePicturesAllowed)) for (const el of fragment.querySelectorAll('img[srcset], picture > source[srcset]')) {
        const img = el.tagName === 'IMG' ? el : el.parentElement?.querySelector('img');
        if (img) img.referrerPolicy = 'no-referrer';
        enablePackageSrcset(el, el.getAttribute('srcset'));
      }
    }
    if (imageScope) for (const img of fragment.querySelectorAll('img')) {
      // No speculative WebView fetch for package paths before the observer
      // requests their checked, workspace-scoped bytes through the Go bridge.
      const ref = img.getAttribute('src');
      if (ref && !/^data:/i.test(ref) && imageSourceKind(ref) === 'local') {
        img.removeAttribute('src'); img.dataset.markdownSrc = ref;
      }
      img.loading = 'lazy'; img.decoding = 'async';
    }
    if (reference) {
      fragment.querySelectorAll('style, link, form, button:not(.copy-code), iframe, object, embed').forEach(el=>el.remove());
      fragment.querySelectorAll('[contenteditable]').forEach(el=>el.removeAttribute('contenteditable'));
      fragment.querySelectorAll('input, textarea, select').forEach(el=>{el.disabled=true;});
    }
    if (hasMedia) prepareDocumentVideos(fragment, {
      enabled: !blocked && !reference && canPlayLocalVideo(doc),
      documentPath: doc.path, session: state.documentSession, bridge: window.quilliteMarkdown, t
    });
    const pair = hasMedia && !blocked ? findRetainedVideoCard(container, fragment) : null;
    if (pair) releaseLocalVideos(container, {except: pair.current});
    if (!pair || !reconcileVideoPlayback(container, fragment, pair)) {
      releaseLocalVideos(container);
      container.replaceChildren(fragment);
    }
  } else {
    releaseLocalVideos(container);
    container.innerHTML = html;
  }
  normalizeImageRows(container);
  sourceMap?.apply(container);
  const documentHeadings = collectDocumentHeadings(container);
  renderDynamicTocs(container, documentHeadings);
  restoreReusableMermaidDiagrams(container, reusableMermaid, mermaidThemeKey);
  restoreReusableEChartsDiagrams(container, reusableECharts, mermaidThemeKey);
  const diagramRender = Promise.all([
    renderMermaidDiagrams(container, {
      diagramLabel: t('mermaidDiagram'),
      errorTitle: t('mermaidRenderError'),
      errorHint: t('mermaidRenderHint')
    }).catch(error => reportSilentError(error, 'preview.render-mermaid')),
    renderEChartsDiagrams(container, {
      errorTitle: t('dataChartRenderError'),
      errorHint: t('dataChartRenderHint')
    }).catch(error => reportSilentError(error, 'preview.render-echarts'))
  ]);
  container.querySelectorAll('[data-md-color]').forEach(element => {
    const color = element.dataset.mdColor;
    const value = textColorValue(color);
    if (!value) {
      element.removeAttribute('data-md-color');
      return;
    }
    element.style.color = value;
  });
  // Apply authored column widths before measuring any image's split-preview slot.
  applyMarkdownTableLayouts(container, tableLayouts);
  loadPreviewImages(container, { directory: doc.directory, readImageData: window.quilliteMarkdown.readImageData, splitLayout, imageScope, reuse: reuseImages });
  if (state.blockImportedRemoteImages && sameDocumentPath(doc.path, state.currentFile?.path) && (container === els.content || container === els.editorPreview)) {
    const session = state.documentSession;
    for (const image of container.querySelectorAll('img.remote-image-blocked[data-remote-image-blocked="true"]')) {
      const control = document.createElement('span'), allow = document.createElement('button');
      control.className = 'imported-network-notice bundle-image-consent';
      allow.type = 'button'; allow.textContent = t('pictureAllowOnce');
      allow.addEventListener('click', event => {
        event.stopPropagation();
        if (session === state.documentSession && container.contains(control)) loadImportedNetworkImages();
      });
      control.append(allow);
      consentPlan?.controls.push(control);
      (image.closest('a') || image).after(control);
    }
    const notice = document.createElement('div'); notice.className = 'imported-network-notice';
    const label = document.createElement('span'); label.textContent = t('pictureConsentHint');
    const addAction = (key, action) => {
      const b=document.createElement('button'); b.type='button'; b.textContent=t(key);
      b.addEventListener('click', () => { if(session === state.documentSession && container.contains(notice)) action(); }); notice.append(b);
    };
    if (!state.packagePicturesAllowed && (container.querySelector('img.remote-image-blocked') || /\bsrcset\s*=/i.test(html))) {
      notice.append(label);
      addAction('pictureAllowOnce', loadImportedNetworkImages);
      addAction('pictureRemember', () => {
        try { setPicturePermission(localStorage,'document',doc); } catch { showToast(t('pictureRememberFailed'),'warning'); }
        loadImportedNetworkImages();
      });
      addAction('pictureManage', () => openAbout($('#packagePictureGlobal')));
    }
    if (/<(?:style|svg|link)\b|\sstyle\s*=|(?:mermaid|echarts)-diagram/i.test(html)) {
      addAction('pictureOtherResources', () => loadImportedNetworkImages({allResources:true}));
    }
    if (notice.childElementCount) container.prepend(notice);
    if (consentPlan?.simple) { consentPlan.notice = notice; imageConsentPlans.set(container, consentPlan); }
  }
  if (reference && blocked) {
    const notice = document.createElement('p');
    notice.className = 'imported-network-notice'; notice.textContent = t('compareOffline'); container.prepend(notice);
  }
  bindDocumentActions(container, reference ? { ...reference, doc } : null);
  if(container===els.content || container===els.editorPreview || reference)diagramViewer.bindImages(container);
  if (container === els.editorPreview && state.editing && codeEditor?.state.doc.toString() === content) {
    const elements = previewFormulaElements(container, renderedMath.formulas);
    const matches = matchPreviewFormulas(currentFormulaIndex(), renderedMath.formulas, prepared.notes.length === 0);
    elements.forEach((element, i) => {
      if (!element || !matches[i]) return;
      previewFormulaContexts.set(element, { range: matches[i], session: state.documentSession, path: doc.path, document: codeEditor.state.doc });
      element.classList.add('editable-preview-formula');
      element.title = t('formulaPreviewEditHint');
    });
  }
  if (deferred) scheduleReaderWork(container, highlightReaderSource, reference?.viewport);
  return diagramRender;
}

function renderLightweightTable(container, source, definitions) {
  // Resolve references from the authoritative document; a table widget has
  // no independent definitions. Reuse the same math/image renderer as reading.
  const lexer = new marked.Lexer(marked.defaults);
  for (const [label, value] of definitions || []) {
    lexer.tokens.links[label] = { href: value.ref, title: value.title?.slice(1, -1) || undefined };
  }
  const html = DOMPurify.sanitize(marked.parser(protectLiteralCodeHighlights(lexer.lex(source)), marked.defaults), {
    ADD_ATTR: ['data-md-color'],
    FORBID_TAGS: ['style', 'link', 'audio', 'video', 'source', 'track', 'form', 'input', 'button', 'textarea', 'select', 'image', 'use', 'feimage'],
    FORBID_ATTR: ['srcset', 'background', 'poster', 'xlink:href', 'filter', 'mask', 'clip-path', 'cursor']
  });
  const template = document.createElement('template');
  if (!state.blockImportedRemoteImages) template.innerHTML = html;
  // This renderer applies a stricter style allowlist below, before mounting.
  const content = state.blockImportedRemoteImages ? importedImagePresentation(html, { cleanStyles: false, pictures: state.packagePicturesAllowed }) : template.content;
  // Keep KaTeX's numeric layout geometry (fractions, superscripts, radicals).
  // Discard all other CSS before mount, including possible resource loads.
  const lengths = ['height', 'width', 'min-width', 'top', 'left', 'bottom', 'vertical-align', 'margin-left', 'margin-right', 'padding-left', 'border-bottom-width', 'border-top-width'];
  for (const element of content.querySelectorAll('[style]')) {
    const geometry = element.closest('.katex-html') ? lengths.map(name => [name, element.style?.getPropertyValue(name)])
      .filter(([, value]) => value && /^(?:0|-?(?:\d+(?:\.\d+)?|\.\d+)(?:em|ex|px|%))$/.test(value.trim())) : [];
    element.removeAttribute('style');
    for (const [name, value] of geometry) element.style.setProperty(name, value);
  }
  // This is an editing surface: middle click, drag and keyboard activation
  // must not turn rendered cell content into navigable links.
  for (const link of content.querySelectorAll('a[href]')) link.removeAttribute('href');
  for (const image of content.querySelectorAll('img')) {
    if (image.dataset.remoteImageBlocked === 'true') continue;
    const ref = image.getAttribute('src') || '';
    const kind = imageSourceKind(ref);
    if (!kind || kind === 'local' || (kind === 'remote' && state.blockImportedRemoteImages && !state.packagePicturesAllowed)) {
      image.removeAttribute('src');
      if (kind === 'local') image.dataset.markdownSrc = ref;
      else image.dataset.remoteImageBlocked = 'true';
    } else if (kind === 'remote' && ref.startsWith('//')) image.setAttribute('src', 'https:' + ref);
    image.loading = 'lazy';
    image.decoding = 'async';
    if (kind) decorateTableImage(image, ref, { view: t('tableViewImage'), size: t('tableSizeImage') });
  }
  for (const element of content.querySelectorAll('[data-md-color]')) {
    const color = textColorValue(element.dataset.mdColor);
    if (color) element.style.color = color;
  }
  container.replaceChildren(content);
  loadPreviewImages(container, {
    directory: state.currentFile?.directory || '',
    readImageData: window.quilliteMarkdown.readImageData
  });
}

function renderEditorPreview(content = state.currentFile?.content || '', { reserveImages = false, preservePlaying = false, reuseImages = null } = {}) {
  if (comparison.active()) return;
  if (!state.currentFile || state.editorLayout === 'editor-only') return;
  const session = state.documentSession, doc = state.currentFile;
  const displayed = renderEditorPreview.displayed;
  // Saving the same bytes is not a preview change and must not stop playback.
  if (preservePlaying && displayed?.session === session && displayed.path === doc.path && displayed.content === content
      && els.editorPreview.querySelector('video.qm-local-video__player')) return;
  hidePreviewLocateHint();
  const generation = (renderEditorPreview.generation || 0) + 1;
  renderEditorPreview.generation = generation;
  const scope = JSON.stringify([session, doc.path, doc.directory, doc.bundleSessionId, state.blockImportedRemoteImages]);
  try {
    const previous = reserveImages ? snapshotPreviewImageSizes(els.editorPreview, scope) : undefined;
    const mermaidRender = renderMarkdownTo(els.editorPreview, doc, content, null, {
      scope, previous,
      onLayout() {
        if (generation === renderEditorPreview.generation && session === state.documentSession) scrollPreviewToCursor(true);
      }
    }, null, reuseImages);
    renderEditorPreview.displayed = els.editorPreview.querySelector('.qm-local-video__action')
      ? { session, path: doc.path, content } : null;
    scrollPreviewToCursor(true);
    // Mermaid first appears as a short placeholder and later expands into its
    // final SVG. Positioning only before that asynchronous layout completes
    // leaves long diagram documents one or more sections above the cursor.
    // Correct after the latest render settles; two frames let the WebView
    // commit the SVG's final dimensions before measuring the target block.
    Promise.resolve(mermaidRender).then(() => {
      if (generation !== renderEditorPreview.generation || !state.editing || !codeEditor) return;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (generation !== renderEditorPreview.generation || !state.editing) return;
        scrollPreviewToCursor(true, 'auto');
      }));
    });
  } catch (error) {
    renderEditorPreview.displayed = null;
    reportSilentError(error, 'preview.render-editor');
    releaseRenderedResources(els.editorPreview);
    els.editorPreview.innerHTML = `<p class="preview-error">${t('previewError')}</p>`;
    console.error(error);
  }
}

function renderCurrentDocument(presentation = null, reuseImages = null, {preservePlaying = false} = {}) {
  const keepPlayer = preservePlaying && Boolean(els.content.querySelector('video.qm-local-video__player'));
  if (!keepPlayer) cancelReadingPositionRestore();
  const doc = state.currentFile;
  if (!doc) return;
  // Identity must follow the opened document even if rendering fails.
  els.breadcrumb.innerHTML = `<span>${escapeHtml(doc.packageDirectory || doc.directory)}</span><i>›</i><strong>${escapeHtml(doc.name)}</strong>`;
  try {
    if (!keepPlayer) renderMarkdownTo(els.content, doc, doc.content, presentation, null, null, reuseImages);
    const words = documentWordCount(doc.content);
    const minutes = Math.max(1, Math.ceil(words / 300));
    els.readingTime.textContent = t('readingTime', {
      minutes,
      words: (state.language === 'ja' || state.language.startsWith('zh') ? documentSourceCharacterCount(doc.content) : words).toLocaleString(state.language)
    });
    renderToc();
    renderFileList();
  } catch (error) {
    releaseRenderedResources(els.content);
    els.content.innerHTML = `<p class="preview-error">${t('previewError')}</p>`;
    els.readingTime.textContent = '';
    renderToc();
    renderFileList();
    reportSilentError(error, 'preview.render-document');
    showToast(t('renderFailed'), 'error');
    console.error(error);
  }
}

let documentLoading;
function beginDocumentOpen() {
  documentLoading?.cancel();
  return { id: ++state.documentOpenRequest, session: state.documentSession, content: state.currentFile?.content, editorRevision: state.editorRevision || 0 };
}

function canApplyDocumentOpen(request) {
  return request.id === state.documentOpenRequest && request.session === state.documentSession
    && (request.content === state.currentFile?.content && (request.editorRevision || 0) === (state.editorRevision || 0) || maybeDiscardChanges());
}

function syncDocumentAccessControls() {
  const readOnly = Boolean(state.currentFile?.readOnly);
  els.documentView.classList.toggle('reference-document', readOnly);
  els.editButton.disabled = !state.currentFile || readOnly;
  els.editButton.title = readOnly ? t('referenceReadOnlyTitle') : t('toggleEditorTitle');
  syncPackageSaveFeedback();
}

function syncPackageSaveFeedback() {
  const locked = state.packageSaveSession != null;
  const visible = locked && Boolean(state.currentFile);
  const ownSave = visible && state.packageSaveSession === state.documentSession;
  const label = visible ? t(ownSave ? 'bundleSaving' : 'bundleSavingPrevious') : '';
  const hint = visible ? t(ownSave ? 'bundleSaving' : 'bundleSavingPreviousHint') : '';
  for (const status of [els.editorPackageSaving, els.readerPackageSaving]) {
    if (status.textContent !== label) status.textContent = label;
    status.title = hint;
    status.hidden = !visible;
  }
  // While another session owns the writer, keep this document's dirty label.
  els.editorSaveState.hidden = ownSave;
  for (const button of [els.editorSaveAsButton, ...els.readerSaveAsButtons]) {
    button.disabled = locked;
    button.title = hint;
  }
  els.saveButton.disabled = locked || !state.currentFile || Boolean(state.currentFile.readOnly);
  els.saveButton.title = hint || t(state.currentFile?.readOnly ? 'referenceReadOnlyTitle' : 'saveTitle');
}

async function readDocumentForOpen(request, read, options = {}) {
  documentLoading ||= mountDocumentLoading($('.reader-pane'), () => state.language);
  const loading = documentLoading.begin();
  const current = () => request.id === state.documentOpenRequest && request.session === state.documentSession;
  try {
    const doc = await read();
    if (!doc?.path || !current()) return null;
    loading.phase('processing');
    await loading.yield();
    const steps = prepareMarkdownPresentation(els.content, doc, doc.content);
    let step;
    do {
      if (!current()) return null;
      step = steps.next();
      if (!step.done) await loading.yield();
    } while (!step.done);
    loading.phase('displaying');
    await loading.yield();
    // The old document remains intact during preparation. Recheck unsaved
    // changes immediately before the synchronous commit, never across a yield.
    if (!canApplyDocumentOpen(request)) return null;
    if (options.sidebarMode) setSidebarMode(options.sidebarMode);
    displayDocument(doc, {...options, presentation: step.value});
    const session = state.documentSession;
    await loading.yield();
    return request.id === state.documentOpenRequest && session === state.documentSession ? doc : null;
  } finally { loading.finish(); }
}

function displayDocument(doc, { addToLibrary = true, presentation = null, destination = null } = {}) {
  if (!doc?.path) return;
  if (!destination && !sameDocumentPath(state.currentFile?.path,doc.path)) navigation.visit(readingHistory.capture());
  readingHistory.save();
  globalThis.CSS?.highlights?.delete('library-hit');
  comparison.close(false);
  cancelEditorPresentationChange();
  cancelReadingPositionRestore();
  readingPosition = null;
  editorEntryPosition = null;
  closeImageDialog();
  cancelImageInsertions();
  closeLocalVideoChoice();
  closeFormulaDialog(false);
  indexedFormulaDocument = null;
  indexedFormulas = [];
  resetDocumentConflict();
  if (state.currentFile && state.dirty) void clearRecoverySnapshot();
  cancelScheduledEditorPreview();
  cancelScheduledRecoverySnapshot();
  resetDocumentSummary(true);
  pendingAIDocumentSummary = false;
  state.documentSession += 1;
  closeAIRewrite();
  closeDocumentHistory(false);
  pendingAIRewriteSelection = null;
  pendingAIRewriteAction = '';
  pendingAIRewriteInstruction = '';
  resetAIDocumentReviewSession();
  if (!sameDocumentPath(state.currentFile?.path, doc.path)) state.spellcheckIgnoredWords = new Set();
  state.currentFile = doc;
  state.blockImportedRemoteImages = Boolean(doc.blockRemoteImages || doc.bundleKind);
  state.packagePicturesAllowed = remembersPictures(localStorage, doc);
  state.currentDocumentHasDiagrams = documentHasDiagrams(doc.content);
  missingCurrentFilePath = '';
  state.savedContent = doc.content;
  state.saveAsRequired = false;
  state.saveWarningShown = false;
  state.tocQuery = '';
  state.compactTocOpen = false;
  els.tocSearchInput.value = '';
  if (addToLibrary) addRecentDocument(doc);
  state.editing = false;
  replaceEditorContent(doc.content, true);
  // Build the preview on entry to editing, regardless of document size.
  // Cancel old chart jobs and release their instances instead of rendering a
  // second, hidden copy of every newly opened document.
  suspendEditorPreview();
  els.editorFileName.textContent = doc.name;
  syncDocumentIdentity();
  els.welcome.classList.add('hidden');
  els.editorView.classList.add('hidden');
  els.documentView.classList.remove('hidden');
  syncDocumentAccessControls();
  els.editButton.classList.remove('active');
  els.editButtonLabel.textContent = t('edit');
  renderCurrentDocument(presentation);
  setDirty(false);
  // Switching documents must not animate through the old scroll position
  // and trigger unrelated image reads along the way.
  const session = state.documentSession;
  cancelReadingPositionRestore = readingHistory.restore(doc, () => session === state.documentSession && !state.editing,destination);
  navigation.refresh();
}

function closePreview() {
  if (!maybeDiscardChanges()) return;
  readingHistory.save();
  comparison.close(false);
  cancelEditorPresentationChange();
  documentLoading?.cancel();
  cancelReadingPositionRestore();
  readingPosition = null;
  editorEntryPosition = null;
  closeImageDialog();
  cancelImageInsertions();
  closeLocalVideoChoice();
  closeFormulaDialog(false);
  indexedFormulaDocument = null;
  indexedFormulas = [];
  resetDocumentConflict();
  if (state.dirty) void clearRecoverySnapshot();
  cancelScheduledEditorPreview();
  cancelScheduledRecoverySnapshot();
  resetDocumentSummary(true);
  pendingAIDocumentSummary = false;
  state.documentSession += 1;
  closeAIRewrite();
  closeDocumentHistory(false);
  pendingAIRewriteSelection = null;
  pendingAIRewriteAction = '';
  pendingAIRewriteInstruction = '';
  resetAIDocumentReviewSession();
  closeSearch();
  closeDocumentActionsMenu();
  releaseRenderedResources(els.content);
  suspendEditorPreview();
  readerHTMLCache.clear();
  state.currentFile = null;
  state.currentDocumentHasDiagrams = false;
  state.spellcheckIgnoredWords = new Set();
  state.editing = false;
  state.savedContent = '';
  state.saveAsRequired = false;
  state.saveWarningShown = false;
  state.tocQuery = '';
  els.tocSearchInput.value = '';
  missingCurrentFilePath = '';
  replaceEditorContent('', true);
  els.content.replaceChildren();
  els.breadcrumb.replaceChildren();
  els.toc.replaceChildren();
  resetTocTracking();
  els.readingTime.textContent = '';
  els.progressBar.style.width = '0%';
  els.documentView.classList.add('hidden');
  els.documentView.classList.remove('reference-document');
  els.editorView.classList.add('hidden');
  els.tocPanel.classList.add('hidden');
  syncCompactTocControls(false);
  els.welcome.classList.remove('hidden');
  els.editButton.disabled = true;
  els.saveButton.disabled = true;
  if (state.packageSaveSession != null) syncPackageSaveFeedback();
  els.editButton.classList.remove('active');
  els.editButtonLabel.textContent = t('edit');
  els.backToTop.classList.remove('visible');
  setDirty(false);
  renderFileList();
  updatePaneResizerVisibility();
  $('.reader-pane').scrollTo({ top: 0 });
}

function updateNewFileButtonState() {
  const button = $('#newFileButton');
  if (!button) return;
  button.disabled = newFileRequestInProgress || Date.now() < newFileCooldownUntil;
  button.setAttribute('aria-busy', newFileRequestInProgress ? 'true' : 'false');
}

function releaseNewFileCooldown() {
  const remaining = newFileCooldownUntil - Date.now();
  if (remaining > 0) {
    newFileCooldownTimer = window.setTimeout(releaseNewFileCooldown, remaining);
    return;
  }
  newFileCooldownUntil = 0;
  newFileCooldownTimer = null;
  updateNewFileButtonState();
}

function startNewFileCooldown() {
  newFileCooldownUntil = Date.now() + NEW_FILE_COOLDOWN_MS;
  if (newFileCooldownTimer !== null) window.clearTimeout(newFileCooldownTimer);
  newFileCooldownTimer = window.setTimeout(releaseNewFileCooldown, NEW_FILE_COOLDOWN_MS);
  updateNewFileButtonState();
}

async function newFile() {
  if (newFileRequestInProgress || Date.now() < newFileCooldownUntil) return;
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  newFileRequestInProgress = true;
  updateNewFileButtonState();
  try {
    const doc = await window.quilliteMarkdown.newFile();
    if (!doc?.path) return;
    startNewFileCooldown();
    if (!canApplyDocumentOpen(request)) return;
    displayDocument(doc);
    await toggleEditor(true);
    if (pathIsInsideRoot(doc.path)) await refreshExplorer();
  } catch (error) {
    reportSilentError(error, 'document.create');
    console.error(error);
    showToast(t('newFileFailed'), 'error');
  } finally {
    newFileRequestInProgress = false;
    updateNewFileButtonState();
  }
}

async function loadFile(filePath, { fragment = '', destination = null } = {}) {
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  try {
    const doc = await readDocumentForOpen(request, () => window.quilliteMarkdown.openRecentFile(filePath), {destination});
    if (doc?.path) {
      if (fragment) scrollDocumentLinkTarget(els.content, fragment, true);
      return doc;
    }
  } catch (error) {
    if (request.id !== state.documentOpenRequest || request.session !== state.documentSession) return;
    if (isMissingDocumentError(error)) {
      await refreshLibraryFileStatuses();
      showToast(t('recentMissingTitle'), 'warning');
      if (destination) return 'missing';
      return;
    }
    if (isMacAccessNotGrantedError(error)) {
      showToast(t('macAccessNotGranted'), 'warning');
      return;
    }
    reportSilentError(error, 'document.open');
    showToast(t('openFailed'), 'error');
    console.error(error);
  }
}

async function refreshLibraryAfterReplacement(saved) {
  if (!saved?.replacedPath) return;
  state.explorerFiles = state.explorerFiles.filter(file => !sameDocumentPath(file.path, saved.replacedPath));
  if (state.sidebarMode === 'explorer') state.files = [...state.explorerFiles];
  await refreshLibraryFileStatuses();
}

async function saveLibraryDocumentAs(filePath, { editAfterSave = false } = {}) {
  const current = state.currentFile;
  const isCurrent = current && sameDocumentPath(current.path, filePath);
  const requestedSession = state.documentSession;
  if (isCurrent) {
    const saved = await saveDocument(true);
    if (!saved || requestedSession !== state.documentSession) return false;
    if (editAfterSave) await toggleEditor(true);
    return true;
  }
  if (!isCurrent && !maybeDiscardChanges()) return;
  const previousContent = state.currentFile?.content;
  try {
    const source = await window.quilliteMarkdown.readFile(filePath);
    if (requestedSession !== state.documentSession) return false;
    if (!source?.path) return;
    const format = await chooseSaveDocumentFormat(source);
    if (!format || requestedSession !== state.documentSession || previousContent !== state.currentFile?.content) return false;
    const saved = await window.quilliteMarkdown.saveDocumentAsFormat(source.path, source.content, source.bundleSessionId || '', format);
    if (!saved?.path) return;
    if (requestedSession !== state.documentSession || previousContent !== state.currentFile?.content) {
      showToast(t('documentCopyRetained', {path: saved.path}), 'warning', 10000);
      return false;
    }
    displayDocument(saved);
    const savedSession = state.documentSession;
    await refreshLibraryAfterReplacement(saved);
    if (savedSession !== state.documentSession) return false;
    if (saved.exportWarnings?.length) showTextBundleResult(saved.path, textBundleWarnings({warnings: saved.exportWarnings}), 'saveAsDone');
    else showToast(t('saveAsDone'), 'success');
    if (editAfterSave) await toggleEditor(true);
    return true;
  } catch (error) {
    const formatFailure = documentFormatError(error);
    if (formatFailure) { showToast(formatFailure, 'warning', 12000); return false; }
    reportSilentError(error, 'document.save-as');
    console.error(error);
    if (requestedSession !== state.documentSession) return false;
    showToast(t('saveFailed'), 'error');
    return false;
  }
}

async function refreshCurrentFileFromDisk() {
  if (!state.currentFile?.path || state.documentConflict || state.dirty || state.saving) return;
  if (externalRefreshInProgress) {
    externalRefreshInProgress.pending = {session: state.documentSession, path: state.currentFile.path};
    return;
  }
  const requestedPath = state.currentFile.path;
  const requestedSession = state.documentSession;
  const requestedDocument = state.currentFile;
  const diskRevision = requestedDocument.revision;
  const editorRevision = state.editorRevision;
  // A completed save clears dirty/saving. A read started before that save
  // must not replace the new receipt, editor buffer, or undo history.
  const stillCurrent = () => state.documentSession === requestedSession && state.currentFile === requestedDocument
    && sameDocumentPath(requestedDocument.path, requestedPath) && requestedDocument.revision === diskRevision
    && state.editorRevision === editorRevision && !state.dirty && !state.saving && !state.documentConflict;
  let readingFile = false;
  const flight = externalRefreshInProgress = {pending: null};
  try {
    if (sameDocumentPath(missingCurrentFilePath, requestedPath)) {
      await refreshLibraryFileStatuses();
      if (!stillCurrent()) return;
      const recentEntry = state.recentFiles.find(file => sameDocumentPath(file.path, requestedPath));
      if (recentEntry?.exists === false) return;
      missingCurrentFilePath = '';
    }
    readingFile = true;
    let refreshed;
    try {
      refreshed = await window.quilliteMarkdown.readFile(requestedPath);
    } catch (error) {
      // Editors and sync clients may briefly hold an exclusive Windows lock.
      // Keep the request coalesced and never retry against a changed session.
      if (!diagnosticErrorMessage(error).startsWith('DOCUMENT_READ_BUSY:')) throw error;
      if (!stillCurrent()) return;
      await new Promise(resolve => setTimeout(resolve, 350));
      if (!stillCurrent()) return;
      refreshed = await window.quilliteMarkdown.readFile(requestedPath);
    }
    readingFile = false;
    if (!stillCurrent()) return;
    refreshAccessNoticeSession = null;
    if (!refreshed?.path || (refreshed.content === state.currentFile.content && (!refreshed.bundleKind || refreshed.revision === state.currentFile.revision))) return;
    missingCurrentFilePath = '';

    const reader = $('.reader-pane');
    const scrollTop = reader.scrollTop;
    state.currentFile = refreshed;
    if (refreshed.bundleKind) {
      state.blockImportedRemoteImages = true;
      state.packagePicturesAllowed = remembersPictures(localStorage, refreshed);
    }
    state.savedContent = refreshed.content;
    els.editorFileName.textContent = refreshed.name;
    if (state.editing) {
      replaceEditorContent(refreshed.content, true);
      renderEditorPreview(refreshed.content);
      updateEditorPosition();
    } else {
      renderCurrentDocument();
      reader.scrollTop = scrollTop;
      if (!els.searchBar.classList.contains('hidden')) performSearch();
    }
    setDirty(false);
  } catch (error) {
    if (requestedSession !== state.documentSession || (readingFile && !stillCurrent())) return;
    // Only native read codes classify this bridge call. Filenames and
    // downstream rendering errors are never evidence of missing permissions.
    const readCode = readingFile ? diagnosticErrorMessage(error).split(':', 1)[0] : '';
    if (readCode === 'DOCUMENT_READ_DENIED' || readCode === 'DOCUMENT_READ_BUSY' || readCode === 'DOCUMENT_READ_NOT_REGULAR') {
      const notice = readCode + ':' + requestedSession;
      if (refreshAccessNoticeSession !== notice) {
        const key = readCode === 'DOCUMENT_READ_BUSY' ? 'refreshBusyHint'
          : readCode === 'DOCUMENT_READ_NOT_REGULAR' ? 'notRegularDocument' : 'refreshAccessHint';
        showToast(t(key), 'warning');
        if (readCode !== 'DOCUMENT_READ_DENIED') reportSilentError(error, 'document.refresh');
      }
      refreshAccessNoticeSession = notice;
      return;
    }
    if (readCode === 'DOCUMENT_READ_MISSING') {
      const firstMissingNotice = !sameDocumentPath(missingCurrentFilePath, requestedPath);
      missingCurrentFilePath = requestedPath;
      await refreshLibraryFileStatuses();
      if (stillCurrent() && firstMissingNotice) showToast(t('currentDocumentMissing'), 'warning');
      return;
    }
    reportSilentError(error, 'document.refresh');
    console.warn('Unable to refresh the current document from disk:', error);
  } finally {
    externalRefreshInProgress = false;
    const pending = flight.pending;
    if (pending && pending.session === state.documentSession && sameDocumentPath(pending.path, state.currentFile?.path)) {
      await refreshCurrentFileFromDisk();
    }
  }
}

function updateEditorPosition() {
  if (!codeEditor) return;
  const cursor = codeEditor.state.selection.main.head;
  const line = codeEditor.state.doc.lineAt(cursor);
  els.editorPosition.textContent = t('editorPosition', { line: line.number, column: cursor - line.from + 1 });
}

// 根据编辑器光标行号，把左侧预览滚动到对应的块元素（编辑/预览滚动同步）。
// 只取“最后一个起始行 <= 光标行的块”，光标在同一行内移动时不重复滚动；
// force 用于预览重新渲染后强制校正一次。
let previewCursorFrame = 0;
function scrollPreviewToCursor(force = false, behavior = 'auto') {
  if (!codeEditor || !state.editing || state.editorLayout === 'editor-only') return;
  cancelAnimationFrame(previewCursorFrame);
  const session = state.documentSession;
  // CodeMirror must finish its layout/scroll transaction before measuring.
  previewCursorFrame = requestAnimationFrame(() => {
    previewCursorFrame = 0;
    if (session !== state.documentSession || !codeEditor || !state.editing || state.editorLayout === 'editor-only') return;
    if (editorHasComposition(codeEditor) || state.previewScrollPausedSession === session) return;
    const scroller = $('.editor-preview-scroll'), preview = els.editorPreview;
    if (!scroller || !preview?.children.length) return;
    const cursor = codeEditor.state.selection.main.head;
    const sourceLine = codeEditor.state.doc.lineAt(cursor);
    const cursorLine = editorEntryPosition?.line || sourceLine.number;
    const target = previewLineTarget(preview, cursorLine);
    if (!target) return;
    const rect = editorEntryPosition ? target.getBoundingClientRect() : previewCursorRect(preview, cursorLine, cursor - sourceLine.from);
    if (!rect) return;
    const scrollerRect = scroller.getBoundingClientRect();
    let top;
    if (editorEntryPosition) {
      const offset = Number.isFinite(editorEntryPosition.fraction) ? -editorEntryPosition.fraction * rect.height : editorEntryPosition.offset;
      top = Math.max(0, scroller.scrollTop + rect.top - scrollerRect.top - offset);
    } else {
      top = alignedPreviewScroll({caret: codeEditor.coordsAtPos(cursor), editor: codeEditor.scrollDOM.getBoundingClientRect(),
        target: rect, preview: scrollerRect, scrollTop: scroller.scrollTop, scrollHeight: scroller.scrollHeight, clientHeight: scroller.clientHeight});
    }
    if (top === null || Math.abs(top - scroller.scrollTop) < 3) return;
    scroller.scrollTo({top, behavior});
  });
}

function previewBlockAtPointer(event) {
  return previewPointerTarget(els.editorPreview, event);
}

let previewLocateFrame = 0, previewLocatePointer = null;
function hidePreviewLocateHint() {
  if (previewLocateFrame) cancelAnimationFrame(previewLocateFrame);
  previewLocateFrame = 0;
  previewLocatePointer = null;
  els.previewLocateHint.classList.add('hidden');
}

function showPreviewLocateHint(event) {
  if (!state.editing || !codeEditor || state.editorLayout === 'editor-only') return hidePreviewLocateHint();
  previewLocatePointer = { target: event.target, clientX: event.clientX, clientY: event.clientY };
  if (previewLocateFrame) return;
  const session = state.documentSession;
  previewLocateFrame = requestAnimationFrame(() => {
    previewLocateFrame = 0;
    const pointer = previewLocatePointer;
    previewLocatePointer = null;
    if (!pointer || session !== state.documentSession || !state.editing || !codeEditor
      || state.editorLayout === 'editor-only' || !els.editorPreview.contains(pointer.target)) return hidePreviewLocateHint();
    const block = previewPointerTarget(els.editorPreview, pointer, { hover: true });
    const line = Number(block?.dataset.line);
    if (!Number.isFinite(line)) return hidePreviewLocateHint();
    const caption = els.previewLocateHint.querySelector('span'), label = t('previewLocateHint', { line });
    if (caption.textContent !== label) caption.textContent = label;
    els.previewLocateHint.style.left = `${Math.max(8, Math.min(pointer.clientX + 16, window.innerWidth - 260))}px`;
    els.previewLocateHint.style.top = `${Math.max(8, Math.min(pointer.clientY + 18, window.innerHeight - 50))}px`;
    els.previewLocateHint.classList.remove('hidden');
  });
}

function locateEditorFromPreview(event) {
  if (!state.editing || !codeEditor) return;
  const block = previewBlockAtPointer(event);
  const sourceLine = Number(block?.dataset.line);
  if (!Number.isFinite(sourceLine)) return;
  event.preventDefault();
  hidePreviewLocateHint();
  const lineNumber = Math.max(1, Math.min(sourceLine, codeEditor.state.doc.lines));
  const line = codeEditor.state.doc.line(lineNumber);
  codeEditor.dispatch({
    selection: { anchor: line.from },
    effects: EditorView.scrollIntoView(line.from, { y: 'start', yMargin: 12 })
  });
  codeEditor.focus();
  block.classList.remove('preview-locate-target');
  requestAnimationFrame(() => block.classList.add('preview-locate-target'));
  clearTimeout(locateEditorFromPreview.timer);
  locateEditorFromPreview.timer = setTimeout(() => block.classList.remove('preview-locate-target'), 850);
}

function openEditPermissionDialog() {
  els.editPermissionFileName.textContent = state.currentFile?.name || '';
  els.editPermissionFileName.title = state.currentFile?.path || '';
  els.editPermissionDialog.classList.remove('hidden');
  requestAnimationFrame(() => $('#saveCopyAndEdit').focus());
}

function closeEditPermissionDialog(restoreFocus = true) {
  els.editPermissionDialog.classList.add('hidden');
  if (restoreFocus) els.editButton.focus();
}

async function savePermissionCopyAndEdit() {
  const filePath = state.currentFile?.path;
  if (!filePath) return closeEditPermissionDialog();
  closeEditPermissionDialog(false);
  await saveLibraryDocumentAs(filePath, { editAfterSave: true });
}

let readingPosition = null;
let editorEntryPosition = null;
let cancelReadingPositionRestore = () => {};

async function toggleEditor(forceEditing) {
  if (!state.currentFile || editorModeSwitching) return;
  const nextEditing = typeof forceEditing === 'boolean' ? forceEditing : !state.editing;
  if (nextEditing === state.editing) return;
  if (nextEditing && state.currentFile.readOnly) {
    showToast(t('referenceReadOnly'), 'warning');
    return;
  }
  const requestedPath = state.currentFile.path;
  const requestedSession = state.documentSession;
  editorModeSwitching = true;
  els.editButton.disabled = true;
  try {
    if (nextEditing) {
      let canEdit = false;
      try {
        canEdit = await window.quilliteMarkdown.canEditFile(requestedPath);
      } catch (error) {
        reportSilentError(error, 'document.check-write-permission');
        console.warn('Unable to verify document write permission:', error);
      }
      if (requestedSession !== state.documentSession) return;
      if (!canEdit) {
        state.saveAsRequired = true;
        els.editorSaveState.textContent = t('saveAsRequired');
        openEditPermissionDialog();
        return;
      }
      try {
        await initializeCodeEditor();
      } catch (error) {
        reportSilentError(error, 'editor.initialize');
        console.error('Unable to load the Markdown editor:', error);
        showToast(t('editorInitializationFailed'), 'error');
        return;
      }
      if (requestedSession !== state.documentSession || !state.currentFile || !sameDocumentPath(state.currentFile.path, requestedPath)) return;
    }
    cancelReadingPositionRestore();
    if (!nextEditing) cancelEditorPresentationChange();
    if (nextEditing) {
      readingHistory.save();
      readingPosition = {
        session: requestedSession,
        ...captureReadingPosition($('.reader-pane'), els.content)
      };
    } else if (codeEditor) {
      readingPosition = { session: requestedSession, ...captureEditorPosition(codeEditor) };
    }
    state.compactTocOpen = false;
    followOutlineCaret = false;
    resetEditorOutline();
    state.editing = nextEditing;
    if(nextEditing && comparison.translationActive()) comparison.close(false);
    scheduleFormatToolbarLayout();
    editorEntryPosition = nextEditing && readingPosition?.line ? readingPosition : null;
    // Retain the document, selection and undo history, but unmount live widgets
    // while reading so hidden nested editors/images do not consume resources.
    if (codeEditor && editorPresentation) {
      codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
    }
    if (nextEditing) {
      // Reading is rebuilt from current content on return. Do not keep a second
      // hidden DOM tree with decoded images and live charts throughout editing.
      releaseRenderedResources(els.content);
      els.content.replaceChildren();
    }
    if (!nextEditing) { closeImageDialog(); cancelImageInsertions(); closeLocalVideoChoice(); }
    syncEditorLayoutOptions();
    syncEditorDiagramDisplay();
    if (state.editing) {
      resetAIDocumentReviewSession();
      if (editorContent() !== state.currentFile.content) replaceEditorContent(state.currentFile.content, true);
      renderEditorPreview(state.currentFile.content);
      els.documentView.classList.add('hidden');
      els.editorView.classList.remove('hidden');
      renderToc();
      updatePaneResizerVisibility();
      els.backToTop.classList.remove('visible');
      els.editButton.classList.add('active');
      els.editButtonLabel.textContent = t('preview');
      focusCodeEditor();
      cancelReadingPositionRestore = restoreEditorPosition(codeEditor, readingPosition, EditorView.scrollIntoView,
        () => state.documentSession === requestedSession && state.editing);
      updateEditorPosition();
      const performance = documentPerformanceProfile(codeEditor.state.doc.length, state.currentDocumentHasDiagrams);
      if (performance.level !== 'normal' && largeDocumentNoticeSession !== state.documentSession) {
        largeDocumentNoticeSession = state.documentSession;
        showToast(t('largeDocumentOptimized'), 'info', 4800);
      }
    } else {
      resetAIDocumentReviewSession();
      state.currentFile.content = editorContent();
      suspendEditorPreview();
      renderCurrentDocument();
      els.editorView.classList.add('hidden');
      els.documentView.classList.remove('hidden');
      els.editButton.classList.remove('active');
      els.editButtonLabel.textContent = t('edit');
      updatePaneResizerVisibility();
      cancelReadingPositionRestore = restoreReadingPosition(
        $('.reader-pane'), els.content,
        readingPosition?.session === requestedSession ? readingPosition : null,
        () => state.documentSession === requestedSession && !state.editing
      );
    }
  } finally {
    editorModeSwitching = false;
    els.editButton.disabled = !state.currentFile || Boolean(state.currentFile.readOnly);
  }
}

function authoringError(error) {
  const message = String(error?.message || error);
  if (/DOCUMENT_COPY_EXISTS|already exists|file exists/i.test(message)) return t('copyExists');
  if (message.includes('DOCUMENT_NAME_INVALID')) return t('nameInvalid');
  if (message.includes('DOCUMENT_NAME_FORMAT')) return t('renameKeepFormat');
  if (message.includes('DOCUMENT_NAME_UNCHANGED')) return t('nameUnchanged');
  if (message.includes('DESKTOP_REQUIRED')) return t('authoringDesktop');
  if (/PORTABLE_TOO_LARGE|DOCUMENT_TOO_LARGE/.test(message)) return t('portableTooLarge');
  if (message.includes('PORTABLE_REMOTE_IMAGE')) return t('portableRemote');
  if (message.includes('PORTABLE_IMAGE_LIMIT')) return t('portableImageLimit');
  if (message.includes('PORTABLE_UNSUPPORTED_IMAGE')) return t('portableUnsupported');
  if (message.includes('PORTABLE_VIDEO_UNSUPPORTED')) return t('portableVideoUnsupported');
  if (message.includes('IMAGE_EMBED_TYPE')) return t('imageEmbedType');
  if (message.includes('PORTABLE_IMAGE_MISSING')) return t('portableMissing');
  return t('renameFailed');
}

function syncDocumentIdentity() {
  const doc = state.currentFile, location = $('#editorDocumentLocation');
  if (location) {
    location.textContent = doc ? `${t(doc.bundleKind ? 'editableBundleLocation' : (doc.draft ? 'draftLocation' : 'documentLocation'))} · ${doc.packageDirectory || doc.directory}` : '';
    location.title = doc?.path || '';
  }
  const rename = $('#renameDocumentButton');
  if (rename) {
    rename.disabled = !doc || doc.readOnly || state.saving || Boolean(doc.bundleKind);
    rename.title = t(doc?.bundleKind ? 'bundleRenameUnsupported' : 'renameDocument');
  }
}

let renameSession = null;
async function inspectRename(request) {
  const panel = $('#renameImpact');
  panel.textContent = t('renameNoRoot');
  $('#confirmRenameDocument').disabled = false;
  if (!pathIsInsideRoot(request.path)) return;
  request.checking = true;
  $('#confirmRenameDocument').disabled = true;
  panel.textContent = t('renameScanning');
  try {
    const result = await window.quilliteMarkdown.inspectRenameReferences(request.path);
    if (renameSession !== request) return;
    if (!result) { panel.textContent = t('scanPartial'); return; }
    const hits = result.references || [];
    panel.textContent = t('renameLinks', {count:hits.length}) + (result.partial ? ' ' + t('scanPartial') : '');
    if (hits.length) {
      const list = document.createElement('ul');
      for (const hit of hits) {
        const row = document.createElement('li');
        row.textContent = hit.file + ':' + hit.line;
        list.append(row);
      }
      panel.append(list);
    }
  } catch {
    if (renameSession === request) panel.textContent = t('scanPartial');
  } finally {
    if (renameSession === request) {
      request.checking = false;
      $('#confirmRenameDocument').disabled = false;
    }
  }
}
function openRenameDocument() {
  if (!state.currentFile || state.currentFile.readOnly || state.saving || state.documentConflict) return;
  if (state.currentFile.bundleKind) { showToast(t('bundleRenameUnsupported'), 'info'); return; }
  renameSession = { session: state.documentSession, path: state.currentFile.path, revision: state.currentFile.revision };
  $('#renameDocumentName').value = state.currentFile.name;
  $('#renameDocumentStatus').textContent = '';
  void inspectRename(renameSession);
  $('#renameDocumentDialog').classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => { $('#renameDocumentName').focus(); $('#renameDocumentName').select(); });
}

function closeRenameDocument() {
  if (state.saving) return;
  $('#renameDocumentDialog').classList.add('hidden');
  renameSession = null;
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
  $('#renameDocumentButton').focus();
}

async function confirmRenameDocument() {
  if (!renameSession || renameSession.checking || state.saving) return;
  const request = renameSession;
  if (request.session !== state.documentSession || request.path !== state.currentFile?.path) { closeRenameDocument(); return; }
  state.saving = true;
  $('#confirmRenameDocument').disabled = true;
  $('#cancelRenameDocument').disabled = true;
  try {
    const renamed = await window.quilliteMarkdown.renameDocument(request.path, $('#renameDocumentName').value, request.revision);
    let noteConflict=false;
    state.navigation?.rename(request.path,renamed.path);
    state.readingMemory?.rename(request,renamed);
    try { migrateReadingNotes(request,renamed,document.documentElement.dataset.platform==='windows'); }
    catch { noteConflict=true; }
    if (request.session !== state.documentSession) return;
    // Keep current edits, the saved baseline and undo history; only identity changes.
    const content = state.editing ? editorContent() : state.currentFile.content;
    state.currentFile = { ...renamed, content };
    state.documentSession++;
    // Rebind identity-bound actions without replacing the editor or its history.
    if (codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
    const renamedSession = state.documentSession;
    els.editorFileName.textContent = renamed.name;
    updateWindowTitle();
    syncDocumentIdentity();
    resetDocumentSummary();
    addRecentDocument(state.currentFile);
    await refreshLibraryAfterReplacement(renamed);
    if (renamedSession !== state.documentSession || state.currentFile?.path !== renamed.path) return;
    if (pathIsInsideRoot(renamed.path)) await refreshExplorer();
    if (renamedSession !== state.documentSession) return;
    renderFileList();
    if (!state.editing) renderCurrentDocument();
    scheduleRecoverySnapshot();
    showToast(t(noteConflict ? 'noteConflict' : renamed.warning ? 'renameRecordsWarning' : 'renameDone'),
      renamed.warning || noteConflict ? 'warning' : 'success');
    state.saving = false;
    closeRenameDocument();
  } catch (error) {
    if (request.session !== state.documentSession) return;
    if (String(error).includes('DOCUMENT_CONFLICT')) {
      state.saving = false; closeRenameDocument(); await openDocumentConflict();
    } else $('#renameDocumentStatus').textContent = authoringError(error);
  } finally {
    state.saving = false;
    $('#confirmRenameDocument').disabled = false;
    $('#cancelRenameDocument').disabled = false;
    if (renameSession && request.session !== state.documentSession) closeRenameDocument();
    syncDocumentIdentity();
  }
}

function resetDocumentConflict() {
  state.documentConflict = null;
  $('#documentConflictDialog').classList.add('hidden');
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
}

function closeDocumentConflict() {
  if (state.documentConflict) state.documentConflict.readRequest = (state.documentConflict.readRequest || 0) + 1;
  $('#documentConflictDialog').classList.add('hidden');
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
  focusCodeEditor();
}

async function openDocumentConflict() {
  const conflict = state.documentConflict;
  if (!conflict || conflict.session !== state.documentSession || !state.currentFile) return;
  const request = conflict.readRequest = (conflict.readRequest || 0) + 1;
  const current = () => state.documentConflict === conflict && conflict.session === state.documentSession && conflict.readRequest === request;
  conflict.editorSnapshot = state.editing ? editorContent() : state.currentFile.content;
  $('#documentConflictCurrent').value = conflict.editorSnapshot;
  $('#documentConflictDisk').value = '';
  $('#documentConflictStatus').textContent = t('conflictLoading');
  $('#documentConflictMergeField').classList.add('hidden');
  $('#conflictApply').classList.add('hidden');
  $('#conflictSave').classList.add('hidden');
  $('#conflictDisk').disabled = true;
  $('#conflictMerge').disabled = true;
  $('#documentConflictDialog').classList.remove('hidden');
  document.body.classList.add('dialog-open');
  $('#conflictKeep').focus();
  try {
    const disk = await window.quilliteMarkdown.readDocumentConflict(state.currentFile.path);
    if (!current()) return;
    if (!disk || !disk.revision) throw new Error('No disk snapshot');
    const changedAgain = Boolean(conflict.mergedRevision && conflict.mergedRevision !== disk.revision);
    if (changedAgain) conflict.mergedRevision = '';
    conflict.disk = disk;
    $('#documentConflictDisk').value = disk.content;
    $('#documentConflictStatus').textContent = changedAgain ? t('conflictChangedAgain') : t('conflictPaused');
    $('#conflictDisk').disabled = false;
    $('#conflictMerge').disabled = false;
    $('#conflictSave').classList.toggle('hidden', conflict.mergedRevision !== disk.revision);
  } catch (error) {
    if (!current()) return;
    conflict.disk = null;
    conflict.mergedRevision = '';
    $('#documentConflictStatus').textContent = t(isMissingDocumentError(error) ? 'conflictFileMissing' : 'conflictUnavailable');
  }
}

function currentDocumentConflict() {
  const conflict = state.documentConflict;
  if (!conflict || conflict.session !== state.documentSession || !state.currentFile || state.saving) return null;
  const content = state.editing ? editorContent() : state.currentFile.content;
  if (content !== conflict.editorSnapshot) {
    void openDocumentConflict();
    return null;
  }
  return conflict;
}

function applyConflictContent(content) {
  // Keep this document's undo history, including edits replaced by disk content.
  if (codeEditor) codeEditor.dispatch({ changes: { from: 0, to: codeEditor.state.doc.length, insert: content }, userEvent: 'input.conflict' });
  state.currentFile.content = content;
  renderEditorPreview(content);
  if (!state.editing) renderCurrentDocument();
}

function adoptBundleIdentity(doc) {
  const content = state.editing ? editorContent() : state.currentFile.content;
  state.currentFile = { ...doc, content };
  state.blockImportedRemoteImages = true;
  state.packagePicturesAllowed = remembersPictures(localStorage, doc);
  if (codeEditor && typeof updateImagePreviewDirectory !== 'undefined' && updateImagePreviewDirectory) {
    codeEditor.dispatch({ effects: updateImagePreviewDirectory.of(doc.directory || '') });
  }
  if (codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
  syncDocumentIdentity();
}

function useConflictDisk() {
  const conflict = currentDocumentConflict();
  if (!conflict?.disk || !window.confirm(t('conflictConfirmDisk'))) return;
  const disk = conflict.disk;
  if (state.currentFile.bundleKind) {
    if (!disk.bundleKind || !disk.bundleSessionId) { showToast(t('bundleMergeFailed'), 'warning'); return; }
    adoptBundleIdentity(disk);
  }
  resetDocumentConflict();
  state.currentFile.revision = disk.revision;
  state.savedContent = disk.content;
  state.saveAsRequired = false;
  state.saveWarningShown = false;
  applyConflictContent(disk.content);
  setDirty(false);
  cancelScheduledRecoverySnapshot();
  void clearRecoverySnapshot();
  focusCodeEditor();
}

function startConflictMerge() {
  const conflict = currentDocumentConflict();
  if (!conflict?.disk) return;
  if (conflict.draft != null && (conflict.draftSource !== conflict.editorSnapshot || conflict.draftRevision !== conflict.disk.revision)) {
    if (!window.confirm(t('conflictDraftStale'))) return;
    conflict.draft = null;
  }
  conflict.draftSource = conflict.editorSnapshot;
  conflict.draftRevision = conflict.disk.revision;
  $('#documentConflictMerge').value = conflict.draft ?? conflict.editorSnapshot;
  $('#documentConflictMergeField').classList.remove('hidden');
  $('#conflictApply').classList.remove('hidden');
  $('#conflictSave').classList.add('hidden');
  $('#documentConflictMerge').focus();
}

async function applyConflictMerge() {
  const conflict = currentDocumentConflict();
  if (!conflict?.disk) return;
  if (conflict.draftSource !== conflict.editorSnapshot || conflict.draftRevision !== conflict.disk.revision) {
    showToast(t('conflictChangedAgain'), 'warning');
    return;
  }
  const content = $('#documentConflictMerge').value;
  if (state.currentFile.bundleKind) {
    if (conflict.rebasing || !conflict.disk.bundleSessionId) return;
    const session = state.documentSession, oldSessionId = state.currentFile.bundleSessionId;
    const disk = conflict.disk, beforeContent = state.editing ? editorContent() : state.currentFile.content;
    conflict.rebasing = true;
    $('#conflictApply').disabled = true;
    $('#documentConflictStatus').textContent = t('bundleMergeBusy');
    try {
      const rebased = await window.quilliteMarkdown.rebaseBundleDocument(oldSessionId, disk.bundleSessionId, disk.revision);
      if (state.documentConflict !== conflict || state.documentSession !== session || conflict.disk !== disk
          || state.currentFile?.bundleSessionId !== oldSessionId
          || (state.editing ? editorContent() : state.currentFile.content) !== beforeContent
          || $('#documentConflictMerge').value !== content) {
        showToast(t('conflictChangedAgain'), 'warning'); return;
      }
      if (!rebased?.bundleSessionId || !sameDocumentPath(rebased.path, state.currentFile.path) || rebased.revision !== disk.revision) throw new Error('BUNDLE_REBASE_INVALID');
      adoptBundleIdentity(rebased);
    } catch {
      if (state.documentSession === session && state.documentConflict === conflict) {
        $('#documentConflictStatus').textContent = t('bundleMergeFailed');
        showToast(t('bundleMergeFailed'), 'warning', 8000);
      }
      return;
    } finally {
      conflict.rebasing = false;
      $('#conflictApply').disabled = false;
    }
  }
  conflict.mergedRevision = conflict.disk.revision;
  conflict.draft = null;
  applyConflictContent(content);
  setDirty(true);
  // Reading-only windows may not have created CodeMirror, so no editor event
  // will schedule a backup. The merge action must do so explicitly.
  scheduleRecoverySnapshot();
  closeDocumentConflict();
  showToast(t('conflictApplied'), 'info');
}

async function saveConflictMerge() {
  const conflict = currentDocumentConflict();
  if (!conflict?.disk || conflict.mergedRevision !== conflict.disk.revision) return;
  closeDocumentConflict();
  await saveDocument(false, { conflictRevision: conflict.mergedRevision });
}

function documentFormatError(error) {
  const message = String(error?.message || error);
  if (message.includes('DOCUMENT_COPY_RECEIPT_MISMATCH')) return t('documentCopyResultUnknown', {path: String(error.copyResultPath || '').slice(0, 4096)});
  const partial = /TEXTPACK_COPY_FAILED:\s*([\s\S]+)/.exec(message);
  if (partial) return t('documentPartialCopy', {details: partial[1].slice(0, 4096)});
  const saved = /BUNDLE_COPY_SAVED:\s*([\s\S]+)/.exec(message);
  if (saved) return t('documentCopyOpenFailed', {details: saved[1].slice(0, 4096)});
  if (message.includes('DOCUMENT_FORMAT_EXTENSION')) return t('documentFormatExtension');
  if (message.includes('TEXTPACK_CONVERSION_INCOMPLETE')) return t('documentConversionIncomplete');
  if (message.includes('TEXTPACK_EXISTS')) return t('copyExists');
  return '';
}

let pendingDocumentSaveFormat = null;

function chooseSaveDocumentFormat(doc) {
  if (pendingDocumentSaveFormat) return Promise.resolve(null);
  const plainText = !doc.bundleKind && isPlainTextFile(doc.path);
  const format = doc.bundleKind || (plainText ? 'text' : 'markdown');
  const dialog = $('#documentSaveFormatDialog');
  $('#documentSaveFormats').classList.toggle('has-text-format', plainText);
  $('#documentSaveFormats').querySelectorAll('[data-save-format]').forEach(button => {
    // Text is a verbatim-copy option for an existing TXT document, not an
    // implicit lossy package-to-text conversion that could discard assets.
    button.classList.toggle('hidden', button.dataset.saveFormat === 'text' && !plainText);
    const active = button.dataset.saveFormat === format;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  return new Promise(resolve => {
    pendingDocumentSaveFormat = {resolve, format, returnFocus: state.editing ? $('#saveAsButton') : els.saveButton};
    dialog.showModal();
    $('#documentSaveFormats [aria-checked="true"]').focus();
  });
}

function closeDocumentSaveFormat(format = null) {
  const pending = pendingDocumentSaveFormat;
  if (!pending) return;
  pendingDocumentSaveFormat = null;
  $('#documentSaveFormatDialog').close();
  pending.resolve(format);
  if (!format) requestAnimationFrame(() => {
    const target = pending.returnFocus;
    if (target && !target.disabled && target.getClientRects().length) target.focus();
    else $('#openFileButton').focus();
  });
}

async function saveDocument(saveAs = false, options = {}) {
  if (!state.currentFile || state.saving) return;
  if (state.trashPendingPath && sameDocumentPath(state.currentFile.path, state.trashPendingPath)) return;
  if (!saveAs && state.currentFile.bundleKind && String(state.currentFile.warning || '').includes('BUNDLE_SESSION_PERSIST_WARNING')) {
    if (!options.auto) showToast(t('bundleSessionPersistWarning'), 'warning', 10000);
    return;
  }
  if (state.documentConflict && !saveAs && !options.conflictRevision) {
    if (!options.auto) await openDocumentConflict();
    return;
  }
  if (state.currentFile.readOnly && !saveAs) {
    if (!options.auto) showToast(t('referenceReadOnly'), 'warning');
    return;
  }
  if (state.saveAsRequired && options.auto) return;
  if (state.saveAsRequired && !options.auto && !options.conflictRevision && !state.currentFile.bundleKind) saveAs = true;
  // NewFile already creates a real file. Draft identity must not turn Save into Save As.
  const editingContent = state.editing ? editorContent() : state.currentFile.content;
  const originalPath = state.currentFile.path;
  const originalDirectory = state.currentFile.directory;
  const originalBundleSessionId = state.currentFile.bundleSessionId;
  const requestedSession = state.documentSession;
  const isCurrentSession = () => requestedSession === state.documentSession && Boolean(state.currentFile);
  let fallbackToSaveAs = false;
  const packageWrite = !saveAs && Boolean(state.currentFile.bundleKind);
  let packageConfirmed = false;
  state.saving = true;
  try {
    if (packageWrite) {
      // Show feedback before the recovery flush, not only once ZIP writing starts.
      clearTimeout(saveDocument.statusTimer);
      state.packageSaveSession = requestedSession;
      syncDocumentAccessControls();
    }
    if (saveAs) {
      const format = await chooseSaveDocumentFormat(state.currentFile);
      if (!format || !isCurrentSession() || (state.editing ? editorContent() : state.currentFile.content) !== editingContent) return;
      options = {...options, format};
    }
    if (state.currentFile.bundleKind) {
      const snapshot = { path: originalPath, name: state.currentFile.name, directory: originalDirectory,
        content: editingContent, baseRevision: state.currentFile.revision || '', conflict: Boolean(state.documentConflict),
        bundleKind: state.currentFile.bundleKind, bundleSessionId: originalBundleSessionId };
      const flushed = await flushBundleRecoverySnapshot(snapshot, requestedSession);
      if (!isCurrentSession()) return;
      const textChanged = (state.editing ? editorContent() : state.currentFile.content) !== editingContent;
      if (!flushed || textChanged || state.currentFile.bundleSessionId !== originalBundleSessionId) {
        scheduleRecoverySnapshot();
        if (packageWrite && !options.auto && textChanged && state.dirty && !state.documentConflict
            && state.currentFile.bundleSessionId === originalBundleSessionId) {
          els.editorSaveState.textContent = t('bundleSaveInterrupted');
          els.editorSaveState.title = t('bundleSaveInterruptedHint');
          showToast(t('bundleSaveInterruptedHint'), 'warning');
        }
        return;
      }
    }
    const saved = saveAs
      ? await window.quilliteMarkdown.saveDocumentAsFormat(originalPath, editingContent, originalBundleSessionId || '', options.format)
      : state.currentFile.bundleKind
        ? await window.quilliteMarkdown.saveBundleDocument(originalPath, editingContent, options.conflictRevision || state.currentFile.revision, originalBundleSessionId)
        : await window.quilliteMarkdown.saveFile(originalPath, editingContent, options.conflictRevision || state.currentFile.revision);
    if (!saved) return;
    if (!isCurrentSession()) {
      if (saveAs) showToast(t('documentCopyRetained', {path: saved.path}), 'warning', 10000);
      return;
    }
    // Fail closed if a backend ever returns a reread/external buffer instead
    // of the save receipt. Do not adopt its revision or clear our backup.
    if ((saved.sourceContent ?? saved.content) !== editingContent) throw new Error('DOCUMENT_CONFLICT: save receipt content mismatch');
    const committedContent = saved.content;
    const beforeRebase = state.editing ? editorContent() : state.currentFile.content;
    const rebased = saved.rebaseContent ? saved.rebaseContent(beforeRebase) : beforeRebase;
    if (!isCurrentSession()) return;
    if ((state.editing ? editorContent() : state.currentFile.content) !== beforeRebase) throw new Error('DOCUMENT_COPY_EDITOR_CHANGED');
    const currentContent = rebased;
    if (state.documentConflict) resetDocumentConflict();
    const unchangedSinceSave = beforeRebase === editingContent;
    const bundleSessionWarning = Boolean(saved.bundleKind && String(saved.warning || '').includes('BUNDLE_SESSION_PERSIST_WARNING'));
    state.currentFile = saved;
    state.saveAsRequired = bundleSessionWarning;
    state.saveWarningShown = false;
    state.currentFile.content = currentContent;
    state.savedContent = committedContent;
    if (currentContent !== beforeRebase && codeEditor) codeEditor.dispatch({ changes: { from: 0, to: codeEditor.state.doc.length, insert: currentContent }, userEvent: 'input.save-as' });
    if (saved.directory !== originalDirectory && codeEditor && typeof updateImagePreviewDirectory !== 'undefined' && updateImagePreviewDirectory) {
      codeEditor.dispatch({ effects: updateImagePreviewDirectory.of(saved.directory || '') });
    }
    // Rebind nested media callbacks and future image sessions to the saved path.
    if ((saved.path !== originalPath || saved.bundleSessionId !== originalBundleSessionId) && codeEditor && editorPresentation) codeEditor.dispatch({ effects: editorPresentation.reconfigure(editorPresentationExtensions()) });
    if (typeof documentHasDiagrams === 'function') state.currentDocumentHasDiagrams = documentHasDiagrams(currentContent);
    syncDocumentAccessControls();
    addRecentDocument(saved);
    renderEditorPreview(state.currentFile.content, { preservePlaying: !saveAs });
    if (!state.editing) renderCurrentDocument();
    els.editorFileName.textContent = saved.name;
    syncDocumentIdentity();
    if (state.sidebarMode === 'recent') state.files = [...state.recentFiles];
    renderFileList();
    setDirty(!unchangedSinceSave);
    if (bundleSessionWarning) {
      if (!unchangedSinceSave && typeof scheduleRecoverySnapshot === 'function') scheduleRecoverySnapshot();
    } else if (unchangedSinceSave) {
      if (typeof clearRecoverySnapshot === 'function') await clearRecoverySnapshot();
      if (typeof lastRecoveryContent !== 'undefined') lastRecoveryContent = '';
    } else if (typeof scheduleRecoverySnapshot === 'function') {
      const editorLength = typeof codeEditor !== 'undefined' ? codeEditor?.state.doc.length : 0;
      scheduleRecoverySnapshot(documentPerformanceProfile(editorLength || currentContent.length, state.currentDocumentHasDiagrams));
    }
    await refreshLibraryAfterReplacement(saved);
    if (!isCurrentSession()) return;
    if (pathIsInsideRoot(saved.path)) await refreshExplorer();
    if (!isCurrentSession()) return;
    if (bundleSessionWarning) {
      clearTimeout(saveDocument.statusTimer);
      els.editorSaveState.textContent = t('bundleSessionPersistState');
      els.editorSaveState.title = t('bundleSessionPersistWarning');
      showToast(t('bundleSessionPersistWarning'), 'warning', 10000);
      return saved;
    }
    packageConfirmed = packageWrite;
    if (options.auto && !state.dirty) {
      els.editorSaveState.textContent = t('autoSaved');
      clearTimeout(saveDocument.statusTimer);
      saveDocument.statusTimer = setTimeout(() => { if (isCurrentSession() && !state.dirty) els.editorSaveState.textContent = t('saved'); }, 1800);
    } else if (saveAs && saved.exportWarnings?.length) {
      showTextBundleResult(saved.path, textBundleWarnings({warnings: saved.exportWarnings}), 'saveAsDone');
    } else if (!options.silent && (!packageWrite || !state.dirty || saved.warning)) {
      showToast(t(saved.warning ? 'saveRecordsWarning' : (saveAs ? 'saveAsDone' : 'saveDone')), saved.warning ? 'warning' : 'success');
    }
    return saved;
  } catch (error) {
    if (error?.copyPath) {
      showToast(t('documentCopyRetained', {path: error.copyPath}), 'warning', 10000);
      return;
    }
    const formatFailure = saveAs ? documentFormatError(error) : '';
    if (formatFailure) { showToast(formatFailure, 'warning', 12000); return; }
    reportSilentError(error, 'document.save');
    if (!isCurrentSession()) return;
    if (state.currentFile.bundleKind && String(error).includes('BUNDLE_PARTIAL_SAVE')) {
      state.saveAsRequired = true;
      state.documentConflict = { session: requestedSession, disk: null, mergedRevision: '', draft: state.documentConflict?.draft ?? null };
      setDirty(true);
      els.editorSaveState.textContent = t('bundlePartialSaveState');
      els.editorSaveState.title = t('bundlePartialSave');
      if (typeof scheduleRecoverySnapshot === 'function') scheduleRecoverySnapshot();
      showToast(t('bundlePartialSave'), 'warning', 12000);
      return;
    }
    if (String(error).includes('DOCUMENT_CONFLICT')) {
      state.saveAsRequired = true;
      state.documentConflict = { session: requestedSession, disk: null, mergedRevision: '', draft: null };
      setDirty(true);
      els.editorSaveState.textContent = t('conflictPaused');
      if (typeof scheduleRecoverySnapshot === 'function') scheduleRecoverySnapshot();
      await openDocumentConflict();
      return;
    }
    if (String(error).includes('DOCUMENT_COPY_EXISTS')) {
      showToast(t('conflictCopyExists'), 'warning');
      return;
    }
    if (String(error).includes('DOCUMENT_TOO_LARGE')) {
      showToast(t('saveSizeExceeded'), 'warning');
      return;
    }
    if (String(error).includes('DOCUMENT_SAFE_SAVE_ACCESS') || String(error).includes('DOCUMENT_METADATA_REQUIRES_COPY')) {
      state.saveAsRequired = true;
      els.editorSaveState.textContent = t('saveAsRequired');
      showToast(t('safeSaveCopy'), 'warning');
      return;
    }
    if (/DOCUMENT_COPY_EXISTS|PORTABLE_|DOCUMENT_COPY_EDITOR_CHANGED/.test(String(error))) {
      if (!options.auto) showToast(authoringError(error), 'warning', 7200);
      return;
    }
    if (saveAs) {
      showToast(t('saveFailed'), 'warning');
      return;
    }
    if (state.currentFile.bundleKind) {
      // Never fall through to the ordinary Markdown Save As path: that would
      // silently discard third-party metadata and staged package attachments.
      state.saveAsRequired = true;
      setDirty(true);
      els.editorSaveState.textContent = t('bundleSaveFailedState');
      els.editorSaveState.title = t('bundleSaveFailed');
      if (typeof scheduleRecoverySnapshot === 'function') scheduleRecoverySnapshot();
      if (!options.auto || !state.saveWarningShown) showToast(t('bundleSaveFailed'), 'warning', 8000);
      state.saveWarningShown = true;
      return;
    }
    if (!saveAs) {
      state.saveAsRequired = true;
      els.editorSaveState.textContent = t('saveAsRequired');
      if (options.auto) {
        if (!state.saveWarningShown) {
          state.saveWarningShown = true;
          showToast(t('saveAsRequiredHint'), 'warning');
        }
      } else {
        fallbackToSaveAs = true;
        showToast(t('saveAsFallback'), 'warning');
      }
    } else if (!options.auto) {
      showToast(t('saveFailed'), 'error');
    }
    console.error(error);
  } finally {
    state.saving = false;
    if (packageWrite) {
      state.packageSaveSession = null;
      // Reveal the underlying outcome (including conflict/partial write). Never
      // replace a warning or apply an old receipt to a newly opened document.
      if (packageConfirmed && isCurrentSession() && state.dirty && !state.documentConflict && !state.saveAsRequired) {
        els.editorSaveState.textContent = t('bundleUnsavedEdits');
      }
      syncDocumentAccessControls();
    }
    syncDocumentIdentity();
  }
  if (fallbackToSaveAs && isCurrentSession()) return await saveDocument(true, options);
}

function exportPreviewContainer() {
  return state.editing && state.editorLayout !== 'editor-only' ? els.editorPreview : els.content;
}

async function waitForPreviewImages(container, timeout = 3000) {
  // Explicit print/export must load offscreen images as well.
  container.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
  const pending = [...container.querySelectorAll('img')].filter(image => !image.complete || image.classList.contains('local-image-loading'));
  if (!pending.length) return;
  const cleanups = [];
  let timer;
  try {
    await Promise.race([
      Promise.all(pending.map(image => new Promise(resolve => {
        const finish = () => resolve();
        image.addEventListener('load', finish, { once: true });
        image.addEventListener('error', finish, { once: true });
        cleanups.push(() => {
          image.removeEventListener('load', finish);
          image.removeEventListener('error', finish);
        });
      }))),
      new Promise(resolve => { timer = setTimeout(resolve, timeout); })
    ]);
  } finally {
    clearTimeout(timer);
    cleanups.forEach(cleanup => cleanup());
  }
}

function assertExportImagesReady(container) {
  const failed = [...container.querySelectorAll('img')].filter(image => (
    !image.complete || image.naturalWidth <= 0
    || image.classList.contains('local-image-loading')
    || image.classList.contains('local-image-error')
  ));
  if (failed.length) {
    // Never include image paths or URLs in the error: it is user-facing and may
    // also pass through optional diagnostics.
    throw new Error(`EXPORT_IMAGE_RESOURCE_FAILED: ${failed.length} image(s) could not be loaded`);
  }
}

async function embedExportImagesForRaster(container, scale = 1) {
  const pendingDecodes = [];
  for (const image of container.querySelectorAll('img')) {
    if (String(image.currentSrc || image.src || '').startsWith('data:')) continue;
    const bounds = image.getBoundingClientRect();
    const geometry = rasterImageGeometry(bounds, image.naturalWidth, image.naturalHeight, scale);
    const canvas = document.createElement('canvas');
    canvas.width = geometry.bitmapWidth;
    canvas.height = geometry.bitmapHeight;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('EXPORT_IMAGE_RESOURCE_FAILED: image canvas is unavailable');
    try {
      context.drawImage(image, 0, 0, geometry.bitmapWidth, geometry.bitmapHeight);
      // Replacing src changes the intrinsic dimensions. Freeze the dimensions
      // that were actually rendered before swapping in the high-DPI data URL,
      // otherwise the default 2x scale would also double small images in the
      // exported layout.
      image.style.width = `${geometry.displayWidth}px`;
      image.style.height = `${geometry.displayHeight}px`;
      image.src = canvas.toDataURL('image/png');
      image.removeAttribute('srcset');
      if (typeof image.decode === 'function') pendingDecodes.push(image.decode());
    } catch {
      // A tainted or unreadable image must stop the export; otherwise
      // html-to-image silently removes it while still returning a canvas.
      throw new Error('EXPORT_IMAGE_RESOURCE_FAILED: an image could not be embedded safely');
    }
  }
  try {
    await Promise.all(pendingDecodes);
  } catch {
    throw new Error('EXPORT_IMAGE_RESOURCE_FAILED: an embedded image could not be decoded');
  }
}

async function cleanRenderedHTMLForExport(container) {
  if (hasSourceFallback(container)) throw new Error(t('parserLimitHint'));
  finishReaderWork(container, highlightReaderSource);
  await renderMermaidDiagrams(container, {
    diagramLabel: t('mermaidDiagram'),
    errorTitle: t('mermaidRenderError'),
    errorHint: t('mermaidRenderHint')
  });
  await renderEChartsDiagrams(container, {
    errorTitle: t('dataChartRenderError'),
    errorHint: t('dataChartRenderHint')
  });
  if (hasSourceFallback(container)) throw new Error(t('parserLimitHint'));
  const clone = container.cloneNode(true);
  flattenDocumentVideos(clone, t);
  // The split preview may have been rebuilt while the export waited. Never
  // export a temporary image placeholder as if the local attachment was ready.
  if (container === els.editorPreview && clone.querySelector('img.local-image-loading.local-image-reserved')) {
    throw new Error('EXPORT_IMAGE_RESOURCE_FAILED: local image is still loading');
  }
  clone.querySelectorAll('.imported-network-notice').forEach(element => element.remove());
  clone.querySelectorAll('.diagram-view-button').forEach(button => button.remove());
  await convertMermaidDiagramsToImages(clone, t('mermaidDiagram'));
  await convertEChartsDiagramsToImages(clone, t('dataChart'));
  clone.querySelectorAll('.math-inline, .math-block').forEach(formula => {
    const annotation = formula.querySelector('annotation[encoding="application/x-tex"]');
    if (!formula.hasAttribute('data-math-source') && annotation?.textContent?.trim()) {
      formula.setAttribute('data-math-source', encodeURIComponent(annotation.textContent.trim()));
    }
    // Export exactly one representation of a formula. KaTeX deliberately
    // renders both accessible MathML and a visual HTML layer; cloning the
    // whole preview can otherwise let WPS expose the hidden LaTeX/HTML layer
    // beside the native Office Math equation.
    const math = formula.querySelector('math');
    if (math) {
      const mathOnly = math.cloneNode(true);
      mathOnly.querySelectorAll('annotation, annotation-xml').forEach(element => element.remove());
      // DOMPurify does not keep every MathML accessibility wrapper. In some
      // WebViews it unwraps KaTeX's annotation into a direct text node below
      // <math>, which is invisible in the app's KaTeX layer but becomes a
      // second raw-LaTeX formula in standalone HTML and Office exports.
      [mathOnly, ...mathOnly.querySelectorAll('semantics')].forEach(element => {
        const hasStructuralMath = [...element.children].some(child => !['annotation', 'annotation-xml'].includes(child.localName));
        if (!hasStructuralMath) return;
        [...element.childNodes].forEach(child => {
          if (child.nodeType === 3 && child.textContent.trim()) child.remove();
        });
      });
      formula.replaceChildren(mathOnly);
    } else {
      formula.replaceChildren(formula.ownerDocument.createTextNode(formulaFallbackSource(formula)));
    }
  });
  clone.querySelectorAll('button, script, style, svg').forEach(element => element.remove());
  clone.querySelectorAll('[data-math-origin]').forEach(element => element.removeAttribute('data-math-origin'));
  clone.querySelectorAll('[id], [data-line], [contenteditable]').forEach(element => {
    if (!element.matches('h1, h2, h3, h4, h5, h6')) element.removeAttribute('id');
    element.removeAttribute('data-line');
    element.removeAttribute('contenteditable');
  });
  return clone.innerHTML;
}

function expandExportTemplate(template) {
  const title = state.currentFile?.name?.replace(/\.[^.]+$/, '') || t('untitledDocument');
  const date = new Intl.DateTimeFormat(state.language).format(new Date());
  return String(template || '').replaceAll('{title}', title).replaceAll('{date}', date).replaceAll('{page}', '1');
}

function addExportEdges(renderedHTML, header, footer) {
  if (!header && !footer) return renderedHTML;
  const wrapper = document.createElement('div');
  if (header) {
    const element = document.createElement('header');
    element.className = 'export-document-header';
    element.textContent = expandExportTemplate(header);
    wrapper.append(element);
  }
  const content = document.createElement('div');
  content.innerHTML = renderedHTML;
  wrapper.append(...content.childNodes);
  if (footer) {
    const element = document.createElement('footer');
    element.className = 'export-document-footer';
    element.textContent = expandExportTemplate(footer);
    wrapper.append(element);
  }
  return wrapper.innerHTML;
}

function captureExportSource() {
  const doc = state.currentFile, path = doc?.path, revision = doc?.revision, content = doc?.content;
  const session = state.documentSession, edit = state.editorRevision, editing = state.editing;
  return () => {
    if (!doc || state.currentFile !== doc || state.documentSession !== session || doc.path !== path ||
        doc.revision !== revision || (!editing && doc.content !== content) || state.editorRevision !== edit || state.editing !== editing) {
      throw Object.assign(new Error(t('exportSourceChanged')), {code: 'EXPORT_SOURCE_CHANGED'});
    }
  };
}

async function renderedHTMLForExport(header = '', footer = '') {
  const checkSource = captureExportSource();
  const container = exportPreviewContainer();
  // Export is an explicit request, not live rendering. Never export a stale or
  // emptied split preview while editor-only mode is active.
  const displayed = previewRenderGeneration.get(container);
  // Leave an up-to-date split preview (and any playing video) alone. A pending
  // edit or a hidden preview must still export the latest buffer.
  const needsRender = state.editing && (state.editorLayout === 'editor-only' || comparison.active() ||
    !displayed || displayed.session !== state.documentSession || displayed.edit !== state.editorRevision || !container.firstChild);
  if (needsRender) cancelScheduledEditorPreview();
  const prepared = needsRender ? renderMarkdownTo(container, state.currentFile, editorContent()) : null;
  const generation = previewRenderGeneration.get(container);
  const check = () => {
    checkSource();
    if (container !== exportPreviewContainer() || generation !== previewRenderGeneration.get(container)) {
      throw Object.assign(new Error(t('exportSourceChanged')), {code: 'EXPORT_SOURCE_CHANGED'});
    }
  };
  // A bounded queue may still contain images without src. Finish those reads
  // before the existing decode wait rather than exporting incomplete markup.
  try {
    if (prepared) { await prepared; check(); }
    await waitForPreviewImageReads(container);
    check();
    await waitForPreviewImages(container);
    check();
    assertLocalImagesDecoded(container);
    const html = await cleanRenderedHTMLForExport(container);
    check();
    return addExportEdges(html, header, footer);
  } catch (error) {
    check();
    throw error;
  }
}

async function exportWordDocument(options = {}) {
  if (!state.currentFile) {
    showToast(t('exportNoDocument'), 'warning');
    return;
  }
  try {
    const output = await window.quilliteMarkdown.exportDOCX(
      state.currentFile.path,
      state.currentFile.name,
      await renderedHTMLForExport(options.header, options.footer)
    );
    if (output) showToast(t('wordExported'), 'success');
    return output;
  } catch (error) {
    if (isExportFileInUseError(error)) {
      showToast(t('exportFileInUse'), 'warning');
      return false;
    }
    if (error?.code === 'EXPORT_SOURCE_CHANGED') { showToast(error.message, 'warning'); return false; }
    if (isExportTooLargeError(error)) {
      showToast(t('exportDocumentTooLarge'), 'warning');
      return false;
    }
    if (isExportAccessDeniedError(error)) {
      showToast(t('exportAccessDenied'), 'warning', 7200);
      return false;
    }
    if (warnIfLocalExportImageUnavailable(error)) return false;
    reportSilentError(error, 'document.export-word');
    console.error(error);
    showToast(t('wordExportFailed'), 'error');
    return false;
  }
}

async function exportHTMLDocument(options = {}) {
  if (!state.currentFile) {
    showToast(t('exportNoDocument'), 'warning');
    return;
  }
  try {
    const output = await window.quilliteMarkdown.exportHTML(
      state.currentFile.path,
      state.currentFile.name,
      await renderedHTMLForExport(options.header, options.footer),
      state.colorMode,
      ACCENT_THEMES[state.accentTheme].color
    );
    if (output) showToast(t('htmlExported'), 'success');
    return output;
  } catch (error) {
    if (isExportFileInUseError(error)) {
      showToast(t('exportFileInUse'), 'warning');
      return false;
    }
    if (error?.code === 'EXPORT_SOURCE_CHANGED') { showToast(error.message, 'warning'); return false; }
    if (isExportTooLargeError(error)) {
      showToast(t('exportDocumentTooLarge'), 'warning');
      return false;
    }
    if (isExportAccessDeniedError(error)) {
      showToast(t('exportAccessDenied'), 'warning', 7200);
      return false;
    }
    if (warnIfLocalExportImageUnavailable(error)) return false;
    reportSilentError(error, 'document.export-html');
    console.error(error);
    showToast(t('htmlExportFailed'), 'error');
    return false;
  }
}

async function exportPlainHTMLDocument(options = {}) {
  const output = await window.quilliteMarkdown.exportPlainHTML(
    state.currentFile.path,
    state.currentFile.name,
    await renderedHTMLForExport(),
    options.header || '',
    options.footer || ''
  );
  if (output) showToast(t('htmlExported'), 'success');
  return output;
}

async function exportPDFWithBookmarks(options = {}, { allowSystemFallback = true, showTutorialOnFallback = false } = {}) {
  if (!state.currentFile) {
    showToast(t('exportNoDocument'), 'warning');
    return false;
  }
  const session = state.documentSession;
  try {
    const output = await window.quilliteMarkdown.exportPDF(
      state.currentFile.path,
      state.currentFile.name,
      await renderedHTMLForExport(),
      options.header || '',
      options.footer || ''
    );
    if (session !== state.documentSession) return false;
    if (output) showToast(t('pdfExported'), 'success');
    return output;
  } catch (error) {
    if (error?.code === 'EXPORT_SOURCE_CHANGED') { showToast(error.message, 'warning'); return false; }
    if (session !== state.documentSession) return false;
    const engineFailure = pdfEngineFailure(error);
    if (engineFailure && allowSystemFallback) {
      if (engineFailure !== 'PDF_ENGINE_NOT_FOUND') reportSilentError(error, 'document.export-pdf');
      showToast(t(engineFailure === 'PDF_ENGINE_NOT_FOUND' ? 'pdfEngineFallback' : 'pdfEngineFailedFallback'), 'warning');
      if (showTutorialOnFallback) {
        openPDFTutorial();
        return 'tutorial';
      }
      return await printCurrentDocument(options) ? 'print' : false;
    }
    if (isExportFileInUseError(error)) {
      showToast(t('exportFileInUse'), 'warning');
      return false;
    }
    if (isExportTooLargeError(error)) {
      showToast(t('exportDocumentTooLarge'), 'warning');
      return false;
    }
    if (isExportAccessDeniedError(error)) {
      showToast(t('exportAccessDenied'), 'warning', 7200);
      return false;
    }
    if (warnIfLocalExportImageUnavailable(error)) return false;
    reportSilentError(error, 'document.export-pdf');
    showToast(error?.message || t('pdfDirectFailed'), 'error');
    return false;
  }
}

function normalizeExportPreset(value = {}) {
  const format = EXPORT_FORMAT_DESCRIPTIONS[value.format] ? value.format : 'docx';
  const imageLayout = value.imageLayout === 'long' ? 'long' : 'pages';
  return {
    id: String(value.id || ''), name: String(value.name || ''), format,
    header: String(value.header || ''), footer: String(value.footer || ''),
    extraArguments: String(value.extraArguments || ''), customWriter: String(value.customWriter || 'plain'),
    customExtension: String(value.customExtension || '.txt'), imageScale: Math.min(3, Math.max(1, Number(value.imageScale) || 2)), imageLayout
  };
}

function readExportDraft() {
  const format = els.exportFormatGrid.querySelector('[data-export-format].active')?.dataset.exportFormat || state.exportDraft.format;
  const custom = format === 'custom';
  return normalizeExportPreset({
    ...state.exportDraft,
    format,
    header: '',
    footer: '',
    extraArguments: custom ? els.pandocExtraArguments.value : '',
    customWriter: els.pandocCustomWriter.value,
    customExtension: els.pandocCustomExtension.value,
    imageScale: 2,
    imageLayout: els.exportImageLayout.value
  });
}

function writeExportDraft(value) {
  state.exportDraft = normalizeExportPreset(value);
  els.exportHeader.value = state.exportDraft.header;
  els.exportFooter.value = state.exportDraft.footer;
  els.pandocExtraArguments.value = state.exportDraft.extraArguments;
  els.pandocCustomWriter.value = state.exportDraft.customWriter;
  els.pandocCustomExtension.value = state.exportDraft.customExtension;
  els.exportImageScale.value = String(state.exportDraft.imageScale);
  els.exportImageLayout.value = state.exportDraft.imageLayout;
  syncExportCenterUI();
}

function renderExportPresets(selectedID = '') {
  els.exportPresetSelect.replaceChildren();
  const current = document.createElement('option');
  current.value = '';
  current.textContent = t('currentExportSettings');
  els.exportPresetSelect.append(current);
  for (const preset of state.exportSettings.presets || []) {
    const option = document.createElement('option');
    option.value = preset.id;
    option.textContent = preset.name;
    els.exportPresetSelect.append(option);
  }
  els.exportPresetSelect.value = selectedID;
  $('#deleteExportPreset').disabled = !selectedID;
}

function syncExportCenterUI() {
  const format = state.exportDraft.format;
  const pandocFormat = PANDOC_EXPORT_FORMATS.has(format);
  const customPandoc = format === 'custom';
  const needsPandocSetup = pandocFormat && !state.pandocStatus.available;
  els.exportFormatGrid.querySelectorAll('[data-export-format]').forEach(button => {
    const active = button.dataset.exportFormat === format;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
  });
  els.exportFormatDescription.textContent = t(EXPORT_FORMAT_DESCRIPTIONS[format]);
  $('#exportOfflinePictures').classList.toggle('hidden', format !== 'textpack');
  els.exportImageOptions.classList.toggle('hidden', !['png', 'jpeg'].includes(format));
  els.pandocExportOptions.classList.toggle('hidden', !needsPandocSetup && !customPandoc);
  $('#pandocSetupFields').classList.toggle('hidden', !needsPandocSetup);
  els.customPandocFields.classList.toggle('hidden', !customPandoc);
  $('#pandocArgumentsField').classList.toggle('hidden', !customPandoc);
  $('#pandocSecurityHint').classList.toggle('hidden', !customPandoc);
  if (pandocFormat) $('#exportAdvancedFormats').open = true;
  els.pandocPath.value = state.pandocStatus.path || state.exportSettings.pandocPath || '';
  els.pandocStatusText.textContent = state.pandocStatus.available
    ? t('pandocDetected', { version: state.pandocStatus.version || 'Pandoc' })
    : t('pandocNotDetected');
}

async function refreshPandocStatus() {
  try {
    state.pandocStatus = await window.quilliteMarkdown.detectPandoc() || { available: false, path: '', version: '' };
  } catch {
    state.pandocStatus = { available: false, path: state.exportSettings.pandocPath || '', version: '' };
  }
  syncExportCenterUI();
  return state.pandocStatus;
}

async function openExportCenter() {
  if (!closeTypographySettings()) return;
  if (!state.currentFile) {
    showToast(t('exportNoDocument'), 'warning');
    return;
  }
  try {
    state.exportSettings = await window.quilliteMarkdown.getExportSettings() || { pandocPath: '', presets: [] };
  } catch (error) {
    reportSilentError(error, 'export.settings-read');
  }
  state.exportSettings.presets = (state.exportSettings.presets || []).map(normalizeExportPreset);
  renderExportPresets();
  els.exportPresetName.value = '';
  writeExportDraft(state.exportDraft);
  els.exportCenterStatus.textContent = '';
  els.exportCenterDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => els.exportFormatGrid.querySelector('.active')?.focus());
  refreshPandocStatus();
}

function closeExportCenter(restoreFocus = true) {
  if (state.exportInProgress || els.exportCenterDialog.classList.contains('hidden')) return;
  els.exportCenterDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  if (restoreFocus) $('#moreButton').focus();
}

async function persistExportSettings(selectedID = '') {
  state.exportSettings = await window.quilliteMarkdown.setExportSettings(state.exportSettings) || state.exportSettings;
  state.exportSettings.presets = (state.exportSettings.presets || []).map(normalizeExportPreset);
  renderExportPresets(selectedID);
}

async function saveExportPreset() {
  const name = els.exportPresetName.value.trim();
  if (!name) {
    showToast(t('presetNameRequired'), 'warning');
    els.exportPresetName.focus();
    return;
  }
  const selectedID = els.exportPresetSelect.value;
  const id = selectedID || globalThis.crypto?.randomUUID?.() || `preset-${Date.now()}`;
  const preset = { ...readExportDraft(), id, name };
  const existing = state.exportSettings.presets.findIndex(item => item.id === id);
  if (existing >= 0) state.exportSettings.presets.splice(existing, 1, preset);
  else state.exportSettings.presets.push(preset);
  await persistExportSettings(id);
  showToast(t('presetSaved'), 'success');
}

async function deleteExportPreset() {
  const id = els.exportPresetSelect.value;
  if (!id) return;
  state.exportSettings.presets = state.exportSettings.presets.filter(item => item.id !== id);
  await persistExportSettings();
  els.exportPresetName.value = '';
  showToast(t('presetDeleted'), 'success');
}

async function selectPandocExecutable() {
  try {
    const status = await window.quilliteMarkdown.selectPandoc();
    if (status) state.pandocStatus = status;
    state.exportSettings.pandocPath = state.pandocStatus.path || state.exportSettings.pandocPath;
    syncExportCenterUI();
  } catch (error) {
    showToast(error?.message || t('pandocRequired'), 'error');
  }
}

function exportPageBoxContent(template) {
  if (!template) return '';
  const expanded = String(template)
    .replaceAll('{title}', state.currentFile?.name?.replace(/\.[^.]+$/, '') || t('untitledDocument'))
    .replaceAll('{date}', new Intl.DateTimeFormat(state.language).format(new Date()));
  return expanded.split('{page}')
    .map((part, index) => `${index ? ' counter(page) ' : ''}${JSON.stringify(part)}`)
    .join('');
}

function createPrintPageStyle(options = {}) {
  const header = exportPageBoxContent(options.header);
  const footer = exportPageBoxContent(options.footer);
  if (!header && !footer) return null;
  const style = document.createElement('style');
  style.dataset.exportPageStyle = 'true';
  const typography = 'width:100%;color:#555;font:9pt/1.35 system-ui,sans-serif;';
  style.textContent = `@page { margin: 22mm 16mm;
    ${header ? `@top-center { content: ${header}; ${typography} padding-bottom:2.5mm;border-bottom:.2mm solid #d8d8d8;vertical-align:bottom; }` : ''}
    ${footer ? `@bottom-center { content: ${footer}; ${typography} padding-top:2.5mm;border-top:.2mm solid #d8d8d8;vertical-align:top; }` : ''}
  }`;
  document.head.append(style);
  return style;
}

async function exportDocumentImage(format, options) {
  const checkSource = captureExportSource();
  const {path, name} = state.currentFile;
  const { toCanvas } = await import('html-to-image');
  checkSource();
  const requestedLongImage = options.imageLayout === 'long';
  const host = document.createElement('div');
  host.className = 'export-image-host';
  host.setAttribute('aria-hidden', 'true');
  const viewport = document.createElement('div');
  viewport.className = 'export-image-viewport';
  const stage = document.createElement('article');
  stage.className = 'markdown-body export-image-stage';
  stage.innerHTML = await renderedHTMLForExport(options.header, options.footer);
  stage.style.width = requestedLongImage ? '1280px' : '840px';
  stage.style.padding = requestedLongImage ? '72px 104px' : '64px 72px';
  stage.style.fontSize = '16px';
  const backgroundColor = state.colorMode === 'dark' ? '#171b18' : '#ffffff';
  stage.style.background = backgroundColor;
  stage.style.color = state.colorMode === 'dark' ? '#e8eee9' : '#1d2420';
  viewport.style.background = backgroundColor;
  const pageTopMask = document.createElement('span');
  pageTopMask.className = 'export-image-page-mask top hidden';
  const pageBottomMask = document.createElement('span');
  pageBottomMask.className = 'export-image-page-mask bottom hidden';
  viewport.append(stage);
  viewport.append(pageTopMask, pageBottomMask);
  host.append(viewport);
  document.body.append(host);
  try {
    await waitForPreviewImages(stage);
    assertExportImagesReady(stage);
    await embedExportImagesForRaster(stage, options.imageScale);
    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const scale = options.imageScale;
    const width = Math.ceil(stage.scrollWidth);
    const height = Math.ceil(stage.scrollHeight);
    const scaledWidth = width * scale;
    const scaledHeight = height * scale;
    const pageMargin = 56;
    const sliceHeight = Math.max(1, Math.floor(8192 / scale));
    const a4PageRanges = createExportImagePageRanges(stage, Math.max(320, Math.floor(width * Math.SQRT2) - pageMargin * 2));
    const autoPaginatedLongImage = requestedLongImage && a4PageRanges.length > 3;
    const splitIntoPages = !requestedLongImage || autoPaginatedLongImage;
    const ranges = splitIntoPages
      ? a4PageRanges
      : Array.from({ length: Math.ceil(height / sliceHeight) }, (_, index) => ({
        start: index * sliceHeight,
        end: Math.min(height, (index + 1) * sliceHeight)
      }));
    const largestPageHeight = Math.max(...ranges.map(range => range.end - range.start + (splitIntoPages ? pageMargin * 2 : 0)));
    const totalRenderedPixels = ranges.reduce((total, range) => total + scaledWidth * (range.end - range.start + (splitIntoPages ? pageMargin * 2 : 0)) * scale, 0);
    if (scaledWidth > 8192 || ranges.length > 64 || largestPageHeight * scale > 8192
      || (!splitIntoPages && (scaledHeight > 30000 || scaledWidth * scaledHeight > 64000000))
      || (splitIntoPages && totalRenderedPixels > 120000000)) throw new Error('EXPORT_IMAGE_TOO_TALL');
    const slices = [];
    const hasExpectedContent = stage.textContent.trim() || stage.querySelector('img, svg, canvas');
    let hasVisibleContent = false;
    viewport.style.width = `${width}px`;
    pageTopMask.classList.toggle('hidden', !splitIntoPages);
    pageBottomMask.classList.toggle('hidden', !splitIntoPages);
    pageTopMask.style.height = `${pageMargin}px`;
    pageBottomMask.style.height = `${pageMargin}px`;
    for (let index = 0; index < ranges.length; index += 1) {
      checkSource();
      const range = ranges[index];
      const currentHeight = range.end - range.start + (splitIntoPages ? pageMargin * 2 : 0);
      els.exportCenterStatus.textContent = t(splitIntoPages ? 'exportingImagePages' : 'exportingImageSlices', { current: index + 1, total: ranges.length });
      viewport.style.height = `${currentHeight}px`;
      stage.style.top = `${(splitIntoPages ? pageMargin : 0) - range.start}px`;
      await new Promise(resolve => requestAnimationFrame(resolve));
      let canvas;
      try {
        canvas = await toCanvas(viewport, {
          width,
          height: currentHeight,
          pixelRatio: scale,
          backgroundColor,
          cacheBust: true,
          skipAutoScale: true
        });
      } catch (error) {
        throw new Error(`EXPORT_IMAGE_RENDER_FAILED: ${diagnosticErrorMessage(error)}`);
      }
      hasVisibleContent ||= imageCanvasHasVisibleContent(canvas, backgroundColor);
      slices.push(canvas.toDataURL('image/png'));
    }
    if (hasExpectedContent && !hasVisibleContent) throw new Error('EXPORT_IMAGE_BLANK');
    checkSource();
    if (splitIntoPages) {
      const paths = await window.quilliteMarkdown.saveExportImagePages(path, name, format, slices);
      return paths?.length ? { paths, autoPaginatedLongImage } : null;
    }
    return window.quilliteMarkdown.saveExportImageSlices(path, name, format, slices);
  } finally {
    host.remove();
  }
}

function createExportImagePageRanges(stage, maximumContentHeight) {
  const height = Math.ceil(stage.scrollHeight);
  const breakpoints = [...stage.children]
    .map(element => Math.floor(element.offsetTop))
    .filter((offset, index, values) => offset > 0 && offset < height && offset !== values[index - 1]);
  const ranges = [];
  let start = 0;
  while (start < height) {
    const limit = Math.min(height, start + maximumContentHeight);
    let end = limit;
    if (limit < height) {
      const minimumUsefulBreak = start + Math.floor(maximumContentHeight * .55);
      const blockBreak = breakpoints.filter(offset => offset >= minimumUsefulBreak && offset <= limit).at(-1);
      if (Number.isFinite(blockBreak)) end = blockBreak;
    }
    if (end <= start) end = Math.min(height, start + maximumContentHeight);
    ranges.push({ start, end });
    start = end;
    if (ranges.length > 64) throw new Error('EXPORT_IMAGE_TOO_TALL');
  }
  return ranges;
}

function imageCanvasHasVisibleContent(canvas, backgroundColor) {
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(backgroundColor);
  if (!match || !canvas.width || !canvas.height) return false;
  const background = match.slice(1).map(component => Number.parseInt(component, 16));
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return false;
  const sampleHeight = Math.min(canvas.height, 2048);
  const pixels = context.getImageData(0, 0, canvas.width, sampleHeight).data;
  const step = Math.max(1, Math.floor(canvas.width / 1200));
  let differentPixels = 0;
  for (let y = 0; y < sampleHeight; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const offset = (y * canvas.width + x) * 4;
      const difference = Math.abs(pixels[offset] - background[0])
        + Math.abs(pixels[offset + 1] - background[1])
        + Math.abs(pixels[offset + 2] - background[2]);
      if (pixels[offset + 3] > 8 && difference > 24 && ++differentPixels >= 4) return true;
    }
  }
  return false;
}

function textBundleError(error) {
  const formatFailure = documentFormatError(error);
  if (formatFailure) return formatFailure;
  const message = String(error?.message || error);
  const partial = /TEXTPACK_IMPORT_FAILED: incomplete copy retained at ([\s\S]+)/.exec(message);
  // Only this backend-owned recovery message carries a local path. Display as
  // plain text to the initiating user, never send it to diagnostics/telemetry.
  if (partial) return t('textBundlePartial', {details: partial[1].slice(0, 4096)});
  if (/DESKTOP_REQUIRED/.test(message)) return t('textBundleDesktopRequired');
  if (/SOURCE_CHANGED|TEXTPACK_CHANGED|REVISION|CONFLICT/.test(message)) return t('textBundleSourceChanged');
  if (/UNSUPPORTED_IMAGE/.test(message)) return t('textBundleComplex');
  if (/LIMIT|TOO_LARGE/.test(message)) return t('textBundleLimit');
  if (/DOCUMENT_COPY_EXISTS|TEXTPACK_EXISTS/.test(message)) return t('copyExists');
  if (/TEXTPACK_|TEXTBUNDLE_/.test(message)) return t('textBundleInvalid');
  return t('textBundleFailed');
}

function textBundleWarnings(...reports) {
  const warnings = [], seen = new Set();
  for (const report of reports) for (const warning of report?.warnings || []) {
    const key = `${warning.code}\0${warning.reference || ''}`;
    if (!seen.has(key)) { seen.add(key); warnings.push(warning); }
  }
  return warnings;
}

function renderTextBundleReport(container, warnings = []) {
  container.replaceChildren(); container.classList.remove('hidden');
  const count = { remote: 0, missing: 0, other: 0 };
  const warningKey = warning => warning.code === 'VIDEO_NOT_INCLUDED' ? 'videoNotIncluded' : /REMOTE_IMAGE/.test(warning.code) ? 'textBundleRemote' : /MISSING_IMAGE/.test(warning.code) ? 'textBundleMissing' : /UNSAFE_REFERENCE/.test(warning.code) ? 'textBundleUnsafe' : 'textBundleUnsupported';
  for (const warning of warnings) count[/REMOTE_IMAGE/.test(warning.code) ? 'remote' : /MISSING_IMAGE/.test(warning.code) ? 'missing' : 'other']++;
  container.dataset.warning = String(warnings.length > 0);
  const summary = document.createElement('strong'); summary.textContent = t('textBundleImageSummary', count); container.append(summary);
  const notice = document.createElement('p'); notice.textContent = t(warnings.length ? 'textBundleIncomplete' : 'textBundleNoImageIssues'); container.append(notice);
  if (warnings.length) {
    const list = document.createElement('ul');
    for (const warning of warnings.slice(0, 30)) {
      const item = document.createElement('li');
      const ref = /^data:/i.test(warning.reference || '') ? t('textBundleEmbedded') : String(warning.reference || '').slice(0, 260);
      item.textContent = `${t(warningKey(warning))}${ref ? ` · ${ref}` : ''}`; list.append(item);
    }
    if (warnings.length > 30) { const item = document.createElement('li'); item.textContent = t('textBundleMoreWarnings', {count: warnings.length - 30}); list.append(item); }
    container.append(list);
  }
}

function showTextBundleResult(path, warnings, titleKey = 'textPackExported') {
  $('#textBundleResultTitle').textContent = t(titleKey);
  $('#textBundleResultPath').textContent = path;
  renderTextBundleReport($('#textBundleResultReport'), warnings);
  $('#textBundleResultLoadRemote').classList.add('hidden');
  $('#textBundleResultDialog').classList.remove('hidden'); document.body.classList.add('dialog-open');
  $('#closeTextBundleResult').focus();
}

function closeTextBundleResult() {
  $('#textBundleResultDialog').classList.add('hidden');
  if (!document.querySelector('.dialog-backdrop:not(.hidden)')) document.body.classList.remove('dialog-open');
  $('#moreButton').focus();
}

let offlineTask = null;
function showOfflinePictures(event, ref = null) {
  const doc=state.currentFile;
  if (!doc || offlineTask || (ref && (!doc.bundleKind || doc.readOnly))) return;
  const snapshot=state.editing?editorContent():doc.content, session=state.documentSession, revision=doc.revision;
  const id=crypto.randomUUID().replaceAll('-','');
  let plan, count;
  try {
    if (ref) { count=singlePictureEdits(snapshot,ref,'assets/image').length; if(!count)return; }
    else { plan=offlinePicturePlan(snapshot,Boolean(doc.bundleKind),id); count=plan.links.length; }
  } catch(error){showToast(textBundleError(error),'warning');return;}
  event?.preventDefault();event?.stopPropagation();
  const modal=$('#offlinePicturesDialog'),start=$('#startOfflinePictures'),cancel=$('#cancelOfflinePictures'),status=$('#offlinePicturesProgress');
  const task={id,ref,started:false,cancelled:false};
  offlineTask=task;
  const bundleSession=doc.bundleSessionId;
  const current=()=>state.documentSession===session && state.currentFile?.path===doc.path &&
    state.currentFile?.bundleSessionId===bundleSession && ((bundleSession && !ref) || state.currentFile?.revision===revision) &&
    (state.editing?editorContent():state.currentFile?.content)===snapshot;
  const finish=()=>{if(offlineTask===task){offlineTask=null;modal.close();}};
  $('#offlinePicturesTitle').textContent=t(ref?'offlinePictureSingle':'offlinePictureExport');
  $('#offlinePicturesDetails').textContent=t(ref?'offlineSingleHint':'offlinePictureHint',{count});
  status.textContent='';start.textContent=t(ref?'offlineSingleBegin':'offlineBegin');start.disabled=false;cancel.disabled=false;
  const abort=()=>{if(!task.started){finish();return;}if(ref || task.cancelled)return;task.cancelled=true;cancel.disabled=true;status.textContent=t('offlineCancelling');void window.quilliteMarkdown.cancelOfflinePictures(id).catch(()=>{});};
  cancel.onclick=abort;modal.oncancel=e=>{e.preventDefault();abort();};
  start.onclick=async()=>{
    if(task.started)return;
    if(!current()){finish();showToast(t('offlineChanged'),'warning');return;}
    task.started=true;start.disabled=true;cancel.disabled=Boolean(ref);
    let off=()=>{};
    try {
      if(ref){
        if(!state.editing)await toggleEditor(true);
        if(!state.editing || !current()){finish();return;}
        const local=await window.quilliteMarkdown.saveOfflinePicture(doc.path,doc.bundleSessionId,revision,ref);
        if(!current() || !state.editing){finish();showToast(t('offlineChanged'),'warning');return;}
        codeEditor.dispatch({changes:singlePictureEdits(snapshot,ref,local),userEvent:'input'});
        finish();showToast(t('offlineSingleDone'),'success');return;
      }
      off=window.quilliteMarkdown.onOfflinePictures(p=>{if(p.id===id && !task.cancelled)status.textContent=t('offlineProgress',{done:p.done,total:p.total});});
      status.textContent=t('offlineProgress',{done:0,total:count});
      const {warnings,...payload}=plan;
      const out=await window.quilliteMarkdown.exportOfflineTextPack({...payload,id,source:doc.path,session:doc.bundleSessionId||'',revision:revision||''});
      finish();if(!out?.path)return;
      if(state.documentSession===session)closeExportCenter(false);
      showTextBundleResult(out.path,textBundleWarnings({warnings},out));
      $('#textBundleResultTitle').textContent=t('offlineDone',{saved:out.saved,failed:out.failed});
    }catch(error){finish();if(!task.cancelled)showToast(ref?t('offlineFetchFailed'):textBundleError(error),'warning',8000);}
    finally{off();}
  };
  modal.showModal();start.focus();
}
$('#exportOfflinePictures').addEventListener('click',e=>showOfflinePictures(e));
for(const pane of [els.content,els.editorPreview]) pane.addEventListener('contextmenu',e=>{
  const img=e.target.closest?.('img');if(!img || !pane.contains(img))return;
  const ref=packageImageRefs.get(img)||img.getAttribute('src');
  if(ref && /^(?:https?:|\/\/)/i.test(ref))showOfflinePictures(e,ref);
},true);


function setExportInProgress(inProgress) {
  state.exportInProgress = Boolean(inProgress);
  els.confirmExportCenter.disabled = state.exportInProgress;
  els.confirmExportCenter.setAttribute('aria-busy', String(state.exportInProgress));
}

async function performExportCenter() {
  if (state.exportInProgress) return;
  setExportInProgress(true);
  let options;
  let portableIsCurrent;
  let textPackResult;
  let completed = false;
  els.exportCenterStatus.textContent = t('exporting');
  try {
    options = readExportDraft();
    state.exportDraft = options;
    if (state.currentFile?.bundleKind && PANDOC_EXPORT_FORMATS.has(options.format)) {
      showToast(t('bundlePandocUnsupported'), 'warning', 9000);
      return;
    }
    const pandocDoc = state.currentFile, pandocSession = state.documentSession;
    const pandocContent = PANDOC_EXPORT_FORMATS.has(options.format)
      ? (state.editing ? editorContent() : pandocDoc?.content || '') : null;
    if (pandocContent !== null && /<video(?=[\s/>])/i.test(pandocContent)) {
      let hasVideo = true;
      try { hasVideo = documentMediaRanges(pandocContent).hasVideo; }
      catch { /* A resource we cannot inspect must not go to the converter. */ }
      if (hasVideo) {
        showToast(t('videoPandocUnsupported'), 'warning', 9000);
        return;
      }
    }
    if (state.blockImportedRemoteImages && !['textpack', 'markdown-portable', 'markdown-assets'].includes(options.format) && !allowImportedResourcesForRendering()) return;
    if (PANDOC_EXPORT_FORMATS.has(options.format) && !state.pandocStatus.available) {
      await refreshPandocStatus();
      if (!state.pandocStatus.available) {
        showToast(t('pandocRequired'), 'warning');
        return;
      }
    }
    let output;
    if (options.format === 'docx') output = await exportWordDocument(options);
    else if (options.format === 'html') output = await exportHTMLDocument(options);
    else if (options.format === 'html-plain') output = await exportPlainHTMLDocument(options);
    else if (options.format === 'pdf') output = await exportPDFWithBookmarks(options);
    else if (['png', 'jpeg'].includes(options.format)) output = await exportDocumentImage(options.format, options);
    else if (['textpack', 'markdown-assets'].includes(options.format)) {
      const doc = state.currentFile;
      if (!doc) return;
      const session = state.documentSession;
      portableIsCurrent = () => state.documentSession === session && state.currentFile?.path === doc.path;
      const snapshot = state.editing ? editorContent() : doc.content;
      const prepared = prepareTextPackExport(snapshot, options.format === 'markdown-assets' ? {assetDirectory: `assets/quillite-${crypto.randomUUID()}`} : {});
      output = options.format === 'markdown-assets'
        ? await window.quilliteMarkdown.exportMarkdownWithAssets(doc.path, prepared.content, doc.bundleSessionId || '', prepared.images)
        : await window.quilliteMarkdown.exportTextPack(doc.resourcePath || doc.path, prepared.content, prepared.images);
      if (!portableIsCurrent() || !output?.path) return;
      textPackResult = {path: output.path, warnings: textBundleWarnings(prepared, output),
        titleKey: options.format === 'markdown-assets' ? 'markdownAssetsExported' : 'textPackExported'};
    }
    else if (options.format === 'markdown-portable') {
      const doc = state.currentFile;
      const session = state.documentSession;
      const isCurrent = () => state.documentSession === session && state.currentFile?.path === doc.path;
      portableIsCurrent = isCurrent;
      const snapshot = state.editing ? editorContent() : doc.content;
      const portable = await transformMarkdownImages(snapshot, ref => window.quilliteMarkdown.readPortableImage(ref, doc.directory), { portable: true });
      if (!isCurrent()) return;
      output = await window.quilliteMarkdown.exportPortableMarkdown(doc.resourcePath || doc.path, portable);
      if (!isCurrent()) return;
      if (!output) return; // Native picker cancelled: keep export options and document intact.
    }
    else {
      if (!pandocDoc || pandocContent === null || pandocSession !== state.documentSession ||
          state.currentFile?.path !== pandocDoc.path) return;
      output = await window.quilliteMarkdown.exportWithPandoc({
        sourcePath: pandocDoc.resourcePath || pandocDoc.path,
        title: pandocDoc.name,
        content: pandocContent,
        format: options.format,
        pandocPath: state.pandocStatus.path,
        header: options.header,
        footer: options.footer,
        extraArguments: options.extraArguments,
        customWriter: options.customWriter,
        customExtension: options.customExtension
      });
    }
    if (output === false) return;
    if (output?.autoPaginatedLongImage) showToast(t('longImageAutoPaged', { count: output.paths.length }), 'info', 7200);
    else if (output && !['docx', 'html', 'html-plain', 'pdf', 'textpack', 'markdown-assets'].includes(options.format)) showToast(t('exportSucceeded'), 'success');
    completed = true;
  } catch (error) {
    if (error?.code === 'EXPORT_SOURCE_CHANGED') { showToast(error.message, 'warning'); return; }
    if (portableIsCurrent && !portableIsCurrent()) return;
    if (['textpack', 'markdown-assets'].includes(options?.format)) showToast(textBundleError(error), 'warning', 8000);
    else if (String(error?.message || error).includes('EXPORT_IMAGE_TOO_TALL')) showToast(t('imageExportTooTall'), 'warning');
    else if (/PORTABLE_|IMAGE_EMBED_TYPE|DOCUMENT_COPY_EXISTS/.test(String(error?.message || error))) showToast(authoringError(error), 'warning', 7200);
    else if (String(error?.message || error).includes('EXPORT_IMAGE_BLANK')) showToast(t('imageExportBlank'), 'warning');
    else if (isExportImageResourceError(error)) showToast(t('exportImageResourceFailed'), 'warning');
    else if (isExportSourceTooLargeError(error)) showToast(t('exportSourceDocumentTooLarge'), 'warning');
    else if (isExportTooLargeError(error)) showToast(t('exportDocumentTooLarge'), 'warning');
    else if (isExportFileInUseError(error)) showToast(t('exportFileInUse'), 'warning');
    else if (isExportAccessDeniedError(error)) showToast(t('exportAccessDenied'), 'warning', 7200);
    else {
      reportSilentError(error, `document.export-${options?.format || 'unknown'}`);
      showToast(error?.message || t('exportFailed'), 'error');
    }
  } finally {
    setExportInProgress(false);
    els.exportCenterStatus.textContent = '';
    if (completed) closeExportCenter(false);
    if (textPackResult) showTextBundleResult(textPackResult.path, textPackResult.warnings, textPackResult.titleKey);
  }
}

function openPDFTutorial() {
  els.pdfTutorialDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => $('#confirmPDFTutorial').focus());
}

function closePDFTutorial(restoreFocus = true) {
  if (els.pdfTutorialDialog.classList.contains('hidden')) return;
  els.pdfTutorialDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  if (restoreFocus) $('#moreButton').focus();
}

async function confirmPDFExport() {
  closePDFTutorial(false);
  await printCurrentDocument();
}

let printRequest = 0;
async function printCurrentDocument(options = {}) {
  if (!closeTypographySettings()) return;
  if (!state.currentFile) return false;
  if (state.blockImportedRemoteImages && !allowImportedResourcesForRendering()) return false;
  const request = ++printRequest, session = state.documentSession;
  let renderedRoot, captured = false, pageStyle;
  // Loading may take seconds. Never print a different document/render, or the
  // empty hidden reader after the user resumes editing while we are waiting.
  const current = () => request === printRequest && session === state.documentSession
    && state.currentFile && !state.editing && (!captured || renderedRoot === els.content.firstChild);
  try {
    if (state.editing) await toggleEditor(false);
    if (!current()) return false;
    renderedRoot = els.content.firstChild;
    if (hasSourceFallback(els.content)) { showToast(t('parserLimitHint'), 'warning'); return false; }
    captured = true;
    finishReaderWork(els.content, highlightReaderSource);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (!current()) return false;
    await renderMermaidDiagrams(els.content, {
      diagramLabel: t('mermaidDiagram'),
      errorTitle: t('mermaidRenderError'),
      errorHint: t('mermaidRenderHint')
    });
    if (!current()) return false;
    await renderEChartsDiagrams(els.content, {
      errorTitle: t('dataChartRenderError'),
      errorHint: t('dataChartRenderHint')
    });
    if (!current()) return false;
    await waitForPreviewImageReads(els.content);
    if (!current()) return false;
    await waitForPreviewImages(els.content);
    if (!current()) return false;
    assertExportImagesReady(els.content);
    pageStyle = createPrintPageStyle(options);
    await window.quilliteMarkdown.print();
    return true;
  } catch (error) {
    if (current()) {
      reportSilentError(error, 'document.print');
      showToast(t(isExportImageResourceError(error) ? 'printImagesFailed' : 'printFailed'), 'error');
    }
    return false;
  } finally {
    pageStyle?.remove();
  }
}

function closeDocumentActionsMenu() {
  els.documentActionsMenu.classList.add('hidden');
  els.documentActionsMoreButton.setAttribute('aria-expanded', 'false');
}

function runDocumentHeaderAction(action) {
  closeDocumentActionsMenu();
  if (action === 'compare') {
    els.documentActionsMoreButton.focus({preventScroll:true});
    void comparison.choose(window.quilliteMarkdown.chooseComparisonDocumentPath);
    return;
  }
  if (action === 'translate') void readingTranslation.open();
  if (action === 'save-as' && state.currentFile?.path) saveLibraryDocumentAs(state.currentFile.path);
  if (action === 'export-center') openExportCenter();
  if (action === 'print') {
    printCurrentDocument();
  }
}

function openExternal(url) {
  return openExternalSafely(url, value => window.quilliteMarkdown.openExternal(value), () => {
    showToast(!state.language.startsWith('zh') ? 'Unable to open this link. Check the address and your default browser.' : '无法打开此链接，请检查地址和默认浏览器设置。', 'error');
  });
}

function bindDocumentActions(container = els.content, reference = null) {
  container.querySelectorAll('.copy-code').forEach(button => button.addEventListener('click', async () => {
    const code = button.closest('.code-block').querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      showToast(!state.language.startsWith('zh') ? 'Copy failed. Focus this window and try again.' : '未能复制，请点回轻阅窗口后重试。', 'warning');
      return;
    }
    button.textContent = t('copied');
    setTimeout(() => button.textContent = t('copy'), 1200);
  }));
  container.querySelectorAll('a').forEach(link => {
    const activate = event => {
      if (event.type === 'auxclick' && event.button !== 1) return;
      event.preventDefault();
      const target = resolveDocumentLink(link.getAttribute('href') || '', reference?.doc.path || state.currentFile?.path);
      if (target.kind === 'external') { openExternal(target.url); return; }
      if (reference) {
        if (target.kind === 'anchor' || (target.kind === 'document' && sameDocumentPath(target.path,reference.doc.path))) reference.jump(target.fragment);
        else if (target.kind === 'document' && !reference.doc.bundleKind && !sameDocumentPath(target.path,state.currentFile?.path)) void reference.open(target.path,target.fragment);
        else showToast(t('compareLocalLink'),'info');
        return;
      }
      if (target.kind === 'anchor' || (target.kind === 'document' && sameDocumentPath(target.path, state.currentFile?.path))) {
        scrollDocumentLinkTarget(container, target.fragment);
      } else if (target.kind === 'document') {
        void loadFile(target.path, { fragment: target.fragment });
      } else {
        showToast(!state.language.startsWith('zh') ? 'Unsupported document link. Use a local Markdown/text file or an HTTP(S) address.' : '不支持此链接，请使用本地 Markdown／文本文件或 HTTP(S) 地址。', 'warning');
      }
    };
    link.addEventListener('click', activate);
    link.addEventListener('auxclick', activate);
  });
}

function findDocumentLinkTarget(container, fragment) {
  return fragment ? [...container.querySelectorAll('[id]')].find(node => node.id === fragment)
    || [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')].find(node => slugify(node.textContent, 0).replace(/-0$/, '') === fragment) : container;
}

function scrollDocumentLinkTarget(container, fragment, openedDocument = false) {
  cancelReadingPositionRestore();
  if (container === els.content) revealReaderLayout(container);
  const target = findDocumentLinkTarget(container, fragment);
  // Opening a link to another file already recorded the previous document.
  // Do not add the intermediate position before its fragment was applied.
  if (!openedDocument && target && /^H[1-6]$/.test(target.tagName) && scrollPreviewContainerToHeading(container, target.id, 'auto')) return;
  const scroller = container === els.content ? $('.reader-pane') : container.closest('.editor-preview-scroll');
  if (target && scroller) {
    if (!openedDocument && container === els.content) navigation.visit(readingHistory.capture());
    const top = scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 28;
    scroller.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  } else if (fragment) {
    showToast(!state.language.startsWith('zh') ? 'The target section was not found in this document.' : '文档中未找到此链接指向的章节。', 'warning');
  }
}

async function openFile() {
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  try {
    await readDocumentForOpen(request, () => window.quilliteMarkdown.openFile(), {sidebarMode: 'recent'});
  } catch (error) {
    if (request.id !== state.documentOpenRequest || request.session !== state.documentSession) return;
    reportSilentError(error, 'document.open');
    showToast(t(diagnosticErrorMessage(error).includes('DOCUMENT_TOO_LARGE') ? 'documentTooLarge' : 'openFailed'), 'error');
  }
}

async function openFolder() {
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  const explorerRequest = ++state.explorerRequest;
  try {
    const folder = await window.quilliteMarkdown.openFolder();
    if (!folder || explorerRequest !== state.explorerRequest || !canApplyDocumentOpen(request)) return;
    if (folder.document?.path) {
      await readDocumentForOpen(request, async () => folder.document, {sidebarMode: 'recent'});
      return;
    }
    state.root = folder.root;
    state.explorerFiles = folder.files;
    setSidebarMode('explorer');
    if (folder.files[0]) {
      await readDocumentForOpen(request, () => window.quilliteMarkdown.readFile(folder.files[0].path));
    }
  } catch (error) {
    if (explorerRequest !== state.explorerRequest || !canApplyDocumentOpen(request)) return;
    reportSilentError(error, 'document.open-folder');
    showToast(t(isMissingDocumentError(error) ? 'recentMissingTitle' : 'folderOpenFailed'), 'warning');
  }
}

async function openReferenceDocument(kind) {
  if (!maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  try {
    await readDocumentForOpen(request, () => window.quilliteMarkdown.openReferenceDocument(kind), {addToLibrary: false});
  } catch (error) {
    if (request.id !== state.documentOpenRequest || request.session !== state.documentSession) return;
    reportSilentError(error, 'document.open-reference');
    console.error(error);
    showToast(t('referenceOpenFailed'), 'error');
  }
}

function openSearch() {
  if (!state.currentFile) return;
  if (state.editing) {
    els.searchBar.classList.add('hidden');
    clearSearchHighlights();
    openSearchPanel(codeEditor);
    return;
  }
  els.searchBar.classList.remove('hidden');
  els.searchInput.focus();
  els.searchInput.select();
}

function closeSearch() {
  els.searchBar.classList.add('hidden');
  clearSearchHighlights();
}

function clearSearchHighlights() {
  els.content.querySelectorAll('mark.search-hit').forEach(mark => mark.replaceWith(document.createTextNode(mark.textContent)));
  els.content.normalize();
  state.searchMatches = [];
  els.searchCount.textContent = '0 / 0';
}

function performSearch() {
  finishReaderWork(els.content, highlightReaderSource);
  clearSearchHighlights();
  const term = els.searchInput.value.trim();
  if (!term) return;
  const walker = document.createTreeWalker(els.content, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest('script, style, mark') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const needle = term.toLocaleLowerCase();
  nodes.forEach(node => {
    const text = node.textContent;
    const lower = text.toLocaleLowerCase();
    let cursor = 0;
    let index = lower.indexOf(needle);
    if (index < 0) return;
    const fragment = document.createDocumentFragment();
    while (index >= 0) {
      fragment.append(text.slice(cursor, index));
      const mark = document.createElement('mark');
      mark.className = 'search-hit';
      mark.textContent = text.slice(index, index + term.length);
      fragment.append(mark);
      cursor = index + term.length;
      index = lower.indexOf(needle, cursor);
    }
    fragment.append(text.slice(cursor));
    node.replaceWith(fragment);
  });
  state.searchMatches = [...els.content.querySelectorAll('mark.search-hit')];
  state.searchIndex = 0;
  goToSearch(0);
}

function goToSearch(delta) {
  cancelReadingPositionRestore();
  if (!state.searchMatches.length) {
    els.searchCount.textContent = '0 / 0';
    return;
  }
  state.searchMatches[state.searchIndex]?.classList.remove('current');
  state.searchIndex = (state.searchIndex + delta + state.searchMatches.length) % state.searchMatches.length;
  const target = state.searchMatches[state.searchIndex];
  state.navigation?.visit(state.readingMemory.capture());
  target.classList.add('current');
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  els.searchCount.textContent = `${state.searchIndex + 1} / ${state.searchMatches.length}`;
}

function toggleSidebar(collapsed, remember = true) {
  if (remember) localStorage.setItem('sidebarCollapsed', String(collapsed));
  els.sidebar.classList.toggle('collapsed', collapsed);
  els.expandSidebar.classList.toggle('hidden', !collapsed);
  updatePaneResizerVisibility();
  schedulePaneWidthRefresh();
}

const panelSizeLimits = {
  sidebar: { min: 120, max: 2000, fallback: 258 },
  toc: { ...TOC_WIDTH_LIMITS, fallback: initialTocDisplay.defaultWidth }
};

function clampPanelWidth(value, limits) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return limits.fallback;
  return Math.min(limits.max, Math.max(limits.min, Math.round(parsed)));
}

function applyTocDisplayStyles() {
  const baseFontSize = state.tocDisplay?.fontSize || initialTocDisplay.fontSize;
  const levelFontSizes = {
    3: Math.max(baseFontSize - .75, 12.5),
    4: Math.max(baseFontSize - 1.5, 12),
    5: Math.max(baseFontSize - 2, 11.5),
    6: Math.max(baseFontSize - 2.5, 11),
  };
  document.documentElement.style.setProperty('--toc-base-font-size', `${baseFontSize}px`);
  document.documentElement.style.setProperty('--toc-font-user-scale', state.fontScale);
  Object.entries(levelFontSizes).forEach(([level, size]) => {
    document.documentElement.style.setProperty(`--toc-level-${level}-font-size`, `${size}px`);
  });
  document.documentElement.style.setProperty('--toc-eyebrow-font-size', `${Math.max(baseFontSize - 3, 10)}px`);
  document.documentElement.style.setProperty('--toc-reading-font-size', `${Math.max(baseFontSize - 2.5, 10.5)}px`);
  document.documentElement.style.setProperty('--toc-indent', '6px');
}

function refreshTocDisplay() {
  const display = currentDisplay();
  lastTocDisplaySignature = tocDisplaySignature(display);
  const nextDisplay = tocDisplayMetrics(display);
  state.tocDisplay = nextDisplay;
  panelSizeLimits.toc.fallback = nextDisplay.defaultWidth;
  if (!state.tocWidthCustomized) state.tocPreferredWidth = nextDisplay.defaultWidth;
  applyTocDisplayStyles();
  applyPaneWidths();
  scheduleActiveTocRefresh();
}

let tocDisplayRefreshTimer;
function scheduleTocDisplayRefresh() {
  clearTimeout(tocDisplayRefreshTimer);
  tocDisplayRefreshTimer = setTimeout(refreshTocDisplay, 180);
}

function visibleElementWidth(element) {
  if (!element || getComputedStyle(element).display === 'none') return 0;
  return element.getBoundingClientRect().width;
}

function paneParticipates(element, additionallyHidden = false) {
  return Boolean(element && !additionallyHidden && getComputedStyle(element).display !== 'none');
}

function readerSidePanelLayout() {
  const sidebarVisible = paneParticipates(els.sidebar, els.sidebar.classList.contains('collapsed'));
  const tocVisible = !isCompactTocLayout() && paneParticipates(els.tocPanel, els.tocPanel.classList.contains('hidden') || els.tocPanel.classList.contains('collapsed'));
  const dividerWidth = visibleElementWidth(els.sidebarResizer) + visibleElementWidth(els.tocResizer);
  const contentMinimum = state.editing ? (state.editorLayout === 'editor-only' ? 360 : 547) : 240;
  const availableWidth = Math.max(0, els.appShell.clientWidth - dividerWidth - contentMinimum);
  return { sidebarVisible, tocVisible, availableWidth };
}

function applyPaneWidths() {
  state.sidebarPreferredWidth = clampPanelWidth(state.sidebarPreferredWidth, panelSizeLimits.sidebar);
  state.tocPreferredWidth = clampTocPreferredWidth(state.tocPreferredWidth, panelSizeLimits.toc.fallback);
  const layout = readerSidePanelLayout();
  const fitted = fitReaderSidePanels({
    availableWidth: layout.availableWidth,
    sidebarPreferredWidth: state.sidebarPreferredWidth,
    tocPreferredWidth: state.tocPreferredWidth,
    sidebarVisible: layout.sidebarVisible,
    tocVisible: layout.tocVisible,
    sidebarMinimum: panelSizeLimits.sidebar.min,
    sidebarMaximum: panelSizeLimits.sidebar.max,
    tocMinimum: panelSizeLimits.toc.min,
    tocMaximum: panelSizeLimits.toc.max,
    sidebarFallback: panelSizeLimits.sidebar.fallback,
    tocFallback: panelSizeLimits.toc.fallback,
  });
  state.sidebarWidth = fitted.sidebarWidth;
  state.tocWidth = fitted.tocWidth;
  document.documentElement.style.setProperty('--sidebar-width', `${state.sidebarWidth}px`);
  document.documentElement.style.setProperty('--toc-width', `${state.tocWidth}px`);
  const maximumSidebarWidth = layout.sidebarVisible
    ? Math.max(panelSizeLimits.sidebar.min, Math.min(
      panelSizeLimits.sidebar.max,
      Math.floor(layout.availableWidth - (layout.tocVisible ? panelSizeLimits.toc.min : 0)),
    ))
    : panelSizeLimits.sidebar.max;
  const maximumTocWidth = layout.tocVisible
    ? Math.max(panelSizeLimits.toc.min, Math.min(
      panelSizeLimits.toc.max,
      Math.floor(layout.availableWidth - (layout.sidebarVisible ? panelSizeLimits.sidebar.min : 0)),
    ))
    : panelSizeLimits.toc.max;
  els.sidebarResizer?.setAttribute('aria-valuenow', String(state.sidebarWidth));
  els.sidebarResizer?.setAttribute('aria-valuemax', String(maximumSidebarWidth));
  els.tocResizer?.setAttribute('aria-valuenow', String(state.tocWidth));
  els.tocResizer?.setAttribute('aria-valuemax', String(maximumTocWidth));
  setEditorPreviewWidth(state.editorPreviewWidth);
  scheduleActiveTocRefresh();
}

function updatePaneResizerVisibility() {
  if (!els.sidebarResizer || !els.tocResizer) return;
  els.sidebarResizer.classList.toggle('hidden', els.sidebar.classList.contains('collapsed'));
  els.tocResizer.classList.toggle('hidden', isCompactTocLayout() || els.tocPanel.classList.contains('hidden') || els.tocPanel.classList.contains('collapsed'));
  els.editorResizer?.classList.toggle('hidden', !state.editing || state.editorLayout === 'editor-only');
  schedulePaneWidthRefresh();
}

function persistPaneWidth(panelName) {
  if (panelName === 'toc') {
    state.tocWidthCustomized = true;
    localStorage.setItem('tocWidth', String(state.tocPreferredWidth));
    return;
  }
  localStorage.setItem('sidebarWidth', String(state.sidebarPreferredWidth));
}

function setPaneWidth(panelName, width, persist = false) {
  const limits = panelSizeLimits[panelName];
  if (panelName === 'toc') {
    state.tocWidthCustomized = true;
    state.tocPreferredWidth = clampTocPreferredWidth(width, limits.fallback);
  } else {
    state.sidebarPreferredWidth = clampPanelWidth(width, limits);
  }
  applyPaneWidths();
  if (persist) persistPaneWidth(panelName);
}

function paneResizeSnapshot(panelName) {
  return {
    effectiveWidth: panelName === 'sidebar' ? state.sidebarWidth : state.tocWidth,
    preferredWidth: panelName === 'sidebar' ? state.sidebarPreferredWidth : state.tocPreferredWidth,
    tocWidthCustomized: state.tocWidthCustomized,
  };
}

function restorePaneResizeSnapshot(panelName, snapshot) {
  if (panelName === 'toc') {
    state.tocPreferredWidth = snapshot.preferredWidth;
    state.tocWidthCustomized = snapshot.tocWidthCustomized;
  } else {
    state.sidebarPreferredWidth = snapshot.preferredWidth;
  }
  applyPaneWidths();
}

function resizePaneFromEffectiveWidth(panelName, width, snapshot) {
  setPaneWidth(panelName, width);
  const effectiveWidth = panelName === 'sidebar' ? state.sidebarWidth : state.tocWidth;
  if (effectiveWidth !== snapshot.effectiveWidth) return true;
  restorePaneResizeSnapshot(panelName, snapshot);
  return false;
}

let paneResizeFrame;
let paneResizeObserver;
function schedulePaneWidthRefresh() {
  cancelAnimationFrame(paneResizeFrame);
  paneResizeFrame = requestAnimationFrame(applyPaneWidths);
}

let tocResolutionQuery;
function bindTocResolutionWatcher() {
  if (!window.matchMedia) return;
  if (tocResolutionQuery?.removeEventListener) tocResolutionQuery.removeEventListener('change', handleTocResolutionChange);
  else tocResolutionQuery?.removeListener?.(handleTocResolutionChange);
  tocResolutionQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  if (tocResolutionQuery.addEventListener) tocResolutionQuery.addEventListener('change', handleTocResolutionChange);
  else tocResolutionQuery.addListener?.(handleTocResolutionChange);
}

function handleTocResolutionChange() {
  bindTocResolutionWatcher();
  scheduleTocDisplayRefresh();
}

function detectTocDisplayChange() {
  if (document.visibilityState === 'hidden') return;
  const signature = tocDisplaySignature(currentDisplay());
  if (signature === lastTocDisplaySignature) return;
  lastTocDisplaySignature = signature;
  scheduleTocDisplayRefresh();
}

function initializePaneResizers() {
  applyTocDisplayStyles();
  updatePaneResizerVisibility();
  applyPaneWidths();
  if (typeof ResizeObserver === 'function') {
    paneResizeObserver = new ResizeObserver(schedulePaneWidthRefresh);
    paneResizeObserver.observe(els.appShell);
    paneResizeObserver.observe(els.sidebar);
    paneResizeObserver.observe(els.editorView);
  } else {
    window.addEventListener('resize', schedulePaneWidthRefresh);
  }
  els.sidebar.addEventListener('transitionend', schedulePaneWidthRefresh);
  window.addEventListener('resize', scheduleTocDisplayRefresh);
  window.addEventListener('focus', scheduleTocDisplayRefresh);
  window.screen?.addEventListener?.('change', scheduleTocDisplayRefresh);
  window.screen?.orientation?.addEventListener?.('change', scheduleTocDisplayRefresh);
  bindTocResolutionWatcher();
  if (compactTocMediaQuery?.addEventListener) compactTocMediaQuery.addEventListener('change', handleCompactTocLayoutChange);
  else compactTocMediaQuery?.addListener?.(handleCompactTocLayoutChange);
  window.setInterval(detectTocDisplayChange, 1500);
  document.addEventListener('visibilitychange', detectTocDisplayChange);
  const configure = (handle, panelName, direction) => {
    if (!handle) return;
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || handle.classList.contains('hidden')) return;
      event.preventDefault();
      const startX = event.clientX;
      const resizeSnapshot = paneResizeSnapshot(panelName);
      const startWidth = resizeSnapshot.effectiveWidth;
      let changed = false;
      handle.setPointerCapture?.(event.pointerId);
      handle.classList.add('active');
      document.body.classList.add('resizing-panes');
      const move = moveEvent => {
        const delta = direction === 1 ? moveEvent.clientX - startX : startX - moveEvent.clientX;
        changed = resizePaneFromEffectiveWidth(panelName, startWidth + delta, resizeSnapshot);
      };
      const finish = () => {
        handle.classList.remove('active');
        document.body.classList.remove('resizing-panes');
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', finish);
        handle.removeEventListener('pointercancel', finish);
        if (changed) persistPaneWidth(panelName);
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', finish);
      handle.addEventListener('pointercancel', finish);
    });
    handle.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const change = (event.key === 'ArrowRight' ? 10 : -10) * direction;
      const resizeSnapshot = paneResizeSnapshot(panelName);
      if (resizePaneFromEffectiveWidth(panelName, resizeSnapshot.effectiveWidth + change, resizeSnapshot)) {
        persistPaneWidth(panelName);
      }
    });
  };
  configure(els.sidebarResizer, 'sidebar', 1);
  configure(els.tocResizer, 'toc', -1);
  // Preview width belongs to the preview pane, regardless of which side it is on.
  const editorHandle = els.editorResizer;
  if (editorHandle) {
    editorHandle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || editorHandle.classList.contains('hidden')) return;
      event.preventDefault();
      const startX = event.clientX;
      const startPercent = currentEditorPreviewPercent();
      const preferredPercent = state.editorPreviewWidth;
      let changed = false;
      editorHandle.setPointerCapture?.(event.pointerId);
      editorHandle.classList.add('active');
      document.body.classList.add('resizing-panes');
      const move = moveEvent => {
        const total = els.editorView?.clientWidth || 1;
        const deltaPercent = ((moveEvent.clientX - startX) / total) * 100 * editorResizeDirection();
        setEditorPreviewWidth(startPercent + deltaPercent, true);
        changed = Math.abs(currentEditorPreviewPercent() - startPercent) > .0001;
        if (!changed) setEditorPreviewWidth(preferredPercent);
      };
      const finish = () => {
        editorHandle.classList.remove('active');
        document.body.classList.remove('resizing-panes');
        editorHandle.removeEventListener('pointermove', move);
        editorHandle.removeEventListener('pointerup', finish);
        editorHandle.removeEventListener('pointercancel', finish);
        if (changed) localStorage.setItem('editorPreviewWidth', String(state.editorPreviewWidth));
      };
      editorHandle.addEventListener('pointermove', move);
      editorHandle.addEventListener('pointerup', finish);
      editorHandle.addEventListener('pointercancel', finish);
    });
    editorHandle.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const change = (event.key === 'ArrowRight' ? 2 : -2) * editorResizeDirection();
      setEditorPreviewWidth(currentEditorPreviewPercent() + change, true);
      localStorage.setItem('editorPreviewWidth', String(state.editorPreviewWidth));
    });
  }
}

function editorSplitBounds(percent = state.editorPreviewWidth) {
  return fitEditorSplit(percent, els.editorView?.clientWidth || 0, visibleElementWidth(els.editorResizer));
}

function currentEditorPreviewPercent() {
  return editorSplitBounds().percent;
}

function setEditorPreviewWidth(percent, userResize = false) {
  const fitted = editorSplitBounds(percent);
  const effectiveChanged = Math.abs(fitted.percent - currentEditorPreviewPercent()) > .0001;
  // Window/layout changes constrain presentation only. A user gesture stores
  // the visible result so the next drag/key starts from the actual divider.
  state.editorPreviewWidth = normalizeEditorPreviewWidth(userResize ? (effectiveChanged ? fitted.percent : state.editorPreviewWidth) : percent);
  document.documentElement.style.setProperty('--editor-preview-width', `${fitted.percent}%`);
  els.editorResizer?.setAttribute('aria-valuemin', String(fitted.minimum));
  els.editorResizer?.setAttribute('aria-valuemax', String(fitted.maximum));
  els.editorResizer?.setAttribute('aria-valuenow', String(fitted.percent));
}

function openAbout(focusTarget = $('#closeAbout')) {
  els.usageAnalyticsToggle.checked = state.usageAnalytics;
  els.aboutDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => focusTarget.focus());
}

function closeAbout() {
  if (els.aboutDialog.classList.contains('hidden')) return;
  els.aboutDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  $('#moreButton').focus();
}

function aiErrorMessage(error) {
  const message = diagnosticErrorMessage(error).replace(/^Error:\s*/i, '').trim();
  if (/^AI service returned HTTP 503\b/i.test(message)) return t('aiServiceUnavailableHint');
  if (message.startsWith('AI_MODEL_UNAVAILABLE:')) return t('aiModelUnavailableHint');
  if (message.startsWith('AI_NO_COMPATIBLE_MODELS:')) return t('aiModelEmpty');
  if (/AI_QUOTA_EXCEEDED|insufficient_quota|billing_hard_limit/i.test(message)) return t('aiQuotaExceededHint');
  if (/AI_RATE_LIMITED|HTTP 429|rate limit/i.test(message)) return t('aiRateLimitedHint');
  if (/AI_INPUT_TOO_LARGE|too long to (?:process|review) safely/i.test(message)) return t('aiInputTooLong');
  if (/AI_OUTPUT_TRUNCATED/i.test(message)) return t('aiTruncatedReplyHint');
  if (/AI_CONTENT_FILTERED/i.test(message)) return t('aiFilteredReplyHint');
  if (/AI_RESPONSE_INCOMPLETE/i.test(message)) return t('aiIncompleteReplyHint');
  if (/AI_RESPONSE_TOO_LARGE/i.test(message)) return t('aiResponseTooLargeHint');
  if (/AI_PROVIDER_ERROR/i.test(message)) return t('aiProviderFailureHint');
  if (/AI_EMPTY_REPLY|returned an empty (?:message|result)/i.test(message)) return t('aiEmptyReplyHint');
  return message;
}

const aiProviderConfigs = Object.freeze({
  deepseek: { nameKey: 'aiProviderDeepSeek', descriptionKey: 'aiProviderDescription', baseUrl: 'https://api.deepseek.com', model: recommendedAIModel('deepseek') },
  zhipu: { nameKey: 'aiProviderZhipu', descriptionKey: 'aiProviderDescription', baseUrl: 'https://open.bigmodel.cn/api/paas/v4', model: recommendedAIModel('zhipu') },
  qwen: { nameKey: 'aiProviderQwen', descriptionKey: 'aiProviderDescription', baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: recommendedAIModel('qwen') },
  openai: { nameKey: 'aiProviderOpenAI', descriptionKey: 'aiProviderDescription', baseUrl: 'https://api.openai.com/v1', model: recommendedAIModel('openai') },
  kimi: { nameKey: 'aiProviderKimi', descriptionKey: 'aiProviderDescription', baseUrl: 'https://api.moonshot.cn/v1', model: recommendedAIModel('kimi') },
  bailian: { nameKey: 'aiProviderBailian', descriptionKey: 'aiProviderAggregatorDescription', baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: recommendedAIModel('bailian'), configurableBaseURL: true, baseURLHintKey: 'aiBailianBaseURLHint' },
  siliconflow: { nameKey: 'aiProviderSiliconFlow', descriptionKey: 'aiProviderAggregatorDescription', baseUrl: 'https://api.siliconflow.cn/v1', model: recommendedAIModel('siliconflow') },
  openrouter: { nameKey: 'aiProviderOpenRouter', descriptionKey: 'aiProviderAggregatorDescription', baseUrl: 'https://openrouter.ai/api/v1', model: recommendedAIModel('openrouter') },
  custom: { nameKey: 'aiProviderCustom', descriptionKey: 'aiProviderCustomDescription', baseUrl: 'http://localhost:11434/v1', model: recommendedAIModel('custom'), configurableBaseURL: true, baseURLHintKey: 'aiCustomBaseURLHint', manualModel: true }
});

// Only a successful live discovery in this settings/credential context is
// evidence for migration. The persistent suggestions cache is not keyed by account.
let verifiedModelList = null;
function rememberVerifiedModels(provider, models) {
  verifiedModelList = { provider, session: aiSettingsLoadRequest, models: new Set(models) };
}
let migrationPending = false;

function normalizeAIProvider(provider) {
  return Object.hasOwn(aiProviderConfigs, provider) ? provider : 'deepseek';
}

function selectedAIModel() {
  const provider = normalizeAIProvider(els.aiProvider.value);
  return (aiProviderConfigs[provider].manualModel ? els.aiCustomModel.value : els.aiModel.value) || aiProviderConfigs[provider].model;
}

function displayAIModel(model) {
  return String(model || '').trim() || t('aiModelNotSelected');
}

function activeAIModelControl() {
  return aiProviderConfigs[normalizeAIProvider(els.aiProvider.value)].manualModel ? els.aiCustomModel : els.aiModel;
}

function activeAIModelState() {
  return aiProviderConfigs[normalizeAIProvider(els.aiProvider.value)].manualModel ? els.aiCustomModelState : els.aiModelState;
}

function clearAIDiagnostics() {
  ++aiDiagnosticGeneration;
  if ((visibleAIDiagnostics && els.aiSettingsStatus.textContent === visibleAIDiagnostics.statusText)
      || (pendingAIDiagnosticStatus && els.aiSettingsStatus.textContent === pendingAIDiagnosticStatus)) els.aiSettingsStatus.textContent = '';
  visibleAIDiagnostics = null;
  pendingAIDiagnosticStatus = '';
  els.aiDiagnostics.classList.add('hidden');
  els.aiDiagnosticsSummary.textContent = '';
  els.aiDiagnosticChecks.replaceChildren();
}

function refreshVisibleAIDiagnostics() {
  if (els.aiSettingsDialog.classList.contains('hidden')) return;
  if (pendingAIDiagnosticStatus && els.aiSettingsStatus.textContent === pendingAIDiagnosticStatus) {
    pendingAIDiagnosticStatus = t('aiTestingConnection');
    els.aiSettingsStatus.textContent = pendingAIDiagnosticStatus;
  }
  const view = visibleAIDiagnostics;
  if (!view || els.aiDiagnostics.classList.contains('hidden')) return;
  if (view.provider !== normalizeAIProvider(els.aiProvider.value) || view.model !== selectedAIModel()) {
    clearAIDiagnostics();
    return;
  }
  renderAIDiagnostics(view.result);
  if (els.aiSettingsStatus.textContent === view.statusText) {
    view.statusText = t(view.result?.success ? 'aiConnectionSuccess' : 'aiConnectionFailed');
    els.aiSettingsStatus.textContent = view.statusText;
  }
}

function renderAIDiagnostics(result) {
  const labels = { endpoint: 'aiDiagnosticEndpoint', credential: 'aiDiagnosticCredential', models: 'aiDiagnosticModels', chat: 'aiDiagnosticChat' };
  const icons = { success: '✓', warning: '!', error: '×' };
  const checks = Array.isArray(result?.checks) ? result.checks : [];
  els.aiDiagnosticChecks.replaceChildren(...checks.map(check => {
    const status = ['success', 'warning', 'error'].includes(check?.status) ? check.status : 'error';
    const row = document.createElement('div');
    row.className = `ai-diagnostic-check ${status}`;
    const icon = document.createElement('i');
    icon.textContent = icons[status];
    icon.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = t(labels[check?.code] || 'aiDiagnosticsTitle');
    const detail = document.createElement('small');
    const rawMessage = String(check?.message || '');
    if (status === 'success' && check?.code === 'endpoint') detail.textContent = t('aiDiagnosticEndpointOK');
    else if (status === 'success' && check?.code === 'credential') detail.textContent = t('aiDiagnosticCredentialOK');
    else if (status === 'success' && check?.code === 'models') detail.textContent = t('aiDiagnosticModelsOK', { count: Array.isArray(result?.models) ? result.models.length : 0 });
    else if (status === 'success' && check?.code === 'chat') detail.textContent = t('aiDiagnosticChatOK');
    else detail.textContent = aiOperationErrorMessage(rawMessage, 'diagnostics');
    copy.append(title, detail);
    const duration = document.createElement('time');
    duration.textContent = Number(check?.durationMs) > 0 ? `${Math.round(check.durationMs)} ms` : '';
    row.append(icon, copy, duration);
    return row;
  }));
  els.aiDiagnosticsSummary.textContent = t(result?.success ? 'aiDiagnosticsPassed' : 'aiDiagnosticsFailed');
  els.aiDiagnostics.classList.remove('hidden');
}

function clearAIModelAutoLoad() {
  if (!aiModelAutoLoadTimer) return;
  clearTimeout(aiModelAutoLoadTimer);
  aiModelAutoLoadTimer = 0;
}

function hasSavedAIKey(provider = normalizeAIProvider(els.aiProvider.value)) {
  return currentAISettings?.provider === provider && Boolean(currentAISettings?.hasApiKey);
}

function aiModelDiscoveryInput() {
  return {
    provider: normalizeAIProvider(els.aiProvider.value),
    baseUrl: els.aiBaseURL.value.trim(),
    apiKey: els.aiAPIKey.value.trim()
  };
}

function canDiscoverAIModels(provider = normalizeAIProvider(els.aiProvider.value)) {
  const config = aiProviderConfigs[provider];
  const hasKey = Boolean(els.aiAPIKey.value.trim()) || hasSavedAIKey(provider);
  return hasKey && (!config.configurableBaseURL || Boolean(els.aiBaseURL.value.trim()));
}

function scheduleAIModelDiscovery() {
  verifiedModelList = null;
  clearAIModelAutoLoad();
  clearAIDiagnostics();
  const provider = normalizeAIProvider(els.aiProvider.value);
  const selectedModel = selectedAIModel();
  aiModelsByProvider.delete(provider);
  setAIModelOptions(provider, [], selectedModel);
  ++aiModelLoadRequest;
  aiModelsLoading = false;
  activeAIModelControl().disabled = false;
  renderAISettingsKeyUI();
  if (!canDiscoverAIModels()) {
    activeAIModelState().textContent = t('aiModelKeyRequired');
    return;
  }
  activeAIModelState().textContent = t('aiModelLoading');
  aiModelAutoLoadTimer = setTimeout(() => {
    aiModelAutoLoadTimer = 0;
    void loadAIModels();
  }, 700);
}

function setAIModelOptions(provider, models = [], selectedModel = '') {
  provider = normalizeAIProvider(provider);
  const recommendedModel = aiProviderConfigs[provider].model;
  selectedModel = String(selectedModel || recommendedModel).trim() || recommendedModel;
  const availableModels = aiModelOptions(provider, models, selectedModel, recommendedModel);
  if (aiProviderConfigs[provider].manualModel) {
    els.aiCustomModelOptions.replaceChildren(...availableModels.map(model => {
      const option = document.createElement('option');
      option.value = model;
      return option;
    }));
    els.aiCustomModel.value = selectedModel;
    els.aiProviderModel.textContent = displayAIModel(selectedModel);
    return;
  }
  els.aiModel.replaceChildren(...availableModels.map(model => {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = model;
    return option;
  }));
  els.aiModel.value = availableModels.includes(selectedModel) ? selectedModel : availableModels[0];
  els.aiProviderModel.textContent = displayAIModel(els.aiModel.value);
}

function renderAIProvider(provider, model = '') {
  provider = normalizeAIProvider(provider);
  const config = aiProviderConfigs[provider];
  els.aiProvider.value = provider;
  els.aiProviderName.dataset.i18n = config.nameKey;
  els.aiProviderName.textContent = t(config.nameKey);
  els.aiProviderDescription.dataset.i18n = config.descriptionKey;
  els.aiProviderDescription.textContent = t(config.descriptionKey);
  els.aiBaseURLField.classList.toggle('hidden', !config.configurableBaseURL);
  els.aiModelSelectField.classList.toggle('hidden', Boolean(config.manualModel));
  els.aiCustomModelField.classList.toggle('hidden', !config.manualModel);
  els.aiBaseURL.value = currentAISettings?.provider === provider ? (currentAISettings.baseUrl || config.baseUrl) : config.baseUrl;
  els.aiBaseURLHint.dataset.i18n = config.baseURLHintKey || 'aiCustomBaseURLHint';
  els.aiBaseURLHint.textContent = t(els.aiBaseURLHint.dataset.i18n);
  const providerModels = aiModelsByProvider.get(provider) || [];
  let selectedModel = model || config.model;
  // Older development builds inserted an OpenAI model into every custom
  // endpoint. It is not valid for an Alibaba Cloud workspace and must not be
  // presented as if the service supplied it.
  if (provider === 'custom' && selectedModel === 'gpt-4o-mini' && /\.aliyuncs\.com(?::\d+)?(?:\/|$)/i.test(els.aiBaseURL.value) && !providerModels?.includes(selectedModel)) selectedModel = '';
  setAIModelOptions(provider, providerModels, selectedModel);
}

function currentModelMigration() {
  const provider = normalizeAIProvider(els.aiProvider.value);
  if (provider !== currentAISettings?.provider || aiProviderConfigs[provider].configurableBaseURL) return null;
  const model = selectedAIModel();
  const rule = aiModelRetirement(provider, model);
  if (!rule) return null;
  const listed = verifiedModelList?.provider === provider && verifiedModelList.session === aiSettingsLoadRequest
    ? verifiedModelList.models.has(rule.replacement) : null;
  const persist = hasSavedAIKey(provider) && currentAISettings.isDefault && !aiSettingsEditingKey;
  return { ...rule, model, provider, listed, persist };
}

function renderAIModelMigration() {
  const rule = currentModelMigration();
  els.aiModelMigration.classList.toggle('hidden', !rule);
  if (!rule) return;
  els.aiModelMigrationText.textContent = t(rule.retired ? 'aiModelRetired' : 'aiModelRetiring', rule);
  els.applyAIModelMigration.textContent = t(rule.listed === null ? 'aiVerifyRecommended' : !rule.listed ? 'aiChooseAvailable' : rule.persist ? 'aiSwitchRecommended' : 'aiSelectRecommended');
  els.applyAIModelMigration.disabled = rule.listed === null || aiModelsLoading || migrationPending;
}

async function applyAIModelMigration() {
  const rule = currentModelMigration();
  if (!rule || rule.listed === null || migrationPending || aiModelsLoading) return;
  if (!rule.listed) { activeAIModelControl().focus(); return; }
  const options = aiModelsByProvider.get(rule.provider) || [];
  if (!rule.persist) {
    // Draft only: accepting a suggestion must not activate another provider or save an edited key.
    setAIModelOptions(rule.provider, options, rule.replacement);
    syncAISelectedModel();
    return;
  }
  const request = aiSettingsLoadRequest;
  migrationPending = true;
  renderAIModelMigration();
  try {
    const saved = await window.quilliteMarkdown.setDefaultAIProvider(rule.provider, rule.replacement);
    if (request !== aiSettingsLoadRequest) return;
    currentAISettings = saved;
    if (selectedAIModel() === rule.model) setAIModelOptions(rule.provider, aiModelsByProvider.get(rule.provider) || [], saved.model);
    els.aiSettingsStatus.textContent = t('aiSettingsSaved');
  } catch (error) {
    if (request === aiSettingsLoadRequest) els.aiSettingsStatus.textContent = aiErrorMessage(error);
  } finally {
    migrationPending = false;
    renderAISettingsKeyUI();
  }
}

function renderAISettingsKeyUI() {
  renderAIModelMigration();
  const hasKey = hasSavedAIKey();
  const isDefault = Boolean(currentAISettings?.isDefault) && selectedAIModel() === currentAISettings?.model;
  const showInput = !hasKey || aiSettingsEditingKey;
  els.aiKeyOnboarding.classList.toggle('hidden', hasKey);
  els.aiKeySavedCard.classList.toggle('hidden', !hasKey || aiSettingsEditingKey);
  els.aiAPIKeyField.classList.toggle('hidden', !showInput);
  els.aiMaskedAPIKey.textContent = currentAISettings?.maskedApiKey || '••••••••';
  els.aiAPIKeyState.textContent = aiSettingsEditingKey ? t('aiReplacingKeyHint') : (hasKey ? t('aiAPIKeySaved') : t('aiAPIKeyNotSaved'));
  const saveButton = $('#saveAISettings');
  const configurableProvider = Boolean(aiProviderConfigs[normalizeAIProvider(els.aiProvider.value)].configurableBaseURL);
  saveButton.classList.toggle('hidden', hasKey && !aiSettingsEditingKey && !configurableProvider);
  const saveLabel = hasKey && aiSettingsEditingKey ? 'aiSaveNewKey' : 'aiSaveAndEnable';
  saveButton.dataset.i18n = saveLabel;
  saveButton.textContent = t(saveLabel);
  els.setDefaultAIProvider.disabled = !hasKey || !selectedAIModel() || isDefault;
  els.setDefaultAIProvider.classList.toggle('active', isDefault);
  const defaultLabel = isDefault ? 'aiDefaultModel' : 'aiSetDefaultModel';
  els.setDefaultAIProvider.dataset.i18n = defaultLabel;
  els.setDefaultAIProvider.textContent = t(defaultLabel);
  const canDiscover = canDiscoverAIModels();
  els.refreshAIModels.disabled = !canDiscover || aiModelsLoading;
  els.refreshAICustomModels.disabled = !canDiscover || aiModelsLoading;
}

function syncAISelectedModel() {
  clearAIDiagnostics();
  els.aiProviderModel.textContent = displayAIModel(selectedAIModel());
  renderAISettingsKeyUI();
}

async function loadAIModels() {
  clearAIModelAutoLoad();
  const provider = normalizeAIProvider(els.aiProvider.value);
  const selectedModel = selectedAIModel();
  const discoveryInput = aiModelDiscoveryInput();
  const requestID = ++aiModelLoadRequest;
  aiModelsLoading = false;
  activeAIModelControl().disabled = false;
  if (!canDiscoverAIModels(provider)) {
    verifiedModelList = null;
    aiModelsByProvider.delete(provider);
    setAIModelOptions(provider, [], selectedModel);
    activeAIModelState().textContent = t('aiModelKeyRequired');
    renderAISettingsKeyUI();
    return;
  }
  aiModelsLoading = true;
  renderAIModelMigration();
  activeAIModelControl().disabled = true;
  els.refreshAIModels.disabled = true;
  els.refreshAICustomModels.disabled = true;
  activeAIModelState().textContent = t('aiModelLoading');
  try {
    const models = await window.quilliteMarkdown.discoverAIModels(discoveryInput);
    if (requestID !== aiModelLoadRequest || provider !== normalizeAIProvider(els.aiProvider.value)) return;
    const available = [...new Set((Array.isArray(models) ? models : []).filter(model => typeof model === 'string' && model.trim()).map(model => model.trim()))];
    if (Array.isArray(models)) rememberVerifiedModels(provider, available);
    if (!available.length) throw new Error(t('aiModelEmpty'));
    aiModelsByProvider.set(provider, available);
    writeAIModelCache(localStorage, provider, discoveryInput.baseUrl, available);
    setAIModelOptions(provider, available, selectedAIModel());
    activeAIModelState().textContent = t('aiModelLoaded', { count: available.length });
  } catch (error) {
    if (requestID !== aiModelLoadRequest || provider !== normalizeAIProvider(els.aiProvider.value)) return;
    if (diagnosticErrorMessage(error).includes('AI_NO_COMPATIBLE_MODELS:')) rememberVerifiedModels(provider, []);
    const cached = readAIModelCache(localStorage, provider, discoveryInput.baseUrl);
    const fallbackModels = aiModelsByProvider.get(provider) || cached?.models || [];
    if (fallbackModels.length) aiModelsByProvider.set(provider, fallbackModels);
    setAIModelOptions(provider, fallbackModels, selectedAIModel());
    activeAIModelState().textContent = cached
      ? `${t('aiModelCacheUsed', { count: cached.models.length, time: new Date(cached.savedAt).toLocaleString() })}: ${aiErrorMessage(error)}`
      : `${t('aiModelLoadFailed')}: ${aiErrorMessage(error)}`;
  } finally {
    if (requestID === aiModelLoadRequest) {
      aiModelsLoading = false;
      activeAIModelControl().disabled = false;
      renderAISettingsKeyUI();
    }
  }
}

async function openAISettings(options = {}) {
  clearAIModelAutoLoad();
  clearAIDiagnostics();
  const settingsRequest = ++aiSettingsLoadRequest;
  ++aiModelLoadRequest;
  aiModelsLoading = false;
  els.aiSettingsStatus.textContent = '';
  els.aiAPIKey.value = '';
  aiSettingsEditingKey = false;
  try {
    const settings = await window.quilliteMarkdown.getAISettings();
    if (settingsRequest !== aiSettingsLoadRequest) return;
    currentAISettings = settings;
  } catch (error) {
    if (settingsRequest !== aiSettingsLoadRequest) return;
    currentAISettings = { provider: 'deepseek', ...aiProviderConfigs.deepseek, hasApiKey: false, maskedApiKey: '' };
    els.aiSettingsStatus.textContent = `${t('aiSettingsSaveFailed')}: ${aiErrorMessage(error)}`;
  }
  renderAIProvider(currentAISettings?.provider, currentAISettings?.model);
  renderAISettingsKeyUI();
  if (options.required && !currentAISettings?.hasApiKey) els.aiSettingsStatus.textContent = t('aiKeyRequiredGuide');
  els.aiSettingsDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  await loadAIModels();
  if (settingsRequest !== aiSettingsLoadRequest) return;
  requestAnimationFrame(() => (currentAISettings?.hasApiKey ? els.editAIAPIKey : els.aiAPIKey).focus());
}

function closeAISettings() {
  clearAIModelAutoLoad();
  clearAIDiagnostics();
  ++aiSettingsLoadRequest;
  ++aiModelLoadRequest;
  aiModelsLoading = false;
  if (els.aiSettingsDialog.classList.contains('hidden')) return;
  els.aiSettingsDialog.classList.add('hidden');
  pendingAIRewriteSelection = null;
  pendingAIRewriteAction = '';
  pendingAIRewriteInstruction = '';
  pendingAIDocumentSummary = false;
  pendingAIDocumentReview = false;
  if (resumeAIDocumentReviewAfterSettings) {
    resumeAIDocumentReviewAfterSettings = false;
    els.aiReviewDialog.classList.remove('hidden');
    document.body.classList.add('dialog-open');
    return;
  }
  if (els.aiRewriteDialog.classList.contains('hidden')) document.body.classList.remove('dialog-open');
  $('#moreButton').focus();
}

function aiSettingsInput(clearApiKey = false) {
  return {
    provider: normalizeAIProvider(els.aiProvider.value),
    baseUrl: els.aiBaseURL.value,
    model: selectedAIModel(),
    apiKey: els.aiAPIKey.value.trim(),
    clearApiKey
  };
}

async function changeAIProvider() {
  clearAIModelAutoLoad();
  clearAIDiagnostics();
  const settingsRequest = ++aiSettingsLoadRequest;
  ++aiModelLoadRequest;
  aiModelsLoading = false;
  activeAIModelControl().disabled = false;
  currentAISettings = null;
  const provider = normalizeAIProvider(els.aiProvider.value);
  renderAIProvider(provider);
  renderAISettingsKeyUI();
  activeAIModelState().textContent = t('aiModelKeyRequired');
  els.aiSettingsStatus.textContent = '';
  els.aiAPIKey.value = '';
  aiSettingsEditingKey = false;
  try {
    const settings = await window.quilliteMarkdown.getAIProviderSettings(provider);
    if (settingsRequest !== aiSettingsLoadRequest) return;
    currentAISettings = settings;
  } catch (error) {
    if (settingsRequest !== aiSettingsLoadRequest) return;
    currentAISettings = { provider, ...aiProviderConfigs[provider], hasApiKey: false, maskedApiKey: '' };
    els.aiSettingsStatus.textContent = `${t('aiSettingsSaveFailed')}: ${aiErrorMessage(error)}`;
  }
  renderAIProvider(provider, currentAISettings?.model);
  renderAISettingsKeyUI();
  await loadAIModels();
  if (settingsRequest !== aiSettingsLoadRequest) return;
  requestAnimationFrame(() => (currentAISettings?.hasApiKey ? els.editAIAPIKey : els.aiAPIKey).focus());
}

async function setDefaultAIProvider() {
  const model = selectedAIModel();
  if (!currentAISettings?.hasApiKey || !requireAIModelInput() || (currentAISettings?.isDefault && currentAISettings?.model === model)) return;
  els.setDefaultAIProvider.disabled = true;
  els.aiSettingsStatus.textContent = '';
  try {
    if (aiProviderConfigs[currentAISettings.provider].configurableBaseURL) {
      currentAISettings = await window.quilliteMarkdown.setAISettings(aiSettingsInput());
    }
    currentAISettings = await window.quilliteMarkdown.setDefaultAIProvider(currentAISettings.provider, model);
    els.aiProviderModel.textContent = displayAIModel(currentAISettings.model);
    renderAISettingsKeyUI();
    const providerName = t(aiProviderConfigs[currentAISettings.provider].nameKey);
    const message = t('aiDefaultModelChanged', { provider: providerName, model: displayAIModel(currentAISettings.model) });
    els.aiSettingsStatus.textContent = message;
    showToast(message, 'success');
  } catch (error) {
    els.aiSettingsStatus.textContent = `${t('aiDefaultModelChangeFailed')}: ${aiErrorMessage(error)}`;
    renderAISettingsKeyUI();
  }
}

function requireAIKeyInput() {
  if (els.aiAPIKey.value.trim()) return true;
  els.aiSettingsStatus.textContent = t('aiKeyRequired');
  els.aiAPIKey.focus();
  return false;
}

function requireAIModelInput() {
  if (selectedAIModel()) return true;
  els.aiSettingsStatus.textContent = t('aiModelRequired');
  activeAIModelControl().focus();
  return false;
}

async function saveAISettings(event) {
  event?.preventDefault();
  els.aiSettingsStatus.textContent = '';
  if ((!currentAISettings?.hasApiKey || aiSettingsEditingKey) && !requireAIKeyInput()) return;
  if (!requireAIModelInput()) return;
  const button = $('#saveAISettings');
  button.disabled = true;
  try {
    currentAISettings = await window.quilliteMarkdown.setAISettings(aiSettingsInput());
    els.aiAPIKey.value = '';
    verifiedModelList = null;
    aiSettingsEditingKey = false;
    renderAIProvider(currentAISettings.provider, currentAISettings.model);
    renderAISettingsKeyUI();
    await loadAIModels();
    els.aiSettingsStatus.textContent = t('aiSettingsSaved');
    showToast(t('aiSettingsSaved'), 'success');
    if (pendingAIDocumentSummary && currentAISettings?.hasApiKey) {
      pendingAIDocumentSummary = false;
      els.aiSettingsDialog.classList.add('hidden');
      document.body.classList.remove('dialog-open');
      await openAIDocumentSummary();
      return;
    }
    if (resumeAIDocumentReviewAfterSettings) {
      resumeAIDocumentReviewAfterSettings = false;
      els.aiSettingsDialog.classList.add('hidden');
      els.aiReviewDialog.classList.remove('hidden');
      return;
    }
    if (pendingAIDocumentReview && currentAISettings?.hasApiKey) {
      pendingAIDocumentReview = false;
      els.aiSettingsDialog.classList.add('hidden');
      await openAIDocumentReview();
      return;
    }
    if (pendingAIRewriteSelection && currentAISettings?.hasApiKey) {
      const selection = { ...pendingAIRewriteSelection };
      const action = pendingAIRewriteAction || (selection.markdown ? 'polish' : 'custom');
      const instruction = pendingAIRewriteInstruction;
      pendingAIRewriteSelection = null;
      pendingAIRewriteAction = '';
      pendingAIRewriteInstruction = '';
      els.aiSettingsDialog.classList.add('hidden');
      await openAIRewrite(selection, action, instruction);
    }
  } catch (error) {
    els.aiSettingsStatus.textContent = `${t('aiSettingsSaveFailed')}: ${aiErrorMessage(error)}`;
  } finally {
    button.disabled = false;
  }
}

async function testAIConnection() {
  if ((!currentAISettings?.hasApiKey || aiSettingsEditingKey) && !requireAIKeyInput()) return;
  if (!requireAIModelInput()) return;
  clearAIDiagnostics();
  const generation = aiDiagnosticGeneration;
  pendingAIDiagnosticStatus = t('aiTestingConnection');
  els.aiSettingsStatus.textContent = pendingAIDiagnosticStatus;
  const button = $('#testAIConnection');
  button.disabled = true;
  const session = aiSettingsLoadRequest, listRequest = aiModelLoadRequest;
  try {
    const provider = normalizeAIProvider(els.aiProvider.value);
    const model = selectedAIModel();
    const diagnosis = await window.quilliteMarkdown.diagnoseAIProvider({ ...aiSettingsInput(), provider, model });
    if (generation !== aiDiagnosticGeneration || session !== aiSettingsLoadRequest || listRequest !== aiModelLoadRequest || provider !== normalizeAIProvider(els.aiProvider.value) || model !== selectedAIModel()) return;
    const diagnosedModels = [...new Set((Array.isArray(diagnosis?.models) ? diagnosis.models : []).filter(item => typeof item === 'string' && item.trim()).map(item => item.trim()))];
    if (diagnosedModels.length) {
      rememberVerifiedModels(provider, diagnosedModels);
      aiModelsByProvider.set(provider, diagnosedModels);
      writeAIModelCache(localStorage, provider, els.aiBaseURL.value.trim(), diagnosedModels);
      setAIModelOptions(provider, diagnosedModels, selectedAIModel());
    } else if (diagnosis?.checks?.some(check => check.code === 'models' && String(check.message).startsWith('AI_NO_COMPATIBLE_MODELS:'))) {
      rememberVerifiedModels(provider, []);
    }
    renderAIDiagnostics(diagnosis);
    renderAISettingsKeyUI();
    els.aiSettingsStatus.textContent = t(diagnosis?.success ? 'aiConnectionSuccess' : 'aiConnectionFailed');
    visibleAIDiagnostics = { result: diagnosis, provider, model, statusText: els.aiSettingsStatus.textContent };
  } catch (error) {
    if (generation === aiDiagnosticGeneration && session === aiSettingsLoadRequest && listRequest === aiModelLoadRequest) els.aiSettingsStatus.textContent = `${t('aiConnectionFailed')}: ${aiOperationErrorMessage(error, 'diagnostics')}`;
  } finally {
    if (generation === aiDiagnosticGeneration) pendingAIDiagnosticStatus = '';
    button.disabled = false;
  }
}

function editAIAPIKey() {
  aiSettingsEditingKey = true;
  clearAIDiagnostics();
  els.aiSettingsStatus.textContent = '';
  renderAISettingsKeyUI();
  requestAnimationFrame(() => els.aiAPIKey.focus());
}

async function deleteAIAPIKey() {
  if (!window.confirm(t('aiDeleteKeyConfirm'))) return;
  els.editAIAPIKey.disabled = true;
  els.deleteAIAPIKey.disabled = true;
  try {
    const deletedProvider = normalizeAIProvider(els.aiProvider.value);
    const deletedBaseURL = els.aiBaseURL.value.trim();
    const savedBaseURL = currentAISettings?.baseUrl || '';
    currentAISettings = await window.quilliteMarkdown.setAISettings(aiSettingsInput(true));
    verifiedModelList = null;
    clearAIDiagnostics();
    deleteAIModelCache(localStorage, deletedProvider, deletedBaseURL);
    if (savedBaseURL && savedBaseURL !== deletedBaseURL) deleteAIModelCache(localStorage, deletedProvider, savedBaseURL);
    aiSettingsEditingKey = false;
    els.aiAPIKey.value = '';
    renderAISettingsKeyUI();
    await loadAIModels();
    els.aiSettingsStatus.textContent = t('aiKeyDeleted');
    showToast(t('aiKeyDeleted'), 'success');
    requestAnimationFrame(() => els.aiAPIKey.focus());
  } catch (error) {
    els.aiSettingsStatus.textContent = `${t('aiKeyDeleteFailed')}: ${aiErrorMessage(error)}`;
  } finally {
    els.editAIAPIKey.disabled = false;
    els.deleteAIAPIKey.disabled = false;
  }
}

function aiPrivacyTypeLabel(type) {
  const key = `aiPrivacyType${String(type || '').charAt(0).toUpperCase()}${String(type || '').slice(1)}`;
  return t(key);
}

function aiProviderSendSummary(characterCount) {
  const provider = normalizeAIProvider(currentAISettings?.provider);
  const providerName = t(aiProviderConfigs[provider].nameKey);
  const model = currentAISettings?.model || aiProviderConfigs[provider].model;
  return t('aiPrivacySendSummary', { provider: providerName, model, count: characterCount });
}

function aiPrivacyElements(kind) {
  if (kind === 'summary') {
    return {
      panel: els.documentSummaryPrivacyCheck,
      sendSummary: els.documentSummarySendSummary,
      summary: els.documentSummaryPrivacySummary,
      list: els.documentSummaryPrivacyList
    };
  }
  const rewrite = kind === 'rewrite';
  return {
    panel: rewrite ? els.aiRewritePrivacy : els.aiReviewPrivacy,
    sendSummary: rewrite ? els.aiRewriteSendSummary : els.aiReviewSendSummary,
    summary: rewrite ? els.aiRewritePrivacySummary : els.aiReviewPrivacySummary,
    list: rewrite ? els.aiRewritePrivacyList : els.aiReviewPrivacyList
  };
}

function aiPrivacyFindings(kind) {
  if (kind === 'summary') return documentSummaryPrivacyFindings;
  return kind === 'rewrite' ? aiRewritePrivacyFindings : aiReviewPrivacyFindings;
}

function renderAISendPrivacy(kind, content) {
	const { panel, sendSummary, summary, list } = aiPrivacyElements(kind);
	const findings = aiPrivacyFindings(kind);
  panel.classList.remove('hidden');
  sendSummary.textContent = aiProviderSendSummary(aiInputCharacterCount(content));
  const selected = findings.filter(item => item.selected).length;
  summary.textContent = findings.length
    ? t('aiPrivacyFound', { count: findings.length, selected })
    : t('aiPrivacyNone');
  list.replaceChildren();
  findings.forEach((finding, index) => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = finding.selected;
    checkbox.dataset.aiPrivacyKind = kind;
    checkbox.dataset.aiPrivacyIndex = String(index);
    const copy = document.createElement('span');
    const title = document.createElement('strong');
    const masked = document.createElement('code');
    title.textContent = `${aiPrivacyTypeLabel(finding.type)} · ${t('aiPrivacyRedact')}`;
    masked.textContent = finding.masked;
    copy.append(title, masked);
    label.append(checkbox, copy);
    list.append(label);
  });
}

function refreshAISendPrivacy(kind) {
	if (kind === 'rewrite') renderAISendPrivacy(kind, aiRewriteRequestText());
	else if (kind === 'summary') renderAISendPrivacy(kind, state.currentFile?.content || '');
	else renderAISendPrivacy(kind, editorContent());
}

function setAISendPrivacyDisabled(kind, disabled) {
	const { panel } = aiPrivacyElements(kind);
	panel.querySelectorAll('input[type="checkbox"]').forEach(input => { input.disabled = disabled; });
}

function prepareAIContent(text, findings) {
  const redacted = redactAISensitiveContent(text, findings);
  const images = protectEmbeddedImages(redacted.text);
  return { text: images.text, replacements: [...images.replacements, ...redacted.replacements] };
}

const aiRewritePromptProfiles = {
  generate: { labelKey: 'aiPromptGenerateLabel', placeholderKey: 'aiPromptGeneratePlaceholder', hintKey: 'aiPromptGenerateHint', lengthLabelKey: 'aiLengthTargetLabel', lengthPlaceholderKey: 'aiLengthTargetPlaceholder' },
  edit: { labelKey: 'aiPromptEditLabel', placeholderKey: 'aiPromptEditPlaceholder', hintKey: 'aiPromptEditHint', defaultKey: 'aiPromptEditDefault' },
  continue: { labelKey: 'aiPromptContinueLabel', placeholderKey: 'aiPromptContinuePlaceholder', hintKey: 'aiPromptContinueHint', defaultKey: 'aiPromptContinueDefault', lengthLabelKey: 'aiLengthTargetLabel', lengthPlaceholderKey: 'aiLengthTargetPlaceholder' },
  translate: { labelKey: 'aiPromptTranslateLabel', placeholderKey: 'aiPromptTranslatePlaceholder', hintKey: 'aiPromptTranslateHint', defaultKey: 'aiPromptTranslateDefault' },
  concise: { labelKey: 'aiPromptConciseLabel', placeholderKey: 'aiPromptConcisePlaceholder', hintKey: 'aiPromptConciseHint', defaultKey: 'aiPromptConciseDefault', lengthLabelKey: 'aiLengthConciseLabel', lengthPlaceholderKey: 'aiLengthConcisePlaceholder' },
  expand: { labelKey: 'aiPromptExpandLabel', placeholderKey: 'aiPromptExpandPlaceholder', hintKey: 'aiPromptExpandHint', defaultKey: 'aiPromptExpandDefault', lengthLabelKey: 'aiLengthTargetLabel', lengthPlaceholderKey: 'aiLengthTargetPlaceholder' },
  custom: { labelKey: 'aiPromptCustomLabel', placeholderKey: 'aiPromptCustomPlaceholder', hintKey: 'aiPromptCustomHint' }
};

function currentAIRewritePromptProfile() {
  const action = els.aiRewriteAction.value;
  const tool = aiRewriteSelection?.tool || ({ polish: 'edit', rewrite: 'edit', translate: 'translate', concise: 'concise', expand: 'expand' }[action] || 'custom');
  return aiRewritePromptProfiles[tool] || aiRewritePromptProfiles.custom;
}

function updateAIRewriteControls() {
  const action = els.aiRewriteAction.value;
  const profile = currentAIRewritePromptProfile();
  const showLength = Boolean(profile.lengthLabelKey);
  els.aiRequestSettings.classList.toggle('has-language', action === 'translate');
  els.aiRewriteControls.classList.toggle('hidden', action !== 'translate');
  els.aiTargetLanguageField.classList.toggle('hidden', action !== 'translate');
  els.aiInstructionField.classList.remove('hidden');
  els.aiInstructionLabel.textContent = t(profile.labelKey);
  els.aiInstruction.placeholder = t(profile.placeholderKey);
  els.aiInstructionHint.textContent = t(profile.hintKey);
  els.aiLengthField.classList.toggle('hidden', !showLength);
  els.aiTaskSettings.classList.toggle('has-length', showLength);
  if (showLength) {
    els.aiLengthLabel.textContent = t(profile.lengthLabelKey);
    els.aiLength.placeholder = t(profile.lengthPlaceholderKey);
    els.aiLengthHint.textContent = t('aiLengthHint');
  }
}

function currentAIEditContext() {
  if (!codeEditor || !state.editing) return { from: null, to: null, markdown: '', mode: 'insert' };
  const selection = codeEditor.state.selection.main;
  if (selection.empty) {
    const cursor = Number.isInteger(selection.head) ? selection.head : null;
    return { from: cursor, to: cursor, markdown: '', mode: 'insert' };
  }
  return {
    from: selection.from,
    to: selection.to,
    markdown: codeEditor.state.doc.sliceString(selection.from, selection.to),
    mode: 'replace'
  };
}

async function runAIToolbarAction(action) {
  closeAIToolbarMenu();
  if (action === 'proofread') {
    await openAIDocumentReview();
    return;
  }
  if (!codeEditor || !state.editing) return;
  if (action === 'generate') {
    const cursor = codeEditor.state.selection.main.head;
    await openAIRewrite({
      documentSession: state.documentSession,
      from: cursor,
      to: cursor,
      markdown: '',
      dialogTitleKey: 'aiGenerateDialogTitle',
      tool: 'generate',
      mode: 'insert'
    }, 'custom');
    return;
  }
  if (action === 'continue') {
    const cursor = codeEditor.state.selection.main.head;
    const contextStart = Math.max(0, cursor - 12000);
    const promptText = codeEditor.state.doc.sliceString(contextStart, cursor);
    if (!promptText.trim()) {
      showToast(t('aiContinueNeedContext'), 'warning');
      focusCodeEditor();
      return;
    }
    await openAIRewrite({
      documentSession: state.documentSession,
      from: cursor,
      to: cursor,
      markdown: '',
      promptText,
      dialogTitleKey: 'aiContinueDialogTitle',
      tool: 'continue',
      mode: 'insert'
    }, 'custom', t('aiContinueInstruction'));
    return;
  }
  const context = currentAIEditContext();
  if (!context.markdown) {
    showToast(t('aiNeedSelection'), 'warning');
    focusCodeEditor();
    return;
  }
  const rewriteTools = {
    edit: { action: 'polish', titleKey: 'aiRewriteTitle' },
    translate: { action: 'translate', titleKey: 'aiTranslateDialogTitle' },
    concise: { action: 'concise', titleKey: 'aiConciseDialogTitle' },
    expand: { action: 'expand', titleKey: 'aiExpandDialogTitle' },
    custom: { action: 'custom', titleKey: 'aiCustomDialogTitle' }
  };
  const tool = rewriteTools[action] || rewriteTools.custom;
  await openAIRewrite({ ...context, dialogTitleKey: tool.titleKey, tool: action }, tool.action);
}

function stopDocumentSummaryStream() {
  if (typeof documentSummaryStreamCleanup === 'function') documentSummaryStreamCleanup();
  documentSummaryStreamCleanup = null;
}

function stopDocumentSummaryProgress() {
  if (documentSummaryProgressTimer) window.clearInterval(documentSummaryProgressTimer);
  documentSummaryProgressTimer = 0;
  documentSummaryStartedAt = 0;
  documentSummaryServerProgress = null;
  els.documentSummaryProgress.classList.add('hidden');
}

function resetDocumentSummary(hide = true) {
  const wasRunning = Boolean(activeDocumentSummaryRequestID);
  documentSummaryRequest += 1;
  activeDocumentSummaryRequestID = '';
  stopDocumentSummaryStream();
  stopDocumentSummaryProgress();
  if (wasRunning) void window.quilliteMarkdown.cancelAIRewrite?.();
  els.documentSummaryButton.disabled = false;
  els.documentSummaryButton.dataset.i18n = 'aiSummaryGenerate';
  els.documentSummaryButton.textContent = t('aiSummaryGenerate');
  els.documentSummaryContent.replaceChildren();
  els.documentSummaryContent.classList.add('hidden');
	els.documentSummaryPrivacy.classList.add('hidden');
	documentSummaryPrivacyFindings = [];
	els.documentSummaryConsent.checked = true;
	els.confirmDocumentSummary.disabled = false;
  els.documentSummaryStatus.textContent = '';
  els.documentSummaryStatus.classList.add('hidden');
  els.documentSummaryMeta.textContent = '';
  if (hide) els.documentSummaryPanel.classList.add('hidden');
}

function closeDocumentSummary() {
  resetDocumentSummary(true);
  pendingAIDocumentSummary = false;
  els.documentSummaryButton.focus();
}

function updateDocumentSummaryProgress() {
  if (!documentSummaryStartedAt) return;
  const elapsed = Math.max(0, (Date.now() - documentSummaryStartedAt) / 1000);
  let percent;
  if (documentSummaryServerProgress?.total > 1) {
    const progress = documentSummaryServerProgress;
    percent = progress.percentage;
    els.documentSummaryPhase.textContent = t(progress.phase === 'retrying' ? 'aiChunkRetrying' : 'aiChunkProcessing', progress);
  } else {
    percent = Math.min(92, Math.round(8 + 84 * (1 - Math.exp(-elapsed / 20))));
    const phaseKey = elapsed >= 18 ? 'aiSummaryFinishing' : elapsed >= 4 ? 'aiSummaryAnalysing' : 'aiSummaryReading';
    els.documentSummaryPhase.textContent = t(phaseKey);
  }
  const provider = normalizeAIProvider(currentAISettings?.provider);
  const providerName = t(aiProviderConfigs[provider].nameKey);
  const model = currentAISettings?.model || aiProviderConfigs[provider].model;
  els.documentSummaryProgressMeta.textContent = t('aiSummaryProgressMeta', { provider: providerName, model, seconds: Math.floor(elapsed) });
  els.documentSummaryProgressBar.style.width = `${percent}%`;
  els.documentSummaryProgressPercent.textContent = `${percent}%`;
}

function startDocumentSummaryProgress() {
  stopDocumentSummaryProgress();
  documentSummaryStartedAt = Date.now();
  els.documentSummaryProgress.classList.remove('hidden');
  updateDocumentSummaryProgress();
  documentSummaryProgressTimer = window.setInterval(updateDocumentSummaryProgress, 500);
}

function renderDocumentSummary(markdown) {
  const html = DOMPurify.sanitize(marked.parse(markdown), { ADD_ATTR: ['target', 'rel'], FORBID_TAGS: ['video', 'audio', 'source', 'track'] });
  els.documentSummaryContent.innerHTML = html;
  bindDocumentActions(els.documentSummaryContent);
  els.documentSummaryContent.classList.remove('hidden');
  els.documentSummaryMeta.textContent = t('aiSummaryReady');
}

async function openAIDocumentSummary() {
	const markdown = state.currentFile?.content || '';
  if (exceedsAIInputLimit(markdown)) {
    showToast(t('aiInputTooLong'), 'warning');
    return;
  }
  if (!markdown.trim()) {
    showToast(t('exportNoDocument'), 'warning');
    return;
  }
  try {
    currentAISettings = await window.quilliteMarkdown.getAISettings();
  } catch {
    currentAISettings = { provider: 'deepseek', hasApiKey: false };
  }
	if (!currentAISettings?.hasApiKey) {
    pendingAIDocumentSummary = true;
    await openAISettings({ required: true });
		return;
	}
	resetDocumentSummary(false);
	documentSummaryPrivacyFindings = detectAISensitiveContent(markdown);
	renderAISendPrivacy('summary', markdown);
	els.documentSummaryPrivacy.classList.remove('hidden');
	els.documentSummaryPanel.classList.remove('hidden');
	requestAnimationFrame(() => els.confirmDocumentSummary.focus());
}

async function generateAIDocumentSummary() {
	const markdown = state.currentFile?.content || '';
  if (exceedsAIInputLimit(markdown)) {
    els.documentSummaryStatus.textContent = t('aiInputTooLong');
    els.documentSummaryStatus.classList.remove('hidden');
    return;
  }
	if (!markdown.trim()) {
		showToast(t('exportNoDocument'), 'warning');
		closeDocumentSummary();
		return;
	}
	if (!els.documentSummaryConsent.checked) {
		els.documentSummaryStatus.textContent = t('aiSummaryNeedConsent');
		els.documentSummaryStatus.classList.remove('hidden');
		els.documentSummaryConsent.focus();
		return;
	}
	documentSummaryPrivacyFindings = detectAISensitiveContent(markdown).map((finding, index) => ({
		...finding,
		selected: documentSummaryPrivacyFindings[index]?.value === finding.value ? documentSummaryPrivacyFindings[index].selected : true
	}));
	renderAISendPrivacy('summary', markdown);
	const prepared = prepareAIContent(markdown, documentSummaryPrivacyFindings);
  if (exceedsAIInputLimit(prepared.text)) {
    els.documentSummaryStatus.textContent = t('aiInputTooLong');
    els.documentSummaryStatus.classList.remove('hidden');
    return;
  }
	setAISendPrivacyDisabled('summary', true);
	els.documentSummaryPrivacy.classList.add('hidden');
	els.documentSummaryStatus.textContent = '';
	els.documentSummaryStatus.classList.add('hidden');
	const requestNumber = ++documentSummaryRequest;
  const requestedSession = state.documentSession;
  const requestID = `summary-${Date.now()}-${requestNumber}`;
  activeDocumentSummaryRequestID = requestID;
  let streamedText = '';
  documentSummaryStreamCleanup = window.quilliteMarkdown.onAIRewriteChunk?.(chunk => {
    if (requestNumber !== documentSummaryRequest || chunk?.requestId !== requestID) return;
    streamedText = chunk.replace ? (chunk.text || '') : streamedText + (chunk.text || '');
  });
	els.documentSummaryPanel.classList.remove('hidden');
  els.documentSummaryStatus.classList.add('hidden');
  els.documentSummaryButton.disabled = true;
  els.documentSummaryButton.dataset.i18n = 'aiSummaryGenerating';
	els.documentSummaryButton.textContent = t('aiSummaryGenerating');
	els.confirmDocumentSummary.disabled = true;
	startDocumentSummaryProgress();
	try {
		const result = await window.quilliteMarkdown.rewriteWithAI({
			action: 'summarize',
			text: prepared.text,
      instruction: 'Create a faithful Markdown brief that takes only 5–10 seconds to read. Use the document main language, start with one concise overview sentence, then give 3–5 short key points. Keep Chinese output within about 260 Chinese characters and other languages within about 140 words. Preserve important names, numbers, decisions, and warnings. Do not invent information.',
      requestId: requestID
    });
    if (requestNumber !== documentSummaryRequest || requestedSession !== state.documentSession || !state.currentFile) return;
		const summary = restoreAISensitiveContent(String(result?.text || streamedText || ''), prepared.replacements).trim();
    if (!summary) throw new Error(t('aiEmptyResult'));
    stopDocumentSummaryProgress();
    renderDocumentSummary(summary);
  } catch (error) {
    if (requestNumber !== documentSummaryRequest) return;
    stopDocumentSummaryProgress();
    els.documentSummaryStatus.textContent = `${t('aiSummaryFailed')}: ${aiErrorMessage(error)}`;
    els.documentSummaryStatus.classList.remove('hidden');
    reportSilentError(error, 'ai.summary');
  } finally {
    if (requestNumber === documentSummaryRequest) {
      activeDocumentSummaryRequestID = '';
      stopDocumentSummaryStream();
      els.documentSummaryButton.disabled = false;
			els.documentSummaryButton.dataset.i18n = 'aiSummaryGenerate';
			els.documentSummaryButton.textContent = t('aiSummaryGenerate');
			els.confirmDocumentSummary.disabled = false;
			setAISendPrivacyDisabled('summary', false);
		}
	}
}

function aiRewriteRequestText() {
  return aiRewriteSelection?.promptText ?? aiRewriteSelection?.markdown ?? '';
}

function stopAIRewriteProgress() {
  if (aiRewriteProgressTimer) window.clearInterval(aiRewriteProgressTimer);
  aiRewriteProgressTimer = 0;
  aiRewriteStartedAt = 0;
  els.aiRewriteProgress.classList.add('hidden');
  els.aiRewriteProgress.setAttribute('aria-hidden', 'true');
}

function updateAIRewriteProgress() {
  if (!aiRewriteStartedAt) return;
  const elapsed = Math.max(0, (Date.now() - aiRewriteStartedAt) / 1000);
  if (aiRewriteServerProgress?.total > 1) {
    const progress = aiRewriteServerProgress;
    els.aiRewriteProgressPhase.textContent = t(progress.phase === 'retrying' ? 'aiChunkRetrying' : 'aiChunkProcessing', progress);
    const provider = normalizeAIProvider(currentAISettings?.provider);
    els.aiRewriteProgressMeta.textContent = t('aiRewriteProgressMeta', { provider: t(aiProviderConfigs[provider].nameKey), model: currentAISettings?.model || aiProviderConfigs[provider].model, seconds: Math.floor(elapsed) });
    els.aiRewriteProgressBar.style.width = `${progress.percentage}%`;
    els.aiRewriteProgressPercent.textContent = `${progress.percentage}%`;
    return;
  }
  let phaseKey = 'aiRewriteConnecting';
  if (elapsed >= 3) phaseKey = 'aiRewriteGenerating';
  if (elapsed >= 18) phaseKey = 'aiRewriteRefining';
  const percent = Math.min(92, Math.round(8 + 84 * (1 - Math.exp(-elapsed / 24))));
  const provider = normalizeAIProvider(currentAISettings?.provider);
  const providerName = t(aiProviderConfigs[provider].nameKey);
  const model = currentAISettings?.model || aiProviderConfigs[provider].model;
  els.aiRewriteProgressPhase.textContent = t(phaseKey);
  els.aiRewriteProgressMeta.textContent = t('aiRewriteProgressMeta', { provider: providerName, model, seconds: Math.floor(elapsed) });
  els.aiRewriteProgressBar.style.width = `${percent}%`;
  els.aiRewriteProgressPercent.textContent = `${percent}%`;
}

function startAIRewriteProgress() {
  stopAIRewriteProgress();
  aiRewriteServerProgress = null;
  aiRewriteStartedAt = Date.now();
  els.aiRewriteProgress.classList.remove('hidden');
  els.aiRewriteProgress.setAttribute('aria-hidden', 'false');
  updateAIRewriteProgress();
  aiRewriteProgressTimer = window.setInterval(updateAIRewriteProgress, 500);
}

function handleAIProgress(event) {
  if (!event?.kind) return;
  if (event.kind === 'rewrite' && event.requestId === activeAIRewriteRequestID) {
    aiRewriteServerProgress = event;
    updateAIRewriteProgress();
  } else if (event.kind === 'review' && event.requestId === activeAIReviewRequestID) {
    aiReviewServerProgress = event;
    updateAIReviewProgress();
  } else if (event.kind === 'summary' && event.requestId === activeDocumentSummaryRequestID) {
    documentSummaryServerProgress = event;
    updateDocumentSummaryProgress();
  }
}

function stopAIRewriteStream() {
  if (typeof aiRewriteStreamCleanup === 'function') aiRewriteStreamCleanup();
  aiRewriteStreamCleanup = null;
  aiRewriteStreaming = false;
}

function clearAIRewriteDiff() {
  aiRewriteDiffSegments = [];
  aiDiffRenderLimit = 20;
  if (els.aiDiffFilter) els.aiDiffFilter.value = 'all';
  els.aiDiffList.replaceChildren();
  els.aiDiffReview.classList.add('hidden');
  els.aiRewriteDialog.classList.remove('has-ai-diff-review');
  $('#replaceWithAIResult').disabled = !els.aiResultText.value.trim();
}

function updateAIRewriteDiffSelection() {
  const changes = changedAITextSegments(aiRewriteDiffSegments);
  const selected = changes.filter(change => change.accepted).length;
  els.aiDiffSummary.textContent = t('aiDiffSummary', { count: changes.length, selected });
  $('#replaceWithAIResult').disabled = changes.length > 0 ? selected === 0 : !els.aiResultText.value.trim();
}

function renderAIRewriteDiff() {
  const changes = changedAITextSegments(aiRewriteDiffSegments);
  const insertMode = aiRewriteSelection?.mode === 'insert';
  const showDiff = !insertMode && changes.length > 0;
  els.aiDiffReview.classList.toggle('hidden', !showDiff);
  els.aiRewriteDialog.classList.toggle('has-ai-diff-review', showDiff);
  const filter = els.aiDiffFilter?.value || 'all';
  const filtered = changes.map((change, index) => ({ change, index })).filter(({ change }) => {
    if (filter === 'accepted') return change.accepted;
    if (filter === 'pending') return !change.accepted;
    return true;
  });
  const visible = filtered.slice(0, aiDiffRenderLimit);
  els.aiDiffList.innerHTML = visible.map(({ change, index }) => {
    const original = change.original || t('aiNoContent');
    const replacement = change.replacement || t('aiNoContent');
    return `<article class="ai-diff-item${change.accepted ? ' accepted' : ''}">
      <header><label><input type="checkbox" data-ai-diff-index="${index}"${change.accepted ? ' checked' : ''}><span>${escapeHtml(t('aiAcceptParagraph'))}</span></label><button type="button" class="text-button" data-ai-diff-locate="${index}">${escapeHtml(t('aiLocateOriginal'))}</button></header>
      <div><section><small>${escapeHtml(t('aiOriginalFragment'))}</small><pre>${escapeHtml(original)}</pre></section><section><small>${escapeHtml(t('aiRevisedFragment'))}</small><pre>${escapeHtml(replacement)}</pre></section></div>
    </article>`;
  }).join('');
  els.loadMoreAIDiff.classList.toggle('hidden', visible.length >= filtered.length);
  updateAIRewriteDiffSelection();
}

function rebuildAIRewriteDiff() {
  if (aiRewriteSelection?.mode !== 'replace' || !els.aiResultText.value.trim()) {
    clearAIRewriteDiff();
    return;
  }
  aiRewriteDiffSegments = buildAITextDiff(aiRewriteSelection.markdown, els.aiResultText.value);
  renderAIRewriteDiff();
}

function setAllAIRewriteChanges(accepted) {
  for (const change of changedAITextSegments(aiRewriteDiffSegments)) change.accepted = accepted;
  renderAIRewriteDiff();
}

function locateAIRewriteChange(changeIndex) {
  if (!codeEditor || !aiRewriteSelection || aiRewriteSelection.mode !== 'replace') return;
  let sourceOffset = 0;
  let currentChange = 0;
  for (const segment of aiRewriteDiffSegments) {
    if (segment.type === 'change') {
      if (currentChange === changeIndex) {
        const from = aiRewriteSelection.from + sourceOffset;
        const to = from + segment.original.length;
        codeEditor.dispatch({ selection: { anchor: from, head: to }, effects: EditorView.scrollIntoView(from, { y: 'center' }) });
        return;
      }
      currentChange += 1;
    }
    sourceOffset += segment.original.length;
  }
}

async function openAIRewrite(selection = editorClipboardSelection, preferredAction = '', presetInstruction = '') {
  if (!selection) {
    showToast(t('aiNeedSelection'), 'warning');
    return;
  }
  const requestedMode = ['insert', 'replace', 'preview'].includes(selection.mode) ? selection.mode : '';
  const editContext = {
    documentSession: selection.documentSession ?? state.documentSession,
    from: Number.isInteger(selection.from) ? selection.from : null,
    to: Number.isInteger(selection.to) ? selection.to : null,
    markdown: selection.markdown || '',
    promptText: typeof selection.promptText === 'string' ? selection.promptText : undefined,
    dialogTitleKey: typeof selection.dialogTitleKey === 'string' ? selection.dialogTitleKey : '',
    tool: typeof selection.tool === 'string' ? selection.tool : '',
    mode: requestedMode || (selection.markdown ? 'replace' : 'insert')
  };
  closeEditorClipboardMenu();
  try {
    currentAISettings = await window.quilliteMarkdown.getAISettings();
  } catch {
    currentAISettings = { provider: 'deepseek', hasApiKey: false };
  }
  if (editContext.documentSession !== state.documentSession || (!state.editing && editContext.mode !== 'preview')) return;
  if (!currentAISettings?.hasApiKey) {
    pendingAIRewriteSelection = { ...editContext };
    pendingAIRewriteAction = preferredAction || (editContext.markdown ? 'polish' : 'custom');
    pendingAIRewriteInstruction = presetInstruction;
    await openAISettings({ required: true });
    return;
  }
  aiRewriteSelection = editContext;
  aiRewriteRequest += 1;
  stopAIRewriteStream();
  stopAIRewriteProgress();
  const insertMode = editContext.mode === 'insert';
  const previewMode = editContext.mode === 'preview';
  els.aiRewriteAction.value = insertMode ? 'custom' : (preferredAction || 'polish');
  els.aiRewriteTitle.dataset.i18n = previewMode ? 'aiSummaryDialogTitle' : (editContext.dialogTitleKey || 'aiRewriteTitle');
  els.aiRewriteTitle.textContent = t(els.aiRewriteTitle.dataset.i18n);
  const promptProfile = currentAIRewritePromptProfile();
  els.aiInstruction.value = presetInstruction || (promptProfile.defaultKey ? t(promptProfile.defaultKey) : '');
  els.aiLength.value = '';
  els.aiOriginalText.value = aiRewriteSelection.markdown;
  els.aiOriginalTextField.classList.toggle('hidden', insertMode);
  els.aiCompareGrid.classList.toggle('is-insert-mode', insertMode);
  els.aiResultText.value = '';
  els.aiResultText.readOnly = false;
  clearAIRewriteDiff();
  els.aiRewriteStatus.textContent = '';
  els.aiCloudConsent.checked = true;
  const requestText = aiRewriteRequestText();
  aiRewritePrivacyFindings = detectAISensitiveContent(requestText);
  renderAISendPrivacy('rewrite', requestText);
  $('#replaceWithAIResult').disabled = true;
  $('#generateAIRewrite').disabled = false;
  $('#generateAIRewrite').dataset.i18n = 'aiGenerate';
  $('#generateAIRewrite').textContent = t('aiGenerate');
  const applyButton = $('#replaceWithAIResult');
  const applyLabel = insertMode ? 'aiInsertAtCursor' : 'aiReplaceSelection';
  applyButton.classList.toggle('hidden', previewMode);
  applyButton.dataset.i18n = applyLabel;
  applyButton.textContent = t(applyLabel);
  updateAIRewriteControls();
  els.aiCloudConsentRow.classList.remove('hidden');
  els.aiRewriteDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => {
    if (els.aiRewriteAction.value === 'translate') els.aiTargetLanguage.focus();
    else if (!els.aiInstructionField.classList.contains('hidden')) els.aiInstruction.focus();
    else $('#generateAIRewrite').focus();
  });
}

function closeAIRewrite() {
  if (els.aiRewriteDialog.classList.contains('hidden')) return;
  if ($('#generateAIRewrite').disabled) void window.quilliteMarkdown.cancelAIRewrite?.();
  aiRewriteRequest += 1;
  stopAIRewriteStream();
  stopAIRewriteProgress();
  activeAIRewriteRequestID = '';
  aiRewriteServerProgress = null;
  $('#generateAIRewrite').disabled = false;
  $('#generateAIRewrite').dataset.i18n = 'aiGenerate';
  $('#generateAIRewrite').textContent = t('aiGenerate');
  const previewMode = aiRewriteSelection?.mode === 'preview';
  els.aiRewriteDialog.classList.add('hidden');
  els.aiRewritePrivacy.classList.add('hidden');
  aiRewriteSelection = null;
  if (els.aiSettingsDialog.classList.contains('hidden')) document.body.classList.remove('dialog-open');
  if (previewMode) els.documentSummaryButton?.focus();
  else focusCodeEditor();
}

async function generateAIRewrite() {
  if (!aiRewriteSelection) return;
  if (exceedsAIInputLimit(aiRewriteRequestText())) {
    els.aiRewriteStatus.textContent = t('aiInputTooLong');
    return;
  }
  const action = els.aiRewriteAction.value;
  const instruction = els.aiInstruction.value.trim();
  if (!instruction) {
    els.aiRewriteStatus.textContent = t('aiNeedInstruction');
    els.aiInstruction.focus();
    return;
  }
  const length = els.aiLengthField.classList.contains('hidden') ? '' : els.aiLength.value.trim();
  if (!els.aiCloudConsent.checked) {
    els.aiRewriteStatus.textContent = t('aiNeedCloudConsent');
    els.aiCloudConsent.focus();
    return;
  }
  const button = $('#generateAIRewrite');
  const requestNumber = ++aiRewriteRequest;
  const requestID = `rewrite-${Date.now()}-${requestNumber}`;
  activeAIRewriteRequestID = requestID;
  const requestText = aiRewriteRequestText();
  aiRewritePrivacyFindings = detectAISensitiveContent(requestText).map((finding, index) => ({
    ...finding,
    selected: aiRewritePrivacyFindings[index]?.value === finding.value ? aiRewritePrivacyFindings[index].selected : true
  }));
  renderAISendPrivacy('rewrite', requestText);
  const prepared = prepareAIContent(requestText, aiRewritePrivacyFindings);
  if (exceedsAIInputLimit(prepared.text)) {
    activeAIRewriteRequestID = '';
    els.aiRewriteStatus.textContent = t('aiInputTooLong');
    return;
  }
  setAISendPrivacyDisabled('rewrite', true);
  stopAIRewriteStream();
  clearAIRewriteDiff();
  aiRewriteStreaming = true;
  els.aiResultText.value = '';
  els.aiResultText.readOnly = true;
  let streamedText = '';
  aiRewriteStreamCleanup = window.quilliteMarkdown.onAIRewriteChunk?.(chunk => {
    if (!aiRewriteStreaming || requestNumber !== aiRewriteRequest || chunk?.requestId !== requestID) return;
    streamedText = chunk.replace ? (chunk.text || '') : streamedText + (chunk.text || '');
    els.aiResultText.value = restoreAISensitiveContent(streamedText, prepared.replacements.filter(item => !/^data:image\//i.test(item.value)));
    els.aiResultText.scrollTop = els.aiResultText.scrollHeight;
    if (chunk.done) aiRewriteStreaming = false;
  });
  button.disabled = true;
  button.dataset.i18n = 'aiGenerating';
  button.textContent = t('aiGenerating');
  $('#replaceWithAIResult').disabled = true;
  els.aiRewriteStatus.textContent = '';
  startAIRewriteProgress();
  try {
    const result = await window.quilliteMarkdown.rewriteWithAI({
      action,
      text: prepared.text,
      instruction: length ? `${instruction}\n${t('aiLengthInstruction', { length })}` : instruction,
      targetLanguage: els.aiTargetLanguage.value,
      requestId: requestID
    });
    if (requestNumber !== aiRewriteRequest) return;
    stopAIRewriteProgress();
    els.aiResultText.value = restoreAISensitiveContent(result?.text || '', prepared.replacements);
    if (!els.aiResultText.value.trim()) throw new Error(t('aiEmptyResult'));
    aiRewriteStreaming = false;
    rebuildAIRewriteDiff();
    els.aiRewritePrivacy.classList.add('hidden');
    els.aiRewriteStatus.textContent = '';
  } catch (error) {
    if (requestNumber !== aiRewriteRequest) return;
    stopAIRewriteProgress();
    // Emitted deltas are only a preview. An unsuccessful response must not
    // become an editable/applicable partial answer after the stream stops.
    els.aiResultText.value = '';
    clearAIRewriteDiff();
    els.aiRewriteStatus.textContent = `${t('aiRequestFailed')}: ${aiErrorMessage(error)}`;
    reportSilentError(error, 'ai.edit');
  } finally {
    if (requestNumber === aiRewriteRequest) {
      activeAIRewriteRequestID = '';
      stopAIRewriteStream();
      els.aiResultText.readOnly = false;
      button.disabled = false;
      button.dataset.i18n = 'aiGenerate';
      button.textContent = t('aiGenerate');
      setAISendPrivacyDisabled('rewrite', false);
    }
  }
}

function replaceWithAIResult() {
  if (!codeEditor || !aiRewriteSelection) return;
  if (aiRewriteSelection.mode === 'preview') return;
  if (aiRewriteSelection.documentSession !== state.documentSession || !state.editing) {
    els.aiRewriteStatus.textContent = t('aiSelectionChanged');
    return;
  }
  const replacement = changedAITextSegments(aiRewriteDiffSegments).length
    ? applyAITextDiff(aiRewriteDiffSegments)
    : els.aiResultText.value;
  if (!replacement.trim()) {
    els.aiRewriteStatus.textContent = t('aiEmptyResult');
    return;
  }
  const { from, to, markdown, mode } = aiRewriteSelection;
  const insertMode = mode === 'insert';
  if (!insertMode && codeEditor.state.doc.sliceString(from, to) !== markdown) {
    els.aiRewriteStatus.textContent = t('aiSelectionChanged');
    return;
  }
  const documentLength = codeEditor.state.doc.length;
  const insertAt = insertMode && Number.isInteger(from) && from >= 0 && from <= documentLength ? from : documentLength;
  const changeFrom = insertMode ? insertAt : from;
  const changeTo = insertMode ? insertAt : to;
  const edit = state.editorPresentation === 'live' && !editorSourceFallback
    ? liveAIReplacement(codeEditor.state, changeFrom, changeTo, replacement)
    : {changes:{from:changeFrom,to:changeTo,insert:replacement},selection:{anchor:changeFrom+replacement.length}};
  codeEditor.dispatch({
    ...edit,
    annotations: isolateHistory.of('full'),
    scrollIntoView: true,
    userEvent: 'input.ai'
  });
  closeAIRewrite();
  showToast(t(insertMode ? 'aiContentInserted' : 'aiSelectionReplaced'), 'success', 3600);
}

function aiReviewCategoryLabel(category) {
  const key = `aiReviewCategory${category.charAt(0).toUpperCase()}${category.slice(1)}`;
  return t(key);
}

function aiReviewSeverityLabel(severity) {
  const key = `aiReviewSeverity${severity.charAt(0).toUpperCase()}${severity.slice(1)}`;
  return t(key);
}

function updateAIReviewSelectionUI() {
  const selected = aiReviewSuggestions.filter(suggestion => suggestion.selected).length;
  els.aiReviewSummary.textContent = t('aiReviewSummary', { count: aiReviewSuggestions.length, selected });
  els.applyAIReview.disabled = aiReviewApplied || selected === 0;
  els.selectAllAIReview.disabled = aiReviewApplied;
  els.clearAllAIReview.disabled = aiReviewApplied;
  els.aiReviewSuggestions.querySelectorAll('[data-ai-review-index]').forEach(checkbox => {
    const index = Number(checkbox.dataset.aiReviewIndex);
    checkbox.checked = Boolean(aiReviewSuggestions[index]?.selected);
    checkbox.disabled = aiReviewApplied;
    checkbox.closest('.ai-review-suggestion')?.classList.toggle('selected', checkbox.checked);
    checkbox.closest('.ai-review-suggestion')?.classList.toggle('applied', aiReviewApplied && checkbox.checked);
  });
}

function renderAIReviewSuggestions() {
  els.aiReviewSuggestions.replaceChildren();
  aiReviewSuggestions.forEach((suggestion, index) => {
    const card = document.createElement('article');
    card.className = 'ai-review-suggestion selected';

    const heading = document.createElement('div');
    heading.className = 'ai-review-suggestion-heading';
    const choice = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = suggestion.selected;
    checkbox.dataset.aiReviewIndex = String(index);
    const title = document.createElement('strong');
    title.textContent = `${index + 1}. ${suggestion.reason}`;
    choice.append(checkbox, title);
    const badges = document.createElement('span');
    badges.className = 'ai-review-badges';
    const category = document.createElement('em');
    category.textContent = aiReviewCategoryLabel(suggestion.category);
    const severity = document.createElement('em');
    severity.className = `severity-${suggestion.severity}`;
    severity.textContent = aiReviewSeverityLabel(suggestion.severity);
    badges.append(category, severity);
    heading.append(choice, badges);

    const comparison = document.createElement('div');
    comparison.className = 'ai-review-comparison';
    const original = document.createElement('section');
    const originalLabel = document.createElement('small');
    const originalText = document.createElement('pre');
    originalLabel.textContent = t('aiReviewOriginal');
    originalText.textContent = suggestion.original;
    original.append(originalLabel, originalText);
    const replacement = document.createElement('section');
    const replacementLabel = document.createElement('small');
    const replacementText = document.createElement('pre');
    replacementLabel.textContent = t('aiReviewReplacement');
    replacementText.textContent = suggestion.replacement || t('aiReviewDeleteContent');
    replacement.append(replacementLabel, replacementText);
    comparison.append(original, replacement);

    card.append(heading, comparison);
    els.aiReviewSuggestions.append(card);
  });
  updateAIReviewSelectionUI();
}

function setAIReviewEmptyState(titleKey, hintKey) {
  stopAIReviewProgress();
  els.aiReviewEmpty.querySelector('strong').textContent = t(titleKey);
  els.aiReviewEmpty.querySelector('p').textContent = t(hintKey);
}

function stopAIReviewProgress() {
  if (aiReviewProgressTimer) window.clearInterval(aiReviewProgressTimer);
  aiReviewProgressTimer = 0;
  aiReviewStartedAt = 0;
  els.aiReviewEmpty.classList.remove('is-checking');
  els.aiReviewEmpty.removeAttribute('aria-busy');
  els.aiReviewProgress.classList.add('hidden');
  els.aiReviewProgress.setAttribute('aria-hidden', 'true');
}

function resetAIDocumentReviewSession() {
  aiReviewRequest += 1;
  stopAIReviewProgress();
  els.aiReviewDialog.classList.add('hidden');
  if (els.aiSettingsDialog.classList.contains('hidden') && els.aiRewriteDialog.classList.contains('hidden')) document.body.classList.remove('dialog-open');
  aiReviewSessionActive = false;
  aiReviewApplied = false;
  aiReviewSnapshot = '';
  aiReviewSuggestions = [];
  els.aiReviewSuggestions.replaceChildren();
  els.aiReviewSuggestions.classList.add('hidden');
  els.aiReviewToolbar.classList.add('hidden');
  els.aiReviewEmpty.classList.remove('hidden');
  els.aiReviewConsentRow.classList.remove('hidden');
  els.aiReviewConsent.checked = true;
  els.aiReviewInstruction.value = t('aiReviewInstructionDefault');
  els.aiReviewInstruction.disabled = false;
  els.aiReviewStatus.textContent = '';
  els.runAIReview.disabled = false;
  els.runAIReview.dataset.i18n = 'aiStartReview';
  els.runAIReview.textContent = t('aiStartReview');
  els.runAIReview.classList.remove('hidden');
  els.rerunAIReview.classList.add('hidden');
  els.applyAIReview.classList.add('hidden');
  els.applyAIReview.disabled = true;
  els.selectAllAIReview.disabled = false;
  els.clearAllAIReview.disabled = false;
  setAIReviewEmptyState('aiReviewReadyTitle', 'aiReviewReadyHint');
}

function updateAIReviewProgress() {
  if (!aiReviewStartedAt) return;
  const elapsed = Math.max(0, (Date.now() - aiReviewStartedAt) / 1000);
  if (aiReviewServerProgress?.total > 1) {
    const progress = aiReviewServerProgress;
    els.aiReviewEmpty.querySelector('strong').textContent = t(progress.phase === 'retrying' ? 'aiChunkRetrying' : 'aiChunkProcessing', progress);
    const provider = normalizeAIProvider(currentAISettings?.provider);
    els.aiReviewEmpty.querySelector('p').textContent = t('aiReviewProgressMeta', { provider: t(aiProviderConfigs[provider].nameKey), model: currentAISettings?.model || aiProviderConfigs[provider].model, seconds: Math.floor(elapsed) });
    els.aiReviewProgressBar.style.width = `${progress.percentage}%`;
    els.aiReviewProgressMeta.textContent = `${progress.percentage}%`;
    return;
  }
  let phaseKey = 'aiReviewConnecting';
  if (elapsed >= 3) phaseKey = 'aiReviewReading';
  if (elapsed >= 11) phaseKey = 'aiReviewAnalysing';
  if (elapsed >= 28) phaseKey = 'aiReviewFormatting';
  const percent = Math.min(92, Math.round(8 + 84 * (1 - Math.exp(-elapsed / 23))));
  const provider = normalizeAIProvider(currentAISettings?.provider);
  const providerName = t(aiProviderConfigs[provider].nameKey);
  const model = currentAISettings?.model || aiProviderConfigs[provider].model;
  els.aiReviewEmpty.querySelector('strong').textContent = t(phaseKey);
  els.aiReviewEmpty.querySelector('p').textContent = t('aiReviewProgressMeta', { provider: providerName, model, seconds: Math.floor(elapsed) });
  els.aiReviewProgressBar.style.width = `${percent}%`;
  els.aiReviewProgressMeta.textContent = `${percent}%`;
}

function startAIReviewProgress() {
  stopAIReviewProgress();
  aiReviewServerProgress = null;
  aiReviewStartedAt = Date.now();
  els.aiReviewEmpty.classList.add('is-checking');
  els.aiReviewEmpty.setAttribute('aria-busy', 'true');
  els.aiReviewProgress.classList.remove('hidden');
  els.aiReviewProgress.setAttribute('aria-hidden', 'false');
  updateAIReviewProgress();
  aiReviewProgressTimer = window.setInterval(updateAIReviewProgress, 500);
}

// Diagnose only tests the configured service; it does not run document-review
// parsing or repair. Match the original error, never an already translated label.
function aiOperationErrorMessage(error, operation) {
  const raw = diagnosticErrorMessage(error).replace(/^Error:\s*/i, '').trim();
  const known = aiErrorMessage(raw);
  if (known !== raw) return known; // Stable provider/limit codes take priority.
  if (/\b(?:deadline exceeded|timeout|timed out)\b/i.test(raw)) return t('aiRequestTimeout');
  if (/\b(?:no such host|host not found|connection refused|network is unreachable)\b/i.test(raw)) return t('aiNetworkUnreachable');
  if (/\b(?:HTTP (?:401|403)\b|invalid api key\b)/i.test(raw)) return t('aiDiagnosticAuthError');
  if (/\b(?:an? )?api key is required\b/i.test(raw)) return t('aiKeyRequired');
  if (operation === 'diagnostics' && /\bHTTP 404\b/i.test(raw)) return t('aiDiagnosticNotFoundError');
  if (operation === 'review' && /did not return a usable document review/i.test(raw)) return t('aiIncompleteReplyHint');
  if (/unreadable response|unsupported message format|invalid response/i.test(raw)) return t('aiUnreadableReply');
  if (/returned no choices/i.test(raw)) return t('aiEmptyReplyHint');
  return raw; // Keep specific service errors; an arbitrary "not found" is not an HTTP 404.
}

async function openAIDocumentReview() {
  if (!codeEditor || !state.editing) return;
  const requestedSession = state.documentSession;
  const requestedEditor = codeEditor;
  try {
    currentAISettings = await window.quilliteMarkdown.getAISettings();
  } catch {
    currentAISettings = { provider: 'deepseek', hasApiKey: false };
  }
  if (state.documentSession !== requestedSession || codeEditor !== requestedEditor || !state.editing) return;
  if (!currentAISettings?.hasApiKey) {
    pendingAIDocumentReview = true;
    await openAISettings({ required: true });
    return;
  }
  if (!aiReviewSessionActive) {
    resetAIDocumentReviewSession();
    aiReviewSessionActive = true;
  }
  const reviewContent = editorContent();
  if (els.runAIReview.classList.contains('hidden')) {
    els.aiReviewPrivacy.classList.add('hidden');
  } else {
    aiReviewPrivacyFindings = detectAISensitiveContent(reviewContent);
    renderAISendPrivacy('review', reviewContent);
  }
  els.aiReviewDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => {
    if (!els.rerunAIReview.classList.contains('hidden')) els.rerunAIReview.focus();
    else els.aiReviewInstruction.focus();
  });
}

function cancelActiveAIDocumentReview() {
  aiReviewRequest += 1;
  stopAIReviewProgress();
  activeAIReviewRequestID = '';
  aiReviewServerProgress = null;
  els.runAIReview.disabled = false;
  els.aiReviewInstruction.disabled = false;
  els.runAIReview.dataset.i18n = 'aiStartReview';
  els.runAIReview.textContent = t('aiStartReview');
  void window.quilliteMarkdown.cancelAIDocumentReview?.();
}

function closeAIDocumentReview() {
  if (els.aiReviewDialog.classList.contains('hidden')) return;
  if (els.runAIReview.disabled) cancelActiveAIDocumentReview();
  els.aiReviewDialog.classList.add('hidden');
  if (els.aiSettingsDialog.classList.contains('hidden') && els.aiRewriteDialog.classList.contains('hidden')) document.body.classList.remove('dialog-open');
  focusCodeEditor();
}

async function runAIDocumentReview() {
  if (!codeEditor) return;
  const instruction = els.aiReviewInstruction.value.trim();
  if (!instruction) {
    els.aiReviewStatus.textContent = t('aiNeedInstruction');
    els.aiReviewInstruction.focus();
    return;
  }
  if (!els.aiReviewConsent.checked) {
    // The review is for the whole document, not the selection in AI Edit.
    els.aiReviewStatus.textContent = t('aiReviewConsent');
    els.aiReviewConsent.focus();
    return;
  }
  const source = editorContent();
  if (!source.trim()) {
    els.aiReviewStatus.textContent = t('aiReviewEmptyDocument');
    return;
  }
  if (exceedsAIInputLimit(source)) {
    els.aiReviewStatus.textContent = t('aiReviewTooLong');
    return;
  }
  const requestID = ++aiReviewRequest;
  activeAIReviewRequestID = `review-${Date.now()}-${requestID}`;
  aiReviewPrivacyFindings = detectAISensitiveContent(source).map((finding, index) => ({ ...finding, selected: aiReviewPrivacyFindings[index]?.value === finding.value ? aiReviewPrivacyFindings[index].selected : true }));
  renderAISendPrivacy('review', source);
  const prepared = prepareAIContent(source, aiReviewPrivacyFindings);
  if (exceedsAIInputLimit(prepared.text)) {
    activeAIReviewRequestID = '';
    els.aiReviewStatus.textContent = t('aiInputTooLong');
    return;
  }
  setAISendPrivacyDisabled('review', true);
  aiReviewSessionActive = true;
  aiReviewApplied = false;
  aiReviewSnapshot = source;
  aiReviewSuggestions = [];
  els.runAIReview.disabled = true;
  els.aiReviewInstruction.disabled = true;
  els.applyAIReview.disabled = true;
  els.aiReviewSuggestions.classList.add('hidden');
  els.aiReviewToolbar.classList.add('hidden');
  els.aiReviewEmpty.classList.remove('hidden');
  els.aiReviewStatus.textContent = '';
  els.runAIReview.dataset.i18n = 'aiReviewChecking';
  els.runAIReview.textContent = t('aiReviewChecking');
  els.runAIReview.classList.remove('hidden');
  els.rerunAIReview.classList.add('hidden');
  els.applyAIReview.classList.add('hidden');
  els.aiReviewConsentRow.classList.remove('hidden');
  startAIReviewProgress();
  try {
    const result = await window.quilliteMarkdown.reviewDocumentWithAI({ text: prepared.text, instruction, requestId: activeAIReviewRequestID });
    if (requestID !== aiReviewRequest) return;
    stopAIReviewProgress();
    aiReviewSuggestions = locateAIReviewSuggestions(restoreAISuggestions(result?.suggestions, prepared.replacements), source);
    els.aiReviewPrivacy.classList.add('hidden');
    els.aiReviewStatus.textContent = '';
    els.runAIReview.classList.add('hidden');
    els.rerunAIReview.classList.remove('hidden');
    if (aiReviewSuggestions.length === 0) {
      els.aiReviewConsentRow.classList.add('hidden');
      setAIReviewEmptyState('aiReviewNoIssuesTitle', 'aiReviewNoIssuesHint');
      return;
    }
    renderAIReviewSuggestions();
    els.aiReviewEmpty.classList.add('hidden');
    els.aiReviewSuggestions.classList.remove('hidden');
    els.aiReviewToolbar.classList.remove('hidden');
    els.aiReviewConsentRow.classList.add('hidden');
    els.applyAIReview.classList.remove('hidden');
  } catch (error) {
    if (requestID !== aiReviewRequest) return;
    stopAIReviewProgress();
    els.aiReviewStatus.textContent = `${t('aiReviewRequestFailed')}: ${aiOperationErrorMessage(error, 'review')}`;
    setAIReviewEmptyState('aiReviewFailedTitle', 'aiReviewFailedHint');
    els.runAIReview.classList.add('hidden');
    els.rerunAIReview.classList.remove('hidden');
    reportSilentError(error, 'ai.review');
  } finally {
    if (requestID === aiReviewRequest) {
      activeAIReviewRequestID = '';
      els.runAIReview.disabled = false;
      els.aiReviewInstruction.disabled = false;
      setAISendPrivacyDisabled('review', false);
    }
  }
}

function setAllAIReviewSuggestions(selected) {
  aiReviewSuggestions.forEach(suggestion => { suggestion.selected = selected; });
  updateAIReviewSelectionUI();
}

function applySelectedAIReviewSuggestions() {
  if (!codeEditor) return;
  if (editorContent() !== aiReviewSnapshot) {
    els.aiReviewStatus.textContent = t('aiReviewDocumentChanged');
    return;
  }
  const selected = aiReviewSuggestions.filter(suggestion => suggestion.selected).sort((left, right) => left.start - right.start);
  if (selected.length === 0) {
    els.aiReviewStatus.textContent = t('aiReviewNothingSelected');
    return;
  }
  if (hasOverlappingReviewSuggestions(selected)) {
    els.aiReviewStatus.textContent = t('aiReviewOverlap');
    return;
  }
  const changes = selected.flatMap(suggestion => state.editorPresentation === 'live' && !editorSourceFallback
    ? liveAIReplacement(codeEditor.state, suggestion.start, suggestion.end, suggestion.replacement).changes
    : { from: suggestion.start, to: suggestion.end, insert: suggestion.replacement });
  // Block protection can split a replacement into several source edits.
  // Recheck the actual edits, not only the AI's original suggestion spans.
  if (hasOverlappingReviewSuggestions(changes.map(change => ({start:change.from,end:change.to ?? change.from})))) {
    els.aiReviewStatus.textContent = t('aiReviewOverlap');
    return;
  }
  codeEditor.dispatch({
    changes,
    annotations: isolateHistory.of('full'),
    scrollIntoView: true,
    userEvent: 'input.ai-review'
  });
  const count = selected.length;
  aiReviewApplied = true;
  aiReviewSuggestions.forEach(suggestion => { suggestion.applied = suggestion.selected; });
  updateAIReviewSelectionUI();
  els.applyAIReview.classList.add('hidden');
  els.aiReviewStatus.textContent = t('aiReviewApplied', { count });
  closeAIDocumentReview();
  showToast(t('aiReviewApplied', { count }), 'success', 4200);
}

let feedbackGeneration = 0, feedbackPickerActive = false;
function feedbackFailureText(error, fallback) {
  const key = feedbackErrorLabel(error, fallback);
  return key ? t(key) : error?.message || t(fallback);
}
function renderFeedbackImages() {
  els.feedbackImageList.replaceChildren();
  state.feedbackImages.forEach((image, index) => {
    const item = document.createElement('div');
    item.className = 'feedback-image-item';
    const details = document.createElement('span');
    const name = document.createElement('strong');
    const size = document.createElement('small');
    name.textContent = image.name;
    size.textContent = `${Math.max(1, Math.round(image.size / 1024))} KiB`;
    details.append(name, size);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.dataset.feedbackImageIndex = String(index);
    remove.title = t('removeImage');
    remove.setAttribute('aria-label', `${t('removeImage')} ${image.name}`);
    remove.textContent = '×';
    item.append(details, remove);
    els.feedbackImageList.append(item);
  });
}

async function openFeedback() {
  const generation = ++feedbackGeneration;
  feedbackPickerActive = false;
  $('#submitFeedback').disabled = false;
  state.feedbackImages = [];
  renderFeedbackImages();
  els.feedbackForm.reset();
  els.feedbackForm.elements.feedbackCategory.value = 'feature';
  $('#feedbackMessageCount').textContent = '0 / 4000';
  $('#feedbackMessageStatus').textContent = '';
  els.feedbackDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  let info;
  try {
    info = await window.quilliteMarkdown.getFeedbackSystemInfo();
  } catch {
    info = { appVersion: '3.5.0', systemVersion: '—' };
  }
  if (generation !== feedbackGeneration) return;
  state.feedbackSystemInfo = info;
  $('#feedbackAppVersion').textContent = state.feedbackSystemInfo?.appVersion || '3.5.0';
  $('#feedbackSystemVersion').textContent = state.feedbackSystemInfo?.systemVersion || '—';
  requestAnimationFrame(() => { if (generation === feedbackGeneration) $('#feedbackMessage').focus(); });
}

function closeFeedback() {
  if (els.feedbackDialog.classList.contains('hidden')) return;
  ++feedbackGeneration;
  els.feedbackDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  state.feedbackImages = [];
  $('#moreButton').focus();
}

async function chooseFeedbackImages() {
  if (feedbackPickerActive || $('#submitFeedback').disabled || els.feedbackDialog.classList.contains('hidden')) return;
  const generation = feedbackGeneration;
  feedbackPickerActive = true;
  try {
    const selected = await window.quilliteMarkdown.selectFeedbackImages();
    if (generation !== feedbackGeneration || !selected?.length) return;
    state.feedbackImages = mergeFeedbackImages(state.feedbackImages, selected);
    renderFeedbackImages();
  } catch (error) {
    if (generation === feedbackGeneration) showToast(feedbackFailureText(error, 'feedbackImageSelectFailed'), 'error');
  } finally {
    if (generation === feedbackGeneration) feedbackPickerActive = false;
  }
}

async function submitFeedbackForm(event) {
  event.preventDefault();
  const generation = feedbackGeneration, submit = $('#submitFeedback');
  if (submit.disabled || feedbackPickerActive || els.feedbackDialog.classList.contains('hidden')) return;
  const message = $('#feedbackMessage').value.trim();
  if ([...message].length < 5) {
    $('#feedbackMessageStatus').textContent = t('feedbackNeedDescription');
    $('#feedbackMessage').focus();
    return;
  }
  submit.disabled = true;
  $('#feedbackMessageStatus').textContent = t('feedbackSubmitting');
  try {
    await window.quilliteMarkdown.submitFeedback({
      category: els.feedbackForm.elements.feedbackCategory.value,
      message,
      email: $('#feedbackEmail').value.trim(),
      phone: $('#feedbackPhone').value.trim(),
      imagePaths: mergeFeedbackImages([], state.feedbackImages).map(image => image.path)
    });
    if (generation !== feedbackGeneration) return;
    closeFeedback();
    showToast(t('feedbackSubmitted'), 'success', 6200);
  } catch (error) {
    if (generation === feedbackGeneration) $('#feedbackMessageStatus').textContent = feedbackFailureText(error, 'feedbackSubmitFailed');
  } finally {
    if (generation === feedbackGeneration) submit.disabled = false;
  }
}

function renderUpdateBanner() {
  const banner = $('#updateBanner');
  if (!banner) return;
  const info = state.updateInfo;
  const available = Boolean(info?.available || info?.manualInstallRequired);
  const visible = available && state.updateBannerVisible && !state.updateDismissPending
    && !updateReminderSuppressed(state.updateReminderSuppressUntil);
  banner.classList.toggle('hidden', !visible);
  if (!visible) return;
  const repairOnly = info.manualInstallRequired && !info.available;
  const version = updateReminderText(info.latestVersion, 40).replace(/^[vV]/, '');
  $('#updateBannerLabel').textContent = t(repairOnly ? 'installerRepairRequired' : 'updateBannerLabel');
  $('#updateBannerVersion').classList.toggle('hidden', repairOnly || !version);
  $('#updateBannerVersion').textContent = version ? `v${version}` : '';
  const summary = repairOnly ? t('unsafeWindowsUninstallerDescription') : updateReleaseSummary(info, state.language, t('updateBannerFallback'));
  $('#updateBannerSummary').textContent = summary;
  $('#updateBannerSummary').title = summary;
  const count = updateReleaseCount(info);
  const countLabel = $('#updateBannerCount');
  if (countLabel) {
    countLabel.classList.toggle('hidden', count <= 1 || repairOnly);
    countLabel.textContent = count > 1 ? t('updateBannerCount', {count}) : '';
  }
  $('#updateBannerOpen').disabled = applyingUpdate;
  $('#updateBannerDismiss').disabled = state.updateDismissPending || applyingUpdate;
}

function applyUpdateReminderPreferences(prefs, dismissEpoch) {
  // Preferences may have started loading before a user-triggered check and
  // dismissal. An old startup snapshot must not undo the newer local intent.
  if (dismissEpoch !== state.updateDismissEpoch) return;
  state.updateReminderSuppressUntil = updateReminderUntil(prefs.suppressUpdateUntil);
  renderUpdateBanner();
}

function renderUpdateDialogContent(info) {
  const unsafeWindowsUninstaller = info.manualInstallReason === 'windows-unsafe-uninstaller';
  const portableWindows = info.manualInstallReason === 'windows-portable';
  $('#updateTitle').textContent = unsafeWindowsUninstaller && !info.available ? t('installerRepairRequired') : t('updateAvailable');
  $('#currentVersion').textContent = info.currentVersion || '3.5.0';
  $('#latestVersion').textContent = info.latestVersion || '';
  $('#updateReleaseName').textContent = info.releaseName || `v${info.latestVersion || ''}`;
  const notesElement = $('#releaseNotes');
  const history = updateReleaseHistory(info, state.language);
  const partialNotesNotice = `<p class="update-history-notice">${escapeHtml(t('updateNotesTruncated'))} <a href="https://qm.ssssa.cn/#changelog">${escapeHtml(t('viewCompleteReleaseNotes'))}</a></p>`;
  const latestNotes = updateReleaseNotes(info.releaseNotes || t('noReleaseNotes'));
  const releaseNotes = history.length
    ? history.map(entry => `<section class="update-release-entry"><h3>v${escapeHtml(entry.version)}</h3>${entry.summary ? `<p class="update-release-summary">${escapeHtml(entry.summary)}</p>` : ''}${marked.parse(entry.notes || t('noReleaseNotes'))}${entry.notesTruncated ? partialNotesNotice : ''}</section>`).join('')
      + (info.updatesTruncated ? `<p class="update-history-notice">${escapeHtml(t('updateHistoryTruncated', {count: history.length}))}</p>` : '')
    : marked.parse(latestNotes.notes) + (latestNotes.notesTruncated ? partialNotesNotice : '');
  notesElement.innerHTML = DOMPurify.sanitize(releaseNotes, {FORBID_TAGS: ['video', 'audio', 'source', 'track']});
  notesElement.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
    const href = link.getAttribute('href') || '';
    if (!/^https?:\/\//i.test(href)) return;
    event.preventDefault();
    openExternal(href);
  }));
  const platform = document.documentElement.dataset.platform;
  const manualInstallRequired = info.manualInstallRequired === true;
  const inAppUpdateAvailable = !manualInstallRequired && (platform === 'darwin' || platform === 'windows');
  $('#manualUpdateNotice').classList.toggle('hidden', !manualInstallRequired);
  $('#manualUpdateTitle').textContent = unsafeWindowsUninstaller ? t('unsafeWindowsUninstallerTitle') : t(portableWindows ? 'portableUpdateTitle' : 'manualMacUpdateTitle');
  $('#manualUpdateDescription').textContent = unsafeWindowsUninstaller ? t('unsafeWindowsUninstallerDescription') : t(portableWindows ? 'portableUpdateDescription' : 'manualMacUpdateDescription');
  $('#applyUpdate').classList.toggle('hidden', !inAppUpdateAvailable);
  $('#updateInlineHint').classList.toggle('hidden', !inAppUpdateAvailable);
  $('#openUpdatePage').textContent = unsafeWindowsUninstaller ? t('unsafeWindowsUninstallerButton') : (portableWindows ? t('portableUpdateButton') : (manualInstallRequired ? t('manualMacUpdateButton') : t('openDownloadPage')));
  $('#openUpdatePage').classList.toggle('primary', manualInstallRequired);
  $('#openUpdatePage').classList.toggle('secondary', !manualInstallRequired);
}

function openUpdateDialog(info) {
  // An in-flight installer owns the dialog and its progress controls. A new
  // check or repeated click must never reset its state or choose another build.
  if (applyingUpdate || !info) return;
  state.updateCheckSerial++;
  state.updateReturnFocus = document.activeElement;
  state.updateInfo = info;
  renderUpdateDialogContent(info);
  els.updateDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  $('#updateProgress').classList.add('hidden');
  $('#applyUpdate').disabled = false;
  requestAnimationFrame(() => {
    if (!els.updateDialog.classList.contains('hidden')) $('#closeUpdate').focus();
  });
}

function closeUpdate() {
  if (els.updateDialog.classList.contains('hidden')) return;
  els.updateDialog.classList.add('hidden');
  document.body.classList.remove('dialog-open');
  const target = state.updateReturnFocus;
  if (target?.isConnected && !target.disabled && target.getClientRects().length) target.focus();
  else $('#moreButton').focus();
}

async function checkForUpdates(manual = false) {
  if (applyingUpdate || (!manual && (state.updateManualChecks || !els.updateDialog.classList.contains('hidden')))) return;
  const request = ++state.updateCheckSerial;
  const dismissEpoch = state.updateDismissEpoch;
  if (manual) state.updateManualChecks++;
  if (manual) showToast(t('checkingForUpdates'));
  try {
    const info = await window.quilliteMarkdown.checkForUpdates(manual);
    if (request !== state.updateCheckSerial || applyingUpdate || (!manual && (dismissEpoch !== state.updateDismissEpoch || !els.updateDialog.classList.contains('hidden')))) return;
    if (info?.available || info?.manualInstallRequired) {
      state.updateInfo = info;
      state.updateBannerVisible = true;
      renderUpdateBanner();
      // Automatic checks only update the quiet notice. A modal requires the
      // explicit menu action or the banner's Update button.
      if (manual) openUpdateDialog(info);
    } else if (info?.checked || info?.suppressed) {
      state.updateBannerVisible = false;
      renderUpdateBanner();
      if (manual && info.checked) showToast(t('alreadyLatest'), 'success');
    }
  } catch (error) {
    console.warn('Update check failed:', error);
    if (manual && request === state.updateCheckSerial) showToast(t('updateCheckFailed'), 'error');
  } finally {
    if (manual) state.updateManualChecks--;
  }
}

async function pauseUpdateReminder(days) {
  if (state.updateDismissPending || applyingUpdate) return false;
  const previousUntil = state.updateReminderSuppressUntil;
  state.updateDismissPending = true;
  state.updateDismissEpoch++;
  state.updateReminderSuppressUntil = Date.now() + days * UPDATE_REMINDER_DAY;
  renderUpdateBanner();
  try {
    await window.quilliteMarkdown.snoozeUpdates(days);
    state.updateBannerVisible = false;
    return true;
  } catch (error) {
    state.updateReminderSuppressUntil = previousUntil;
    state.updateBannerVisible = Boolean(state.updateInfo?.available || state.updateInfo?.manualInstallRequired);
    console.warn('Unable to save update reminder preference:', error);
    showToast(t('updateReminderSaveFailed'), 'warning');
    return false;
  } finally {
    state.updateDismissPending = false;
    renderUpdateBanner();
  }
}

async function dismissUpdateBanner() {
  if (await pauseUpdateReminder(7)) {
    // Do not steal focus from editing on an automatic arrival. Closing a notice
    // by keyboard, however, must not leave focus on a now-hidden control.
    if ($('#updateBanner')?.contains(document.activeElement)) $('#moreButton').focus();
  }
}

let automaticUpdateScheduled = false;

function scheduleAutomaticUpdateCheck() {
  if (automaticUpdateScheduled) return;
  automaticUpdateScheduled = true;
  setTimeout(async () => {
    await checkForUpdates(false);
  }, 1200);
}


function closeRecoveryDialog(clearPending = false) {
  els.recoveryDialog.classList.add('hidden');
  if (clearPending) pendingRecoverySnapshot = null;
  $('#reviewRecovery').classList.toggle('hidden', !pendingRecoverySnapshot);
  document.body.classList.remove('dialog-open');
}

function reviewRecoverySnapshot() {
  if (!pendingRecoverySnapshot) return;
  els.recoveryDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  requestAnimationFrame(() => {
    if (!els.recoveryDialog.classList.contains('hidden')) $('#restoreRecovery').focus();
  });
}

function recoveryTimestamp(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value || '');
  return new Intl.DateTimeFormat(state.language, {
    dateStyle: 'medium', timeStyle: 'short'
  }).format(date);
}

async function offerRecoverySnapshot() {
  try {
    const snapshot = await window.quilliteMarkdown.getStartupRecoverySnapshot();
    if (!snapshot?.path || typeof snapshot.content !== 'string') return false;
    pendingRecoverySnapshot = snapshot;
    els.recoveryFileName.textContent = snapshot.name || snapshot.path;
    els.recoveryFileName.title = snapshot.path;
    els.recoveryUpdatedAt.textContent = recoveryTimestamp(snapshot.updatedAt);
    $('#reviewRecovery').classList.remove('hidden');
    showToast(t('recoveryAvailable'), 'info', 6200);
    return true;
  } catch (error) {
    reportSilentError(error, 'document.recovery-load');
    showToast(t('recoveryFailed'), 'warning');
    return false;
  }
}

async function discardRecoverySnapshot() {
  // "Later" must not clear the active document's newer backup or the archive.
  recoveryRestoreRequest++;
  setRecoveryBusy(false);
  closeRecoveryDialog();
  if (state.editing) focusCodeEditor();
  else $('#reviewRecovery').focus();
}

function setRecoveryBusy(busy) {
  $('#restoreRecovery').disabled = busy;
  $('#reviewRecovery').disabled = busy;
  els.recoveryDialog.setAttribute('aria-busy', String(busy));
  for (const [id, key] of [['discardRecovery', busy ? 'recoveryCancel' : 'recoveryLater'], ['restoreRecovery', busy ? 'recoveryRestoring' : 'recoveryRestore']]) {
    const button = $(`#${id}`);
    button.dataset.i18n = key;
    button.textContent = t(key);
  }
  // The action that had focus becomes disabled; leave a usable cancel target.
  if (busy) $('#discardRecovery').focus();
}

async function restoreRecoverySnapshot() {
  const snapshot = pendingRecoverySnapshot;
  if (!snapshot) return;
  const bundleRecovery = Boolean(snapshot.bundleKind || snapshot.bundleSessionId || /\.(textpack|textbundle)[\\/]?$/i.test(snapshot.path || ''));
  if (state.dirty) { showToast(t('recoverySaveFirst'), 'warning'); return; }
  const operation = ++recoveryRestoreRequest;
  const cancelled = () => operation !== recoveryRestoreRequest;
  const request = beginDocumentOpen();
  const stillCurrent = () => request.id === state.documentOpenRequest
    && request.session === state.documentSession && request.content === state.currentFile?.content && !state.dirty;
  setRecoveryBusy(true);
  try {
    let diskDocument;
    let recoveredAsDraft = false;
    try {
      if (bundleRecovery) {
        if (!['textpack', 'textbundle'].includes(snapshot.bundleKind) || typeof snapshot.bundleSessionId !== 'string' || !snapshot.bundleSessionId) throw new Error('BUNDLE_RECOVERY_INVALID');
        diskDocument = await window.quilliteMarkdown.resumeBundleDocument(snapshot.path, snapshot.bundleSessionId, snapshot.baseRevision || '');
        if (!diskDocument?.bundleSessionId || diskDocument.bundleKind !== snapshot.bundleKind || !sameDocumentPath(diskDocument.path, snapshot.path)) throw new Error('BUNDLE_RECOVERY_INVALID');
      } else diskDocument = await window.quilliteMarkdown.readFile(snapshot.path);
    } catch {
      if (cancelled()) return;
      if (!stillCurrent()) { showToast(t('recoveryChanged'), 'warning'); return; }
      if (bundleRecovery) { showToast(t('bundleRecoveryFailed'), 'warning', 9000); return; }
      // Recover a missing/unreadable source into a separate draft; do not
      // recreate or overwrite the old source path.
      diskDocument = await window.quilliteMarkdown.newFile();
      recoveredAsDraft = true;
    }
    if (cancelled()) return;
    if (!stillCurrent()) { showToast(t('recoveryChanged'), 'warning'); return; }
    if (!diskDocument?.path) throw new Error('Unable to create a recovery document');
    if (recoveredAsDraft && (!diskDocument.draft || sameDocumentPath(diskDocument.path, snapshot.path))) throw new Error('Recovery requires a separate new draft');
    const savedContent = String(diskDocument.content || '');
    // Old snapshots have no revision: fail closed instead of adopting today's
    // disk revision and silently authorizing an overwrite after recovery.
    const knownRevision = /^[a-f0-9]{64}$/i.test(snapshot.baseRevision || '');
    const needsComparison = !recoveredAsDraft && (Boolean(snapshot.conflict) || Boolean(diskDocument.bundleConflict) || !knownRevision
      || snapshot.baseRevision !== diskDocument.revision);
    const recoveredDocument = {
      ...diskDocument,
      content: snapshot.content,
      name: diskDocument.name || snapshot.name,
      directory: diskDocument.directory || snapshot.directory
    };
    displayDocument(recoveredDocument);
    const recoveredSession = state.documentSession;
    if (needsComparison) {
      state.documentConflict = { session: recoveredSession, disk: null, mergedRevision: '', draft: null };
      state.currentFile.revision = knownRevision ? snapshot.baseRevision : '';
      state.saveAsRequired = true;
    }
    state.savedContent = savedContent;
    setDirty(needsComparison || snapshot.content !== savedContent);
    // The recovery is now applied. Do not offer cancellation during editor
    // mounting as it cannot undo an already committed document replacement.
    // Keep the entry pending until mounting succeeds, so failure can be retried.
    closeRecoveryDialog();
    await toggleEditor(true);
    if (cancelled() || recoveredSession !== state.documentSession) return;
    if (!state.editing) throw new Error('Unable to open the recovered document for editing');
    // Editor mounting can yield; never replace text typed during that await.
    setDirty(needsComparison || state.currentFile.content !== savedContent);
    lastRecoveryContent = snapshot.content;
    lastRecoveryContext = '';
    closeRecoveryDialog(true);
    showToast(t(recoveredAsDraft ? 'recoveryRestoredCopy' : 'recoveryRestored'), 'success');
    scheduleRecoverySnapshot();
    if (needsComparison) await openDocumentConflict();
  } catch (error) {
    if (cancelled()) return;
    reportSilentError(error, 'document.recovery-restore');
    showToast(t('recoveryFailed'), 'error');
  } finally {
    if (!cancelled()) setRecoveryBusy(false);
  }
}

function closeDocumentHistory(restoreFocus = true) {
  documentHistoryRequest++;
  documentVersionRequest++;
  if (els.documentHistoryDialog.classList.contains('hidden')) return;
  els.documentHistoryDialog.classList.add('hidden');
  documentVersions = [];
  selectedDocumentVersion = null;
  els.restoreDocumentHistory.disabled = true;
  els.documentHistoryPreview.replaceChildren();
  els.documentHistoryList.replaceChildren();
  if (els.aiSettingsDialog.classList.contains('hidden') && els.aiRewriteDialog.classList.contains('hidden') && els.aiReviewDialog.classList.contains('hidden')) document.body.classList.remove('dialog-open');
  if (restoreFocus) focusCodeEditor();
}

function documentHistoryEmpty(titleKey = 'documentHistorySelectTitle', hintKey = 'documentHistorySelectHint') {
  els.documentHistoryPreview.replaceChildren();
  const empty = document.createElement('div');
  empty.className = 'document-history-empty';
  const title = document.createElement('strong');
  const hint = document.createElement('p');
  title.textContent = t(titleKey);
  hint.textContent = t(hintKey);
  empty.append(title, hint);
  els.documentHistoryPreview.append(empty);
}

function renderDocumentVersionList() {
  const focusedId = els.documentHistoryList.contains(document.activeElement)
    ? document.activeElement?.dataset.documentVersionId : null;
  els.documentHistoryList.replaceChildren();
  if (!documentVersions.length) {
    const empty = document.createElement('p');
    empty.className = 'document-history-list-empty';
    empty.textContent = t('documentHistoryEmpty');
    els.documentHistoryList.append(empty);
    return;
  }
  documentVersions.forEach(version => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.documentVersionId = version.id;
    button.className = selectedDocumentVersion?.id === version.id ? 'active' : '';
    button.setAttribute('aria-pressed', String(selectedDocumentVersion?.id === version.id));
    const time = document.createElement('strong');
    const size = document.createElement('small');
    time.textContent = recoveryTimestamp(version.createdAt);
    size.textContent = t('documentHistorySize', { size: Math.max(0.1, Number(version.size || 0) / 1024).toFixed(1) });
    button.append(time, size);
    els.documentHistoryList.append(button);
    if (version.id === focusedId && document.hasFocus()) button.focus({ preventScroll: true });
  });
}

function renderDocumentVersionPreview(version) {
  const current = editorContent();
  const difference = documentVersionLineDifference(version.content, current);
  const olderPreview = historyPreviewText(version.content);
  const currentPreview = historyPreviewText(current);
  els.documentHistoryPreview.replaceChildren();
  const summary = document.createElement('strong');
  summary.className = 'document-history-difference';
  summary.textContent = t('documentHistoryDifference', difference);
  const comparison = document.createElement('div');
  comparison.className = 'document-history-comparison';
  for (const [labelKey, preview] of [['documentHistoryOlder', olderPreview], ['documentHistoryCurrent', currentPreview]]) {
    const section = document.createElement('section');
    const label = document.createElement('small');
    const content = document.createElement('pre');
    label.textContent = t(labelKey);
    content.textContent = preview.text + (preview.truncated ? '\n\n…' : '');
    section.append(label, content);
    comparison.append(section);
  }
  els.documentHistoryPreview.append(summary, comparison);
}

async function selectDocumentVersion(id) {
  const historyRequest = documentHistoryRequest;
  const versionRequest = ++documentVersionRequest;
  const requestedSession = documentHistorySession;
  const requestedPath = state.currentFile?.path;
  const current = () => historyRequest === documentHistoryRequest && versionRequest === documentVersionRequest
    && requestedSession === state.documentSession && sameDocumentPath(requestedPath, state.currentFile?.path)
    && !els.documentHistoryDialog.classList.contains('hidden');
  selectedDocumentVersion = null;
  els.restoreDocumentHistory.disabled = true;
  documentHistoryEmpty('documentHistoryLoading', 'documentHistoryLoadingHint');
  for (const button of els.documentHistoryList.querySelectorAll('[data-document-version-id]')) {
    const active = button.dataset.documentVersionId === id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  els.documentHistoryStatus.textContent = '';
  try {
    const version = await window.quilliteMarkdown.getDocumentVersion(requestedPath, id);
    if (!current()) return;
    if (!version || version.id !== id || !sameDocumentPath(version.path, requestedPath) || typeof version.content !== 'string') throw new Error(t('documentHistoryLoadFailed'));
    selectedDocumentVersion = version;
    renderDocumentVersionList();
    renderDocumentVersionPreview(version);
    els.restoreDocumentHistory.disabled = false;
  } catch (error) {
    if (!current()) return;
    selectedDocumentVersion = null;
    els.restoreDocumentHistory.disabled = true;
    documentHistoryEmpty('documentHistoryLoadFailed', 'documentHistorySelectHint');
    els.documentHistoryStatus.textContent = `${t('documentHistoryLoadFailed')}: ${aiErrorMessage(error)}`;
  }
}

async function openDocumentHistory() {
  if (!codeEditor || !state.editing || !state.currentFile?.path) return;
  const request = ++documentHistoryRequest;
  documentVersionRequest++;
  documentHistorySession = state.documentSession;
  const requestedSession = state.documentSession, requestedPath = state.currentFile.path;
  const current = () => request === documentHistoryRequest && requestedSession === state.documentSession
    && sameDocumentPath(requestedPath, state.currentFile?.path) && !els.documentHistoryDialog.classList.contains('hidden');
  documentVersions = [];
  els.documentHistoryList.replaceChildren();
  selectedDocumentVersion = null;
  els.restoreDocumentHistory.disabled = true;
  els.documentHistoryStatus.textContent = '';
  documentHistoryEmpty('documentHistoryLoading', 'documentHistoryLoadingHint');
  els.documentHistoryDialog.classList.remove('hidden');
  document.body.classList.add('dialog-open');
  try {
    const versions = await window.quilliteMarkdown.listDocumentVersions(requestedPath) || [];
    if (!current()) return;
    documentVersions = versions;
    renderDocumentVersionList();
    if (documentVersions.length) await selectDocumentVersion(documentVersions[0].id);
    else documentHistoryEmpty('documentHistoryEmpty', 'documentHistorySelectHint');
  } catch (error) {
    if (!current()) return;
    els.documentHistoryStatus.textContent = `${t('documentHistoryLoadFailed')}: ${aiErrorMessage(error)}`;
    documentVersions = [];
    renderDocumentVersionList();
    documentHistoryEmpty('documentHistoryLoadFailed', 'documentHistorySelectHint');
  }
}

function restoreSelectedDocumentVersion() {
  if (!codeEditor || !selectedDocumentVersion || els.restoreDocumentHistory.disabled || els.documentHistoryDialog.classList.contains('hidden')) return;
  if (documentHistorySession !== state.documentSession || !sameDocumentPath(selectedDocumentVersion.path, state.currentFile?.path)) {
    els.documentHistoryStatus.textContent = t('documentHistoryChanged');
    return;
  }
  const content = selectedDocumentVersion.content;
  codeEditor.dispatch({
    changes: { from: 0, to: codeEditor.state.doc.length, insert: content },
    selection: { anchor: 0 },
    scrollIntoView: true,
    userEvent: 'input.history-restore'
  });
  closeDocumentHistory();
  showToast(t('documentHistoryRestored'), 'success', 4600);
}

let applyingUpdate = false;

function setUpdateProgress(done, total) {
  const percent = total > 0 ? Math.min(100, Math.round((done * 100) / total)) : 0;
  $('#updateProgressBar').style.width = `${percent}%`;
  $('#updateProgressLabel').textContent = t('downloadingUpdate', { percent });
}

async function startDownloadAndUpdate() {
  if (applyingUpdate) return;
  if (state.dirty && state.currentFile?.path) {
    await saveDocument(false, { auto: true, silent: true });
  }
  if (state.dirty) {
    showToast(t('updateBlockedByUnsavedChanges'), 'warning');
    return;
  }
  applyingUpdate = true;
  renderUpdateBanner();
  $('#applyUpdate').disabled = true;
  $('#openUpdatePage').disabled = true;
  $('#updateProgress').classList.remove('hidden');
  setUpdateProgress(0, 1);
  try {
    await window.quilliteMarkdown.downloadAndApplyUpdate();
    $('#updateProgressLabel').textContent = t('preparingUpdate');
    $('#updateProgressBar').style.width = '100%';
    setTimeout(() => window.quilliteMarkdown.closeWindow(), 500);
  } catch (error) {
    reportSilentError(error, 'update.apply');
    console.warn('In-app update failed:', error);
    applyingUpdate = false;
    renderUpdateBanner();
    $('#updateProgress').classList.add('hidden');
    $('#applyUpdate').disabled = false;
    $('#openUpdatePage').disabled = false;
    const message = String(error?.message ?? error);
    const key = message.startsWith('UPDATE_CATALOG_TIMEOUT:') ? 'updateCatalogTimedOut'
      : /UPDATE_DOWNLOAD_INTERRUPTED/i.test(message) ? 'updateInterrupted'
      : /timeout|timed out|deadline exceeded/i.test(message) ? 'updateTimedOut' : 'updateFailed';
    showToast(t(key), 'error', 12000);
  }
}

async function loadInitialDocument(request) {
  try {
    if (!canApplyDocumentOpen(request)) return;
    const initialFile = await readDocumentForOpen(request, () => window.quilliteMarkdown.getInitialFile());
    if (!initialFile?.path) return;
    const session = state.documentSession;
    const mode = await window.quilliteMarkdown.getStartupMode();
    if (request.id === state.documentOpenRequest && session === state.documentSession && mode === 'edit') await toggleEditor(true);
  } catch (error) {
    if (!canApplyDocumentOpen(request)) return;
    reportSilentError(error, 'document.open-initial');
    const key = String(error?.message ?? error).startsWith('DOCUMENT_READ_NOT_REGULAR:') ? 'notRegularDocument'
      : isMissingDocumentError(error) ? 'recentMissingTitle' : 'openFailed';
    showToast(t(key), 'warning');
  }
}

async function initialize() {
  toggleSidebar(sidebarStartsCollapsed(localStorage.getItem('sidebarCollapsed')), false);
  // Commit the initial collapsed geometry before restoring normal transitions.
  // The blocking head bootstrap already applied it before the first paint.
  if (document.documentElement.dataset.startupSidebar) {
    els.sidebar.getBoundingClientRect();
    delete document.documentElement.dataset.startupSidebar;
  }
  // Reserve startup's place before any async settings work. A click while
  // preferences load must supersede startup, never the other way around.
  const initialRequest = beginDocumentOpen();
  const initialExplorerRequest = state.explorerRequest;
  setAccentTheme(state.accentTheme);
  if (!initializeMacSystemColorMode()) setColorMode(state.colorMode);
  setFontScale(state.fontScale, true, state.fontScaleMode);
  await setFontFamily(state.fontFamily, true, false);
  syncBodyTypography(state.bodyTypography);
  setDocumentWidth(state.docWidth, true);
  setEditorLayout(state.editorLayout, true);
  scheduleMacWindowModeSync();
  const updatePreferenceEpoch = state.updateDismissEpoch;
  const languageEpoch = state.languageChoiceEpoch;
  const prefs = await window.quilliteMarkdown.getPreferences();
  applyUpdateReminderPreferences(prefs, updatePreferenceEpoch);
  if (languageEpoch === state.languageChoiceEpoch && !state.languageChoiceEpoch) {
    await setLanguage(prefs.language || state.languagePreference || 'system', true, false);
  }
  await setFontFamily(prefs.fontFamily || 'system', true, false);
  syncBodyTypography(prefs.bodyTypography);
  state.usageAnalytics = prefs.usageAnalytics !== false;
  els.usageAnalyticsToggle.checked = state.usageAnalytics;
  try {
    applyImageUploadSettings(await window.quilliteMarkdown.getImageUploadSettings());
  } catch (error) {
    console.warn('Unable to load image upload settings', error);
  }
  const openedDuringStartup = [...state.recentFiles];
  const pinnedDuringStartup = [...state.pinnedRecentFiles];
  applyLibraryPreferences(prefs);
  applyRecentPartition(partitionRecentFiles(
    [...openedDuringStartup, ...state.recentFiles],
    [...pinnedDuringStartup, ...state.pinnedRecentFiles],
  ));
  const savedExplorerRoot = String(prefs.explorerRoot || '').trim();
  if (initialExplorerRequest === state.explorerRequest) {
    state.root = savedExplorerRoot || null;
    state.explorerFiles = [];
  }
  setSidebarMode(state.sidebarMode === 'explorer' && !state.root ? 'recent' : state.sidebarMode);
  await loadInitialDocument(initialRequest);
  if (initialExplorerRequest === state.explorerRequest) restoreExplorerAfterFirstPaint(savedExplorerRoot);
  await offerRecoverySnapshot();
  scheduleAutomaticUpdateCheck();
}

$('#newFileButton').addEventListener('click', newFile);
$('#closeToast').addEventListener('click', hideToast);
$('#discardRecovery').addEventListener('click', discardRecoverySnapshot);
$('#reviewRecovery').addEventListener('click', reviewRecoverySnapshot);
$('#restoreRecovery').addEventListener('click', restoreRecoverySnapshot);
$('#closeTypography').addEventListener('click', closeTypographySettings);
$('#cancelTypography').addEventListener('click', closeTypographySettings);
$('#resetTypography').addEventListener('click', () => fillTypographyForm());
$('#saveTypography').addEventListener('click', saveTypographySettings);
['bodyStyle', 'bodyFormulaSize', 'bodyLineSpacing', 'bodyFirstLineIndent', 'bodyParagraphSpacing'].forEach(id => {
  $(`#${id}`).addEventListener('change', updateTypographySample);
});
$('#typographyDialog').addEventListener('cancel', event => {
  if ($('#typographyDialog').dataset.saving === 'true') event.preventDefault();
});
$('#typographyDialog').addEventListener('close', () => {
  applyBodyTypography(state.bodyTypography, document.documentElement.style, codeEditor);
  $('#moreButton').focus();
});
$('#typographyDialog').addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeTypographySettings();
    return;
  }
  // Keep document shortcuts and browser Save Page out of the settings dialog.
  if ((event.ctrlKey || event.metaKey) && ['n', 'o', 's', 'e', 'f', 'p', '+', '=', '-', '0'].includes(event.key.toLowerCase())) {
    event.preventDefault();
    event.stopPropagation();
  }
});

$('#cancelUnsavedClose').addEventListener('click', closeUnsavedCloseDialog);
$('#discardUnsavedClose').addEventListener('click', discardAndQuit);
$('#saveUnsavedClose').addEventListener('click', saveAndQuit);
els.unsavedCloseDialog.addEventListener('click', event => {
  if (event.target === els.unsavedCloseDialog) closeUnsavedCloseDialog();
});
els.unsavedCloseDialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeUnsavedCloseDialog();
});
els.toast.addEventListener('mouseenter', () => clearTimeout(showToast.timer));
els.toast.addEventListener('mouseleave', () => {
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(hideToast, showToast.resumeDelay || 1200);
});
['#openFileButton', '#welcomeOpenFile'].forEach(id => $(id).addEventListener('click', openFile));
['#openFolderButton', '#welcomeOpenFolder', '#folderCta'].forEach(id => $(id).addEventListener('click', openFolder));
document.querySelectorAll('[data-reference-document]').forEach(button => {
  button.addEventListener('click', () => openReferenceDocument(button.dataset.referenceDocument));
});
$('#accentButton').addEventListener('click', event => {
  event.stopPropagation();
  toggleAccentMenu();
});
$('#colorModeButton').addEventListener('click', toggleColorMode);
els.accentMenu.addEventListener('click', event => {
  event.stopPropagation();
  const button = event.target.closest('[data-accent-option]');
  if (!button) return;
  setAccentTheme(button.dataset.accentOption);
  closeAccentMenu();
  $('#accentButton').focus();
});
els.backToTop.addEventListener('click', () => {
  navigation.visit(readingHistory.capture());
  cancelReadingPositionRestore();
  $('.reader-pane').scrollTo({ top: 0, behavior: 'smooth' });
});
els.editButton.addEventListener('click', () => toggleEditor());
$('#renameDocumentButton').addEventListener('click', openRenameDocument);
$('#editorDocumentLocation').addEventListener('click', () => { if (state.currentFile) revealFileInFolder(state.currentFile.path); });
$('#cancelRenameDocument').addEventListener('click', closeRenameDocument);
$('#confirmRenameDocument').addEventListener('click', confirmRenameDocument);
$('#renameDocumentDialog').addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.preventDefault(); closeRenameDocument(); }
  if (event.key === 'Enter' && !event.isComposing && event.target.id === 'renameDocumentName') { event.preventDefault(); confirmRenameDocument(); }
});
els.saveButton.addEventListener('click', () => saveDocument(false));
$('#saveAsButton').addEventListener('click', () => saveDocument(true));
$('#clearSelectedRecent').addEventListener('click', clearSelectedRecentRecords);
$('#cancelRecentSelection').addEventListener('click', () => {
  if (state.removingRecentSelection) return;
  state.recentSelection = [];
  state.recentSelectionAnchor = '';
  updateRecentSelectionUI();
  els.recentTab.focus();
});
function handleRecentSelectionKey(event) {
  if (state.sidebarMode !== 'recent' || state.removingRecentSelection) return;
  const button = event.target.closest?.('.file-item');
  if (button && (event.ctrlKey || event.metaKey) && event.key === ' ') {
    event.preventDefault(); event.stopPropagation();
    if (!pinMutationInProgress) {
      selectRecentFile(decodeURIComponent(button.dataset.path), event);
      updateRecentSelectionUI();
    }
  } else if (state.recentSelection.length && (event.key === 'Escape' || event.key === 'Delete')) {
    event.preventDefault(); event.stopPropagation();
    if (event.key === 'Delete') void clearSelectedRecentRecords();
    else { state.recentSelection = []; state.recentSelectionAnchor = ''; updateRecentSelectionUI(); els.recentTab.focus(); }
  }
}
els.fileList.addEventListener('keydown', handleRecentSelectionKey);
els.fileList.addEventListener('click', handleFileListClick);
els.fileList.addEventListener('contextmenu', event => {
  const row = event.target.closest('.file-row');
  if (row) openRecentContextMenu(event, decodeURIComponent(row.dataset.path), row.classList.contains('missing'));
});
els.fileList.addEventListener('pointerdown', beginPinnedPointerReorder);
els.fileList.addEventListener('pointerdown', event => {
  if (event.button === 0 && state.librarySearch.running && event.target.closest('.file-item')) searchRowPointer = event.pointerId;
});
window.addEventListener('pointerup', releaseSearchRow, true);
window.addEventListener('pointercancel', releaseSearchRow, true);
window.addEventListener('blur', releaseSearchRow);
els.fileList.addEventListener('keydown', event => {
  libraryViewport.advanceTab(event, state.librarySearch.visible);
  if (event.target.closest('.pin-drag-handle')) handlePinnedKeyboardReorder(event);
});
const librarySearchInput = $('#librarySearchInput');
const excerpts=installExcerpts({list:els.fileList,search:state.librarySearch,draft:draftAt,open:openLibraryHit,
  t,notify:showToast,api:window.quilliteMarkdown,redraw:renderSearchProgress});
$('#searchInFolder').addEventListener('click',async()=>{
  if (!state.root) {
    const request=++state.explorerRequest;
    try {
      const folder=await window.quilliteMarkdown.openFolder();
      if (!folder || request!==state.explorerRequest) return;
      if (!folder.root || folder.document) {showToast(t('folderOpenFailed'),'warning');return;}
      state.root=folder.root;
      state.explorerFiles=folder.files;
      state.librarySearch.key='';
    } catch {showToast(t('folderOpenFailed'),'warning');return;}
  }
  setSidebarMode('explorer');
  librarySearchInput.focus();
});
function updateLibraryQuery() {
  if (state.librarySearch.query === librarySearchInput.value) return;
  cancelPinnedPointerReorder();
  state.librarySearch.query = librarySearchInput.value;
  state.recentSelection = [];
  state.recentSelectionAnchor = '';
  els.fileList.scrollTop = 0;
  renderFileList();
}
function clearLibraryQuery() {
  librarySearchInput.value = '';
  updateLibraryQuery();
  librarySearchInput.focus();
}
librarySearchInput.addEventListener('input', event => { if (!event.isComposing) updateLibraryQuery(); });
librarySearchInput.addEventListener('compositionend', updateLibraryQuery);
librarySearchInput.addEventListener('keydown', event => {
  if (!event.isComposing && event.key === 'Escape' && librarySearchInput.value) {
    event.preventDefault(); event.stopPropagation(); clearLibraryQuery();
  }
});
$('#clearLibrarySearch').addEventListener('click', clearLibraryQuery);
$('#recentSelectionActions').addEventListener('keydown', handleRecentSelectionKey);
els.recentTab.addEventListener('click', () => {
  setSidebarMode('recent');
  refreshLibraryFileStatuses();
});
els.favoritesTab.addEventListener('click', () => {
  setSidebarMode('favorites');
  refreshLibraryFileStatuses();
});
els.explorerTab.addEventListener('click', () => {
  if (!state.root || state.sidebarMode === 'explorer') openFolder();
  else setSidebarMode('explorer');
});
els.refreshExplorer.addEventListener('click', refreshExplorer);
$('#collapseSidebar').addEventListener('click', () => toggleSidebar(true));
$('#expandSidebar').addEventListener('click', () => toggleSidebar(false));
els.compactTocButton.addEventListener('click', () => {
  if (isCompactTocLayout()) setCompactTocOpen(!state.compactTocOpen);
  else setWideTocCollapsed(false);
});
els.compactTocBackdrop.addEventListener('click', () => setCompactTocOpen(false, true));
els.pinEditorToc.addEventListener('click', () => {
  if (!state.editing || narrowTocWindow()) return;
  state.editorTocPinned = !state.editorTocPinned;
  try { localStorage.setItem('editorTocPinned', String(state.editorTocPinned)); }
  catch { /* The current window can still pin the outline. */ }
  handleCompactTocLayoutChange();
  if (!state.editorTocPinned) els.compactTocButton.focus({preventScroll: true});
});
els.closeCompactToc.addEventListener('click', () => {
  if (isCompactTocLayout()) setCompactTocOpen(false, true);
  else setWideTocCollapsed(true);
});
$('#searchButton').addEventListener('click', openSearch);
$('#closeSearch').addEventListener('click', closeSearch);
$('#searchPrev').addEventListener('click', () => goToSearch(-1));
$('#searchNext').addEventListener('click', () => goToSearch(1));
els.searchInput.addEventListener('input', performSearch);
els.searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') goToSearch(event.shiftKey ? -1 : 1);
  if (event.key === 'Escape') closeSearch();
});
els.tocSearchInput.addEventListener('input', event => {
  state.tocQuery = event.target.value;
  renderToc();
});
els.clearTocSearch.addEventListener('click', () => {
  state.tocQuery = '';
  els.tocSearchInput.value = '';
  renderToc();
  els.tocSearchInput.focus();
});
document.querySelectorAll('[data-toc-mode]').forEach(button => button.addEventListener('click', () => {
  state.tocMode = normalizeTocMode(button.dataset.tocMode);
  localStorage.setItem('tocMode', state.tocMode);
  renderToc();
}));
els.documentSummaryButton.addEventListener('click', openAIDocumentSummary);
els.confirmDocumentSummary.addEventListener('click', generateAIDocumentSummary);
$('#closeDocumentSummary').addEventListener('click', closeDocumentSummary);
$('#revealButton').addEventListener('click', () => state.currentFile && revealFileInFolder(state.currentFile.path));
$('#closePreviewButton').addEventListener('click', closePreview);
els.documentActions.addEventListener('click', event => {
  const moreButton = event.target.closest('#documentActionsMoreButton');
  if (moreButton) {
    event.stopPropagation();
    const opening = els.documentActionsMenu.classList.contains('hidden');
    els.documentActionsMenu.classList.toggle('hidden', !opening);
    els.documentActionsMoreButton.setAttribute('aria-expanded', String(opening));
    if (opening) requestAnimationFrame(() => els.documentActionsMenu.querySelector('button')?.focus());
    return;
  }
  const actionButton = event.target.closest('[data-document-action]');
  if (actionButton) runDocumentHeaderAction(actionButton.dataset.documentAction);
});
$('#moreButton').addEventListener('click', event => {
  event.stopPropagation();
  closeAccentMenu();
  closeRecentContextMenu();
  closeSpellcheckContextMenu();
  els.codeLangMenu.classList.add('hidden');
  syncSpellcheckOptions();
  const opening = els.moreMenu.classList.contains('hidden');
  closeSettingsSubmenus();
  els.moreMenu.classList.toggle('hidden', !opening);
  if (opening) positionMoreMenu();
});
$('#windowMinimise').addEventListener('click', () => window.quilliteMarkdown.minimiseWindow());
$('#windowMaximise').addEventListener('click', () => window.quilliteMarkdown.toggleMaximiseWindow());
$('#windowClose').addEventListener('click', () => window.quilliteMarkdown.closeWindow());
$('#windowMaximise').addEventListener('dblclick', event => event.stopPropagation());
$('.titlebar').addEventListener('dblclick', event => {
  if (!event.target.closest('button, input')) window.quilliteMarkdown.toggleMaximiseWindow();
});
$('#closeAbout').addEventListener('click', closeAbout);
$('#aboutDone').addEventListener('click', closeAbout);
$('#closeFeedback').addEventListener('click', closeFeedback);
$('#cancelFeedback').addEventListener('click', closeFeedback);
$('#selectFeedbackImages').addEventListener('click', chooseFeedbackImages);
$('#feedbackMessage').addEventListener('input', event => { $('#feedbackMessageCount').textContent = `${event.target.value.length} / 4000`; });
els.feedbackForm.addEventListener('submit', submitFeedbackForm);
els.feedbackImageList.addEventListener('click', event => {
  if ($('#submitFeedback').disabled) return;
  const button = event.target.closest('[data-feedback-image-index]');
  if (!button) return;
  state.feedbackImages.splice(Number(button.dataset.feedbackImageIndex), 1);
  renderFeedbackImages();
});
els.feedbackDialog.addEventListener('click', event => {
  if (event.target === els.feedbackDialog) closeFeedback();
});
function syncPackagePicturePreference(action) {
  try {
    if (action) setPicturePermission(localStorage,action);
    $('#packagePictureGlobal').checked = picturePermissions(localStorage).all;
    if (!action) return;
    if (state.currentFile && (state.currentFile.bundleKind || state.currentFile.blockRemoteImages)) {
      state.blockImportedRemoteImages = true;
      state.packagePicturesAllowed = remembersPictures(localStorage,state.currentFile);
      if (!state.editing) renderCurrentDocument();
      else { if (codeEditor && editorPresentation) codeEditor.dispatch({effects:editorPresentation.reconfigure(editorPresentationExtensions())}); renderEditorPreview(editorContent()); }
    }
    if (action==='clear') showToast(t('pictureCleared'),'success');
  } catch { $('#packagePictureGlobal').checked=picturePermissions(localStorage).all; showToast(t('pictureRememberFailed'),'warning'); }
}
$('#packagePictureGlobal').addEventListener('change',e=>syncPackagePicturePreference(e.target.checked?'all':'ask'));
$('#clearPackagePicturePermissions').addEventListener('click',()=>syncPackagePicturePreference('clear'));
syncPackagePicturePreference();
els.usageAnalyticsToggle.addEventListener('change', async () => {
  const enabled = els.usageAnalyticsToggle.checked;
  els.usageAnalyticsToggle.disabled = true;
  try {
    const prefs = await window.quilliteMarkdown.setUsageAnalytics(enabled);
    state.usageAnalytics = prefs?.usageAnalytics !== false;
    els.usageAnalyticsToggle.checked = state.usageAnalytics;
    showToast(t(state.usageAnalytics ? 'usageAnalyticsEnabled' : 'usageAnalyticsDisabled'), 'success');
  } catch (error) {
    els.usageAnalyticsToggle.checked = state.usageAnalytics;
  } finally {
    els.usageAnalyticsToggle.disabled = false;
  }
});
window.addEventListener('languagechange', () => {
  if (!changingLanguage && state.languagePreference === 'system') void setLanguage('system', true, false);
});
els.aboutDialog.addEventListener('click', event => {
  if (event.target === els.aboutDialog) closeAbout();
});
els.aboutDialog.querySelectorAll('[data-external]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  openExternal(link.dataset.external);
}));
$('#closeUpdate').addEventListener('click', closeUpdate);
$('#updateBannerOpen').addEventListener('click', () => openUpdateDialog(state.updateInfo));
$('#updateBannerDismiss').addEventListener('click', dismissUpdateBanner);
$('#applyUpdate').addEventListener('click', startDownloadAndUpdate);
window.quilliteMarkdown.onUpdateProgress(progress => {
  if (applyingUpdate) setUpdateProgress(Number(progress?.done) || 0, Number(progress?.total) || 0);
});
window.quilliteMarkdown.onImageUploadProgress(updateImageUploadProgress);
window.quilliteMarkdown.onAIProgress(handleAIProgress);
$('#openUpdatePage').addEventListener('click', () => {
	const installerURL = state.updateInfo?.manualInstallRequired ? state.updateInfo?.manualInstallerUrl : '';
	openExternal(installerURL || 'https://qm.ssssa.cn/#download');
	closeUpdate();
});
els.updateDialog.addEventListener('click', event => {
  if (event.target === els.updateDialog) closeUpdate();
});
$('#cancelEditPermission').addEventListener('click', () => closeEditPermissionDialog());
$('#saveCopyAndEdit').addEventListener('click', savePermissionCopyAndEdit);
els.editPermissionDialog.addEventListener('click', event => {
  if (event.target === els.editPermissionDialog) closeEditPermissionDialog();
});
$('#closeExportCenter').addEventListener('click', () => closeExportCenter());
$('#documentSaveFormats').addEventListener('click', event => {
  const selected = event.target.closest('[data-save-format]');
  if (!selected || selected.classList.contains('hidden') || !pendingDocumentSaveFormat) return;
  pendingDocumentSaveFormat.format = selected.dataset.saveFormat;
  $('#documentSaveFormats').querySelectorAll('[data-save-format]').forEach(button => {
    const active = button === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-checked', String(active));
    button.tabIndex = active ? 0 : -1;
  });
});
$('#documentSaveFormats').addEventListener('keydown', event => {
  const buttons = [...event.currentTarget.querySelectorAll('[data-save-format]')].filter(button => !button.classList.contains('hidden'));
  const index = buttons.indexOf(event.target.closest('[data-save-format]'));
  if (index < 0 || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
    : (index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : buttons.length - 1)) % buttons.length;
  buttons[next].click(); buttons[next].focus();
});
$('#confirmDocumentSaveFormat').addEventListener('click', () => closeDocumentSaveFormat(pendingDocumentSaveFormat?.format));
$('#cancelDocumentSaveFormat').addEventListener('click', () => closeDocumentSaveFormat());
$('#documentSaveFormatDialog').addEventListener('cancel', event => { event.preventDefault(); closeDocumentSaveFormat(); });
$('#closeTextBundleResult').addEventListener('click', closeTextBundleResult);
$('#textBundleResultLoadRemote').addEventListener('click', loadImportedNetworkImages);
$('#textBundleResultDialog').addEventListener('click', event => { if (event.target === event.currentTarget) closeTextBundleResult(); });
$('#cancelExportCenter').addEventListener('click', () => closeExportCenter());
els.confirmExportCenter.addEventListener('click', performExportCenter);
els.exportCenterDialog.addEventListener('click', event => {
  if (event.target === els.exportCenterDialog) closeExportCenter();
});
els.exportFormatGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-export-format]');
  if (!button) return;
  const current = readExportDraft();
  state.exportDraft = normalizeExportPreset({
    format: button.dataset.exportFormat,
    customWriter: current.customWriter,
    customExtension: current.customExtension,
    extraArguments: current.extraArguments,
    imageScale: 2,
    imageLayout: current.imageLayout
  });
  syncExportCenterUI();
});
els.exportPresetSelect.addEventListener('change', () => {
  const preset = state.exportSettings.presets.find(item => item.id === els.exportPresetSelect.value);
  $('#deleteExportPreset').disabled = !preset;
  if (!preset) return;
  els.exportPresetName.value = preset.name;
  writeExportDraft(preset);
});
$('#saveExportPreset').addEventListener('click', () => saveExportPreset().catch(error => showToast(error?.message || t('exportFailed'), 'error')));
$('#deleteExportPreset').addEventListener('click', () => deleteExportPreset().catch(error => showToast(error?.message || t('exportFailed'), 'error')));
$('#detectPandoc').addEventListener('click', refreshPandocStatus);
$('#selectPandoc').addEventListener('click', selectPandocExecutable);
$('#openPandocInstall').addEventListener('click', () => openExternal(PANDOC_INSTALL_URL));
$('#closePDFTutorial').addEventListener('click', () => closePDFTutorial());
$('#cancelPDFTutorial').addEventListener('click', () => closePDFTutorial());
$('#confirmPDFTutorial').addEventListener('click', confirmPDFExport);
els.pdfTutorialDialog.addEventListener('click', event => {
  if (event.target === els.pdfTutorialDialog) closePDFTutorial();
});
$('#closeTableDialog').addEventListener('click', closeTableDialog);
$('#cancelTable').addEventListener('click', closeTableDialog);
$('#confirmTable').addEventListener('click', saveVisualTable);
$('#tableRows').addEventListener('change', resizeTableFromFields);
$('#tableColumns').addEventListener('change', resizeTableFromFields);
$('#addTableRow').addEventListener('click', () => {
  if (!tableDesignerState || tableDesignerState.model.cells.length >= TABLE_LIMITS.maxRows) return;
  const nextRow = tableDesignerState.model.cells.length;
  tableDesignerState.model = resizeTableModel(tableDesignerState.model, nextRow + 1, tableDesignerState.model.alignments.length, index => t('columnNumber', { number: index + 1 }));
  renderTableDesigner({ row: nextRow, column: 0 });
});
$('#addTableColumn').addEventListener('click', () => {
  if (!tableDesignerState || tableDesignerState.model.alignments.length >= TABLE_LIMITS.maxColumns) return;
  const nextColumn = tableDesignerState.model.alignments.length;
  tableDesignerState.model = resizeTableModel(tableDesignerState.model, tableDesignerState.model.cells.length, nextColumn + 1, index => t('columnNumber', { number: index + 1 }));
  renderTableDesigner({ row: 0, column: nextColumn });
});
els.tableDesignerGrid.addEventListener('input', event => {
  const input = event.target.closest('[data-table-cell-row][data-table-cell-column]');
  if (!input || !tableDesignerState) return;
  const row = Number(input.dataset.tableCellRow);
  const column = Number(input.dataset.tableCellColumn);
  tableDesignerState.model.cells[row][column] = input.value;
});
els.tableDesignerGrid.addEventListener('change', event => {
  const select = event.target.closest('[data-table-alignment]');
  if (!select || !tableDesignerState) return;
  const column = Number(select.dataset.tableAlignment);
  tableDesignerState.model.alignments[column] = ['center', 'right'].includes(select.value) ? select.value : 'left';
  els.tableDesignerGrid.querySelectorAll(`tr > :nth-child(${column + 2})`).forEach(cell => { cell.style.textAlign = tableDesignerState.model.alignments[column]; });
});
els.tableDesignerGrid.addEventListener('click', event => {
  if (!tableDesignerState) return;
  const rowButton = event.target.closest('[data-remove-table-row]');
  if (rowButton) {
    tableDesignerState.model = removeTableRow(tableDesignerState.model, Number(rowButton.dataset.removeTableRow));
    renderTableDesigner();
    return;
  }
  const columnButton = event.target.closest('[data-remove-table-column]');
  if (columnButton) {
    tableDesignerState.model = removeTableColumn(tableDesignerState.model, Number(columnButton.dataset.removeTableColumn));
    renderTableDesigner();
  }
});
els.tableDesignerGrid.addEventListener('dragstart', event => {
  const handle = event.target.closest('[data-table-drag]');
  if (!handle || event.target.closest('select, button, .table-column-resizer')) {
    event.preventDefault();
    return;
  }
  const kind = handle.dataset.tableDrag;
  const index = Number(kind === 'column' ? handle.dataset.columnIndex : handle.dataset.rowIndex);
  tableDesignerDrag = { kind, index };
  handle.classList.add('is-dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', `${kind}:${index}`);
});
els.tableDesignerGrid.addEventListener('dragover', event => {
  if (!tableDesignerDrag) return;
  const target = tableDesignerDrag.kind === 'column'
    ? event.target.closest('[data-table-drop-column]')
    : event.target.closest('[data-table-drop-row]');
  if (!target) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  els.tableDesignerGrid.querySelectorAll('.is-drop-target').forEach(element => element.classList.remove('is-drop-target'));
  target.classList.add('is-drop-target');
});
els.tableDesignerGrid.addEventListener('drop', event => {
  if (!tableDesignerDrag || !tableDesignerState) return;
  const target = tableDesignerDrag.kind === 'column'
    ? event.target.closest('[data-table-drop-column]')
    : event.target.closest('[data-table-drop-row]');
  if (!target) return;
  event.preventDefault();
  const targetIndex = Number(tableDesignerDrag.kind === 'column' ? target.dataset.tableDropColumn : target.dataset.tableDropRow);
  tableDesignerState.model = tableDesignerDrag.kind === 'column'
    ? reorderTableColumn(tableDesignerState.model, tableDesignerDrag.index, targetIndex)
    : reorderTableRow(tableDesignerState.model, tableDesignerDrag.index, targetIndex);
  clearTableDesignerDropTargets();
  renderTableDesigner();
});
els.tableDesignerGrid.addEventListener('dragend', clearTableDesignerDropTargets);
els.tableDesignerGrid.addEventListener('pointerdown', event => {
  const resizer = event.target.closest('[data-resize-table-column]');
  if (!resizer || !tableDesignerState) return;
  event.preventDefault();
  const column = Number(resizer.dataset.resizeTableColumn);
  tableColumnResize = { column, startX: event.clientX, startWidth: tableDesignerState.model.widths[column] };
  document.body.classList.add('resizing-table-column');
});
document.addEventListener('pointermove', event => {
  if (!tableColumnResize || !tableDesignerState) return;
  const width = Math.max(TABLE_LIMITS.minWidth, Math.min(TABLE_LIMITS.maxWidth, tableColumnResize.startWidth + event.clientX - tableColumnResize.startX));
  tableDesignerState.model.widths[tableColumnResize.column] = Math.round(width);
  const column = els.tableDesignerGrid.querySelector(`colgroup col:nth-child(${tableColumnResize.column + 2})`);
  if (column) column.style.width = `${Math.round(width)}px`;
  const table = els.tableDesignerGrid.querySelector('.table-designer-table');
  if (table) table.style.width = `${64 + tableDesignerState.model.widths.reduce((total, columnWidth) => total + columnWidth, 0)}px`;
});
document.addEventListener('pointerup', () => {
  if (!tableColumnResize) return;
  tableColumnResize = null;
  document.body.classList.remove('resizing-table-column');
});
els.tableDialog.addEventListener('click', event => {
  if (event.target === els.tableDialog) closeTableDialog();
});
$('#cancelFootnote').addEventListener('click',closeFootnoteDialog);
$('#footnoteForm').addEventListener('submit',event=>{event.preventDefault();saveFootnoteDialog();});
$('#footnoteDialog').addEventListener('cancel',event=>{event.preventDefault();closeFootnoteDialog();});
$('#footnoteDialog').addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const controls=[...$('#footnoteDialog').querySelectorAll('button,input,textarea')].filter(el=>!el.disabled&&el.getClientRects().length);
  const first=controls[0],last=controls.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
});
$('#closeLinkDialog').addEventListener('click', closeLinkDialog);
$('#cancelLink').addEventListener('click', closeLinkDialog);
$('#linkForm').addEventListener('submit', event => { event.preventDefault(); saveLinkDialog(); });
$('#linkDialog').addEventListener('cancel', event => { event.preventDefault(); closeLinkDialog(); });
$('#linkDialog').addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const controls = [...$('#linkDialog').querySelectorAll('button, input')].filter(element => !element.disabled && element.getClientRects().length);
  const first = controls[0], last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
});
$('#closeImageDialog').addEventListener('click', closeImageDialog);
$('#cancelImage').addEventListener('click', closeImageDialog);
$('#confirmImage').addEventListener('click', insertImageFromUrl);
$('#pickLocalImage').addEventListener('click', insertLocalImage);
$('#openImageUploadSettings').addEventListener('click', openImageUploadSettings);
$('#closeImageUploadSettings').addEventListener('click', closeImageUploadSettings);
$('#cancelImageUploadSettings').addEventListener('click', closeImageUploadSettings);
$('#saveImageUploadSettings').addEventListener('click', () => saveImageUploadSettings(false));
$('#enableVerifiedPicGoCLI').addEventListener('click', () => saveImageUploadSettings(true));
$('#testPicGo').addEventListener('click', testPicGoConnection);
$('#testPicGoCLI').addEventListener('click', testPicGoCLIConnection);
$('#preparePicGoCLI').addEventListener('click', preparePicGoCLIComponent);
$('#loginPicGoCLI').addEventListener('click', () => configurePicGoCLIHosting('login'));
$('#reauthorizePicGoCLI').addEventListener('click', () => configurePicGoCLIHosting('reauthorize'));
$('#selectPicGoCLIConfig').addEventListener('click', () => configurePicGoCLIHosting('select'));
$('#testPicGoCLIUpload').addEventListener('click', () => configurePicGoCLIHosting('test'));
for (const id of ['picGoCLIPath', 'picGoCLIConfigPath']) $(`#${id}`).addEventListener('input', () => {
  $('#picGoCLIAllowHTTP').checked = false;
  invalidateImageSettingsResponses();
  $('#picGoCLIStatus').textContent = '';
  $('#picGoCLIUploadStatus').textContent = '';
  $('#picGoPrepareProgress').classList.add('hidden');
  updatePicGoSettingsAvailability();
});
$('#picGoCLIAllowHTTP').addEventListener('change', () => {
  const checkbox = $('#picGoCLIAllowHTTP');
  if (checkbox.checked && !window.confirm(t('picGoCLIHTTPConfirm'))) {
    checkbox.checked = false;
    return;
  }
  invalidateImageSettingsResponses();
  $('#picGoCLIUploadStatus').textContent = t('picGoCLIUploadTestHint');
  updatePicGoSettingsAvailability();
});
$('#loginPicGoCloud').addEventListener('click', loginPicGoCloud);
$('#testPicGoCloud').addEventListener('click', testPicGoCloudConnection);
$('#logoutPicGoCloud').addEventListener('click', logoutPicGoCloud);
$('#downloadPicGo').addEventListener('click', () => {
  Promise.resolve(window.quilliteMarkdown.openExternal(PICGO_DOWNLOAD_URL)).catch(error => reportSilentError(error, 'picgo.download'));
});
$('#picGoInstalledNext').addEventListener('click', () => {
  state.picGoConnectionReady = false;
  setPicGoWizardStep(2);
  updatePicGoSettingsAvailability();
  testPicGoConnection({ automatic: true });
});
$('#picGoSetupBack').addEventListener('click', () => {
  state.picGoDetectionRun += 1;
  state.picGoConnectionReady = false;
  setPicGoTestStatus();
  setPicGoWizardStep(1);
  updatePicGoSettingsAvailability();
});
document.querySelectorAll('input[name="imageUploadMode"]').forEach(input => input.addEventListener('change', () => {
  setImageUploadSettingsStatus();
  $('#picGoCLIStatus').textContent = '';
  invalidateImageSettingsResponses();
  state.picGoCloudConnectionReady = false;
  applyPicGoCloudStatus({ connected: false });
  state.picGoConnectionReady = false;
  setPicGoWizardStep(1);
  updatePicGoSettingsAvailability();
  setPicGoTestStatus();
	setPicGoCloudStatus();
	if (selectedImageUploadMode() === 'picgo-cloud' && state.picGoCloudHasToken) testPicGoCloudConnection({ quiet: true });
}));
[els.picGoServerURL, els.picGoSecret, els.clearPicGoSecret].forEach(input => input.addEventListener('input', () => {
  if (selectedImageUploadMode() !== 'picgo') return;
  invalidateImageSettingsResponses();
  setImageUploadSettingsStatus();
  state.picGoConnectionReady = false;
  setPicGoWizardStep(2);
  setPicGoTestStatus();
  updatePicGoSettingsAvailability();
}));
els.imageWidth.addEventListener('input', updateImageWidthLabel);
els.imageDialog.addEventListener('click', event => {
  if (event.target === els.imageDialog) closeImageDialog();
});
els.imageUploadSettingsDialog.addEventListener('click', event => {
  if (event.target === els.imageUploadSettingsDialog) closeImageUploadSettings();
});
els.imageUrl.addEventListener('keydown', event => {
  if (event.key === 'Enter') insertImageFromUrl();
});
$('#closeFormulaDialog').addEventListener('click', closeFormulaDialog);
$('#cancelFormula').addEventListener('click', closeFormulaDialog);
$('#insertFormula').addEventListener('click', insertGeneratedFormula);
$('#openFormulaGuide').addEventListener('click', () => {
  Promise.resolve(window.quilliteMarkdown.openExternal(MATH_GUIDE_URL)).catch(error => reportSilentError(error, 'math-guide.open'));
});
els.formulaDialog.addEventListener('click', event => {
  if (event.target === els.formulaDialog) closeFormulaDialog();
});
els.formulaDisciplineTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-formula-discipline]');
  if (button) chooseFormulaDiscipline(button.dataset.formulaDiscipline);
});
els.formulaTemplateList.addEventListener('click', event => {
  const button = event.target.closest('[data-formula-template]');
  if (button) chooseFormulaTemplate(button.dataset.formulaTemplate);
});
$('#formulaSearch').addEventListener('input', updateFormulaSearch);
$('#clearFormulaSearch').addEventListener('click', () => {
  $('#formulaSearch').value = '';
  updateFormulaSearch();
  $('#formulaSearch').focus();
});
$('#formulaSearch').addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Escape' && $('#formulaSearch').value) {
    event.preventDefault();
    $('#formulaSearch').value = '';
    updateFormulaSearch();
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    els.formulaTemplateList.querySelector('button')?.focus();
  }
});
els.formulaOutputModes.addEventListener('click', event => {
  const button = event.target.closest('[data-formula-mode]');
  if (button) chooseFormulaMode(button.dataset.formulaMode);
});
$('#formulaInlineLayouts').addEventListener('click', event => {
  const button = event.target.closest('[data-formula-layout]');
  if (button) chooseFormulaInlineLayout(button.dataset.formulaLayout);
});
els.formulaFields.addEventListener('input', event => {
  if (formulaWizardState.sourceEdited && !window.confirm(t('formulaReplaceDraftConfirm'))) {
    const template = formulaTemplateById(formulaWizardState.templateId);
    event.target.value = formulaTemplateValues(template)[event.target.dataset.formulaField] ?? '';
    return;
  }
  updateFormulaPreview();
});
$('#formulaNumber').addEventListener('input', () => chooseFormulaMode(formulaWizardState.mode));
els.formulaMarkdownSource.addEventListener('input', updateFormulaPreviewFromMarkdown);
els.formulaMarkdownSource.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
    event.preventDefault();
    insertGeneratedFormula();
  }
});
els.formulaFields.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing && (event.target.tagName !== 'TEXTAREA' || event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    insertGeneratedFormula();
  }
});
$('#closeDiagramDialog').addEventListener('click', closeDiagramDialog);
$('#cancelDiagram').addEventListener('click', closeDiagramDialog);
els.diagramFullscreenButton.addEventListener('click', toggleDiagramFullscreen);
$('#exitDiagramFullscreen').addEventListener('click', () => setDiagramFullscreen(false));
$('#insertDiagramFullscreen').addEventListener('click', insertGeneratedDiagram);
$('#insertDiagram').addEventListener('click', insertGeneratedDiagram);
$('#openDiagramGuide').addEventListener('click', () => {
  Promise.resolve(window.quilliteMarkdown.openExternal(DIAGRAM_GUIDE_URL)).catch(error => reportSilentError(error, 'diagram-guide.open'));
});
els.diagramDialog.addEventListener('click', event => {
  if (event.target === els.diagramDialog) closeDiagramDialog();
});
$('#diagramSearch').addEventListener('input', renderDiagramTemplateList);
$('#diagramSearch').addEventListener('keydown', event => {
  if (event.key === 'Escape' && event.currentTarget.value) { event.stopPropagation(); event.currentTarget.value = ''; renderDiagramTemplateList(); }
});
els.diagramCategoryTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-diagram-category]');
  if (button) chooseDiagramCategory(button.dataset.diagramCategory);
});
els.diagramTemplateList.addEventListener('click', event => {
  const button = event.target.closest('[data-diagram-template]');
  if (button) chooseDiagramTemplate(button.dataset.diagramTemplate);
});
els.diagramSource.addEventListener('input', () => {
  rememberDiagramSource();
  scheduleDiagramPreview();
});
els.diagramSource.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
    event.preventDefault();
    insertGeneratedDiagram();
  }
});
$('#flowchartVisualMode').addEventListener('click', () => showFlowchartEditorMode('visual', { notify: true }));
$('#flowchartSourceMode').addEventListener('click', () => showFlowchartEditorMode('source'));
$('#applyDiagramPaste').addEventListener('click', () => {
  if (!structuredDiagramState.model) return;
  try {
    const draft = JSON.parse(JSON.stringify(structuredDiagramState.model));
    draft.rows = parsePastedTable($('#diagramPasteText').value, structuredDiagramState.definition.columns, $('#diagramPasteHeader').checked);
    if (diagramWizardState.templateId === 'doughnut-chart') {
      const oldRows = structuredDiagramState.model.rows;
      draft.rows = draft.rows.map(row => ({ ...row, originalItem: oldRows.find(old => old.label === row.label)?.originalItem }));
    }
    if (!validateStructuredDiagram(diagramWizardState.templateId, draft).valid) throw new Error('invalid-table');
    structuredDiagramState.model = draft;
    renderStructuredDiagramEditor(); syncStructuredDiagramSource();
    $('#diagramPasteText').value = ''; $('#diagramPastePanel').open = false;
    if (showToast.owner === 'diagram-paste') hideToast();
  } catch { showToast(t('diagramPasteInvalid'), 'warning', undefined, 'diagram-paste'); }
});
$('#addDiagramSeries').addEventListener('click', () => {
  if (!checkStructuredDiagramDraft(true) || !structuredDiagramState.model) return;
  try {
    let model = structuredDiagramState.model;
    if (!model.tableChart) model = parseTableChart(diagramWizardState.templateId, els.diagramSource.value);
    if (!addTableSeries(model, diagramLocale())) return;
    structuredDiagramState.model = model; renderStructuredDiagramEditor(); syncStructuredDiagramSource();
  } catch { showToast(t('diagramVisualUnsupported'), 'warning'); }
});
$('#removeDiagramSeries').addEventListener('click', () => {
  const model = structuredDiagramState.model;
  if (!model?.tableChart || model.series.length <= 1 || !window.confirm(t('diagramRemoveSeriesConfirm'))) return;
  const index = model.series.length - 1;
  model.series.pop(); delete model.settings[`name${index}`]; model.rows.forEach(row => { delete row[`s${index}`]; });
  renderStructuredDiagramEditor(); syncStructuredDiagramSource();
});
$('#addStructuredDiagramRow').addEventListener('click', () => {
  if (!structuredDiagramState.model || !structuredDiagramState.definition) return;
  if (structuredDiagramState.model.rows.length >= 2000) { showToast(t('diagramLimitError'), 'warning'); return; }
  structuredDiagramState.model.rows.push({ ...structuredDiagramState.definition.empty });
  renderStructuredDiagramEditor();
  syncStructuredDiagramSource();
  // Rows are attached synchronously; a deferred focus can target a reopened dialog.
  els.structuredDiagramRows.lastElementChild?.querySelector('input, select')?.focus();
});
els.structuredDiagramRows.addEventListener('click', event => {
  const remove = event.target.closest('[data-structured-remove]');
  if (!remove || !structuredDiagramState.model) return;
  const index = Number(remove.dataset.structuredRemove);
  if (!Number.isInteger(index)) return;
  structuredDiagramState.model.rows.splice(index, 1);
  renderStructuredDiagramEditor();
  syncStructuredDiagramSource();
});
els.flowchartVisualEditor.addEventListener('click', event => {
  const addButton = event.target.closest('[data-flowchart-add]');
  if (addButton) addFlowchartNodeAt(addButton.dataset.flowchartAdd);
});
els.flowchartVisualEditor.addEventListener('keydown', event => {
  if (event.defaultPrevented || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'a') return;
  if (event.target.closest('input, textarea, select')) return;
  event.preventDefault();
  selectAllFlowchartNodes();
});
$('#flowchartConnect').addEventListener('click', () => {
  flowchartDesignerState.connecting = !flowchartDesignerState.connecting;
  flowchartDesignerState.connectFrom = '';
  renderFlowchartCanvas();
});
$('#flowchartAutoLayout').addEventListener('click', () => {
  if (!flowchartDesignerState.model) return;
  flowchartDesignerState.model = layoutFlowchart(flowchartDesignerState.model);
  syncFlowchartSource();
  renderFlowchartCanvas();
});
$('#flowchartSelectAll').addEventListener('click', selectAllFlowchartNodes);
els.flowchartZoomOut.addEventListener('click', () => setFlowchartZoom(flowchartDesignerState.zoom - FLOWCHART_ZOOM_STEP));
els.flowchartZoomReset.addEventListener('click', () => setFlowchartZoom(1, { resetPan: true }));
els.flowchartZoomIn.addEventListener('click', () => setFlowchartZoom(flowchartDesignerState.zoom + FLOWCHART_ZOOM_STEP));
els.flowchartCanvasViewport.addEventListener('wheel', event => {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  setFlowchartZoom(flowchartDesignerState.zoom + (event.deltaY < 0 ? FLOWCHART_ZOOM_STEP : -FLOWCHART_ZOOM_STEP));
}, { passive: false });
els.flowchartDirection.addEventListener('change', event => {
  if (!flowchartDesignerState.model) return;
  flowchartDesignerState.model = layoutFlowchart({ ...flowchartDesignerState.model, direction: event.target.value });
  syncFlowchartSource();
  renderFlowchartCanvas();
});
els.flowchartNodeLabel.addEventListener('input', event => updateSelectedFlowchartNode({ label: event.target.value }));
els.flowchartNodeShape.addEventListener('change', event => updateSelectedFlowchartNode({ shape: event.target.value }));
els.flowchartEdgeLabel.addEventListener('input', event => updateSelectedFlowchartEdge({ label: event.target.value }));
els.flowchartEdgeStyle.addEventListener('change', event => updateSelectedFlowchartEdge({ style: event.target.value }));
$('#flowchartDeleteSelection').addEventListener('click', deleteSelectedFlowchartElement);
els.flowchartCanvas.addEventListener('pointerdown', event => {
  const nodeElement = event.target.closest('[data-flowchart-node]');
  const edgeElement = event.target.closest('[data-flowchart-edge]');
  if (nodeElement && !flowchartDesignerState.connecting && event.button === 0) {
    const node = flowchartDesignerState.model?.nodes.find(item => item.id === nodeElement.dataset.flowchartNode);
    if (!node) return;
    const point = flowchartCanvasPoint(event);
    const existingSelection = flowchartDesignerState.selection;
    const nodeIds = existingSelection?.type === 'nodes' && existingSelection.ids.includes(node.id)
      ? existingSelection.ids
      : [node.id];
    if (nodeIds.length === 1) flowchartDesignerState.selection = { type: 'node', id: node.id };
    const selectedIds = new Set(nodeIds);
    const origins = Object.fromEntries(flowchartDesignerState.model.nodes
      .filter(item => selectedIds.has(item.id))
      .map(item => [item.id, { x: item.x, y: item.y }]));
    flowchartDesignerState.drag = { nodeIds, origins, startX: point.x, startY: point.y, moved: false };
    els.flowchartCanvas.setPointerCapture?.(event.pointerId);
    renderFlowchartCanvas();
    event.preventDefault();
    return;
  }
  const canPan = event.button === 1 || (event.button === 0 && !nodeElement && !edgeElement && !flowchartDesignerState.connecting);
  if (!canPan) return;
  flowchartDesignerState.panDrag = { clientX: event.clientX, clientY: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
  els.flowchartCanvasViewport.classList.add('is-panning');
  els.flowchartCanvas.setPointerCapture?.(event.pointerId);
  event.preventDefault();
});
els.flowchartCanvas.addEventListener('pointermove', event => {
  const panDrag = flowchartDesignerState.panDrag;
  if (panDrag) {
    const rect = els.flowchartCanvasViewport.getBoundingClientRect();
    const viewBox = flowchartViewBox();
    const deltaX = (event.clientX - panDrag.clientX) * viewBox.width / Math.max(1, rect.width);
    const deltaY = (event.clientY - panDrag.clientY) * viewBox.height / Math.max(1, rect.height);
    flowchartDesignerState.panX += deltaX;
    flowchartDesignerState.panY += deltaY;
    panDrag.clientX = event.clientX;
    panDrag.clientY = event.clientY;
    if (Math.hypot(event.clientX - panDrag.startX, event.clientY - panDrag.startY) > 3) panDrag.moved = true;
    applyFlowchartZoom();
    return;
  }
  const drag = flowchartDesignerState.drag;
  if (!drag || !flowchartDesignerState.model) return;
  const viewportRect = els.flowchartCanvasViewport.getBoundingClientRect();
  const edgeZone = 52;
  const viewBox = flowchartViewBox();
  const horizontalStep = viewBox.width / Math.max(1, viewportRect.width) * 14;
  const verticalStep = viewBox.height / Math.max(1, viewportRect.height) * 14;
  if (event.clientX < viewportRect.left + edgeZone) flowchartDesignerState.panX += horizontalStep;
  else if (event.clientX > viewportRect.right - edgeZone) flowchartDesignerState.panX -= horizontalStep;
  if (event.clientY < viewportRect.top + edgeZone) flowchartDesignerState.panY += verticalStep;
  else if (event.clientY > viewportRect.bottom - edgeZone) flowchartDesignerState.panY -= verticalStep;
  applyFlowchartZoom();
  const point = flowchartCanvasPoint(event);
  if (Math.hypot(point.x - drag.startX, point.y - drag.startY) > 3) drag.moved = true;
  const deltaX = point.x - drag.startX;
  const deltaY = point.y - drag.startY;
  flowchartDesignerState.model = {
    ...flowchartDesignerState.model,
    nodes: flowchartDesignerState.model.nodes.map(node => drag.origins[node.id]
      ? { ...node, x: drag.origins[node.id].x + deltaX, y: drag.origins[node.id].y + deltaY }
      : node)
  };
  renderFlowchartCanvas();
});
els.flowchartCanvas.addEventListener('pointerup', event => {
  const panDrag = flowchartDesignerState.panDrag;
  if (panDrag) {
    if (panDrag.moved) flowchartDesignerState.ignoreClickUntil = Date.now() + 180;
    flowchartDesignerState.panDrag = null;
    els.flowchartCanvasViewport.classList.remove('is-panning');
  }
  const drag = flowchartDesignerState.drag;
  if (drag?.moved) {
    flowchartDesignerState.ignoreClickUntil = Date.now() + 180;
    syncFlowchartSource();
  }
  flowchartDesignerState.drag = null;
  if (els.flowchartCanvas.hasPointerCapture?.(event.pointerId)) els.flowchartCanvas.releasePointerCapture(event.pointerId);
});
els.flowchartCanvas.addEventListener('pointercancel', () => {
  flowchartDesignerState.drag = null;
  flowchartDesignerState.panDrag = null;
  els.flowchartCanvasViewport.classList.remove('is-panning');
});
els.flowchartCanvas.addEventListener('click', event => {
  if (Date.now() < flowchartDesignerState.ignoreClickUntil) return;
  const nodeElement = event.target.closest('[data-flowchart-node]');
  if (nodeElement) {
    handleFlowchartNodeClick(nodeElement.dataset.flowchartNode);
    return;
  }
  const edgeElement = event.target.closest('[data-flowchart-edge]');
  if (edgeElement) {
    flowchartDesignerState.connecting = false;
    flowchartDesignerState.connectFrom = '';
    setFlowchartSelection('edge', edgeElement.dataset.flowchartEdge);
    return;
  }
  if (!flowchartDesignerState.drag) setFlowchartSelection();
});
els.flowchartCanvas.addEventListener('dblclick', event => {
  if (event.target.closest('[data-flowchart-node], [data-flowchart-edge]')) return;
  const point = flowchartCanvasPoint(event);
  addFlowchartNodeAt('process', { x: point.x, y: point.y });
});
els.flowchartCanvas.addEventListener('keydown', handleFlowchartKeydown);
els.flowchartCanvas.addEventListener('focusin', event => {
  const nodeId = event.target.dataset.flowchartNode, edgeId = event.target.dataset.flowchartEdge;
  if (nodeId || edgeId) focusFlowchartElement(nodeId ? 'node' : 'edge', nodeId || edgeId);
});
$('#headingSelect').addEventListener('change', event => {
  formatSelectedLines('heading', event.target.value);
  event.target.value = '';
});
installTextStyleMenu($('#headingSelect'));
const paragraphAlignSelect = $('#paragraphAlignSelect');
paragraphAlignSelect.selectedIndex = -1;
paragraphAlignSelect.addEventListener('change', () => {
  runFormatCommand('paragraph:' + paragraphAlignSelect.value);
  paragraphAlignSelect.selectedIndex = -1;
});
installTextStyleMenu(paragraphAlignSelect, 'paragraphAlignMenu', () => viewerFeature('paragraph', state.language).hint);
els.aiToolbarButton.addEventListener('click', event => {
  event.stopPropagation();
  openAIToolbarMenu();
});
els.aiToolbarMenu.addEventListener('click', event => {
  event.stopPropagation();
  const button = event.target.closest('[data-ai-toolbar-action]');
  if (button) void runAIToolbarAction(button.dataset.aiToolbarAction);
});
els.aiToolbarMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeAIToolbarMenu(true);
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const items = [...els.aiToolbarMenu.querySelectorAll('[role="menuitem"]')];
  if (!items.length) return;
  event.preventDefault();
  const current = Math.max(0, items.indexOf(document.activeElement));
  const next = event.key === 'Home' ? 0
    : event.key === 'End' ? items.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
  items[next].focus();
});
els.moreFormatButton.addEventListener('click', event => {
  event.stopPropagation();
  openMoreFormatMenu();
});
$('#pickLocalVideo').addEventListener('click', () => { void chooseVideoInsertFile(); });
$('#videoLocalTab').addEventListener('click', () => setVideoInsertSource('local', true));
$('#videoNetworkTab').addEventListener('click', () => setVideoInsertSource('network', true));
$('#videoSourceTabs').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  setVideoInsertSource(event.key === 'Home' ? 'local' : event.key === 'End' ? 'network'
    : videoInsertSource === 'local' ? 'network' : 'local', true);
});
$('#cancelVideoInsert').addEventListener('click', () => closeVideoInsertDialog());
$('#videoInsertDialog').addEventListener('close', () => {
  if (!$('#videoInsertDialog').open && videoInsertTarget) closeVideoInsertDialog();
});
$('#networkVideoUrl').addEventListener('input', () => {
  setNetworkVideoError();
  updateVideoInsertActions();
});
$('#networkVideoUrl').addEventListener('blur', event => {
  if (event.target.value.trim() && !networkVideoMarkup(event.target.value)) setNetworkVideoError(t('videoNetworkInvalid'));
});
$('#videoInsertForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!$('#videoInsertDialog').open || !videoInsertTarget) return;
  const target = videoInsertTarget;
  if (!imageInsertionCurrent(target)) { closeVideoInsertDialog(); return; }
  if (videoInsertSource === 'local') {
    const file = videoInsertFile;
    if (!file || videoInsertPending) return;
    closeVideoInsertDialog(true);
    void insertLocalVideo('', target, file);
    return;
  }
  const input = $('#networkVideoUrl'), block = networkVideoMarkup(input.value);
  if (!block) { setNetworkVideoError(t('videoNetworkInvalid')); input.focus(); return; }
  closeVideoInsertDialog(true);
  if (!commitVideoMarkup(target, block)) releaseImageInsertion(target);
});
els.moreFormatMenu.addEventListener('click', event => {
  event.stopPropagation();
  const button = event.target.closest('[data-format-command]');
  if (!button) return;
  const command = button.dataset.formatCommand;
  closeMoreFormatMenu();
  if (command.startsWith('heading:')) formatSelectedLines('heading', command.slice(8));
  else runFormatCommand(command);
});
els.moreFormatMenu.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') return;
  const items = [...els.moreFormatMenu.querySelectorAll('[role="menuitem"]')].filter(item => !item.closest('[hidden]'));
  if (!items.length) return;
  event.preventDefault();
  const current = Math.max(0, items.indexOf(document.activeElement));
  const next = event.key === 'Home' ? 0
    : event.key === 'End' ? items.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
  items[next].focus();
});
els.editorUndoButton.addEventListener('click', () => {
  if (codeEditor && state.editing) {
    undo(codeEditor);
    focusCodeEditor();
  }
});
$('#formatPainterButton').addEventListener('click', () => {
  if (!state.editing) toggleEditor(true);
  if (!codeEditor) return;
  if (copiedFormat) {
    clearCopiedFormat();
    showToast(t('formatCleared'));
  } else {
    copyFormatFromSelection();
  }
});

// Do not apply a brush while the user is still extending a selection (e.g.
// holding Ctrl/Command for several Ctrl+D steps, or pausing during a drag).
document.addEventListener('keydown', event => {
  formatPainterModifiers = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
}, true);
document.addEventListener('pointercancel', () => {
  formatPainterPointerDown = false; clearTimeout(formatPainterApplyTimer);
}, true);
document.addEventListener('keyup', event => {
  const wasHeld = formatPainterModifiers;
  formatPainterModifiers = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  if (copiedFormat && wasHeld && !formatPainterModifiers) scheduleFormatPainterApply();
}, true);
document.addEventListener('pointerdown', event => {
  // Editable cells stop click propagation. Dismiss before they handle the press, without stealing focus.
  if (!els.editorClipboardMenu.classList.contains('hidden') && !els.editorClipboardMenu.contains(event.target)) {
    closeEditorClipboardMenu();
  }
  formatPainterPointerDown = Boolean(copiedFormat && event.target.closest?.('#markdownEditor'));
}, true);
document.addEventListener('pointerup', () => {
  const wasDown = formatPainterPointerDown; formatPainterPointerDown = false;
  if (copiedFormat && wasDown) scheduleFormatPainterApply();
}, true);
window.addEventListener('blur', () => {
  formatPainterModifiers = false; formatPainterPointerDown = false;
  clearTimeout(formatPainterApplyTimer);
});
$('#conflictKeep').addEventListener('click', () => { closeDocumentConflict(); showToast(t('conflictKeepHint'), 'info'); });
$('#conflictDisk').addEventListener('click', useConflictDisk);
$('#conflictMerge').addEventListener('click', startConflictMerge);
$('#conflictApply').addEventListener('click', applyConflictMerge);
$('#conflictSave').addEventListener('click', () => void saveConflictMerge());
$('#conflictCopy').addEventListener('click', async () => {
  if (!currentDocumentConflict()) return;
  // Keep the comparison open if the picker is cancelled or the write fails.
  await saveDocument(true);
});
$('#documentConflictMerge').addEventListener('input', event => {
  if (state.documentConflict) state.documentConflict.draft = event.target.value;
});
$('#documentConflictDialog').addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.preventDefault(); closeDocumentConflict(); }
  if (event.key === 'Tab') {
    const controls = [...$('#documentConflictDialog').querySelectorAll('button:not(:disabled), textarea')].filter(node => node.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  // Do not let editor/global shortcuts save, switch files, or mutate the buffer.
  event.stopPropagation();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && copiedFormat) {
    clearCopiedFormat();
    showToast(t('formatCleared'));
  }
});
document.querySelectorAll('[data-editor-presentation]').forEach(button => {
  button.addEventListener('mousedown', event => {
    // Normally keep the editor selection. During composition allow the native
    // focus handoff so the IME can finish on its own before reconfiguring.
    if (!editorHasComposition(codeEditor)) event.preventDefault();
  });
  button.addEventListener('click', () => setEditorPresentation(button.dataset.editorPresentation));
  button.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const mode = event.key === 'ArrowLeft' || event.key === 'Home' ? 'live' : 'source';
    const target = button.parentElement.querySelector(`[data-editor-presentation="${mode}"]`);
    if (!target || target.disabled) return;
    event.preventDefault();
    setEditorPresentation(mode, false);
    target.focus({ preventScroll: true });
  });
});

els.exitEditButton.addEventListener('click', () => {
  if (state.editing) toggleEditor(false);
});
els.codeLangMenu.addEventListener('click', event => {
  event.stopPropagation();
  const button = event.target.closest('[data-code-lang]');
  if (!button) return;
  els.codeLangMenu.classList.add('hidden');
  if (insertCodeBlock(button.dataset.codeLang)) focusCodeEditor();
});
els.textColorMenu.addEventListener('click', event => {
  event.stopPropagation();
  const button = event.target.closest('[data-text-color]');
  if (!button) return;
  const color = button.dataset.textColor;
  closeTextColorMenu();
  syncTextColorChoice(color);
  if (!applyTextColor(color)) focusCodeEditor();
});
$('#editorFormatBar').addEventListener('click', event => {
  const button = event.target.closest('[data-format]');
  if (!button) return;
  if (button.dataset.format === 'code-block' || button.dataset.format === 'text-color') event.stopPropagation();
  runFormatCommand(button.dataset.format);
});
$('#swapEditorLayoutButton').addEventListener('click', () => {
  setEditorLayout(state.editorLayout === 'editor-left' ? 'preview-left' : 'editor-left');
});
$('#hideLivePreviewButton').addEventListener('click', () => {
  setEditorLayout('editor-only');
  focusCodeEditor();
});
$('#restoreLivePreviewButton').addEventListener('click', () => {
  setEditorLayout(state.lastSplitLayout === 'editor-left' ? 'editor-left' : 'preview-left');
  focusCodeEditor();
});
const documentTools = createDocumentTools({
  api: window.quilliteMarkdown,
  language: () => state.language,
  context: () => ({ language: state.language, session: state.documentSession, path: state.currentFile?.path || '', resourcePath: state.currentFile?.resourcePath, root: state.root || '', content: state.currentFile ? (state.editing ? editorContent() : state.currentFile.content) : '', dirty: state.dirty, conflict: Boolean(state.documentConflict), saving: state.saving, saveBlocked: state.saveAsRequired }),
  focus: () => $('#moreButton').focus(),
  focusDocument: () => requestAnimationFrame(() => codeEditor?.focus()),
  conflict: () => openDocumentConflict(),
  notifyFailure: () => showToast(t('previewError'), 'error'),
  hasBlockingDialog: () => Boolean(document.querySelector('.dialog-backdrop:not(.hidden), #localVideoChoice[open], #videoInsertDialog[open]')),
  checkAnchors: (content, inspect) => {
    // Use the same sanitised Markdown pipeline and DOM heading order as preview.
    // A detached template does not fetch image URLs or execute document HTML.
    let widths = 0;
    const prepared = prepareFootnotes(replaceDynamicTocMarkers(stripTableWidthMetadata(tableRenderSource(frontmatterRenderSource(content)), () => { widths++; })));
    const template = document.createElement('template');
    template.innerHTML = DOMPurify.sanitize(renderPreparedFootnotes(prepared, marked, t('footnotes')),
    { ADD_ATTR: ['target', 'rel', 'data-md-color'] });
    collectDocumentHeadings(template.content);
    if (inspect) inspect(previewCompatibility(template.content, widths));
    return new Set([...template.content.querySelectorAll('[id]')].map(el => el.id));
  },
  locate: async (path, lineNumber) => {
    if (!sameDocumentPath(state.currentFile?.path, path)) await loadFile(path);
    if (!sameDocumentPath(state.currentFile?.path, path)) return false;
    const session = state.documentSession;
    await toggleEditor(true);
    if (session !== state.documentSession || !state.editing || !codeEditor) return false;
    const line = codeEditor.state.doc.line(Math.max(1, Math.min(lineNumber, codeEditor.state.doc.lines)));
    codeEditor.dispatch({ selection: { anchor: line.from }, effects: EditorView.scrollIntoView(line.from, { y: 'center' }) });
    codeEditor.focus();
    return true;
  },
  create: async content => {
    if (state.saving || newFileRequestInProgress || !maybeDiscardChanges()) return false;
    const request = beginDocumentOpen();
    newFileRequestInProgress = true; updateNewFileButtonState();
    try {
      const doc = await window.quilliteMarkdown.newFile();
      if (!doc?.path || !canApplyDocumentOpen(request)) return false;
      displayDocument(doc);
      const session = state.documentSession;
      await toggleEditor(true);
      if (session !== state.documentSession || !state.editing) return false;
      replaceEditorContent(content, false);
      state.currentFile.content = content;
      state.currentDocumentHasDiagrams = documentHasDiagrams(content);
      renderEditorPreview(content);
      setDirty(true); scheduleRecoverySnapshot();
      return true;
    } finally { newFileRequestInProgress = false; updateNewFileButtonState(); }
  }
});
let defaultAppSettingsOpening = false;
async function openDefaultAppSettings() {
  if (defaultAppSettingsOpening) return false;
  defaultAppSettingsOpening = true;
  try {
    await window.quilliteMarkdown.openDefaultApps();
    showToast(t('defaultAppHint'), 'info', 8000);
    return true;
  } catch {
    showToast(t('defaultAppFailed'), 'warning', 8000);
    return false;
  } finally {
    defaultAppSettingsOpening = false;
  }
}

els.moreMenu.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const submenu = button.dataset.settingsSubmenu;
  if (submenu) {
    event.stopPropagation();
    openSettingsSubmenu(submenu, true);
    return;
  }
  const action = button?.dataset.action;
  const language = button?.dataset.language;
  if (language) void setLanguage(language);
  if (button?.dataset.fontFamily) void setFontFamily(button.dataset.fontFamily);
  if (action === 'zoom-in') setFontScale(state.fontScale + .08);
  if (action === 'zoom-out') setFontScale(state.fontScale - .08);
  if (action === 'zoom-reset') setFontScale(1);
  if (button?.dataset.fontScale === 'auto') enableAutomaticFontScale();
  else if (button?.dataset.fontScale) setFontScale(Number(button.dataset.fontScale));
  if (button?.dataset.docWidth) setDocumentWidth(button.dataset.docWidth);
  if (button?.dataset.editorLayout) setEditorLayout(button.dataset.editorLayout);
  if (button?.dataset.formulaDisplay) setEditorFormulaDisplay(button.dataset.formulaDisplay);
  if (button?.dataset.diagramDisplay) setEditorDiagramDisplay(button.dataset.diagramDisplay);
  if (button.hasAttribute('data-spellcheck-toggle')) setSpellcheckEnabled(!state.spellcheckEnabled);
  if (button.dataset.spellcheckLanguage) setSpellcheckLanguage(button.dataset.spellcheckLanguage);
  if (button.hasAttribute('data-spellcheck-clear')) clearPersonalDictionary();
  if (action === 'default-app') void openDefaultAppSettings();
  if (action === 'document-tools') documentTools.open();
  if (action === 'image-upload-settings') openImageUploadSettings();
  if (action === 'body-typography') openTypographySettings();
  if (action === 'ai-settings') openAISettings();
  if (action === 'feedback') openFeedback();
  if (action === 'check-update') checkForUpdates(true);
  if (action === 'about') openAbout();
  closeMoreMenu();
});
let settingsSubmenuCloseTimer;
els.moreMenu.querySelectorAll('.settings-submenu-group').forEach(group => {
  const trigger = group.querySelector('[data-settings-submenu]');
  const panel = group.querySelector('[data-settings-submenu-panel]');
  if (!trigger || !panel) return;
  group.addEventListener('mouseenter', () => {
    clearTimeout(settingsSubmenuCloseTimer);
    openSettingsSubmenu(trigger.dataset.settingsSubmenu);
  });
  group.addEventListener('mouseleave', () => {
    clearTimeout(settingsSubmenuCloseTimer);
    settingsSubmenuCloseTimer = setTimeout(closeSettingsSubmenus, 120);
  });
  trigger.addEventListener('keydown', event => {
    if (!['ArrowRight', 'Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    openSettingsSubmenu(trigger.dataset.settingsSubmenu, true);
  });
  panel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    closeSettingsSubmenus();
    trigger.focus();
  });
});
els.fontScaleSlider.addEventListener('input', event => setFontScale(Number(event.target.value) / 100, true));
els.fontScaleSlider.addEventListener('change', event => setFontScale(Number(event.target.value) / 100));
const comparison = comparisonReader({
  findDocumentLinkTarget,
  read: path => window.quilliteMarkdown.readDocumentConflict(path),
  primary: () => state.currentFile, samePath: sameDocumentPath, t, warn: message=>showToast(message,'warning'),
  async prepare(doc,current) {
    if(doc.content.length<READER_DEFER_THRESHOLD || isPlainTextFile(doc.path))return null;
    // Keep the old reference visible until the new one is ready to commit.
    // A superseded request never creates DOM, starts image reads or queues highlighting.
    const steps=prepareMarkdownPresentation(null,doc,doc.content,true);
    while(current()) {
      await documentLoadingFrame();
      if(!current())return null;
      const step=steps.next();
      if(step.done)return step.value;
    }
    return null;
  },
  render: (article,doc,reference,presentation) => renderMarkdownTo(article,doc,doc.content,presentation,null,reference),
  release: releaseRenderedResources,
  layout(change, restore = true) {
    const reader = $('.reader-pane'), session = state.documentSession;
    cancelReadingPositionRestore();
    const point = restore && state.currentFile && !state.editing && reader.scrollTop > 0 ? captureReadingPosition(reader,els.content) : null;
    change();
    if (point) cancelReadingPositionRestore = restoreReadingPosition(reader,els.content,point,()=>session===state.documentSession && !state.editing);
    if (state.editing && restore) {
      if (comparison.active()) suspendEditorPreview();
      else renderEditorPreview(editorContent());
      codeEditor?.requestMeasure();
      scheduleFormatToolbarLayout();
    }
    schedulePaneWidthRefresh();
  }
});
els.recentContextMenu.addEventListener('click', async event => {
  event.stopPropagation();
  const button = event.target.closest('[data-recent-action]');
  const encodedPath = els.recentContextMenu.dataset.path;
  if (!button || button.disabled || !encodedPath) return;
  const action = button.dataset.recentAction;
  const filePath = decodeURIComponent(encodedPath);
  closeRecentContextMenu();
  if (action === 'edit') await editRecentDocument(filePath);
  else if (action === 'compare') await comparison.open(filePath);
  else if (action === 'save-as') await saveLibraryDocumentAs(filePath);
  else if (action === 'pin') await setRecentPinnedRecord(filePath, button.dataset.pinState === 'add');
  else if (action === 'favorite') await setFavoriteRecord(filePath, button.dataset.favoriteState === 'add');
  else if (action === 'reveal') await revealFileInFolder(filePath);
  else if (action === 'trash') await trashLocalFile(filePath);
  else if (action === 'remove') {
    if (state.sidebarMode === 'recent' && state.recentSelection.some(path => sameDocumentPath(path, filePath))) await clearSelectedRecentRecords();
    else await removeRecentRecord(filePath);
  }
});
els.editorClipboardMenu.addEventListener('keydown', event => {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const items = [...els.editorClipboardMenu.querySelectorAll('button:not(.hidden):enabled')];
  if (!items.length) return;
  event.preventDefault(); event.stopPropagation();
  const at = items.indexOf(document.activeElement);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
    : (at + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
  items[next].focus();
});
els.editorClipboardMenu.addEventListener('click', event => {
  event.stopPropagation();
  const structure = event.target.closest('[data-table-action]');
  if (structure) {
    const context = editorTableContext;
    closeEditorClipboardMenu();
    if (!structure.disabled) context?.apply(structure.dataset.tableAction);
    return;
  }
  const aiButton = event.target.closest('[data-editor-ai]');
  if (aiButton) {
    const selection = editorClipboardSelection ? { ...editorClipboardSelection } : null;
    void openAIRewrite(selection);
    return;
  }
  const button = event.target.closest('[data-editor-copy]');
  if (!button) return;
  copyEditorSelection(button.dataset.editorCopy);
});

$('#closeAISettings').addEventListener('click', closeAISettings);
$('#cancelAISettings').addEventListener('click', closeAISettings);
els.aiSettingsForm.addEventListener('submit', saveAISettings);
els.aiProvider.addEventListener('change', changeAIProvider);
els.aiModel.addEventListener('change', syncAISelectedModel);
els.applyAIModelMigration.addEventListener('click', applyAIModelMigration);
els.aiCustomModel.addEventListener('input', syncAISelectedModel);
els.aiBaseURL.addEventListener('input', scheduleAIModelDiscovery);
els.aiAPIKey.addEventListener('input', scheduleAIModelDiscovery);
els.refreshAIModels.addEventListener('click', loadAIModels);
els.refreshAICustomModels.addEventListener('click', loadAIModels);
els.setDefaultAIProvider.addEventListener('click', setDefaultAIProvider);
els.editAIAPIKey.addEventListener('click', editAIAPIKey);
els.deleteAIAPIKey.addEventListener('click', deleteAIAPIKey);
$('#testAIConnection').addEventListener('click', testAIConnection);
els.documentHistoryButton.addEventListener('click', openDocumentHistory);

$('#closeAIRewrite').addEventListener('click', closeAIRewrite);
$('#cancelAIRewrite').addEventListener('click', closeAIRewrite);
els.aiResultText.addEventListener('input', () => {
  if (!aiRewriteStreaming) rebuildAIRewriteDiff();
});
$('#generateAIRewrite').addEventListener('click', generateAIRewrite);
$('#replaceWithAIResult').addEventListener('click', replaceWithAIResult);
$('#acceptAllAIDiff').addEventListener('click', () => setAllAIRewriteChanges(true));
$('#rejectAllAIDiff').addEventListener('click', () => setAllAIRewriteChanges(false));
els.aiDiffFilter.addEventListener('change', () => {
  aiDiffRenderLimit = 20;
  renderAIRewriteDiff();
});
els.loadMoreAIDiff.addEventListener('click', () => {
  aiDiffRenderLimit += 20;
  renderAIRewriteDiff();
});
els.aiDiffList.addEventListener('change', event => {
  const checkbox = event.target.closest('[data-ai-diff-index]');
  if (!checkbox) return;
  const change = changedAITextSegments(aiRewriteDiffSegments)[Number(checkbox.dataset.aiDiffIndex)];
  if (!change) return;
  change.accepted = checkbox.checked;
  checkbox.closest('.ai-diff-item')?.classList.toggle('accepted', change.accepted);
  if (els.aiDiffFilter.value === 'all') updateAIRewriteDiffSelection();
  else renderAIRewriteDiff();
});
els.aiDiffList.addEventListener('click', event => {
  const button = event.target.closest('[data-ai-diff-locate]');
  if (!button) return;
  locateAIRewriteChange(Number(button.dataset.aiDiffLocate));
});
for (const list of [els.aiRewritePrivacyList, els.aiReviewPrivacyList, els.documentSummaryPrivacyList]) {
	list.addEventListener('change', event => {
		const checkbox = event.target.closest('[data-ai-privacy-kind]');
		if (!checkbox) return;
		const findings = aiPrivacyFindings(checkbox.dataset.aiPrivacyKind);
    const finding = findings[Number(checkbox.dataset.aiPrivacyIndex)];
    if (!finding) return;
    finding.selected = checkbox.checked;
    refreshAISendPrivacy(checkbox.dataset.aiPrivacyKind);
  });
}
$('#openAISettingsFromRewrite').addEventListener('click', () => {
  els.aiRewriteDialog.classList.add('hidden');
  void openAISettings();
});
$('#closeAIReview').addEventListener('click', closeAIDocumentReview);
$('#cancelAIReview').addEventListener('click', closeAIDocumentReview);
els.runAIReview.addEventListener('click', runAIDocumentReview);
els.rerunAIReview.addEventListener('click', runAIDocumentReview);
els.applyAIReview.addEventListener('click', applySelectedAIReviewSuggestions);
els.selectAllAIReview.addEventListener('click', () => setAllAIReviewSuggestions(true));
els.clearAllAIReview.addEventListener('click', () => setAllAIReviewSuggestions(false));
els.aiReviewSuggestions.addEventListener('change', event => {
  const checkbox = event.target.closest('[data-ai-review-index]');
  if (!checkbox) return;
  const index = Number(checkbox.dataset.aiReviewIndex);
  if (!aiReviewSuggestions[index]) return;
  aiReviewSuggestions[index].selected = checkbox.checked;
  updateAIReviewSelectionUI();
});
$('#openAISettingsFromReview').addEventListener('click', () => {
  resumeAIDocumentReviewAfterSettings = true;
  els.aiReviewDialog.classList.add('hidden');
  void openAISettings();
});
$('#closeDocumentHistory').addEventListener('click', closeDocumentHistory);
$('#cancelDocumentHistory').addEventListener('click', closeDocumentHistory);
els.restoreDocumentHistory.addEventListener('click', restoreSelectedDocumentVersion);
els.documentHistoryList.addEventListener('click', event => {
  const button = event.target.closest('[data-document-version-id]');
  if (button) void selectDocumentVersion(button.dataset.documentVersionId);
});
els.documentHistoryDialog.addEventListener('click', event => {
  if (event.target === els.documentHistoryDialog) closeDocumentHistory();
});
els.spellcheckContextMenu.addEventListener('click', event => {
  event.stopPropagation();
  const suggestion = event.target.closest('[data-spelling-suggestion]');
  if (suggestion) {
    replaceSpellingWithSuggestion(Number(suggestion.dataset.spellingSuggestion));
    return;
  }
  const action = event.target.closest('[data-spelling-action]')?.dataset.spellingAction;
  if (action === 'ignore') ignoreSpellingWord();
  if (action === 'add') addSpellingWordToPersonalDictionary();
});
document.addEventListener('click', () => {
  closeMoreMenu();
  els.codeLangMenu.classList.add('hidden');
  closeAIToolbarMenu();
  closeMoreFormatMenu();
  closeDocumentActionsMenu();
  closeTextColorMenu();
  closeAccentMenu();
  closeRecentContextMenu();
  closeEditorClipboardMenu();
  closeSpellcheckContextMenu();
});
els.fileList.addEventListener('scroll', closeRecentContextMenu, { passive: true });
window.addEventListener('resize', closeRecentContextMenu);
window.addEventListener('resize', closeEditorClipboardMenu);
window.addEventListener('resize', closeSpellcheckContextMenu);
window.addEventListener('resize', closeAIToolbarMenu);
window.addEventListener('resize', scheduleAutomaticFontScaleRefresh);
window.addEventListener('resize', positionMoreMenu);
window.addEventListener('resize', closeSettingsSubmenus);
window.addEventListener('resize', () => {
  if (!els.diagramDialog.classList.contains('hidden') && isCanvasDiagram() && flowchartDesignerState.mode === 'visual') applyFlowchartZoom();
});
$('.reader-pane').addEventListener('scroll', scheduleActiveTocRefresh, { passive: true });
els.content.addEventListener('toggle', event => {
  if (event.target.tagName !== 'DETAILS' || state.editing || !state.currentFile) return;
  trackedTocHeadings = readerFlowHeadings(allReaderTocHeadings, els.content);
  scheduleActiveTocRefresh();
}, true);
$('.reader-pane').addEventListener('wheel', handlePreviewWheelZoom, { passive: false });
// Only user interaction pauses following; programmatic scroll events do not.
for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) {
  $('.editor-preview-scroll').addEventListener(type, () => { state.previewScrollPausedSession = state.documentSession; }, {passive: true});
}
for (const type of ['pointerdown', 'keydown', 'beforeinput', 'compositionend']) {
  els.editor.addEventListener(type, () => {
    state.previewScrollPausedSession = null;
    scrollPreviewToCursor();
  }, {capture: true, passive: true});
}
$('.editor-preview-scroll').addEventListener('wheel', handlePreviewWheelZoom, { passive: false });
$('.editor-preview-scroll').addEventListener('pointermove', showPreviewLocateHint, { passive: true });
$('.editor-preview-scroll').addEventListener('pointerleave', hidePreviewLocateHint);
$('.editor-preview-scroll').addEventListener('scroll', hidePreviewLocateHint, { passive: true });
els.editorPreview.addEventListener('contextmenu', locateEditorFromPreview);
els.editorPreview.addEventListener('dblclick', event => {
  const formula = event.target.closest('.editable-preview-formula');
  if (!formula || !state.editing || !codeEditor) return;
  event.preventDefault();
  const context = previewFormulaContexts.get(formula);
  if (formulaEditIsCurrent(context, { session: state.documentSession, path: state.currentFile?.path, document: codeEditor.state.doc })) openFormulaDialog(context.range);
  else showToast(t('formulaEditStale'), 'warning');
});

document.addEventListener('keydown', event => {
  if (event.defaultPrevented) return;
  if ($('#offlinePicturesDialog').open) {
    if ((event.ctrlKey || event.metaKey) && /^[noespf]$/i.test(event.key)) event.preventDefault();
    return; // Native cancel belongs to the top dialog, not the export center below.
  }
  if ($('#localVideoChoice').open || $('#videoInsertDialog').open) return;
  if (!els.recoveryDialog.classList.contains('hidden')) {
    if (event.key === 'Escape') { event.preventDefault(); void discardRecoverySnapshot(); }
    else if (event.key === 'Tab') {
      const controls = [...els.recoveryDialog.querySelectorAll('button:not(:disabled)')];
      const first = controls[0], last = controls[controls.length - 1];
      if (!els.recoveryDialog.contains(document.activeElement) || (!event.shiftKey && document.activeElement === last)) { event.preventDefault(); first?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    } else if ((event.ctrlKey || event.metaKey) && /^[noespf+=0-]$/i.test(event.key)) event.preventDefault();
    return;
  }
  // Native dialog traps focus; do not route typing/shortcuts to the background document.
  const textBundleDialog = !$('#textBundleResultDialog').classList.contains('hidden') ? $('#textBundleResultDialog') : null;
  if (textBundleDialog) {
    if (event.key === 'Escape') { event.preventDefault(); closeTextBundleResult(); }
    else if (event.key === 'Tab') {
      const controls = [...textBundleDialog.querySelectorAll('button:not(:disabled)')].filter(element => element.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (!textBundleDialog.contains(document.activeElement) || (!event.shiftKey && document.activeElement === last)) { event.preventDefault(); first?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    } else if (event.ctrlKey || event.metaKey) event.preventDefault();
    return;
  }
  if ($('#linkDialog').open || $('#footnoteDialog').open || $('#recentClearDialog').open || $('#picGoCLIEnableDialog').open || $('#documentSaveFormatDialog').open) return;
  if (!els.formulaDialog.classList.contains('hidden')) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') { event.preventDefault(); $('#formulaSearch').focus(); }
    else if (event.key === 'Escape') { event.preventDefault(); closeFormulaDialog(); }
    else if (event.key === 'Tab') {
      const controls = [...els.formulaDialog.querySelectorAll('button, input, textarea, math-field, summary, a[href]')].filter(element => !element.disabled && element.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    } else if ((event.ctrlKey || event.metaKey) && /^[noesp]$/i.test(event.key)) event.preventDefault();
    return;
  }
  if ($('#typographyDialog').contains(document.activeElement)) return;
  const primaryModifier = event.ctrlKey || event.metaKey;
  if (event.key === 'Escape' && cancelPinnedPointerReorder()) event.preventDefault();
  else if (primaryModifier && event.key.toLowerCase() === 'n') { event.preventDefault(); newFile(); }
  else if (primaryModifier && event.shiftKey && event.key.toLowerCase() === 'o') { event.preventDefault(); openFolder(); }
  else if (primaryModifier && event.shiftKey && event.key.toLowerCase() === 's') { event.preventDefault(); saveDocument(true); }
  else if (primaryModifier && event.key.toLowerCase() === 's') { event.preventDefault(); saveDocument(false); }
  else if (primaryModifier && event.key.toLowerCase() === 'e') { event.preventDefault(); toggleEditor(); }
  else if (primaryModifier && event.key.toLowerCase() === 'o') { event.preventDefault(); openFile(); }
  else if (primaryModifier && event.key.toLowerCase() === 'f') { event.preventDefault(); openSearch(); }
  else if (primaryModifier && event.key.toLowerCase() === 'p') { event.preventDefault(); printCurrentDocument(); }
  else if (primaryModifier && (event.key === '+' || event.key === '=')) { event.preventDefault(); setFontScale(state.fontScale + .08); }
  else if (primaryModifier && event.key === '-') { event.preventDefault(); setFontScale(state.fontScale - .08); }
  else if (primaryModifier && event.key === '0') { event.preventDefault(); setFontScale(1); }
  else if (event.key === 'Escape' && state.compactTocOpen) { event.preventDefault(); setCompactTocOpen(false, true); }
  else if (event.key === 'Escape' && !els.spellcheckContextMenu.classList.contains('hidden')) { closeSpellcheckContextMenu(); focusCodeEditor(); }
  else if (event.key === 'Escape' && !els.editorClipboardMenu.classList.contains('hidden')) { closeEditorClipboardMenu(); focusCodeEditor(); }
  else if (event.key === 'Escape' && !els.recentContextMenu.classList.contains('hidden')) closeRecentContextMenu();
  else if (event.key === 'Escape' && !els.aiToolbarMenu.classList.contains('hidden')) closeAIToolbarMenu(true);
  else if (event.key === 'Escape' && !els.textColorMenu.classList.contains('hidden')) { closeTextColorMenu(); focusCodeEditor(); }
  else if (event.key === 'Escape' && !els.codeLangMenu.classList.contains('hidden')) { els.codeLangMenu.classList.add('hidden'); focusCodeEditor(); }
  else if (event.key === 'Escape' && !els.moreFormatMenu.classList.contains('hidden')) closeMoreFormatMenu(true);
  else if (event.key === 'Escape' && !els.accentMenu.classList.contains('hidden')) { closeAccentMenu(); $('#accentButton').focus(); }
  else if (event.key === 'Escape' && !els.documentActionsMenu.classList.contains('hidden')) { closeDocumentActionsMenu(); els.documentActionsMoreButton.focus(); }
  else if (event.key === 'Escape' && !els.diagramDialog.classList.contains('hidden')) {
    if (els.diagramDialog.classList.contains('diagram-fullscreen')) setDiagramFullscreen(false);
    else closeDiagramDialog();
  }
  else if (event.key === 'Escape' && !els.formulaDialog.classList.contains('hidden')) closeFormulaDialog();
  else if (event.key === 'Escape' && !els.tableDialog.classList.contains('hidden')) closeTableDialog();
  else if (event.key === 'Escape' && !els.imageUploadSettingsDialog.classList.contains('hidden')) closeImageUploadSettings();
  else if (event.key === 'Escape' && !els.imageDialog.classList.contains('hidden')) closeImageDialog();
  else if (event.key === 'Escape' && !els.editPermissionDialog.classList.contains('hidden')) closeEditPermissionDialog();
  else if (event.key === 'Escape' && !els.exportCenterDialog.classList.contains('hidden')) closeExportCenter();
  else if (event.key === 'Escape' && !els.pdfTutorialDialog.classList.contains('hidden')) closePDFTutorial();
  else if (event.key === 'Escape' && !els.updateDialog.classList.contains('hidden')) closeUpdate();
  else if (event.key === 'Escape' && !els.documentHistoryDialog.classList.contains('hidden')) closeDocumentHistory();
  else if (event.key === 'Escape' && !els.aiReviewDialog.classList.contains('hidden')) closeAIDocumentReview();
  else if (event.key === 'Escape' && !els.aiRewriteDialog.classList.contains('hidden')) closeAIRewrite();
  else if (event.key === 'Escape' && !els.aiSettingsDialog.classList.contains('hidden')) closeAISettings();
  else if (event.key === 'Escape' && !els.feedbackDialog.classList.contains('hidden')) closeFeedback();
  else if (event.key === 'Escape' && !els.aboutDialog.classList.contains('hidden')) closeAbout();
  else if (event.key === 'Escape' && !els.searchBar.classList.contains('hidden')) closeSearch();
});

const IMAGE_FILE_PATTERN = /\.(png|jpe?g|gif|webp|svg|bmp)$/i;
let dragDepth = 0;
function resetDocumentFileDrag() {
  dragDepth = 0;
  els.dropOverlay.classList.add('hidden');
  $('#pickLocalVideo').classList.remove('dragging');
}
function handleVideoDialogDrop(filePath) {
  if (!$('#videoInsertDialog').open) return false;
  setVideoInsertSource('local');
  if (filePath) void chooseVideoInsertFile(filePath);
  else setVideoLocalError(t('videoDropUnavailable'));
  return true;
}
document.addEventListener('dragenter', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  dragDepth++;
  if ($('#videoInsertDialog').open) $('#pickLocalVideo').classList.add('dragging');
  else els.dropOverlay.classList.remove('hidden');
});
document.addEventListener('dragover', event => { if (isFileDrag(event)) event.preventDefault(); });
document.addEventListener('dragleave', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  if (--dragDepth <= 0) resetDocumentFileDrag();
});
document.addEventListener('dragend', resetDocumentFileDrag);
document.addEventListener('drop', async event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  resetDocumentFileDrag();
  const file = event.dataTransfer.files[0];
  if (!file) return;
  const filePath = window.quilliteMarkdown.pathForFile(file);
  if ($('#videoInsertDialog').open) {
    // Wails may provide the native path through a separate callback instead of File.path.
    if (filePath || !window.runtime?.OnFileDrop) handleVideoDialogDrop(filePath);
    return;
  }
  if ($('#localVideoChoice').open) return;
  if (!filePath) return;
  if (state.editing && LOCAL_VIDEO_FILE_PATTERN.test(filePath)) {
    const dropPosition = codeEditor?.posAtCoords({ x: event.clientX, y: event.clientY });
    if (Number.isInteger(dropPosition)) codeEditor.dispatch({ selection: { anchor: dropPosition } });
    await insertLocalVideo(filePath);
  } else if (state.editing && IMAGE_FILE_PATTERN.test(filePath)) {
    const dropPosition = codeEditor?.posAtCoords({ x: event.clientX, y: event.clientY });
    if (Number.isInteger(dropPosition)) codeEditor.dispatch({ selection: { anchor: dropPosition } });
    await importAndInsertImage(filePath, imageDescriptionFromName(file.name));
  } else if (/\.(md|markdown|mdown|mkd|txt|textpack|textbundle)$/i.test(filePath)) loadFile(filePath);
  else showToast(t('dropUnsupported'), 'warning');
});

window.quilliteMarkdown.onFileDrop(paths => {
  resetDocumentFileDrag();
  const filePath = paths[0];
  if (handleVideoDialogDrop(filePath) || $('#localVideoChoice').open) return;
  if (!filePath) return;
  if (state.editing && LOCAL_VIDEO_FILE_PATTERN.test(filePath)) void insertLocalVideo(filePath);
  else if (state.editing && IMAGE_FILE_PATTERN.test(filePath)) importAndInsertImage(filePath);
  else if (/\.(md|markdown|mdown|mkd|txt|textpack|textbundle)$/i.test(filePath)) loadFile(filePath);
  else showToast(t('dropUnsupported'), 'warning');
}, () => {
  resetDocumentFileDrag();
  if (!handleVideoDialogDrop('')) showToast(t('virtualFileDropUnsupported'), 'warning');
});

const readingTranslation=installReadingTranslation({
  comparison, bridge:window.quilliteMarkdown, t, notify:showToast, configure:()=>openAISettings({required:true}),
  current:()=>!state.editing && state.currentFile ? {...state.currentFile,session:state.documentSession} : null,
  sectionLine:()=>captureReadingPosition($('.reader-pane'),els.content).line || 1,
  selectionSource(range){
    if(!els.content.contains(range.startContainer) || !els.content.contains(range.endContainer))return '';
    const node=range.commonAncestorContainer;
    const parent=node.nodeType===1?node:node.parentElement;
    if(parent.closest('code,pre,svg,math,.math-inline,.math-block,.katex,button,video,audio'))return '';
    const box=document.createElement('div');box.append(range.cloneContents());
    box.querySelectorAll('button,input,textarea,[hidden],svg,video,audio').forEach(el=>el.remove());
    return htmlToMarkdown(box.innerHTML);
  }
});
const readingHistory = readingMemory($('.reader-pane'), els.content, () =>
  !state.editing && !state.dirty ? state.currentFile : null);
state.readingMemory=readingHistory;
const backButton=$('#readingBack'), forwardButton=$('#readingForward');
const navigation=readingTrail(sameDocumentPath,(back,forward)=>{
  const available=!!state.currentFile?.path && !state.dirty && !state.editing &&
    !state.currentFile.draft && !state.currentFile.referenceKind;
  backButton.parentElement.hidden=!available;
  backButton.disabled=!available || !back;
  forwardButton.disabled=!available || !forward;
});
state.navigation=navigation;
new MutationObserver(navigation.refresh).observe(els.documentView,{attributes:true,attributeFilter:['class']});
function navigateReading(back) {
  if (state.saving || state.editing || state.dirty || (back?backButton:forwardButton).disabled) return;
  return navigation.go(back,readingHistory.capture(),async point=>{
    if (!sameDocumentPath(point.path,state.currentFile?.path)) {
      const result=await loadFile(point.path,{destination:point});
      return result==='missing' ? result : !!result?.path;
    }
    const session=state.documentSession;
    cancelReadingPositionRestore();
    globalThis.CSS?.highlights?.delete('library-hit');
    globalThis.CSS?.highlights?.delete('mark-jump');
    cancelReadingPositionRestore=readingHistory.restore(state.currentFile,
      ()=>session===state.documentSession && !state.editing,point);
    return true;
  });
}
backButton.onclick=()=>navigateReading(true);
forwardButton.onclick=()=>navigateReading(false);
document.addEventListener('keydown',event=>{
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing || event.defaultPrevented ||
      !['ArrowLeft','ArrowRight'].includes(event.key) || event.target.closest?.('input,textarea,select,[contenteditable=true]') ||
      document.querySelector('dialog[open],.dialog-backdrop:not(.hidden)') || state.editing || !state.currentFile) return;
  event.preventDefault();
  void navigateReading(event.key==='ArrowLeft');
});
initializeFormatToolbarOverflow();
installReadingAnnotations({
  onMarksChange: () => { if (state.currentFile && !state.editing) renderToc(); },
  beforeJump: () => {
    navigation.visit(readingHistory.capture());
    cancelReadingPositionRestore();
    if (isCompactTocLayout()) setCompactTocOpen(false);
  },
  translate:(range,line)=>readingTranslation.open(range,line),
  root:els.content, toc:els.toc, view:els.documentView, panel:$('#readingMarkIssues'), menu:$('#readingMarkMenu'), t, notify:showToast,
  current:()=>!state.editing && state.currentFile ? {
    path:state.currentFile.path, content:state.currentFile.content, revision:state.currentFile.content===state.savedContent && !state.dirty ? state.currentFile.revision : '', session:state.documentSession,
  } : null,
});
initializePaneResizers();
window.addEventListener('resize', scheduleMacWindowModeSync);
window.addEventListener('focus', () => {
  scheduleMacWindowModeSync();
  refreshCurrentFileFromDisk();
});
window.quilliteMarkdown.onOpenFile(async doc => {
  if (!doc?.path || !maybeDiscardChanges()) return;
  const request = beginDocumentOpen();
  try { await readDocumentForOpen(request, async () => doc, {sidebarMode: 'recent'}); }
  catch (error) {
    if (request.id !== state.documentOpenRequest || request.session !== state.documentSession) return;
    reportSilentError(error, 'document.open-event'); showToast(t('openFailed'), 'error');
  }
});
window.quilliteMarkdown.onConfirmClose(openUnsavedCloseDialog);
initialize();
setInterval(() => {
  if (state.editing && state.dirty && state.currentFile?.path && !state.saving) saveDocument(false, { auto: true, silent: true });
}, 10000);
