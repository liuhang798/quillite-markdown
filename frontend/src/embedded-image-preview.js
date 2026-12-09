import { Facet, StateEffect, StateField } from '@codemirror/state';
import { Decoration, EditorView, ViewPlugin, WidgetType } from '@codemirror/view';
import { isolateHistory } from '@codemirror/commands';
import { mediaOwnedByInnerEditor, singleLineMedia } from './media-ownership.js';
import { editableProjectionSync } from './editable-owner.js';
import { imageDefinitionsField, imageDefinitionsFor } from './editor-reference-context.js';
import { imageDataDecorations, sourceImageFolding, sourceImagePhrases } from './source-image-folding.js';
import { createImageLoadSession } from './image-load-session.js';
import {afterComposition, transactionComposing} from './editor-composition.js';
import { viewerFeature } from './viewer-compatibility.js';
export { sourceImageFolding, sourceImagePhrases };
import { alignedImageSource, imageAlignment, editorImageItems, editorImageGroups, canJoinImageGroups, imageRowSource, separateImageChanges, alignImageChanges, imageDimensions, imageDimensionStyle, resizeImageChanges } from './image-layout.js';

// Keep the public helpers available to existing regression fixtures.
export { alignedImageSource, imageAlignment };
export const embeddedImageItems = editorImageItems;
export const imagePreviewContext = Facet.define({ combine: values => values[0] || {} });
const displayedSources = new WeakMap();
const displayedSessions = new WeakMap();
const measuredFrameHeights = new WeakMap();
const pendingCaretAnchors = new WeakSet();
const pendingFrameHeight = '--quillite-pending-image-frame-height';

function imageFrameKey(group, image, dimensions) {
  return !group.row && group.images.length === 1 && image.sourceKind === 'local'
    ? JSON.stringify([image.ref, dimensions.width, dimensions.height]) : null;
}

function reserveImageFrame(frame, view, record) {
  const measured = record.layoutKey && measuredFrameHeights.get(record.session)?.get(record.layoutKey);
  if (measured && measured.width === view.contentDOM.clientWidth) {
    frame.style.setProperty(pendingFrameHeight, `${measured.height}px`);
  } else frame.style.removeProperty(pendingFrameHeight);
}

function rememberImageFrame(frame, view, record) {
  if (!record?.layoutKey) return;
  const width = view.contentDOM.clientWidth, height = frame.offsetHeight;
  if (!width || height <= 40) return;
  let measured = measuredFrameHeights.get(record.session);
  if (!measured) measuredFrameHeights.set(record.session, measured = new Map());
  measured.delete(record.layoutKey);
  measured.set(record.layoutKey, { width, height });
  if (measured.size > 128) measured.delete(measured.keys().next().value);
}
const imageSizeHint = viewerFeature('image','en').hint, rowHint = viewerFeature('row','en').hint;
export const imagePreviewPhrases = {
  [imageSizeHint]: viewerFeature('image','zh-CN').hint, [rowHint]: viewerFeature('row','zh-CN').hint,
  'Embedded image': '内嵌图片', 'Local image': '本地图片', 'Online image': '在线图片', 'Image group': '图片组',
  'View image': '查看大图', 'Adjust size':'调整尺寸', '% of cell width':'%（单元格宽度）',
  '$ images': '$ 张图片', 'Show source': '查看源码', 'Hide source': '收起源码',
  'Align left': '左对齐', 'Align center': '居中', 'Align right': '右对齐',
  'L': '左', 'C': '中', 'R': '右',
  'Width': '宽度', 'Height': '高度', 'Auto': '自动', 'Keep ratio': '保持比例',
  'Image size': '尺寸', 'Apply size': '应用尺寸', 'Reset size': '原始尺寸', 'Image controls': '图片操作',
  'Join next image': '与下一张同排', 'Separate images': '拆成单张',
  'Edit image': '操作图片',
  'Enter for image actions; Escape to return to editing': '按 Enter 操作图片；Esc 返回编辑',
  'Only adjacent image-only blocks can join; up to six images per row': '仅可合并相邻的纯图片段落；每排最多 6 张',
  'Loading image…': '图片加载中…',
  'Online image not loaded; use the document preview to allow network access': '网络图片未加载；可在文档预览中允许网络访问',
  'Image could not be displayed; view source to inspect it': '图片无法显示，请展开源码检查'
};
export const toggleImageSource = StateEffect.define();
export const refreshImagePreviews = StateEffect.define();
export const updateImagePreviewDirectory = StateEffect.define();

// A widget can change height outside an editor transaction. Keep a visible
// caret below it at its old screen position, including inside projected editors.
function settleImage(img, status, widget, view, loaded) {
  const doc = img.ownerDocument, selection = doc.getSelection();
  let host = view.dom;
  for (let parent; (parent = host.parentElement?.closest('.cm-editor'));) host = parent;
  const active = doc.activeElement, focus = selection?.focusNode, offset = selection?.focusOffset;
  let caret, before, outer, scroller;
  if (!pendingCaretAnchors.has(host) && active?.matches('.cm-content') && host.contains(active) && focus && active.contains(focus)
      && !widget.contains(focus) && (widget.compareDocumentPosition(focus) & Node.DOCUMENT_POSITION_FOLLOWING)) {
    outer = EditorView.findFromDOM(host);
    scroller = outer.scrollDOM;
    caret = doc.createRange();
    caret.setStart(focus, offset);
    before = caret.getBoundingClientRect();
    const viewport = scroller.getBoundingClientRect();
    // Do not snap back to a caret the user has scrolled away from.
    if (!before.height || before.top < Math.max(0, viewport.top)
        || before.bottom > Math.min(doc.documentElement.clientHeight, viewport.bottom)) before = null;
  }
  img.classList.remove('is-pending');
  const frame = img.parentElement;
  frame.style.removeProperty(pendingFrameHeight);
  img.hidden = !loaded;
  status.hidden = loaded;
  if (loaded) rememberImageFrame(frame, view, displayedSources.get(img));
  else status.textContent = view.state.phrase('Image could not be displayed; view source to inspect it');
  view.requestMeasure();
  if (before) {
    pendingCaretAnchors.add(host);
    const docAtReveal = outer.state.doc;
    // Let CodeMirror take its normal measure/anchor pass first, then apply only
    // the remaining caret displacement. One anchor covers a batch of images.
    outer.requestMeasure();
    const controller = new AbortController();
    const cancel = () => controller.abort();
    for (const name of ['wheel', 'pointerdown', 'keydown']) {
      scroller.addEventListener(name, cancel, {capture: true, passive: true, signal: controller.signal});
    }
    doc.defaultView.requestAnimationFrame(() => {
      pendingCaretAnchors.delete(host);
      const cancelled = controller.signal.aborted;
      controller.abort();
      if (cancelled || outer.destroyed || outer.state.doc !== docAtReveal || !focus.isConnected
          || doc.activeElement !== active || selection.focusNode !== focus || selection.focusOffset !== offset) return;
      const after = caret.getBoundingClientRect();
      const delta = (after.top - before.top) / (outer.scaleY || 1);
      if (after.height && Math.abs(delta) > 1) scroller.scrollTop += delta;
    });
  }
}

// UI-only selection; changing the active image never touches Markdown/history.
function selectImageControls(root, index) {
  const cards = [...root.querySelectorAll('.cm-image-card')];
  index = Math.max(0, Math.min(cards.length - 1, index));
  root.dataset.activeImage = String(index);
  const picker = root.querySelector('.cm-image-picker select');
  if (picker) picker.value = String(index);
  root.querySelectorAll('.cm-image-item-tools').forEach((panel, i) => {
    panel.hidden = i !== index;
    panel.classList.toggle('is-size-open', cards[i].classList.contains('is-size-open'));
    cards[i].classList.toggle('is-active-image', i === index);
  });
  positionImageControls(root);
}

// Switch from the static table projection to the existing cell inspector.
// Verify the whole ordered image list so duplicate URLs and stale/missing
// widgets cannot accidentally resize an adjacent image.
export function revealCellImageSize(view,index,refs){
  const images=[...view.dom.querySelectorAll('.cm-image-frame > img')];
  if(images.length!==refs.length || images.some((img,i)=>displayedSources.get(img)?.ref!==refs[i]))return false;
  const card=images[index]?.closest('.cm-image-card'), root=card?.closest('.cm-embedded-image');
  if(!root)return false;
  const n=[...root.querySelectorAll('.cm-image-card')].indexOf(card);
  selectImageControls(root,n);card.focus({preventScroll:true});
  const panel=root.querySelectorAll('.cm-image-item-tools')[n] || root.querySelector('.cm-image-tools');
  const button=panel?.querySelector('button[data-image-action="size"]');
  if(!button)return false;
  if(!card.classList.contains('is-size-open'))button.click();
  return true;
}

function positionImageControls(root) {
  if (!root.isConnected || !root.classList.contains('is-image-row')) return;
  const toolbar = root.querySelector(':scope > .cm-image-tools');
  if (root.classList.contains('is-source-open')) { toolbar.style.cssText = ''; root.classList.remove('is-tools-offscreen'); return; }
  let host = root.closest('.cm-scroller');
  for (let parent = host?.parentElement?.closest('.cm-scroller'); parent; parent = parent.parentElement?.closest('.cm-scroller')) host = parent;
  const area = host?.getBoundingClientRect(), content = host?.querySelector(':scope > .cm-content')?.getBoundingClientRect(), rect = root.getBoundingClientRect();
  const left = Math.max(8, (area?.left || 0) + 8, (content?.left || 0) + 8), right = Math.min(innerWidth - 8, (area?.right || innerWidth) - 8);
  const top = Math.max(8, (area?.top || 0) + 8), bottom = Math.min(innerHeight - 8, (area?.bottom || innerHeight) - 8);
  root.classList.toggle('is-tools-offscreen', rect.bottom < top || rect.top > bottom || rect.right < left || rect.left > right);
  const width = Math.min(360, Math.max(120, right - left));
  toolbar.style.width = `${width}px`; toolbar.style.maxWidth = 'none';
  toolbar.style.maxHeight = `${Math.max(80, bottom - top)}px`;
  toolbar.style.left = `${Math.max(left, Math.min(rect.left, right - width))}px`;
  const height = toolbar.getBoundingClientRect().height;
  const y = rect.bottom + height <= bottom ? rect.bottom : rect.top - height >= top ? rect.top - height : Math.max(top, Math.min(rect.bottom, bottom - height));
  toolbar.style.top = `${y}px`;
}

// Local paths never become file:// DOM sources. The document-scoped bridge
// resolves them with the existing MIME/size/bookmark protections. At most four
// reads run concurrently, repeated visible references share in-flight reads.
function createSession(state, context = state.facet(imagePreviewContext)) {
  return createImageLoadSession(context);
}

function sameGroup(first, second) {
  return first.from === second.from && first.to === second.to && first.images.length === second.images.length
    && first.images.every((image, index) => image.ref === second.images[index].ref && image.from === second.images[index].from && image.to === second.images[index].to);
}

function applyImageChanges(view, changes) {
  const enclosing = view.state.field(imagePreviewField).items.find(item => item.from <= changes.from && item.to >= changes.to);
  // A child image ends inside a row. Keep the caret after the whole row so a
  // toolbar alignment click does not inadvertently trigger source editing.
  const end = Math.max(changes.to, enclosing?.to || 0);
  const transaction = view.state.update({ changes, annotations: isolateHistory.of('full'), userEvent: 'input.image-layout', selection: { anchor: end + changes.insert.length - (changes.to - changes.from) } });
  const items = editorImageGroups(transaction.newDoc.toString(), imageDefinitionsFor(transaction.state));
  view.dispatch(transaction);
  view.dispatch({ effects: refreshImagePreviews.of({ doc: view.state.doc, items }) });
  // Applying dimensions rebuilds the controls and removes the focused input.
  // Return keyboard shortcuts to the owning editor, including table cells.
  view.focus();
}

class ImageWidget extends WidgetType {
  constructor(item, state, session, next) {
    super(); this.item = item; this.session = session; this.next = next;
    this.labels = Object.fromEntries(Object.keys(imagePreviewPhrases).map(key => [key, state.phrase(key)]));
    this.joinable = canJoinImageGroups(state.doc, item, next, state.facet(singleLineMedia));
  }
  eq(other) {
    return this.session === other.session && sameGroup(this.item, other.item) && this.item.open === other.item.open
      && this.joinable === other.joinable && this.labels['Show source'] === other.labels['Show source']
      && this.item.images.every((image, index) => image.alignment === other.item.images[index].alignment && image.alt === other.item.images[index].alt && image.title === other.item.images[index].title
        && JSON.stringify(imageDimensions(image)) === JSON.stringify(imageDimensions(other.item.images[index])));
  }
  get estimatedHeight() { return this.item.open ? 46 : 280; }
  ignoreEvent() { return true; }
  current(view) {
    const field = view.state.field(imagePreviewField, false);
    if (!field || field.session !== this.session) return null;
    return field.items.find(item => sameGroup(item, this.item)) || null;
  }
  toDOM(view) {
    const root = document.createElement('div'); root.className = 'cm-embedded-image'; root.setAttribute('contenteditable', 'false');
    const toolbar = document.createElement('div'); toolbar.className = 'cm-image-tools'; root.append(toolbar);
    const caption = document.createElement('span'); caption.className = 'cm-image-caption'; toolbar.append(caption);
    for (const action of ['source', 'join', 'split']) { const button = document.createElement('button'); button.type = 'button'; button.dataset.imageAction = action; toolbar.append(button); }
    if (this.item.row) {
      const label = document.createElement('label'); label.className = 'cm-image-picker';
      const text = document.createElement('span'); text.textContent = this.labels['Edit image'];
      const picker = document.createElement('select'); picker.setAttribute('aria-label', this.labels['Edit image']);
      this.item.images.forEach((image, index) => { const option = document.createElement('option'); option.value = String(index); option.textContent = `${index + 1} · ${image.alt || this.labels['Image controls']}`; picker.append(option); });
      picker.onchange = () => selectImageControls(root, Number(picker.value));
      label.append(text, picker); toolbar.append(label);
      toolbar.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        event.preventDefault(); event.stopPropagation();
        const active = Number(root.dataset.activeImage || 0), card = root.querySelectorAll('.cm-image-card')[active];
        card.classList.remove('is-size-open'); selectImageControls(root, active); card.focus({ preventScroll: true });
      });
    }
    const cards = document.createElement('div'); cards.className = 'cm-image-cards'; root.append(cards);
    for (const image of this.item.images) {
      const index = cards.children.length;
      const card = document.createElement('div'); card.className = 'cm-image-card'; cards.append(card);
      card.tabIndex = 0; card.setAttribute('role', 'group');
      if (this.item.row) {
        card.addEventListener('pointerenter', () => { if (!toolbar.contains(document.activeElement)) selectImageControls(root, index); });
        card.addEventListener('focus', () => selectImageControls(root, index));
        card.addEventListener('keydown', event => {
          if (event.target !== card || !['Enter', ' ', 'Escape'].includes(event.key)) return;
          event.preventDefault(); event.stopPropagation();
          if (event.key === 'Escape') view.focus();
          else root.querySelector('.cm-image-picker select').focus({ preventScroll: true });
        });
      }
      card.addEventListener('pointerdown', event => {
        if (!event.target.closest('button, input, select, a')) card.focus({ preventScroll: true });
      });
      const tools = document.createElement('div'); tools.className = 'cm-image-tools cm-image-align-tools'; card.append(tools);
      for (const action of ['view','left', 'center', 'right', 'size']) { const button = document.createElement('button'); button.type = 'button'; button.dataset.imageAction = action; tools.append(button); }
      const sizeTools = document.createElement('div'); sizeTools.className = 'cm-image-size-tools'; card.append(sizeTools);
      const widthLabel = document.createElement('label'); widthLabel.className = 'cm-image-size-field'; sizeTools.append(widthLabel);
      const widthText = document.createElement('span'); widthText.dataset.imageSizeLabel = 'width'; widthLabel.append(widthText);
      const widthInput = document.createElement('input'); widthInput.type = 'number'; widthInput.min = '1'; widthInput.inputMode = 'numeric'; widthInput.dataset.imageSize = 'width'; widthLabel.append(widthInput);
      const widthUnit = document.createElement('select'); widthUnit.dataset.imageSizeUnit = 'width'; widthUnit.setAttribute('aria-label', 'Image width unit');
      for (const unit of ['%', 'px']) { const option = document.createElement('option'); option.value = unit; option.textContent = unit; widthUnit.append(option); }
      widthLabel.append(widthUnit);
      const ratioLabel = document.createElement('label'); ratioLabel.className = 'cm-image-ratio-field'; sizeTools.append(ratioLabel);
      const ratioInput = document.createElement('input'); ratioInput.type = 'checkbox'; ratioInput.dataset.imageKeepRatio = 'true'; ratioLabel.append(ratioInput);
      const ratioText = document.createElement('span'); ratioText.dataset.imageSizeLabel = 'ratio'; ratioLabel.append(ratioText);
      const heightLabel = document.createElement('label'); heightLabel.className = 'cm-image-size-field'; sizeTools.append(heightLabel);
      const heightText = document.createElement('span'); heightText.dataset.imageSizeLabel = 'height'; heightLabel.append(heightText);
      const heightInput = document.createElement('input'); heightInput.type = 'number'; heightInput.min = '1'; heightInput.max = '4096'; heightInput.inputMode = 'numeric'; heightInput.dataset.imageSize = 'height'; heightLabel.append(heightInput);
      const px = document.createElement('span'); px.className = 'cm-image-size-unit'; px.textContent = 'px'; heightLabel.append(px);
      for (const action of ['apply-size', 'reset-size']) { const button = document.createElement('button'); button.type = 'button'; button.dataset.imageSizeAction = action; sizeTools.append(button); }
      const note = document.createElement('small'); note.className = 'viewer-hint'; note.textContent = this.labels[imageSizeHint]; sizeTools.append(note);
      // Single-image actions share one wrapping overlay. Independent left/right
      // overlays can cover each other in a narrow split editor and trigger the
      // wrong action. Groups expose one selected image's panel in that overlay.
      if (!this.item.row) { toolbar.append(tools, sizeTools); }
      else {
        const panel = document.createElement('div'); panel.className = 'cm-image-item-tools';
        panel.dataset.imageIndex = String(index); panel.append(tools, sizeTools); toolbar.append(panel);
      }
      const frame = document.createElement('div'); frame.className = 'cm-image-frame'; card.append(frame);
      const img = document.createElement('img'); img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer'; frame.append(img);
      const status = document.createElement('span'); status.className = 'cm-image-error'; frame.append(status);
      img.addEventListener('load', () => {
        if (!img.isConnected || !this.session.active || !img.classList.contains('is-pending')) return;
        settleImage(img, status, root, view, true);
      });
      img.addEventListener('error', () => {
        if (!img.isConnected || !this.session.active || !img.classList.contains('is-pending')) return;
        settleImage(img, status, root, view, false);
      });
    }
    {
      const closeSizes = () => { if (!root.matches(':hover, :focus-within')) { root.querySelectorAll('.cm-image-card').forEach(card => card.classList.remove('is-size-open')); if(this.item.row)selectImageControls(root, Number(root.dataset.activeImage || 0)); } };
      root.addEventListener('mouseleave', closeSizes);
      root.addEventListener('focusout', () => queueMicrotask(closeSizes));
      root.addEventListener('pointerenter', () => positionImageControls(root));
      root.addEventListener('focusin', () => positionImageControls(root));
    }
    this.updateDOM(root, view); return root;
  }
  updateDOM(root, view) {
    // Load/error handlers belong to the DOM's creating session. Recreate on
    // Save As rather than letting stale listeners settle a different session.
    if (displayedSessions.has(root) && displayedSessions.get(root) !== this.session) return false;
    if (displayedSessions.has(root) && root.classList.contains('is-image-row') !== Boolean(this.item.row)) return false;
    displayedSessions.set(root, this.session);
    if (root.querySelectorAll('.cm-image-card').length !== this.item.images.length) return false;
    const group = this.item;
    root.classList.toggle('is-source-open', group.open); root.classList.toggle('is-image-row', group.row);
    const first = group.images[0];
    const label = this.labels[first.sourceKind === 'embedded' ? 'Embedded image' : first.sourceKind === 'remote' ? 'Online image' : 'Local image'];
    const size = first.sourceKind === 'embedded' ? ` · ${Math.ceil((first.ref.length - first.ref.indexOf(',') - 1) * 3 / 4 / 1024)} KiB` : '';
    root.querySelector('.cm-image-caption').textContent = group.row ? `${this.labels['Image group']} · ${view.state.phrase('$ images', group.images.length)}` : `${label}${size}`;
    const toolbar = root.querySelector('.cm-image-tools');
    if (group.row) {
      const picker = toolbar.querySelector('.cm-image-picker select');
      picker.setAttribute('aria-label', this.labels['Edit image']);
      toolbar.querySelector('.cm-image-picker span').textContent = this.labels['Edit image'];
      group.images.forEach((image, index) => { picker.options[index].textContent = `${index + 1} · ${image.alt || this.labels['Image controls']}`; });
    }
    toolbar.querySelectorAll(':scope > button').forEach(button => {
      const action = button.dataset.imageAction;
      button.textContent = this.labels[action === 'source' ? (group.open ? 'Hide source' : 'Show source') : action === 'join' ? 'Join next image' : 'Separate images'];
      button.hidden = (group.open && action !== 'source') || (action === 'split' && !group.row);
      if (action === 'source') button.setAttribute('aria-expanded', String(group.open));
      button.disabled = action === 'join' && !this.joinable;
      if (action === 'join') button.title = this.labels['Only adjacent image-only blocks can join; up to six images per row'] + ' · ' + this.labels[rowHint];
      button.onmousedown = event => event.preventDefault();
      button.onclick = () => {
        const current = this.current(view); if (!current) return;
        if (action === 'source') {
          view.dispatch({ effects: toggleImageSource.of({ from: current.from, to: current.to }), selection: { anchor: current.to } });
          if (!current.open) view.requestMeasure({
            key: root,
            read: () => {
              if (!root.isConnected || !this.current(view)?.open) return 0;
              const button = root.querySelector('[data-image-action="source"]').getBoundingClientRect();
              const viewport = view.scrollDOM.getBoundingClientRect();
              return button.top < viewport.top + 8 || button.bottom > viewport.bottom - 8 ? button.top - viewport.top - 8 : 0;
            },
            write: delta => { if (delta) view.scrollDOM.scrollTop += delta; }
          });
          return;
        }
        const source = view.state.doc.toString();
        if (action === 'split') {
          const changes = separateImageChanges(source, current, view.state.facet(singleLineMedia));
          if (changes) applyImageChanges(view, changes);
        } else {
          const items = view.state.field(imagePreviewField).items, next = items[items.indexOf(current) + 1];
          const singleLine = view.state.facet(singleLineMedia);
          if (!canJoinImageGroups(source, current, next, singleLine)) return;
          const row = imageRowSource(source, [...current.images, ...next.images]);
          applyImageChanges(view, { from: current.from, to: next.to, insert: singleLine ? row.replaceAll('\n', '') : `\n\n${row}\n\n` });
        }
      };
    });
    root.querySelectorAll('.cm-image-card').forEach((card, index) => {
      if (group.open) card.classList.remove('is-size-open');
      const image = group.images[index], frame = card.querySelector('.cm-image-frame'), img = card.querySelector('img'), status = card.querySelector('.cm-image-error');
      const controlRoot = group.row ? toolbar.querySelectorAll('.cm-image-item-tools')[index] : toolbar;
      const dimensions = imageDimensions(image), widthPercent = dimensions.width.endsWith('%');
      card.setAttribute('aria-label', `${image.alt || label} · ${this.labels['Image controls']}`);
      if (group.row) { card.title = this.labels['Enter for image actions; Escape to return to editing']; card.setAttribute('aria-description', card.title); }
      frame.style.justifyContent = { left: 'flex-start', center: 'center', right: 'flex-end' }[image.alignment];
      img.alt = image.alt; img.title = image.title || ''; img.style.width = imageDimensionStyle(dimensions.width); img.style.height = imageDimensionStyle(dimensions.height);
      const previous = displayedSources.get(img);
      const layoutKey = imageFrameKey(group, image, dimensions);
      if (!group.open && (!previous || previous.ref !== image.ref || previous.session !== this.session)) {
        const record = { ref: image.ref, session: this.session, layoutKey }; displayedSources.set(img, record);
        // CodeMirror can briefly remount an offscreen image while editing a
        // long block below it. Keep its last geometry during the fresh read.
        reserveImageFrame(frame, view, record);
        img.classList.add('is-pending');
        img.removeAttribute('src'); img.hidden = false; status.hidden = false; status.textContent = this.labels['Loading image…'];
        const apply = value => {
          if (!img.isConnected || displayedSources.get(img) !== record || !record.session.active || view.state.field(imagePreviewField, false)?.session !== record.session) return;
          img.src = value;
        };
        if (image.sourceKind === 'local') {
          this.session.load(image.ref).then(apply).catch(() => {
            if (!img.isConnected || displayedSources.get(img) !== record || !this.session.active) return;
            settleImage(img, status, root, view, false);
          });
        } else if (image.sourceKind === 'remote' && this.session.context.blockRemoteImages) {
          img.classList.remove('is-pending');
          img.hidden = true; status.hidden = false;
          status.textContent = this.labels['Online image not loaded; use the document preview to allow network access'];
        } else {
          img.src = image.ref.startsWith('//') ? `https:${image.ref}` : image.ref;
        }
      } else if (!group.open && previous.layoutKey !== layoutKey) {
        previous.layoutKey = layoutKey;
        if (img.classList.contains('is-pending')) reserveImageFrame(frame, view, previous);
      }
      controlRoot.querySelectorAll('.cm-image-align-tools button').forEach(button => {
        const action = button.dataset.imageAction, sizeAction = action === 'size';
        if(action==='view'){
          button.textContent=this.labels['View image'];button.title=button.textContent;
          button.hidden=!this.session.context.openImage;
          button.onmousedown=event=>event.preventDefault();
          button.onclick=()=>{if(this.current(view))this.session.context.openImage?.(img,button);};
          return;
        }
        const shortAlignment = { left: 'L', center: 'C', right: 'R' }[action];
        button.textContent = sizeAction ? this.labels['Image size'] : group.row ? this.labels[shortAlignment] : this.labels[`Align ${action}`];
        button.title = `${image.alt || label} · ${button.textContent}`;
        button.setAttribute('aria-pressed', String(sizeAction ? card.classList.contains('is-size-open') : action === image.alignment));
        button.onmousedown = event => event.preventDefault();
        button.onclick = () => {
          if (sizeAction) {
            card.classList.toggle('is-size-open');
            button.setAttribute('aria-pressed', String(card.classList.contains('is-size-open')));
            if (card.classList.contains('is-size-open')) {
              if (group.row) selectImageControls(root, index);
              controlRoot.querySelector('[data-image-size="width"]').focus({ preventScroll: true });
            }
            if (group.row) selectImageControls(root, index);
            return;
          }
          const current = this.current(view); if (!current) return;
          const source = view.state.doc.toString(), changes = alignImageChanges(source, current, index, action);
          if (changes && source.slice(changes.from, changes.to) !== changes.insert) applyImageChanges(view, changes);
        };
      });
      const widthInput = controlRoot.querySelector('[data-image-size="width"]'), widthUnit = controlRoot.querySelector('[data-image-size-unit="width"]');
      const heightInput = controlRoot.querySelector('[data-image-size="height"]'), ratioInput = controlRoot.querySelector('[data-image-keep-ratio]');
      controlRoot.querySelector('[data-image-size-label="width"]').textContent = this.labels.Width;
      controlRoot.querySelector('[data-image-size-label="height"]').textContent = this.labels.Height;
      controlRoot.querySelector('[data-image-size-label="ratio"]').textContent = this.labels['Keep ratio'];
      widthInput.value = dimensions.width.replace('%', ''); widthUnit.value = widthPercent ? '%' : 'px';
      widthInput.max = widthPercent ? '100' : '4096'; widthInput.placeholder = this.labels.Auto;
      heightInput.value = dimensions.height; heightInput.placeholder = this.labels.Auto;
      widthInput.setAttribute('aria-label', this.labels.Width); widthUnit.setAttribute('aria-label', `${this.labels.Width} % / px`);
      if(view.state.facet(singleLineMedia))widthUnit.querySelector('option[value="%"]').textContent=this.labels['% of cell width'];
      heightInput.setAttribute('aria-label', this.labels.Height); ratioInput.setAttribute('aria-label', this.labels['Keep ratio']);
      ratioInput.checked = !dimensions.height; heightInput.disabled = ratioInput.checked;
      widthUnit.onchange = () => { widthInput.max = widthUnit.value === '%' ? '100' : '4096'; if (Number(widthInput.value) > Number(widthInput.max)) widthInput.value = widthInput.max; };
      ratioInput.onchange = () => { heightInput.disabled = ratioInput.checked; if (ratioInput.checked) heightInput.value = ''; };
      controlRoot.querySelectorAll('[data-image-size-action]').forEach(button => {
        const action = button.dataset.imageSizeAction;
        button.textContent = this.labels[action === 'apply-size' ? 'Apply size' : 'Reset size'];
        button.disabled = action === 'reset-size' && !dimensions.width && !dimensions.height;
        button.onmousedown = event => event.preventDefault();
        button.onclick = () => {
          const current = this.current(view); if (!current) return;
          const source = view.state.doc.toString();
          const bounded = (input, maximum) => {
            if (!input.value) return '';
            const value = Math.max(1, Math.min(maximum, Math.round(Number(input.value) || 1)));
            input.value = String(value); return String(value);
          };
          const size = action === 'reset-size' ? { width: '', height: '' } : {
            width: (() => { const value = bounded(widthInput, widthUnit.value === '%' ? 100 : 4096); return value ? `${value}${widthUnit.value === '%' ? '%' : ''}` : ''; })(),
            height: ratioInput.checked ? '' : bounded(heightInput, 4096)
          };
          let changes;
          try { changes = resizeImageChanges(source, current, index, size,view.state.facet(singleLineMedia)); } catch { return; }
          if (changes && source.slice(changes.from, changes.to) !== changes.insert) applyImageChanges(view, changes);
        };
      });
    });
    if (group.row) selectImageControls(root, Number(root.dataset.activeImage || 0));
    return true;
  }
}

function decorate(items, state, session) {
  const decorations = [], atoms = [];
  for (let index = 0; index < items.length; index++) {
    if (mediaOwnedByInnerEditor(state, items[index])) continue;
    const item = items[index], widget = new ImageWidget(item, state, session, items[index + 1]);
    if (item.open) {
      decorations.push(Decoration.widget({ widget, block: true, side: -1 }).range(item.from));
      const folded=imageDataDecorations(state,item.from,item.to);
      decorations.push(...folded);atoms.push(...folded);
    }
    else {
      const replacement = Decoration.replace({ widget, block: true, inclusive: false }).range(item.from, item.to);
      decorations.push(replacement); atoms.push(replacement);
      const next = items[index + 1];
      // Block image widgets already provide the visual line break. Hide only
      // a pure cell separator between two closed previews, never prose/HTML.
      if (state.facet(singleLineMedia) && next && !next.open && !mediaOwnedByInnerEditor(state, next)
        && /^(?:\s*<br\s*\/?\s*>)+\s*$/i.test(state.doc.sliceString(item.to, next.from))) {
        const gap = Decoration.replace({ inclusive: false }).range(item.to, next.from);
        decorations.push(gap); atoms.push(gap);
      }
    }
  }
  return { items, session, decorations: Decoration.set(decorations, true), atoms: Decoration.set(atoms, true) };
}

function retainOpenImageSources(next, previous) {
  const open = new Map(previous.filter(item => item.open).map(item => [item.from, item.to]));
  return next.map(item => ({ ...item, open: open.get(item.from) === item.to }));
}

export const imagePreviewField = StateField.define({
  create(state) { return decorate(editorImageGroups(state.doc.toString(),imageDefinitionsFor(state)), state, createSession(state)); },
  update(value, transaction) {
    if (!transaction.docChanged && !transaction.effects.length && !transaction.selection && !transaction.reconfigured) return value;
    let items = value.items, session = value.session;
    if (transaction.reconfigured) {
      const before=transaction.startState.facet(imagePreviewContext), after=transaction.state.facet(imagePreviewContext);
      // Granting or revoking consent reconfigures the facet, not the document.
      // Replace the old session so mounted widgets cannot keep its network policy.
      if (Boolean(before.blockRemoteImages)!==Boolean(after.blockRemoteImages) || before.directory!==after.directory) {
        session=createSession(transaction.state,{...after,directory:before.directory===after.directory?session.context.directory:after.directory});
      }
    }
    if (transaction.docChanged) {
      const changed = []; transaction.changes.iterChangedRanges((from, to) => changed.push({ from, to }));
      const mapFrom = from => transaction.changes.mapPos(from, 1), mapTo = to => transaction.changes.mapPos(to, -1);
      items = items.filter(item => !changed.some(range => range.from < item.to && range.to > item.from || range.from === range.to && range.from > item.from && range.from < item.to))
        .map(item => ({ ...item, from: mapFrom(item.from), to: mapTo(item.to), images: item.images.map(image => ({ ...image, from: mapFrom(image.from), to: mapTo(image.to) })) }));
      if (transaction.annotation(editableProjectionSync) || transaction.isUserEvent('undo') || transaction.isUserEvent('redo')) items = editorImageGroups(transaction.newDoc.toString(),imageDefinitionsFor(transaction.state));
    }
    for (const effect of transaction.effects) {
      if (effect.is(updateImagePreviewDirectory) && effect.value !== session.context.directory) {
        session = createSession(transaction.state, { ...session.context, directory: effect.value });
        items = editorImageGroups(transaction.newDoc.toString(),imageDefinitionsFor(transaction.state));
      }
      if (effect.is(refreshImagePreviews) && effect.value.doc === transaction.newDoc) items = retainOpenImageSources(effect.value.items, items);
      if (effect.is(toggleImageSource)) items = items.map(item => item.from === effect.value.from && item.to === effect.value.to ? { ...item, open: !item.open } : item);
    }
    if (imageDefinitionsFor(transaction.startState) !== imageDefinitionsFor(transaction.state)) {
      items = retainOpenImageSources(editorImageGroups(transaction.newDoc.toString(),imageDefinitionsFor(transaction.state)), items);
    }
    if (transaction.selection || transaction.effects.some(effect => effect.is(refreshImagePreviews))) items = items.map(item => transaction.newSelection.ranges.some(range => range.head > item.from && range.head < item.to || range.anchor > item.from && range.anchor < item.to) ? { ...item, open: true } : item);
    if (transactionComposing(transaction)) return {items, session,
      decorations:value.decorations.map(transaction.changes), atoms:value.atoms.map(transaction.changes)};
    return decorate(items, transaction.state, session);
  },
  provide: field => EditorView.decorations.from(field, value => value.decorations)
});

const imagePreviewScanner = ViewPlugin.fromClass(class {
  constructor(view) { this.view = view; this.session = view.state.field(imagePreviewField).session; this.timer = null; this.cancelScan = null; this.layoutFrame = null; }
  update(update) {
    if (this.layoutFrame === null && update.state.field(imagePreviewField).items.some(item => item.row)
      && (update.geometryChanged || update.viewportChanged)) this.layoutFrame = requestAnimationFrame(() => {
      this.layoutFrame = null;
      if (!this.view.destroyed) this.view.dom.querySelectorAll('.cm-embedded-image.is-image-row').forEach(positionImageControls);
    });
    const session = update.state.field(imagePreviewField).session;
    if (session !== this.session) { this.session.dispose(); this.session = session; }
    if (update.transactions.some(transaction => transaction.effects.some(effect => effect.is(refreshImagePreviews) && effect.value.doc === update.state.doc))) { clearTimeout(this.timer); this.cancelScan?.(); return; }
    if (!update.docChanged) return;
    clearTimeout(this.timer);
    this.cancelScan?.();
    if (update.transactions.some(transaction => transaction.annotation(editableProjectionSync) || transaction.isUserEvent('undo') || transaction.isUserEvent('redo'))) return;
    this.timer = setTimeout(() => { this.cancelScan = afterComposition(this.view, () => {
      const doc = this.view.state.doc, items = editorImageGroups(doc.toString(),imageDefinitionsFor(this.view.state));
      this.view.dispatch({ effects: refreshImagePreviews.of({ doc, items }) });
    }); }, 250);
  }
  destroy() {
    clearTimeout(this.timer); this.cancelScan?.(); this.session.dispose();
    if (this.layoutFrame !== null) cancelAnimationFrame(this.layoutFrame);
  }
});

export const embeddedImagePreview = [imageDefinitionsField, imagePreviewField, imagePreviewScanner, EditorView.atomicRanges.of(view => view.state.field(imagePreviewField).atoms)];
