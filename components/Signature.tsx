'use client';

import { useEffect, useRef, useState } from 'react';
import './Signature.css';

export type SignatureProps = {
  caption?: string;
  color?: string;
  duration?: number;
  replayOnClick?: boolean;
  className?: string;
};

// Multi-stroke hand-drawn calligraphic "Dishant" signature + underline flourish
const STROKES = [
  // Capital D stem & loop
  'M 22 66 C 24 44 28 24 31 12 M 16 18 C 34 10 62 12 64 34 C 66 56 38 68 18 65',
  // "ishant" flowing connected cursive
  'M 72 52 C 74 44 77 38 79 34 C 77 45 77 54 83 54 C 90 54 96 42 101 36 C 95 40 94 49 101 52 C 107 55 103 60 95 58 M 112 16 C 108 32 105 48 104 56 C 108 44 117 36 123 39 C 127 42 122 54 128 55 C 134 56 142 46 147 39 C 141 37 135 45 136 52 C 137 57 144 55 148 47 C 149 52 152 55 157 54 C 162 52 167 42 170 38 C 169 45 168 51 169 54 C 173 45 181 38 186 41 C 190 44 186 54 193 54 C 202 54 211 36 218 16 C 213 33 209 47 212 53 C 215 57 224 54 232 47',
  // "i" dot + "t" crossbar
  'M 80 22 L 82 20 M 204 28 C 214 26 226 25 236 24',
  // Signature ink flourish underline
  'M 28 79 C 86 72 166 68 246 73',
];

export default function Signature({
  caption = 'DISHANT MISHRA',
  color = '#a1261e',
  duration = 1.9,
  replayOnClick = true,
  className = '',
}: SignatureProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [playCount, setPlayCount] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const paths = pathRefs.current.filter((p): p is SVGPathElement => Boolean(p));
    if (!paths.length) return;

    const lengths = paths.map((p) => p.getTotalLength());
    const total = lengths.reduce((sum, len) => sum + len, 0) || 1;

    if (reduced) {
      paths.forEach((p) => {
        p.style.transition = 'none';
        p.style.strokeDasharray = 'none';
        p.style.strokeDashoffset = '0';
        p.style.opacity = '1';
      });
      return;
    }

    paths.forEach((p, idx) => {
      const len = lengths[idx];
      p.style.transition = 'none';
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.opacity = '1';
    });

    // Force layout flush before triggering transitions
    void wrapRef.current?.offsetWidth;

    let elapsed = 0;
    const raf = requestAnimationFrame(() => {
      paths.forEach((p, idx) => {
        const segDuration = Math.max(0.18, (lengths[idx] / total) * duration);
        p.style.transition = `stroke-dashoffset ${segDuration.toFixed(3)}s cubic-bezier(0.32, 0.04, 0.24, 1) ${elapsed.toFixed(3)}s`;
        p.style.strokeDashoffset = '0';
        elapsed += segDuration * 0.92;
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [inView, playCount, duration]);

  return (
    <div
      ref={wrapRef}
      className={`signature-pad ${replayOnClick ? 'signature-pad--interactive' : ''} ${className}`.trim()}
      onClick={replayOnClick ? () => setPlayCount((c) => c + 1) : undefined}
      role={replayOnClick ? 'button' : undefined}
      tabIndex={replayOnClick ? 0 : undefined}
      aria-label={replayOnClick ? 'Replay Dishant Mishra ink signature' : 'Dishant Mishra signature'}
      onKeyDown={
        replayOnClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPlayCount((c) => c + 1);
              }
            }
          : undefined
      }
    >
      <svg
        className="signature-svg"
        viewBox="0 0 264 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {STROKES.map((d, idx) => (
          <path
            key={d}
            ref={(node) => {
              pathRefs.current[idx] = node;
            }}
            d={d}
            stroke={color}
            strokeWidth={idx === STROKES.length - 1 ? 2.4 : idx === 2 ? 3 : 3.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="signature-stroke"
          />
        ))}
      </svg>
      {caption && <span className="signature-caption">{caption}</span>}
    </div>
  );
}
