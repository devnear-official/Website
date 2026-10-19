'use client';
// Current day/night mode for any client component: const mode = useMode();
import { useEffect, useState } from 'react';
import type { Mode } from '@/lib/mode';

export function useMode(): Mode {
  const [mode, setMode] = useState<Mode>('day');
  useEffect(() => {
    setMode(document.documentElement.getAttribute('data-mode') === 'night' ? 'night' : 'day');
    const on = (e: Event) => setMode((e as CustomEvent<Mode>).detail);
    window.addEventListener('dn:mode', on);
    return () => window.removeEventListener('dn:mode', on);
  }, []);
  return mode;
}
