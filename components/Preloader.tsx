'use client';

import { useEffect, useState } from 'react';
import './Preloader.css';

const COLUMNS = 10;
const WORDS = ['loading', 'your', 'experience.'];

export default function Preloader() {
  const [phase, setPhase] = useState<'enter' | 'exitBars' | 'done'>('enter');

  useEffect(() => {
    const finish = () => {
      (window as Window & { __dmPreloaderDone?: boolean }).__dmPreloaderDone = true;
      setPhase('done');
      window.dispatchEvent(new CustomEvent('dm:preloader-done'));
    };

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      const t = window.setTimeout(finish, 0);
      return () => window.clearTimeout(t);
    }

    // 1. Words slide up slowly one by one (~2240ms) + crisp hold
    const t1 = window.setTimeout(() => setPhase('exitBars'), 2700);
    // 2. Trigger hero entrance as the staircase opens across the center (zero dead gap)
    const tHero = window.setTimeout(() => {
      (window as Window & { __dmPreloaderDone?: boolean }).__dmPreloaderDone = true;
      window.dispatchEvent(new CustomEvent('dm:preloader-done'));
    }, 3550);
    // 3. Unmount once all 10 columns have completely cleared
    const t2 = window.setTimeout(() => setPhase('done'), 4850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(tHero);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader preloader--${phase}`}
      role="status"
      aria-live="polite"
      aria-label="Loading your experience"
    >
      <div className="preloader__columns" aria-hidden="true">
        {Array.from({ length: COLUMNS }, (_, colIndex) => (
          <div
            key={colIndex}
            className="preloader__col"
            style={{ transitionDelay: `${colIndex * 105}ms` }}
          >
            <div
              className="preloader__slice-stage"
              style={{ left: `calc(${-colIndex} * 10vw)` }}
            >
              <p className="preloader__phrase">
                {WORDS.map((word, wordIndex) => (
                  <span key={word} className="preloader__word-mask">
                    <span
                      className="preloader__word"
                      style={{ animationDelay: `${250 + wordIndex * 420}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
