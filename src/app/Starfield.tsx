import { useEffect, useRef } from 'react';

// Site-wide starfield: small halftone-style dots in the accent colour on a
// fixed canvas behind everything, so the hero planet sits in one continuous
// sky instead of its own little rectangle. A few stars twinkle slowly.
// Still frame only for reduced motion; pauses when the tab is hidden.

const PX_PER_STAR = 2600; // lower = denser
const FPS = 12;

type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number };

// Small deterministic PRNG so the sky doesn't reshuffle on every resize.
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let color = '#7c3aed';
    let raf = 0;
    let last = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      color = getComputedStyle(canvas).color;
      const rand = mulberry32(1977);
      const count = Math.round((w * h) / PX_PER_STAR);
      stars = Array.from({ length: count }, () => {
        const big = rand() < 0.12;
        return {
          x: rand() * w,
          y: rand() * h,
          r: big ? 1.1 + rand() * 0.5 : 0.55 + rand() * 0.45,
          a: big ? 0.75 : 0.3 + rand() * 0.35,
          tw: rand() < 0.18 ? 0.5 + rand() * 1.2 : 0, // twinkle speed, 0 = steady
          ph: rand() * Math.PI * 2,
        };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const s = t / 1000;
      for (const st of stars) {
        ctx.globalAlpha = st.tw ? st.a * (0.55 + 0.45 * Math.sin(s * st.tw + st.ph)) : st.a;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 1000 / FPS) return;
      last = t;
      draw(t);
    };

    build();
    draw(0);
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    const onResize = () => { build(); draw(performance.now()); };
    window.addEventListener('resize', onResize);
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => { color = getComputedStyle(canvas).color; draw(performance.now()); };
    scheme.addEventListener('change', onScheme);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      scheme.removeEventListener('change', onScheme);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
