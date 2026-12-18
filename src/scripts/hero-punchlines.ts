// Home hero: the punchlines take turns. The page opens on the first pair, already there, so
// the message can be read at once. When its time is up its words slide out through the top
// of their line and the words of the next pair rise into place, one after the other. Every
// pair is in the page from the start and shares the same cell, so nothing reflows.
//
// On the first visit of a session the hero opens with an intro, all in CSS: see "Hero intro"
// in global.css. The clock below only starts once it is over.
//
// The progress bar is the clock: the segment of the pair that is up fills while it holds, and
// the end of that fill calls the next pair. Pausing the bar therefore pauses everything.

/** Milliseconds. Keep in step with the transitions in global.css. */
const ENTER_AFTER = 400; // the next pair rises once the last words have all but left
const LEAVE = 900; // by then every word of the pair that left is out of sight

const INTRO = 2850; // the load intro, see "Hero intro" in global.css

/** Seconds a pair stays up when the pairs only cross-fade. */
const CALM_HOLD = 5;

function start(root: HTMLElement) {
  const toggle = root.querySelector<HTMLButtonElement>('[data-punch-toggle]');
  const pairs = [...root.querySelectorAll<HTMLElement>('[data-punch-pair]')];
  const segments = [...root.querySelectorAll<HTMLElement>('[data-punch-segment]')];
  if (!toggle || pairs.length < 2 || segments.length !== pairs.length) throw new Error('punchlines: incomplete markup');

  let index = 0;
  let paused = false;

  const showProgress = () => {
    segments.forEach((segment, at) => {
      segment.classList.toggle('is-done', at < index);
      segment.classList.toggle('is-current', at === index);
    });
  };

  const setPaused = (value: boolean) => {
    paused = value;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', (paused ? toggle.dataset.play : toggle.dataset.pause) ?? '');
  };

  // Reduced motion: nothing moves until asked, and then the pairs only cross-fade.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let timer = 0;
    root.classList.add('is-calm', 'is-ready');
    setPaused(true);
    showProgress();
    toggle.addEventListener('click', () => {
      setPaused(!paused);
      clearInterval(timer);
      if (paused) return;
      timer = window.setInterval(() => {
        index = (index + 1) % pairs.length;
        pairs.forEach((pair, at) => pair.classList.toggle('is-in', at === index));
        showProgress();
      }, CALM_HOLD * 1000);
    });
    return;
  }

  const next = () => {
    const leaving = pairs[index]!;
    index = (index + 1) % pairs.length;
    const entering = pairs[index]!;
    leaving.classList.replace('is-in', 'is-out');
    showProgress();
    setTimeout(() => entering.classList.add('is-in'), ENTER_AFTER);
    // Back below the line, unseen, ready to rise again.
    setTimeout(() => leaving.classList.remove('is-out'), LEAVE);
  };

  // Paused, off screen, in a background tab or during the load intro, the pair that is up stays.
  let visible = true;
  let intro = document.documentElement.classList.contains('hero-intro');
  const hold = () => root.classList.toggle('is-held', intro || paused || !visible || document.hidden);
  if (intro) {
    setTimeout(() => {
      intro = false;
      // From here on a pair that comes in is moved by the transitions alone.
      document.documentElement.classList.remove('hero-intro');
      hold();
    }, INTRO);
  }

  root.addEventListener('animationend', (event) => {
    if (event.animationName === 'punch-fill') next();
  });
  toggle.addEventListener('click', () => {
    setPaused(!paused);
    hold();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    hold();
  }).observe(root);
  document.addEventListener('visibilitychange', hold);

  hold();
  root.classList.add('is-ready');
  showProgress();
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
