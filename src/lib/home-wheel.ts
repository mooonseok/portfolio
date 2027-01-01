export function homeWheel() {
  let last = -Infinity;
  let delta = 0;
  let consumed = false;
  return (now: number, distance: number, paging: boolean) => {
    if (now - last > 175) {
      delta = 0;
      consumed = false;
    }
    last = now;
    if (paging) consumed = true;
    if (consumed) return 0;
    if (Math.sign(delta) !== Math.sign(distance)) delta = 0;
    delta += distance;
    if (Math.abs(delta) < 10) return 0;
    consumed = true;
    return Math.sign(delta);
  };
}
