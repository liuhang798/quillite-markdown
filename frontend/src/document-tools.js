import { BUILTIN_TEMPLATES, TOOL_LIMITS, checkMarkdown, diagnosticSummary, parseCustomTemplates, renderDocumentTemplate } from './document-tools-core.js';
import { viewerFeature } from './viewer-compatibility.js';
import { documentToolText } from './locales/document-tools.js';
import { workflowText } from './locales/workflow.js';

// Native modal keeps the editor inert and traps focus. Render all document,
// filename and diagnostic data as text, never as HTML.
export function createDocumentTools(host) {
  const dialog = document.createElement('dialog');
  dialog.id = 'documentToolsDialog'; dialog.className = 'document-tools';
  document.body.append(dialog);
  let generation = 0, busy = false, tab = 'check', context;
  // Looking up a label must not copy editorContent() for a large document.
  const locale = () => host.language?.() ?? host.context().language;
  const text = (key, count) => documentToolText(locale(), key, count);
  const node = (tag, value, cls) => { const n = document.createElement(tag); if (value != null) n.textContent = value; if (cls) n.className = cls; return n; };
  const button = (label, fn, primary = false) => { const b = node('button', label, primary ? 'primary' : 'secondary'); b.type = 'button'; b.addEventListener('click', () => run(fn)); return b; };
  let body, status;
  const message = value => { status.textContent = value; };
  const current = () => { const now = host.context(); return now.session === context.session && now.path === context.path; };
  async function run(fn) {
    if (busy) return;
    busy = true; dialog.setAttribute('aria-busy', 'true');
    const pending = text('working'), activeStatus = status;
    message(pending);
    const inputs = [...dialog.querySelectorAll('input,textarea,select')].map(el => [el, el.disabled]);
    inputs.forEach(([el]) => { el.disabled = true; });
    const request = generation;
    try { await fn(); } catch (error) { if (request === generation) message(text('operationIncomplete') + ` (${String(error).match(/[A-Z][A-Z_]{5,}/)?.[0] || 'ERROR'})`); }
    finally {
      // A cancelled confirmation/file picker has no success status and did not write anything.
      if (activeStatus.textContent === pending) activeStatus.textContent = '';
      inputs.forEach(([el, disabled]) => { if (el.isConnected) el.disabled = disabled; }); busy = false; dialog.removeAttribute('aria-busy');
    }
  }
  function close() { if (busy) return; generation++; dialog.close(); host.focus(); }
  async function leaveForDocument(action) {
    // Release the native top layer BEFORE permission/conflict UI can open.
    // Do not reopen it or steal focus if the document action needs user input.
    dialog.close(); generation++;
    try {
      if (await action()) host.focusDocument();
      else if (current() && !host.hasBlockingDialog()) {
        dialog.showModal(); // Cancellation must retain unsaved template fields.
        message(text('inputRetained'));
      }
    }
    catch {
      if (current() && !host.hasBlockingDialog()) {
        dialog.showModal();
        message(text('inputFailed'));
      } else host.notifyFailure();
    }
  }
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('keydown', event => { event.stopPropagation(); if ((event.ctrlKey || event.metaKey) && ['s', 'o', 'n'].includes(event.key.toLowerCase())) event.preventDefault(); });
  const field = (label, input) => { const wrap = node('label', null, 'tools-field'); wrap.append(node('span', label), input); return wrap; };
  const input = (value = '', multiline = false) => { const el = document.createElement(multiline ? 'textarea' : 'input'); if (!multiline) el.type = 'text'; el.value = value; return el; };
  function preview(value, full = false) { const pre = node('pre', !full && value.length > 200000 ? value.slice(0, 200000) + text('previewTruncated') : value, 'tools-preview'); return pre; }
  function show(tabName = tab) {
    tab = tabName; generation++; context = host.context(); dialog.replaceChildren();
    const head = node('header'); head.append(node('h2', text('title')), button(text('close'), () => { busy = false; close(); }));
    const nav = node('nav'); nav.setAttribute('aria-label', text('categories'));
    for (const [key, label] of [['check','tabCheck'], ['search','tabSearch'], ['safety','tabSafety'], ['templates','tabTemplates'], ['diagnostics','tabDiagnostics']]) {
      const b = button(text(label), () => show(key)); b.setAttribute('aria-current', key === tab ? 'page' : 'false'); nav.append(b);
    }
    status = node('p', '', 'tools-status'); status.setAttribute('role', 'status');
    body = node('section', null, 'tools-body'); dialog.append(head, nav, status, body);
    if (!dialog.open) dialog.showModal();
    if (tab === 'check') checkView();
    if (tab === 'search') searchView();
    if (tab === 'safety') safetyView();
    if (tab === 'templates') templateView();
    if (tab === 'diagnostics') diagnosticsView();
  }
  function checkView() {
    body.append(node('p', text('checkHint')));
    body.append(button(text('checkDocument'), async () => {
      list.replaceChildren(); report.replaceChildren();
      context = host.context(); if (!context.path) return message(text('openFirst'));
      const checked = context, request = generation, plainText = /\.txt$/i.test(checked.path);
      let features = [];
      const result = checkMarkdown(checked.content, source => host.checkAnchors(source, plainText ? null : items => { features = items; }));
      const missing = await host.api.checkDocumentAssets(checked.resourcePath || checked.path, result.assets.map(a => a.ref));
      if (request !== generation) return;
      if (!current() || host.context().content !== checked.content) return message(text('documentChanged'));
      for (const asset of result.assets) if (missing.includes(asset.ref)) result.issues.push({ code: 'image', line: asset.line, detail: asset.ref });
      const names = { fence: text('unclosedFence'), heading: text('skippedHeading'), table: text('inconsistentColumns'), anchor: text('missingAnchor'), image: text('missingImage') };
      for (const issue of result.issues) list.append(button(`${issue.line} · ${names[issue.code]} ${issue.detail || ''}`, async () => {
        if (!current() || host.context().content !== context.content) return message(text('textChanged'));
        await leaveForDocument(() => host.locate(context.path, issue.line));
      }));
      message(`${text('issuesCount', result.issues.length)}${result.limited ? text('checkLimited') : ''}`);
      if (!plainText) {
        report.append(node('h3', text('compatibility')));
        if (!features.length) {
          report.append(node('p', text('noExtensions')));
        } else {
          const rows = node('ul');
          for (const { id, count } of features) {
            const feature = viewerFeature(id, checked.language), item = node('li');
            item.append(node('strong', feature.label + ' × ' + count), node('small', feature.hint, 'viewer-hint'));
            rows.append(item);
          }
          report.append(rows, node('p', text('compatibilityHint')));
        }
      }
    }, true));
    const list = node('div', null, 'tools-list'), report = node('section', null, 'tools-compatibility'); body.append(list, report);
  }
  function searchView() {
    let root = context.root || '', plan = null;
    const rootLabel = node('p', root || text('noFolder'));
    const choose = button(text('chooseFolder'), async () => { const f = await host.api.openFolder(); if (f) { root = f.root; rootLabel.textContent = root; invalidate(); } });
    const query = input(), replacement = input(), filter = input(), extension = document.createElement('select');
    for (const [value,label] of [['',text('allTypes')],['.md','Markdown (.md)'],['.txt',text('textType')],['.markdown','.markdown'],['.mdown','.mdown'],['.mkd','.mkd']]) { const o = node('option', label); o.value=value; extension.append(o); }
    query.maxLength = 4096; replacement.maxLength = 65536; filter.maxLength = 1024;
    const form = node('div', null, 'tools-grid'); form.append(field(text('query'), query), field(text('replacement'), replacement), field(text('pathFilter'), filter), field(text('fileType'), extension));
    const list = node('div', null, 'tools-list'), actions = node('div', null, 'tools-actions');
    function invalidate() { plan = null; apply.disabled = true; list.replaceChildren(); message(text('optionsChanged')); }
    const payload = () => ({ root, query: query.value, replacement: replacement.value, filter: filter.value, extension: extension.value, excludePath: host.context().path || '' });
    const apply = button(text('replaceChecked'), async () => {
      if (!plan || !current()) return message(text('sessionChanged'));
      const selected = [...list.querySelectorAll('input[type=checkbox]:checked')].map(n => n.value);
      if (!selected.length) return message(text('selectFirst'));
      if (!window.confirm(text('replaceConfirm', selected.length))) return;
      const token = plan.token; plan = null; apply.disabled = true;
      const result = await host.api.applyWorkspaceReplace(token, selected);
      list.replaceChildren();
      const names = { saved: text('saved'), conflict: text('conflictSkipped'), failed: text('failedInspection') };
      for (const row of result) list.append(node('p', `${names[row.status]} · ${row.path}`));
      message(text('batchFinished'));
    }, true); apply.disabled = true;
    actions.append(button(text('search'), async () => {
      invalidate(); const r = await host.api.searchWorkspace(payload()); list.replaceChildren();
      for (const match of r.matches) list.append(button(`${match.relativePath}:${match.line}\n${match.text}`, () => leaveForDocument(() => host.locate(match.path, match.line))));
      message(`${text('matchesCount', r.matches.length)} · ${text('scannedCount', r.scanned)} · ${text('skippedCount', r.skipped)}${r.limited ? text('incomplete') : ''}`);
    }), button(text('previewReplace'), async () => {
      invalidate(); context = host.context(); const r = await host.api.previewWorkspaceReplace(payload());
      if (!current()) return;
      plan = r; list.replaceChildren();
      for (const change of r.changes) {
        const item = node('details'), summary = node('summary'), check = input(); check.type = 'checkbox'; check.value = change.path;
        const label = node('label'); label.append(check, document.createTextNode(`${change.relativePath} · ${change.count}`)); summary.append(label);
        const pair = node('div', null, 'tools-grid');
        item.addEventListener('toggle', () => { if (item.open && !pair.childNodes.length) pair.append(field(text('before'), preview(change.before, true)), field(text('after'), preview(change.after, true))); });
        item.append(summary, pair); list.append(item);
      }
      apply.disabled = !r.changes.length;
      message(`${text('availableCount', r.changes.length)} · ${text('skippedCount', r.skipped)}${r.limited ? text('limitReached') : ''}`);
    }), apply);
    for (const el of [query, replacement, filter, extension]) el.addEventListener('input', invalidate);
    body.append(choose, rootLabel, node('p', text('searchHint')), form, actions, list);
  }
  function storageView() {
    const label = key => workflowText[key][locale()] || workflowText[key].en;
    const output = node('div',null,'tools-list');
    const size = n => n < 1048576 ? Math.ceil(n/1024) + ' KiB' : (n/1048576).toFixed(1) + ' MiB';
    body.append(button(label('bundleStorage'), async () => {
      const info = await host.api.inspectBundleStorage();
      if (!info) return message(text('operationIncomplete'));
      const total = node('strong', size(info.used) + ' / ' + size(info.limit) + ' · ' + info.count + ' / ' + info.max);
      const meter = node('progress');
      meter.max = info.limit;
      meter.value = info.used;
      meter.setAttribute('aria-label',label('bundleStorage'));
      output.replaceChildren(total,meter,node('p',label('storageHint')));
      for (const entry of info.workspaces.sort((a,b)=>b.size-a.size)) {
        const row = node('details');
        const path = entry.source || label('unknownWorkspace');
        row.append(node('summary', size(entry.size) + ' · ' + path.split(/[\\/]/).at(-1)),
          node('p', path),node('small',entry.updated));
        output.append(row);
      }
    }),output);
  }
  async function saveBackup(saved) {
    if (saved.bundleSessionId || saved.bundleKind || /\.text(?:pack|bundle)$/i.test(saved.path)) {
      if (!saved.bundleSessionId) throw new Error('BUNDLE_SESSION_INVALID');
      return host.api.saveBundleCopy(saved.path,saved.content,saved.bundleSessionId);
    }
    return host.api.saveConflictCopy(saved.path, saved.content);
  }
  function safetyView() {
    if (context.saveBlocked) body.append(node('p', text('savingBlocked')));
    body.append(node('p', text('documentStatus') + (context.conflict ? text('conflictPending') : context.dirty ? text('unsaved') : text('clean'))));
    body.append(button(text('reviewConflict'), async () => { if (!host.context().conflict) return message(text('noConflict')); dialog.close(); await host.conflict(); }), button(text('openBackups'), () => host.api.showDocumentBackupDirectory()));
    storageView();
    const list = node('div', null, 'tools-list'); body.append(button(text('loadHistory'), async () => {
      context = host.context(); list.replaceChildren();
      const snapshot = await host.api.getRecoveryBackup();
      if (snapshot) {
        const item = node('details'); item.append(node('summary', `${text('recovery')} · ${snapshot.name} · ${snapshot.updatedAt}`), preview(snapshot.content), button(text('saveRecovery'), async () => { const copy = await saveBackup(snapshot); if (copy) message(text('copySaved') + copy.path); })); list.append(item);
      } else list.append(node('p', text('noRecovery')));
      const archives = await host.api.listRecoveryArchives();
      for (const archive of archives) {
        const item = node('details'), content = node('div');
        item.append(node('summary', `${text('preservedDraft')} · ${archive.name} · ${archive.updatedAt}`), content);
        item.addEventListener('toggle', () => { if (item.open && !content.childNodes.length) void run(async () => {
          const saved = await host.api.readRecoveryArchive(archive.id);
          content.append(preview(saved.content), button(text('saveDraft'), async () => {
            const copy = await saveBackup(saved);
            if (copy) message(text('copySaved') + copy.path);
          }));
          message(text('draftLoaded'));
        }); });
        list.append(item);
      }
      message(text('recoveryLoaded'));
      if (!context.path) return;
      const versions = await host.api.listDocumentVersions(context.path);
      for (const version of versions) {
        const item = node('details'), content = node('div'); item.append(node('summary', `${text('history')} · ${version.createdAt} · ${version.size} B`), content);
        item.addEventListener('toggle', () => { if (item.open && !content.childNodes.length) void run(async () => { const v = await host.api.getDocumentVersion(context.path, version.id); content.append(preview(v.content), button(text('saveHistory'), async () => { const copy = await host.api.saveConflictCopy(version.path, v.content); if (copy) message(text('copySaved') + copy.path); })); }); }); list.append(item);
      }
      if (!versions.length) list.append(node('p', text('noHistory')));
    }, true)); body.append(list);
  }
  function templateView() {
    const key = 'quilliteCustomTemplatesV1';
    const custom = parseCustomTemplates(localStorage.getItem(key));
    const choose = document.createElement('select');
    // The localized option is UI. Do not rewrite the suggested title, template body or user-defined names.
    const chineseTitle = locale()?.startsWith('zh');
    const all = [...BUILTIN_TEMPLATES.map(t => ({ ...t, name: chineseTitle ? t.zh : t.en, label: text(t.id) })), ...custom];
    for (let i = 0; i < all.length; i++) { const o = node('option', i < BUILTIN_TEMPLATES.length ? all[i].label : all[i].name); o.value = i; choose.append(o); }
    const name = input(all[0].name), content = input(all[0].content, true); name.maxLength = 80; content.rows = 12; content.maxLength = TOOL_LIMITS.templateBytes;
    choose.addEventListener('change', () => { name.value = all[choose.value].name; content.value = all[choose.value].content; });
    body.append(node('p', text('templateHint')), field(text('template'),choose),field(text('templateName'),name),field(text('templateBody'),content));
    const actions = node('div',null,'tools-actions');
    actions.append(button(text('saveTemplate'), () => {
      if (!name.value.trim() || name.value.length > 80 || custom.length >= TOOL_LIMITS.templates) throw new Error('TEMPLATE_LIMIT');
      renderDocumentTemplate(content.value, name.value);
      custom.push({ id: crypto.randomUUID(), name: name.value.trim(), content: content.value });
      localStorage.setItem(key, JSON.stringify(custom)); show('templates'); message(text('templateSaved'));
    }), button(text('createDocument'), async () => {
      if (!name.value.trim()) return message(text('enterTitle'));
      const markdown = renderDocumentTemplate(content.value, name.value);
      await leaveForDocument(() => host.create(markdown));
    }, true)); body.append(actions);
  }
  function diagnosticsView() {
    const report = diagnosticSummary({ ...host.context(), platform: document.documentElement.dataset.platform });
    body.append(node('p', text('diagnosticsHint')), preview(JSON.stringify(report, null, 2)), button(text('exportReport'), async () => { const path = await host.api.saveDiagnosticReport(report); if (path) message(text('exported') + path); }, true));
  }
  return { open: show };
}
