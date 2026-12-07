/**
 * Segmented control behavior (DESIGN.md, section 8): buttons with aria-pressed inside
 * `.segmented`, and a thumb that slides to the chosen one. Arrow keys move the choice.
 */
export function segmented(root: HTMLElement, onChange: (value: string) => void) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-value]')];
  let thumb = root.querySelector<HTMLElement>('.segmented-thumb');
  if (!thumb) {
    thumb = document.createElement('span');
    thumb.className = 'segmented-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    root.prepend(thumb);
  }
  const place = (animate: boolean) => {
    const on = buttons.find((b) => b.getAttribute('aria-pressed') === 'true');
    if (!on || !thumb) return;
    if (!animate) thumb.style.transition = 'none';
    // the group may wrap onto two lines, so the thumb follows the button in both directions
    thumb.style.width = `${on.offsetWidth}px`;
    thumb.style.height = `${on.offsetHeight}px`;
    thumb.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
    thumb.style.opacity = on.disabled ? '0' : '1';
    if (!animate) {
      thumb.getBoundingClientRect();
      thumb.style.removeProperty('transition');
    }
  };
  const select = (b: HTMLButtonElement, focus = false) => {
    if (b.disabled) return;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (focus) b.focus();
    place(true);
    onChange(b.dataset.value!);
  };
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => select(b));
    b.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      for (let k = 1; k <= buttons.length; k++) {
        const next = buttons[(i + step * k + buttons.length * k) % buttons.length];
        if (!next.disabled) return select(next, true);
      }
    });
  });
  root.setAttribute('data-ready', '');
  place(false);
  new ResizeObserver(() => place(false)).observe(root);
  return { refresh: () => place(true) };
}
