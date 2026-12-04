/**
 * Scroll progress without scroll hijacking.
 *
 * [data-progress="sticky"]  p runs 0→1 while a tall section's sticky stage is pinned
 * [data-progress]           p runs 0→1 from the element entering to leaving the viewport
 *
 * The value is written to the CSS custom property --p and dispatched as a
 * `progress` event. Only elements near the viewport are measured.
 */
const els = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
const live = new Set<HTMLElement>();
let queued = false;

function measure() {
  queued = false;
  const vh = window.innerHeight;
  for (const el of live) {
    const r = el.getBoundingClientRect();
    const mode = el.dataset.progress;
    const raw = mode === 'sticky' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
    const p = Math.min(1, Math.max(0, raw));
    if (el.dataset.p !== p.toFixed(3)) {
      el.dataset.p = p.toFixed(3);
      el.style.setProperty('--p', p.toFixed(4));
      el.dispatchEvent(new CustomEvent('progress', { detail: p }));
    }
  }
}
const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(measure);
  }
};

if (els.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement);
      queue();
    },
    { rootMargin: '20% 0px' }
  );
  els.forEach((el) => io.observe(el));
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
}

/* one-shot reveals */
const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reveals.length) {
  const ro = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          ro.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px' }
  );
  reveals.forEach((el) => ro.observe(el));
}
