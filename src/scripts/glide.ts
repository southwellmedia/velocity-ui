/**
 * The header's sliding highlight (Michael picked "Ink", 2026-12-13): one pill per group that
 * follows the pointer from item to item with no gap between them, and rests on the page you are
 * on. A group is any element marked `data-glide` ("ink" for the products, "soft" for the links
 * and icons); its items are what `data-glide-items` names (its links by default). The pill is a
 * `<span data-glide-pill>` the group holds, placed here with translate and width only.
 *
 * Until this runs, the current item draws its own pill in CSS, so nothing is missing without
 * script; once the group is ready (`data-glide-on`) the moving pill takes over from the same place.
 *
 * A copy of the main site's (velocity-marketing src/scripts/glide.ts): keep both alike.
 */
const LIT = 'is-lit';

function setUp(group: HTMLElement) {
  if (group.dataset.glideOn !== undefined) return;
  const pill = group.querySelector<HTMLElement>('[data-glide-pill]');
  if (!pill) return;
  const selector = group.dataset.glideItems || ':scope > a';
  const items = () =>
    [...group.querySelectorAll<HTMLElement>(selector)].filter((el) => el.offsetParent !== null && el.getClientRects().length > 0);
  let lit: HTMLElement | null = null;
  let shown = false;

  /** `slide` moves the pill; `appear` puts it in place and fades it in; `now` puts it there at once. */
  type How = 'slide' | 'appear' | 'now';
  const place = (el: HTMLElement | null, how: How = 'slide') => {
    if (lit && lit !== el) lit.classList.remove(LIT);
    lit = el;
    if (!el) {
      pill.style.opacity = '0';
      shown = false;
      return;
    }
    el.classList.add(LIT);
    const g = group.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    // From hidden it appears where it is going, rather than sliding in from the last place it was.
    const mode: How = how === 'slide' && !shown ? 'appear' : how;
    const jump = mode !== 'slide';
    if (jump) pill.style.transition = mode === 'now' ? 'none' : 'opacity 0.2s cubic-bezier(0.2, 0.7, 0.2, 1)';
    pill.style.translate = `${(r.left - g.left - group.clientLeft).toFixed(2)}px ${(r.top - g.top - group.clientTop).toFixed(2)}px`;
    pill.style.width = `${r.width.toFixed(2)}px`;
    pill.style.height = `${r.height.toFixed(2)}px`;
    pill.style.opacity = '1';
    if (jump) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
    shown = true;
  };
  const current = () => items().find((el) => el.getAttribute('aria-current') === 'page') ?? null;
  const rest = (how: How = 'slide') => place(current(), how);

  // The item whose half of the gap the pointer is in, so moving between two items never lands on nothing.
  const under = (x: number) => {
    const list = items();
    for (let i = 0; i < list.length; i++) {
      const next = list[i + 1];
      if (!next) return list[i];
      const edge = (list[i].getBoundingClientRect().right + next.getBoundingClientRect().left) / 2;
      if (x < edge) return list[i];
    }
    return null;
  };

  group.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    // Only along the items' own row: the pill does not chase the pointer over the rest of the group.
    // A link or button of the group that is not one of its items (Get started) lights nothing, and
    // neither does the space before the first item or after the last.
    const list = items();
    if (!list.length) return;
    const other = e.target instanceof Element ? e.target.closest<HTMLElement>('a, button') : null;
    const left = list[0].getBoundingClientRect().left;
    const right = list[list.length - 1].getBoundingClientRect().right;
    if ((other && !list.includes(other)) || e.clientX < left || e.clientX > right) {
      rest();
      return;
    }
    place(under(e.clientX));
  });
  group.addEventListener('pointerleave', () => rest());
  // A tap moves the pill to what was tapped as the next page loads.
  group.addEventListener('pointerdown', (e) => {
    const el = (e.target as Element).closest<HTMLElement>(selector);
    if (el && group.contains(el)) place(el);
  });
  group.addEventListener('focusin', (e) => {
    const el = (e.target as Element).closest<HTMLElement>(selector);
    if (el && group.contains(el) && (e.target as HTMLElement).matches(':focus-visible')) place(el);
  });
  group.addEventListener('focusout', (e) => {
    if (!group.contains(e.relatedTarget as Node | null)) rest();
  });

  // The pill takes over from the current item's own background in the same frame, so nothing blinks.
  rest('now');
  group.dataset.glideOn = '';
  // The pill follows the layout: a font arriving, the window resized, the header folding.
  new ResizeObserver(() => (group.matches(':hover') ? null : rest('now'))).observe(group);
  document.fonts?.ready.then(() => rest('now'));
  // Coming back with the browser's back button shows the page as it was left: put the pill home.
  addEventListener('pageshow', () => rest('now'));
}

export function glides() {
  for (const group of document.querySelectorAll<HTMLElement>('[data-glide]')) setUp(group);
}
