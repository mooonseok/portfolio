import { clamp } from './spring';
const inner = [
  255, 265, 269, 270, 269, 265, 258, 249, 241, 232, 225, 219, 213, 208, 204,
  203, 200, 200, 199, 199, 199, 201, 202, 206, 208, 211, 216, 221, 226, 230,
  236, 240, 245, 249, 251, 252, 252,
];
const outer = [
  259, 278, 292, 304, 315, 325, 335, 343, 352, 355, 359, 360, 361, 361, 359,
  356, 352, 345, 339, 331, 324, 318, 311, 305, 300, 295, 293, 290, 287, 285,
  281, 278, 273, 268, 264, 258, 252,
];
function at(list: number[], u: number) {
  const f = clamp(u) * 36,
    i = Math.min(35, Math.floor(f));
  return list[i] + (list[i + 1] - list[i]) * (f - i);
}
const rad = (u: number) => (u - 35 / 180) * Math.PI;
export function point(u: number, v: number): [number, number] {
  const a = rad(u),
    r = at(inner, u) * (1 - v) + at(outer, u) * v;
  return [264.5 + r * Math.cos(a), 160.5 + r * Math.sin(a)];
}

export function locate(r: DOMRect, e: PointerEvent, inside: boolean) {
  if (!r.width || !r.height) return null;
  const x = ((e.clientX - r.left) / r.width) * 700 - 264.5;
  const y = ((e.clientY - r.top) / r.height) * 467 - 160.5;
  let a = Math.atan2(y, x) / Math.PI + 35 / 180;
  const pad = inside ? 14 : 4;
  if (a < -0.014 - pad / 860 || a > 1.022 + pad / 860) return null;
  a = clamp(a);
  const radius = Math.hypot(x, y),
    low = at(inner, a),
    high = at(outer, a);
  if (radius < low - pad || radius > high + pad) return null;
  const u = a;
  const v = clamp((radius - low) / Math.max(1, high - low));

  return { u, v };
}
