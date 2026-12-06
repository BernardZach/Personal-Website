import { useEffect, useRef } from 'react';

// Animated ASCII "plasma" drawn on a canvas behind the hero.
// Faint by design: it's texture, not content. Pauses when off-screen or the
// tab is hidden, and renders a single still frame for reduced-motion users.

const RAMP = ' .·:-=+*%#@';
const CELL_W = 9;
const CELL_H = 16;
const FPS = 18;

export default function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols = 0;
    let rows = 0;
    let color = '#7c3aed';
    let raf = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `13px ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace`;
      ctx.textBaseline = 'top';
      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      color = getComputedStyle(canvas).color;
    };

    const draw = (t: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      const time = t / 1000;
      const cx = cols * 0.82;
      const cy = rows * 0.45;
      for (let y = 0; y < rows; y++) {
        let line = '';
        for (let x = 0; x < cols; x++) {
          const dx = x - cx;
          const dy = (y - cy) * 1.8;
          const v =
            Math.sin(x * 0.07 + time * 0.9) +
            Math.sin(y * 0.18 - time * 0.6) +
            Math.sin((x + y) * 0.05 + time * 0.4) +
            Math.sin(Math.sqrt(dx * dx + dy * dy) * 0.12 - time * 1.2);
          const n = (v + 4) / 8; // 0..1
          line += RAMP[Math.min(RAMP.length - 1, Math.floor(n * n * RAMP.length))];
        }
        ctx.fillText(line, 0, y * CELL_H);
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 1000 / FPS) return;
      last = t;
      draw(t);
    };

    resize();
    draw(0);
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const onVis = () => { visible = !document.hidden; };
    document.addEventListener('visibilitychange', onVis);
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => { color = getComputedStyle(canvas).color; draw(performance.now()); };
    scheme.addEventListener('change', onScheme);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      scheme.removeEventListener('change', onScheme);
    };
  }, []);

  return <canvas ref={ref} className="ascii-field" aria-hidden="true" />;
}
