export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const spring = () => ({ p: 0, v: 0 });
export function approach(
  s: ReturnType<typeof spring>,
  goal: number,
  w: number,
  d: number,
  dt: number
) {
  const n = Math.ceil(dt / 0.007),
    h = dt / n;
  for (let j = 0; j < n; j++) {
    s.v += ((goal - s.p) * w * w - s.v * 2 * d * w) * h;
    s.p += s.v * h;
  }
  if (Math.abs(s.p - goal) < 0.0008 && Math.abs(s.v) < 0.013) {
    s.p = goal;
    s.v = 0;
  }
  return s.p;
}
