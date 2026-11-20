// Home hero: the punchlines are typed as if on a keyboard. The page opens on the first pair,
// already written; it is then erased letter by letter and the next pair is typed in its
// place, and so on. Every letter is in the page from the start and only shown or hidden, so
// the lines never reflow while they are being written.

/** Milliseconds. */
const HOLD = 2600; // a written pair stays up
const ERASE = 16; // per letter erased
const BREATH = 320; // empty line before typing, and between the two lines of a pair
const KEY = 38; // fastest keystroke
const KEY_SPREAD = 50; // what an uneven hand adds to it
const AFTER_SPACE = 30;
const AFTER_STOP = 160; // after a comma or a full stop

/** Seconds a pair stays up when the pairs only cross-fade. */
const CALM_HOLD = 5;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function start(root: HTMLElement) {
  const toggle = root.querySelector<HTMLButtonElement>('[data-punch-toggle]');
  const count = root.querySelector<HTMLElement>('[data-punch-count]');
  if (!toggle || !count) throw new Error('punchlines: incomplete markup');

  /** The letters of each pair, line by line. */
  const pairs = [...root.querySelectorAll('[data-punch-pair]')].map((pair) =>
    [...pair.querySelectorAll('[data-punch-line]')].map((line) => [...line.querySelectorAll<HTMLElement>('.punch-char')]),
  );
  if (pairs.length === 0 || pairs.some((lines) => lines.flat().length === 0)) throw new Error('punchlines: no text');

  let index = 0;
  let paused = false;

  const showCount = () => {
    const two = (n: number) => String(n).padStart(2, '0');
    count.textContent = `${two(index + 1)} / ${two(pairs.length)}`;
  };

  const setPaused = (value: boolean) => {
    paused = value;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', (paused ? toggle.dataset.play : toggle.dataset.pause) ?? '');
  };

  showCount();

  // Reduced motion: nothing moves until asked, and then the pairs only cross-fade.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let timer = 0;
    root.classList.add('is-calm', 'is-ready');
    setPaused(true);
    toggle.addEventListener('click', () => {
      setPaused(!paused);
      clearInterval(timer);
      if (paused) return;
      timer = window.setInterval(() => {
        index = (index + 1) % pairs.length;
        pairs.forEach((lines, at) => lines.flat().forEach((char) => char.classList.toggle('is-typed', at === index)));
        showCount();
      }, CALM_HOLD * 1000);
    });
    return;
  }

  let caret: HTMLElement | undefined;
  const moveCaret = (to: HTMLElement, before = false) => {
    caret?.classList.remove('is-caret', 'is-caret--before');
    caret = to;
    to.classList.add('is-caret');
    to.classList.toggle('is-caret--before', before);
  };

  let visible = true;
  let wake: (() => void) | undefined;
  const held = () => paused || !visible || document.hidden;
  const resume = () => {
    if (!held()) wake?.();
  };

  /** Leaves the pair up, caret blinking. Paused, off screen or in a background tab, it stays. */
  const hold = async () => {
    root.classList.add('is-idle');
    await sleep(HOLD);
    while (held()) await new Promise<void>((resolve) => (wake = resolve));
    wake = undefined;
    root.classList.remove('is-idle');
  };

  /** Backspace all the way to the start of the first line. */
  const erase = async () => {
    const chars = pairs[index]!.flat();
    for (let at = chars.length - 1; at >= 0; at--) {
      chars[at]!.classList.remove('is-typed');
      if (at > 0) moveCaret(chars[at - 1]!);
      else moveCaret(chars[0]!, true);
      await sleep(ERASE);
    }
  };

  const type = async () => {
    const lines = pairs[index]!;
    moveCaret(lines[0]![0]!, true);
    for (const line of lines) {
      await sleep(BREATH);
      for (const char of line) {
        char.classList.add('is-typed');
        moveCaret(char);
        const typed = char.textContent ?? '';
        await sleep(KEY + Math.random() * KEY_SPREAD + (typed === ' ' ? AFTER_SPACE : 0) + (/[.,]/.test(typed) ? AFTER_STOP : 0));
      }
    }
  };

  const play = async () => {
    for (;;) {
      await hold();
      await erase();
      index = (index + 1) % pairs.length;
      showCount();
      await type();
    }
  };

  toggle.addEventListener('click', () => {
    setPaused(!paused);
    resume();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    resume();
  }).observe(root);
  document.addEventListener('visibilitychange', resume);

  moveCaret(pairs[0]!.flat().at(-1)!);
  root.classList.add('is-ready');
  void play();
}

const root = document.querySelector<HTMLElement>('[data-punch]');

if (root) {
  // If anything goes wrong the first pair is simply shown as plain text.
  try {
    start(root);
  } catch {
    root.classList.add('is-static');
  }
}
