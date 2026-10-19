'use client';
import { useEffect } from 'react';
import { startMode } from '@/lib/mode';

/** Starts day/night handling on every page (rendered once in app/layout.tsx). */
export default function ModeController() {
  useEffect(() => {
    startMode();
  }, []);
  return null;
}
