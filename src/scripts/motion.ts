// Motion layer, paired with src/styles/motion.css and driven by GSAP. Scroll ties most of it to
// the reader: titles fill word by word, dark bands open out from a rounded inset, cards deal
// themselves in, the method steps light up in turn while the band holds still, and screenshots
// wipe open. A cursor follower, tilt and magnet effects answer the pointer. Nothing runs when
// the visitor asks for reduced motion, and without this script the page is complete and static.
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

/** Everything after the hero; the hero (first section of each page) has its own motion. */
const body = 'main > :not(:first-child)';

/** Blocks that simply rise in as they enter. Cards, steps and screenshots have their own effect. */
const revealSelector = [
  `${body} .intro:not(.split-head .intro)`,
  `${body} .split-head`,
  `${body} .grid > :not(.card, .project-card, .steps > li)`,
  `${body} .facts > div`,
  `${body} .split > .stack`,
  `${body} .clients-head`,
  `${body} .clients-list li`,
  '.cta-band .container > *',
].join(', ');

const isWide = () => window.matchMedia('(min-width: 1024px) and (min-height: 640px)').matches;

/** Rises a batch of blocks that reached the viewport together, one after the other. */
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
      duration: 1,
      delay,
      ease: 'expo.out',
      clearProps: 'opacity,transform,filter',
      onComplete: () => {
        window.setTimeout(() => delete block.dataset.reveal, 900);
      },
    });
    const eyebrows = block.querySelectorAll('.eyebrow');
    if (eyebrows.length) gsap.from(eyebrows, { x: -24, opacity: 0, duration: 0.8, delay, ease: 'power3.out' });
    for (const number of block.querySelectorAll<HTMLElement>('.number')) scramble(number, delay + 0.15);
    for (const fact of block.querySelectorAll<HTMLElement>('dd span')) countUp(fact, delay + 0.2);
  });
}

function setUpReveals() {
  // Only blocks still below the fold are hidden, so what the visitor already sees never blinks.
  // Opacity only, never visibility: the links inside stay reachable with the keyboard.
  const fold = window.innerHeight;
  const blocks = gsap.utils.toArray<HTMLElement>(revealSelector).filter((block) => block.getBoundingClientRect().top >= fold);

  for (const block of blocks) {
    block.dataset.reveal = '';
    const isLogo = block.matches('.clients-list li');
    gsap.set(block, { opacity: 0, y: isLogo ? 24 : 48, scale: isLogo ? 0.85 : 1, filter: 'blur(8px)' });
  }

  ScrollTrigger.batch(blocks, { start: 'top 90%', once: true, onEnter: enter });
}

/** Runs random digits through a number such as "02" before it settles on its real value. */
function scramble(element: HTMLElement, delay: number) {
  // Kept aside, so a second scramble never settles on the digits of the first.
  element.dataset.text ??= element.textContent ?? '';
  gsap.to(element, {
    duration: 0.8,
    delay,
    overwrite: true,
    scrambleText: { text: element.dataset.text, chars: '0123456789', speed: 0.5 },
  });
}

/** Counts up a fact that opens on a number, such as "2014" or "20 years". */
function countUp(element: HTMLElement, delay: number) {
  const text = element.textContent ?? '';
  const match = /^(\d+)(\D*)$/.exec(text);
  if (!match) return;
  const target = Number(match[1]);
  const rest = match[2];
  // Years count up from a decade before; small numbers count up from zero.
  const counter = { value: target > 1900 ? target - 12 : 0 };
  gsap.to(counter, {
    value: target,
    duration: 1.6,
    delay,
    ease: 'power3.out',
    onUpdate: () => {
      element.textContent = `${Math.round(counter.value)}${rest}`;
    },
    onComplete: () => {
      element.textContent = text;
    },
  });
}

/** Section titles fill word by word as they scroll up through the window. */
function setUpTitleFill() {
  for (const title of gsap.utils.toArray<HTMLElement>(`${body} .title, .cta-band .title`)) {
    const split = SplitText.create(title, { type: 'words', aria: 'auto' });
    gsap.fromTo(
      split.words,
      { opacity: 0.12, y: 10 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: title, start: 'top 88%', end: 'top 45%', scrub: 0.6 },
      },
    );
  }
}

/** Dark bands and the accent band open out from a rounded inset to the full width. */
function setUpBandOpen() {
  for (const band of gsap.utils.toArray<HTMLElement>(`${body}.section--dark, .cta-band`)) {
    gsap.fromTo(
      band,
      { clipPath: 'inset(0% 5% 0% 5% round 40px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 35%', scrub: true },
      },
    );
  }
}

/** Cards deal themselves in: they rise from below, tilted, and straighten as they arrive. */
function setUpCards() {
  for (const grid of gsap.utils.toArray<HTMLElement>(`${body} .grid:has(> .card)`)) {
    const cards = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll(':scope > .card'));
    cards.forEach((card, index) => {
      const side = index % 3 === 0 ? -1 : index % 3 === 2 ? 1 : 0;
      gsap.fromTo(
        card,
        { y: 160 + index * 40, rotation: side * 6, opacity: 0, transformOrigin: '50% 100%' },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: grid, start: 'top 95%', end: 'top 40%', scrub: 0.8 },
        },
      );
      for (const number of card.querySelectorAll<HTMLElement>('.number')) {
        ScrollTrigger.create({ trigger: card, start: 'top 75%', once: true, onEnter: () => scramble(number, 0) });
      }
    });
  }
}

/** The method band holds still while a line runs across it and each step lights up in turn. */
function setUpSteps() {
  for (const list of gsap.utils.toArray<HTMLElement>(`${body} .steps`)) {
    const steps = gsap.utils.toArray<HTMLElement>(list.querySelectorAll(':scope > li'));
    const band = list.closest<HTMLElement>('section');
    if (!band || steps.length < 2) continue;

    if (!isWide()) {
      // Narrow screens: no pin, each step rises as it comes.
      for (const step of steps) {
        gsap.from(step, { opacity: 0, y: 40, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 88%' } });
      }
      continue;
    }

    const line = document.createElement('span');
    line.className = 'steps-line';
    line.setAttribute('aria-hidden', 'true');
    list.prepend(line);
    list.classList.add('is-sequenced');
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: band, start: 'top top', end: `+=${steps.length * 45}%`, pin: true, scrub: 0.6 },
    });
    timeline.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: steps.length }, 0);
    steps.forEach((step, index) => {
      timeline.fromTo(
        step,
        { opacity: 0.18, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          onStart: () => step.classList.add('is-active'),
          onReverseComplete: () => step.classList.remove('is-active'),
        },
        index,
      );
    });
  }
}

/** Screenshots wipe open from the bottom and settle from a slight zoom; columns drift apart. */
function setUpShots() {
  for (const card of gsap.utils.toArray<HTMLElement>(`${body} .project-card`)) {
    const shot = card.querySelector<HTMLElement>('.shot');
    if (!shot) continue;
    const tween = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } });
    tween
      .fromTo(shot, { clipPath: 'inset(100% 0% 0% 0% round 12px)', scale: 1.25 }, { clipPath: 'inset(0% 0% 0% 0% round 12px)', scale: 1, duration: 1.4, ease: 'expo.out', clearProps: 'clipPath,scale' })
      .from(Array.from(card.children).filter((child) => child !== shot), { opacity: 0, y: 24, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, 0.35);
  }

  if (!isWide()) return;
  // In rows of three, the middle card trails behind its neighbours as the page scrolls.
  for (const grid of gsap.utils.toArray<HTMLElement>(`${body} .grid:has(> .project-card:nth-child(3))`)) {
    const middles = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll(':scope > .project-card:nth-child(3n + 2)'));
    gsap.fromTo(middles, { y: 80 }, { y: -40, ease: 'none', scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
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

/** A dot and a ring trail the pointer; the ring opens on links and says "view" on projects. */
function setUpCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="cursor-ring"><span class="cursor-label"></span></span><span class="cursor-dot"></span>';
  document.body.append(cursor);
  const ring = cursor.querySelector<HTMLElement>('.cursor-ring')!;
  const dot = cursor.querySelector<HTMLElement>('.cursor-dot')!;
  const label = cursor.querySelector<HTMLElement>('.cursor-label')!;
  label.textContent = document.documentElement.lang === 'fr' ? 'Voir' : 'View';

  gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });
  const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
  const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });

  let pointerX = 0;
  let pointerY = 0;
  // What lies under the pointer changes when the page scrolls under a still mouse too.
  const restyle = () => {
    const target = document.elementFromPoint(pointerX, pointerY);
    cursor.classList.toggle('is-view', Boolean(target?.closest('a.project-card')));
    cursor.classList.toggle('is-link', Boolean(target?.closest('a, button, [tabindex]')));
    cursor.classList.toggle('is-dark', Boolean(target?.closest('.section--dark, .cta-band, .site-footer')));
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.classList.add('is-on');
      ringX(pointerX);
      ringY(pointerY);
      dotX(pointerX);
      dotY(pointerY);
      restyle();
    },
    { passive: true },
  );
  window.addEventListener('scroll', () => cursor.classList.contains('is-on') && restyle(), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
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

/** Project screenshots tilt toward the pointer, at most 6 degrees each way. */
function setUpTilt() {
  for (const card of document.querySelectorAll<HTMLElement>('.project-card')) {
    const shot = card.querySelector<HTMLElement>('.shot');
    if (!shot) continue;
    gsap.set(shot, { transformPerspective: 1000 });
    const rotateX = gsap.quickTo(shot, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const rotateY = gsap.quickTo(shot, 'rotationY', { duration: 0.6, ease: 'power3.out' });

    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      rotateY(((event.clientX - box.left) / box.width - 0.5) * 12);
      rotateX((0.5 - (event.clientY - box.top) / box.height) * 12);
    });

    card.addEventListener('pointerleave', () => {
      rotateX(0);
      rotateY(0);
    });
  }
}

/** Buttons of the CTA band and of section heads lean toward the pointer while it is near. */
function setUpMagnet() {
  for (const button of document.querySelectorAll<HTMLElement>('.cta-band .btn, .nav-cta')) {
    const moveX = gsap.quickTo(button, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const moveY = gsap.quickTo(button, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const zone = button.closest<HTMLElement>('.cta-band') ?? button;

    zone.addEventListener('pointermove', (event) => {
      const box = button.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 200);
      moveX(dx * 0.3 * pull);
      moveY(dy * 0.4 * pull);
    });

    zone.addEventListener('pointerleave', () => {
      moveX(0);
      moveY(0);
    });
  }
}

const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  document.documentElement.classList.add('has-motion');
  setUpReveals();
  setUpTitleFill();
  setUpBandOpen();
  setUpCards();
  setUpSteps();
  setUpShots();
  setUpProgress();
  // Fonts change line breaks, and pins measure the page: measure again once they are in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
});

media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
  setUpCursor();
  setUpPointerLight();
  setUpTilt();
  setUpMagnet();
});
