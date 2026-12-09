import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import {isolateHistory} from '@codemirror/commands';

const source = readFileSync(new URL('../src/renderer.js', import.meta.url), 'utf8');
const saveSource = source.slice(source.indexOf('async function saveDocument('), source.indexOf('function exportPreviewContainer('));
function deferred() {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}
function harness() {
  const write = deferred();
  const state = { documentSession: 1, currentFile: { path: '/a.md', content: 'old' }, editing: true, dirty: true, recentFiles: [] };
  const calls = [];
  const context = vm.createContext({
    state, els: { editorFileName: {}, editorSaveState: {} },
    window: { quilliteMarkdown: { saveFile: () => write.promise, saveAs: () => { calls.push('saveAs'); return write.promise; }, saveDocumentAsFormat: () => { calls.push('saveAs'); return write.promise; } } },
    chooseSaveDocumentFormat: async () => 'markdown',
    documentFormatError: () => '',
    editorContent: () => state.currentFile.content,
    addRecentDocument: () => calls.push('recent'), refreshLibraryAfterReplacement: async () => {},
    syncDocumentAccessControls() {}, syncDocumentIdentity() {}, renderCurrentDocument() {},
    codeEditor: null,
    renderEditorPreview: content => calls.push(['preview', content]), renderFileList() {},
    setDirty: value => { state.dirty = value; }, pathIsInsideRoot: () => false,
    t: key => key, showToast: key => calls.push(key), reportSilentError() {}, console: { error() {} },
    openDocumentConflict: async () => calls.push('conflict'), resetDocumentConflict: () => { state.documentConflict = null; },
    setTimeout: callback => { context.timer = callback; }, clearTimeout() {},
  });
  vm.runInContext(saveSource, context);
  return { write, state, context, calls };
}

test('disk conflicts retain edits and stop automatic overwrites', async () => {
  const { context, state, write, calls } = harness();
  state.currentFile.revision = 'baseline';
  let received;
  context.window.quilliteMarkdown.saveFile = (...args) => { received = args; return write.promise; };
  const saving = context.saveDocument(false, { auto: true });
  write.reject(new Error('DOCUMENT_CONFLICT: external change'));
  await saving;
  assert.deepEqual(received, ['/a.md', 'old', 'baseline']);
  assert.equal(state.currentFile.content, 'old');
  assert.equal(state.dirty, true);
  assert.equal(state.saveAsRequired, true);
  assert.equal(state.saving, false);
  assert.ok(!calls.includes('saveAs'));
  context.window.quilliteMarkdown.saveFile = () => { throw new Error('must not autosave again'); };
  await context.saveDocument(false, { auto: true });
});

test('late save never replaces a new document, including reopening the same path', async () => {
  for (const path of ['/b.md', '/a.md']) {
    const { context, state, write, calls } = harness();
    const saving = context.saveDocument();
    state.documentSession++;
    state.currentFile = { path, content: 'new unsaved document' };
    write.resolve({ path: '/a.md', content: 'old', name: 'a.md' });
    await saving;
    assert.equal(state.currentFile.content, 'new unsaved document');
    assert.equal(state.dirty, true);
    assert.equal(state.saving, false);
    assert.deepEqual(calls, []);
  }
});

test('late save cannot reopen a closed preview or show save-as prompts for another document', async () => {
  for (const fail of [false, true]) {
    const { context, state, write, calls } = harness();
    const saving = context.saveDocument();
    state.documentSession++;
    state.currentFile = null;
    state.dirty = false;
    if (fail) write.reject(new Error('write denied'));
    else write.resolve({ path: '/a.md', content: 'old' });
    await saving;
    assert.equal(state.currentFile, null);
    assert.equal(state.dirty, false);
    assert.equal(state.saveAsRequired, undefined);
    assert.deepEqual(calls, []);
  }
});

test('edits during save remain dirty after leaving edit mode', async () => {
  const { context, state, write } = harness();
  const saving = context.saveDocument();
  state.currentFile.content = 'new text';
  state.editing = false;
  write.resolve({ path: '/a.md', content: 'old', name: 'a.md' });
  await saving;
  assert.equal(state.currentFile.content, 'new text');
  assert.equal(state.savedContent, 'old');
  assert.equal(state.dirty, true);
});

test('a successful unchanged save acknowledges its snapshot', async () => {
  const { context, state, write } = harness();
  const saving = context.saveDocument();
  write.resolve({ path: '/a.md', content: 'old', name: 'a.md' });
  await saving;
  assert.equal(state.savedContent, 'old');
  assert.equal(state.dirty, false);
});

test('saving always re-enables the filename control after the save finishes',async()=>{
 const {context,state,write}=harness();
 let disabled=false;
 context.syncDocumentIdentity=()=>{disabled=Boolean(state.saving);};
 const saving=context.saveDocument(); write.resolve({path:'/a.md',name:'a.md',content:'old'}); await saving;
 assert.equal(disabled,false);
});

test('manual save and autosave write a new draft to its existing path', async () => {
  for (const auto of [false, true]) {
    const { context, state, write, calls } = harness();
    state.currentFile.draft = true;
    state.currentFile.revision = 'baseline';
    let received;
    context.window.quilliteMarkdown.saveFile = (...args) => { received = args; return write.promise; };
    const saving = context.saveDocument(false, { auto });
    assert.equal(calls.includes('saveAs'), false);
    assert.deepEqual(received, ['/a.md', 'old', 'baseline']);
    write.resolve({ path: '/a.md', content: 'old', draft: true, revision: 'saved-revision' });
    await saving;
    assert.equal(state.currentFile.draft, true);
    assert.equal(state.currentFile.content, 'old');
    assert.equal(state.currentFile.path, '/a.md');
    assert.equal(state.currentFile.revision, 'saved-revision');
    assert.equal(state.dirty, false);
  }
});

test('manual save after draft autosave uses the latest content and revision without Save As', async () => {
  for (const changed of [false, true]) {
    const { context, state, calls } = harness();
    state.currentFile.draft = true;
    state.currentFile.revision = 'initial';
    context.window.quilliteMarkdown.saveAs = async () => { calls.push('saveAs'); return null; };
    const writes = [];
    context.window.quilliteMarkdown.saveFile = async (path, content, revision) => {
      writes.push([path, content, revision]);
      return { path, content, draft: true, revision: `saved-${writes.length}` };
    };
    await context.saveDocument(false, { auto: true });
    if (changed) { state.currentFile.content = 'new input'; state.dirty = true; }
    await context.saveDocument();
    assert.deepEqual(writes, [['/a.md', 'old', 'initial'], ['/a.md', changed ? 'new input' : 'old', 'saved-1']]);
    assert.equal(calls.includes('saveAs'), false);
    assert.equal(state.dirty, false);
  }
});

test('explicit Save As on drafts still opens the chooser and cancel preserves content', async () => {
  const { context, state, write, calls } = harness();
  state.currentFile.draft = true;
  const saving = context.saveDocument(true);
  await new Promise(setImmediate);
  assert.equal(calls.includes('saveAs'), true);
  write.resolve(null);
  await saving;
  assert.equal(state.currentFile.path, '/a.md');
  assert.equal(state.currentFile.content, 'old');
  assert.equal(state.dirty, true);
});

test('cross-directory copy rebases later edits but retains the committed baseline', async () => {
  const { context, state, write } = harness();
  const saving = context.saveDocument(true);
  await new Promise(setImmediate);
  state.currentFile.content = 'old plus later edit';
  write.resolve({ path: '/copy.md', name: 'copy.md', sourceContent: 'old', content: 'rebased old', rebaseContent: text => `rebased ${text}` });
  await saving;
  assert.equal(state.savedContent, 'rebased old');
  assert.equal(state.currentFile.content, 'rebased old plus later edit');
  assert.equal(state.dirty, true);
});

test('library refresh cannot overwrite edits or the next document save status', async () => {
  const { context, state, write } = harness();
  const refresh = deferred();
  context.refreshLibraryAfterReplacement = () => refresh.promise;
  const saving = context.saveDocument(false, { auto: true });
  write.resolve({ path: '/a.md', content: 'old', name: 'a.md' });
  await Promise.resolve();
  await Promise.resolve();
  state.documentSession++;
  state.currentFile = { path: '/b.md', content: 'new' };
  state.dirty = true;
  context.els.editorSaveState.textContent = 'unsaved';
  refresh.resolve();
  await saving;
  assert.equal(state.currentFile.path, '/b.md');
  assert.equal(state.dirty, true);
  assert.equal(context.els.editorSaveState.textContent, 'unsaved');
});

test('delayed auto-saved label stays within its document session', async () => {
  const { context, state, write } = harness();
  const saving = context.saveDocument(false, { auto: true });
  write.resolve({ path: '/a.md', content: 'old', name: 'a.md' });
  await saving;
  assert.equal(context.els.editorSaveState.textContent, 'autoSaved');
  state.documentSession++;
  context.els.editorSaveState.textContent = 'different document';
  context.timer();
  assert.equal(context.els.editorSaveState.textContent, 'different document');
});

test('AI replacement rejects matching text from another document session', () => {
  let applied = false;
  const context = vm.createContext({
    state: { documentSession: 2, editing: true },
    aiRewriteSelection: { documentSession: 1, from: 0, to: 3, markdown: 'old', mode: 'replace' },
    codeEditor: { state: { doc: { sliceString: () => 'old', length: 3 } }, dispatch: () => { applied = true; } },
    els: { aiRewriteStatus: {}, aiResultText: { value: 'new' } }, t: key => key,
  });
  vm.runInContext(source.slice(source.indexOf('function replaceWithAIResult('), source.indexOf('function aiReviewCategoryLabel(')), context);
  context.replaceWithAIResult();
  assert.equal(applied, false);
  assert.equal(context.els.aiRewriteStatus.textContent, 'aiSelectionChanged');
});

test('AI review settings response cannot reopen a stale document or editor', async () => {
  for(const change of ['session','editor','exit'])for(const fail of [false,true]){
    const pending=deferred();const state={documentSession:1,editing:true};
    const context=vm.createContext({state,codeEditor:{},window:{quilliteMarkdown:{getAISettings:()=>pending.promise}}});
    vm.runInContext(source.slice(source.indexOf('async function openAIDocumentReview('),source.indexOf('function cancelActiveAIDocumentReview(')),context);
    const opening=context.openAIDocumentReview();
    if(change==='session')state.documentSession++;else if(change==='editor')context.codeEditor={};else state.editing=false;
    if(fail)pending.reject(new Error('Synthetic settings failure'));else pending.resolve({hasApiKey:true});
    // UI dependencies intentionally absent: any stale continuation would throw.
    await opening;
  }
});

test('AI generation inserts its result at the captured cursor position', () => {
  let transaction;
  let closed = false;
  let toast;
  const context = vm.createContext({
    state: { documentSession: 3, editing: true },
    aiRewriteSelection: { documentSession: 3, from: 5, to: 5, markdown: '', mode: 'insert' },
    aiRewriteDiffSegments: [],
    isolateHistory,
    codeEditor: { state: { doc: { sliceString: () => '', length: 10 } }, dispatch: value => { transaction = value; } },
    els: { aiRewriteStatus: {}, aiResultText: { value: 'generated text' } },
    changedAITextSegments: () => [], applyAITextDiff: () => '',
    closeAIRewrite: () => { closed = true; },
    showToast: (...args) => { toast = args; },
    t: key => key,
  });
  vm.runInContext(source.slice(source.indexOf('function replaceWithAIResult('), source.indexOf('function aiReviewCategoryLabel(')), context);
  context.replaceWithAIResult();
  assert.deepEqual(JSON.parse(JSON.stringify(transaction.changes)), { from: 5, to: 5, insert: 'generated text' });
  assert.deepEqual(JSON.parse(JSON.stringify(transaction.selection)), { anchor: 19 });
  assert.equal(transaction.userEvent, 'input.ai');
  assert.equal(transaction.annotations.value, 'full');
  assert.equal(closed, true);
  assert.deepEqual(JSON.parse(JSON.stringify(toast)), ['aiContentInserted', 'success', 3600]);
});

test('each AI toolbar command selects one dedicated workflow without an action picker', async () => {
  const calls = [];
  const context = vm.createContext({
    state: { documentSession: 7, editing: true },
    codeEditor: {
      state: {
        selection: { main: { head: 8 } },
        doc: { sliceString: () => 'context' }
      }
    },
    closeAIToolbarMenu: () => calls.push(['close']),
    openAIDocumentReview: async () => calls.push(['proofread']),
    openAIRewrite: async (...args) => calls.push(['rewrite', ...args]),
    currentAIEditContext: () => ({ documentSession: 7, from: 1, to: 5, markdown: 'text', mode: 'replace' }),
    showToast: (...args) => calls.push(['toast', ...args]),
    focusCodeEditor: () => calls.push(['focus']),
    t: key => key,
  });
  vm.runInContext(source.slice(source.indexOf('async function runAIToolbarAction('), source.indexOf('async function openAIDocumentSummary(')), context);

  await context.runAIToolbarAction('proofread');
  assert.deepEqual(calls.splice(0).map(item => JSON.parse(JSON.stringify(item))), [['close'], ['proofread']]);

  await context.runAIToolbarAction('generate');
  let call = calls.splice(0).map(item => JSON.parse(JSON.stringify(item)));
  assert.equal(call[1][0], 'rewrite');
  assert.deepEqual(call[1][1], { documentSession: 7, from: 8, to: 8, markdown: '', dialogTitleKey: 'aiGenerateDialogTitle', tool: 'generate', mode: 'insert' });
  assert.equal(call[1][2], 'custom');

  await context.runAIToolbarAction('continue');
  call = calls.splice(0).map(item => JSON.parse(JSON.stringify(item)));
  assert.deepEqual(call[1][1], { documentSession: 7, from: 8, to: 8, markdown: '', promptText: 'context', dialogTitleKey: 'aiContinueDialogTitle', tool: 'continue', mode: 'insert' });
  assert.equal(call[1][2], 'custom');
  assert.equal(call[1][3], 'aiContinueInstruction');

  const expected = {
    edit: ['polish', 'aiRewriteTitle'],
    translate: ['translate', 'aiTranslateDialogTitle'],
    concise: ['concise', 'aiConciseDialogTitle'],
    expand: ['expand', 'aiExpandDialogTitle'],
    custom: ['custom', 'aiCustomDialogTitle'],
  };
  for (const [tool, [action, titleKey]] of Object.entries(expected)) {
    await context.runAIToolbarAction(tool);
    call = calls.splice(0).map(item => JSON.parse(JSON.stringify(item)));
    assert.equal(call[1][0], 'rewrite');
    assert.equal(call[1][1].tool, tool);
    assert.equal(call[1][1].dialogTitleKey, titleKey);
    assert.equal(call[1][1].mode, 'replace');
    assert.equal(call[1][2], action);
  }
});

test('selection-based AI tools do not silently become document generators', async () => {
  const calls = [];
  const context = vm.createContext({
    state: { documentSession: 2, editing: true },
    codeEditor: { state: { selection: { main: { head: 0 } }, doc: { sliceString: () => '' } } },
    closeAIToolbarMenu() {}, openAIDocumentReview: async () => {}, openAIRewrite: async () => calls.push('rewrite'),
    currentAIEditContext: () => ({ documentSession: 2, from: 0, to: 0, markdown: '', mode: 'insert' }),
    showToast: key => calls.push(key), focusCodeEditor: () => calls.push('focus'), t: key => key,
  });
  vm.runInContext(source.slice(source.indexOf('async function runAIToolbarAction('), source.indexOf('async function openAIDocumentSummary(')), context);
  for (const tool of ['edit', 'translate', 'concise', 'expand', 'custom']) {
    calls.length = 0;
    await context.runAIToolbarAction(tool);
    assert.deepEqual(calls, ['aiNeedSelection', 'focus']);
  }
});

test('saving a reference copy restores editable controls and its visible path', async () => {
  const { context, state, write } = harness();
  state.editing = false;
  state.currentFile.readOnly = true;
  const classes = new Set(['reference-document']);
  context.els.documentView = { classList: { toggle: (name, on) => on ? classes.add(name) : classes.delete(name) } };
  context.els.editButton = {};
  context.els.saveButton = {};
  context.els.editorPackageSaving = {};
  context.els.editorSaveAsButton = {};
  context.els.readerPackageSaving = {};
  context.els.readerSaveAsButtons = [{},{}];
  let renderedPath;
  context.renderCurrentDocument = () => { renderedPath = state.currentFile.path; };
  vm.runInContext(source.slice(source.indexOf('function syncDocumentAccessControls('), source.indexOf('function displayDocument(')), context);
  const saving = context.saveDocument(true);
  write.resolve({ path: '/copy.md', name: 'copy.md', content: 'old' });
  await saving;
  assert.equal(context.els.editButton.disabled, false);
  assert.equal(context.els.saveButton.disabled, false);
  assert.equal(classes.has('reference-document'), false);
  assert.equal(context.els.editorPackageSaving.hidden, true);
  assert.equal(context.els.editorSaveAsButton.disabled, false);
  assert.equal(renderedPath, '/copy.md');
});

test('a late write permission result cannot open a dialog on another document', async () => {
  const permission = deferred();
  let opened = false;
  const context = vm.createContext({
    state: { currentFile: { path: '/a.md' }, editing: false, documentSession: 1 },
    editorModeSwitching: false,
    els: { editButton: {}, editorSaveState: {} },
    window: { quilliteMarkdown: { canEditFile: () => permission.promise } },
    openEditPermissionDialog: () => { opened = true; },
    t: key => key,
  });
  vm.runInContext(source.slice(source.indexOf('async function toggleEditor('), source.indexOf('async function saveDocument(')), context);
  const opening = context.toggleEditor(true);
  context.state.documentSession++;
  context.state.currentFile = { path: '/b.md' };
  permission.resolve(false);
  await opening;
  assert.equal(opened, false);
  assert.equal(context.state.saveAsRequired, undefined);
  assert.equal(context.state.editing, false);
});

test('document opening follows the latest request and rechecks newly typed content', () => {
  let confirmed = 0;
  const context = vm.createContext({
    documentLoading: null,
    state: { documentOpenRequest: 0, documentSession: 1, currentFile: { content: 'original' } },
    maybeDiscardChanges: () => { confirmed++; return false; },
  });
  vm.runInContext(source.slice(source.indexOf('function beginDocumentOpen('), source.indexOf('function syncDocumentAccessControls(')), context);
  const first = context.beginDocumentOpen();
  const second = context.beginDocumentOpen();
  assert.equal(context.canApplyDocumentOpen(first), false);
  assert.equal(context.canApplyDocumentOpen(second), true);
  context.state.currentFile.content = 'new edits';
  assert.equal(context.canApplyDocumentOpen(second), false);
  assert.equal(confirmed, 1);
  context.state.documentSession++;
  assert.equal(context.canApplyDocumentOpen(second), false);
  assert.equal(confirmed, 1);
});
