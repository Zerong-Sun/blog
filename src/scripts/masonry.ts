/*
 * Ordered masonry for every article-card grid marked with [data-masonry].
 * Items (.masonry__item) are placed in DOM (reading) order. Each item goes to the candidate
 * position whose top is highest on the page; ties go to the leftmost column. An item with
 * .masonry__item--featured spans two columns when there is more than one column.
 * Hidden items (hidden attribute, .hidden, display:none) are skipped.
 * Without JS the container falls back to a plain CSS grid (see .masonry in signs.css).
 */
type MasonryEl = HTMLElement & {
  __masonryRO?: ResizeObserver;
  __masonryMO?: MutationObserver;
};

const MO_OPTIONS: MutationObserverInit = {
  attributes: true,
  attributeFilter: ['class', 'hidden', 'style'],
  childList: true,
  subtree: true,
};

function columnCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

function isHidden(item: HTMLElement): boolean {
  return item.hidden || item.classList.contains('hidden') || getComputedStyle(item).display === 'none';
}

export function layoutMasonry(root: HTMLElement) {
  const el = root as MasonryEl;
  const items = ([...root.children] as HTMLElement[]).filter((c) => c.classList.contains('masonry__item'));
  const width = root.clientWidth;
  if (width === 0) return;

  // Pause observers while we write inline styles / measure, so our own writes don't loop.
  el.__masonryMO?.disconnect();
  el.__masonryRO?.disconnect();

  const cols = columnCount(window.innerWidth);
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;width:var(--masonry-gap);height:0';
  root.appendChild(probe);
  const gap = probe.offsetWidth || 20;
  probe.remove();
  const colW = (width - gap * (cols - 1)) / cols;
  const heights = new Array<number>(cols).fill(0);

  root.classList.add('is-masonry');
  let visibleCount = 0;
  for (const item of items) {
    if (isHidden(item)) {
      item.style.transform = '';
      continue;
    }
    visibleCount++;
    const span = item.classList.contains('masonry__item--featured') && cols > 1 ? 2 : 1;
    item.style.width = colW * span + gap * (span - 1) + 'px';
    let bestCol = 0;
    let bestY = Infinity;
    for (let c = 0; c <= cols - span; c++) {
      const y = Math.max(...heights.slice(c, c + span));
      if (y < bestY - 0.5) {
        bestY = y;
        bestCol = c;
      }
    }
    item.style.transform = 'translate(' + bestCol * (colW + gap) + 'px,' + bestY + 'px)';
    const h = item.offsetHeight;
    for (let c = bestCol; c < bestCol + span; c++) heights[c] = bestY + h + gap;
  }
  root.style.height = visibleCount ? Math.max(0, ...heights) - gap + 'px' : '0px';
  root.dataset.masonryCols = String(cols);

  if (el.__masonryRO) {
    el.__masonryRO.observe(root);
    items.forEach((item) => el.__masonryRO!.observe(item));
  }
  el.__masonryMO?.observe(root, MO_OPTIONS);
}

function setupMasonry() {
  document.querySelectorAll<MasonryEl>('[data-masonry]').forEach((root) => {
    root.__masonryRO?.disconnect();
    root.__masonryMO?.disconnect();
    let frame = 0;
    const schedule = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = 0;
        layoutMasonry(root);
      });
    };
    root.__masonryRO = new ResizeObserver(schedule);
    // Filters (e.g. the academic browser) hide, show or reorder cards via class / hidden / DOM moves.
    root.__masonryMO = new MutationObserver(schedule);
    layoutMasonry(root);
    root.querySelectorAll('img').forEach((img) => {
      if (!img.complete) img.addEventListener('load', schedule, { once: true });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  });
}

declare global {
  interface Window {
    __masonryGlobalBound?: boolean;
  }
}

setupMasonry();
document.addEventListener('astro:page-load', setupMasonry);

if (!window.__masonryGlobalBound) {
  window.__masonryGlobalBound = true;
  window.addEventListener('resize', () => {
    document.querySelectorAll<HTMLElement>('[data-masonry]').forEach(layoutMasonry);
  });
  document.addEventListener('masonry:relayout', () => {
    document.querySelectorAll<HTMLElement>('[data-masonry]').forEach(layoutMasonry);
  });
}
