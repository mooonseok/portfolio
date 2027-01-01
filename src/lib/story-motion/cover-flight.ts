function position(
  image: HTMLImageElement,
  rect: DOMRect,
  w: number,
  h: number
) {
  const style = getComputedStyle(image);
  const [x, y] = style.objectPosition
    .split(' ')
    .map((v) => parseFloat(v) / 100);
  const zoom = parseFloat(style.scale) || 1;
  const fit = Math.max(rect.width / w, rect.height / h);
  const offset = (size: number, pixels: number, focus: number) =>
    (size * (1 - zoom)) / 2 + (size - pixels * fit) * focus * zoom;
  const left = rect.left + offset(rect.width, w, x);
  const top = rect.top + offset(rect.height, h, y);
  return `translate3d(${left}px,${top}px,0) scale(${fit * zoom})`;
}

function clip(rect: DOMRect) {
  return `inset(${rect.top}px ${innerWidth - rect.right}px ${innerHeight - rect.bottom}px ${rect.left}px)`;
}

export function coverFlight(
  dialog: HTMLDialogElement,
  origin: HTMLButtonElement,
  target: HTMLImageElement
) {
  const image = origin.querySelector('img');
  const start = origin.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  if (
    !image?.naturalWidth ||
    !image.naturalHeight ||
    !start.width ||
    !start.height ||
    !end.width ||
    !end.height ||
    start.bottom <= 0 ||
    start.top >= innerHeight
  )
    return;

  const { naturalWidth: w, naturalHeight: h } = image;
  const transform = [position(image, start, w, h), position(target, end, w, h)];
  const clipPath = [clip(start), clip(end)];
  const frame = document.createElement('div');
  const photo = new Image(w, h);
  const label = origin.cloneNode(true) as HTMLButtonElement;
  const shade = document.createElement('div');
  photo.alt = '';
  photo.src = image.currentSrc || image.src;
  photo.style.cssText = `position:absolute;inset:0;max-width:none;width:${w}px;height:${h}px;transform-origin:0 0`;
  shade.style.cssText = `position:absolute;inset:0;height:${end.height}px;background:linear-gradient(#0005,transparent 30%)`;
  frame.style.cssText =
    'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:10';
  frame.append(photo, shade);
  label.inert = true;
  label.removeAttribute('id');
  label.setAttribute('aria-hidden', 'true');
  Object.assign(label.style, {
    position: 'absolute',
    pointerEvents: 'none',
    zIndex: '11',
    background: 'transparent',
    minWidth: '0',
    minHeight: '0',
    left: start.left + 'px',
    top: start.top + 'px',
    width: start.width + 'px',
    height: start.height + 'px',
  });
  Array.from(label.children).forEach((part, i) => {
    const { opacity, transform } = getComputedStyle(origin.children[i]);
    Object.assign((part as HTMLElement).style, { opacity, transform });
  });
  label.querySelector('img')?.remove();
  const visibility = target.style.visibility;
  target.style.visibility = 'hidden';
  dialog.append(frame, label);
  return {
    frame,
    photo,
    label,
    transform,
    clipPath,
    remove() {
      target.style.visibility = visibility;
      label.remove();
      frame.remove();
    },
  };
}
