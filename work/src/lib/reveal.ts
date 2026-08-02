/** Scroll-reveal: adds `.is-visible` to `.reveal` elements via IntersectionObserver. */
export function initReveal(): void {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (typeof IntersectionObserver === 'undefined') {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );

  els.forEach((el) => io.observe(el));
}
