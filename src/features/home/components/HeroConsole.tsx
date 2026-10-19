'use client';
import { useEffect } from 'react';

// Starts the hero's 3D build console + picker once on the client.
// three.js is loaded lazily, so it never blocks the first paint.
export default function HeroConsole() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import('@/lib/three/hero-console').then((m) => {
      if (!cancelled) stop = m.initHeroConsole();
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
