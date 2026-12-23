/**
 * Lightweight canvas performance helpers:
 * - Draws neon glow dots using 2 fast alpha circles instead of expensive CPU shadowBlur.
 * - Pauses requestAnimationFrame automatically when a canvas scrolls off-screen
 *   or when the browser tab is hidden.
 */

export function drawGlowDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  alpha = 1
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha * 0.24;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function startVisibleCanvasLoop(
  canvas: HTMLCanvasElement,
  renderFrame: (time: number) => void,
  onResize?: () => void
) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let animId = 0;
  let isVisible = true;
  let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
  let running = false;

  const resize = () => {
    onResize?.();
    if (prefersReduced) {
      renderFrame(performance.now());
    }
  };

  const loop = (time: number) => {
    if (!running) return;
    renderFrame(time);
    animId = requestAnimationFrame(loop);
  };

  const syncState = () => {
    if (prefersReduced) {
      renderFrame(performance.now());
      return;
    }
    const shouldRun = isVisible && isPageVisible;
    if (shouldRun && !running) {
      running = true;
      animId = requestAnimationFrame(loop);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(animId);
    }
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const handleVisibility = () => {
    isPageVisible = !document.hidden;
    syncState();
  };
  document.addEventListener('visibilitychange', handleVisibility);

  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncState();
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(canvas);
  }

  syncState();

  return () => {
    running = false;
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', handleVisibility);
    observer?.disconnect();
  };
}
