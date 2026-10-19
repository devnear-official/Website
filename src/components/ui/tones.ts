// Colour tones used by tiles and pills.
/* ---------- tones ---------- */
export type Tone = 'gold' | 'grass' | 'clay' | 'ink';
export const TONE: Record<Tone, string> = {
  gold: 'bg-gold-soft text-gold-text',
  grass: 'bg-grass-soft text-grass-ink',
  clay: 'bg-clay-soft text-clay-text',
  ink: 'bg-surface-3 text-ink',
};
