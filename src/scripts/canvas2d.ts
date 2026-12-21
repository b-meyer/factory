/// Minimal retained-mode 2D scene graph drawn with the HTML5 Canvas 2D API.
/// Mirrors the small subset of the PixiJS API the motor pages used (Application, Container,
/// Graphics) so their drawing code stays structurally the same, while rendering crisply on
/// HiDPI screens by scaling the backing store by window.devicePixelRatio.

type PointList = number[] | readonly number[];
type Color = number | string;
type FillStyle = Color | { color: Color };
type StrokeStyle = { width?: number; color?: Color };

type Shape =
  | { kind: 'poly'; points: number[]; close: boolean }
  | { kind: 'circle'; x: number; y: number; radius: number }
  | { kind: 'roundRect'; x: number; y: number; w: number; h: number; radius: number };

type DrawOp = { shapes: Shape[]; fill?: string; stroke?: { color: string; width: number } };

const toCss = (color: Color): string =>
  typeof color === 'number' ? '#' + color.toString(16).padStart(6, '0') : color;

const fillCss = (style: FillStyle): string =>
  toCss(typeof style === 'object' ? style.color : style);

/// Base scene node with a position and rotation (radians), matching PixiJS transform semantics:
/// a child point is rotated around the node's origin, then translated by its position.
export class Container {
  x = 0;
  y = 0;
  rotation = 0;
  children: Container[] = [];

  get position() {
    return { x: this.x, y: this.y };
  }

  set position(value: { x: number; y: number }) {
    this.x = value.x;
    this.y = value.y;
  }

  addChild<T extends Container>(child: T): T {
    this.children.push(child);
    return child;
  }

  removeChildren(): void {
    this.children.length = 0;
  }
}

/// Records shapes and fill/stroke operations like PixiJS Graphics, then replays them onto a 2D context.
/// As in PixiJS v8, fill() and stroke() consume the shapes drawn since the previous fill/stroke,
/// and a stroke() directly after a fill() reuses the shapes that were just filled.
export class Graphics extends Container {
  private ops: DrawOp[] = [];
  private pending: Shape[] = [];
  private lastFilled: Shape[] | null = null;

  poly(points: PointList, close = true): this {
    this.pending.push({ kind: 'poly', points: [...points], close });
    this.lastFilled = null;
    return this;
  }

  circle(x: number, y: number, radius: number): this {
    this.pending.push({ kind: 'circle', x, y, radius });
    this.lastFilled = null;
    return this;
  }

  roundRect(x: number, y: number, w: number, h: number, radius: number): this {
    this.pending.push({ kind: 'roundRect', x, y, w, h, radius });
    this.lastFilled = null;
    return this;
  }

  fill(style: FillStyle): this {
    const shapes = this.pending;
    this.pending = [];
    this.ops.push({ shapes, fill: fillCss(style) });
    this.lastFilled = shapes;
    return this;
  }

  stroke(style: StrokeStyle = {}): this {
    const shapes =
      this.pending.length === 0 && this.lastFilled !== null ? this.lastFilled : this.pending;
    this.pending = [];
    this.lastFilled = null;
    this.ops.push({
      shapes,
      stroke: { color: toCss(style.color ?? 0xffffff), width: style.width ?? 1 },
    });
    return this;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    for (const op of this.ops) {
      ctx.beginPath();
      for (const shape of op.shapes) traceShape(ctx, shape);
      if (op.fill !== undefined) {
        ctx.fillStyle = op.fill;
        ctx.fill();
      }
      if (op.stroke !== undefined) {
        ctx.strokeStyle = op.stroke.color;
        ctx.lineWidth = op.stroke.width;
        ctx.stroke();
      }
    }
  }
}

const traceShape = (ctx: CanvasRenderingContext2D, shape: Shape): void => {
  switch (shape.kind) {
    case 'poly': {
      const p = shape.points;
      if (p.length < 2) return;
      ctx.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
      if (shape.close) ctx.closePath();
      return;
    }
    case 'circle':
      // Start each circle as its own subpath so it is not joined to the previous shape.
      ctx.moveTo(shape.x + shape.radius, shape.y);
      ctx.arc(shape.x, shape.y, shape.radius, 0, Math.PI * 2);
      ctx.closePath();
      return;
    case 'roundRect':
      ctx.roundRect(shape.x, shape.y, shape.w, shape.h, shape.radius);
      return;
  }
};

const drawNode = (ctx: CanvasRenderingContext2D, node: Container): void => {
  ctx.save();
  ctx.translate(node.x, node.y);
  if (node.rotation !== 0) ctx.rotate(node.rotation);
  if (node instanceof Graphics) node.draw(ctx);
  for (const child of node.children) drawNode(ctx, child);
  ctx.restore();
};

/// Public API of a canvas surface created by createCanvasSurface().
export interface CanvasSurface {
  readonly stage: Container;
  readonly screen: { width: number; height: number };
  /// Attach the canvas to the viewport. onResize runs after the viewport (or DPR) changes size.
  mount(viewport: HTMLElement, onResize?: () => void): void;
  /// Clear the canvas and draw the stage.
  render(): void;
  /// Run callback on every animation frame, then render. Replaces any running loop.
  start(callback: () => void): void;
  stop(): void;
  /// Stop animation and observers and remove the canvas.
  destroy(): void;
}

/// Creates a surface that owns a canvas filling a viewport element, sized to the element and
/// scaled by devicePixelRatio. The canvas itself is created lazily in mount(): setup() also runs
/// during the SSG prerender, where there is no document.
export function createCanvasSurface(): CanvasSurface {
  let canvas: HTMLCanvasElement | null = null;
  const stage = new Container();
  const screen = { width: 0, height: 0 };
  let ctx: CanvasRenderingContext2D | null = null;
  let viewport: HTMLElement | null = null;
  let observer: ResizeObserver | null = null;
  let frame = 0;
  let onFrame: (() => void) | null = null;
  let onResize: (() => void) | null = null;
  let dprQuery: MediaQueryList | null = null;

  function mount(target: HTMLElement, resizeCallback?: () => void): void {
    viewport = target;
    onResize = resizeCallback ?? null;
    const created = (canvas = document.createElement('canvas'));
    ctx = created.getContext('2d');
    // Absolute so the canvas never contributes to the flex layout of the viewport or its siblings.
    created.style.display = 'block';
    created.style.position = 'absolute';
    created.style.left = '0';
    created.style.top = '0';
    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    target.appendChild(created);
    resize();
    observer = new ResizeObserver(() => handleResize());
    observer.observe(target);
    watchDpr();
  }

  function watchDpr(): void {
    dprQuery?.removeEventListener('change', handleDprChange);
    dprQuery = window.matchMedia('(resolution: ' + window.devicePixelRatio + 'dppx)');
    dprQuery.addEventListener('change', handleDprChange);
  }

  function handleDprChange(): void {
    watchDpr();
    handleResize();
  }

  function handleResize(): void {
    if (!resize()) return;
    if (onResize) onResize();
    else if (!onFrame) render();
  }

  /// Resize the backing store to the viewport. Returns true when the size actually changed.
  function resize(): boolean {
    if (!viewport) return false;
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (
      width === screen.width &&
      height === screen.height &&
      pixelWidth === canvas?.width &&
      pixelHeight === canvas.height
    )
      return false;
    screen.width = width;
    screen.height = height;
    if (!canvas) return false;
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    return true;
  }

  function render(): void {
    if (!ctx || !canvas) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawNode(ctx, stage);
  }

  function start(callback: () => void): void {
    stop();
    onFrame = callback;
    const loop = () => {
      onFrame?.();
      render();
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
  }

  function stop(): void {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    onFrame = null;
  }

  function destroy(): void {
    stop();
    observer?.disconnect();
    observer = null;
    dprQuery?.removeEventListener('change', handleDprChange);
    dprQuery = null;
    canvas?.remove();
    canvas = null;
    ctx = null;
    viewport = null;
  }

  return { stage, screen, mount, render, start, stop, destroy };
}
