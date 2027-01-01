import { clamp } from './spring';
import { point } from './crescent';
export function paintSilk(
  ctx: CanvasRenderingContext2D,
  silk: HTMLImageElement,
  age: number,
  level: number,
  source: number,
  angle: number,
  depth: number
) {
  ctx.clearRect(0, 0, 700, 467);
  if (level < 0.002 || !silk.complete || !silk.naturalWidth) return;
  const a = clamp(angle),
    b = clamp(depth);
  const [x, y] = point(a, b);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = clamp(level);
  const bloom = ctx.createRadialGradient(x, y, 0, x, y, 145);
  bloom.addColorStop(0, 'rgba(255,255,255,.89)');
  bloom.addColorStop(0.32, 'rgba(255,255,255,.64)');
  bloom.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 700, 467);
  const fronts = [];
  if (age < 1.65)
    for (const sign of [-1, 1]) {
      const head = source + sign * (0.82 * age - 0.098 * age * age);
      if (head < -0.21 || head > 1.21) continue;
      fronts.push([sign, head]);
      const [px, py] = point(clamp(head), 0.48);
      const flash = ctx.createRadialGradient(px, py, 0, px, py, 92);
      flash.addColorStop(
        0,
        'rgba(255,255,255,' +
          0.71 * clamp(1 - Math.abs(head - clamp(head)) * 7) +
          ')'
      );
      flash.addColorStop(1, 'transparent');
      ctx.fillStyle = flash;
      ctx.fillRect(px - 92, py - 92, 184, 184);
    }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-in';
  ctx.drawImage(silk, 0, 0, 700, 467);
  ctx.globalAlpha = clamp(level);
  ctx.globalCompositeOperation = 'lighter';
  const halo = ctx.createRadialGradient(x, y, 0, x, y, 115);
  halo.addColorStop(0, 'rgba(255,208,141,.19)');
  halo.addColorStop(1, 'rgba(255,208,141,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x - 115, y - 115, 230, 230);

  for (const [sign, head] of fronts)
    for (let i = 0; i < 5; i++) {
      const front = head - sign * 0.012 * i;
      const end = front - sign * (0.19 - 0.019 * i);
      const offset = (z: number) =>
        0.14 + 0.17 * i + 0.095 * Math.sin(11 * z + i * 2.7);
      const first = point(end, offset(end)),
        last = point(front, offset(front));
      const stroke = ctx.createLinearGradient(...first, ...last);
      stroke.addColorStop(0, 'rgba(255,218,157,0)');
      stroke.addColorStop(0.82, 'rgba(255,236,196,.79)');
      stroke.addColorStop(1, 'rgba(255,250,233,0)');
      ctx.strokeStyle = stroke;
      ctx.lineWidth = i % 2 ? 0.62 : 1.04;
      ctx.beginPath();
      for (let j = 0; j <= 56; j++) {
        const z = end + ((front - end) * j) / 56;
        if (z >= 0 && z <= 1) ctx.lineTo(...point(z, offset(z)));
      }
      ctx.stroke();
    }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}
