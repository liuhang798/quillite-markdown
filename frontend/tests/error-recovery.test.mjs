import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { exceedsAIInputLimit } from '../src/ai-input.js';
import { isMissingDocumentError } from '../src/library-state.js';

const source = readFileSync(new URL('../src/renderer.js', import.meta.url), 'utf8');
function load(name, context) {
  const start = source.search(new RegExp(`(?:async )?function ${name}\\(`));
  const rest = source.slice(start);
  const next = rest.slice(1).search(/\n(?:async )?function /);
  vm.runInContext(next < 0 ? rest : rest.slice(0, next + 1), context);
}

test('disk refresh explains access refusal once, resets after recovery and preserves the open file', async () => {
  const doc={path:'notes.md',content:'Original',revision:'first'};
  const notices=[], reports=[];
  const ctx=vm.createContext({state:{documentSession:2,currentFile:doc}, externalRefreshInProgress:false,
    refreshAccessNoticeSession:null,missingCurrentFilePath:'',sameDocumentPath:(a,b)=>a===b,isMissingDocumentError,
    showToast:key=>notices.push(key),reportSilentError:(_err,key)=>reports.push(key),t:key=>key,
    window:{quilliteMarkdown:{}},console:{warn(){}}
  });
  for(const name of ['diagnosticErrorMessage','isExportAccessDeniedError','refreshCurrentFileFromDisk']) load(name,ctx);
  const api=ctx.window.quilliteMarkdown;
  const deny=async()=>{throw Error('DOCUMENT_READ_DENIED: open notes.md: Operation not permitted.');};
  api.readFile=deny;
  await ctx.refreshCurrentFileFromDisk(); await ctx.refreshCurrentFileFromDisk();
  assert.deepEqual(notices,['refreshAccessHint']);assert.deepEqual(reports,[]);
  assert.equal(ctx.state.currentFile,doc);assert.equal(ctx.missingCurrentFilePath,'');
  api.readFile=async()=>({...doc});await ctx.refreshCurrentFileFromDisk();
  api.readFile=deny;await ctx.refreshCurrentFileFromDisk();
  assert.deepEqual(notices,['refreshAccessHint','refreshAccessHint']);
  api.readFile=async()=>{throw Error('unexpected read failure');};await ctx.refreshCurrentFileFromDisk();
  assert.deepEqual(reports,['document.refresh']);
  api.readFile=async()=>{ctx.state.documentSession++;return deny();};await ctx.refreshCurrentFileFromDisk();
  assert.equal(notices.length,2);
  api.readFile=async()=>{ctx.state.documentConflict={};return {...doc,content:'different',revision:'second'};};
  await ctx.refreshCurrentFileFromDisk();
  assert.equal(ctx.state.currentFile,doc);assert.deepEqual(reports,['document.refresh']);
});

test('a successful retry displays the external change and keeps the reading position', async () => {
  let reads=0, rendered=0;
  const reader={scrollTop:123}, doc={path:'a.md',content:'old'};
  const state={currentFile:doc,documentSession:1};
  const ctx=vm.createContext({state,externalRefreshInProgress:false,refreshAccessNoticeSession:null,
    missingCurrentFilePath:'',sameDocumentPath:(a,b)=>a===b,setTimeout:fn=>fn(),$:()=>reader,
    els:{editorFileName:{},searchBar:{classList:{contains:()=>true}}},
    renderCurrentDocument(){rendered++;reader.scrollTop=0;},setDirty:value=>{state.dirty=value;},
    window:{quilliteMarkdown:{async readFile(){
      if(++reads===1) throw 'DOCUMENT_READ_BUSY: locked';
      return {...doc,content:'from disk'};
    }}}
  });
  for(const name of ['diagnosticErrorMessage','refreshCurrentFileFromDisk']) load(name,ctx);
  await ctx.refreshCurrentFileFromDisk();
  assert.deepEqual([reads,rendered,reader.scrollTop],[2,1,123]);
  assert.equal(state.currentFile.content,'from disk'); assert.equal(state.savedContent,'from disk');
  assert.equal(state.dirty,false);
});

test('a busy file gets one delayed retry without overwriting changes or repeating warnings', async () => {
  const doc={path:'a.md',content:'original',revision:'1'};
  const notices=[], reports=[], state={documentSession:1,currentFile:doc};
  let reads=0, delays=0, locked=true, duringWait=()=>{}, duringRetry=()=>{};
  const ctx=vm.createContext({state,externalRefreshInProgress:false,refreshAccessNoticeSession:null,
    missingCurrentFilePath:'',sameDocumentPath:(a,b)=>a===b,t:k=>k,showToast:k=>notices.push(k),
    reportSilentError:(_e,k)=>reports.push(k),console:{warn(){}},
    setTimeout(fn,ms){assert.ok(ms>0); delays++; duringWait(); fn();},
    window:{quilliteMarkdown:{async readFile(){
      reads++;
      if(reads%2===1 || locked) throw Error('DOCUMENT_READ_BUSY: locked');
      duringRetry();
      return {...doc};
    }}}
  });
  for(const name of ['diagnosticErrorMessage','refreshCurrentFileFromDisk']) load(name,ctx);
  const refresh=ctx.refreshCurrentFileFromDisk;
  await refresh(); await refresh();
  assert.deepEqual([reads,delays],[4,2]);
  assert.deepEqual(notices,['refreshBusyHint']); assert.deepEqual(reports,['document.refresh']);
  assert.equal(ctx.missingCurrentFilePath,''); assert.equal(state.currentFile,doc);
  locked=false;
  await refresh();
  assert.equal(reads,6); assert.equal(notices.length,1); assert.equal(ctx.refreshAccessNoticeSession,null);
  duringRetry=()=>{state.currentFile={...doc,content:'new edits'};state.editorRevision=1;};
  await refresh();
  assert.equal(state.currentFile.content,'new edits'); assert.equal(reports.length,1);
  for (const change of [()=>state.documentSession++,()=>state.currentFile.revision++,()=>{state.dirty=true;}]) {
    reads=0; duringWait=change;
    await refresh();
    assert.equal(reads,1); assert.equal(notices.length,1); assert.equal(ctx.externalRefreshInProgress,false);
  }
});

test('update failure distinguishes catalog timeouts from download timeouts and restores controls', async () => {
  const controls={'#applyUpdate':{},'#openUpdatePage':{},'#updateProgress':{classList:{remove(){},add(){}}}};
  const notices=[];
  const ctx=vm.createContext({state:{},applyingUpdate:false,$:id=>controls[id],window:{quilliteMarkdown:{}},
    t:k=>k,showToast:k=>notices.push(k),reportSilentError(){},renderUpdateBanner(){},setUpdateProgress(){},console:{warn(){}}});
  load('startDownloadAndUpdate',ctx);
  for (const [code,key] of [['UPDATE_CATALOG_TIMEOUT','updateCatalogTimedOut'],['UPDATE_DOWNLOAD_TIMEOUT','updateTimedOut']]) {
    ctx.window.quilliteMarkdown.downloadAndApplyUpdate=async()=>{throw Error(code+': context deadline exceeded');};
    await ctx.startDownloadAndUpdate();
    assert.equal(notices.pop(),key); assert.equal(ctx.applyingUpdate,false);
    assert.equal(controls['#applyUpdate'].disabled,false); assert.equal(controls['#openUpdatePage'].disabled,false);
  }
});

test('queued focus refresh collapses to the latest session and never overwrites dirty edits', async () => {
  for (const dirty of [false,true]) {
    let release;
    const reads=[];
    const state={documentSession:1, currentFile:{path:'A',content:'old'}};
    const ctx=vm.createContext({state, missingCurrentFilePath:'', externalRefreshInProgress:false,
      refreshAccessNoticeSession:null, sameDocumentPath:(a,b)=>a===b,
      window:{quilliteMarkdown:{readFile:path=>{
        reads.push(path);
        return path==='A' ? new Promise(resolve=>{release=resolve;}) : Promise.resolve({...state.currentFile});
      }}}});
    load('refreshCurrentFileFromDisk',ctx);
    const first=ctx.refreshCurrentFileFromDisk();
    for (const path of ['B','C','C']) {
      if(state.currentFile.path!==path) {state.documentSession++;state.currentFile={path,content:'current'};}
      await ctx.refreshCurrentFileFromDisk();
    }
    state.dirty=dirty;
    release({path:'A',content:'stale'});
    await first;
    assert.deepEqual(reads,dirty?['A']:['A','C']);
    assert.equal(state.currentFile.content,'current');
  }
});

test('refresh uses read codes even when the filename looks like another error', async () => {
  const path='C:/notes/permission denied - file does not exist.md', notices=[], reports=[];
  const ctx=vm.createContext({state:{documentSession:1,currentFile:{path}},window:{quilliteMarkdown:{}},
    externalRefreshInProgress:false,refreshAccessNoticeSession:null,missingCurrentFilePath:'',
    t:k=>k,sameDocumentPath:(a,b)=>a===b,showToast:k=>notices.push(k),reportSilentError:e=>reports.push(e.message),
    refreshLibraryFileStatuses:async()=>{},console:{warn(){}}});
  for(const name of ['diagnosticErrorMessage','refreshCurrentFileFromDisk']) load(name,ctx);
  for (const [error,notice,missing] of [
    ['DOCUMENT_READ_DENIED: open '+path+': 拒绝访问。','refreshAccessHint',false],
    ['read '+path+': I/O failure',null,false],
    ['DOCUMENT_READ_MISSING: open '+path+': 系统找不到指定的文件。','currentDocumentMissing',true],
  ]) {
    notices.length=0;
    ctx.window.quilliteMarkdown.readFile=async()=>{throw new Error(error);};
    await ctx.refreshCurrentFileFromDisk();
    assert.deepEqual(notices,notice ? [notice] : []);
    assert.equal(ctx.missingCurrentFilePath,missing ? path : '');
  }
  assert.equal(reports.length,1);
  assert.equal(isMissingDocumentError('DOCUMENT_READ_DENIED: '+path),false);
});

test('a completed edit/save invalidates both data and errors from an older refresh', async () => {
  for(const reply of ['old content','DOCUMENT_READ_MISSING:', 'DOCUMENT_READ_DENIED:']) {
    let complete;
    const old={path:'same.md',revision:'old',content:'before'};
    const ctx=vm.createContext({state:{documentSession:1,currentFile:old,editorRevision:1,savedContent:old.content},
      window:{quilliteMarkdown:{readFile:()=>new Promise((resolve,reject)=>{complete=()=>reply==='old content'?resolve(old):reject(reply);})}},
      sameDocumentPath:(a,b)=>a===b,externalRefreshInProgress:false,missingCurrentFilePath:'',refreshAccessNoticeSession:null});
    load('refreshCurrentFileFromDisk',ctx);
    const pending=ctx.refreshCurrentFileFromDisk();
    const saved={...old,content:'after save',revision:'new'};
    Object.assign(ctx.state,{editorRevision:2,currentFile:saved,savedContent:saved.content,dirty:false,saving:false});
    complete();await pending;
    assert.equal(ctx.state.currentFile,saved);assert.equal(ctx.state.savedContent,'after save');
    assert.equal(ctx.missingCurrentFilePath,'');assert.equal(ctx.refreshAccessNoticeSession,null);
  }
});

for (const method of ['exportWordDocument','exportHTMLDocument','exportPDFWithBookmarks']) {
  test(method + ' stops on unreadable local images with recovery guidance', async () => {
    const messages = [];
    const ctx = vm.createContext({state:{currentFile:{path:'document.md',name:'document'},language:'en'},
      window:{quilliteMarkdown:{}}, renderedHTMLForExport:async()=>{throw Error('EXPORT_IMAGE_RESOURCE_FAILED: local image unavailable');},
      pdfEngineFailure:()=>'', showToast:(...args)=>messages.push(args), t:k=>k});
    for (const name of ['diagnosticErrorMessage','isExportFileInUseError','isExportTooLargeError','isExportAccessDeniedError','warnIfLocalExportImageUnavailable',method]) load(name,ctx);
    assert.equal(await ctx[method](),false);
    assert.match(messages[0][0],/image path and permissions/);
    assert.equal(messages[0][1],'warning');
  });
}

test('unfocused preview code copy shows a warning without false success', async () => {
  let click; const messages = [];
  const button = {textContent:'copy', closest:()=>({querySelector:()=>({textContent:'example'})}), addEventListener:(_, cb)=>{click=cb;}};
  const ctx = vm.createContext({state:{language:'en'}, navigator:{clipboard:{writeText:async()=>{throw Error('Document is not focused');}}},
    showToast:m=>messages.push(m), t:k=>k});
  load('bindDocumentActions',ctx);
  ctx.bindDocumentActions({querySelectorAll:s=>s==='.copy-code'?[button]:[]});
  await click();
  assert.match(messages[0], /Focus this window/);
  assert.equal(button.textContent,'copy');
});

test('expected screenshot limits and export permissions are not submitted as software errors', () => {
  const context = vm.createContext({ isMissingDocumentError });
  for (const name of ['diagnosticErrorMessage', 'isExportAccessDeniedError', 'isExpectedOperationalError']) load(name, context);
  for (const [origin, message] of [
    ['document.open', 'DOCUMENT_TOO_LARGE: maximum supported document size is 64 MiB'],
    ['document.export-word', 'rename file.docx: Access is denied.'],
    ['ai.summary', 'AI_INPUT_TOO_LARGE: maximum supported AI input is 2,000,000 characters'],
    ['document.save', 'DOCUMENT_CONFLICT: The file doesn’t exist.']
  ]) assert.equal(context.isExpectedOperationalError(message, origin), true);
  assert.equal(context.isExpectedOperationalError('Maximum call stack size exceeded', 'frontend.promise'), false);
  assert.equal(context.isExpectedOperationalError('AI_EMPTY_REPLY: empty message', 'ai.summary'), false);
});

test('too-large summary is explained before settings, privacy scan or provider access', async () => {
  const toasts = [];
  const context = vm.createContext({
    state: { currentFile: { content: 'a'.repeat(2_000_001) } },
    exceedsAIInputLimit, showToast: (...args) => toasts.push(args), t: key => key,
    window: { quilliteMarkdown: { getAISettings() { throw new Error('must not request settings'); } } }
  });
  load('openAIDocumentSummary', context);
  await context.openAIDocumentSummary();
  assert.equal(toasts[0][0], 'aiInputTooLong');
});

test('Word export access denial shows retry guidance and keeps the export dialog available', async () => {
  const toasts = [];
  const context = vm.createContext({
    state: { currentFile: { path: 'document.md', name: 'document' } },
    renderedHTMLForExport: async () => '<p>content</p>',
    window: { quilliteMarkdown: { exportDOCX: async () => { throw new Error('rename stage destination: Access is denied.'); } } },
    showToast: (...args) => toasts.push(args), t: key => key,
    reportSilentError() { throw new Error('permission denial should be explained locally'); }
  });
  for (const name of ['diagnosticErrorMessage', 'isExportFileInUseError', 'isExportTooLargeError', 'isExportAccessDeniedError', 'exportWordDocument']) load(name, context);
  assert.equal(await context.exportWordDocument(), false);
  assert.equal(toasts[0][0], 'exportAccessDenied');
});

test('failed AI response clears partial stream output and keeps Apply disabled', async () => {
  const generateButton = { disabled: false, dataset: {}, textContent: '' };
  const applyButton = { disabled: true };
  let chunkCallback;
  let completedRequestID;
  const noOp = () => {};
  const context = vm.createContext({
    aiRewriteSelection: { markdown: 'source' }, aiRewriteRequest: 0,
    activeAIRewriteRequestID: '', aiRewriteStreaming: false, aiRewriteStreamCleanup: null,
    aiRewritePrivacyFindings: [], exceedsAIInputLimit,
    aiRewriteRequestText: () => 'source',
    els: { aiRewriteAction: { value: 'polish' }, aiInstruction: { value: 'edit' }, aiTargetLanguage: { value: 'English' },
      aiLengthField: { classList: { contains: () => true } },
      aiCloudConsent: { checked: true }, aiResultText: { value: '', readOnly: false },
      aiRewriteStatus: { textContent: '' } },
    $: id => id === '#generateAIRewrite' ? generateButton : applyButton,
    detectAISensitiveContent: () => [], renderAISendPrivacy: noOp,
    prepareAIContent: text => ({ text, replacements: [] }),
    setAISendPrivacyDisabled: noOp,
    clearAIRewriteDiff: () => { applyButton.disabled = true; },
    restoreAISensitiveContent: text => text, startAIRewriteProgress: noOp,
    stopAIRewriteProgress: noOp, reportSilentError: noOp,
    aiErrorMessage: error => error.message, t: key => key,
    window: { quilliteMarkdown: {
      onAIRewriteChunk: callback => { chunkCallback = callback; return noOp; },
      rewriteWithAI: async input => {
        completedRequestID = input.requestId;
        chunkCallback({ requestId: input.requestId, text: 'partial answer' });
        throw new Error('AI_RESPONSE_INCOMPLETE');
      }
    } }
  });
  load('stopAIRewriteStream', context);
  load('generateAIRewrite', context);
  await context.generateAIRewrite();
  assert.equal(context.els.aiResultText.value, '');
  assert.equal(applyButton.disabled, true);
  assert.equal(generateButton.disabled, false);
  assert.match(context.els.aiRewriteStatus.textContent, /AI_RESPONSE_INCOMPLETE/);
  chunkCallback({ requestId: completedRequestID, text: 'late partial' });
  assert.equal(context.els.aiResultText.value, '');
});
