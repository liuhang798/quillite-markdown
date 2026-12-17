// The table lives inside a horizontal scroller. CSS sticky alone would pin
// to that element rather than to CodeMirror's vertical scroll viewport.
export function installTableGuides(view, content) {
  const pane = view.scrollDOM;
  let table, header, frame, pendingCell, watching = false;
  function position() {
    frame = 0;
    if (!header?.isConnected) return;
    const viewport = pane.getBoundingClientRect();
    const rect = table.getBoundingClientRect();
    const height = header.offsetHeight;
    const top = height > viewport.height / 3 ? 0 :
      Math.max(0, Math.min(viewport.top - rect.top, rect.height - height));
    // Tab/arrow navigation must not put the editor behind the pinned header.
    // Only adjust on a focus change, never while the user is scrolling.
    const cell = pendingCell;
    pendingCell = null;
    if (cell && cell.contains(content.ownerDocument.activeElement) && cell.closest('tbody')) {
      const box = cell.getBoundingClientRect();
      const min = viewport.top + (height > viewport.height / 3 ? 0 : height);
      if (box.top < min && box.height < viewport.bottom - min) pane.scrollTop -= min - box.top;
      else if (box.bottom > viewport.bottom && box.height < viewport.bottom - min) pane.scrollTop += box.bottom - viewport.bottom;
    }
    header.style.transform = top ? 'translateY(' + top + 'px)' : '';
    header.classList.toggle('is-pinned', top > 0);
  }
  function schedule() {
    if (watching && !frame) frame = requestAnimationFrame(position);
  }
  const resize = new ResizeObserver(() => { focus(); schedule(); });
  const visibility = new IntersectionObserver(([entry]) => {
    watching = entry.isIntersecting;
    if (watching) {
      pane.addEventListener('scroll', schedule, {passive:true});
      schedule();
    } else {
      pane.removeEventListener('scroll', schedule);
    }
  }, {root:pane, rootMargin:'100px'});
  function bind() {
    resize.disconnect();
    table = content.querySelector('table');
    header = table?.tHead;
    if (header) {
      resize.observe(table);
      resize.observe(pane);
      resize.observe(header);
      schedule();
    }
  }
  function focus(event) {
    const cell = content.ownerDocument.activeElement?.closest('th,td');
    const owner = cell?.closest('table') === table && cell;
    if (!table) return;
    table.style.setProperty('--column-x', (owner ? owner.offsetLeft : 0) + 'px');
    table.style.setProperty('--column-w', (owner ? owner.offsetWidth : 0) + 'px');
    if (event?.type === 'focusin' && owner) {
      pendingCell = cell;
      schedule();
    }
  }
  bind();
  visibility.observe(content);
  content.addEventListener('focusin', focus);
  content.addEventListener('focusout', focus);
  return {bind, destroy() {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    pane.removeEventListener('scroll', schedule);
    content.removeEventListener('focusin', focus);
    content.removeEventListener('focusout', focus);
  }};
}
