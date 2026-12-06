import { useEffect, useRef } from 'react';

// A rotating, Jupiter-like ASCII planet drawn on a canvas: latitude cloud
// bands with a little turbulence, a Great Red Spot that drifts around with
// the rotation, and simple directional lighting for the 3D feel.
// Pauses off-screen / in hidden tabs; one still frame for reduced motion.

const RAMP = ' .,:-=+*#%@';
const FONT_PX = 11;
const CELL_W = 6.6;
const CELL_H = 11;
const FPS = 20;
const SECONDS_PER_TURN = 28;

const LIGHT = (() => {
  const v = [-0.55, -0.35, 0.76];
  const m = Math.hypot(...v);
  return v.map((c) => c / m);
})();

export default function AsciiPlanet() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let base = '#7c3aed';
    let spot = '#7c3aed';
    let raf = 0;
    let last = 0;
    let visible = true;

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      base = cs.color;
      spot = cs.getPropertyValue('--spot').trim() || base;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_PX}px ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      readColors();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const rot = ((t / 1000) / SECONDS_PER_TURN) * Math.PI * 2;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.46;
      const cols = Math.floor(w / CELL_W);
      const rows = Math.floor(h / CELL_H);

      for (let row = 0; row < rows; row++) {
        const py = (row + 0.5) * CELL_H;
        const ny = (py - cy) / radius;
        if (Math.abs(ny) > 1) continue;
        for (let col = 0; col < cols; col++) {
          const px = (col + 0.5) * CELL_W;
          const nx = (px - cx) / radius;
          const d2 = nx * nx + ny * ny;
          if (d2 > 1) continue;
          const nz = Math.sqrt(1 - d2);

          const lat = Math.asin(-ny);
          const lon = Math.atan2(nx, nz) + rot;

          // Cloud bands, wobbled a little by longitude so they don't look ruled.
          const band = 0.5 + 0.5 * Math.sin(lat * 10 + 0.5 * Math.sin(lon * 3 + lat * 4));

          // Great Red Spot: an ellipse in the southern hemisphere.
          const dLon = ((lon - 1.2) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
          const inSpot = (dLon / 0.38) ** 2 + ((lat + 0.36) / 0.13) ** 2 < 1;

          const diffuse = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
          let v = (0.18 + 0.82 * diffuse) * (0.5 + 0.5 * band);
          if (inSpot) v = Math.max(v, 0.55 + 0.45 * diffuse);

          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
          if (ch === ' ') continue;
          ctx.fillStyle = inSpot ? spot : base;
          ctx.fillText(ch, px, py);
        }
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
    const onScheme = () => { readColors(); draw(performance.now()); };
    scheme.addEventListener('change', onScheme);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      scheme.removeEventListener('change', onScheme);
    };
  }, []);

  return <canvas ref={ref} className="ascii-planet" aria-hidden="true" />;
}
