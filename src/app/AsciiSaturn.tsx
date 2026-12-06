import { useEffect, useRef } from 'react';
// MIT-licensed, bundled from npm (ascii-magic-art), so nothing loads from a third-party server.
// @ts-expect-error -- plain JS module, no type declarations
import { play } from 'ascii-magic-art/runtime/player.js';
// @ts-expect-error -- plain JS module, no type declarations
import * as ringedPlanet from 'ascii-magic-art/pieces/ringed-planet.js';
// @ts-expect-error -- plain JS module, no type declarations
import { KEYS } from 'ascii-magic-art/lib/kit.js';

// "Ringed Gas Giant" from ascii-magic.com, drawn as a one-colour halftone in
// the site accent. The piece paints a dark sky and its own stars behind the
// planet (its first 8 + 2 palette entries); those cells are blanked out of
// every frame so the planet floats in the site-wide <Starfield /> instead of
// in a box of its own.
const piece = ringedPlanet;
const SKY_ENTRIES = 10;
const SKY = new Set<string>(Array.from({ length: SKY_ENTRIES }, (_, i) => KEYS[i]));

type Frame = { text: string; color: string };

const withoutSky = {
  ...piece,
  default: () => {
    const draw = piece.default();
    return (t: number): Frame => {
      const f: Frame = draw(t);
      const T = f.text.split('\n');
      const C = f.color.split('\n');
      for (let y = 0; y < T.length; y++) {
        const tx = [...T[y]];
        const cx = [...C[y]];
        for (let x = 0; x < tx.length; x++) {
          if (SKY.has(cx[x])) { tx[x] = ' '; cx[x] = ' '; }
        }
        T[y] = tx.join('');
        C[y] = cx.join('');
      }
      return { ...f, text: T.join('\n'), color: C.join('\n') };
    };
  },
};

export default function AsciiSaturn() {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = ref.current;
    if (!pre) return;
    // Halftone dots in one colour (the <pre>'s CSS colour = site accent).
    const stop: () => void = play(pre, withoutSky, { look: { look: 'dots', mono: true } });
    return () => stop();
  }, []);

  return (
    <div className="ascii-saturn" aria-hidden="true">
      <pre ref={ref} />
    </div>
  );
}
