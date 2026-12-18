// Motion layer, paired with src/styles/motion.css and driven by GSAP: scroll reveals, titles
// rising line by line, scrambled step numbers, a reading progress line, and pointer effects on
// screenshots and the call to action. Nothing runs when the visitor asks for reduced motion,
// and without this script the page is complete and static.
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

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

/** Time the CSS rule sweep (see motion.css) needs before data-reveal goes. */
const sweepMs = 1700;

/** Rises the lines of a title out of a mask, then gives the heading its plain text back. */
function riseTitle(title: HTMLElement, delay: number) {
  const split = SplitText.create(title, { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, {
    yPercent: 110,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.08,
    delay: delay + 0.1,
    onComplete: () => split.revert(),
  });
}

/** Shows a batch of blocks that reached the viewport together, one after the other. */
function enter(batch: Element[]) {
  batch.forEach((element, index) => {
    const block = element as HTMLElement;
    const delay = Math.min(index, 6) * 0.09;
    block.dataset.reveal = 'in';
    gsap.to(block, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: 0.9,
      delay,
      ease: 'expo.out',
      clearProps: 'opacity,transform,filter',
    });
    window.setTimeout(() => delete block.dataset.reveal, (delay * 1000) + sweepMs);

    for (const title of block.querySelectorAll<HTMLElement>('.title')) riseTitle(title, delay);
    const eyebrows = block.querySelectorAll('.eyebrow');
    if (eyebrows.length) gsap.from(eyebrows, { x: -16, opacity: 0, duration: 0.7, delay, ease: 'power3.out' });
    for (const number of block.querySelectorAll<HTMLElement>('.number')) {
      gsap.to(number, {
        duration: 0.6,
        delay: delay + 0.15,
        scrambleText: { text: number.textContent ?? '', chars: '0123456789', speed: 0.6 },
      });
    }
  });
}

function setUpReveals() {
  // Only blocks still below the fold are hidden, so what the visitor already sees never blinks.
  // Opacity only, never visibility: the links inside stay reachable with the keyboard.
  const fold = window.innerHeight;
  const blocks = gsap.utils
    .toArray<HTMLElement>(revealSelector)
    .filter((block) => block.getBoundingClientRect().top >= fold);

  for (const block of blocks) {
    block.dataset.reveal = '';
    const isLogo = block.matches('.clients-list li');
    gsap.set(block, { opacity: 0, y: isLogo ? 16 : 32, scale: isLogo ? 0.92 : 1, filter: 'blur(6px)' });
  }

  ScrollTrigger.batch(blocks, { start: 'top 92%', once: true, onEnter: enter });
}

/** A line across the top of the window that fills as the page is read. */
function setUpProgress() {
  const root = document.documentElement;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => root.style.setProperty('--read-progress', self.progress.toFixed(4)),
  });
}

/** Feeds the pointer position to the spotlight of cards and the grid of the CTA band. */
function setUpPointerLight() {
  document.addEventListener(
    'pointermove',
    (event) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>('.card, .cta-band');
      if (!target) return;
      const box = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${event.clientX - box.left}px`);
      target.style.setProperty('--my', `${event.clientY - box.top}px`);
    },
    { passive: true },
  );
}

/** Project screenshots lift and tilt toward the pointer, at most 5 degrees each way. */
function setUpTilt() {
  for (const card of document.querySelectorAll<HTMLElement>('.project-card')) {
    const shot = card.querySelector<HTMLElement>('.shot');
    if (!shot) continue;
    gsap.set(shot, { transformPerspective: 1000 });
    const rotateX = gsap.quickTo(shot, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const rotateY = gsap.quickTo(shot, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const lift = gsap.quickTo(shot, 'y', { duration: 0.6, ease: 'power3.out' });

    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      rotateY(((event.clientX - box.left) / box.width - 0.5) * 10);
      rotateX((0.5 - (event.clientY - box.top) / box.height) * 10);
      lift(-6);
    });

    card.addEventListener('pointerleave', () => {
      rotateX(0);
      rotateY(0);
      lift(0);
    });
  }
}

/** The CTA band button leans toward the pointer while it is near. */
function setUpMagnet() {
  for (const band of document.querySelectorAll<HTMLElement>('.cta-band')) {
    const button = band.querySelector<HTMLElement>('.btn');
    if (!button) continue;
    const moveX = gsap.quickTo(button, 'x', { duration: 0.5, ease: 'power3.out' });
    const moveY = gsap.quickTo(button, 'y', { duration: 0.5, ease: 'power3.out' });

    band.addEventListener('pointermove', (event) => {
      const box = button.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      // Pull only within 160px of the button, a few pixels at most.
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 160);
      moveX(dx * 0.18 * pull);
      moveY(dy * 0.28 * pull);
    });

    band.addEventListener('pointerleave', () => {
      moveX(0);
      moveY(0);
    });
  }
}

const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  setUpReveals();
  setUpProgress();
});

media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
  setUpPointerLight();
  setUpTilt();
  setUpMagnet();
});
