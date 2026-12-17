import './styles.css';
import { recommendedAIModel } from './ai-model-options.js';
import * as Backend from '../wailsjs/go/main/App.js';
import { documentMediaRanges, rebaseMarkdownImages } from './portable-images.js';
import { directoryFromDocumentPath } from './library-state.js';
import { normalizeBodyTypography, readBodyTypography } from './body-typography.js';
import { guardFileDropResolver } from './safe-file-drop.js';
import { prepareTextPackExport } from './textpack.js';
import {
  Environment,
  EventsOn,
  WindowIsFullscreen,
  WindowMinimise,
  WindowToggleMaximise
} from '../wailsjs/runtime/runtime.js';

const desktopRuntime = Boolean(window.go?.main?.App && window.runtime);
const resolved = value => Promise.resolve(value);
const browserConfirmCloseEvent = 'quillite:confirm-close';
const mockUpdate = new URLSearchParams(window.location.search).has('mockUpdate');
const browserRecoveryKey = 'quilliteDocumentRecovery';
const maskBrowserAIKey = value => value.length > 8 ? `${value.slice(0, 4)}••••••••${value.slice(-4)}` : '••••••••';
const browserAIProviders = {
  deepseek: { baseUrl: 'https://api.deepseek.com', model: recommendedAIModel('deepseek') },
  zhipu: { baseUrl: 'https://open.bigmodel.cn/api/paas/v4', model: recommendedAIModel('zhipu') },
  qwen: { baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: recommendedAIModel('qwen') },
  openai: { baseUrl: 'https://api.openai.com/v1', model: recommendedAIModel('openai') },
  kimi: { baseUrl: 'https://api.moonshot.cn/v1', model: recommendedAIModel('kimi') },
  bailian: { baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: recommendedAIModel('bailian') },
  siliconflow: { baseUrl: 'https://api.siliconflow.cn/v1', model: recommendedAIModel('siliconflow') },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', model: recommendedAIModel('openrouter') },
  custom: { baseUrl: 'http://localhost:11434/v1', model: recommendedAIModel('custom') }
};
const normalizeBrowserAIProvider = provider => Object.hasOwn(browserAIProviders, provider) ? provider : 'deepseek';
const browserAIKeyName = provider => `aiMaskedApiKey:${normalizeBrowserAIProvider(provider)}`;
const browserAIBaseURLName = provider => `aiBaseURL:${normalizeBrowserAIProvider(provider)}`;
const browserAIModelName = provider => `aiModel:${normalizeBrowserAIProvider(provider)}`;
const browserAISettings = provider => {
  provider = normalizeBrowserAIProvider(provider);
  const maskedApiKey = sessionStorage.getItem(browserAIKeyName(provider)) || '';
  const defaultProvider = normalizeBrowserAIProvider(sessionStorage.getItem('activeAIProvider') || 'deepseek');
  const defaultModel = sessionStorage.getItem('activeAIModel') || browserAIProviders[defaultProvider].model;
  const model = sessionStorage.getItem(browserAIModelName(provider)) || (provider === defaultProvider ? defaultModel : browserAIProviders[provider].model);
  const baseUrl = sessionStorage.getItem(browserAIBaseURLName(provider)) || browserAIProviders[provider].baseUrl;
  return { provider, ...browserAIProviders[provider], baseUrl, model, hasApiKey: Boolean(maskedApiKey), maskedApiKey, isDefault: provider === defaultProvider };
};

const browserPlatform = /Mac|iPhone|iPad/.test(navigator.platform) ? 'darwin' : 'browser';
let platform = browserPlatform;
if (desktopRuntime) {
  try {
    platform = (await Environment()).platform || browserPlatform;
  } catch {
    platform = browserPlatform;
  }
}
document.documentElement.dataset.platform = platform;

async function saveDocumentCopy(filePath, content) {
  if (!desktopRuntime) return null;
  const target = await Backend.ChooseDocumentSavePath(filePath);
  if (!target) return null;
  const sourceDirectory = directoryFromDocumentPath(filePath);
  const targetDirectory = directoryFromDocumentPath(target);
  const normalize = path => path.replaceAll('\\', '/').replace(/\/$/, '');
  const windowsPaths = /^[A-Za-z]:|^\\\\/.test(filePath);
  const equal = windowsPaths ? normalize(sourceDirectory).toLowerCase() === normalize(targetDirectory).toLowerCase() : normalize(sourceDirectory) === normalize(targetDirectory);
  const relocated = !equal;
  // A TXT file can contain Markdown-looking text literally. Never interpret or
  // rewrite it, including when the copy is saved in a different directory.
  const transform = text => relocated && !/\.txt$/i.test(filePath) ? rebaseMarkdownImages(text, sourceDirectory) : text;
  const prepared = await transform(content);
  const saved = await Backend.SaveDocumentCopy(filePath, target, prepared);
  if (!saved || saved.content !== prepared) throw new Error('DOCUMENT_CONFLICT: copy receipt mismatch');
  const warnings = [...(saved.exportWarnings || [])];
  if (relocated && !/\.txt$/i.test(filePath) && /<video(?=[\s/>])/i.test(content)) {
    let hasVideo = true;
    try { hasVideo = documentMediaRanges(content).hasVideo; } catch { /* warn conservatively */ }
    if (hasVideo) warnings.push({ code: 'VIDEO_NOT_INCLUDED', reference: '' });
  }
  return { ...saved, sourceContent: content, rebaseContent: transform, ...(warnings.length ? {exportWarnings: warnings} : {}) };
}

async function saveDocumentAsFormat(filePath, content, sessionId = '', format = '') {
  if (!desktopRuntime) return null;
  // Same-format ordinary copies are backups, not portable-package exports.
  // Preserve same-folder bytes (including missing/complex image references),
  // and retain the established reference rebase only for relocated Markdown.
  if (!sessionId && ((format === 'text' && /\.txt$/i.test(filePath))
      || (format === 'markdown' && /\.(?:md|markdown|mdown|mkd)$/i.test(filePath)))) return saveDocumentCopy(filePath, content);
  const prepared = sessionId && ['textbundle', 'textpack'].includes(format)
    ? {content, images: [], warnings: []}
    : prepareTextPackExport(content, format === 'markdown' ? {assetDirectory: `assets/quillite-${crypto.randomUUID()}`} : {});
  if (prepared.warnings.some(warning => warning.code === 'UNSAFE_REFERENCE')) throw new Error('TEXTPACK_CONVERSION_INCOMPLETE: UNSAFE_REFERENCE');
  const saved = await Backend.SaveDocumentAsFormat(filePath, content, sessionId, format, prepared.images, prepared.content);
  if (!saved) return null;
  // Package loading consumes exactly one encoding BOM from ordinary input.
  // Existing package text is already canonical: another leading FEFF there is
  // actual document text and must not be silently removed from the receipt.
  const expectedContent = !sessionId && ['textbundle', 'textpack'].includes(format)
    ? prepared.content.replace(/^\uFEFF/, '') : prepared.content;
  if (saved.content !== expectedContent) {
    const error = new Error('DOCUMENT_COPY_RECEIPT_MISMATCH: copy receipt mismatch');
    error.copyResultPath = saved.path;
    throw error;
  }
  const warnings = [...(saved.exportWarnings || []), ...prepared.warnings];
  // A format conversion also relocates attachments. New edits may reference
  // media created after this snapshot, so never rebase them into a saved copy.
  return { ...saved, sourceContent: content, exportWarnings: warnings,
    rebaseContent: current => {
      if (current !== content) {
        const error = new Error('DOCUMENT_COPY_EDITOR_CHANGED');
        error.copyPath = saved.path;
        throw error;
      }
      return saved.content;
    } };
}

window.quilliteMarkdown = {
  newFile: () => desktopRuntime ? Backend.NewFile() : resolved({ path: 'New document.md', name: 'New document.md', directory: '.', content: '', draft: true }),
  openFile: () => desktopRuntime ? Backend.OpenFile() : resolved(null),
  chooseComparisonDocumentPath: () => desktopRuntime ? Backend.ChooseComparisonDocumentPath() : resolved(''),
  saveBundleDocument: (path, content, revision, sessionId) => desktopRuntime ? Backend.SaveBundleDocument(path, content, revision, sessionId) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  saveBundleCopy: (path, content, sessionId) => desktopRuntime ? Backend.SaveBundleCopy(path, content, sessionId) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  resumeBundleDocument: (path, sessionId, baseRevision) => desktopRuntime ? Backend.ResumeBundleDocument(path, sessionId, baseRevision) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  rebaseBundleDocument: (sessionId, diskSessionId, revision) => desktopRuntime ? Backend.RebaseBundleDocument(sessionId, diskSessionId, revision) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  openFolder: () => desktopRuntime ? Backend.OpenFolder() : resolved(null),
  readFile: filePath => desktopRuntime ? Backend.ReadFile(filePath) : resolved(null),
  readDocumentConflict: filePath => desktopRuntime ? Backend.ReadDocumentConflict(filePath) : resolved(null),
  searchWorkspace: query => desktopRuntime ? Backend.SearchWorkspace(query) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  searchLibraryFiles: async (mode, root, query, paths, request, onBatch) => {
    if (!desktopRuntime) return { paths: [], skipped: paths.length };
    if (!onBatch) return Backend.SearchLibraryFiles(mode, root, query, paths);
    const off = EventsOn('library:search:' + request, onBatch);
    try { return await Backend.SearchLibraryFilesWithProgress(mode, root, query, paths, request); }
    finally { off(); }
  },
  libraryExcerpts: (mode, root, query, paths, expand) => desktopRuntime
    ? Backend.LibraryExcerpts(mode, root, query, paths, expand) : resolved({hits:[],skipped:paths.length}),
  previewWorkspaceReplace: query => desktopRuntime ? Backend.PreviewWorkspaceReplace(query) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  applyWorkspaceReplace: (token, paths) => desktopRuntime ? Backend.ApplyWorkspaceReplace(token, paths) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  checkDocumentAssets: (path, refs) => desktopRuntime ? Backend.CheckDocumentAssets(path, refs) : resolved(refs),
  showDocumentBackupDirectory: () => desktopRuntime ? Backend.ShowDocumentBackupDirectory() : Promise.reject(new Error('DESKTOP_REQUIRED')),
  saveDiagnosticReport: report => desktopRuntime ? Backend.SaveDiagnosticReport(report) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  saveConflictCopy: saveDocumentCopy,
  saveReadingNotes: (path, notes) => desktopRuntime ? Backend.SaveReadingNotes(path, notes) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  openRecentFile: filePath => desktopRuntime ? Backend.OpenRecentFile(filePath) : resolved(null),
  openReferenceDocument: kind => desktopRuntime ? Backend.OpenReferenceDocument(kind) : resolved(null),
  canEditFile: filePath => desktopRuntime ? Backend.CanEditFile(filePath) : resolved(true),
  saveFile: (filePath, content, revision) => desktopRuntime ? Backend.SaveFileWithRevision(filePath, content, revision || '') : resolved(null),
  saveAs: saveDocumentCopy,
  saveDocumentAsFormat,
  renameDocument: (path, name, revision) => desktopRuntime ? Backend.RenameDocument(path, name, revision) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  exportPortableMarkdown: (path, content) => desktopRuntime ? Backend.ExportPortableMarkdown(path, content) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  exportMarkdownWithAssets: (sourcePath, content, sessionId, images) => desktopRuntime ? Backend.ExportMarkdownWithAssets(sourcePath, content, sessionId, images) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  exportTextPack: (sourcePath, content, images) => desktopRuntime ? Backend.ExportTextPack(sourcePath, content, images) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  saveOfflinePicture: (source, session, revision, ref) => desktopRuntime ? Backend.SaveOfflinePicture(source,session,revision,ref) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  exportOfflineTextPack: request => desktopRuntime ? Backend.ExportOfflineTextPack(request) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  cancelOfflinePictures: id => desktopRuntime ? Backend.CancelOfflinePictures(id) : Promise.resolve(),
  onOfflinePictures: fn => desktopRuntime ? EventsOn('offline:pictures',fn) : () => {},
  readPortableImage: (ref, directory) => desktopRuntime ? Backend.ReadPortableImage(ref, directory) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  listDocumentVersions: filePath => desktopRuntime ? Backend.ListDocumentVersions(filePath) : resolved([]),
  getDocumentVersion: (filePath, id) => desktopRuntime ? Backend.GetDocumentVersion(filePath, id) : resolved(null),
  saveRecoverySnapshot: input => {
    if (desktopRuntime) return Backend.SaveRecoverySnapshot(input);
    sessionStorage.setItem(browserRecoveryKey, JSON.stringify({ ...input, updatedAt: new Date().toISOString() }));
    return resolved();
  },
  getRecoverySnapshot: () => {
    if (desktopRuntime) return Backend.GetRecoverySnapshot();
    try { return resolved(JSON.parse(sessionStorage.getItem(browserRecoveryKey) || 'null')); }
    catch { return resolved(null); }
  },
  getRecoveryBackup: () => {
    if (desktopRuntime) return Backend.GetRecoveryBackup();
    try { return resolved(JSON.parse(sessionStorage.getItem(browserRecoveryKey) || 'null')); }
    catch { return resolved(null); }
  },
  getStartupRecoverySnapshot: () => desktopRuntime ? Backend.GetStartupRecoverySnapshot() : window.quilliteMarkdown.getRecoverySnapshot(),
  listRecoveryArchives: () => desktopRuntime ? Backend.ListRecoveryArchives() : resolved([]),
  inspectBundleStorage: () => desktopRuntime ? Backend.InspectBundleStorage() : resolved(null),
  inspectRenameReferences: path => desktopRuntime ? Backend.InspectRenameReferences(path) : resolved(null),
  readRecoveryArchive: id => desktopRuntime ? Backend.ReadRecoveryArchive(id) : resolved(null),
  clearRecoverySnapshot: () => {
    if (desktopRuntime) return Backend.ClearRecoverySnapshot();
    sessionStorage.removeItem(browserRecoveryKey);
    return resolved();
  },
  exportDOCX: (filePath, title, renderedHTML) => desktopRuntime ? Backend.ExportDOCX(filePath, title, renderedHTML) : resolved(''),
  exportHTML: (filePath, title, renderedHTML, colorMode, accentColor) => desktopRuntime ? Backend.ExportHTML(filePath, title, renderedHTML, colorMode, accentColor) : resolved(''),
  exportPDF: (filePath, title, renderedHTML, header, footer) => desktopRuntime ? Backend.ExportPDF(filePath, title, renderedHTML, header, footer) : Promise.reject(new Error('PDF_ENGINE_NOT_FOUND')),
  exportPlainHTML: (filePath, title, renderedHTML, header, footer) => desktopRuntime ? Backend.ExportPlainHTML(filePath, title, renderedHTML, header, footer) : resolved(''),
  getExportSettings: () => desktopRuntime ? Backend.GetExportSettings() : resolved({ pandocPath: '', presets: [] }),
  setExportSettings: settings => desktopRuntime ? Backend.SetExportSettings(settings) : resolved(settings),
  detectPandoc: () => desktopRuntime ? Backend.DetectPandoc() : resolved({ available: false, path: '', version: '' }),
  selectPandoc: () => desktopRuntime ? Backend.SelectPandoc() : resolved({ available: false, path: '', version: '' }),
  exportWithPandoc: input => desktopRuntime ? Backend.ExportWithPandoc(input) : resolved(''),
  saveExportImage: (filePath, title, dataURL, format) => desktopRuntime ? Backend.SaveExportImage(filePath, title, dataURL, format) : resolved(''),
  saveExportImageSlices: (filePath, title, format, dataURLs) => desktopRuntime ? Backend.SaveExportImageSlices(filePath, title, format, dataURLs) : resolved(''),
  saveExportImagePages: (filePath, title, format, dataURLs) => desktopRuntime ? Backend.SaveExportImagePages(filePath, title, format, dataURLs) : resolved(dataURLs.map((_, index) => `page-${index + 1}`)),
  selectImage: filePath => desktopRuntime ? Backend.SelectImage(filePath) : resolved(''),
  chooseImageFiles: filePath => desktopRuntime ? Backend.ChooseImageFiles(filePath) : resolved([]),
  selectLocalVideo: documentPath => desktopRuntime ? Backend.SelectLocalVideo(documentPath) : resolved(null),
  describeDroppedLocalVideo: (documentPath, path) => desktopRuntime ? Backend.DescribeDroppedLocalVideo(documentPath, path) : resolved(null),
  copyLocalVideoToAssets: (documentPath, reference) => desktopRuntime ? Backend.CopyLocalVideoToAssets(documentPath, reference) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  beginLocalVideo: (documentPath, reference) => desktopRuntime ? Backend.BeginLocalVideo(documentPath, reference) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  endLocalVideo: url => desktopRuntime ? Backend.EndLocalVideo(url) : resolved(),
  openLocalVideoExternally: (documentPath, reference) => desktopRuntime ? Backend.OpenLocalVideoExternally(documentPath, reference) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  importImage: (filePath, sourcePath) => desktopRuntime ? Backend.ImportImage(filePath, sourcePath) : resolved(sourcePath),
  savePastedImage: (filePath, dataURL) => desktopRuntime ? Backend.SavePastedImage(filePath, dataURL) : resolved(dataURL),
  getImageUploadSettings: () => desktopRuntime ? Backend.GetImageUploadSettings() : resolved({ mode: 'local', serverUrl: 'http://127.0.0.1:36677', hasSecret: false, hasCloudToken: false }),
  setImageUploadSettings: input => desktopRuntime ? Backend.SetImageUploadSettings(input) : resolved({ mode: ['embedded', 'picgo-cloud', 'picgo', 'picgo-cli'].includes(input?.mode) ? input.mode : 'local', cliPath: input?.cliPath || '', serverUrl: input?.serverUrl || 'http://127.0.0.1:36677', hasSecret: Boolean(input?.secret), hasCloudToken: input?.mode === 'picgo-cloud' }),
  savePicGoCLIDraft: input => desktopRuntime ? Backend.SavePicGoCLIDraft(input) : resolved(input),
  testPicGoCLI: path => desktopRuntime ? Backend.TestPicGoCLI(path) : Promise.reject(new Error('PicGo CLI is unavailable in browser preview')),
  loginPicGoCLI: (path, confirmed, operationId, forceNew = false) => desktopRuntime ? Backend.LoginPicGoCLI(path, confirmed, operationId, forceNew) : Promise.reject(new Error('PICGO_CLI_DESKTOP_REQUIRED')),
  cancelPicGoCLILogin: operationId => desktopRuntime ? Backend.CancelPicGoCLILogin(operationId) : resolved(),
  onPicGoCLILoginProgress: callback => desktopRuntime ? EventsOn('picgo-cli:login-progress', callback) : () => {},
  selectPicGoCLIConfig: () => desktopRuntime ? Backend.SelectPicGoCLIConfig() : Promise.reject(new Error('PICGO_CLI_DESKTOP_REQUIRED')),
  testPicGoCLIUpload: (path, config, confirmed, allowHTTP = false, operationId = '') => desktopRuntime ? (operationId ? Backend.TestPicGoCLIUploadWithProgress(path, config, confirmed, allowHTTP, operationId) : Backend.TestPicGoCLIUpload(path, config, confirmed, allowHTTP)) : Promise.reject(new Error('PICGO_CLI_DESKTOP_REQUIRED')),
  preparePicGoCLI: (confirmed, operationId) => desktopRuntime ? Backend.PreparePicGoCLI(confirmed, operationId) : Promise.reject(new Error('PICGO_PREPARE_DESKTOP')),
  onPicGoPrepareProgress: callback => desktopRuntime ? EventsOn('picgo-cli:prepare-progress', callback) : () => {},
  uploadImageToPicGoCLI: (filePath, imagePath, operationId) => desktopRuntime ? Backend.UploadImageToPicGoCLI(filePath, imagePath, operationId) : Promise.reject(new Error('PicGo CLI is unavailable in browser preview')),
  loginPicGoCloud: () => desktopRuntime ? Backend.LoginPicGoCloud() : Promise.reject(new Error('PicGo Cloud sign-in is unavailable in browser preview')),
  logoutPicGoCloud: () => desktopRuntime ? Backend.LogoutPicGoCloud() : resolved({ mode: 'local', serverUrl: 'http://127.0.0.1:36677', hasSecret: false, hasCloudToken: false }),
  testPicGoCloud: () => desktopRuntime ? Backend.TestPicGoCloud() : Promise.reject(new Error('PicGo Cloud is unavailable in browser preview')),
  uploadImageToPicGoCloud: (filePath, imagePath, operationId) => desktopRuntime ? (operationId ? Backend.UploadImageToPicGoCloudWithProgress(filePath, imagePath, operationId) : Backend.UploadImageToPicGoCloud(filePath, imagePath)) : Promise.reject(new Error('PicGo Cloud is unavailable in browser preview')),
  testPicGo: input => desktopRuntime ? Backend.TestPicGo(input) : Promise.reject(new Error('PicGo is unavailable in browser preview')),
  uploadImageToPicGo: (filePath, imagePath, operationId) => desktopRuntime ? (operationId ? Backend.UploadImageToPicGoWithProgress(filePath, imagePath, operationId) : Backend.UploadImageToPicGo(filePath, imagePath)) : Promise.reject(new Error('PicGo is unavailable in browser preview')),
  readImageData: (imagePath, documentDirectory) => desktopRuntime ? Backend.ReadImageData(imagePath, documentDirectory) : resolved(''),
  setDirty: dirty => desktopRuntime ? Backend.SetDirty(dirty) : resolved(),
  listFolder: root => desktopRuntime ? Backend.ListFolder(root) : resolved({ root, files: [] }),
  getPreferences: () => desktopRuntime
    ? Backend.GetPreferences()
    : resolved({ language: localStorage.getItem('language') || 'system', fontFamily: localStorage.getItem('fontFamily') || 'system', bodyTypography: readBodyTypography(localStorage), recentFiles: [], recentFileStatuses: [], pinnedRecentFiles: [], favoriteFiles: [], favoriteFileStatuses: [], explorerRoot: localStorage.getItem('explorerRoot') || '', suppressUpdateUntil: localStorage.getItem('suppressUpdateUntil') || '', usageAnalytics: true }),
  needsLanguageSelection: () => desktopRuntime ? Backend.NeedsLanguageSelection() : resolved(false),
  removeRecent: filePath => desktopRuntime ? Backend.RemoveRecent(filePath) : resolved(),
  trashLibraryFile: (mode, root, path) => desktopRuntime ? Backend.TrashLibraryFile(mode, root, path) : Promise.reject(new Error('DESKTOP_REQUIRED')),
  setRecentPinned: (filePath, pinned) => desktopRuntime ? Backend.SetRecentPinned(filePath, pinned) : resolved(),
  reorderPinnedRecent: filePaths => desktopRuntime ? Backend.ReorderPinnedRecent(filePaths) : resolved(),
  addFavorite: filePath => desktopRuntime ? Backend.AddFavorite(filePath) : resolved(),
  removeFavorite: filePath => desktopRuntime ? Backend.RemoveFavorite(filePath) : resolved(),
  getInitialFile: () => desktopRuntime ? Backend.GetInitialFile() : resolved(null),
  getStartupMode: () => desktopRuntime ? Backend.GetStartupMode() : resolved('preview'),
  dirname: filePath => desktopRuntime ? Backend.Dirname(filePath) : resolved(filePath),
  showInFolder: filePath => desktopRuntime ? Backend.ShowInFolder(filePath) : resolved(),
  openExternal: url => desktopRuntime ? Backend.OpenExternal(url) : window.open(url, '_blank', 'noopener,noreferrer'),
  openDefaultApps: () => desktopRuntime ? Backend.OpenDefaultApps() : resolved(),
  print: () => desktopRuntime ? Backend.Print() : window.print(),
  setTheme: dark => desktopRuntime ? Backend.SetTheme(dark) : resolved(),
  setLanguage: language => desktopRuntime ? Backend.SetLanguage(language) : resolved(),
  setFontFamily: fontFamily => desktopRuntime ? Backend.SetFontFamily(fontFamily) : resolved(fontFamily),
  setBodyTypography: settings => desktopRuntime ? Backend.SetBodyTypography(settings) : resolved(normalizeBodyTypography(settings)),
  setUsageAnalytics: enabled => desktopRuntime ? Backend.SetUsageAnalytics(enabled) : resolved({ usageAnalytics: enabled }),
  getAISettings: () => desktopRuntime ? Backend.GetAISettings() : resolved(browserAISettings(sessionStorage.getItem('activeAIProvider') || 'deepseek')),
  translateReadingParts: request => desktopRuntime ? Backend.TranslateReadingParts(request) : Promise.reject(Error('TRANSLATION_DESKTOP_REQUIRED')),
  cancelReadingTranslation: id => desktopRuntime ? Backend.CancelReadingTranslation(id) : resolved(),
  saveReadingTranslation: (path, content) => desktopRuntime ? Backend.SaveReadingTranslation(path,content) : Promise.reject(Error('TRANSLATION_DESKTOP_REQUIRED')),
  getAIProviderSettings: provider => desktopRuntime ? Backend.GetAIProviderSettings(provider) : resolved(browserAISettings(provider)),
  setAISettings: input => {
    if (desktopRuntime) return Backend.SetAISettings(input);
    const provider = normalizeBrowserAIProvider(input?.provider);
    const keyName = browserAIKeyName(provider);
    if (input?.clearApiKey) sessionStorage.removeItem(keyName);
    else if (input?.apiKey) {
      sessionStorage.setItem(keyName, maskBrowserAIKey(input.apiKey.trim()));
    }
    if (!input?.clearApiKey && (input?.apiKey || sessionStorage.getItem(keyName))) {
      sessionStorage.setItem(browserAIBaseURLName(provider), input?.baseUrl || browserAIProviders[provider].baseUrl);
      sessionStorage.setItem(browserAIModelName(provider), input?.model || browserAIProviders[provider].model);
      sessionStorage.setItem('activeAIProvider', provider);
      sessionStorage.setItem('activeAIModel', input?.model || browserAIProviders[provider].model);
    }
    return resolved(browserAISettings(provider));
  },
  setDefaultAIProvider: (provider, model) => {
    if (desktopRuntime) return Backend.SetDefaultAIProvider(provider, model);
    provider = normalizeBrowserAIProvider(provider);
    if (!sessionStorage.getItem(browserAIKeyName(provider))) return Promise.reject(new Error('Save an API key before making this provider the default.'));
    sessionStorage.setItem('activeAIProvider', provider);
    sessionStorage.setItem('activeAIModel', model || browserAIProviders[provider].model);
    sessionStorage.setItem(browserAIModelName(provider), model || browserAIProviders[provider].model);
    return resolved(browserAISettings(provider));
  },
  listAIModels: provider => desktopRuntime
    ? Backend.ListAIModels(provider)
    : resolved([browserAISettings(provider).model, browserAIProviders[normalizeBrowserAIProvider(provider)].model]),
  discoverAIModels: input => desktopRuntime
    ? Backend.DiscoverAIModels(input)
    : resolved(input?.provider === 'custom'
      ? ['vendor/chat-model', 'vendor/reasoning-model']
      : [browserAISettings(input?.provider).model, browserAIProviders[normalizeBrowserAIProvider(input?.provider)].model].filter(Boolean)),
  diagnoseAIProvider: input => desktopRuntime
    ? Backend.DiagnoseAIProvider(input)
    : resolved({ success: true, models: [input?.model].filter(Boolean), checks: [
      { code: 'endpoint', status: 'success', message: 'The API base URL is valid' },
      { code: 'credential', status: 'success', message: 'An API key is available for this check' },
      { code: 'models', status: 'success', message: 'Loaded compatible text models', durationMs: 12 },
      { code: 'chat', status: 'success', message: 'The selected model completed a chat request', durationMs: 24 }
    ] }),
  testAIProviderConnection: (provider, model) => desktopRuntime ? Backend.TestAIProviderConnection(provider, model) : resolved(),
  testAIConnection: () => desktopRuntime ? Backend.TestAIConnection() : resolved(),
  rewriteWithAI: input => desktopRuntime ? Backend.RewriteWithAI(input) : resolved({ text: input?.text || `# AI generated content\n\n${input?.instruction || ''}`.trim() }),
  reviewDocumentWithAI: input => desktopRuntime
    ? Backend.ReviewDocumentWithAI(input)
    : resolved({ suggestions: input?.text?.includes('重复重复') ? [{ id: 'suggestion-1', category: 'spelling', severity: 'medium', original: '重复重复', replacement: '重复', reason: '删除重复词', occurrence: 1 }] : [] }),
  cancelAIRewrite: () => desktopRuntime ? Backend.CancelAIRewrite() : resolved(),
  cancelAIDocumentReview: () => desktopRuntime ? Backend.CancelAIDocumentReview() : resolved(),
  onAIRewriteChunk: callback => desktopRuntime ? EventsOn('ai:rewrite-chunk', callback) : () => {},
  onAIProgress: callback => desktopRuntime ? EventsOn('ai:progress', callback) : () => {},
  reportErrorLog: (source, message, stack) => desktopRuntime ? Backend.ReportErrorLog(source, message, stack) : resolved(),
  getFeedbackSystemInfo: () => desktopRuntime ? Backend.GetFeedbackSystemInfo() : resolved({ appVersion: '3.5.0', os: browserPlatform === 'darwin' ? 'macos' : 'windows', systemVersion: navigator.userAgent }),
  selectFeedbackImages: () => desktopRuntime ? Backend.SelectFeedbackImages() : resolved([]),
  submitFeedback: input => desktopRuntime ? Backend.SubmitFeedback(input) : resolved(),
  getWindowsInstallSafety: () => desktopRuntime
    ? Backend.GetWindowsInstallSafety()
    : resolved({ applicable: false, safe: true, currentVersion: '3.5.0', downloadUrl: 'https://qm.ssssa.cn/#download' }),
  checkForUpdates: force => desktopRuntime
    ? Backend.CheckForUpdates(force)
    : resolved(mockUpdate
      ? {
          checked: true,
          available: true,
          currentVersion: '3.0.1',
          latestVersion: '3.1.0',
          releaseName: localStorage.getItem('language') === 'en' ? 'Quillite Markdown 3.1.0' : '轻阅 Markdown 3.1.0',
          summaryZh: '支持图表放大查看和文档包编辑，新增不打断操作的顶部更新提示。',
          summaryEn: 'Enlarge charts, edit document bundles, and see updates in a non-intrusive banner.',
          releaseNotes: localStorage.getItem('language') === 'en'
            ? '- Enlarge charts and edit document bundles.\n- Show updates in a non-intrusive banner.'
            : '- 支持图表放大查看和文档包编辑。\n- 新版本在顶部横条提醒，不打断当前操作。',
          updateCount: 2,
          updatesTruncated: false,
          updates: [
            {version: '3.1.0', summaryZh: '支持图表放大查看和文档包编辑，新增不打断操作的顶部更新提示。', summaryEn: 'Enlarge charts, edit document bundles, and see updates in a non-intrusive banner.',
              notesZh: '- 支持图表放大查看和文档包编辑。\n- 新版本在顶部横条提醒，不打断当前操作。', notesEn: '- Enlarge charts and edit document bundles.\n- Show updates in a non-intrusive banner.'},
            {version: '3.0.2', summaryZh: '新增 PicGo CLI 按需上传，优化大文档体验与目录公式。', summaryEn: 'On-demand PicGo CLI uploads, smoother large documents and outline equations.',
              notesZh: '- 新增 PicGo CLI 按需上传及配置验证。\n- 优化大文档加载体验，修复目录公式。', notesEn: '- Added on-demand PicGo CLI uploads and setup verification.\n- Improved large-document loading and outline equations.'}
          ],
          releaseUrl: 'https://qm.ssssa.cn/#download'
        }
      : { checked: true, available: false, currentVersion: '3.5.0', latestVersion: '3.5.0' }),
  snoozeUpdates: days => {
    if (desktopRuntime) return Backend.SnoozeUpdates(days);
    localStorage.setItem('suppressUpdateUntil', new Date(Date.now() + Math.max(1, Math.min(365, days)) * 86400000).toISOString());
    return resolved();
  },
  downloadAndApplyUpdate: () => desktopRuntime ? Backend.DownloadAndApplyUpdate() : resolved(),
  onUpdateProgress: callback => desktopRuntime ? EventsOn('update:progress', callback) : () => {},
  onImageUploadProgress: callback => desktopRuntime ? EventsOn('image-upload:progress', callback) : () => {},
  pathForFile: file => file?.path || '',
  onOpenFile: callback => desktopRuntime ? EventsOn('file:open-from-main', callback) : () => {},
  onConfirmClose: callback => {
    if (desktopRuntime) return EventsOn('document:confirm-close', callback);
    window.addEventListener(browserConfirmCloseEvent, callback);
    return () => window.removeEventListener(browserConfirmCloseEvent, callback);
  },
  onFileDrop: (callback, onUnavailable) => {
    if (window.runtime?.OnFileDrop) {
      guardFileDropResolver(window.runtime, onUnavailable);
      window.runtime.OnFileDrop((_x, _y, paths) => callback(paths || []), false);
    }
  },
  isWindowFullscreen: () => desktopRuntime ? WindowIsFullscreen() : resolved(Boolean(document.fullscreenElement)),
  minimiseWindow: () => desktopRuntime && WindowMinimise(),
  toggleMaximiseWindow: () => desktopRuntime && WindowToggleMaximise(),
  closeWindow: () => desktopRuntime ? Backend.RequestQuit() : window.dispatchEvent(new Event(browserConfirmCloseEvent)),
  discardChangesAndQuit: () => desktopRuntime ? Backend.DiscardChangesAndQuit() : resolved(true)
};

await import('./renderer.js');
