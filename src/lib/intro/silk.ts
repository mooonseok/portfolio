import { locate } from './crescent';
import { paintSilk } from './paint-silk';
import { approach, clamp, spring } from './spring';

export function createSilk(
  frame: HTMLElement,
  silk: HTMLImageElement,
  light: HTMLCanvasElement,
  surface: HTMLElement
) {
  const ctx = light.getContext('2d');
  const glow = spring(),
    pullX = spring(),
    pullY = spring(),
    along = spring(),
    across = spring();
  let inside = false,
    goalX = 0,
    goalY = 0,
    u = 0.48,
    v = 0.5,
    entered = -Infinity,
    source = 0;

  function track(e: PointerEvent, word: boolean) {
    const hit = word ? null : locate(frame.getBoundingClientRect(), e, inside);
    if (hit) {
      u = hit.u;
      v = hit.v;
      if (!inside) {
        if (glow.p < 0.08) {
          along.p = u;
          across.p = v;
          along.v = across.v = 0;
        }
        entered = performance.now();
        source = u;
      }
    }
    inside = !!hit;
    const mouse = e.pointerType === 'mouse';
    goalX = mouse ? (0.5 - e.clientX / innerWidth) * 22 : 0;
    goalY = mouse ? (0.5 - e.clientY / innerHeight) * 15 : 0;
  }
  function size() {
    const w = clamp(
      Math.round(frame.clientWidth * Math.min(devicePixelRatio, 2)),
      630,
      1536
    );
    if (light.width !== w) {
      light.width = w;
      light.height = Math.round((w * 2) / 3);
    }
    ctx?.setTransform(light.width / 700, 0, 0, light.height / 467, 0, 0);
  }

  function update(t: number, dt: number) {
    const g = approach(glow, inside ? 1 : 0, inside ? 13 : 12, 0.86, dt);
    const dx = approach(pullX, goalX, 10, 0.9, dt),
      dy = approach(pullY, goalY, 10, 0.9, dt);
    const angle = approach(along, u, 19, 0.86, dt);
    const depth = approach(across, v, 19, 0.87, dt);
    const live = g !== 0 || inside;
    if (!dx && !dy && !live) surface.style.removeProperty('transform');
    else
      surface.style.transform =
        'translate3d(' +
        (dx + g * (0.5 - angle) * 7) +
        'px,' +
        (dy - g * 5) +
        'px,0) rotate(' +
        (angle - 0.5) * 3.6 * g +
        'deg) scale(' +
        (1 + 0.024 * g) +
        ')';
    if (live && ctx) {
      light.hidden = false;
      paintSilk(ctx, silk, (t - entered) / 1000, g, source, angle, depth);
    } else light.hidden = true;

    return (
      dx !== goalX ||
      dy !== goalY ||
      g !== (inside ? 1 : 0) ||
      (live && (angle !== u || depth !== v || t - entered < 1660))
    );
  }
  function leave() {
    inside = false;
    goalX = goalY = 0;
  }
  function reset() {
    leave();
    for (const s of [pullX, pullY, glow, along, across]) s.p = s.v = 0;
    surface.style.removeProperty('transform');
    light.hidden = true;
  }
  return { size, track, leave, reset, update };
}
