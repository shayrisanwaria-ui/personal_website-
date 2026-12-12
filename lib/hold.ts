/**
 * A tiny "hold the reveals" gate. The preloader and the page-transition curtain start a hold while they cover the page;
 * the motion layer waits for it before arming reveals, so headings rise in as the curtain lifts, not behind it.
 */
let current: Promise<void> = Promise.resolve();

export const hold = {
  /** Start holding. Returns the release function. Auto-releases after `maxMs` so a stuck page can never stay hidden. */
  start(maxMs = 6000) {
    let done!: () => void;
    current = new Promise<void>((r) => (done = r));
    const t = setTimeout(done, maxMs);
    return () => {
      clearTimeout(t);
      done();
    };
  },
  wait: () => current,
};
