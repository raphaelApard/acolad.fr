// Motion layer, paired with src/styles/motion.css: scroll reveals, a scramble on step and
// service numbers, and pointer-driven hover effects. It does nothing when the visitor asks for
// reduced motion, and without it the page is complete and static.

/** Blocks that enter on scroll. Heroes (the first section of each page) are left alone. */
const revealSelector = [
  'main > :not(:first-child) .intro:not(.split-head .intro)',
  'main > :not(:first-child) .split-head',
  'main > :not(:first-child) .grid > *',
  'main > :not(:first-child) .facts > div',
  'main > :not(:first-child) .split > .stack',
  'main > :not(:first-child) .shot--banner',
  'main > :not(:first-child) .clients-head',
  'main > :not(:first-child) .clients-list li',
  '.cta-band .container > *',
].join(', ');

/** Longest stagger between blocks that enter together. */
const maxStaggerSteps = 6;
const staggerMs = 90;
/** Time to let the entrance and the rule sweep finish before the attribute goes. */
const settleMs = 1900;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Runs random digits through a number such as "02" before it settles on its real value. */
function scramble(element: HTMLElement, delay: number) {
  const final = element.textContent ?? '';
  if (!/\d/.test(final)) return;
  const frames = 10;
  let frame = 0;
  window.setTimeout(() => {
    const timer = window.setInterval(() => {
      frame += 1;
      if (frame >= frames) {
        element.textContent = final;
        window.clearInterval(timer);
        return;
      }
      element.textContent = final.replace(/\d/g, () => String(Math.floor(Math.random() * 10)));
    }, 45);
  }, delay);
}

function setUpReveals() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);

      entering.forEach((entry, index) => {
        const element = entry.target as HTMLElement;
        const delay = Math.min(index, maxStaggerSteps) * staggerMs;
        observer.unobserve(element);
        element.style.setProperty('--reveal-delay', `${delay}ms`);
        element.dataset.reveal = 'in';
        for (const number of element.querySelectorAll<HTMLElement>('.number')) scramble(number, delay + 150);
        window.setTimeout(() => {
          delete element.dataset.reveal;
          element.style.removeProperty('--reveal-delay');
        }, delay + settleMs);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  // Only blocks still below the fold are hidden: what the visitor already sees never blinks.
  const fold = window.innerHeight;
  for (const element of document.querySelectorAll<HTMLElement>(revealSelector)) {
    if (element.getBoundingClientRect().top < fold) continue;
    element.dataset.reveal = '';
    observer.observe(element);
  }
}

/** Feeds the pointer position to the spotlight of cards and the grid of the CTA band. */
function setUpPointerLight() {
  const targets = '.card, .cta-band, .project-card';

  document.addEventListener(
    'pointermove',
    (event) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(targets);
      if (!target) return;
      const box = target.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      target.style.setProperty('--mx', `${x}px`);
      target.style.setProperty('--my', `${y}px`);
      if (target.classList.contains('project-card')) {
        // At most 5 degrees each way, centred on the card.
        target.style.setProperty('--rx', `${((x / box.width - 0.5) * 10).toFixed(2)}deg`);
        target.style.setProperty('--ry', `${((0.5 - y / box.height) * 10).toFixed(2)}deg`);
      }
    },
    { passive: true },
  );
}

/** The CTA band button leans toward the pointer while it is over the band. */
function setUpMagnet() {
  for (const band of document.querySelectorAll<HTMLElement>('.cta-band')) {
    const button = band.querySelector<HTMLElement>('.btn');
    if (!button) continue;

    band.addEventListener('pointermove', (event) => {
      const box = button.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy);
      // Pull only within 160px of the button, a few pixels at most.
      const pull = Math.max(0, 1 - distance / 160);
      button.style.setProperty('--tx', `${(dx * 0.18 * pull).toFixed(1)}px`);
      button.style.setProperty('--ty', `${(dy * 0.28 * pull).toFixed(1)}px`);
    });

    band.addEventListener('pointerleave', () => {
      button.style.removeProperty('--tx');
      button.style.removeProperty('--ty');
    });
  }
}

if (!reducedMotion) {
  setUpReveals();
  if (finePointer) {
    setUpPointerLight();
    setUpMagnet();
  }
}
