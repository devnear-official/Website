'use client';
import { useEffect } from 'react';
import { initHome } from './scripts/home';

// Starts the homepage behaviour once on the client: 3D village, journey scroll, hero picker,
// problem finder, cost explorer, AI demo and the 5-question planner.
export default function HomeInteractions() {
  useEffect(() => { initHome(); }, []);
  return null;
}
