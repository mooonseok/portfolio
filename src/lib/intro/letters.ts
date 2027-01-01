import { approach, clamp, spring } from './spring';
function prepareWord(el: HTMLElement) {
  const faces = Array.from(
    el.querySelectorAll<HTMLElement>('[data-ch]'),
    (face) => ({
      face,
      bounce: spring(),
      side: spring(),
      birth: -Infinity,
      x: 0,
      w: 0,
    })
  );
  return { el, large: !!el.closest('h1'), faces, active: -1, bend: 0 };
}
type Word = ReturnType<typeof prepareWord>;

export function createLetters(home: HTMLElement) {
  const words = new Map<Element, Word>();
  for (const el of home.querySelectorAll<HTMLElement>('[data-intro-word]'))
    words.set(el, prepareWord(el));
  const pending = new Set<Word>();
  let current: Word | undefined;
  function measure() {
    const range = document.createRange();
    for (const word of words.values()) {
      const run = word.el.firstElementChild?.firstChild;
      if (!run) continue;
      const box = word.el.getBoundingClientRect();
      let i = 0;
      for (const f of word.faces) {
        range.setStart(run, i);
        i += f.face.dataset.ch?.length ?? 0;
        range.setEnd(run, i);
        const r = range.getBoundingClientRect();
        f.x = r.left - box.left;
        f.w = r.width;
        f.face.style.left = f.x + 'px';
      }
    }
  }
  function aimWord(w?: Word, x = 0) {
    if (current && w !== current) {
      current.active = -1;
      pending.add(current);
    }
    current = w;
    if (!w) return;
    const offset = x - w.el.getBoundingClientRect().left;
    let index = w.faces.findIndex((f) => offset < f.x + f.w);
    if (index < 0) index = w.faces.length - 1;
    const f = w.faces[index];
    w.bend = clamp((offset - f.x) / Math.max(1, f.w)) * 2 - 1;
    pending.add(w);
    if (w.active === index) return;
    f.birth = performance.now();
    w.active = index;
    w.el.dataset.playing = '';
  }
  function writeLetters(t: number, dt: number) {
    for (const word of pending) {
      let moving = false;
      const { active, bend, large } = word;
      word.faces.forEach((f, i) => {
        const distance = active === -1 ? 99 : i - active;
        const direct = distance === 0,
          neighbor = Math.abs(distance) === 1;
        const strength = direct ? 1 : neighbor ? 0.19 : 0;
        const h = approach(
          f.bounce,
          strength,
          direct ? 24 : 19,
          direct ? 0.64 : 0.72,
          dt
        );
        const tx = direct
          ? bend * 0.42
          : neighbor
            ? Math.sign(distance) * 0.72
            : 0;
        const x = approach(f.side, tx, 21, 0.82, dt);
        const glint = clamp((t - f.birth) / 570);
        const tilt = (large ? 2.5 : 1.9) * (x * 0.85 - 0.72) * h;
        const lift = large ? 0.106 : 0.152;
        const scale = 1 + (large ? 0.036 : 0.055) * h;
        const slide = x * (large ? 0.012 : 0.032);
        f.face.style.transform =
          'translate3d(' +
          slide +
          'em,' +
          -lift * h +
          'em,0) rotate(' +
          tilt +
          'deg) scale(' +
          scale +
          ')';
        f.face.style.setProperty('--shine', 100 - glint * 92 + '%');
        f.face.style.setProperty('--gold', String(clamp(h)));
        if (h !== strength || x !== tx || (direct && glint < 1)) moving = true;
      });
      if (!moving) {
        pending.delete(word);
        if (active === -1) delete word.el.dataset.playing;
      }
    }
  }

  function reset() {
    current = undefined;
    pending.clear();
    for (const w of words.values()) {
      w.active = -1;
      delete w.el.dataset.playing;
      for (const f of w.faces) {
        f.bounce = spring();
        f.side = spring();
        f.birth = -Infinity;
      }
    }
  }
  function track(e: PointerEvent) {
    const el =
      e.target instanceof Element
        ? e.target.closest('[data-intro-word]')
        : null;
    const word = el ? words.get(el) : undefined;
    aimWord(word, e.clientX);
    return !!word;
  }
  return {
    measure,
    reset,
    track,
    leave: () => aimWord(),
    update(t: number, dt: number) {
      writeLetters(t, dt);
      return pending.size > 0;
    },
  };
}
